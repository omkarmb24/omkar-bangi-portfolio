/* ====== EDIT YOUR DETAILS HERE ====== */
const ME={name:"YOUR NAME",role:"Product Designer",email:"omkaribg108@gmail.com",phone:"+91 00000 00000",logo:"omlogo.svg",
socials:[["LinkedIn","in","https://linkedin.com/in/yourname"],["GitHub","GH","https://github.com/yourname"],["Instagram","IG","https://instagram.com/yourname"],["Behance","Bē","https://behance.net/yourname"],["X / Twitter","X","https://x.com/yourname"]]};
/* ===================================== */
const pg=location.pathname.split('/').pop()||'index.html';
const L=(h,t)=>`<a href="${h}" class="${pg==h?'on':''}">${t}</a>`;
document.head.insertAdjacentHTML('beforeend','
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Allura&family=Inter:wght@400;600&display=swap" rel="stylesheet">');
document.body.insertAdjacentHTML('afterbegin',`<header>
    <nav>${L('index.html','Home')}${L('works.html','Works')}</nav><a href="index.html" class="logo"><img src="${ME.logo}" alt="" onerror="this.remove()">${ME.name.split(' ')[0]}</a>
    <nav>${L('resume.html','Resume')}${L('contact.html','Contact')}${L('about.html','About')}</nav>
</header>`);
const f=document.querySelector('footer');if(f)f.innerHTML=`© ${new Date().getFullYear()} ${ME.name}. All rights reserved.`;
document.querySelectorAll('[data-me]').forEach(e=>e.textContent=ME[e.dataset.me]);
const sc=document.getElementById('soc');
if(sc)sc.innerHTML=ME.socials.map(s=>`<a class="glass soc" href="${s[2]}" target="_blank"><b>${s[1]}</b>${s[0]}</a>`).join('');
/* loader: logo + progress 0→100, then zoom-out */
document.body.classList.add('loading');
const ld=document.createElement('div');ld.id='loader';
ld.innerHTML=`<img src="${ME.logo}" alt="" onerror="this.remove()">
<div class="bar"><i></i></div>
<div id="pct">0%</div>`;
document.body.append(ld);
let p=0;const t=setInterval(()=>{p=Math.min(100,p+Math.ceil(Math.random()*7));ld.querySelector('i').style.width=p+'%';pct.textContent=p+'%';
if(p>=100){clearInterval(t);setTimeout(()=>{document.body.classList.remove('loading');ld.style.opacity=0;setTimeout(()=>ld.remove(),900)},350)}},60);
/* scroll reveal + skill bars + parallax */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('em').forEach(b=>b.style.width=b.dataset.w+'%')}}),{threshold:.2});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const big=document.querySelector('.big'),me=document.querySelector('.me');
addEventListener('scroll',()=>{const y=scrollY;if(big){big.style.transform=`translateX(-50%) translateY(${y*.35}px) scale(${1+y/2500})`;me.style.transform=`translateY(${y*.12}px)`}});
/* project folders → zoom-open modal */
const md=document.getElementById('modal');
document.querySelectorAll('.folder').forEach(fo=>fo.onclick=()=>{md.querySelector('.box').innerHTML=`<button class="x" onclick="modal.classList.remove('open')">×</button><img src="${fo.dataset.img}" alt="">
<h2>${fo.dataset.t}</h2>
<p style="color:#bbb;line-height:1.7">${fo.dataset.d}</p><a class="btn" href="${fo.dataset.l}" target="_blank">Visit project</a>`;md.classList.add('open')});
if(md)md.onclick=e=>{if(e.target==md)md.classList.remove('open')};
