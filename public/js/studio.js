// Only the homepage uses this layout. Reuse the generator's existing controls,
// events, validation, scan checks and download functions.
const $ = id => document.getElementById(id);
const select = s => document.querySelector(s);
const ink = {
  url: 'M9 15l6-6m-4-3 1-1a5 5 0 017 7l-3 3a5 5 0 01-7 0m4 3-1 1a5 5 0 01-7-7l3-3a5 5 0 017 0',
  text: 'M4 7V4h16v3M12 4v16M8 20h8',
  wifi: 'M2 8a16 16 0 0120 0M5.5 12a11 11 0 0113 0M9 16a5 5 0 016 0M12 20h.01',
  email: 'M4 5h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2zM3 7l9 6 9-6',
  vcard: 'M5 21v-2a5 5 0 015-5h4a5 5 0 015 5v2M16 7a4 4 0 11-8 0 4 4 0 018 0',
  phone: 'M7 3l3 5-3 3a15 15 0 006 6l3-3 5 3-1 4C11 22 2 13 3 4z',
  sms: 'M3 4h18v13H9l-6 4zM7 9h10m-10 4h6',
  whatsapp: 'M4 17a9 9 0 1110 4 10 10 0 01-7-1l-5 2zM9 8l-1 2q2 5 6 6l2-2-2-1-1 1-3-3 1-1z',
  event: 'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-12 5h2',
  location: 'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1116 0zM15 10a3 3 0 11-6 0 3 3 0 016 0',
  social: 'M5 6h14a3 3 0 013 3v10H2V9a3 3 0 013-3zM7 3v5m10-5v5M6 14h12',
  upi: 'M5 7h15M5 3h15M7 3c10 0 10 10 0 10H5l10 8',
  bulk: 'M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  more: 'M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v6H4zM17 15v6m-3-3h6',
  sun: 'M16 12a4 4 0 11-8 0 4 4 0 018 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19',
  moon: 'M20 15A9 9 0 019 4a9 9 0 1011 11z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M6 6l12 12M6 18L18 6',
  undo: 'M9 5L4 10l5 5M5 10h9a6 6 0 016 6v2',
  redo: 'M15 5l5 5-5 5m4-5h-9a6 6 0 00-6 6v2',
  left: 'M15 6l-6 6 6 6', right: 'M9 6l6 6-6 6', down:'M6 9l6 6 6-6',
  expand: 'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  logo: 'M3 4h18v16H3zM3 17l5-5 4 4 3-3 6 6M17 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0',
  style: 'M4 6h4m4 0h8M4 18h8m4 0h4M10 4a2 2 0 100 4 2 2 0 000-4zM14 16a2 2 0 100 4 2 2 0 000-4zM4 12h10m4 0h2M16 10a2 2 0 100 4 2 2 0 000-4z',
  frame: 'M3 4h18v16H3zM7 8h10v5H7zm3 9h4',
  kit: 'M3 7h18v13H3zM8 7V4h8v3M3 12h18M10 12v2h4v-2',
  print: 'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z',
  globe:'M21 12a9 9 0 11-18 0 9 9 0 0118 0M3 12h18M12 3q-8 9 0 18 8-9 0-18z',
  arrow:'M5 12h14m-6-6 6 6-6 6',
  eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM15 12a3 3 0 11-6 0 3 3 0 016 0',
};
function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns,'svg'), path = document.createElementNS(ns,'path');
  svg.setAttribute('viewBox','0 0 24 24'); svg.setAttribute('class','glyph');
  svg.setAttribute('aria-hidden','true'); path.setAttribute('d',ink[name]); svg.append(path); return svg;
}
function make(tag, className, label, key) {
  const e = document.createElement(tag);
  e.className = className;
  if (label) e.textContent = label;
  if (key) e.dataset.i18n = key;
  return e;
}
function control(glyph, title, id) {
  const btn = make('button','square-action'); btn.type='button';
  if (id) btn.id=id;
  btn.title=title; btn.setAttribute('aria-label',title); btn.append(icon(glyph));
  return btn;
}
function labelWithIcon(btn, glyph, copy, key) {
  btn.removeAttribute('data-i18n'); delete btn.dataset.en;
  btn.replaceChildren(icon(glyph),make('span','',copy,key));
}
function header() {
  const nav = select('.nav nav'), middle = make('div','studio-links');
  const generator = make('a','active-link','Generator','studio.generator'); generator.href='#tool';
  const faq = make('a','','FAQ','studio.faq'); faq.href='#faq';
  middle.id='primary-links';
  middle.append(generator,select('nav a[href="/#how"]'),select('nav a[href="/#features"]'),faq);
  nav.prepend(middle);
  select('.nav .solid')?.remove();
  const lang=make('div','language-switch');
  $('langSel').before(lang);lang.append(icon('globe'),$('langSel'),icon('down'));
  const syncTheme = () => {
    const dark=document.documentElement.dataset.theme==='dark';
    $('themeBtn').replaceChildren(icon(dark?'sun':'moon'));
    $('themeBtn').setAttribute('aria-label',dark?'Use light mode':'Use dark mode');
    select('meta[name="theme-color"]').content=dark?'#090c10':'#f5f8f7';
  };
  syncTheme(); document.addEventListener('themechange',syncTheme);
  const menu=control('menu','Navigation menu','open-menu');
  menu.setAttribute('aria-controls',middle.id);
  const toggle = on => {middle.classList.toggle('open',on);menu.setAttribute('aria-expanded',String(on));menu.replaceChildren(icon(on?'close':'menu'));};
  toggle(false); nav.append(menu);
  menu.onclick=()=>toggle(!middle.classList.contains('open'));
  document.addEventListener('click',e=>{if(middle.classList.contains('open') && !e.composedPath().includes(menu))toggle(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && middle.classList.contains('open')){toggle(false);menu.focus();}});
  const title = select('.hero h1'), sub=select('.hero p');
  title.dataset.i18n='studio.title'; sub.dataset.i18n='studio.desc';
  // The original strings may already have been translated during initChrome.
  const english=title.dataset.en || title.textContent;
  title.dataset.en=english.replace(/QR code$/,'<em>QR code</em>');
  select('.hero .chips').remove();
  const atmosphere = make('canvas','ribbons'); atmosphere.setAttribute('aria-hidden','true');
  select('.hero').prepend(atmosphere);
  drawRibbons(atmosphere);
}

// Two static sheets of light, rendered at the display's pixel density.
function drawRibbons(canvas) {
  function paint() {
    canvas.style.width=document.documentElement.clientWidth+'px';
    const w=canvas.clientWidth, h=canvas.clientHeight, ratio=Math.min(window.devicePixelRatio||1,2);
    if (!w || !h) return;
    canvas.width=Math.round(w*ratio); canvas.height=Math.round(h*ratio);
    const c=canvas.getContext('2d');c.scale(ratio,ratio);
    for (let side=0;side<2;side++) {
      const end=Math.min(w*.46,790);
      const step=w<650?5:6.5;
      for(let row=0;row<49;row++) {
        const z=row/48;
        for(let x=0;x<end;x+=step){
          const u=x/end;
          const v=side?1-u:u;
          const y=h*(.45+.17*Math.sin(6.4*v-.8+z*2.85)+.095*Math.sin(10*v+z*3.7)+.4*(z-.35)+.22*u);
          const opacity=(.09+.56*(1-z)**1.3)*(1-u**1.1)**1.65;
          const a=side?w-x:x;
          c.fillStyle='rgba('+(side?'53,221,192,':'51,233,174,')+opacity+')';
          c.beginPath();c.arc(a,y,.65+(1-u)*.55,0,Math.PI*2);c.fill();
        }
      }
    }
  }
  paint(); new ResizeObserver(paint).observe(document.documentElement);
}

const quick=['url','text','wifi','email','vcard'];
function types() {
  const tabs=$('tabs'), wrap=make('div','content-title');
  const history=make('div','studio-history');
  tabs.before(wrap);
  wrap.append(make('h2','','Content type','studio.content'),history);
  for (const id of ['undo','redo']) {
    const btn=$(id);
    btn.title=btn.textContent; btn.setAttribute('aria-label',btn.textContent);
    btn.removeAttribute('data-i18n'); btn.className='square-action'; btn.replaceChildren(icon(id)); history.append(btn);
  }
  for (const b of [...tabs.children]) {
    const id=b.dataset.type;
    if(id==='upi') { b.setAttribute('aria-label','UPI payment'); b.textContent='UPI'; }
    b.prepend(icon(id));
    b.classList.toggle('extra-type',!quick.includes(id));
    b.addEventListener('click',()=>showExtra(false));
  }
  const more=control('more','More content types','all-types');
  more.append(make('span','','More','studio.more')); tabs.append(more);
  more.onclick=()=>showExtra(!tabs.classList.contains('expanded'));
  tabs.addEventListener('keydown', e => {
    if (e.key==='Escape') { showExtra(false); more.focus(); return; }
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
    const visible = [...tabs.children].filter(b=>b.offsetWidth).sort((a,b)=>a.offsetTop-b.offsetTop || a.offsetLeft-b.offsetLeft);
    const i = visible.indexOf(document.activeElement);
    if (i<0) return;
    e.preventDefault();
    const index = e.key==='Home'?0:e.key==='End'?visible.length-1:(i+(e.key==='ArrowLeft'?-1:1)+visible.length)%visible.length;
    visible[index].focus();
  });
  showExtra(false);
  const dyn=$('dynOn').parentElement;
  const text=dyn.querySelector('span');
  text.dataset.i18n='studio.dynamic';text.dataset.en='Dynamic QR';
  dyn.title='Create an editable short link and track scans. Requires sign-in.';
  $('dynOn').setAttribute('role','switch');
  $('dynOn').setAttribute('aria-description',dyn.title);
  $('dynBox').classList.add('dynamic-toggle');
  $('dynBox').after($('dynInfo'));
}
function showExtra(open) {
  $('tabs').classList.toggle('expanded',open);
  $('all-types').setAttribute('aria-expanded',String(open));
  $('all-types').firstElementChild.replaceWith(icon(open?'close':'more'));
}
export function updateTypes(id) {
  if (!$('all-types')) return;
  const visible=quick.includes(id)?quick:[...quick.slice(0,-1),id];
  for(const b of $('tabs').querySelectorAll('[data-type]')) {
    const index=visible.indexOf(b.dataset.type);
    b.classList.toggle('extra-type',index<0);
    b.style.order=index<0?7:index;
  }
  $('typePanel').classList.toggle('website',id==='url');
  if (id!=='url') $('dynInfo').hidden=true;
}
function design() {
  const inputs=select('.tool > .card:first-child');
  inputs.classList.add('studio-inputs');
  const content=make('section','content-section'), styles=make('section','design-section');
  const heading=select('.panel-title');
  while(inputs.firstElementChild!==heading) content.append(inputs.firstElementChild);
  while(inputs.firstElementChild) styles.append(inputs.firstElementChild);
  inputs.append(content, styles);
  const track=$('templates'), prev=control('left','Previous templates'), next=control('right','Next templates');
  const actions=make('div','paging'); actions.append(prev,next);
  heading.replaceChildren(make('h2','','Templates','studio.styles'),actions);
  function move(dir) {
    const step=track.children[1].offsetLeft-track.children[0].offsetLeft;
    track.scrollBy({left:dir*step*2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  }
  function arrows() {
    prev.disabled=track.scrollLeft<2;next.disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2;
  }
  prev.onclick=()=>move(-1);next.onclick=()=>move(1);
  new ResizeObserver(arrows).observe(track);track.addEventListener('scroll',arrows);arrows();
  const glyphs=['style','logo','frame','kit','print'];
  styles.querySelectorAll(':scope > details').forEach((item,i)=>{
    const summary=item.querySelector('summary');
    const label=make('span','',i===0?'Colors & shapes':summary.textContent,i===0?'studio.design':summary.dataset.i18n);
    if(i && summary.dataset.en)label.dataset.en=summary.dataset.en;
    summary.removeAttribute('data-i18n');summary.replaceChildren(icon(glyphs[i]),label,icon('down'));
    item.open=false;
  });
  const link=make('a','back-preview','View preview','studio.back');link.href='#previewCard';
  styles.append(link);
}
function previewPanel() {
  const card=$('previewCard'), tabs=$('ptabs');
  const top=make('div','preview-heading');
  const title=make('h2','', 'Live preview','studio.live');
  const selectWrap=make('div','select-wrap');
  const picker=make('select','mock-picker');picker.setAttribute('aria-label','Preview style');
  for(const b of tabs.children) picker.add(new Option(b.dataset.p==='qr'?'QR code':b.textContent,b.dataset.p));
  picker.onchange=()=>tabs.querySelector('[data-p="'+picker.value+'"]').click();
  selectWrap.append(picker,icon('down'));tabs.hidden=true;
  const expand=control('expand','Enlarge preview');
  top.append(title,selectWrap,expand);card.prepend(top);
  const lightbox=make('dialog','qr-lightbox'), close=control('close','Close enlarged preview');
  lightbox.setAttribute('aria-label','Enlarged QR preview');document.body.append(lightbox);
  expand.onclick=()=>{
    const original=$('preview').hidden?$('mock'):$('preview');
    const view=original.cloneNode(true);view.removeAttribute('id');
    if(original===$('preview'))view.getContext('2d').drawImage(original,0,0);
    lightbox.replaceChildren(close,view); lightbox.showModal();close.focus();
  };
  close.onclick=()=>lightbox.close();
  lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close();});
  const stage=select('.stage');
  const sample=make('span','example-tag','Sample QR code','studio.sample');sample.id='sample-tag';
  stage.after(sample);
  const row=select('#previewCard > .tools-row'), format=make('div','select-wrap format');
  $('fmt').before(format); format.append($('fmt'),icon('down'));
  labelWithIcon($('download'),'download','Download','act.download');
  labelWithIcon($('copy'),'copy','Copy image','act.copy');
  labelWithIcon($('share'),'url','Copy link','studio.link');
  row.append($('copy'),$('share'));select('.dl').after(row);
  $('status').removeAttribute('data-i18n'); $('status').textContent=''; $('status').setAttribute('role','status');
}
export function updateStatus(have,type) {
  if(!$('sample-tag'))return;
  $('sample-tag').hidden=have;
  for(const id of ['download','copy','share']) $(id).disabled=type==='bulk';
  if(have && $('status').textContent==='Add some content first.') $('status').textContent='';
}
export function setupStudio() {
  header();types();design();previewPanel();
}
