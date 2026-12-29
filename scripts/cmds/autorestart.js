const { resolve } = require('path');
const fs = require('fs-extra');
const os = require('os');

let isAutoRestartEnabled = false;
let restartIntervalId;

module.exports = {
  config: {
    name: 'autorestart',
    aliases: [],
    author: "Aminul Sardar",
    version: '1.0',
    role: 2, // Set the required role (e.g., admin)
    shortDescription: {
      en: 'Enable or disable auto restart',
      fr: 'Activer ou désactiver le redémarrage automatique',
    },
    longDescription: {
      en: 'Enable or disable auto restart every 10 minutes',
      fr: 'Activer ou désactiver le redémarrage automatique toutes les 10 minutes',
    },
    category: 'admin',
    guide: {
      en: '{p}autorestart on / off',
      fr: '{p}autorestart on : activer le redémarrage automatique ; {p}autorestart off : le désactiver.',
    },
  },

  onStart: async function ({ api, event, args }) {
    const command = args[0];

    if (command === 'on') {
      if (isAutoRestartEnabled) {
        api.sendMessage('Le redémarrage automatique est déjà activé.', event.threadID);
      } else {
        isAutoRestartEnabled = true;
        api.sendMessage('Le redémarrage automatique est activé. Le bot redémarrera toutes les 10 minutes.', event.threadID);
        startAutoRestart(api, event.threadID);
      }
    } else if (command === 'off') {
      if (!isAutoRestartEnabled) {
        api.sendMessage('Le redémarrage automatique est déjà désactivé.', event.threadID);
      } else {
        isAutoRestartEnabled = false;
        clearInterval(restartIntervalId);
        api.sendMessage('Le redémarrage automatique est désactivé.', event.threadID);
      }
    } else {
      api.sendMessage('Utilise {p}autorestart on pour activer le redémarrage automatique ou {p}autorestart off pour le désactiver.', event.threadID);
    }
  },
};

function startAutoRestart(api, threadID) {
  restartIntervalId = setInterval(() => {
    restartBot(api, threadID);
  }, 10 * 60 * 1000); // Restart every 10 minutes
}

function restartBot(api, threadID) {
  const restartMessage = '🔄 | Redémarrage du bot en cours…';
  api.sendMessage(restartMessage, threadID);

  // Assuming your bot is running through PM2, replace 'YourBotName' with your actual bot name.
  const botName = 'YourBotName';
  const restartCommand = `pm2 restart ${botName}`;

  // Execute the restart command
  const { exec } = require('child_process');
  exec(restartCommand, (error, stdout, stderr) => {
    if (error) {
      console.error(`Erreur lors du redémarrage du bot : ${error}`);
      api.sendMessage(`Erreur lors du redémarrage du bot : ${error}`, threadID);
    }
  });
}