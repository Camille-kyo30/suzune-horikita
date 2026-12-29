module.exports = {
config: {
name: "autoseen",
author: "Aminul Sardar",
role: 0,
shortDescription: { en: "Text to image", fr: "Générer une image à partir d’une description" },
guide: { en: "{pn} <query>", fr: "{pn} <description> : générer une image à partir du texte fourni." },
category: "utilitaire"
},
onStart: async function ({ message, args }) {
var prompt = args.join(" ");
var imagine = "https://sandipapi.onrender"+ ".com/dalle";
message.reply({
body: prompt,
attachment: await global.utils.getStreamFromURL(imagine)
});
}
};