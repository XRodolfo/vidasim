import { createNeedSystem, defaultNeeds } from './needs/needSystem';
import { inicializarRelacionamento, statusRelacionamento } from './utils/relationshipSystem';
import { processarRendimentoNegocios, calcularLucroDia } from './utils/businessSystem';

test('necessidades decaem com o tempo e respeitam o piso zero', () => {
  const sistema = createNeedSystem();
  sistema.decay(2);
  const needs = sistema.getNeeds();
  expect(needs.hunger).toBe(defaultNeeds.hunger - 10);
  expect(needs.sleep).toBe(defaultNeeds.sleep - 8);
  sistema.decay(1000);
  expect(sistema.getNeeds().hunger).toBe(0);
});

test('necessidades recarregam sem passar de 100', () => {
  const sistema = createNeedSystem({ hunger: 90 });
  expect(sistema.addNeed('hunger', 50)).toBe(100);
  expect(sistema.addNeed('inexistente', 10)).toBeNull();
});

test('relacionamento começa solteiro e sem filhos', () => {
  const rel = inicializarRelacionamento();
  expect(rel.status).toBe(statusRelacionamento.SOLTEIRO);
  expect(rel.parceiro).toBeNull();
  expect(rel.filhos).toEqual([]);
});

test('negócio rende no cofre conforme os dias', () => {
  const negocios = {
    loja: { id: 'loja', rendaBase: 1000, nivel: 1, marketing: 1, funcionarios: {}, cofre: 0 },
  };
  const lucroDia = calcularLucroDia(negocios.loja);
  expect(lucroDia).toBeGreaterThan(0);
  const depois = processarRendimentoNegocios(negocios, 3);
  expect(depois.loja.cofre).toBe(lucroDia * 3);
  expect(processarRendimentoNegocios(null, 3)).toEqual({});
});
