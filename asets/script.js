// Typing animation for the hero heading
var typedHero = new Typed('.namajalan', {
    strings: ['Moza Aurelia'],
    typeSpeed: 100,
    backSpeed: 100,
    loop: true,
});

// Typing animation for the logo
var typedLogo = new Typed('.namagerak', {
    strings: ['moza aurelia'],
    typeSpeed: 100,
    backSpeed: 100,
    loop: true,
});

function scrollToContent(section) {
    document.getElementById(section).scrollIntoView({ behavior: 'smooth' });
}

// Contact form submission via Formspree (AJAX, no page navigation)
document.getElementById('contact-form').addEventListener('submit', function (event) {
    event.preventDefault();

    const form = this;
    const formData = new FormData(form);

    fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
            Accept: 'application/json',
        },
    })
        .then((response) => {
            if (response.ok) {
                alert('Message successfully sent!');
                form.reset();
            } else {
                alert('There was a problem sending your message. Please try again.');
            }
        })
        .catch((error) => {
            console.error('Error!', error);
            alert('An error occurred. Please check your connection and try again.');
        });
});

// Mobile menu toggle (kept for the .hamburg / .cancel markup reserved in the CSS)
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// Scroll-triggered reveal animations + header elevation on scroll
document.addEventListener('DOMContentLoaded', () => {
    const revealEls = document.querySelectorAll('[data-reveal]');

    if ('IntersectionObserver' in window && revealEls.length) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
        );

        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        // Fallback for browsers without IntersectionObserver support
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    const header = document.querySelector('header');
    if (header) {
        const updateHeaderState = () => {
            header.classList.toggle('scrolled', window.scrollY > 20);
        };
        updateHeaderState();
        window.addEventListener('scroll', updateHeaderState);
    }
});

const revealElements = document.querySelectorAll("[data-reveal]");

window.addEventListener("scroll", () => {

    revealElements.forEach((element) => {

        const top = element.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            element.classList.add("active");
        }

    });

});