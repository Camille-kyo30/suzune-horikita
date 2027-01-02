// Effets d'envoi Messenger (cœurs, cadeau, confettis, feu).
// L'envoi HTTP de mini-fca ne sait pas les transmettre : ils passent par MQTT (/ls_req).
// La librairie n'est pas modifiée (elle refuse de démarrer si un de ses fichiers change).
// Les effets ne s'affichent pas dans les discussions chiffrées (E2EE).

const EFFETS = { hearts: [1, "LOVE"], gift: [2, "GIFTWRAP"], confetti: [3, "CELEBRATION"], fire: [4, "FIRE"],
	valentine: [1, "LOVE"], antivalentine: [1, "LOVE"] };

let numero = 5000; // numéro de requête, pour reconnaître la réponse de Facebook

const nouvelId = () => String((BigInt(Date.now()) << 22n) | BigInt(Math.floor(Math.random() * 4194304)));

async function envoyerAvecEffet(api, message, threadID, repondreA) {
	const effet = EFFETS[message.textEffect];
	if (!effet) throw new Error(`Effet inconnu : ${message.textEffect}`);
	if (message.attachment) throw new Error("Un effet ne s'envoie qu'avec du texte");
	const texte = String(message.body || "").trim();
	if (!texte) throw new Error("Un effet a besoin d'un texte");
	const mqtt = api.ctx?.mqttClient;
	if (!mqtt?.connected) throw new Error("Connexion temps réel (MQTT) indisponible");

	const [style, nom] = effet;
	const otid = nouvelId();
	const envoi = {
		thread_id: String(threadID),
		otid,
		source: 2097153,
		send_type: 1,
		sync_group: 1,
		text: texte,
		initiating_source: 0,
		skip_url_preview_gen: 1,
		text_has_links: /(https?:\/\/|www\.)/i.test(texte) ? 1 : 0,
		multitab_env: 0,
		text_effect_id: style,
		power_up_style: style,
		metadata_dataclass: JSON.stringify({
			media_accessibility_metadata: { alt_text: null },
			power_up: { power_up_style: nom }
		})
	};
	if (repondreA) envoi.reply_metadata = { reply_source_id: String(repondreA), reply_source_type: 1, reply_type: 0 };

	const requete = ++numero;
	const contenu = JSON.stringify({
		app_id: "2220391788200892",
		payload: JSON.stringify({
			tasks: [{ label: "46", payload: JSON.stringify(envoi), queue_name: String(threadID), task_id: 400, failure_count: null }],
			epoch_id: nouvelId(),
			version_id: "24804310205905615",
			data_trace_id: null
		}),
		request_id: requete,
		type: 3
	});

	// La réponse sert seulement à retrouver l'identifiant du message. Sans réponse après 5 s,
	// on ne renvoie rien d'autre : le message est peut-être parti, il serait envoyé en double.
	let ecouteur, minuteur;
	const reponse = new Promise(resolve => {
		ecouteur = (topic, data) => {
			if (topic !== "/ls_resp") return;
			try {
				const r = JSON.parse(data.toString());
				if (r.request_id === requete) resolve(String(r.payload).match(/mid\.\$[A-Za-z0-9_-]+/)?.[0]);
			} catch (e) { /* réponse illisible : ignorée */ }
		};
		minuteur = setTimeout(resolve, 5000);
	});
	mqtt.on("message", ecouteur);
	mqtt.subscribe("/ls_resp");
	try {
		await new Promise((resolve, reject) =>
			mqtt.publish("/ls_req", contenu, { qos: 1, retain: false }, err => err ? reject(err) : resolve())?.catch?.(reject));
		const messageID = await reponse;
		return { threadID, messageID: messageID || otid, timestamp: Date.now() };
	}
	finally {
		clearTimeout(minuteur);
		mqtt.removeListener("message", ecouteur);
	}
}

// Réponse d'une commande avec un effet ; si l'effet échoue, le message part normalement.
const repondre = (message, texte, effet) =>
	message.reply({ body: texte, textEffect: effet }).catch(err => {
		console.error("[effet]", err?.message || err);
		return message.reply(texte);
	});

module.exports = { EFFETS, envoyerAvecEffet, repondre };
