
const movies = {
    hereditario: {
        title: "Hereditário (2018)",
        category: "Terror psicológico",
        meta: "2018 • Ari Aster • 2h07",
        description: "Após a morte de sua avó, Annie Graham e sua família começam a enfrentar acontecimentos inexplicáveis. Segredos obscuros sobre seus antepassados vêm à tona, revelando uma herança assustadora.",
        facts: [
            "O filme foi escrito e dirigido por Ari Aster.",
            "Toni Collette interpreta Annie Graham.",
            "A produção utiliza miniaturas para criar algumas de suas cenas mais perturbadoras.",
            "O longa foi produzido pela A24."
        ]
    },

    invocacao: {
        title: "Invocação do Mal (2013)",
        category: "Sobrenatural",
        meta: "2013 • James Wan • 1h52",
        description: "Ed e Lorraine Warren são investigadores paranormais chamados para ajudar uma família que enfrenta acontecimentos assustadores em uma fazenda isolada.",
        facts: [
            "Inspirado nos relatos associados a Ed e Lorraine Warren.",
            "Vera Farmiga interpreta Lorraine Warren.",
            "Patrick Wilson interpreta Ed Warren.",
            "O diretor também trabalhou em Jogos Mortais e Sobrenatural."
        ]
    },

    halloween: {
        title: "Halloween (1978)",
        category: "Slasher",
        meta: "1978 • John Carpenter • 1h31",
        description: "Após escapar de uma instituição psiquiátrica, Michael Myers retorna à cidade de Haddonfield e passa a perseguir Laurie Strode.",
        facts: [
            "O filme foi rodado em aproximadamente 21 dias.",
            "A máscara de Michael Myers foi adaptada de uma máscara do Capitão Kirk, de Star Trek.",
            "John Carpenter também compôs a trilha sonora.",
            "O filme ajudou a popularizar o gênero slasher."
        ]
    },

    rec: {
        title: "[REC] (2007)",
        category: "Found Footage",
        meta: "2007 • Jaume Balagueró e Paco Plaza • 1h20",
        description: "Uma jornalista e seu cinegrafista acompanham uma equipe de bombeiros durante um plantão noturno. O que começa como uma reportagem comum se transforma em um pesadelo.",
        facts: [
            "Produção espanhola dirigida por Jaume Balagueró e Paco Plaza.",
            "A narrativa utiliza a perspectiva da câmera da equipe de reportagem.",
            "O filme ganhou uma sequência em 2009.",
            "Sua estética de imagens encontradas aumenta a sensação de realismo."
        ]
    },

    midsommar: {
        title: "Midsommar (2019)",
        category: "Terror psicológico",
        meta: "2019 • Ari Aster • 2h27",
        description: "Dani acompanha o namorado e seus amigos até uma comunidade rural na Suécia. O grupo participa de um festival tradicional que esconde costumes perturbadores.",
        facts: [
            "O filme foi dirigido por Ari Aster.",
            "Florence Pugh interpreta Dani.",
            "Grande parte da história acontece durante o dia.",
            "Existe uma versão do diretor com aproximadamente 2h51."
        ]
    },

    exorcista: {
        title: "O Exorcista (1973)",
        category: "Sobrenatural",
        meta: "1973 • William Friedkin • 2h01",
        description: "Chris MacNeil começa a perceber mudanças assustadoras no comportamento de sua filha Regan. Sem encontrar explicações médicas, procura dois sacerdotes.",
        facts: [
            "Baseado no romance de William Peter Blatty.",
            "William Friedkin dirigiu o filme.",
            "Mercedes McCambridge fez a voz do demônio.",
            "É considerado um dos grandes clássicos do terror."
        ]
    },
    
    OFarol: {
        title:"𝑶 𝑭𝒂𝒓𝒐𝒍 (𝟐𝟎𝟏𝟗)",
        category:"Terror psicológico",
        meta:"Direção: Robert Eggers • Duração: 1h49min.",
        description:"Em uma ilha isolada e castigada pelo vento e pelo mar, dois homens são encarregados de cuidar de um farol durante várias semanas. À medida que o isolamento aumenta, a convivência entre os dois se torna cada vez mais difícil, marcada por conflitos, desconfiança e comportamentos perturbadores. Entre tempestades, segredos e acontecimentos inexplicáveis, a linha entre realidade e loucura começa a desaparecer.",
        facts:[
            "Filmado em preto e branco: o diretor Robert Eggers escolheu essa estética para criar uma atmosfera antiga, sombria e desconfortável",
            "Formato incomum: o filme utiliza a proporção de tela 1.19:1, quase quadrada, inspirada em formatos cinematográficos antigos.",
            "Inspirado em uma tragédia real: o roteiro teve como uma das inspirações uma história sobre dois faroleiros galeses que ficaram presos em um farol durante uma tempestade, por volta de 1800.",
            "Filmado em película de 35 mm: a produção utilizou câmeras analógicas, em vez de filmar digitalmente.",
            "Farol construído para o filme: a equipe construiu estruturas próprias para representar o farol e a residência dos personagens.",
            "Poucos personagens: a história concentra praticamente toda a atenção nos personagens de Robert Pattinson e Willem Dafoe, tornando o isolamento ainda mais intenso."
        ]
    },

    bruxaBlair: {
        title: "A Bruxa de Blair",
        category: "Found Footage",
        meta: "1999 • 1h21min • Daniel Myrick e Eduardo Sánchez",
        description: "Três estudantes de cinema viajam até Maryland para investigar a lenda da Bruxa de Blair. Ao entrarem em uma floresta isolada, começam a vivenciar acontecimentos inexplicáveis, enquanto se perdem e percebem que talvez não estejam sozinhos.",
        facts: [
            "O filme utiliza o formato de falso documentário.",
            "Sua campanha de marketing ajudou a criar dúvidas sobre a veracidade dos acontecimentos.",
            "Foi produzido com um orçamento estimado em US$ 60 mil.",
            "Arrecadou aproximadamente US$ 248 milhões mundialmente.",
            "Grande parte dos diálogos foi improvisada pelos atores.",
            "O terror é construído principalmente por sons, tensão e acontecimentos fora de cena."
        ]

    },

     

}

    





// ELEMENTOS

const modal = document.getElementById("movieModal");


// ABRIR DETALHES

function showDetails(movieId) {

    const movie = movies[movieId];

    if (!movie || !modal) return;

    document.getElementById("modalCategory").textContent = movie.category;
    document.getElementById("modalTitle").textContent = movie.title;
    document.getElementById("modalMeta").textContent = movie.meta;
    document.getElementById("modalDescription").textContent = movie.description;

    const factsList = document.getElementById("modalFacts");

    factsList.replaceChildren();

    movie.facts.forEach(fact => {

        const li = document.createElement("li");
        li.textContent = fact;

        factsList.appendChild(li);

    });

    modal.classList.add("active");

}


// FECHAR JANELA

function closeModal() {

    if (!modal) return;

    modal.classList.remove("active");

}


// FECHAR CLICANDO FORA

if (modal) {

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {
            closeModal();
        }

    });

}


// FECHAR COM ESC

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeModal();
    }

});


// FILTROS

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".movie-card");
const empty = document.getElementById("empty");

filters.forEach(button => {

    button.addEventListener("click", function() {

        filters.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const category = button.dataset.filter;
        let visible = 0;

        cards.forEach(card => {

            const matches =
                category === "todos" ||
                card.dataset.category === category;

            card.style.display = matches ? "" : "none";

            if (matches) visible++;

        });

        if (empty) {
            empty.style.display = visible === 0 ? "block" : "none";
        }

    });

});
