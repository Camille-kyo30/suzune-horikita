const { gh, miniCommande } = require("../../func/github");

module.exports = miniCommande({
  nom: "ghdepots",
  usage: "",
  description: "Lister mes dépôts récents",
  parametres: "{}",
  lireArgs: () => ({}),
  executer: async a => {
    const list = await gh("get", "/user/repos?sort=updated&per_page=10");
    return ["MES DÉPÔTS", list.map((r, i) => `${i + 1}. ${r.private ? "🔒" : "🌍"} ${r.name} ⭐${r.stargazers_count}`).join("\n") || "Aucun dépôt."];
  }
});
