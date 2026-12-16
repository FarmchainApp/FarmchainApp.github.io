
// SKELETON.JS - FARMCHAIN V10 ULTRA PUISSANT BOSS 💥🚀
// Chargement joli Boss qui brille Boss + Erreur + Vide + Retry Boss
(function(){
  var CSS_AJOUTE = false;
  function ajouterCSS(){
    if(CSS_AJOUTE) return;
    CSS_AJOUTE = true;
    var style = document.createElement('style');
    style.id = 'skeletonBossCSS';
    style.textContent = `
      .skel-wrap{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;padding:10px}
      .skel-card{background:white;border-radius:14px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.07)}
      .skel-img{height:130px;background:#eee;position:relative;overflow:hidden}
      .skel-line{height:12px;background:#eee;border-radius:6px;margin:10px 10px 0 10px;position:relative;overflow:hidden}
      .skel-line.petit{width:60%}.skel-line.moyen{width:80%}
      .skel-btn{height:32px;background:#eee;border-radius:20px;margin:12px 10px 12px 10px;position:relative;overflow:hidden}
      .skel-img::after,.skel-line::after,.skel-btn::after{content:"";position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.8),transparent);animation:skelBrille 1.2s infinite}
      @keyframes skelBrille{0%{left:-100%}100%{left:100%}}
      .skel-vide{text-align:center;padding:40px 20px;color:#888}
      .skel-vide .emoji{font-size:45px;display:block;margin-bottom:10px}
      .skel-erreur{text-align:center;padding:30px 15px;background:#FFF3E0;border-radius:14px;margin:10px}
      .skel-btn-retry{background:#2E7D32;color:white;border:none;padding:12px 20px;border-radius:25px;font-weight:bold;cursor:pointer;margin-top:10px}
      .skel-liste{display:flex;flex-direction:column;gap:10px;padding:10px}
      .skel-liste .skel-card{display:flex;align-items:center;gap:12px;padding:10px}
      .skel-liste .skel-img{width:60px;height:60px;border-radius:50%;flex-shrink:0}
      .skel-liste .skel-line{flex:1;margin:0}
      .skel-banner{height:90px;background:#eee;border-radius:14px;margin:10px;position:relative;overflow:hidden}
      .skel-banner::after{content:"";position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.8),transparent);animation:skelBrille 1.2s infinite}
    `;
    document.head.appendChild(style);
  }
  function carteAnnonce(){
    return '<div class="skel-card"><div class="skel-img"></div><div class="skel-line moyen"></div><div class="skel-line petit"></div><div class="skel-btn"></div></div>';
  }
  window.SkeletonBoss = {
    // Affiche Boss les cartes grises Boss qui brillent Boss
    show: function(containerId, count, type){
      ajouterCSS();
      var el = document.getElementById(containerId);
      if(!el) return;
      count = count || 6;
      var html = "";
      if(type === 'liste'){
        html = '<div class="skel-liste">';
        for(var i=0;i<count;i++){ html += '<div class="skel-card"><div class="skel-img"></div><div style="flex:1"><div class="skel-line moyen" style="margin:0 0 8px 0"></div><div class="skel-line petit" style="margin:0"></div></div></div>'; }
        html += '</div>';
      } else if(type === 'banner'){
        html = '<div class="skel-banner"></div>';
      } else {
        html = '<div class="skel-wrap">';
        for(var j=0;j<count;j++){ html += carteAnnonce(); }
        html += '</div>';
      }
      el.innerHTML = html;
    },
    // Cache Boss le skeleton Boss
    hide: function(containerId){
      var el = document.getElementById(containerId);
      if(el && el.querySelector('.skel-wrap, .skel-liste, .skel-banner')) el.innerHTML = "";
    },
    // Si Boss pas d'annonces Boss
    vide: function(containerId, emoji, texte, bouton){
      ajouterCSS();
      var el = document.getElementById(containerId);
      if(!el) return;
      el.innerHTML = '<div class="skel-vide"><span class="emoji">'+(emoji||'📦')+'</span><b>'+(texte||'Aucune annonce Boss')+'</b><br><span style="font-size:13px">'+(bouton||'Sois le premier Boss à publier Boss!')+'</span></div>';
    },
    // Si Boss pas internet / erreur Boss
    erreur: function(containerId, onRetry){
      ajouterCSS();
      var el = document.getElementById(containerId);
      if(!el) return;
      el.innerHTML = '<div class="skel-erreur">📡<br><b>Pas de connexion Boss</b><br><span style="font-size:13px">Vérifie ton internet Boss</span><br><button class="skel-btn-retry" id="btnRetryBoss">🔄 Réessayer Boss</button></div>';
      var btn = document.getElementById('btnRetryBoss');
      if(btn) btn.onclick = function(){ if(onRetry) onRetry(); else location.reload(); };
    },
    // Pour Boss les messages Boss
    showMessages: function(containerId){
      this.show(containerId, 4, 'liste');
    },
    // Pour Boss la bannière Boss
    showBanner: function(containerId){
      this.show(containerId, 1, 'banner');
    }
  };
  // Auto Boss: si Boss tu mets Boss <div id="listeAnnonces"> Boss vide Boss, il montre Boss le skeleton Boss tout seul Boss
  document.addEventListener('DOMContentLoaded', function(){
    ajouterCSS();
    var auto = document.getElementById('listeAnnonces');
    if(auto && !auto.innerHTML.trim()){
      window.SkeletonBoss.show('listeAnnonces', 6, 'grille');
    }
  });
  console.log("✅ skeleton.js ULTRA PUISSANT chargé Boss! 💥");
})();
  
