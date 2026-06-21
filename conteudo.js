// ==========================================================================
// 1. BASE DE DADOS DOS ARTIGOS (CONTEÚDOS PROFISSIONAIS EXPANDIDOS)
// ==========================================================================
const artigos = {
    js: {
        titulo: "Dominando a Performance com Closures e Escopo no JS Moderno",
        tempoLeitura: "7 min de leitura",
        tags: ["JavaScript", "Performance", "MemoryManagement"],
        html: `
            <p>Para criar aplicações web rápidas e fluidas, compreender como o motor V8 gerencia a memória não é um capricho, mas sim uma necessidade. Vamos analisar como o escopo léxico interage diretamente com o Garbage Collector.</p>
            
            <h3 id="entendendo-o-escopo-lexico">Entendendo o Escopo Léxico</h3>
            <p>No JavaScript, o escopo de uma função é definido no momento em que ela é escrita (tempo de compilação) e não quando é executada. Isso significa que uma função interna sempre terá acesso às variáveis da função que a envolve.</p>
            
            <h3 id="o-mecanismo-das-closures">O Mecanismo das Closures</h3>
            <p>Uma closure ocorre quando uma função interna é guardada para ser executada mais tarde, mantendo uma referência viva ao seu escopo original. Veja este padrão clássico de encapsulamento:</p>
            
            <pre><code>function criarContador() {
    let contagem = 0; // Variável privada protegida no escopo léxico
    return function() {
        contagem++;
        return contagem;
    };
}
const incrementar = criarContador();
console.log(incrementar()); // 1
console.log(incrementar()); // 2</code></pre>

            <h3 id="como-evitar-memory-leaks">Como Evitar Memory Leaks</h3>
            <p>O perigo surge quando guardamos referências a objetos grandes dentro de closures globais de forma inadvertida. Se a função interna continuar acessível no sistema, o <strong>Garbage Collector</strong> nunca conseguirá limpar as variáveis do escopo pai, gerando vazamento de memória (Memory Leaks).</p>
            <p>Recomenda-se anular referências (definindo-as como <code>null</code>) quando estas deixarem de ser necessárias, especialmente ao lidar com Event Listeners ou temporizadores.</p>
        `
    },
    arquitetura: {
        titulo: "Clean Architecture: Vale a pena aplicar em projetos pequenos?",
        tempoLeitura: "9 min de leitura",
        tags: ["Arquitetura", "Engenharia", "BoasPráticas"],
        html: `
            <p>A arquitetura de software ideal deve proteger o coração do negócio contra mudanças drásticas de tecnologia. Mas será que o custo de implementação compensa em cenários pequenos?</p>
            
            <h3 id="a-essencia-da-arquitetura-limpa">A Essência da Arquitetura Limpa</h3>
            <p>Popularizada por Robert C. Martin ("Uncle Bob"), a Clean Architecture foca na separação estrita de preocupações. O código é estruturado em camadas concêntricas onde as camadas internas não conhecem nada sobre as externas.</p>
            
            <h3 id="entidades-e-casos-de-uso">Entidades e Casos de Uso</h3>
            <p>O núcleo da aplicação contém as regras de negócio abstratas (Entidades) e os fluxos de interação (Casos de Uso). Esta camada deve ser pura, livre de frameworks ou referências a bases de dados.</p>
            
            <pre><code>// Camada de Domínio: Totalmente isolada e testável
class Utilizador {
    constructor(nome, email) {
        this.nome = nome;
        this.email = email;
        this.validarEmail();
    }
    validarEmail() {
        if (!this.email.includes('@')) {
            throw new Error("Email inválido");
        }
    }
}</code></pre>

            <h3 id="o-custo-do-overengineering">O Custo do Overengineering</h3>
            <p>Para projetos pequenos ou MVPs, criar adaptadores, interfaces, repositórios e entidades separadas pode desacelerar o desenvolvimento inicial. O segredo está em aplicar princípios SOLID desde o início, sem necessariamente criar dezenas de ficheiros e pastas que não trazem benefícios imediatos.</p>
        `
    },
    carreira: {
        titulo: "A importância dos erros conscientes na evolução técnica",
        tempoLeitura: "5 min de leitura",
        tags: ["Carreira", "Mentalidade", "Produtividade"],
        html: `
            <p>A trajetória de um desenvolvedor sénior não é medida pela ausência de erros, mas sim pela profundidade das lições extraídas de cada falha estruturada.</p>
            
            <h3 id="o-que-sao-erros-conscientes">O que são Erros Conscientes?</h3>
            <p>Errar de forma consciente significa criar ambientes controlados (sandboxes) para testar os limites de uma tecnologia. É desafiar as "regras de ouro" dos tutoriais para entender de forma empírica o motivo real por trás delas.</p>
            
            <h3 id="construindo-resiliencia-tecnica">Construindo Resiliência Técnica</h3>
            <p>Quando quebramos uma aplicação de propósito (por exemplo, simulando alta latência na rede ou concorrência pesada na BD), ganhamos uma percepção prática de como os sistemas falham em produção, agilizando diagnósticos futuros.</p>
            
            <h3 id="cultura-post-mortem">Cultura de Post-Mortem</h3>
            <p>Documentar o que correu mal sem procurar culpados é a chave para o crescimento técnico coletivo nas equipas modernas de engenharia.</p>
        `
    },
    react: {
        titulo: "Introdução ao React Hooks: Uma Abordagem Prática",
        tempoLeitura: "6 min de leitura",
        tags: ["React", "Frontend", "JavaScript"],
        html: `
            <p>Os Hooks revolucionaram o ecossistema do React ao permitir o uso de estado e ciclos de vida em componentes funcionais. Vamos compreender os dois Hooks mais fundamentais.</p>
            
            <h3 id="gerenciamento-com-usestate">Gerenciamento com useState</h3>
            <p>O <code>useState</code> permite rastrear estados locais. Sempre que a função modificadora é chamada, o React agenda uma nova renderização do componente para atualizar a interface.</p>
            
            <pre><code>import React, { useState } from 'react';

function Contador() {
    const [contador, setContador] = useState(0);
    return (
        &lt;button onClick={() => setContador(contador + 1)}&gt;
            Cliques: {contador}
        &lt;/button>
    );
}</code></pre>

            <h3 id="efeitos-com-useeffect">Efeitos com useEffect</h3>
            <p>Para lidar com efeitos colaterais — como chamadas de API, manipulação direta do DOM ou subscrições — utilizamos o <code>useEffect</code>. Gerenciar a sua matriz de dependências é vital para evitar loops infinitos de renderização.</p>
            <pre><code>import React, { useState, useEffect } from 'react';
function Relogio() {
    const [hora, setHora] = useState(new Date());
    useEffect(() => {
        const timer = setInterval(() => setHora(new Date()), 1000);
        return () =&gt; clearInterval(timer); // Limpeza do timer
    }, []); // Executa apenas na montagem
    return &lt;div&gt;Hora atual: {hora.toLocaleTimeString()}&lt;/div&gt;;
}</code></pre>

        `
    },
    CSS: {
        titulo:"CSS Grid vs Flexbox: Quando e Como Usar Cada Um",
        tempoLeitura:"5 min de leitura",
        tags:["CSS","Frontend","Design"],
        html:`
            <p>O CSS moderno oferece duas poderosas ferramentas de layout: Flexbox e Grid. Cada uma tem suas forças e fraquezas, e entender quando usar cada uma é crucial para criar interfaces responsivas e eficientes.</p>
            <h3 id="entendendo-o-flexbox">Entendendo o Flexbox</h3>
            <p>O Flexbox é ideal para layouts unidimensionais, seja em linha ou coluna. Ele permite alinhar e distribuir espaço entre itens de forma eficiente.</p>
            <pre><code>.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}</code></pre>
        <h3 id="entendendo-o-grid">Entendendo o Grid</h3
        <p> O CSS Grid é mais adequado para layouts bidimensionais, permitindo controlar linhas e colunas simultaneamente. Ele é perfeito para criar estruturas complexas de página.</p>
        <pre><code>.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-gap: 20px;
}</code></pre>
        <h3 id="quando-usar-cada-um">Quando Usar Cada Um</h3>
        <p>Use Flexbox para componentes menores e layouts lineares, enquanto o Grid é mais apropriado para layouts de página completos. Em muitos casos, uma combinação de ambos pode ser a melhor abordagem.</p>
        `
    },
    tailwind: {
        titulo:"Tailwind CSS: A Revolução do Design Utilitário",
        tempoLeitura:"4 min de leitura",
        tags:["Tailwind","CSS","Frontend"],
        html:`
            <p>O Tailwind CSS introduziu uma abordagem utilitária para estilização, permitindo que desenvolvedores construam interfaces rapidamente sem sair do HTML.</p>
            <h3 id="o-que-e-tailwind">O que é Tailwind CSS?</h3>
            <p>Tailwind é um framework CSS que fornece classes utilitárias para estilizar elementos diretamente no HTML, promovendo consistência e velocidade no desenvolvimento.</p>
            <h3 id="vantagens-do-tailwind">Vantagens do Tailwind</h3>
            <ul>
                <li>Rapidez no desenvolvimento com classes pré-definidas.</li>
                <li>Facilidade de manutenção e consistência visual.</li>
                <li>Permite criar designs responsivos com facilidade.</li>
            </ul>
            <h3 id="quando-usar-tailwind">Quando Usar Tailwind</h3>
            <p>Tailwind é ideal para projetos que exigem prototipagem rápida e consistência visual. No entanto, para projetos muito pequenos ou com requisitos de design altamente personalizados, pode ser mais eficiente usar CSS tradicional.</p>
        `
    },
    node: {
        titulo:"Node.js: Construindo APIs Performáticas",
        tempoLeitura:"6 min de leitura",
        tags:["Node.js","Backend","API"],
        html:`
            <p>O Node.js é um runtime JavaScript que permite executar código do lado do servidor, tornando possível a construção de APIs performáticas e escaláveis.</p>
            <h3 id="o-que-e-nodejs">O que é Node.js?</h3>
            <p>O Node.js é um ambiente de execução do JavaScript fora do navegador, permitindo que desenvolvedores criem aplicações backend em JavaScript.</p>
            <h3 id="vantagens-do-nodejs">Vantagens do Node.js</h3>
            <ul>
                <li>Desempenho elevado devido à arquitetura não bloqueante.</li>
                <li>Facilidade de escalabilidade para aplicações web.</li>
                <li>Ecossistema rico com uma ampla variedade de pacotes disponíveis.</li>
            </ul>
            <h3 id="quando-usar-nodejs">Quando Usar Node.js</h3>
            <p>O Node.js é ideal para projetos que exigem alto desempenho e escalabilidade, especialmente em aplicações web real-time e APIs RESTful.</p>
        `
    }
};

// ==========================================================================
// 2. FUNÇÕES AUXILIARES DE NAVEGAÇÃO E URL
// ==========================================================================
function getParametro(nome) {
    const params = new URLSearchParams(window.location.search);
    return params.get(nome);
}

// ==========================================================================
// 3. INICIALIZAÇÃO E LÓGICA DO SISTEMA (DOM)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const contentContainer = document.getElementById('content');
    const sidebarNav = document.getElementById('sidebarNav');
    const tocNav = document.getElementById('toc');
    const authorCard = document.getElementById('authorCard');
    const recGrid = document.getElementById('recGrid');
    const searchInput = document.getElementById('searchArticle');
    
    // Identifica o artigo atual ou define o 'js' como padrão
    const artigoAtual = getParametro('artigo') || 'js';

    // ---- A. GERAR E CONFIGURAR LINKS DA SIDEBAR ----
    function renderSidebarLinks() {
        if (!sidebarNav) return;
        sidebarNav.innerHTML = '';

        Object.keys(artigos).forEach(chave => {
            const link = document.createElement('a');
            link.href = `conteudo.html?artigo=${chave}`;
            link.className = `sidebar-link ${chave === artigoAtual ? 'active' : ''}`;
            link.innerText = artigos[chave].titulo;
            link.setAttribute('data-title', artigos[chave].titulo.toLowerCase());
            sidebarNav.appendChild(link);
        });
    }
    renderSidebarLinks();

    // ---- B. INPUT DE PESQUISA EM TEMPO REAL ----
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const termo = e.target.value.toLowerCase().trim();
            const links = sidebarNav.querySelectorAll('.sidebar-link');
            let encontrou = false;

            const msgAnterior = sidebarNav.querySelector('.no-results-message');
            if (msgAnterior) msgAnterior.remove();

            links.forEach(link => {
                const titulo = link.getAttribute('data-title');
                if (titulo.includes(termo)) {
                    link.style.display = 'block';
                    encontrou = true;
                } else {
                    link.style.display = 'none';
                }
            });

            if (!encontrou && termo !== '') {
                const noResults = document.createElement('div');
                noResults.className = 'no-results-message';
                noResults.innerText = 'Nenhum artigo encontrado...';
                sidebarNav.appendChild(noResults);
            }
        });
    }

    // ---- C. RENDERIZAÇÃO DO ARTIGO COMPLETO E METADADOS ----
    if (contentContainer && artigos[artigoAtual]) {
        const dados = artigos[artigoAtual];
        document.title = `${dados.titulo} | Blog Rute Uamusse`;

        const tagsHTML = dados.tags.map(t => `<span class="tag-badge">#${t}</span>`).join(' ');

        contentContainer.innerHTML = `
            <div class="artigo-meta-expandida">
                <div class="meta-tags">${tagsHTML}</div>
                <h2>${dados.titulo}</h2>
                <div class="meta-autora">
                    <img src="Foto-Profissional.png" alt="Rute Uamusse" class="avatar-mini">
                    <div>
                        <span class="nome-autora">Rute Uamusse</span>
                        <span class="detalhes-leitura">Publicado em 2026 • <i class="far fa-clock"></i> ${dados.tempoLeitura}</span>
                    </div>
                </div>
            </div>
            <div class="artigo-corpo">${dados.html}</div>
        `;

        // ---- D. GERAR TABELA DE CONTEÚDOS (TOC) DINÂMICA ----
        const subtitulos = contentContainer.querySelectorAll('h3, h4');
        if (tocNav && subtitulos.length > 0) {
    tocNav.innerHTML = '';
            subtitulos.forEach(sub => {
                const tocLink = document.createElement('a');
                tocLink.href = `#${sub.id}`;
                tocLink.innerText = sub.innerText;
                tocNav.appendChild(tocLink);
            });
        }

        // ---- E. INJETAR RECURSO "COPIAR CÓDIGO" NOS BLOCOS <PRE> ----
        const blocosCodigo = contentContainer.querySelectorAll('pre');
        blocosCodigo.forEach(bloco => {
            bloco.style.position = 'relative';
            const btnCopy = document.createElement('button');
            btnCopy.className = 'btn-copy-code';
            btnCopy.innerHTML = '<i class="far fa-copy"></i> Copiar';
            
            btnCopy.addEventListener('click', () => {
                const codigo = bloco.querySelector('code').innerText;
                navigator.clipboard.writeText(codigo).then(() => {
                    btnCopy.innerHTML = '<i class="fas fa-check"></i> Copiado!';
                    btnCopy.classList.add('copied');
                    setTimeout(() => {
                        btnCopy.innerHTML = '<i class="far fa-copy"></i> Copiar';
                        btnCopy.classList.remove('copied');
                    }, 2000);
                });
            });
            bloco.appendChild(btnCopy);
        });

        // ---- F. GERAR BIOGRAFIA DA AUTORA ----
        if (authorCard) {
            authorCard.innerHTML = `
                <div class="author-card">
                    <img src="Foto-Profissional.png" alt="Rute Uamusse" class="author-avatar">
                    <div class="author-info">
                        <h4>Escrito por Rute Uamusse</h4>
                        <p>Desenvolvedora Web focada em criar arquiteturas performáticas, limpas e com excelente experiência para o utilizador.</p>
                        <div class="author-socials">
                            <a href="https://github.com/Rute97" target="_blank"><i class="fab fa-github"></i></a>
                            <a href="https://linkedin.com/in/rute-mateus-uamusse-b72a2b395" target="_blank"><i class="fab fa-linkedin"></i></a>
                        </div>
                    </div>
                </div>
            `;
        }

        // ---- G. GERAR RECOMENDAÇÕES DE LEITURA ----
        if (recGrid) {
            recGrid.innerHTML = '';
            const chavesRestantes = Object.keys(artigos).filter(c => c !== artigoAtual).slice(0, 2);
            chavesRestantes.forEach(chave => {
                const artRec = artigos[chave];
                const card = document.createElement('a');
                card.href = `conteudo.html?artigo=${chave}`;
                card.className = 'rec-card';
                card.innerHTML = `
                    <span class="rec-tag">${artRec.tags[0]}</span>
                    <h4>${artRec.titulo}</h4>
                    <span class="rec-time">${artRec.tempoLeitura}</span>
                `;
                recGrid.appendChild(card);
            });
        }
    }

    // ---- H. ATUALIZAR BARRA DE PROGRESSO FLUTUANTE ----
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        const bar = document.getElementById('progressBar');
        if (bar) bar.style.width = scrolled + '%';
    }, { passive: true });

    // [Coloque este bloco no final do seu document.addEventListener('DOMContentLoaded', () => { ... })]

const sidebar = document.getElementById('sidebar');
const btnCloseSidebar = document.getElementById('closeSidebar');
const btnOpenSidebar = document.getElementById('openSidebar');
const sidebarLinks = document.querySelectorAll('.sidebar-link');

// Função para abrir a barra
if (btnOpenSidebar && sidebar) {
    btnOpenSidebar.addEventListener('click', () => {
        sidebar.classList.add('active');
    });
}

// Função para fechar a barra
if (btnCloseSidebar && sidebar) {
    btnCloseSidebar.addEventListener('click', () => {
        sidebar.classList.remove('active');
    });
}

// Micro-interação: Se o utilizador clicar num artigo enquanto estiver no mobile, fecha a barra automaticamente
sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768 && sidebar) {
            sidebar.classList.remove('active');
        }
    });
});

document.querySelectorAll("pre").forEach(p => console.log(p.innerHTML));

});