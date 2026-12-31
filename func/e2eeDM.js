// Commandes en message privé chiffré (E2EE), réservées aux admins du bot.
// Désactivé par défaut. Activation : variable d'environnement E2EE_DM=on
const path = require("path");
const style = require("./style.js");

const DEVICE_STORE = path.join(process.cwd(), "e2ee-device.json"); // clés privées : ne jamais publier

// La bibliothèque ne doit pas toucher aux réglages ni à l'écoute du bot
function safeApi(api, send) {
	return {
		getCurrentUserID: () => api.getCurrentUserID(),
		getAppState: () => api.getAppState(),
		httpPost: (url, form, ...rest) => api.httpPost(url,
			Object.fromEntries(Object.entries(form || {}).filter(([, v]) => v !== undefined)), ...rest),
		sendMessage: send,
		setOptions: () => { },
		listenMqtt: () => { },
		stopListenMqtt: () => { }
	};
}

async function toBuffer(stream) {
	if (Buffer.isBuffer(stream)) return stream;
	const chunks = [];
	for await (const chunk of stream) chunks.push(Buffer.from(chunk));
	return Buffer.concat(chunks);
}

function sender(client, fileName) {
	const ext = path.extname(fileName).slice(1).toLowerCase();
	if (["jpg", "jpeg", "png", "gif", "webp"].includes(ext)) return input => client.sendImage(input);
	if (["mp4", "mov", "webm", "mkv"].includes(ext)) return input => client.sendVideo(input);
	if (["mp3", "m4a", "ogg", "wav", "aac", "opus"].includes(ext)) return input => client.sendAudio(input);
	return input => client.sendFile(input);
}

async function sendE2EE(client, threadId, form) {
	const msg = typeof form === "string" ? { body: form } : (form || {});
	let last;
	if (msg.body)
		last = await client.sendMessage({ threadId, text: style.font(style.decorate(msg.body), msg.mentions) });
	for (const file of [].concat(msg.attachment || [])) {
		const fileName = path.basename(String(file.path || "image.png").split("?")[0]);
		last = await sender(client, fileName)({ threadId, data: await toBuffer(file), fileName });
	}
	return { messageID: last?.messageId, threadID: threadId, timestamp: Date.now() };
}

// Les réponses destinées à un chat chiffré partent par E2EE, le reste comme avant
function route(api, client, chats, sentIds) {
	const send = api.sendMessage.bind(api);
	api.sendMessage = function (form, threadID, callback, ...rest) {
		if (!chats.has(String(threadID)))
			return send(form, threadID, callback, ...rest);
		const done = typeof callback === "function" ? callback : null;
		return sendE2EE(client, String(threadID), form).then(info => {
			if (info.messageID) sentIds.add(info.messageID);
			done?.(null, info);
			return info;
		}, err => {
			console.error("[E2EE] envoi :", err.message);
			if (!done) throw err;
			done(err);
		});
	};
	// réactions et suppressions : pas encore gérées dans les chats chiffrés
	for (const [name, idIndex] of [["setMessageReaction", 1], ["unsendMessage", 0]]) {
		const original = api[name]?.bind(api);
		if (!original) continue;
		api[name] = function (...args) {
			if (!sentIds.has(args[idIndex]))
				return original(...args);
			args.find(a => typeof a === "function")?.(null);
			return Promise.resolve();
		};
	}
	return send;
}

let started = false;

module.exports = async function startE2EE(api, { load = () => require("fb-messenger-e2ee") } = {}) {
	if (process.env.E2EE_DM !== "on" || started) return null;
	started = true;
	try {
		const { FBClient } = load();
		const chats = new Set();
		const sentIds = new Set();
		const originalSend = api.sendMessage.bind(api);
		const client = new FBClient({ fcaApi: safeApi(api, originalSend), listenFca: false });
		const startedAt = Date.now();

		client.onEvent(async event => {
			try {
				if (event.type === "error")
					return console.error("[E2EE]", event.data.message);
				if (event.type !== "e2ee_message")
					return;
				const { id, senderId, threadId, text, isGroup, fromMe, timestampMs, replyTo } = event.data;
				const admins = (global.GoatBot.config.adminBot || []).map(String);
				if (isGroup || fromMe || !admins.includes(String(senderId)) || timestampMs < startedAt)
					return;
				chats.add(String(threadId));
				sentIds.add(id);
				await global.GoatBot.callBackListen(null, {
					type: replyTo ? "message_reply" : "message",
					threadID: String(threadId),
					senderID: String(senderId),
					messageID: id,
					body: text,
					isGroup: false,
					attachments: [],
					mentions: {},
					participantIDs: [],
					timestamp: String(timestampMs),
					messageReply: replyTo ? {
						messageID: replyTo.messageId,
						senderID: String(replyTo.senderId),
						threadID: String(threadId),
						body: "",
						attachments: []
					} : undefined
				});
			}
			catch (err) {
				console.error("[E2EE]", err.message);
			}
		});

		const { userId } = await client.connect();
		await client.connectE2EE(DEVICE_STORE, userId);
		route(api, client, chats, sentIds);
		console.log("[E2EE] connecté");
		return client;
	}
	catch (err) {
		console.error("[E2EE] désactivé :", err.message);
		return null;
	}
};
