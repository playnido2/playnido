(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const trailer = $('#trailer'), play = $('.play'), screen = $('.tv');
  const pages = $('.shot-pages'), clip = $('.play-clip');
  const slides = [
    ['trailer',''],
    ['juegos','t-games'],['consola','t-console'],['fps','fpsT'],
    ['tienda2','t-store'],['progreso','t-progress'],['pn_friend','t-friends']
  ];
  let position = 0;
  const label = i => i===0 ? (spanish()?'Tráiler':'Trailer') : document.getElementById(slides[i][1])?.textContent || slides[i][0];
  const dots = slides.map((slide,i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.addEventListener('click',()=>show(i));
    pages.append(button);
    return button;
  });
  const image = i => i===0 ? 'media/trailer-poster.webp?v=play100amigos' : 'img/'+slides[i][0]+'-1600.webp';
  const lang = () => document.documentElement.lang;
  const spanish = () => lang() === 'es';
  const viewer = $('.viewer');
  const zooms = [];
  function show(i) {
    position = (i+slides.length)%slides.length;
    clip.hidden = position !== 0;
    trailer.poster = image(position);
    if (screen.classList.contains('on')) {
      trailer.pause();
      trailer.load();
      trailer.controls = false;
      screen.classList.remove('on');
    }
    dots.forEach((b,k) => b.setAttribute('aria-pressed',String(position===k)));
    $('.shot-name').textContent = label(position);
  }
  $('.shot-back').onclick = () => show(position-1);
  $('.shot-next').onclick = () => show(position+1);
  $('.show-nav').onkeydown = event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(position + (event.key==='ArrowRight' ? 1 : -1));
    dots[position].focus({preventScroll:true});
  };
  trailer.controls = false;
  function showPlayer() {
    screen.classList.add('on');
    trailer.controls = true;
  }
  function sourceFor(brief) {
    return 'media/Playnido-'+(brief?'30s':'trailer')+(spanish()?'-es':'')+'.mp4?v=play100amigos';
  }
  function playMovie(brief) {
    const source = sourceFor(brief);
    if (trailer.getAttribute('src') !== source) trailer.src = source;
    showPlayer();
    trailer.play().catch(() => { if (!trailer.error) trailer.controls = true; });
    trailer.focus({preventScroll:true});
  }
  play.onclick = () => playMovie(false);
  clip.onclick = () => playMovie(true);
  trailer.addEventListener('play',showPlayer);
  trailer.addEventListener('ended',() => {
    if (!document.fullscreenElement) show(position);
  });
  const close = $('.close-shot');
  if (viewer.showModal) {
    close.onclick = () => viewer.close();
    viewer.onclick = e => { if (e.target===viewer) viewer.close(); };
    document.querySelectorAll('.panel .shot').forEach(el => {
      const img = el.querySelector('img');
      if (!img) return;
      const button = document.createElement('button');
      button.type='button';
      button.className='expand';
      button.setAttribute('aria-haspopup','dialog');
      button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg>';
      button.onclick = () => {
        const full = viewer.querySelector('img');
        full.src=img.src;
        full.alt=img.alt;
        viewer.setAttribute('aria-label',button.getAttribute('aria-label'));
        viewer.showModal();
      };
      el.append(button);
      zooms.push([button,el.closest('.panel')]);
    });
  }
  function language() {
    const copy = {
      en:['Previous','Next','Close','Enlarge'],es:['Anterior','Siguiente','Cerrar','Ampliar'],
      de:['Zurück','Weiter','Schließen','Vergrößern'],fr:['Précédent','Suivant','Fermer','Agrandir'],
      it:['Precedente','Successivo','Chiudi','Ingrandisci'],pt:['Anterior','Seguinte','Fechar','Ampliar'],
      ja:['前へ','次へ','閉じる','拡大'],ko:['이전','다음','닫기','확대'],zh:['上一张','下一张','关闭','放大'],
      tr:['Önceki','Sonraki','Kapat','Büyüt'],ru:['Назад','Далее','Закрыть','Увеличить']
    };
    const words = copy[lang()] || copy.en;
    const source = sourceFor(false);
    clip.setAttribute('aria-label', ($('.play [data-i18n="watch"]')?.textContent || label(0)) + ' · 30 s');
    const credits = {
      en:'Trailer credits',es:'Créditos del tráiler',de:'Trailer-Abspann',fr:'Générique de la bande-annonce',
      it:'Crediti del trailer',pt:'Créditos do trailer',ja:'トレーラーのクレジット',ko:'트레일러 크레딧',
      zh:'预告片制作信息',tr:'Fragman jeneriği',ru:'Авторы трейлера'
    };
    $('.trailer-credits').textContent = credits[lang()] || credits.en;
    if (trailer.getAttribute('src')!==source) {
      trailer.pause();
      trailer.src=source;
      screen.classList.remove('on');
      trailer.controls=false;
    }
    $('.shot-back').setAttribute('aria-label',words[0]);
    $('.shot-next').setAttribute('aria-label',words[1]);
    close.setAttribute('aria-label',words[2]);
    for (const [b,p] of zooms) b.setAttribute('aria-label',words[3]+' · '+p.querySelector('h3').textContent);
    dots.forEach((b,i) => b.setAttribute('aria-label',label(i)));
    $('.shot-name').textContent=label(position);
  }
  document.addEventListener('pn-language',language);
  language();
  show(0);
})();