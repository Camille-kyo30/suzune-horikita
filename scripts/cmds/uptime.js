module.exports = {
  config: {
    name: "uptime",
    aliases: ["up", "upt"],
    version: "1.2",
    author: "Aminul Sardar",
    role: 0,
    shortDescription: {
      en: "Displays the bot's uptime.",
      fr: "Afficher depuis combien de temps le bot fonctionne."
    },
    longDescription: {
      en: "Shows how long the bot has been running in days, hours, minutes, and seconds.",
      fr: "Indiquer la durée de fonctionnement du bot en jours, heures, minutes et secondes."
    },
    category: "System",
    guide: {
      en: "Type {p}uptime to see how long the bot has been running.",
      fr: "Utilise {p}uptime pour connaître la durée de fonctionnement du bot."
    }
  },

  onStart: async function ({ api, event }) {
    const uptime = process.uptime();

    const days = Math.floor(uptime / 86400);
    const hours = Math.floor((uptime % 86400) / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);

    const uptimeString = `${days}d ${hours}h ${minutes}m ${seconds}s`;

    const message = `
🤖 Informations sur le fonctionnement du bot 🤖

⏳ Durée totale de fonctionnement :
💫 ${uptimeString}

👑 Créateur du bot : Aminulsardar
`;

    return api.sendMessage(message, event.threadID);
  }
};
