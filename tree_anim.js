
// Fixed "Boas Festas" tree — bottom-right (size locked; balanced sway)
(function(){
  function ready(fn){ 
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }
  ready(function(){
    // avoid duplicates
    if (document.getElementById('tree-greetings')) return;

    const css = `
      @keyframes tree-slide-in {
        0%   { transform: translateY(12px); opacity: 0; }
        60%  { transform: translateY(-2px); opacity: 1; }
        100% { transform: translateY(0); opacity: 1; }
      }
      @keyframes tree-float {
        0%   { transform: translateX(0) translateY(0) rotate(0deg); }
        25%  { transform: translateX(-2px) translateY(-3px) rotate(-0.6deg); }
        50%  { transform: translateX(0) translateY(-6px) rotate(0deg); }
        75%  { transform: translateX(2px) translateY(-3px) rotate(0.6deg); }
        100% { transform: translateX(0) translateY(0) rotate(0deg); }
      }
      .tree-greetings {
        position: fixed !important;
        right: 1.5px !important;
        bottom: 20px !important;
        z-index: 2147483646 !important;
        pointer-events: none !important;
        width: 200px !important;
        max-width: 200px !important;
        filter: drop-shadow(0 10px 22px rgba(0,0,0,.35));
        animation: tree-slide-in .8s ease-out both;
      }
      .tree-greetings img {
        display: block !important;
        user-select: none !important;
        pointer-events: none !important;
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        max-height: 100% !important;
        transform-origin: 50% 100% !important;
        animation: tree-float 6s ease-in-out infinite !important;
      }
    `;

    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    const wrap = document.createElement('div');
    wrap.className = 'tree-greetings';
    wrap.id = 'tree-greetings';

    const img = document.createElement('img');
    img.src = 'arvore.png';
    img.alt = 'Boas Festas - Conquista';
    img.decoding = 'async';
    img.loading = 'eager';

    wrap.appendChild(img);
    document.body.appendChild(wrap);
  });
})();






// === Mobile footer tree (≤ 600px): no rodapé com leve movimento (sway) e tamanho um pouco maior ===
(function(){
  function onReady(fn){ document.readyState!=='loading' ? fn() : document.addEventListener('DOMContentLoaded', fn); }
  onReady(function(){
    try{
      var isMobile = window.matchMedia && window.matchMedia('(max-width: 600px)').matches;
      if (!isMobile) return;

      // Esconde árvore fixa (desktop) se houver
      var fixedTree = document.querySelector('#tree-greetings');
      if (fixedTree){ fixedTree.style.display = 'none'; }

      if (!document.getElementById('tree-farewell-mobile')){
        var style = document.createElement('style');
        style.textContent = `
          @media (max-width: 600px){
            @keyframes mobile-tree-sway{
              0%   { transform: translateY(0) rotate(0deg); }
              50%  { transform: translateY(-6px) rotate(-1.2deg); }
              100% { transform: translateY(0) rotate(0deg); }
            }
            .farewell-mobile{
              width: 100%;
              display: block;
              margin: 40px auto 20px auto;
              text-align: center;
            }
            .farewell-mobile img{
              width: min(260px, 68vw); /* tamanho um pouco maior */
              height: auto;
              display: inline-block;
              filter: drop-shadow(0 6px 16px rgba(0,0,0,.28));
              animation: mobile-tree-sway 3.8s ease-in-out infinite;
              transform-origin: 50% 100%;
              will-change: transform;
            }
            .farewell-mobile .msg{
              font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
              font-size: clamp(16px, 3.8vw, 19px);
              line-height: 1.35;
              margin-top: 10px;
              color: #0f2d2c;
              opacity: .95;
            }
          }
        `;
        document.head.appendChild(style);

        var cont = document.createElement('section');
        cont.id = 'tree-farewell-mobile';
        cont.className = 'farewell-mobile';
        var img = new Image();
        img.src = 'arvore.png';
        img.alt = 'Boas festas';
        img.decoding = 'async'; img.loading = 'eager';

        var msg = document.createElement('div');
        msg.className = 'msg';
        msg.textContent = 'Boas festas!';

        cont.appendChild(img);
        cont.appendChild(msg);
        document.body.appendChild(cont);
      }
    }catch(e){ /* no-op */ }
  });
})();

