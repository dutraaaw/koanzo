// Koanzo na tela inicial do celular: abre sem internet e mostra como instalar.
{
const BASE=new URL('.',document.currentScript.src).href,root=document.documentElement,ua=navigator.userAgent;
const count=(n,d)=>window.koanzoMedir?.send(n,d);
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register(BASE+'sw.js',{updateViaCache:'none'}).catch(console.error));

// A barra do celular acompanha o modo claro ou escuro
const bar=document.createElement('meta');bar.name='theme-color';document.head.append(bar);
const tint=()=>bar.content=getComputedStyle(root).getPropertyValue('--bg').trim();
new MutationObserver(tint).observe(root,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',tint);tint();

const dentro=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const ios=/iPhone|iPad|iPod/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1),android=/Android/.test(ua);
const outro=/Instagram|FBAN|FBAV|TikTok|musical_ly|BytedanceWebview|; wv\)/.test(ua); // navegador de dentro de outro aplicativo
let pedir;
const mostra=v=>root.classList.toggle('da-para-instalar',v);
mostra(!dentro&&(ios||android));
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pedir=e;mostra(!dentro)});
addEventListener('appinstalled',()=>{pedir=null;mostra(false);fechar();count('app_instalado')});
if(dentro)addEventListener('load',()=>count('app_aberto'));

const passos=outro?['Toque em <b>⋯</b> ou <b>⋮</b>, no canto da tela.',`Escolha abrir no navegador${ios?' (Safari)':' (Chrome)'}.`,'No Koanzo, toque de novo em <b>Colocar na tela inicial</b>.']
  :ios?['Toque em <b>Compartilhar</b>, o quadrado com a seta para cima. Se ele não aparecer, toque antes em <b>⋯</b>.','Role a lista e toque em <b>Adicionar à Tela de Início</b>.','Toque em <b>Adicionar</b>.']
  :['Toque em <b>⋮</b>, no canto do navegador.','Escolha <b>Adicionar à tela inicial</b> ou <b>Instalar app</b>.','Confirme.'];
document.head.insertAdjacentHTML('beforeend',`<style>
html:not(.da-para-instalar) [data-app]{display:none!important}
.pause [data-app],.pause [data-a=segue]{align-self:flex-start}
#app{width:min(440px,calc(100% - 32px));height:fit-content;max-height:calc(100% - 32px);margin:auto;padding:0;border:0;border-radius:12px;background:var(--bg);color:var(--ink)}
#app::backdrop{background:#0008}
#app>div{max-width:none;margin:0;padding:26px 24px 20px}
#app h2{margin:0 0 6px;font:500 26px/1.15 Outfit,Figtree,system-ui,sans-serif}
#app p{margin:0;font-size:16px;line-height:1.45;color:var(--dim)}
#app ol{margin:18px 0;padding-left:22px;font-size:17px;line-height:1.45}#app li{padding:5px 0 5px 4px;border:0}
#app button{width:100%;min-height:50px;margin-top:18px;border:0;border-radius:6px;background:var(--ink);color:var(--bg);font:500 16px/1 Figtree,system-ui,sans-serif;cursor:pointer}
#faixa{flex:none;background:#14432c;color:#eaf6ef;font:500 15px/1.3 Figtree,system-ui,sans-serif}
#faixa>div{max-width:640px;margin:auto;padding:8px 6px 8px 24px;display:flex;align-items:center;gap:10px}
#faixa img{width:36px;height:36px;flex:none;border-radius:8px;outline:1px solid #ffffff2e}
@media(max-width:400px){#faixa img{display:none}}
#faixa p{flex:1;margin:0;text-wrap:balance}
#faixa button{flex:none;min-height:44px;border:0;cursor:pointer;font:600 15px/1 Figtree,system-ui,sans-serif}
#faixa [data-app]{padding:0 14px;border-radius:6px;background:#00a76c;color:#06261a}
#faixa [data-fechar]{width:44px;margin-left:-6px;padding:0;background:none;color:#eaf6ef}
#faixa button:focus-visible{outline:2px solid #eaf6ef;outline-offset:2px}
</style>`);
// Convite logo na chegada, só no celular e fora do app. Quem fecha só volta a ver depois de 7 dias
const VISTO='koanzo-faixa',ler=()=>{try{return +localStorage.getItem(VISTO)||0}catch{return 0}};
const fechar=()=>{document.getElementById('faixa')?.remove();try{localStorage.setItem(VISTO,Date.now())}catch{}dispatchEvent(new Event('koanzo-faixa-saiu'))};
if(!dentro&&(ios||android)&&Date.now()-ler()>6048e5){
  document.body.insertAdjacentHTML('afterbegin',`<aside id="faixa" aria-label="Koanzo no celular"><div><img src="${BASE}icone-192.png" alt="" width="40" height="40"><p>O Koanzo funciona melhor no app</p><button data-app>Criar ícone</button><button data-fechar aria-label="Fechar">✕</button></div></aside>`);
  document.querySelector('#faixa [data-fechar]').onclick=fechar;
}
const janela=()=>{
  let d=document.getElementById('app');
  if(!d){document.body.insertAdjacentHTML('beforeend',`<dialog id="app" aria-labelledby="apt"><div><h2 id="apt">Koanzo na tela inicial</h2><p>Abre em tela cheia, até sem internet.</p><ol>${passos.map(p=>`<li>${p}</li>`).join('')}</ol>${ios?'<p>No iPhone, os cards salvos aqui só aparecem lá se você entrar na sua conta.</p>':''}<button>Entendi</button></div></dialog>`);
    d=document.getElementById('app');d.addEventListener('keydown',e=>e.stopPropagation());d.onclick=e=>{if(e.target===d||e.target.tagName==='BUTTON')d.close()};d.addEventListener('close',()=>{if(!outro)fechar()})}
  d.showModal();
};
document.addEventListener('click',async e=>{
  if(!e.target.closest('[data-app]'))return;
  count('app_convite');
  if(!pedir)return janela();
  const p=pedir;pedir=null;p.prompt();
  if((await p.userChoice).outcome==='accepted')mostra(false);
  fechar();
});
}
