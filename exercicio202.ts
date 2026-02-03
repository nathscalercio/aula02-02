import * as leia from "readline-sync";
import { Stack } from "./Stack";

const pilha = new Stack<string>();
let opcao = -1;

do {
  console.log("\n********************************");
  console.log("1 - Adicionar Livro na Pilha");
  console.log("2 - Listar todos os Livros");
  console.log("3 - Retirar um Livro da pilha");
  console.log("0 - Sair");
  console.log("********************************");

  opcao = leia.questionInt("\nDigite uma opcao: ");

  switch (opcao) {
    case 1: {
      const livro = leia.question("Digite o nome do Livro: ");
      pilha.push(livro);

      console.log("\nPilha:");
      pilha.printStack();
      console.log("Livro adicionado!");
      break;
    }

    case 2: {
      if (pilha.isEmpty()) {
        console.log("\nA Pilha esta vazia!");
      } else {
        console.log("\nLista de Livros na Pilha:");
        pilha.printStack();
      }
      break;
    }

    case 3: {
      if (pilha.isEmpty()) {
        console.log("\nA Pilha esta vazia!");
      } else {
        pilha.pop();
        console.log("\nPilha:");
        pilha.printStack();
        console.log("Um Livro foi retirado da pilha!");
      }
      break;
    }

    case 0:
      console.log("\nPrograma Finalizado!");
      break;

    default:
      console.log("\nOpcao invalida!");
  }
} while (opcao !== 0);
