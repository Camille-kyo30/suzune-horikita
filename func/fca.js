// Bibliothèque Facebook : remplace @eryxenx/fca (introuvable sur npm) par mini-fca
// mini-fca n'a pas les mêmes signatures que celles attendues par GoatBot : on les adapte ici.
const { login } = require("mini-fca");
const { envoyerAvecEffet } = require("./effects");

// Appelle une fonction "promesse" et respecte un éventuel callback (err, data)
function rendre(promesse, callback) {
	if (typeof callback !== "function") return promesse;
	promesse.then(data => callback(null, data), err => callback(err));
}

function adapter(api) {
	if (!api) return api;
	const origine = { ...api };

	// GoatBot : sendMessage(message, threadID, callback, repondreA, estUnGroupe)
	// mini-fca : sendMessage(message, threadID, repondreA, estPrive)
	if (origine.sendMessage) {
		api.sendMessage = (message, threadID, callback, repondreA, estUnGroupe) => {
			if (typeof callback === "string") [callback, repondreA] = [undefined, callback];
			// sans indication : un identifiant de groupe a 16 chiffres ou plus, un profil 15 au maximum
			const prive = !Array.isArray(threadID) &&
				(typeof estUnGroupe === "boolean" ? !estUnGroupe : String(threadID).length <= 15);
			const contenu = typeof message === "object" ? { ...message } : String(message);
			if (contenu.textEffect) return rendre(envoyerAvecEffet(api, contenu, threadID, repondreA), callback);
			return rendre(origine.sendMessage(contenu, threadID, repondreA || undefined, prive), callback);
		};
	}

	// Fonctions sans callback dans mini-fca : [nom, nombre d'arguments]
	for (const [nom, nb] of [["unsendMessage", 1], ["setMessageReaction", 2], ["getThreadInfo", 1], ["getThreadHistory", 3], ["getThreadList", 3]]) {
		if (!origine[nom]) continue;
		api[nom] = (...args) => {
			const callback = args.find(a => typeof a === "function");
			const utiles = args.filter(a => typeof a !== "function").slice(0, nb);
			return rendre(origine[nom](...utiles), callback);
		};
	}

	// Membres du groupe : mini-fca les regroupe dans gcmember et signale l'échec dans le résultat
	if (origine.gcmember) {
		const membres = action => (userID, threadID, callback) => rendre(
			origine.gcmember(action, userID, threadID).then(r => {
				if (r && r.type === "error_gc") throw new Error(r.error);
				return r;
			}), callback);
		api.addUserToGroup = membres("add");
		api.removeUserFromGroup = membres("remove");
	}

	// Mêmes arguments, noms différents
	if (origine.nickname) api.changeNickname = origine.nickname;
	if (origine.gcname) api.setTitle = origine.gcname;
	if (origine.emoji) api.changeThreadEmoji = origine.emoji;
	if (origine.theme) api.changeThreadColor = origine.theme;

	// GoatBot attend getUserInfo -> { [id]: infos } ; mini-fca renvoie l'objet seul (ou un tableau)
	if (origine.getUserInfo) {
		api.getUserInfo = (ids, callback) => rendre(new Promise((resolve, reject) => {
			origine.getUserInfo(ids, true, (err, data) => {
				if (err) return reject(err);
				resolve(Array.isArray(ids)
					? Object.fromEntries((data || []).map(u => [u.id, u]))
					: { [ids]: data });
			})?.catch?.(() => {}); // l'erreur est déjà transmise au callback ci-dessus
		}), callback);
	}

	return api;
}

module.exports = function (identifiants, options, callback) {
	if (typeof options === "function") [options, callback] = [{}, options];
	return login(identifiants, options, (err, api) => callback(err, err ? api : adapter(api)));
};
