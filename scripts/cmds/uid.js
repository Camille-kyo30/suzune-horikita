const { findUid } = global.utils;
const regExCheckURL = /^(http|https):\/\/[^ "]+$/;

function dossier(name, quote) {
	return `┌───[ 🪻 𝐇𝐎𝐑𝐈𝐊𝐈𝐓𝐀 // 𝐃𝐎𝐒𝐒𝐈𝐄𝐑 ]───┐\\n` +
		`│ 👤 Agent : ${name}\\n` +
		`│ 📝 Note  : « ${quote} »\\n` +
		`└───[ ⚖️ 𝐒𝐓𝐀𝐓𝐔𝐓 : 𝐍𝐎𝐌𝐈𝐍𝐀𝐋 ]─────┘`;
}

module.exports = {
	config: {
		name: "uid",
		version: "1.3",
		author: "Aminul Sardar",
		countDown: 5,
		role: 0,
		description: {
			vi: "Xem user id facebook của người dùng",
			en: "View facebook user id of user",
			fr: "Afficher l’identifiant Facebook d’un membre"
		},
		category: "info",
		guide: {
			vi: "   {pn}: dùng để xem id facebook của bạn"
				+ "\n   {pn} @tag: xem id facebook của những người được tag"
				+ "\n   {pn} <link profile>: xem id facebook của link profile"
				+ "\n   Phản hồi tin nhắn của người khác kèm lệnh để xem id facebook của họ",
			en: "   {pn}: use to view your facebook user id"
				+ "\n   {pn} @tag: view facebook user id of tagged people"
				+ "\n   {pn} <profile link>: view facebook user id of profile link"
				+ "\n   Reply to someone's message with the command to view their facebook user id",
			fr: "   {pn} : afficher ton identifiant Facebook"
				+ "\n   {pn} @mention : afficher l’identifiant des membres mentionnés"
				+ "\n   {pn} <lien de profil> : afficher l’identifiant associé au profil"
				+ "\n   Réponds au message d’un membre avec la commande pour afficher son identifiant"
		}
	},

	langs: {
		vi: {
			syntaxError: "Vui lòng tag người muốn xem uid hoặc để trống để xem uid của bản thân"
		},
		en: {
			syntaxError: "Please tag the person you want to view uid or leave it blank to view your own uid"
		},
		fr: {
			syntaxError: "Mentionne un membre pour afficher son identifiant, ou laisse vide pour afficher le tien."
		}
	},

	onStart: async function ({ message, event, args, getLang }) {
		if (event.messageReply)
			return message.reply(dossier("UID", event.messageReply.senderID));
		if (!args[0])
			return message.reply(dossier("UID", event.senderID));
		if (args[0].match(regExCheckURL)) {
			let msg = '';
			for (const link of args) {
				try {
					const uid = await findUid(link);
					msg += `${link} => ${uid}\n`;
				}
				catch (e) {
					msg += `${link} (ERROR) => ${e.message}\n`;
				}
			}
			message.reply(dossier("UID", msg.trim()));
			return;
		}

		let msg = "";
		const { mentions } = event;
		for (const id in mentions)
			msg += `${mentions[id].replace("@", "")}: ${id}\n`;
		message.reply(dossier("UID", msg.trim() || getLang("syntaxError")));
	}
};