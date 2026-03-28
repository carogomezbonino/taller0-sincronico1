/* ========================================
   FUNCIONALIDAD DE MODALES
   ======================================== */

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

// Cerrar modal al hacer clic en el botón X
document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const modal = e.target.closest('.modal');
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
});

// Cerrar modal al hacer clic fuera del contenido
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
});

// Cerrar modal con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.show').forEach(modal => {
            modal.classList.remove('show');
        });
        document.body.style.overflow = 'auto';
    }
});

/* ========================================
   FUNCIONALIDAD DE ACORDEONES
   ======================================== */

document.querySelectorAll('.acc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.acc-item');
        const content = item.querySelector('.acc-content');
        
        // Cerrar otros acordeones en el mismo grupo
        const accordion = item.closest('.accordion');
        if (accordion) {
            accordion.querySelectorAll('.acc-item').forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('open')) {
                    otherItem.classList.remove('open');
                    const otherContent = otherItem.querySelector('.acc-content');
                    otherContent.style.maxHeight = '0';
                }
            });
        }
        
        // Toggle del item actual
        item.classList.toggle('open');
        if (item.classList.contains('open')) {
            content.style.maxHeight = content.scrollHeight + 'px';
        } else {
            content.style.maxHeight = '0';
        }
    });
});

/* ========================================
   MENÚ TOGGLE MOBILE
   ======================================== */

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
}

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

/* ========================================
   ANIMACIÓN DE PROGRESO
   ======================================== */

function animateProgress() {
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        setTimeout(() => {
            progressFill.style.width = '40%';
        }, 300);
    }
}

window.addEventListener('load', animateProgress);

/* ========================================
   SCROLL SUAVE
   ======================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ========================================
   EFECTOS DE ENTRADA
   ======================================== */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .timeline-item, .gamification-card, .cocina-card, .recurso-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Agregar animación CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

/* ========================================
   COPIAR ENLACE AL PORTAPAPELES
   ======================================== */

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Enlace copiado al portapapeles');
    }).catch(() => {
        alert('Error al copiar el enlace');
    });
}

/* ========================================
   INICIALIZACIÓN
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    console.log('✨ Mapa de Sitio - Módulo 0 EVA cargado correctamente');
    console.log('🎓 Bienvenido a la comunidad virtual de aprendizaje');
});
