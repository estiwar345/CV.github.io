document.addEventListener('DOMContentLoaded', () => {
    // Login Overlay - fade animado
    const loginOverlay = document.getElementById('login-overlay');
    const btnIngresar = document.getElementById('btn-ingresar');

    btnIngresar.addEventListener('click', () => {
        loginOverlay.classList.add('hidden');
        document.body.classList.remove('modal-active');
        loginOverlay.addEventListener('transitionend', () => {
            loginOverlay.style.display = 'none';
        }, { once: true });
    });

    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    // Smooth scroll + cerrar menú móvil
    document.querySelectorAll('#nav-menu li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            hamburger.classList.remove('open');
            navMenu.classList.remove('open');
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Scroll-to-top button
    const scrollToTopButton = document.getElementById('scroll-to-top');

    function updateScrollBtn() {
        if (window.scrollY > 300) {
            scrollToTopButton.classList.add('show');
        } else {
            scrollToTopButton.classList.remove('show');
        }
    }

    // Verificar estado inicial por si la página carga con scroll
    updateScrollBtn();
    window.addEventListener('scroll', updateScrollBtn, { passive: true });

    scrollToTopButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Modal certificado Power BI
    const certModal = document.getElementById('cert-modal');
    const cardPowerBI = document.getElementById('card-powerbi');
    const certClose = document.getElementById('cert-close');

    cardPowerBI.addEventListener('click', () => {
        certModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    certClose.addEventListener('click', () => {
        certModal.classList.remove('active');
        document.body.style.overflow = '';
    });

    certModal.addEventListener('click', (e) => {
        if (e.target === certModal) {
            certModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Animación de secciones al hacer scroll
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
    }, { threshold: 0.1 });
    sections.forEach(section => observer.observe(section));

    // Formulario con Formspree - envía directo al Gmail
    const form = document.getElementById('contact-form');

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const btn = form.querySelector('.btn-submit');
        btn.textContent = 'Enviando...';
        btn.disabled = true;

        const data = new FormData(form);

        try {
            const response = await fetch('https://formspree.io/f/mgobnkaa', {
                method: 'POST',
                body: data,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                btn.textContent = '¡Mensaje enviado!';
                btn.style.background = '#0ea5e9';
                btn.style.color = '#fff';
                form.reset();
                setTimeout(() => {
                    btn.textContent = 'Enviar Mensaje';
                    btn.style.background = '';
                    btn.style.color = '';
                    btn.disabled = false;
                }, 3000);
            } else {
                throw new Error('Error en el servidor');
            }
        } catch (error) {
            btn.textContent = 'Error – intenta de nuevo';
            btn.style.borderColor = '#e24b4a';
            btn.style.color = '#e24b4a';
            btn.disabled = false;
            setTimeout(() => {
                btn.textContent = 'Enviar Mensaje';
                btn.style.borderColor = '';
                btn.style.color = '';
            }, 3000);
        }
    });
});


