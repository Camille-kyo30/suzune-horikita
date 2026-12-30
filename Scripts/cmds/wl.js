const fs = require('fs');
const path = require('path');

const WL_PATH = path.join(__dirname, '..', '..', 'wl_data.json');

defaultData = { enabled: false, users: [], groups: [] };

function loadWl() {
  try {
    if (!fs.existsSync(WL_PATH)) {
      fs.writeFileSync(WL_PATH, JSON.stringify(defaultData, null, 2));
    }
    const raw = JSON.parse(fs.readFileSync(WL_PATH, 'utf8'));
    return {
      enabled: Boolean(raw.enabled),
      users: Array.isArray(raw.users) ? raw.users.map(String) : [],
      groups: Array.isArray(raw.groups) ? raw.groups.map(String) : []
    };
  } catch (_) {
    return { ...defaultData, users: [], groups: [] };
  }
}

function saveWl(data) {
  fs.writeFileSync(WL_PATH, JSON.stringify(data, null, 2));
}

function isAuthorized({ senderId, threadId, isGroup, isAdmin }) {
  const wl = loadWl();
  if (!wl.enabled) return true;
  if (senderId && wl.users.includes(String(senderId))) return true;
  if (isGroup && isAdmin) return true;
  if (isGroup && threadId && wl.groups.includes(String(threadId))) return true;
  return false;
}

module.exports = {
  config: {
    name: 'wl',
    aliases: ['whitelist'],
    description: 'Active ou désactive la whitelist et gère les utilisateurs/groupes autorisés',
    usage: 'wl <on|off|adduser|deluser|addgroup|delgroup|list> [id]',
    category: 'admin'
  },
  loadWl,
  saveWl,
  isAuthorized,
  async run({ api, event, args }) {
    const threadId = event.threadID;
    const senderId = event.senderID;
    const isGroup = Boolean(event.isGroup || threadId !== senderId);
    const sub = (args[0] || '').toLowerCase();
    const target = args[1];
    const wl = loadWl();

    if (sub === 'on' || sub === 'enable' || sub === 'activer') {
      wl.enabled = true;
      saveWl(wl);
      return api.sendMessage('Whitelist activée : seuls les admins du groupe, utilisateurs autorisés et groupes whitelistés peuvent utiliser le bot.', threadId);
    }

    if (sub === 'off' || sub === 'disable' || sub === 'desactiver' || sub === 'désactiver') {
      wl.enabled = false;
      saveWl(wl);
      return api.sendMessage('Whitelist désactivée : le bot répond à tout le monde.', threadId);
    }

    if (sub === 'adduser') {
      const id = String(target || '');
      if (!id) return api.sendMessage('Indique un ID utilisateur : wl adduser <id>', threadId);
      if (!wl.users.includes(id)) wl.users.push(id);
      saveWl(wl);
      return api.sendMessage(`Utilisateur ${id} ajouté à la whitelist.`, threadId);
    }

    if (sub === 'deluser' || sub === 'rmuser') {
      const id = String(target || '');
      if (!id) return api.sendMessage('Indique un ID utilisateur : wl deluser <id>', threadId);
      wl.users = wl.users.filter((u) => u !== id);
      saveWl(wl);
      return api.sendMessage(`Utilisateur ${id} retiré de la whitelist.`, threadId);
    }

    if (sub === 'addgroup') {
      const id = String(target || (isGroup ? threadId : ''));
      if (!id) return api.sendMessage('Indique un ID de groupe : wl addgroup <id>', threadId);
      if (!wl.groups.includes(id)) wl.groups.push(id);
      saveWl(wl);
      return api.sendMessage(`Groupe ${id} ajouté à la whitelist.`, threadId);
    }

    if (sub === 'delgroup' || sub === 'rmgroup') {
      const id = String(target || (isGroup ? threadId : ''));
      if (!id) return api.sendMessage('Indique un ID de groupe : wl delgroup <id>', threadId);
      wl.groups = wl.groups.filter((g) => g !== id);
      saveWl(wl);
      return api.sendMessage(`Groupe ${id} retiré de la whitelist.`, threadId);
    }

    if (sub === 'list') {
      return api.sendMessage(
        `État WL : ${wl.enabled ? 'ACTIVÉE' : 'DÉSACTIVÉE'}\nUtilisateurs (${wl.users.length}) : ${wl.users.join(', ') || 'aucun'}\nGroupes (${wl.groups.length}) : ${wl.groups.join(', ') || 'aucun'}`,
        threadId
      );
    }

    return api.sendMessage(
      `État actuel : ${wl.enabled ? 'ACTIVÉE' : 'DÉSACTIVÉE'}\nUtilisation : wl <on|off|adduser|deluser|addgroup|delgroup|list> [id]`,
      threadId
    );
  }
};
