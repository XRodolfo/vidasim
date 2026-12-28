// Sistema de save do vidasim: slots, versão e migração.
// Saves antigos (chave única 'vidasim_savegame', sem versão) continuam carregando:
// eles são migrados para o formato atual sem perder player, mundo, contatos ou needs.

export const SAVE_VERSION = 2;
export const LEGACY_KEY = 'vidasim_savegame';
export const SLOT_COUNT = 3;

export const slotKey = (slot) => `vidasim_save_slot_${slot}`;

const storage = () => {
  try {
    return window.localStorage;
  } catch (e) {
    return null;
  }
};

// Migra qualquer save conhecido para o formato atual. Retorna null se inválido.
export const migrarSave = (dados) => {
  if (!dados || typeof dados !== 'object' || !dados.player) return null;
  if (dados.versao === SAVE_VERSION) return dados;
  // v1 (legado): { player, mundo, contatosNPCs, needs } sem campo de versão.
  return {
    versao: SAVE_VERSION,
    salvoEm: dados.salvoEm || null,
    player: dados.player,
    mundo: dados.mundo,
    contatosNPCs: dados.contatosNPCs || [],
    needs: dados.needs || null,
  };
};

export const salvarNoSlot = (slot, dados) => {
  const store = storage();
  if (!store) return false;
  const payload = {
    versao: SAVE_VERSION,
    salvoEm: new Date().toISOString(),
    player: dados.player,
    mundo: dados.mundo,
    contatosNPCs: dados.contatosNPCs || [],
    needs: dados.needs || null,
  };
  store.setItem(slotKey(slot), JSON.stringify(payload));
  return true;
};

export const carregarDoSlot = (slot) => {
  const store = storage();
  if (!store) return null;
  const cru = store.getItem(slotKey(slot));
  if (!cru) return null;
  try {
    return migrarSave(JSON.parse(cru));
  } catch (e) {
    return null;
  }
};

// Save antigo de chave única, se existir, para não perder progresso de ninguém.
export const carregarLegado = () => {
  const store = storage();
  if (!store) return null;
  const cru = store.getItem(LEGACY_KEY);
  if (!cru) return null;
  try {
    return migrarSave(JSON.parse(cru));
  } catch (e) {
    return null;
  }
};

export const listarSlots = () => {
  const slots = [];
  for (let i = 1; i <= SLOT_COUNT; i += 1) {
    const save = carregarDoSlot(i);
    slots.push({
      slot: i,
      vazio: !save,
      nome: save?.player?.nome || null,
      idade: save?.player?.idade ?? null,
      dia: save?.player?.dia ?? null,
      salvoEm: save?.salvoEm || null,
    });
  }
  return slots;
};

export const apagarSlot = (slot) => {
  const store = storage();
  if (!store) return false;
  store.removeItem(slotKey(slot));
  return true;
};
