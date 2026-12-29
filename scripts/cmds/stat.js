module.exports = {
  config: {
    name: "stats",
    aliases: ["stat","time"],
    version: "1.0",
    author: "Aminul Sardar",
    role: 0,
    shortDescription: {
      en: "stats",
      fr: "Afficher les statistiques du bot",
    },
    longDescription: {
      en: "shows stats of bot.",
      fr: "Afficher les statistiques générales du bot.",
    },
    category: "system",
    guide: {
      en: "Use {p}stats to see stats of bot.",
      fr: "Utilise {p}stats pour consulter les statistiques du bot.",
    },
  },

  onStart: async function ({ api, event, args, usersData, threadsData }) {
    try {
      const allUsers = await usersData.getAll();
      const allThreads = await threadsData.getAll();
      const uptime = process.uptime();

      const hours = Math.floor(uptime / 3600);
      const minutes = Math.floor((uptime % 3600) / 60);
      const seconds = Math.floor(uptime % 60);

      const uptimeString = `${hours}Hrs ${minutes}min ${seconds}sec`;

      const currentDate = new Date();
      const options = { year: "numeric", month: "numeric", day: "numeric" };
      const date = currentDate.toLocaleDateString("en-US", options);
      const time = currentDate.toLocaleTimeString("en-US", {
        timeZone: "Asia/Kathmandu",
        hour12: true,
      });

      const timeStart = Date.now();
      await api.sendMessage({
        body: "Patiente un instant… 🌝",
      }, event.threadID);

      const ping = Date.now() - timeStart;

      let pingStatus = "Connexion lente : vérifie ton réseau.";
      if (ping < 400) {
        pingStatus = "Connexion fluide.";
      }

      // Assuming global.utils.getStreamFromURL(img) is correctly defined
      const imgURL= "https://i.imgur.com/MEYPUFF.jpg";
      const attachment = await global.utils.getStreamFromURL(imgURL);

      api.sendMessage({
        body: `👾 | Temps de fonctionnement du bot\n☞ ${uptimeString}\n\n📅 | Date : ${date}\n\n⏰ | Heure : ${time}\n\n🐉 | Nombre total d’utilisateurs\n☞ ${allUsers.length}\n\n🌸 | Nombre de groupes\n☞ ${allThreads.length}\n\n🌝 | Latence : ${ping} ms\n\nÉtat de la connexion : ${pingStatus}`,
        attachment: attachment,
      }, event.threadID);
    } catch (error) {
      console.error(error);
      api.sendMessage("Une erreur est survenue lors de la récupération des statistiques.", event.threadID);
    }
  }
};