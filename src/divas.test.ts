import { expect, it } from 'vitest'
import { AGENDA } from './agenda'
import { DIVAS } from './divas'
import { CONTINENTES } from './jogo'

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
