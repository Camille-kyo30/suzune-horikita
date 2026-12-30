module.exports = {
  config: {
    name: "wl",
    aliases: ["whitelist"],
    version: "1.0",
    author: "Camille Uchiha",
    countDown: 5,
    role: 2,
    description: {
      fr: "Gérer la liste blanche (whitelist) des utilisateurs ou fils Messenger",
      en: "Manage the whitelist for Messenger users or threads"
    },
    category: "owner",
    guide: {
      fr: "{pn} add <uid|tid> | {pn} remove <uid|tid> | {pn} list",
      en: "{pn} add <uid|tid> | {pn} remove <uid|tid> | {pn} list"
    }
  },

  onStart: async function ({ message, args, threadsData, usersData, event }) {
    const sub = (args[0] || "").toLowerCase();
    const targetId = args[1] || event.threadID;

    if (!sub || !["add", "remove", "list"].includes(sub)) {
      return message.reply("Utilisation : wl add <id> | wl remove <id> | wl list");
    }

    if (sub === "list") {
      const allThreads = await threadsData.getAll();
      const whitelistedThreads = allThreads
        .filter((t) => t.data && t.data.whitelist === true)
        .map((t) => t.threadID);

      const allUsers = await usersData.getAll();
      const whitelistedUsers = allUsers
        .filter((u) => u.data && u.data.whitelist === true)
        .map((u) => u.userID);

      return message.reply(
        `📋 Liste blanche actuelle :\n• Threads (${whitelistedThreads.length}) : ${whitelistedThreads.join(", ") || "aucun"}\n• Users (${whitelistedUsers.length}) : ${whitelistedUsers.join(", ") || "aucun"}`
      );
    }

    if (!targetId) {
      return message.reply("Veuillez fournir un identifiant valide.");
    }

    const isThread = await threadsData.get(targetId).catch(() => null);
    if (isThread) {
      const currentData = isThread.data || {};
      const nextState = sub === "add";
      await threadsData.set(targetId, { ...currentData, whitelist: nextState }, "data");
      return message.reply(
        nextState
          ? `✅ Thread ${targetId} ajouté à la whitelist.`
          : `🗑️ Thread ${targetId} retiré de la whitelist.`
      );
    }

    const userExists = await usersData.get(targetId).catch(() => null);
    if (userExists || /^\d+$/.test(String(targetId))) {
      const currentData = (userExists && userExists.data) || {};
      const nextState = sub === "add";
      if (userExists) {
        await usersData.set(targetId, { ...currentData, whitelist: nextState }, "data");
      } else {
        await usersData.create(targetId, { data: { whitelist: nextState } });
      }
      return message.reply(
        nextState
          ? `✅ Utilisateur ${targetId} ajouté à la whitelist.`
          : `🗑️ Utilisateur ${targetId} retiré de la whitelist.`
      );
    }

    return message.reply("Impossible de trouver ou mettre à jour cet identifiant.");
  }
};
