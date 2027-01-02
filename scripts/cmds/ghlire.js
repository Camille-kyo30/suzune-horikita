const { fullRepo, getFile, miniCommande } = require("../../func/github");

module.exports = miniCommande({
  nom: "ghlire",
  usage: "<depot> <fichier>",
  description: "Lire un fichier",
  parametres: "{\"repo\":\"dépôt\",\"path\":\"chemin du fichier\"}",
  lireArgs: args => ({ repo: args[0], path: args[1] }),
  executer: async a => {
    const f = await getFile(await fullRepo(a.repo), a.path || "");
    if (!f || !f.content) throw new Error("Fichier introuvable ou illisible.");
    const txt = Buffer.from(f.content, "base64").toString("utf8");
    return ["LECTURE", txt.slice(0, 3500) + (txt.length > 3500 ? "\n… (coupé)" : ""), true];
  }
});
