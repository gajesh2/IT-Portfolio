
// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('#nav');

menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
});

// Close navigation after clicking a link
nav?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton?.setAttribute('aria-expanded', 'false');
    });
});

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

    const elements = document.querySelectorAll(
        '.section, .skill-card, .project, .job, .contact-section'
    );

    // Show everything if animations are unsupported
    if (!('IntersectionObserver' in window)) {
        elements.forEach(element => {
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

    elements.forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
    });

});
