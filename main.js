
/* ==========================================
   GAJESHWARAN PORTFOLIO INTERACTIONS
========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ======================================
    // 1. MOBILE NAVIGATION
    // ======================================

    const menuButton = document.querySelector('.menu-btn');
    const nav = document.querySelector('#nav');

    function closeMenu() {
        nav?.classList.remove('open');
        menuButton?.setAttribute('aria-expanded', 'false');
    }

    menuButton?.addEventListener('click', () => {
        if (!nav) return;

        const isOpen = nav.classList.toggle('open');

        menuButton.setAttribute(
            'aria-expanded',
            String(isOpen)
        );
    });

    nav?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeMenu();
        }
    });


    // ======================================
    // 2. AUTOMATIC FOOTER YEAR
    // ======================================

    const yearElement = document.querySelector('#year');

    if (yearElement) {
        yearElement.textContent =
            `© ${new Date().getFullYear()} Gajeshwaran Devakumar`;
    }


    // ======================================
    // 3. SCROLL REVEAL ANIMATIONS
    // ======================================

    const revealElements = document.querySelectorAll(`
        .hero-content,
        .hero-visual,
        .section,
        .experience-card,
        .skill-card,
        .project-card,
        .credential-card,
        .contact-content
    `);

    const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
        revealElements.forEach(element => {
            element.classList.add('active');
        });
    } else {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -35px 0px'
            }
        );

        revealElements.forEach((element, index) => {
            element.classList.add('reveal');
            element.style.setProperty(
                '--reveal-delay',
                `${Math.min(index % 5, 4) * 80}ms`
            );

            revealObserver.observe(element);
        });

    }


    // ======================================
    // 4. HERO 3D MOUSE INTERACTION
    // ======================================

    const heroVisual = document.querySelector('.hero-visual');

    const canUsePointer = window.matchMedia(
        '(hover: hover) and (pointer: fine)'
    ).matches;

    if (heroVisual && canUsePointer && !reduceMotion) {

        heroVisual.addEventListener('pointermove', event => {

            const rect = heroVisual.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            const rotateX = (0.5 - y) * 10;
            const rotateY = (x - 0.5) * 10;

            heroVisual.style.setProperty(
                '--pointer-rotate-x',
                `${rotateX}deg`
            );

            heroVisual.style.setProperty(
                '--pointer-rotate-y',
                `${rotateY}deg`
            );

        });

        heroVisual.addEventListener('pointerleave', () => {

            heroVisual.style.setProperty(
                '--pointer-rotate-x',
                '0deg'
            );

            heroVisual.style.setProperty(
                '--pointer-rotate-y',
                '0deg'
            );

        });

    }


    // ======================================
    // 5. EXPANDABLE CARD FEEDBACK
    // ======================================

    document.querySelectorAll(
        '.experience-card, .project-card'
    ).forEach(card => {

        card.addEventListener('toggle', () => {
            card.classList.toggle('is-open', card.open);
        });

    });

});
