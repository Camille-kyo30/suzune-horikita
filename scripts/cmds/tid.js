module.exports = {
	config: {
		name: "tid",
		version: "1.2",
		author: "Aminul Sardar",
		countDown: 5,
		role: 0,
		description: {
			vi: "Xem id nhóm chat của bạn",
			en: "View threadID of your group chat",
			fr: "Afficher l’identifiant de la conversation de groupe"
		},
		category: "info",
		guide: {
			en: "{pn}",
			fr: "{pn}"
		}
	},

	onStart: async function ({ message, event }) {
		message.reply(event.threadID.toString());
	}
};
