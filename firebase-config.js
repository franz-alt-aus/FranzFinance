// Collegamento al progetto Firebase dell'app finanze personali.
// Si compila UNA VOLTA SOLA (guida, passo 4) e poi non si ricarica più su GitHub.
// Finché apiKey contiene "INSERISCI", l'app parte in modalità prova (dati solo nel browser).
window.FIREBASE_CONFIG = { 
    apiKey: "AIzaSyAhjq3zajs90AqzxRFbeFNlbAEKwfVAp5g",
    authDomain: "franzfinance-a43bb.firebaseapp.com",
    projectId: "franzfinance-a43bb",
    storageBucket: "franzfinance-a43bb.firebasestorage.app",
    messagingSenderId: "1032967526355",
    appId: "1:1032967526355:web:d743ad0a1261e4ffe50126"
  };
// L'unico account Google che può entrare (lo stesso scritto in firestore.rules)
window.EMAIL_AUTORIZZATA = "franz.delfa@gmail.com";
