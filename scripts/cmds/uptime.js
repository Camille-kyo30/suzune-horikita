const os = require("os");
const path = require("path");
const { Readable } = require("stream");
const Canvas = require("canvas");

const FONT = "BeVietnamPro-Bold";
try { Canvas.registerFont(path.join(__dirname, "assets/font/BeVietnamPro-Bold.ttf"), { family: FONT }); } catch (e) {}

function duration(seconds) {
	const s = Math.floor(seconds);
	return `${Math.floor(s / 86400)}j ${Math.floor(s % 86400 / 3600)}h ${Math.floor(s % 3600 / 60)}min ${s % 60}s`;
}

async function card({ botID, botName, usersData, rows, uptime }) {
	const W = 1000, H = 750;
	const canvas = Canvas.createCanvas(W, H);
	const ctx = canvas.getContext("2d");
	const bg = ctx.createLinearGradient(0, 0, W, H);
	bg.addColorStop(0, "#0f0c29");
	bg.addColorStop(1, "#302b63");
	ctx.fillStyle = bg;
	ctx.fillRect(0, 0, W, H);

	// Photo du bot
	const cx = W / 2, cy = 150, r = 105;
	ctx.save();
	ctx.beginPath();
	ctx.arc(cx, cy, r, 0, Math.PI * 2);
	ctx.clip();
	try {
		const avatar = await Canvas.loadImage(await usersData.getAvatarUrl(botID));
		ctx.drawImage(avatar, cx - r, cy - r, r * 2, r * 2);
	} catch (e) {
		ctx.fillStyle = "#4b4880";
		ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
		ctx.fillStyle = "#ffffff";
		ctx.font = `100px "${FONT}"`;
		ctx.textAlign = "center";
		ctx.fillText([...botName][0], cx, cy + 35);
	}
	ctx.restore();
	ctx.beginPath();
	ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
	ctx.lineWidth = 8;
	ctx.strokeStyle = "#2ee59d";
	ctx.stroke();

	ctx.textAlign = "center";
	ctx.fillStyle = "#ffffff";
	ctx.font = `44px "${FONT}"`;
	ctx.fillText(botName, cx, 320, W - 80);
	ctx.fillStyle = "#2ee59d";
	ctx.font = `26px "${FONT}"`;
	ctx.fillText("● EN LIGNE", cx, 362);
	ctx.fillStyle = "#ffb703";
	ctx.font = `58px "${FONT}"`;
	ctx.fillText(uptime, cx, 440, W - 80);

	rows.forEach(([label, value], i) => {
		const y = 480 + i * 60;
		ctx.fillStyle = "rgba(255,255,255,0.09)";
		ctx.fillRect(60, y, W - 120, 50);
		ctx.font = `28px "${FONT}"`;
		ctx.textAlign = "left";
		ctx.fillStyle = "#c9c9e8";
		ctx.fillText(label, 90, y + 35);
		ctx.textAlign = "right";
		ctx.fillStyle = "#ffffff";
		ctx.fillText(value, W - 90, y + 35, 560);
	});

	const stream = Readable.from([canvas.toBuffer("image/png")], { objectMode: false });
	stream.path = "uptime.png";
	return stream;
}

module.exports = {
	config: {
		name: "uptime",
		aliases: ["up", "upt"],
		version: "3.0",
		author: "Camille Uchiha",
		countDown: 5,
		role: 0,
		description: { en: "Bot uptime card", fr: "Carte d'état du bot" },
		category: "system",
		guide: { en: "{pn}", fr: "{pn}" }
	},

	onStart: async function ({ api, message, usersData }) {
		const botID = api.getCurrentUserID();
		const botName = (await usersData.getName(botID).catch(() => null)) || global.GoatBot.config.nickNameBot || "Mini bot";
		const uptime = duration(process.uptime());
		const rows = [
			["Mémoire du bot", `${Math.round(process.memoryUsage().rss / 1048576)} Mo`],
			["Serveur allumé depuis", duration(os.uptime())],
			["Commandes", String(global.GoatBot.commands.size)],
			["Heure", new Date().toLocaleString("fr-FR", { timeZone: global.GoatBot.config.timeZone || "Africa/Abidjan" })]
		];
		const text = `『 ⏱️ UPTIME 』\nEn ligne depuis ${uptime}`;
		try {
			return await message.reply({ body: text, attachment: await card({ botID, botName, usersData, rows, uptime }) });
		} catch (e) {
			console.error("[uptime]", e.message);
			return message.reply(text);
		}
	}
};
