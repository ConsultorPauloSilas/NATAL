(function(){
  function ready(fn){ document.readyState!='loading'?fn():document.addEventListener('DOMContentLoaded',fn); }
  ready(function(){
    // Remove outros adesivos se existirem
    document.querySelectorAll('.sticker--address, .sticker--tree').forEach(el => el.remove());

    // Garante a presença do adesivo de marca
    let img = document.querySelector('.sticker--brand');
    if (!img){
      img = new Image();
      img.className = 'sticker--brand';
      img.src = 'ConquistaCestas.png';
      img.alt = 'Conquista Cestas';
      img.decoding = 'async';
      img.loading = 'eager';
      img.onerror = function(){ try{ img.style.display='none'; }catch(e){}; console.warn('Imagem do adesivo não encontrada: ConquistaCestas.png'); };
      document.body.appendChild(img);
    }

    // Reforça estilo inline (mantém principais, sem travar transform)
    Object.assign(img.style, {
      zIndex:'2147483647',
      pointerEvents:'none',
      userSelect:'none',
      filter:'drop-shadow(0 6px 16px rgba(0,0,0,.35))'
    });


    // Wrap com glow e animação
    let wrap = document.querySelector('.sticker-wrap');
    if (!wrap){
      wrap = document.createElement('div');
      wrap.className = 'sticker-wrap';
      document.body.appendChild(wrap);
    }

    // === Mobile: garantir que o adesivo apareça no topo, no fluxo, e NÃO fique visível ao rolar ===
    try{
      if (window.matchMedia && window.matchMedia('(max-width: 600px)').matches){
        var b = document.body;
        if (b && wrap){
          // move o wrapper para o topo do <body>
          if (b.firstElementChild !== wrap){ b.insertBefore(wrap, b.firstElementChild); }
          // neutraliza qualquer fixação
          wrap.style.position = 'static';
          wrap.style.left = 'auto';
          wrap.style.right = 'auto';
          wrap.style.top = 'auto';
          wrap.style.bottom = 'auto';
          wrap.style.transform = 'none';
          // z-index normal para não “flutuar” sobre o conteúdo
          wrap.style.zIndex = '';
        }
        // Evita “blur” aparente aumentando demais no mobile
        if (img){ img.style.filter = 'drop-shadow(0 6px 16px rgba(0,0,0,.35))'; }
      }
    }catch(_e){/* noop */}

    // garantir glow
    let glow = wrap.querySelector('.sticker-glow');
    if(!glow){
      glow = document.createElement('div');
      glow.className = 'sticker-glow';
      wrap.appendChild(glow);
    }
    // posicionar img dentro do wrap
    if (img.parentElement !== wrap){
      wrap.appendChild(img);
    }

  });
})();

(function(){document.readyState!=='loading'?(()=>{
    // Dedicated Conquista aura + stars
    var wrap = document.querySelector('.sticker-wrap');
    if (!wrap){
      wrap = document.createElement('div');
      wrap.className = 'sticker-wrap';
      document.body.appendChild(wrap);
    }
    // AURA (yellow circular light)
    var aura = wrap.querySelector('.brand-aura');
    if (!aura){
      aura = document.createElement('div');
      aura.className = 'brand-aura';
      wrap.appendChild(aura);
    }
    // Stars confined within the aura
    var stars = wrap.querySelector('.brand-stars');
    if (!stars){
      stars = document.createElement('div');
      stars.className = 'brand-stars';
      aura.appendChild(stars);
      var total = 12;
      for (var i=0;i<total;i++){
        var s = document.createElement('span');
        if (i % 3 === 0) s.classList.add('star--lg');
        else if (i % 3 === 1) s.classList.add('star--sm');
        stars.appendChild(s);
      }
    }
    // Ensure logo image is present and above aura
    var img = document.querySelector('.sticker--brand');
    if (!img){
      img = new Image();
      img.className = 'sticker--brand';
      img.src = 'ConquistaCestas.png';
      img.alt = 'Conquista Cestas';
      img.decoding = 'async';
      img.loading = 'eager';
      document.body.appendChild(img);
    }
    if (img.parentElement !== wrap){ wrap.appendChild(img); }
    // safe inline styles only
    img.style.pointerEvents='none'; img.style.userSelect='none';
    })():document.addEventListener('DOMContentLoaded',()=>{
    // Dedicated Conquista aura + stars
    var wrap = document.querySelector('.sticker-wrap');
    if (!wrap){
      wrap = document.createElement('div');
      wrap.className = 'sticker-wrap';
      document.body.appendChild(wrap);
    }
    // AURA (yellow circular light)
    var aura = wrap.querySelector('.brand-aura');
    if (!aura){
      aura = document.createElement('div');
      aura.className = 'brand-aura';
      wrap.appendChild(aura);
    }
    // Stars confined within the aura
    var stars = wrap.querySelector('.brand-stars');
    if (!stars){
      stars = document.createElement('div');
      stars.className = 'brand-stars';
      aura.appendChild(stars);
      var total = 12;
      for (var i=0;i<total;i++){
        var s = document.createElement('span');
        if (i % 3 === 0) s.classList.add('star--lg');
        else if (i % 3 === 1) s.classList.add('star--sm');
        stars.appendChild(s);
      }
    }
    // Ensure logo image is present and above aura
    var img = document.querySelector('.sticker--brand');
    if (!img){
      img = new Image();
      img.className = 'sticker--brand';
      img.src = 'ConquistaCestas.png';
      img.alt = 'Conquista Cestas';
      img.decoding = 'async';
      img.loading = 'eager';
      document.body.appendChild(img);
    }
    if (img.parentElement !== wrap){ wrap.appendChild(img); }
    // safe inline styles only
    img.style.pointerEvents='none'; img.style.userSelect='none';
    });})();






// === Mobile behavior (fixo): centraliza adesivo no topo, reserva espaço permanente e mantém visível ===
(function(){
  function onReady(fn){ document.readyState!=='loading' ? fn() : document.addEventListener('DOMContentLoaded', fn); }
  onReady(function(){
    try{
      var isMobile = window.matchMedia && window.matchMedia('(max-width: 600px)').matches;
      var wrap = document.querySelector('.sticker-wrap');
      if (!wrap || !isMobile) return;
      var img = wrap.querySelector('.sticker--brand');
      function applyGap(){
        /*__NO_MOBILE_PADDING__*/
        try{
          if (window.matchMedia && window.matchMedia('(max-width: 600px)').matches){
            // No extra top padding on mobile
            document.body.classList.remove('mobile-sticker-padding');
            document.documentElement.style.setProperty('--sticker-top-gap','0px');
            return; // do not add padding
          }
        }catch(_e){}

        var h = (img && img.getBoundingClientRect().height) || 0;
        // 12px de folga extra
        var gap = Math.max(48, Math.round(h + 12));
        document.documentElement.style.setProperty('--sticker-top-gap', gap + 'px');
        document.body.classList.add('mobile-sticker-padding');
      }
      if (img){
        if (img.complete){
          applyGap();
        } else {
          img.addEventListener('load', applyGap, {once:true});
          // fallback se load não disparar
          setTimeout(applyGap, 300);
        }
        // Recalcula em rotações e resize
        window.addEventListener('resize', applyGap);
        window.addEventListener('orientationchange', applyGap);
      }
    }catch(e){ /* noop */ }
  });
})();

