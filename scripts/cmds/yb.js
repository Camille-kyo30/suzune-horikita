const axios = require("axios");
const { Readable } = require("stream");

const SEARCH = "https://christus-s-apis.vercel.app/api/v1/yts";
// même service de téléchargement que ta commande yt
const DOWNLOAD = "https://aminul-rest-api-three.vercel.app/downloader/alldownloader";
const MAX_BYTES = 25 * 1024 * 1024; // limite d'envoi de Messenger

// Cherche dans la réponse la première liste de vidéos, quelle que soit sa profondeur
function findList(data, depth = 0) {
	if (!data || typeof data !== "object" || depth > 4) return [];
	if (Array.isArray(data)) {
		const videos = data.map(toVideo).filter(Boolean);
		if (videos.length) return videos;
	}
	for (const value of Object.values(data)) {
		const videos = findList(value, depth + 1);
		if (videos.length) return videos;
	}
	return [];
}

function toVideo(v) {
	if (!v || typeof v !== "object") return null;
	const id = v.videoId || (typeof v.id === "string" && v.id.length === 11 ? v.id : null);
	const url = v.url || v.link || (id && `https://www.youtube.com/watch?v=${id}`);
	if (!v.title || !/youtu\.?be/.test(url || "")) return null;
	const duration = v.timestamp || v.duration?.timestamp || (typeof v.duration === "string" ? v.duration : "");
	return { title: v.title, url, duration, author: v.author?.name || v.channel?.name || v.channel || v.author || "" };
}

module.exports = {
	config: {
		name: "yb",
		version: "1.0.0",
		author: "Camille Uchiha",
		countDown: 10,
		role: 0,
		description: { en: "Search and send a YouTube video", fr: "Chercher et envoyer une vidéo YouTube" },
		category: "media",
		guide: { en: "{pn} <keywords>, then reply with a number", fr: "{pn} <mots clés>, puis réponds avec un numéro" }
	},

	onStart: async function ({ args, message, event, commandName }) {
		const query = args.join(" ").trim();
		if (!query) return message.reply("Écris des mots clés. Exemple : yb chats drôles");
		let data;
		try {
			data = (await axios.get(SEARCH, { params: { q: query }, timeout: 30000 })).data;
		} catch (e) {
			const why = e.response ? `HTTP ${e.response.status}` : e.message;
			console.error("[yb]", why);
			return message.reply(`❌ La recherche ne répond pas (${why}).`);
		}
		const videos = findList(data).slice(0, 6);
		if (!videos.length) {
			console.error("[yb] réponse sans vidéos :", JSON.stringify(data).slice(0, 600));
			return message.reply("❌ Aucune vidéo trouvée.");
		}
		const lines = videos.map((v, i) => `${i + 1}. ${v.title}\n⏱ ${v.duration || "?"}${typeof v.author === "string" && v.author ? ` • ${v.author}` : ""}`).join("\n");
		return message.reply(`『 🎬 YOUTUBE 』\n${lines}\nRéponds avec un numéro (1 à ${videos.length}).`, (err, info) => {
			if (err || !info) return;
			global.GoatBot.onReply.set(info.messageID, { commandName, author: event.senderID, videos });
		});
	},

	onReply: async function ({ message, event, Reply }) {
		if (event.senderID !== Reply.author) return;
		const video = Reply.videos[Number((event.body || "").trim()) - 1];
		if (!video) return message.reply("❌ Numéro invalide.");
		global.GoatBot.onReply.delete(event.messageReply.messageID);
		await message.reply("⏳ Téléchargement en cours…");

		try {
			const res = (await axios.get(DOWNLOAD, { params: { url: video.url }, timeout: 60000 })).data;
			const links = res?.data?.data || res?.data || {};
			// qualité haute d'abord, puis basse si la vidéo est trop lourde
			for (const link of [links.high, links.low].filter(Boolean)) {
				let file;
				try {
					file = (await axios.get(link, { responseType: "arraybuffer", timeout: 120000, maxContentLength: MAX_BYTES })).data;
				} catch (e) {
					console.error("[yb] fichier :", e.message);
					continue;
				}
				const stream = Readable.from([Buffer.from(file)], { objectMode: false });
				stream.path = "video.mp4";
				return await message.reply({ body: `『 🎬 VIDÉO 』\n${video.title}`, attachment: stream });
			}
			return message.reply(`❌ Vidéo trop lourde (plus de 25 Mo) ou indisponible.\n${video.url}`);
		} catch (e) {
			console.error("[yb]", e.message);
			return message.reply(`❌ Téléchargement impossible.\n${video.url}`);
		}
	}
};
