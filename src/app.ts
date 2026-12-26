import { AGENDA } from './agenda'
import { DIVAS } from './divas'
import {
  buscar, comparar, dataBrasilia, DICAS, divaDoDia, itemDoDia, msAteProxima, numeroDoDia, proximaSequencia, sortear,
  textoCompartilhar, textoCompartilharMusica,
  type Sequencia,
} from './jogo'
import { MUSICAS } from './musicas'
import { POLEMICAS } from './polemicas'
import type { Atributo, Diva, Musica, Polemica, Resultado, Status } from './tipos'
import { TRECHOS } from './trechos'

const CHAVE_LIVRE = 'divadle:offlimits'

interface JogoLivre { resposta: string; chutes: string[]; vistas: string[]; acertos: number }

/** No modo Off Limits as divas são sorteadas e não há limite por dia. */
const livre = document.body.dataset.modo === 'offlimits'
/** No modo Música o jogo mostra um título e a pessoa adivinha a dona. */
/** O modo Letra é igual, mas mostra um fragmento e só revela o título na vitória. */
const modoLetra = document.body.dataset.modo === 'letra'
const modoMusica = modoLetra || document.body.dataset.modo === 'musica'
const modoPolemica = document.body.dataset.modo === 'polemica'
/** Modos com uma pista e dicas por erro, em vez da comparação de atributos. */
const modoPista = modoMusica || modoPolemica
const CHAVE_JOGO = modoPista ? `divadle:${document.body.dataset.modo}` : 'divadle:jogo'
const CHAVE_SEQUENCIA = modoPista ? `${CHAVE_JOGO}:sequencia` : 'divadle:sequencia'

const COLUNAS: Record<Atributo, { titulo: string; valor: (d: Diva) => string }> = {
  pais: { titulo: 'País', valor: (d) => d.pais },
  nascimento: { titulo: 'Nascimento', valor: (d) => String(d.nascimento) },
  estreia: { titulo: 'Estreia', valor: (d) => String(d.estreia) },
  carreira: { titulo: 'Carreira', valor: (d) => (d.carreira === 'solo' ? 'Sempre solo' : 'Passou por grupo') },
  generos: { titulo: 'Gêneros', valor: (d) => d.generos.join(', ') },
  idiomas: { titulo: 'Idiomas', valor: (d) => d.idiomas.join(', ') },
  altura: { titulo: 'Altura', valor: (d) => `${(d.altura / 100).toFixed(2).replace('.', ',')} m` },
}
const SIMBOLO: Record<Status, string> = { certo: '✓', parcial: '≈', errado: '✗' }

const porId = new Map(DIVAS.map((d) => [d.id, d]))
const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const form = el<HTMLFormElement>('form')
const busca = el<HTMLInputElement>('busca')
const lista = el<HTMLUListElement>('sugestoes')
const botaoChutar = form.querySelector('button')!
const aviso = el('aviso')
const quadro = el('quadro')
const linhas = el('linhas')
const vitoria = el('vitoria')

let numero = 0
let vistas: string[] = []
let acertos = 0
let resposta: Diva
let musica: Musica
let polemica: Polemica
let chutes: Diva[] = []
let sugestoes: Diva[] = []
let ativa = -1
let revelando = false

// O navegador pode bloquear o localStorage; nesse caso o jogo segue sem salvar.
function ler<T>(chave: string): T | undefined {
  try {
    return (JSON.parse(localStorage.getItem(chave) ?? 'null') as T | null) ?? undefined
  } catch {
    return undefined
  }
}
function salvar(chave: string, valor: unknown): void {
  try {
    localStorage.setItem(chave, JSON.stringify(valor))
  } catch { /* sem armazenamento */ }
}

function criar(tag: string, texto = '', classe = ''): HTMLElement {
  const e = document.createElement(tag)
  e.textContent = texto
  if (classe) e.className = classe
  return e
}

function celula(diva: Diva, r: Resultado): HTMLElement {
  const td = criar('td', '', r.status)
  const simbolo = criar('span', r.seta ?? SIMBOLO[r.status], 'simbolo')
  simbolo.setAttribute('aria-hidden', 'true')
  const direcao = r.seta === '↑' ? 'o certo é maior' : 'o certo é menor'
  const fala = r.seta ? `${r.status}, ${direcao}` : r.status
  td.append(simbolo, COLUNAS[r.atributo].valor(diva), criar('span', ` (${fala})`, 'somente-leitor'))
  return td
}

function celulaPista(diva: Diva): HTMLElement {
  const certo = diva.id === resposta.id
  const td = criar('td', '', certo ? 'certo' : 'errado')
  const simbolo = criar('span', certo ? '✓' : '✗', 'simbolo')
  simbolo.setAttribute('aria-hidden', 'true')
  td.append(simbolo, certo ? 'Acertou!' : 'Errou')
  return td
}

function mostrarDicas(): void {
  if (!modoPista) return
  const erros = chutes.filter((c) => c.id !== resposta.id).length
  el('dicas').replaceChildren(...DICAS.map((dica) => {
    const falta = dica.erros - erros
    const li = criar('li', '', falta > 0 ? 'fechada' : '')
    li.append(
      criar('strong', dica.titulo),
      criar('span', falta > 0 ? `em ${falta} ${falta === 1 ? 'erro' : 'erros'}` : dica.valor(resposta, (modoPolemica ? polemica : musica).ano)),
    )
    return li
  }))
}

function linha(diva: Diva): HTMLElement {
  const tr = criar('tr')
  const nome = criar('th', diva.nome)
  nome.setAttribute('scope', 'row')
  tr.append(nome, ...(modoPista ? [celulaPista(diva)] : comparar(diva, resposta).map((r) => celula(diva, r))))
  return tr
}

/** Vira as células uma a uma, como cartas, mantendo a atual visível no celular. */
async function revelar(tr: HTMLElement): Promise<void> {
  const celulas = [...tr.querySelectorAll('td')]
  for (const td of celulas) td.classList.add('oculta')
  quadro.scrollLeft = 0
  for (const td of celulas) {
    const fim = td.offsetLeft + td.offsetWidth + 8
    if (fim > quadro.scrollLeft + quadro.clientWidth) {
      quadro.scrollTo({ left: fim - quadro.clientWidth, behavior: 'smooth' })
    }
    await td.animate(
      [{ transform: 'rotateX(0)' }, { transform: 'rotateX(90deg)' }],
      { duration: 200, delay: 120, easing: 'ease-in' },
    ).finished
    td.classList.remove('oculta')
    await td.animate(
      [{ transform: 'rotateX(-90deg)' }, { transform: 'rotateX(0)' }],
      { duration: 260, easing: 'ease-out' },
    ).finished
  }
}

function fecharSugestoes(): void {
  sugestoes = []
  ativa = -1
  lista.hidden = true
  lista.replaceChildren()
  busca.setAttribute('aria-expanded', 'false')
  busca.removeAttribute('aria-activedescendant')
}

function marcarAtiva(i: number): void {
  ativa = i
  ;[...lista.children].forEach((li, j) => li.setAttribute('aria-selected', String(j === i)))
  busca.setAttribute('aria-activedescendant', `opcao-${i}`)
  lista.children[i]?.scrollIntoView({ block: 'nearest' })
}

function abrirSugestoes(): void {
  const achadas = buscar(busca.value, DIVAS, chutes.map((c) => c.id))
  fecharSugestoes()
  if (!achadas.length) return
  sugestoes = achadas
  lista.append(...achadas.map((d, i) => {
    const li = criar('li', d.nome)
    li.id = `opcao-${i}`
    li.setAttribute('role', 'option')
    li.addEventListener('pointerdown', (e) => e.preventDefault())
    li.addEventListener('click', () => void chutar(d))
    return li
  }))
  lista.hidden = false
  busca.setAttribute('aria-expanded', 'true')
  marcarAtiva(0)
}

async function chutar(diva: Diva): Promise<void> {
  if (revelando || virouODia()) return
  chutes.push(diva)
  busca.value = ''
  aviso.textContent = ''
  fecharSugestoes()
  const nova = linha(diva)
  linhas.prepend(nova)
  quadro.hidden = false
  const acertou = diva.id === resposta.id
  // Salva antes da animação, para não perder nada se a página for recarregada no meio.
  if (acertou && livre) acertos++
  if (acertou && !livre) salvar(CHAVE_SEQUENCIA, proximaSequencia(ler<Sequencia>(CHAVE_SEQUENCIA), numero))
  salvarJogo()
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revelando = true
    botaoChutar.disabled = true
    try {
      await revelar(nova)
    } finally {
      revelando = false
      botaoChutar.disabled = false
    }
  }
  mostrarDicas()
  if (acertou) {
    mostrarVitoria()
    vitoria.focus()
    vitoria.scrollIntoView({ block: 'center', behavior: 'smooth' })
  } else {
    busca.focus()
  }
}

function salvarJogo(): void {
  const ids = chutes.map((c) => c.id)
  if (livre) salvar(CHAVE_LIVRE, { resposta: resposta.id, chutes: ids, vistas, acertos } satisfies JogoLivre)
  else salvar(CHAVE_JOGO, { numero, chutes: ids })
}

async function copiar(botao: HTMLElement): Promise<void> {
  const texto = modoPista
    ? textoCompartilharMusica(`Divadle ${modoPolemica ? 'Polêmica' : modoLetra ? 'Letra' : 'Música'} #${numero}`, chutes.length)
    : textoCompartilhar(livre ? 'Divadle Off Limits' : `Divadle #${numero}`, chutes, resposta)
  try {
    await navigator.clipboard.writeText(texto)
    botao.textContent = 'Copiado!'
    setTimeout(() => { botao.textContent = 'Copiar resultado' }, 2000)
  } catch {
    // Sem permissão para copiar: mostra o texto já selecionado.
    const area = document.createElement('textarea')
    area.readOnly = true
    area.rows = Math.min(chutes.length + 2, 10)
    area.value = texto
    area.setAttribute('aria-label', 'Resultado para copiar')
    botao.replaceWith(area)
    area.select()
  }
}

/** Player da música; só é criado na vitória, para não entregar a resposta antes. */
function player(): HTMLElement[] {
  const quadroVideo = document.createElement('iframe')
  quadroVideo.className = 'video'
  quadroVideo.title = `Vídeo de “${musica.titulo}” no YouTube`
  quadroVideo.allow = 'encrypted-media; picture-in-picture; fullscreen'
  // O YouTube recusa a reprodução se não souber de qual site veio o pedido.
  quadroVideo.referrerPolicy = 'strict-origin-when-cross-origin'
  quadroVideo.src = `https://www.youtube-nocookie.com/embed/${musica.youtube}`
  const link = document.createElement('a')
  link.href = `https://www.youtube.com/watch?v=${musica.youtube}`
  link.target = '_blank'
  link.rel = 'noopener'
  link.textContent = 'Abrir no YouTube'
  const p = criar('p')
  p.append(link)
  return [quadroVideo, p]
}

function relato(): HTMLElement[] {
  const link = document.createElement('a')
  link.href = polemica.fonte.url
  link.target = '_blank'
  link.rel = 'noopener'
  link.textContent = `Fonte: ${polemica.fonte.nome}`
  const p = criar('p')
  p.append(link)
  return [criar('p', `${polemica.historia} (${polemica.ano})`), p]
}

function mostrarVitoria(): void {
  const n = chutes.length
  const total = livre ? acertos : (ler<Sequencia>(CHAVE_SEQUENCIA)?.total ?? 1)
  const placar = livre
    ? `Total: ${total} ${total === 1 ? 'diva' : 'divas'}.`
    : `Sequência: ${total} ${total === 1 ? 'dia' : 'dias'}.`
  const botao = criar('button', 'Copiar resultado')
  botao.addEventListener('click', () => void copiar(botao))
  let rodape: HTMLElement
  if (livre) {
    rodape = criar('button', 'Próxima diva', 'proxima')
    rodape.addEventListener('click', () => { iniciar(); busca.focus() })
    mostrarAcertos()
  } else {
    rodape = criar('p', '', 'contagem')
    rodape.id = 'contagem'
  }
  vitoria.replaceChildren(
    criar('h2', `É ${resposta.nome}!`),
    ...(modoMusica ? [criar('p', `${modoLetra ? 'A música é ' : ''}“${musica.titulo}”, ${musica.ano}`)] : []),
    criar('p', `Você acertou em ${n} ${n === 1 ? 'tentativa' : 'tentativas'}. ${placar}`),
    ...(modoPolemica ? relato() : []),
    botao, rodape,
    ...(modoMusica ? player() : []),
  )
  vitoria.hidden = false
  form.hidden = true
  atualizarContagem()
}

function atualizarContagem(): void {
  const alvo = document.getElementById('contagem')
  if (!alvo) return
  const s = Math.floor(msAteProxima(new Date()) / 1000)
  const partes = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60]
  alvo.textContent = `${modoPolemica ? 'Próxima polêmica' : modoLetra ? 'Próximo trecho' : modoMusica ? 'Próxima música' : 'Próxima diva'} em ${partes.map((p) => String(p).padStart(2, '0')).join(':')}`
}

function mostrarAcertos(): void {
  el('numero').textContent = `Divas acertadas: ${acertos}`
}

function carregarLivre(): void {
  const salvo = ler<JogoLivre>(CHAVE_LIVRE)
  vistas = Array.isArray(salvo?.vistas) ? salvo.vistas.filter((id) => porId.has(id)) : []
  acertos = Number(salvo?.acertos) || 0
  const anterior = porId.get(salvo?.resposta ?? '')
  const ids = Array.isArray(salvo?.chutes) ? salvo.chutes : []
  if (anterior && !ids.includes(anterior.id)) {
    resposta = anterior
    chutes = ids.flatMap((id) => porId.get(id) ?? [])
  } else {
    const sorteio = sortear(DIVAS.map((d) => d.id), vistas)
    vistas = sorteio.vistas
    resposta = porId.get(sorteio.id)!
    chutes = []
    salvarJogo()
  }
  mostrarAcertos()
}

function carregarDiario(): void {
  const hoje = dataBrasilia(new Date())
  numero = numeroDoDia(hoje, AGENDA.inicio)
  if (modoMusica) {
    if (modoLetra) {
      const doDia = itemDoDia(numero, TRECHOS)
      musica = doDia
      el('pista').textContent = `“… ${doDia.trecho} …”`
    } else {
      musica = itemDoDia(numero, MUSICAS)
      el('pista').textContent = `“${musica.titulo}”`
    }
  }
  if (modoPolemica) {
    polemica = itemDoDia(numero, POLEMICAS)
    el('pista').textContent = polemica.pista
  }
  resposta = porId.get(modoPolemica ? polemica.diva : modoMusica ? musica.diva : divaDoDia(hoje, AGENDA))!
  const salvo = ler<{ numero: number; chutes: string[] }>(CHAVE_JOGO)
  chutes = salvo?.numero === numero && Array.isArray(salvo.chutes)
    ? salvo.chutes.flatMap((id) => porId.get(id) ?? [])
    : []
  // Recarregar depois de acertar permite jogar de novo, com a mesma diva.
  if (chutes.some((c) => c.id === resposta.id)) chutes = []
  el('numero').textContent = `#${numero}`
}

function iniciar(): void {
  if (livre) carregarLivre()
  else carregarDiario()
  busca.value = ''
  aviso.textContent = ''
  fecharSugestoes()
  linhas.replaceChildren(...chutes.map(linha).reverse())
  quadro.hidden = chutes.length === 0
  mostrarDicas()
  vitoria.hidden = true
  vitoria.replaceChildren()
  form.hidden = false
}

function virouODia(): boolean {
  if (livre) return false
  if (numeroDoDia(dataBrasilia(new Date()), AGENDA.inicio) === numero) return false
  iniciar()
  aviso.textContent = `Virou o dia! Tem ${modoPolemica ? 'polêmica nova' : modoLetra ? 'trecho novo' : modoMusica ? 'música nova' : 'diva nova'} para adivinhar.`
  return true
}

el('cabecalho').append(...['Diva', ...(modoPista ? ['Resultado'] : Object.values(COLUNAS).map((c) => c.titulo))].map((t) => {
  const th = criar('th', t)
  th.setAttribute('scope', 'col')
  return th
}))

busca.addEventListener('input', () => { aviso.textContent = ''; abrirSugestoes() })
busca.addEventListener('blur', fecharSugestoes)
busca.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') return fecharSugestoes()
  if (!sugestoes.length || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return
  e.preventDefault()
  const passo = e.key === 'ArrowDown' ? 1 : -1
  marcarAtiva((ativa + passo + sugestoes.length) % sugestoes.length)
})
form.addEventListener('submit', (e) => {
  e.preventDefault()
  // Ao clicar em "Chutar" a lista já fechou, então refaz a busca pelo texto.
  const escolhida = sugestoes[ativa] ?? buscar(busca.value, DIVAS, chutes.map((c) => c.id))[0]
  if (escolhida) void chutar(escolhida)
  else if (busca.value.trim()) aviso.textContent = 'Essa diva não está na lista ou você já chutou.'
})
setInterval(() => { if (!revelando && !virouODia()) atualizarContagem() }, 1000)

iniciar()
