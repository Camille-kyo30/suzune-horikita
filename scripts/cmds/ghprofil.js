const { gh, miniCommande } = require("../../func/github");

module.exports = miniCommande({
  nom: "ghprofil",
  usage: "[pseudo]",
  description: "Voir un profil GitHub",
  parametres: "{\"user\":\"pseudo, vide = moi\"}",
  lireArgs: args => ({ user: args[0] }),
  executer: async a => {
    const u = await gh("get", a.user ? `/users/${encodeURIComponent(a.user)}` : "/user");
    return ["PROFIL", `👤 ${u.name || u.login} (@${u.login})\n📝 ${u.bio || "Pas de bio"}\n📦 Dépôts publics : ${u.public_repos}\n👥 Abonnés : ${u.followers} | Abonnements : ${u.following}\n🔗 ${u.html_url}`];
  }
});
