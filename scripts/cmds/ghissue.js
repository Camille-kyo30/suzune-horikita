const { gh, fullRepo, miniCommande } = require("../../func/github");

module.exports = miniCommande({
  nom: "ghissue",
  usage: "<depot> <titre> (texte à la ligne)",
  description: "Créer une issue",
  parametres: "{\"repo\":\"dépôt\",\"title\":\"titre\",\"content\":\"texte\"}",
  ecrit: true,
  lireArgs: (args, content) => ({ repo: args[0], title: args.slice(1).join(" "), content }),
  executer: async a => {
    const r = await gh("post", `/repos/${await fullRepo(a.repo)}/issues`, { title: a.title, body: a.content || "" });
    return ["ISSUE CRÉÉE", `✅ #${r.number} ${r.title}\n🔗 ${r.html_url}`];
  }
});
