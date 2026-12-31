// Décor unique pour tous les messages envoyés par le bot.
// Pour le désactiver : retirer les deux lignes "style" dans bot/handler/handlerAction.js
const { AsyncLocalStorage } = require("async_hooks");
const context = new AsyncLocalStorage();

const TOP = "✧･ﾟ: *✧･ﾟ:* ━━━━━";
const BOTTOM = "━━━━━ *:･ﾟ✧*:･ﾟ✧";

// caractères de cadre, crochets de titre et séparateurs
const FRAME = /[\u2500-\u259F『』【】〖〗]/g;
const ONLY_DECOR = /^[\s\u2500-\u259F\u25AC-\u25B1『』【】〖〗═=\-—_~•·◇◆✦✧･ﾟ*:.]*$/;
// signatures et citations décoratives, retirées pour garder des messages courts
const BRAND = /^\s*(🎀\s*Mini ?bot(\s*🎀)?\s*$|🖋️\s*«)/i;

const bold = text => [...text.normalize("NFD").toUpperCase()].map(c => {
  const n = c.charCodeAt(0);
  if (n >= 65 && n <= 90) return String.fromCodePoint(0x1D400 + n - 65);
  if (n >= 48 && n <= 57) return String.fromCodePoint(0x1D7CE + n - 48);
  return c;
}).join("");

function commandTitle() {
  const event = context.getStore();
  if (!event) return "";
  const reply = global.GoatBot?.onReply?.get(event.messageReply?.messageID);
  if (reply?.commandName) return reply.commandName;
  const prefix = global.utils?.getPrefix?.(event.threadID) || global.GoatBot?.config?.prefix;
  const body = String(event.body || "");
  if (!prefix || !body.startsWith(prefix)) return "";
  const name = body.slice(prefix.length).trim().split(/\s+/)[0].toLowerCase();
  const known = global.GoatBot?.commands?.has(name) ? name : global.GoatBot?.aliases?.get(name);
  return known || "";
}

function decorate(text) {
  if (typeof text !== "string" || !text.trim() || text.startsWith(TOP) || text.startsWith("╭─────────────•┈┈")) return text;
  if (/^https?:\/\/\S+$/.test(text.trim())) return text;

  let title = "";
  const lines = [];
  for (const raw of text.split("\n")) {
    if (BRAND.test(raw)) continue;
    const framed = /[╔╭┏┌『【〖]/.test(raw);
    if (ONLY_DECOR.test(raw) && raw.trim()) {
      // on garde les puces et points seuls, on retire les lignes de cadre
      if (/[\u2500-\u259F\u25AC-\u25B1═]|[-—_=~]{3,}|✧/.test(raw)) continue;
    }
    if (framed && !title && !lines.some(l => l.trim())) {
      const found = raw.replace(FRAME, " ").replace(/\s+/g, " ").trim();
      if (found) { title = found; continue; }
    }
    lines.push(raw.replace(/^\s*[║┃│╠╟├╚╰┗└╔╭┏┌][─━═]*\s?/, "").replace(/\s*[║┃│╣╢┤╗╮┓┐╝╯┛┘]+\s*$/, ""));
  }

  while (lines.length && !lines[0].trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  title = title || commandTitle() || global.GoatBot?.config?.nickNameBot || "Mini bot";
  const emoji = (title.match(/^\p{Extended_Pictographic}\uFE0F?/u) || [])[0];
  if (emoji) title = title.slice(emoji.length).trim();

  const body = lines.filter(l => l.trim()).map((l, i) => (i === 0 ? `    ✦ ${l.trim()}` : `    ${l}`)).join("\n");
  return [TOP, `    ${emoji || "🌙"} ${bold(title)}`, body, BOTTOM].filter(Boolean).join("\n");
}

function install(api) {
  if (api.__styled) return;
  const send = api.sendMessage;
  api.sendMessage = function (form, ...rest) {
    try {
      if (typeof form === "string") form = decorate(form);
      else if (form && typeof form.body === "string") form = { ...form, body: decorate(form.body) };
    } catch (e) { console.error("[style]", e.message); }
    return send.call(this, form, ...rest);
  };
  api.__styled = true;
}

module.exports = { install, decorate, run: (event, fn) => context.run(event, fn) };
