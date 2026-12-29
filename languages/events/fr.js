module.exports = {
  autoUpdateThreadInfo: {},
  checkwarn: { text: {
    warn: "Le membre %1 a reçu trois avertissements et a été exclu du groupe.\n- Nom : %1\n- Identifiant : %2\n- Pour rétablir son accès : %3warn unban <identifiant>",
    needPermission: "Le bot doit être administrateur pour exclure les membres concernés."
  }},
  leave: { text: {
    session1: "matin", session2: "midi", session3: "après-midi", session4: "soir",
    leaveType1: "a quitté le groupe", leaveType2: "a été retiré du groupe"
  }},
  logsbot: { text: {
    title: "====== Journal du bot ======",
    added: "\n✅\nÉvénement : le bot a été ajouté à un groupe\n- Ajouté par : %1",
    kicked: "\n❌\nÉvénement : le bot a été retiré\n- Action effectuée par : %1",
    footer: "\n- Identifiant utilisateur : %1\n- Groupe : %2\n- Identifiant du groupe : %3\n- Date : %4"
  }},
  onEvent: {},
  welcome: { text: {
    session1: "matin", session2: "midi", session3: "après-midi", session4: "soir",
    welcomeMessage: "Merci pour l'invitation. Je suis Suzune Horikita.\nPréfixe : %1\nPour consulter les commandes, tape : %1help",
    multiple1: "toi", multiple2: "vous"
  }}
};
