module.exports = {
  config: {
    name: "clear",
    aliases: ['cl'],
    author: "Aminul Sardar",
    version: "2.0",
    cooldowns: 5,
    role: 0,
    shortDescription: {
      en: "",
      fr: "Supprimer les messages envoyés par le bot"
    },
    longDescription: {
      en: "Unsend messages sent by bot",
      fr: "Annuler l’envoi des messages envoyés par le bot"
    },
    category: "boxchat",
    guide: {
      en: "{p}{n} [number]",
      fr: "{p}{n} [nombre] : supprimer les derniers messages envoyés par le bot.",
      fr: "{p}{n} [nombre]"
    }
  },
  onStart: async function ({ api, event, args }) {
    const threadID = event.threadID;
    
    // Par défaut, le bot vérifie les 50 derniers messages
    const numMessages = args[0] ? parseInt(args[0]) : 50;

    const unsendBotMessages = async () => {
      try {
        const botMessages = await api.getThreadHistory(threadID, numMessages);

        const botSentMessages = botMessages.filter(message => message.senderID === api.getCurrentUserID());

        for (const message of botSentMessages) {
          await api.unsendMessage(message.messageID);
        }
      } catch (error) {
        console.error("Erreur lors de la suppression des messages envoyés :", error);
      }
    };

    await unsendBotMessages();
  }
};