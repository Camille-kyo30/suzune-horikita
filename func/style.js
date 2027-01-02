// Décor unique pour tous les messages envoyés par le bot.
// Pour le désactiver : retirer les deux lignes "style" dans bot/handler/handlerAction.js
const { AsyncLocalStorage } = require("async_hooks");
const context = new AsyncLocalStorage();
const { effetDe } = require("./effetsCmd");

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

// Effet réglé pour la commande en cours. Seulement pour un texte seul, envoyé dans la même
// discussion et sans callback : les commandes qui attendent l'identifiant du message n'en ont pas.
function effetPour(form, [threadID, callback]) {
  const event = context.getStore();
  if (!event || typeof callback === "function" || String(threadID) !== String(event.threadID)) return;
  if (typeof form !== "string" && Object.keys(form || {}).join() !== "body") return;
  const body = String(event.body || "").trim().toLowerCase();
  return effetDe(commandTitle() || (body === "prefix" ? "prefix" : ""));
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

// Police "gras italique sans empattement". Les accents sont conservés ; les chiffres,
// liens, commandes, mentions et blocs de code restent normaux pour pouvoir être copiés.
const letter = c => {
  const n = c.charCodeAt(0);
  if (n >= 65 && n <= 90) return String.fromCodePoint(0x1D63C + n - 65);
  if (n >= 97 && n <= 122) return String.fromCodePoint(0x1D656 + n - 97);
  return c;
};
const escape = t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function font(text, mentions = []) {
  if (typeof text !== "string") return text;
  const prefixes = [global.GoatBot?.config?.prefix, global.utils?.getPrefix?.(context.getStore()?.threadID)]
    .filter(Boolean).map(p => escape(p) + "\\S+");
  const tags = mentions.map(m => m?.tag).filter(Boolean).map(escape);
  const keep = new RegExp("(" + ["```[\\s\\S]*?```", "https?://\\S+", "\\S+@\\S+\\.\\S+", ...tags, ...prefixes].join("|") + ")");
  return text.split(keep).map((part, i) =>
    i % 2 ? part : part.normalize("NFD").replace(/[A-Za-z]/g, letter).normalize("NFC")).join("");
}

function install(api) {
  if (api.__styled) return;
  const send = api.sendMessage;
  api.sendMessage = function (form, ...rest) {
    let effet;
    try {
      effet = effetPour(form, rest);
      if (typeof form === "string") form = font(decorate(form));
      // "brut" : police sans cadre (texte tapé avec la commande effect)
      else if (form && typeof form.body === "string") {
        const { brut, ...reste } = form;
        form = { ...reste, body: font(brut ? form.body : decorate(form.body), form.mentions) };
      }
    } catch (e) { console.error("[style]", e.message); }
    if (!effet) return send.call(this, form, ...rest);
    const body = typeof form === "string" ? form : form.body;
    // si l'effet échoue, le message part normalement
    return Promise.resolve(send.call(this, { body, textEffect: effet }, ...rest)).catch(e => {
      console.error("[effets]", e?.message || e);
      return send.call(this, form, ...rest);
    });
  };
  const edit = api.editMessage;
  if (edit) api.editMessage = function (text, ...rest) {
    return edit.call(this, font(text), ...rest);
  };
  api.__styled = true;
}

module.exports = { install, decorate, font, run: (event, fn) => context.run(event, fn) };
