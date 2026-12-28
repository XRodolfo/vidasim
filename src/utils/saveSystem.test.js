import {
  SAVE_VERSION,
  migrarSave,
  salvarNoSlot,
  carregarDoSlot,
  carregarLegado,
  listarSlots,
  apagarSlot,
  LEGACY_KEY,
} from './saveSystem';

const dadosBase = {
  player: { nome: 'Rodolfo', idade: 25, dia: 10 },
  mundo: { SaoPaulo: { nome: 'São Paulo' } },
  contatosNPCs: [{ id: 1, nome: 'Maria' }],
  needs: { hunger: 80, sleep: 90, hygiene: 70, social: 60, ambition: 50 },
};

beforeEach(() => {
  window.localStorage.clear();
});

test('salva e carrega num slot com versão atual', () => {
  expect(salvarNoSlot(1, dadosBase)).toBe(true);
  const save = carregarDoSlot(1);
  expect(save.versao).toBe(SAVE_VERSION);
  expect(save.player.nome).toBe('Rodolfo');
  expect(save.contatosNPCs).toHaveLength(1);
  expect(save.salvoEm).toBeTruthy();
});

test('slot vazio retorna null e aparece vazio na lista', () => {
  expect(carregarDoSlot(2)).toBeNull();
  const slots = listarSlots();
  expect(slots).toHaveLength(3);
  expect(slots[1].vazio).toBe(true);
});

test('save antigo sem versão é migrado sem perder dados', () => {
  window.localStorage.setItem(LEGACY_KEY, JSON.stringify(dadosBase));
  const save = carregarLegado();
  expect(save.versao).toBe(SAVE_VERSION);
  expect(save.player.nome).toBe('Rodolfo');
  expect(save.needs.hunger).toBe(80);
});

test('migrarSave rejeita save inválido', () => {
  expect(migrarSave(null)).toBeNull();
  expect(migrarSave({})).toBeNull();
  expect(migrarSave('texto')).toBeNull();
});

test('apagar slot limpa o save', () => {
  salvarNoSlot(3, dadosBase);
  expect(carregarDoSlot(3)).not.toBeNull();
  apagarSlot(3);
  expect(carregarDoSlot(3)).toBeNull();
});
