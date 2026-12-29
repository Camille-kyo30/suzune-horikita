module.exports = {
	config: {
		name: "unsend",
		aliases: ["unsent", "uns"],
		version: "1.0",
		author: "Aminul Sardar",
		countDown: 5,
		role: 0,
		description: { en: "Unsend bot's message", fr: "Supprimer un message envoyé par le bot" },
		category: "box chat",
		guide: { en: "reply the message you want to unsend and call the command {pn}", fr: "Réponds au message du bot à supprimer, puis utilise {pn}." }
	},

	onStart: async function ({ message, event, api }) {
		if (!event.messageReply || event.messageReply.senderID != api.getCurrentUserID())
			return message.reply("Réponds au message du bot que tu souhaites supprimer.");
		message.unsend(event.messageReply.messageID);
	}
};
