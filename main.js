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

    setTimeout(dismissIntro, reducedMotion ? 500 : 5000);
});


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

/* =========================================
   CINEMATIC CAMERA MOVEMENT
========================================= */

(() => {
    const root = document.documentElement;
    const hero = document.querySelector('.hero');

    if (!hero) return;

    const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) return;

    let ticking = false;

    function moveCamera() {
        const scrollY = window.scrollY;
        const heroHeight = hero.offsetHeight;

        const progress = Math.min(
            Math.max(scrollY / heroHeight, 0),
            1
        );

        const shift = progress * -65;
        const scale = 1 + progress * 0.035;

        root.style.setProperty('--camera-shift', `${shift}px`);
        root.style.setProperty('--camera-scale', scale);

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(moveCamera);
            ticking = true;
        }
    }, { passive: true });

    moveCamera();
})();

/* =========================================
   CINEMATIC HERO TITLE ROTATION
========================================= */

(() => {
    const role = document.querySelector('#heroRole');

    if (!role) return;

    const titles = [
        'IT Service Desk Analyst',
        'IT Technical Support Specialist',
        'IT Support & Troubleshooting'
    ];

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    let current = 0;

    function changeTitle() {
        current = (current + 1) % titles.length;

        if (reducedMotion) {
            role.textContent = titles[current];
            return;
        }

        role.style.transition =
            'opacity 500ms ease, transform 500ms ease, filter 500ms ease';

        role.style.opacity = '0';
        role.style.transform = 'translateY(12px)';
        role.style.filter = 'blur(5px)';

        setTimeout(() => {
            role.textContent = titles[current];

            role.style.opacity = '1';
            role.style.transform = 'translateY(0)';
            role.style.filter = 'blur(0)';
        }, 500);
    }

    setInterval(changeTitle, 4000);
})();
