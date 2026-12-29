module.exports = {
  config: {
    name: "ping",
    aliases: ["ms"],
    version: "1.0",
    author: "Aminul Sardar",
    role: 0,
    shortDescription: {
      en: "Displays the current ping of the bot's system.",
      fr: "Afficher la latence actuelle du bot."
    },
    longDescription: {
      en: "Displays the current ping of the bot's system.",
      fr: "Mesure la latence actuelle du bot en millisecondes."
    },
    category: "System",
    guide: {
      en: "Use {p}ping to check the current ping of the bot's system.",
      fr: "Utilise {p}ping pour vérifier la latence actuelle du bot."
    }
  },
  onStart: async function ({ api, event, args }) {
    const timeStart = Date.now();
    await api.sendMessage("Vérification de la latence du bot…", event.threadID);
    const ping = Date.now() - timeStart;
    api.sendMessage(`La latence actuelle est de ${ping} ms.`, event.threadID);
  }
};