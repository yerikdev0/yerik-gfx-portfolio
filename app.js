let pt=false; const config=window.PORTFOLIO;
const icons={image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="15" cy="9" r="2"/><path d="m3 16 5-5 4 4 3-3 6 6"/>',square:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m12 6 2 4 5 .6-3.5 3.5.8 5-4.3-2.4-4.3 2.4.8-5L5 10.6l5-.6z"/>',banner:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h8M6 14h12"/>',person:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',play:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',roblox:'<path d="m5 2 17 5-5 15L2 17z" fill="currentColor" stroke="none"/><path d="m10 9 5 1-1 5-5-1z" fill="#080f21" stroke="none"/>',discord:'<path d="M7 6 4 7C2 10 2 14 3 17l5 2 1-2m8-11 3 1c2 3 2 7 1 10l-5 2-1-2M7 7c3-1 7-1 10 0M7 16c3 1 7 1 10 0"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/>'};
const svg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>';
const categories=['All','Thumbnails','Game Icons','Banners','GFX','Logos'];let current='All';
const gallery=document.querySelector('#gallery'),filters=document.querySelector('.filters'),dialog=document.querySelector('#lightbox');
function resolution(img,parent){
  const label=document.createElement('span');
  label.className='pixels';
  const measure=()=>{
    if(img.naturalWidth){
      label.textContent=img.naturalWidth+' × '+img.naturalHeight+' px';
      parent.append(label);
    }
  };
  img.addEventListener('load',measure,{once:true});
  if(img.complete)measure();
}
function render(){
  gallery.replaceChildren();
  const selected=config.works.find(w=>w.featured&&w.image);
  for(const work of config.works){
    if(!work.image || (current==='All'?work===selected:work.category!==current))continue;
    const item=document.createElement('article');
    item.className='work reveal';
    const tag=document.createElement('span');
    tag.className='tag';
    tag.textContent=pt&&work.label==='Game Icon'?'Ícone de jogo':work.label;
    const img=new Image();
    img.alt=work.title;
    img.loading='lazy';
    img.src=work.image;
    const button=document.createElement('button');
    button.append(img);
    button.onclick=()=>showWork(work);
    item.append(button,tag);
    resolution(img,item);
    gallery.append(item);
  }
}
for(const category of categories){const b=document.createElement('button');b.textContent=category;
b.hidden=category!=='All'&&!config.works.some(w=>w.category===category&&w.image);
b.classList.toggle('active',category===current);b.setAttribute('aria-pressed',category===current);b.onclick=()=>{current=category;for(const sibling of filters.children){const selected=sibling===b;sibling.classList.toggle('active',selected);sibling.setAttribute('aria-pressed',selected)}render();feature()};filters.append(b)}render();
document.querySelector('#close-preview').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const services=[['image','Roblox Thumbnails','Eye-catching compositions designed for Roblox experiences.'],['square','Game Icons','Bold, readable icons that stand out at small sizes.'],['banner','Discord Banners','Custom visual identities for communities and servers.'],['person','Character GFX','Stylized Roblox character renders and compositions.'],['play','YouTube Thumbnails','Clear, expressive visuals designed for video content.']];
document.querySelector('#service-list').innerHTML=services.map(([icon,title,desc])=>'<article class="service">'+svg(icon)+'<h3>'+title+'</h3><p>'+desc+'</p></article>').join('');
for(const [name,key] of [['roblox','roblox'],['discord','discord']]){const url=config.socialLinks[name];const el=document.createElement(url?'a':'span');el.innerHTML=svg(key);el.setAttribute('aria-label',name+(url?'':' — coming soon'));el.title=name+(url?'':' — coming soon');if(url){el.href=url;el.target='_blank';el.rel='noopener noreferrer'}document.querySelector('#socials').append(el)}
if(config.discordUrl){const link=document.querySelector('#discord');link.href=config.discordUrl;link.target='_blank';link.rel='noopener noreferrer';link.removeAttribute('aria-disabled');document.querySelector('#contact-note').hidden=true}
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)};const links=[...nav.querySelectorAll('a')];links.forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');links.forEach(a=>a.classList.toggle('active',a===link))}));
const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){links.forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))}},{rootMargin:'-100px 0px -55% 0px'});document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));

const $=s=>document.querySelector(s);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const featured=$('#featured'),sound=$('#sound'),lang=$('#lang'),quick=$('#quick');
quick.href=config.discordUrl;
quick.innerHTML=svg('discord');
function showWork(w){
  const img=$('#preview-image');
  img.src=w.image; img.alt=w.title;
  $('#preview-caption').textContent=w.title+' — '+((pt?w.pt:w.description)||w.label);
  dialog.showModal();
}
$('#full').onclick=async()=>{
  const img=$('#preview-image');
  try{await img.requestFullscreen()}catch{window.open(img.src,'_blank','noopener')}
};
function feature(){
  featured.replaceChildren();
  const w=config.works.find(w=>w.featured&&w.image);
  featured.hidden=!w||current!=='All';
  if(featured.hidden)return;
  featured.innerHTML='<button class="cover"><img loading="lazy" width="1280" height="720"></button><div><strong class="kicker"></strong><h3></h3><p></p><button class="btn primary"></button></div>';
  const img=featured.querySelector('img');
  img.src=w.image;img.alt=w.title;
  resolution(img,img.parentElement);
  featured.querySelector('strong').textContent=pt?'EM DESTAQUE':'FEATURED WORK';
  featured.querySelector('h3').textContent=w.title;
  featured.querySelector('p').textContent=(pt?w.pt:w.description)||w.label;
  featured.querySelector('.btn').textContent=pt?'Ampliar arte':'View artwork';
  featured.querySelectorAll('button').forEach(b=>b.onclick=()=>showWork(w));
}
const translations=[
 ['nav a',['Início','Trabalhos','Sobre','Serviços','Contato']],
 ['.eyebrow',["EI, SOU O YERIK"]],['h1',['DESIGNER<br>GRÁFICO E<br><span>ARTISTA GFX.</span>']],
 ['.lead',['Crio artes de impacto para experiências no Roblox.']],
 ['.buttons a',['Ver trabalhos','Contato']],
 ['.section-top h2',['MEUS <span>TRABALHOS</span> /']],['.section-top p',['Seleção de artes · Portfólio em construção']],
 ['.filters button',['Tudo','Thumbnails','Ícones de jogo','Banners','GFX','Logos']],
 ['#about .kicker',['QUEM CRIA AS ARTES','FERRAMENTA']],['#about h2',['SOBRE <span>MIM</span> /']],
 ['.body-copy',['Oi! Sou yErik, designer gráfico e artista GFX. Crio artes para experiências no Roblox e estou sempre aprendendo novas técnicas e explorando outros estilos.']],
 ['#services .kicker',['O QUE EU FAÇO']],['#services h2',['MEUS <span>SERVIÇOS</span> /']],
 ['.service h3',['Thumbnails para Roblox','Ícones de jogo','Banners para Discord','GFX de personagens','Thumbnails para YouTube']],
 ['.service p',['Cenas que destacam a ação do jogo.','Ícones fáceis de reconhecer mesmo em telas pequenas.','Artes personalizadas para servidores e comunidades.','Composições estilizadas com personagens do Roblox.','Artes expressivas para destacar seus vídeos.']],
 ['#contact .kicker',['TEM UM PROJETO EM MENTE?','FORMAS DE PAGAMENTO']],['#contact h2',['VAMOS CRIAR<br><span>JUNTOS?</span>']],
 ['#discord',['Chamar no Discord']],['footer>span:first-of-type',['Design gráfico e GFX para Roblox']],['#full',['Tela cheia']]
].flatMap(([sel,list])=>Array.from(document.querySelectorAll(sel),(el,i)=>[el,el.innerHTML,list[i]]));
function localize(){
  document.documentElement.lang=pt?'pt-BR':'en';
  for(const [el,en,br] of translations)el.innerHTML=pt?br:en;
  lang.textContent=pt?'EN':'PT';
  lang.title=pt?'English':'Português';
  menu.setAttribute('aria-label',pt?'Menu':'Toggle menu');
  $('#close-preview').setAttribute('aria-label',pt?'Fechar':'Close preview');
  $('#status').textContent=config.commissions===true?(pt?'Encomendas abertas':'Open for commissions'):config.commissions===false?(pt?'Encomendas fechadas':'Commissions closed'):(pt?'Consulte a disponibilidade pelo Discord.':'Ask about availability on Discord.');
  render();feature();audioLabel();
}
let ctx,enabled=false;
function audioLabel(){
 sound.title=pt?(enabled?'Desligar som':'Ligar som'):(enabled?'Mute sounds':'Enable sounds');
 sound.setAttribute('aria-label',sound.title);
 sound.setAttribute('aria-pressed',enabled);
 sound.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9H7L12 5V19L7 15H3Z"/><path d="'+(enabled?'M16 8Q20 12 16 16M19 5Q26 12 19 19':'M16 9L22 15M22 9L16 15')+'"/></svg>';
}
sound.onclick=()=>{
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio){sound.disabled=true;return}
 ctx??=new Audio();ctx.resume();enabled=!enabled;audioLabel();
};
document.addEventListener('click',e=>{
 if(!enabled||!e.target.closest('button,a'))return;
 const osc=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
 const cues=[
  ['#sound',390,780,.14],['.logo',520,1040,.18],['.filters',730,510,.075],
  ['#close-preview',420,210,.12],['#full',480,920,.15],
  ['.cover,.work,#featured',320,640,.14],['.menu',520,350,.08],
  ['#lang',620,830,.1],['nav',440,550,.075],['a',390,530,.1]
 ];
 const [,start,end,duration]=cues.find(([selector])=>e.target.closest(selector))||['',480,320,.08];
 osc.frequency.setValueAtTime(start,now);
 osc.frequency.exponentialRampToValueAtTime(end,now+duration);
 gain.gain.setValueAtTime(0,now);
 gain.gain.linearRampToValueAtTime(.034,now+.006);
 gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
 osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(now+duration+.01);
});
try{pt=localStorage.getItem('yerik-lang')==='pt'}catch{}
lang.onclick=()=>{pt=!pt;localize();try{localStorage.setItem('yerik-lang',pt?'pt':'en')}catch{}};
localize();
const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return;
 if(!reduced.matches)target.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:470,easing:'ease-out'});
 reveal.unobserve(target);
}));
document.querySelectorAll('.section,.contact,.service').forEach(el=>reveal.observe(el));
let frame;
function scrollEffects(){
 frame=0;
 $('#progress').style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+')';
 $('.grid-bg').style.translate=reduced.matches?'none':'0 '+Math.min(scrollY*.12,70)+'px';
 quick.hidden=$('#contact').getBoundingClientRect().top<innerHeight*.83;
}
addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(scrollEffects)},{passive:true});
scrollEffects();
document.addEventListener('pointermove',e=>{
 const card=e.target.closest('.cover,.work:has(img)');
 if(!card||e.pointerType!=='mouse'||reduced.matches)return;
 const r=card.getBoundingClientRect();
 card.style.transform='perspective(850px) rotateX('+(0.5-(e.clientY-r.top)/r.height)*8+'deg) rotateY('+((e.clientX-r.left)/r.width-.5)*9+'deg)';
 card.onpointerleave=()=>card.style.transform='';
});

// Mirror the configured availability below the hero actions in either language.
const availability = $('#status');
const badge = document.createElement('a');
badge.className = 'availability';
badge.href = '#contact';
$('.hero-copy').append(badge);
function updateBadge() {
  badge.textContent = availability.textContent;
  for (const el of [badge, availability]) {
    el.dataset.state = config.commissions === true ? 'open' : config.commissions === false ? 'closed' : 'ask';
  }
}
new MutationObserver(updateBadge).observe(availability, {childList:true});
updateBadge();

// Decorative layers use CSS transforms only. No per-frame JS.
const sky = $('.night');
for (let i=0; i<46; i++) {
  const spark = document.createElement('i');
  spark.className = i<6 ? 'meteor' : i%5===0 ? 'glint' : 'dust';
  spark.style.cssText = '--x:'+((i*37+8)%99)+'%;--y:'+((i*61+3)%98)+'%;--delay:-'+(i*2.37%14)+'s;--speed:'+(8+i%9)+'s';
  sky.append(spark);
}
document.addEventListener('visibilitychange',()=>sky.classList.toggle('rest',document.hidden));

const crown=$('header .logo svg');
document.querySelectorAll('a.logo').forEach(logo=>logo.addEventListener('click',()=>{
  if(!reduced.matches)crown.animate([
    {transform:'rotate(-17deg)'},{transform:'translateY(-7px) rotate(12deg) scale(1.22)'},
    {transform:'rotate(-26deg)'},{transform:'rotate(-17deg)'}
  ],{duration:610,easing:'ease-out'});
}));
for(const id of ['about','services','contact']){
  const split=document.createElement('div');
  split.className='slash-line';
  split.setAttribute('aria-hidden','true');
  document.getElementById(id).before(split);
}
for(let i=0;i<5;i++){
  const star=document.createElement('div');
  star.className='orbit-star';
  star.style.cssText='left:'+ [5,89,12,94,55][i]+'%;top:'+ [24,11,74,64,87][i]+'%;animation-delay:-'+i*3.7+'s';
  star.innerHTML='<div>'+Array.from({length:7},(_,j)=>'<b style="transform:translateZ('+j+'px)"></b>').join('')+'</div>';
  sky.append(star);
}

