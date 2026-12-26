// Conta do Koanzo: entrar com Google ou e-mail e levar salvos, curtidos e temas para qualquer aparelho.
// O Firebase só é carregado quando a pessoa abre a conta ou já entrou antes.
const V='https://www.gstatic.com/firebasejs/13.2.0/';
const CONFIG={apiKey:'AIzaSyBgLXStH1LmHLwePeunKk0QWLTWuOc4ooY',authDomain:'koanzo.firebaseapp.com',projectId:'koanzo',storageBucket:'koanzo.firebasestorage.app',messagingSenderId:'190721769764',appId:'1:190721769764:web:e939bb451a591a82f5b3b1'};
const $=i=>document.getElementById(i),mem={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}};
const count=(n,d)=>window.koanzoMedir?.send(n,d);

document.body.insertAdjacentHTML('beforeend',`<style>
#conta{border:0;padding:0;width:min(440px,100%);max-height:100%;margin:auto;background:var(--bg);color:var(--ink);border-radius:12px}
#conta::backdrop{background:#0008}
#conta>div{padding:10px 24px 28px}
#conta h2{font:500 28px/1.15 Outfit,Figtree,system-ui,sans-serif;margin:8px 0 6px}
#conta p{margin:0 0 14px;font-size:16px;line-height:1.45;color:var(--dim)}
#conta label{display:block;margin:12px 0 4px;font-size:15px}
#conta input{width:100%;height:48px;padding:0 12px;border:1px solid var(--dim);border-radius:6px;background:var(--bg);color:var(--ink);font:400 16px Figtree,system-ui,sans-serif}
#conta .b{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:50px;margin-top:14px;border:1px solid var(--ink);border-radius:6px;color:var(--ink);font-size:16px}
#conta .b.on{background:var(--ink);color:var(--bg)}
#conta .b:disabled{opacity:.5;cursor:default}
#conta .t{min-height:44px;margin-right:20px;color:var(--ink);text-decoration:underline;text-underline-offset:4px}
#conta .or{margin:18px 0 0;text-align:center;font-size:15px}
#conta .red{color:#b3261e;border-color:#b3261e}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) #conta .red{color:#ff9d94;border-color:#ff9d94}}:root[data-theme=dark] #conta .red{color:#ff9d94;border-color:#ff9d94}
#cmsg{min-height:22px;margin:12px 0 0!important;color:var(--ink)!important}
#cmail{overflow-wrap:anywhere;color:var(--ink)!important}
#convite{position:fixed;left:50%;top:62px;z-index:6;transform:translateX(-50%);width:min(560px,calc(100% - 32px));display:flex;align-items:center;gap:6px 16px;padding:12px 10px 12px 18px;border-radius:10px;background:var(--ink);color:var(--bg);font-size:16px;line-height:1.35}
#convite p{flex:1;margin:0}#convite button{color:inherit;flex:none;min-width:44px}#convite .go2{text-decoration:underline;text-underline-offset:4px}
</style>
<dialog id="conta" aria-labelledby="ctit"><div>
<div class="top"><span></span><button id="cx">Fechar</button></div>
<section id="cout">
<h2 id="ctit">Crie sua conta</h2><p id="csub">Seus cards salvos e temas vão com você para qualquer aparelho. É grátis.</p>
<button class="b" id="cgoogle"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M47 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.9c-.6 3-2.2 5.5-4.8 7.2l7.7 6C44.4 38 47 31.8 47 24.5z"/><path fill="#FBBC05" d="M10.5 28.6a14.500 14.500 0 0 1 0-9.200l-8-6.200a24 24 0 0 0 0 21.600l8-6.200z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.400-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z"/></svg>Continuar com Google</button>
<p class="or">ou use seu e-mail</p>
<form id="cform"><label for="ce">E-mail</label><input id="ce" type="email" autocomplete="email" required><label for="cp">Senha</label><input id="cp" type="password" minlength="8" autocomplete="new-password" required><button class="b on" id="cok">Criar conta</button></form>
<p style="margin-top:14px" id="clegal">Para quem tem 13 anos ou mais. Ao criar a conta, você aceita como cuidamos dos seus dados: <a href="../privacidade/" target="_blank">Privacidade</a>.</p>
<button class="t" id="cswap">Já tenho conta</button><button class="t" id="cforgot" hidden>Esqueci a senha</button>
</section>
<section id="cin" hidden>
<h2>Sua conta</h2><p id="cmail"></p><p id="csync"></p>
<button class="b" id="cbye">Sair</button><button class="t" id="cdel" style="margin-top:14px">Excluir minha conta</button>
<form id="cdelf" hidden><p style="margin-top:14px">Isso apaga sua conta, seus salvos, curtidos e temas. Não dá para desfazer.</p><div id="cdelp"><label for="cdp">Confirme sua senha</label><input id="cdp" type="password" autocomplete="current-password"></div><button class="b red" id="cdelok">Excluir para sempre</button></form>
</section>
<p id="cmsg" role="status"></p>
</div></dialog>`);
// O botão fica no topo, ao lado do modo claro e escuro
$('mode').insertAdjacentHTML('beforebegin','<button id="eu" aria-label="Entrar ou criar conta"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.2" r="4"/><path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/></svg></button>');

const say=t=>$('cmsg').textContent=t||'';
const ERR={'auth/email-already-in-use':'Esse e-mail já tem conta. Toque em "Já tenho conta".','auth/invalid-credential':'E-mail ou senha não conferem.','auth/wrong-password':'E-mail ou senha não conferem.','auth/user-not-found':'E-mail ou senha não conferem.','auth/invalid-email':'Confira o e-mail.','auth/weak-password':'Use uma senha com pelo menos 8 caracteres.','auth/popup-blocked':'O navegador bloqueou a janela do Google. Libere e tente de novo, ou use seu e-mail.','auth/popup-closed-by-user':'','auth/cancelled-popup-request':'','auth/user-cancelled':'','auth/network-request-failed':'Sem conexão. Tente de novo.','auth/too-many-requests':'Muitas tentativas. Espere alguns minutos.','auth/unauthorized-domain':'Este endereço ainda não foi liberado para login.','auth/user-mismatch':'Escolha a mesma conta com que você entrou.','auth/operation-not-allowed':'Esse tipo de login ainda não está ligado.'};
const fail=e=>{console.error(e);if(/network-request-failed|internal-error|unauthorized-domain|operation-not-|web-storage|quota|app-deleted|invalid-api-key/.test(e?.code||''))falhou();say(e?.code in ERR?ERR[e.code]:'Não deu certo agora. Tente de novo em instantes.')};
const busy=async(b,f)=>{b.disabled=true;say('');try{await f()}catch(e){fail(e)}finally{b.disabled=false}};

let fb,user=null,creating=true,timer,writing=Promise.resolve(),applying=false;
const ready=new Promise(r=>window.koanzoFeed?r():addEventListener('koanzo-pronto',()=>r(),{once:true}));
// Avisa o feed quando o login está fora do ar, para ninguém ficar preso do lado de fora
const falhou=()=>dispatchEvent(new Event('koanzo-login-falhou'));
const load=()=>fb||(fb=Promise.all(['app','auth','firestore'].map(m=>import(V+`firebase-${m}.js`))).then(([A,U,F])=>{
  const app=A.initializeApp(CONFIG),auth=U.getAuth(app);auth.languageCode='pt-BR';
  const x={A,U,F,auth,db:F.getFirestore(app)};
  U.onAuthStateChanged(auth,u=>enter(x,u).catch(fail));
  return x;
}).catch(e=>{fb=null;throw e}));

// Sincronização: no primeiro login junta o que está no aparelho com o que está na conta
const doc=x=>x.F.doc(x.db,'usuarios',user.uid);
const push=async x=>{const d=koanzoFeed.data();await x.F.setDoc(doc(x),{...d,atualizado:x.F.serverTimestamp()});mem.set('koanzo-pendente',null)};
const apply=d=>{applying=true;try{koanzoFeed.apply(d)}finally{applying=false}};
const enter=async(x,u)=>{
  user=u;show();if(!u)return;
  dispatchEvent(new Event('koanzo-entrou'));
  await ready;$('csync').textContent='Sincronizando...';
  const s=await x.F.getDoc(doc(x)),far=s.exists()?s.data():null,here=koanzoFeed.data(),was=mem.get('koanzo-conta'),late=mem.get('koanzo-pendente');
  if(user!==u)return;
  const join=(a,b)=>[...new Set([...(a||[]),...(b||[])])];
  if(far&&(was===u.uid?!late:!!was))apply(far);
  else{if(far)apply({salvos:join(far.salvos,here.salvos),curtidos:join(far.curtidos,here.curtidos),temas:here.temas.length?here.temas:far.temas});await push(x)}
  mem.set('koanzo-conta',u.uid);$('csync').textContent='Salvos, curtidos e temas guardados na sua conta.';
};
const flush=()=>{clearTimeout(timer);timer=0;return writing=writing.then(async()=>{if(!user||!mem.get('koanzo-pendente'))return;await push(await load())}).catch(e=>{console.error(e);$('csync').textContent='Sem conexão. Vamos guardar quando ela voltar.'})};
addEventListener('koanzo-mudou',()=>{if(applying)return;if(mem.get('koanzo-conta'))mem.set('koanzo-pendente','1');if(user){clearTimeout(timer);timer=setTimeout(flush,1500)}});
addEventListener('online',()=>user&&flush());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)flush()});

const show=()=>{
  $('cout').hidden=!!user;$('cin').hidden=!user;$('cdelf').hidden=true;
  $('eu').setAttribute('aria-label',user?'Sua conta':'Entrar ou criar conta');$('eu').classList.toggle('ok',!!user);
  if(user){$('cmail').textContent=user.email||'';$('cdelp').hidden=!user.providerData.some(p=>p.providerId==='password');$('convite')?.remove()}
};
const swap=c=>{creating=c;$('ctit').textContent=c?'Crie sua conta':'Que bom te ver de novo';$('csub').hidden=!c;$('cok').textContent=c?'Criar conta':'Entrar';$('cp').autocomplete=c?'new-password':'current-password';c?$('cp').minLength=8:$('cp').removeAttribute('minlength');$('cswap').textContent=c?'Já tenho conta':'Criar uma conta';$('cforgot').hidden=c;$('clegal').hidden=!c;say('')};
const open=()=>{say('');$('saved').open&&$('saved').close();$('conta').showModal();$('cgoogle').disabled=true;load().then(()=>$('cgoogle').disabled=false,e=>{console.error(e);falhou();say('Não foi possível abrir o login. Confira a internet ou o bloqueador de anúncios.')})};
const done=(method,novo)=>{count(novo?'sign_up':'login',{method});$('cform').reset();say(novo?'Conta criada. Mandamos um e-mail para você confirmar o endereço.':'')};

$('eu').onclick=open;$('cx').onclick=()=>$('conta').close();
$('conta').onclick=e=>{if(e.target===$('conta'))$('conta').close()};
$('cswap').onclick=()=>swap(!creating);
$('cgoogle').onclick=()=>busy($('cgoogle'),async()=>{const x=await load(),r=await x.U.signInWithPopup(x.auth,new x.U.GoogleAuthProvider);const novo=x.U.getAdditionalUserInfo(r)?.isNewUser;done('google',novo);if(novo)say('Conta criada. Boa leitura!')});
$('cform').onsubmit=e=>{e.preventDefault();busy($('cok'),async()=>{const x=await load(),m=$('ce').value.trim(),p=$('cp').value;
  if(creating){const r=await x.U.createUserWithEmailAndPassword(x.auth,m,p);x.U.sendEmailVerification(r.user).catch(console.error);done('email',true)}
  else{await x.U.signInWithEmailAndPassword(x.auth,m,p);done('email',false)}})};
$('cforgot').onclick=()=>busy($('cforgot'),async()=>{const m=$('ce').value.trim();if(!m||!$('ce').checkValidity()){say('Escreva seu e-mail ali em cima primeiro.');$('ce').focus();return}const x=await load();await x.U.sendPasswordResetEmail(x.auth,m).catch(e=>{if(e.code!=='auth/user-not-found')throw e});say('Se esse e-mail tiver conta, a mensagem para criar outra senha chega em instantes. Olhe também o spam.')});
const forget=()=>{mem.set('koanzo-conta',null);mem.set('koanzo-pendente',null);apply({salvos:[],curtidos:[],temas:koanzoFeed.data().temas})};
$('cbye').onclick=()=>busy($('cbye'),async()=>{const x=await load();await flush();if(mem.get('koanzo-pendente')){say('Há mudanças ainda não guardadas. Conecte à internet antes de sair.');return}await x.U.signOut(x.auth);forget();dispatchEvent(new Event('koanzo-saiu'));swap(false);say('Você saiu. Seus salvos continuam na conta.')});
$('cdel').onclick=()=>{$('cdelf').hidden=!$('cdelf').hidden};
$('cdelf').onsubmit=e=>{e.preventDefault();busy($('cdelok'),async()=>{const x=await load(),u=x.auth.currentUser;
  if($('cdelp').hidden)await x.U.reauthenticateWithPopup(u,new x.U.GoogleAuthProvider);
  else await x.U.reauthenticateWithCredential(u,x.U.EmailAuthProvider.credential(u.email,$('cdp').value));
  clearTimeout(timer);mem.set('koanzo-pendente',null);await writing;await x.F.deleteDoc(doc(x));await x.U.deleteUser(u);forget();$('cdelf').reset();dispatchEvent(new Event('koanzo-saiu'));swap(true);say('Conta e dados excluídos.')})};

// Convite ao salvar o primeiro card
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a=save]');if(!b||user||mem.get('koanzo-conta')||mem.get('koanzo-convite')||$('conta').open)return;
  setTimeout(()=>{if(b.getAttribute('aria-pressed')!=='true'||$('convite'))return;mem.set('koanzo-convite','1');
    document.body.insertAdjacentHTML('beforeend','<div id="convite" role="status"><p>Salvo! Com uma conta, você não perde.</p><button class="go2">Criar conta</button><button aria-label="Dispensar">✕</button></div>');
    const c=$('convite'),[go,no]=c.querySelectorAll('button');go.onclick=()=>{c.remove();swap(true);open()};no.onclick=()=>c.remove();count('convite_conta');setTimeout(()=>c.remove(),12000)});
});
if(mem.get('koanzo-conta'))load().catch(console.error);
// O Google recusa login no navegador de dentro do Instagram e do TikTok: ali, só e-mail e senha
if(/Instagram|FBAN|FBAV|TikTok|musical_ly|BytedanceWebview|; wv\)/.test(navigator.userAgent)){
  $('cgoogle').hidden=true;$('cgoogle').style.display='none';
  $('cgoogle').nextElementSibling.textContent='Para entrar com o Google, abra koanzo.com.br no Safari ou no Chrome. Aqui, use seu e-mail:';
}
