module.exports = {
  config: {
    name: "delete",
    aliases: ["del"],
    author: "Aminul Sardar",
role: 2,
    category: "system",
    shortDescription: { en: "Delete a command file", fr: "Supprimer un fichier de commande" },
    longDescription: { en: "Delete a file from the commands directory.", fr: "Supprimer un fichier du dossier des commandes." },
    guide: { en: "{pn} <file name>", fr: "{pn} <nom du fichier>" }
  },

  onStart: async function ({ api, event, args }) {
    const fs = require('fs');
    const path = require('path');

    const fileName = args[0];

    if (!fileName) {
      api.sendMessage("Indique le nom du fichier à supprimer.", event.threadID);
      return;
    }

    const filePath = path.join(__dirname, fileName);

    fs.unlink(filePath, (err) => {
      if (err) {
        console.error(err);
        api.sendMessage(`❌ | Échec de la suppression de ${fileName}.`, event.threadID);
        return;
      }
      api.sendMessage(`✅ | Le fichier ${fileName} a été supprimé avec succès.`, event.threadID);
    });
  }
};