// Bibliothèque Facebook : remplace @eryxenx/fca (introuvable sur npm) par mini-fca
const { login } = require("mini-fca");

// GoatBot attend getUserInfo -> { [id]: infos } ; mini-fca renvoie l'objet seul (ou un tableau)
function adapter(api) {
	const original = api && api.getUserInfo;
	if (typeof original !== "function") return api;

	api.getUserInfo = function (ids, callback) {
		const versMap = data => Array.isArray(ids)
			? Object.fromEntries((data || []).map(u => [u.id, u]))
			: { [ids]: data };

		const promesse = new Promise((resolve, reject) => {
			original.call(api, ids, true, (err, data) => err ? reject(err) : resolve(versMap(data)))
				?.catch?.(() => {}); // l'erreur est déjà transmise au callback ci-dessus
		});

		if (typeof callback !== "function") return promesse;
		promesse.then(data => callback(null, data), err => callback(err));
	};
	return api;
}

module.exports = function (identifiants, options, callback) {
	if (typeof options === "function") [options, callback] = [{}, options];
	return login(identifiants, options, (err, api) => callback(err, err ? api : adapter(api)));
};
