module.exports = {
  config: {
    name: "topexp",
    aliases: ['ranktop'],
    version: "1.0",
    author: "Aminul Sardar",
    role: 0,
    shortDescription: {
      en: "Top 10 Exp users",
      fr: "Top 10 des membres avec le plus de points d’expérience"
    },
    longDescription: {
      en: "",
      fr: "Afficher le classement des points d’expérience"
    },
    category: "group",
    guide: {
      en: "{pn}",
      fr: "{pn}"
    }
  },
  onStart: async function ({ api, args, message, event, usersData }) {
    const allUsers = await usersData.getAll();

    // Filter out users with no experience points
    const usersWithExp = allUsers.filter(user => user.exp > 0);

    if (usersWithExp.length < 10) {
      message.reply("Il n’y a pas assez de membres avec des points d’expérience pour afficher un top 10.");
      return;
    }

    const topExp = usersWithExp.sort((a, b) => b.exp - a.exp).slice(0, 10);

    const topUsersList = topExp.map((user, index) => `${index + 1}. ${user.name}: ${user.exp}`);

    const messageText = `Top 10 des membres :\n${topUsersList.join('\n')}`;

    message.reply(messageText);
  }
};