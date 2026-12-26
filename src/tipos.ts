export interface Diva {
  id: string
  nome: string
  apelidos: string[]
  pais: string
  nascimento: number
  /** Ano do primeiro lançamento comercial, solo ou em grupo. */
  estreia: number
  carreira: 'solo' | 'grupo'
  generos: string[]
  idiomas: string[]
  /** Altura em centímetros. */
  altura: number
}

export interface Musica {
  titulo: string
  /** Id da diva em `divas.ts`. */
  diva: string
  ano: number
  /** Id do vídeo oficial no YouTube, mostrado na vitória. */
  youtube: string
}

/** Música do modo Letra, com um fragmento curto (até 5 palavras). */
export interface Trecho extends Musica {
  trecho: string
}

export interface Polemica {
  diva: string
  ano: number
  /** O que aparece antes de acertar, sem nomes. */
  pista: string
  /** O que aparece na vitória. */
  historia: string
  fonte: { nome: string; url: string }
}

export type Status = 'certo' | 'parcial' | 'errado'
export type Atributo =
  | 'pais' | 'nascimento' | 'estreia' | 'carreira' | 'generos' | 'idiomas' | 'altura'

export interface Resultado {
  atributo: Atributo
  status: Status
  /** Direção do valor correto em relação ao chute. */
  seta?: '↑' | '↓'
}
