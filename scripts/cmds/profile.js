module.exports = {
	config: {
		name: "profile",
aliases: ["pfp"],

		version: "1.1",
		author: "Aminul Sardar",
		countDown: 5,
		role: 0,
		shortDescription: { en: "Profile picture", fr: "Afficher une photo de profil" },
		longDescription: { en: "Profile image", fr: "Afficher la photo de profil d’un membre" },
		category: "image",
		guide: {
			en: "   {pn} @tag",
			fr: "   {pn} @mention"
		}
	},

	langs: {
		vi: {
			noTag: "Bạn phải tag người bạn muốn tát"
		},
		en: {
			noTag: "You must tag the person you want to get profile picture of"
		},
		fr: {
			noTag: "Mentionne un membre pour afficher sa photo de profil"
		}
	},

	onStart: async function ({ event, message, usersData, args, getLang }) {
    let avt;
		const uid1 = event.senderID;
		const uid2 = Object.keys(event.mentions)[0];
		if(event.type == "message_reply"){
      avt = await usersData.getAvatarUrl(event.messageReply.senderID)
    } else{
      if (!uid2){avt =  await usersData.getAvatarUrl(uid1)
              } else{avt = await usersData.getAvatarUrl(uid2)}}


		message.reply({
			body:"",
			attachment: await global.utils.getStreamFromURL(avt)
	})
  }
};