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
  count: { count:"Nombre de messages des membres :", endMessage:"Les membres absents de la liste n'ont envoyé aucun message.", page:"Page [%1/%2]", reply:"Réponds à ce message avec le numéro de la page à afficher.", result:"%1 est classé %2 avec %3 message(s).", yourResult:"Tu es classé %1 et tu as envoyé %2 message(s) dans ce groupe.", invalidPage:"Numéro de page invalide." }
};

for (const [name, values] of Object.entries(translations)) {
  if (!commands[name]) continue;
  if (values.description) commands[name].description = values.description;
  if (values.guide) commands[name].guide = values.guide;
  if (responseTranslations[name]) commands[name].text = { ...(commands[name].text || {}), ...responseTranslations[name] };
}
module.exports = commands;
