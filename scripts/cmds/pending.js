const frame = body => `🎀 Mini bot 🎀\n╔═══『 ⏳ EN ATTENTE 』═══╗\n\n${body}\n\n╚════════════════╝`;

async function getPending(api) {
  const spam = await api.getThreadList(100, null, ["OTHER"]).catch(() => []);
  const wait = await api.getThreadList(100, null, ["PENDING"]);
  const seen = new Set();
  return [...spam, ...wait].filter(t => t.isGroup && t.isSubscribed !== false && !seen.has(t.threadID) && seen.add(t.threadID));
}

module.exports = {
  config: {
    name: "pending",
    aliases: ["pnd"],
    version: "1.0.0",
    author: "Camille Uchiha",
    countDown: 5,
    role: 2,
    description: { fr: "Accepter ou refuser les groupes en attente", en: "Approve or refuse pending groups" },
    category: "owner",
    guide: { en: "{pn}, puis réponds : 1 2 (accepter) | all | refuser 1 2" }
  },

  onStart: async function ({ api, message, event, commandName }) {
    let list;
    try { list = await getPending(api); }
    catch (e) { return message.reply(frame("❌ Impossible de lire les demandes en attente.")); }
    if (!list.length) return message.reply(frame("✅ Aucun groupe en attente."));

    const shown = list.slice(0, 30);
    const lines = shown.map((t, i) => `${i + 1}. ${t.name || "Sans nom"}\n   ${t.threadID}`).join("\n");
    message.reply(frame(`${lines}\n\nTotal : ${list.length}\nRéponds :\n• 1 2 → accepter\n• all → tout accepter\n• refuser 1 2 → refuser`), (err, info) => {
      if (err || !info) return;
      global.GoatBot.onReply.set(info.messageID, { commandName, author: event.senderID, list: shown });
    });
  },

  onReply: async function ({ api, message, event, Reply }) {
    if (event.senderID !== Reply.author) return;
    const words = (event.body || "").trim().toLowerCase().split(/[\s,]+/);
    const refuse = words[0] === "refuser";
    if (refuse) words.shift();
    const picked = words[0] === "all"
      ? Reply.list
      : [...new Set(words)].map(n => Reply.list[Number(n) - 1]).filter(Boolean);
    if (!picked.length) return message.reply(frame("❌ Numéro invalide. Exemple : 1 2, all ou refuser 1"));

    const botID = api.getCurrentUserID();
    let ok = 0;
    const failed = [];
    for (const t of picked) {
      try {
        if (refuse) await api.removeUserFromGroup(botID, t.threadID);
        else await api.sendMessage("🎀 Mini bot est activé dans ce groupe !", t.threadID);
        ok++;
      } catch (e) { failed.push(t.name || t.threadID); }
    }
    global.GoatBot.onReply.delete(event.messageReply.messageID);
    return message.reply(frame(`${refuse ? "🗑️ Refusés" : "✅ Acceptés"} : ${ok}${failed.length ? `\n❌ Échecs : ${failed.join(", ")}` : ""}`));
  }
};
