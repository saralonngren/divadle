import type { Diva } from './tipos'

/*
 * Fontes: nascimento no Wikidata; altura no Wikidata, thefamouspeople.com e IMDb
 * (alturas de celebridades são aproximadas). "Estreia" é o primeiro lançamento
 * comercial, solo ou em grupo. Só entram artistas com altura encontrada em alguma fonte.
 */
const EUA = 'Estados Unidos'
const UK = 'Reino Unido'
const EN = ['Inglês']
const ES = ['Espanhol']
const PT = ['Português']

function d(
  id: string, nome: string, pais: string, nascimento: number, estreia: number,
  carreira: Diva['carreira'], generos: string[], idiomas: string[], altura: number, apelidos: string[] = [],
): Diva {
  return { id, nome, apelidos, pais, nascimento, estreia, carreira, generos, idiomas, altura }
}

export const DIVAS: Diva[] = [
  d('madonna', 'Madonna', EUA, 1958, 1982, 'solo', ['Pop', 'Dance'], EN, 164, ['Rainha do Pop']),
  d('beyonce', 'Beyoncé', EUA, 1981, 1997, 'grupo', ['Pop', 'R&B'], EN, 170, ['Queen B', "Destiny's Child"]),
  d('britney-spears', 'Britney Spears', EUA, 1981, 1998, 'solo', ['Pop', 'Dance'], EN, 163),
  d('lady-gaga', 'Lady Gaga', EUA, 1986, 2008, 'solo', ['Pop', 'Dance'], EN, 155),
  d('rihanna', 'Rihanna', 'Barbados', 1988, 2005, 'solo', ['Pop', 'R&B'], EN, 173, ['Riri']),
  d('katy-perry', 'Katy Perry', EUA, 1984, 2001, 'solo', ['Pop'], EN, 171),
  d('taylor-swift', 'Taylor Swift', EUA, 1989, 2006, 'solo', ['Pop', 'Country'], EN, 180),
  d('ariana-grande', 'Ariana Grande', EUA, 1993, 2011, 'solo', ['Pop', 'R&B'], EN, 153),
  d('dua-lipa', 'Dua Lipa', UK, 1995, 2015, 'solo', ['Pop', 'Dance'], EN, 173),
  d('christina-aguilera', 'Christina Aguilera', EUA, 1980, 1998, 'solo', ['Pop', 'R&B'], ['Inglês', 'Espanhol'], 157, ['Xtina']),
  d('mariah-carey', 'Mariah Carey', EUA, 1969, 1990, 'solo', ['Pop', 'R&B'], EN, 170),
  d('whitney-houston', 'Whitney Houston', EUA, 1963, 1985, 'solo', ['Pop', 'R&B'], EN, 171),
  d('janet-jackson', 'Janet Jackson', EUA, 1966, 1982, 'solo', ['Pop', 'R&B'], EN, 163),
  d('cher', 'Cher', EUA, 1946, 1964, 'grupo', ['Pop', 'Dance'], EN, 170, ['Sonny & Cher']),
  d('celine-dion', 'Céline Dion', 'Canadá', 1968, 1981, 'solo', ['Pop'], ['Inglês', 'Francês'], 171),
  d('shakira', 'Shakira', 'Colômbia', 1977, 1991, 'solo', ['Pop', 'Latina'], ['Espanhol', 'Inglês'], 157),
  d('jennifer-lopez', 'Jennifer Lopez', EUA, 1969, 1999, 'solo', ['Pop', 'Latina'], ['Inglês', 'Espanhol'], 165, ['J.Lo', 'JLo']),
  d('kylie-minogue', 'Kylie Minogue', 'Austrália', 1968, 1987, 'solo', ['Pop', 'Dance'], EN, 152),
  d('adele', 'Adele', UK, 1988, 2007, 'solo', ['Pop', 'Soul'], EN, 175),
  d('miley-cyrus', 'Miley Cyrus', EUA, 1992, 2006, 'solo', ['Pop', 'Rock'], EN, 165, ['Hannah Montana']),
  d('selena-gomez', 'Selena Gomez', EUA, 1992, 2008, 'grupo', ['Pop', 'Dance'], ['Inglês', 'Espanhol'], 165),
  d('demi-lovato', 'Demi Lovato', EUA, 1992, 2008, 'solo', ['Pop', 'Rock'], EN, 161),
  d('billie-eilish', 'Billie Eilish', EUA, 2001, 2016, 'solo', ['Pop', 'Indie'], EN, 160),
  d('olivia-rodrigo', 'Olivia Rodrigo', EUA, 2003, 2019, 'solo', ['Pop', 'Rock'], EN, 165),
  d('sabrina-carpenter', 'Sabrina Carpenter', EUA, 1999, 2014, 'solo', ['Pop'], EN, 152),
  d('chappell-roan', 'Chappell Roan', EUA, 1998, 2017, 'solo', ['Pop', 'Indie'], EN, 157),
  d('charli-xcx', 'Charli XCX', UK, 1992, 2008, 'solo', ['Pop', 'Dance'], EN, 165),
  d('doja-cat', 'Doja Cat', EUA, 1995, 2014, 'solo', ['Pop', 'Hip-hop'], EN, 165),
  d('sza', 'SZA', EUA, 1989, 2012, 'solo', ['R&B'], EN, 163),
  d('lana-del-rey', 'Lana Del Rey', EUA, 1985, 2008, 'solo', ['Pop', 'Indie'], EN, 170),
  d('lorde', 'Lorde', 'Nova Zelândia', 1996, 2013, 'solo', ['Pop', 'Indie'], EN, 165),
  d('sia', 'Sia', 'Austrália', 1975, 1996, 'grupo', ['Pop', 'Dance'], EN, 164),
  d('pink', 'P!nk', EUA, 1979, 1996, 'grupo', ['Pop', 'Rock'], EN, 163, ['Pink']),
  d('gwen-stefani', 'Gwen Stefani', EUA, 1969, 1992, 'grupo', ['Pop', 'Rock'], EN, 168, ['No Doubt']),
  d('nelly-furtado', 'Nelly Furtado', 'Canadá', 1978, 1999, 'solo', ['Pop', 'Latina'], ['Inglês', 'Espanhol'], 158),
  d('avril-lavigne', 'Avril Lavigne', 'Canadá', 1984, 2002, 'solo', ['Pop', 'Rock'], EN, 157),
  d('kesha', 'Kesha', EUA, 1987, 2009, 'solo', ['Pop', 'Dance'], EN, 175, ['Ke$ha']),
  d('tina-turner', 'Tina Turner', EUA, 1939, 1958, 'grupo', ['Rock', 'Soul'], EN, 163, ['Ike & Tina']),
  d('cyndi-lauper', 'Cyndi Lauper', EUA, 1953, 1980, 'grupo', ['Pop', 'Rock'], EN, 160),
  d('karol-g', 'Karol G', 'Colômbia', 1991, 2007, 'solo', ['Latina', 'Reggaeton'], ES, 162),
  d('rosalia', 'Rosalía', 'Espanha', 1992, 2013, 'grupo', ['Pop', 'Latina'], ES, 164),
  d('camila-cabello', 'Camila Cabello', EUA, 1997, 2013, 'grupo', ['Pop', 'Latina'], ['Inglês', 'Espanhol'], 157, ['Fifth Harmony']),
  d('ellie-goulding', 'Ellie Goulding', UK, 1986, 2009, 'solo', ['Pop', 'Dance'], EN, 165),
  d('rita-ora', 'Rita Ora', UK, 1990, 2012, 'solo', ['Pop', 'Dance'], EN, 165),
  d('jessie-j', 'Jessie J', UK, 1988, 2010, 'solo', ['Pop', 'R&B'], EN, 175),
  d('tate-mcrae', 'Tate McRae', 'Canadá', 2003, 2017, 'solo', ['Pop', 'Dance'], EN, 173),
  d('zara-larsson', 'Zara Larsson', 'Suécia', 1997, 2008, 'solo', ['Pop', 'Dance'], EN, 163),
  d('robyn', 'Robyn', 'Suécia', 1979, 1995, 'solo', ['Pop', 'Dance'], EN, 160),
  d('anitta', 'Anitta', 'Brasil', 1993, 2012, 'solo', ['Pop', 'Funk'], ['Português', 'Espanhol', 'Inglês'], 162),
  d('ludmilla', 'Ludmilla', 'Brasil', 1995, 2012, 'solo', ['Pop', 'Funk'], PT, 178, ['MC Beyoncé']),
  d('pabllo-vittar', 'Pabllo Vittar', 'Brasil', 1993, 2015, 'solo', ['Pop', 'Dance'], PT, 187),
  d('luisa-sonza', 'Luísa Sonza', 'Brasil', 1998, 2017, 'solo', ['Pop', 'Funk'], PT, 160),
  d('gloria-groove', 'Gloria Groove', 'Brasil', 1995, 2016, 'solo', ['Pop', 'Hip-hop'], PT, 167),
  d('ivete-sangalo', 'Ivete Sangalo', 'Brasil', 1972, 1993, 'grupo', ['Pop', 'Axé'], PT, 177, ['Banda Eva', 'Veveta']),
  d('claudia-leitte', 'Claudia Leitte', 'Brasil', 1980, 2003, 'grupo', ['Pop', 'Axé'], PT, 167, ['Babado Novo']),
  d('sandy', 'Sandy', 'Brasil', 1983, 1991, 'grupo', ['Pop'], PT, 158, ['Sandy & Junior']),
  d('wanessa-camargo', 'Wanessa Camargo', 'Brasil', 1982, 2000, 'solo', ['Pop', 'Dance'], ['Português', 'Inglês'], 160),
  d('manu-gavassi', 'Manu Gavassi', 'Brasil', 1993, 2010, 'solo', ['Pop'], PT, 153),
  d('marina-sena', 'Marina Sena', 'Brasil', 1996, 2019, 'grupo', ['Pop', 'MPB'], PT, 172, ['Rosa Neon']),
  d('daniela-mercury', 'Daniela Mercury', 'Brasil', 1965, 1988, 'grupo', ['Axé', 'MPB'], PT, 164),
  d('rita-lee', 'Rita Lee', 'Brasil', 1947, 1966, 'grupo', ['Rock', 'MPB'], PT, 170, ['Os Mutantes']),
  d('xuxa', 'Xuxa', 'Brasil', 1963, 1984, 'solo', ['Pop'], ['Português', 'Espanhol'], 178),
]
