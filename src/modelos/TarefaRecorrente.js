import Tarefa from './Tarefa.js';

export default class TarefaRecorrente extends Tarefa {
  constructor(dados) {
    super(dados);
    this.frequencia = dados.frequencia ?? 'semanal';
  }
}