
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const commandDir = path.join(root, "scripts", "cmds");
const eventDir = path.join(root, "scripts", "events");
const en = require(path.join(root, "languages", "cmds", "en.js"));
const fr = require(path.join(root, "languages", "cmds", "fr.js"));
let checked = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.isFile() && entry.name.endsWith(".js") ? [full] : [];
  });
}

for (const file of [...walk(commandDir), ...walk(eventDir)]) {
  new vm.Script(fs.readFileSync(file, "utf8"), { filename: file });
  checked++;
}

function placeholders(value) {
  return (String(value).match(/%\d+/g) || []).sort().join(",");
}
let translated = 0;
for (const [commandName, localized] of Object.entries(fr)) {
  const original = en[commandName];
  if (!original) throw new Error("Commande française inconnue : " + commandName);
  for (const [key, value] of Object.entries(localized.text || {})) {
    if (original.text && original.text[key] && placeholders(value) !== placeholders(original.text[key])) {
      throw new Error("Paramètres % manquants ou modifiés : " + commandName + "." + key);
    }
    if (original.text && original.text[key] !== value) translated++;
  }
}

JSON.parse(fs.readFileSync(path.join(root, "config.json"), "utf8"));
console.log("Vérification réussie : " + checked + " fichiers JavaScript analysés.");
console.log("Traductions de réponses contrôlées : " + translated + ".");
console.log("Configuration JSON valide.");
