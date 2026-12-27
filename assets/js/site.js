/* ===== Parish settings: edit here ===== */
const PARISH = {
  name: 'St. George Orthodox Valiyapally, Puthuppady',
  whatsapp: '',        // add the parish office WhatsApp number (digits, e.g. 9194xxxxxxxx)
  email: '',           // add the parish email
  giveLink: ''         // paste a UPI / Razorpay / donation page link to switch on online giving
};
/* ===================================== */
const $=s=>document.querySelector(s);
window.addEventListener('scroll',()=>$('#nav').classList.toggle('scrolled',scrollY>40));
$('#menuBtn').onclick=()=>$('#links').classList.toggle('open');
document.querySelectorAll('#links a').forEach(a=>a.addEventListener('click',()=>$('#links').classList.remove('open')));
$('#yr').textContent=new Date().getFullYear();
// verse of the day (World English Bible, public domain)
const VERSES=[
 ['ഞാൻ എന്റെ കണ്ണു പർവ്വതങ്ങളിലേക്കു ഉയർത്തുന്നു; എനിക്കു സഹായം എവിടെനിന്നു വരും? എന്റെ സഹായം ആകാശവും ഭൂമിയും ഉണ്ടാക്കിയ യഹോവയിങ്കൽനിന്നു വരുന്നു.','സങ്കീർത്തനങ്ങൾ 121:1–2','I will lift up my eyes to the hills. Where does my help come from? My help comes from Yahweh, who made heaven and earth.','Psalm 121:1–2'],
 ['മരണപര്യന്തം വിശ്വസ്തനായിരിക്ക; എന്നാൽ ഞാൻ ജീവകിരീടം നിനക്കു തരും.','വെളിപ്പാടു 2:10','Be faithful to death, and I will give you the crown of life.','Revelation 2:10'],
 ['അദ്ധ്വാനിക്കുന്നവരും ഭാരം ചുമക്കുന്നവരുമായുള്ളോരേ, എല്ലാവരും എന്റെ അടുക്കൽ വരുവിൻ; ഞാൻ നിങ്ങളെ ആശ്വസിപ്പിക്കും.','മത്തായി 11:28','Come to me, all you who labor and are heavily burdened, and I will give you rest.','Matthew 11:28'],
 ['സമാധാനം ഞാൻ നിങ്ങൾക്കു തന്നേച്ചു പോകുന്നു; എന്റെ സമാധാനം ഞാൻ നിങ്ങൾക്കു തരുന്നു; ലോകം തരുന്നതുപോലെ അല്ല ഞാൻ നിങ്ങൾക്കു തരുന്നതു.','യോഹന്നാൻ 14:27','Peace I leave with you. My peace I give to you; not as the world gives, give I to you.','John 14:27'],
 ['മിണ്ടാതിരുന്നു ഞാൻ ദൈവമെന്നു അറിഞ്ഞുകൊൾവിൻ.','സങ്കീർത്തനങ്ങൾ 46:10','Be still, and know that I am God.','Psalm 46:10'],
 ['എന്നെ ശക്തനാക്കുന്നവൻ മുഖാന്തരം ഞാൻ സകലത്തിന്നും മതിയാകുന്നു.','ഫിലിപ്പിയർ 4:13','I can do all things through Christ, who strengthens me.','Philippians 4:13'],
 ['ബലവും ധൈര്യവുമുള്ളവനായിരിക്ക; ഭ്രമിക്കരുതു, ഭയപ്പെടരുതു; നീ പോകുന്നേടത്തൊക്കെയും നിന്റെ ദൈവമായ യഹോവ നിന്നോടുകൂടെ ഉണ്ടു.','യോശുവ 1:9','Be strong and courageous. Don’t be afraid. Don’t be dismayed, for Yahweh your God is with you wherever you go.','Joshua 1:9']
];
(function(){ const el=$('#verse'); if(!el) return; const d=new Date(), i=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)%VERSES.length, v=VERSES[i];
  el.querySelector('blockquote').textContent='“'+v[0]+'”'; el.querySelector('cite').textContent='— '+v[1]+' · '+v[3];
  el.querySelector('.ven').textContent='“'+v[2]+'”';
  el.querySelector('.dt').textContent=d.toLocaleDateString('ml-IN',{weekday:'long',day:'numeric',month:'long'}); })();
// give modal
document.querySelectorAll('[data-give]').forEach(b=>b.addEventListener('click',e=>{ if(PARISH.giveLink){ b.href=PARISH.giveLink; b.target='_blank'; return; } e.preventDefault(); $('#giveModal').classList.add('open'); }));
const gm=$('#giveModal'); if(gm){ gm.querySelector('.x').onclick=()=>gm.classList.remove('open'); gm.onclick=e=>{ if(e.target===gm) gm.classList.remove('open'); }; }
// contact form -> WhatsApp or email
(function(){ const f=$('#msgForm'); if(!f) return; f.onsubmit=e=>{ e.preventDefault();
  const t=`${PARISH.name}\nFrom: ${f.n.value}\nPhone: ${f.p.value}\nAbout: ${f.s.value}\n\n${f.m.value}`;
  if(PARISH.whatsapp) location.href='https://wa.me/'+PARISH.whatsapp+'?text='+encodeURIComponent(t);
  else if(PARISH.email) location.href='mailto:'+PARISH.email+'?subject='+encodeURIComponent('Message: '+f.s.value)+'&body='+encodeURIComponent(t);
  else { $('#formNote').textContent='സാമ്പിൾ സൈറ്റ്: ഇടവകയുടെ WhatsApp / ഇമെയിൽ ചേർത്താലുടൻ സന്ദേശങ്ങൾ ഓഫീസിലെത്തും. (Sample site: not connected yet.)'; } }; })();
