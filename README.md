# Divadle

Jogo diário de adivinhar a diva do pop.

```
nvm use
npm install
npm run dev
```

- `npm test` roda os testes; `npm run build` gera o site em `dist/`.
- Divas ficam em `src/divas.ts`. Ao incluir uma, acrescente o id no **fim** de `src/agenda.ts`.
- `offlimits/` é o modo sem limite por dia; usa o mesmo `src/app.ts`.
- `musica/` é o modo de adivinhar a dona da música. As músicas ficam em `src/musicas.ts`, na ordem dos dias: acrescente no **fim**.
- `letra/` é o modo de adivinhar pelo trecho. Ficam em `src/trechos.ts`, na ordem dos dias: acrescente no **fim** e use no máximo 5 palavras, por direitos autorais.
- `polemica/` é o modo das polêmicas (`src/polemicas.ts`). Leia os critérios no topo do arquivo antes de incluir uma.
- Cada push na `main` publica o site no GitHub Pages.
