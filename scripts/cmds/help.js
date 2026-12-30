const { getPrefix } = global.utils;
const { commands, aliases } = global.GoatBot;

const PAR_PAGE = 10;
const CITATIONS = [
	"Choisis bien. Je ne répéterai pas.",
	"Lire la notice t'évitera des erreurs.",
	"Les résultats parlent mieux que les mots.",
	"Un bon élève connaît ses outils."
];

const carte = (titre, corps) =>
	`♟️ ─ 𝐒𝐔𝐙𝐔𝐍𝐄 𝐇𝐎𝐑𝐈𝐊𝐈𝐓𝐀 ─ ♟️\n` +
	`      ${titre}\n` +
	`▰▰▰▰▰▰▰▰▰▰▰▰▰▰\n\n` +
	`${corps}\n\n` +
	`▰▰▰▰▰▰▰▰▰▰▰▰▰▰\n` +
	`🖋️ « ${CITATIONS[Math.floor(Math.random() * CITATIONS.length)]} »\n` +
	`🎀 Mini bot`;

// Texte d'un champ écrit soit en chaîne, soit par langue
const texte = v => typeof v === "string" ? v : v?.fr || v?.en || v?.vi || "";

module.exports = {
	config: {
		name: "help",
		version: "3.0",
		author: "Aminul Sardar, style : Camille Uchiha",
		countDown: 5,
		role: 0,
		description: { fr: "Afficher les commandes et leur utilisation", en: "View all commands and usage" },
		category: "info",
		guide: { fr: "{pn} [page]\n{pn} <nom de commande>", en: "{pn} [page]\n{pn} <command name>" }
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

		// Liste paginée
		const liste = [...commands]
			.filter(([, c]) => (c.config.role || 0) <= 1 || role >= c.config.role)
			.map(([name]) => name)
			.sort();
		const total = Math.max(1, Math.ceil(liste.length / PAR_PAGE));
		const page = parseInt(args[0]) || 1;
		if (page < 1 || page > total)
			return message.reply(carte("⚠️ 𝐏𝐀𝐆𝐄", `La page ${page} n'existe pas.\nPages disponibles : 1 à ${total}.`));

		const debut = (page - 1) * PAR_PAGE;
		const lignes = liste.slice(debut, debut + PAR_PAGE)
			.map((name, i) => `${String(debut + i + 1).padStart(2, "0")} ┊ ${prefix}${name}`)
			.join("\n");

		return message.reply(carte("📚 𝐂𝐎𝐌𝐌𝐀𝐍𝐃𝐄𝐒",
			`${lignes}\n\n📄 Page ${page}/${total} • ${liste.length} commandes\n` +
			`➤ ${prefix}help ${page < total ? page + 1 : 1} : autre page\n` +
			`➤ ${prefix}help <nom> : détails`));
	}
};
