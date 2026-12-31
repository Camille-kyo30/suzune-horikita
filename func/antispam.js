// Anti-spam : au-delà de MAX commandes en FENETRE, la personne est ignorée pendant PAUSE
const MAX = 5, FENETRE = 10000, PAUSE = 120000;
const users = new Map();

// true si le message doit être ignoré. "avertir" n'est appelé qu'une fois par pause.
module.exports = function antispam(event, avertir, now = Date.now()) {
  if (event.type !== "message" && event.type !== "message_reply") return false;
  const bot = global.GoatBot;
  const prefix = global.utils.getPrefix(event.threadID);
  const body = String(event.body || "");
  if (!body.startsWith(prefix)) return false;
  const name = body.slice(prefix.length).trim().split(/\s+/)[0].toLowerCase();
  if (!bot.commands.has(name) && !bot.aliases.has(name)) return false;
  if ((bot.config.adminBot || []).includes(event.senderID)) return false;

  const u = users.get(event.senderID) || { times: [], until: 0 };
  users.set(event.senderID, u);
  if (now < u.until) return true;
  u.times = u.times.filter(t => now - t < FENETRE);
  u.times.push(now);
  if (u.times.length <= MAX) return false;
  u.times = [];
  u.until = now + PAUSE;
  avertir("『 🛑 ANTI-SPAM 』\nTrop de commandes d'un coup.\nJe t'ignore pendant 2 minutes.");
  return true;
};
