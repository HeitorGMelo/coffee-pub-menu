/* ============================================================
   EXPRESSO RAIZ – COFFEE PUB | script.js
   ============================================================ */

/* ── Dados do cardápio ────────────────────────────────────── */
const BASE_IMG = 'https://images.unsplash.com';
const menuData = [
    // ── Cafés ──
    { id: 1,  cat: 'cafes',    name: 'Espresso Raiz',        desc: 'Encorpado e aromático, a essência do nosso café.',          price: 9.90,  img: 'img-espresso',     badge: 'popular',  imgUrl: `${BASE_IMG}/photo-1510591509098-f4fdc6d0ff04?w=400&h=280&fit=crop&auto=format` },
    { id: 2,  cat: 'cafes',    name: 'Cappuccino Artesanal', desc: 'Cremoso e aveludado, com leite vaporizado na hora.',        price: 14.90, img: 'img-cappuccino-m', badge: 'popular',  imgUrl: `${BASE_IMG}/photo-1572442388796-11668a67e53d?w=400&h=280&fit=crop&auto=format` },
    { id: 3,  cat: 'cafes',    name: 'Café Coado Especial',  desc: 'Café 100% arábica, leve e extremamente equilibrado.',       price: 12.50, img: 'img-coado',        badge: 'destaque', imgUrl: `${BASE_IMG}/photo-1495474472287-4d71bcdd2085?w=400&h=280&fit=crop&auto=format` },
    { id: 4,  cat: 'cafes',    name: 'Latte de Baunilha',    desc: 'Espresso com leite cremoso e toque de baunilha artesanal.', price: 15.90, img: 'img-latte',        badge: null,       imgUrl: `${BASE_IMG}/photo-1541167760496-1628856ab772?w=400&h=280&fit=crop&auto=format` },
    { id: 5,  cat: 'cafes',    name: 'Macchiato',            desc: 'Espresso marcado com uma nuvem de leite cremoso.',          price: 11.90, img: 'img-macchiato',    badge: null,       imgUrl: `${BASE_IMG}/photo-1485808191679-5f86510bd9d4?w=400&h=280&fit=crop&auto=format` },
    { id: 6,  cat: 'cafes',    name: 'Americano',            desc: 'Espresso alongado com água quente purificada.',             price: 10.90, img: 'img-americano',    badge: null,       imgUrl: `${BASE_IMG}/photo-1534778101976-62847782c213?w=400&h=280&fit=crop&auto=format` },
    // ── Bebidas Geladas ──
    { id: 7,  cat: 'geladas',  name: 'Cold Brew',            desc: 'Extração a frio 18h que realça sabor e suavidade.',        price: 16.90, img: 'img-cold-brew-m',  badge: 'novo',     imgUrl: `${BASE_IMG}/photo-1461023058943-07fcbe16d735?w=400&h=280&fit=crop&auto=format` },
    { id: 8,  cat: 'geladas',  name: 'Iced Latte',           desc: 'Espresso duplo com leite gelado e gelo artesanal.',        price: 16.90, img: 'img-iced-latte',   badge: null,       imgUrl: `${BASE_IMG}/photo-1517701604599-bb29b565090c?w=400&h=280&fit=crop&auto=format` },
    { id: 9,  cat: 'geladas',  name: 'Frappuccino Caramelo', desc: 'Blend gelado com calda de caramelo artesanal caseiro.',    price: 18.90, img: 'img-frappuccino',  badge: 'destaque', imgUrl: `${BASE_IMG}/photo-1578474846132-4f90640f84c6?w=400&h=280&fit=crop&auto=format` },
    { id: 10, cat: 'geladas',  name: 'Chocolate Gelado',     desc: 'Chocolate belga premium com leite e gelo.',                price: 14.90, img: 'img-chocolate-g',  badge: null,       imgUrl: `${BASE_IMG}/photo-1572490122747-3e9bc426c47e?w=400&h=280&fit=crop&auto=format` },
    { id: 11, cat: 'geladas',  name: 'Limonada Cremosa',     desc: 'Limão taiti com leite condensado e hortelã fresca.',       price: 13.90, img: 'img-limonada',     badge: null,       imgUrl: `${BASE_IMG}/photo-1513558161293-cdaf765ed2fd?w=400&h=280&fit=crop&auto=format` },
    // ── Doces ──
    { id: 12, cat: 'doces',    name: 'Bolo de Chocolate',    desc: 'Fofinho e intenso, do jeito que a gente ama.',             price: 13.90, img: 'img-bolo',         badge: 'popular',  imgUrl: `${BASE_IMG}/photo-1578985545062-69928b1d9587?w=400&h=280&fit=crop&auto=format` },
    { id: 13, cat: 'doces',    name: 'Cheesecake Morango',   desc: 'Cremoso com calda artesanal de morango fresco.',           price: 16.90, img: 'img-cheesecake',   badge: 'destaque', imgUrl: `${BASE_IMG}/photo-1524351199678-941a58a3df50?w=400&h=280&fit=crop&auto=format` },
    { id: 14, cat: 'doces',    name: 'Brownie com Nozes',    desc: 'Intenso e crocante, perfeito para acompanhar café.',       price: 12.90, img: 'img-brownie',      badge: null,       imgUrl: `${BASE_IMG}/photo-1606313564200-e75d5e30476c?w=400&h=280&fit=crop&auto=format` },
    { id: 15, cat: 'doces',    name: 'Torta de Limão',       desc: 'Refrescante e cremosa com merengue artesanal.',            price: 14.90, img: 'img-torta',        badge: null,       imgUrl: `${BASE_IMG}/photo-1621303837174-89787a7d4729?w=400&h=280&fit=crop&auto=format` },
    { id: 16, cat: 'doces',    name: 'Croissant de Manteiga',desc: 'Folhado e crocante, assado fresquinho na hora.',           price: 9.90,  img: 'img-croissant',    badge: null,       imgUrl: `${BASE_IMG}/photo-1555507036-ab1f4038808a?w=400&h=280&fit=crop&auto=format`    },
    // ── Salgados ──
    { id: 17, cat: 'salgados', name: 'Pão de Queijo',        desc: 'Quentinho com queijo meia-cura artesanal de Minas.',      price: 8.90,  img: 'img-pao-queijo',   badge: 'popular',  imgUrl: `${BASE_IMG}/photo-1598233847491-f16487adee2f?w=400&h=280&fit=crop&auto=format` },
    { id: 18, cat: 'salgados', name: 'Mini Quiche Lorraine', desc: 'Tradicional francesa com bacon defumado e gruyère.',      price: 11.90, img: 'img-quiche',       badge: null,       imgUrl: `${BASE_IMG}/photo-1571091718767-18b5b1457add?w=400&h=280&fit=crop&auto=format` },
    { id: 19, cat: 'salgados', name: 'Tostex Especial',      desc: 'Pão artesanal com mussarela búfala e presunto cru.',      price: 13.90, img: 'img-tostex',       badge: 'novo',     imgUrl: `${BASE_IMG}/photo-1528736235302-52922df5c122?w=400&h=280&fit=crop&auto=format` },
    { id: 20, cat: 'salgados', name: 'Wrap de Frango',       desc: 'Frango temperado com ervas finas e legumes frescos.',     price: 16.90, img: 'img-wrap',         badge: null,       imgUrl: `${BASE_IMG}/photo-1626700051175-6818013e1d4f?w=400&h=280&fit=crop&auto=format` },
];

/* ── DOM Cache ────────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const sideMenu    = $('sideMenu');
const overlay     = $('overlay');
const hamburger   = $('hamburgerBtn');
const closeBtn    = $('closeMenu');
const header      = $('header');
const heroCard    = $('heroCard');
const heroDots    = $('heroDots');
const filterTabs  = $('filterTabs');
const menuGrid    = $('menuGrid');
const bottomNav   = $('bottomNav');

/* ── Menu Lateral ─────────────────────────────────────────── */
function openMenu() {
    sideMenu.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded', 'true');
}
function closeMenu() {
    sideMenu.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
}

hamburger.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

document.querySelectorAll('.side-nav-link').forEach(link => {
    link.addEventListener('click', () => {
        closeMenu();
    });
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
});

/* ── Header scroll ────────────────────────────────────────── */
const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
    updateBottomNav();
};
window.addEventListener('scroll', onScroll, { passive: true });

/* ── Hero Slider ──────────────────────────────────────────── */
const slides   = heroCard.querySelectorAll('.hero-slide');
const dots     = heroDots.querySelectorAll('.dot');
let current    = 0;
let autoTimer  = null;
const INTERVAL = 5000;

function goToSlide(idx) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
}

function startAuto() {
    stopAuto();
    autoTimer = setInterval(() => goToSlide(current + 1), INTERVAL);
}
function stopAuto() {
    clearInterval(autoTimer);
}

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        goToSlide(parseInt(dot.dataset.index, 10));
        startAuto();
    });
});

heroCard.addEventListener('mouseenter', stopAuto);
heroCard.addEventListener('mouseleave', startAuto);

// Suporte a swipe no hero
let touchStartX = 0;
heroCard.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
heroCard.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) {
        goToSlide(dx < 0 ? current + 1 : current - 1);
        startAuto();
    }
});

startAuto();

/* ── Cardápio – renderização ──────────────────────────────── */
function formatPrice(val) {
    return `R$ ${val.toFixed(2).replace('.', ',')}`;
}

function badgeHTML(badge) {
    if (!badge) return '';
    const labels = { popular: 'POPULAR', novo: 'NOVO', destaque: 'DESTAQUE' };
    return `<span class="mi-badge ${badge}">${labels[badge]}</span>`;
}

function renderMenu(cat) {
    const items = cat === 'todos' ? menuData : menuData.filter(i => i.cat === cat);
    menuGrid.innerHTML = items.map(item => `
        <article class="menu-item-card">
            <div class="menu-item-img ${item.img}" style="background-image:url('${item.imgUrl}')">
                ${badgeHTML(item.badge)}
            </div>
            <div class="menu-item-body">
                <h3 class="item-name">${item.name}</h3>
                <p class="item-desc">${item.desc}</p>
                <span class="item-price">${formatPrice(item.price)}</span>
            </div>
        </article>
    `).join('');
}

renderMenu('todos');

/* ── Filtro de categorias ─────────────────────────────────── */
filterTabs.addEventListener('click', e => {
    const btn = e.target.closest('.filter-tab');
    if (!btn) return;

    filterTabs.querySelectorAll('.filter-tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderMenu(btn.dataset.cat);
});

/* ── Navegação rápida → filtro do cardápio ───────────────── */
document.querySelectorAll('.quick-item[data-filter]').forEach(item => {
    item.addEventListener('click', e => {
        const filter = item.dataset.filter;
        if (!filter) return;

        const matchTab = filterTabs.querySelector(`[data-cat="${filter}"]`);
        if (matchTab) {
            filterTabs.querySelectorAll('.filter-tab').forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            matchTab.classList.add('active');
            matchTab.setAttribute('aria-selected', 'true');
            renderMenu(filter);
        }
    });
});

/* ── Barra inferior – estado ativo por seção ─────────────── */
const sections  = ['inicio', 'cardapio', 'localizacao'];
const bnItems   = bottomNav.querySelectorAll('.bnav-item');

function updateBottomNav() {
    const scrollY = window.scrollY + window.innerHeight * 0.4;
    let active = 'inicio';

    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) active = id;
    });

    bnItems.forEach(item => {
        item.classList.toggle('active', item.dataset.section === active);
    });
}

bnItems.forEach(item => {
    item.addEventListener('click', () => {
        bnItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});

/* ── Animação fade-in nas seções ao rolar ─────────────────── */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.destaques-section, .clube-section, .sobre-section, .localizacao-section').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    observer.observe(el);
});
