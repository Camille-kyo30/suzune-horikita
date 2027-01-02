// Partagé par la commande agent et ses mini commandes GitHub (gh...).
const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

let Canvas = null;
try { Canvas = require("canvas"); } catch (e) {}

const getToken = () => process.env.GITHUB_TOKEN || global.GoatBot?.config?.githubToken;

async function gh(method, url, data) {
  const res = await axios({
    method, data,
    url: "https://api.github.com" + url,
    headers: {
      Authorization: `Bearer ${getToken()}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "MiniBot-GoatBot"
    },
    timeout: 20000
  });
  return res.data;
}

const frame = (title, body) =>
  `🎀 Mini bot 🎀\n╔═══『 🐙 ${title} 』═══╗\n\n${body}\n\n╚════════════════╝`;

// Carte canvas ; renvoie le texte seul si canvas échoue
async function send(message, title, body) {
  const text = frame(title, body);
  if (!Canvas) return message.reply(text);
  let file;
  try {
    const lines = body.split("\n").slice(0, 22);
    const W = 900, H = 170 + lines.length * 34;
    const c = Canvas.createCanvas(W, H);
    const x = c.getContext("2d");
    x.fillStyle = "#0d1117"; x.fillRect(0, 0, W, H);
    x.strokeStyle = "#ffb703"; x.lineWidth = 5; x.strokeRect(16, 16, W - 32, H - 32);
    x.fillStyle = "#ffb703"; x.font = "bold 36px Arial"; x.fillText("GITHUB AGENT", 40, 70);
    x.fillStyle = "#58a6ff"; x.font = "bold 26px Arial"; x.fillText(title, 40, 110);
    x.fillStyle = "#e6edf3"; x.font = "22px Arial";
    lines.forEach((l, i) => x.fillText(l.slice(0, 68), 40, 155 + i * 34));
    const dir = path.join(__dirname, "..", "scripts", "cmds", "cache");
    await fs.ensureDir(dir);
    file = path.join(dir, `gh_${Date.now()}.png`);
    await fs.writeFile(file, c.toBuffer("image/png"));
    // le texte complet accompagne la carte (liens copiables)
    await message.reply({ body: text, attachment: fs.createReadStream(file) });
  } catch (e) {
    await message.reply(text);
  } finally {
    if (file) setTimeout(() => fs.remove(file).catch(() => {}), 15000);
  }
}

const encPath = p => p.split("/").map(encodeURIComponent).join("/");

async function fullRepo(name) {
  if (!name) throw new Error("Nom du dépôt manquant.");
  if (name.includes("/")) return name;
  const me = await gh("get", "/user");
  return `${me.login}/${name}`;
}

async function getFile(repo, file) {
  try { return await gh("get", `/repos/${repo}/contents/${encPath(file)}`); }
  catch (e) { if (e.response?.status === 404) return null; throw e; }
}

const errorText = e => {
  const s = e.response?.status;
  if (s === 401) return "Token GitHub invalide ou expiré.";
  if (s === 403) {
    const need = e.response.headers?.["x-accepted-github-permissions"];
    return `Accès refusé par GitHub : ${e.response.data?.message || "sans détail"}${need ? `\nPermission requise : ${need}` : ""}`;
  }
  if (s === 404) return "Introuvable sur GitHub.";
  return e.response?.data?.message || e.message;
};

// Envoie un message auquel on peut répondre pour continuer la discussion
const pending = new Map();

function say(message, event, commandName, text, action) {
  return new Promise(resolve => message.reply(text, (err, info) => {
    if (!err && info) {
      if (action) pending.set(info.messageID, action);
      global.GoatBot.onReply.set(info.messageID, { commandName, author: event.senderID, messageID: info.messageID });
      const timer = setTimeout(() => { pending.delete(info.messageID); global.GoatBot.onReply.delete(info.messageID); }, action ? 120000 : 600000);
      timer.unref?.();
    }
    resolve();
  }));
}

// Question à confirmer avant toute écriture sur GitHub
const resume = (nom, a) => `Commande : ${nom}\nDépôt : ${a.repo || "?"}\nFichier : ${a.path || "-"}\n${a.title ? "Titre : " + a.title + "\n" : ""}${nom === "ghcreer" ? (a.private !== false ? "Privé" : "PUBLIC") + "\n" : ""}${a.content ? "\n" + a.content.slice(0, 1500) + (a.content.length > 1500 ? "\n… (aperçu coupé)" : "") : ""}`;

const affiche = (ctx, [titre, texte, brut]) => brut
  ? say(ctx.message, ctx.event, ctx.commandName, frame(titre, texte))
  : send(ctx.message, titre, texte);

// Construit une mini commande. "outil" est ce que l'agent utilise pendant une mission.
function miniCommande({ nom, usage, description, parametres, ecrit = false, lireArgs, executer }) {
  const lancer = async (ctx, a) => {
    try { return await affiche(ctx, await executer(a)); }
    catch (e) { return ctx.message.reply(frame("ERREUR", `❌ ${errorText(e)}`)); }
  };
  return {
    config: {
      name: nom,
      version: "1.0",
      author: "Camille Uchiha",
      countDown: 3,
      role: 2,
      description: { fr: description, en: description },
      category: "github",
      guide: { en: `{pn} ${usage}`.trim() }
    },
    outil: { parametres, ecrit, executer },
    onStart: async function ({ message, event, args, commandName }) {
      const ctx = { message, event, commandName };
      if (!getToken()) return message.reply(frame("CONFIG", "❌ Token GitHub manquant."));
      const nl = (event.body || "").indexOf("\n");
      const a = lireArgs(args, nl === -1 ? "" : event.body.slice(nl + 1));
      if (!ecrit) return lancer(ctx, a);
      return say(message, event, commandName, frame("CONFIRMATION", `${resume(nom, a)}\n\nRéponds « oui » pour confirmer.`), a);
    },
    onReply: async function ({ message, event, Reply, commandName }) {
      if (event.senderID !== Reply.author) return;
      const a = pending.get(Reply.messageID);
      if (!a) return;
      pending.delete(Reply.messageID);
      global.GoatBot.onReply.delete(Reply.messageID);
      if ((event.body || "").trim().toLowerCase() !== "oui") return message.reply("❎ Annulé.");
      return lancer({ message, event, commandName: Reply.commandName || commandName }, a);
    }
  };
}

module.exports = { gh, getToken, frame, send, say, pending, resume, affiche, errorText, encPath, fullRepo, getFile, miniCommande };
