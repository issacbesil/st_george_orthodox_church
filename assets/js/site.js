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
 ['I will lift up my eyes to the hills. Where does my help come from? My help comes from Yahweh, who made heaven and earth.','Psalm 121:1–2'],
 ['Be faithful to death, and I will give you the crown of life.','Revelation 2:10'],
 ['Come to me, all you who labor and are heavily burdened, and I will give you rest.','Matthew 11:28'],
 ['Peace I leave with you. My peace I give to you; not as the world gives, give I to you.','John 14:27'],
 ['Be still, and know that I am God.','Psalm 46:10'],
 ['I can do all things through Christ, who strengthens me.','Philippians 4:13'],
 ['Be strong and courageous. Don’t be afraid. Don’t be dismayed, for Yahweh your God is with you wherever you go.','Joshua 1:9']
];
(function(){ const el=$('#verse'); if(!el) return; const d=new Date(), i=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5)%VERSES.length;
  el.querySelector('blockquote').textContent='“'+VERSES[i][0]+'”'; el.querySelector('cite').textContent='— '+VERSES[i][1];
  el.querySelector('.dt').textContent=d.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'}); })();
// give modal
document.querySelectorAll('[data-give]').forEach(b=>b.addEventListener('click',e=>{ if(PARISH.giveLink){ b.href=PARISH.giveLink; b.target='_blank'; return; } e.preventDefault(); $('#giveModal').classList.add('open'); }));
const gm=$('#giveModal'); if(gm){ gm.querySelector('.x').onclick=()=>gm.classList.remove('open'); gm.onclick=e=>{ if(e.target===gm) gm.classList.remove('open'); }; }
// contact form -> WhatsApp or email
(function(){ const f=$('#msgForm'); if(!f) return; f.onsubmit=e=>{ e.preventDefault();
  const t=`${PARISH.name}\nFrom: ${f.n.value}\nPhone: ${f.p.value}\nAbout: ${f.s.value}\n\n${f.m.value}`;
  if(PARISH.whatsapp) location.href='https://wa.me/'+PARISH.whatsapp+'?text='+encodeURIComponent(t);
  else if(PARISH.email) location.href='mailto:'+PARISH.email+'?subject='+encodeURIComponent('Message: '+f.s.value)+'&body='+encodeURIComponent(t);
  else { $('#formNote').textContent='Sample site: messages will go to the parish office once its WhatsApp or email is added.'; } }; })();
