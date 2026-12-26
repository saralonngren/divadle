import type { Polemica } from './tipos'

/**
 * Polêmicas do dia, na ordem em que aparecem (a primeira é a de `AGENDA.inicio`).
 * Para incluir uma nova, acrescente no FIM.
 *
 * São pessoas reais: só entram fatos públicos, leves e com fonte confiável. Ficam de fora
 * boatos, acusações não comprovadas, saúde, violência, vida íntima e tragédias.
 */
export const POLEMICAS: Polemica[] = [
  {
    diva: 'nelly-furtado', ano: 2011,
    pista: 'Doou um cachê de 1 milhão de dólares recebido da família de um ditador.',
    historia: 'Ela contou que tinha cantado para a família de Muammar Kadafi em 2007, na Itália, e que doaria o valor.',
    fonte: { nome: 'CBS News', url: 'https://www.cbsnews.com/news/nelly-furtado-to-donate-1m-from-qaddafi-show' },
  },
  {
    diva: 'sandy', ano: 2011,
    pista: 'Com fama de certinha, surpreendeu o país ao estrelar a campanha de uma cerveja.',
    historia: 'Ela virou garota-propaganda da Devassa, que antes tinha Paris Hilton. O contraste com a imagem dela rendeu muita discussão.',
    fonte: { nome: 'IstoÉ Dinheiro', url: 'https://istoedinheiro.com.br/a-devassa-recatada-2' },
  },
  {
    diva: 'britney-spears', ano: 2001,
    pista: 'Dançou em uma premiação com uma cobra enorme sobre os ombros.',
    historia: 'A apresentação de “I\'m a Slave 4 U” no MTV Video Music Awards virou um clássico, mas foi criticada pela PETA por usar animais vivos.',
    fonte: { nome: 'Time', url: 'https://time.com/4468261/britney-spears-snake-mtv-vma' },
  },
  {
    diva: 'daniela-mercury', ano: 1992,
    pista: 'Fez um show gratuito que parou uma avenida e precisou ser interrompido.',
    historia: 'Foi no vão do MASP, em São Paulo. O público era tão grande que se temeu pela estrutura do museu.',
    fonte: { nome: 'Nova Brasil FM', url: 'https://novabrasilfm.com.br/notas-musicais/acervo-mpb-daniela-mercury' },
  },
  {
    diva: 'lorde', ano: 2017,
    pista: 'Foi descoberta mantendo um perfil secreto para avaliar anéis de cebola.',
    historia: 'O perfil no Instagram dava notas para anéis de cebola de vários lugares. Ela confirmou a história no programa de Jimmy Fallon.',
    fonte: { nome: 'Rolling Stone', url: 'https://www.rollingstone.com/culture/culture-news/lordes-secret-onion-ring-instagram-the-internet-conspiracy-theory-was-true-198118/' },
  },
  {
    diva: 'christina-aguilera', ano: 2011,
    pista: 'Errou a letra do hino nacional diante de milhões de pessoas.',
    historia: 'Trocou um verso do hino dos Estados Unidos na abertura do Super Bowl. Depois se desculpou e disse que se perdeu na emoção do momento.',
    fonte: { nome: 'CBS News', url: 'https://www.cbsnews.com/news/christina-aguileras-national-anthem-video-apology-says-she-lost-her-place/' },
  },
  {
    diva: 'doja-cat', ano: 2023,
    pista: 'Mandou os próprios fãs arrumarem um emprego e perdeu milhares de seguidores.',
    historia: 'Ela criticou quem usava o apelido “Kittenz” para o fã-clube. Alguns perfis de fãs foram desativados em protesto.',
    fonte: { nome: 'NBC News', url: 'https://www.nbcnews.com/pop-culture/doja-cat-fans-want-apology-rcna96173' },
  },
  {
    diva: 'ivete-sangalo', ano: 2024,
    pista: 'Em pleno Carnaval, respondeu a um alerta sobre o fim do mundo dizendo que ia “macetar o apocalipse”.',
    historia: 'O aviso veio de Baby do Brasil, em Salvador. A resposta fazia referência ao hit “Macetando” e virou meme na hora.',
    fonte: { nome: 'Correio Braziliense', url: 'https://www.correiobraziliense.com.br/diversao-e-arte/2024/02/6801826-baby-do-brasil-sobre-ivete-sangalo-apos-video-viral-eu-a-amo.html' },
  },
  {
    diva: 'taylor-swift', ano: 2009,
    pista: 'Teve o discurso de agradecimento interrompido no palco por um rapper.',
    historia: 'Kanye West pegou o microfone no MTV Video Music Awards para dizer que o prêmio deveria ser de Beyoncé.',
    fonte: { nome: 'Rolling Stone', url: 'https://www.rollingstone.com/music/music-country/kanye-west-storms-the-vmas-stage-during-taylor-swifts-speech-83468/' },
  },
  {
    diva: 'madonna', ano: 1989,
    pista: 'Lançou um clipe com símbolos religiosos que provocou protestos e acabou com um contrato de publicidade de refrigerante.',
    historia: 'O clipe de “Like a Prayer” saiu logo depois de um comercial da Pepsi com a mesma música. Grupos religiosos protestaram, e a marca cancelou a campanha.',
    fonte: { nome: 'CBS News', url: 'https://www.cbsnews.com/news/madonna-pepsi-commercial-canceled-1989-like-a-prayer' },
  },
  {
    diva: 'rita-ora', ano: 2020,
    pista: 'Pediu desculpas por fazer uma festa de aniversário durante o lockdown.',
    historia: 'Ela comemorou 30 anos em um restaurante de Londres com cerca de 30 pessoas e chamou a decisão de erro indesculpável.',
    fonte: { nome: 'NBC News', url: 'https://www.nbcnews.com/news/world/british-singer-rita-ora-apologizes-breach-covid-19-lockdown-birthday-n1249369' },
  },
  {
    diva: 'shakira', ano: 2023,
    pista: 'Alfinetou o ex em uma música comparando carros e relógios.',
    historia: 'Na sessão com o produtor Bizarrap, ela diz que ele trocou uma Ferrari por um Twingo e um Rolex por um Casio.',
    fonte: { nome: 'WWD', url: 'https://wwd.com/pop-culture/celebrity-news/shakira-casio-rolex-new-song-music-video-gerard-pique-1235478349/' },
  },
  {
    diva: 'rihanna', ano: 2011,
    pista: 'Teve a gravação de um clipe interrompida pelo dono da plantação, que não gostou da roupa dela.',
    historia: 'Foi na Irlanda do Norte, durante as filmagens de “We Found Love”. O fazendeiro pediu que a equipe parasse de gravar.',
    fonte: { nome: 'The Irish Times', url: 'https://www.irishtimes.com/news/rihanna-changes-venue-for-pop-video-as-bangor-farmer-proves-no-fan-of-her-attire-1.610941' },
  },
  {
    diva: 'lady-gaga', ano: 2010,
    pista: 'Foi a uma premiação com um vestido feito de carne crua.',
    historia: 'Usou o vestido de carne no MTV Video Music Awards. Grupos de defesa dos animais criticaram, e o look virou um dos mais famosos da história do evento.',
    fonte: { nome: 'CBS News', url: 'https://www.cbsnews.com/news/lady-gagas-meat-dress-vma-outfit-makes-veggies-crazy' },
  },
  {
    diva: 'billie-eilish', ano: 2019,
    pista: 'Irritou roqueiros ao dizer na TV que não conhecia uma banda clássica.',
    historia: 'Era o Van Halen, no programa de Jimmy Kimmel. Wolfgang Van Halen, da própria banda, saiu em defesa dela.',
    fonte: { nome: 'Rolling Stone', url: 'https://www.rollingstone.com/music/music-news/billie-eilish-van-halen-920487/' },
  },
  {
    diva: 'mariah-carey', ano: 2016,
    pista: 'Teve problemas técnicos ao vivo no Réveillon e desistiu de cantar parte da apresentação.',
    historia: 'Foi na Times Square, em Nova York. Ela disse que não conseguia ouvir a música pelo ponto eletrônico.',
    fonte: { nome: 'The New York Times', url: 'https://www.nytimes.com/2017/01/01/arts/music/mariah-carey-new-years-eve-times-square.html' },
  },
  {
    diva: 'lana-del-rey', ano: 2012,
    pista: 'Teve uma estreia tão criticada em um programa de humor ao vivo que virou assunto nacional.',
    historia: 'Ela cantou no “Saturday Night Live” antes de lançar o álbum “Born to Die”. A crítica achou a apresentação insegura, e ela defendeu seu trabalho.',
    fonte: { nome: 'Entertainment Weekly', url: 'https://ew.com/article/2012/01/16/lana-del-rey-saturday-night-live/' },
  },
  {
    diva: 'jennifer-lopez', ano: 2000,
    pista: 'Usou um vestido tão comentado que inspirou a criação de uma busca de imagens na internet.',
    historia: 'O vestido verde da Versace, usado no Grammy, teve tantas buscas que o Google o cita como motivo para criar o Google Imagens.',
    fonte: { nome: 'BBC', url: 'https://www.bbc.com/news/entertainment-arts-49780020' },
  },
  {
    diva: 'olivia-rodrigo', ano: 2021,
    pista: 'Deu crédito a uma banda de rock depois que fãs notaram semelhança em um hit.',
    historia: '“Good 4 U” passou a creditar Hayley Williams e Josh Farro, do Paramore, pela semelhança com “Misery Business”.',
    fonte: { nome: 'Rolling Stone', url: 'https://www.rollingstone.com/music/music-news/olivia-rodrigo-good-4-u-paramore-hayley-williams-writing-credit-1216729/' },
  },
  {
    diva: 'adele', ano: 2012,
    pista: 'Mostrou o dedo do meio quando cortaram seu discurso em uma premiação.',
    historia: 'Foi no Brit Awards, para dar tempo ao show do Blur. Ela disse que o gesto era para os executivos, não para os fãs, e a organização pediu desculpas.',
    fonte: { nome: 'NBC News', url: 'https://www.nbcnews.com/news/brit-awards-sorry-they-cut-adeles-speech-1C9379985' },
  },
  {
    diva: 'cher', ano: 1986,
    pista: 'Esnobada pelo Oscar, apareceu na cerimônia de barriga de fora e com um cocar de penas gigante.',
    historia: 'Ela ficou sem indicação por “Marcas do Destino” e escolheu o look de Bob Mackie como resposta à Academia.',
    fonte: { nome: 'The Daily Beast', url: 'https://www.thedailybeast.com/obsessed/unforgettable-oscars-moment-chers-wild-bob-mackie-revenge-gown/' },
  },
  {
    diva: 'ariana-grande', ano: 2015,
    pista: 'Foi filmada lambendo donuts à venda no balcão de uma loja.',
    historia: 'A câmera de segurança da loja registrou a cena e um comentário contra os Estados Unidos. Depois, ela pediu desculpas em público.',
    fonte: { nome: 'The Washington Post', url: 'https://www.washingtonpost.com/blogs/style-blog/wp/2015/07/08/ariana-grandes-doughnut-scandal-is-an-important-reminder-the-cameras-are-always-watching' },
  },
  {
    diva: 'celine-dion', ano: 1999,
    pista: 'Foi ao Oscar com um smoking vestido de trás para a frente.',
    historia: 'O look branco de John Galliano para a Dior entrou nas listas de piores da noite. Hoje é lembrado como icônico.',
    fonte: { nome: 'RTÉ', url: 'https://www.rte.ie/lifestyle/fashion/2023/0311/1288407-11-of-the-most-controversial-outfits-in-oscars-history' },
  },
  {
    diva: 'anitta', ano: 2017,
    pista: 'Mostrou celulite sem retoque em um clipe e virou assunto até na imprensa estrangeira.',
    historia: 'Foi em “Vai Malandra”. Ela pediu para não editarem as imagens, e muita gente elogiou.',
    fonte: { nome: 'Purepeople', url: 'https://www.purepeople.com.br/noticia/anitta-mostra-pernas-com-celulites-em-clipe-de-vai-malandra-e-web-celebra-orgulho_a208197/1' },
  },
  {
    diva: 'dua-lipa', ano: 2018,
    pista: 'Uma dancinha sem energia virou meme mundial.',
    historia: 'O comentário “go girl, give us nothing” viralizou. Anos depois, ela mesma brincou com o meme no programa “Saturday Night Live”.',
    fonte: { nome: 'NME', url: 'https://www.nme.com/news/music/dua-lipa-pokes-fun-at-go-girl-give-us-nothing-meme-in-snl-opening-monologue-3753568' },
  },
  {
    diva: 'katy-perry', ano: 2010,
    pista: 'Teve um quadro cortado de um programa infantil por causa do decote.',
    historia: 'Ela cantava com o Elmo em “Vila Sésamo”. Pais reclamaram da roupa, e o quadro não foi exibido na TV.',
    fonte: { nome: 'NPR', url: 'https://www.npr.org/2010/09/23/130070086/sesame-street-pulls-katy-perry-after-her-elmo-duet-is-deemed-too-risque' },
  },
  {
    diva: 'chappell-roan', ano: 2024,
    pista: 'Bateu boca com um fotógrafo no tapete vermelho.',
    historia: 'Foi no MTV Video Music Awards. Ela respondeu a um grito vindo da área dos fotógrafos e depois disse que a situação foi assustadora.',
    fonte: { nome: 'Bustle', url: 'https://www.bustle.com/entertainment/chappell-roan-vmas-red-carpet-heated-exchange' },
  },
  {
    diva: 'sabrina-carpenter', ano: 2023,
    pista: 'Gravou um clipe dentro de uma igreja, e o padre que autorizou foi punido.',
    historia: 'Foi o clipe de “Feather”, gravado em Nova York. A diocese criticou o conteúdo e puniu o padre.',
    fonte: { nome: 'The Independent', url: 'https://www.independent.co.uk/arts-entertainment/music/news/sabrina-carpenter-priest-feather-video-b2454496.html' },
  },
  {
    diva: 'miley-cyrus', ano: 2013,
    pista: 'Chocou uma premiação ao rebolar com um dedo de espuma gigante.',
    historia: 'A apresentação com Robin Thicke no MTV Video Music Awards dominou as manchetes e dividiu o público.',
    fonte: { nome: 'Rolling Stone', url: 'https://www.rollingstone.com/tv/news/miley-cyrus-robin-thicke-vma-performance-one-year-later-20140822' },
  },
  {
    diva: 'beyonce', ano: 2013,
    pista: 'Admitiu ter usado uma gravação ao cantar o hino na posse de um presidente.',
    historia: 'Foi na segunda posse de Barack Obama. Dias depois, ela explicou que não tinha tido tempo de ensaiar com a orquestra.',
    fonte: { nome: 'ABC News', url: 'https://abcnews.go.com/blogs/entertainment/2013/01/beyonce-admits-to-singing-with-pre-recorded-track-at-inauguration' },
  },
]
