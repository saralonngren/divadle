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
- Cada push na `main` publica o site no GitHub Pages.
