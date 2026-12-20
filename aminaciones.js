
document.addEventListener("DOMContentLoaded", () => {

    const elementos = document.querySelectorAll(".reveal");

    // Comprobar accesibilidad
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        elementos.forEach(elemento => {
            elemento.classList.add("active");
        });
        return;
    }

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                // Evitar repetir la animación
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    elementos.forEach(elemento => {
        observer.observe(elemento);
    });

});
