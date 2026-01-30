//MESMA COISA DO CARDS.JS PORÉM EXIBE PRODUTOS QUE TENHAM DESTAQUE: TRUE


document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector("#carousel-destaques");

 
  fetch("http://localhost:3000/produtos")
    .then((response) => response.json())
    .then((produtos) => {
      // FILTRA E EXIBE PRODUTOS COM DESTAQUE: TRUE
      const destaques = produtos.filter((p) => p.destaque);

      destaques.forEach((produto) => {
        const descontoPercentual = parseFloat(produto.desconto.replace("%", ""));
        const precoComDesconto = produto.preco - produto.preco * (descontoPercentual / 100);

        // CARD:
        const cardHTML = `
          <div class="item">
            <a href="./produto0.html?id=${produto.id}" class="text-decoration-none">
              <div class="card text-center p-3">
                <img src="${produto.imagemPrincipal}" class="card-img-top" alt="${produto.nome}">
                <div class="card-body">
                  <h6 class="card-title fst-italic">${produto.nome}</h6>
                  <p class="precos">
                    <span class="price-old">R$ ${produto.preco.toFixed(2).replace('.', ',')}</span><br>
                    <span class="price-new">R$ ${precoComDesconto.toFixed(2).replace('.', ',')}</span>
                    <span class="discount">-${produto.desconto}</span>
                  </p>
                </div>
              </div>
            </a>
          </div>
        `;

        carousel.insertAdjacentHTML("beforeend", cardHTML);
      });
    })
    .catch((error) => console.error("Erro ao carregar produtos em destaque:", error));
});
