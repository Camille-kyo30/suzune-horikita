module.exports = {
  config: {
    name: "bio",
    version: "1.7",
    author: "Aminul Sardar",
    countDown: 5,
    role: 2,
    shortDescription: {
      vi: " ",
      en: "change bot bio ",
      fr: "Modifier la biographie du bot",
    },
    longDescription: {
      vi: " ",
      en: "change bot bio ",
      fr: "Modifier la biographie du bot",
    },
    category: "owner",
    guide: {
      en: "{pn} (text)",
      fr: "{pn} <texte>",
    },
  },
  onStart: async function ({ args, message, api }) {
    api.changeBio(args.join(" "));
    message.reply("Biographie du bot mise à jour : " + args.join(" "));
  },
};
