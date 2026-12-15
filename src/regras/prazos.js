 
import { diasAte, somarDias } from '../utils/datas.js';

export function pesoDaPrioridade(prioridade) {
  switch (prioridade) {
    case 'alta':
      return 3;
    case 'media':
      return 2;
    case 'baixa':
      return 1;
    default:
      return 0;
  }
}

export function situacaoDoPrazo(prazo, hoje = new Date()) {
  if (!prazo) {
    return 'sem-prazo';
  }

  const dias = diasAte(prazo, hoje);

  if (dias < 0) return 'atrasada';
  if (dias === 0) return 'vence-hoje';

  return 'em-dia';
}

export function proximoPrazo(prazo, frequencia, hoje) {
  if (!prazo) return null;

  let dias;

  if (frequencia === 'diaria') {
    dias = 1;
  } else if (frequencia === 'semanal') {
    dias = 7;
  } else {
    return null;
  }

  let proximo = somarDias(prazo, dias);

  if (hoje) {
    while (diasAte(proximo, hoje) <= 0) {
      proximo = somarDias(proximo, dias);
    }
  }

  return proximo;
}

export function textoDoPrazo(prazo, hoje = new Date()) {
  if (!prazo) return 'Sem prazo';

  const dias = diasAte(prazo, hoje);

  if (dias < 0) {
    return `Atrasada há ${Math.abs(dias)} dia(s)`;
  }

  if (dias === 0) return 'Vence hoje';
  if (dias === 1) return 'Vence amanhã';

  return `Vence em ${dias} dias`;
}
