const { EFFETS } = require("../../func/effects");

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

	onStart: async function ({ api, event, args, message, commandName }) {
		const { threadID, messageID, messageReply } = event;
		const pn = (global.utils?.getPrefix?.(threadID) || global.GoatBot?.config?.prefix || "") + commandName;
		const sous = String(args[0] || "").toLowerCase();

		if (!sous || sous === "list" || sous === "help") {
			return message.reply("🎭 Effets\n" +
				Object.keys(EMOJIS).map(k => `${EMOJIS[k]} ${k}`).join("\n") +
				`\n\n⚡ ${pn} <effet> <message>\n💬 ${pn} <effet> (en réponse)\n🎲 ${pn} random <message>`);
		}

		const noms = Object.keys(EMOJIS);
		const effet = sous === "random" ? noms[Math.floor(Math.random() * noms.length)] : trouver(sous);
		if (!effet) return message.reply(`❌ Effet introuvable : ${args[0]}\n📋 ${pn} list`);

		// le texte tapé garde ses retours à la ligne
		const saisi = String(event.body || "").split(args[0]).slice(1).join(args[0]).trim();
		const texte = saisi || String(messageReply?.body || "").trim();
		if (!texte) return message.reply(`ℹ️ ${pn} ${effet} ton message\n💬 ou réponds à un message`);

		try {
			await api.sendMessage({ body: texte, textEffect: effet }, threadID, null, messageID);
		}
		catch (err) {
			console.error("[effect]", err?.message || err);
			await message.reply(`⚠️ Effet non envoyé : ${err?.message || err}`);
			await message.reply(texte);
		}
	}
};
