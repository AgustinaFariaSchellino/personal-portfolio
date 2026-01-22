// Variables globales del carrusel
let currentSlide = 0;
const totalSlides = 4;

// Función para actualizar el carrusel
function updateCarousel() {
    const carousel = document.getElementById('project-carousel');
    if (carousel) {
        carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.getElementById(`dot-${i}`);
            if (dot) {
                if (i === currentSlide) {
                    dot.classList.remove('w-2', 'bg-slate-300');
                    dot.classList.add('w-8', 'bg-primary');
                } else {
                    dot.classList.remove('w-8', 'bg-primary');
                    dot.classList.add('w-2', 'bg-slate-300');
                }
            }
        }
    }
}

// Función para mover el carrusel
function moveCarousel(direction) {
    currentSlide = (currentSlide + direction + totalSlides) % totalSlides;
    updateCarousel();
}

// Función para ir a una slide específica
function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateCarousel();
}

// Función para abrir/cerrar modales
function toggleModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = 'auto';
    }
}

// Función para toggle del menú móvil
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('menu-icon');
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        menu.classList.add('flex');
        icon.innerText = 'close';
    } else {
        menu.classList.add('hidden');
        menu.classList.remove('flex');
        icon.innerText = 'menu';
    }
}

// Función para manejar el envío del formulario
function handleFormSubmit(event) {
    event.preventDefault();
    toggleModal('contactModal');
    setTimeout(() => {
        toggleModal('successModal');
    }, 300);
}
