const axios = require("axios");

const API = "https://christus-s-apis.vercel.app/api/na/search/lyrics";
const MAX = 9000; // au-delà seulement, le texte est coupé
const LYRICS = ["plainlyrics", "lyrics", "lyric", "paroles"];

// Cherche dans la réponse l'objet qui contient les paroles, quelle que soit sa profondeur
function find(data, depth = 0) {
	if (!data || typeof data !== "object" || depth > 5) return null;
	const key = Object.keys(data).find(k => LYRICS.includes(k.toLowerCase()) && typeof data[k] === "string" && data[k].trim());
	if (key) return { song: data, text: data[key].trim() };
	for (const value of Object.values(data)) {
		const found = find(value, depth + 1);
		if (found) return found;
	}
	return null;
}

const first = (song, keys) => keys.map(k => song[k]).find(v => typeof v === "string" && v.trim());

// L'API des paroles ne fournit pas d'image : on prend la pochette sur iTunes
async function cover(title, artist) {
	try {
		const song = artist && title.toLowerCase().startsWith(artist.toLowerCase())
			? title.slice(artist.length).replace(/^\s*[-–:]\s*/, "") : title;
		const { data } = await axios.get("https://itunes.apple.com/search", {
			params: { term: `${artist || ""} ${song}`.trim(), entity: "song", limit: 1, country: "FR" },
			timeout: 15000
		});
		const json = typeof data === "string" ? JSON.parse(data) : data;
		return json.results?.[0]?.artworkUrl100?.replace("100x100bb", "600x600bb") || null;
	} catch (e) {
		console.error("[lyrics] pochette :", e.message);
		return null;
	}
}

function split(text) {
	const parts = [""];
	for (const line of text.split("\n")) {
		if (parts[parts.length - 1].length + line.length > MAX && parts[parts.length - 1]) parts.push("");
		parts[parts.length - 1] += line + "\n";
	}
	return parts;
}

module.exports = {
	config: {
		name: "lyrics",
		aliases: ["paroles"],
		version: "1.2.0",
		author: "Camille Uchiha",
		countDown: 10,
		role: 0,
		description: { en: "Search song lyrics", fr: "Chercher les paroles d'une chanson" },
		category: "music",
		guide: { en: "{pn} <title and artist>", fr: "{pn} <titre et artiste>" }
	},

	onStart: async function ({ args, message }) {
		const query = args.join(" ").trim();
		if (!query) return message.reply("Écris le titre après la commande. Exemple : lyrics titre artiste");

		let data;
		try {
			data = (await axios.get(API, { params: { q: query }, timeout: 30000 })).data;
		} catch (e) {
			const why = e.response ? `HTTP ${e.response.status}` : e.message;
			console.error("[lyrics]", why);
			return message.reply(`❌ L'API des paroles ne répond pas (${why}).`);
		}

		const found = find(data);
		if (!found) {
			console.error("[lyrics] réponse sans paroles :", JSON.stringify(data).slice(0, 500));
			return message.reply("❌ Aucune parole trouvée pour cette recherche.");
		}

		const title = first(found.song, ["track", "title", "titre", "name", "song"]) || query;
		const artist = first(found.song, ["artist", "artiste", "author", "singer"]);
		const image = first(found.song, ["image", "thumbnail", "cover", "artwork"]) || await cover(title, artist);
		const parts = split(found.text);

		for (let i = 0; i < parts.length; i++) {
			const form = { body: `『 🎵 PAROLES 』\n${title}${artist ? ` - ${artist}` : ""}${parts.length > 1 ? ` (${i + 1}/${parts.length})` : ""}\n${parts[i]}` };
			if (i === 0 && image) {
				const stream = await global.utils.getStreamFromURL(image).catch(() => null);
				if (stream) form.attachment = stream;
			}
			await message.reply(form);
		}
	}
};
