// Etapa 2 (E18): a classe Tarefa, com export default.
// Os testes dela vão em Tarefa.test.js, nesta mesma pasta.

import {
  pesoDaPrioridade,
  situacaoDoPrazo,
  textoDoPrazo
} from '../regras/prazos.js';

export default class Tarefa {
  constructor(dados) {
    this.titulo = dados.titulo;
    this.prioridade = dados.prioridade ?? 'media';
    this.prazo = dados.prazo ?? null;
    this.concluida = dados.concluida ?? false;
  }

  concluir() {
    this.concluida = true;
  }

  get rotuloDaPrioridade() {
    switch (this.prioridade) {
      case 'alta':
        return 'Alta';
      case 'media':
        return 'Média';
      case 'baixa':
        return 'Baixa';
      default:
        return 'Baixa';
    }
  }

  get peso() {
    return pesoDaPrioridade(this.prioridade);
  }

  situacao(hoje) {
    if (this.concluida) return 'concluida';
    return situacaoDoPrazo(this.prazo, hoje);
  }

  prazoEmTexto(hoje) {
    if (this.concluida) return 'Concluída';
    return textoDoPrazo(this.prazo, hoje);
  }
}
