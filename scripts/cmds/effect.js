const { EFFETS } = require("../../func/effects");
const { regler, effetDe, liste } = require("../../func/effetsCmd");

const EMOJIS = { hearts: "💕", gift: "🎁", confetti: "🎉", fire: "🔥" };

const ALIAS = {
	heart: "hearts", love: "hearts", coeur: "hearts", cœur: "hearts", coeurs: "hearts", amour: "hearts",
	present: "gift", box: "gift", cadeau: "gift",
	party: "confetti", celebration: "confetti", confettis: "confetti", fete: "confetti", fête: "confetti",
	flame: "fire", hot: "fire", feu: "fire"
};

function trouver(saisie) {
	const cle = String(saisie || "").toLowerCase();
	if (EFFETS[cle]) return cle;
	if (ALIAS[cle]) return ALIAS[cle];
	return Object.keys(EFFETS).find(k => String(EFFETS[k][0]) === cle) || null;
}

module.exports = {
	config: {
		name: "effect",
		aliases: ["texteffect", "fx", "effact", "effet"],
		version: "1.1",
		author: "RS. RIFAT",
		countDown: 3,
		role: 0,
		description: {
			en: "Send a message with a Messenger effect",
			fr: "Envoyer un message avec un effet Messenger"
		},
		category: "tools",
		guide: {
			en: "   {pn} <effect> <message>\n   {pn} <effect> (reply to a message)\n   {pn} random <message>",
			fr: "   {pn} <effet> <message>\n   {pn} <effet> (en réponse à un message)\n   {pn} random <message>"
		}
	},

	onStart: async function ({ api, event, args, message, commandName, role }) {
		const { threadID, messageID, messageReply } = event;
		const pn = (global.utils?.getPrefix?.(threadID) || global.GoatBot?.config?.prefix || "") + commandName;
		const sous = String(args[0] || "").toLowerCase();

		// réglage des effets par commande (admins du bot)
		if (sous === "config") {
			const lignes = Object.entries(liste()).map(([c, e]) => `${EMOJIS[e] || "✨"} ${c} : ${e}`).join("\n");
			return message.reply(`⚙️ Effets par commande\n${lignes || "Aucun réglage"}`);
		}
		if (sous === "set" || sous === "off") {
			if (role < 2) return message.reply("⛔ Réservé aux admins du bot");
			const saisie = String(args[1] || "").toLowerCase();
			const commande = global.GoatBot.commands.has(saisie) ? saisie : global.GoatBot.aliases.get(saisie);
			if (!commande) return message.reply(`❌ Commande introuvable : ${saisie || "?"}\n⚡ ${pn} set <commande> <effet>`);
			if (sous === "off") {
				const avait = effetDe(commande);
				regler(commande);
				return message.reply(avait ? `✅ Effet retiré de ${commande}` : `ℹ️ ${commande} n'avait pas d'effet`);
			}
			const choisi = trouver(args[2]);
			if (!choisi || !EMOJIS[choisi]) return message.reply(`❌ Effet à choisir : ${Object.keys(EMOJIS).join(", ")}`);
			regler(commande, choisi);
			return message.reply(`✅ ${commande} : ${EMOJIS[choisi]} ${choisi}`);
		}

		if (!sous || sous === "list" || sous === "help") {
			return message.reply("🎭 Effets\n" +
				Object.keys(EMOJIS).map(k => `${EMOJIS[k]} ${k}`).join("\n") +
				`\n\n⚡ ${pn} <effet> <message>\n💬 ${pn} <effet> (en réponse)\n🎲 ${pn} random <message>\n⚙️ ${pn} set <commande> <effet>\n🚫 ${pn} off <commande>\n📋 ${pn} config`);
		}

		const noms = Object.keys(EMOJIS);
		const effet = sous === "random" ? noms[Math.floor(Math.random() * noms.length)] : trouver(sous);
		if (!effet) return message.reply(`❌ Effet introuvable : ${args[0]}\n📋 ${pn} list`);

		// le texte tapé garde ses retours à la ligne
		const saisi = String(event.body || "").split(args[0]).slice(1).join(args[0]).trim();
		const texte = saisi || String(messageReply?.body || "").trim();
		if (!texte) return message.reply(`ℹ️ ${pn} ${effet} ton message\n💬 ou réponds à un message`);

		try {
			await api.sendMessage({ body: texte, textEffect: effet, brut: true }, threadID, null, messageID);
		}
		catch (err) {
			console.error("[effect]", err?.message || err);
			await message.reply(`⚠️ Effet non envoyé : ${err?.message || err}`);
			await message.reply(texte);
		}
	}
};
