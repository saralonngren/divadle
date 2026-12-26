import { defineConfig } from 'vite'

// Caminhos relativos: o GitHub Pages serve o site em /divadle/, não na raiz.
export default defineConfig({
  base: './',
  build: { rolldownOptions: { input: ['index.html', 'offlimits/index.html', 'musica/index.html', 'letra/index.html', 'polemica/index.html'] } },
})
