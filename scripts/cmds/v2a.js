const fs = require("fs");

module.exports = {
  config: {
    name: "v2a",
    aliases: ["video2audio"],
    description: { en: "Convert a video reply to audio", fr: "Convertir une vidéo en fichier audio" },
    version: "1.2",
    author: "Aminul Sardar",
    countDown: 60,
   longDescription: {
			vi: "tạo avatar anime",
			en: "Reply to a video",
			fr: "Répondre à une vidéo pour en extraire l’audio"
     },
    //shortDescription: "Create FB Banner",
    
    category: "image",
    guide: {
      en: "{p}{n}",
      fr: "{p}{n}"
    }
  
  },
  onStart: async function ({ api, event, args, message }) {
    try {
      const axios = require("axios");
      const fs = require("fs-extra");

      if (!event.messageReply || !event.messageReply.attachments || event.messageReply.attachments.length === 0) {
        api.sendMessage("Réponds à un message contenant une vidéo pour la convertir en audio.", event.threadID, event.messageID);
        return;
      }

      const att = event.messageReply.attachments[0];
      if (att.type !== "video") {
        api.sendMessage("Le message auquel tu réponds doit contenir une vidéo.", event.threadID, event.messageID);
        return;
      }

      const { data } = await axios.get(att.url, { method: 'GET', responseType: 'arraybuffer' });
      fs.writeFileSync(__dirname + "/assets/vdtoau.m4a", Buffer.from(data, 'utf-8'));

      const audioReadStream = fs.createReadStream(__dirname + "/assets/vdtoau.m4a");
      const msg = { body: "", attachment: [audioReadStream] };
      api.sendMessage(msg, event.threadID, event.messageID);
    } catch (e) {
      console.log(e);
    }
  },
};