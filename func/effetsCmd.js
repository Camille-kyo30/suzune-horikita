// Quel effet pour quelle commande : réglé avec "effect set", gardé dans effets.json.
// Sur Render, les réglages faits depuis Messenger sont perdus au redéploiement :
// effets.json du dépôt contient ceux de départ.
const fs = require("fs");
const path = require("path");

const FICHIER = path.join(__dirname, "..", "effets.json");

let reglages = {};
try { reglages = JSON.parse(fs.readFileSync(FICHIER, "utf8")); }
catch (e) { console.error("[effets] effets.json illisible :", e.message); }

function regler(commande, effet) {
	if (effet) reglages[commande] = effet;
	else delete reglages[commande];
	fs.writeFileSync(FICHIER, JSON.stringify(reglages, null, "\t") + "\n");
}

const effetDe = commande => Object.hasOwn(reglages, commande) ? reglages[commande] : undefined;

module.exports = { regler, effetDe, liste: () => ({ ...reglages }) };
