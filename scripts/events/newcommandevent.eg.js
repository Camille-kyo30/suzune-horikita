/**
 * @Vietnamese
 * Trước tiên bạn cần có kiến thức về javascript như biến, hàm, vòng lặp, mảng, object, promise, async/await,... bạn có thể tìm hiểu thêm tại đây: https://developer.mozilla.org/en-US/docs/Web/JavaScript hoặc tại đây: https://www.w3schools.com/js/
 * Tiếp theo là kiến thức về Nodejs như require, module.exports, ... bạn có thể tìm hiểu thêm tại đây: https://nodejs.org/en/docs/
 * Và kiến thức về api không chính thức của facebook như api.sendMessage, api.changeNickname,... bạn có thể tìm hiểu thêm tại đây: https://github.com/ntkhang03/fb-chat-api/blob/master/DOCS.md
 * Nếu tên file kết thúc bằng `.eg.js` thì nó sẽ không được load vào bot, nếu muốn load vào bot thì đổi phần mở rộng của file thành `.js`
 */

/**
 * @Français
 * Pour créer un événement, vous devez connaître les bases de JavaScript : variables, fonctions, boucles, tableaux, objets, promesses et async/await. Documentation : https://developer.mozilla.org/fr/docs/Web/JavaScript
 * Vous devez également connaître Node.js (require, module.exports, etc.) : https://nodejs.org/fr/docs
 * Pour les méthodes de l’API Facebook non officielle (api.sendMessage, api.changeNickname, etc.), consultez la documentation du projet FCA utilisé.
 * Un fichier dont le nom se termine par `.eg.js` n’est pas chargé par le bot. Pour l’activer, créez une copie avec l’extension `.js`.
 */

/**
 * @English
 * First you need to have knowledge of javascript such as variables, functions, loops, arrays, objects, promise, async/await, ... you can learn more at here: https://developer.mozilla.org/en-US/docs/Web/JavaScript or here: https://www.w3schools.com/js/
 * Next is knowledge of Nodejs such as require, module.exports, ... you can learn more at here: https://nodejs.org/en/docs/
 * And knowledge of unofficial facebook api such as api.sendMessage, api.changeNickname,... you can learn more at here: https://github.com/ntkhang03/fb-chat-api/blob/master/DOCS.md
 * If the file name ends with `.eg.js` then it will not be loaded into the bot, if you want to load it into the bot then change the file extension to `.js`
 */

module.exports = {
	config: {
		name: "commandName", // Nom de l’événement, il doit être unique
		version: "1.0", // Version de l’événement
		author: "Aminul Sardar", // Auteur de l’événement
		category: "events" // Catégorie de l’événement : doit être "events"
	},

	langs: {
		vi: {
			hello: "xin chào thành viên mới",
			helloWithName: "xin chào thành vien mới, id facebook của bạn là %1"
		}, // Vietnamese language
		fr: {
			hello: "Bienvenue dans le groupe !",
			helloWithName: "Bienvenue dans le groupe ! Ton identifiant Facebook est %1."
		},
		en: {
			hello: "hello new member",
			helloWithName: "hello new member, your facebook id is %1"
		} // English language
	},

	// onStart est exécutée lorsqu’un nouvel événement survient dans le groupe.
	onStart: async function ({ api, usersData, threadsData, message, event, userModel, threadModel, prefix, dashBoardModel, globalModel, dashBoardData, globalData, envCommands, envEvents, envGlobal, role, getLang , commandName }) {
		// Écrivez votre code ici. Utilisez console.log() pour examiner les variables ci-dessus.

		// Exemple : lorsqu’un membre rejoint le groupe

		// Vérifie si l’événement correspond à l’arrivée d’un membre.
		if (event.logMessageType == "log:subscribe") { 
			// getLang permet de récupérer un message dans la langue configurée.

			// Sans paramètre supplémentaire, getLang renvoie le message tel quel.
			message.send(getLang("hello"));

			// Avec un paramètre, getLang remplace %1 par la valeur fournie (retirez // sur la ligne suivante pour tester).
			// message.send(getLang("helloWithName", event.logMessageData.addedParticipants[0].fullName));
		}
	}
};