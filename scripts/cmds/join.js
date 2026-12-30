module.exports = {
  config: {
    name: "join",
    aliases: ["rejoindre"],
    version: "1.0.0",
    author: "Camille Uchiha",
    countDown: 5,
    role: 2,
    description: { fr: "Rejoindre un groupe où le bot se trouve", en: "Join a group the bot is in" },
    category: "owner",
    guide: { en: "{pn}, puis réponds avec le numéro du groupe" }
  },

  onStart: async function ({ api, message, event, commandName }) {
    let groups;
    try {
      const list = await api.getThreadList(100, null, ["INBOX"]);
      groups = list.filter(t => t.isGroup && t.isSubscribed !== false).slice(0, 30);
    } catch (e) {
      console.error("[join]", e.message || e);
      return message.reply("❌ Impossible de lire la liste des groupes.");
    }
    if (!groups.length) return message.reply("Je ne suis dans aucun groupe.");

    const lines = groups.map((t, i) => `${i + 1}. ${t.name || "Sans nom"} (${t.participantIDs?.length || "?"} membres)`).join("\n");
    message.reply(`👥 Mes groupes :\n\n${lines}\n\nRéponds avec le numéro du groupe à rejoindre.`, (err, info) => {
      if (err || !info) return;
      global.GoatBot.onReply.set(info.messageID, { commandName, author: event.senderID, groups });
    });
  },

  onReply: async function ({ api, message, event, Reply }) {
    if (event.senderID !== Reply.author) return;
    const group = Reply.groups[Number((event.body || "").trim()) - 1];
    if (!group) return message.reply("❌ Numéro invalide.");
    const name = group.name || "Sans nom";

    try {
      const info = await api.getThreadInfo(group.threadID);
      if (info.participantIDs.includes(event.senderID)) return message.reply(`ℹ️ Tu es déjà dans « ${name} ».`);
      await api.addUserToGroup(event.senderID, group.threadID);
      const approval = info.approvalMode && !(info.adminIDs || []).some(a => (a.id || a) == api.getCurrentUserID());
      return message.reply(approval
        ? `⏳ Demande envoyée pour « ${name} » : un admin du groupe doit l'approuver.`
        : `✅ Je t'ai ajouté à « ${name} ».`);
    } catch (e) {
      console.error("[join]", e.message || e);
      return message.reply(`❌ Impossible de t'ajouter à « ${name} ». Ajoute le bot en ami puis réessaie (vérifie aussi ses messages en attente).`);
    }
  }
};
