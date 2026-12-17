
/* =========================================
   NICOLAS MARTINS PORTFOLIO
   JAVASCRIPT
========================================= */

"use strict";


/* =========================================
   ELEMENTOS DO DOM
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const currentYear = document.getElementById("current-year");

const mobileBreakpoint = window.matchMedia("(max-width: 900px)");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


/* =========================================
   MENU MOBILE
========================================= */

function openMenu() {

    if (!menuToggle || !navLinks) return;

    menuToggle.classList.add("active");
    navLinks.classList.add("active");

    document.body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Fechar menu");

}


function closeMenu() {

    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");

    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");

}


function toggleMenu() {

    if (!navLinks) return;

    const isOpen = navLinks.classList.contains("active");

    if (isOpen) {

        closeMenu();

    } else {

        openMenu();

    }

}


/* =========================================
   EVENTOS DO MENU
========================================= */

if (menuToggle && navLinks) {

    menuToggle.setAttribute("aria-controls", "nav-links");

    menuToggle.addEventListener("click", toggleMenu);

}


/* FECHAR AO CLICAR EM UM LINK */

navItems.forEach((item) => {

    item.addEventListener("click", closeMenu);

});


/* FECHAR COM A TECLA ESC */

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        navLinks?.classList.contains("active")
    ) {

        closeMenu();

        menuToggle?.focus();

    }

});


/* FECHAR AO VOLTAR PARA DESKTOP */

mobileBreakpoint.addEventListener("change", (event) => {

    if (!event.matches) {

        closeMenu();

    }

});


/* =========================================
   ANO AUTOMATICO NO FOOTER
========================================= */

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =========================================
   ANIMACOES AO ROLAR A PAGINA
========================================= */

const elementsToReveal = document.querySelectorAll(

    ".section-heading, " +
    ".about-text, " +
    ".about-highlights, " +
    ".tech-card, " +
    ".project-card, " +
    ".contact-content"

);


function initializeRevealAnimations() {

    /* Verifica acessibilidade e suporte do navegador */

    if (
        prefersReducedMotion.matches ||
        !("IntersectionObserver" in window)
    ) {

        return;

    }


    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.08,

            rootMargin: "0px 0px -15px 0px"

        }

    );


    elementsToReveal.forEach((element) => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}


/* =========================================
   ANIMACAO SEQUENCIAL DOS CARDS
========================================= */

function initializeCardAnimations() {

    if (prefersReducedMotion.matches) return;

    const grids = document.querySelectorAll(
        ".tech-grid, .projects-grid"
    );

    grids.forEach((grid) => {

        const cards = grid.querySelectorAll(
            ".tech-card, .project-card"
        );

        cards.forEach((card, index) => {

            const delay = (index % 3) * 100;

            card.style.transitionDelay =
                `${delay}ms, ${delay}ms, 0ms, 0ms, 0ms`;

        });

    });

}


/* =========================================
   VITRINE 3D DE PROJETOS
========================================= */

function initializeShowcase() {
    const showcase = document.getElementById("hero-showcase");
    if (!showcase) return;

    const slides = [...showcase.querySelectorAll(".showcase-slide")];
    const dots = [...showcase.querySelectorAll("[data-showcase-dot]")];
    const name = document.getElementById("showcase-name");
    if (!slides.length) return;

    let current = 0;

    function show(index) {
        current = (index + slides.length) % slides.length;

        slides.forEach((slide, slideIndex) => {
            const position = (slideIndex - current + slides.length) % slides.length;
            slide.dataset.position = String(position);
            slide.setAttribute("aria-label", position === 0
                ? `Visitar ${slide.dataset.name}, abre em nova aba`
                : `Mostrar ${slide.dataset.name} na frente`);
        });

        dots.forEach((dot, dotIndex) => {
            const active = dotIndex === current;
            dot.classList.toggle("is-active", active);
            dot.setAttribute("aria-current", String(active));
        });

        const activeSlide = slides[current];
        if (name) name.textContent = activeSlide.dataset.name;
    }

    showcase.querySelector("[data-showcase-prev]")?.addEventListener("click", () => show(current - 1));
    showcase.querySelector("[data-showcase-next]")?.addEventListener("click", () => show(current + 1));
    dots.forEach((dot, index) => dot.addEventListener("click", () => show(index)));
    slides.forEach((slide, index) => slide.addEventListener("click", (event) => {
        if (index === current) return;
        event.preventDefault();
        show(index);
    }));

    showcase.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        show(current + (event.key === "ArrowRight" ? 1 : -1));
    });

    show(0);
}


/* =========================================
   INICIALIZACAO
========================================= */

function initializePortfolio() {

    initializeCardAnimations();

    initializeRevealAnimations();

    initializeShowcase();

}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializePortfolio
    );

} else {

    initializePortfolio();

}
