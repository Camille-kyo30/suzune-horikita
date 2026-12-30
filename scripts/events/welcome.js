const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");
const moment = require("moment-timezone");
const { createCanvas, loadImage } = require("canvas");

const BG_IMAGE ="https://i.imgur.com/9f7LbvM.jpeg"; // lien d'une image de fond (vide = photo du groupe)
const TIMEZONE = "Africa/Abidjan";

if (!global.temp.welcomeEvent) global.temp.welcomeEvent = {};

// Dessin de la carte (1000 x 500)
function drawCard(x, { name, group, count, avatar, bg }) {
  const W = 1000, H = 500;
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#0f1029"); g.addColorStop(1, "#3b2a7a");
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  if (bg) {
    const k = Math.max(W / bg.width, H / bg.height);
    x.drawImage(bg, (W - bg.width * k) / 2, (H - bg.height * k) / 2, bg.width * k, bg.height * k);
    x.fillStyle = "rgba(10, 10, 30, 0.72)"; x.fillRect(0, 0, W, H);
  }
  // neige
  x.fillStyle = "rgba(255, 255, 255, 0.55)";
  for (let i = 0; i < 70; i++) {
    x.beginPath(); x.arc((i * 263 + i * i * 71) % W, (i * 157 + i * i * 29) % H, 1 + (i % 3), 0, Math.PI * 2); x.fill();
  }
  x.strokeStyle = "#6366f1"; x.lineWidth = 8; x.strokeRect(18, 18, W - 36, H - 36);
  // photo ronde
  x.save();
  x.beginPath(); x.arc(500, 160, 100, 0, Math.PI * 2); x.clip();
  x.fillStyle = "#6366f1"; x.fillRect(400, 60, 200, 200);
  if (avatar) x.drawImage(avatar, 400, 60, 200, 200);
  x.restore();
  x.strokeStyle = "#ffffff"; x.lineWidth = 6;
  x.beginPath(); x.arc(500, 160, 103, 0, Math.PI * 2); x.stroke();

  const write = (text, y, size, color) => {
    do { x.font = `bold ${size}px Arial`; } while (x.measureText(text).width > 900 && --size > 16);
    x.fillStyle = color; x.fillText(text, 500, y);
  };
  x.textAlign = "center";
  write("BIENVENUE", 335, 58, "#a5b4fc");
  write(name, 388, 42, "#ffffff");
  write(group, 428, 26, "#cbd5e1");
  write(`Membre #${count}`, 462, 22, "#fbbf24");
}

async function loadRemote(url) {
  if (!url) return null;
  try {
    const { data } = await axios.get(url, { responseType: "arraybuffer", timeout: 20000 });
    return await loadImage(Buffer.from(data));
  } catch (e) { return null; }
}

module.exports = {
  config: {
    name: "welcome",
    version: "3.0",
    author: "Camille Uchiha (base : Aminul Sardar)",
    category: "events"
  },

  langs: {
    fr: {
      defaultWelcomeMessage: "🎀 Mini bot 🎀\nBienvenue {userName} 🎉\n\nMembres : {membersCount}\nAdmins : {adminsCount}\nDate : {dateTime}"
    },
    en: {
      defaultWelcomeMessage: "🎀 Mini bot 🎀\nWelcome {userName} 🎉\n\nTotal members: {membersCount}\nTotal admins: {adminsCount}\nTime: {dateTime}"
    }
  },

  onStart: async ({ threadsData, message, event, api, getLang, usersData }) => {
    if (event.logMessageType !== "log:subscribe") return;

    const { threadID } = event;
    const added = event.logMessageData.addedParticipants;
    if (added.some(u => u.userFbId === api.getCurrentUserID())) return;

    const store = global.temp.welcomeEvent[threadID] ||= { joinTimeout: null, users: [] };
    store.users.push(...added);
    clearTimeout(store.joinTimeout);

    store.joinTimeout = setTimeout(async () => {
      delete global.temp.welcomeEvent[threadID];
      try {
        const threadData = await threadsData.get(threadID);
        if (threadData.settings.sendWelcomeMessage === false) return;

        const info = (await api.getThreadInfo(threadID).catch(() => null)) || {};
        const membersCount = info.participantIDs?.length || (threadData.members || []).length;
        const adminsCount = (info.adminIDs || threadData.adminIDs || []).length;
        const groupName = info.threadName || threadData.threadName || "le groupe";

        for (const user of store.users) {
          const userName = user.fullName;
          const userId = user.userFbId;
          const body = (threadData.data.welcomeMessage || getLang("defaultWelcomeMessage"))
            .replace(/\{userName\}/g, () => userName)
            .replace(/\{membersCount\}/g, membersCount)
            .replace(/\{adminsCount\}/g, adminsCount)
            .replace(/\{dateTime\}/g, moment().tz(TIMEZONE).format("DD/MM/YYYY HH:mm"));
          const form = { body, mentions: [{ tag: userName, id: userId }] };

          let file;
          try {
            const canvas = createCanvas(1000, 500);
            drawCard(canvas.getContext("2d"), {
              name: userName,
              group: groupName,
              count: membersCount,
              avatar: await loadRemote(await usersData.getAvatarUrl(userId)),
              bg: await loadRemote(BG_IMAGE || info.imageSrc)
            });

            const dir = path.join(__dirname, "cache");
            await fs.ensureDir(dir);
            file = path.join(dir, `welcome_${threadID}_${userId}.png`);
            await fs.writeFile(file, canvas.toBuffer("image/png"));
            form.attachment = fs.createReadStream(file);
          } catch (e) {
            console.error("[welcome] carte impossible :", e.message);
          }

          try { await message.send(form); }
          finally { if (file) setTimeout(() => fs.remove(file).catch(() => {}), 15000); }
        }
      } catch (e) {
        console.error("[welcome]", e.message);
      }
    }, 1500);
  }
};
