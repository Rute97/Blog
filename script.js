document.addEventListener('DOMContentLoaded', () => {

    // === CÓDIGO EXISTENTE: Header com efeito de scroll ===
    const header = document.querySelector('.header-container');
    if (header) {
        const toggleHeaderBackground = () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', toggleHeaderBackground, { passive: true });
        toggleHeaderBackground();
    }

    // Hamburger Menu
const menuToggle = document.getElementById('menuToggle');
const menuClose = document.getElementById('menuClose');
const navMobile = document.getElementById('navMobile');

menuToggle.addEventListener('click', () => {
    navMobile.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

menuClose?.addEventListener('click', () => {
    navMobile.classList.remove('active');
});

document.querySelectorAll('.nav-mobile a').forEach(link => {
    link.addEventListener('click', () => {
        navMobile.classList.remove('active');
    });
});

document.addEventListener('click', (e) => {
    if (
        navMobile.classList.contains('active') &&
        !navMobile.contains(e.target) &&
        !menuToggle.contains(e.target)
    ) {
        navMobile.classList.remove('active');
    }
});
    // === NOVO CÓDIGO: SCROLL SPY (Links ativos ao rolar a página) ===
    
    // Seleciona todas as secções que têm um ID correspondente aos links do menu
    const seccoes = document.querySelectorAll('section[id]');
    
    // Seleciona todos os links da navegação (Desktop e Mobile)
    const linksNav = document.querySelectorAll('.nav-desktop a, .nav-mobile a');

    // Configuração do Observador
    const opcoes = {
        root: null, // usa o viewport do navegador
        rootMargin: '-30% 0px -60% 0px', // Ativa quando a secção ocupa o centro do ecrã
        threshold: 0
    };

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                const idSeccao = entrada.target.getAttribute('id');

                // Remove a classe 'active' de todos os links
                linksNav.forEach(link => {
                    link.classList.remove('active');
                    
                    // Se o link aponta para a secção atual, adiciona a classe 'active'
                    if (link.getAttribute('href') === `#${idSeccao}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, opcoes);

    // Diz ao observador para vigiar cada uma das secções
    seccoes.forEach(seccao => observador.observe(seccao));
});