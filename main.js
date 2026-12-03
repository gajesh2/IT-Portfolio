// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('#nav');

menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton?.setAttribute('aria-expanded', 'false');
    });
});


// ==========================================
// FOOTER YEAR
// ==========================================

const yearElement = document.querySelector('#year');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ==========================================
// CINEMATIC SCROLL REVEAL
// ==========================================

const revealElements = document.querySelectorAll(
    '.about-card, .experience-card, .skill-card, .project-card, .credential-card, .contact-section, .stat-card'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ==========================================
// 3D HERO MOUSE MOVEMENT
// ==========================================

const heroVisual = document.querySelector('.hero-visual');

if (heroVisual && window.matchMedia('(pointer: fine)').matches) {
    heroVisual.addEventListener('mousemove', event => {
        const rect = heroVisual.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 18;
        const rotateX = (0.5 - y) * 18;

        heroVisual.style.setProperty('--pointer-x', `${rotateY}deg`);
        heroVisual.style.setProperty('--pointer-y', `${rotateX}deg`);
    });

    heroVisual.addEventListener('mouseleave', () => {
        heroVisual.style.setProperty('--pointer-x', '0deg');
        heroVisual.style.setProperty('--pointer-y', '0deg');
    });
}


// ==========================================
// PROFESSIONAL STATISTICS COUNTERS
// ==========================================

function initialiseCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = Number(counter.dataset.count);

        if (!Number.isFinite(target)) return;

        const duration = 1500;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            counter.textContent = Math.floor(target * eased);

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        }

        requestAnimationFrame(updateCounter);
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialiseCounters);
} else {
    initialiseCounters();
}


// ==========================================
// FUTURISTIC CURSOR GLOW
// ==========================================

const cursorGlow = document.querySelector('.cursor-glow');

if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', event => {
        cursorGlow.style.left = `${event.clientX}px`;
        cursorGlow.style.top = `${event.clientY}px`;
    });
}

/* =========================================
   CINEMATIC OPENING SEQUENCE
========================================= */

window.addEventListener('load', () => {
    const loader = document.querySelector('#siteLoader');
    const skipButton = document.querySelector('#skipIntro');

    if (!loader) return;

    let dismissed = false;

    function dismissIntro() {
        if (dismissed) return;

        dismissed = true;
        loader.classList.add('loader-hidden');

        setTimeout(() => {
            loader.remove();
        }, 1100);
    }

    skipButton?.addEventListener('click', dismissIntro);

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    setTimeout(dismissIntro, reducedMotion ? 500 : 3400);
});

/* =====================================
   INTERACTIVE 3D CARD TILT
===================================== */

const tiltCards = document.querySelectorAll(
    '.skill-card, .project-card, .credential-card, .stat-card'
);

if (window.matchMedia('(pointer: fine)').matches) {
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', event => {
            const rect = card.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            const rotateY = (x - 0.5) * 12;
            const rotateX = (0.5 - y) * 12;

            card.style.transform =
                `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}
/* SCROLL PROGRESS INDICATOR */

const scrollProgress = document.querySelector('#scrollProgress');

function updateScrollProgress() {
    if (!scrollProgress) return;

    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

    scrollProgress.style.width = `${progress}%`;
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

/* BACK TO TOP BUTTON */

const backToTop = document.querySelector('#backToTop');

if (backToTop) {
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 450);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
