const { gh, fullRepo, miniCommande } = require("../../func/github");

module.exports = miniCommande({
  nom: "ghtrouver",
  usage: "<fichier> [proprietaire/depot]",
  description: "Chercher un fichier par son nom",
  parametres: "{\"query\":\"nom du fichier\",\"repo\":\"seulement pour chercher dans un dépôt précis\"}",
  lireArgs: args => ({ query: args[0], repo: args[1] }),
  executer: async a => {
    const nom = String(a.query || a.path || "").trim();
    if (!nom) throw new Error("Nom du fichier manquant.");
    let items, coupe = false;
    if (a.repo) {
      // dans un dépôt précis : on parcourt toute son arborescence
      const repo = await fullRepo(a.repo);
      const t = await gh("get", `/repos/${repo}/git/trees/HEAD?recursive=1`);
      coupe = t.truncated;
      items = t.tree.filter(f => f.type === "blob" && f.path.split("/").pop().toLowerCase().includes(nom.toLowerCase()))
        .map(f => ({ repo, path: f.path }));
    } else {
      // sur tout GitHub (dépôts publics et les tiens)
      const r = await gh("get", `/search/code?q=${encodeURIComponent(`filename:${nom}`)}&per_page=8`);
      items = r.items.map(f => ({ repo: f.repository.full_name, path: f.path }));
  }
  if (!items.length) return ["FICHIER", `Aucun fichier « ${nom} » trouvé.${coupe ? "\n(dépôt trop grand : recherche incomplète)" : ""}`];
  return ["FICHIERS TROUVÉS", items.slice(0, 8).map((f, i) => `${i + 1}. ${f.repo}\n📄 ${f.path}`).join("\n") +
    `\n\n📖 agent lire ${items[0].repo} ${items[0].path}`, true];
  }
});
