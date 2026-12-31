const path = require("path");
const { Readable } = require("stream");
const Canvas = require("canvas");

const FONT = "BeVietnamPro-Bold";
try { Canvas.registerFont(path.join(__dirname, "assets/font/BeVietnamPro-Bold.ttf"), { family: FONT }); } catch (e) {}

const mediaTypes = ["photo", "png", "animated_image", "video", "audio"];

// Découpe un texte en lignes qui tiennent dans la largeur
function wrap(ctx, text, width, maxLines) {
	const lines = [];
	let line = "";
	for (const c of [...String(text).replace(/\s+/g, " ")]) {
		if (ctx.measureText(line + c).width > width && line) {
			const cut = line.lastIndexOf(" ");
			lines.push(cut > 0 ? line.slice(0, cut) : line);
			line = cut > 0 ? line.slice(cut + 1) : "";
		}
		line += c;
	}
	if (line) lines.push(line);
	if (lines.length > maxLines) {
		lines.length = maxLines;
		lines[maxLines - 1] += "…";
	}
	return lines;
}

// Renvoie l'image de la carte, ou null si le dessin échoue
async function card({ title, color, userID, name, group, groupID, groupPhoto, text, usersData }) {
	try {
		const W = 1000, H = group ? 750 : 600;
		const canvas = Canvas.createCanvas(W, H);
		const ctx = canvas.getContext("2d");
		const bg = ctx.createLinearGradient(0, 0, W, H);
		bg.addColorStop(0, "#0f0c29");
		bg.addColorStop(1, "#302b63");
		ctx.fillStyle = bg;
		ctx.fillRect(0, 0, W, H);
		ctx.fillStyle = color;
		ctx.fillRect(0, 0, W, 100);

		ctx.fillStyle = "#ffffff";
		ctx.font = `46px "${FONT}"`;
		ctx.textAlign = "center";
		ctx.fillText(title, W / 2, 66);

		ctx.save();
		ctx.beginPath();
		ctx.arc(150, 240, 95, 0, Math.PI * 2);
		ctx.clip();
		try {
			const avatar = await Canvas.loadImage(await usersData.getAvatarUrl(userID));
			ctx.drawImage(avatar, 55, 145, 190, 190);
		} catch (e) {
			ctx.fillStyle = "#4b4880";
			ctx.fillRect(55, 145, 190, 190);
			ctx.fillStyle = "#ffffff";
			ctx.font = `90px "${FONT}"`;
			ctx.fillText([...(name || "?")][0], 150, 272);
		}
		ctx.restore();

		ctx.textAlign = "left";
		ctx.fillStyle = "#ffffff";
		ctx.font = `40px "${FONT}"`;
		ctx.fillText(wrap(ctx, name || "Inconnu", 650, 1)[0], 290, 195);
		ctx.font = `28px "${FONT}"`;
		ctx.fillStyle = "#c9c9e8";
		const date = new Date().toLocaleString("fr-FR", { timeZone: global.GoatBot.config.timeZone || "Africa/Abidjan" });
		[`ID : ${userID}`, group ? "Depuis un groupe" : "Message privé", date]
			.forEach((l, i) => ctx.fillText(l, 290, 245 + i * 42));

		// Bloc du groupe d'où vient le message : photo, nom et ID
		const top = group ? 520 : 370;
		if (group) {
			ctx.fillStyle = "rgba(255,183,3,0.15)";
			ctx.fillRect(40, 360, W - 80, 140);
			ctx.save();
			ctx.beginPath();
			ctx.arc(150, 430, 55, 0, Math.PI * 2);
			ctx.clip();
			try {
				ctx.drawImage(await Canvas.loadImage(groupPhoto), 95, 375, 110, 110);
			} catch (e) {
				// groupe sans photo : initiale
				ctx.fillStyle = "#4b4880";
				ctx.fillRect(95, 375, 110, 110);
				ctx.fillStyle = "#ffffff";
				ctx.textAlign = "center";
				ctx.font = `55px "${FONT}"`;
				ctx.fillText([...group][0], 150, 450);
				ctx.textAlign = "left";
			}
			ctx.restore();
			ctx.fillStyle = "#ffb703";
			ctx.font = `34px "${FONT}"`;
			ctx.fillText(wrap(ctx, group, 650, 1)[0], 290, 420);
			ctx.fillStyle = "#c9c9e8";
			ctx.font = `28px "${FONT}"`;
			ctx.fillText(`ID du groupe : ${groupID}`, 290, 465);
		}

		ctx.fillStyle = "rgba(255,255,255,0.1)";
		ctx.fillRect(40, top, W - 80, 195);
		ctx.fillStyle = "#ffffff";
		ctx.font = `32px "${FONT}"`;
		wrap(ctx, text || "(pièce jointe)", W - 140, 4).forEach((l, i) => ctx.fillText(l, 70, top + 50 + i * 42));

		return canvas.toBuffer("image/png");
	} catch (e) {
		console.error("[notification]", e.message);
		return null;
	}
}

function picture(buffer) {
	const stream = Readable.from([buffer], { objectMode: false });
	stream.path = "notification.png";
	return stream;
}

module.exports = {
	config: {
		name: "notification",
		aliases: ["notify", "noti"],
		version: "3.0",
		author: "Camille Uchiha",
		countDown: 5,
		role: 2,
		description: { en: "Send an announcement to all groups", fr: "Envoyer une annonce à tous les groupes" },
		category: "owner",
		guide: { en: "{pn} <message>", fr: "{pn} <message>" },
		envConfig: { delayPerGroup: 1000 }
	},

	onStart: async function ({ message, api, event, args, commandName, envCommands, usersData, threadsData }) {
		const text = args.join(" ");
		const files = [...(event.attachments || []), ...(event.messageReply?.attachments || [])]
			.filter(a => mediaTypes.includes(a.type));
		if (!text && !files.length) return message.reply("Écris ton annonce après la commande.");

		const { senderID, threadID, isGroup } = event;
		const name = await usersData.getName(senderID);
		let group = null, groupPhoto = null;
		if (isGroup) {
			const info = await api.getThreadInfo(threadID).catch(() => null);
			const saved = await threadsData.get(threadID).catch(() => null);
			group = info?.threadName || saved?.threadName || "Sans nom";
			groupPhoto = info?.imageSrc || saved?.imageSrc;
		}
		const image = await card({ title: "ANNONCE", color: "#e85d04", userID: senderID, name, group, groupID: threadID, groupPhoto, text, usersData });

		const botID = api.getCurrentUserID();
		const groups = (await threadsData.getAll())
			.filter(t => t.isGroup && t.members?.find(m => m.userID == botID)?.inGroup);
		await message.reply(`Envoi à ${groups.length} groupe(s)…`);

		const delay = envCommands?.[commandName]?.delayPerGroup || 1000;
		let sent = 0, failed = 0;
		for (const t of groups) {
			try {
				// les flux ne se lisent qu'une fois : on les recrée pour chaque groupe
				const others = await global.utils.getStreamsFromAttachment(files);
				await api.sendMessage({
					body: `『 📢 ANNONCE 』\nDe : ${name}${isGroup ? `\nGroupe : ${group}` : ""}\n\n${text}`,
					attachment: [image && picture(image), ...others].filter(Boolean)
				}, t.threadID);
				sent++;
			} catch (e) {
				failed++;
				console.error("[notification]", t.threadID, e.message || e);
			}
			await new Promise(r => setTimeout(r, delay));
		}
		return message.reply(`✅ Envoyée à ${sent} groupe(s).${failed ? `\n❌ Échecs : ${failed}` : ""}`);
	}
};
