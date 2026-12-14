/* ===== EDIT YOUR DETAILS HERE ===== */
const ME = {
    name: "Omkar Bangi",
    role: "Product Designer",
    email: "omkaribg108@gmail.com",
    phone: "+91 8867922357",
    logo: "omlogo.svg",
    socials: [
        ["LinkedIn", "in", "https://linkedin.com/in/yourname"],
        ["GitHub", "GH", "https://github.com/yourname"],
        ["Instagram", "IG", "https://instagram.com/yourname"],
        ["Behance", "Bē", "https://behance.net/yourname"],
        ["X / Twitter", "X", "https://x.com/yourname"]
    ]
};

/* ===== HEADER + FOOTER (same on every page) ===== */
const pg = location.pathname.split('/').pop() || 'index.html';
const link = (h, t) => `<a href="${h}" class="${pg==h?'on':''}">${t}</a>`;
document.head.insertAdjacentHTML('beforeend', `<link rel="icon" href="${ME.logo}"><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;800&family=Inter:wght@400;500;600&family=Allura&display=swap" rel="stylesheet">`);
document.body.insertAdjacentHTML('afterbegin', `<header><a href="index.html" class="logo"><img src="${ME.logo}" alt="Logo"></a><nav class="menu" id="menu">${link('index.html','Home')}${link('about.html','About')}${link('works.html','Works')}${link('resume.html','Resume')}${link('contact.html','Contact')}</nav><button class="burger" aria-label="Menu" onclick="menu.classList.toggle('open')">☰</button></header>`);
const ft = document.querySelector('footer');
if (ft) ft.innerHTML = `© ${new Date().getFullYear()} ${ME.name}. All rights reserved.`;
document.querySelectorAll('[data-me]').forEach(e => e.textContent = ME[e.dataset.me]);
document.querySelectorAll('[data-mail]').forEach(a => a.href = 'mailto:' + ME.email);
document.querySelectorAll('[data-tel]').forEach(a => a.href = 'tel:' + ME.phone.replace(/\s/g, ''));
const sc = document.getElementById('soc');
if (sc) sc.innerHTML = ME.socials.map((s, i) => `<div class="fw" style="--d:${i+2}"><a class="tt cc" style="--d:${i+2}" href="${s[2]}" target="_blank"><img src="assets/social/${s[0].toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'')}.png" alt=""><h3>${s[0]}</h3><p>${s[2].replace('https://','')}</p></a></div>`).join('');

/* ===== LOADER: logo + 0→100% then zoom-out ===== */
const home = pg == 'index.html';
if (home) {
    document.body.classList.add('loading');
    const ld = document.createElement('div');
    ld.id = 'loader';
    ld.innerHTML = `<img src="${ME.logo}" alt=""><div class="bar"><i></i></div><div id="pct">0%</div>`;
    document.body.append(ld);
    let p = 0;
    const t = setInterval(() => {
        p = Math.min(100, p + Math.ceil(Math.random() * 7));
        ld.querySelector('i').style.width = p + '%';
        pct.textContent = p + '%';
        if (p >= 100) {
            clearInterval(t);
            setTimeout(() => {
                document.body.classList.remove('loading');
                ld.style.opacity = 0;
                setTimeout(() => ld.remove(), 900)
            }, 350)
        }
    }, 60);
}

/* ===== SCROLL EFFECTS ===== */
const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
        e.target.classList.add('in');
        e.target.querySelectorAll('em').forEach(b => b.style.width = b.dataset.w + '%');
        e.target.querySelectorAll('.dots u').forEach((u, i) => {
            if (i < u.parentNode.dataset.l) setTimeout(() => u.classList.add('on'), 500 + i * 170)
        })
    }
}), {
    threshold: .2
});
document.querySelectorAll('.rv,.tt').forEach(e => io.observe(e));
const big = document.querySelector('.big'),
    me = document.querySelector('.me');
const fl = [...document.querySelectorAll('.folder')];

function stack() {
    fl.forEach((f, i) => {
        if (f.getBoundingClientRect().top < innerHeight * .85) f.classList.add('in');
        const n = fl[i + 1];
        if (!n || !f.parentNode.classList.contains('stack')) return;
        const d = n.getBoundingClientRect().top - f.getBoundingClientRect().top;
        const k = Math.min(1, Math.max(0, 1 - (d - 26) / (innerHeight * .5)));
        f.firstElementChild.style.transform = `scale(${1-.06*k})`;
        f.firstElementChild.style.filter = `brightness(${1-.45*k})`;
    });
}
/* ===== HOME: experience track (scroll-driven) ===== */
const xw = document.querySelector('.xwrap'),
    xt = document.querySelector('.xtrack');

function exp() {
    if (!xw) return;
    const r = xw.getBoundingClientRect(),
        p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    xt.style.transform = `translateX(${-p*(xt.scrollWidth-innerWidth)}px)`;
    xt.querySelectorAll('.xc').forEach(c => {
        const b = c.getBoundingClientRect(),
            d = Math.min(1, Math.abs(b.left + b.width / 2 - innerWidth / 2) / (innerWidth * .42));
        c.style.transform = `scale(${1.12-.34*d})`;
        c.style.opacity = 1 - .6 * d;
        c.classList.toggle('act', d < .12)
    });
}

function tick() {
    stack();
    exp()
}
addEventListener('scroll', tick);
addEventListener('resize', tick);
tick();
/* tool spotlight + connect section */
document.querySelectorAll('.tt').forEach(t => t.onmousemove = e => {
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', e.clientX - r.left + 'px');
    t.style.setProperty('--my', e.clientY - r.top + 'px')
});
const cn = document.querySelector('.connect');
if (cn) new IntersectionObserver((es, o) => es.forEach(e => {
    if (e.isIntersecting) {
        cn.classList.add('go');
        o.disconnect()
    }
}), {
    threshold: .35
}).observe(cn);
document.querySelectorAll('.tool em').forEach(b => b.style.width = b.dataset.w + '%');

stack();
/* ===== WORKS: FOLDER → ZOOM-OPEN MODAL ===== */
const md = document.getElementById('modal');
document.querySelectorAll('.folder').forEach(f => f.onclick = () => {
    if (!md) return location.href = 'works.html';
    md.querySelector('.box').innerHTML = `<button class="x" onclick="modal.classList.remove('open')">×</button><img src="${f.dataset.img}" alt=""><h2>${f.dataset.t}</h2><p style="color:#bbb;line-height:1.7">${f.dataset.d}</p><a class="btn" href="${f.dataset.l}" target="_blank">Visit project</a>`;
    md.classList.add('open')
});
if (md) md.onclick = e => {
    if (e.target == md) md.classList.remove('open')
};
document.querySelectorAll('.menu a').forEach(a => a.onclick = () => menu.classList.remove('open'));

/* ===== ABOUT: achievement pop-up (blurred background) ===== */
document.querySelectorAll('.aw').forEach(a => a.onclick = () => {
    md.querySelector('.box').innerHTML = `<button class="x" onclick="modal.classList.remove('open')">×</button><img src="${a.dataset.img}" alt=""><h2>${a.dataset.t}</h2><p style="color:#bbb;line-height:1.7">${a.dataset.d}</p>`;
    md.classList.add('open')
});
addEventListener('keydown', e => {
    if (e.key == 'Escape' && md) md.classList.remove('open')
});
