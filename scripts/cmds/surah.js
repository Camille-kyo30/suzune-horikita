const axios = require("axios");

module.exports = {
  config: {
    name: "surah",
    aliases: ["surah"],
    version: "4.0",
    author: "Aminul Sardar",
    countDown: 5,
    role: 0,
    shortDescription: { en: "Get Surah info + audio", fr: "Obtenir les informations et l’audio d’une sourate" },
    longDescription: { en: "Fetch Surah information with translation and recitation", fr: "Afficher les informations d’une sourate, sa traduction et sa récitation" },
    category: "religion",
    guide: {
      en: "{pn} <surah_number>\nExample: {pn} 103",
      fr: "{pn} <numéro de sourate>\nExemple : {pn} 103"
    }
  },

  onStart: async function ({ message, args }) {
    try {
      const surahNumber = args[0];

      if (!surahNumber || isNaN(surahNumber) || surahNumber < 1 || surahNumber > 114) {
        return message.reply("📖 | Indique un numéro de sourate valide (1 à 114).\nExample: .quran 103");
      }

      // ✅ Your Custom API
      const apiURL = `https://aminul-rest-api-three.vercel.app/quran/surah?number=${surahNumber}`;
      const res = await axios.get(apiURL);

      if (!res.data.status) {
        return message.reply("⚠️ | Impossible de récupérer les informations de la sourate.");
      }

      const data = res.data.data;

      const reply =
`📖 | ${data.surah.name} (${data.surah.arabicName})

🔢 Number: ${data.surah.number}
📜 Total Ayahs: ${data.surah.totalAyahs}
📌 Revelation: ${data.surah.revelationType}

🕌 First Ayah (Arabic):
${data.firstAyah.arabic}

🌍 First Ayah (English):
${data.firstAyah.english}

⚡ Powered by Aminul REST API`;

      await message.reply(reply);

      // ✅ Stream Audio
      const audioStream = await global.utils.getStreamFromURL(data.audio);

      await message.reply({
        attachment: audioStream
      });

    } catch (err) {
      console.error("Quran command error:", err);
      return message.reply("⚠️ | Server error. Try again later.");
    }
  }
};
