// Koanzo na tela inicial do celular: abre sem internet e mostra como instalar.
{
const BASE=new URL('.',document.currentScript.src).href,root=document.documentElement,ua=navigator.userAgent;
const count=(n,d)=>window.koanzoMedir?.send(n,d);
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register(BASE+'sw.js').catch(console.error));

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
addEventListener('appinstalled',()=>{pedir=null;mostra(false);count('app_instalado')});
if(dentro)addEventListener('load',()=>count('app_aberto'));

const passos=outro?['Toque em <b>⋯</b> ou <b>⋮</b>, no canto da tela.',`Escolha abrir no navegador${ios?' (Safari)':' (Chrome)'}.`,'No Koanzo, toque de novo em <b>Colocar na tela inicial</b>.']
  :ios?['Toque em <b>Compartilhar</b>, o quadrado com a seta para cima. Se ele não aparecer, toque antes em <b>⋯</b>.','Role a lista e toque em <b>Adicionar à Tela de Início</b>.','Toque em <b>Adicionar</b>.']
  :['Toque em <b>⋮</b>, no canto do navegador.','Escolha <b>Adicionar à tela inicial</b> ou <b>Instalar app</b>.','Confirme.'];
document.head.insertAdjacentHTML('beforeend',`<style>
html:not(.da-para-instalar) [data-app]{display:none!important}
.pause [data-app]{align-self:flex-start}
#app{width:min(440px,calc(100% - 32px));height:fit-content;max-height:calc(100% - 32px);margin:auto;padding:0;border:0;border-radius:12px;background:var(--bg);color:var(--ink)}
#app::backdrop{background:#0008}
#app>div{max-width:none;margin:0;padding:26px 24px 20px}
#app h2{margin:0 0 6px;font:500 26px/1.15 Outfit,Figtree,system-ui,sans-serif}
#app p{margin:0;font-size:16px;line-height:1.45;color:var(--dim)}
#app ol{margin:18px 0;padding-left:22px;font-size:17px;line-height:1.45}#app li{padding:5px 0 5px 4px;border:0}
#app button{width:100%;min-height:50px;margin-top:18px;border:0;border-radius:6px;background:var(--ink);color:var(--bg);font:500 16px/1 Figtree,system-ui,sans-serif;cursor:pointer}
</style>`);
const janela=()=>{
  let d=document.getElementById('app');
  if(!d){document.body.insertAdjacentHTML('beforeend',`<dialog id="app" aria-labelledby="apt"><div><h2 id="apt">Koanzo na tela inicial</h2><p>Abre em tela cheia, até sem internet.</p><ol>${passos.map(p=>`<li>${p}</li>`).join('')}</ol>${ios?'<p>No iPhone, os cards salvos aqui só aparecem lá se você entrar na sua conta.</p>':''}<button>Entendi</button></div></dialog>`);
    d=document.getElementById('app');d.addEventListener('keydown',e=>e.stopPropagation());d.onclick=e=>{if(e.target===d||e.target.tagName==='BUTTON')d.close()}}
  d.showModal();
};
document.addEventListener('click',async e=>{
  if(!e.target.closest('[data-app]'))return;
  count('app_convite');
  if(!pedir)return janela();
  const p=pedir;pedir=null;p.prompt();
  if((await p.userChoice).outcome==='accepted')mostra(false);
});
}
