// GLOBAL.JS - CERVEAU FARMCHAIN BOSS 💥🚀 - NE PAS TOUCHER BOSS
(function(){
  // ===== 1. FIREBASE INIT UNE SEULE FOIS BOSS =====
  window.FIREBASE_CONFIG = { apiKey: "AIzaSyABZxbjq1HXEJq7PoKpXvUKBQFjrDZBJrQ", authDomain: "farmchain-tg.firebaseapp.com", databaseURL: "https://farmchain-tg-default-rtdb.europe-west1.firebasedatabase.app", projectId: "farmchain-tg", storageBucket: "farmchain-tg.firebasestorage.app", messagingSenderId: "602624234480", appId: "1:602624234480:web:536e4d61780d13bd630335" };
  try{
    if(typeof firebase !== 'undefined' && !firebase.apps.length){ firebase.initializeApp(window.FIREBASE_CONFIG); }
  }catch(e){ console.log("global.js init Boss", e); }
  window.UID_BOSS = "HaiEvM9Zohf6hSKb31N2nnVFRon2";
  window.EMAIL_BOSS = "infos.farmchain@gmail.com";
  window.CODE_BOSS = "70139555";
  // ===== 2. USER BOSS =====
  window.getCurrentUser = function(){
    try{ return JSON.parse(localStorage.getItem('utilisateurConnecte') || 'null'); }catch(e){ return null; }
  };
  window.setCurrentUser = function(u){ localStorage.setItem('utilisateurConnecte', JSON.stringify(u)); };
  window.estBoss = function(){
    var u = window.getCurrentUser();
    if(!u) return false;
    return (u.uid === window.UID_BOSS || u.id === window.UID_BOSS || (u.email && u.email.toLowerCase() === window.EMAIL_BOSS));
  };
  window.exigerConnexion = function(){
    var u = window.getCurrentUser();
    var fb = null;
    try{ fb = firebase.auth().currentUser; }catch(e){}
    if(!u && !fb){ alert("⚠️ Connecte-toi d'abord Boss!"); window.location.href = "login.html"; return false; }
    return true;
  };
  // ===== 3. FORMAT BOSS =====
  window.formatPrix = function(p){
    var n = Number(p || 0);
    return n.toLocaleString('fr-FR') + " F";
  };
  window.tempsDepuis = function(ts){
    if(!ts) return "";
    var t = typeof ts === 'number' ? ts : (ts.toMillis ? ts.toMillis() : Date.now());
    var diff = Date.now() - t;
    var min = Math.floor(diff / 60000);
    if(min < 1) return "À l'instant Boss";
    if(min < 60) return min + " min";
    var h = Math.floor(min / 60);
    if(h < 24) return h + "h";
    var j = Math.floor(h / 24);
    if(j < 30) return j + "j";
    return new Date(t).toLocaleDateString();
  };
  window.nettoyerTel = function(tel){
    var t = (tel || "").replace(/[^0-9+]/g, "");
    if(t.startsWith("0")) t = "+228" + t.substring(1);
    if(t.startsWith("228") && !t.startsWith("+")) t = "+" + t;
    if(!t.startsWith("+")) t = "+228" + t;
    return t;
  };
  window.lienWhatsApp = function(tel, msg){
    return "https://wa.me/" + window.nettoyerTel(tel).replace("+", "") + "?text=" + encodeURIComponent(msg || "Bonjour, je suis intéressé par ton annonce sur Farmchain Boss");
  };
  // ===== 4. NAVIGATION BOSS =====
  window.allerChat = function(annonceId){ window.location.href = "messages.html?id=" + encodeURIComponent(annonceId); };
  window.allerDetails = function(id){ window.location.href = "details.html?id=" + encodeURIComponent(id); };
  window.allerProfil = function(uid){ window.location.href = "profil.html?uid=" + encodeURIComponent(uid || ""); };
  // ===== 5. TOAST BOSS - PETIT MESSAGE JOLI BOSS =====
  window.toastBoss = function(msg){
    var old = document.getElementById('toastBoss');
    if(old) old.remove();
    var d = document.createElement('div');
    d.id = 'toastBoss';
    d.textContent = msg;
    d.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#222;color:white;padding:12px 18px;border-radius:25px;font-weight:bold;z-index:99999;box-shadow:0 4px 15px rgba(0,0,0,0.3);font-size:14px;max-width:90%;text-align:center';
    document.body.appendChild(d);
    setTimeout(function(){ d.remove(); }, 3000);
  };
  // ===== 6. BANNIÈRE PUB BOSS - LIT DANS FIRESTORE BOSS =====
  window.chargerBannierePub = async function(elementId){
    try{
      var el = document.getElementById(elementId || 'bannierePub');
      if(!el) return;
      var snap = await firebase.firestore().collection("config").doc("bannierePub").get();
      if(!snap.exists){ el.innerHTML = ""; return; }
      var b = snap.data();
      if(!b.active || b.expire < Date.now()){ el.innerHTML = ""; return; }
      el.innerHTML = '<div style="background:'+b.couleur+';color:white;padding:12px;border-radius:12px;display:flex;align-items:center;gap:10px"><span style="font-size:25px">'+b.emoji+'</span><div><b>'+b.titre+'</b><div style="font-size:11px">'+b.desc+'</div></div></div>';
    }catch(e){ console.log("Bannière Boss", e); }
  };
  // ===== 7. NOTIFS BOSS =====
  window.creerNotif = async function(uid, titre, texte){
    try{
      await firebase.firestore().collection("notifications").add({ uid: uid, titre: titre, texte: texte, message: texte, date: Date.now(), lu: false, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
    }catch(e){ console.log("Notif Boss", e); }
  };
  console.log("✅ global.js chargé Boss! 💥");
})();
