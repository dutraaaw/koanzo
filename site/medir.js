// Estatísticas do Koanzo. Nada é carregado do Google antes de a pessoa aceitar.
{
const ID='G-HJ0QT2MB54',KEY='koanzo-medir',BASE=new URL('.',document.currentScript.src).href;
const get=()=>{try{return localStorage.getItem(KEY)}catch{return null}},set=v=>{try{localStorage.setItem(KEY,v)}catch{}};
let on=false;
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
const send=(name,data)=>{if(on)gtag('event',name,data||{})};
const start=()=>{
  if(on)return;on=true;window['ga-disable-'+ID]=false;
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
  gtag('js',new Date());
  gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s);
};
const stop=()=>{
  on=false;window['ga-disable-'+ID]=true;
  const d=location.hostname.split('.');
  for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(!n.startsWith('_ga'))continue;
    document.cookie=n+'=;max-age=0;path=/';for(let i=0;i<d.length-1;i++)document.cookie=n+'=;max-age=0;path=/;domain=.'+d.slice(i).join('.')}
};
const choose=v=>{set(v);v==='sim'?start():stop();document.getElementById('medir')?.remove();dispatchEvent(new CustomEvent('medir',{detail:v}))};
window.koanzoMedir={get,choose,send};

const ask=()=>{
  const b=document.createElement('section');b.id='medir';b.setAttribute('aria-label','Permissão para estatísticas');
  b.innerHTML=`<style>#medir{margin-top:auto;position:sticky;bottom:0;z-index:5;flex:none;background:var(--bg);border-top:1px solid var(--line);font:400 15px/1.45 Figtree,system-ui,sans-serif;color:var(--ink)}
#medir>div{max-width:640px;margin:auto;padding:12px 24px;display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center}
#medir p{flex:1 1 260px;margin:0}#medir a{color:inherit;text-underline-offset:3px}
#medir span{display:flex;gap:10px}
#medir button{min-height:44px;padding:0 18px;border:1px solid var(--ink);border-radius:6px;background:none;color:var(--ink);font:500 15px/1 Figtree,system-ui,sans-serif;cursor:pointer}</style>
<div><p>Podemos contar o que é lido aqui, para melhorar o Koanzo? Sem anúncios. <a href="${BASE}privacidade/">Saiba mais</a></p><span><button data-m="nao">Não</button><button data-m="sim">Pode</button></span></div>`;
  b.onclick=e=>{const v=e.target.dataset?.m;if(v)choose(v)};
  document.body.append(b);
};

// O que é contado no feed
const feed=document.getElementById('feed');
if(feed){
  const info=a=>({card_id:a.dataset.id,tema:a.dataset.tema||'',formato:a.querySelector('.car')?'carrossel':'inteiro'});
  const wait=new Map,seen=new WeakSet,ended=new WeakSet;
  const eye=new IntersectionObserver(es=>{for(const e of es){const a=e.target;
    if(e.isIntersecting&&!seen.has(a)&&!wait.has(a))wait.set(a,setTimeout(()=>{wait.delete(a);seen.add(a);eye.unobserve(a);a.dataset.id?send('card_visto',info(a)):send('pausa_vista')},1500));
    else if(!e.isIntersecting&&wait.has(a)){clearTimeout(wait.get(a));wait.delete(a)}}},{root:feed,threshold:.6});
  const watch=n=>{if(n.nodeName!=='ARTICLE')return;if(n.dataset.id)n.dataset.tema=n.querySelector('.cat')?.textContent||'';eye.observe(n)};
  feed.querySelectorAll('article').forEach(watch);
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(watch))).observe(feed,{childList:true});
  feed.addEventListener('scroll',e=>{const c=e.target;if(!c.classList?.contains('car')||ended.has(c))return;
    if(c.scrollLeft+c.clientWidth*1.4>c.scrollWidth){ended.add(c);send('carrossel_fim',info(c.closest('article')))}},{capture:true,passive:true});
  let last='';
  document.addEventListener('click',e=>{
    const b=e.target.closest('button,a');if(!b)return;
    const a=b.dataset.a,id=b.closest('[data-id]')?.dataset.id;
    if(a==='like'||a==='save')setTimeout(()=>{if(b.getAttribute('aria-pressed')==='true')send(a==='like'?'curtir':'salvar',{card_id:id})}); // espera o feed marcar o botão
    else if(a==='share'){last=id;send('abrir_compartilhar',{card_id:id})}
    else if(b.id==='sh1'||b.id==='sh2'||b.id==='sh3')send('share',{method:{sh1:'baixar',sh2:'whatsapp',sh3:'copiar'}[b.id],content_type:'card',item_id:last});
  });
  document.getElementById('themes')?.addEventListener('submit',e=>{for(const i of e.target.querySelectorAll('input:checked'))send('tema_escolhido',{tema:i.value})});
}else document.getElementById('other')?.addEventListener('click',()=>send('conta_outra'));

const v=get();
if(v==='sim')start();else if(v!=='nao'&&!document.documentElement.hasAttribute('data-sem-aviso'))addEventListener('DOMContentLoaded',()=>{
  // Um aviso por vez: se a faixa do app estiver na tela, a pergunta espera ela sair (no máximo 20 segundos)
  const f=document.getElementById('faixa');if(!f)return ask();
  let t;const vez=()=>{clearTimeout(t);removeEventListener('koanzo-faixa-saiu',vez);f.remove();if(!get()&&!document.getElementById('medir'))ask()};
  const espera=()=>t=setTimeout(()=>document.querySelector('dialog[open]')?espera():vez(),20000);
  addEventListener('koanzo-faixa-saiu',vez);espera();
});
}
