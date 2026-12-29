const axios = require("axios");

module.exports = {
  config: {
    name: "say",
    version: "1.1",
    author: "Aminul Sardar",
    countDown: 5,
    role: 0,
    longDescription: { en: "Convert text to speech", fr: "Convertir un texte en parole" },
    category: "ai",
    guide: {
      en: "{pn} text or reply to text",
      fr: "{pn} <texte> ou répondre à un message"
    }
  },

  onStart: async function ({ api, event, args, getLang, message, usersData }) {
    try {
      const text = event.type === 'message_reply' ? event.messageReply.body : args.join(' ');
      if (!text) {
        return message.reply('Saisis un texte ou réponds à un message.');
      }
      const link = `https://sandipapi.onrender.com/say?text=${encodeURIComponent(text)}`;

      message.reply({
        body: 'Voici la version audio de ton texte.',
        attachment: await global.utils.getStreamFromURL(link)
      });
    } catch (error) {
      console.error(error);
    }
  }
};