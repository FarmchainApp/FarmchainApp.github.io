// admin-auth.js - seul le compte Boss connecté peut ouvrir les pages admin
(function(){
  var UID_BOSS = "HaiEvM9Zohf6hSKb31N2nnVFRon2";
  if(typeof firebase === 'undefined' || !firebase.auth) return;
  if(!firebase.apps.length) firebase.initializeApp({ apiKey: "AIzaSyABZxbjq1HXEJq7PoKpXvUKBQFjrDZBJrQ", authDomain: "farmchain-tg.firebaseapp.com", projectId: "farmchain-tg", storageBucket: "farmchain-tg.firebasestorage.app", messagingSenderId: "602624234480", appId: "1:602624234480:web:536e4d61780d13bd630335" });
  firebase.auth().onAuthStateChanged(function(user){
    if(!user){ alert("⛔ Connecte-toi avec le compte Boss"); location.href = "login.html"; return; }
    if(user.uid !== UID_BOSS){ alert("⛔ Accès réservé"); location.href = "index.html"; }
  });
  window.deconnecterBoss = function(){
    firebase.auth().signOut();
    ['isBoss','adminiAuth','sessionAdmin'].forEach(function(k){ localStorage.removeItem(k); });
    location.href = 'index.html';
  };
})();
