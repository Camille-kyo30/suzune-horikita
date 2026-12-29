const fs = require("fs-extra");
const path = require("path");
const { getPrefix } = global.utils;
const { commands, aliases } = global.GoatBot;

function dossier(name, quote) {
	return `┌───[ 🪻 𝐇𝐎𝐑𝐈𝐊𝐈𝐓𝐀 // 𝐃𝐎𝐒𝐒𝐈𝐄𝐑 ]───┐\\n` +
		`│ 👤 Agent : ${name}\\n` +
		`│ 📝 Note  : « ${quote} »\\n` +
		`└───[ ⚖️ 𝐒𝐓𝐀𝐓𝐔𝐓 : 𝐍𝐎𝐌𝐈𝐍𝐀𝐋 ]─────┘`;
}

module.exports = {
	config: {
		name: "help",
		version: "2.5",
		author: "Aminul Sardar",
		countDown: 5,
		role: 0,
		description: {
			en: "View all commands and usage",
			fr: "Afficher toutes les commandes et leur utilisation",
			vi: "Xem tất cả lệnh và cách dùng"
		},
		category: "info",
		guide: {
			fr: "{pn} [page]\n{pn} <nom de commande>",
			en: "{pn} [page]\n{pn} <command name>",
			vi: "{pn} [trang]\n{pn} <tên lệnh>"
		}
	},

	langs: {
		en: {
			pageNotFound: "⚠️ Page %1 does not exist.",
			commandNotFound: "⚠️ Command \"%1\" not found.",
			helpList:
				"╔═════•| 💜 |•═════╗\n" +
				" GOAT-BOT 𝐏𝐑𝐎𝐉𝐄𝐂𝐓\n" +
				"╚═════•| 💜 |•═════╝\n\n" +
				"📜 𝐏𝐀𝐆𝐄 %1/%2 📜\n\n" +
				" ━❮🖤❯━━━❪🕊️❫━━━❮🩷❯━\n" +
				"%3" +
				" ━❮🖤❯━━━❪🕊️❫━━━❮🩷❯━\n\n" +
				"━❮🖤❯━━━❪🕊️❫━━━❮🩷❯━",

			commandInfo:
				"╔═════•| 📖 |•═════╗\n" +
				"   𝐂𝐎𝐌𝐌𝐀𝐍𝐃 𝐃𝐄𝐓𝐀𝐈𝐋𝐒\n" +
				"╚═════•| 📖 |•═════╝\n\n" +
				"🔹 Name: %1\n" +
				"🔹 Description: %2\n" +
				"🔹 Role: %3\n" +
				"🔹 Version: %4\n" +
				"🔹 Author: %5\n\n" +
				"💡 Usage:\n%6\n\n" +
				"━❮🖤❯━━━❪🕊️❫━━━❮🩷❯━"
		},

		fr: {
			pageNotFound: "⚠️ La page %1 n’existe pas.",
			commandNotFound: "⚠️ La commande « %1 » est introuvable.",
			helpList: "╔═════•| ♟️ |•═════╗\n SUZUNE HORIKITA\n╚═════•| ♟️ |•═════╝\n\n📚 PAGE %1/%2\n\n%3\n━━━━━━━━━━━━━━━━",
			commandInfo: "╔═════•| 📘 |•═════╗\n DÉTAILS DE LA COMMANDE\n╚═════•| 📘 |•═════╝\n\n🔹 Nom : %1\n🔹 Description : %2\n🔹 Autorisation : %3\n🔹 Version : %4\n🔹 Auteur : %5\n\n💡 Utilisation :\n%6\n\n━━━━━━━━━━━━━━━━"
		},
		vi: {
			pageNotFound: "⚠️ Trang %1 không tồn tại.",
			commandNotFound: "⚠️ Lệnh \"%1\" không tồn tại.",
			helpList:
				"╔═════•| 💜 |•═════╗\n" +
				" GOAT-BOT 𝐏𝐑𝐎𝐉𝐄𝐂𝐓\n" +
				"╚═════•| 💜 |•═════╝\n\n" +
				"📜 𝐓𝐫𝐚𝐧𝐠 %1/%2 📜\n\n" +
				" ━❮🖤❯━━━❪🕊️❫━━━❮🩷❯━\n" +
				"%3" +
				" ━❮🖤❯━━━❪🕊️❫━━━❮🩷❯━\n\n" +
				"━❮🖤❯━━━❪🕊️❫━━━❮🩷❯━",

			commandInfo:
				"╔═════•| 📖 |•═════╗\n" +
				"   𝐓𝐇𝐎̂𝐍𝐆 𝐓𝐈𝐍 𝐋𝐄̣̂𝐍𝐇\n" +
				"╚═════•| 📖 |•═════╝\n\n" +
				"🔹 Tên: %1\n" +
				"🔹 Mô tả: %2\n" +
				"🔹 Quyền: %3\n" +
				"🔹 Phiên bản: %4\n" +
				"🔹 Tác giả: %5\n\n" +
				"💡 Cách dùng:\n%6\n\n" +
				"━❮🖤❯━━━❪🕊️❫━━━❮🩷❯━"
		}
	},

	onStart: async function ({ message, args, event, threadsData, getLang, role }) {
		const { threadID } = event;
		const threadData = await threadsData.get(threadID);
		const prefix = getPrefix(threadID);

		// If user requests command details (and args[0] is not a number)
		if (args[0] && isNaN(args[0])) {
			const cmdName = args[0].toLowerCase();
			let command = commands.get(cmdName) || commands.get(aliases.get(cmdName));
			if (!command)
				return message.reply(dossier("HELP", getLang("commandNotFound", args[0])));

			const cfg = command.config;
			const langPath = path.join(__dirname, "../../languages/cmds", `${global.GoatBot.config.language || "en"}.js`);
			const commandTranslations = fs.existsSync(langPath) ? require(langPath) : {};
			const translatedCommand = commandTranslations[cfg.name] || {};
			const usage = (translatedCommand.guide || cfg.guide?.fr || cfg.guide?.en || cfg.guide || "")
				.replace(/\{pn\}/g, prefix + cfg.name);

			const roleText =
				cfg.role == 0 ? "0 (Tous les membres)" :
				cfg.role == 1 ? "1 (Administrateurs du groupe)" :
				"2 (Administrateurs du bot)";

			return message.reply(
				dossier("HELP", getLang("commandInfo",
					cfg.name,
					translatedCommand.description || cfg.description?.fr || cfg.description?.en || cfg.description || "Aucune description",
					roleText,
					cfg.version || "1.0",
					cfg.author || "Unknown",
					usage || "Aucun guide d’utilisation"
				))
			);
		}

		// Else: list commands
		let arrayInfo = [];
		for (const [name, value] of commands) {
			if (value.config.role > 1 && role < value.config.role) continue;
			arrayInfo.push(name);
		}
		arrayInfo.sort();

		// Pagination
		const page = parseInt(args[0]) || 1;
		const numberOfOnePage = 10;
		const totalPage = Math.ceil(arrayInfo.length / numberOfOnePage);
		if (page < 1 || page > totalPage)
			return message.reply(dossier("HELP", getLang("pageNotFound", page)));

		const start = (page - 1) * numberOfOnePage;
		const end = start + numberOfOnePage;
		const listPage = arrayInfo.slice(start, end);

		let textList = "";
		listPage.forEach((cmd, index) => {
			textList += `│ ▪ ${start + index + 1} ➩ ${cmd}\n`;
		});

		return message.reply(dossier("HELP", getLang("helpList", page, totalPage, textList)));
	}
};
