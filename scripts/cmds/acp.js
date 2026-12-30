// Accepte une demande avec la requête utilisée par le acp.js classique de GoatBot
async function accept(api, userID) {
  const res = await api.httpPost("https://www.facebook.com/api/graphql/", {
    av: api.getCurrentUserID(),
    fb_api_caller_class: "RelayModern",
    fb_api_req_friendly_name: "FriendingCometFriendRequestConfirmMutation",
    doc_id: "3147613905362928",
    variables: JSON.stringify({
      input: {
        source: "friends_tab",
        actor_id: api.getCurrentUserID(),
        friend_requester_id: userID,
        client_mutation_id: String(Math.floor(Math.random() * 19) + 1)
      },
      scale: 3,
      refresh_num: 0
    })
  });
  const data = JSON.parse(String(res).replace("for (;;);", "").split("\n")[0]);
  if (data.errors || data.error) throw new Error(data.errors?.[0]?.message || data.errorSummary || "Refus de Facebook");
}

module.exports = {
  config: {
    name: "acp",
    aliases: ["accept"],
    version: "1.1.0",
    author: "Camille Uchiha",
    countDown: 5,
    role: 2,
    description: { fr: "Accepter les invitations d'amis reçues par le bot", en: "Accept the bot's friend requests" },
    category: "owner",
    guide: { en: "{pn}, puis réponds : 1 2 | all" }
  },

  onStart: async function ({ api, message, event, commandName }) {
    if (!api.friend) return message.reply("❌ Cette commande a besoin de mini-fca.");
    let list;
    try { list = await api.friend.requests(); }
    catch (e) {
      console.error("[acp]", e.message);
      return message.reply("❌ Impossible de lire les invitations.");
    }
    if (!list.length) return message.reply("✅ Aucune invitation en attente.");

    const shown = list.slice(0, 20);
    const lines = shown.map((u, i) => `${i + 1}. ${u.name}\n${u.userID}`).join("\n\n");
    message.reply(`📨 Invitations reçues :\n\n${lines}\n\nRéponds avec les numéros (ex : 1 2) ou all pour tout accepter.`, (err, info) => {
      if (err || !info) return;
      global.GoatBot.onReply.set(info.messageID, { commandName, author: event.senderID, list: shown });
    });
  },

  onReply: async function ({ api, message, event, Reply }) {
    if (event.senderID !== Reply.author) return;
    const words = (event.body || "").trim().toLowerCase().split(/[\s,]+/);
    const picked = words[0] === "all"
      ? Reply.list
      : [...new Set(words)].map(n => Reply.list[Number(n) - 1]).filter(Boolean);
    if (!picked.length) return message.reply("❌ Numéro invalide. Exemple : 1 2 ou all");
    global.GoatBot.onReply.delete(event.messageReply.messageID);

    const done = [], failed = [];
    for (const u of picked) {
      try {
        await accept(api, u.userID);
        done.push(u.name);
      } catch (e) {
        console.error("[acp]", u.userID, e.message);
        failed.push(u.name);
      }
      // pause pour éviter que Facebook bloque le compte
      if (picked.length > 1) await new Promise(r => setTimeout(r, 2000));
    }
    return message.reply(`✅ Acceptées : ${done.join(", ") || "aucune"}${failed.length ? `\n❌ Échecs : ${failed.join(", ")}` : ""}`);
  }
};
