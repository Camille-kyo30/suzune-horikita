const { gh, encPath, fullRepo, getFile, miniCommande } = require("../../func/github");

module.exports = miniCommande({
  nom: "ghsuppr",
  usage: "<depot> <fichier>",
  description: "Supprimer un fichier",
  parametres: "{\"repo\":\"dépôt\",\"path\":\"chemin\"}",
  ecrit: true,
  lireArgs: args => ({ repo: args[0], path: args[1] }),
  executer: async a => {
    const repo = await fullRepo(a.repo);
    const old = await getFile(repo, a.path || "");
    if (!old?.sha) throw new Error("Fichier introuvable.");
    await gh("delete", `/repos/${repo}/contents/${encPath(a.path)}`, { message: `Suppression de ${a.path} via Mini bot`, sha: old.sha });
    return ["SUPPRESSION", `🗑️ ${a.path} supprimé de ${repo}`];
  }
});
