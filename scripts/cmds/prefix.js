const fs = require("fs-extra");
const { utils } = global;

function dossier(name, quote) {
	return `┌───[ 🪻 𝐇𝐎𝐑𝐈𝐊𝐈𝐓𝐀 // 𝐃𝐎𝐒𝐒𝐈𝐄𝐑 ]───┐\n` +
		`│ 👤 Agent : ${name}\n` +
		`│ 📝 Note  : « ${quote} »\n` +
		`└───[ ⚖️ 𝐒𝐓𝐀𝐓𝐔𝐓 : 𝐍𝐎𝐌𝐈𝐍𝐀𝐋 ]─────┘`;
}

module.exports = {
	config: {
		name: "prefix",
		version: "1.5",
		author: "Aminul Sardar",
		countDown: 5,
		role: 0,
		description: { en: "Change bot's command prefix in your chat or globally (admin only)", fr: "Modifier le préfixe du bot dans ce groupe ou globalement (administrateurs uniquement)" },
		category: "config",
		guide: {
			vi: `
   {pn} <new prefix> : Thay đổi prefix mới trong box chat của bạn
   Ví dụ: {pn} #
 
   {pn} <new prefix> -g : Thay đổi prefix mới trong hệ thống bot (chỉ admin)
   Ví dụ: {pn} # -g
 
   {pn} reset : Reset prefix về mặc định
`,
			en: `
   {pn} <new prefix> : Change new prefix in your box chat
   Example: {pn} #

   {pn} <new prefix> -g : Change new prefix in system bot (admin only)
   Example: {pn} # -g

   {pn} reset : Reset prefix to default
`
		}
	},

	langs: {
		vi: {
			reset: "Đã reset prefix về mặc định: %1",
			onlyAdmin: "Chỉ admin mới có thể thay đổi prefix hệ thống bot",
			confirmGlobal: "Vui lòng thả cảm xúc vào tin nhắn này để xác nhận thay đổi prefix toàn hệ thống bot",
			confirmThisThread: "Vui lòng thả cảm xúc vào tin nhắn này để xác nhận thay đổi prefix trong nhóm chat của bạn",
			successGlobal: "Đã thay đổi prefix hệ thống bot thành: %1",
			successThisThread: "Đã thay đổi prefix trong nhóm chat của bạn thành: %1",
			myPrefix: `➽────────────────❥\n🌟 Thông tin Prefix Bot 🌟\n\n💫 🌐 Prefix hệ thống: %1\n🛸 Prefix nhóm của bạn: %2\n🔧 Sử dụng: Gõ "%2help" để xem tất cả lệnh\n👑 Bot by: @Aminusardar\n🎯 Chúc bạn sử dụng bot vui vẻ! 💖\n➽────────────────❥`
		},
		en: {
			reset: "Your prefix has been reset to default: %1",
			onlyAdmin: "Only admin can change prefix of system bot",
			confirmGlobal: "Please react to this message to confirm change prefix of system bot",
			confirmThisThread: "Please react to this message to confirm change prefix in your box chat",
			successGlobal: "Changed prefix of system bot to: %1",
			successThisThread: "Changed prefix in your box chat to: %1",
			myPrefix: `➽────────────────❥\n🌟 Bot Prefix Information 🌟\n\n💫 🌐 System prefix: %1\n🛸 Your box chat prefix: %2\n🔧 Usage: Type "%2help" to see all commands\n👑 Bot by: @Aminusardar\n🎯 Enjoy using the bot! 💖\n➽────────────────❥`
		}
	},

	onStart: async function ({ message, role, args, commandName, event, threadsData, getLang }) {
		if (!args[0])
			return message.SyntaxError();
		if (args[0] === 'reset') {
			await threadsData.set(event.threadID, null, "data.prefix");
			return message.reply(dossier("PREFIX", getLang("reset", global.GoatBot.config.prefix)));
		}
		const newPrefix = args[0];
		const formSet = { commandName, author: event.senderID, newPrefix };
		if (args[1] === "-g") {
			if (role < 2) return message.reply(dossier("PREFIX", getLang("onlyAdmin")));
			formSet.setGlobal = true;
		} else formSet.setGlobal = false;
		return message.reply(dossier("PREFIX", args[1] === "-g" ? getLang("confirmGlobal") : getLang("confirmThisThread")), (err, info) => {
			formSet.messageID = info.messageID;
			global.GoatBot.onReaction.set(info.messageID, formSet);
		});
	},

	onReaction: async function ({ message, threadsData, event, Reaction, getLang }) {
		const { author, newPrefix, setGlobal } = Reaction;
		if (event.userID !== author) return;
		if (setGlobal) {
			global.GoatBot.config.prefix = newPrefix;
			fs.writeFileSync(global.client.dirConfig, JSON.stringify(global.GoatBot.config, null, 2));
			return message.reply(dossier("PREFIX", getLang("successGlobal", newPrefix)));
		}
		await threadsData.set(event.threadID, newPrefix, "data.prefix");
		return message.reply(dossier("PREFIX", getLang("successThisThread", newPrefix)));
	},

	onChat: async function ({ event, message, getLang }) {
		if (event.body && event.body.toLowerCase() === "prefix") {
			const systemPrefix = global.GoatBot.config.prefix;
			const threadPrefix = utils.getPrefix(event.threadID);
			return message.reply(dossier("PREFIX", getLang("myPrefix", systemPrefix, threadPrefix)));
		}
	}
};
