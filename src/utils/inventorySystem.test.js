import { comprarItem, adicionarItem, temCasaNaCidade, tiposItens } from './inventorySystem';

test('comprarItem não muta o inventário recebido', () => {
  const inventario = { imoveis: [], veiculos: [], itens: [] };
  const chave = Object.keys(tiposItens.consumiveis)[0];
  const resultado = comprarItem(inventario, chave, { dinheiro: 100000 });
  expect(resultado.sucesso).toBe(true);
  expect(inventario.itens).toHaveLength(0);
});

test('adicionarItem soma quantidade do mesmo item', () => {
  const item = { id: 'x', nome: 'Item', quantidade: 1 };
  const lista = adicionarItem(adicionarItem([], item), item);
  expect(lista).toHaveLength(1);
  expect(lista[0].quantidade).toBe(2);
});

test('comprarItem sem dinheiro retorna erro', () => {
  const chave = Object.keys(tiposItens.consumiveis)[0];
  const resultado = comprarItem({ itens: [] }, chave, { dinheiro: 0 });
  expect(resultado.erro).toBeTruthy();
});

test('temCasaNaCidade reconhece imóvel na cidade', () => {
  const inventario = { imoveis: [{ cidade: 'SaoPaulo' }] };
  expect(temCasaNaCidade(inventario, 'SaoPaulo')).toBe(true);
  expect(temCasaNaCidade(inventario, 'Rio')).toBe(false);
});
