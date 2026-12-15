"use strict";
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const words={
en:{
 overview:"Overview",features:"Features",first:"Your desktop,",second:"reimagined.",desc:"Glass clocks, floating widgets and live wallpapers for Windows 11.",get:"Get rlune",watch:"Watch trailer",wall:"Wallpaper",preview:"Inside rlune",clock:"Clock & widgets",walls:"Wallpapers",fav:"Favorites",help:"Support",privacy:"App privacy",fonts:"Fonts",
 info:["Choose your clock face and place your photos, music and calendar where you want them. Try clicking the clock above to switch styles.","Choose a still image or a subtle loop. Try the swatches above to see the same clock against six different wallpapers.","Save up to six layouts. Switch back to your wallpaper, clock position and widgets together."],
 faq:[
 ["What do I need to run rlune?","A Windows 11 PC with an x64 processor. Extract the whole ZIP to a folder you can write to, keep Licenses alongside rlune.exe and open the app. You can watch the trailer on your phone."],
 ["What if Windows shows a warning?","New or unsigned apps can trigger SmartScreen. Check the release source and the publisher in the file’s Digital Signatures tab. A matching SHA-256 checks the file’s integrity. It cannot confirm who published it. If you’re unsure, stop and report the warning on GitHub."],
 ["Can I get my desktop icons back?","Yes. Setup hides your desktop icons and leaves your files in place. To show them again, use rlune Settings or right-click the Windows desktop and select View → Show desktop icons."],
 ["How do updates work?","From version 3.8 onwards, open Settings and check for updates. If a compatible release is available, choose Update now. Keep the app in a writable folder so it can download the ZIP, check its hash and restart."],
 ["What does this website send to GitHub?","Opening Get rlune requests the latest public release from GitHub. GitHub receives normal connection data such as your IP address. This page uses no analytics or advertising cookies. The hosting provider also handles normal web requests."]],
 lang:"Language",change:"Change clock style",play:"Play",pause:"Pause",motion:"wallpaper motion",back:"Back 5 seconds",next:"Forward 5 seconds",seek:"Playback position",close:"Close",releases:"GitHub Releases",copy:"Copy link",copied:"Copied",pc:"On your phone? Save this link for your PC.",
 checking:"Checking GitHub for the latest release…",soon:"rlune is in testing. No public Windows download is available yet. Check GitHub Releases for news.",incomplete:"The latest release has no compatible Windows ZIP and checksum pair. Check the release notes.",error:"GitHub could not be reached. You can check the releases directly.",ready:"Extract the entire ZIP, then open rlune.exe on your PC.",btn:"Download",win:"Windows may show a SmartScreen warning. Check the publisher before opening the app. If you’re unsure, stop and contact us on GitHub.",silent:"Audio unavailable",loading:"Loading trailer…",filmError:"Video unavailable. Try the link below.",previewLabel:"Trailer",direct:"Open video"
},
nl:{
 overview:"Overzicht",features:"Functies",first:"Je bureaublad,",second:"jouw stijl.",desc:"Glazen klokken, zwevende widgets en live achtergronden voor Windows 11.",get:"Download rlune",watch:"Bekijk trailer",wall:"Achtergrond",preview:"Ontdek rlune",clock:"Klok en widgets",walls:"Achtergronden",fav:"Favorieten",help:"Hulp",privacy:"Privacy van de app",fonts:"Lettertypes",
 info:["Kies een klok en geef je foto’s, muziek en kalender een plek. Klik op de klok bovenaan om een andere stijl te proberen.","Kies een foto of een subtiel bewegende achtergrond. Klik bovenaan op de miniaturen om zes achtergronden uit te proberen.","Bewaar tot zes indelingen. Zet je achtergrond, klok en widgets in één keer terug op hun plek."],
 faq:[
 ["Wat heb ik nodig voor rlune?","Een Windows 11-pc met een x64-processor. Pak de hele ZIP uit in een map waarin je mag schrijven. Laat de map Licenses naast rlune.exe staan en open de app. Je kunt de trailer ook op je telefoon bekijken."],
 ["Wat als Windows een waarschuwing toont?","SmartScreen kan waarschuwen bij nieuwe of niet-ondertekende apps. Controleer de bron op GitHub en de uitgever bij Eigenschappen → Digitale handtekeningen. Een overeenkomende SHA-256 bevestigt de bestandsintegriteit. De identiteit van de uitgever blijft daarmee onbevestigd. Stop bij twijfel en meld de waarschuwing op GitHub."],
 ["Kan ik mijn bureaubladpictogrammen terughalen?","Ja. De introductie verbergt de pictogrammen. Je bestanden blijven waar ze staan. Toon de pictogrammen opnieuw in de instellingen van rlune of klik rechts op het Windows-bureaublad en kies Beeld → Bureaubladpictogrammen weergeven."],
 ["Hoe werk ik rlune bij?","Vanaf versie 3.8 kun je in Instellingen op updates controleren. Is er een geschikte versie? Klik dan op Nu bijwerken. Zorg dat je naar de appmap kunt schrijven. rlune downloadt de ZIP, controleert de hash en start opnieuw."],
 ["Wat stuurt deze site naar GitHub?","Wanneer je op Download rlune klikt, vraagt de site de nieuwste openbare release op bij GitHub. GitHub ontvangt gewone verbindingsgegevens zoals je IP-adres. Deze pagina gebruikt geen tracking of advertentiecookies. De webhost verwerkt ook gewone webverzoeken."]],
 lang:"Taal",change:"Kies een andere klokstijl",play:"Afspelen",pause:"Pauzeren",motion:"beweging van achtergrond",back:"5 seconden terug",next:"5 seconden vooruit",seek:"Afspeelpositie",close:"Sluiten",releases:"GitHub Releases",copy:"Kopieer link",copied:"Gekopieerd",pc:"Op je telefoon? Bewaar de link voor je pc.",
 checking:"Nieuwste versie op GitHub zoeken…",soon:"rlune zit in de testfase. Er is nog geen openbare Windows-download. Je vindt het laatste nieuws op GitHub Releases.",incomplete:"Bij de nieuwste release ontbreekt een geschikte combinatie van Windows-ZIP en controlebestand. Bekijk de release op GitHub.",error:"GitHub is momenteel niet bereikbaar. Bekijk de releases rechtstreeks op GitHub.",ready:"Pak de volledige ZIP uit en open rlune.exe op je pc.",btn:"Download",win:"Windows kan een SmartScreen-waarschuwing tonen. Controleer de uitgever voor je de app opent. Stop bij twijfel en meld het op GitHub.",silent:"Audio niet beschikbaar",loading:"Trailer laden…",filmError:"Video niet beschikbaar. Probeer de link hieronder.",previewLabel:"Trailer",direct:"Open video"
},
fr:{
 overview:"Aperçu",features:"Fonctions",first:"Votre bureau,",second:"réinventé.",desc:"Horloges en verre, widgets flottants et fonds animés pour Windows 11.",get:"Obtenir rlune",watch:"Bande-annonce",wall:"Fond d’écran",preview:"Découvrir rlune",clock:"Horloge et widgets",walls:"Fonds d’écran",fav:"Favoris",help:"Aide",privacy:"Confidentialité",fonts:"Polices",
 info:["Choisissez votre horloge et placez vos photos, votre musique et votre calendrier. Cliquez sur l’horloge en haut pour changer de style.","Choisissez une image fixe ou une animation discrète. Essayez les six fonds en cliquant sur les vignettes en haut.","Enregistrez jusqu’à six configurations. Retrouvez en un clic votre fond, votre horloge et vos widgets à leur place."],
 faq:[
 ["De quoi ai-je besoin pour utiliser rlune ?","Un PC Windows 11 avec un processeur x64. Extrayez tout le ZIP dans un dossier accessible en écriture. Gardez le dossier Licenses à côté de rlune.exe et ouvrez l’application. Vous pouvez aussi voir la bande-annonce sur votre téléphone."],
 ["Que faire si Windows affiche un avertissement ?","SmartScreen peut signaler une application récente ou non signée. Vérifiez la source et l’éditeur dans Propriétés → Signatures numériques. Le SHA-256 vérifie l’intégrité du fichier sans authentifier son éditeur. En cas de doute, arrêtez et signalez le problème sur GitHub."],
 ["Puis-je retrouver les icônes de mon bureau ?","Oui. La configuration masque les icônes et laisse vos fichiers en place. Pour les réafficher, utilisez les paramètres de rlune ou faites un clic droit sur le bureau Windows et choisissez Affichage → Afficher les éléments du Bureau."],
 ["Comment mettre rlune à jour ?","À partir de la version 3.8, recherchez les mises à jour dans les paramètres. Si une version compatible est disponible, lancez la mise à jour. Gardez le dossier accessible en écriture pour que rlune puisse télécharger le ZIP, vérifier son empreinte et redémarrer."],
 ["Que transmet ce site à GitHub ?","Le bouton Obtenir rlune demande à GitHub la dernière version publique. GitHub reçoit des données de connexion comme votre adresse IP. Cette page ne contient aucun outil de suivi ni cookie publicitaire. L’hébergeur traite également les requêtes habituelles du site."]],
 lang:"Langue",change:"Changer le style de l’horloge",play:"Lecture",pause:"Pause",motion:"animation du fond",back:"Reculer de 5 secondes",next:"Avancer de 5 secondes",seek:"Position de lecture",close:"Fermer",releases:"Versions sur GitHub",copy:"Copier le lien",copied:"Copié",pc:"Sur mobile ? Gardez le lien pour votre PC.",
 checking:"Recherche de la dernière version sur GitHub…",soon:"rlune est en phase de test. Aucune version Windows publique pour le moment. Suivez les annonces sur GitHub.",incomplete:"Le ZIP Windows ou sa somme de contrôle ne correspond pas à la dernière version. Consultez les notes sur GitHub.",error:"Impossible de contacter GitHub. Vous pouvez consulter les versions directement.",ready:"Extrayez tout le ZIP et ouvrez rlune.exe sur votre PC.",btn:"Télécharger",win:"Windows peut afficher une alerte SmartScreen. Vérifiez l’éditeur avant d’ouvrir l’application. En cas de doute, arrêtez et contactez-nous sur GitHub.",silent:"Audio indisponible",loading:"Chargement…",filmError:"Vidéo indisponible. Essayez le lien ci-dessous.",previewLabel:"Bande-annonce",direct:"Ouvrir la vidéo"
}};
let t=words.en;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const label=(el,text)=>{el.title=text; el.setAttribute('aria-label',text)};
function playback(button,running,extra=''){
 button.querySelector('use').setAttribute('href',running?'#pause':'#play');
 label(button,(running?t.pause:t.play)+extra);
}
// Each of the four digit sheets was rendered by the Windows clock.
const widths=[[188,121,188,188,203,189,188,183,190,188,64],[139,85,144,139,156,139,139,135,140,139,38],[241,60,198,193,197,205,217,222,200,208,40],[243,157,240,228,258,227,231,228,241,231,87]];
const canvas=$('canvas'),sheets=widths.map(()=>new Image());
let face=0,painted='';
function clock(){
 const now=new Date(),time=[now.getHours(),now.getMinutes()].map(n=>('0'+n).slice(-2)).join(':');
 const day=now.toLocaleDateString(document.documentElement.lang,{weekday:'long',month:'long',day:'numeric'});
 $('#date').textContent=day.charAt(0).toUpperCase()+day.slice(1);
 $('#date').dateTime=now.toISOString();
 label($('#clock'),time+' · '+t.change);
 const sprite=sheets[face];
 if(!sprite.src){sprite.onload=clock;sprite.src='clock'+face+'.webp';return}
 if(!sprite.naturalWidth||painted===time+face)return;
 const ids=[...time].map(c=>c===':'?10:Number(c)),w=widths[face],gap=face===1?32:22;
 canvas.width=ids.reduce((x,k)=>x+w[k],0)+gap*4+26;
 const ctx=canvas.getContext('2d');let x=7;
 for(const k of ids){
  if(k===10)x+=6;
  ctx.drawImage(sprite,k*324,0,324,448,Math.round(x+w[k]/2)-162,0,324,448);
  x+=w[k]+gap+(k===10?6:0);
 }
 painted=time+face;
}
$('#clock').onclick=()=>{face=(face+1)%widths.length;clock()};
function tick(){clock();setTimeout(tick,60010-Date.now()%60000)}
tick();
const walls=['Obsidian','Pearl','Cinder','Jade','Tide','Nocturne'],scene=$('.scene'),video=$('.scene video'),motion=$('#motion');
let animate=!reduced.matches,wall=walls[0],onScreen=true;
function wallpaper(){
 const live=wall==='Obsidian';
 motion.hidden=!live;
 const run=live&&animate&&!document.hidden&&onScreen&&!$('#film').open;
 if(run){
  if(!video.src)video.src='obsidian.mp4';
  video.play().catch(e=>{if(e.name!=='AbortError'){animate=false;motion.hidden=video.error!==null;playback(motion,false,' · '+t.motion)}});
 }else video.pause();
 video.style.opacity=live&&video.readyState>=2?1:0;
 playback(motion,animate,' · '+t.motion);
}
video.onplaying=()=>{if(wall==='Obsidian')video.style.opacity=1};
motion.onclick=()=>{animate=!animate;wallpaper()};
document.addEventListener('visibilitychange',wallpaper);
reduced.addEventListener('change',()=>{animate=!reduced.matches; wallpaper()});
new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting;wallpaper()}).observe(scene);
for(const name of walls){
 const btn=document.createElement('button'),img=new Image();
 img.src='swatch-'+name+'.webp';img.alt='';btn.append(img);
 btn.setAttribute('aria-pressed',String(name===wall));label(btn,name);
 btn.onclick=()=>{
  if(wall===name)return;
  wall=name;document.documentElement.dataset.wall=name;
  $('.paper').src=''+name+'.webp';$('#wallname').textContent=name;
  for(const b of all('#choices button'))b.setAttribute('aria-pressed',String(b===btn));
  wallpaper();
  if(!reduced.matches)scene.animate([{opacity:.42},{opacity:1}],{duration:500,easing:'ease-out'});
 };
 $('#choices').append(btn);
}
const shots=['Desktop','Live','Favorites'];
let tab=0;
function feature(index){
 tab=index;
 const buttons=all('#tabs button');
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 $('#screen').src=''+shots[index]+'.webp';
 $('#screen').alt=buttons[index].textContent+' · rlune';
 $('#info').textContent=t.info[index];
}
all('#tabs button').forEach((el,i)=>el.onclick=()=>feature(i));
const sound=$('#theme'),seek=$('#progress'),film=$('#film'),trailer=$('#trailer');
const duration=()=>Number.isFinite(sound.duration)?sound.duration:20.6;
function sync(){
 const ratio=sound.currentTime/duration();
 seek.value=String(Math.round(ratio*1000));seek.style.setProperty('--pos',ratio*100+'%');
}
function music(){
 playback($('#audio'),!sound.paused,' · Silverline');sync();
}
sound.onpause=sound.onplay=music;sound.ontimeupdate=sync;
$('#audio').onclick=()=>{
 if(sound.paused)sound.play().catch(()=>label($('#audio'),t.silent));
 else sound.pause();
};
$('#back').onclick=()=>sound.currentTime=Math.max(0,sound.currentTime-5);
$('#next').onclick=()=>sound.currentTime=Math.min(duration(),sound.currentTime+5);
seek.oninput=()=>{sound.currentTime=seek.value/1000*duration();sync()};
const filmstate=$('#filmstate');
function filmStatus(message=''){
 filmstate.textContent=message;
 filmstate.hidden=!message;
}
trailer.onplaying=trailer.onloadeddata=()=>filmStatus();
trailer.onerror=()=>{if(film.open)filmStatus(t.filmError)};
// Choose once per opening, so rotating a phone never skips a beat.
$('#watch').onclick=()=>{
 sound.pause();
 const portrait=matchMedia('(orientation: portrait)').matches;
 const clip=portrait?'rlune-Silverline-Mobile.mp4':'rlune-Silverline-Desktop.mp4';
 film.classList.toggle('vertical',portrait);
 $('#openfilm').href=clip;
 if(trailer.getAttribute('src')!==clip||trailer.error){filmStatus(t.loading);trailer.src=clip}
 else trailer.currentTime=0;
 film.showModal();wallpaper();
 trailer.play().catch(()=>{
  if(!film.open)return;
  filmStatus(trailer.error?t.filmError:'');
  trailer.focus();
 });
};
film.onclose=()=>{
 trailer.pause();filmStatus();wallpaper();
};
for(const d of all('dialog')){
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
}
const dl=$('#download'),file=$('#file'),hash=$('#checksum');
let request;
dl.onclose=()=>request?.abort();
async function download(){
 $('#status').textContent=t.checking;
 file.hidden=hash.hidden=$('#url').hidden=true;
 file.removeAttribute('href');hash.removeAttribute('href');
 $('#copy span').textContent=t.copy;
 dl.showModal();
 const query=request=new AbortController();
 const timeout=setTimeout(()=>query.abort(),6000);
 try{
  const res=await fetch('https://api.github.com/repos/I-xln/rlune-/releases/latest',{credentials:'omit',referrerPolicy:'no-referrer',signal:query.signal,cache:'no-cache'});
  if(query!==request)return;
  if(res.status===404){$('#status').textContent=t.soon;return}
  if(!res.ok)throw Error();
  const build=compatibleRelease(await res.json());
  if(query!==request)return;
  if(!build){$('#status').textContent=t.incomplete;return}
  file.href=build.zip;hash.href=build.sha;
  file.textContent=t.btn+' rlune '+build.version+' · ZIP';
  $('#status').textContent=t.ready;
  file.hidden=hash.hidden=false;
 }catch{if(query===request)$('#status').textContent=t.error}
 finally{clearTimeout(timeout)}
}
for(const btn of all('[data-download]'))btn.onclick=download;
$('#copy').onclick=async()=>{
 const url=new URL('./',location.href).href;
 try{await navigator.clipboard.writeText(url);$('#copy span').textContent=t.copied}
 catch{const field=$('#url');field.value=url;field.hidden=false;field.focus();field.select()}
};
function translate(){
 const lang=$('#lang').value;
 t=words[lang];document.documentElement.lang=lang;
 document.title='rlune — '+t.first+' '+t.second;
 for(const n of all('[data-t]'))n.textContent=t[n.dataset.t];
 for(const c of all('.close'))label(c,t.close);
 label(seek,t.seek);$('#trailer-title').textContent='rlune · '+t.previewLabel;
 label($('#lang'),t.lang);label($('#back'),t.back);label($('#next'),t.next);
 $('#choices').setAttribute('aria-label',t.walls);$('#tabs').setAttribute('aria-label',t.features);
 const qs=$('#questions');qs.replaceChildren();
 for(const [q,a] of t.faq){
  const row=document.createElement('details'),head=document.createElement('summary'),p=document.createElement('p');
  head.textContent=q;p.textContent=a;row.append(head,p);qs.append(row);
 }
 clock();music();wallpaper();feature(tab);
}
$('#lang').onchange=translate; translate();
