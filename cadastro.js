document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('formCadastro');
  var retornoFormulario = document.getElementById('retornoFormulario');

  form.addEventListener('submit', function (evento) {
    evento.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var cliente = {
      tutorNome: form.tutorNome.value.trim(),
      tutorTelefone: form.tutorTelefone.value.trim(),
      tutorEndereco: form.tutorEndereco.value.trim(),
      dataAtendimento: form.dataAtendimento.value,
      animalNome: form.animalNome.value.trim(),
      animalIdade: form.animalIdade.value,
      animalPorte: form.animalPorte.value
    };

    saveCliente(cliente);
    form.reset();

    retornoFormulario.textContent = 'Cadastro de ' + cliente.animalNome + ' salvo com sucesso.';
    setTimeout(function () {
      retornoFormulario.textContent = '';
    }, 4000);
  });
});
