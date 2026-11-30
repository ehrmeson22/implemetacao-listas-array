/**
 * Implementação de lista usando os métodos nativos de Array.
 * A interface segue as operações apresentadas no material da aula.
 */
export class ListaComMetodos {
  constructor() {
    this.items = [];
  }

  // Adiciona um elemento no final da lista.
  append(element) {
    this.items.push(element);
  }

  // Insere um elemento na posição indicada.
  insert(position, element) {
    if (
      !Number.isInteger(position) ||
      position < 0 ||
      position > this.items.length
    ) {
      return false;
    }

    this.items.splice(position, 0, element);
    return true;
  }

  // Remove a primeira ocorrência do elemento.
  remove(element) {
    const position = this.indexOf(element);

    if (position === -1) {
      return false;
    }

    this.removeAt(position);
    return true;
  }

  // Remove e devolve o elemento que estava na posição indicada.
  removeAt(position) {
    if (
      !Number.isInteger(position) ||
      position < 0 ||
      position >= this.items.length
    ) {
      return null;
    }

    return this.items.splice(position, 1)[0];
  }

  // Devolve a posição da primeira ocorrência ou -1 quando não encontrar.
  indexOf(element) {
    return this.items.indexOf(element);
  }

  isEmpty() {
    return this.items.length === 0;
  }

  size() {
    return this.items.length;
  }

  toString() {
    return this.items.join(", ");
  }

  print() {
    console.log(this.toString());
  }

  clear() {
    this.items.length = 0;
  }
}
