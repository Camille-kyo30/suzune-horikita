const fs = require("fs-extra");
const path = require("path");
const { Readable } = require("stream");
const Canvas = require("canvas");

const FONT = "BeVietnamPro-Bold";
try {
	Canvas.registerFont(path.join(__dirname, "assets/font/BeVietnamPro-Bold.ttf"), { family: FONT });
} catch (e) {}

const expToLevel = (exp, d) => Math.floor((1 + Math.sqrt(1 + 8 * exp / d)) / 2);
const levelToExp = (level, d) => Math.floor((level * level - level) * d / 2);

// Dessine un rectangle arrondi
function box(ctx, x, y, w, h, r, color) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
	ctx.fillStyle = color;
	ctx.fill();
}

// Réduit la police, puis coupe le texte, pour qu'il tienne
function fit(ctx, text, maxWidth, size) {
	ctx.font = `${size}px "${FONT}"`;
	while (ctx.measureText(text).width > maxWidth && size > 30) ctx.font = `${--size}px "${FONT}"`;
	const chars = [...text];
	while (chars.length && ctx.measureText(text).width > maxWidth) {
		chars.pop();
		text = chars.join("") + "…";
	}
	return text;
}

async function makeRankCard(userID, usersData, threadsData, threadID, deltaNext = 5) {
	const all = await usersData.getAll();
	all.sort((a, b) => (b.exp || 0) - (a.exp || 0));
	const index = all.findIndex(u => u.userID == userID);
	const user = index >= 0 ? all[index] : await usersData.get(userID);
	const exp = Number(user.exp) || 0;
	const level = expToLevel(exp, deltaNext);
	const current = exp - levelToExp(level, deltaNext);
	const needed = levelToExp(level + 1, deltaNext) - levelToExp(level, deltaNext);
	const ratio = Math.min(1, Math.max(0, current / needed));

	const W = 1200, H = 400;
	const canvas = Canvas.createCanvas(W, H);
	const ctx = canvas.getContext("2d");

	const bg = ctx.createLinearGradient(0, 0, W, H);
	bg.addColorStop(0, "#0f0c29");
	bg.addColorStop(0.5, "#302b63");
	bg.addColorStop(1, "#24243e");
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, W, H);
	box(ctx, 30, 30, W - 60, H - 60, 30, "rgba(255,255,255,0.08)");

	// Photo de profil ronde, ou initiale si elle est indisponible
	const cx = 210, cy = 200, r = 125;
	ctx.save();
	ctx.beginPath();
	ctx.arc(cx, cy, r, 0, Math.PI * 2);
	ctx.clip();
	try {
		const avatar = await Canvas.loadImage(await usersData.getAvatarUrl(userID));
		ctx.drawImage(avatar, cx - r, cy - r, r * 2, r * 2);
	} catch (e) {
		ctx.fillStyle = "#4b4880";
		ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
		ctx.fillStyle = "#ffffff";
		ctx.font = `110px "${FONT}"`;
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillText([...(user.name || "?")][0], cx, cy);
	}
	ctx.restore();
	ctx.beginPath();
	ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
	ctx.lineWidth = 8;
	ctx.strokeStyle = "#ffb703";
	ctx.stroke();

	ctx.textAlign = "left";
	ctx.textBaseline = "alphabetic";
	ctx.fillStyle = "#ffffff";
	ctx.fillText(fit(ctx, user.name || "Inconnu", 740, 58), 390, 130);

	ctx.font = `36px "${FONT}"`;
	ctx.fillStyle = "#ffb703";
	ctx.fillText(`NIVEAU ${level}`, 390, 200);
	ctx.textAlign = "right";
	ctx.fillStyle = "#8ecae6";
	ctx.fillText(index >= 0 ? `RANG #${index + 1} / ${all.length}` : "NON CLASSÉ", 1130, 200);

	box(ctx, 390, 240, 740, 50, 25, "rgba(255,255,255,0.18)");
	if (ratio > 0) box(ctx, 390, 240, Math.max(50, 740 * ratio), 50, 25, "#ffb703");

	ctx.fillStyle = "#e6e6f0";
	ctx.font = `30px "${FONT}"`;
	ctx.fillText(`${current} / ${needed} XP`, 1130, 335);
	ctx.textAlign = "left";
	ctx.fillText(`${Math.round(ratio * 100)} %`, 390, 335);

	const stream = Readable.from([canvas.toBuffer("image/png")], { objectMode: false });
	stream.path = `rank_${userID}.png`;
	return stream;
}

global.client.makeRankCard = makeRankCard;

module.exports = {
	config: {
		name: "rank",
		version: "2.0.0",
		author: "Camille Uchiha",
		countDown: 5,
		role: 0,
		description: { fr: "Voir ton niveau en carte", en: "View your level card" },
		category: "rank",
		guide: { fr: "{pn} [@mentions ou réponse]", en: "{pn} [@mentions or reply]" },
		envConfig: { deltaNext: 5 }
	},

	onStart: async function ({ message, event, usersData, threadsData, commandName, envCommands }) {
		const delta = envCommands?.[commandName]?.deltaNext || 5;
		const mentions = Object.keys(event.mentions || {});
		const targets = mentions.length ? mentions.slice(0, 5)
			: [event.messageReply?.senderID || event.senderID];
		try {
			const cards = [];
			for (const id of targets)
				cards.push(await makeRankCard(id, usersData, threadsData, event.threadID, delta));
			return await message.reply({ attachment: cards });
		} catch (e) {
			console.error("[rank]", e.message);
			return message.reply("❌ Impossible de créer la carte.");
		}
	},

	// Chaque message rapporte 1 XP
	onChat: async function ({ usersData, event }) {
		try {
			const { exp } = await usersData.get(event.senderID);
			await usersData.set(event.senderID, { exp: (Number(exp) || 0) + 1 });
		} catch (e) {}
	}
};
