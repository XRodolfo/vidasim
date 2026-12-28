# vidasim

Simulador de vida criado por **Rodolfo** — o primeiro jogo dele — e finalizado
em parceria com **Alfred (Muse)**.

Crie seu personagem, escolha sua cidade e viva: trabalhe, estude, faça amigos,
namore, case, tenha filhos, monte negócios, compre imóveis e veículos, viaje
entre cidades e veja o mundo continuar vivendo ao seu redor, com NPCs que têm
rotina, profissão e vida própria.

## O que já existe

- Criação de personagem com atributos e avatar
- Cidades com mapa, distritos e criador de cidades
- Trabalho, banco, academia, restaurante, shopping, imobiliária, veículos, roupas
- Celular com apps: chat, inventário e Lume
- NPCs com rotina e vida simulada, relacionamentos, família
- Negócios que rendem, imóveis para morar e alugar
- Necessidades do personagem e save com slots

## Como rodar

```bash
npm install
npm start        # desenvolvimento, http://localhost:3000
npm test         # testes
npm run build    # versão de produção na pasta build/
```

## Estrutura

- `src/telas/` — telas do jogo (quarto, mapa, trabalho, banco, celular...)
- `src/componentes/` — componentes e apps do celular
- `src/utils/` — sistemas (NPCs, relacionamentos, negócios, casas, save...)
- `src/needs/` — sistema de necessidades
- `src/dados.js` e `src/cidades.js` — dados do mundo

## Rumo à versão 1.0

O plano de finalização vive em fases: fundação, fechar as integrações
pendentes, ciclo de vida completo, mundo vivo e polimento com lançamento.
