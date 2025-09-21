/*! rewards_highlight_stronger.js — "estrelas contínuas" (persistentes, sem desaparecer) */
(function () {
  var CONFIG = {
    sectionSelectorCandidates: ['.rewards-section','[data-section="brindes"]','[data-brindes]','#brindes','.brindes'],
    totalStars: 120,              // quantidade fixa de estrelas persistentes
    minSize: 3,                   // px
    maxSize: 8,                   // px
    minDuration: 1600,            // ms — duração mínima do twinkle
    maxDuration: 3600,            // ms — duração máxima do twinkle
    maxJitterPx: 2,               // px — leve "respirar" horizontal/vertical
    viewportThreshold: 0.15       // quando % da seção visível para iniciar
  };

  // ===== CSS (estrelas contínuas) =====
  function injectStyles() {
    if (document.getElementById('rewards-stars-style')) return;
    var css = ""
      + ".rh-stars-layer{position:absolute; inset:0; pointer-events:none; overflow:hidden; border-radius:inherit;}"
      + ".rh-star{position:absolute; border-radius:50%;"
      + " background: radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,215,0,0.95) 45%, rgba(255,215,0,0.0) 70%);"
      + " box-shadow:0 0 8px rgba(255,215,0,.6), 0 0 16px rgba(255,215,0,.35);}"
      + "@keyframes rh_twinkle_inf{0%{opacity:.15; transform: translate(var(--jx,0px),var(--jy,0px)) scale(.85);}"
      + "50%{opacity:1; transform: translate(calc(var(--jx,0px)*-1),calc(var(--jy,0px)*-1)) scale(1.08);}"
      + "100%{opacity:.15; transform: translate(var(--jx,0px),var(--jy,0px)) scale(.85);}}"
      + ".rh-star{animation: rh_twinkle_inf var(--dur,2000ms) ease-in-out var(--delay,0ms) infinite;}"
      // realce temporário (sem remover estrelas)
      + ".rh-stars-boost .rh-star{filter: drop-shadow(0 0 6px rgba(255,215,0,.9)) drop-shadow(0 0 18px rgba(255,140,0,.45));}";
    var style = document.createElement('style');
    style.id = 'rewards-stars-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  // ===== Util =====
  function rand(min, max) { return Math.random() * (max - min) + min; }
  function irand(min, max) { return Math.floor(rand(min, max)); }
  function findBrindesSection() {
    for (var i=0;i<CONFIG.sectionSelectorCandidates.length;i++){
      try { var el = document.querySelector(CONFIG.sectionSelectorCandidates[i]); if (el) return el; } catch(e){}
    }
    var heads = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).filter(function(h){
      return /brinde/i.test(h.textContent||"");
    });
    if (heads.length){
      var el = heads[0];
      while (el && el !== document.body){
        if (el.tagName === 'SECTION' || /section|rewards|brind/i.test(el.className||"")) return el;
        el = el.parentElement;
      }
    }
    return null;
  }

  function ensureLayer(section) {
    if (!section) return null;
    if (getComputedStyle(section).position === 'static') {
      section.style.position = 'relative'; // não altera layout, apenas permite posicionar a layer
    }
    var layer = section.querySelector('.rh-stars-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'rh-stars-layer';
      section.appendChild(layer);
    }
    return layer;
  }

  // Cria estrelas persistentes (uma vez só)
  function spawnStars(section) {
    var layer = ensureLayer(section);
    if (!layer) return;
    // Evitar recriar se já existe um número próximo do alvo
    var existing = layer.querySelectorAll('.rh-star').length;
    var toCreate = Math.max(0, CONFIG.totalStars - existing);
    for (var i=0; i<toCreate; i++) {
      var s = document.createElement('span');
      s.className = 'rh-star';
      var size = rand(CONFIG.minSize, CONFIG.maxSize);
      var x = rand(0, 100);   // %
      var y = rand(0, 100);   // %
      var dur = irand(CONFIG.minDuration, CONFIG.maxDuration);
      var delay = irand(0, CONFIG.maxDuration); // escalonado
      var jx = rand(-CONFIG.maxJitterPx, CONFIG.maxJitterPx);
      var jy = rand(-CONFIG.maxJitterPx, CONFIG.maxJitterPx);

      s.style.width = size + 'px';
      s.style.height = size + 'px';
      s.style.left = x + '%';
      s.style.top = y + '%';
      s.style.setProperty('--dur', dur + 'ms');
      s.style.setProperty('--delay', delay + 'ms');
      s.style.setProperty('--jx', jx + 'px');
      s.style.setProperty('--jy', jy + 'px');

      layer.appendChild(s);
    }
  }

  // Pequena API para dar um "boost" no brilho por alguns segundos (sem remover estrelas)
  function boost(section, ms) {
    if (!section) return;
    section.classList.add('rh-stars-boost');
    setTimeout(function(){ section.classList.remove('rh-stars-boost'); }, ms || 2200);
  }

  function init() {
    injectStyles();
    var section = findBrindesSection();
    // Expor APIs
    window.highlightBrindesStrong = function(times){
      // Em modo estrelas persistentes, usamos "boost" para destacar temporariamente
      boost(section || findBrindesSection(), 2200);
    };
    window.highlightBrindes = window.highlightBrindesStrong; // compat

    // Inicia quando seção entrar na viewport (ou imediatamente, se já visível)
    function start() { spawnStars(section || findBrindesSection()); }
    if (section && 'IntersectionObserver' in window) {
      var fired = false;
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if (entry.isIntersecting && !fired) {
            fired = true;
            start();
          }
        });
      }, { threshold: CONFIG.viewportThreshold });
      io.observe(section);
      // se já visível ao carregar
      if (window.innerHeight > 0 && section.getBoundingClientRect().top < window.innerHeight) {
        start(); fired = true;
      }
    } else {
      start();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();