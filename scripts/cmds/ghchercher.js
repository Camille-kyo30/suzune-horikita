const { gh, miniCommande } = require("../../func/github");

module.exports = miniCommande({
  nom: "ghchercher",
  usage: "<mots>",
  description: "Chercher des dépôts",
  parametres: "{\"query\":\"mots clés\"}",
  lireArgs: args => ({ query: args.join(" ") }),
  executer: async a => {
    const s = await gh("get", `/search/repositories?q=${encodeURIComponent(a.query || "")}&per_page=5`);
    return ["RECHERCHE", s.items.map(r => `📦 ${r.full_name} ⭐${r.stargazers_count}\n${r.html_url}`).join("\n") || "Aucun résultat."];
  }
});
