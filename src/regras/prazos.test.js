import {
  pesoDaPrioridade,
  situacaoDoPrazo,
  proximoPrazo,
  textoDoPrazo
} from './prazos.js';

describe('pesoDaPrioridade', () => {
  test('prioridade alta vale 3', () => {
    expect(pesoDaPrioridade('alta')).toBe(3);
  });

  test('prioridade media vale 2', () => {
    expect(pesoDaPrioridade('media')).toBe(2);
  });

  test('prioridade baixa vale 1', () => {
    expect(pesoDaPrioridade('baixa')).toBe(1);
  });
});

describe('situacaoDoPrazo', () => {
  const hoje = new Date(2026, 10, 10);

  test('prazo vencido fica atrasado', () => {
    expect(situacaoDoPrazo('2026-11-09', hoje)).toBe('atrasada');
  });

  test('sem prazo fica sem-prazo', () => {
    expect(situacaoDoPrazo(null, hoje)).toBe('sem-prazo');
  });

  test('prazo de hoje fica vence-hoje', () => {
    expect(situacaoDoPrazo('2026-11-10', hoje)).toBe('vence-hoje');
  });
});

describe('proximoPrazo', () => {
  test('frequencia diaria adiciona um dia', () => {
    expect(proximoPrazo('2026-11-10', 'diaria')).toBe('2026-11-11');
  });

  test('frequencia semanal adiciona sete dias', () => {
    expect(proximoPrazo('2026-11-10', 'semanal')).toBe('2026-11-17');
  });
});

describe('textoDoPrazo', () => {
  const hoje = new Date(2026, 10, 10);

  test('prazo de hoje mostra Vence hoje', () => {
    expect(textoDoPrazo('2026-11-10', hoje)).toBe('Vence hoje');
  });

  test('prazo de amanhã mostra Vence amanhã', () => {
    expect(textoDoPrazo('2026-11-11', hoje)).toBe('Vence amanhã');
  });

  test('sem prazo mostra Sem prazo', () => {
    expect(textoDoPrazo(null, hoje)).toBe('Sem prazo');
  });
});