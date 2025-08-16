// Config: edit once
const CONFIG = {
  PHONE: '+15550100',
  PHONE_DISPLAY: '(555) 0100',
  ADDRESS: '123 Crown St, Your City, VA',
  MAP_QUERY: '123%20Crown%20St%20Your%20City%20VA',
  FORMSPREE_CONTACT: 'your-id',
  FORMSPREE_BOOKING: 'your-id-book',
};

// Hydrate links from config
document.addEventListener('DOMContentLoaded', () => {
  const phoneLink = document.getElementById('phoneLink'); if(phoneLink){ phoneLink.href = `tel:${CONFIG.PHONE}`; phoneLink.textContent = CONFIG.PHONE_DISPLAY; }
  document.querySelectorAll('a[href^="tel:"]').forEach(a => { a.href = `tel:${CONFIG.PHONE}`; });
  const dir = document.getElementById('dirLink'); if(dir){ dir.href = `https://www.google.com/maps/search/?api=1&query=${CONFIG.MAP_QUERY}`; }
  const maps = document.getElementById('mapsLink'); if(maps){ maps.href = `https://www.google.com/maps/search/?api=1&query=${CONFIG.MAP_QUERY}`; }
  const call = document.getElementById('callLink'); if(call){ call.href = `tel:${CONFIG.PHONE}`; }
  const addrText = document.getElementById('addrText'); if(addrText){ addrText.textContent = decodeURIComponent(CONFIG.MAP_QUERY).replace(/%20/g,' '); }
  document.getElementById('year').textContent = new Date().getFullYear();
});

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if(savedTheme){ root.setAttribute('data-theme', savedTheme); }
themeToggle?.addEventListener('click', ()=>{
  const current = root.getAttribute('data-theme') || 'auto';
  const next = current === 'light' ? 'auto' : 'light';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const mobile = document.getElementById('mobile-menu');
toggle?.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!expanded));
  mobile.hidden = expanded; mobile.style.display = expanded ? 'none' : 'block';
});

// Intersection reveal
const io = new IntersectionObserver((ents)=>{ for(const e of ents){ if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target);} } },{threshold:.1});
document.querySelectorAll('.fade-in').forEach(el=>io.observe(el));

// Scrollspy (optional minimal)
const sections = ['services','barbers','gallery','reviews','faq','contact','hours'];
const linkMap = new Map(sections.map(id=>[id, document.querySelector(`.links a[href="#${id}"]`)]));
const spy = new IntersectionObserver((ents)=>{
  ents.forEach(e=>{
    if(e.isIntersecting){
      linkMap.forEach(l=>l?.classList.remove('active'));
      const id = e.target.getAttribute('id');
      linkMap.get(id)?.classList.add('active');
    }
  })
},{rootMargin:'-60% 0px -35% 0px', threshold:0});
sections.forEach(id=>{ const el=document.getElementById(id); if(el) spy.observe(el); });

// Service filters + search
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('#serviceGrid .card');
const search = document.getElementById('serviceSearch');
let activeFilter = 'all';
function matches(card){
  const tags = card.dataset.tags || '';
  const text = (card.innerText || '').toLowerCase();
  const q = (search?.value || '').toLowerCase().trim();
  const tagOk = activeFilter==='all' || tags.includes(activeFilter);
  const textOk = !q || text.includes(q);
  return tagOk && textOk;
}
function renderCards(){ cards.forEach(card=>{ card.style.display = matches(card) ? 'block' : 'none'; }); }
chips.forEach(ch=>ch.addEventListener('click',()=>{
  chips.forEach(c=>c.classList.remove('active')); ch.classList.add('active');
  activeFilter = ch.dataset.filter || 'all';
  renderCards();
}));
search?.addEventListener('input', renderCards);
renderCards();

// Estimator
const serviceSel = document.getElementById('serviceSel');
const addonsSel = document.getElementById('addonsSel');
const estTotal = document.getElementById('estTotal');
function calc(){ if(estTotal) estTotal.textContent = `$${(+serviceSel.value)+(+addonsSel.value)}`; }
serviceSel?.addEventListener('change', calc); addonsSel?.addEventListener('change', calc); calc();

// Gallery carousel
const track = document.getElementById('track');
let idx = 0; const slides = 3;
function go(n){ idx=(n+slides)%slides; if(track) track.style.transform = `translateX(-${idx*100}%)`; }
document.querySelector('.prev')?.addEventListener('click',()=>go(idx-1));
document.querySelector('.next')?.addEventListener('click',()=>go(idx+1));
let auto = setInterval(()=>go(idx+1), 4000);
track?.addEventListener('pointerdown', ()=>{ clearInterval(auto); });

// Reviews carousel
const rTrack = document.getElementById('reviewsTrack');
let ridx = 0; const rslides = rTrack ? rTrack.children.length : 0;
function rgo(n){ if(!rTrack) return; ridx=(n+rslides)%rslides; rTrack.style.transform = `translateX(-${ridx*100}%)`; }
document.getElementById('revPrev')?.addEventListener('click', ()=>rgo(ridx-1));
document.getElementById('revNext')?.addEventListener('click', ()=>rgo(ridx+1));
let rauto = setInterval(()=>rgo(ridx+1), 5500);
rTrack?.addEventListener('pointerdown', ()=>{ clearInterval(rauto); });

// Booking modal
const booking = document.getElementById('booking');
const openers = ['openBooking','openBookingMobile','openBookingHero','openBookingHours','openBookingAction']
  .map(id=>document.getElementById(id)).filter(Boolean);
openers.forEach(btn=>btn.addEventListener('click', (e)=>{ e.preventDefault(); booking.showModal(); }));
document.querySelectorAll('[data-barber]')?.forEach(b=>b.addEventListener('click', (e)=>{ e.preventDefault(); booking.showModal(); document.getElementById('bkBarber').value = b.dataset.barber; }));

document.getElementById('submitBooking')?.addEventListener('click', async (e)=>{
  e.preventDefault();
  const data = {
    service: document.getElementById('bkService').value,
    barber:  document.getElementById('bkBarber').value,
    date:    document.getElementById('bkDate').value,
    time:    document.getElementById('bkTime').value,
    name:    document.getElementById('bkName').value,
    phone:   document.getElementById('bkPhone').value,
    notes:   document.getElementById('bkNotes').value,
    _subject: 'New booking request',
    _replyto: document.getElementById('bkPhone').value
  };
  const endpoint = CONFIG.FORMSPREE_BOOKING;
  if(endpoint === 'your-id-book'){
    alert('Set CONFIG.FORMSPREE_BOOKING to your real Formspree form ID. Data logged to console for now.');
    console.log('Booking request (demo)', data);
    booking.close();
    return;
  }
  try{
    const res = await fetch(`https://formspree.io/f/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    });
    if(res.ok){
      alert('Thanks! We\'ll text to confirm your appointment.');
      booking.close();
    } else {
      const msg = await res.text();
      alert('Could not submit booking. ' + msg);
    }
  } catch(err){
    alert('Network error submitting booking.');
    console.error(err);
  }
});

// Open/Closed pill
function isOpenNow(){
  const now = new Date();
  const day = now.getDay(); // 0=Sun
  const minutes = now.getHours()*60 + now.getMinutes();
  let open=false; let openM=0, closeM=0;
  if(day>=1 && day<=5){ openM=10*60; closeM=19*60; }
  else if(day===6){ openM=9*60; closeM=18*60; }
  else { return {open:false}; }
  open = minutes>=openM && minutes<=closeM;
  return {open, openM, closeM};
}
function fmt(m){ const h=Math.floor(m/60); const mm=String(m%60).padStart(2,'0'); const ampm=h>=12?'PM':'AM'; const h12=((h+11)%12)+1; return `${h12}:${mm} ${ampm}` }
const status = document.getElementById('open-status');
function renderStatus(){ const s=isOpenNow(); if(!status) return; status.textContent = s.open ? `Open now · Until ${fmt(s.closeM)}` : 'Closed now'; }
renderStatus(); setInterval(renderStatus, 60000);

// Back to top
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', ()=>{ toTop?.classList.toggle('show', window.scrollY > 800); });
toTop?.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

// Cookie banner
const cookie = document.getElementById('cookie');
if(!localStorage.getItem('cookie-ok')){ cookie.style.display='block'; }
document.getElementById('acceptCookies')?.addEventListener('click', ()=>{ localStorage.setItem('cookie-ok','1'); cookie.remove(); });
