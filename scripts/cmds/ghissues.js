const { gh, fullRepo, miniCommande } = require("../../func/github");

module.exports = miniCommande({
  nom: "ghissues",
  usage: "<depot>",
  description: "Lister les issues ouvertes",
  parametres: "{\"repo\":\"dépôt\"}",
  lireArgs: args => ({ repo: args[0] }),
  executer: async a => {
    const l = await gh("get", `/repos/${await fullRepo(a.repo)}/issues?per_page=10`);
    return ["ISSUES", l.map(i => `#${i.number} ${i.title}`).join("\n") || "Aucune issue ouverte."];
  }
});
