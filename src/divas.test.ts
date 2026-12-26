import { expect, it } from 'vitest'
import { AGENDA } from './agenda'
import { DIVAS } from './divas'
import { CONTINENTES } from './jogo'
import { MUSICAS } from './musicas'
import { POLEMICAS } from './polemicas'
import { TRECHOS } from './trechos'

it('ids são únicos e toda diva aparece uma única vez na agenda', () => {
  const ids = DIVAS.map((d) => d.id)
  expect(new Set(ids).size).toBe(ids.length)
  expect([...AGENDA.ordem].sort()).toEqual([...ids].sort())
})

it.each(DIVAS.map((d) => [d.nome, d] as const))('%s tem dados completos e plausíveis', (_, d) => {
  expect(CONTINENTES[d.pais]).toBeDefined()
  expect(d.estreia - d.nascimento).toBeGreaterThanOrEqual(7)
  expect(d.estreia).toBeLessThanOrEqual(2026)
  expect(d.altura).toBeGreaterThanOrEqual(145)
  expect(d.altura).toBeLessThanOrEqual(195)
  for (const lista of [d.generos, d.idiomas]) {
    expect(lista.length).toBeGreaterThan(0)
    expect(new Set(lista).size).toBe(lista.length)
  }
})

it('músicas têm títulos únicos, diva existente e ano plausível', () => {
  expect(new Set(MUSICAS.map((m) => m.titulo)).size).toBe(MUSICAS.length)
  for (const m of MUSICAS) {
    const diva = DIVAS.find((d) => d.id === m.diva)
    expect(diva, m.titulo).toBeDefined()
    expect(m.ano, m.titulo).toBeGreaterThanOrEqual(diva!.estreia)
    expect(m.ano, m.titulo).toBeLessThanOrEqual(2026)
    expect(m.youtube, m.titulo).toMatch(/^[\w-]{11}$/)
  }
})

it('a dona da música nunca é a diva do dia do modo clássico', () => {
  MUSICAS.forEach((m, i) => expect(m.diva).not.toBe(AGENDA.ordem[i % AGENDA.ordem.length]))
})

it('trechos são curtos, não entregam o título e têm diva existente', () => {
  const limpo = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
  expect(new Set(TRECHOS.map((t) => t.titulo)).size).toBe(TRECHOS.length)
  for (const t of TRECHOS) {
    expect(t.trecho.split(' ').length, t.titulo).toBeLessThanOrEqual(5)
    expect(limpo(t.trecho), t.titulo).not.toContain(limpo(t.titulo))
    expect(DIVAS.some((d) => d.id === t.diva), t.titulo).toBe(true)
    // A mesma música deve ter os mesmos dados nos dois modos.
    expect(MUSICAS).toContainEqual({ titulo: t.titulo, diva: t.diva, ano: t.ano, youtube: t.youtube })
  }
})

it('nos primeiros dias, os três modos têm divas diferentes', () => {
  TRECHOS.forEach((t, i) => expect([AGENDA.ordem[i], MUSICAS[i]?.diva]).not.toContain(t.diva))
})

it('polêmicas têm diva existente, fonte e pista sem o nome dela', () => {
  expect(new Set(POLEMICAS.map((p) => p.diva)).size).toBe(POLEMICAS.length)
  POLEMICAS.forEach((p, i) => {
    const diva = DIVAS.find((d) => d.id === p.diva)!
    expect(diva, p.diva).toBeDefined()
    for (const nome of [diva.nome, ...diva.nome.split(' '), ...diva.apelidos]) {
      if (nome.length > 2) expect(p.pista.toLowerCase(), p.diva).not.toContain(nome.toLowerCase())
    }
    expect(p.fonte.url).toMatch(/^https:\/\//)
    expect(p.ano, p.diva).toBeGreaterThanOrEqual(diva.estreia)
    expect([AGENDA.ordem[i], MUSICAS[i]?.diva, TRECHOS[i]?.diva]).not.toContain(p.diva)
  })
})
