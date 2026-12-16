import ListaDeTarefas, { criarTarefa } from './ListaDeTarefas.js';
import Tarefa from './Tarefa.js';
import TarefaRecorrente from './TarefaRecorrente.js';

describe('criarTarefa', () => {
  test('cria uma tarefa comum', () => {
    const tarefa = criarTarefa({ titulo: 'Estudar' });

    expect(tarefa).toBeInstanceOf(Tarefa);
  });

  test('cria uma tarefa recorrente', () => {
    const tarefa = criarTarefa({
      titulo: 'Estudar',
      frequencia: 'diaria'
    });

    expect(tarefa).toBeInstanceOf(TarefaRecorrente);
  });
});

describe('ListaDeTarefas', () => {
  test('adiciona uma tarefa', () => {
    const lista = new ListaDeTarefas();

    lista.adicionar({ titulo: 'Estudar' });

    expect(lista.tarefas).toHaveLength(1);
  });

  test('remove uma tarefa pelo título', () => {
    const lista = new ListaDeTarefas([
      new Tarefa({ titulo: 'Estudar' })
    ]);

    lista.remover('Estudar');

    expect(lista.tarefas).toHaveLength(0);
  });

  test('retorna o resumo das tarefas', () => {
    const lista = new ListaDeTarefas([
      new Tarefa({ titulo: 'Estudar', concluida: true }),
      new Tarefa({ titulo: 'Programar' })
    ]);

    expect(lista.resumo()).toEqual({
      total: 2,
      concluidas: 1,
      pendentes: 1
    });
  });
});