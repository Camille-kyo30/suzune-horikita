const axios = require('axios');

module.exports = {
  config: {
    name: "waifu",
    aliases: ["waifu, neko"],
    version: "1.0",
    author: "Aminul Sardar",
    countDown: 5,
    role: 0,
    shortDescription: { en: "Get a random anime character image", fr: "Afficher une image aléatoire de personnage d’anime" },
    longDescription: { en: "Get a random anime character image.", fr: "Obtenir une image aléatoire de personnage d’anime." },
    category: "anime",
    guide: { en: "{pn}", fr: "{pn} : afficher une image aléatoire de waifu\n{pn} <catégorie> : afficher une image de la catégorie choisie (waifu, neko, etc.)" }
  },

  onStart: async function ({ message, args }) {
    const name = args.join(" ");
    if (!name)

      try {
        let res = await axios.get(`https://api.waifu.pics/sfw/waifu`)


        let res2 = res.data
        let img = res2.url

        const form = {
          body: `354097`

        };
        if (img)
          form.attachment = await global.utils.getStreamFromURL(img);
        message.reply(form);
      } catch (e) {
        message.reply("🥺 Image introuvable pour le moment.")
      }


    else {

      try {
        let res = await axios.get(`https://api.waifu.pics/sfw/${name}`)


        let res2 = res.data
        let img1 = res2.url

        const form = {
          body: `   「 𝔀𝓪𝓲𝓯𝓾  」   `

        };
        if (img1)
          form.attachment = await global.utils.getStreamFromURL(img1);
        message.reply(form);
      } catch (e) { message.reply(`🥺 No waifu 🥲 \n category: waifu, neko, shinobu, megumin, bully, cuddle, cry, kiss, lick, hug, awoo, pat, smug, bonk, yeet, blush, smile, wave, highfive, handhold, nom, bite, glomp, slap, kill, kick, happy, wink, poke, dance, cringe `) }

    }
  }
};