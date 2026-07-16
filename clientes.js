document.addEventListener('DOMContentLoaded', function () {
  var gradeClientes = document.getElementById('gradeClientes');
  var estadoVazio = document.getElementById('estadoVazio');
  var sobreposicaoModal = document.getElementById('sobreposicaoModal');
  var fecharModal = document.getElementById('fecharModal');

  var clientes = getClientes();

  if (clientes.length === 0) {
    estadoVazio.hidden = false;
  } else {
    for (var i = clientes.length - 1; i >= 0; i--) {
      var card = criarCard(clientes[i]);
      gradeClientes.appendChild(card);
    }
  }

  function criarCard(cliente) {
    var card = document.createElement('article');
    card.className = 'card-cliente';

    var titulo = document.createElement('h3');
    titulo.textContent = cliente.animalNome;

    var dataCard = document.createElement('p');
    dataCard.className = 'data-card';
    dataCard.textContent = formatDate(cliente.dataAtendimento);

    var etiquetaCard = document.createElement('span');
    etiquetaCard.className = 'etiqueta-card';
    etiquetaCard.textContent = cliente.animalPorte;

    card.appendChild(titulo);
    card.appendChild(dataCard);
    card.appendChild(etiquetaCard);

    card.addEventListener('click', function () {
      abrirModal(cliente);
    });

    return card;
  }

  function abrirModal(cliente) {
    document.getElementById('tituloModal').textContent = cliente.animalNome + ' — ficha de atendimento';
    document.getElementById('nomeTutorModal').textContent = cliente.tutorNome;
    document.getElementById('telefoneTutorModal').textContent = cliente.tutorTelefone;
    document.getElementById('enderecoTutorModal').textContent = cliente.tutorEndereco;
    document.getElementById('dataModal').textContent = formatDate(cliente.dataAtendimento);
    document.getElementById('nomeAnimalModal').textContent = cliente.animalNome;
    document.getElementById('idadeAnimalModal').textContent = cliente.animalIdade + ' anos';
    document.getElementById('porteAnimalModal').textContent = cliente.animalPorte;
    sobreposicaoModal.hidden = false;
  }

  function fecharModalFn() {
    sobreposicaoModal.hidden = true;
  }

  fecharModal.addEventListener('click', fecharModalFn);

  sobreposicaoModal.addEventListener('click', function (evento) {
    if (evento.target === sobreposicaoModal) {
      fecharModalFn();
    }
  });

  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape' && !sobreposicaoModal.hidden) {
      fecharModalFn();
    }
  });
});
