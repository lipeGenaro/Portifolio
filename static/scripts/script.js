document.addEventListener('DOMContentLoaded', function() {
    // Configuração do carrossel
    const container = document.querySelector('.projetos-container');
    const items = document.querySelectorAll('.projeto-item');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const indicadoresContainer = document.querySelector('.carrossel-indicadores');
    
    let currentIndex = 0;
    const itemsVisiveis = 2; // Mostrar apenas 2 itens por vez
    const totalGroups = Math.ceil(items.length / itemsVisiveis);
    
    // Limpa indicadores existentes e cria apenas 2
    indicadoresContainer.innerHTML = '';
    for (let i = 0; i < totalGroups; i++) {
        const indicador = document.createElement('span');
        indicador.addEventListener('click', () => goToGroup(i));
        indicadoresContainer.appendChild(indicador);
    }
    
    const indicadores = document.querySelectorAll('.carrossel-indicadores span');
    updateIndicadores();
    
    // Função para navegar para um grupo específico
    function goToGroup(groupIndex) {
        indicadores.forEach(ind => ind.classList.remove('transicao'));
        
        if (indicadores[groupIndex]) {
            indicadores[groupIndex].classList.add('transicao');
        }
        
        currentIndex = groupIndex;
        container.style.transform = `translateX(-${currentIndex * (100 / itemsVisiveis)}%)`;
        updateIndicadores();
    }

    // Atualiza os indicadores
    function updateIndicadores() {
        indicadores.forEach((ind, index) => {
            ind.classList.toggle('ativo', index === currentIndex);
        });
    }
    
    // Navegação anterior
    prevBtn.addEventListener('click', () => {
        const prevIndex = (currentIndex - 1 + totalGroups) % totalGroups;
        goToGroup(prevIndex);
    });
    
    // Navegação próxima
    nextBtn.addEventListener('click', () => {
        const nextIndex = (currentIndex + 1) % totalGroups;
        goToGroup(nextIndex);
    });
    
    // Auto-rotação
    let intervalo = setInterval(() => {
        const nextIndex = (currentIndex + 1) % totalGroups;
        goToGroup(nextIndex);
    }, 5000);
    
    // Pausar no hover
    document.querySelector('.carrossel-projetos').addEventListener('mouseenter', () => {
        clearInterval(intervalo);
    });
    
    // Retomar após hover
    document.querySelector('.carrossel-projetos').addEventListener('mouseleave', () => {
        intervalo = setInterval(() => {
            const nextIndex = (currentIndex + 1) % totalGroups;
            goToGroup(nextIndex);
        }, 5000);
    });
    
    // Navegação por teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevBtn.click();
        else if (e.key === 'ArrowRight') nextBtn.click();
    });

    // Navegação fixa com mudança de cor
    const nav = document.querySelector('.navegacao');
    const homeSection = document.getElementById('home');
    const homeHeight = homeSection.offsetHeight;

    function updateNav() {
        if (window.scrollY > homeHeight - 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }

    updateNav();
    window.addEventListener('scroll', updateNav);
});