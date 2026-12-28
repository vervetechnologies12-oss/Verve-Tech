const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Mobile navigation menu
if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');

        menuButton.setAttribute(
            'aria-expanded',
            String(isOpen)
        );
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuButton.setAttribute('aria-expanded', 'false');
        });
    });
}

// Automatically update copyright year
const year = document.querySelector('#year');

if (year) {
    year.textContent = new Date().getFullYear();
}

// Scroll reveal animations
const revealItems = document.querySelectorAll(
    '.service-card, .project-card, .about-copy, .stack-list'
);

if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealItems.forEach(item => {
        item.classList.add('reveal');
        observer.observe(item);
    });

}
