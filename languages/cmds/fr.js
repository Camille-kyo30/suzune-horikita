// Descriptions et guides français des commandes Suzune Horikita.
const commands = JSON.parse(JSON.stringify(require("./en")));
const translations = {
  onlyadminbox:{description:"Réserver l'utilisation du bot aux administrateurs du groupe.",guide:"{pn} [on | off]"},
  adduser:{description:"Ajouter un membre à la conversation de groupe.",guide:"{pn} [lien du profil | identifiant]"},
  admin:{description:"Ajouter, retirer ou afficher les administrateurs du bot.",guide:"{pn} add <identifiant> : ajouter un administrateur\n{pn} remove <identifiant> : retirer un administrateur\n{pn} list : afficher les administrateurs"},
  adminonly:{description:"Activer ou désactiver le mode réservé aux administrateurs.",guide:"{pn} [on | off]"},
  all:{description:"Mentionner tous les membres du groupe.",guide:"{pn} [message]"},
  anime:{description:"Afficher une image d'anime aléatoire.",guide:"{pn} <catégorie>"},
  antichangeinfobox:{description:"Protéger les informations du groupe contre les modifications.",guide:"{pn} avt|name|theme|emoji [on | off]"},
  appstore:{description:"Rechercher une application dans l'App Store.",guide:"{pn} <mot-clé>"},
  autosetname:{description:"Définir automatiquement le surnom des nouveaux membres.",guide:"{pn} set <format> | {pn} on|off | {pn} view"},
  avatar:{description:"Créer un avatar personnalisé avec une signature.",guide:"{pn} <personnage> | <fond> | <signature> | <couleur>"},
  badwords:{description:"Gérer les mots interdits et les avertissements du groupe.",guide:"{pn} add|delete|list|unwarn|on|off"},
  balance:{description:"Consulter ton solde ou celui d'un membre mentionné.",guide:"{pn} [@membre]"},
  batslap:{description:"Créer une image humoristique de réaction.",guide:"{pn} @membre"},
  busy:{description:"Activer ou désactiver le mode indisponible.",guide:"{pn} [motif] | {pn} off"},
  callad:{description:"Envoyer un signalement ou une suggestion à l'administration.",guide:"{pn} <message>"},
  cmd:{description:"Gérer les fichiers de commandes du bot.",guide:"{pn} load <fichier> | {pn} loadAll"},
  count:{description:"Consulter le nombre de messages des membres.",guide:"{pn} [@membre | all]"},
  customrankcard:{description:"Personnaliser ta carte de niveau.",guide:"{pn} <options>"},
  dhbc:{description:"Jouer au jeu de devinettes de mots.",guide:"{pn}"},
  emojimix:{description:"Fusionner deux émojis.",guide:"{pn} <émoji 1> <émoji 2>"},
  eval:{description:"Outil réservé au développement pour tester du code.",guide:"{pn} <code>"},
  event:{description:"Gérer les scripts d'événements du bot.",guide:"{pn} load <fichier> | {pn} loadAll"},
  filteruser:{description:"Filtrer les membres selon leur activité.",guide:"{pn} <nombre de messages | die>"},
  getfbstate:{description:"Afficher l'état de session configuré.",guide:"{pn}"},
  grouptag:{description:"Créer et gérer des groupes de mentions.",guide:"{pn} add|del|remove|rename|list|info"},
  help:{description:"Afficher la liste des commandes et leur utilisation.",guide:"{pn} [page | nom de commande]"},
  kick:{description:"Retirer un membre du groupe.",guide:"{pn} @membre"},
  loadconfig:{description:"Recharger la configuration du bot.",guide:"{pn}"},
  moon:{description:"Afficher une image de la lune pour une date donnée.",guide:"{pn} <jour/mois/année> [légende]"},
  notification:{description:"Envoyer une notification aux groupes.",guide:"{pn} <message>"},
  prefix:{description:"Modifier le préfixe des commandes.",guide:"{pn} <nouveau préfixe> [-g] | {pn} reset"},
  rank:{description:"Consulter ton niveau ou celui d'un membre.",guide:"{pn} [@membre]"},
  rankup:{description:"Activer ou désactiver les notifications de niveau.",guide:"{pn} [on | off]"},
  refresh:{description:"Actualiser les informations d'un groupe ou d'un membre.",guide:"{pn} [group | user] [identifiant]"},
  rules:{description:"Afficher et gérer les règles du groupe.",guide:"{pn} [add | edit | move | delete | remove]"},
  sendnoti:{description:"Créer et envoyer des notifications aux groupes gérés.",guide:"{pn} create|add|delete|send|remove"},
  setalias:{description:"Ajouter, retirer ou afficher les alias de commandes.",guide:"{pn} add|remove|list <alias> <commande>"},
  setavt:{description:"Modifier l'avatar du bot.",guide:"{pn}"},
  setlang:{description:"Définir la langue du bot pour un groupe ou tout le système.",guide:"{pn} fr"},
  setleave:{description:"Personnaliser le message envoyé lorsqu'un membre quitte le groupe.",guide:"{pn} <options>"},
  setname:{description:"Modifier les surnoms des membres du groupe.",guide:"{pn} <format>"},
  setrole:{description:"Modifier le niveau d'autorisation d'une commande.",guide:"{pn} <commande> <0 | 1 | default>"},
  setwelcome:{description:"Personnaliser le message d'accueil des nouveaux membres.",guide:"{pn} <options>"},
  shortcut:{description:"Créer des raccourcis pour les messages.",guide:"{pn} <raccourci>"},
  simsimi:{description:"Discuter avec l'assistant Simsimi.",guide:"{pn} [on | off] | {pn} <message>"},
  sorthelp:{description:"Trier l'affichage de la liste des commandes.",guide:"{pn} [name | category]"},
  thread:{description:"Rechercher et gérer les groupes enregistrés dans le bot.",guide:"{pn} find|ban|unban <identifiant ou nom>"},
  tid:{description:"Afficher l'identifiant du groupe actuel.",guide:"{pn}"},
  tik:{description:"Télécharger une vidéo ou un audio depuis un lien TikTok.",guide:"{pn} video|audio <lien>"},
  trigger:{description:"Créer une image de réaction.",guide:"{pn} [@membre]"},
  uid:{description:"Afficher l'identifiant d'un utilisateur.",guide:"{pn} [@membre | lien du profil]"},
  unsend:{description:"Retirer un message envoyé par le bot.",guide:"Réponds au message puis utilise {pn}"},
  user:{description:"Rechercher et gérer les utilisateurs du système.",guide:"{pn} find|ban|unban <identifiant>"},
  videofb:{description:"Télécharger une vidéo publique depuis Facebook.",guide:"{pn} <lien public>"},
  warn:{description:"Gérer les avertissements des membres du groupe.",guide:"{pn} @membre <motif> | {pn} list|info|unwarn|reset"},
  weather:{description:"Consulter la météo actuelle et les prévisions.",guide:"{pn} <ville>"},
  ytb:{description:"Rechercher une vidéo, télécharger l'audio ou consulter les informations YouTube.",guide:"{pn} video|audio|info <titre ou lien>"}
};

const responseTranslations = {
  onlyadminbox: { turnedOn:"Le mode réservé aux administrateurs du groupe est activé.", turnedOff:"Le mode réservé aux administrateurs du groupe est désactivé.", syntaxError:"Syntaxe incorrecte. Utilise uniquement {pn} on ou {pn} off." },
  adduser: { alreadyInGroup:"Ce membre fait déjà partie du groupe.", successAdd:"✅ %1 membre(s) ajouté(s) au groupe.", failedAdd:"❌ Impossible d'ajouter %1 membre(s) au groupe.", approve:"%1 membre(s) ajouté(s) à la liste d'approbation.", invalidLink:"Veuillez saisir un lien Facebook valide.", cannotGetUid:"Impossible de récupérer l'identifiant de cet utilisateur.", linkNotExist:"Ce profil n'existe pas.", cannotAddUser:"Le bot est bloqué ou cet utilisateur refuse les invitations de personnes inconnues." },
  admin: { added:"✅ Rôle administrateur attribué à %1 utilisateur(s) :\n%2", alreadyAdmin:"⚠️ %1 utilisateur(s) sont déjà administrateur(s) :\n%2", missingIdAdd:"⚠️ Saisis l'identifiant ou mentionne la personne à promouvoir.", removed:"✅ Rôle administrateur retiré à %1 utilisateur(s) :\n%2", notAdmin:"⚠️ %1 utilisateur(s) ne sont pas administrateur(s) :\n%2", missingIdRemove:"⚠️ Saisis l'identifiant ou mentionne la personne à rétrograder.", listAdmin:"👑 Liste des administrateurs :\n%1" },
  adminonly: { turnedOn:"Le mode réservé aux administrateurs du bot est activé.", turnedOff:"Le mode réservé aux administrateurs du bot est désactivé.", syntaxError:"Syntaxe incorrecte. Utilise uniquement {pn} on ou {pn} off." },
  anime: { loading:"Préparation de l'image, veuillez patienter…", error:"Une erreur est survenue. Réessaie plus tard." },
  appstore: { missingKeyword:"Tu n'as saisi aucun mot-clé.", noResult:"Aucun résultat pour le mot-clé %1." },
  autosetname: { missingConfig:"Veuillez saisir la configuration demandée.", configSuccess:"La configuration a été enregistrée.", currentConfig:"Configuration actuelle du changement automatique de surnom :\n%1", notSetConfig:"Aucune configuration automatique de surnom n'a été définie dans ce groupe.", syntaxError:"Syntaxe incorrecte. Utilise {pn} on ou {pn} off.", turnOnSuccess:"Le changement automatique de surnom est activé.", turnOffSuccess:"Le changement automatique de surnom est désactivé.", error:"Une erreur est survenue. Désactive éventuellement le lien d'invitation du groupe, puis réessaie." },
  avatar: { initImage:"Préparation de l'image, veuillez patienter…", invalidCharacter:"Le système contient actuellement %1 personnages. Saisis un identifiant valide inférieur à la limite.", notFoundCharacter:"Aucun personnage nommé %1 n'a été trouvé.", errorGetCharacter:"Impossible de récupérer les données du personnage :\n%1 : %2", success:"✅ Ton avatar\nPersonnage : %1\nIdentifiant : %2\nTexte du fond : %3\nSignature : %4\nCouleur : %5", defaultColor:"par défaut", error:"Une erreur est survenue.\n%1 : %2" },
  badwords: { onlyAdmin:"⚠️ Seuls les administrateurs peuvent ajouter des mots interdits.", missingWords:"⚠️ Tu n'as saisi aucun mot interdit.", addedSuccess:"✅ %1 mot(s) interdit(s) ajouté(s) à la liste.", alreadyExist:"❌ %1 mot(s) sont déjà présent(s) dans la liste : %2", tooShort:"⚠️ %1 mot(s) sont trop courts (moins de 2 caractères) : %2", onlyAdmin2:"⚠️ Seuls les administrateurs peuvent supprimer des mots interdits.", missingWords2:"⚠️ Saisis les mots à supprimer.", deletedSuccess:"✅ %1 mot(s) supprimé(s) de la liste.", notExist:"❌ %1 mot(s) ne figurent pas dans la liste : %2", emptyList:"⚠️ La liste des mots interdits est vide.", badWordsList:"📑 Liste des mots interdits du groupe : %1", onlyAdmin3:"⚠️ Seuls les administrateurs peuvent %1 cette fonction.", turnedOnOrOff:"✅ Le filtrage des mots interdits a été %1.", onlyAdmin4:"⚠️ Seuls les administrateurs peuvent désactiver cette protection.", missingTarget:"⚠️ Saisis l'identifiant ou mentionne un membre.", notWarned:"⚠️ L'utilisateur %1 n'a reçu aucun avertissement pour mot interdit.", removedWarn:"✅ Un avertissement pour mot interdit a été retiré à %1 | %2.", warned:"⚠️ Le mot interdit « %1 » a été détecté dans ton message. Une nouvelle infraction entraînera ton exclusion du groupe.", warned2:"⚠️ Le mot interdit « %1 » a été détecté. Tu as atteint deux infractions : tu risques d'être exclu du groupe.", needAdmin:"Le bot doit être administrateur du groupe pour exclure les membres concernés.", unwarned:"✅ Avertissement pour mot interdit retiré à %1 | %2." },
  balance: { money:"Tu possèdes %1$.", moneyOf:"%1 possède %2$." },
  batslap: { noTag:"Tu dois mentionner la personne à afficher dans l'image." },
  busy: { turnedOff:"✅ Le mode « Ne pas déranger » est désactivé.", turnedOn:"✅ Le mode « Ne pas déranger » est activé.", turnedOnWithReason:"✅ Le mode « Ne pas déranger » est activé. Motif : %1", alreadyOn:"L'utilisateur %1 est actuellement indisponible.", alreadyOnWithReason:"L'utilisateur %1 est indisponible. Motif : %2" },
  callad: { missingMessage:"Saisis le message à envoyer à l'administration.", sendByGroup:"\n- Envoyé depuis le groupe : %1\n- Identifiant du groupe : %2", sendByUser:"\n- Envoyé depuis une conversation privée", content:"\n\nContenu :\n─────────────────\n%1\n─────────────────\nRéponds à ce message pour répondre à l'utilisateur.", success:"Ton message a bien été envoyé à l'administration.", reply:"📍 Réponse de l'administration %1 :\n─────────────────\n%2\n─────────────────\nRéponds à ce message pour continuer la conversation.", replySuccess:"Ta réponse a bien été envoyée à l'administration.", feedback:"📝 Message de l'utilisateur %1 :\n- Identifiant : %2%3\n\nContenu :\n─────────────────\n%4\n─────────────────\nRéponds à ce message pour répondre à l'utilisateur.", replyUserSuccess:"Ta réponse a bien été envoyée à l'utilisateur." },
  cmd: { missingFileName:"⚠️ Saisis le nom de la commande à recharger.", loaded:"✅ La commande « %1 » a été chargée.", loadedError:"❌ Impossible de charger « %1 » :\n%2 : %3", loadedSuccess:"✅ %1 commande(s) chargée(s).", loadedFail:"❌ Échec du chargement de « %1 » :\n%2", missingCommandNameUnload:"⚠️ Saisis le nom de la commande à décharger.", unloaded:"✅ La commande « %1 » a été déchargée.", unloadedError:"❌ Impossible de décharger « %1 » :\n%2 : %3", missingUrlCodeOrFileName:"⚠️ Saisis l'URL ou le code ainsi que le nom du fichier de commande.", missingUrlOrCode:"⚠️ Saisis l'URL ou le code du fichier de commande.", missingFileNameInstall:"⚠️ Saisis le nom du fichier à enregistrer (extension .js obligatoire).", invalidUrlOrCode:"⚠️ Impossible de récupérer le code de la commande.", alreadExist:"⚠️ Ce fichier existe déjà. Réagis à ce message pour confirmer son remplacement.", installed:"✅ Commande « %1 » installée. Fichier enregistré dans %2.", installedError:"❌ Échec de l'installation de « %1 » :\n%2 : %3", missingFile:"⚠️ Fichier de commande « %1 » introuvable.", invalidFileName:"⚠️ Nom de fichier invalide.", unloadedFile:"✅ Commande « %1 » déchargée." },
  count: { count:"Nombre de messages des membres :", endMessage:"Les membres absents de la liste n'ont envoyé aucun message.", page:"Page [%1/%2]", reply:"Réponds à ce message avec le numéro de la page à afficher.", result:"%1 est classé %2 avec %3 message(s).", yourResult:"Tu es classé %1 et tu as envoyé %2 message(s) dans ce groupe.", invalidPage:"Numéro de page invalide." },

  "antichangeinfobox": {
    "antiChangeAvatarOn": "La protection contre le changement de photo du groupe est activée.",
    "antiChangeAvatarOff": "La protection contre le changement de photo du groupe est désactivée.",
    "missingAvt": "Aucune photo de groupe n'a été définie.",
    "antiChangeNameOn": "La protection contre le changement de nom du groupe est activée.",
    "antiChangeNameOff": "La protection contre le changement de nom du groupe est désactivée.",
    "antiChangeThemeOn": "La protection contre le changement de thème du groupe est activée.",
    "antiChangeThemeOff": "La protection contre le changement de thème du groupe est désactivée.",
    "antiChangeEmojiOn": "La protection contre le changement d'émoji du groupe est activée.",
    "antiChangeEmojiOff": "La protection contre le changement d'émoji du groupe est désactivée.",
    "antiChangeAvatarAlreadyOn": "La protection contre le changement de photo est déjà activée.",
    "antiChangeNameAlreadyOn": "La protection contre le changement de nom est déjà activée.",
    "antiChangeThemeAlreadyOn": "La protection contre le changement de thème est déjà activée.",
    "antiChangeEmojiAlreadyOn": "La protection contre le changement d'émoji est déjà activée."
  },
  "customrankcard": {
    "invalidImage": "URL d'image invalide. Utilise un lien direct vers une image JPG, JPEG, PNG ou GIF.",
    "invalidAttachment": "Pièce jointe invalide. Choisis un fichier image.",
    "invalidColor": "Code couleur invalide. Utilise un code hexadécimal à 6 chiffres ou une couleur RGBA.",
    "notSupportImage": "Les URL d'image ne sont pas prises en charge avec l'option « %1 ».",
    "success": "Tes modifications ont été enregistrées. Voici un aperçu.",
    "reseted": "Tous les paramètres ont été réinitialisés.",
    "invalidAlpha": "Choisis un nombre compris entre 0 et 1."
  },
  "dhbc": {
    "reply": "Réponds à ce message avec ta réponse.\\n%1",
    "isSong": "Il s'agit du titre d'une chanson de l'artiste %1.",
    "notPlayer": "⚠️ Tu ne participes pas à cette question.",
    "correct": "🎉 Bonne réponse ! Tu as reçu %1$.",
    "wrong": "⚠️ Ta réponse est incorrecte."
  },
  "eval": {
    "error": "❌ Une erreur est survenue :"
  },
  "event": {
    "missingFileName": "⚠️ Saisis le nom du script d'événement à recharger.",
    "loaded": "✅ Le script d'événement « %1 » a été chargé.",
    "loadedError": "❌ Échec du chargement du script d'événement « %1 » :\\n%2 : %3",
    "loadedSuccess": "✅ Le script d'événement « %1 » a été chargé.",
    "loadedFail": "❌ Échec du chargement du script d'événement « %1 » :\\n%2",
    "missingCommandNameUnload": "⚠️ Saisis le nom du script d'événement à décharger.",
    "unloaded": "✅ Le script d'événement « %1 » a été déchargé.",
    "unloadedError": "❌ Échec du déchargement du script d'événement « %1 » :\\n%2 : %3",
    "missingUrlCodeOrFileName": "⚠️ Saisis l'URL ou le code ainsi que le nom du fichier d'événement.",
    "missingUrlOrCode": "⚠️ Saisis l'URL ou le code du fichier d'événement.",
    "missingFileNameInstall": "⚠️ Saisis le nom du fichier à enregistrer (extension .js obligatoire).",
    "invalidUrlOrCode": "⚠️ Impossible de récupérer le code de l'événement.",
    "alreadExist": "⚠️ Ce fichier existe déjà. Réagis à ce message pour confirmer son remplacement.",
    "installed": "✅ Script d'événement « %1 » installé dans %2.",
    "installedError": "❌ Échec de l'installation du script d'événement « %1 » :\\n%2 : %3",
    "missingFile": "⚠️ Fichier « %1 » introuvable.",
    "invalidFileName": "⚠️ Nom de fichier invalide.",
    "unloadedFile": "✅ Script d'événement « %1 » déchargé."
  },
  "filteruser": {
    "needAdmin": "⚠️ Ajoute le bot comme administrateur du groupe pour utiliser cette commande.",
    "confirm": "⚠️ Veux-tu vraiment supprimer les membres ayant envoyé moins de %1 messages ?\\nRéagis à ce message pour confirmer.",
    "kickByBlock": "✅ %1 compte(s) verrouillé(s) supprimé(s) du groupe.",
    "kickByMsg": "✅ %1 membre(s) ayant envoyé moins de %2 messages supprimé(s).",
    "kickError": "❌ Une erreur est survenue. Impossible d'exclure %1 membre(s) :\\n%2",
    "noBlock": "✅ Aucun compte verrouillé n'a été trouvé parmi les membres.",
    "noMsg": "✅ Aucun membre n'a envoyé moins de %1 message(s)."
  },
  "getfbstate": {
    "success": "Le fichier de session a été envoyé en message privé. Vérifie la conversation avec le bot."
  },
  "setavt": {
    "cannotGetImage": "❌ Impossible de récupérer l'URL de l'image.",
    "invalidImageFormat": "❌ Format d'image invalide.",
    "changedAvatar": "✅ La photo de profil du bot a été modifiée."
  },
  "setlang": {
    "setLangForAll": "Langue par défaut définie pour toutes les conversations : %1",
    "setLangForCurrent": "Langue par défaut définie pour cette conversation : %1",
    "noPermission": "Seul l'administrateur du bot peut utiliser cette commande."
  },
  "setleave": {
    "missingContent": "Saisis le contenu du message de départ.",
    "edited": "Le message de départ du groupe a été modifié :\\n%1",
    "reseted": "Le message de départ a été réinitialisé.",
    "noFile": "Aucun fichier joint au message de départ à réinitialiser.",
    "resetedFile": "Les pièces jointes du message de départ ont été réinitialisées.",
    "missingFile": "Réponds à ce message avec une image, une vidéo ou un fichier audio.",
    "addedFile": "%1 pièce(s) jointe(s) ajoutée(s) au message de départ."
  },
  "setname": {
    "error": "Une erreur est survenue. Désactive éventuellement le lien d'invitation du groupe, puis réessaie."
  },
  "setrole": {
    "noEditedCommand": "✅ Aucune commande n'a été personnalisée dans ce groupe.",
    "editedCommand": "⚠️ Commandes personnalisées dans ce groupe :\\n",
    "noPermission": "❗ Seuls les administrateurs peuvent utiliser cette commande.",
    "commandNotFound": "Commande « %1 » introuvable.",
    "noChangeRole": "❗ Impossible de modifier le niveau d'accès de la commande « %1 ».",
    "resetRole": "Le niveau d'accès de la commande « %1 » a été réinitialisé.",
    "changedRole": "Le niveau d'accès de la commande « %1 » est maintenant %2."
  },
  "setwelcome": {
    "missingContent": "Saisis le contenu du message de bienvenue.",
    "edited": "Le message de bienvenue du groupe a été modifié : %1",
    "reseted": "Le message de bienvenue a été réinitialisé.",
    "noFile": "Aucune pièce jointe à supprimer.",
    "resetedFile": "Les pièces jointes du message de bienvenue ont été réinitialisées.",
    "missingFile": "Réponds à ce message avec une image, une vidéo ou un fichier audio.",
    "addedFile": "%1 pièce(s) jointe(s) ajoutée(s) au message de bienvenue du groupe."
  },
  "shortcut": {
    "missingContent": "Saisis le contenu du message.",
    "shortcutExists": "Le raccourci « %1 » existe déjà. Réagis à ce message pour remplacer son contenu.",
    "shortcutExistsByOther": "Le raccourci « %1 » a déjà été créé par un autre membre. Choisis un autre mot-clé.",
    "added": "Raccourci ajouté : %1 → %2",
    "addedAttachment": " avec %1 pièce(s) jointe(s)",
    "missingKey": "Saisis le mot-clé du raccourci à supprimer.",
    "notFound": "Aucun raccourci correspondant au mot-clé « %1 » n'a été trouvé dans ce groupe.",
    "onlyAdmin": "Seuls les administrateurs peuvent supprimer les raccourcis des autres membres.",
    "deleted": "Raccourci « %1 » supprimé.",
    "empty": "Aucun raccourci n'a été créé dans ce groupe.",
    "message": "Message",
    "attachment": "Pièce jointe",
    "list": "Liste de tes raccourcis",
    "onlyAdminRemoveAll": "Seuls les administrateurs peuvent supprimer tous les raccourcis du groupe.",
    "confirmRemoveAll": "Veux-tu vraiment supprimer tous les raccourcis de ce groupe ? Réagis à ce message pour confirmer.",
    "removedAll": "Tous les raccourcis du groupe ont été supprimés."
  },
  "simsimi": {
    "turnedOn": "Simsimi a été activé avec succès !",
    "turnedOff": "Simsimi a été désactivé avec succès !",
    "chatting": "Discussion avec Simsimi en cours…",
    "error": "Simsimi est occupé. Réessaie plus tard."
  },
  "sorthelp": {
    "savedName": "La liste d'aide est maintenant triée par nom.",
    "savedCategory": "La liste d'aide est maintenant triée par catégorie."
  },
  "thread": {
    "noPermission": "Tu n'as pas l'autorisation d'utiliser cette fonction.",
    "found": "🔎 %1 groupe(s) correspondant au mot-clé « %3 » trouvé(s) dans les données du bot :\\n%3",
    "notFound": "❌ Aucun groupe correspondant au mot-clé « %1 » n'a été trouvé dans les données du bot.",
    "hasBanned": "Le groupe [%1 | %2] a déjà été banni :\\n» Motif : %3\\n» Date : %4",
    "banned": "Le groupe [%1 | %2] a été banni du bot.\\n» Motif : %3\\n» Date : %4",
    "notBanned": "Le groupe [%1 | %2] n'est pas banni du bot.",
    "unbanned": "Le groupe [%1 | %2] a été débanni du bot.",
    "missingReason": "Le motif du bannissement ne peut pas être vide.",
    "info": "» Identifiant du groupe : %1\\n» Nom : %2\\n» Date d'enregistrement : %3\\n» Nombre total de membres : %4\\n» Hommes : %5\\n» Femmes : %6\\n» Nombre total de messages : %7%8"
  },
  "tik": {
    "invalidUrl": "Saisis une URL TikTok valide.",
    "downloadingVideo": "Téléchargement de la vidéo : %1…",
    "downloadedSlide": "Diaporama téléchargé : %1\\n%2",
    "downloadedVideo": "Vidéo téléchargée : %1\\nLien de téléchargement : %2",
    "downloadingAudio": "Téléchargement de l'audio : %1…",
    "downloadedAudio": "Audio téléchargé : %1"
  },
  "uid": {
    "syntaxError": "Mentionne la personne dont tu veux afficher l'identifiant, ou laisse vide pour afficher le tien."
  },
  "unsend": {
    "syntaxError": "Réponds au message que tu souhaites retirer."
  },
  "user": {
    "noUserFound": "❌ Aucun utilisateur correspondant au mot-clé « %1 » n'a été trouvé dans les données du bot.",
    "userFound": "🔎 %1 utilisateur(s) correspondant au mot-clé « %2 » trouvé(s) :\\n%3",
    "uidRequired": "L'identifiant de l'utilisateur à bannir est obligatoire. Saisis son identifiant, mentionne-le ou réponds à l'un de ses messages avec user ban <identifiant> <motif>.",
    "reasonRequired": "Le motif du bannissement est obligatoire. Saisis un identifiant, mentionne l'utilisateur ou réponds à son message avec user ban <identifiant> <motif>.",
    "userHasBanned": "L'utilisateur [%1 | %2] a déjà été banni :\\n» Motif : %3\\n» Date : %4",
    "userBanned": "L'utilisateur [%1 | %2] a été banni.\\n» Motif : %3\\n» Date : %4",
    "uidRequiredUnban": "L'identifiant de l'utilisateur à débannir est obligatoire.",
    "userNotBanned": "L'utilisateur [%1 | %2] n'est pas banni.",
    "userUnbanned": "L'utilisateur [%1 | %2] a été débanni."
  },
  "videofb": {
    "missingUrl": "Saisis l'URL publique de la vidéo ou de la story Facebook à télécharger.",
    "error": "Une erreur est survenue pendant le téléchargement de la vidéo.",
    "downloading": "Téléchargement de ta vidéo en cours…",
    "tooLarge": "Impossible de télécharger cette vidéo : sa taille dépasse 83 Mo."
  },
  "warn": {
    "list": "Liste des membres ayant reçu un avertissement :\\n%1\\n\\nPour afficher les détails, utilise « %2warn info [@mention | identifiant] ».",
    "listBan": "Liste des membres ayant reçu trois avertissements et ayant été bannis du groupe :\\n%1",
    "listEmpty": "Aucun membre de ce groupe n'a reçu d'avertissement.",
    "listBanEmpty": "Aucun membre n'est banni de ce groupe.",
    "invalidUid": "Saisis un identifiant valide pour consulter les informations de cet utilisateur.",
    "noData": "Aucune donnée.",
    "noPermission": "❌ Seuls les administrateurs du groupe peuvent débannir un membre.",
    "invalidUid2": "⚠️ Saisis un identifiant valide pour débannir cet utilisateur.",
    "notBanned": "⚠️ L'utilisateur %1 n'a pas été banni de ce groupe.",
    "unbanSuccess": "✅ Le membre [%1 | %2] a été débanni. Il peut de nouveau rejoindre le groupe.",
    "noPermission2": "❌ Seuls les administrateurs du groupe peuvent retirer les avertissements.",
    "invalidUid3": "⚠️ Saisis un identifiant ou mentionne la personne dont tu veux retirer l'avertissement.",
    "noData2": "⚠️ Aucune donnée d'avertissement pour l'utilisateur %1.",
    "notEnoughWarn": "❌ L'utilisateur %1 ne possède que %2 avertissement(s).",
    "unwarnSuccess": "✅ L'avertissement n°%1 a été retiré au membre [%2 | %3].",
    "noPermission3": "❌ Seuls les administrateurs du groupe peuvent réinitialiser les avertissements.",
    "resetWarnSuccess": "✅ Les données d'avertissement ont été réinitialisées.",
    "noPermission4": "❌ Seuls les administrateurs du groupe peuvent avertir les membres.",
    "invalidUid4": "⚠️ Mentionne la personne à avertir ou réponds à l'un de ses messages.",
    "warnSuccess": "⚠️ Membre averti (%1 fois) %2\\n- Identifiant : %3\\n- Motif : %4\\n- Date : %5\\nCe membre a reçu trois avertissements et a été banni. Pour le débannir, utilise « %6warn unban <identifiant> ».",
    "noPermission5": "⚠️ Le bot doit être administrateur pour exclure les membres bannis.",
    "warnSuccess2": "⚠️ Membre averti (%1 fois) %2\\n- Identifiant : %3\\n- Motif : %4\\n- Date : %5\\nEncore %6 infraction(s) et ce membre sera banni du groupe.",
    "hasBanned": "⚠️ Les membres suivants ont déjà reçu trois avertissements et ont été bannis :\\n%1",
    "failedKick": "⚠️ Une erreur est survenue lors de l'exclusion des membres suivants :\\n%1"
  },
  "weather": {
    "syntaxError": "Saisis une ville ou une localité.",
    "notFound": "Localité introuvable : %1",
    "error": "Une erreur est survenue : %1",
    "today": "Météo du jour :\\n%1\\n🌡 Température minimale et maximale : %2 °C – %3 °C\\n🌡 Ressenti : %4 °C – %5 °C\\n🌅 Lever du soleil : %6\\n🌄 Coucher du soleil : %7\\n🌃 Lever de la lune : %8\\n🏙️ Coucher de la lune : %9\\n🌞 Jour : %10\\n🌙 Nuit : %11"
  },
  "ytb": {
    "error": "Une erreur est survenue : %1",
    "noResult": "Aucun résultat ne correspond au mot-clé « %1 ».",
    "choose": "%1Réponds à ce message avec le numéro de ton choix, ou envoie un autre contenu pour annuler.",
    "downloading": "Téléchargement de la vidéo %1…",
    "noVideo": "Désolé, aucune vidéo de moins de 83 Mo n'a été trouvée.",
    "downloadingAudio": "Téléchargement de l'audio %1…",
    "noAudio": "Désolé, aucun fichier audio de moins de 26 Mo n'a été trouvé.",
    "info": "💠 Titre : %1\\n🏪 Chaîne : %2\\n👨‍👩‍👧‍👦 Abonnés : %3\\n⏱ Durée : %4\\n👀 Vues : %5\\n👍 Mentions J'aime : %6\\n🆙 Date de publication : %7\\n🔠 Identifiant : %8\\n🔗 Lien : %9",
    "listChapter": "\\n📖 Liste des chapitres : %1\\n"
  },
  grouptag: {
    noGroupTagName:"Saisis le nom du groupe de mentions.",
    noMention:"Mentionne au moins un membre à ajouter au groupe de mentions.",
    addedSuccess:"Membres ajoutés :\n%1\nau groupe de mentions « %2 ».",
    addedSuccess2:"Groupe de mentions « %1 » créé avec les membres suivants :\n%2",
    existedInGroupTag:"Ces membres :\n%1\nfigurent déjà dans le groupe « %2 ».",
    notExistedInGroupTag:"Ces membres :\n%1\nne figurent pas dans le groupe « %2 ».",
    noExistedGroupTag:"Le groupe de mentions « %1 » n'existe pas dans cette conversation.",
    noExistedGroupTag2:"Aucun groupe de mentions n'a été créé dans cette conversation.",
    noMentionDel:"Mentionne les membres à retirer du groupe « %1 ».",
    deletedSuccess:"Membres retirés :\n%1\ndu groupe « %2 ».",
    deletedSuccess2:"Le groupe de mentions « %1 » a été supprimé.",
    tagged:"Groupe « %1 » :\n%2",
    noGroupTagName2:"Saisis l'ancien nom et le nouveau nom du groupe, séparés par « | ».",
    renamedSuccess:"Le groupe « %1 » a été renommé en « %2 ».",
    infoGroupTag:"📑 | Nom du groupe : « %1 »\n👥 | Nombre de membres : %2\n👨‍👩‍👧‍👦 | Liste des membres :\n%3"
  },
  help: {
    help:"╭─────────────⭓\n%1\n├─────⭔\n│ Page [ %2/%3 ]\n│ Le bot dispose actuellement de %4 commandes utilisables.\n│ » Tape %5help <page> pour afficher la liste des commandes.\n│ » Tape %5help <commande> pour connaître son utilisation.\n├────────⭔\n│ %6\n╰─────────────⭓",
    help2:"%1├───────⭔\n│ » Le bot dispose actuellement de %2 commandes utilisables.\n│ » Tape %3help <commande> pour connaître son utilisation.\n│ %4\n╰─────────⭓",
    commandNotFound:"La commande « %1 » n'existe pas.",
    getInfoCommand:"╭── NOM ────⭓\n│ %1\n├── INFORMATIONS\n│ Description : %2\n│ Autres noms : %3\n│ Alias dans ce groupe : %4\n│ Version : %5\n│ Niveau d'accès : %6\n│ Temps d'exécution : %7 s\n│ Auteur : %8\n├── UTILISATION\n%9\n├── NOTES\n│ Le contenu entre <XXXXX> peut être remplacé.\n│ Le contenu entre [a|b|c] correspond à un choix.\n╰──────⭔",
    doNotHave:"Aucun",
    roleText0:"0 (Tous les utilisateurs)",
    roleText1:"1 (Administrateurs du groupe)",
    roleText2:"2 (Administrateur du bot)",
    roleText0setRole:"0 (tous les utilisateurs)",
    roleText1setRole:"1 (administrateurs du groupe)",
    pageNotFound:"La page %1 n'existe pas."
  },
  moon: {
    invalidDateFormat:"Saisis une date valide au format JJ/MM/AAAA.",
    error:"Impossible de récupérer l'image de la lune pour le %1.",
    invalidDate:"La date %1 n'est pas valide.",
    caption:"- Image de la lune du %1"
  },
  notification: {
    missingMessage:"Saisis le message à envoyer à tous les groupes.",
    notification:"Notification de l'administration du bot à tous les groupes (ne réponds pas à ce message).",
    sendingNotification:"Envoi de la notification de l'administration vers %1 groupe(s)…",
    sentNotification:"✅ Notification envoyée avec succès à %1 groupe(s).",
    errorSendingNotification:"Une erreur est survenue lors de l'envoi vers %1 groupe(s) :\n%2"
  },
  prefix: {
    reset:"Ton préfixe a été réinitialisé à sa valeur par défaut : %1",
    onlyAdmin:"Seul l'administrateur du bot peut modifier le préfixe global.",
    confirmGlobal:"Réagis à ce message pour confirmer la modification du préfixe global.",
    confirmThisThread:"Réagis à ce message pour confirmer la modification du préfixe de ce groupe.",
    successGlobal:"Le préfixe global du bot est maintenant : %1",
    successThisThread:"Le préfixe de ce groupe est maintenant : %1",
    myPrefix:"🌐 Préfixe global : %1\n🛸 Préfixe de ce groupe : %2"
  },
  rankup: {
    syntaxError:"Syntaxe incorrecte. Utilise uniquement {pn} on ou {pn} off.",
    turnedOn:"Les notifications de montée de niveau sont activées.",
    turnedOff:"Les notifications de montée de niveau sont désactivées.",
    notiMessage:"🎉🎉 Félicitations ! Tu as atteint le niveau %1."
  },
  refresh: {
    refreshMyThreadSuccess:"✅ Les informations de ton groupe ont été actualisées.",
    refreshThreadTargetSuccess:"✅ Les informations du groupe %1 ont été actualisées."
  },
  sendnoti: {
    missingGroupName:"Saisis le nom du groupe de notifications.",
    groupNameExists:"Tu as déjà créé un groupe de notifications nommé %1. Choisis un autre nom.",
    createdGroup:"Groupe de notifications créé avec succès :\n- Nom : %1\n- Identifiant : %2",
    missingGroupNameToAdd:"Saisis le nom du groupe de notifications auquel ajouter cette conversation.",
    groupNameNotExists:"Tu n'as créé ou ne gères aucun groupe de notifications nommé « %1 ».",
    notAdmin:"Tu n'es pas administrateur de cette conversation.",
    added:"Cette conversation a été ajoutée au groupe de notifications : %1",
    missingGroupNameToDelete:"Saisis le nom du groupe de notifications dont tu veux retirer cette conversation.",
    notInGroup:"Cette conversation ne figure pas dans le groupe de notifications « %1 ».",
    deleted:"Cette conversation a été retirée du groupe de notifications : %1",
    failed:"Échec de l'envoi de la notification à %1 groupe(s) :\n%2",
    missingGroupNameToRemove:"Saisis le nom du groupe de notifications à supprimer.",
    removed:"Groupe de notifications supprimé : %1",
    missingGroupNameToSend:"Saisis le nom du groupe de notifications auquel envoyer le message.",
    groupIsEmpty:"Le groupe de notifications « %1 » est vide.",
    sending:"Envoi de la notification à %1 groupe(s)…",
    success:"Notification envoyée avec succès aux %1 groupes du groupe de notifications « %2 ».",
    notAdminOfGroup:"Le bot n'est pas administrateur de l'un des groupes concernés.",
    missingGroupNameToView:"Saisis le nom du groupe de notifications dont tu veux afficher les informations.",
    groupInfo:"- Nom du groupe : %1\n- Identifiant : %2\n- Créé le : %3\n%4",
    groupInfoHasGroup:"- Conversations incluses :\n%1",
    noGroup:"Tu n'as créé et ne gères aucun groupe de notifications."
  }

};

for (const [name, values] of Object.entries(translations)) {
  if (!commands[name]) continue;
  if (values.description) commands[name].description = values.description;
  if (values.guide) commands[name].guide = values.guide;
}
for (const [name, values] of Object.entries(responseTranslations)) {
  if (!commands[name]) continue;
  commands[name].text = { ...(commands[name].text || {}), ...values };
}
module.exports = commands;
