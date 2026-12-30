const fs = require("fs-extra");

const frame = body => `🎀 Mini bot 🎀\n╔═══『 🔇 LISTE BLANCHE 』═══╗\n\n${body}\n\n╚════════════════╝`;

module.exports = {
  config: {
    name: "wl",
    aliases: ["whitelist"],
    version: "2.0.0",
    author: "Camille Uchiha",
    countDown: 3,
    role: 2,
    description: { fr: "Rend le bot silencieux sauf pour les admins et les utilisateurs autorisés", en: "Silence the bot except for admins and allowed users" },
    category: "owner",
    guide: { en: "{pn} on | off\n{pn} add | remove (réponse, mention ou UID)\n{pn} list" }
  },

  onStart: async function ({ message, event, args, usersData }) {
    const config = global.GoatBot.config;
    config.whiteListMode = config.whiteListMode || { enable: false, whiteListIds: [] };
    const wl = config.whiteListMode;
    wl.whiteListIds = (wl.whiteListIds || []).map(String);
    const save = () => fs.writeFileSync(global.client.dirConfig, JSON.stringify(config, null, 2));
    const nameOf = async id => (await usersData.getName(id).catch(() => null)) || "Inconnu";
    const sub = (args[0] || "").toLowerCase();

    if (sub === "on" || sub === "off") {
      wl.enable = sub === "on";
      save();
      return message.reply(frame(wl.enable
        ? "🔇 Activée : je ne réponds plus qu'aux admins et aux autorisés."
        : "🔊 Désactivée : je réponds à tout le monde."));
    }

    if (sub === "add" || sub === "remove") {
      const mentions = Object.keys(event.mentions || {});
      const ids = event.messageReply ? [event.messageReply.senderID]
        : mentions.length ? mentions
        : args.slice(1).filter(a => /^\d+$/.test(a));
      if (!ids.length) return message.reply(frame("Réponds à un message, mentionne quelqu'un ou donne son UID."));
      const lines = [];
      for (const id of ids.map(String)) {
        const has = wl.whiteListIds.includes(id);
        if (sub === "add" && !has) wl.whiteListIds.push(id);
        if (sub === "remove") wl.whiteListIds = wl.whiteListIds.filter(x => x !== id);
        const state = sub === "add" ? (has ? "ℹ️ déjà autorisé" : "✅ autorisé") : (has ? "🗑️ retiré" : "ℹ️ n'était pas dans la liste");
        lines.push(`${await nameOf(id)} (${id}) : ${state}`);
      }
      save();
      return message.reply(frame(lines.join("\n")));
    }

    if (sub === "list") {
      const users = await Promise.all(wl.whiteListIds.map(async (id, i) => `${i + 1}. ${await nameOf(id)} (${id})`));
      return message.reply(frame(`État : ${wl.enable ? "🔇 activée" : "🔊 désactivée"}\n\n${users.join("\n") || "Aucun utilisateur ajouté."}`));
    }

    return message.reply(frame("wl on / off\nwl add / remove (réponse, mention ou UID)\nwl list"));
  }
};
