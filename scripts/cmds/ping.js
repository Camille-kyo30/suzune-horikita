function dossier(name, quote) {
  return `┌───[ 🪻 𝐇𝐎𝐑𝐈𝐊𝐈𝐓𝐀 // 𝐃𝐎𝐒𝐒𝐈𝐄𝐑 ]───┐\n` +
    `│ 👤 Agent : ${name}\n` +
    `│ 📝 Note  : « ${quote} »\n` +
    `└───[ ⚖️ 𝐒𝐓𝐀𝐓𝐔𝐓 : 𝐍𝐎𝐌𝐈𝐍𝐀𝐋 ]─────┘`;
}

module.exports = {
  config: {
    name: "ping",
    aliases: ["ms"],
    version: "1.0",
    author: "Aminul Sardar",
    role: 0,
    shortDescription: { en: "Displays the current ping of the bot's system.", fr: "Afficher la latence actuelle du bot." },
    longDescription: { en: "Displays the current ping of the bot's system.", fr: "Mesure la latence actuelle du bot en millisecondes." },
    category: "System",
    guide: {
      en: "Use {p}ping to check the current ping of the bot's system.",
      fr: "Utilise {p}ping pour vérifier la latence actuelle du bot."
    }
  },
  onStart: async function ({ api, event }) {
    const timeStart = Date.now();
    await api.sendMessage(dossier("PING", "Vérification de la latence du bot…"), event.threadID);
    const ping = Date.now() - timeStart;
    return api.sendMessage(dossier("PING", `Latence actuelle : ${ping} ms.`), event.threadID);
  }
};
