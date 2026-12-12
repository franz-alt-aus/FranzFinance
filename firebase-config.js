// Collegamento al progetto Firebase dell'app finanze personali.
// Si compila UNA VOLTA SOLA (guida, passo 4) e poi non si ricarica più su GitHub.
// Finché apiKey contiene "INSERISCI", l'app parte in modalità prova (dati solo nel browser).
window.FIREBASE_CONFIG = {
  apiKey: "INSERISCI-QUI",
  authDomain: "INSERISCI-QUI.firebaseapp.com",
  projectId: "INSERISCI-QUI",
  storageBucket: "INSERISCI-QUI.appspot.com",
  messagingSenderId: "INSERISCI-QUI",
  appId: "INSERISCI-QUI"
};
// L'unico account Google che può entrare (lo stesso scritto in firestore.rules)
window.EMAIL_AUTORIZZATA = "INSERISCI-LA-TUA-EMAIL@gmail.com";
