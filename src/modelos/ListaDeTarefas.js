import Tarefa from './Tarefa.js';
import TarefaRecorrente from './TarefaRecorrente.js';

export function criarTarefa(dados) {
  if (dados.frequencia) {
    return new TarefaRecorrente(dados);
  }

  return new Tarefa(dados);
}

export default class ListaDeTarefas {
  constructor(tarefas = []) {
    this.tarefas = tarefas;
  }

  adicionar(dados) {
    const tarefa = criarTarefa(dados);
    this.tarefas.push(tarefa);
    return tarefa;
  }

  remover(titulo) {
    this.tarefas = this.tarefas.filter(
      tarefa => tarefa.titulo !== titulo
    );
  }

  resumo() {
    return {
      total: this.tarefas.length,
      concluidas: this.tarefas.filter(tarefa => tarefa.concluida).length,
      pendentes: this.tarefas.filter(tarefa => !tarefa.concluida).length
    };
  }
}