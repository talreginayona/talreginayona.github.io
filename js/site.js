{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const els=document.querySelectorAll('.story .rv,.treats .rv,.gal .rv,.tst .rv,.faq .rv,.contact .rv,.reach .rv');
if(still||!('IntersectionObserver' in window))els.forEach(e=>e.classList.add('on'));
else{let n=0;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.transitionDelay=(n++%2)*0.15+'s';e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.2});els.forEach(e=>io.observe(e))}
}


{
const I={
 reiki:'<circle cx="24" cy="24" r="6"/><circle cx="24" cy="24" r="12" stroke-dasharray="1 3"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2"/>',
 candle:'<path d="M24 6c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z"/><path d="M24 14c1 1.5 2 3 2 4a2 2 0 0 1-4 0c0-1 1-2.5 2-4z"/><rect x="18" y="24" width="12" height="18" rx="1"/><path d="M14 42h20"/>',
 spiral:'<path d="M24 24c0-2 2-3 3.5-2s2 4-.5 5.5-6.5.5-7-3.5 3-8 8-8 9.5 4 9.5 9-4.5 11-11.5 11S12.5 31 12.5 24 18 10.5 25 10.5s15 5.5 15 14"/>',
 tarot:'<rect x="12" y="6" width="24" height="36" rx="2"/><rect x="15" y="9" width="18" height="30" rx="1" stroke-opacity=".5"/><path d="M24 15l2.2 5.8 6 .2-4.8 3.8 1.8 6-5.2-3.5-5.2 3.5 1.8-6-4.8-3.8 6-.2z"/>',
 eye:'<path d="M5 24c5-8 12-12 19-12s14 4 19 12c-5 8-12 12-19 12S10 32 5 24z"/><circle cx="24" cy="24" r="6"/><circle cx="24" cy="24" r="2" fill="currentColor"/><path d="M24 4v4M24 40v4M10 9l2.5 3M38 9l-2.5 3M10 39l2.5-3M38 39l-2.5-3"/>',
 home:'<path d="M8 22L24 9l16 13"/><path d="M12 19v21h24V19"/><path d="M20 40v-9h8v9"/><path d="M28 5.5a4 4 0 1 0 4.5 5.2 3.2 3.2 0 1 1-4.5-5.2z"/><path d="M38 28l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>'
};
const T=[
 {k:'reiki',n:'I',t:'רייקי',d:"טיפול אנרגטי עמוק להפחתת סטרס, ריפוי כאבים פיזיים ורגשיים ואיזון מרכזי האנרגיה (הצ'אקרות) בגוף."},
 {k:'candle',n:'II',t:'נרות הופי',d:'טיפול שמגיע משבט ההופי שבצפון אריזונה.<br>מטפל בהוצאת נוזלים מהאוזניים, סינוסים, ורטיגו, טינטון, שיווי משקל, ליחה מוגברת.<br>מונע מיגרנות ועוד.'},
 {k:'spiral',n:'III',t:'שחזור גלגולים',d:'טיפול חווייתי ועמוק המאפשר לצלול אל העבר, להבין את שורש הדפוסים והחסימות בחייך הנוכחיים ולשחרר קשרים קארמתיים.'},
 {k:'tarot',n:'IV',t:'קריאה בקלפי טארוט',d:'ייעוץ, הכוונה וקבלת מסרים מדויקים בכל תחומי החיים: זוגיות, קריירה, פרנסה ובריאות, דרך חוכמת הקלפים.'},
 {k:'eye',n:'V',t:'טיהור, הגנה ופתיחת מזל',s:'ניקוי בעופרת',d:'מטפל בפחדים וחרדות.<br>עוזר לשינה טובה.<br>מנקה אנרגיות.<br>מסיר חסימות.<br>פותח את המזל ומסיר עין הרע.'},
 {k:'home',n:'VI',t:'טיהור בתים ועסקים',d:'ניקוי אנרגטי יסודי של המרחב שלכם, מגורים או עבודה, כדי לגרש אנרגיות כבדות ולהזמין שפע, הצלחה, בריאות והרמוניה.'}
];
const ic=k=>`<svg class="sym" viewBox="0 0 48 48" aria-hidden="true">${I[k]}</svg>`;
const g=document.getElementById('tgrid'),deck=document.getElementById('deck');
g.innerHTML=T.map(x=>`<div class="card" tabindex="0" role="button" aria-label="${x.t}"><div class="in"><div class="f"><span class="num">${x.n}</span>${ic(x.k)}<h3>${x.t}</h3></div><div class="b"><h3>${x.t}</h3>${x.s?`<span class="sub">${x.s}</span>`:''}<p>${x.d}</p></div></div></div>`).join('');
g.addEventListener('click',e=>{const c=e.target.closest('.card');if(c)c.classList.toggle('flip')});
g.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('card')){e.preventDefault();e.target.classList.toggle('flip')}});
let h='';for(let i=0;i<60;i++)h+=`<i style="top:${Math.random()*100}%;left:${Math.random()*100}%;animation-delay:${(Math.random()*4).toFixed(2)}s"></i>`;document.getElementById('tstars').innerHTML=h;['hstars','sstars'].forEach(id=>{let k='';for(let i=0;i<45;i++)k+=`<i style="top:${Math.random()*100}%;left:${Math.random()*100}%;animation-delay:${(Math.random()*4).toFixed(2)}s"></i>`;document.getElementById(id).innerHTML=k});
let used=false,armed=true,tm;const end=()=>{clearTimeout(tm);deck.classList.remove('intro')};
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{const r=es[0].intersectionRatio;if(r===0||!es[0].isIntersecting){end();armed=true;return}if(r>=.3&&armed&&!used){armed=false;deck.classList.add('intro');clearTimeout(tm);tm=setTimeout(end,2600)}},{threshold:[0,.3]});io.observe(g.firstElementChild)}
deck.addEventListener('click',()=>{used=true;end()});
}


{
const $=i=>document.getElementById(i);
$('yr').textContent=new Date().getFullYear();
const dlg=$('dlg');
document.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;e.preventDefault();const t=$(b.dataset.d).content.cloneNode(true);const h=t.querySelector('h3');$('dt').textContent=h.textContent;h.remove();$('dbody').replaceChildren(t);dlg.showModal();dlg.scrollTop=0});
$('dx').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
const name=$('name'),treat=$('treat'),agree=$('agree'),send=$('send');
const url=()=>{let m=`שלום טל, שמי ${name.value.trim()}, ואשמח לשמוע פרטים על ${treat.value}.`;return 'https://wa.me/972507411665?text='+encodeURIComponent(m)};
const check=()=>{const a=!!name.value.trim(),b=!!treat.value,c=agree.checked;$('fName').classList.toggle('bad',!a);$('fTreat').classList.toggle('bad',!b);$('fAgree').classList.toggle('bad',!c);name.setAttribute('aria-invalid',!a);treat.setAttribute('aria-invalid',!b);agree.setAttribute('aria-invalid',!c);return a&&b&&c?null:(!a?name:!b?treat:agree)};
const sync=()=>{send.href=url();if(document.querySelector('form .bad'))check()};
['input','change'].forEach(ev=>$('frm').addEventListener(ev,sync));
send.addEventListener('click',e=>{const bad=check();if(bad){e.preventDefault();bad.focus();return}send.href=url();$('ok').style.display='block'});
$('frm').addEventListener('submit',e=>e.preventDefault());
sync();
}


(()=>{const lb=document.getElementById('lb'),im=document.getElementById('lbi');
document.querySelectorAll('.ph').forEach(b=>b.addEventListener('click',()=>{im.src=b.dataset.src;im.alt=b.querySelector('img').alt;lb.showModal()}));
document.getElementById('lbx').addEventListener('click',()=>lb.close());
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});})();


(()=>{const b=document.getElementById('tmore'),c=document.getElementById('tcols');b.addEventListener('click',()=>{const o=c.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'פחות המלצות':'לעוד המלצות';if(!o)document.getElementById('testimonials').scrollIntoView({behavior:'smooth'})})})();


document.querySelectorAll('.fqq').forEach(b=>b.addEventListener('click',()=>{const o=b.parentElement.classList.toggle('open');b.setAttribute('aria-expanded',o)}));


(()=>{document.querySelectorAll('.fab,.ax').forEach(fab=>{const sel='.hero .btn,.send,.mapoff button,.rbtn a,#frm input,#frm select,#frm label,.tmore,.fqq,.rinfo a.v,footer .lnk,.card';let t=0;
function chk(){t=0;fab.classList.remove('away');if(fab.classList.contains('open'))return;const f=fab.getBoundingClientRect();const hit=[...document.querySelectorAll(sel)].some(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>f.left-6&&r.left<f.right+6&&r.bottom>f.top-6&&r.top<f.bottom+6});fab.classList.toggle('away',hit)}
addEventListener('scroll',()=>{if(!t)t=requestAnimationFrame(chk)},{passive:true});addEventListener('resize',chk);chk();
})})();
{
const H=document.documentElement,b=document.getElementById('axb'),pn=document.getElementById('axp'),bs=pn.querySelectorAll('[data-a]');
let on=[];try{on=JSON.parse(localStorage.getItem('tal-a11y')||'[]')}catch(e){}
const apply=()=>{bs.forEach(x=>{const k=x.dataset.a,v=on.includes(k);H.classList.toggle('a-'+k,v);x.setAttribute('aria-pressed',v)});try{localStorage.setItem('tal-a11y',JSON.stringify(on))}catch(e){}};
const open=v=>{pn.hidden=!v;b.setAttribute('aria-expanded',v);b.closest('.ax').classList.toggle('open',v)};
b.addEventListener('click',()=>open(pn.hidden));
bs.forEach(x=>x.addEventListener('click',()=>{const k=x.dataset.a;on=on.includes(k)?on.filter(i=>i!==k):[...on,k];apply()}));
document.getElementById('axr').addEventListener('click',()=>{on=[];apply()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pn.hidden){open(false);b.focus()}});
document.addEventListener('click',e=>{if(!pn.hidden&&!e.target.closest('.ax'))open(false)});
apply();
}
{
const nav=document.getElementById('nav'),nb=document.getElementById('nbtn'),as=[...document.querySelectorAll('.nlinks a')];
const set=v=>{nav.classList.toggle('open',v);nb.setAttribute('aria-expanded',v)};
nb.addEventListener('click',()=>set(!nav.classList.contains('open')));
const off=()=>parseInt(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
as.forEach(a=>a.addEventListener('click',e=>{const el=document.querySelector(a.getAttribute('href'));set(false);if(!el)return;e.preventDefault();
 const sm=!matchMedia('(prefers-reduced-motion: reduce)').matches;const go=b=>scrollTo({top:el.getBoundingClientRect().top+scrollY-(el.id==='top'?0:off()),behavior:b});go(sm?'smooth':'instant');
 let n=0;const fix=()=>{const d=el.getBoundingClientRect().top-(el.id==='top'?0:off());if(Math.abs(d)>4){go('instant')}if(++n<4)setTimeout(fix,500)};setTimeout(fix,900);
 try{history.replaceState(null,'','#'+el.id)}catch(x){}}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){set(false);nb.focus()}});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('.nav'))set(false)});
let r=0;const upd=()=>{r=0;nav.classList.toggle('solid',scrollY>40);let cur=as[0];for(const a of as){const el=document.querySelector(a.getAttribute('href'));if(el&&el.getBoundingClientRect().top<=innerHeight*0.35)cur=a}as.forEach(a=>a.classList.toggle('cur',a===cur))};
addEventListener('scroll',()=>{if(!r)r=requestAnimationFrame(upd)},{passive:true});upd();
}
{
const ck=document.getElementById('ck'),H=document.documentElement,fr=document.querySelector('#rmap iframe'),off=document.getElementById('mapoff');
const map=()=>{if(!fr.src)fr.src=fr.dataset.src;fr.hidden=false;off.hidden=true};
let c=null;try{c=localStorage.getItem('tal-cookies')}catch(e){}
const save=v=>{try{localStorage.setItem('tal-cookies',v)}catch(e){}};
const show=v=>{ck.hidden=!v;H.classList.toggle('ckon',v)};
if(c==='all')map();if(!c)show(true);
document.getElementById('ckok').addEventListener('click',()=>{save('all');show(false);map()});
document.getElementById('ckno').addEventListener('click',()=>{save('basic');show(false)});
document.getElementById('mapon').addEventListener('click',map);
document.getElementById('ckset').addEventListener('click',()=>show(true));
}
