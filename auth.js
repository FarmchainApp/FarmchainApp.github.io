// AUTH.JS - SÉCURITÉ FARMCHAIN - VERSION FIREBASE COMPAT BOSS 💥
try{
  var firebaseConfig = { apiKey: "AIzaSyABZxbjq1HXEJq7PoKpXvUKBQFjrDZBJrQ", authDomain: "farmchain-tg.firebaseapp.com", databaseURL: "https://farmchain-tg-default-rtdb.europe-west1.firebasedatabase.app", projectId: "farmchain-tg", storageBucket: "farmchain-tg.firebasestorage.app", messagingSenderId: "602624234480", appId: "1:602624234480:web:536e4d61780d13bd630335" };
  if(typeof firebase !== 'undefined' && !firebase.apps.length){ firebase.initializeApp(firebaseConfig); }
}catch(e){ console.log("auth.js init Boss", e); }

function getUsers(){ return JSON.parse(localStorage.getItem('utilisateurs')||'[]'); }
function setUsers(u){ localStorage.setItem('utilisateurs', JSON.stringify(u)); }
function getCurrent(){ return JSON.parse(localStorage.getItem('utilisateurConnecte')||'null'); }
function setCurrent(u){ localStorage.setItem('utilisateurConnecte', JSON.stringify(u)); }

// INSCRIPTION PRO - FIREBASE BOSS
async function registerUser(nom, email, tel, pass, ville){
  email = email.toLowerCase().trim(); tel = tel.trim();
  if(pass.length < 6) return {ok:false, msg:"Mot de passe 6 caractères minimum Boss!"};
  try{
    var cred = await firebase.auth().createUserWithEmailAndPassword(email, pass);
    var uid = cred.user.uid;
    var newUser = { id: uid, uid: uid, nom: nom.trim(), email: email, numero: tel, telephone: tel, ville: ville||'Lomé', pays: 'Togo', photo: '', dateInscription: new Date().toISOString(), verified: true };
    try{ await firebase.firestore().collection("utilisateurs").doc(uid).set(newUser); }catch(e){}
    var users = getUsers().filter(function(u){ return u.email !== email; });
    users.push(newUser); setUsers(users); setCurrent(newUser);
    return {ok:true, user:newUser};
  }catch(e){
    if(e.code === 'auth/email-already-in-use') return {ok:false, msg:"Email déjà utilisé Boss! Va sur Se connecter Boss!"};
    return {ok:false, msg:"Erreur Boss: "+e.message};
  }
}

// LOGIN PRO - FIREBASE BOSS
async function loginUser(email, pass){
  email = email.toLowerCase().trim(); pass = pass.trim();
  try{
    var cred = await firebase.auth().signInWithEmailAndPassword(email, pass);
    var fbUser = cred.user;
    var finalUser = { id: fbUser.uid, uid: fbUser.uid, email: email, nom: email.split('@')[0], ville: 'Lomé', pays: 'Togo', photo: '', numero: '' };
    try{
      var docSnap = await firebase.firestore().collection("utilisateurs").doc(fbUser.uid).get();
      if(docSnap.exists){ var d = docSnap.data(); finalUser.nom = d.nom || finalUser.nom; finalUser.ville = d.ville || finalUser.ville; finalUser.pays = d.pays || finalUser.pays; finalUser.photo = d.photo || ''; finalUser.numero = d.numero || d.telephone || ''; }
    }catch(e){}
    setCurrent(finalUser);
    var users = getUsers(); var idx = users.findIndex(function(u){ return u.email === email; });
    if(idx >= 0) users[idx] = Object.assign({}, users[idx], finalUser);
    else users.push(finalUser);
    setUsers(users);
    return {ok:true, user:finalUser};
  }catch(e){
    // Fallback LOCAL Boss si Firebase indisponible Boss
    var users2 = getUsers();
    var user = users2.find(function(u){ return u.email===email && (u.password===pass || u.mdp===pass); });
    if(!user) user = users2.find(function(u){ return u.numero===email && (u.password===pass || u.mdp===pass); });
    if(!user) return {ok:false, msg:"Email/Numéro ou mot de passe incorrect Boss! Vérifie bien"};
    setCurrent(user);
    return {ok:true, user:user};
  }
}

// LOGOUT PRO - N'EFFACE QUE LA SESSION BOSS!
async function logoutUser(){
  try{ await firebase.auth().signOut(); }catch(e){}
  localStorage.removeItem('utilisateurConnecte');
  window.location.href='login.html';
}

// RECUPÉRATION COMPTE - SÉCURISÉ BOSS, ON N'AFFICHE PLUS LE MOT DE PASSE BOSS!
async function recoverUser(email){
  email = email.toLowerCase().trim();
  try{ await firebase.auth().sendPasswordResetEmail(email); return {ok:true, msg:"Boss, vérifie ta boîte mail Boss! Lien de réinitialisation envoyé Boss!"}; }
  catch(e){ return {ok:false, msg:"Aucun compte avec cet email Boss!"}; }
}
