const perguntas = [
  {
    pergunta: "Qual é a capital do Brasil?",
    opcoes: ["Rio de Janeiro", "Brasília", "São Paulo"],
    resposta: "Brasília"
  },
  {
    pergunta: "Quanto é 2 + 2?",
    opcoes: ["3", "4", "5"],
    resposta: "4"
  },
  {
    pergunta: "Qual linguagem é usada para estilizar páginas web?",
    opcoes: ["HTML", "CSS", "JavaScript"],
    resposta: "CSS"
  }
];

let indiceAtual = 0;
let pontuacao = 0;
let respostaSelecionada = "";

function carregarPergunta() {
  const pergunta = perguntas[indiceAtual];

  document.getElementById("pergunta").textContent =
    pergunta.pergunta;

  const opcoesDiv = document.getElementById("opcoes");
  opcoesDiv.innerHTML = "";

  pergunta.opcoes.forEach(function(opcao) {
    const botao = document.createElement("button");
    botao.textContent = opcao;

    botao.onclick = function() {
      respostaSelecionada = opcao;
    };

    opcoesDiv.appendChild(botao);
  });
}

function proximaPergunta() {
  if (respostaSelecionada === perguntas[indiceAtual].resposta) {
    pontuacao++;
  }

  respostaSelecionada = "";
  indiceAtual++;

  if (indiceAtual < perguntas.length) {
    carregarPergunta();
  } else {
    document.querySelector(".quiz-container").innerHTML =
      "<h2>Você acertou " +
      pontuacao +
      " de " +
      perguntas.length +
      " perguntas!</h2>";
  }
}

carregarPergunta();