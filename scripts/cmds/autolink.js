const fs = require("fs-extra");
const axios = require("axios");
const request = require("request");
const path = require("path");

module.exports = {
  config: {
    name: "autolink",
    version: "1.2",
    author: "Aminul Sardar",
    countDown: 5,
    role: 0,
    shortDescription: { en: "Auto download video from any link", fr: "Détecter et télécharger automatiquement les vidéos depuis un lien" },
    category: "media"
  },

  onStart: async function () {},

  onChat: async function ({ api, event }) {
    try {
      const { threadID, messageID, body } = event;
      if (!body) return;

      // link detect
      const match = body.match(/https?:\/\/[^\s]+/);
      if (!match) return;

      const url = match[0];
      api.setMessageReaction("⏳", messageID, () => {}, true);

      const apiURL = `https://aminul-rest-api-three.vercel.app/downloader/alldownloader?url=${encodeURIComponent(url)}`;
      const res = await axios.get(apiURL);

      // 🔥 correct path
      const data = res?.data?.data?.data;
      if (!data) {
        return api.sendMessage(
          "❌ Impossible de récupérer les informations de la vidéo.",
          threadID,
          messageID
        );
      }

      const { title, high, low } = data;
      const videoURL = high || low;

      if (!videoURL) {
        return api.sendMessage(
          "❌ Aucun lien de téléchargement disponible.",
          threadID,
          messageID
        );
      }

      const filePath = path.join(
        __dirname,
        "cache",
        `autolink_${Date.now()}.mp4`
      );
      await fs.ensureDir(path.dirname(filePath));

      request(videoURL)
        .pipe(fs.createWriteStream(filePath))
        .on("close", () => {
          api.sendMessage(
            {
              body: `🎬 𝗧𝗜𝗧𝗥𝗘 :\n${title || "Unknown"}`,
              attachment: fs.createReadStream(filePath)
            },
            threadID,
            () => fs.unlinkSync(filePath),
            messageID
          );
        });

    } catch (err) {
      console.error("[AUTOLINK ERROR]", err);
      api.sendMessage(
        "❌ Une erreur est survenue pendant le téléchargement de la vidéo.",
        event.threadID,
        event.messageID
      );
    }
  }
};
