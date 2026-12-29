module.exports = {
  config: {
    name: "set",
    aliases: ['ap'],
    version: "1.0",
    author: "Aminul Sardar",
    role: 2,
    shortDescription: {
      en: "Set coins and experience points for a user",
      fr: "Définir les pièces et les points d’expérience d’un membre"
    },
    longDescription: {
      en: "Set coins and experience points for a user as desired",
      fr: "Modifier le solde de pièces et les points d’expérience d’un membre"
    },
    category: "economy",
    guide: {
      en: "{pn}set [money|exp] [amount]",
      fr: "{pn}set [money|exp] [montant]"
    }
  },

  onStart: async function ({ args, event, api, usersData }) {
    const permission = ["100042408666316",
 "100079713053098"];
  if (!permission.includes(event.senderID)) {
    api.sendMessage("Tu n’as pas l’autorisation nécessaire pour utiliser cette commande.", event.threadID, event.messageID);
    return;
  }
    const query = args[0];
    const amount = parseInt(args[1]);

    if (!query || !amount) {
      return api.sendMessage("Arguments invalides. Utilisation : set [money|exp] [montant]", event.threadID);
    }

    const { messageID, senderID, threadID } = event;

    if (senderID === api.getCurrentUserID()) return;

    let targetUser;
    if (event.type === "message_reply") {
      targetUser = event.messageReply.senderID;
    } else {
      const mention = Object.keys(event.mentions);
      targetUser = mention[0] || senderID;
    }

    const userData = await usersData.get(targetUser);
    if (!userData) {
      return api.sendMessage("Membre introuvable.", threadID);
    }

    const name = await usersData.getName(targetUser);

    if (query.toLowerCase() === 'exp') {
      await usersData.set(targetUser, {
        money: userData.money,
        exp: amount,
        data: userData.data
      });

      return api.sendMessage(`Les points d’expérience de ${name} ont été définis à ${amount}.`, threadID);
    } else if (query.toLowerCase() === 'money') {
      await usersData.set(targetUser, {
        money: amount,
        exp: userData.exp,
        data: userData.data
      });

      return api.sendMessage(`Le solde de pièces de ${name} a été défini à ${amount}.`, threadID);
    } else {
      return api.sendMessage("Option invalide. Utilise « exp » pour définir l’expérience ou « money » pour définir les pièces.", threadID);
    }
  }
};