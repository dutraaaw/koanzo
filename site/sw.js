// Deixa o Koanzo abrir sem internet. Com internet, busca sempre a versão nova; sem ela (ou se demorar), usa a última guardada.
// Só mude VERSAO se precisar jogar fora tudo o que está guardado nos aparelhos.
const VERSAO='koanzo-2',ESPERA=2500;
const BASE=['./','feed/','cards.json','medir.js','conta.js','app.js','manifest.webmanifest','icone.svg','icone-192.png'];
const url=u=>new URL(u,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(BASE.map(u=>new Request(url(u),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('koanzo-')&&k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));

const guardar=async(req,r)=>{if(r.ok||r.type==='opaque')await (await caches.open(VERSAO)).put(req,r)};
// Rede primeiro
const novo=async(e,chave)=>{
  const guardado=()=>caches.match(chave,{ignoreVary:true});
  // no-cache: confere com o servidor. Sem isso, o navegador podia repetir uma versão de até 10 minutos atrás
  const rede=fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{
    if(r.redirected&&e.request.mode==='navigate')return Response.redirect(r.url);
    e.waitUntil(guardar(chave,r.clone()));return r});
  e.waitUntil(rede.catch(()=>{}));
  const lento=new Promise(ok=>setTimeout(ok,ESPERA)).then(guardado);
  try{return await Promise.race([rede,lento.then(r=>r||rede)])}
  catch(erro){const r=await guardado()||(e.request.mode==='navigate'&&await caches.match(url('feed/')));if(r)return r;throw erro}
};
// Letras do site: guardadas uma vez
const fixo=async e=>{const r=await caches.match(e.request);if(r)return r;const n=await fetch(e.request);e.waitUntil(guardar(e.request,n.clone()));return n};
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')return e.respondWith(fixo(e));
  if(u.href.startsWith(self.registration.scope))e.respondWith(novo(e,u.origin+u.pathname));
});
