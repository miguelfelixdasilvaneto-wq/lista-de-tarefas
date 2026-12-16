import TarefaRecorrente from './TarefaRecorrente.js';

describe('TarefaRecorrente', () => {
  test('herda os dados de Tarefa', () => {
    const tarefa = new TarefaRecorrente({
      titulo: 'Estudar',
      prioridade: 'alta',
      frequencia: 'diaria'
    });

    expect(tarefa.titulo).toBe('Estudar');
    expect(tarefa.prioridade).toBe('alta');
    expect(tarefa.frequencia).toBe('diaria');
  });

  test('usa frequência semanal como padrão', () => {
    const tarefa = new TarefaRecorrente({
      titulo: 'Estudar'
    });

    expect(tarefa.frequencia).toBe('semanal');
  });

  test('herda o método concluir', () => {
    const tarefa = new TarefaRecorrente({
      titulo: 'Estudar'
    });

    tarefa.concluir();

    expect(tarefa.concluida).toBe(true);
  });
});