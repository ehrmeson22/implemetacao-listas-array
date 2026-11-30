/**
 * Implementação de lista usando um Array como armazenamento, mas sem usar
 * push, splice, indexOf ou join. Os deslocamentos são feitos com laços.
 */
export class ListaManual {
  constructor() {
    this.items = [];
    this.listSize = 0;
  }

  // Guarda o elemento na próxima posição livre do Array.
  append(element) {
    this.items[this.listSize] = element;
    this.listSize++;
  }

  // Abre espaço deslocando os elementos para a direita.
  insert(position, element) {
    if (
      !Number.isInteger(position) ||
      position < 0 ||
      position > this.listSize
    ) {
      return false;
    }

    for (let index = this.listSize; index > position; index--) {
      this.items[index] = this.items[index - 1];
    }

    this.items[position] = element;
    this.listSize++;
    return true;
  }

  // Procura a posição e então remove o elemento encontrado.
  remove(element) {
    const position = this.indexOf(element);

    if (position === -1) {
      return false;
    }

    this.removeAt(position);
    return true;
  }

  // Fecha o espaço copiando cada elemento seguinte uma posição para a esquerda.
  removeAt(position) {
    if (
      !Number.isInteger(position) ||
      position < 0 ||
      position >= this.listSize
    ) {
      return null;
    }

    const removedElement = this.items[position];

    for (let index = position; index < this.listSize - 1; index++) {
      this.items[index] = this.items[index + 1];
    }

    this.listSize--;
    this.items.length = this.listSize;
    return removedElement;
  }

  // Percorre a lista até encontrar o elemento ou chegar ao final.
  indexOf(element) {
    for (let index = 0; index < this.listSize; index++) {
      if (this.items[index] === element) {
        return index;
      }
    }

    return -1;
  }

  isEmpty() {
    return this.listSize === 0;
  }

  size() {
    return this.listSize;
  }

  // Monta o texto elemento por elemento, sem usar join.
  toString() {
    let text = "";

    for (let index = 0; index < this.listSize; index++) {
      if (index > 0) {
        text += ", ";
      }

      const element = this.items[index];
      if (element !== null && element !== undefined) {
        text += element;
      }
    }

    return text;
  }

  print() {
    console.log(this.toString());
  }

  clear() {
    this.items = [];
    this.listSize = 0;
  }
}
