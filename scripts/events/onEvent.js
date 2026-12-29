const allOnEvent = global.GoatBot.onEvent;

module.exports = {
	config: {
		name: "onEvent",
		version: "1.1",
		author: "Aminul Sardar",
		description: "Parcourt les événements de global.GoatBot.onEvent et exécute ceux qui sont concernés.",
		category: "events"
	},

	onStart: async ({ api, args, message, event, threadsData, usersData, dashBoardData, threadModel, userModel, dashBoardModel, role, commandName }) => {
		for (const item of allOnEvent) {
			if (typeof item === "string")
				continue; // Ignore les chaînes : elles représentent des noms d’événements déjà exécutés par le gestionnaire.
			item.onStart({ api, args, message, event, threadsData, usersData, threadModel, dashBoardData, userModel, dashBoardModel, role, commandName });
		}
	}
};