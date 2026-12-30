const fs = require("fs-extra");
const { utils } = global;

const CITATIONS = [
	"Choisis bien. Je ne répéterai pas.",
	"Un bon élève connaît ses outils.",
	"La précision évite les erreurs."
];

const carte = (titre, corps) =>
	`♟️ ─ 𝐒𝐔𝐙𝐔𝐍𝐄 𝐇𝐎𝐑𝐈𝐊𝐈𝐓𝐀 ─ ♟️\n` +
	`      ${titre}\n` +
	`▰▰▰▰▰▰▰▰▰▰▰▰▰▰\n\n` +
	`${corps}\n\n` +
	`▰▰▰▰▰▰▰▰▰▰▰▰▰▰\n` +
	`🖋️ « ${CITATIONS[Math.floor(Math.random() * CITATIONS.length)]} »\n` +
	`🎀 Mini bot`;

const fiche = threadID => {
	const groupe = utils.getPrefix(threadID);
	return carte("🔑 𝐏𝐑𝐄́𝐅𝐈𝐗𝐄",
		`◆ Système : ${global.GoatBot.config.prefix}\n` +
		`◆ Ce groupe : ${groupe}\n\n` +
		`➤ ${groupe}help : voir les commandes\n` +
		`➤ ${groupe}prefix <symbole> : changer\n` +
		`➤ ${groupe}prefix reset : réinitialiser`);
};

module.exports = {
	config: {
		name: "prefix",
		version: "3.0",
		author: "Aminul Sardar, style : Camille Uchiha",
		countDown: 5,
		role: 0,
		description: { fr: "Voir ou changer le préfixe du bot", en: "View or change the bot prefix" },
		category: "config",
		guide: {
			fr: "{pn} : voir le préfixe\n{pn} <symbole> : changer dans ce groupe\n{pn} <symbole> -g : changer partout (admin du bot)\n{pn} reset : réinitialiser",
			en: "{pn}: view the prefix\n{pn} <symbol>: change it in this chat\n{pn} <symbol> -g: change it everywhere (bot admin)\n{pn} reset: reset"
		}
	},

	onStart: async function ({ message, role, args, commandName, event, threadsData }) {
		if (!args[0])
			return message.reply(fiche(event.threadID));

		if (args[0] === "reset") {
			await threadsData.set(event.threadID, null, "data.prefix");
			return message.reply(carte("♻️ 𝐑𝐄́𝐈𝐍𝐈𝐓𝐈𝐀𝐋𝐈𝐒𝐄́", `Préfixe par défaut rétabli : ${global.GoatBot.config.prefix}`));
		}

		const newPrefix = args[0];
		const setGlobal = args[1] === "-g";
		if (setGlobal && role < 2)
			return message.reply(carte("⛔ 𝐑𝐄𝐅𝐔𝐒𝐄́", "Seul un admin du bot peut changer le préfixe système."));

		const demande = `Nouveau préfixe : ${newPrefix}\nPortée : ${setGlobal ? "tout le bot" : "ce groupe"}\n\nRéagis à ce message pour confirmer.`;
		return message.reply(carte("❓ 𝐂𝐎𝐍𝐅𝐈𝐑𝐌𝐀𝐓𝐈𝐎𝐍", demande), (err, info) => {
			if (err) return;
			global.GoatBot.onReaction.set(info.messageID, { commandName, author: event.senderID, newPrefix, setGlobal, messageID: info.messageID });
		});
	},

	onReaction: async function ({ message, threadsData, event, Reaction }) {
		const { author, newPrefix, setGlobal, messageID } = Reaction;
		if (event.userID !== author) return;
		global.GoatBot.onReaction.delete(messageID);
		if (setGlobal) {
			global.GoatBot.config.prefix = newPrefix;
			fs.writeFileSync(global.client.dirConfig, JSON.stringify(global.GoatBot.config, null, 2));
		} else
			await threadsData.set(event.threadID, newPrefix, "data.prefix");
		return message.reply(carte("✅ 𝐂𝐎𝐍𝐅𝐈𝐑𝐌𝐄́", `Préfixe ${setGlobal ? "du bot" : "de ce groupe"} : ${newPrefix}`));
	},

	onChat: async function ({ event, message }) {
		if (event.body && event.body.trim().toLowerCase() === "prefix")
			return message.reply(fiche(event.threadID));
	}
};
