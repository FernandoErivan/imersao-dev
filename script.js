let cardContainer = document.querySelector(".card-container");
let dados = [];

// Função para carregar os dados do JSON e renderizar os cards iniciais
async function carregarDados(){
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

// Função que é chamada pelo botão "Buscar"
function iniciarBusca() {
    const termoBusca = document.getElementById("searchInput").value;
    const filmesFiltrados = dados.filter(filme => 
        filme.nome.toLowerCase().includes(termoBusca.toLowerCase())
    );
    renderizarCards(filmesFiltrados);
}

function renderizarCards(dados){
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for(let dado of dados){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.descricao}</p>
        <p>Ano: ${dado.ano}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>`

        cardContainer.appendChild(article);
    }
}
carregarDados(); // Chama a função para carregar os filmes e séries assim que a página é carregada
