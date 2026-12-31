const fs = require("fs-extra");
const { utils } = global;

// le décor est ajouté automatiquement par func/style.js
const carte = (titre, corps) => `『 ${titre} 』\n${corps}`;

const fiche = threadID => {
	const groupe = utils.getPrefix(threadID);
	return carte("🔑 PRÉFIXE", `Ici : ${groupe}\nMenu : ${groupe}help`);
};

module.exports = {
	config: {
		name: "prefix",
		version: "4.2",
		author: "Aminul Sardar, style : Camille Uchiha",
		countDown: 5,
		role: 0,
		description: { fr: "Voir ou changer le préfixe du bot", en: "View or change the bot prefix" },
		category: "config",
		guide: {
			fr: "{pn} : voir le préfixe\n{pn} <symbole> : changer dans ce groupe\n{pn} <symbole> -g : changer partout (admin du bot)\n{pn} reset : réinitialiser\n{pn} lock | unlock : bloquer ou débloquer (admin du bot)",
			en: "{pn}: view the prefix\n{pn} <symbol>: change it in this chat\n{pn} <symbol> -g: change it everywhere (bot admin)\n{pn} reset: reset"
		}
	},

	onStart: async function ({ message, role, args, commandName, event, threadsData }) {
		if (!args[0])
			return message.reply(fiche(event.threadID));

		// Verrou du préfixe dans ce groupe (admins du bot seulement)
		const action = args[0].toLowerCase();
		if (action === "lock" || action === "unlock") {
			if (role < 2)
				return message.reply(carte("⛔ REFUSÉ", "Seul un admin du bot peut bloquer ou débloquer le préfixe."));
			await threadsData.set(event.threadID, action === "lock", "data.prefixLock");
			return message.reply(action === "lock"
				? carte("🔒 PRÉFIXE BLOQUÉ", "Personne ne peut le changer ici.")
				: carte("🔓 PRÉFIXE DÉBLOQUÉ", "Il peut de nouveau être changé."));
		}

		if (await threadsData.get(event.threadID, "data.prefixLock"))
			return message.reply(carte("🔒 PRÉFIXE BLOQUÉ", "Un admin du bot doit d'abord le débloquer."));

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
		if (event.userID !== author)
			return message.reply("╭─────────────•┈┈\n│ 🚫 𝐎𝐧𝐥𝐲 𝐭𝐡𝐞 𝐩𝐞𝐫𝐬𝐨𝐧 𝐰𝐡𝐨 𝐫𝐞𝐪𝐮𝐞𝐬𝐭𝐞𝐝 𝐭𝐡𝐢𝐬 𝐜𝐡𝐚𝐧𝐠𝐞 𝐜𝐚𝐧 𝐜𝐨𝐧𝐟𝐢𝐫𝐦 𝐢𝐭.\n╰─────────────•┈┈");
		global.GoatBot.onReaction.delete(messageID);
		// le préfixe a pu être bloqué après la demande
		if (await threadsData.get(event.threadID, "data.prefixLock"))
			return message.reply(carte("🔒 PRÉFIXE BLOQUÉ", "Changement annulé."));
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
