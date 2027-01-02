"use strict";

const fs = require("fs");
const path = require("path");

const root = path.join(process.cwd(), "node_modules", "mini-fca", "src", "deltas", "apis");
const messagingFile = path.join(root, "messaging", "sendMessage.js");
const mqttFile = path.join(root, "mqtt", "sendMessageMqtt.js");

function readRequired(file) {
  if (!fs.existsSync(file)) {
    throw new Error("[mini-fca-effects] Fichier introuvable : " + file);
  }
  return fs.readFileSync(file, "utf8");
}

function replaceOnce(source, before, after, label) {
  if (source.includes(after)) return source;
  if (!source.includes(before)) {
    throw new Error("[mini-fca-effects] Structure inattendue dans " + label);
  }
  return source.replace(before, after);
}

let messaging = readRequired(messagingFile);
messaging = replaceOnce(
  messaging,
  "  location: true,\n};",
  "  location: true,\n  textEffect: true,\n  power_up_style: true,\n};",
  "sendMessage.js (propriétés)"
);
messaging = replaceOnce(
  messaging,
  "module.exports = (defaultFuncs, api, ctx) => {\n",
  "module.exports = (defaultFuncs, api, ctx) => {\n  const sendMessageMqtt = require('../mqtt/sendMessageMqtt')(defaultFuncs, api, ctx);\n",
  "sendMessage.js (MQTT)"
);
messaging = replaceOnce(
  messaging,
  '    if (msgType === "String") {\n      msg = { body: msg };\n    }\n    let disallowedProperties',
  '    if (msgType === "String") {\n      msg = { body: msg };\n    }\n    const requestedEffect = msg.textEffect !== undefined ? msg.textEffect : msg.power_up_style;\n    if (requestedEffect !== undefined && requestedEffect !== null && requestedEffect !== "") {\n      if (!ctx.mqttClient || !ctx.mqttClient.connected) {\n        throw new Error("Effet Messenger indisponible : la connexion MQTT doit être active.");\n      }\n      return sendMessageMqtt(Object.assign({}, msg, { textEffect: requestedEffect }), threadID, replyToMessage);\n    }\n    let disallowedProperties',
  "sendMessage.js (routage des effets)"
);

let mqtt = readRequired(mqttFile);
mqtt = replaceOnce(
  mqtt,
  "    if (typeof msg === 'object') {\n      if (msg.sticker) {",
  "    if (typeof msg === 'object') {\n      const effectValue = msg.textEffect !== undefined ? msg.textEffect : msg.power_up_style;\n      if (effectValue !== undefined && effectValue !== null && effectValue !== \"\") {\n        const effects = { hearts: 1, heart: 1, love: 1, like: 1, gift: 2, present: 2, box: 2, giftbox: 2, confetti: 3, party: 3, celebrate: 3, celebration: 3, fire: 4, flame: 4, hot: 4, halloween: 5, nomnom: 6, nom_nom: 6, nom_nom_dash: 6, nom: 6, chocolate: 6, newyear: 7, newyears: 7, new_year: 7, new_years: 7 };\n        const key = String(effectValue).trim().toLowerCase().replace(/[\\\\s-]+/g, \"_\");\n        const effectId = Object.prototype.hasOwnProperty.call(effects, key) ? effects[key] : (/^[1-7]$/.test(key) ? Number(key) : null);\n        if (effectId === null) throw new Error(\"Effet Messenger non pris en charge : \" + effectValue);\n        payload.power_up_style = effectId;\n      }\n      if (msg.sticker) {",
  "sendMessageMqtt.js (power_up_style)"
);

fs.writeFileSync(messagingFile, messaging);
fs.writeFileSync(mqttFile, mqtt);
console.log("[mini-fca-effects] Prise en charge des effets Messenger appliquée.");
