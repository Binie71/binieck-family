{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^(\/_blob\/|data:image\/|blob:|https:\/\/)/.test(String(u))?String(u):'';
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);
const UNITS=['Stk','g','Kg','Liter','Bund','Pck.'];
const I={trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',back:'<path d="M15 5l-7 7 7 7"/>',more:'<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',plus:'<path d="M12 5v14M5 12h14"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',check:'<path d="M5 12l5 5 9-10"/>',people:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c3 0 5 2 5.5 5"/>',cart:'<path d="M3 4h2l2.5 11h11L21 7H6.5"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>'};
const svg=n=>`<svg viewBox="0 0 24 24">${I[n]}</svg>`;

const P=[
['apfel','Äpfel','Obst & Gemüse','Kg','apfel|äpfel','<path d="M24 16c-6-4-16-2-16 10s8 18 12 18c2 0 3-1 4-1s2 1 4 1c4 0 12-6 12-18s-10-14-16-10z" fill="#e53935"/><path d="M24 16c0-5 2-8 5-10" stroke="#6d4c2f" stroke-width="3" fill="none"/><path d="M26 10c4-4 9-3 10-2-2 4-6 5-10 2z" fill="#43a047"/><ellipse cx="16" cy="24" rx="3" ry="5" fill="#ff8a80"/>'],
['banane','Bananen','Obst & Gemüse','Kg','banane','<path d="M8 12c2 18 14 28 32 24-2 4-8 7-14 6C14 40 6 28 8 12z" fill="#fdd835"/><path d="M8 12c4 14 12 22 26 24" stroke="#f9a825" stroke-width="2" fill="none"/><path d="M7 13l-1-5 4 2z" fill="#6d4c2f"/>'],
['tomate','Tomaten','Obst & Gemüse','Kg','tomate','<circle cx="24" cy="28" r="15" fill="#e53935"/><path d="M15 16l9 4 9-4-5 6h-8z" fill="#43a047"/><ellipse cx="17" cy="26" rx="3" ry="5" fill="#ff8a80"/>'],
['gurke','Gurke','Obst & Gemüse','Stk','gurke','<rect x="5" y="17" width="38" height="14" rx="7" transform="rotate(-25 24 24)" fill="#2e7d32"/><circle cx="17" cy="28" r="1.5" fill="#a5d6a7"/><circle cx="25" cy="23" r="1.5" fill="#a5d6a7"/><circle cx="32" cy="20" r="1.5" fill="#a5d6a7"/>'],
['karotte','Karotten','Obst & Gemüse','Kg','karotte|möhre|moehre','<path d="M31 15L7 41l27-19z" fill="#fb8c00"/><path d="M31 15l3-9M33 17l9-3M32 16l7-7" stroke="#43a047" stroke-width="3" stroke-linecap="round"/><path d="M18 30l4 2M24 24l4 2" stroke="#e65100" stroke-width="2"/>'],
['kartoffel','Kartoffeln','Obst & Gemüse','Kg','kartoffel','<ellipse cx="24" cy="27" rx="17" ry="12" fill="#c8a063"/><circle cx="17" cy="24" r="1.6" fill="#8d6a3a"/><circle cx="29" cy="31" r="1.6" fill="#8d6a3a"/><circle cx="32" cy="22" r="1.6" fill="#8d6a3a"/>'],
['zwiebel','Zwiebeln','Obst & Gemüse','Kg','zwiebel','<path d="M24 8c-2 7-14 10-14 21a14 12 0 0028 0c0-11-12-14-14-21z" fill="#c9784a"/><path d="M24 14v28M18 20c-3 6-3 16 2 21M30 20c3 6 3 16-2 21" stroke="#e8a77f" stroke-width="2" fill="none"/>'],
['salat','Salat','Obst & Gemüse','Stk','salat','<circle cx="24" cy="27" r="16" fill="#7cb342"/><circle cx="24" cy="27" r="10" fill="#9ccc65"/><path d="M24 13v28M14 20c6 4 14 4 20 0" stroke="#dcedc8" stroke-width="2" fill="none"/>'],
['milch','Milch','Kühlregal','Liter','milch','<path d="M14 16l4-8h12l4 8z" fill="#bbdefb"/><path d="M14 16h20v26H14z" fill="#fff" stroke="#90a4c8" stroke-width="2"/><path d="M14 27h20v8H14z" fill="#1f63d6"/><path d="M18 5h12v4H18z" fill="#1f63d6"/>'],
['butter','Butter','Kühlregal','Stk','butter','<path d="M8 23l10-8h22v14l-10 8H8z" fill="#ffe08a"/><path d="M8 23h22v14H8z" fill="#ffd54f"/><path d="M30 23l10-8v14l-10 8z" fill="#f2c230"/>'],
['kaese','Käse','Kühlregal','Stk','käse|kaese','<path d="M6 32L40 14v18z" fill="#ffc83d"/><path d="M6 32h34v8H6z" fill="#e8a91c"/><circle cx="28" cy="26" r="3" fill="#e8a91c"/><circle cx="35" cy="21" r="2" fill="#e8a91c"/><circle cx="18" cy="36" r="2" fill="#c98d0c"/>'],
['joghurt','Joghurt','Kühlregal','Stk','joghurt|jogurt|quark','<path d="M12 14h24l-3 28H15z" fill="#fff" stroke="#c9d3e3" stroke-width="2"/><path d="M10 9h28v6H10z" fill="#e0457b"/><circle cx="24" cy="28" r="5" fill="#e0457b"/>'],
['eier','Eier','Kühlregal','Stk','eier|ei\\b','<ellipse cx="16" cy="24" rx="8" ry="11" fill="#f4e4cf"/><ellipse cx="32" cy="24" rx="8" ry="11" fill="#e9c9a1"/><path d="M4 30h40l-4 12H8z" fill="#9aa3ad"/><path d="M14 30v12M24 30v12M34 30v12" stroke="#7d868f" stroke-width="2"/>'],
['wurst','Wurst','Fleisch & Fisch','Stk','wurst|würst|salami|schinken','<path d="M9 31c4-12 26-12 30 0" stroke="#b5533c" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M15 26c3-3 8-4 12-3" stroke="#e5907a" stroke-width="2.5" stroke-linecap="round" fill="none"/>'],
['fleisch','Fleisch','Fleisch & Fisch','Kg','fleisch|hack|steak|hähnchen|huhn|schnitzel','<path d="M9 22c0-8 10-12 20-10s12 10 8 18-14 10-22 8-6-8-6-16z" fill="#c62828"/><path d="M15 22c4-4 12-4 16 2" stroke="#ffcdd2" stroke-width="3" fill="none"/><circle cx="28" cy="30" r="3" fill="#ffcdd2"/>'],
['fisch','Fisch','Fleisch & Fisch','Kg','fisch|lachs|thunfisch','<path d="M5 24c8-10 22-10 30 0-8 10-22 10-30 0z" fill="#4fc3f7"/><path d="M35 24l8-8v16z" fill="#0288d1"/><circle cx="13" cy="22" r="2" fill="#01579b"/><path d="M20 18c2 4 2 8 0 12" stroke="#0288d1" stroke-width="2" fill="none"/>'],
['brot','Brot','Backwaren','Stk','brot\\b|vollkornbrot|toast','<path d="M6 27c0-9 8-14 18-14s18 5 18 14v10H6z" fill="#d08a3c"/><path d="M14 21l4 6M22 19l4 6M30 19l4 6" stroke="#f3c98b" stroke-width="3" stroke-linecap="round"/><path d="M6 37h36v4H6z" fill="#a8652a"/>'],
['broetchen','Brötchen','Backwaren','Stk','brötchen|broetchen|semmel','<ellipse cx="24" cy="29" rx="18" ry="11" fill="#e0a052"/><path d="M12 27q12-10 24 0" stroke="#f6d39c" stroke-width="3" fill="none"/><path d="M6 31q18 6 36 0" stroke="#b97a33" stroke-width="2" fill="none"/>'],
['nudeln','Nudeln','Vorrat','Stk','nudel|spaghetti|pasta','<path d="M10 17h28l-4 25H14z" fill="#ffca28"/><path d="M16 17V8M21 17V6M27 17V6M32 17V9" stroke="#f9a825" stroke-width="3" stroke-linecap="round"/><path d="M14 26h20v8H14z" fill="#1f63d6"/>'],
['reis','Reis','Vorrat','Kg','reis','<path d="M12 12h24l2 30H10z" fill="#eceff1" stroke="#b0bec5" stroke-width="2"/><ellipse cx="20" cy="28" rx="2" ry="4" fill="#b0bec5"/><ellipse cx="28" cy="28" rx="2" ry="4" fill="#b0bec5"/><ellipse cx="24" cy="35" rx="2" ry="4" fill="#b0bec5"/>'],
['mehl','Mehl','Vorrat','Kg','mehl','<path d="M14 12h20l4 30H10z" fill="#f5f0e6" stroke="#c8b99a" stroke-width="2"/><path d="M14 12l10-5 10 5" fill="#c8b99a"/><path d="M18 30l6-8 6 8-6 6z" fill="#e0b85a"/>'],
['zucker','Zucker','Vorrat','Kg','zucker','<rect x="8" y="25" width="14" height="14" rx="2" fill="#fff" stroke="#b0bec5" stroke-width="2"/><rect x="25" y="25" width="14" height="14" rx="2" fill="#fff" stroke="#b0bec5" stroke-width="2"/><rect x="16" y="10" width="14" height="14" rx="2" fill="#fff" stroke="#b0bec5" stroke-width="2"/>'],
['schoko','Schokolade','Vorrat','Stk','schoko','<rect x="11" y="7" width="26" height="34" rx="2" fill="#5d4037"/><path d="M11 18h26M11 29h26M24 7v34" stroke="#3e2723" stroke-width="2"/><path d="M11 26l26-10v25H11z" fill="#8e24aa"/>'],
['kaffee','Kaffee','Getränke','Stk','kaffee','<path d="M12 10h24l2 32H10z" fill="#6d4c41"/><path d="M12 10l4 4h16l4-4z" fill="#4e342e"/><ellipse cx="24" cy="28" rx="5" ry="7" fill="#d7a86e"/><path d="M24 22v12" stroke="#6d4c41" stroke-width="2"/>'],
['tee','Tee','Getränke','Stk','\\btee','<path d="M9 18h24v12a10 10 0 01-10 10h-4A10 10 0 019 30z" fill="#26a69a"/><path d="M33 22h4a4 4 0 010 8h-4" stroke="#26a69a" stroke-width="3" fill="none"/><path d="M20 6v12" stroke="#9aa3ad" stroke-width="2"/><rect x="17" y="4" width="6" height="5" fill="#ffb300"/>'],
['wasser','Wasser','Getränke','Liter','wasser|sprudel','<path d="M20 7h8v5l4 6v24H16V18l4-6z" fill="#b3e5fc"/><rect x="20" y="3" width="8" height="5" rx="1" fill="#0277bd"/><path d="M16 25h16v9H16z" fill="#0277bd"/>'],
['saft','Saft','Getränke','Liter','saft','<path d="M14 14l4-8h12l4 8z" fill="#ffcc80"/><path d="M14 14h20v28H14z" fill="#ffa726"/><circle cx="24" cy="28" r="6" fill="#fff3e0"/><path d="M24 22v12M18 28h12" stroke="#ffa726" stroke-width="1.5"/>'],
['bier','Bier','Getränke','Stk','bier','<path d="M11 15h20v27H11z" fill="#ffb300"/><path d="M10 9h22v7H10z" fill="#fff" stroke="#e0e0e0"/><path d="M31 20h4a4 4 0 014 4v6a4 4 0 01-4 4h-4" stroke="#bdbdbd" stroke-width="3" fill="none"/>'],
['wein','Wein','Getränke','Stk','wein','<path d="M20 4h8v10l4 6v22H16V20l4-6z" fill="#7b1f3a"/><rect x="16" y="26" width="16" height="9" fill="#f3e5d8"/>'],
['klopapier','Toilettenpapier','Drogerie','Stk','toilettenpapier|klopapier','<path d="M20 10h20v28H20" fill="#fff" stroke="#b0bec5" stroke-width="2"/><ellipse cx="20" cy="24" rx="12" ry="14" fill="#fff" stroke="#b0bec5" stroke-width="2"/><ellipse cx="20" cy="24" rx="4" ry="5" fill="#b0bec5"/>'],
['spuel','Spülmittel','Drogerie','Stk','spül|spuel|reiniger','<path d="M16 16h16v26H16z" rx="3" fill="#66bb6a"/><path d="M20 8h8v8h-8z" fill="#1b5e20"/><path d="M28 9h7" stroke="#1b5e20" stroke-width="3"/><circle cx="24" cy="30" r="4" fill="#c8e6c9"/>'],
['zahn','Zahnpasta','Drogerie','Stk','zahn','<path d="M8 20h26l6 4-6 4H8z" fill="#fff" stroke="#90a4c8" stroke-width="2"/><path d="M8 20h10v8H8z" fill="#e53935"/><rect x="40" y="22" width="4" height="4" fill="#90a4c8"/>']
];
const PM=Object.fromEntries(P.map(p=>[p[0],p]));
const pic=k=>PM[k]?`<svg viewBox="0 0 48 48" aria-hidden="true">${PM[k][5]}</svg>`:'';
const guess=t=>{const s=String(t).toLowerCase();const p=P.find(p=>new RegExp(p[4]).test(s));return p?p[0]:''};

/* ---------- Daten: Listen (L) und Punkte (T) einer Gruppe ---------- */
const L=new Map(),T=new Map(),M=new Map(),OWN=new Map();let weekOff=0;
let api=null,apiErr='',group='',loaded=false,readOnly=false,showDone=false,pending=[],status='Wird verbunden …',installEvt=null,unsub=[];
const GKEY='einkaufsliste-gruppe';
const ALPH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode=()=>{const a=new Uint32Array(12);crypto.getRandomValues(a);return [...a].map(x=>ALPH[x%ALPH.length]).join('')};
const fmtCode=c=>c.replace(/(.{4})(?=.)/g,'$1-');
const normCode=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const lsGet=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}};
const lsSet=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(e){}};
function normItem(x){return{id:x.id,list:String(x.list||''),text:String(x.text||''),icon:PM[x.icon]?x.icon:'',qty:String(x.qty??''),unit:UNITS.includes(x.unit)?x.unit:'Stk',done:!!x.done,photos:Array.isArray(x.photos)?x.photos.map(String).filter(safeUrl):[],created:+x.created||0}}
function normList(x){return{id:x.id,name:String(x.name||'Liste'),created:+x.created||0}}

async function firebaseApi(){
  if(window.__mockApi)return window.__mockApi;
  const cfg=(await import('./firebase-config.js')).firebaseConfig;
  if(!cfg||!cfg.apiKey||/^HIER/.test(cfg.apiKey))throw new Error('config');
  let B='https://www.gstatic.com/firebasejs/12.14.0/',mods;
  try{mods=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-firestore.js'),import(B+'firebase-auth.js')])}
  catch(e){B='https://www.gstatic.com/firebasejs/10.14.1/';mods=await Promise.all([import(B+'firebase-app.js'),import(B+'firebase-firestore.js'),import(B+'firebase-auth.js')])}
  const [{initializeApp},fs,au]=mods;
  const app=initializeApp(cfg);
  let db;try{db=fs.initializeFirestore(app,{localCache:fs.persistentLocalCache({tabManager:fs.persistentMultipleTabManager()})})}catch(e){db=fs.getFirestore(app)}
  // Schon angemeldet? Dann ohne Wartezeit aufs Netz weiter (Anmeldung liegt auf dem Gerät)
  const auth=au.getAuth(app);if(auth.authStateReady)await auth.authStateReady();if(!auth.currentUser)await au.signInAnonymously(auth);
  const rows=s=>s.docs.map(d=>({id:d.id,...d.data()}));
  return{
    listen:(g,col,next,err)=>fs.onSnapshot(fs.collection(db,'groups',g,col),{includeMetadataChanges:true},s=>next(rows(s),s.metadata.fromCache),err),
    set:(g,col,id,data)=>fs.setDoc(fs.doc(db,'groups',g,col,id),data),
    del:(g,col,id)=>fs.deleteDoc(fs.doc(db,'groups',g,col,id)),
    get:(g,col)=>fs.getDocs(fs.collection(db,'groups',g,col)).then(rows)
  };
}
function openGroup(code){
  unsub.forEach(f=>{try{f()}catch(e){}});unsub=[];
  const same=loaded&&code&&code===group;if(!same){L.clear();T.clear();M.clear();OWN.clear();loaded=false}
  group=code;lsSet(GKEY,code);
  if(!code||!api){schedule();return}
  setStatus(same?'Wird aktualisiert …':'Wird geladen …');
  let gl=false,gi=false,cacheL=true,cacheI=true;
  const tm=setTimeout(()=>{if(!loaded)setStatus('Keine Verbindung – wird weiter versucht …')},10000);
  const upd=()=>{if(gl&&gi){if(!loaded){loaded=true;clearTimeout(tm)}setStatus(cacheL||cacheI?'Offline – Änderungen werden später abgeglichen':'Live – für alle gleich')}schedule()};
  const fail=e=>{clearTimeout(tm);loaded=true;setStatus(e&&e.code==='permission-denied'?'Kein Zugriff – Sicherheitsregeln prüfen':'Verbindung unterbrochen – App neu öffnen');schedule()};
  unsub.push(api.listen(code,'lists',(r,c)=>{L.clear();r.forEach(x=>L.set(x.id,normList(x)));gl=true;cacheL=c;upd()},fail));
  unsub.push(api.listen(code,'items',(r,c)=>{T.clear();r.forEach(x=>T.set(x.id,normItem(x)));gi=true;cacheI=c;upd()},fail));
  unsub.push(api.listen(code,'recipes',r=>{OWN.clear();r.forEach(x=>{const n=normRecipe(x);if(n)OWN.set(n.id,n)});schedule()},()=>{}));
  unsub.push(api.listen(code,'meals',r=>{M.clear();r.forEach(x=>M.set(x.id,{text:String(x.text||''),cook:PNAMES.includes(x.cook)?x.cook:''}));schedule()},()=>{}));
}
/* ---------- Sofortstart: letzter Stand liegt auf dem Gerät und erscheint sofort ---------- */
const SKEY='bf-schnellstart';let snapT=0,apiReady,apiP=new Promise(r=>apiReady=r);
function saveSnap(){clearTimeout(snapT);snapT=setTimeout(()=>{if(!group||!loaded)return;
  const strip=i=>({...i,photos:i.photos.filter(u=>String(u).length<1500)});
  const d={g:group,t:Date.now(),L:[...L.values()],T:[...T.values()].map(strip),M:[...M.entries()],O:[...OWN.values()]};
  try{localStorage.setItem(SKEY,JSON.stringify(d))}catch(e){try{d.T=d.T.map(i=>({...i,photos:[]}));localStorage.setItem(SKEY,JSON.stringify(d))}catch(e2){}}},400)}
function loadSnap(){try{const d=JSON.parse(localStorage.getItem(SKEY)||'null');const g=normCode(lsGet(GKEY));if(!d||!g||d.g!==g)return false;
  group=g;d.L.forEach(x=>L.set(x.id,normList(x)));d.T.forEach(x=>T.set(x.id,normItem(x)));
  d.M.forEach(([k,v])=>M.set(k,{text:String(v.text||''),cook:PNAMES.includes(v.cook)?v.cook:''}));(d.O||[]).forEach(x=>{const n=normRecipe(x);if(n)OWN.set(n.id,n)});
  loaded=true;status='Wird aktualisiert …';return true}catch(e){return false}}
const chains={};
function write(key,fn){
  schedule();if(!group)return Promise.resolve();
  // Noch nicht verbunden? Dann wartet die Änderung kurz und wird danach gespeichert.
  const p=(chains[key]||apiP).then(()=>{if(!api)throw new Error('offline');return fn()}).catch(e=>{
    if(e&&e.code==='permission-denied')toast('Kein Zugriff – Sicherheitsregeln prüfen');
    else if(e&&e.code==='resource-exhausted')toast('Tageslimit von Firebase erreicht – morgen geht es weiter');
    else if(e&&/size|exceeds/i.test(e.message||''))toast('Zu viele Fotos an diesem Punkt');
    else toast('Nicht gespeichert – bitte nochmal versuchen')});
  chains[key]=p;return p;
}
const body=o=>{const {id,...r}=o;return r};
const putItem=it=>{if(JSON.stringify(it).length>900000){toast('Zu viele Fotos an diesem Punkt – bitte eins entfernen');return Promise.resolve()}T.set(it.id,it);return write('i'+it.id,()=>api.set(group,'items',it.id,body(it)))};
const delItem=id=>{T.delete(id);return write('i'+id,()=>api.del(group,'items',id))};
const putList=l=>{L.set(l.id,l);return write('l'+l.id,()=>api.set(group,'lists',l.id,body(l)))};
const delList=id=>{L.delete(id);return write('l'+id,()=>api.del(group,'lists',id))};
const copy=it=>({...it,photos:[...it.photos]});
/* Familie: wer trägt ein */
const PEOPLE=[['Emilia','#d6336c'],['Finn','#0c8599'],['Mama','#7048e8'],['Papa','#e8590c']];
const PNAMES=PEOPLE.map(p=>p[0]),PCOL=Object.fromEntries(PEOPLE);
const putMeal=(id,ch)=>{const old=M.get(id)||{text:'',cook:''},n={...old,...ch};n.text=n.text.trim().slice(0,200);
  if(n.text===old.text&&n.cook===old.cook)return;
  if(n.text||n.cook)M.set(id,n);else M.delete(id);
  return write('m'+id,()=>n.text||n.cook?api.set(group,'meals',id,{text:n.text,cook:n.cook,updated:Date.now()}):api.del(group,'meals',id))};

/* ---------- Essensplan: Woche, Tage, Mahlzeiten ---------- */
const DAYS=[['mo','Montag'],['di','Dienstag'],['mi','Mittwoch'],['do','Donnerstag'],['fr','Freitag'],['sa','Samstag'],['so','Sonntag']];
const SLOTS={mo:[['abend','Abendessen']],di:[['abend','Abendessen']],mi:[['abend','Abendessen']],do:[['abend','Abendessen']],fr:[['abend','Abendessen']],
  sa:[['mittag','Mittagessen'],['abend','Abendbrot']],so:[['mittag','Mittagessen'],['abend','Abendbrot']]};
function monday(off){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7)+off*7);return d}
function isoWeek(d){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-n);
  const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));return[t.getUTCFullYear(),Math.ceil(((t-y)/864e5+1)/7)]}
const dm=d=>`${d.getDate()}.${d.getMonth()+1}.`;
function setStatus(s){status=s;const el=$('.status');if(el)el.textContent=s}

function createGroup(){const c=newCode();openGroup(c);putList({id:'l'+uid(),name:'Einkaufen',created:Date.now()});showInvite(true)}
async function joinGroup(raw){
  const c=normCode(raw);if(c.length<8){toast('Der Code ist zu kurz – bitte prüfen');return}
  let n=-1;try{n=(await Promise.race([api.get(c,'lists'),new Promise((_,r)=>setTimeout(r,6000))])).length}catch(e){}
  if(n===0){confirmBox('Code nicht gefunden',`Unter ${fmtCode(c)} gibt es noch keine Listen. Vertippt? Du kannst trotzdem beitreten.`,'Trotzdem beitreten',()=>openGroup(c));return}
  openGroup(c);
}
function inviteLink(){return location.origin+location.pathname+'?code='+group}
function showInvite(fresh){
  modal(`<h3>${fresh?'Deine Gruppe ist fertig':'Andere einladen'}</h3>
  <p style="margin:0">Schick diesen Code oder den Link an alle, die mitmachen sollen. Wer ihn hat, kann die Listen sehen und ändern – gib ihn also nur an die richtigen Leute.</p>
  <div class="code">${esc(fmtCode(group))}</div>
  <div class="acts"><button type="button" class="btn" data-copy>Link kopieren</button>${navigator.share?'<button type="button" class="btn" data-share>Teilen …</button>':''}<button type="button" class="btn pri" data-x>Fertig</button></div>`,
  m=>{m.querySelector('[data-x]').onclick=closeModal;
    m.querySelector('[data-copy]').onclick=()=>navigator.clipboard.writeText(inviteLink()).then(()=>toast('Link kopiert')).catch(()=>toast('Kopieren nicht möglich – Code abschreiben'));
    const sh=m.querySelector('[data-share]');if(sh)sh.onclick=()=>navigator.share({title:'Binieck Family',text:`Mach mit bei unserer Einkaufsliste! Code: ${fmtCode(group)}`,url:inviteLink()}).catch(()=>{})},true);
}

async function boot(){
  try{api=await firebaseApi()}catch(e){apiErr=e&&e.message==='config'?'config':'net';console.error(e)}
  apiReady(api);
  let c=normCode(lsGet(GKEY));
  const q=new URLSearchParams(location.search).get('code');
  if(q){try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}
    const n=normCode(q);if(api&&n&&n!==c){if(!c){openGroup(n);return}
      openGroup(c);confirmBox('Andere Gruppe beitreten?',`Der Link gehört zur Gruppe ${fmtCode(n)}. Wechseln? Deine bisherige Gruppe kannst du später mit ihrem Code wieder öffnen.`,'Wechseln',()=>openGroup(n));return}}
  if(!api){if(loaded)setStatus('Offline – letzter gespeicherter Stand');schedule();return}
  openGroup(c);
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;schedule()});
window.addEventListener('appinstalled',()=>{installEvt=null;schedule()});
if('serviceWorker' in navigator&&location.protocol==='https:'){
  const had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(r=>{const up=()=>r.update().catch(()=>{});setInterval(up,30*60*1000);
    // Beim Zurückkehren in die App kurz nach einer neuen Version schauen
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)up()})}).catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had)return;hideToast();const t=document.createElement('div');t.className='toast';
    t.innerHTML='<span>Neue Version verfügbar</span><button type="button">Jetzt laden</button>';t.querySelector('button').onclick=()=>location.reload();document.body.appendChild(t)});
}
const isIos=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!matchMedia('(display-mode: standalone)').matches&&!navigator.standalone;

/* ---------- Anzeige ---------- */
let rq=0,deferred=false;
function schedule(){if(group&&loaded)saveSnap();if(rq)return;rq=requestAnimationFrame(()=>{rq=0;render()})}
const lists=()=>[...L.values()].sort((a,b)=>a.created-b.created);
const itemsOf=id=>[...T.values()].filter(i=>i.list===id).sort((a,b)=>b.created-a.created);
const cur=()=>L.get(location.hash.slice(1));
const isMeals=()=>location.hash==='#essen';
const isRecipes=()=>location.hash==='#rezepte';
const tabs=on=>`<nav class="tabs" aria-label="Bereiche"><a href="#" class="${on==='l'?'on':''}">Listen</a><a href="#essen" class="${on==='m'?'on':''}">Essensplan</a><a href="#rezepte" class="${on==='r'?'on':''}">Rezepte</a></nav>`;
function render(){
  const a=document.activeElement;
  if(a&&a.tagName==='INPUT'&&a.dataset&&a.dataset.f){deferred=true;return}
  const nt=$('#newtxt'),keep=nt&&{v:nt.value,f:a===nt};const rq0=$('#recq'),rkeep=rq0&&{f:a===rq0,p:rq0.selectionStart};
  const l=cur();
  if(location.hash.length>1&&!l&&!isMeals()&&!isRecipes()&&loaded){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
  $('#app').innerHTML=!group||(!api&&!loaded)?setupView():l?listView(l):isMeals()?mealView():isRecipes()?recipeView():homeView();
  const t=$('#newtxt');if(t&&keep){t.value=keep.v;if(keep.f)t.focus()}
  if(t&&window._keepFocus){t.focus();window._keepFocus=false}
  {const r=$('#recq');if(r&&rkeep&&rkeep.f){r.focus();try{r.setSelectionRange(rkeep.p,rkeep.p)}catch(e){}}}
  renderPend();if($('#prodBody'))openProds($('#pq').value);
}
document.addEventListener('focusout',e=>{if(e.target.dataset&&e.target.dataset.f&&deferred){deferred=false;setTimeout(schedule,0)}});

function setupView(){
  if(!api)return `<div class="setup"><img src="icons/logo.svg" alt="" width="96" height="96" style="display:block;margin-bottom:16px"><h1>Binieck Family</h1>${apiErr==='config'
    ?'<p>Die App ist noch nicht mit Firebase verbunden. Trage deine Firebase-Daten in <b>firebase-config.js</b> ein – Schritt 3 in der Anleitung.</p>'
    :apiErr?'<p>Keine Verbindung zu Firebase. Prüfe deine Internetverbindung und öffne die App neu.</p>':'<p>Wird verbunden …</p>'}</div>`;
  return `<div class="setup"><img src="icons/logo.svg" alt="" width="96" height="96" style="display:block;margin-bottom:16px"><h1>Binieck Family</h1><p>Einkaufslisten, Essensplan und Rezepte für die ganze Familie – ohne Anmeldung.</p>
  <button class="btn pri" data-a="create" style="margin-left:0">Neue Gruppe erstellen</button>
  <div class="or">oder</div>
  <form id="joinform"><label for="jc" style="font-weight:800">Code von jemand anderem eingeben</label>
  <input id="jc" autocomplete="off" autocapitalize="characters" placeholder="XXXX-XXXX-XXXX">
  <button class="btn">Beitreten</button></form><p class="note">Version ${esc(window.APP_VERSION||'')}</p></div>`;
}
function mealView(){
  const mo=monday(weekOff),[y,kw]=isoWeek(mo),so=new Date(mo);so.setDate(so.getDate()+6);
  const today=new Date();today.setHours(0,0,0,0);
  let filled=0,total=0;const cooks=Object.fromEntries(PNAMES.map(n=>[n,0]));
  const days=DAYS.map(([k,name],n)=>{const d=new Date(mo);d.setDate(d.getDate()+n);const we=n>4,now=+d===+today,past=d<today;
    const meals=SLOTS[k].map(([sl,label])=>{const id=`${y}-W${String(kw).padStart(2,'0')}-${k}-${sl}`,m=M.get(id)||{text:'',cook:''};total++;if(m.text)filled++;if(m.cook)cooks[m.cook]++;
      return `<div class="meal"><span class="ml">${label}</span><div class="mrow"><input type="text" data-f="meal" data-id="${id}" value="${esc(m.text)}" placeholder="Was gibt es?" maxlength="200" enterkeyhint="done" autocomplete="off" aria-label="${label} am ${name}">
      <select data-f="cook" data-id="${id}" class="cook${m.cook?' set':''}" style="--pc:${m.cook?PCOL[m.cook]:'var(--mut)'}" aria-label="Wer kocht ${label} am ${name}"><option value="">Wer kocht?</option>${PNAMES.map(n=>`<option${n===m.cook?' selected':''}>${n}</option>`).join('')}</select></div></div>`}).join('');
    return {past,html:`<section class="day${we?' we':''}${now?' now':''}${past?' past':''}"><div class="dd"><b>${name.slice(0,2)}</b><span>${dm(d)}</span>${now?'<i>Heute</i>':''}</div><div class="meals">${meals}</div></section>`}});
  // Aktuelle Woche: heute zuerst, vergangene Tage unten anhängen
  const cur=weekOff===0?days.filter(x=>!x.past):days,old=weekOff===0?days.filter(x=>x.past):[];
  const daysHtml=cur.map(x=>x.html).join('')+(old.length?`<div class="pastsep">Vergangene Tage</div>`+old.map(x=>x.html).join(''):'');
  return `<div class="wrap"><div class="top"><h1>Essensplan</h1><button class="icon" data-a="group" aria-label="Gruppe und Einladen">${svg('people')}</button></div><span class="status">${esc(status)}</span>
  ${tabs('m')}
  <div class="week"><button class="icon" data-a="wprev" aria-label="Vorherige Woche">${svg('back')}</button>
  <div class="wt"><b>KW ${kw}</b> <span>${dm(mo)} – ${dm(so)}</span></div>
  <button class="icon" data-a="wnext" aria-label="Nächste Woche"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>
  <div class="cooks" aria-label="Wer kocht diese Woche wie oft"><em>${filled}/${total} geplant</em>${PEOPLE.map(([n,c])=>`<span style="--pc:${c}"><b>${n}</b> ${cooks[n]}×</span>`).join('')}${weekOff?'<button data-a="wnow">Zur aktuellen Woche</button>':''}</div>
  <div class="plan">${daysHtml}</div>
  <p class="note">Essen eintippen und rechts auswählen, wer kocht. Gespeichert wird automatisch – alle in der Gruppe sehen den Plan sofort.</p>
  <p class="note">Version ${esc(window.APP_VERSION||'')}</p></div>`;
}
/* ---------- Rezepte ---------- */
const RCAT=[['alle','Alle'],['fruehstueck','Frühstück'],['mittag','Mittag'],['suppe','Suppen'],['abend','Abendbrot'],['brot','Brot'],['kuchen','Kuchen'],['waffel','Waffeln'],['own','Eigene'],['fav','★ Merkliste']];
const RCN=Object.fromEntries(RCAT);
let recCat='alle',recQ='';
let favs=[];try{favs=JSON.parse(lsGet('meine-listen-favs')||'[]')}catch(e){}
const isFav=id=>favs.includes(id);
const RECS=()=>[...[...OWN.values()].sort((a,b)=>b.created-a.created),...(Array.isArray(self.RECIPES)?self.RECIPES:[])];
const RUNITS=['g','ml','Stk','EL','TL','Prise','Dose','Pck.','Bund',''];
function normRecipe(x){if(!x||!x.title)return null;const cat=['fruehstueck','mittag','suppe','abend','brot','kuchen','waffel'].includes(x.cat)?x.cat:'mittag';
  const ing=(Array.isArray(x.ing)?x.ing:[]).slice(0,60).map(i=>Array.isArray(i)?i:[i&&i.amount,i&&i.unit,i&&i.name]).map(([a,u,n])=>{const v=parseFloat(String(a??'').replace(',','.'));
    return [isFinite(v)?v:null,RUNITS.includes(u)?u:(u?'':''),String(n||'').slice(0,80)]}).filter(i=>i[2]);
  return{id:String(x.id||''),own:true,cat,title:String(x.title).slice(0,90),time:Math.max(0,Math.min(600,parseInt(x.time)||0)),base:Math.max(1,Math.min(20,parseInt(x.base)||4)),
    unit:String(x.unit||'Portionen').slice(0,20),gf:!!x.gf,lf:!!x.lf,note:String(x.note||'').slice(0,400),ing,steps:(Array.isArray(x.steps)?x.steps:[]).map(t=>String(t).slice(0,500)).slice(0,30),
    photo:typeof x.photo==='string'&&/^data:image\//.test(x.photo)?x.photo:'',created:+x.created||0,by:PNAMES.includes(x.by)?x.by:''}}
function fmtAmt(v,u){if(v==null)return'';let x=v;if(u==='g'||u==='ml'){x=x>=50?Math.round(x/5)*5:Math.round(x)}else x=Math.round(x*10)/10;
  if((u==='g'||u==='ml')&&x>=1000)return String(Math.round(x/100)/10).replace('.',',')+(u==='g'?' kg':' l');
  return String(x).replace('.',',')+(u?' '+u:'')}
const PANTRY=/^(salz|pfeffer|zucker|kokosblütenzucker|zimt|kurkuma|kreuzkümmel|kümmel|kardamom|paprika edelsüß|paprikapulver|oregano|.*gewürz|.*öl\b|olivenöl|rapsöl|sesamöl|kokosöl|.*essig|backpulver|natron|honig|ahornsirup|tamari|tomatenmark|.*brühe|kakao)/i;
const isWater=nm=>/^wasser/i.test(nm);
const isPantry=i=>!!i[3]||PANTRY.test(i[2]);
const rtags=r=>`<span class="rtags">${!r.own||r.gf?'<i>glutenfrei</i>':''}${!r.own||r.lf?'<i>laktosefrei</i>':''}${r.tcm?`<i class="t-${r.tcm==='wärmend'?'w':'n'}">TCM: ${r.tcm}</i>`:''}${r.own&&r.by?`<i>von ${esc(r.by)}</i>`:''}</span>`;
function recipeView(){
  const q=recQ.trim().toLowerCase();
  const list=RECS().filter(r=>(recCat==='alle'||(recCat==='fav'?isFav(r.id):recCat==='own'?r.own:r.cat===recCat))&&(!q||(r.title+' '+r.ing.map(i=>i[2]).join(' ')).toLowerCase().includes(q)));
  const cards=list.map(r=>`<button class="rcard c-${r.cat}" data-a="recipe" data-id="${esc(r.id)}">
    <span class="rcat">${RCN[r.cat]}${r.fam?' · Familienrezept':''}${r.own?' · eigenes Rezept':''}${isFav(r.id)?' · ★':''}</span><b>${esc(r.title)}</b>
    ${rtags(r)}
    <span class="rtime">${r.time?r.time+' Min. · ':''}${r.base===1?'1 '+esc(r.unit):r.base+' '+esc(r.unit)}</span></button>`).join('');
  return `<div class="wrap"><div class="top"><h1>Rezepte</h1><button class="icon" data-a="group" aria-label="Gruppe und Einladen">${svg('people')}</button></div><span class="status">${esc(status)}</span>
  ${tabs('r')}
  <div class="rchips">${RCAT.map(([k,n])=>`<button class="${recCat===k?'on':''}" data-a="rcat" data-k="${k}">${n}</button>`).join('')}</div>
  <input type="search" id="recq" class="rsearch" placeholder="Rezept oder Zutat suchen, z. B. Kürbis" value="${esc(recQ)}" autocomplete="off">
  ${cards?`<div class="rgrid">${cards}</div>`:`<div class="empty">${recCat==='fav'?'Noch nichts gemerkt. Öffne ein Rezept und tippe auf ☆ Merken.':'Kein Rezept gefunden.'}</div>`}
  <p class="note">Hinweis: Die TCM-Angaben sind eine traditionelle Einordnung, keine nachgewiesene medizinische Wirkung. Bei Hashimoto die Ernährung mit Arzt oder Ärztin abstimmen. Fertigprodukte (Brühe, Backpulver, Haferflocken, Schokolade) immer auf „glutenfrei“ und „laktosefrei“ prüfen.</p>
  <p class="note">Version ${esc(window.APP_VERSION||'')}</p></div>`;
}
function openRecipe(id,n){
  const r=RECS().find(x=>x.id===id);if(!r)return;n=n||r.base;const f=n/r.base;
  const portLabel=r.base===1?`${String(n).replace('.',',')} × ${r.unit}`:`${n} ${r.unit}`;
  modal(`<span class="rcat">${RCN[r.cat]} · ${r.time} Min.</span><h3 style="margin-top:4px">${esc(r.title)}</h3>
  ${rtags(r)}${r.photo?`<div class="thumbs"><img src="${esc(r.photo)}" alt="Foto vom Rezept" data-a="zoom"></div>`:''}
  <div class="port"><button type="button" data-p="-1" aria-label="weniger">−</button><span>${portLabel}</span><button type="button" data-p="1" aria-label="mehr">+</button></div>
  ${(()=>{const li=i=>`<li><label><input type="checkbox" data-i="${r.ing.indexOf(i)}"><span><b>${fmtAmt(i[0]==null?null:i[0]*f,i[1])}</b> ${esc(i[2])}</span></label></li>`;
    const buy=r.ing.filter(i=>!isPantry(i)&&!isWater(i[2])),home=r.ing.filter(i=>isPantry(i)||isWater(i[2]));
    return `<p class="note" style="margin:8px 0 0">Hake an, was du einkaufen musst – nur das kommt auf die Liste.</p><h4>Zum Einkaufen</h4><ul class="ring pick">${buy.map(li).join('')}</ul>${home.length?`<h4>Meist im Vorrat</h4><ul class="ring home pick">${home.map(li).join('')}</ul>`:''}`})()}
  <h4>Zubereitung</h4><ol class="rsteps">${r.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
  ${r.tcmNote?`<div class="rbox"><b>TCM:</b> ${esc(r.tcmNote)}</div>`:''}${r.hashi?`<div class="rbox h"><b>Hashimoto:</b> ${esc(r.hashi)}</div>`:''}${r.note?`<div class="rbox h"><b>Hinweis:</b> ${esc(r.note)}</div>`:''}
  ${r.own?'<button type="button" class="btn del" data-rdel style="margin-top:12px">Eigenes Rezept löschen</button>':''}
  <div class="acts"><button type="button" class="btn" data-fav>${isFav(r.id)?'★ Gemerkt':'☆ Merken'}</button><button type="button" class="btn" data-plan>In Essensplan</button><button type="button" class="btn pri" data-shop>Zutaten auf Liste</button></div>`,
  m=>{m.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const st=r.base===1?0.5:1,nn=Math.max(st,Math.min(r.base===1?4:12,n+st*(+b.dataset.p)));openRecipe(id,nn)});
    m.querySelector('[data-fav]').onclick=()=>{favs=isFav(id)?favs.filter(x=>x!==id):favs.concat(id);lsSet('meine-listen-favs',JSON.stringify(favs));openRecipe(id,n);schedule()};
    m.querySelector('[data-shop]').onclick=()=>pickList(r,f,new Set([...m.querySelectorAll('input[data-i]:checked')].map(x=>+x.dataset.i)));
    m.querySelector('[data-plan]').onclick=()=>pickSlot(r);
    const rd=m.querySelector('[data-rdel]');if(rd)rd.onclick=()=>confirmBox('Rezept löschen?',`„${r.title}“ wird für alle gelöscht.`,'Löschen',()=>{OWN.delete(r.id);write('r'+r.id,()=>api.del(group,'recipes',r.id))});},true);
}
const RPROMPT=`Du siehst ein oder mehrere Fotos (Seiten) EINES Rezepts (Kochbuch, Zeitschrift, handgeschriebener Zettel oder Bildschirm). Die Seiten gehören zusammen – fasse Zutaten und Schritte aller Seiten in der richtigen Reihenfolge zu einem Rezept zusammen. Lies das Rezept vollständig aus und antworte NUR mit JSON in genau diesem Format:
{"title":"Name des Gerichts","cat":"fruehstueck|mittag|abend|brot|kuchen","time":Minuten als Zahl,"base":Portionen als Zahl (Brot oder Kuchen: 1),"unit":"Portionen" oder "Brot" oder "Kuchen" oder "Stück",
"ing":[[Menge als Zahl oder null,"Einheit","Zutat"]],"steps":["Schritt 1","Schritt 2"],"gf":true/false,"lf":true/false,"note":"kurzer Hinweis"}
Regeln: Einheit nur aus g, ml, Stk, EL, TL, Prise, Dose, Pck., Bund oder "" (leer). Kilogramm in g und Liter in ml umrechnen. Brüche als Dezimalzahl (½ = 0.5).
Alles auf Deutsch, notfalls übersetzen. "gf" (glutenfrei) und "lf" (laktosefrei) nur true, wenn keine Zutat Gluten bzw. Laktose enthält.
In "note" kurz schreiben, welche Zutaten man für glutenfrei/laktosefrei austauschen könnte (z. B. Weizenmehl → Buchweizenmehl, Milch → Haferdrink), sonst leer.
Wenn auf dem Foto kein Rezept zu erkennen ist: {"error":"kurze Begründung"}`;
function photoRecipe(){
  const inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.multiple=true;
  inp.onchange=async()=>{const files=[...(inp.files||[])].slice(0,8);if(!files.length)return;const file=files[0];
    modal(`<h3>Rezept wird gelesen …</h3><p class="note" style="margin:0">${files.length>1?files.length+' Seiten – ':''}das dauert meist 10–30 Sekunden.</p><div class="spin"></div>`,null,true);
    try{
      const images=[];for(const f of files){const big=await shrink(f,1600,.8);images.push({b64:(await toData(big)).split(',')[1],mime:'image/jpeg'})}
      const txt=await api.readImage(RPROMPT,images);
      let j;try{j=JSON.parse(String(txt).replace(/^```(?:json)?|```$/g,'').trim())}catch(e){throw new Error('parse')}
      if(j.error){closeModal();toast('Kein Rezept erkannt: '+String(j.error).slice(0,80));return}
      const r=normRecipe({...j,id:'own-'+uid(),created:Date.now()});if(!r||!r.ing.length)throw new Error('parse');
      r.photo=await toData(await shrink(file,480,.6));reviewRecipe(r);
    }catch(e){closeModal();const m=String(e&&(e.code||e.message)||e);
      const detail=m.replace(/^FirebaseError:\s*/,'').slice(0,140);
      if(/app.?check|attestation|appCheck/i.test(m)||(/403|PERMISSION_DENIED/i.test(m)&&!/not been used|disabled|API_NOT/i.test(m))){modal(`<h3>KI noch gesperrt</h3><p style="margin:0 0 8px">Google verlangt für die KI einen Schutz (App Check), der noch eingerichtet werden muss.</p><p class="note">Technischer Hinweis: ${esc(detail)}</p><div class="acts"><button class="btn pri" data-x>OK</button></div>`,mm=>mm.querySelector('[data-x]').onclick=closeModal,true);return}
      toast(/ai-unavailable|API_NOT|not been used|disabled|SERVICE_DISABLED/i.test(m)?'Die KI ist in Firebase noch nicht eingeschaltet (Firebase AI Logic).':/quota|429|RESOURCE_EXHAUSTED/i.test(m)?'KI-Tageslimit erreicht – bitte später nochmal.':/parse/.test(m)?'Das Foto konnte nicht gelesen werden – bitte schärfer und näher fotografieren.':'Auslesen fehlgeschlagen: '+detail);
      console.error(e)}};
  inp.click();
}
function reviewRecipe(r){
  modal(`<h3>Stimmt das so?</h3><p class="note" style="margin:0 0 8px">Ausgelesen vom Foto – bitte kurz prüfen.</p>
  <label class="fl">Name<input type="text" id="rv-t" value="${esc(r.title)}" maxlength="90"></label>
  <div class="two"><label class="fl">Kategorie<select id="rv-c">${RCAT.filter(c=>!['alle','own','fav'].includes(c[0])).map(([k,n])=>`<option value="${k}"${k===r.cat?' selected':''}>${n}</option>`).join('')}</select></label>
  <label class="fl">Portionen<input type="text" inputmode="numeric" id="rv-b" value="${r.base}"></label></div>
  ${rtags(r)}
  <h4>Zutaten (${r.ing.length})</h4><ul class="ring">${r.ing.map(([v,u,n])=>`<li><span><b>${fmtAmt(v,u)}</b> ${esc(n)}</span></li>`).join('')}</ul>
  <h4>Zubereitung</h4><ol class="rsteps">${r.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
  ${r.note?`<div class="rbox h"><b>Hinweis:</b> ${esc(r.note)}</div>`:''}
  <div class="acts"><button type="button" class="btn" data-x>Verwerfen</button><button type="button" class="btn pri" data-save>Rezept speichern</button></div>`,
  m=>{m.querySelector('[data-x]').onclick=closeModal;
    m.querySelector('[data-save]').onclick=()=>{r.title=m.querySelector('#rv-t').value.trim()||r.title;r.cat=m.querySelector('#rv-c').value;r.base=Math.max(1,Math.min(20,parseInt(m.querySelector('#rv-b').value)||r.base));
      const {id,own,...doc}=r;doc.by='';OWN.set(id,r);closeModal();recCat='own';
      write('r'+id,()=>api.set(group,'recipes',id,doc));toast('Rezept gespeichert');render()}},true);
}
function slotsOfWeek(){const mo=monday(weekOff),[y,kw]=isoWeek(mo),out=[];
  DAYS.forEach(([k,name],n)=>{const d=new Date(mo);d.setDate(d.getDate()+n);SLOTS[k].forEach(([sl,label])=>out.push({id:`${y}-W${String(kw).padStart(2,'0')}-${k}-${sl}`,txt:`${name.slice(0,2)} ${dm(d)} · ${label}`}))});return {kw,out}}
function pickSlot(r){const {kw,out}=slotsOfWeek();
  modal(`<h3>„${esc(r.title)}“ einplanen</h3><p class="note" style="margin:0 0 8px">KW ${kw} – welche Mahlzeit?</p><div class="menu">${out.map(s=>{const m=M.get(s.id);
    return `<button class="btn" data-slot="${s.id}">${esc(s.txt)}${m&&m.text?`<br><small style="font-weight:400;color:var(--mut)">jetzt: ${esc(m.text)}</small>`:''}</button>`}).join('')}</div>
    <div class="acts"><button class="btn" data-x>Abbrechen</button></div>`,m=>{m.querySelector('[data-x]').onclick=closeModal;
    m.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{const sl=b.dataset.slot,prev=M.get(sl);closeModal();putMeal(sl,{text:r.title});
      toast('Im Essensplan eingetragen',()=>putMeal(sl,{text:prev?prev.text:''}))})},true)}
function shopItems(r,f){const out=[];
  r.ing.forEach((i,idx)=>{const [v,u,nm]=i;if(isWater(nm))return;const pan=isPantry(i);let qty='',unit='Stk',text=nm;
    if(v!=null){const x=v*f;
      if(u==='g'){if(x>=1000){qty=String(Math.round(x/100)/10);unit='Kg'}else{qty=String(x>=50?Math.round(x/5)*5:Math.round(x));unit='g'}}
      else if(u==='ml'){qty=String(Math.max(0.05,Math.round(x/50)*50/1000));unit='Liter'}   // 400 ml -> 0,4 Liter
      else if(u==='Stk'||u==='Dose'){qty=String(Math.ceil(x-0.001));unit='Stk'}             // 1 Dose -> 1 Stk
      else if(u==='Pck.'||u==='Bund'){qty=String(Math.ceil(x-0.001));unit=u}
      else if(u==='EL'||u==='TL'||u==='Prise'){const gr=x*(u==='EL'?15:u==='TL'?5:1);qty=String(gr>=50?Math.round(gr/5)*5:Math.max(1,Math.round(gr)));unit='g'} // 1 EL ≈ 15 g, 1 TL ≈ 5 g
    }
    out.push({text,qty:qty.replace('.',','),unit,pan,idx})});return out}
function pickList(r,f,sel){const ls=lists();const own=sel&&sel.size>0;
  if(!ls.length){toast('Lege zuerst eine Einkaufsliste an');return}
  const items=shopItems(r,f);
  const row=(it,k)=>`<li><label><input type="checkbox" data-k="${k}"${(own?sel.has(it.idx):!it.pan)?' checked':''}><span>${it.qty?`<b>${esc(it.qty)} ${esc(it.unit)}</b> `:''}${esc(it.text)}</span></label></li>`;
  const buy=items.map((it,k)=>[it,k]).filter(([it])=>!it.pan),home=items.map((it,k)=>[it,k]).filter(([it])=>it.pan);
  modal(`<h3>Was fehlt noch?</h3><p class="note" style="margin:0 0 6px">„${esc(r.title)}“ – ${own?'deine angehakten Zutaten sind ausgewählt. Nur':'nur'} angehakte Zutaten kommen auf die Liste.</p>
    <h4>Zum Einkaufen</h4><ul class="ring pick">${buy.map(([it,k])=>row(it,k)).join('')}</ul>
    ${home.length?`<h4>Meist im Vorrat <small style="font-weight:600">– nur anhaken, wenn es fehlt</small></h4><ul class="ring home pick">${home.map(([it,k])=>row(it,k)).join('')}</ul>`:''}
    <h4>Auf welche Liste?</h4><div class="mvl">${ls.map(l=>`<button type="button" data-l="${esc(l.id)}">→ ${esc(l.name)}</button>`).join('')}</div>
    <div class="acts"><button class="btn" data-x>Abbrechen</button></div>`,m=>{m.querySelector('[data-x]').onclick=closeModal;
    m.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const pick=new Set([...m.querySelectorAll('input[data-k]:checked')].map(x=>+x.dataset.k));
      if(!pick.size){toast('Nichts angehakt');return}
      const lid=b.dataset.l,l=L.get(lid);closeModal();const added=[],t0=Date.now();
      items.forEach((it,k)=>{if(!pick.has(k))return;const ex=itemsOf(lid).find(i=>!i.done&&i.text.toLowerCase()===it.text.toLowerCase()&&i.unit===it.unit);
        if(ex){if(ex.qty&&it.qty){const sum=(parseFloat(ex.qty.replace(',','.'))||0)+(parseFloat(it.qty.replace(',','.'))||0);putItem({...copy(ex),qty:String(Math.round(sum*10)/10).replace('.',',')})}}
        else{const ni={id:uid(),list:lid,text:it.text,icon:guess(it.text),qty:it.qty,unit:it.unit,done:false,photos:[],created:t0-k};putItem(ni);added.push(ni.id)}});
      toast(`${pick.size} Zutaten → ${l?l.name:'Liste'}`,()=>added.forEach(delItem))})},true)}
function homeView(){
  const ls=lists();
  const cards=ls.map(l=>{const its=itemsOf(l.id),open=its.filter(i=>!i.done),d=its.length-open.length;
    return `<a class="card lc" href="#${esc(l.id)}"><h2>${esc(l.name)}</h2>
    <span class="lcn${open.length?'':' ok'}">${open.length?`${open.length} offen`:'✓ erledigt'}</span></a>`}).join('');
  return `<div class="wrap"><div class="top"><h1>Einkaufslisten</h1><button class="icon" data-a="group" aria-label="Gruppe und Einladen">${svg('people')}</button></div><span class="status">${esc(status)}</span>
  ${tabs('l')}
  ${installEvt?'<button class="install" data-a="install">App installieren</button>':''}
  ${isIos?'<p class="note" style="margin:0 4px 14px">Als App aufs iPhone: unten auf <b>Teilen</b> tippen, dann <b>Zum Home-Bildschirm</b>.</p>':''}
  ${!loaded?'<div class="empty">Listen werden geladen …</div>':`<div class="grid">${cards}<button class="card lc new" data-a="newlist">+ Neue Liste</button></div>`}<p class="note">Version ${esc(window.APP_VERSION||'')}</p></div>`;
}
/* Mengenangaben im Text erkennen: "Zucchini (400 g)", "500g Hackfleisch", "Milch 2 Liter" */
const UMAP={g:'g',gr:'g',gramm:'g',kg:'Kg',kilo:'Kg',l:'Liter',ltr:'Liter',liter:'Liter',stk:'Stk',st:'Stk','stück':'Stk'};
const UW='(g|gr|gramm|kg|kilo|l|ltr|liter|stk|st|stück)';
function parseAmt(t){const s=String(t||'').trim();let m=s.match(new RegExp('^(.*?)[\\s,–-]*\\(?\\s*(\\d+(?:[.,]\\d+)?)\\s*'+UW+'\\.?\\s*\\)?$','i'));
  if(m&&m[1].trim())return{text:m[1].trim(),qty:m[2],unit:UMAP[m[3].toLowerCase()]};
  m=s.match(new RegExp('^(\\d+(?:[.,]\\d+)?)\\s*'+UW+'\\.?\\s+(.+)$','i'));
  if(m)return{text:m[3].trim(),qty:m[1],unit:UMAP[m[2].toLowerCase()]};return null}
const shown=i=>{const p=parseAmt(i.text);return p&&p.qty.replace(',','.')===String(i.qty).replace(',','.')&&p.unit===i.unit?p.text:i.text};
function itemRow(i){
  return `<div class="item${i.done?' done':''}" data-id="${esc(i.id)}">
  <button class="chk" data-a="toggle" aria-label="${i.done?'Wieder auf die Liste':'Abhaken'}"><span>${svg('check')}</span></button>
  <div class="body" data-a="edit" tabindex="0">${i.text?`<div class="txt">${esc(shown(i))}</div>`:''}
  ${i.photos.length?`<div class="thumbs">${i.photos.map(p=>`<img src="${esc(safeUrl(p))}" alt="Foto" data-a="zoom" loading="lazy">`).join('')}</div>`:''}</div>
  ${i.done&&!readOnly?`<button class="icon rowdel" data-a="del" aria-label="„${esc(shown(i)||'Punkt')}“ löschen">${svg('trash')}</button>`:`<div class="qty"><input type="text" inputmode="decimal" value="${esc(i.qty)}" placeholder="–" data-f="qty" aria-label="Menge"${readOnly?' disabled':''}>
  <select data-f="unit" aria-label="Einheit"${readOnly?' disabled':''}>${UNITS.map(u=>`<option${u===i.unit?' selected':''}>${u}</option>`).join('')}</select></div>`}</div>`;
}
function listView(l){
  const its=itemsOf(l.id),open=its.filter(i=>!i.done),done=its.filter(i=>i.done);
  return `<div class="wrap"><div class="top"><a class="icon" href="#" aria-label="Zurück">${svg('back')}</a>
  <h1>${esc(l.name)}</h1>${readOnly?'':`<button class="icon" data-a="menu" aria-label="Menü">${svg('more')}</button>`}</div><span class="status" style="margin-left:54px">${esc(status)}</span>
  <div class="sheet">${open.length?open.map(itemRow).join(''):`<div class="empty">${done.length?'Alles abgehakt – gut gemacht!':'Noch nichts auf der Liste.<br>Tipp unten auf den Einkaufswagen für Produkte mit Bild oder schreib etwas hinein.'}</div>`}
  ${done.length?`<div class="sep"><button data-a="showdone">${showDone?'Abgehakte ausblenden':`Abgehakte anzeigen (${done.length})`}</button>${showDone&&!readOnly?'<button class="del" data-a="cleardone">Alle entfernen</button>':''}</div>${showDone?done.map(itemRow).join(''):''}`:''}</div></div>
  ${readOnly?'':`<form class="bar" id="addform"><div class="barin"><div class="pend" id="pend"></div><div class="row">
  <button type="button" class="icon shop" data-a="prods" aria-label="Produkte mit Bild auswählen">${svg('cart')}</button>
  <button type="button" class="icon cam" data-a="pick" aria-label="Eigenes Foto hinzufügen">${svg('cam')}</button>
  <input type="text" id="newtxt" placeholder="Neuer Punkt …" autocomplete="off" enterkeyhint="done">
  <button class="add icon" aria-label="Hinzufügen">${svg('plus')}</button></div></div></form>`}`;
}
function renderPend(){const p=$('#pend');if(!p)return;p.innerHTML=pending.map((u,k)=>`<div><img src="${esc(safeUrl(u))}" alt=""><button type="button" data-a="unpend" data-k="${k}" aria-label="Foto entfernen">×</button></div>`).join('')}

/* ---------- Produktauswahl ---------- */
function openProds(q=''){
  const l=cur();if(!l){closeModal();return}
  const s=q.toLowerCase();
  const list=P.filter(p=>!s||p[1].toLowerCase().includes(s)||new RegExp(p[4]).test(s));
  const cats=[...new Set(list.map(p=>p[2]))];
  const onList=k=>itemsOf(l.id).find(i=>!i.done&&i.icon===k);
  const tiles=cats.map(c=>`<h4>${esc(c)}</h4><div class="prods">${list.filter(p=>p[2]===c).map(p=>{const it=onList(p[0]);
    return `<button class="prod${it?' on':''}" data-p="${p[0]}">${pic(p[0])}${esc(p[1])}${it?`<b>${it.qty?esc(it.qty):'✓'}</b>`:''}</button>`}).join('')}</div>`).join('');
  const html=tiles||'<p class="note">Kein passendes Produkt – schreib es einfach unten in die Liste.</p>';
  if($('#prodBody')){$('#prodBody').innerHTML=html;return}
  modal(`<h3>Produkte antippen</h3><input type="search" id="pq" placeholder="Suchen, z. B. Käse" value="${esc(q)}" autocomplete="off">
  <div id="prodBody">${html}</div><p class="note">Nochmal antippen erhöht die Menge um 1.</p>
  <div class="acts"><button class="btn pri" data-x>Fertig</button></div>`,m=>{
    m.querySelector('[data-x]').onclick=closeModal;
    m.querySelector('#pq').oninput=e=>openProds(e.target.value);
    m.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const p=PM[b.dataset.p],it=onList(p[0]);
      if(it){const c=copy(it);c.qty=String((parseFloat(c.qty.replace(',','.'))||0)+1).replace('.',',');putItem(c)}
      else putItem({id:uid(),list:l.id,text:p[1],icon:p[0],qty:'1',unit:p[3],done:false,photos:[],created:Date.now()});
      openProds($('#pq').value)});
  },true);
}

/* ---------- Fotos ---------- */
function shrink(file,max,q){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{const s=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);
   c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(),'image/jpeg',q)};img.onerror=()=>{URL.revokeObjectURL(u);rej()};img.src=u})}
const toData=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
async function storeImage(file){return toData(await shrink(file,640,.7))}
let pickTarget=null;
$('#file').addEventListener('change',async e=>{
  const files=[...e.target.files];e.target.value='';if(!files.length)return;
  toast('Foto wird geladen …');
  const urls=[];for(const f of files){try{urls.push(await storeImage(f))}catch(err){toast('Dieses Bild konnte nicht gelesen werden')}}
  hideToast();
  if(pickTarget){const it=T.get(pickTarget);if(it){const c=copy(it);c.photos.push(...urls);putItem(c);openEdit(pickTarget)}pickTarget=null}
  else{pending.push(...urls);renderPend()}
});

/* ---------- Dialoge ---------- */
let toastT;
function toast(msg,undo){hideToast();const t=document.createElement('div');t.className='toast';t.innerHTML=`<span></span>${undo?'<button type="button">Rückgängig</button>':''}`;t.firstChild.textContent=msg;
  if(undo)t.querySelector('button').onclick=()=>{undo();hideToast()};document.body.appendChild(t);toastT=setTimeout(hideToast,undo?5000:4000)}
function hideToast(){clearTimeout(toastT);document.querySelectorAll('.toast').forEach(t=>t.remove())}
function modal(html,onReady,noFocus){closeModal();const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="dlg" role="dialog" aria-modal="true"><button type="button" class="mx" aria-label="Schließen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>${html}</div>`;
  m.addEventListener('click',e=>{if(e.target===m||e.target.closest('.mx'))closeModal()});document.body.appendChild(m);onReady&&onReady(m);const f=m.querySelector('input');if(f&&!noFocus)setTimeout(()=>f.focus(),50)}
function closeModal(){document.querySelectorAll('.modal').forEach(m=>m.remove())}
function ask(title,value,cb){modal(`<h3>${esc(title)}</h3><form id="af"><input type="text" id="av" value="${esc(value)}"><div class="acts"><button type="button" class="btn" data-x>Abbrechen</button><button class="btn pri">Speichern</button></div></form>`,
  m=>{m.querySelector('[data-x]').onclick=closeModal;m.querySelector('#af').onsubmit=e=>{e.preventDefault();const v=m.querySelector('#av').value.trim();if(v){closeModal();cb(v)}}})}
function confirmBox(title,text,yes,cb){modal(`<h3>${esc(title)}</h3><p style="margin:0">${esc(text)}</p><div class="acts"><button class="btn" data-x>Abbrechen</button><button class="btn pri" style="background:var(--red);color:#fff" data-y>${esc(yes)}</button></div>`,
  m=>{m.querySelector('[data-x]').onclick=closeModal;m.querySelector('[data-y]').onclick=()=>{closeModal();cb()}})}
function openEdit(id){const src=T.get(id);if(!src)return;const it=copy(src);
  if(readOnly){if(it.photos.length){const d=document.createElement('div');d.className='lb';d.innerHTML=`<img src="${esc(safeUrl(it.photos[0]))}" alt="Foto groß">`;d.onclick=()=>d.remove();document.body.appendChild(d)}return}
  modal(`<h3>Punkt bearbeiten</h3><form id="ef"><input type="text" id="et" value="${esc(it.text)}" placeholder="Text">
  ${lists().filter(x=>x.id!==it.list).length?`<h4>In andere Liste verschieben</h4><div class="mvl">${lists().filter(x=>x.id!==it.list).map(x=>`<button type="button" data-mv="${esc(x.id)}">→ ${esc(x.name)}</button>`).join('')}</div>`:''}
  <h4>Eigene Fotos</h4><div class="thumbs">${it.photos.map((p,k)=>`<div class="ph"><img src="${esc(safeUrl(p))}" alt="Foto" data-a="zoom"><button type="button" data-rm="${k}" aria-label="Foto entfernen">×</button></div>`).join('')}</div>
  <div class="acts"><button type="button" class="btn" data-ph>Foto hinzufügen</button><button type="button" class="btn del" data-del>Löschen</button><button class="btn pri">Fertig</button></div></form>`,
  m=>{const keep=()=>it.text=m.querySelector('#et').value.trim();
   m.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{keep();it.photos.splice(+b.dataset.rm,1);putItem(it);openEdit(id)});
   m.querySelector('[data-ph]').onclick=()=>{keep();putItem(it);pickTarget=id;$('#file').click()};
   m.querySelector('[data-del]').onclick=()=>{closeModal();removeItem(id)};
   m.querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{keep();const to=L.get(b.dataset.mv),from=it.list;if(!to)return;closeModal();
     putItem({...it,list:to.id,done:false,created:Date.now()});toast(`„${shown(it)||'Punkt'}“ → ${to.name}`,()=>{const c=T.get(id);if(c)putItem({...c,list:from})})});
   m.querySelector('#ef').onsubmit=e=>{e.preventDefault();keep();{const pa=parseAmt(it.text);if(pa){it.text=pa.text;it.qty=pa.qty;it.unit=pa.unit}}closeModal();if(!it.text&&!it.photos.length&&!it.icon){removeItem(id);return}putItem(it)}},true)}
function removeItem(id){const it=T.get(id);if(!it)return;delItem(id);toast('Punkt gelöscht',()=>putItem(it))}

/* ---------- Bedienung ---------- */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]');if(!el)return;const a=el.dataset.a,row=el.closest('.item'),l=cur();
  if(a==='del'&&row){removeItem(row.dataset.id);return}
  if(swiped){swiped=false;return}
  if(a==='zoom'){e.stopPropagation();const d=document.createElement('div');d.className='lb';d.innerHTML=`<img src="${esc(safeUrl(el.getAttribute('src')))}" alt="Foto groß">`;d.onclick=()=>d.remove();document.body.appendChild(d);return}
  if(a==='install'&&installEvt){installEvt.prompt();installEvt.userChoice.finally(()=>{installEvt=null;schedule()});return}
  if(a==='create')return createGroup();
  if(a==='group')return modal(`<h3>Deine Gruppe</h3><div class="code">${esc(fmtCode(group))}</div><div class="menu"><button class="btn" data-m="inv">Andere einladen</button><button class="btn del" data-m="leave">Gruppe auf diesem Gerät verlassen</button></div><p class="note">Version ${esc(window.APP_VERSION||'')} vom ${esc(window.APP_DATE||'')}</p>`,
    m=>{m.querySelector('[data-m=inv]').onclick=()=>showInvite(false);
      m.querySelector('[data-m=leave]').onclick=()=>confirmBox('Gruppe verlassen?','Die Listen bleiben für die anderen erhalten. Zurück kommst du nur mit dem Code – schreib ihn dir vorher auf: '+fmtCode(group),'Verlassen',()=>{location.hash='';openGroup('')})},true);
  if(a==='newlist')ask('Neue Liste','',v=>{const id='l'+uid();putList({id,name:v,created:Date.now()});location.hash=id});
  if(a==='toggle'){if(readOnly)return toast('Du kannst diese Liste nur ansehen');const it=copy(T.get(row.dataset.id));
    if(!it.done){row.classList.add('leave');setTimeout(()=>{it.done=true;putItem(it);toast(`„${it.text||'Punkt'}“ abgehakt`,()=>{it.done=false;putItem(copy(it))})},260)}
    else{it.done=false;putItem(it)}}
  if(a==='edit')openEdit(row.dataset.id);
  if(a==='prods')openProds();
  if(a==='pick'){pickTarget=null;$('#file').click()}
  if(a==='unpend'){pending.splice(+el.dataset.k,1);renderPend()}
  if(a==='showdone'){showDone=!showDone;render()}
  if(a==='wprev'){weekOff--;render()}
  if(a==='wnext'){weekOff++;render()}
  if(a==='wnow'){weekOff=0;render()}
  if(a==='rcat'){recCat=el.dataset.k;render()}
  if(a==='recipe')openRecipe(el.dataset.id);
  if(a==='rphoto')photoRecipe();

  if(a==='cleardone'){const old=itemsOf(l.id).filter(i=>i.done);old.forEach(i=>delItem(i.id));showDone=false;toast('Abgehakte entfernt',()=>old.forEach(i=>putItem(i)))}
  if(a==='menu')modal(`<h3>${esc(l.name)}</h3><div class="menu"><button class="btn" data-m="ren">Umbenennen</button><button class="btn" data-m="all">Alles wieder auf die Liste</button><button class="btn del" data-m="del">Liste löschen</button></div>`,
    m=>{m.querySelector('[data-m=ren]').onclick=()=>ask('Liste umbenennen',l.name,v=>putList({...l,name:v}));
      m.querySelector('[data-m=all]').onclick=()=>{closeModal();itemsOf(l.id).filter(i=>i.done).forEach(i=>putItem({...copy(i),done:false}))};
      m.querySelector('[data-m=del]').onclick=()=>{const its=itemsOf(l.id);confirmBox('Liste löschen?',`„${l.name}“ mit ${its.length} Punkten wird für alle gelöscht.`,'Löschen',()=>{location.hash='';its.forEach(i=>delItem(i.id));delList(l.id)})}});
});
document.addEventListener('change',e=>{const f=e.target.dataset&&e.target.dataset.f;if(!f)return;if(f==='meal'){putMeal(e.target.dataset.id,{text:e.target.value});return}if(f==='cook'){putMeal(e.target.dataset.id,{cook:e.target.value});e.target.blur();schedule();return}const src=T.get(e.target.closest('.item').dataset.id);if(!src)return;
  const it=copy(src);it[f]=f==='qty'?e.target.value.trim().replace(/[^\d.,]/g,''):e.target.value;if(f==='qty')e.target.value=it.qty;if(it[f]!==src[f])putItem(it)});
document.addEventListener('input',e=>{if(e.target.id==='recq'){recQ=e.target.value;render()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();document.querySelectorAll('.lb').forEach(d=>d.remove())}
  if(e.key==='Enter'&&e.target.dataset&&(e.target.dataset.f==='qty'||e.target.dataset.f==='meal')){e.preventDefault();e.target.blur()}
  if(e.key==='Enter'&&e.target.matches('.body')){e.preventDefault();openEdit(e.target.closest('.item').dataset.id)}});
document.addEventListener('submit',e=>{if(e.target.id==='joinform'){e.preventDefault();joinGroup($('#jc').value);return}
  if(e.target.id!=='addform')return;e.preventDefault();
  const t=$('#newtxt').value.trim();if(!t&&!pending.length)return;const l=cur();if(!l)return;
  const pa=parseAmt(t),txt=pa?pa.text:t,ic=guess(txt);
  const add=(qty,unit)=>{putItem({id:uid(),list:l.id,text:txt,icon:ic,qty,unit,done:false,photos:pending.slice(),created:Date.now()});
    pending=[];const n=$('#newtxt');if(n)n.value='';window._keepFocus=true;render()};
  // Menge muss gleich mit angegeben werden (außer sie steht schon im Text oder es ist nur ein Foto)
  if(pa||!txt)add(pa?pa.qty:'',pa?pa.unit:ic?PM[ic][3]:'Stk');else askQty(txt,ic?PM[ic][3]:'Stk',add)});
const QUICK={Stk:['1','2','3','4','6','10'],g:['100','200','250','500'],Kg:['0,5','1','1,5','2'],Liter:['0,5','1','1,5','2'],Bund:['1','2','3'],'Pck.':['1','2','3','4']};
function askQty(txt,unit,cb){
  modal(`<h3>Wie viel?</h3><p class="qtxt">${esc(txt)}</p><form id="qf"><input id="qv" type="text" inputmode="decimal" placeholder="Menge eingeben" autocomplete="off" enterkeyhint="done" aria-label="Menge">
  <div class="uchips" role="group" aria-label="Einheit">${UNITS.map(u=>`<button type="button" data-u="${u}" class="${u===unit?'on':''}" aria-pressed="${u===unit}">${u}</button>`).join('')}</div>
  <div class="qquick"></div>
  <div class="acts"><button type="button" class="btn" data-x>Abbrechen</button><button class="btn pri" id="qok" disabled>Hinzufügen</button></div></form>`,
  m=>{const v=m.querySelector('#qv'),ok=m.querySelector('#qok'),qq=m.querySelector('.qquick');
    const val=()=>v.value.trim().replace(/[^\d.,]/g,''),valid=()=>parseFloat(val().replace(',','.'))>0;
    const upd=()=>{ok.disabled=!valid()};
    const quick=()=>{qq.innerHTML=(QUICK[unit]||[]).map(q=>`<button type="button" data-q="${q}">${q} ${unit}</button>`).join('')};
    quick();v.oninput=upd;
    m.querySelector('[data-x]').onclick=closeModal;
    m.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{unit=b.dataset.u;m.querySelectorAll('[data-u]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});quick();v.focus()});
    qq.onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;v.value=b.dataset.q;upd();m.querySelector('#qf').requestSubmit()};
    m.querySelector('#qf').onsubmit=e=>{e.preventDefault();e.stopPropagation();if(!valid()){v.focus();return}closeModal();cb(val(),unit)}})}
/* Zeile nach links wischen = löschen */
let sw=null,swiped=false;
document.addEventListener('pointerdown',e=>{if(readOnly||e.button>0)return;const row=e.target.closest('.item');if(!row||e.target.closest('input,select,button'))return;
  sw={row,x:e.clientX,y:e.clientY,dx:0,on:false}});
document.addEventListener('pointermove',e=>{if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;
  if(!sw.on){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){sw=null;return}if(dx<-12&&Math.abs(dx)>Math.abs(dy)){sw.on=true;sw.row.classList.add('swiping')}else return}
  sw.dx=Math.min(0,dx);sw.row.style.setProperty('--sx',sw.dx+'px');sw.row.classList.toggle('arm',sw.dx<-90)});
const swEnd=()=>{if(!sw)return;const {row,dx,on}=sw;sw=null;if(!on)return;swiped=true;setTimeout(()=>swiped=false,350);
  row.classList.remove('arm');if(dx<-90){row.style.setProperty('--sx','-110%');setTimeout(()=>removeItem(row.dataset.id),180)}else{row.classList.remove('swiping');row.style.removeProperty('--sx')}};
document.addEventListener('pointerup',swEnd);document.addEventListener('pointercancel',swEnd);
window.addEventListener('hashchange',()=>{pending=[];showDone=false;closeModal();render()});
loadSnap();render();boot();
}
