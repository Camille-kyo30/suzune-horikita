const { gh, fullRepo, miniCommande } = require("../../func/github");

module.exports = miniCommande({
  nom: "ghdepot",
  usage: "<depot>",
  description: "Détails d'un dépôt",
  parametres: "{\"repo\":\"nom ou proprietaire/nom\"}",
  lireArgs: args => ({ repo: args[0] }),
  executer: async a => {
    const r = await gh("get", `/repos/${await fullRepo(a.repo)}`);
    return ["DÉPÔT", `📦 ${r.full_name}\n📝 ${r.description || "Sans description"}\n💻 ${r.language || "?"}\n⭐ ${r.stargazers_count} | 🍴 ${r.forks_count} | 🐞 ${r.open_issues_count}\n🔗 ${r.html_url}`];
  }
});
