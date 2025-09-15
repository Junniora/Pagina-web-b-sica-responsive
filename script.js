// Animaciones al cargar la página
document.addEventListener('DOMContentLoaded', function () {
    // Animación del header
    setTimeout(() => {
        document.getElementById('mainTitle').classList.add('animate');
    }, 200);

    setTimeout(() => {
        document.getElementById('mainSubtitle').classList.add('animate');
    }, 400);

    setTimeout(() => {
        document.getElementById('headerButtons').classList.add('animate');
    }, 600);

    // Iniciar contadores cuando son visibles
    initCounters();

    // Iniciar observador de intersección para animaciones al hacer scroll
    initScrollAnimations();

    // Iniciar barra de progreso
    initProgressBar();

    // Botón volver arriba
    initBackToTop();

    // Efecto de escritura para el título principal
    setTimeout(typeWriterEffect, 500);

    // Efecto de parpadeo para botones de agregar al carrito
    initProductButtons();
});

// Función para animar contadores
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = +entry.target.getAttribute('data-target');
                const count = +entry.target.innerText;
                const increment = target / speed;

                if (count < target) {
                    entry.target.innerText = Math.ceil(count + increment);
                    setTimeout(() => {
                        observer.observe(entry.target);
                    }, 1);
                } else {
                    entry.target.innerText = target;
                }
            }
        });
    });

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Función para animaciones al hacer scroll
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.stat-item, section, .category-card, .service-card, .product-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, delay);
            }
        });
    }, {
        threshold: 0.1
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Barra de progreso de scroll
function initProgressBar() {
    const progressBar = document.getElementById('progressBar');

    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrollPosition = window.scrollY;
        const progress = (scrollPosition / documentHeight) * 100;

        progressBar.style.width = progress + '%';
    });
}

// Botón para volver arriba
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Efecto de escritura para el título principal
function typeWriterEffect() {
    const title = document.getElementById('mainTitle');
    const originalText = title.innerText;
    title.innerText = '';

    let i = 0;
    const speed = 100;

    function typeWriter() {
        if (i < originalText.length) {
            title.innerText += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, speed);
        }
    }

    typeWriter();
}

// Efecto de parpadeo para botones de agregar al carrito
function initProductButtons() {
    const productButtons = document.querySelectorAll('.product-btn');
    productButtons.forEach(button => {
        button.addEventListener('click', function () {
            this.innerHTML = '<i class="fas fa-check"></i> Agregado';
            this.style.backgroundColor = '#10b981';

            setTimeout(() => {
                this.innerHTML = 'Agregar al Carrito';
                this.style.backgroundColor = '';
            }, 2000);
        });
    });
}