const { gh, miniCommande } = require("../../func/github");

module.exports = miniCommande({
  nom: "ghcreer",
  usage: "<nom> [public]",
  description: "Créer un dépôt",
  parametres: "{\"repo\":\"nom\",\"private\":\"true ou false\"}",
  ecrit: true,
  lireArgs: args => ({ repo: args[0], private: args[1] !== "public" }),
  executer: async a => {
    const r = await gh("post", "/user/repos", { name: a.repo, private: a.private !== false, auto_init: true });
    return ["DÉPÔT CRÉÉ", `✅ ${r.full_name}\n${r.private ? "🔒 Privé" : "🌍 Public"}\n🔗 ${r.html_url}`];
  }
});
