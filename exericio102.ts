import * as leia from "readline-sync";
import { Queue } from "./Queue";

const fila = new Queue<string>();
let opcao = -1;

do {
  console.log("\n********************************");
  console.log("1 - Adicionar Cliente na Fila");
  console.log("2 - Listar todos os Clientes");
  console.log("3 - Chamar (retirar) uma pessoa da fila");
  console.log("0 - Sair");
  console.log("********************************");

  opcao = leia.questionInt("\nDigite uma opcao: ");

  switch (opcao) {
    case 1: {
      const nome = leia.question("Digite o nome do Cliente: ");
      fila.enqueue(nome);

      console.log("\nFila:");
      fila.printQueue();
      console.log("Cliente Adicionado!");
      break;
    }

    case 2: {
      if (fila.isEmpty()) {
        console.log("\nA Fila esta vazia!");
      } else {
        console.log("\nLista de Clientes na Fila:");
        fila.printQueue();
      }
      break;
    }

    case 3: {
      if (fila.isEmpty()) {
        console.log("\nA Fila esta vazia!");
      } else {
        fila.dequeue();
        console.log("\nFila:");
        fila.printQueue();
        console.log("O Cliente foi Chamado!");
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
