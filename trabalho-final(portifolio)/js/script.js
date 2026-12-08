// 1. Menu do celular
const botaoMenu = document.getElementById("botao-menu");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", menu.classList.contains("aberto"));
});

// Fecha o menu ao clicar em um link
menu.addEventListener("click", function () {
  menu.classList.remove("aberto");
  botaoMenu.setAttribute("aria-expanded", "false");
});

// 2. Tema claro e escuro
const botaoTema = document.getElementById("botao-tema");

botaoTema.addEventListener("click", function () {
  document.body.classList.toggle("escuro");

  if (document.body.classList.contains("escuro")) {
    botaoTema.textContent = "Tema claro";
  } else {
    botaoTema.textContent = "Tema escuro";
  }
});

// 3. Filtro de projetos
const filtros = document.querySelectorAll(".filtro");
const projetos = document.querySelectorAll(".projeto");

filtros.forEach(function (botao) {
  botao.addEventListener("click", function () {
    const escolha = botao.getAttribute("data-filtro");

    // Marca só o botão clicado
    filtros.forEach(function (outro) {
      outro.classList.remove("ativo");
      outro.setAttribute("aria-pressed", "false");
    });
    botao.classList.add("ativo");
    botao.setAttribute("aria-pressed", "true");

    // Mostra ou esconde cada projeto
    projetos.forEach(function (projeto) {
      const categoria = projeto.getAttribute("data-categoria");
      projeto.hidden = escolha !== "todos" && escolha !== categoria;
    });
  });
});

// 4. Validação do formulário
const formulario = document.getElementById("formulario");
const nome = document.getElementById("nome");
const email = document.getElementById("email");
const mensagem = document.getElementById("mensagem");
const aviso = document.getElementById("aviso");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // não deixa a página recarregar

  if (nome.value.trim() === "") {
    aviso.textContent = "Escreva o seu nome.";
    nome.focus();
  } else if (email.value === "" || !email.validity.valid) {
    aviso.textContent = "Escreva um e-mail válido.";
    email.focus();
  } else if (mensagem.value.trim() === "") {
    aviso.textContent = "Escreva a sua mensagem.";
    mensagem.focus();
  } else {
    aviso.textContent = "Tudo certo! Abrindo o seu e-mail para enviar.";
    const texto = mensagem.value + "\n\nNome: " + nome.value + "\nE-mail: " + email.value;
    window.location.href = "mailto:akira.takenouchi@sempreceub.com?subject=Contato&body=" + encodeURIComponent(texto);
  }
});

// 5. Calcula a idade (nascimento: 13/10/2006)
const hoje = new Date();
let idade = hoje.getFullYear() - 2006;

// No JavaScript os meses começam em 0, então outubro é 9
if (hoje.getMonth() < 9 || (hoje.getMonth() === 9 && hoje.getDate() < 13)) {
  idade = idade - 1;
}
document.getElementById("idade").textContent = idade;
