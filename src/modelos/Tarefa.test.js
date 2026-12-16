
import Tarefa from './Tarefa.js';

const HOJE = new Date(2026, 10, 10);

describe('Tarefa', () => {
  test('cria uma tarefa com todos os dados', () => {
    const tarefa = new Tarefa({
      titulo: 'Estudar',
      prioridade: 'alta',
      prazo: '2026-11-15',
      concluida: true
    });

    expect(tarefa.titulo).toBe('Estudar');
    expect(tarefa.prioridade).toBe('alta');
    expect(tarefa.prazo).toBe('2026-11-15');
    expect(tarefa.concluida).toBe(true);
  });

  test('usa valores padrão quando recebe só o título', () => {
    const tarefa = new Tarefa({ titulo: 'Estudar' });

    expect(tarefa.prioridade).toBe('media');
    expect(tarefa.prazo).toBe(null);
    expect(tarefa.concluida).toBe(false);
  });

  test('concluir muda concluida para true', () => {
    const tarefa = new Tarefa({ titulo: 'Estudar' });

    tarefa.concluir();

    expect(tarefa.concluida).toBe(true);
  });

  test.each([
    ['alta', 'Alta'],
    ['media', 'Média'],
    ['baixa', 'Baixa']
  ])('prioridade %s tem rótulo %s', (prioridade, rotulo) => {
    const tarefa = new Tarefa({ titulo: 'Estudar', prioridade });

    expect(tarefa.rotuloDaPrioridade).toBe(rotulo);
  });

  test('peso usa a regra da prioridade', () => {
    const tarefa = new Tarefa({ titulo: 'Estudar', prioridade: 'alta' });

    expect(tarefa.peso).toBe(3);
  });

  test('tarefa concluída tem situação concluida', () => {
    const tarefa = new Tarefa({
      titulo: 'Estudar',
      prazo: '2026-11-09',
      concluida: true
    });

    expect(tarefa.situacao(HOJE)).toBe('concluida');
  });

  test('tarefa concluída mostra Concluída', () => {
    const tarefa = new Tarefa({
      titulo: 'Estudar',
      concluida: true
    });

    expect(tarefa.prazoEmTexto(HOJE)).toBe('Concluída');
  });

  test('tarefa pendente usa a regra do prazo', () => {
    const tarefa = new Tarefa({
      titulo: 'Estudar',
      prazo: '2026-11-10'
    });

    expect(tarefa.situacao(HOJE)).toBe('vence-hoje');
    expect(tarefa.prazoEmTexto(HOJE)).toBe('Vence hoje');
  });
});
