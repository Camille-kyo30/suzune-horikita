const { getPrefix } = global.utils;
const { commands, aliases } = global.GoatBot;

// le décor est ajouté automatiquement par func/style.js
const carte = (titre, corps) => `『 ${titre} 』\n${corps}`;

// Texte d'un champ écrit soit en chaîne, soit par langue
const texte = v => typeof v === "string" ? v : v?.fr || v?.en || v?.vi || "";

module.exports = {
	config: {
		name: "help",
		version: "4.0",
		author: "Aminul Sardar, style : Camille Uchiha",
		countDown: 5,
		role: 0,
		description: { fr: "Afficher les commandes et leur utilisation", en: "View all commands and usage" },
		category: "info",
		guide: { fr: "{pn}\n{pn} <nom de commande>", en: "{pn}\n{pn} <command name>" }
	},

	onStart: async function ({ message, args, event, role }) {
		const prefix = getPrefix(event.threadID);

		// Fiche d'une commande
		if (args[0] && isNaN(args[0])) {
			const demande = args[0].toLowerCase();
			const command = commands.get(demande) || commands.get(aliases.get(demande));
			if (!command)
				return message.reply(carte("⚠️ 𝐈𝐍𝐓𝐑𝐎𝐔𝐕𝐀𝐁𝐋𝐄", `La commande « ${args[0]} » n'existe pas.\nTape ${prefix}help pour voir la liste.`));

			const cfg = command.config;
			const acces = cfg.role == 0 ? "Tout le monde" : cfg.role == 1 ? "Admins du groupe" : "Admins du bot";
			const usage = (texte(cfg.guide) || "{pn}").split("{pn}").join(prefix + cfg.name);

			return message.reply(carte("📘 𝐅𝐈𝐂𝐇𝐄",
				`◆ Nom : ${cfg.name}\n` +
				`◆ Rôle : ${texte(cfg.description) || texte(cfg.shortDescription) || "Aucune description"}\n` +
				`◆ Accès : ${acces}\n` +
				`◆ Alias : ${[].concat(cfg.aliases || []).join(", ") || "aucun"}\n` +
				`◆ Version : ${cfg.version || "1.0"}\n` +
				`◆ Auteur : ${cfg.author || "Inconnu"}\n\n` +
				`✎ Utilisation :\n${usage}`));
		}

		// Toutes les commandes en un seul message, rangées par catégorie
		const groupes = {};
		for (const [name, c] of commands) {
			if ((c.config.role || 0) > 1 && role < c.config.role) continue;
			const cat = String(c.config.category || "autres").trim().toUpperCase();
			(groupes[cat] = groupes[cat] || []).push(name);
		}
		const lignes = Object.keys(groupes).sort()
			.map(cat => `📂 ${cat}\n${groupes[cat].sort().join(" • ")}`)
			.join("\n");
		const total = Object.values(groupes).reduce((n, l) => n + l.length, 0);

		return message.reply(carte("📚 COMMANDES", `${lignes}\nTotal : ${total}\nDétails : ${prefix}help <nom>`));
	}
};
