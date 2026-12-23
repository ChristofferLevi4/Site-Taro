const WHATSAPP = "5511948577110";
const c = (nome, valor, descricao = "") => ({ nome, valor, descricao });
const BREVE = "Sim ou não: 3 cartas do tarot, confirmadas com 2 do baralho cigano. Explicação breve.";
const LONGA = "De 6 a 9 cartas do tarot, conforme a pergunta, confirmadas com 3 do baralho cigano. Explicação longa e profunda.";

const CONSULTAS = {
  "Objetivas": [
    c("1 pergunta objetiva", "R$ 4,00", BREVE),
    c("2 perguntas objetivas", "R$ 7,00", BREVE),
    c("5 perguntas objetivas", "R$ 18,00", BREVE)
  ],
  "Detalhadas": [
    c("1 pergunta detalhada", "R$ 6,00", LONGA),
    c("2 perguntas detalhadas", "R$ 10,00", LONGA),
    c("5 perguntas detalhadas", "R$ 22,00", LONGA)
  ],
  "Métodos": [
    c("Templo de Afrodite", "R$ 40,00", "Como o relacionamento vai fluir, como está o lado da outra pessoa e o seu, e as tendências futuras."),
    c("Templo de Apolo", "R$ 40,00"),
    c("Templo do Diabo", "R$ 40,00", "Para descobrir se houve traição e se a pessoa é fiel."),
    c("Toca do Amor", "R$ 40,00"),
    c("Templo da Aparência", "R$ 15,00", "Como as pessoas te enxergam e como é o seu magnetismo.")
  ],
  "Combos": [
    c("Combo básico", "R$ 10,00", "2 objetivas + 1 detalhada."),
    c("Combo completo", "R$ 25,00", "5 objetivas + 3 detalhadas."),
    c("Combo amoroso", "R$ 18,00", "2 perguntas detalhadas sobre relacionamento + conselho final.")
  ]
};
