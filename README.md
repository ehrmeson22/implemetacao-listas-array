# Implementação de Listas com Arrays

Este projeto implementa o TAD de lista apresentado no material do professor em duas versões. As duas guardam os elementos em um array do JavaScript e oferecem as mesmas operações; a diferença é como cada versão faz as alterações.

## Versões

- `ListaComMetodos` usa `push`, `splice`, `indexOf` e `join`.
- `ListaManual` percorre e desloca os elementos com `for`, sem usar esses métodos. Ela mantém `listSize` para registrar quantos elementos estão na lista.

A versão manual continua usando um `Array` como armazenamento. Ela torna explícito o trabalho de deslocar os elementos, mas não implementa o array de baixo nível nem controla diretamente a memória.

## Operações disponíveis

| Operação | Comportamento |
| --- | --- |
| `append(element)` | Adiciona no final. |
| `insert(position, element)` | Insere na posição indicada; devolve `true` ou `false`. |
| `remove(element)` | Remove a primeira ocorrência; devolve `true` ou `false`. |
| `removeAt(position)` | Remove e devolve o elemento; devolve `null` se a posição for inválida. |
| `indexOf(element)` | Devolve a posição da primeira ocorrência ou `-1`. |
| `isEmpty()` | Informa se não há elementos. |
| `size()` | Devolve a quantidade de elementos. |
| `toString()` | Devolve os elementos separados por vírgula. |
| `print()` | Imprime a lista no console. |
| `clear()` | Esvazia a lista. |

As posições começam em `0`. Para inserir, são aceitas posições entre `0` e `size()`; para remover, entre `0` e `size() - 1`.

## Executar o exemplo

Com Node.js instalado, no diretório deste projeto:

```bash
npm start
```

O exemplo executa a mesma sequência nas duas classes para facilitar a comparação.

## Uso direto

```js
import { ListaComMetodos } from "./src/ListaComMetodos.js";

const lista = new ListaComMetodos();
lista.append("A");
lista.append("B");
lista.insert(1, "C");

console.log(lista.toString()); // A, C, B
console.log(lista.removeAt(1)); // C
console.log(lista.toString()); // A, B
```

Para comparar com as operações manuais, importe `ListaManual` de `./src/ListaManual.js`.

## Custo das operações

Busca por valor, inserção no início/meio e remoção no início/meio podem percorrer ou deslocar vários elementos, então custam `O(n)`. Acesso por índice e consulta de tamanho custam `O(1)`. Adicionar no final costuma custar `O(1)`; ocasionalmente o array cresce e precisa de mais espaço.

## Material de referência

Implementação baseada nas operações e nos exemplos da seção “Implementação com Arrays” do [material de Listas](https://github.com/romulomenezesjr/edd-js/tree/main/03-estruturas-lineares/04-listas).
