var CHAVE_CLIENTES = 'patafeliz_clientes';
var CHAVE_CARRINHO = 'patafeliz_carrinho';

function getClientes() {
  var texto = localStorage.getItem(CHAVE_CLIENTES);
  if (texto) {
    return JSON.parse(texto);
  }
  return [];
}

function saveCliente(cliente) {
  var clientes = getClientes();
  cliente.id = Date.now();
  clientes.push(cliente);
  localStorage.setItem(CHAVE_CLIENTES, JSON.stringify(clientes));
  return cliente;
}

function getCarrinho() {
  var texto = localStorage.getItem(CHAVE_CARRINHO);
  if (texto) {
    return JSON.parse(texto);
  }
  return [];
}

function addAoCarrinho(produto) {
  var carrinho = getCarrinho();
  var item = {
    id: produto.id,
    nome: produto.nome,
    categoria: produto.categoria,
    preco: produto.preco,
    emoji: produto.emoji,
    adicionadoEm: Date.now()
  };
  carrinho.push(item);
  localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

function showToast(mensagem) {
  var notificacao = document.getElementById('notificacao');
  if (!notificacao) {
    return;
  }
  notificacao.textContent = mensagem;
  notificacao.classList.add('mostrar');
  clearTimeout(showToast.tempo);
  showToast.tempo = setTimeout(function () {
    notificacao.classList.remove('mostrar');
  }, 2600);
}

function formatDate(valor) {
  if (!valor) {
    return '';
  }
  var partes = valor.split('-');
  var ano = partes[0];
  var mes = partes[1];
  var dia = partes[2];
  if (!ano || !mes || !dia) {
    return valor;
  }
  return dia + '/' + mes + '/' + ano;
}

function initNavbar() {
  var alternarNavegacao = document.getElementById('alternarNavegacao');
  var linksNavegacao = document.getElementById('linksNavegacao');
  if (!alternarNavegacao || !linksNavegacao) {
    return;
  }
  alternarNavegacao.addEventListener('click', function () {
    var aberto = linksNavegacao.classList.toggle('aberto');
    if (aberto) {
      alternarNavegacao.setAttribute('aria-expanded', 'true');
    } else {
      alternarNavegacao.setAttribute('aria-expanded', 'false');
    }
  });
}

document.addEventListener('DOMContentLoaded', initNavbar);
