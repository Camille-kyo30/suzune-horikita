const { gh, encPath, fullRepo, miniCommande } = require("../../func/github");

module.exports = miniCommande({
  nom: "ghfichiers",
  usage: "<depot> [dossier]",
  description: "Lister les fichiers d'un dépôt",
  parametres: "{\"repo\":\"dépôt\",\"path\":\"dossier, vide = racine\"}",
  lireArgs: args => ({ repo: args[0], path: args[1] }),
  executer: async a => {
    const d = await gh("get", `/repos/${await fullRepo(a.repo)}/contents/${encPath(a.path || "")}`);
    const items = Array.isArray(d) ? d : [d];
    return ["FICHIERS", items.slice(0, 40).map(f => `${f.type === "dir" ? "📁" : "📄"} ${f.name}`).join("\n") || "Vide."];
  }
});
