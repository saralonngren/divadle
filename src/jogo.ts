import type { Atributo, Diva, Resultado, Status } from './tipos'

export const CONTINENTES: Record<string, string> = {
  'Estados Unidos': 'América', Canadá: 'América', Brasil: 'América', Colômbia: 'América',
  Barbados: 'América', 'Reino Unido': 'Europa', Suécia: 'Europa', Espanha: 'Europa',
  Austrália: 'Oceania', 'Nova Zelândia': 'Oceania',
}

export interface Agenda { inicio: string; ordem: string[] }
export interface Sequencia { dia: number; total: number }

const DIA_MS = 86_400_000
/** As fontes de altura divergem em alguns centímetros. */
const TOLERANCIA_ALTURA = 3

function compararNumero(atributo: Atributo, chute: number, resposta: number, tolerancia = 0): Resultado {
  if (chute === resposta) return { atributo, status: 'certo' }
  const status = Math.abs(resposta - chute) <= tolerancia ? 'parcial' : 'errado'
  return { atributo, status, seta: resposta > chute ? '↑' : '↓' }
}

function compararLista(atributo: Atributo, chute: string[], resposta: string[]): Resultado {
  const comuns = chute.filter((x) => resposta.includes(x)).length
  const igual = comuns === chute.length && comuns === resposta.length
  return { atributo, status: igual ? 'certo' : comuns > 0 ? 'parcial' : 'errado' }
}

function compararPais(chute: string, resposta: string): Resultado {
  if (chute === resposta) return { atributo: 'pais', status: 'certo' }
  const mesmo = CONTINENTES[chute] !== undefined && CONTINENTES[chute] === CONTINENTES[resposta]
  return { atributo: 'pais', status: mesmo ? 'parcial' : 'errado' }
}

export function comparar(chute: Diva, resposta: Diva): Resultado[] {
  return [
    compararPais(chute.pais, resposta.pais),
    compararNumero('nascimento', chute.nascimento, resposta.nascimento),
    compararNumero('estreia', chute.estreia, resposta.estreia),
    { atributo: 'carreira', status: chute.carreira === resposta.carreira ? 'certo' : 'errado' },
    compararLista('generos', chute.generos, resposta.generos),
    compararLista('idiomas', chute.idiomas, resposta.idiomas),
    compararNumero('altura', chute.altura, resposta.altura, TOLERANCIA_ALTURA),
  ]
}

const formatoBrasilia = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit',
})

/** Data no formato AAAA-MM-DD, no fuso de Brasília. */
export function dataBrasilia(agora: Date): string {
  return formatoBrasilia.format(agora)
}

export function numeroDoDia(data: string, inicio: string): number {
  return Math.round((Date.parse(data) - Date.parse(inicio)) / DIA_MS) + 1
}

/** Item da lista para o dia `numero` (a partir de 1); recomeça no fim. */
export function itemDoDia<T>(numero: number, lista: T[]): T {
  const total = lista.length
  return lista[(((numero - 1) % total) + total) % total]!
}

export function divaDoDia(data: string, agenda: Agenda): string {
  return itemDoDia(numeroDoDia(data, agenda.inicio), agenda.ordem)
}

/** Brasília é UTC-3 o ano todo (sem horário de verão desde 2019). */
export function msAteProxima(agora: Date): number {
  const local = agora.getTime() - 3 * 3_600_000
  return DIA_MS - (local % DIA_MS)
}

export function proximaSequencia(anterior: Sequencia | undefined, dia: number): Sequencia {
  if (anterior?.dia === dia) return anterior
  return { dia, total: anterior?.dia === dia - 1 ? anterior.total + 1 : 1 }
}

/**
 * Sorteia uma diva ainda não vista. Quando todas já saíram, o ciclo recomeça
 * sem repetir a última.
 */
export function sortear(
  ids: string[], vistas: string[], aleatorio: () => number = Math.random,
): { id: string; vistas: string[] } {
  let anteriores = vistas
  let restantes = ids.filter((id) => !anteriores.includes(id))
  if (!restantes.length) {
    anteriores = []
    restantes = ids.filter((id) => id !== vistas.at(-1))
  }
  const id = restantes[Math.floor(aleatorio() * restantes.length)]!
  return { id, vistas: [...anteriores, id] }
}

const normalizar = (s: string) =>
  s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()

export function buscar(texto: string, divas: Diva[], chutadas: string[]): Diva[] {
  const alvo = normalizar(texto)
  if (!alvo) return []
  return divas.filter((d) =>
    !chutadas.includes(d.id) && [d.nome, ...d.apelidos].some((n) => normalizar(n).includes(alvo)))
}

/** Dicas dos modos Música, Letra e Polêmica, liberadas conforme os erros. */
export const DICAS = [
  { titulo: 'Ano', erros: 2, valor: (_: Diva, ano: number) => String(ano) },
  { titulo: 'País da diva', erros: 4, valor: (d: Diva) => d.pais },
  { titulo: 'Gêneros da diva', erros: 6, valor: (d: Diva) => d.generos.join(', ') },
]

const EMOJI: Record<Status, string> = { certo: '🟩', parcial: '🟨', errado: '🟥' }

const acerteiEm = (titulo: string, n: number) =>
  `${titulo}: acertei em ${n} ${n === 1 ? 'tentativa' : 'tentativas'}\n\n`

export function textoCompartilhar(titulo: string, chutes: Diva[], resposta: Diva): string {
  const linhas = chutes.map((c) => comparar(c, resposta).map((r) => EMOJI[r.status]).join(''))
  return acerteiEm(titulo, chutes.length) + linhas.join('\n')
}

export function textoCompartilharMusica(titulo: string, tentativas: number): string {
  return acerteiEm(titulo, tentativas) + EMOJI.errado.repeat(tentativas - 1) + EMOJI.certo
}
