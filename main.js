
// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('#nav');

if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            menuButton.setAttribute('aria-expanded', 'false');
        });
    });
}

// ==========================================
// AUTOMATIC COPYRIGHT YEAR
// ==========================================

const yearElement = document.querySelector('#year');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    const animatedElements = document.querySelectorAll(
        '.about-card, .experience-card, .skill-card, ' +
        '.project-card, .credential-card, .contact-section'
    );

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        animatedElements.forEach(element => {
            element.classList.add('active');
        });
        return;
    }

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    animatedElements.forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
    });

});

// ==========================================
// SUBTLE 3D HERO MOUSE MOVEMENT
// ==========================================

const heroVisual = document.querySelector('.hero-visual');

if (
    heroVisual &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    heroVisual.addEventListener('mousemove', event => {
        const bounds = heroVisual.getBoundingClientRect();

        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;

        heroVisual.style.setProperty('--pointer-x', (x - 0.5).toFixed(3));
        heroVisual.style.setProperty('--pointer-y', (y - 0.5).toFixed(3));
    });

    heroVisual.addEventListener('mouseleave', () => {
        heroVisual.style.setProperty('--pointer-x', '0');
        heroVisual.style.setProperty('--pointer-y', '0');
    });
}


/* ==========================================
   FIXED ANIMATED STATISTICS COUNTERS
========================================== */

function initialiseCounters() {

    const counters = document.querySelectorAll('.stat-number');

    if (!counters.length) {
        console.warn('Statistics counters not found.');
        return;
    }

    counters.forEach(counter => {

        const target = parseInt(counter.getAttribute('data-count'), 10);

        if (!Number.isFinite(target)) return;

        let started = false;

        function startAnimation() {

            if (started) return;
            started = true;

            const duration = 1800;
            const startTime = performance.now();

            function update(currentTime) {

                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const eased = 1 - Math.pow(1 - progress, 3);

                counter.textContent = Math.floor(target * eased);

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target;
                }
            }

            requestAnimationFrame(update);
        }

        if ('IntersectionObserver' in window) {

            const observer = new IntersectionObserver((entries) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        startAnimation();
                        observer.disconnect();
                    }

                });

            }, {
                threshold: 0.1
            });

            observer.observe(counter);

        } else {
            startAnimation();
        }

    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialiseCounters);
} else {
    initialiseCounters();
}

