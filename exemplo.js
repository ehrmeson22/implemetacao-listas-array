import { ListaComMetodos } from "./src/ListaComMetodos.js";
import { ListaManual } from "./src/ListaManual.js";

function demonstrarLista(nome, Lista) {
  console.log(`\n=== ${nome} ===`);

  const lista = new Lista();
  lista.append("A");
  lista.append("B");
  lista.insert(1, "C");

  console.log("Depois de append e insert:", lista.toString());
  console.log("Tamanho:", lista.size());
  console.log("Posição de C:", lista.indexOf("C"));
  console.log("Removeu C na posição 1:", lista.removeAt(1));
  console.log("Removeu B:", lista.remove("B"));
  console.log("Lista final:", lista.toString());
  console.log("Posição inválida aceita:", lista.insert(10, "X"));

  lista.clear();
  console.log("Vazia depois de clear:", lista.isEmpty());
  console.log("Tamanho depois de clear:", lista.size());
}

demonstrarLista("Com métodos de Array", ListaComMetodos);
demonstrarLista("Com operações manuais", ListaManual);
