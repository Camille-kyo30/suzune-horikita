const fs = require("fs-extra");
const path = require("path");
const { createCanvas } = require("canvas");

// Carte 1000 x 500
function drawCard(x, { group, members, by }) {
	const W = 1000, H = 500;
	const g = x.createLinearGradient(0, 0, W, H);
	g.addColorStop(0, "#120a24"); g.addColorStop(1, "#4a1942");
	x.fillStyle = g; x.fillRect(0, 0, W, H);
	x.fillStyle = "rgba(255, 255, 255, 0.45)";
	for (let i = 0; i < 70; i++) {
		x.beginPath();
		x.arc((i * 263 + i * i * 71) % W, (i * 157 + i * i * 29) % H, 1 + (i % 3), 0, Math.PI * 2);
		x.fill();
	}
	x.strokeStyle = "#c084fc"; x.lineWidth = 8; x.strokeRect(18, 18, W - 36, H - 36);
	x.lineWidth = 2; x.strokeRect(34, 34, W - 68, H - 68);

	const write = (text, y, size, color) => {
		do { x.font = `bold ${size}px Arial`; } while (x.measureText(text).width > 860 && --size > 16);
		x.fillStyle = color; x.fillText(text, 500, y);
	};
	x.textAlign = "center";
	write("SUZUNE HORIKITA", 100, 28, "#c084fc");
	write("MISSION TERMINÉE", 190, 66, "#ffffff");
	write("Mini bot quitte le groupe", 250, 32, "#fbcfe8");
	write(group, 325, 40, "#fbbf24");
	write(`${members} membres`, 375, 26, "#cbd5e1");
	write(`Sur ordre de ${by}`, 430, 26, "#cbd5e1");
}

module.exports = {
	config: {
		name: "out",
		version: "1.0",
		author: "Camille Uchiha",
		countDown: 5,
		role: 2,
		description: { fr: "Faire quitter le bot d'un groupe", en: "Make the bot leave a group" },
		category: "owner",
		guide: { fr: "{pn} : quitter ce groupe\n{pn} <ID du groupe> : quitter un autre groupe", en: "{pn}: leave this group\n{pn} <group ID>: leave another group" }
	},

	onStart: async function ({ message, args, event, commandName, threadsData }) {
		const threadID = args[0] || event.threadID;
		if (!/^\d+$/.test(threadID))
			return message.reply("⚠️ ID de groupe invalide.");
		if (!args[0] && !event.isGroup)
			return message.reply("⚠️ Utilise cette commande dans un groupe ou donne son ID.");

		const data = await threadsData.get(threadID);
		const name = data?.threadName || threadID;
		return message.reply(`♟️ Quitter « ${name} » ?\nRéagis à ce message pour confirmer.`, (err, info) => {
			if (err) return;
			global.GoatBot.onReaction.set(info.messageID, { commandName, author: event.senderID, threadID, messageID: info.messageID });
		});
	},

	onReaction: async function ({ api, message, event, Reaction, threadsData, usersData }) {
		if (event.userID !== Reaction.author) return;
		global.GoatBot.onReaction.delete(Reaction.messageID);
		const { threadID } = Reaction;

		let file;
		try {
			const data = await threadsData.get(threadID);
			const group = data?.threadName || "Groupe";
			const members = (data?.members || []).filter(m => m.inGroup).length;
			const by = (await usersData.getName(event.userID)) || "un admin";
			const form = { body: "👋 Au revoir à tous.\n🎀 Mini bot" };

			try {
				const canvas = createCanvas(1000, 500);
				drawCard(canvas.getContext("2d"), { group, members, by });
				const dir = path.join(__dirname, "cache");
				await fs.ensureDir(dir);
				file = path.join(dir, `out_${threadID}.png`);
				await fs.writeFile(file, canvas.toBuffer("image/png"));
				form.attachment = fs.createReadStream(file);
			} catch (e) {
				console.error("[out] carte impossible :", e.message);
			}

			// la carte est envoyée avant de partir
			await api.sendMessage(form, threadID);
			await api.removeUserFromGroup(api.getCurrentUserID(), threadID);
			if (threadID !== event.threadID)
				await message.reply(`✅ J'ai quitté « ${group} ».`);
		} catch (e) {
			return message.reply(`❌ Impossible de quitter le groupe : ${e.error || e.message || e}`);
		} finally {
			if (file) setTimeout(() => fs.remove(file).catch(() => {}), 15000);
		}
	}
};
