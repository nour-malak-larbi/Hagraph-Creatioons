/* ============================================================
   HaGraph Creations — moteur du site (nav, footer, panier, i18n)
   ============================================================ */
const HG = (function(){
  const LS_CART = 'hagraph_cart_v1';
  const LS_LANG = 'hagraph_lang';

  /* ---------- format ---------- */
  function formatDA(n){ return n.toLocaleString('fr-FR').replace(/\u202f|,/g,' ') + ' DA'; }

  /* ---------- cart ---------- */
  function getCart(){ try { return JSON.parse(localStorage.getItem(LS_CART)) || {}; } catch(e){ return {}; } }
  function setCart(c){ localStorage.setItem(LS_CART, JSON.stringify(c)); updateBadge(); }
  function cartCount(){ return Object.values(getCart()).reduce((a,b)=>a+b,0); }
  function cartItems(){ const c=getCart(); return Object.keys(c).map(id=>({ ...getProduct(id), qty:c[id] })).filter(p=>p.id); }
  function cartSubtotal(){ return cartItems().reduce((s,p)=>s+p.price*p.qty,0); }
  function addToCart(id, qty=1){ const c=getCart(); c[id]=(c[id]||0)+qty; setCart(c); toast('Ajouté au panier'); }
  function setQty(id, qty){ const c=getCart(); if(qty<=0){ delete c[id]; } else { c[id]=qty; } setCart(c); }
  function removeFromCart(id){ const c=getCart(); delete c[id]; setCart(c); }
  function updateBadge(){ document.querySelectorAll('[data-cart-badge]').forEach(b=>{ const n=cartCount(); b.textContent=n; b.style.display = n>0 ? 'grid':'none'; }); }

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg){
    let t=document.getElementById('hg-toast');
    if(!t){ t=document.createElement('div'); t.id='hg-toast'; document.body.appendChild(t); }
    t.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 6L9 17l-5-5"/></svg>' + msg;
    t.classList.add('show');
    clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'), 2200);
  }

  /* ---------- i18n (fr · en · ar) ---------- */
  const LANGS = ['fr','en','ar'];
  function getLang(){ const l = localStorage.getItem(LS_LANG); return LANGS.includes(l) ? l : 'fr'; }
  function langLabel(lang){
    const seg=(code,key)=>`<span style="${lang===key?'':'opacity:.4'}">${code}</span>`;
    return [seg('FR','fr'), seg('EN','en'), seg('ع','ar')].join('&nbsp;·&nbsp;');
  }
  function applyLang(lang){
    if(!LANGS.includes(lang)) lang='fr';
    const root=document.documentElement;
    root.lang = lang;
    root.dir = lang==='ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en],[data-ar]').forEach(el=>{
      if(!el.hasAttribute('data-fr')) el.setAttribute('data-fr', el.innerHTML);
      let v = el.getAttribute('data-'+lang);
      if(v==null) v = el.getAttribute('data-fr');
      el.innerHTML = v;
    });
    document.querySelectorAll('[data-ph-en],[data-ph-ar]').forEach(el=>{
      if(!el.hasAttribute('data-ph-fr')) el.setAttribute('data-ph-fr', el.getAttribute('placeholder')||'');
      let v = el.getAttribute('data-ph-'+lang);
      if(v==null) v = el.getAttribute('data-ph-fr');
      el.setAttribute('placeholder', v);
    });
    document.querySelectorAll('[data-lang-label]').forEach(el=> el.innerHTML = langLabel(lang));
  }
  function cycleLang(){ const i=LANGS.indexOf(getLang()); const n=LANGS[(i+1)%LANGS.length]; localStorage.setItem(LS_LANG,n); applyLang(n); }
  const toggleLang = cycleLang;

  /* ---------- nav ---------- */
  function navHTML(active){
    const link = (href,fr,en,ar,key)=>`<a href="${href}" class="${active===key?'active':''}" data-en="${en}" data-ar="${ar}">${fr}</a>`;
    return `
    <div class="announce">
      <span data-en="Free delivery across Algeria · Cash on delivery available" data-ar="التوصيل لكل ولايات الجزائر · الدفع عند الاستلام">Livraison partout en Algérie · Paiement à la livraison</span>
    </div>
    <header class="site-nav" id="siteNav">
      <div class="nav-inner">
        <a href="index.html" class="brand" aria-label="HaGraph Creations">
          <img src="assets/logo-mark.png" alt="">
          <span class="bn">HaGraph</span>
        </a>
        <nav class="nav-links">
          ${link('index.html','Accueil','Home','الرئيسية','accueil')}
          ${link('boutique.html','Boutique','Shop','المتجر','boutique')}
          ${link('produit.html?id=planner-perso','Personnalisé','Custom','حسب الطلب','perso')}
          ${link('apropos.html','Notre histoire','About','قصتنا','apropos')}
        </nav>
        <div class="nav-ico">
          <button class="lang-btn" onclick="HG.cycleLang()" aria-label="Langue"><span data-lang-label>FR&nbsp;·&nbsp;EN&nbsp;·&nbsp;ع</span></button>
          <button class="ico-btn" aria-label="Recherche"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></button>
          <a href="panier.html" class="ico-btn cart-link" aria-label="Panier">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8a3 3 0 016 0"/></svg>
            <span class="cart-badge" data-cart-badge>0</span>
          </a>
          <button class="burger" aria-label="Menu" onclick="document.body.classList.toggle('nav-open')"><span></span><span></span></button>
        </div>
      </div>
    </header>`;
  }

  /* ---------- footer ---------- */
  function footerHTML(){
    return `
    <footer class="site-footer grain">
      <div class="foot-top">
        <div class="foot-brand">
          <div class="brand"><img src="assets/logo-mark.png" alt=""><span class="bn">HaGraph</span></div>
          <p class="script foot-script">Made with love</p>
          <p class="foot-tag" data-en="Handmade stationery & personalized creations, dreamed up in Algeria." data-ar="قرطاسية وإبداعات مصنوعة يدويًا، من الجزائر.">Papeterie artisanale & créations personnalisées, imaginées en Algérie.</p>
          <div class="foot-social">
            <a href="https://www.instagram.com/hagraph_creations" target="_blank" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>
            <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M14 8h2V5h-2c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2l.5-3H14V8.5c0-.3.2-.5.5-.5z"/></svg></a>
            <a href="#" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 20l1.5-4A7.5 7.5 0 1112 19a7.4 7.4 0 01-3.5-.9L4 20z"/></svg></a>
            <a href="#" aria-label="TikTok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M14 4v9a3 3 0 11-3-3"/><path d="M14 7a4 4 0 004 4"/></svg></a>
          </div>
        </div>
        <div class="foot-col">
          <h4 data-en="Shop" data-ar="المتجر">Boutique</h4>
          <a href="boutique.html?cat=planners" data-en="Planners" data-ar="أجندات">Planners</a>
          <a href="boutique.html?cat=carnets" data-en="Notebooks" data-ar="دفاتر">Carnets</a>
          <a href="boutique.html?cat=coffrets" data-en="Gift boxes" data-ar="علب هدايا">Coffrets</a>
          <a href="boutique.html?cat=adhkar" data-en="Adhkar & Duas" data-ar="أذكار وأدعية">Adhkar & Duas</a>
        </div>
        <div class="foot-col">
          <h4 data-en="Help" data-ar="مساعدة">Aide</h4>
          <a href="#" data-en="Track my order" data-ar="تتبع طلبي">Suivre ma commande</a>
          <a href="#" data-en="Delivery & payment" data-ar="التوصيل والدفع">Livraison & paiement</a>
          <a href="apropos.html" data-en="About us" data-ar="قصتنا">Notre histoire</a>
          <a href="#" data-en="Contact" data-ar="اتصل بنا">Contact</a>
        </div>
        <div class="foot-col foot-news">
          <h4 data-en="Stay close" data-ar="لنبقَ على تواصل">Restons proches</h4>
          <p data-en="Soft news, new drops & little gifts." data-ar="أخبار لطيفة، جديدنا وهدايا صغيرة.">Douces nouvelles, nouveautés & petites attentions.</p>
          <form class="news-form" onsubmit="HG.toast('Merci, à très vite ✿'); return false;">
            <input type="email" placeholder="Votre e-mail" data-ph-en="Your e-mail" data-ph-ar="بريدك الإلكتروني" required>
            <button type="submit" aria-label="OK">→</button>
          </form>
        </div>
      </div>
      <div class="foot-bottom">
        <span>© 2026 HaGraph Creations</span>
        <span class="foot-pay" data-en="Cash on delivery · CCP · BaridiMob" data-ar="الدفع عند الاستلام · CCP · BaridiMob">Paiement à la livraison · CCP · BaridiMob</span>
      </div>
    </footer>`;
  }

  /* ---------- product card ---------- */
  function stars(r){ const full=Math.round(r); let s=''; for(let i=0;i<5;i++){ s+= i<full ? '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.5 6.8L12 17.6 5.9 21l1.5-6.8L2.3 9.6l6.9-.7z"/></svg>' : '<svg viewBox="0 0 24 24" style="opacity:.25"><path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.5 6.8L12 17.6 5.9 21l1.5-6.8L2.3 9.6l6.9-.7z"/></svg>'; } return '<span class="stars">'+s+'</span>'; }
  function productCard(p){
    const c = (typeof CATEGORIES!=='undefined' ? CATEGORIES.find(x=>x.id===p.cat) : null) || {fr:p.cat,en:p.cat,ar:p.cat};
    return `<a class="prod-card reveal" href="produit.html?id=${p.id}">
      <div class="pc-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        ${p.badge?`<span class="pc-badge"${p.badge_ar?` data-ar="${p.badge_ar}"`:''}>${p.badge}</span>`:''}
        <button class="pc-fav" aria-label="Favori" onclick="event.preventDefault();event.stopPropagation();this.classList.toggle('on');HG.toast('Ajouté aux favoris ♡');"><svg viewBox="0 0 24 24" stroke-width="1.5"><path d="M12 21s-7-4.5-9.3-9C1 8.5 2.7 5 6 5c2 0 3.2 1.2 4 2.4C10.8 6.2 12 5 14 5c3.3 0 5 3.5 3.3 7-2.3 4.5-9.3 9-9.3 9z"/></svg></button>
        <button class="pc-add" onclick="event.preventDefault();event.stopPropagation();HG.addToCart('${p.id}')" data-en="Add to cart" data-ar="أضف إلى السلة">Ajouter au panier</button>
      </div>
      <div class="pc-info">
        <div><div class="pc-name"${p.name_ar?` data-ar="${p.name_ar}"`:''}>${p.name}</div><div class="pc-cat" data-en="${c.en}" data-ar="${c.ar||c.fr}">${c.fr}</div></div>
        <div class="pc-price">${formatDA(p.price)}</div>
      </div>
    </a>`;
  }

  /* ---------- scroll reveal ---------- */
  function initReveal(){
    const io=new IntersectionObserver((es)=>{ es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); },{threshold:.14, rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
    // safety net: never leave content permanently hidden if rAF/IO is throttled
    setTimeout(()=>document.querySelectorAll('.reveal:not(.in)').forEach(el=>el.classList.add('in')), 3500);
  }

  /* ---------- tweaks (persisted site-wide) ---------- */
  function applySavedTweaks(){
    let t; try{ t = JSON.parse(localStorage.getItem('hagraph_tweaks')); }catch(e){}
    if(!t) return;
    const root=document.documentElement;
    if(Array.isArray(t.accent)){ root.style.setProperty('--rose-deep',t.accent[0]); root.style.setProperty('--rose-text',t.accent[0]); root.style.setProperty('--blush',t.accent[1]); if(t.accent[2]) root.style.setProperty('--rose',t.accent[2]); }
    if(t.headingFont) root.style.setProperty('--serif', t.headingFont+', Georgia, serif');
    if(typeof t.corner==='number'){ root.style.setProperty('--r-lg',t.corner+'px'); root.style.setProperty('--r-xl',(t.corner*1.35)+'px'); root.style.setProperty('--r-md',(t.corner*0.62)+'px'); }
    if(t.motion===false) document.body.classList.add('no-motion');
  }

  /* ---------- init ---------- */
  function init(active){
    const navRoot=document.getElementById('nav-root'); if(navRoot) navRoot.innerHTML=navHTML(active);
    const footRoot=document.getElementById('footer-root'); if(footRoot) footRoot.innerHTML=footerHTML();
    applySavedTweaks();
    updateBadge();
    applyLang(getLang());
    // sticky nav shadow
    const nav=document.getElementById('siteNav');
    if(nav){ const onScroll=()=>nav.classList.toggle('scrolled', window.scrollY>20); window.addEventListener('scroll',onScroll,{passive:true}); onScroll(); }
    initReveal();
  }

  return { init, formatDA, getCart, setCart, cartCount, cartItems, cartSubtotal, addToCart, setQty, removeFromCart, updateBadge, toast, toggleLang, cycleLang, getLang, applyLang, initReveal, productCard, stars };
})();
