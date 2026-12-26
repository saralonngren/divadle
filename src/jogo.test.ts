import { describe, expect, it } from 'vitest'
import { buscar, comparar, dataBrasilia, divaDoDia, msAteProxima, numeroDoDia, proximaSequencia, sortear, textoCompartilhar, textoCompartilharMusica } from './jogo'
import type { Diva } from './tipos'

const base: Diva = {
  id: 'a', nome: 'Beyoncé', apelidos: ['Queen B'], pais: 'Estados Unidos', nascimento: 1981,
  estreia: 1997, carreira: 'grupo', generos: ['Pop', 'R&B'], idiomas: ['Inglês'], altura: 169,
}
const status = (chute: Diva, resposta: Diva) =>
  Object.fromEntries(comparar(chute, resposta).map((r) => [r.atributo, r.status + (r.seta ?? '')]))

describe('comparar', () => {
  it('marca tudo certo para a mesma diva', () => {
    const r = comparar(base, base)
    expect(r).toHaveLength(7)
    expect(r.every((x) => x.status === 'certo' && !x.seta)).toBe(true)
  })
  it('a seta aponta para o valor da resposta', () => {
    const s = status({ ...base, nascimento: 1990, estreia: 1990, altura: 160 }, base)
    expect(s).toMatchObject({ nascimento: 'errado↓', estreia: 'errado↑', altura: 'errado↑' })
  })
  it('altura a até 3 cm é parcial e mantém a seta', () => {
    expect(status({ ...base, altura: 166 }, base).altura).toBe('parcial↑')
    expect(status({ ...base, altura: 172 }, base).altura).toBe('parcial↓')
    expect(status({ ...base, altura: 165 }, base).altura).toBe('errado↑')
    expect(status({ ...base, nascimento: 1980 }, base).nascimento).toBe('errado↑')
  })
  it('país no mesmo continente é parcial, em outro é errado', () => {
    expect(status({ ...base, pais: 'Canadá' }, base).pais).toBe('parcial')
    expect(status({ ...base, pais: 'Suécia' }, base).pais).toBe('errado')
  })
  it('listas ignoram a ordem e aceitam interseção parcial', () => {
    expect(status({ ...base, generos: ['R&B', 'Pop'] }, base).generos).toBe('certo')
    expect(status({ ...base, generos: ['Pop'] }, base).generos).toBe('parcial')
    expect(status({ ...base, generos: ['Rock'] }, base).generos).toBe('errado')
  })
  it('carreira diferente é errada', () => {
    expect(status({ ...base, carreira: 'solo' }, base).carreira).toBe('errado')
  })
})

describe('dia', () => {
  const agenda = { inicio: '2026-12-25', ordem: ['x', 'y', 'z'] }
  it('vira à meia-noite de Brasília', () => {
    expect(dataBrasilia(new Date('2026-12-26T02:59:59Z'))).toBe('2026-12-25')
    expect(dataBrasilia(new Date('2026-12-26T03:00:00Z'))).toBe('2026-12-26')
  })
  it('numera a partir de 1 e atravessa o ano', () => {
    expect(numeroDoDia('2026-12-25', agenda.inicio)).toBe(1)
    expect(numeroDoDia('2027-01-01', agenda.inicio)).toBe(8)
  })
  it('segue a agenda, recomeça no fim e suporta datas anteriores', () => {
    const ids = ['2026-12-24', '2026-12-25', '2026-12-27', '2026-12-28'].map((d) => divaDoDia(d, agenda))
    expect(ids).toEqual(['z', 'x', 'z', 'x'])
  })
  it('conta o tempo até a próxima', () => {
    expect(msAteProxima(new Date('2026-12-26T02:59:00Z'))).toBe(60_000)
    expect(msAteProxima(new Date('2026-12-26T03:00:00Z'))).toBe(86_400_000)
  })
  it('sequência só continua em dias seguidos', () => {
    expect(proximaSequencia(undefined, 5)).toEqual({ dia: 5, total: 1 })
    expect(proximaSequencia({ dia: 4, total: 3 }, 5)).toEqual({ dia: 5, total: 4 })
    expect(proximaSequencia({ dia: 3, total: 3 }, 5)).toEqual({ dia: 5, total: 1 })
    expect(proximaSequencia({ dia: 5, total: 3 }, 5)).toEqual({ dia: 5, total: 3 })
  })
})

describe('sortear', () => {
  it('passa por todas sem repetir e recomeça sem repetir a última', () => {
    const ids = ['a', 'b', 'c', 'd']
    let vistas: string[] = []
    const saidas: string[] = []
    for (let i = 0; i < 40; i++) {
      const s = sortear(ids, vistas)
      vistas = s.vistas
      saidas.push(s.id)
    }
    for (let i = 0; i < 40; i += 4) expect(new Set(saidas.slice(i, i + 4)).size).toBe(4)
    for (let i = 1; i < 40; i++) expect(saidas[i]).not.toBe(saidas[i - 1])
  })
})

describe('buscar', () => {
  const lista = [base, { ...base, id: 'b', nome: 'Madonna', apelidos: [] }]
  it('ignora acentos e maiúsculas e olha apelidos', () => {
    expect(buscar('BEYONCE', lista, []).map((d) => d.id)).toEqual(['a'])
    expect(buscar('queen', lista, []).map((d) => d.id)).toEqual(['a'])
  })
  it('não repete chutes nem lista tudo com texto vazio', () => {
    expect(buscar('beyonce', lista, ['a'])).toEqual([])
    expect(buscar('  ', lista, [])).toEqual([])
  })
})

describe('textoCompartilhar', () => {
  it('no modo Música usa um emoji por tentativa', () => {
    expect(textoCompartilharMusica('Divadle Música #2', 3)).toBe('Divadle Música #2: acertei em 3 tentativas\n\n🟥🟥🟩')
    expect(textoCompartilharMusica('Divadle Música #2', 1)).toBe('Divadle Música #2: acertei em 1 tentativa\n\n🟩')
  })
  it('mostra emojis sem revelar nomes', () => {
    const t = textoCompartilhar('Divadle #3', [{ ...base, pais: 'Canadá', altura: 150 }, base], base)
    expect(t).toBe('Divadle #3: acertei em 2 tentativas\n\n🟨🟩🟩🟩🟩🟩🟥\n🟩🟩🟩🟩🟩🟩🟩')
    expect(textoCompartilhar('Divadle #3', [base], base)).toContain('1 tentativa\n')
  })
})
