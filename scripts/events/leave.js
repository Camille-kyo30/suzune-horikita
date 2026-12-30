const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");
const moment = require("moment-timezone");
const { createCanvas, loadImage } = require("canvas");

const BG_IMAGE = "https://i.imgur.com/9f7LbvM.jpeg"; // lien d'une image de fond (vide = photo du groupe)
const TIMEZONE = "Africa/Abidjan";

// Dessin de la carte (1000 x 500)
function drawCard(x, { title, name, group, count, avatar, bg }) {
  const W = 1000, H = 500;
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#0f1029"); g.addColorStop(1, "#6b1d3a");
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
  x.strokeStyle = "#ef4444"; x.lineWidth = 8; x.strokeRect(18, 18, W - 36, H - 36);
  // photo ronde
  x.save();
  x.beginPath(); x.arc(500, 160, 100, 0, Math.PI * 2); x.clip();
  x.fillStyle = "#ef4444"; x.fillRect(400, 60, 200, 200);
  if (avatar) x.drawImage(avatar, 400, 60, 200, 200);
  x.restore();
  x.strokeStyle = "#ffffff"; x.lineWidth = 6;
  x.beginPath(); x.arc(500, 160, 103, 0, Math.PI * 2); x.stroke();

  const write = (text, y, size, color) => {
    do { x.font = `bold ${size}px Arial`; } while (x.measureText(text).width > 900 && --size > 16);
    x.fillStyle = color; x.fillText(text, 500, y);
  };
  x.textAlign = "center";
  write(title, 335, 58, "#fca5a5");
  write(name, 388, 42, "#ffffff");
  write(group, 428, 26, "#cbd5e1");
  write(`${count} membres restants`, 462, 22, "#fbbf24");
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
    name: "leave",
    version: "3.0",
    author: "Camille Uchiha",
    category: "events"
  },

  langs: {
    fr: {
      left: "🎀 Mini bot 🎀\n{userName} a quitté le groupe 👋\n\nMembres restants : {membersCount}\nDate : {dateTime}",
      kicked: "🎀 Mini bot 🎀\n{userName} a été retiré du groupe 🚪\n\nMembres restants : {membersCount}\nDate : {dateTime}"
    },
    en: {
      left: "🎀 Mini bot 🎀\n{userName} left the group 👋\n\nMembers left: {membersCount}\nTime: {dateTime}",
      kicked: "🎀 Mini bot 🎀\n{userName} was removed from the group 🚪\n\nMembers left: {membersCount}\nTime: {dateTime}"
    }
  },

  onStart: async ({ threadsData, message, event, api, getLang, usersData }) => {
    if (event.logMessageType !== "log:unsubscribe") return;

    const { threadID } = event;
    const userId = event.logMessageData.leftParticipantFbId;
    if (userId === api.getCurrentUserID()) return;

    try {
      const threadData = await threadsData.get(threadID);
      if (threadData.settings.sendLeaveMessage === false) return;

      const info = (await api.getThreadInfo(threadID).catch(() => null)) || {};
      const membersCount = info.participantIDs?.filter(id => id != userId).length
        ?? (threadData.members || []).filter(m => m.inGroup && m.userID != userId).length;
      const userName = (await usersData.getName(userId)) || "Un membre";
      const kicked = event.author !== userId;

      const body = (threadData.data.leaveMessage || getLang(kicked ? "kicked" : "left"))
        .replace(/\{userName(Tag)?\}/g, () => userName)
        .replace(/\{type\}/g, kicked ? "a été retiré" : "est parti")
        .replace(/\{threadName\}|\{boxName\}/g, () => info.threadName || threadData.threadName || "le groupe")
        .replace(/\{membersCount\}/g, membersCount)
        .replace(/\{dateTime\}|\{time\}/g, moment().tz(TIMEZONE).format("DD/MM/YYYY HH:mm"));
      const form = { body };

      let file;
      try {
        const canvas = createCanvas(1000, 500);
        drawCard(canvas.getContext("2d"), {
          title: kicked ? "RETIRÉ" : "AU REVOIR",
          name: userName,
          group: info.threadName || threadData.threadName || "le groupe",
          count: membersCount,
          avatar: await loadRemote(await usersData.getAvatarUrl(userId)),
          bg: await loadRemote(BG_IMAGE || info.imageSrc)
        });
        const dir = path.join(__dirname, "cache");
        await fs.ensureDir(dir);
        file = path.join(dir, `leave_${threadID}_${userId}.png`);
        await fs.writeFile(file, canvas.toBuffer("image/png"));
        form.attachment = fs.createReadStream(file);
      } catch (e) {
        console.error("[leave] carte impossible :", e.message);
      }

      try { await message.send(form); }
      finally { if (file) setTimeout(() => fs.remove(file).catch(() => {}), 15000); }
    } catch (e) {
      console.error("[leave]", e.message);
    }
  }
};
