//Larissa de Almeida
//Jessica Gomes

// Menu hamburguer
const menuButton = document.getElementById('menu-button');
const menu = document.getElementById('menu');

if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    menu.classList.toggle('show');
    menuButton.classList.toggle('active');
  });
}

// Formulário de contato
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const nome = document.getElementById('nome').value;
      const email = document.getElementById('email').value;
      const mensagem = document.getElementById('mensagem').value;

      if (nome && email && mensagem) {
        alert('Obrigado, ' + nome + '! Sua mensagem foi enviada com sucesso.');
        form.reset();
      } else {
        alert('Por favor, preencha todos os campos.');
      }
    });
  }
});
