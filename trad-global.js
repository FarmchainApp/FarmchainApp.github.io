// FARMCHAIN V10 - TRAD GLOBAL ULTRA PUISSANT BOSS 💥🚀
(function(){
  var TRAD_FIREBASE = null;
  var EN_COURS = false;
  var LANGS = { fr: "🇫🇷 Français", en: "🇬🇧 English", es: "🇪🇸 Español", pt: "🇵🇹 Português" };
  var TRAD_FALLBACK = {
    en: { "Rechercher":"Search products...","Nos Outils":"🚀 Our Tools","Nouvelles Annonces":"🔥 New Listings","Déposer annonce":"Post listing","Astuces & Aide":"Tips & Help","Vente en Direct":"Live Sale","Docteur":"Doctor","Diagnostic IA":"AI Diagnosis","Micro":"Voice","Commande Vocale":"Voice Command","Livraison":"Delivery","Academy":"Academy","Formations":"Training","Vérifié":"Verified","Vérifiée":"Verified","vérifié":"Verified","vérifiée":"Verified","Booster":"Boost","booster":"Boost","Produits":"Products","Producteurs":"Producers","Mondial":"Global","Vendre":"Sell","Accueil":"Home","Communautés":"Communities","Profil":"Profile","Mes Lives":"My Lives","Soja":"Soybean","Mes Informations":"My Informations","Messages":"Messages","Discussion":"Chat","Publier":"Publish","Contacter":"Contact","Acheter":"Buy","Voir":"See","Retour":"Back","Déconnexion":"Logout","Se connecter":"Login","S'inscrire":"Sign up","Bienvenue":"Welcome","Prix":"Price","Ville":"City","Description":"Description","Publier la demande":"Publish request" },
    es: { "Rechercher":"Buscar...","Nos Outils":"🚀 Nuestras Herramientas","Nouvelles Annonces":"🔥 Nuevos Anuncios","Déposer annonce":"Publicar anuncio","Astuces & Aide":"Consejos & Ayuda","Vente en Direct":"Venta en Vivo","Docteur":"Doctor","Diagnostic IA":"Diagnóstico IA","Commande Vocale":"Comando de Voz","Livraison":"Entrega","Formations":"Formaciones","Vérifié":"Verificado","Vérifiée":"Verificada","vérifié":"Verificado","vérifiée":"Verificada","Booster":"Impulsar","booster":"Impulsar","Mondial":"Mundial","Vendre":"Vender","Accueil":"Inicio","Communautés":"Comunidades","Profil":"Perfil","Messages":"Mensajes","Publier":"Publicar","Contacter":"Contactar","Voir":"Ver","Retour":"Volver" },
    pt: { "Rechercher":"Pesquisar produtos...","Nos Outils":"🚀 Nossas Ferramentas","Nouvelles Annonces":"🔥 Novos Anúncios","Déposer annonce":"Postar anúncio","Astuces & Aide":"Dicas & Ajuda","Vente en Direct":"Venda ao Vivo","Docteur":"Doutor","Diagnostic IA":"Diagnóstico IA","Micro":"Voz","Commande Vocale":"Comando de Voz","Livraison":"Entrega","Academy":"Academia","Formations":"Treinamentos","Vérifié":"Verificado","Vérifiée":"Verificado","vérifié":"Verificado","vérifiée":"Verificado","Booster":"Impulsionar","booster":"Impulsionar","Produits":"Produtos","Producteurs":"Produtores","Mondial":"Mundial","Vendre":"Vender","Accueil":"Início","Communautés":"Comunidades","Profil":"Perfil","Mes Lives":"Minhas Lives","Messages":"Mensagens","Publier":"Publicar","Contacter":"Contatar","Voir":"Ver","Retour":"Voltar" }
  };
  function getLang(){
    var l = localStorage.getItem('lang');
    if(l && LANGS[l]) return l;
    var nav = (navigator.language || 'fr').split('-')[0];
    return LANGS[nav] ? nav : 'fr';
  }
  function getTRAD(){ return TRAD_FIREBASE || TRAD_FALLBACK; }
  function tradTexte(txt, d){
    if(!txt || !txt.trim()) return txt;
    var out = txt;
    for(var k in d){ if(out.indexOf(k) !== -1) out = out.split(k).join(d[k]); }
    return out;
  }
  function doTrad(){
    if(EN_COURS) return;
    var lang = getLang();
    document.documentElement.lang = lang;
    if(lang === 'fr') return;
    var d = getTRAD()[lang];
    if(!d) return;
    EN_COURS = true;
    try{
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: function(n){
        if(!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = n.parentNode;
        if(!p) return NodeFilter.FILTER_REJECT;
        var tag = p.tagName || "";
        if(tag === 'SCRIPT' || tag === 'STYLE' || tag === 'INPUT' || tag === 'TEXTAREA') return NodeFilter.FILTER_REJECT;
        if(p.getAttribute && p.getAttribute('data-no-trad') === '1') return NodeFilter.FILTER_REJECT;
        if(n._traduit) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }});
      var node;
      var liste = [];
      while(node = walker.nextNode()){ liste.push(node); }
      liste.forEach(function(n){
        var nouveau = tradTexte(n.nodeValue, d);
        if(nouveau !== n.nodeValue){ n.nodeValue = nouveau; n._traduit = true; }
      });
      document.querySelectorAll('[placeholder]').forEach(function(el){
        if(el._traduitPh) return;
        var ph = el.getAttribute('placeholder');
        var np = tradTexte(ph, d);
        if(np !== ph){ el.setAttribute('placeholder', np); el._traduitPh = true; }
      });
      document.querySelectorAll('[title]').forEach(function(el){
        if(el._traduitTitle) return;
        var t = el.getAttribute('title');
        var nt = tradTexte(t, d);
        if(nt !== t){ el.setAttribute('title', nt); el._traduitTitle = true; }
      });
    }catch(e){ console.log("Trad Boss", e); }
    EN_COURS = false;
  }
  function changerLangue(lang){
    if(!LANGS[lang]) return;
    localStorage.setItem('lang', lang);
    location.reload();
  }
  window.changerLangue = changerLangue;
  window.getLang = getLang;
  window.doTrad = doTrad;
  window.trad = function(k){ var lang = getLang(); if(lang==='fr') return k; var d = getTRAD()[lang]; return (d && d[k]) ? d[k] : k; };
  function ajouterSelecteur(){
    if(document.getElementById('selectLangBoss')) return;
    var div = document.createElement('div');
    div.id = 'selectLangBoss';
    div.style.cssText = 'position:fixed;bottom:70px;right:10px;z-index:9999;background:white;border-radius:20px;padding:4px;box-shadow:0 2px 10px rgba(0,0,0,0.2)';
    var sel = document.createElement('select');
    sel.style.cssText = 'border:none;outline:none;font-weight:bold;font-size:13px;background:transparent';
    for(var code in LANGS){
      var opt = document.createElement('option');
      opt.value = code; opt.textContent = LANGS[code];
      if(code === getLang()) opt.selected = true;
      sel.appendChild(opt);
    }
    sel.onchange = function(){ changerLangue(this.value); };
    div.appendChild(sel);
    document.body.appendChild(div);
  }
  function chargerTradFirebase(){
    try{
      if(typeof firebase === 'undefined' || !firebase.firestore) { doTrad(); return; }
      firebase.firestore().collection("config").doc("traductions").onSnapshot(function(snap){
        if(snap.exists){
          TRAD_FIREBASE = snap.data();
          console.log("Boss TRAD Firebase chargée Boss:", Object.keys(TRAD_FIREBASE));
          doTrad();
        }
      });
    }catch(e){ console.log("Erreur trad Firebase Boss:", e.message); doTrad(); }
  }
  document.addEventListener('DOMContentLoaded', function(){
    try{
      var firebaseConfig = { apiKey: "AIzaSyABZxbjq1HXEJq7PoKpXvUKBQFjrDZBJrQ", authDomain: "farmchain-tg.firebaseapp.com", databaseURL: "https://farmchain-tg-default-rtdb.europe-west1.firebasedatabase.app", projectId: "farmchain-tg", storageBucket: "farmchain-tg.firebasestorage.app", messagingSenderId: "602624234480", appId: "1:602624234480:web:536e4d61780d13bd630335" };
      if(typeof firebase !== 'undefined' && !firebase.apps.length){ firebase.initializeApp(firebaseConfig); }
    }catch(e){}
    chargerTradFirebase();
    ajouterSelecteur();
    setTimeout(doTrad, 500);
    setTimeout(doTrad, 1500);
    setTimeout(doTrad, 3000);
    var timer = null;
    var obs = new MutationObserver(function(){
      clearTimeout(timer);
      timer = setTimeout(doTrad, 400);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  });
  setTimeout(doTrad, 500);
})();
