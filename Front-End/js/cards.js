document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("produtos-container");

  // FETCH LIGANDO NA ROTA DO SERVER
  fetch("http://localhost:3000/produtos")
    .then((response) => response.json())
    .then((produtos) => {
      produtos.forEach((produto) => {
        // CALCULA O VALOR DO PRODUTO UTILIZANDO O DESCONTO
        const descontoPercentual = parseFloat(produto.desconto.replace("%", ""));
        const precoComDesconto = produto.preco - produto.preco * (descontoPercentual / 100);

        // CARD QUE SERÁ EXIBIDO NO HTML
        const cardHTML = `
          <div class="col-6 col-md-4 col-xl-3">
            <a href="./produto0.html?id=${produto.id}" style="text-decoration: none;">

              <div class="card text-center p-3">
                <img src="..${produto.imagemPrincipal}" class="card-img-top" alt="${produto.nome}">
                <div class="card-body">
                  <h6 class="card-title fst-italic" style="font-size: 17.5px;">${produto.nome}</h6>
                  <p style="text-align: left; margin-top: 5vh;">
                    <span class="price-old">R$ ${produto.preco.toFixed(2).replace('.', ',')}</span><br>
                    <span class="price-new">R$ ${precoComDesconto.toFixed(2).replace('.', ',')}</span>
                    <span class="discount">-${produto.desconto}</span>
                  </p>
                </div>
              </div>
            </a>
          </div>
        `;

        container.insertAdjacentHTML("beforeend", cardHTML);
      });
    })
    .catch((error) => console.error("Erro ao carregar produtos:", error));
});

