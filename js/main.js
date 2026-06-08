/* =====================================================
   main.js — Nazas Vivo
   Animaciones completas + Interactividad
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('js-anim');

    initHamburger();
    initNavbarScroll();
    initHeroEntrance();      // Animaciones en carga (sin scroll)
    initScrollReveal();      // Fade-in al hacer scroll
    initTimeline();          // Timeline secuencial
    initCounters();          // Contadores animados
    initParallax();          // Parallax en fondos
    initCardRipple();        // Ripple en botones de donación
    initFloatIcons();        // Flotación en íconos de stats
});

/* =====================================================
   1. HAMBURGER MENU
   ===================================================== */
function initHamburger() {
    document.querySelectorAll('.navbar').forEach(navbar => {
        const menu = navbar.querySelector('.menu');
        if (!menu) return;

        const btn = document.createElement('button');
        btn.className = 'hamburger';
        btn.setAttribute('aria-label', 'Abrir menú');
        btn.innerHTML = '<span></span><span></span><span></span>';
        navbar.insertBefore(btn, menu);

        btn.addEventListener('click', () => {
            const isOpen = menu.classList.toggle('open');
            btn.classList.toggle('open', isOpen);
            btn.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
        });

        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('open');
                btn.classList.remove('open');
                btn.setAttribute('aria-label', 'Abrir menú');
            });
        });

        // Cerrar si se hace clic fuera del menú
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target)) {
                menu.classList.remove('open');
                btn.classList.remove('open');
            }
        });
    });
}

/* =====================================================
   2. NAVBAR — sombra + compactado al hacer scroll
   ===================================================== */
function initNavbarScroll() {
    const header = document.querySelector('header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
}

/* =====================================================
   3. HERO ENTRANCE — animaciones en carga de página
      (sin necesitar scroll, aparecen automáticamente)
   ===================================================== */
function initHeroEntrance() {
    // Cada entrada: selector, dirección, delay en ms
    const heroEls = [
        // INDEX
        { sel: 'img.hero-bg',          cls: 'from-scale',  delay: 0   },
        // NOSOTROS
        { sel: '.nos-hero-title',       cls: 'from-bottom', delay: 150 },
        { sel: '.nos-hero-card',        cls: 'from-bottom', delay: 380 },
        { sel: '.nos-cactus-deco',      cls: 'from-bottom', delay: 80  },
        // DONACIÓN
        { sel: '.don-hero-title',       cls: 'from-left',   delay: 200 },
        { sel: '.don-card',             cls: 'from-right',  delay: 400 },
    ];

    heroEls.forEach(({ sel, cls, delay }) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.classList.add('reveal', cls);
        // doble rAF garantiza que el estado inicial (oculto) se pinte antes de animar
        requestAnimationFrame(() => requestAnimationFrame(() => {
            setTimeout(() => el.classList.add('is-visible'), delay);
        }));
    });
}

/* =====================================================
   4. SCROLL REVEAL — elementos entran al desplazarse
   ===================================================== */
function initScrollReveal() {
    const map = [
        // INDEX — sección bienvenida
        { sel: '.bienvenida-img',           cls: 'from-left'   },
        { sel: '.bienvenida-text',          cls: 'from-right'  },
        // INDEX — sección gran foto
        { sel: '.texto-sobre-foto',         cls: 'from-bottom' },
        // INDEX — tarjetas (stagger individual por tarjeta)
        { sel: '.tarjetas > h2',            cls: 'from-bottom' },
        { sel: '.tarjeta',                  cls: 'from-bottom', stagger: true },
        // INDEX — sección cañón
        { sel: '.canion-text',              cls: 'from-left'   },
        { sel: '.canion-img',               cls: 'from-right'  },
        // NOSOTROS — stats (stagger por ítem)
        { sel: '.stat-item',                cls: 'from-scale',  stagger: true },
        // NOSOTROS — historia
        { sel: '.nos-historia-text',        cls: 'from-left'   },
        { sel: '.nos-historia-img',         cls: 'from-right'  },
        { sel: '.nos-timeline > h2',        cls: 'from-bottom' },
        // SHARED — footer (en todas las páginas)
        { sel: '.footer-logo',              cls: 'from-bottom' },
        { sel: '.footer-center',            cls: 'from-bottom' },
        { sel: '.footer-right',             cls: 'from-bottom' },
    ];

    const all = [];

    map.forEach(({ sel, cls, stagger }) => {
        document.querySelectorAll(sel).forEach((el, i) => {
            // Saltar los que initHeroEntrance ya manejó
            if (el.classList.contains('reveal')) return;
            el.classList.add('reveal', cls);
            if (stagger) el.style.transitionDelay = `${i * 0.15}s`;
            all.push(el);
        });
    });

    if (!all.length) return;

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    all.forEach(el => io.observe(el));
}

/* =====================================================
   5. TIMELINE — animación secuencial de hitos
   ===================================================== */
function initTimeline() {
    const section = document.querySelector('.nos-timeline');
    const items   = document.querySelectorAll('.timeline-item');
    if (!section || !items.length) return;

    items.forEach(item => item.classList.add('reveal', 'from-bottom'));

    // Un solo observer sobre la sección; cuando entra, anima los ítems uno a uno
    const io = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        items.forEach((item, i) => {
            setTimeout(() => item.classList.add('is-visible'), i * 200);
        });
        io.disconnect();
    }, { threshold: 0.15 });

    io.observe(section);
}

/* =====================================================
   6. COUNTER ANIMATION — "+120", "+15", "+3"
   ===================================================== */
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    if (!counters.length) return;

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el     = entry.target;
            const raw    = el.textContent.trim();
            const prefix = raw.match(/^[^0-9]*/)[0];
            const target = parseInt(raw.replace(/\D/g, ''), 10);
            io.unobserve(el);
            countUp(el, prefix, target, 1600);
        });
    }, { threshold: 0.6 });

    counters.forEach(el => io.observe(el));
}

function countUp(el, prefix, target, duration) {
    const start = performance.now();
    (function step(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${prefix}${Math.floor(eased * target)}`;
        if (p < 1) requestAnimationFrame(step);
    })(start);
}

/* =====================================================
   7. FLOATING ICONS — stat-icon-circle flotan tras aparecer
   ===================================================== */
function initFloatIcons() {
    const icons = document.querySelectorAll('.stat-icon-circle');
    if (!icons.length) return;

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            setTimeout(() => {
                entry.target.classList.add('floating');
            }, 800); // empieza a flotar tras la animación de entrada
            io.unobserve(entry.target);
        });
    }, { threshold: 0.5 });

    icons.forEach((icon, i) => {
        icon.style.animationDelay = `${i * 0.4}s`; // desfase entre íconos
        io.observe(icon);
    });
}

/* =====================================================
   8. PARALLAX SUAVE — hero sections
   ===================================================== */
function initParallax() {
    if (window.matchMedia('(max-width: 768px)').matches) return;

    const targets = [];

    // INDEX: imagen del hero
    const heroImg = document.querySelector('.hero > div');
    if (heroImg) targets.push({ el: heroImg, type: 'transform', speed: 0.22 });

    // NOSOTROS: fondo CSS del hero
    const nosHero = document.querySelector('.nos-hero');
    if (nosHero) targets.push({ el: nosHero, type: 'bgpos', speed: 0.18 });

    // DONACIÓN: fondo CSS del hero
    const donHero = document.querySelector('.don-hero');
    if (donHero) targets.push({ el: donHero, type: 'bgpos', speed: 0.15 });

    if (!targets.length) return;

    window.addEventListener('scroll', () => {
        const sy = window.scrollY;
        targets.forEach(({ el, type, speed }) => {
            if (type === 'transform') {
                el.style.transform = `translateY(${sy * speed}px)`;
            } else {
                el.style.backgroundPositionY = `calc(50% + ${sy * speed}px)`;
            }
        });
    }, { passive: true });
}

/* =====================================================
   9. RIPPLE — botones de monto en donación
   ===================================================== */
function initCardRipple() {
    if (!document.getElementById('ripple-style')) {
        const s = document.createElement('style');
        s.id = 'ripple-style';
        s.textContent = '@keyframes ripple-anim { to { transform:scale(2.8); opacity:0; } }';
        document.head.appendChild(s);
    }

    document.querySelectorAll('.don-amt-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const r    = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const sz   = Math.max(rect.width, rect.height);
            r.style.cssText = `
                position:absolute; border-radius:50%;
                width:${sz}px; height:${sz}px;
                left:${e.clientX - rect.left - sz/2}px;
                top:${e.clientY - rect.top - sz/2}px;
                background:rgba(255,255,255,0.4); pointer-events:none;
                transform:scale(0); animation:ripple-anim 0.5s ease-out forwards;
            `;
            this.style.cssText += 'position:relative;overflow:hidden;';
            this.appendChild(r);
            r.addEventListener('animationend', () => r.remove());
        });
    });
}
