// SKELETON.JS - FARMCHAIN V11 BOSS
(function(){
  var CSS_AJOUTE = false;
  var debut = {}; // heure d'affichage par container

  function ajouterCSS(){
    if(CSS_AJOUTE) return; CSS_AJOUTE = true;
    var style = document.createElement('style');
    style.id = 'skeletonBossCSS';
    style.textContent = `
    .skel-wrap{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;padding:10px}
    .skel-card{background:white;border-radius:14px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.07)}
    .skel-img{height:130px;background:#eee;position:relative;overflow:hidden}
    .skel-line{height:12px;background:#eee;border-radius:6px;margin:10px 10px 0 10px;position:relative;overflow:hidden}
    .skel-line.petit{width:60%}.skel-line.moyen{width:80%}
    .skel-btn{height:32px;background:#eee;border-radius:20px;margin:12px 10px;position:relative;overflow:hidden}
    .skel-img::after,.skel-line::after,.skel-btn::after,.skel-banner::after{content:"";position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.8),transparent);animation:skelBrille 1.2s infinite}
    @keyframes skelBrille{0%{left:-100%}100%{left:100%}}
    .skel-vide{text-align:center;padding:40px 20px;color:#888}
    .skel-vide .emoji{font-size:45px;display:block;margin-bottom:10px}
    .skel-erreur{text-align:center;padding:30px 15px;background:#FFF3E0;border-radius:14px;margin:10px}
    .skel-btn-retry{background:#2E7D32;color:white;border:none;padding:12px 20px;border-radius:25px;font-weight:bold;cursor:pointer;margin-top:10px}
    .skel-liste{display:flex;flex-direction:column;gap:10px;padding:10px}
    .skel-liste .skel-card{display:flex;align-items:center;gap:12px;padding:10px}
    .skel-liste .skel-img{width:60px;height:60px;border-radius:50%;flex-shrink:0}
    .skel-banner{height:90px;background:#eee;border-radius:14px;margin:10px;position:relative;overflow:hidden}
    .skel-carrousel{display:flex;gap:12px;padding:10px;overflow:hidden}
    .skel-carrousel .skel-card{flex:0 0 72%;max-width:280px}
    .skel-carrousel .skel-img{height:170px}
    `;
    document.head.appendChild(style);
  }

  function carte(){ return '<div class="skel-card"><div class="skel-img"></div><div class="skel-line moyen"></div><div class="skel-line petit"></div><div class="skel-btn"></div></div>'; }

  window.SkeletonBoss = {
    pret: false, // devient true au 1er retour Firebase, à mettre dans index.html

    show: function(containerId, count, type){
      ajouterCSS();
      var el = document.getElementById(containerId); if(!el) return;
      debut[containerId] = Date.now();
      count = count || 6;
      var html = "";
      if(type === 'liste'){
        html = '<div class="skel-liste">';
        for(var i=0;i<count;i++) html += '<div class="skel-card"><div class="skel-img"></div><div style="flex:1"><div class="skel-line moyen" style="margin:0 0 8px 0"></div><div class="skel-line petit" style="margin:0"></div></div></div>';
        html += '</div>';
      } else if(type === 'banner'){
        html = '<div class="skel-banner"></div>';
      } else if(type === 'carrousel'){
        html = '<div class="skel-carrousel">';
        for(var k=0;k<(count||2);k++) html += carte();
        html += '</div>';
      } else {
        html = '<div class="skel-wrap">';
        for(var j=0;j<count;j++) html += carte();
        html += '</div>';
      }
      el.innerHTML = html;
    },

    // Attend au moins 900ms pour ne pas clignoter, puis exécute la suite
    attendreMinimum: function(containerId, suite){
      var ecoule = Date.now() - (debut[containerId] || 0);
      var reste = Math.max(0, 900 - ecoule);
      setTimeout(suite, reste);
    },

    hide: function(containerId){
      var el = document.getElementById(containerId);
      if(el && el.querySelector('.skel-wrap,.skel-liste,.skel-banner,.skel-carrousel')) el.innerHTML = "";
    },

    vide: function(containerId, emoji, texte, bouton){
      // VERROU : si Firebase n'a pas encore répondu, on ne montre pas "Aucune annonce"
      if(!this.pret){ this.show(containerId, 6); return; }
      ajouterCSS();
      var el = document.getElementById(containerId); if(!el) return;
      el.innerHTML = '<div class="skel-vide"><span class="emoji">'+(emoji||'📦')+'</span><b>'+(texte||'Aucune annonce Boss')+'</b><br><span style="font-size:13px">'+(bouton||'Sois le premier Boss à publier Boss!')+'</span></div>';
    },

    erreur: function(containerId, onRetry){
      ajouterCSS();
      var el = document.getElementById(containerId); if(!el) return;
      el.innerHTML = '<div class="skel-erreur">📡<br><b>Pas de connexion Boss</b><br><span style="font-size:13px">Vérifie ton internet Boss</span><br><button class="skel-btn-retry" id="btnRetryBoss">🔄 Réessayer Boss</button></div>';
      var btn = document.getElementById('btnRetryBoss');
      if(btn) btn.onclick = function(){ if(onRetry) onRetry(); else location.reload(); };
    },

    showMessages: function(id){ this.show(id, 4, 'liste'); },
    showBanner: function(id){ this.show(id, 1, 'banner'); },
    showCarrousel: function(id){ this.show(id, 2, 'carrousel'); }
  };

  document.addEventListener('DOMContentLoaded', function(){
    ajouterCSS();
    var auto = document.getElementById('listeAnnonces');
    if(auto && !auto.innerHTML.trim()) SkeletonBoss.show('listeAnnonces', 6, 'grille');
    // Carrousel : on essaie les id les plus probables, Claude a pu mettre un autre nom
    ['carrouselTop','topProduits','listeVedette','carrouselVedette'].forEach(function(id){
      var el = document.getElementById(id);
      if(el && !el.innerHTML.trim()) SkeletonBoss.showCarrousel(id);
    });
  });

  console.log("✅ skeleton.js V11 chargé Boss!");
})();
