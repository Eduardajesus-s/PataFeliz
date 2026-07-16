var PRODUTOS = [
  { id: 'p1', nome: 'Ração Premium Cães Adultos 15kg', categoria: 'Alimentação', preco: 189.9, imagem: 'assets/racao15.jpeg' },
  { id: 'p2', nome: 'Ração Filhotes Gatos 3kg', categoria: 'Alimentação', preco: 79.9, imagem: 'assets/gatos3.jpeg' },
  { id: 'p3', nome: 'Coleira Ajustável Rosa', categoria: 'Acessórios', preco: 34.5, imagem: 'assets/coleira.jpeg' },
  { id: 'p4', nome: 'Caminha Ortopédica G', categoria: 'Conforto', preco: 219.0, imagem: 'assets/caminha.jpeg' },
  { id: 'p5', nome: 'Shampoo Neutro 500ml', categoria: 'Higiene', preco: 42.9, imagem: 'assets/shampoo.jpeg' },
  { id: 'p6', nome: 'Brinquedo Mordedor Osso', categoria: 'Diversão', preco: 24.9, imagem: 'assets/osso.jpeg' },
  { id: 'p7', nome: 'Arranhador para Gatos', categoria: 'Diversão', preco: 129.0, imagem: 'assets/arranhador.jpeg' },
  { id: 'p8', nome: 'Comedouro Duplo Inox', categoria: 'Acessórios', preco: 59.9, imagem: 'assets/comedouro.jpeg' },
];

document.addEventListener('DOMContentLoaded', function () {
  var gradeProdutos = document.getElementById('gradeProdutos');

  for (var i = 0; i < PRODUTOS.length; i++) {
    var card = criarCardProduto(PRODUTOS[i]);
    gradeProdutos.appendChild(card);
  }

  function criarCardProduto(produto) {
    var card = document.createElement('article');
    card.className = 'card-produto';

    var imagemProduto = document.createElement('img');
    imagemProduto.className = 'imagem-produto';
    imagemProduto.src = produto.imagem;
    imagemProduto.alt = produto.nome;

    var corpoProduto = document.createElement('div');
    corpoProduto.className = 'corpo-produto';

    var categoriaProduto = document.createElement('span');
    categoriaProduto.className = 'categoria-produto';
    categoriaProduto.textContent = produto.categoria;

    var nomeProduto = document.createElement('span');
    nomeProduto.className = 'nome-produto';
    nomeProduto.textContent = produto.nome;

    var precoProduto = document.createElement('span');
    precoProduto.className = 'preco-produto';
    precoProduto.textContent = 'R$ ' + produto.preco.toFixed(2).replace('.', ',');

    var botaoProduto = document.createElement('button');
    botaoProduto.type = 'button';
    botaoProduto.className = 'botao-produto';
    botaoProduto.textContent = 'Adicionar ao carrinho';

    botaoProduto.addEventListener('click', function () {
      addAoCarrinho(produto);
      showToast(produto.nome + ' adicionado ao carrinho.');
    });

    corpoProduto.appendChild(categoriaProduto);
    corpoProduto.appendChild(nomeProduto);
    corpoProduto.appendChild(precoProduto);
    corpoProduto.appendChild(botaoProduto);

    card.appendChild(imagemProduto);
    card.appendChild(corpoProduto);

    return card;
  }
});
