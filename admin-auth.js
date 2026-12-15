// admin-auth.js - GARDIEN FARMCHAIN BOSS - VERSION COMPAT BOSS 🔥
(function(){
  var CODE_SECRET = "70139555";
  var UID_BOSS = "HaiEvM9Zohf6hSKb31N2nnVFRon2";
  var EMAIL_BOSS = "infos.farmchain@gmail.com";
  try{
    var firebaseConfig = { apiKey: "AIzaSyABZxbjq1HXEJq7PoKpXvUKBQFjrDZBJrQ", authDomain: "farmchain-tg.firebaseapp.com", databaseURL: "https://farmchain-tg-default-rtdb.europe-west1.firebasedatabase.app", projectId: "farmchain-tg", storageBucket: "farmchain-tg.firebasestorage.app", messagingSenderId: "602624234480", appId: "1:602624234480:web:536e4d61780d13bd630335" };
    if(typeof firebase !== 'undefined' && !firebase.apps.length){ firebase.initializeApp(firebaseConfig); }
  }catch(e){ console.log("admin-auth init Boss", e); }
  function sessionOk(){
    var s = localStorage.getItem('sessionAdmin');
    return s && (Date.now() - parseInt(s) < 3600000);
  }
  function isBossLocal(){
    return localStorage.getItem('isBoss')==='1' || localStorage.getItem('adminiAuth')==='ok';
  }
  function validerBoss(){
    localStorage.setItem('isBoss','1');
    localStorage.setItem('adminiAuth','ok');
    localStorage.setItem('sessionAdmin', Date.now().toString());
    console.log("✅ Boss validé Boss!");
  }
  if(sessionOk() && isBossLocal()){
    localStorage.setItem('sessionAdmin', Date.now().toString());
    console.log("✅ Session Boss active Boss");
    return;
  }
  if(typeof firebase === 'undefined' || !firebase.auth){
    if(isBossLocal()){ localStorage.setItem('sessionAdmin', Date.now().toString()); return; }
    var code1 = prompt("🔒 QG BOSS\nEntre ton CODE SECRET Boss (70139555):");
    if(code1 !== CODE_SECRET){ alert("⛔ Faux code Boss!"); location.href="index.html"; }
    else { validerBoss(); }
    return;
  }
  firebase.auth().onAuthStateChanged(async function(user){
    if(!user){
      if(isBossLocal() && sessionOk()) return;
      alert("⛔ Connecte-toi d'abord Boss!");
      location.href="login.html";
      return;
    }
    var estBoss = false;
    if(user.uid === UID_BOSS) estBoss = true;
    if(user.email && user.email.toLowerCase() === EMAIL_BOSS) estBoss = true;
    if(!estBoss){
      try{
        var docSnap = await firebase.firestore().collection("utilisateurs").doc(user.uid).get();
        if(docSnap.exists){
          var d = docSnap.data();
          if(d.isBoss || d.isAdmin || d.role === 'admin') estBoss = true;
          if(d.telephone && d.telephone.includes("70139555")) estBoss = true;
          if(d.numero && d.numero.includes("70139555")) estBoss = true;
        }
      }catch(e){}
    }
    if(!estBoss){
      var uLocal = null;
      try{ uLocal = JSON.parse(localStorage.getItem('utilisateurConnecte')||'null'); }catch(e){}
      if(uLocal && (uLocal.uid === UID_BOSS || uLocal.id === UID_BOSS)) estBoss = true;
    }
    if(!estBoss){
      var code = prompt("🔒 QG BOSS FIREBASE\nEntre ton CODE SECRET Boss (70139555):");
      if(code !== CODE_SECRET){ alert("⛔ Faux code Boss!"); location.href="index.html"; return; }
      validerBoss();
    } else {
      validerBoss();
      console.log("✅ Déjà Boss Firebase Boss - "+user.email);
    }
  });
  window.deconnecterBoss = function(){
    try{ firebase.auth().signOut(); }catch(e){}
    localStorage.removeItem('isBoss');
    localStorage.removeItem('adminiAuth');
    localStorage.removeItem('sessionAdmin');
    location.href='index.html';
  };
})();
