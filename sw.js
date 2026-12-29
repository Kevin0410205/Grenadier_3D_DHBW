/* Grenadier 3D Explorer · Service Worker V27
   - GitHub Actions ersetzt __GRENADIER_BUILD_ID__ bei jedem Push. Dadurch erkennt jede installierte App das Update.
   - CORE   wird bei der Installation vollständig gespeichert (App startet danach offline).
   - EXTRA  (Dokumente, Töne, Explosionsbild) wird im Hintergrund oder bei der ersten Nutzung gespeichert.
   - MEDIA  Intro-Videos; HQ_MEDIA nur über den Knopf „Offline speichern“. */
const BUILD_TOKEN='__GRENADIER_BUILD_ID__';
const BUILD_ID=BUILD_TOKEN.startsWith('__')?'local-v27':BUILD_TOKEN;
const SHELL_PREFIX='grenadier-shell-';
const VERSION=SHELL_PREFIX+BUILD_ID;
const MEDIA_CACHE='grenadier-media-v24';
const SCOPE=self.registration.scope;
const HOME=new URL('./index.html',SCOPE).href;
/* Handys und PCs nutzen verschieden große Dateien. Vorab gespeichert wird nur die eigene Fassung, die andere bei Bedarf. */
const HANDY=/Mobi|Android|iPhone|iPod/i.test(self.navigator?.userAgent||'')||self.location.search.includes('tablet');
const NUR_PC=['./assets/licht-v24.bin','./assets/tex/aussen.webp','./assets/tex/gummi.webp','./assets/tex/gurt.webp','./assets/tex/guss.webp','./assets/tex/himmel.webp','./assets/tex/kunststoff.webp','./assets/tex/lack.webp','./assets/tex/leder-fein.webp','./assets/tex/leder-grob.webp','./assets/tex/loch.webp','./assets/tex/noppen.webp','./assets/tex/riffel.webp','./assets/tex/rost.webp','./assets/tex/schutz.webp','./assets/tex/teppich.webp'];
const NUR_HANDY=['./assets/img/explosion-a.bin','./assets/img/explosion/00.webp','./assets/img/explosion-anchors.json','./assets/licht-m-v25.bin','./assets/tex/aussen-m.webp','./assets/tex/gummi-m.webp','./assets/tex/gurt-m.webp','./assets/tex/guss-m.webp','./assets/tex/himmel-m.webp','./assets/tex/kunststoff-m.webp','./assets/tex/lack-m.webp','./assets/tex/leder-fein-m.webp','./assets/tex/leder-grob-m.webp','./assets/tex/loch-m.webp','./assets/tex/noppen-m.webp','./assets/tex/riffel-m.webp','./assets/tex/rost-m.webp','./assets/tex/schutz-m.webp','./assets/tex/teppich-m.webp'];
const CORE=[...(HANDY?NUR_HANDY:NUR_PC),'./assets/app.js?v='+BUILD_TOKEN,'./manifest.webmanifest','./build-info.json','./install.html','./404.html',
 './assets/teile-v24.bin',
 './assets/leicht-v25.bin',
 './assets/grob-v25.bin',
 './assets/env/halle-licht.webp',
 './assets/env/kabine.webp',
 './assets/env/kulisse-tag-m-a.webp',
 './assets/env/kulisse-tag-m-b.webp',
 './assets/env/kulisse-tag-m-k.webp',
 './assets/env/licht-halle.webp',
 './assets/env/licht-nacht.webp',
 './assets/env/licht-tag.webp',
 './assets/env/boden-spiegel.webp',
 './assets/tex/boden.webp',
 './assets/tex/buerste.webp',
 './assets/tex/gebrauch.webp',
 './assets/tex/sand.webp',
 './assets/tex/spur.webp',
 './assets/tex/staub.webp',
 './icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png',
 './assets/img/intro-cover-wide.webp','./assets/img/intro-cover-portrait.webp'];
const EXTRA=[
 './assets/env/kulisse-nacht-a.webp',
 './assets/env/kulisse-nacht-b.webp',
 './assets/env/kulisse-nacht-k.webp',
 './assets/env/kulisse-nacht-m-a.webp',
 './assets/env/kulisse-nacht-m-b.webp',
 './assets/env/kulisse-nacht-m-k.webp',
 './assets/env/kulisse-tag-a.webp',
 './assets/env/kulisse-tag-b.webp',
 './assets/env/kulisse-tag-k.webp',
 './assets/img/explosion-a.bin',
 './assets/img/explosion-b.bin',
 ...Array.from({length:64},(_,i)=>'./assets/img/explosion/'+String(i).padStart(2,'0')+'.webp'),
 ...'body fittings roof bonnet wing-right wing-left grille bumper door-front-right door-front-left door-rear-right door-rear-left tail-left tail-right fuel-flap floor interior dashboard steering overhead console armrest pedals seat-right seat-left bench engine-bay engine engine-cover fan frame underbody arches wheel-front-right wheel-front-left wheel-rear-right wheel-rear-left spare'.split(' ').map(n=>'./assets/img/teile/'+n+'.webp'),
 './assets/img/explosion-anchors.json',
 './assets/img/intro-end-wide.webp',
 './assets/img/intro-end-portrait.webp',
 './assets/img/intro-end-square.webp',
 './assets/audio/anlasser.wav',
 './assets/audio/haube-auf.wav',
 './assets/audio/haube-zu.wav',
 './assets/audio/heck-auf.wav',
 './assets/audio/heck-zu.wav',
 './assets/audio/klappe-auf.wav',
 './assets/audio/klappe-zu.wav',
 './assets/audio/motor-fahrt.wav',
 './assets/audio/motor-leerlauf.wav',
 './assets/audio/schritte-halle.wav',
 './assets/audio/schritte-sand.wav',
 './assets/audio/tuer-auf-innen.wav',
 './assets/audio/tuer-auf.wav',
 './assets/audio/tuer-zu-innen.wav',
 './assets/audio/tuer-zu.wav',
 './assets/audio/warning-gong.wav',
 './assets/motorklang22.js',
 './assets/docs/page-1.webp',
 './assets/docs/page-2.webp',
 './assets/docs/page-3.webp',
 './assets/docs/page-4.webp',
 './assets/docs/page-5.webp',
 './assets/docs/page-6.webp',
 './assets/docs/page-7.webp',
 './assets/docs/page-8.webp',
 './assets/docs/page-9.webp',
 './assets/docs/page-10.webp',
 './assets/docs/page-11.webp',
 './assets/docs/page-12.webp',
 './assets/docs/page-13.webp',
 './assets/docs/page-14.webp',
 './assets/docs/page-15.webp',
 './assets/docs/page-16.webp',
 './assets/docs/page-17.webp',
 './assets/docs/INEOS_Grenadier_Steuergeraete.pdf',
 './assets/docs/INEOS_Grenadier_Steuergeraete.docx'
];
const MEDIA=['./media/intro-wide.mp4','./media/intro-portrait.mp4'];
const HQ_MEDIA=['./media/intro-wide-hq-v10.mp4','./media/intro-portrait-hq-v10.mp4','./media/intro-wide-720.mp4','./media/intro-portrait-720.mp4'];
const urlFor=p=>new URL(p,SCOPE).href;
const coreURLs=new Set([HOME,...CORE.map(urlFor)]);
const extraURLs=new Set([...EXTRA,...(HANDY?NUR_PC:NUR_HANDY)].map(urlFor));
const mediaURLs=new Set([...MEDIA,...HQ_MEDIA].map(urlFor));
const usable=r=>r.ok&&r.status===200&&r.type!=='opaque';

async function mediaStatus(){const c=await caches.open(MEDIA_CACHE);return Promise.all(MEDIA.map(async p=>({name:p,ready:!!(await c.match(urlFor(p)))})));}
async function extrasReady(){const c=await caches.open(VERSION);const hits=await Promise.all(EXTRA.map(p=>c.match(urlFor(p))));return hits.every(Boolean);}

/* Ein bereits gespeichertes Video nur dann neu laden, wenn es sich auf dem Server geändert hat. */
async function mediaUnchanged(url,cached){
 try{const head=await fetch(url,{method:'HEAD',cache:'no-cache'});const size=Number(head.headers.get('content-length'));
  if(!head.ok||!size||head.headers.get('content-encoding'))return true;return (await cached.blob()).size===size;}catch{return true;}
}
async function cacheAll(force,client,includeHQ){
 const shell=await caches.open(VERSION),media=await caches.open(MEDIA_CACHE);
 const jobs=[...EXTRA.map(p=>({p,cache:shell,video:false})),...(includeHQ?[...MEDIA,...HQ_MEDIA]:MEDIA).map(p=>({p,cache:media,video:true}))];
 let stored=0,done=0;const errors=[];
 for(const {p,cache,video} of jobs){const url=urlFor(p);
  try{const cached=await cache.match(url);
   if(!cached||(video&&force&&!(await mediaUnchanged(url,cached)))){
    const response=await fetch(url,{cache:'no-cache'});if(!usable(response))throw Error('Ungültige Antwort '+response.status);
    await cache.put(url,response);stored++;}
  }catch(e){errors.push(p+': '+String(e));}
  done++;client?.postMessage({type:'CACHE_MEDIA_PROGRESS',done,total:jobs.length});
 }
 return {stored,errors,media:await mediaStatus(),extras:await extrasReady(),version:VERSION};
}

self.addEventListener('install',event=>event.waitUntil((async()=>{
 try{const cache=await caches.open(VERSION);
  await Promise.all([HOME,...CORE.map(urlFor)].map(async url=>{
   const response=await fetch(new Request(url,{cache:'no-cache'}));
   if(!usable(response))throw Error('PWA-Datei fehlt: '+url);
   if(url===HOME&&!response.headers.get('content-type')?.includes('text/html'))throw Error('App-Startdatei nicht verfügbar');
   await cache.put(url,response);}));
 }catch(error){await caches.delete(VERSION);throw error;}
})()));

self.addEventListener('activate',event=>event.waitUntil((async()=>{
 // Alte Programmstände und alte Videos vollständig entfernen (spart Speicher auf dem Gerät).
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith('grenadier-')&&k!==VERSION&&k!==MEDIA_CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));

async function serveMedia(req,url){
 const cache=await caches.open(MEDIA_CACHE),cached=await cache.match(url.href);
 if(cached){const match=/^bytes=(\d*)-(\d*)$/.exec((req.headers.get('range')||'').trim());
  if(!match)return cached;
  const data=await cached.blob(),total=data.size;let start=match[1]?Number(match[1]):null,end=match[2]?Number(match[2]):null;
  if(start===null&&end!==null){start=Math.max(0,total-end);end=total-1;}else{start=start??0;end=end??total-1;}
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=total||start<0||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+total}});
  end=Math.min(end,total-1);
  return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Type':'video/mp4','Content-Range':`bytes ${start}-${end}/${total}`,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
 }
 try{return await fetch(req);}catch{return new Response('Video offline nicht gespeichert',{status:503});}
}
/* Dokumente, Töne und Bilder: gespeichert = sofort, sonst laden und für das nächste Mal behalten. */
async function serveExtra(req,url,event){
 const cache=await caches.open(VERSION),saved=await cache.match(url.href);if(saved)return saved;
 try{const response=await fetch(req);if(usable(response)&&!req.headers.has('range'))event.waitUntil(cache.put(url.href,response.clone()).catch(()=>{}));return response;}
 catch{return new Response('Datei offline nicht gespeichert',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
}
async function serveShell(req,url){
 const cache=await caches.open(VERSION);const saved=await cache.match(url);if(saved)return saved;
 try{return await fetch(req);}catch{return new Response('App offline nicht verfügbar',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
}
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);url.hash='';if(url.origin!==self.location.origin||!url.href.startsWith(SCOPE))return;
 if(mediaURLs.has(url.href)){event.respondWith(serveMedia(req,url));return;}
 if(extraURLs.has(url.href)){event.respondWith(serveExtra(req,url,event));return;}
 if(coreURLs.has(url.href)){event.respondWith(serveShell(req,url.href));return;}
 if(req.mode==='navigate')event.respondWith(serveShell(req,HOME));
});

self.addEventListener('message',event=>{
 if(!event.source?.url||new URL(event.source.url).origin!==self.location.origin||!event.source.url.startsWith(SCOPE))return;
 const msg=event.data||{},reply=data=>event.source?.postMessage(data);
 if(msg.type==='SKIP_WAITING')self.skipWaiting();
 if(msg.type==='OFFLINE_STATUS')event.waitUntil((async()=>{const c=await caches.open(VERSION);reply({type:'OFFLINE_STATUS',ready:!!(await c.match(HOME)),extras:await extrasReady(),version:VERSION,buildId:BUILD_ID,media:await mediaStatus(),requestId:msg.requestId});})());
 if(msg.type==='CACHE_MEDIA')event.waitUntil((async()=>{reply({type:'CACHE_MEDIA_RESULT',...await cacheAll(!!msg.force,event.source,!!msg.includeHQ)});})());
});
