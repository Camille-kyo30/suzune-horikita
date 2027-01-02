const { gh, encPath, fullRepo, getFile, miniCommande } = require("../../func/github");

module.exports = miniCommande({
  nom: "ghecrire",
  usage: "<depot> <fichier> (contenu à la ligne)",
  description: "Créer ou modifier un fichier",
  parametres: "{\"repo\":\"dépôt\",\"path\":\"chemin\",\"content\":\"contenu COMPLET du fichier\"}",
  ecrit: true,
  lireArgs: (args, content) => ({ repo: args[0], path: args[1], content }),
  executer: async a => {
    if (!a.path || !a.content) throw new Error("Chemin ou contenu manquant.");
    const repo = await fullRepo(a.repo);
    const old = await getFile(repo, a.path);
    const r = await gh("put", `/repos/${repo}/contents/${encPath(a.path)}`, {
      message: `${old ? "Mise à jour" : "Ajout"} de ${a.path} via Mini bot`,
      content: Buffer.from(a.content, "utf8").toString("base64"),
      sha: old?.sha
    });
    return ["COMMIT", `✅ ${a.path} ${old ? "mis à jour" : "créé"}\n🔗 ${r.content.html_url}`];
  }
});
