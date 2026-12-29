module.exports = {
	config: {
		name: "kick",
		version: "1.4",
		author: "Aminul Sardar",
		countDown: 5,
		role: 1,
		description: {
			en: "Kick members out of the group chat",
			fr: "Exclure les membres mentionnés ou l’auteur du message auquel tu réponds"
			fr: "Exclure des membres de la conversation de groupe"
		},
		category: "box chat",
		guide: {
			en: "{pn} @tags — use to kick tagged members",
			fr: "{pn} @mentions : exclure les membres mentionnés\n{pn} (en réponse à un message) : exclure son auteur"
			fr: "{pn} @mentions — exclure les membres mentionnés"
		}
	},

	onStart: async function ({ message, event, args, threadsData, api }) {
		const adminIDs = await threadsData.get(event.threadID, "adminIDs");
		if (!adminIDs.includes(event.senderID))
			return message.reply("❌ Seuls les administrateurs du groupe peuvent utiliser cette commande.");
		if (!adminIDs.includes(api.getCurrentUserID()))
			return message.reply("❌ Donne d’abord les droits d’administrateur au bot pour utiliser cette commande.");

		async function kickAndCheckError(uid) {
			try {
				const userInfo = await api.getUserInfo(uid);
				const name = userInfo[uid]?.name || "Utilisateur inconnu";
				await api.removeUserFromGroup(uid, event.threadID);
				message.reply(`✅ ${name} a été exclu du groupe.`);
			} catch (e) {
				message.reply("⚠️ Impossible d’exclure cet utilisateur. Vérifie que le bot possède les droits d’administrateur.");
				return "ERROR";
			}
		}

		if (!args[0]) {
			if (!event.messageReply)
				return message.reply("⚠️ Mentionne l’utilisateur à exclure ou réponds à l’un de ses messages.");
			await kickAndCheckError(event.messageReply.senderID);
		} else {
			const uids = Object.keys(event.mentions);
			if (uids.length === 0)
				return message.reply("⚠️ Mentionne au moins un utilisateur à exclure.");
			if (await kickAndCheckError(uids.shift()) === "ERROR")
				return;
			for (const uid of uids)
				api.removeUserFromGroup(uid, event.threadID);
		}
	}
};
