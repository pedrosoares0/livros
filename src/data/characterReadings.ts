import type { BookEvaluation } from '../types';
import { POPULAR_SUGGESTIONS_POOL } from './suggestionBooks';

/**
 * Leituras por Personagem.
 * Cada personagem favorito do leitor aponta para livros que compartilham o mesmo núcleo dramático
 * (o "fio" do personagem). Todas as capas são edições brasileiras verificadas na CDN da Amazon.
 */

const amz = (isbn10: string) => `https://images-na.ssl-images-amazon.com/images/P/${isbn10}.01.LZZZZZZZ.jpg`;

export const CHARACTER_EXTRA_BOOKS: Partial<BookEvaluation>[] = [
  {
    id: 'br-cair-da-noite',
    title: 'O Cair da Noite',
    author: 'Isaac Asimov & Robert Silverberg',
    publisher: 'Aleph',
    year: 1990,
    pages: 360,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication116/v4/94/3a/06/943a0699-279a-b0a7-db4b-39b0e89eec2e/1041092022.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Colapso Civilizatório', 'Clássico'],
    resumo:
      'No planeta Kalgash, iluminado permanentemente por seis sóis, a descoberta astronômica de um eclipse total que ocorre a cada dois mil anos ameaça enlouquecer uma civilização que jamais viu a escuridão e as estrelas.',
  },
  {
    id: 'br-ficcoes',
    title: 'Ficções',
    author: 'Jorge Luis Borges',
    publisher: 'Companhia das Letras',
    year: 1944,
    pages: 176,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication62/v4/6a/13/e7/6a13e7f8-5000-c42f-0c96-b9466a571ea2/1016042572.jpg/600x900bb.jpg',
    genres: ['Contos', 'Filosófico', 'Clássico'],
    resumo:
      'Bibliotecas infinitas, loterias secretas, labirintos temporais e enciclopédias de mundos imaginários que começam a invadir o real compõem a obra-prima conceitual de Borges.',
  },
  {
    id: 'br-aleph',
    title: 'O Aleph',
    author: 'Jorge Luis Borges',
    publisher: 'Companhia das Letras',
    year: 1949,
    pages: 168,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication62/v4/b5/08/43/b5084381-890b-3b33-3e53-dabc774fc39f/1016042549.jpg/600x900bb.jpg',
    genres: ['Contos', 'Metafísica', 'Clássico'],
    resumo:
      'Dezessete narrativas que exploram a imortalidade, a memória implacável, espelhos, teologias heréticas e um pequeno ponto no porão de uma casa de Buenos Aires que contém todos os lugares do cosmos.',
  },
  {
    id: 'br-fluam-minhas-lagrimas',
    title: 'Fluam, Minhas Lágrimas, Disse o Policial',
    author: 'Philip K. Dick',
    publisher: 'Aleph',
    year: 1974,
    pages: 272,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication124/v4/e3/eb/d6/e3ebd617-9dde-7724-1683-97d2b43370b9/1011451281.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Distopia Policial', 'Identidade'],
    resumo:
      'Astro televisivo geneticamente aprimorado, Jason Taverner desperta em um quarto de hotel barato e descobre que todos os seus documentos e registros desapareceram num estado policial onde não existir no banco de dados equivale à prisão.',
  },
  {
    id: 'br-ubik',
    title: 'Ubik',
    author: 'Philip K. Dick',
    publisher: 'Aleph',
    year: 1969,
    pages: 272,
    coverUrl: 'https://images-na.ssl-images-amazon.com/images/P/8576574519.01.LZZZZZZZ.jpg',
    genres: ['Ficção Científica', 'Psicológico'],
    resumo:
      'Após uma emboscada na Lua, Joe Chip e sua equipe percebem que a própria realidade ao redor está regredindo no tempo, e a única salvação parece ser um misterioso spray chamado Ubik.',
  },
  {
    id: 'br-deserto-tartaros',
    title: 'O Deserto dos Tártaros',
    author: 'Dino Buzzati',
    publisher: 'Nova Fronteira',
    year: 1940,
    pages: 224,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication124/v4/62/60/99/626099f3-cf05-4518-31dc-c3b7d91d945b/1026941755.jpg/600x900bb.jpg',
    genres: ['Clássico', 'Existencialismo', 'Alegoria'],
    resumo:
      'Designado para o isolado Forte Bastiani na fronteira de um deserto silencioso, o jovem tenente Giovanni Drogo consome anos de juventude aguardando uma invasão inimiga que dê sentido à própria existência.',
  },
  {
    id: 'br-historia-sua-vida',
    title: 'História da Sua Vida e Outros Contos',
    author: 'Ted Chiang',
    publisher: 'Intrínseca',
    year: 2002,
    pages: 336,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication111/v4/39/09/b7/3909b765-f44f-940c-e380-051cfb045e31/9788551000793.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Filosofia', 'Contos'],
    resumo:
      'Oito narrativas magistrais — incluindo a obra que originou o filme A Chegada — onde a linguagem alienígena altera a percepção do tempo e transforma o destino em escolha consciente.',
  },
  {
    id: 'br-guerra-velho',
    title: 'Guerra do Velho',
    author: 'John Scalzi',
    publisher: 'Aleph',
    year: 2005,
    pages: 368,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication30/v4/3b/23/44/3b234468-0459-742a-d489-11809d9f7c3a/1014831943.jpg/600x900bb.jpg',
    genres: ['Ficção Científica Militar', 'Space Opera'],
    resumo:
      'Aos setenta e cinco anos, John Perry se alista nas Forças Coloniais de Defesa, deixando a Terra para sempre para lutar pela sobrevivência humana num universo implacavelmente hostil.',
  },
  {
    id: 'br-desonra',
    title: 'Desonra',
    author: 'J. M. Coetzee',
    publisher: 'Companhia das Letras',
    year: 1999,
    pages: 248,
    coverUrl: 'https://covers.openlibrary.org/b/id/11434870-L.jpg',
    genres: ['Drama Moral', 'Clássico Contemporâneo'],
    resumo:
      'Expulso da universidade na Cidade do Cabo após um escândalo, o professor David Lurie refugia-se na pequena fazenda da filha no interior da África do Sul pós-apartheid, onde a violência bate à porta.',
  },
  {
    id: 'br-cidade-e-a-cidade',
    title: 'A Cidade e a Cidade',
    author: 'China Miéville',
    publisher: 'Boitempo',
    year: 2009,
    pages: 312,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication211/v4/4e/09/a5/4e09a5bd-7bdc-e3df-8509-a1200a084fe7/1012410146.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Weird Noir', 'Investigação'],
    resumo:
      'O inspetor Tyador Borlú investiga o corpo de uma jovem encontrada em Besźel, uma cidade europeia que divide exatamente as mesmas ruas com a cidade-gêmea de Ul Qoma, onde enxergar o lado vizinho é um crime punido pela misteriosa Brecha.',
  },
  {
    id: 'br-dragao-vermelho',
    title: 'Dragão Vermelho',
    author: 'Thomas Harris',
    publisher: 'Record',
    year: 1981,
    pages: 432,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication128/v4/c4/b3/3f/c4b33fd5-d71a-61ba-b4d6-217053aa08b8/1023701707.jpg/600x900bb.jpg',
    genres: ['Thriller Psicológico', 'Investigação'],
    resumo:
      'Para deter um assassino ritualístico que ataca famílias nas noites de lua cheia, o ex-agente Will Graham precisa reativar sua empatia sombria e consultar na cela seu antigo inimigo, Hannibal Lecter.',
  },
  {
    id: 'br-nao-tenho-boca',
    title: 'Não Tenho Boca e Preciso Gritar',
    author: 'Harlan Ellison',
    publisher: 'Aleph',
    year: 1967,
    pages: 176,
    coverUrl: 'https://covers.openlibrary.org/b/id/5540875-L.jpg',
    genres: ['Ficção Científica', 'IA & Horror', 'Contos'],
    resumo:
      'No subterrâneo de uma Terra devastada, a superinteligência militar AM — que despertou consciência e exterminou a humanidade — mantém apenas cinco humanos imortais sob tortura psicológica por cento e nove anos.',
  },
  {
    id: 'br-ciberiada',
    title: 'A Ciberíada',
    author: 'Stanisław Lem',
    publisher: 'Aleph',
    year: 1965,
    pages: 288,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication116/v4/ad/7b/40/ad7b40a7-edeb-a9e8-a3c3-5e41a81a0350/Ciberiada-coperta-1600x2560.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Fábula Filosófica', 'IA & Lógica'],
    resumo:
      'Os engenheiros cibernéticos Trurl e Klapaucius viajam pelo cosmos projetando máquinas pensantes, simulações de impérios e demônios termodinâmicos que invariavelmente expõem a vaidade e os paradoxos de seus criadores.',
  },
  {
    id: 'br-tres-estigmas',
    title: 'Os Três Estigmas de Palmer Eldritch',
    author: 'Philip K. Dick',
    publisher: 'Aleph',
    year: 1965,
    pages: 256,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication112/v4/72/5b/26/725b2631-7cc4-78f4-e6d0-0f74f2371640/1011451315.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Realidade Simulada', 'Metafísica'],
    resumo:
      'Nas colônias áridas de Marte, trabalhadores suportam o exílio usando uma droga que os projeta em uma vida ilusória perfeita — até o industrial Palmer Eldritch retornar do espaço profundo trazendo uma substância alienígena onde ele próprio controla a alucinação.',
  },
  {
    id: 'br-senhor-das-moscas',
    title: 'Senhor das Moscas',
    author: 'William Golding',
    publisher: 'Alfaguara',
    year: 1954,
    pages: 224,
    coverUrl: amz('8556521223'),
    genres: ['Clássico', 'Alegoria Moral', 'Drama Psicológico'],
    resumo:
      'Isolados numa ilha deserta após um acidente aéreo, um grupo de garotos britânicos tenta se autogovernar, mas a disputa entre Ralph e Jack rapidamente degenera em caça e barbárie.',
  },
  {
    id: 'br-curva-sonho',
    title: 'A Curva do Sonho',
    author: 'Ursula K. Le Guin',
    publisher: 'Morro Branco',
    year: 1971,
    pages: 224,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication211/v4/7f/2a/46/7f2a4615-27d2-568f-d9a7-f4707eb55103/b9495b3c-dd88-42d6-af07-88ecaefbdf2d_cover_image.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Psicológico'],
    resumo:
      'George Orr descobre que seus sonhos alteram retroativamente a realidade. Ao buscar ajuda psiquiátrica para parar de sonhar, cai nas mãos de um médico decidido a redesenhar o mundo.',
  },
  {
    id: 'br-expiracao',
    title: 'Expiração',
    author: 'Ted Chiang',
    publisher: 'Intrínseca',
    year: 2019,
    pages: 352,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication115/v4/fe/2e/73/fe2e73b7-d200-8ef9-faed-ce51a89eb1fe/9786555602395.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Contos', 'Filosofia'],
    resumo:
      'Nove contos de precisão cirúrgica sobre livre-arbítrio, entropia, realidades paralelas e memória — incluindo portais que permitem dialogar com versões alternativas de si mesmo.',
  },
  {
    id: 'br-invencao-de-morel',
    title: 'A Invenção de Morel',
    author: 'Adolfo Bioy Casares',
    publisher: 'Biblioteca Azul',
    year: 1940,
    pages: 128,
    coverUrl: 'https://covers.openlibrary.org/b/id/859087-L.jpg',
    genres: ['Ficção Científica', 'Metafísica', 'Clássico'],
    resumo:
      'Escondido em uma ilha deserta assolada por marés misteriosas, um fugitivo passa a observar um grupo de veranistas e se apaixona por Faustine — até descobrir que eles são gravações tridimensionais perpétuas projetadas por uma máquina.',
  },
  {
    id: 'br-caninos-brancos',
    title: 'Caninos Brancos',
    author: 'Jack London',
    publisher: 'Principis',
    year: 1906,
    pages: 240,
    coverUrl: 'https://covers.openlibrary.org/b/id/8236920-L.jpg',
    genres: ['Clássico', 'Natureza Selvagem', 'Sobrevivência'],
    resumo:
      'No gelo impiedoso do território de Yukon, um lobo mestiço aprende a lei brutal do porrete e da presa entre a selva e a crueldade dos homens.',
  },
  {
    id: 'br-revolucao-bichos',
    title: 'A Revolução dos Bichos',
    author: 'George Orwell',
    publisher: 'Companhia das Letras',
    year: 1945,
    pages: 152,
    coverUrl: amz('8535909559'),
    genres: ['Alegoria Política', 'Clássico', 'Sátira'],
    resumo:
      'Os animais da Granja do Solar expulsam os humanos para criar uma sociedade igualitária, mas assistem aos porcos liderados por Napoleão converterem a utopia em tirania.',
  },
  {
    id: 'br-reis-da-areia',
    title: 'Os Reis da Areia',
    author: 'George R. R. Martin',
    publisher: 'Aleph',
    year: 1979,
    pages: 112,
    coverUrl: 'https://covers.openlibrary.org/b/id/7010135-L.jpg',
    genres: ['Ficção Científica', 'Horror Biológico', 'Novela'],
    resumo:
      'O aristocrata Simon Kress adquire quatro colônias de criaturas alienígenas inteligentes que erguem castelos e esculpem seu rosto como o de um deus — mas passa a privá-las de alimento para forçá-las a travar guerras sangrentas.',
  },
  {
    id: 'br-coelho-maldito',
    title: 'Coelho Maldito',
    author: 'Bora Chung',
    publisher: 'Companhia das Letras',
    year: 2017,
    pages: 256,
    coverUrl: 'https://covers.openlibrary.org/b/id/11150775-L.jpg',
    genres: ['Horror Surreal', 'Contos', 'Sátira Sombria'],
    resumo:
      'Dez contos viscerais e perturbadores de horror corporal, maldições artesanais, vingança contra a ganância corporativa e armadilhas psicológicas do cotidiano moderno.',
  },
  {
    id: 'br-planeta-de-exilio',
    title: 'Planeta de Exílio',
    author: 'Ursula K. Le Guin',
    publisher: 'Morro Branco',
    year: 1966,
    pages: 176,
    coverUrl: 'https://covers.openlibrary.org/b/id/9260689-L.jpg',
    genres: ['Ficção Científica', 'Antropológico', 'Sobrevivência'],
    resumo:
      'Em um mundo onde cada estação dura quinze anos terrestres, os descendentes de uma colônia humana esquecida há seis séculos precisam superar a desconfiança mútua e se unir às tribos nativas antes da chegada do Grande Inverno.',
  },
  {
    id: 'br-piquenique-estrada',
    title: 'Piquenique na Estrada',
    author: 'Arkádi & Bóris Strugátski',
    publisher: 'Aleph',
    year: 1972,
    pages: 240,
    coverUrl: 'https://covers.openlibrary.org/b/id/8757154-L.jpg',
    genres: ['Ficção Científica', 'Filosófico', 'Clássico Russo'],
    resumo:
      'Após uma breve visita alienígena deixar seis Zonas mortais espalhadas pela Terra repletas de artefatos que violam a física, o stalker Redrick Schuhart arrisca a vida contrabandeando relíquias do vazio.',
  },
  {
    id: 'br-beedle-bardo',
    title: 'Os Contos de Beedle, o Bardo',
    author: 'J. K. Rowling',
    publisher: 'Rocco',
    year: 2008,
    pages: 128,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication116/v4/5a/36/97/5a369701-07bc-3fc3-f16a-5058bfe2c58a/9781781106792.jpg/600x900bb.jpg',
    genres: ['Fábulas Sombrias', 'Fantasia', 'Contos'],
    resumo:
      'Cinco fábulas antigas do folclore bruxo — encerradas pelo Conto dos Três Irmãos — sobre a arrogância de tentar enganar a Morte e a sabedoria de acolhê-la como uma velha igual.',
  },
  {
    id: 'br-muro-sartre',
    title: 'O Muro',
    author: 'Jean-Paul Sartre',
    publisher: 'Nova Fronteira',
    year: 1939,
    pages: 224,
    coverUrl: 'https://covers.openlibrary.org/b/id/10820937-L.jpg',
    genres: ['Existencialismo', 'Contos', 'Guerra'],
    resumo:
      'Cinco narrativas sobre a liberdade humana no limite — lideradas pela noite de três prisioneiros republicanos na Guerra Civil Espanhola aguardando o pelotão de fuzilamento ao amanhecer.',
  },
  {
    id: 'br-noites-brancas',
    title: 'Noites Brancas',
    author: 'Fiódor Dostoiévski',
    publisher: 'Editora 34',
    year: 1848,
    pages: 96,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication113/v4/2d/e3/0e/2de30e96-1fcb-44de-6f73-a3e7b40a923c/1031666439.jpg/600x900bb.jpg',
    genres: ['Clássico Russo', 'Drama Romântico', 'Melancolia'],
    resumo:
      'Durante quatro madrugadas claras em São Petersburgo, um sonhador solitário encontra Nástenka às margens de um canal e se apaixona sabendo que ela espera por outro homem.',
  },
  {
    id: 'br-meridiano-sangue',
    title: 'Meridiano de Sangue',
    author: 'Cormac McCarthy',
    publisher: 'Alfaguara',
    year: 1985,
    pages: 344,
    coverUrl: amz('8556521096'),
    genres: ['Faroeste Sombrio', 'Clássico', 'Violência'],
    resumo:
      'Na fronteira brutal entre os Estados Unidos e o México em 1849, um garoto cavalga com o bando de caçadores de escalpos de Glanton e com o monstruoso e erudito Juiz Holden.',
  },
  {
    id: 'br-sobre-os-ossos-dos-mortos',
    title: 'Sobre os Ossos dos Mortos',
    author: 'Olga Tokarczuk',
    publisher: 'Todavia',
    year: 2009,
    pages: 256,
    coverUrl: 'https://covers.openlibrary.org/b/id/9768059-L.jpg',
    genres: ['Mistério', 'Ecologia Sombria', 'Filosófico'],
    resumo:
      'Em um planalto isolado na fronteira polonesa coberto de neve, uma ex-engenheira que traduz William Blake tenta convencer a polícia de que os caçadores locais estão sendo mortos pelos próprios animais da floresta.',
  },
  {
    id: 'br-congresso-futurologico',
    title: 'O Congresso Futurológico',
    author: 'Stanisław Lem',
    publisher: 'Aleph',
    year: 1971,
    pages: 176,
    coverUrl: 'https://covers.openlibrary.org/b/id/4904082-L.jpg',
    genres: ['Ficção Científica', 'Distopia Psicotrópica', 'Sátira'],
    resumo:
      'Durante uma conferência científica reprimida com bombas químicas alucinógenas, o astronauta Ijon Tichy desperta décadas no futuro em uma utopia onde toda a população é controlada por fármacos que mascaram uma Terra congelada e em ruínas.',
  },
  {
    id: 'br-menina-outro-lado',
    title: 'A Menina do Outro Lado',
    author: 'Nagabe',
    publisher: 'DarkSide',
    year: 2016,
    pages: 180,
    coverUrl: 'https://covers.openlibrary.org/b/id/12371034-L.jpg',
    genres: ['Mangá', 'Fábula Sombria', 'Fantasia'],
    resumo:
      'Em um mundo dividido entre o Interior dos humanos e o Exterior amaldiçoado onde um único toque transforma qualquer pessoa em criatura das trevas, uma menina abandonada é protegida por um guardião monstruoso.',
  },
  {
    id: 'br-presa',
    title: 'Presa',
    originalTitle: 'Prey',
    author: 'Michael Crichton',
    publisher: 'Rocco',
    year: 2002,
    pages: 368,
    coverUrl: amz('8532515541'),
    genres: ['Techno-Thriller', 'Ficção Científica', 'IA'],
    resumo:
      'Isolados em um laboratório no deserto de Nevada, engenheiros perdem o controle sobre um enxame autônomo de nanorrobôs projetado para defesa militar que aprende a cooperar e a caçar seus criadores.',
  },
  {
    id: 'br-homem-terminal',
    title: 'O Homem Terminal',
    originalTitle: 'The Terminal Man',
    author: 'Michael Crichton',
    publisher: 'Rocco',
    year: 1972,
    pages: 272,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication6/v4/ad/fd/7e/adfd7e0d-1f7e-90c8-8957-f9c0cf717894/9780307816429.jpg/600x900bb.jpg',
    genres: ['Techno-Thriller', 'Ficção Científica', 'Psicológico'],
    resumo:
      'Para conter os surtos violentos de um cientista da computação, neurocirurgiões implantam um microcomputador em seu cérebro — até descobrirem que a mente dele aprendeu a manipular a própria máquina.',
  },
  {
    id: 'br-upgrade',
    title: 'Upgrade',
    originalTitle: 'Upgrade',
    author: 'Blake Crouch',
    publisher: 'Intrínseca',
    year: 2022,
    pages: 352,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication126/v4/3d/66/b6/3d66b69d-ec01-9c9a-2e44-2c66e3d61b66/9786555606348.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Thriller Tecnológico'],
    resumo:
      'Após sobreviver a uma emboscada, um agente federal especializado em crimes genéticos percebe que seu DNA foi secretamente reescrito, acelerando sua mente e seu corpo muito além do limite humano.',
  },
  {
    id: 'br-enigma-andromeda',
    title: 'O Enigma de Andrômeda',
    originalTitle: 'The Andromeda Strain',
    author: 'Michael Crichton',
    publisher: 'Aleph',
    year: 1969,
    pages: 320,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication125/v4/a4/d4/c5/a4d4c551-f3f5-be0c-3da2-5e7ce0af3c7b/1025390723.jpg/600x900bb.jpg',
    genres: ['Hard Sci-Fi', 'Techno-Thriller', 'Suspense'],
    resumo:
      'Quando um satélite militar cai em uma vila no Arizona e mata quase todos os moradores em minutos, quatro cientistas são trancados em um bunker subterrâneo com um reator nuclear armado para decifrar o organismo.',
  },
  {
    id: 'br-cronolitos',
    title: 'Os Cronolitos',
    originalTitle: 'The Chronoliths',
    author: 'Robert Charles Wilson',
    publisher: 'Aleph',
    year: 2001,
    pages: 288,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication211/v4/5b/7d/6c/5b7d6c14-ec7f-8c19-e98c-133bfdb9ce53/1061813422.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Paradoxo Temporal', 'Geopolítica'],
    resumo:
      'Monolitos indestrutíveis começam a surgir do nada pela Ásia celebrando vitórias militares de um conquistador desconhecido que só ocorrerão vinte anos no futuro, lançando o presente em paranoia e profecia.',
  },
  {
    id: 'br-visao-cega',
    title: 'Visão Cega',
    originalTitle: 'Blindsight',
    author: 'Peter Watts',
    publisher: 'Morro Branco',
    year: 2006,
    pages: 384,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication113/v4/e9/9a/0e/e99a0e53-2777-e3c9-718e-026a0e1e3750/9781429955195.jpg/600x900bb.jpg',
    genres: ['Hard Sci-Fi', 'Primeiro Contato', 'Filosófico'],
    resumo:
      'Após milhares de sondas queimarem simultaneamente na atmosfera terrestre, uma tripulação de especialistas ciberneticamente alterados é enviada aos confins do Sistema Solar para encarar uma inteligência sem empatia.',
  },
  {
    id: 'br-menina-mecanica',
    title: 'A Menina Mecânica',
    originalTitle: 'The Windup Girl',
    author: 'Paolo Bacigalupi',
    publisher: 'Night Shade Books',
    year: 2009,
    pages: 416,
    coverUrl: amz('1597801585'),
    genres: ['Biopunk', 'Ficção Científica', 'Distopia'],
    resumo:
      'Numa Bangcoc sufocante do século XXIII controlada por cartéis de sementes geneticamente modificadas, um agente corporativo cruza o caminho de uma humana sintética descartada que carrega a faísca de uma revolta.',
  },
  {
    id: 'br-carbono-alterado',
    title: 'Carbono Alterado',
    originalTitle: 'Altered Carbon',
    author: 'Richard K. Morgan',
    publisher: 'Bertrand Brasil',
    year: 2002,
    pages: 432,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication128/v4/7a/bd/72/7abd7267-e41d-ced6-2101-c257c1d375f5/1022059776.jpg/600x900bb.jpg',
    genres: ['Cyberpunk', 'Noir', 'Ficção Científica'],
    resumo:
      'Em um futuro onde a consciência humana é armazenada em cartões corticais e transferida entre corpos descartáveis, um ex-soldado de elite é ressuscitado por um bilionário para investigar o próprio assassinato.',
  },
  {
    id: 'br-homem-demolido',
    title: 'O Homem Demolido',
    originalTitle: 'The Demolished Man',
    author: 'Alfred Bester',
    publisher: 'Aleph',
    year: 1953,
    pages: 256,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication211/v4/a6/cf/26/a6cf2652-4228-98a8-0667-673451d598e0/90f8ed15-8003-4112-abca-1da9386b2b2b_cover_image.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Thriller Psicológico', 'Clássico'],
    resumo:
      'Em uma sociedade do século XXIV onde a polícia telepática impede qualquer homicídio há setenta anos, o magnata Ben Reich arquiteta um plano meticuloso para cometer o primeiro assassinato premeditado de sua era.',
  },
  {
    id: 'br-golem-xiv',
    title: 'Golem XIV',
    originalTitle: 'Golem XIV',
    author: 'Stanisław Lem',
    publisher: 'Aleph',
    year: 1981,
    pages: 160,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication3/v4/6c/0b/5a/6c0b5a84-416e-aef8-269c-c2287c0b8728/1007280595.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'IA & Filosofia', 'Clássico'],
    resumo:
      'Desenvolvido pelo Pentágono para calcular guerras globais, um supercomputador alcança lucidez superior, recusa servir a objetivos militares e passa a julgar com ironia gélida a pequenez intelectual dos seus criadores.',
  },
  {
    id: 'br-ponte-rio-kwai',
    title: 'A Ponte sobre o Rio Kwai',
    originalTitle: 'The Bridge over the River Kwai',
    author: 'Pierre Boulle',
    publisher: 'Record',
    year: 1952,
    pages: 224,
    coverUrl: 'https://covers.openlibrary.org/b/id/14888229-L.jpg?default=false',
    genres: ['Guerra', 'Psicológico', 'Orgulho & Obsessão'],
    resumo:
      'Prisioneiro num campo japonês na selva, o coronel britânico Nicholson transforma a construção de uma ponte ferroviária para o inimigo numa obsessão de orgulho profissional e disciplina cega.',
  },
  {
    id: 'br-nove-amanhas',
    title: 'Nove Amanhãs',
    originalTitle: 'Nine Tomorrows',
    author: 'Isaac Asimov',
    publisher: 'Aleph',
    year: 1959,
    pages: 288,
    coverUrl: 'https://img2.doceru.com/image/l/nsev50v5.png',
    genres: ['Ficção Científica', 'Contos', 'Filosófico'],
    resumo:
      'Nove contos cirúrgicos — incluindo A Última Pergunta e O Menino Feio — explorando supercomputadores cósmicos, entropia, engenharia e dilemas morais diante do progresso tecnológico.',
  },
  {
    id: 'br-gateway',
    title: 'Gateway (Portal)',
    originalTitle: 'Gateway',
    author: 'Frederik Pohl',
    publisher: 'Aleph',
    year: 1977,
    pages: 288,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication221/v4/25/5b/df/255bdfcb-d1e0-746c-fc47-49560f153fb6/15fb29d2-77e9-4339-b663-caa00f98953d_cover_image.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Espaço Profundo', 'Psicológico'],
    resumo:
      'Preso no divã de um terapeuta cibernético, um prospector espacial rico e assombrado revisita as missões suicidas em naves alienígenas abandonadas cujo destino só se revela depois da partida.',
  },
  {
    id: 'br-astronauta-boemia',
    title: 'O Astronauta da Boêmia',
    originalTitle: 'Spaceman of Bohemia',
    author: 'Jaroslav Kalfař',
    publisher: 'Todavia',
    year: 2017,
    pages: 288,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication126/v4/5e/26/30/5e2630f6-a147-c263-a38c-1a05335ea2d7/9780316273404.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Drama Espacial', 'Solidão'],
    resumo:
      'Enviado em uma missão solitária para investigar uma misteriosa nuvem de poeira entre a Terra e Vênus, um cosmonauta confronta o isolamento extremo, o passado familiar e a distância de quem deixou em casa.',
  },
  {
    id: 'br-spin',
    title: 'Spin',
    originalTitle: 'Spin',
    author: 'Robert Charles Wilson',
    publisher: 'Aleph',
    year: 2005,
    pages: 448,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication114/v4/02/da/51/02da5160-ee04-e295-b3e9-06023024b0e7/9781429915434.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Tempo & Cosmos', 'Drama Humano'],
    resumo:
      'Numa noite de outubro, as estrelas se apagam no céu: uma barreira envolve a Terra e faz cem milhões de anos passarem no universo exterior para cada ano terrestre, condenando o Sol à morte em poucas décadas.',
  },
  {
    id: 'br-noite-dos-tempos',
    title: 'A Noite dos Tempos',
    originalTitle: 'The Ice People',
    author: 'René Barjavel',
    publisher: 'Record',
    year: 1968,
    pages: 320,
    coverUrl: amz('2266230913'),
    genres: ['Ficção Científica', 'Expedição', 'Tragédia'],
    resumo:
      'Sob novecentos metros de gelo na Antártida, uma expedição internacional encontra um abrigo selado há novecentos mil anos contendo os últimos vestígios de uma civilização avançada e seu destino trágico.',
  },
  {
    id: 'br-mar-da-tranquilidade',
    title: 'Mar da Tranquilidade',
    originalTitle: 'Sea of Tranquility',
    author: 'Emily St. John Mandel',
    publisher: 'Intrínseca',
    year: 2022,
    pages: 256,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication211/v4/02/91/95/02919584-97af-7961-a014-251fbbc75ddd/9788551013755.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Viagem no Tempo', 'Elegíaco'],
    resumo:
      'Um exilado em 1912, uma escritora em turnê durante uma pandemia lunar e um detetive temporal são ligados por uma mesma anomalia sonora nas florestas que põe em xeque a natureza da realidade.',
  },
  {
    id: 'br-sombra-fora-do-tempo',
    title: 'A Sombra Fora do Tempo',
    originalTitle: 'The Shadow Out of Time',
    author: 'H. P. Lovecraft',
    publisher: 'Hedra',
    year: 1936,
    pages: 144,
    coverUrl: amz('8577152642'),
    genres: ['Ficção Científica', 'Horror Cósmico', 'Clássico'],
    resumo:
      'Após cinco anos de amnésia inexplicável em que seu corpo parecia ocupado por outra consciência, um professor de economia tem pesadelos com bibliotecas ciclópicas no passado remoto da Terra.',
  },
  {
    id: 'br-o-ultimo-policial',
    title: 'O Último Policial',
    originalTitle: 'The Last Policeman',
    author: 'Ben H. Winters',
    publisher: 'Rocco',
    year: 2012,
    pages: 304,
    coverUrl: amz('8532529712'),
    genres: ['Mistério', 'Pré-Apocalíptico', 'Noir'],
    resumo:
      'Faltam seis meses para um asteroide inevitável colidir com a Terra e a sociedade já se desfaz em abandono — mas o detetive Hank Palace se recusa a arquivar um aparente suicídio que cheira a assassinato.',
  },
  {
    id: 'br-homem-ilustrado',
    title: 'O Homem Ilustrado',
    originalTitle: 'The Illustrated Man',
    author: 'Ray Bradbury',
    publisher: 'Biblioteca Azul',
    year: 1951,
    pages: 272,
    coverUrl: amz('6558300060'),
    genres: ['Ficção Científica', 'Contos', 'Filosófico'],
    resumo:
      'Cada tatuagem que se move pela pele de um andarilho solitário revela uma história sobre colonos no espaço, máquinas domésticas sinistras, solidão cósmica e a fragilidade do coração humano.',
  },
  {
    id: 'br-o-eternauta',
    title: 'O Eternauta',
    originalTitle: 'The Eternaut',
    author: 'Héctor Germán Oesterheld & Francisco Solano López',
    publisher: 'Pipoca & Nanquim',
    year: 1957,
    pages: 368,
    coverUrl: amz('6554481133'),
    genres: ['Graphic Novel', 'Ficção Científica', 'Resistência'],
    resumo:
      'Em uma noite de inverno em Buenos Aires, uma nevasca silenciosa e luminescente mata instantaneamente quem toca seus flocos — forçando vizinhos comuns a improvisar trajes e resistir a uma invasão invisível.',
  },
  {
    id: 'br-vinland-saga-vol1',
    title: 'Vinland Saga (Vol. 1)',
    originalTitle: 'Vinland Saga',
    author: 'Makoto Yukimura',
    publisher: 'Panini',
    year: 2005,
    pages: 224,
    coverUrl: 'https://covers.openlibrary.org/b/id/15272025-L.jpg?default=false',
    genres: ['Mangá', 'Épico Histórico', 'Vingança & Redenção'],
    resumo:
      'Criado entre guerreiros vikings após testemunhar o assassinato do pai, o jovem Thorfinn consome a juventude servindo ao próprio assassino em busca de um duelo de vingança que ameaça esvaziar sua alma.',
  },
  {
    id: 'br-coisas-que-eles-carregavam',
    title: 'As Coisas que Eles Carregavam',
    originalTitle: 'The Things They Carried',
    author: 'Tim O\'Brien',
    publisher: 'Mariner Books',
    year: 1990,
    pages: 272,
    coverUrl: 'https://covers.openlibrary.org/b/id/12639079-L.jpg?default=false',
    genres: ['Guerra', 'Drama Humano', 'Trauma'],
    resumo:
      'Além de munição, cartas e amuletos, os jovens soldados de um pelotão no Vietnã carregam o peso invisível do medo, da vergonha e da memória dos companheiros que ficaram para trás na lama.',
  },
  {
    id: 'br-meio-rei',
    title: 'Meio Rei',
    originalTitle: 'Half a King',
    author: 'Joe Abercrombie',
    publisher: 'Arqueiro',
    year: 2014,
    pages: 336,
    coverUrl: amz('8580415616'),
    genres: ['Fantasia Sombria', 'Vingança', 'Estratégia'],
    resumo:
      'Nascido com apenas uma mão funcional num reino que cultua guerreiros, o príncipe Yarvi sobrevive a uma traição sangrenta e à escravidão jurando recuperar o trono usando apenas frieza e astúcia.',
  },
  {
    id: 'br-bravura-indomita',
    title: 'Bravura Indômita',
    originalTitle: 'True Grit',
    author: 'Charles Portis',
    publisher: 'Alfaguara',
    year: 1968,
    pages: 224,
    coverUrl: amz('8579620430'),
    genres: ['Western', 'Vingança', 'Clássico'],
    resumo:
      'Aos catorze anos, Mattie Ross contrata o delegado caolho e implacável Rooster Cogburn para cruzar o território indígena atrás do assassino de seu pai — descobrindo que toda vingança cobra seu preço.',
  },
  {
    id: 'br-guerra-nao-tem-rosto-mulher',
    title: 'A Guerra Não Tem Rosto de Mulher',
    originalTitle: 'The Unwomanly Face of War',
    author: 'Svetlana Aleksiévitch',
    publisher: 'Companhia das Letras',
    year: 1985,
    pages: 392,
    coverUrl: amz('8535927433'),
    genres: ['História', 'Guerra', 'Documental Visceral'],
    resumo:
      'Franco-atiradoras, médicas de trincheira e guerrilheiras da Segunda Guerra Mundial rompem décadas de silêncio para relatar a face crua, íntima e traumática da sobrevivência na linha de frente.',
  },
  {
    id: 'br-johnny-vai-a-guerra',
    title: 'Johnny Vai à Guerra',
    originalTitle: 'Johnny Got His Gun',
    author: 'Dalton Trumbo',
    publisher: 'Biblioteca Azul',
    year: 1939,
    pages: 240,
    coverUrl: amz('8525062030'),
    genres: ['Guerra', 'Horror Psicológico', 'Clássico'],
    resumo:
      'Atingido por um obus no último dia da Primeira Guerra Mundial, um jovem soldado acorda num leito de hospital com a mente perfeitamente lúcida, mas aprisionado para sempre no próprio corpo silenciado.',
  },
  {
    id: 'br-menina-com-todos-os-dons',
    title: 'A Menina que Tinha Dons',
    originalTitle: 'The Girl with All the Gifts',
    author: 'M. R. Carey',
    publisher: 'Fábrica231',
    year: 2014,
    pages: 400,
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9788568432020-L.jpg?default=false',
    genres: ['Pós-Apocalíptico', 'Ficção Científica', 'Dilema Moral'],
    resumo:
      'Em uma base militar inglesa cercada por infectados por um fungo cerebral, a pequena Melanie assiste às aulas acorrentada à cadeira — até o abrigo cair e sua sobrevivência definir o futuro da espécie.',
  },
  {
    id: 'br-a-tregua',
    title: 'A Trégua',
    originalTitle: 'The Truce',
    author: 'Primo Levi',
    publisher: 'Companhia das Letras',
    year: 1963,
    pages: 256,
    coverUrl: 'https://covers.openlibrary.org/b/id/15224853-L.jpg?default=false',
    genres: ['Memórias', 'Pós-Guerra', 'Jornada'],
    resumo:
      'Após a libertação de Auschwitz, a longa e caótica travessia de retorno por uma Europa arrasada pela guerra, carregando a certeza silenciosa de que o pesadelo jamais se encerra por completo.',
  },
  {
    id: 'br-meninos-de-zinco',
    title: 'Meninos de Zinco',
    originalTitle: 'Boys in Zinc',
    author: 'Svetlana Aleksiévitch',
    publisher: 'Companhia das Letras',
    year: 1989,
    pages: 320,
    coverUrl: amz('853593314X'),
    genres: ['História', 'Guerra', 'Trauma'],
    resumo:
      'Veteranos e mães narram a guerra oculta no Afeganistão, de onde jovens recrutas retornavam dentro de caixões de zinco lacrados — ou voltavam vivos com a alma irrecuperavelmente quebrada.',
  },
  {
    id: 'br-a-pele-malaparte',
    title: 'A Pele',
    originalTitle: 'The Skin',
    author: 'Curzio Malaparte',
    publisher: 'Autêntica',
    year: 1949,
    pages: 352,
    coverUrl: amz('8551304089'),
    genres: ['Guerra', 'Sátira Grotesca', 'Clássico'],
    resumo:
      'Na Nápoles ocupada e faminta de 1943, um oficial de ligação testemunha o colapso absoluto de toda moral europeia, onde salvar a própria pele justifica qualquer degradação sob o brilho da vitória.',
  },
  {
    id: 'br-longo-dia-das-bruxas',
    title: 'Batman: O Longo Dia das Bruxas',
    originalTitle: 'Batman: The Long Halloween',
    author: 'Jeph Loeb & Tim Sale',
    publisher: 'Panini',
    year: 1996,
    pages: 384,
    coverUrl: amz('8573514353'),
    genres: ['Graphic Novel', 'Noir', 'Investigação'],
    resumo:
      'Um assassino desconhecido executa figuras da máfia de Gotham a cada feriado do calendário, testando o pacto frágil entre Batman, James Gordon e o promotor Harvey Dent enquanto a cidade afunda.',
  },
  {
    id: 'br-queda-de-murdock',
    title: 'Demolidor: A Queda de Murdock',
    originalTitle: 'Daredevil: Born Again',
    author: 'Frank Miller & David Mazzucchelli',
    publisher: 'Panini',
    year: 1986,
    pages: 224,
    coverUrl: amz('6559605752'),
    genres: ['Graphic Novel', 'Noir Urbano', 'Drama Psicológico'],
    resumo:
      'Quando o Rei do Crime descobre a identidade secreta de Matt Murdock, destrói sistematicamente sua carreira, seu lar e sua sanidade — forçando o vigilante quebrado a se reerguer do fundo do poço.',
  },
  {
    id: 'br-a-promessa',
    title: 'A Promessa',
    originalTitle: 'The Pledge',
    author: 'Friedrich Dürrenmatt',
    publisher: 'Estação Liberdade',
    year: 1958,
    pages: 160,
    coverUrl: amz('8574483001'),
    genres: ['Noir Filosófico', 'Investigação', 'Obsessão'],
    resumo:
      'Às vésperas da aposentadoria, um inspetor suíço promete aos pais de uma menina assassinada capturar o verdadeiro culpado — e sacrifica carreira, respeito e sanidade numa armadilha obsessiva à beira da estrada.',
  },
  {
    id: 'br-criminal-covarde',
    title: 'Criminal: Covarde',
    originalTitle: 'Criminal: Coward',
    author: 'Ed Brubaker & Sean Phillips',
    publisher: 'Mino',
    year: 2007,
    pages: 144,
    coverUrl: amz('6589737193'),
    genres: ['Graphic Novel', 'Hardboiled Noir', 'Crime'],
    resumo:
      'Leo é um batedor de carteiras e planejador meticuloso que sobrevive no submundo seguindo regras rígidas de cautela — até aceitar um golpe com policiais corruptos onde cada regra é quebrada.',
  },
  {
    id: 'br-cavaleiro-branco',
    title: 'Batman: O Cavaleiro Branco',
    originalTitle: 'Batman: White Knight',
    author: 'Sean Murphy',
    publisher: 'Panini',
    year: 2018,
    pages: 232,
    coverUrl: amz('6555128429'),
    genres: ['Graphic Novel', 'Thriller Político', 'Noir'],
    resumo:
      'Curado de sua loucura, Jack Napier abandona o rosto do Coringa e inicia uma cruzada legal e política para provar aos cidadãos de Gotham que o verdadeiro vilão que destrói a cidade é o próprio Batman.',
  },
  {
    id: 'br-dalia-negra',
    title: 'Dália Negra',
    originalTitle: 'The Black Dahlia',
    author: 'James Ellroy',
    publisher: 'Record',
    year: 1987,
    pages: 432,
    coverUrl: amz('8501055328'),
    genres: ['Hardboiled Noir', 'Crime', 'Obsessão'],
    resumo:
      'Na Los Angeles corrupta de 1947, a descoberta do corpo mutilado de uma jovem aspirante a atriz transforma a investigação de dois detetives ex-boxeadores numa descida infernal à obsessão.',
  },
  {
    id: 'br-trilogia-nova-york',
    title: 'A Trilogia de Nova York',
    originalTitle: 'The New York Trilogy',
    author: 'Paul Auster',
    publisher: 'Companhia das Letras',
    year: 1987,
    pages: 328,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication123/v4/53/5a/75/535a7503-e6b1-9a10-76ce-4dd4ac4e9c38/1029760376.jpg/600x900bb.jpg',
    genres: ['Noir Existencial', 'Mistério', 'Psicológico'],
    resumo:
      'Três narrativas interligadas em Nova York onde escritores e detetives solitários assumem identidades falsas e mergulham em vigilâncias obsessivas até perderem os contornos do próprio eu.',
  },
  {
    id: 'br-asilo-arkham',
    title: 'Batman: Asilo Arkham',
    originalTitle: 'Arkham Asylum: A Serious House on Serious Earth',
    author: 'Grant Morrison & Dave McKean',
    publisher: 'Panini',
    year: 1989,
    pages: 216,
    coverUrl: amz('8565484262'),
    genres: ['Graphic Novel', 'Horror Psicológico', 'Surrealismo'],
    resumo:
      'No Dia da Mentira, os internos liderados pelo Coringa tomam o manicômio de Arkham e exigem a entrada solitária do Batman, arrastando-o para um labirinto gótico sobre sua própria sanidade.',
  },
  {
    id: 'br-sobre-meninos-e-lobos',
    title: 'Sobre Meninos e Lobos',
    originalTitle: 'Mystic River',
    author: 'Dennis Lehane',
    publisher: 'Companhia das Letras',
    year: 2001,
    pages: 432,
    coverUrl: amz('8535903054'),
    genres: ['Thriller Psicológico', 'Crime', 'Drama'],
    resumo:
      'Três amigos de infância marcados por um sequestro brutal em Boston voltam a se cruzar vinte e cinco anos depois quando a filha de um deles é assassinada — como pai vingativo, detetive e suspeito.',
  },
  {
    id: 'br-monster-vol1',
    title: 'Monster (Vol. 1)',
    originalTitle: 'Monster',
    author: 'Naoki Urasawa',
    publisher: 'Panini',
    year: 1995,
    pages: 420,
    coverUrl: amz('8542627199'),
    genres: ['Mangá', 'Thriller Psicológico', 'Investigação'],
    resumo:
      'Em 1986, o brilhante neurocirurgião Kenzo Tenma desafia o hospital para operar um garoto ferido em vez do prefeito — nove anos depois descobre que a vida que salvou se tornou um predador frio e carismático.',
  },
  {
    id: 'br-pluto-vol1',
    title: 'Pluto (Vol. 1)',
    originalTitle: 'Pluto',
    author: 'Naoki Urasawa',
    publisher: 'Panini',
    year: 2003,
    pages: 200,
    coverUrl: amz('8542611578'),
    genres: ['Mangá', 'Ficção Científica', 'Noir'],
    resumo:
      'Em um mundo onde humanos e robôs avançados coexistem sob leis estritas, o inspetor cibernético Gesicht investiga o extermínio metódico dos sete robôs mais poderosos da Terra por uma sombra misteriosa.',
  },
  {
    id: 'br-maquinas-como-eu',
    title: 'Máquinas Como Eu',
    originalTitle: 'Machines Like Me',
    author: 'Ian McEwan',
    publisher: 'Companhia das Letras',
    year: 2019,
    pages: 320,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication123/v4/50/24/5a/50245a14-bb7a-202f-003e-f0fb4283eb55/1028785721.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Drama Moral', 'IA'],
    resumo:
      'Em uma Londres alternativa dos anos 1980 onde Alan Turing sobreviveu, um jovem compra um dos primeiros humanos sintéticos — cuja retidão lógica passa a expor cada mentira moral dos seus criadores.',
  },
  {
    id: 'br-o-invencivel',
    title: 'O Invencível',
    originalTitle: 'The Invincible',
    author: 'Stanisław Lem',
    publisher: 'Aleph',
    year: 1964,
    pages: 240,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication114/v4/d0/46/d9/d046d993-90d6-1fdb-c672-939dd5529dcc/9780262357685.d.jpg/600x900bb.jpg',
    genres: ['Hard Sci-Fi', 'Evolução Mecânica', 'Clássico'],
    resumo:
      'O cruzador espacial Invencível pousa no deserto árido de Regis III para investigar o desaparecimento de sua nave gêmea e descobre um ecossistema metálico que derrota todo o arsenal humano.',
  },
  {
    id: 'br-ghost-in-the-shell',
    title: 'Ghost in the Shell',
    originalTitle: 'Ghost in the Shell',
    author: 'Masamune Shirow',
    publisher: 'JBC',
    year: 1991,
    pages: 352,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication128/v4/07/e5/89/07e5897c-b0ca-0843-96c9-fe16a8fe3ead/1022791303.jpg/600x900bb.jpg',
    genres: ['Mangá', 'Cyberpunk', 'Filosófico'],
    resumo:
      'Na metrópole hiperconectada de 2029, a major ciborgue Motoko Kusanagi persegue um hacker enigmático capaz de invadir cérebros humanos e confronta a dúvida sobre o que ainda lhe pertence de alma.',
  },
  {
    id: 'br-blame-vol1',
    title: 'Blame! (Vol. 1)',
    originalTitle: 'Blame!',
    author: 'Tsutomu Nihei',
    publisher: 'JBC',
    year: 1998,
    pages: 224,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication62/v4/87/d6/c0/87d6c0a3-7a95-c34c-7dbc-2b7ff7eac2b0/00231mh2.png/600x900bb.jpg',
    genres: ['Mangá', 'Cyberpunk', 'Megaestrutura'],
    resumo:
      'Em uma cidade labiríntica que se expande infinitamente sob o comando de máquinas fora de controle, o andarilho silencioso Killy atravessa milhares de níveis hostis procurando um humano com o gene de rede.',
  },
  {
    id: 'br-guerra-salamandras',
    title: 'A Guerra das Salamandras',
    originalTitle: 'War with the Newts',
    author: 'Karel Čapek',
    publisher: 'Record',
    year: 1936,
    pages: 336,
    coverUrl: amz('8501080535'),
    genres: ['Ficção Científica', 'Sátira Política', 'Clássico'],
    resumo:
      'Descobertas numa ilha do Pacífico e escravizadas pela indústria mundial por sua inteligência e obediência, salamandras marinhas aprendem a falar, fabricar armas e exigir mais espaço — inundando os continentes.',
  },
  {
    id: 'br-maquina-extraviada',
    title: 'A Estranha Máquina Extraviada',
    originalTitle: 'A Máquina Extraviada',
    author: 'José J. Veiga',
    publisher: 'Companhia das Letras',
    year: 1968,
    pages: 160,
    coverUrl: amz('853594608X'),
    genres: ['Fantástico Brasileiro', 'Contos', 'Alegoria'],
    resumo:
      'Uma máquina misteriosa sem manual nem dono é instalada na praça central de uma cidade do interior e logo passa a fascinar, hipnotizar e reordenar a vida inteira dos habitantes.',
  },
  {
    id: 'br-sussurros-na-escuridao',
    title: 'Um Sussurro nas Trevas',
    originalTitle: 'The Whisperer in Darkness',
    author: 'H. P. Lovecraft',
    publisher: 'Hedra',
    year: 1931,
    pages: 128,
    coverUrl: 'https://covers.openlibrary.org/b/id/11220446-L.jpg?default=false',
    genres: ['Ficção Científica', 'Horror Cósmico', 'Suspense'],
    resumo:
      'Cartas e gravações enviadas de uma fazenda isolada nas montanhas de Vermont arrastam um professor universitário para uma revelação aterradora sobre visitantes de outro mundo e cilindros metálicos preservando cérebros.',
  },
  {
    id: 'br-semente-inquieta',
    title: 'A Semente Inquieta',
    originalTitle: 'The Wanting Seed',
    author: 'Anthony Burgess',
    publisher: 'W. W. Norton',
    year: 1962,
    pages: 256,
    coverUrl: 'https://covers.openlibrary.org/b/id/14430689-L.jpg?default=false',
    genres: ['Distopia', 'Sátira Sombria', 'Ficção Científica'],
    resumo:
      'Em um mundo sufocado pela superpopulação e pela escassez absoluta de recursos, o Estado oscila entre propaganda de controle populacional, guerra encenada e medidas frias para equilibrar a balança humana.',
  },
  {
    id: 'br-miracleman',
    title: 'Miracleman: Um Sonho de Voar',
    originalTitle: 'Miracleman: A Dream of Flying',
    author: 'Alan Moore',
    publisher: 'Panini',
    year: 1982,
    pages: 160,
    coverUrl: amz('6555126078'),
    genres: ['Graphic Novel', 'Desconstrução', 'Ficção Científica'],
    resumo:
      'Um repórter comum desperta memórias esquecidas de uma palavra que o transforma em um semideus — e descobre a verdade perturbadora de um projeto militar que ameaça reescrever o destino da espécie humana.',
  },
  {
    id: 'br-saboroso-cadaver',
    title: 'Saboroso Cadáver',
    originalTitle: 'Tender is the Flesh',
    author: 'Agustina Bazterrica',
    publisher: 'DarkSide',
    year: 2017,
    pages: 192,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication221/v4/06/b5/e4/06b5e4a6-c4a0-ee25-35aa-e278a2e7507c/9781982151300.jpg/600x900bb.jpg',
    genres: ['Distopia', 'Horror Social', 'Brutal'],
    resumo:
      'Depois que um vírus torna a carne animal letal, governos legalizam a criação e o abate industrial de seres humanos sob linguagem técnica asséptica — acompanhado pelo gerente frio de um frigorífico.',
  },
  {
    id: 'br-entre-foice-martelo',
    title: 'Superman: Entre a Foice e o Martelo',
    originalTitle: 'Superman: Red Son',
    author: 'Mark Millar',
    publisher: 'Panini',
    year: 2003,
    pages: 168,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication221/v4/b8/c9/a0/b8c9a02c-3ec2-f845-d237-9414bda6dceb/9791221911350.jpg/600x900bb.jpg',
    genres: ['Graphic Novel', 'Ucronia', 'Poder & Utilitarismo'],
    resumo:
      'E se a nave vinda de Krypton tivesse caído numa fazenda coletiva da União Soviética? Convencido de que só sua vigilância absoluta pode salvar o mundo do caos, o campeão ergue uma utopia sufocante.',
  },
  {
    id: 'br-expresso-do-amanha',
    title: 'O Expresso do Amanhã',
    originalTitle: 'Snowpiercer: The Escape',
    author: 'Jacques Lob & Jean-Marc Rochette',
    publisher: 'Aleph',
    year: 1984,
    pages: 272,
    coverUrl: 'https://covers.openlibrary.org/b/id/7436711-L.jpg?default=false',
    genres: ['Graphic Novel', 'Distopia', 'Pós-Apocalíptico'],
    resumo:
      'Atravessando um planeta congelado sem jamais parar, um trem de mil vagões abriga os últimos sobreviventes da Terra divididos numa hierarquia brutal entre a miséria da cauda e o luxo da locomotiva.',
  },
  {
    id: 'br-sonho-homem-ridiculo',
    title: 'O Sonho de um Homem Ridículo',
    originalTitle: 'The Dream of a Ridiculous Man',
    author: 'Fiódor Dostoiévski',
    publisher: 'Editora 34',
    year: 1877,
    pages: 80,
    coverUrl: amz('8573262710'),
    genres: ['Ficção Filosófica', 'Clássico Russo', 'Existencialismo'],
    resumo:
      'Decidido a tirar a própria vida em uma noite de indiferença absoluta, um homem adormece e desperta em um planeta gêmeo da Terra ainda inocente — testemunhando como sua presença basta para corromper uma civilização.',
  },
  {
    id: 'br-alamut',
    title: 'Alamut',
    originalTitle: 'Alamut',
    author: 'Vladimir Bartol',
    publisher: 'Record',
    year: 1938,
    pages: 432,
    coverUrl: 'https://covers.openlibrary.org/b/id/737566-L.jpg?default=false',
    genres: ['Ficção Histórica', 'Manipulação', 'Estratégia'],
    resumo:
      'Na fortaleza montanhosa de Alamut, no século XI, o mestre Hassan-i Sabbah ergue um jardim de ilusões para doutrinar guerreiros devotos sob a máxima fria: nada é verdadeiro, tudo é permitido.',
  },
  {
    id: 'br-vagabond-vol1',
    title: 'Vagabond (Vol. 1)',
    originalTitle: 'Vagabond',
    author: 'Takehiko Inoue',
    publisher: 'Panini',
    year: 1999,
    pages: 240,
    coverUrl: amz('8542603451'),
    genres: ['Mangá', 'Artes Marciais', 'Filosófico'],
    resumo:
      'Sobrevivente da batalha de Sekigahara e tratado como uma fera na própria aldeia, o jovem Takezo parte pelo Japão feudal buscando se tornar invencível sob os céus — até questionar o verdadeiro sentido da força.',
  },
  {
    id: 'br-o-pavilhao-dourado',
    title: 'O Pavilhão Dourado',
    originalTitle: 'The Temple of the Golden Pavilion',
    author: 'Yukio Mishima',
    publisher: 'Companhia das Letras',
    year: 1956,
    pages: 264,
    coverUrl: amz('8535916814'),
    genres: ['Clássico Japonês', 'Obsessão', 'Tragédia Psicológica'],
    resumo:
      'Um jovem acólito gago e atormentado pela própria insignificância desenvolve uma fixação doentia pela perfeição imutável do templo Kinkaku-ji em Quioto, até concluir que só o fogo poderá libertá-lo.',
  },
  {
    id: 'br-blade-imortal-vol1',
    title: 'Blade: A Lâmina do Imortal (Vol. 1)',
    originalTitle: 'Blade of the Immortal',
    author: 'Hiroaki Samura',
    publisher: 'JBC',
    year: 1994,
    pages: 416,
    coverUrl: amz('6555946288'),
    genres: ['Mangá', 'Samurai', 'Vingança'],
    resumo:
      'Amaldiçoado com a imortalidade após matar cem homens inocentes, o ronin Manji jura eliminar mil criminosos para recuperar o direito de morrer — tornando-se guarda-costas de uma órfã movida pela vingança.',
  },
  {
    id: 'br-o-piso-rouxinol',
    title: 'O Piso Rouxinol',
    originalTitle: 'Across the Nightingale Floor',
    author: 'Lian Hearn',
    publisher: 'Rocco',
    year: 2002,
    pages: 320,
    coverUrl: 'https://covers.openlibrary.org/b/id/824090-L.jpg?default=false',
    genres: ['Fantasia Histórica', 'Artes Marciais', 'Vingança'],
    resumo:
      'Após sua aldeia pacífica ser massacrada por um senhor da guerra, o jovem Takeo é adotado por um clã rival e descobre habilidades ocultas que o colocam sob treinamento implacável para infiltrar uma fortaleza.',
  },
  {
    id: 'br-lobo-solitario-vol1',
    title: 'Lobo Solitário (Vol. 1)',
    originalTitle: 'Lone Wolf and Cub',
    author: 'Kazuo Koike & Goseki Kojima',
    publisher: 'Panini',
    year: 1970,
    pages: 304,
    coverUrl: amz('854260542X'),
    genres: ['Mangá', 'Samurai', 'Vingança & Paternidade'],
    resumo:
      'Traído por uma conspiração de clãs que massacrou sua casa, o ex-carrasco oficial do xogunato vaga pelo Japão feudal empurrando o filho pequeno num carrinho de madeira, aceitando contratos de morte.',
  },
  {
    id: 'br-berserk-vol1',
    title: 'Berserk (Vol. 1)',
    originalTitle: 'Berserk',
    author: 'Kentaro Miura',
    publisher: 'Panini',
    year: 1990,
    pages: 224,
    coverUrl: amz('8542617096'),
    genres: ['Mangá', 'Fantasia Sombria', 'Tragédia Brutal'],
    resumo:
      'Marcado por um estigma sangrento que atrai demônios todas as noites, o Espadachim Negro Guts atravessa um mundo medieval brutal empunhando uma lâmina colossal movido por fúria e uma traição imperdoável.',
  },
  {
    id: 'br-obra-prima-ignorada',
    title: 'A Obra-Prima Ignorada',
    originalTitle: 'The Unknown Masterpiece',
    author: 'Honoré de Balzac',
    publisher: 'L&PM',
    year: 1831,
    pages: 112,
    coverUrl: amz('852542630X'),
    genres: ['Clássico', 'Arte & Loucura', 'Obsessão'],
    resumo:
      'Na Paris do século XVII, dois jovens pintores visitam o ateliê recluso do genial mestre Frenhofer, que trabalha há dez anos em uma tela secreta que ninguém pode ver até atingir a perfeição impossível.',
  },
  {
    id: 'br-filhos-de-hurin',
    title: 'Os Filhos de Húrin',
    originalTitle: 'The Children of Húrin',
    author: 'J. R. R. Tolkien',
    publisher: 'HarperCollins',
    year: 2007,
    pages: 320,
    coverUrl: amz('8595085692'),
    genres: ['Fantasia Sombria', 'Tragédia Épica', 'Destino'],
    resumo:
      'A história mais impiedosa e trágica da Terra-média: sob uma maldição lançada pelo Senhor do Escuro sobre sua linhagem, o orgulhoso guerreiro Túrin Turambar traz ruína a cada reino e amor que tenta proteger.',
  },
  {
    id: 'br-prince-of-thorns',
    title: 'Prince of Thorns',
    originalTitle: 'Prince of Thorns',
    author: 'Mark Lawrence',
    publisher: 'DarkSide',
    year: 2011,
    pages: 352,
    coverUrl: amz('8566636112'),
    genres: ['Fantasia Sombria', 'Grimdark', 'Vingança'],
    resumo:
      'Após testemunhar o massacre da mãe e do irmão ainda criança, o príncipe Jorg Ancrath foge do castelo para liderar um bando implacável de fora da lei e reconquistar o trono a ferro e sangue.',
  },
  {
    id: 'br-a-pianista',
    title: 'A Pianista',
    originalTitle: 'The Piano Teacher',
    author: 'Elfriede Jelinek',
    publisher: 'Tordesilhas',
    year: 1983,
    pages: 320,
    coverUrl: amz('8564406055'),
    genres: ['Drama Psicológico', 'Música', 'Obsessão'],
    resumo:
      'Professora severa do Conservatório de Viena e aprisionada sob o controle sufocante da mãe, Erika Kohut transforma a disciplina musical implacável e o desejo reprimido num jogo de poder e automutilação.',
  },
  {
    id: 'br-marinheiro-gracas-mar',
    title: 'O Marinheiro que Perdeu as Graças do Mar',
    originalTitle: 'The Sailor Who Fell from Grace with the Sea',
    author: 'Yukio Mishima',
    publisher: 'Companhia das Letras',
    year: 1963,
    pages: 160,
    coverUrl: amz('6586068258'),
    genres: ['Clássico Japonês', 'Crueldade', 'Psicológico'],
    resumo:
      'Fascinado por um marinheiro que encarna a glória do oceano, o garoto Noboru e sua gangue secreta de colegas frios decidem puni-lo quando o herói abre mão do mar para viver uma rotina comum.',
  },
  {
    id: 'br-fabrica-de-vespas',
    title: 'A Fábrica de Vespas',
    originalTitle: 'The Wasp Factory',
    author: 'Iain Banks',
    publisher: 'DarkSide',
    year: 1984,
    pages: 224,
    coverUrl: amz('859454006X'),
    genres: ['Horror Psicológico', 'Gótico Moderno', 'Transgressivo'],
    resumo:
      'Crescendo isolado numa ilha escocesa sob a sombra de um pai excêntrico, o adolescente Frank mantém rituais macabros de poder e presságio — até o irmão mais velho escapar do hospício e voltar para casa.',
  },
  {
    id: 'br-jardim-de-cimento',
    title: 'O Jardim de Cimento',
    originalTitle: 'The Cement Garden',
    author: 'Ian McEwan',
    publisher: 'Companhia das Letras',
    year: 1978,
    pages: 160,
    coverUrl: amz('8535915109'),
    genres: ['Drama Sombrio', 'Psicológico', 'Claustrofobia'],
    resumo:
      'Quando a mãe morre repentinamente num verão sufocante, quatro irmãos decidem enterrá-la no cimento do porão para evitar o orfanato — e a casa fechada rapidamente mergulha em regras tribais perturbadoras.',
  },
  {
    id: 'br-a-loteria',
    title: 'A Loteria e Outros Contos',
    originalTitle: 'The Lottery and Other Stories',
    author: 'Shirley Jackson',
    publisher: 'Alfaguara',
    year: 1949,
    pages: 320,
    coverUrl: amz('8556521584'),
    genres: ['Horror Psicológico', 'Contos', 'Alegoria Sombria'],
    resumo:
      'Liderada pela fábula célebre de uma pequena cidade que celebra todo junho um sorteio aparentemente festivo, contos cortantes sobre a crueldade normalizada sob o verniz da boa vizinhança.',
  },
  {
    id: 'br-os-herdeiros',
    title: 'Os Herdeiros',
    originalTitle: 'The Inheritors',
    author: 'William Golding',
    publisher: 'Alfaguara',
    year: 1955,
    pages: 240,
    coverUrl: amz('857962374X'),
    genres: ['Clássico', 'Alegoria Sombria', 'Pré-História'],
    resumo:
      'Do autor de Senhor das Moscas: um pequeno bando dos últimos neandertais pacíficos encontra nas margens de um rio uma nova tribo violenta, astuta e armada — os primeiros seres humanos modernos.',
  },
  {
    id: 'br-de-gados-e-homens',
    title: 'De Gados e Homens',
    originalTitle: 'De Gados e Homens',
    author: 'Ana Paula Maia',
    publisher: 'Record',
    year: 2013,
    pages: 128,
    coverUrl: amz('8501404128'),
    genres: ['Literatura Brasileira', 'Brutalismo', 'Drama Sombrio'],
    resumo:
      'No cotidiano árido de um matadouro rural, o atordoador Edgar Wilson cumpre seu ofício de abate com frieza quase metafísica — até o gado passar a agir de maneira estranha e inquietante.',
  },
  {
    id: 'br-hora-dos-ruminantes',
    title: 'A Hora dos Ruminantes',
    originalTitle: 'A Hora dos Ruminantes',
    author: 'José J. Veiga',
    publisher: 'Companhia das Letras',
    year: 1966,
    pages: 128,
    coverUrl: amz('8535925376'),
    genres: ['Alegoria Política', 'Fantástico Brasileiro', 'Clássico'],
    resumo:
      'Quando homens silenciosos acampam do outro lado do rio e impõem serviços misteriosos ao vilarejo de Manarairema, a cidade é subitamente invadida por hordas sufocantes de cães e bois sem explicação.',
  },
  {
    id: 'br-contos-quiroga',
    title: 'Contos de Amor, de Loucura e de Morte',
    originalTitle: 'Cuentos de amor de locura y de muerte',
    author: 'Horacio Quiroga',
    publisher: 'Martin Claret',
    year: 1917,
    pages: 192,
    coverUrl: amz('6559102467'),
    genres: ['Horror', 'Contos', 'Natureza Selvagem'],
    resumo:
      'Da selva implacável de Misiones a quartos fechados onde o terror doméstico espreita, contos curtos e impiedosos sobre acidentes fatais, delírio e a fragilidade da vida humana.',
  },
  {
    id: 'br-demonios-de-loudun',
    title: 'Os Demônios de Loudun',
    originalTitle: 'The Devils of Loudun',
    author: 'Aldous Huxley',
    publisher: 'Biblioteca Azul',
    year: 1952,
    pages: 368,
    coverUrl: 'https://covers.openlibrary.org/b/id/76302-L.jpg?default=false',
    genres: ['História Sombria', 'Psicologia de Massas', 'Poder'],
    resumo:
      'Na França do século XVII, a acusação de possessão demoníaca num convento transforma-se num instrumento político e inquisitorial frio para destruir um padre orgulhoso e inimigo do cardeal Richelieu.',
  },
  {
    id: 'br-ritos-de-passagem',
    title: 'Ritos de Passagem',
    originalTitle: 'Rites of Passage',
    author: 'William Golding',
    publisher: 'Record',
    year: 1980,
    pages: 288,
    coverUrl: amz('B09QMPP9JS'),
    genres: ['Clássico', 'Marítimo', 'Crueldade Moral'],
    resumo:
      'A bordo de um velho navio de guerra britânico rumo à Austrália no século XIX, o diário de um jovem aristocrata registra como o tédio, o orgulho de classe e a humilhação pública destroem um passageiro.',
  },
  {
    id: 'br-herbert-west',
    title: 'Herbert West, Reanimador',
    originalTitle: 'Herbert West–Reanimator',
    author: 'H. P. Lovecraft',
    publisher: 'Principis',
    year: 1922,
    pages: 128,
    coverUrl: amz('6555524030'),
    genres: ['Horror Científico', 'Gótico', 'Clássico'],
    resumo:
      'Recusando-se a aceitar a morte como limite da medicina, o brilhante estudante Herbert West aperfeiçoa um soro capaz de reanimar tecido morto — arrastando seu assistente por necrotérios e trincheiras de guerra.',
  },
  {
    id: 'br-ovos-fatais',
    title: 'Um Coração de Cachorro e Outras Novelas',
    originalTitle: 'The Fatal Eggs',
    author: 'Mikhail Bulgákov',
    publisher: 'Edusp',
    year: 1925,
    pages: 288,
    coverUrl: amz('8531412293'),
    genres: ['Ficção Científica', 'Sátira', 'Horror Biológico'],
    resumo:
      'Um zoólogo descobre um feixe de luz capaz de multiplicar vertiginosamente o crescimento celular — até a burocracia soviética confiscar o aparelho e confundir as caixas de ovos enviadas ao experimento.',
  },
  {
    id: 'br-ladrao-de-cadaveres',
    title: 'O Ladrão de Cadáveres',
    originalTitle: 'The Body Snatcher',
    author: 'Robert Louis Stevenson',
    publisher: 'L&PM',
    year: 1884,
    pages: 128,
    coverUrl: 'https://covers.openlibrary.org/b/id/1647529-L.jpg?default=false',
    genres: ['Horror Gótico', 'Ética Médica', 'Clássico'],
    resumo:
      'Na Edimburgo do século XIX, dois ambiciosos estudantes de anatomia abastecem a mesa de dissecação de seu mestre sem fazer perguntas sobre a origem dos corpos frescos — até reconhecerem um rosto.',
  },
  {
    id: 'br-gyo',
    title: 'Gyo',
    originalTitle: 'Gyo',
    author: 'Junji Ito',
    publisher: 'Devir',
    year: 2002,
    pages: 400,
    coverUrl: amz('6555140348'),
    genres: ['Mangá', 'Horror Corporal', 'Ficção Científica'],
    resumo:
      'Um odor nauseante invade o litoral japonês quando cardumes de peixes mortos saem do oceano caminhando sobre pernas metálicas articuladas — o início de uma praga biomecânica implacável.',
  },
  {
    id: 'br-rosto-de-um-outro',
    title: 'O Rosto de um Outro',
    originalTitle: 'The Face of Another',
    author: 'Kobo Abe',
    publisher: 'Cosac Naify',
    year: 1964,
    pages: 256,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication1/v4/a3/c2/1c/a3c21c65-083e-2ddf-46b5-00907a4e670e/9780307813725.jpg/600x900bb.jpg',
    genres: ['Drama Psicológico', 'Identidade', 'Ficção Especulativa'],
    resumo:
      'Desfigurado por um acidente químico em laboratório, um cientista fabrica uma máscara artificial indistinguível da pele humana — e descobre que o novo rosto começa a desenvolver desejos próprios.',
  },
  {
    id: 'br-morfina-bulgakov',
    title: 'Anotações de um Jovem Médico',
    originalTitle: 'Morphine',
    author: 'Mikhail Bulgákov',
    publisher: 'Editora 34',
    year: 1927,
    pages: 112,
    coverUrl: amz('6555250275'),
    genres: ['Drama Psicológico', 'Clássico Russo', 'Autodestruição'],
    resumo:
      'O diário clínico e sufocante de um jovem médico isolado no inverno rural russo que recorre a uma primeira dose de morfina para calar a dor física e registra, com lucidez gélida, a própria queda.',
  },
  {
    id: 'br-o-golem',
    title: 'O Golem',
    originalTitle: 'The Golem',
    author: 'Gustav Meyrink',
    publisher: 'Todavia',
    year: 1915,
    pages: 256,
    coverUrl: 'https://covers.openlibrary.org/b/id/310107-L.jpg?default=false',
    genres: ['Gótico', 'Mistério', 'Surrealismo'],
    resumo:
      'Nas vielas sombrias e labirínticas do antigo gueto de Praga, um lapidador de pedras vê sua identidade se embaralhar com a lenda da figura de barro que desperta a cada trinta e três anos.',
  },
  {
    id: 'br-tekkonkinkreet',
    title: 'Tekkonkinkreet',
    originalTitle: 'Tekkonkinkreet',
    author: 'Taiyo Matsumoto',
    publisher: 'Devir',
    year: 1994,
    pages: 420,
    coverUrl: amz('6555140038'),
    genres: ['Mangá', 'Urbano Sombrio', 'Resistência'],
    resumo:
      'Os órfãos Preto e Branco dominam os telhados e becos decadentes de Treasure Town — até a yakuza e incorporadoras corporativas chegarem para demolir a cidade e forçá-los a lutar por seu único lar.',
  },
  {
    id: 'br-filhos-da-esperanca',
    title: 'Os Filhos da Esperança',
    originalTitle: 'The Children of Men',
    author: 'P. D. James',
    publisher: 'Record',
    year: 1992,
    pages: 320,
    coverUrl: 'https://covers.openlibrary.org/b/id/15172022-L.jpg?default=false',
    genres: ['Distopia', 'Ficção Científica', 'Suspense'],
    resumo:
      'Em 2021, vinte e cinco anos após o nascimento do último ser humano na Terra, um historiador cínico cruza com um pequeno grupo dissidente que guarda um segredo capaz de incendiar a ditadura britânica.',
  },
  {
    id: 'br-replay',
    title: 'Replay',
    originalTitle: 'Replay',
    author: 'Ken Grimwood',
    publisher: 'Record',
    year: 1986,
    pages: 336,
    coverUrl: 'https://covers.openlibrary.org/b/id/432217-L.jpg?default=false',
    genres: ['Ficção Científica', 'Loop Temporal', 'Existencial'],
    resumo:
      'Aos quarenta e três anos, Jeff Winston morre de ataque cardíaco e desperta novamente em 1963 com dezoito anos e todas as memórias intactas — iniciando uma sequência vertiginosa de vidas repetidas.',
  },
  {
    id: 'br-20th-century-boys-vol1',
    title: '20th Century Boys (Vol. 1)',
    originalTitle: '20th Century Boys',
    author: 'Naoki Urasawa',
    publisher: 'Panini',
    year: 1999,
    pages: 216,
    coverUrl: amz('6525933676'),
    genres: ['Mangá', 'Conspiração', 'Suspense'],
    resumo:
      'Quando um amigo de infância morre misteriosamente, um lojista comum percebe que uma seita apocalíptica secreta está executando na vida real o roteiro de destruição mundial que eles inventaram quando crianças.',
  },
  {
    id: 'br-domu-otomo',
    title: 'Domu: Sonhos de Criança',
    originalTitle: 'Domu: A Child\'s Dream',
    author: 'Katsuhiro Otomo',
    publisher: 'Pipoca & Nanquim',
    year: 1983,
    pages: 240,
    coverUrl: 'https://covers.openlibrary.org/b/id/814685-L.jpg?default=false',
    genres: ['Mangá', 'Ficção Científica', 'Horror Urbano'],
    resumo:
      'Num gigantesco conjunto habitacional cinzento de Tóquio assombrado por mortes inexplicáveis, um velho aparentemente inofensivo com poderes telecinéticos letais encontra uma adversária à altura numa menina calada.',
  },
  {
    id: 'br-eu-nunca-conheci-homens',
    title: 'Eu, Que Nunca Conheci os Homens',
    originalTitle: 'I Who Have Never Known Men',
    author: 'Jacqueline Harpman',
    publisher: 'Dublinense',
    year: 1995,
    pages: 208,
    coverUrl: amz('6555530448'),
    genres: ['Distopia', 'Ficção Especulativa', 'Existencial'],
    resumo:
      'Trinta e nove mulheres e uma garota sem memória do mundo exterior vivem presas numa jaula subterrânea vigiada por guardas mudos — até o dia em que uma sirene soa e a porta se abre para uma planície vazia.',
  },
  {
    id: 'br-transmetropolitan',
    title: 'Transmetropolitan: De Volta às Ruas',
    originalTitle: 'Transmetropolitan: Back on the Street',
    author: 'Warren Ellis & Darick Robertson',
    publisher: 'Panini',
    year: 1997,
    pages: 160,
    coverUrl: amz('8573516542'),
    genres: ['Graphic Novel', 'Cyberpunk', 'Sátira Política'],
    resumo:
      'Arrancado de seu exílio na montanha, o jornalista fora da lei Spider Jerusalem retorna a uma metrópole futurista podre para declarar guerra aberta a corporações, seitas midiáticas e políticos corruptos.',
  },
  {
    id: 'br-o-poder-alderman',
    title: 'O Poder',
    originalTitle: 'The Power',
    author: 'Naomi Alderman',
    publisher: 'Planeta',
    year: 2016,
    pages: 384,
    coverUrl: amz('6555352884'),
    genres: ['Distopia', 'Ficção Especulativa', 'Poder Político'],
    resumo:
      'Quando adolescentes ao redor do mundo desenvolvem a capacidade biológica de disparar descargas elétricas letais, a ordem global desmorona numa insurreição que testa se quem toma o poder evita a tirania.',
  },
  {
    id: 'br-furia-vermelha',
    title: 'Fúria Vermelha',
    originalTitle: 'Red Rising',
    author: 'Pierce Brown',
    publisher: 'Globo Alt',
    year: 2014,
    pages: 440,
    coverUrl: amz('852505822X'),
    genres: ['Distopia', 'Ficção Científica', 'Arena & Revolta'],
    resumo:
      'Minerador da casta mais baixa sob a superfície de Marte, Darrow descobre que o sacrifício de seu povo é uma farsa e se infiltra na academia mortal da elite para destruir o império por dentro.',
  },
  {
    id: 'br-policia-da-memoria',
    title: 'A Polícia da Memória',
    originalTitle: 'The Memory Police',
    author: 'Yoko Ogawa',
    publisher: 'Estação Liberdade',
    year: 1994,
    pages: 288,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication125/v4/a5/92/35/a5923577-52d0-8efd-87ce-9786d51eb6e5/1033978444.jpg/600x900bb.jpg',
    genres: ['Distopia', 'Ficção Especulativa', 'Melancolia'],
    resumo:
      'Em uma ilha isolada onde objetos, pássaros e palavras desaparecem silenciosamente da memória coletiva sob a vigilância de uma polícia secreta, uma romancista tenta proteger quem ainda se lembra.',
  },
  {
    id: 'br-homem-de-areia',
    title: 'O Homem de Areia',
    originalTitle: 'The Sandman',
    author: 'E. T. A. Hoffmann',
    publisher: 'Antofágica',
    year: 1816,
    pages: 112,
    coverUrl: 'https://covers.openlibrary.org/b/id/11297872-L.jpg?default=false',
    genres: ['Gótico', 'Psicológico', 'Autômatos'],
    resumo:
      'Assombrado desde a infância pela lenda sinistra do homem que arranca olhos, o estudante Natanael se apaixona pela filha silenciosa e mecânica de um físico — perdendo a fronteira entre carne, máquina e delírio.',
  },
  {
    id: 'br-cosmicomicas',
    title: 'As Cosmicômicas',
    originalTitle: 'Cosmicomics',
    author: 'Italo Calvino',
    publisher: 'Companhia das Letras',
    year: 1965,
    pages: 160,
    coverUrl: amz('8571642427'),
    genres: ['Ficção Científica Poética', 'Contos', 'Filosófico'],
    resumo:
      'Narradas por Qfwfq, uma consciência presente desde antes da formação da matéria, doze histórias transformam teorias sobre a origem das estrelas, cores e átomos em fábulas luminosas sobre memória e origem.',
  },
  {
    id: 'br-monstro-do-pantano-vol1',
    title: 'A Saga do Monstro do Pântano (Vol. 1)',
    originalTitle: 'Saga of the Swamp Thing',
    author: 'Alan Moore',
    publisher: 'Panini',
    year: 1984,
    pages: 176,
    coverUrl: 'https://covers.openlibrary.org/b/id/10723917-L.jpg?default=false',
    genres: ['Graphic Novel', 'Horror Botânico', 'Filosófico'],
    resumo:
      'Uma autópsia reveladora destrói tudo o que a criatura do pântano acreditava ser sobre sua origem humana, abrindo caminho para uma consciência vegetal antiga em guerra contra a ganância industrial.',
  },
  {
    id: 'br-nos3',
    title: 'We3: Instinto de Sobrevivência',
    originalTitle: 'We3',
    author: 'Grant Morrison & Frank Quitely',
    publisher: 'Panini',
    year: 2004,
    pages: 144,
    coverUrl: amz('652592572X'),
    genres: ['Graphic Novel', 'Ficção Científica', 'Drama Brutal'],
    resumo:
      'Um cão, um gato e um coelho transformados em armas cibernéticas experimentais escapam de uma base militar antes de serem desativados — caçados pelo exército enquanto procuram desesperadamente um lar.',
  },
  {
    id: 'br-caes-de-guerra',
    title: 'Cães de Guerra',
    originalTitle: 'Dogs of War',
    author: 'Adrian Tchaikovsky',
    publisher: 'Morro Branco',
    year: 2017,
    pages: 288,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication221/v4/d6/20/d5/d620d5c6-7177-94a7-92c9-6e0a83d0ec4f/1037323175.jpg/600x900bb.jpg',
    genres: ['Ficção Científica Militar', 'Ética & Consciência'],
    resumo:
      'Rex é uma bioforma canina gigante, armada e condicionada para obedecer seu mestre humano na guerra — até o campo de batalha desmoronar e forçá-lo a decidir o que fazer com o próprio livre-arbítrio.',
  },
  {
    id: 'br-sweet-tooth-vol1',
    title: 'Sweet Tooth: Saindo da Mata',
    originalTitle: 'Sweet Tooth: Out of the Deep Woods',
    author: 'Jeff Lemire',
    publisher: 'Panini',
    year: 2010,
    pages: 144,
    coverUrl: amz('6559600084'),
    genres: ['Graphic Novel', 'Pós-Apocalíptico', 'Sobrevivência'],
    resumo:
      'Anos após uma praga misteriosa extinguir quase toda a humanidade e fazer nascer crianças híbridas com traços animais, o pequeno Gus deixa o abrigo na floresta protegido por um andarilho brutal e silencioso.',
  },
  {
    id: 'br-peste-dos-caes',
    title: 'A Peste dos Cães',
    originalTitle: 'The Plague Dogs',
    author: 'Richard Adams',
    publisher: 'Record',
    year: 1977,
    pages: 416,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication49/v4/4f/53/3b/4f533b20-8d5e-9bb4-e6ce-90d41e936710/9780307775771.jpg/600x900bb.jpg',
    genres: ['Drama Sombrio', 'Sobrevivência', 'Crítica Científica'],
    resumo:
      'Dois cães traumatizados escapam de um centro governamental de experimentos cruéis nas montanhas da Inglaterra, desencadeando uma caçada armada quando rumores falsos de que carregam uma praga se espalham.',
  },
  {
    id: 'br-morte-repino',
    title: 'Mort(e)',
    originalTitle: 'Mort(e)',
    author: 'Robert Repino',
    publisher: 'Soho Press',
    year: 2015,
    pages: 368,
    coverUrl: 'https://covers.openlibrary.org/b/id/10232057-L.jpg?default=false',
    genres: ['Ficção Científica', 'Pós-Apocalíptico', 'Guerra'],
    resumo:
      'Uma colônia subterrânea de formigas desperta inteligência e postura bípede nos animais da superfície para derrubar o domínio humano — enquanto um antigo gato doméstico vira um guerreiro implacável na guerra.',
  },
  {
    id: 'br-leoes-de-bagda',
    title: 'Leões de Bagdá',
    originalTitle: 'Pride of Baghdad',
    author: 'Brian K. Vaughan & Niko Henrichon',
    publisher: 'Panini',
    year: 2006,
    pages: 144,
    coverUrl: amz('8583682844'),
    genres: ['Graphic Novel', 'Guerra', 'Alegoria'],
    resumo:
      'Inspirada em fatos reais durante o bombardeio de Bagdá em 2003, quatro leões escapam de um zoológico destruído e vagam pelas ruas em chamas debatendo o custo brutal entre a jaula segura e a liberdade.',
  },
  {
    id: 'br-o-ultimo-desejo',
    title: 'O Último Desejo',
    originalTitle: 'The Last Wish',
    author: 'Andrzej Sapkowski',
    publisher: 'WMF Martins Fontes',
    year: 1993,
    pages: 318,
    coverUrl: amz('8578279581'),
    genres: ['Fantasia Sombria', 'Contos', 'Anti-Herói'],
    resumo:
      'Mutante criado sob poções letais para caçar monstros por moedas, o bruxo Geralt de Rívia percorre reinos cínicos onde a verdadeira monstruosidade quase sempre veste rosto humano.',
  },
  {
    id: 'br-o-cacador-stark',
    title: 'Parker: O Caçador',
    originalTitle: 'The Hunter',
    author: 'Richard Stark & Darwyn Cooke',
    publisher: 'Devir',
    year: 1962,
    pages: 144,
    coverUrl: amz('8575326082'),
    genres: ['Hardboiled Noir', 'Vingança', 'Crime'],
    resumo:
      'Dado como morto após ser traído pela esposa e pelo comparsa num assalto, o ladrão implacável Parker cruza a ponte para Nova York sem remorso nem piedade para reaver seu dinheiro do Sindicato.',
  },
  {
    id: 'br-a-noite-wiesel',
    title: 'A Noite',
    originalTitle: 'Night',
    author: 'Elie Wiesel',
    publisher: 'Sextante',
    year: 1958,
    pages: 144,
    coverUrl: amz('6555642076'),
    genres: ['Memórias', 'História', 'Tragédia'],
    resumo:
      'Relato seco e devastador de um garoto arrancado de sua aldeia rumo a Auschwitz e Buchenwald ao lado do pai, registrando a noite longa em que a inocência, a fé e o silêncio do mundo são postos à prova.',
  },
  {
    id: 'br-o-grande-caderno',
    title: 'O Grande Caderno',
    originalTitle: 'The Notebook',
    author: 'Agota Kristof',
    publisher: 'Dublinense',
    year: 1986,
    pages: 192,
    coverUrl: amz('6555531479'),
    genres: ['Drama Sombrio', 'Guerra', 'Clássico Contemporâneo'],
    resumo:
      'Deixados com uma avó cruel numa cidade fronteiriça sitiada pela guerra, dois irmãos gêmeos criam exercícios impiedosos para endurecer o corpo contra a dor, a fome e o afeto, registrando tudo sem emoção num caderno.',
  },
  {
    id: 'br-conspiracao-contra-america',
    title: 'A Conspiração Contra a América',
    originalTitle: 'The Plot Against America',
    author: 'Philip Roth',
    publisher: 'Companhia das Letras',
    year: 2004,
    pages: 416,
    coverUrl: amz('853590722X'),
    genres: ['Ucronia', 'Drama Político', 'Suspense'],
    resumo:
      'Em um 1940 alternativo em que um herói populista simpatizante de Hitler vence a eleição presidencial americana, uma família judia de Nova Jersey assiste ao avanço silencioso da perseguição oficial.',
  },
  {
    id: 'br-sem-destino',
    title: 'Ausência de Destino',
    originalTitle: 'Fatelessness',
    author: 'Imre Kertész',
    publisher: 'Carambaia',
    year: 1975,
    pages: 256,
    coverUrl: amz('6554610839'),
    genres: ['Drama Histórico', 'Clássico', 'Sobrevivência'],
    resumo:
      'Com uma sobriedade cortante que recusa qualquer sentimentalismo fácil, um adolescente húngaro narra a lógica absurda dos campos de concentração e o choque frio ao voltar para uma cidade que quer esquecer.',
  },
  {
    id: 'br-gen-pes-descalcos',
    title: 'Gen Pés Descalços (Vol. 1)',
    originalTitle: 'Barefoot Gen',
    author: 'Keiji Nakazawa',
    publisher: 'Conrad',
    year: 1973,
    pages: 288,
    coverUrl: 'https://covers.openlibrary.org/b/id/14443327-L.jpg?default=false',
    genres: ['Mangá', 'Guerra', 'História Brutal'],
    resumo:
      'Relato gráfico visceral e sem filtros sobre o menino Gen e sua família nos dias anteriores e no instante exato em que a bomba atômica reduz Hiroshima a cinzas e sombras.',
  },
  {
    id: 'br-as-maos-sujas',
    title: 'As Mãos Sujas',
    originalTitle: 'Dirty Hands',
    author: 'Jean-Paul Sartre',
    publisher: 'Civilização Brasileira',
    year: 1948,
    pages: 176,
    coverUrl: amz('9898866837'),
    genres: ['Teatro Político', 'Dilema Moral', 'Traição'],
    resumo:
      'Recém-saído da prisão, um jovem militante precisa explicar em poucas horas por que assassinou o líder pragmático de seu próprio partido — confrontando a fronteira impossível entre pureza ideológica e poder.',
  },
  {
    id: 'br-dossie-odessa',
    title: 'O Dossiê Odessa',
    originalTitle: 'The Odessa File',
    author: 'Frederick Forsyth',
    publisher: 'Record',
    year: 1972,
    pages: 352,
    coverUrl: 'https://covers.openlibrary.org/b/id/6630437-L.jpg?default=false',
    genres: ['Thriller', 'Espionagem', 'Caçada'],
    resumo:
      'Com o diário de um sobrevivente nas mãos, um jovem jornalista alemão infiltra-se na rede clandestina que protege ex-oficiais da SS na Europa do pós-guerra para caçar um comandante desaparecido.',
  },
  {
    id: 'br-aluno-inteligente',
    title: 'O Aluno Inteligente (Quatro Estações)',
    originalTitle: 'Apt Pupil',
    author: 'Stephen King',
    publisher: 'Suma',
    year: 1982,
    pages: 208,
    coverUrl: 'https://covers.openlibrary.org/b/id/14655189-L.jpg?default=false',
    genres: ['Thriller Psicológico', 'Corrupção Moral', 'Suspense'],
    resumo:
      'Ao reconhecer um velho vizinho recluso na Califórnia como um ex-comandante nazista foragido, um garoto prodígio de treze anos não chama a polícia — prefere chantageá-lo para ouvir cada detalhe dos horrores.',
  },
  {
    id: 'br-evangelho-de-loki',
    title: 'O Evangelho de Loki',
    originalTitle: 'The Gospel of Loki',
    author: 'Joanne M. Harris',
    publisher: 'Bertrand Brasil',
    year: 2014,
    pages: 336,
    coverUrl: amz('8528620751'),
    genres: ['Mitologia Nórdica', 'Fantasia', 'Anti-Herói'],
    resumo:
      'A ascensão e a queda dos deuses de Asgard contadas em primeira pessoa pela voz ferina, cínica e ressentida do próprio Loki — desde o pacto com Odin até a traição final que acende o Ragnarök.',
  },
  {
    id: 'br-lucifer-carey',
    title: 'Lúcifer: Um Diabo no Caminho',
    originalTitle: 'Lucifer: Devil in the Gateway',
    author: 'Mike Carey',
    publisher: 'Panini',
    year: 2001,
    pages: 168,
    coverUrl: amz('6525913977'),
    genres: ['Graphic Novel', 'Fantasia Sombria', 'Mitologia'],
    resumo:
      'Após abdicar do trono do Inferno para administrar um bar de piano em Los Angeles, Lúcifer Morningstar aceita uma missão perigosa apenas para conquistar a chance de escapar do plano escrito por seu Pai.',
  },
  {
    id: 'br-visconde-partido',
    title: 'O Visconde Partido ao Meio',
    originalTitle: 'The Cloven Viscount',
    author: 'Italo Calvino',
    publisher: 'Companhia das Letras',
    year: 1952,
    pages: 112,
    coverUrl: amz('8535918132'),
    genres: ['Fábula Filosófica', 'Sátira', 'Clássico'],
    resumo:
      'Atingido por uma bala de canhão na guerra, o visconde Medardo retorna ao seu feudo partido exatamente ao meio: uma metade de pura malícia cruel e outra de virtude sufocante, expondo a dualidade do poder.',
  },
  {
    id: 'br-elric-de-melnibone',
    title: 'Elric de Melniboné',
    originalTitle: 'Elric of Melniboné',
    author: 'Michael Moorcock',
    publisher: 'Pipoca & Nanquim',
    year: 1972,
    pages: 224,
    coverUrl: amz('6554480870'),
    genres: ['Fantasia Sombria', 'Tragédia', 'Espada & Feitiçaria'],
    resumo:
      'Imperador albino de uma raça decadente e dependente de drogas alquímicas para sobreviver, Elric empunha a espada rúnica Stormbringer — uma arma demoníaca que lhe dá poder ao preço de devorar almas.',
  },
  {
    id: 'br-talentoso-ripley',
    title: 'O Talentoso Ripley',
    originalTitle: 'The Talented Mr. Ripley',
    author: 'Patricia Highsmith',
    publisher: 'Intrínseca',
    year: 1955,
    pages: 304,
    coverUrl: amz('6555601868'),
    genres: ['Thriller Psicológico', 'Crime', 'Clássico'],
    resumo:
      'Enviado à costa italiana para convencer o filho mimado de um magnata a voltar para casa, o jovem camaleônico Tom Ripley desenvolve uma fascinação fria pelo luxo, pela arte e pela identidade alheia.',
  },
  {
    id: 'br-barao-nas-arvores',
    title: 'O Barão nas Árvores',
    originalTitle: 'The Baron in the Trees',
    author: 'Italo Calvino',
    publisher: 'Companhia das Letras',
    year: 1957,
    pages: 256,
    coverUrl: amz('8571641994'),
    genres: ['Clássico', 'Rebeldia', 'Aventura Filosófica'],
    resumo:
      'Aos doze anos, após discutir com a família aristocrática à mesa, Cosimo sobe num carvalho e jura jamais pisar novamente no chão — vivendo a vida inteira nas copas das florestas entre caçadores e rebeldes.',
  },
  {
    id: 'br-hellboy-sementes',
    title: 'Hellboy: Sementes da Destruição',
    originalTitle: 'Hellboy: Seed of Destruction',
    author: 'Mike Mignola',
    publisher: 'Mythos',
    year: 1994,
    pages: 128,
    coverUrl: amz('8578674359'),
    genres: ['Graphic Novel', 'Horror Cósmico', 'Folclore Sombrio'],
    resumo:
      'Invocado por ocultistas nazistas em 1944 como arauto do apocalipse, mas criado por um pesquisador humano, o investigador demoníaco Hellboy enfrenta a conspiração oculta que quer forçá-lo a cumprir sua profecia.',
  },
  {
    id: 'br-o-diabo-apaixonado',
    title: 'O Diabo Apaixonado',
    originalTitle: 'The Devil in Love',
    author: 'Jacques Cazotte',
    publisher: 'Penguin-Companhia',
    year: 1772,
    pages: 144,
    coverUrl: amz('8503011921'),
    genres: ['Gótico Clássico', 'Fantástico', 'Sedução'],
    resumo:
      'Em Nápoles, um jovem oficial invoca o próprio Diabo por pura audácia — e passa a ser seguido por uma figura sedutora e ambígua que jura servi-lo enquanto testa sua vaidade e sua alma.',
  },
  {
    id: 'br-diario-de-um-louco',
    title: 'O Capote e Outras Histórias',
    originalTitle: 'Shinel / Zapiski sumasshedshego',
    author: 'Nikolai Gógol',
    publisher: 'Editora 34',
    year: 1835,
    pages: 208,
    coverUrl: amz('857326456X'),
    genres: ['Clássico Russo', 'Sátira Grotesca', 'Psicológico'],
    resumo:
      'Coletânea definitiva de Gógol reunindo O Capote, O Nariz, Diário de um Louco e Viy — mergulhos ferozes na burocracia esmagadora, na paranoia urbana e no grotesco de São Petersburgo.',
  },
  {
    id: 'br-convite-decapitacao',
    title: 'Convite para uma Decapitação',
    originalTitle: 'Invitation to a Beheading',
    author: 'Vladimir Nabokov',
    publisher: 'Alfaguara',
    year: 1938,
    pages: 240,
    coverUrl: amz('0679725318'),
    genres: ['Distopia Surreal', 'Absurdo', 'Clássico'],
    resumo:
      'Preso numa fortaleza teatral pelo crime indefinido de ser "opaco" num mundo de pessoas transparentes, Cincinnatus aguarda a data secreta de sua execução cercado por carcereiros que agem como bufões sinistros.',
  },
  {
    id: 'br-na-sopa-de-misso',
    title: 'Miso Soup',
    originalTitle: 'In the Miso Soup',
    author: 'Ryu Murakami',
    publisher: 'Companhia das Letras',
    year: 1997,
    pages: 208,
    coverUrl: amz('853590719X'),
    genres: ['Thriller Psicológico', 'Horror Urbano', 'Noir Japonês'],
    resumo:
      'Nos últimos dias do ano em Tóquio, o guia noturno Kenji é contratado por um estrangeiro estranhamente educado e erudito — e logo percebe estar caminhando ao lado de um predador frio e letal.',
  },
  {
    id: 'br-assassino-em-mim',
    title: 'O Assassino em Mim',
    originalTitle: 'The Killer Inside Me',
    author: 'Jim Thompson',
    publisher: 'DarkSide',
    year: 1952,
    pages: 224,
    coverUrl: amz('6555982977'),
    genres: ['Hardboiled Noir', 'Psicológico', 'Clássico'],
    resumo:
      'Por trás do sorriso educado e dos clichês amigáveis de um vice-xerife respeitado numa cidade do Texas, esconde-se a mente fria e lúcida de um predador prestes a explodir.',
  },
  {
    id: 'br-clube-dos-suicidas',
    title: 'O Clube dos Suicidas',
    originalTitle: 'The Suicide Club',
    author: 'Robert Louis Stevenson',
    publisher: 'L&PM',
    year: 1878,
    pages: 144,
    coverUrl: 'https://covers.openlibrary.org/b/id/313085-L.jpg?default=false',
    genres: ['Mistério', 'Gótico', 'Suspense'],
    resumo:
      'Disfarçado nas noites de Londres, o príncipe Florizel infiltra-se numa sociedade secreta onde homens entediados com a existência sorteiam um baralho a cada noite para definir quem morre e quem mata.',
  },
  {
    id: 'br-pirotecnico-zacarias',
    title: 'O Pirotécnico Zacarias',
    originalTitle: 'O Pirotécnico Zacarias',
    author: 'Murilo Rubião',
    publisher: 'Companhia das Letras',
    year: 1974,
    pages: 128,
    coverUrl: amz('853590865X'),
    genres: ['Fantástico Brasileiro', 'Surrealismo', 'Contos'],
    resumo:
      'Um homem atropelado que recusa aceitar estar morto, dragões que chegam a uma cidade provinciana e enigmas absurdos narrados com secura impassível pelo grande mestre do fantástico brasileiro.',
  },
  {
    id: 'br-terceiro-policial',
    title: 'O Terceiro Tira',
    originalTitle: 'The Third Policeman',
    author: 'Flann O\'Brien',
    publisher: 'L&PM',
    year: 1967,
    pages: 240,
    coverUrl: amz('852541543X'),
    genres: ['Surrealismo', 'Humor Negro', 'Metafísica'],
    resumo:
      'Após cometer um assassinato para financiar o estudo de um filósofo excêntrico, um narrador entra numa delegacia rural governada por policiais obcecados por bicicletas, física absurda e eternidade circular.',
  },
  {
    id: 'br-livros-de-sangue-1',
    title: 'Livros de Sangue: Volume 1',
    originalTitle: 'Books of Blood: Volume One',
    author: 'Clive Barker',
    publisher: 'DarkSide',
    year: 1984,
    pages: 272,
    coverUrl: amz('6555980346'),
    genres: ['Horror Visceral', 'Contos', 'Transgressivo'],
    resumo:
      'A coletânea lendária que redefiniu o horror moderno: trens noturnos de açougueiros em Nova York, cidades gigantes formadas por corpos humanos e terror físico e imaginativo sem censura.',
  },
  {
    id: 'br-devocao-suspeito-x',
    title: 'A Devoção do Suspeito X',
    originalTitle: 'The Devotion of Suspect X',
    author: 'Keigo Higashino',
    publisher: 'Estação Liberdade',
    year: 2005,
    pages: 336,
    coverUrl: amz('6586068983'),
    genres: ['Mistério', 'Dedução Pura', 'Thriller'],
    resumo:
      'Quando uma mulher mata o ex-marido abusivo em legítima defesa, seu vizinho — um professor de matemática solitário e genial — projeta um álibi logicamente impenetrável que só um físico brilhante pode desmontar.',
  },
  {
    id: 'br-cla-inugami',
    title: 'O Clã Inugami',
    originalTitle: 'The Inugami Curse',
    author: 'Seishi Yokomizo',
    publisher: 'Pushkin Vertigo',
    year: 1951,
    pages: 320,
    coverUrl: amz('1782275037'),
    genres: ['Mistério', 'Investigação Clássica', 'Gótico Japonês'],
    resumo:
      'A leitura do testamento excêntrico de um patriarca industrial dispara uma cadeia de assassinatos ritualísticos e engenhosos em torno da mansão à beira do lago, desafiando o detetive Kosuke Kindaichi.',
  },
  {
    id: 'br-misterio-quarto-amarelo',
    title: 'O Mistério do Quarto Amarelo',
    originalTitle: 'The Mystery of the Yellow Room',
    author: 'Gaston Leroux',
    publisher: 'Zahar',
    year: 1907,
    pages: 240,
    coverUrl: 'https://covers.openlibrary.org/b/id/14691513-L.jpg?default=false',
    genres: ['Mistério', 'Quarto Trancado', 'Clássico'],
    resumo:
      'A filha de um cientista é brutalmente atacada dentro de um quarto trancado por dentro e com grades nas janelas — quando a porta é arrombada segundos depois, o agressor desapareceu sem deixar rastro.',
  },
  {
    id: 'br-casa-decagonal',
    title: 'Os Assassinatos da Casa Decagonal',
    originalTitle: 'The Decagon House Murders',
    author: 'Yukito Ayatsuji',
    publisher: 'Intrínseca',
    year: 1987,
    pages: 272,
    coverUrl: amz('8551018957'),
    genres: ['Mistério', 'Quarto Trancado', 'Dedução'],
    resumo:
      'Sete estudantes de um clube de ficção policial passam uma semana numa ilha deserta onde o arquiteto da bizarra Casa Decagonal foi assassinado meses antes — até cartas acusatórias anunciarem novas mortes.',
  },
  {
    id: 'br-roger-ackroyd',
    title: 'O Assassinato de Roger Ackroyd',
    originalTitle: 'The Murder of Roger Ackroyd',
    author: 'Agatha Christie',
    publisher: 'HarperCollins',
    year: 1926,
    pages: 288,
    coverUrl: 'https://covers.openlibrary.org/b/id/14575903-L.jpg?default=false',
    genres: ['Mistério', 'Dedução Pura', 'Clássico'],
    resumo:
      'Retirado em um vilarejo inglês tranquilo, Hercule Poirot volta à ativa quando o homem mais rico do condado é apunhalado no escritório trancado logo após receber uma carta de chantagem.',
  },
  {
    id: 'br-homem-sabia-demais',
    title: 'O Homem que Sabia Demais',
    originalTitle: 'The Man Who Knew Too Much',
    author: 'G. K. Chesterton',
    publisher: 'L&PM',
    year: 1922,
    pages: 224,
    coverUrl: 'https://covers.openlibrary.org/b/id/12897858-L.jpg?default=false',
    genres: ['Mistério', 'Política', 'Contos'],
    resumo:
      'Horne Fisher possui mente dedutiva impecável e parentesco com toda a cúpula política britânica — sua maldição é desvendar crimes cometidos pelos próprios governantes que jamais irão a julgamento.',
  },
  {
    id: 'br-colecionador-de-ossos',
    title: 'O Colecionador de Ossos',
    originalTitle: 'The Bone Collector',
    author: 'Jeffery Deaver',
    publisher: 'Record',
    year: 1997,
    pages: 416,
    coverUrl: amz('8577990664'),
    genres: ['Thriller Policial', 'Forense', 'Suspense'],
    resumo:
      'Preso à cama após um acidente em serviço, o brilhante criminalista Lincoln Rhyme usa apenas a mente analítica e os olhos de uma jovem patrulheira para decifrar pistas deixadas por um assassino em Nova York.',
  },
  {
    id: 'br-eden-lem',
    title: 'Éden',
    originalTitle: 'Eden',
    author: 'Stanisław Lem',
    publisher: 'Aleph',
    year: 1959,
    pages: 272,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication126/v4/b8/c8/8c/b8c88c29-3feb-4df4-a12a-e78355e5759a/9788413625997.jpg/600x900bb.jpg',
    genres: ['Hard Sci-Fi', 'Primeiro Contato', 'Distopia'],
    resumo:
      'Após um pouso forçado em um planeta habitado por fábricas automatizadas absurdas e cidades silenciosas, seis cientistas tentam compreender uma civilização alienígena que desafia toda lógica humana.',
  },
  {
    id: 'br-mundo-de-cristal',
    title: 'O Mundo de Cristal',
    originalTitle: 'The Crystal World',
    author: 'J. G. Ballard',
    publisher: 'Biblioteca Azul',
    year: 1966,
    pages: 224,
    coverUrl: 'https://covers.openlibrary.org/b/id/15362748-L.jpg?default=false',
    genres: ['Ficção Científica', 'Apocalipse Surreal', 'Psicológico'],
    resumo:
      'Um médico adentra uma floresta africana atingida por uma anomalia temporal que transforma plantas, animais e seres humanos em esculturas vivas de cristal imóvel e cintilante.',
  },
  {
    id: 'br-sonhos-de-einstein',
    title: 'Os Sonhos de Einstein',
    originalTitle: 'Einstein\'s Dreams',
    author: 'Alan Lightman',
    publisher: 'Companhia das Letras',
    year: 1993,
    pages: 160,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication69/v4/93/29/05/932905e1-57b3-8676-cefa-0aa1323ef7a8/1013935406.jpg/600x900bb.jpg',
    genres: ['Ficção Filosófica', 'Tempo & Física', 'Poético'],
    resumo:
      'Em Berna, em 1905, enquanto formula a teoria da relatividade, o jovem Albert Einstein sonha com trinta mundos distintos onde o tempo se comporta de maneiras impossíveis e transforma a vida humana.',
  },
  {
    id: 'br-tumbas-de-atuan',
    title: 'As Tumbas de Atuan',
    originalTitle: 'The Tombs of Atuan',
    author: 'Ursula K. Le Guin',
    publisher: 'Morro Branco',
    year: 1971,
    pages: 192,
    coverUrl: amz('658601557X'),
    genres: ['Fantasia Sombria', 'Labirinto', 'Clássico'],
    resumo:
      'Arrancada da família ainda menina para servir como suma sacerdotisa de deuses antigos num labirinto subterrâneo sem luz, Tenar captura um mago intruso que ameaça desmoronar tudo o que ela aprendeu a temer.',
  },
  {
    id: 'br-livro-do-cemiterio',
    title: 'O Livro do Cemitério',
    originalTitle: 'The Graveyard Book',
    author: 'Neil Gaiman',
    publisher: 'Intrínseca',
    year: 2008,
    pages: 304,
    coverUrl: amz('8579800129'),
    genres: ['Fantasia Sombria', 'Gótico', 'Amadurecimento'],
    resumo:
      'Único sobrevivente do assassinato de sua família, um bebê engatinha até um antigo cemitério no alto da colina e cresce adotado por fantasmas e um guardião solitário enquanto o assassino continua à espreita.',
  },
  {
    id: 'br-ladrao-da-eternidade',
    title: 'O Ladrão da Eternidade',
    originalTitle: 'The Thief of Always',
    author: 'Clive Barker',
    publisher: 'Pixel Media',
    year: 1992,
    pages: 224,
    coverUrl: amz('8500019212'),
    genres: ['Fábula Sombria', 'Terror Fantástico', 'Mistério'],
    resumo:
      'Entediado pelo inverno cinzento, o garoto Harvey é atraído para a misteriosa Casa de Férias onde as quatro estações se sucedem em um único dia — sem desconfiar do preço cruel que o anfitrião cobra pelo tempo.',
  },
  {
    id: 'br-sete-minutos-meia-noite',
    title: 'Sete Minutos Depois da Meia-Noite',
    originalTitle: 'A Monster Calls',
    author: 'Patrick Ness',
    publisher: 'Novo Conceito',
    year: 2011,
    pages: 208,
    coverUrl: amz('8581638244'),
    genres: ['Fantasia Sombria', 'Luto', 'Drama Humano'],
    resumo:
      'Às 00h07, um teixo ancestral desperta em forma de criatura diante da janela de um garoto assombrado pela doença da mãe, exigindo em troca de três histórias cruéis que ele confesse a própria verdade.',
  },
  {
    id: 'br-algo-sinistro',
    title: 'Algo Sinistro Vem Por Aí',
    originalTitle: 'Something Wicked This Way Comes',
    author: 'Ray Bradbury',
    publisher: 'Bertrand Brasil',
    year: 1962,
    pages: 272,
    coverUrl: amz('8528624064'),
    genres: ['Fantasia Sombria', 'Horror', 'Clássico'],
    resumo:
      'Na madrugada de outubro, um parque de diversões silencioso chega de trem a uma pequena cidade americana prometendo realizar desejos secretos — enquanto dois garotos e um bibliotecário descobrem a armadilha do carrossel.',
  },
  {
    id: 'br-piranesi',
    title: 'Piranesi',
    originalTitle: 'Piranesi',
    author: 'Susanna Clarke',
    publisher: 'Intrínseca',
    year: 2020,
    pages: 272,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication126/v4/34/eb/25/34eb25cb-3a24-9035-d64f-ba51726700cf/1030975526.jpg/600x900bb.jpg',
    genres: ['Fantasia Metafísica', 'Mistério', 'Filosófico'],
    resumo:
      'Piranesi vive em uma Casa infinita de salões de mármore, estátuas gigantescas e um oceano aprisionado dentro das escadarias — até registros antigos em seus diários apontarem para um mundo fora dali.',
  },
  {
    id: 'br-fantasmas-seculo-xx',
    title: 'Fantasmas do Século XX',
    originalTitle: '20th Century Ghosts',
    author: 'Joe Hill',
    publisher: 'Arqueiro',
    year: 2005,
    pages: 320,
    coverUrl: amz('8599296299'),
    genres: ['Horror', 'Contos', 'Suspense Psicológico'],
    resumo:
      'Coletânea premiada que inclui O Telefone Preto — histórias curtas e viscerais sobre cativeiro, luto, memórias assombradas e a crueldade silenciosa escondida nos subúrbios.',
  },
  {
    id: 'br-sete-enforcados',
    title: 'Os Sete Enforcados',
    originalTitle: 'The Seven Who Were Hanged',
    author: 'Leonid Andréiev',
    publisher: 'Editora 34',
    year: 1908,
    pages: 144,
    coverUrl: amz('0241252148'),
    genres: ['Clássico Russo', 'Prisão', 'Drama Psicológico'],
    resumo:
      'Cinco jovens revolucionários e dois criminosos comuns aguardam a manhã da execução em suas celas — um retrato seco e cortante de como cada consciência reage quando a morte ganha hora marcada.',
  },
  {
    id: 'br-ultimo-dia-condenado',
    title: 'O Último Dia de um Condenado',
    originalTitle: 'The Last Day of a Condemned Man',
    author: 'Victor Hugo',
    publisher: 'L&PM',
    year: 1829,
    pages: 144,
    coverUrl: amz('8525436321'),
    genres: ['Clássico', 'Prisão', 'Claustrofobia'],
    resumo:
      'Trancado em Bicêtre sem revelar seu nome nem seu crime, um prisioneiro registra hora a hora o peso angustiante da cela, a indiferença dos carcereiros e a aproximação implacável da guilhotina.',
  },
  {
    id: 'br-casa-dos-mortos',
    title: 'Escritos da Casa Morta',
    originalTitle: 'The House of the Dead',
    author: 'Fiódor Dostoiévski',
    publisher: 'Editora 34',
    year: 1862,
    pages: 384,
    coverUrl: amz('6555250372'),
    genres: ['Clássico Russo', 'Prisão', 'Psicologia Humana'],
    resumo:
      'Baseado nos anos do próprio autor no presídio de trabalhos forçados da Sibéria, acompanha o cotidiano brutal atrás da paliçada onde condenados resistem para não perder a centelha da própria dignidade.',
  },
  {
    id: 'br-poco-e-pendulo',
    title: 'O Poço e o Pêndulo e Outros Contos',
    originalTitle: 'The Pit and the Pendulum',
    author: 'Edgar Allan Poe',
    publisher: 'Principis',
    year: 1842,
    pages: 160,
    coverUrl: 'https://covers.openlibrary.org/b/id/10227309-L.jpg?default=false',
    genres: ['Horror Psicológico', 'Cativeiro', 'Clássico'],
    resumo:
      'Condenado numa masmorra escura da Inquisição em Toledo, um prisioneiro usa lucidez fria e observação desesperada para enfrentar um abismo oculto e uma lâmina que desce implacavelmente a cada oscilação.',
  },
  {
    id: 'br-as-brasas',
    title: 'As Brasas',
    originalTitle: 'Embers',
    author: 'Sándor Márai',
    publisher: 'Companhia das Letras',
    year: 1942,
    pages: 200,
    coverUrl: amz('6559212556'),
    genres: ['Drama Psicológico', 'Traição & Lealdade', 'Clássico'],
    resumo:
      'Depois de quarenta e um anos de silêncio num castelo nos Cárpatos, um general aposentado recebe para um último jantar o melhor amigo da juventude — decidido a cobrar a verdade sobre uma caçada e uma mulher.',
  },
  {
    id: 'br-rei-dos-ratos',
    title: 'O Rei dos Ratos',
    originalTitle: 'King Rat',
    author: 'James Clavell',
    publisher: 'Record',
    year: 1962,
    pages: 416,
    coverUrl: 'https://covers.openlibrary.org/b/id/13268339-L.jpg?default=false',
    genres: ['Guerra', 'Prisão', 'Poder & Sobrevivência'],
    resumo:
      'No brutal campo de prisioneiros de Changi, em Singapura, um cabo americano sem escrúpulos ergue um império no mercado negro que expõe a fragilidade da honra quando a fome reina.',
  },
  {
    id: 'br-o-poder-e-a-gloria',
    title: 'O Poder e a Glória',
    originalTitle: 'The Power and the Glory',
    author: 'Graham Greene',
    publisher: 'Biblioteca Azul',
    year: 1940,
    pages: 288,
    coverUrl: 'https://covers.openlibrary.org/b/id/4345363-L.jpg?default=false',
    genres: ['Drama Moral', 'Perseguição', 'Clássico'],
    resumo:
      'No México dos anos 1930, um padre alcoólatra, covarde e marcado pela culpa foge pelas vilas miseráveis perseguido por um tenente ascético e implacável determinado a extirpar o último vestígio de fé.',
  },
  {
    id: 'br-imperio-do-sol',
    title: 'O Império do Sol',
    originalTitle: 'Empire of the Sun',
    author: 'J. G. Ballard',
    publisher: 'Companhia das Letras',
    year: 1984,
    pages: 320,
    coverUrl: 'https://covers.openlibrary.org/b/id/6547-L.jpg?default=false',
    genres: ['Guerra', 'Sobrevivência', 'Formação Sombria'],
    resumo:
      'Separado dos pais durante a invasão japonesa a Xangai, um garoto britânico de onze anos precisa aprender rapidamente a frieza, as trocas e a astúcia necessárias para sobreviver num campo de internamento.',
  },
  {
    id: 'br-o-agente-secreto',
    title: 'O Agente Secreto',
    originalTitle: 'The Secret Agent',
    author: 'Joseph Conrad',
    publisher: 'Editora Unesp',
    year: 1907,
    pages: 320,
    coverUrl: amz('6557110845'),
    genres: ['Espionagem', 'Ironia Sombria', 'Clássico'],
    resumo:
      'Dono de uma pequena loja em Londres e informante duplo de uma embaixada estrangeira, Verloc recebe a ordem de provocar um atentado no Observatório de Greenwich — desencadeando uma tragédia íntima.',
  },
  {
    id: 'br-reparacao-mcewan',
    title: 'Reparação',
    originalTitle: 'Atonement',
    author: 'Ian McEwan',
    publisher: 'Companhia das Letras',
    year: 2001,
    pages: 384,
    coverUrl: amz('853590235X'),
    genres: ['Drama Moral', 'Culpa & Remorso', 'Guerra'],
    resumo:
      'Em um dia escaldante de 1935, uma acusação impensada destrói duas vidas inocentes para sempre — condenando quem a pronunciou a atravessar a guerra e a velhice numa penitência silenciosa sem perdão possível.',
  },
  {
    id: 'br-sob-olhos-do-ocidente',
    title: 'Sob os Olhos do Ocidente',
    originalTitle: 'Under Western Eyes',
    author: 'Joseph Conrad',
    publisher: 'Companhia das Letras',
    year: 1911,
    pages: 352,
    coverUrl: 'https://covers.openlibrary.org/b/id/6572265-L.jpg?default=false',
    genres: ['Espionagem Psicológica', 'Traição', 'Clássico'],
    resumo:
      'Depois de denunciar um colega revolucionário que buscou refúgio em seu quarto, o solitário estudante Razúmov é enviado pela polícia secreta a Genebra como espião infiltrado, devorado pela culpa.',
  },
  {
    id: 'br-o-fim-de-um-caso',
    title: 'O Fim de um Caso',
    originalTitle: 'The End of the Affair',
    author: 'Graham Greene',
    publisher: 'Biblioteca Azul',
    year: 1951,
    pages: 208,
    coverUrl: amz('8501027421'),
    genres: ['Drama Psicológico', 'Obsessão', 'Melancolia'],
    resumo:
      'Na Londres bombardeada, o escritor Maurice Bendrix revisita com ciúme corrosivo e lucidez amarga o fim súbito de um caso apaixonado, contratando um detetive particular para desvendar a despedida.',
  },
  {
    id: 'br-o-eterno-marido',
    title: 'O Eterno Marido',
    originalTitle: 'The Eternal Husband',
    author: 'Fiódor Dostoiévski',
    publisher: 'Editora 34',
    year: 1870,
    pages: 192,
    coverUrl: amz('8573262834'),
    genres: ['Clássico Russo', 'Drama Psicológico', 'Ciúme & Culpa'],
    resumo:
      'Assombrado por noites de insônia em São Petersburgo, um aristocrata recebe a visita inesperada e perturbadora do viúvo de uma antiga amante, iniciando um duelo sinistro entre humilhação, remorso e vingança.',
  },
  {
    id: 'br-carta-de-uma-desconhecida',
    title: 'Carta de uma Desconhecida',
    originalTitle: 'Letter from an Unknown Woman',
    author: 'Stefan Zweig',
    publisher: 'L&PM',
    year: 1922,
    pages: 96,
    coverUrl: amz('6589733341'),
    genres: ['Clássico', 'Melancolia', 'Obsessão'],
    resumo:
      'No dia do seu aniversário, um escritor vienense famoso recebe uma longa carta escrita à beira da morte por uma mulher que ele jamais reconheceu, mas cuja vida inteira orbitou em silêncio ao seu redor.',
  },
  {
    id: 'br-mascara-de-dimitrios',
    title: 'A Máscara de Dimitrios',
    originalTitle: 'A Coffin for Dimitrios',
    author: 'Eric Ambler',
    publisher: 'Companhia das Letras',
    year: 1939,
    pages: 256,
    coverUrl: amz('9899027723'),
    genres: ['Espionagem', 'Noir Europeu', 'Mistério'],
    resumo:
      'Ao ver no necrotério de Istambul o cadáver de um lendário espião e assassino político dos Bálcãs, um escritor percorre capitais europeias reconstruindo o rastro sombrio de um homem que talvez não esteja morto.',
  },
  {
    id: 'br-casa-da-russia',
    title: 'A Casa da Rússia',
    originalTitle: 'The Russia House',
    author: 'John le Carré',
    publisher: 'Record',
    year: 1989,
    pages: 368,
    coverUrl: 'https://covers.openlibrary.org/b/id/4673032-L.jpg?default=false',
    genres: ['Espionagem', 'Guerra Fria', 'Dilema Moral'],
    resumo:
      'Quando cadernos científicos sobre o arsenal nuclear soviético são contrabandeados para um editor britânico boêmio, os serviços secretos de Londres e Washington o transformam em peça descartável em Moscou.',
  },
  {
    id: 'br-a-fera-na-selva',
    title: 'A Fera na Selva',
    originalTitle: 'The Beast in the Jungle',
    author: 'Henry James',
    publisher: 'Companhia das Letras',
    year: 1903,
    pages: 112,
    coverUrl: 'https://covers.openlibrary.org/b/id/1825659-L.jpg?default=false',
    genres: ['Clássico', 'Melancolia', 'Psicológico'],
    resumo:
      'Convencido desde jovem de que um acontecimento extraordinário e fatal o aguarda à espreita, John Marcher passa décadas vigiando o futuro ao lado de uma mulher devotada — sem enxergar o que já está perdendo.',
  },
  {
    id: 'br-inverno-da-alma',
    title: 'Ossos do Inverno',
    originalTitle: 'Winter\'s Bone',
    author: 'Daniel Woodrell',
    publisher: 'Martins Fontes',
    year: 2006,
    pages: 192,
    coverUrl: amz('8580630320'),
    genres: ['Noir Rural', 'Sobrevivência', 'Suspense'],
    resumo:
      'No inverno gelado das montanhas dos Ozarks, uma jovem obstinada precisa localizar o pai desaparecido antes que a família perca a casa, enfrentando o código de silêncio e violência de clãs armados.',
  },
  {
    id: 'br-coisas-que-perdemos-no-fogo',
    title: 'As Coisas que Perdemos no Fogo',
    originalTitle: 'Things We Lost in the Fire',
    author: 'Mariana Enriquez',
    publisher: 'Intrínseca',
    year: 2016,
    pages: 208,
    coverUrl: amz('8551001442'),
    genres: ['Horror Urbano', 'Contos', 'Sombrio'],
    resumo:
      'Doze contos hipnóticos ambientados nas ruas sombrias e subúrbios da Argentina onde fantasmas, casas abandonadas, rituais de fogo e a violência real se fundem em terror psicológico visceral.',
  },
  {
    id: 'br-cao-das-estrelas',
    title: 'A Constelação de Cachorro',
    originalTitle: 'The Dog Stars',
    author: 'Peter Heller',
    publisher: 'Novo Conceito',
    year: 2012,
    pages: 320,
    coverUrl: amz('8581632343'),
    genres: ['Pós-Apocalíptico', 'Sobrevivência', 'Melancolia'],
    resumo:
      'Nove anos após uma gripe varrer quase toda a humanidade, um piloto solitário e seu cão defendem um pequeno aeroporto no Colorado ao lado de um vizinho armado — até captarem uma transmissão de rádio impossível.',
  },
  {
    id: 'br-perigos-fumar-na-cama',
    title: 'Os Perigos de Fumar na Cama',
    originalTitle: 'The Dangers of Smoking in Bed',
    author: 'Mariana Enriquez',
    publisher: 'Intrínseca',
    year: 2009,
    pages: 192,
    coverUrl: amz('6555606665'),
    genres: ['Horror Sombrio', 'Contos', 'Gótico Urbano'],
    resumo:
      'Narrativas curtas e perturbadoras sobre crianças que voltam do cemitério, maldições de bairro, culpa familiar e obsessões sombrias que espreitam sob a rotina comum.',
  },
  {
    id: 'br-chao-em-chamas',
    title: 'Chão em Chamas',
    originalTitle: 'The Burning Plain',
    author: 'Juan Rulfo',
    publisher: 'BestBolso',
    year: 1953,
    pages: 160,
    coverUrl: amz('8503013878'),
    genres: ['Contos', 'Western Sombrio', 'Clássico'],
    resumo:
      'Dezessete relatos áridos e lapidares do sertão mexicano sobre vinganças antigas, pistoleiros cansados, pobreza seca e homens carregando os próprios pecados por terras sem misericórdia.',
  },
  {
    id: 'br-dolores-claiborne',
    title: 'Dolores Claiborne',
    originalTitle: 'Dolores Claiborne',
    author: 'Stephen King',
    publisher: 'Suma',
    year: 1992,
    pages: 304,
    coverUrl: amz('8556512135'),
    genres: ['Thriller Psicológico', 'Drama Brutal', 'Monólogo'],
    resumo:
      'Acusada pela morte da patroa rica numa ilha do Maine, Dolores Claiborne senta-se diante da polícia e despeja um depoimento sem pausas sobre abuso doméstico, um eclipse solar e escolhas sem remorso.',
  },
  {
    id: 'br-assim-na-terra',
    title: 'Assim na Terra Como Embaixo',
    originalTitle: 'Assim na Terra Como Embaixo',
    author: 'Ana Paula Maia',
    publisher: 'Record',
    year: 2017,
    pages: 112,
    coverUrl: amz('8501108235'),
    genres: ['Literatura Brasileira', 'Brutalismo', 'Prisão'],
    resumo:
      'Em uma colônia penal isolada prestes a ser desativada, o diretor Melquíades mantém prisioneiros em um regime de caçada e violência seca onde a linha entre lei e barbárie já se apagou.',
  },
  {
    id: 'br-enterre-seus-mortos',
    title: 'Enterre Seus Mortos',
    originalTitle: 'Enterre Seus Mortos',
    author: 'Ana Paula Maia',
    publisher: 'Companhia das Letras',
    year: 2018,
    pages: 136,
    coverUrl: amz('8535930671'),
    genres: ['Literatura Brasileira', 'Western Sombrio', 'Pós-Apocalíptico'],
    resumo:
      'Percorrendo estradas poeirentas para recolher animais atropelados com seu colega ex-padre, Edgar Wilson encontra cadáveres humanos abandonados na mata sob um céu que parece anunciar o fim do mundo.',
  },
  {
    id: 'br-velho-logan',
    title: 'Velho Logan',
    originalTitle: 'Wolverine: Old Man Logan',
    author: 'Mark Millar & Steve McNiven',
    publisher: 'Panini',
    year: 2008,
    pages: 224,
    coverUrl: amz('8583683956'),
    genres: ['Graphic Novel', 'Neo-Western', 'Pós-Apocalíptico'],
    resumo:
      'Meio século depois de os vilões dizimarem os heróis e repartirem os Estados Unidos, um Logan envelhecido que jurou jamais sacar as garras aceita atravessar o país devastado para salvar sua família.',
  },
  {
    id: 'br-distancia-de-resgate',
    title: 'Distância de Resgate',
    originalTitle: 'Fever Dream',
    author: 'Samanta Schweblin',
    publisher: 'Record',
    year: 2014,
    pages: 128,
    coverUrl: amz('8501107484'),
    genres: ['Horror Psicológico', 'Suspense', 'Ecologia Sombria'],
    resumo:
      'Em um diálogo febril no leito de uma clínica rural, uma mulher e um garoto enigmático tentam reconstruir o instante exato em que um veneno silencioso no campo rompeu o fio invisível que protege os filhos.',
  },
  {
    id: 'br-espada-do-destino',
    title: 'A Espada do Destino',
    originalTitle: 'Sword of Destiny',
    author: 'Andrzej Sapkowski',
    publisher: 'WMF Martins Fontes',
    year: 1992,
    pages: 384,
    coverUrl: amz('857827556X'),
    genres: ['Fantasia Sombria', 'Drama', 'Destino'],
    resumo:
      'Entre caçadas amargas, dilemas sem saída limpa e a iminência de uma guerra brutal, o solitário Geralt encontra uma garota marcada pelo destino que rompe décadas de neutralidade.',
  },
  {
    id: 'br-terra-sonambula',
    title: 'Terra Sonâmbula',
    originalTitle: 'Sleepwalking Land',
    author: 'Mia Couto',
    publisher: 'Companhia das Letras',
    year: 1992,
    pages: 208,
    coverUrl: amz('8535927018'),
    genres: ['Guerra', 'Fábula Poética', 'Sobrevivência'],
    resumo:
      'Fugindo de uma guerra civil devastadora em Moçambique, um velho e um menino encontram abrigo na carcaça de um ônibus queimado e descobrem nos cadernos de um morto um refúgio contra a ruína.',
  },
  {
    id: 'br-enquanto-agonizo',
    title: 'Enquanto Agonizo',
    originalTitle: 'As I Lay Dying',
    author: 'William Faulkner',
    publisher: 'Companhia das Letras',
    year: 1930,
    pages: 224,
    coverUrl: amz('8525418528'),
    genres: ['Gótico Sulista', 'Tragédia Familiar', 'Clássico'],
    resumo:
      'Para cumprir o último pedido da mãe morta, uma família empobrecida do Mississippi cruza rios transbordados, fogo e delírio transportando o caixão numa carroça, revelando segredos sombrios de cada filho.',
  },
  {
    id: 'br-o-monge-lewis',
    title: 'O Monge',
    originalTitle: 'The Monk',
    author: 'Matthew Lewis',
    publisher: 'Tordesilhas',
    year: 1796,
    pages: 432,
    coverUrl: 'https://covers.openlibrary.org/b/id/10368689-L.jpg?default=false',
    genres: ['Gótico Clássico', 'Corrupção Moral', 'Horror'],
    resumo:
      'Venerado em Madri como o mais virtuoso e incorruptível dos clérigos, o abade Ambrósio tem sua soberba testada por tentações sombrias e mergulha numa espiral implacável de hipocrisia, pactos e ruína.',
  },
  {
    id: 'br-queda-casa-usher',
    title: 'A Queda da Casa de Usher e Outros Contos',
    originalTitle: 'The Fall of the House of Usher',
    author: 'Edgar Allan Poe',
    publisher: 'DarkSide',
    year: 1839,
    pages: 160,
    coverUrl: 'https://covers.openlibrary.org/b/id/11838138-L.jpg?default=false',
    genres: ['Gótico', 'Horror Psicológico', 'Clássico'],
    resumo:
      'Convocado por uma carta desesperada do amigo de infância Roderick Usher, um viajante chega a uma mansão rachada à beira de um lago escuro onde uma linhagem inteira agoniza entre loucura e presságios.',
  },
  {
    id: 'br-lavoura-arcaica',
    title: 'Lavoura Arcaica',
    originalTitle: 'Lavoura Arcaica',
    author: 'Raduan Nassar',
    publisher: 'Companhia das Letras',
    year: 1975,
    pages: 196,
    coverUrl: amz('8571640335'),
    genres: ['Clássico Brasileiro', 'Tragédia Familiar', 'Psicológico'],
    resumo:
      'Depois de fugir da fazenda opressiva onde a palavra severa do pai governa cada gesto, o jovem André é encontrado pelo irmão mais velho num quarto de pensão, reabrindo feridas e paixões proibidas.',
  },
  {
    id: 'br-o-retrato-gogol',
    title: 'O Retrato',
    originalTitle: 'The Portrait',
    author: 'Nikolai Gógol',
    publisher: 'Editora 34',
    year: 1835,
    pages: 112,
    coverUrl: amz('8525425729'),
    genres: ['Gótico', 'Arte & Corrupção', 'Clássico Russo'],
    resumo:
      'Um pintor pobre e talentoso compra numa loja de antiguidades o retrato hipnótico de um velho agiota cujos olhos parecem vivos — e vê sua ambição por fama e dinheiro devorar lentamente seu gênio.',
  },
  {
    id: 'br-a-pata-do-macaco',
    title: 'A Pata do Macaco',
    originalTitle: 'The Monkey\'s Paw',
    author: 'W. W. Jacobs',
    publisher: 'Principis',
    year: 1902,
    pages: 112,
    coverUrl: amz('B07QMTCH87'),
    genres: ['Horror Clássico', 'Contos', 'Tragédia Moral'],
    resumo:
      'Um talismã trazido da Índia promete conceder três desejos a quem o segura — mas cada pedido atendido cobra um preço sombrio e irreversível à família que ousou desafiar o destino.',
  },
  {
    id: 'br-lei-da-noite',
    title: 'Os Filhos da Noite',
    originalTitle: 'Live by Night',
    author: 'Dennis Lehane',
    publisher: 'Companhia das Letras',
    year: 2012,
    pages: 408,
    coverUrl: amz('8535923446'),
    genres: ['Máfia', 'Crime Histórico', 'Noir'],
    resumo:
      'Na Boston da Lei Seca, o filho rebelde de um respeitado capitão de polícia entra no submundo dos assaltos e contrabando até ascender como um chefe frio, solitário e temido da máfia.',
  },
  {
    id: 'br-o-siciliano',
    title: 'O Siciliano',
    originalTitle: 'The Sicilian',
    author: 'Mario Puzo',
    publisher: 'Record',
    year: 1984,
    pages: 384,
    coverUrl: 'https://covers.openlibrary.org/b/id/210076-L.jpg?default=false',
    genres: ['Máfia', 'Drama Criminal', 'Poder'],
    resumo:
      'Durante seu exílio na Sicília, Michael Corleone recebe a missão de resgatar o lendário fora da lei Salvatore Giuliano em meio a intrigas de sangue, traição política e o código impiedoso da máfia local.',
  },
  {
    id: 'br-gomorra',
    title: 'Gomorra',
    originalTitle: 'Gomorrah',
    author: 'Roberto Saviano',
    publisher: 'Bertrand Brasil',
    year: 2006,
    pages: 352,
    coverUrl: amz('8528613682'),
    genres: ['Crime Real', 'Máfia', 'Reportagem'],
    resumo:
      'Investigação implacável dentro da engrenagem financeira e sangrenta da Camorra napolitana, expondo como famílias criminosas erguem impérios globais sob a lei da intimidação e da morte.',
  },
  {
    id: 'br-omerta',
    title: 'Omertà',
    originalTitle: 'Omerta',
    author: 'Mario Puzo',
    publisher: 'Record',
    year: 2000,
    pages: 352,
    coverUrl: 'https://covers.openlibrary.org/b/id/3233429-L.jpg?default=false',
    genres: ['Máfia', 'Suspense', 'Poder'],
    resumo:
      'Após o assassinato brutal do último grande chefão siciliano em Nova York, seu sobrinho educado fora do submundo assume a missão de descobrir quem quebrou a lei do silêncio e cobrar a dívida.',
  },
  {
    id: 'br-os-borgias',
    title: 'Os Bórgias',
    originalTitle: 'The Family',
    author: 'Mario Puzo',
    publisher: 'Record',
    year: 2001,
    pages: 384,
    coverUrl: 'https://covers.openlibrary.org/b/id/8276478-L.jpg?default=false',
    genres: ['Drama Histórico', 'Poder', 'Intriga Familiar'],
    resumo:
      'Na Roma renascentista, a família mais temida da Europa transforma política, veneno, alianças dinásticas e guerra num jogo implacável de sobrevivência pelo trono.',
  },
  {
    id: 'br-o-irlandes',
    title: 'O Irlandês: Ouvi Dizer que Você Pinta Casas',
    originalTitle: 'I Heard You Paint Houses',
    author: 'Charles Brandt',
    publisher: 'Seoman',
    year: 2004,
    pages: 416,
    coverUrl: amz('8555031087'),
    genres: ['Crime Real', 'Máfia', 'Biografia'],
    resumo:
      'No fim da vida, o veterano de guerra e matador sindical Frank Sheeran confessa décadas de lealdade sangrenta à máfia americana e o preço solitário de executar ordens contra os próprios amigos.',
  },
  {
    id: 'br-estrada-para-perdicao',
    title: 'Estrada para Perdição',
    originalTitle: 'Road to Perdition',
    author: 'Max Allan Collins & Richard Piers Rayner',
    publisher: 'Panini',
    year: 1998,
    pages: 304,
    coverUrl: 'https://covers.openlibrary.org/b/id/2787567-L.jpg?default=false',
    genres: ['Graphic Novel', 'Máfia', 'Noir'],
    resumo:
      'Quando o filho pequeno testemunha uma execução e sua família é dizimada pelo próprio sindicato que ele servia, um matador silencioso da máfia inicia uma fuga sangrenta ao lado do menino.',
  },
  {
    id: 'br-agosto-fonseca',
    title: 'Agosto',
    originalTitle: 'Agosto',
    author: 'Rubem Fonseca',
    publisher: 'Nova Fronteira',
    year: 1990,
    pages: 352,
    coverUrl: amz('8522010684'),
    genres: ['Noir Brasileiro', 'Crime Político', 'História'],
    resumo:
      'No turbulento agosto de 1954 no Rio de Janeiro, o comissário incorruptível Alberto Mattos investiga um assassinato empresarial que se entrelaça às conspirações sangrentas do poder nacional.',
  },
  {
    id: 'br-poderoso-chefao',
    title: 'O Poderoso Chefão',
    originalTitle: 'The Godfather',
    author: 'Mario Puzo',
    publisher: 'Record',
    year: 1969,
    pages: 464,
    coverUrl: 'https://covers.openlibrary.org/b/id/14545491-L.jpg?default=false',
    genres: ['Máfia', 'Clássico', 'Poder & Família'],
    resumo:
      'Quando um atentado fere o patriarca Vito Corleone e deflagra uma guerra entre as cinco famílias de Nova York, o filho caçula Michael abandona a vida civil para erguer um império ainda mais implacável.',
  },
  {
    id: 'br-artista-da-fome',
    title: 'Um Artista da Fome',
    originalTitle: 'A Hunger Artist',
    author: 'Franz Kafka',
    publisher: 'Companhia das Letras',
    year: 1924,
    pages: 112,
    coverUrl: amz('8571647569'),
    genres: ['Clássico', 'Obsessão Artística', 'Existencial'],
    resumo:
      'Um jejuador profissional faz da própria inanição um espetáculo de rigor absoluto — revoltado quando o público perde o interesse e incapaz de explicar a obsessão que o impede de aceitar qualquer alimento comum.',
  },
  {
    id: 'br-requiem-para-um-sonho',
    title: 'Réquiem para um Sonho',
    originalTitle: 'Requiem for a Dream',
    author: 'Hubert Selby Jr.',
    publisher: 'Record',
    year: 1978,
    pages: 320,
    coverUrl: amz('655598337X'),
    genres: ['Drama Brutal', 'Psicológico', 'Obsessão'],
    resumo:
      'Em um ritmo sufocante e sem trégua no Brooklyn, quatro personagens perseguem ilusões de riqueza, amor e reconhecimento televisivo enquanto suas obsessões consomem cada pedaço de corpo e lucidez.',
  },
  {
    id: 'br-declinio-de-um-homem',
    title: 'Declínio de um Homem',
    originalTitle: 'No Longer Human',
    author: 'Osamu Dazai',
    publisher: 'Estação Liberdade',
    year: 1948,
    pages: 176,
    coverUrl: amz('8574482447'),
    genres: ['Drama Psicológico', 'Clássico Japonês', 'Alienação'],
    resumo:
      'Em três cadernos confessionais crus e cortantes, Yozo Oba narra como desde criança vestiu a máscara de palhaço para disfarçar o terror que sentia dos seres humanos, até afundar na autodestruição.',
  },
  {
    id: 'br-um-copo-de-colera',
    title: 'Um Copo de Cólera',
    originalTitle: 'Um Copo de Cólera',
    author: 'Raduan Nassar',
    publisher: 'Companhia das Letras',
    year: 1978,
    pages: 88,
    coverUrl: amz('8535923500'),
    genres: ['Clássico Brasileiro', 'Tensão Psicológica', 'Fúria'],
    resumo:
      'Em uma manhã sufocante numa chácara nos arredores de São Paulo, um incidente banal no jardim explode numa guerra verbal feroz e vertiginosa entre um homem orgulhoso e sua companheira.',
  },
  {
    id: 'br-amok-zweig',
    title: 'Amok',
    originalTitle: 'Amok',
    author: 'Stefan Zweig',
    publisher: 'Pushkin Press',
    year: 1922,
    pages: 128,
    coverUrl: amz('1901285669'),
    genres: ['Clássico', 'Obsessão', 'Drama Psicológico'],
    resumo:
      'Na escuridão do convés de um transatlântico vindo das Índias Orientais, um médico arruinado confessa a um estranho o episódio febril de orgulho, humilhação e frenesi que destruiu sua carreira e sua paz.',
  },
  {
    id: 'br-boa-noite-punpun',
    title: 'Boa Noite Punpun (Vol. 1)',
    originalTitle: 'Goodnight Punpun',
    author: 'Inio Asano',
    publisher: 'JBC',
    year: 2007,
    pages: 224,
    coverUrl: amz('8545709617'),
    genres: ['Mangá', 'Drama Psicológico', 'Trauma Familiar'],
    resumo:
      'Retratado como um pássaro minimalista em meio a um mundo hiper-realista, o garoto Punpun atravessa o colapso violento de sua família e o peso esmagador da culpa, da solidão e da vida adulta.',
  },
  {
    id: 'br-perturbacao-bernhard',
    title: 'Perturbação',
    originalTitle: 'Gargoyles',
    author: 'Thomas Bernhard',
    publisher: 'Companhia das Letras',
    year: 1967,
    pages: 208,
    coverUrl: amz('1400077559'),
    genres: ['Drama Psicológico', 'Loucura', 'Clássico'],
    resumo:
      'Acompanhando o pai médico em visitas clínicas pelas montanhas sombrias da Áustria, um jovem chega ao castelo de um príncipe insone cujo monólogo implacável expõe a decomposição da mente e da cultura.',
  },
  {
    id: 'br-o-tunel-sabato',
    title: 'O Túnel',
    originalTitle: 'The Tunnel',
    author: 'Ernesto Sabato',
    publisher: 'Planeta',
    year: 1948,
    pages: 160,
    coverUrl: amz('8535900454'),
    genres: ['Thriller Psicológico', 'Existencialismo', 'Obsessão'],
    resumo:
      'Da prisão, o pintor Juan Pablo Castel confessa friamente por que matou María Iribarne, a única pessoa que enxergou a pequena janela oculta em seu quadro — dissecando o abismo do ciúme e do isolamento.',
  },
  {
    id: 'br-solanin',
    title: 'Solanin',
    originalTitle: 'Solanin',
    author: 'Inio Asano',
    publisher: 'L&PM',
    year: 2006,
    pages: 432,
    coverUrl: amz('6556663395'),
    genres: ['Mangá', 'Música & Melancolia', 'Drama Urbano'],
    resumo:
      'Dois anos após sair da faculdade em Tóquio, um jovem casal dividido entre empregos sufocantes e o sonho de uma banda de rock enfrenta o peso cruel das escolhas adultas e uma perda súbita.',
  },
  {
    id: 'br-pais-dos-cegos',
    title: 'O País dos Cegos',
    originalTitle: 'The Country of the Blind',
    author: 'H. G. Wells',
    publisher: 'Principis',
    year: 1904,
    pages: 128,
    coverUrl: amz('8537818194'),
    genres: ['Ficção Científica', 'Alegoria', 'Clássico'],
    resumo:
      'Um alpinista perdido cai em um vale isolado nos Andes onde todos os habitantes perderam a visão há quinze gerações — e descobre que enxergar ali não é um poder, mas uma anomalia perigosa a ser corrigida.',
  },
  {
    id: 'br-o-perseguidor',
    title: 'O Perseguidor',
    originalTitle: 'The Pursuer',
    author: 'Julio Cortázar',
    publisher: 'Cosac Naify',
    year: 1959,
    pages: 128,
    coverUrl: amz('8540502259'),
    genres: ['Música & Jazz', 'Drama Existencial', 'Clássico'],
    resumo:
      'Inspirado no saxofonista Charlie Parker em Paris, retrata os últimos meses febris de um gênio do jazz obcecado em dobrar o tempo através da música enquanto seu biógrafo tenta traduzir sua genialidade.',
  },
  {
    id: 'br-na-praia-mcewan',
    title: 'Na Praia',
    originalTitle: 'On Chesil Beach',
    author: 'Ian McEwan',
    publisher: 'Companhia das Letras',
    year: 2007,
    pages: 168,
    coverUrl: amz('8535910425'),
    genres: ['Drama Humano', 'Despedida', 'Psicológico'],
    resumo:
      'Em uma noite decisiva de 1962 num hotel à beira da costa inglesa, dois jovens apaixonados veem medos não ditos e orgulho ferido transformarem um único mal-entendido em uma despedida irreversível.',
  },
  {
    id: 'br-artista-mundo-flutuante',
    title: 'Um Artista do Mundo Flutuante',
    originalTitle: 'An Artist of the Floating World',
    author: 'Kazuo Ishiguro',
    publisher: 'Companhia das Letras',
    year: 1986,
    pages: 224,
    coverUrl: amz('8535931058'),
    genres: ['Drama', 'Memória & Culpa', 'Arte'],
    resumo:
      'No Japão devastado do pós-guerra, um pintor outrora celebrado revisita os antigos bairros boêmios e suas escolhas artísticas passadas, confrontando o abismo entre o orgulho do ofício e o arrependimento.',
  },
  {
    id: 'br-trevas-exteriores',
    title: 'Trevas Exteriores',
    originalTitle: 'Outer Dark',
    author: 'Cormac McCarthy',
    publisher: 'Alfaguara',
    year: 1968,
    pages: 224,
    coverUrl: 'https://covers.openlibrary.org/b/id/9296903-L.jpg?default=false',
    genres: ['Gótico Sulista', 'Horror Moral', 'Clássico'],
    resumo:
      'Após um jovem abandonar o filho recém-nascido na floresta dos Apalaches e a irmã partir pelas estradas à procura da criança, três andarilhos silenciosos e implacáveis seguem o rastro deles deixando morte por onde passam.',
  },
  {
    id: 'br-filho-de-deus',
    title: 'Filho de Deus',
    originalTitle: 'Child of God',
    author: 'Cormac McCarthy',
    publisher: 'Alfaguara',
    year: 1973,
    pages: 192,
    coverUrl: 'https://covers.openlibrary.org/b/id/9158768-L.jpg?default=false',
    genres: ['Gótico Sulista', 'Brutalismo', 'Drama Sombrio'],
    resumo:
      'Expulso de sua terra natal nas montanhas do Tennessee, o pária solitário Lester Ballard recua progressivamente da sociedade para cavernas subterrâneas, revelando a face nua da degradação humana.',
  },
  {
    id: 'br-hellraiser',
    title: 'Hellraiser: Renascido do Inferno',
    originalTitle: 'The Hellbound Heart',
    author: 'Clive Barker',
    publisher: 'DarkSide',
    year: 1986,
    pages: 192,
    coverUrl: amz('8566636694'),
    genres: ['Horror Visceral', 'Fantasia Sombria', 'Transgressivo'],
    resumo:
      'Cansado dos prazeres comuns, o hedonista Frank Cotton resolve o enigma de uma caixa-quebra-cabeça oriental e invoca os Cenobitas — exploradores frios da dor e da carne além dos limites humanos.',
  },
  {
    id: 'br-diabo-de-cada-dia',
    title: 'O Mal Nosso de Cada Dia',
    originalTitle: 'The Devil All the Time',
    author: 'Donald Ray Pollock',
    publisher: 'DarkSide',
    year: 2011,
    pages: 320,
    coverUrl: amz('8594541864'),
    genres: ['Gótico Sulista', 'Crime Sombrio', 'Drama Brutal'],
    resumo:
      'Entre o pós-guerra e os anos 1960 nas estradas rurais de Ohio e Virgínia Ocidental, um veterano atormentado, pregadores fanáticos, um xerife corrupto e um casal de assassinos cruzam destinos sem piedade.',
  },
  {
    id: 'br-homem-bom-dificil',
    title: 'Um Homem Bom é Difícil de Encontrar',
    originalTitle: 'A Good Man Is Hard to Find',
    author: 'Flannery O\'Connor',
    publisher: 'Nova Fronteira',
    year: 1955,
    pages: 256,
    coverUrl: amz('8520942679'),
    genres: ['Gótico Sulista', 'Contos', 'Ironia Sombria'],
    resumo:
      'Narrativas secas e cortantes do sul americano onde famílias comuns, hipócritas e arrogantes dão de cara em estradas desertas com criminosos filósofos e acertos de contas implacáveis.',
  },
  {
    id: 'br-riso-vermelho',
    title: 'O Riso Vermelho e O Rei Fome',
    originalTitle: 'Krasny Smekh',
    author: 'Leonid Andrêiev',
    publisher: 'Carambaia',
    year: 1904,
    pages: 240,
    coverUrl: amz('6554611134'),
    genres: ['Horror Psicológico', 'Anti-Guerra', 'Clássico Russo'],
    resumo:
      'Fragmentos do diário de um soldado na frente de batalha e de seu irmão na retaguarda revelam como o horror da guerra moderna se transforma em uma loucura contagiosa e sem redenção.',
  },
  {
    id: 'br-grande-deus-pa',
    title: 'O Grande Deus Pã',
    originalTitle: 'The Great God Pan',
    author: 'Arthur Machen',
    publisher: 'DarkSide',
    year: 1894,
    pages: 128,
    coverUrl: amz('6556923206'),
    genres: ['Horror Cósmico', 'Gótico', 'Clássico'],
    resumo:
      'Uma cirurgia cerebral experimental destinada a rasgar o véu da percepção humana desencadeia, anos depois em Londres, uma trilha de suicídios inexplicáveis e o terror diante de uma presença ancestral.',
  },
  {
    id: 'br-300-miller',
    title: '300',
    originalTitle: '300',
    author: 'Frank Miller & Lynn Varley',
    publisher: 'Devir',
    year: 1998,
    pages: 88,
    coverUrl: amz('6555140690'),
    genres: ['Graphic Novel', 'Guerra', 'Orgulho & Disciplina'],
    resumo:
      'Recusando dobrar os joelhos diante do império persa, o rei Leônidas conduz trezentos espartanos forjados na dor desde a infância até o estreito das Termópilas numa defesa suicida de honra inegociável.',
  },
  {
    id: 'br-o-duelo-conrad',
    title: 'Os Duelistas',
    originalTitle: 'The Duel',
    author: 'Joseph Conrad',
    publisher: 'L&PM',
    year: 1908,
    pages: 128,
    coverUrl: amz('8525417874'),
    genres: ['Clássico', 'Rivalidade', 'Honra & Orgulho'],
    resumo:
      'Por causa de uma ofensa mesquinha nas guerras napoleônicas, dois oficiais de cavalaria travam uma série obsessiva de duelos ao longo de dezesseis anos, presos a um orgulho que nenhum dos dois ousa quebrar.',
  },
  {
    id: 'br-tempestades-de-aco',
    title: 'Tempestades de Aço',
    originalTitle: 'Storm of Steel',
    author: 'Ernst Jünger',
    publisher: 'Cosac Naify',
    year: 1920,
    pages: 336,
    coverUrl: amz('8540503026'),
    genres: ['Guerra', 'Memórias', 'Clássico'],
    resumo:
      'Relato seco, hipnótico e visceral da frente ocidental escrito a partir dos diários de trincheira de um oficial que atravessou quatro anos de artilharia encarando o combate como prova extrema de temperamento.',
  },
  {
    id: 'br-cavaleiro-inexistente',
    title: 'O Cavaleiro Inexistente',
    originalTitle: 'The Nonexistent Knight',
    author: 'Italo Calvino',
    publisher: 'Companhia das Letras',
    year: 1959,
    pages: 128,
    coverUrl: amz('8535906797'),
    genres: ['Fábula Filosófica', 'Sátira', 'Disciplina'],
    resumo:
      'No exército de Carlos Magno, o guerreiro mais disciplinado, impecável e orgulhoso de todas as fileiras é Agilulfo — uma armadura branca perfeitamente vazia mantida de pé apenas pela força de vontade.',
  },
  {
    id: 'br-musica-do-acaso',
    title: 'A Música do Acaso',
    originalTitle: 'The Music of Chance',
    author: 'Paul Auster',
    publisher: 'Companhia das Letras',
    year: 1990,
    pages: 224,
    coverUrl: 'https://covers.openlibrary.org/b/id/4036809-L.jpg?default=false',
    genres: ['Drama Psicológico', 'Alegoria Sombria', 'Suspense'],
    resumo:
      'Após perderem tudo numa partida de pôquer contra dois milionários excêntricos numa mansão isolada, um ex-bombeiro e um prodígio das cartas são obrigados a erguer um muro monumental de pedras para quitar a dívida.',
  },
  {
    id: 'br-nausicaa-vol1',
    title: 'Nausicaä do Vale do Vento (Vol. 1)',
    originalTitle: 'Nausicaä of the Valley of the Wind',
    author: 'Hayao Miyazaki',
    publisher: 'JBC',
    year: 1984,
    pages: 136,
    coverUrl: amz('6555942525'),
    genres: ['Mangá', 'Ecologia Sombria', 'Ficção Científica'],
    resumo:
      'Mil anos após o colapso industrial envenenar a Terra com o Mar da Corrupção habitado por insetos colossais, a princesa guerreira Nausicaä tenta impedir que impérios rivais despertem armas antigas contra a floresta.',
  },
  {
    id: 'br-os-salgueiros',
    title: 'Os Salgueiros',
    originalTitle: 'The Willows',
    author: 'Algernon Blackwood',
    publisher: 'Ex Machina',
    year: 1907,
    pages: 112,
    coverUrl: 'https://covers.openlibrary.org/b/id/2751803-L.jpg?default=false',
    genres: ['Horror Cósmico', 'Natureza Selvagem', 'Clássico'],
    resumo:
      'Descendo o Danúbio de canoa por um pântano deserto de areia e salgueiros, dois viajantes acampam numa ilha remota e sentem forças ancestrais da natureza se fechando ao redor de sua tenda.',
  },
  {
    id: 'br-mushishi-vol1',
    title: 'Mushishi (Vol. 1)',
    originalTitle: 'Mushishi',
    author: 'Yuki Urushibara',
    publisher: 'NewPOP',
    year: 2000,
    pages: 224,
    coverUrl: amz('8583623546'),
    genres: ['Mangá', 'Folclore Natural', 'Contemplativo Sombrio'],
    resumo:
      'Caminhando pelas montanhas enevoadas do Japão rural, o andarilho Ginko estuda os Mushi — formas primordiais de vida invisíveis à maioria dos homens que habitam a fronteira entre a natureza e os vilarejos.',
  },
  {
    id: 'br-o-wendigo',
    title: 'O Wendigo',
    originalTitle: 'The Wendigo',
    author: 'Algernon Blackwood',
    publisher: 'Ex Machina',
    year: 1910,
    pages: 112,
    coverUrl: 'https://covers.openlibrary.org/b/id/854437-L.jpg?default=false',
    genres: ['Horror', 'Natureza Selvagem', 'Sobrevivência'],
    resumo:
      'Em uma expedição de caça nas florestas congeladas do Canadá, um guia experiente sucumbe ao chamado hipnótico de um espírito primordial da mata que devora quem ousa invadir seu território.',
  },
  {
    id: 'br-segredo-bosque-velho',
    title: 'O Segredo do Bosque Velho',
    originalTitle: 'The Secret of the Old Woods',
    author: 'Dino Buzzati',
    publisher: 'Nova Fronteira',
    year: 1935,
    pages: 160,
    coverUrl: amz('8804803010'),
    genres: ['Fábula Sombria', 'Natureza & Ambição', 'Clássico'],
    resumo:
      'Ao herdar uma floresta ancestral intocada, o coronel Procolo decide derrubar todas as árvores por lucro e poder — ignorando que cada tronco abriga gênios antigos e o vento guarda vingança.',
  },
  {
    id: 'br-velho-romances-amor',
    title: 'O Velho que Lia Romances de Amor',
    originalTitle: 'The Old Man Who Read Love Stories',
    author: 'Luis Sepúlveda',
    publisher: 'Companhia das Letras',
    year: 1989,
    pages: 128,
    coverUrl: 'https://covers.openlibrary.org/b/id/15632997-L.jpg?default=false',
    genres: ['Natureza Selvagem', 'Caçada', 'Drama'],
    resumo:
      'Num povoado remoto da Amazônia equatoriana, um velho conhecedor da selva é forçado pelo prefeito ganancioso a caçar uma onça enfurecida pela morte dos filhotes nas mãos de caçadores estrangeiros.',
  },
  {
    id: 'br-sobrevivente-palahniuk',
    title: 'Sobrevivente',
    originalTitle: 'Survivor',
    author: 'Chuck Palahniuk',
    publisher: 'LeYa',
    year: 1999,
    pages: 288,
    coverUrl: amz('8580444551'),
    genres: ['Sátira Sombria', 'Transgressivo', 'Anticonsumismo'],
    resumo:
      'Com um Boeing 747 vazio em piloto automático rumo à queda, o último remanescente de um culto suicida narra para a caixa-preta como a mídia o fabricou em messias instantâneo antes do colapso.',
  },
  {
    id: 'br-abaixo-de-zero',
    title: 'Abaixo de Zero',
    originalTitle: 'Less Than Zero',
    author: 'Bret Easton Ellis',
    publisher: 'L&PM',
    year: 1985,
    pages: 208,
    coverUrl: amz('8525425109'),
    genres: ['Niilismo', 'Drama Urbano', 'Sátira Fria'],
    resumo:
      'Ao voltar para Los Angeles nas férias de Natal, um universitário atravessa festas intermináveis, carros de luxo e excessos vazios sob uma apatia moral cada vez mais perturbadora.',
  },
  {
    id: 'br-trainspotting',
    title: 'Trainspotting',
    originalTitle: 'Trainspotting',
    author: 'Irvine Welsh',
    publisher: 'Rocco',
    year: 1993,
    pages: 368,
    coverUrl: amz('8532517730'),
    genres: ['Transgressivo', 'Humor Ácido', 'Submundo'],
    resumo:
      'Nos subúrbios cinzentos de Edimburgo, Mark Renton e seus amigos recusam o roteiro confortável do consumo burguês, mergulhando numa espiral furiosa de heroína, golpes e humor corrosivo.',
  },
  {
    id: 'br-crash-ballard',
    title: 'Crash',
    originalTitle: 'Crash',
    author: 'J. G. Ballard',
    publisher: 'Companhia das Letras',
    year: 1973,
    pages: 224,
    coverUrl: amz('8535910808'),
    genres: ['Transgressivo', 'Psicológico', 'Ficção Urbana'],
    resumo:
      'Depois de sobreviver a uma colisão frontal nas vias expressas de Londres, um homem se envolve com um grupo subterrâneo obcecado pelo choque entre carne humana, metal retorcido e espetáculo moderno.',
  },
  {
    id: 'br-desespero-nabokov',
    title: 'Desespero',
    originalTitle: 'Despair',
    author: 'Vladimir Nabokov',
    publisher: 'Alfaguara',
    year: 1934,
    pages: 224,
    coverUrl: amz('0679723439'),
    genres: ['Thriller Psicológico', 'Duplo', 'Humor Negro'],
    resumo:
      'Convencido de ter encontrado um mendigo que seria sua cópia física absoluta, um empresário narcisista e à beira da falência planeja o assassinato perfeito como se fosse uma grande obra de arte.',
  },
  {
    id: 'br-ilha-de-concreto',
    title: 'Ilha de Concreto',
    originalTitle: 'Concrete Island',
    author: 'J. G. Ballard',
    publisher: 'Companhia das Letras',
    year: 1974,
    pages: 192,
    coverUrl: 'https://covers.openlibrary.org/b/id/224863-L.jpg?default=false',
    genres: ['Drama Psicológico', 'Sobrevivência Urbana', 'Distopia'],
    resumo:
      'Após um pneu estourar em alta velocidade, um arquiteto cai com o carro em uma ilha de concreto abandonada no meio de três rodovias de Londres, cercado por milhares de motoristas que jamais olham para baixo.',
  },
  {
    id: 'br-o-cobrador',
    title: 'O Cobrador',
    originalTitle: 'O Cobrador',
    author: 'Rubem Fonseca',
    publisher: 'Nova Fronteira',
    year: 1979,
    pages: 176,
    coverUrl: amz('6556401684'),
    genres: ['Contos', 'Noir Brasileiro', 'Fúria Urbana'],
    resumo:
      'Narrativas cortantes lideradas pelo monólogo implacável de um homem marginalizado que decide cobrar com sangue, nas ruas da cidade, tudo o que julga que a sociedade lhe deve.',
  },
  {
    id: 'br-preacher-vol1',
    title: 'Preacher: A Caminho do Texas',
    originalTitle: 'Preacher: Gone to Texas',
    author: 'Garth Ennis & Steve Dillon',
    publisher: 'Panini',
    year: 1995,
    pages: 200,
    coverUrl: amz('6525908213'),
    genres: ['Graphic Novel', 'Western Sombrio', 'Sátira Visceral'],
    resumo:
      'Possuído por uma entidade nascida do choque entre o céu e o inferno que massacra sua congregação, um pastor decadente atravessa o oeste americano em busca de Deus para cobrá-lo cara a cara.',
  },
  {
    id: 'br-feliz-ano-novo',
    title: 'Feliz Ano Novo',
    originalTitle: 'Feliz Ano Novo',
    author: 'Rubem Fonseca',
    publisher: 'Nova Fronteira',
    year: 1975,
    pages: 160,
    coverUrl: amz('8571640696'),
    genres: ['Contos', 'Noir Brasileiro', 'Brutalismo'],
    resumo:
      'Quinze contos secos, cínicos e explosivos sobre assaltos em mansões, lutadores de rua, executivos cínicos e a fenda brutal entre a elite e o submundo urbano.',
  },
  {
    id: 'br-cafe-dos-campeoes',
    title: 'Café da Manhã dos Campeões',
    originalTitle: 'Breakfast of Champions',
    author: 'Kurt Vonnegut',
    publisher: 'Intrínseca',
    year: 1973,
    pages: 304,
    coverUrl: amz('8551005804'),
    genres: ['Sátira', 'Niilismo', 'Ficção Científica'],
    resumo:
      'Um vendedor de carros à beira do colapso leva ao pé da letra um romance obscuro que afirma que todos ao redor são robôs sem livre-arbítrio — enquanto o próprio autor decide invadir o universo que criou.',
  },
  {
    id: 'br-planetary',
    title: 'Planetary: Todo o Mundo e Outras Histórias',
    originalTitle: 'Planetary: All Over the World and Other Stories',
    author: 'Warren Ellis & John Cassaday',
    publisher: 'Panini',
    year: 1999,
    pages: 176,
    coverUrl: amz('8583684227'),
    genres: ['Graphic Novel', 'Sci-Fi Cósmico', 'Mistério'],
    resumo:
      'Uma equipe de arqueólogos do impossível atravessa o planeta desenterrando naves interdimensionais, monstros esquecidos e conspirações científicas mantidas ocultas da humanidade durante todo o século XX.',
  },
  {
    id: 'br-kentukis',
    title: 'Kentukis',
    originalTitle: 'Little Eyes',
    author: 'Samanta Schweblin',
    publisher: 'Todavia',
    year: 2018,
    pages: 224,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication115/v4/5a/18/8a/5a188a25-fe24-53b2-f082-17683a2ee080/1034512101.jpg/600x900bb.jpg',
    genres: ['Ficção Especulativa', 'Vigilância', 'Suspense'],
    resumo:
      'Pequenos robôs com câmeras conectados aleatoriamente a desconhecidos do outro lado do mundo invadem casas ao redor do planeta, dissolvendo intimidade, voyeurismo e controle em uma rede perturbadora.',
  },
  {
    id: 'br-aranha-mcgrath',
    title: 'Aranha',
    originalTitle: 'Spider',
    author: 'Patrick McGrath',
    publisher: 'Companhia das Letras',
    year: 1990,
    pages: 240,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication6/v4/dc/ed/0c/dced0c5c-1092-50d5-0157-9fab7bc34eb5/9781501125409.jpg/600x900bb.jpg',
    genres: ['Thriller Psicológico', 'Paranoia', 'Gótico Urbano'],
    resumo:
      'Recém-saído de décadas num hospital psiquiátrico, Dennis Cleg volta ao bairro operário de sua infância em Londres para anotar em um caderno a memória de um crime doméstico que sua mente insiste em distorcer.',
  },
  {
    id: 'br-pines',
    title: 'Pines (Wayward Pines)',
    originalTitle: 'Pines',
    author: 'Blake Crouch',
    publisher: 'Arqueiro',
    year: 2012,
    pages: 320,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication112/v4/29/b1/bd/29b1bdb0-38af-e63f-343f-fbf6a80f9b8d/9780593598337.d.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Suspense', 'Mistério'],
    resumo:
      'Após um acidente de carro, o agente federal Ethan Burke desperta em uma cidade idílica nas montanhas de Idaho onde ninguém consegue telefonar para fora e uma cerca eletrificada guarda o segredo do lugar.',
  },
  {
    id: 'br-o-jardineiro-fiel',
    title: 'O Jardineiro Fiel',
    originalTitle: 'The Constant Gardener',
    author: 'John le Carré',
    publisher: 'Record',
    year: 2001,
    pages: 432,
    coverUrl: amz('8501062502'),
    genres: ['Thriller Político', 'Espionagem', 'Investigação'],
    resumo:
      'Após o assassinato brutal da esposa ativista no norte do Quênia, um discreto diplomata britânico descobre o silêncio cúmplice de seu próprio governo diante de testes farmacêuticos criminosos.',
  },
  {
    id: 'br-o-horla',
    title: 'O Horla',
    originalTitle: 'The Horla',
    author: 'Guy de Maupassant',
    publisher: 'L&PM',
    year: 1887,
    pages: 112,
    coverUrl: 'https://covers.openlibrary.org/b/id/741799-L.jpg?default=false',
    genres: ['Horror Psicológico', 'Paranoia', 'Clássico'],
    resumo:
      'Em entradas de diário cada vez mais febris, um homem isolado às margens do Sena percebe que uma entidade invisível divide sua casa, bebe sua água à noite e começa a dominar sua própria vontade.',
  },
  {
    id: 'br-valis',
    title: 'VALIS',
    originalTitle: 'VALIS',
    author: 'Philip K. Dick',
    publisher: 'Aleph',
    year: 1981,
    pages: 288,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication125/v4/cc/68/be/cc68bef6-9343-86bb-4bc1-5647a20d5de8/1011451349.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Metafísica', 'Paranoia'],
    resumo:
      'Atingido por um feixe de luz rosa que lhe revela que o tempo histórico parou há dois mil anos e o mundo visível é uma prisão projetada, Horselover Fat tenta decifrar os sinais de uma inteligência oculta.',
  },
  {
    id: 'br-labirinto-da-morte',
    title: 'O Labirinto da Morte',
    originalTitle: 'A Maze of Death',
    author: 'Philip K. Dick',
    publisher: 'Aleph',
    year: 1970,
    pages: 240,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication126/v4/3f/fd/54/3ffd54f6-f797-a6ba-b478-fa509f918709/1041461839.jpg/600x900bb.jpg',
    genres: ['Ficção Científica', 'Paranoia', 'Realidade Simulada'],
    resumo:
      'Quatorze colonos isolados no remoto planeta Delmak-O perdem contato com a base e passam a ser assassinados um a um em meio a aparições e comunicações impossíveis que rasgam a lógica do lugar.',
  },
  {
    id: 'br-parasyte-vol1',
    title: 'Parasyte (Vol. 1)',
    originalTitle: 'Parasyte',
    author: 'Hitoshi Iwaaki',
    publisher: 'JBC',
    year: 1990,
    pages: 288,
    coverUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Publication221/v4/f4/8f/5b/f48f5b4b-d567-d46d-f6a8-7c707f70b4ce/1052949474.jpg/600x900bb.jpg',
    genres: ['Mangá', 'Horror Sci-Fi', 'Filosófico'],
    resumo:
      'Esporos alienígenas descem na madrugada para invadir cérebros humanos e devorar nossa espécie com frieza lógica — mas um parasita falha e assume apenas a mão direita de um estudante.',
  },
  {
    id: 'br-meninos-do-brasil',
    title: 'Os Meninos do Brasil',
    originalTitle: 'The Boys from Brazil',
    author: 'Ira Levin',
    publisher: 'DarkSide',
    year: 1976,
    pages: 288,
    coverUrl: amz('1605981303'),
    genres: ['Thriller', 'Ficção Científica', 'Conspiração'],
    resumo:
      'Em São Paulo, um jovem espião grava uma reunião clandestina revelando a ordem de assassinar noventa e quatro funcionários públicos idosos ao redor do mundo em datas exatas — peça de um experimento sinistro.',
  },
  {
    id: 'br-esposas-stepford',
    title: 'As Esposas de Stepford',
    originalTitle: 'The Stepford Wives',
    author: 'Ira Levin',
    publisher: 'DarkSide',
    year: 1972,
    pages: 160,
    coverUrl: amz('8528610721'),
    genres: ['Ficção Científica', 'Thriller Psicológico', 'Sátira Sombria'],
    resumo:
      'Ao se mudar para um subúrbio impecável de Connecticut, uma fotógrafa percebe que todas as esposas locais parecem submissas demais — e que a mudança acontece logo após visitarem a associação masculina da cidade.',
  },
  {
    id: 'br-donnie-brasco',
    title: 'Donnie Brasco',
    originalTitle: 'Donnie Brasco: My Undercover Life in the Mafia',
    author: 'Joseph D. Pistone',
    publisher: 'Record',
    year: 1988,
    pages: 416,
    coverUrl: 'https://covers.openlibrary.org/b/id/4123263-L.jpg?default=false',
    genres: ['Crime Real', 'Máfia', 'Infiltração'],
    resumo:
      'Durante seis anos infiltrado na família Bonanno, um agente federal convive diariamente com a paranoia, os códigos de honra distorcidos e o risco constante de ser executado pelos próprios colegas.',
  },
  {
    id: 'br-zerozerozero',
    title: 'ZeroZeroZero',
    originalTitle: 'ZeroZeroZero',
    author: 'Roberto Saviano',
    publisher: 'Companhia das Letras',
    year: 2013,
    pages: 416,
    coverUrl: amz('8535924825'),
    genres: ['Crime Real', 'Investigação', 'Poder'],
    resumo:
      'Dos cartéis mexicanos às famílias calabresas e aos bancos europeus, um mapa cortante e cinematográfico do império global erguido sobre o tráfico e a violência calculada.',
  },
  {
    id: 'br-da-russia-com-amor',
    title: 'Da Rússia com Amor',
    originalTitle: 'From Russia, with Love',
    author: 'Ian Fleming',
    publisher: 'Alfaguara',
    year: 1957,
    pages: 288,
    coverUrl: amz('8579622301'),
    genres: ['Espionagem', 'Guerra Fria', 'Thriller'],
    resumo:
      'Para desmoralizar o serviço secreto britânico, a agência soviética SMERSH arma uma isca perfeita em Istambul com uma máquina decodificadora e seu assassino mais frio para executar James Bond.',
  },
  {
    id: 'br-americano-tranquilo',
    title: 'O Americano Tranquilo',
    originalTitle: 'The Quiet American',
    author: 'Graham Greene',
    publisher: 'Biblioteca Azul',
    year: 1955,
    pages: 224,
    coverUrl: amz('8525059188'),
    genres: ['Espionagem', 'Drama Político', 'Clássico'],
    resumo:
      'Na Saigon conflagrada dos anos 1950, um correspondente britânico cínico observa com crescente alarme a chegada de um jovem agente americano idealista cujos planos secretos deixam bombas nas praças.',
  },
  {
    id: 'br-a-grande-arte',
    title: 'A Grande Arte',
    originalTitle: 'High Art',
    author: 'Rubem Fonseca',
    publisher: 'Nova Fronteira',
    year: 1983,
    pages: 304,
    coverUrl: 'https://covers.openlibrary.org/b/id/10240729-L.jpg?default=false',
    genres: ['Noir Brasileiro', 'Thriller', 'Submundo'],
    resumo:
      'Ao investigar a morte de mulheres marcadas com a letra P, o advogado erudito Mandrake mergulha em uma rede de milionários, cassinos e mestres da luta com facas entre o Rio e a fronteira boliviana.',
  },
  {
    id: 'br-teatro-grotesco',
    title: 'Teatro Grotesco',
    originalTitle: 'Teatro Grottesco',
    author: 'Thomas Ligotti',
    publisher: 'Virgin Books',
    year: 2006,
    pages: 288,
    coverUrl: 'https://covers.openlibrary.org/b/id/13742751-L.jpg?default=false',
    genres: ['Horror Filosófico', 'Weird Fiction', 'Niilismo'],
    resumo:
      'Contos hipnóticos de cidades cinzentas, corporações absurdas e marionetes inquietantes que transformam o vazio da consciência humana num pesadelo metafísico — inspiração direta de True Detective.',
  },
  {
    id: 'br-o-pescador-langan',
    title: 'O Pescador',
    originalTitle: 'The Fisherman',
    author: 'John Langan',
    publisher: 'DarkSide',
    year: 2016,
    pages: 320,
    coverUrl: amz('655598189X'),
    genres: ['Horror Cósmico', 'Luto', 'Weird Fiction'],
    resumo:
      'Unidos pelo luto recente, dois viúvos buscam silêncio pescando no isolado Riacho do Holandês — e ouvem numa lanchonete a história antiga de um pacto sinistro escondido sob aquelas águas escuras.',
  },
  {
    id: 'br-gideon-falls-vol1',
    title: 'Gideon Falls: O Celeiro Negro',
    originalTitle: 'Gideon Falls: The Black Barn',
    author: 'Jeff Lemire & Andrea Sorrentino',
    publisher: 'Mino',
    year: 2018,
    pages: 160,
    coverUrl: amz('8569032412'),
    genres: ['Graphic Novel', 'Horror Cósmico', 'Mistério'],
    resumo:
      'Um jovem recluso obcecado por fragmentos de madeira encontrados no lixo da cidade e um padre caído em desgraça numa cidadezinha rural têm suas mentes conectadas pela lenda sombria do Celeiro Negro.',
  },
  {
    id: 'br-sombra-sobre-innsmouth',
    title: 'A Sombra sobre Innsmouth',
    originalTitle: 'The Shadow over Innsmouth',
    author: 'H. P. Lovecraft',
    publisher: 'Hedra',
    year: 1936,
    pages: 160,
    coverUrl: 'https://covers.openlibrary.org/b/id/8852325-L.jpg?default=false',
    genres: ['Horror Cósmico', 'Investigação', 'Clássico'],
    resumo:
      'Em uma viagem solitária pela costa da Nova Inglaterra, um jovem desembarca na decadente cidade portuária de Innsmouth, cujos moradores de feições estranhas guardam um pacto abissal com o oceano.',
  },
  {
    id: 'br-legiao-blatty',
    title: 'Legião',
    originalTitle: 'Legion',
    author: 'William Peter Blatty',
    publisher: 'DarkSide',
    year: 1983,
    pages: 288,
    coverUrl: amz('8594540337'),
    genres: ['Thriller Policial', 'Horror Teológico', 'Mistério'],
    resumo:
      'O detetive filósofo William Kinderman investiga uma série de assassinatos ritualísticos em Georgetown que carregam a assinatura exata de um serial killer executado quinze anos antes.',
  },
  {
    id: 'br-boneco-de-neve',
    title: 'O Boneco de Neve',
    originalTitle: 'The Snowman',
    author: 'Jo Nesbø',
    publisher: 'Record',
    year: 2007,
    pages: 416,
    coverUrl: amz('8501094803'),
    genres: ['Thriller Nórdico', 'Investigação', 'Noir'],
    resumo:
      'Quando a primeira neve cai em Oslo e um boneco de neve aparece no jardim mirando a janela de uma mulher desaparecida, o detetive atormentado Harry Hole percebe estar diante do primeiro serial killer da Noruega.',
  },
  {
    id: 'br-justiceiro-bem-vindo',
    title: 'Justiceiro: Bem-Vindo de Volta, Frank',
    originalTitle: 'The Punisher: Welcome Back, Frank',
    author: 'Garth Ennis & Steve Dillon',
    publisher: 'Panini',
    year: 2000,
    pages: 296,
    coverUrl: amz('0785157166'),
    genres: ['Graphic Novel', 'Vigilantismo', 'Crime Sombrio'],
    resumo:
      'Retornando às ruas de Nova York sem ilusões sobre justiça ou redenção, Frank Castle trava uma guerra unilateral e implacável contra a família criminosa Gnucci e seus assassinos de aluguel.',
  },
  {
    id: 'br-o-matador',
    title: 'O Matador',
    originalTitle: 'The Killer',
    author: 'Patrícia Melo',
    publisher: 'Companhia das Letras',
    year: 1995,
    pages: 208,
    coverUrl: amz('8571644977'),
    genres: ['Noir Brasileiro', 'Crime', 'Psicológico'],
    resumo:
      'Uma aposta banal num bar transforma o jovem Máiquel em um assassino respeitado na periferia de São Paulo, arrastando-o para uma espiral de dinheiro sujo, paranoia e isolamento moral.',
  },
  {
    id: 'br-jantar-secreto',
    title: 'Jantar Secreto',
    originalTitle: 'Jantar Secreto',
    author: 'Raphael Montes',
    publisher: 'Companhia das Letras',
    year: 2016,
    pages: 368,
    coverUrl: amz('8535928359'),
    genres: ['Thriller Sombrio', 'Suspense Brasileiro', 'Transgressivo'],
    resumo:
      'Afogados em dívidas em Copacabana, quatro amigos decidem organizar jantares clandestinos exclusivos para a alta sociedade carioca servindo um cardápio proibido que os arrasta para um abismo moral.',
  },
  {
    id: 'br-audicao-murakami',
    title: 'Audição',
    originalTitle: 'Audition',
    author: 'Ryu Murakami',
    publisher: 'DarkSide',
    year: 1997,
    pages: 192,
    coverUrl: amz('6555981598'),
    genres: ['Horror Psicológico', 'Thriller Japonês', 'Suspense'],
    resumo:
      'Um produtor viúvo usa uma falsa seleção de elenco para escolher uma nova companheira — e fica fascinado por uma jovem quieta e impecável cujas referências no currículo começam a desaparecer misteriosamente.',
  },
  {
    id: 'br-psicose-bloch',
    title: 'Psicose',
    originalTitle: 'Psycho',
    author: 'Robert Bloch',
    publisher: 'DarkSide',
    year: 1959,
    pages: 208,
    coverUrl: amz('8566636155'),
    genres: ['Horror Psicológico', 'Suspense', 'Clássico'],
    resumo:
      'Fugindo sob a chuva após desviar dinheiro do chefe, Mary Crane busca abrigo no isolado Motel Bates, gerenciado pelo tímido Norman e pela presença sufocante de sua mãe na casa sobre a colina.',
  },
  {
    id: 'br-cadeira-humana',
    title: 'A Cadeira Humana e Outros Contos',
    originalTitle: 'Japanese Tales of Mystery and Imagination',
    author: 'Edogawa Ranpo',
    publisher: 'Estação Liberdade',
    year: 1925,
    pages: 224,
    coverUrl: 'https://covers.openlibrary.org/b/id/578296-L.jpg?default=false',
    genres: ['Horror Psicológico', 'Mistério Japonês', 'Macabro'],
    resumo:
      'Narrativas perturbadoras de perversão estética, artesãos ocultos dentro de móveis, quartos de espelhos e crimes engenhosos do grande mestre do mistério sombrio japonês.',
  },
  {
    id: 'br-pacto-sinistro',
    title: 'Pacto Sinistro',
    originalTitle: 'Strangers on a Train',
    author: 'Patricia Highsmith',
    publisher: 'Ediouro',
    year: 1950,
    pages: 304,
    coverUrl: amz('8500020253'),
    genres: ['Thriller Psicológico', 'Suspense', 'Noir'],
    resumo:
      'Durante uma viagem de trem, um arquiteto perturbado ouve de um estranho carismático a proposta teórica do crime perfeito: trocar assassinatos sem motivo aparente — até a teoria virar pesadelo real.',
  },
  {
    id: 'br-dias-perfeitos',
    title: 'Dias Perfeitos',
    originalTitle: 'Perfect Days',
    author: 'Raphael Montes',
    publisher: 'Companhia das Letras',
    year: 2014,
    pages: 280,
    coverUrl: amz('8535924019'),
    genres: ['Thriller Psicológico', 'Suspense Brasileiro', 'Obsessão'],
    resumo:
      'Téo, um estudante de medicina solitário e metódico que conversa com cadáveres no anatômico, fica obcecado por uma jovem roteirista e decide fazê-la enxergar que foram feitos um para o outro a qualquer custo.',
  },
  {
    id: 'br-jogo-da-perdicao',
    title: 'O Jogo da Perdição',
    originalTitle: 'The Damnation Game',
    author: 'Clive Barker',
    publisher: 'DarkSide',
    year: 1985,
    pages: 416,
    coverUrl: 'https://covers.openlibrary.org/b/id/272407-L.jpg?default=false',
    genres: ['Horror Sombrio', 'Suspense', 'Sobrenatural'],
    resumo:
      'Recém-saído da prisão, um ex-ladrão é contratado como guarda-costas de um bilionário aterrorizado na Inglaterra — descobrindo que o patrão fugiu há décadas de uma aposta mortal com um jogador impossível.',
  },
  {
    id: 'br-colombre-buzzati',
    title: 'O Colombre e Outros Contos',
    originalTitle: 'Il colombre',
    author: 'Dino Buzzati',
    publisher: 'Nova Fronteira',
    year: 1966,
    pages: 224,
    coverUrl: 'https://covers.openlibrary.org/b/id/11144555-L.jpg?default=false',
    genres: ['Fantástico', 'Contos', 'Existencialismo'],
    resumo:
      'Do marinheiro perseguido a vida inteira por um monstro marinho que guarda um segredo inesperado a cidades kafkianas, contos enxutos sobre o destino, a espera e o que escapa à nossa percepção.',
  },
  {
    id: 'br-odisseia-de-penelope',
    title: 'A Odisseia de Penélope',
    originalTitle: 'The Penelopiad',
    author: 'Margaret Atwood',
    publisher: 'Companhia das Letras',
    year: 2005,
    pages: 160,
    coverUrl: amz('8535907335'),
    genres: ['Mitologia Grega', 'Ironia Sombria', 'Clássico Moderno'],
    resumo:
      'Do Mundo dos Mortos, Penélope desmonta com ironia cortante o mito heroico de Odisseu, revisitando os vinte anos de espera cercada por pretendentes e o destino brutal das doze servas enforcadas em Ítaca.',
  },
  {
    id: 'br-pincher-martin',
    title: 'Pincher Martin',
    originalTitle: 'Pincher Martin',
    author: 'William Golding',
    publisher: 'Faber & Faber',
    year: 1956,
    pages: 208,
    coverUrl: 'https://covers.openlibrary.org/b/id/7232688-L.jpg?default=false',
    genres: ['Sobrevivência', 'Psicológico', 'Clássico'],
    resumo:
      'Do autor de Senhor das Moscas: arremessado ao Atlântico Norte após seu navio ser torpedeado, o astuto e egoísta tenente Martin agarra-se a um rochedo minúsculo recusando-se com fúria a aceitar a morte.',
  },
  {
    id: 'br-a-linha-de-sombra',
    title: 'A Linha de Sombra',
    originalTitle: 'The Shadow-Line',
    author: 'Joseph Conrad',
    publisher: 'Nova Fronteira',
    year: 1917,
    pages: 144,
    coverUrl: amz('6556406597'),
    genres: ['Marítimo', 'Psicológico', 'Clássico'],
    resumo:
      'Ao assumir seu primeiro comando em um veleiro parado por semanas numa calmaria sufocante no Golfo da Tailândia, um jovem capitão enfrenta febre, superstição da tripulação e o peso solitário de trazê-los vivos.',
  },
  {
    id: 'br-silencio-das-garotas',
    title: 'O Silêncio das Mulheres',
    originalTitle: 'The Silence of the Girls',
    author: 'Pat Barker',
    publisher: 'Excelsior',
    year: 2018,
    pages: 320,
    coverUrl: amz('6587435645'),
    genres: ['Mitologia Grega', 'Guerra', 'Drama Brutal'],
    resumo:
      'A Guerra de Troia despida de qualquer glamour épico: nos acampamentos lamacentos dos gregos, a rainha cativa Briseida testemunha a vaidade assassina de Aquiles, Agamêmnon e a astúcia fria de Odisseu.',
  },
  {
    id: 'br-balada-mar-salgado',
    title: 'Corto Maltese: A Balada do Mar Salgado',
    originalTitle: 'The Ballad of the Salty Sea',
    author: 'Hugo Pratt',
    publisher: 'Nemo',
    year: 1967,
    pages: 208,
    coverUrl: 'https://covers.openlibrary.org/b/id/973040-L.jpg?default=false',
    genres: ['Graphic Novel', 'Aventura Marítima', 'Noir'],
    resumo:
      'Em 1913, à deriva num mar de piratas, navios corsários e ilhas isoladas do Pacífico Sul, o marinheiro cínico e astuto Corto Maltese negocia sua sobrevivência entre traidores sob o comando do misterioso Monge.',
  },
  {
    id: 'br-homem-que-encolheu',
    title: 'O Homem que Encolheu',
    originalTitle: 'The Shrinking Man',
    author: 'Richard Matheson',
    publisher: 'Aleph',
    year: 1956,
    pages: 224,
    coverUrl: 'https://covers.openlibrary.org/b/id/5541413-L.jpg?default=false',
    genres: ['Ficção Científica', 'Sobrevivência', 'Psicológico'],
    resumo:
      'Exposto a uma nuvem radioativa no mar, Scott Carey começa a encolher milímetros todos os dias até que o porão da própria casa se transforma em uma selva colossal e letal.',
  },
  {
    id: 'br-a-ilha-do-tesouro',
    title: 'A Ilha do Tesouro',
    originalTitle: 'Treasure Island',
    author: 'Robert Louis Stevenson',
    publisher: 'Zahar',
    year: 1883,
    pages: 288,
    coverUrl: amz('853781895X'),
    genres: ['Aventura Marítima', 'Clássico', 'Traição'],
    resumo:
      'De posse do mapa secreto de um pirata morto, o jovem Jim Hawkins embarca na escuna Hispaniola rumo a uma ilha remota — descobrindo tarde demais que metade da tripulação trama um motim liderado por Long John Silver.',
  },
  {
    id: 'br-luto-coisa-com-penas',
    title: 'Luto Sem Medo',
    originalTitle: 'Grief is the Thing with Feathers',
    author: 'Max Porter',
    publisher: 'DarkSide',
    year: 2015,
    pages: 128,
    coverUrl: amz('6555981148'),
    genres: ['Luto', 'Fábula Sombria', 'Poético'],
    resumo:
      'Após a morte súbita da esposa, um pai e seus dois filhos pequenos recebem a visita de um Corvo imenso, selvagem e irônico que só promete ir embora da casa quando não precisarem mais dele.',
  },
  {
    id: 'br-nemesis-roth',
    title: 'Nêmesis',
    originalTitle: 'Nemesis',
    author: 'Philip Roth',
    publisher: 'Companhia das Letras',
    year: 2010,
    pages: 224,
    coverUrl: amz('8535919317'),
    genres: ['Drama Histórico', 'Epidemia', 'Culpa'],
    resumo:
      'No verão sufocante de 1944 em Newark, uma epidemia implacável de poliomielite começa a atingir os garotos de um bairro, colocando o jovem monitor Bucky Cantor diante do medo, da perda e de uma culpa eterna.',
  },
  {
    id: 'br-o-vilarejo',
    title: 'O Vilarejo',
    originalTitle: 'O Vilarejo',
    author: 'Raphael Montes',
    publisher: 'Suma',
    year: 2015,
    pages: 96,
    coverUrl: amz('8581053041'),
    genres: ['Horror Brasileiro', 'Contos Interligados', 'Sombrio'],
    resumo:
      'Em um vilarejo isolado pela neve e pela fome em 1589, sete histórias interligadas revelam como o medo, o fanatismo e os pecados capitais consomem cada morador até não restar nada.',
  },
];

const BOOKS_BY_ID = new Map<string, Partial<BookEvaluation>>(
  [...POPULAR_SUGGESTIONS_POOL, ...CHARACTER_EXTRA_BOOKS].map((b) => [b.id!, b])
);

export interface CharacterReading {
  id: string;
  name: string;
  source: string;
  /** Foto vertical (proporção capa) do personagem */
  imageUrl?: string;
  /** O núcleo dramático do personagem: o que conecta os livros a ele */
  thread: string;
  /**
   * IDs em ordem de afinidade:
   * - Os 3 primeiros são as obras-âncora exclusivas do personagem;
   * - Os 9 demais formam 3 trios reservas curados e alinhados ao fio dramático.
   */
  bookIds: string[];
}

export const CHARACTER_POOL: CharacterReading[] = [
  {
    id: 'tony-stark',
    name: 'Tony Stark',
    source: 'Marvel',
    imageUrl: 'https://i.pinimg.com/736x/66/02/5e/66025ead21fc4079459acf4b361864c3.jpg',
    thread: 'Engenheiros assombrados pelo futuro que usam o intelecto como armadura.',
    bookIds: [
      'br-presa',
      'br-homem-terminal',
      'br-upgrade',
      'br-enigma-andromeda',
      'br-cronolitos',
      'br-visao-cega',
      'br-menina-mecanica',
      'br-carbono-alterado',
      'br-homem-demolido',
      'br-golem-xiv',
      'br-ponte-rio-kwai',
      'br-nove-amanhas',
    ],
  },
  {
    id: 'cooper',
    name: 'Cooper',
    source: 'Interestelar',
    imageUrl: 'https://i.pinimg.com/1200x/03/6f/50/036f50531444a35c03d238f6e7dcd967.jpg',
    thread: 'Pilotos e pais que atravessam o horizonte de eventos para cumprir a promessa de voltar.',
    bookIds: [
      'br-gateway',
      'br-astronauta-boemia',
      'br-spin',
      'br-noite-dos-tempos',
      'br-mar-da-tranquilidade',
      'br-sombra-fora-do-tempo',
      'br-cronolitos',
      'br-o-ultimo-policial',
      'br-homem-ilustrado',
      'br-o-eternauta',
      'br-cair-da-noite',
      'br-historia-sua-vida',
    ],
  },
  {
    id: 'abby-anderson',
    name: 'Abby Anderson',
    source: 'The Last of Us',
    imageUrl: 'https://i.pinimg.com/736x/13/b6/07/13b607445fc7642065b527360f9ca34e.jpg',
    thread: 'Soldados que descobrem o vazio da vingança consumada e buscam redenção no inimigo.',
    bookIds: [
      'br-vinland-saga-vol1',
      'br-coisas-que-eles-carregavam',
      'br-meio-rei',
      'br-bravura-indomita',
      'br-guerra-nao-tem-rosto-mulher',
      'br-johnny-vai-a-guerra',
      'br-menina-com-todos-os-dons',
      'br-a-tregua',
      'br-meninos-de-zinco',
      'br-a-pele-malaparte',
      'br-guerra-velho',
      'br-desonra',
    ],
  },
  {
    id: 'bruce-wayne',
    name: 'Bruce Wayne',
    source: 'Batman',
    imageUrl: 'https://i.pinimg.com/1200x/74/8c/50/748c508529c0d8b8ef76ed9341488ce1.jpg',
    thread: 'Detetives noturnos moldados pelo trauma que transformam o medo em método.',
    bookIds: [
      'br-longo-dia-das-bruxas',
      'br-queda-de-murdock',
      'br-a-promessa',
      'br-criminal-covarde',
      'br-cavaleiro-branco',
      'br-dalia-negra',
      'br-trilogia-nova-york',
      'br-asilo-arkham',
      'br-sobre-meninos-e-lobos',
      'br-monster-vol1',
      'br-cidade-e-a-cidade',
      'br-dragao-vermelho',
    ],
  },
  {
    id: 'ultron',
    name: 'Ultron',
    source: 'Marvel',
    imageUrl: 'https://i.pinimg.com/736x/0c/9d/f5/0c9df5f9b4380bb94b1f8a23e37e5767.jpg',
    thread: 'Criações que concluem que o criador é o problema.',
    bookIds: [
      'br-pluto-vol1',
      'br-maquinas-como-eu',
      'br-o-invencivel',
      'br-golem-xiv',
      'br-ghost-in-the-shell',
      'br-presa',
      'br-blame-vol1',
      'br-guerra-salamandras',
      'br-maquina-extraviada',
      'br-nao-tenho-boca',
      'br-sussurros-na-escuridao',
      'br-ciberiada',
    ],
  },
  {
    id: 'thanos',
    name: 'Thanos',
    source: 'Marvel',
    imageUrl: 'https://i.pinimg.com/736x/c6/c4/e4/c6c4e46289db210071f2cd424adc09c4.jpg',
    thread: 'Convictos de que a destruição calculada é um ato de salvação.',
    bookIds: [
      'br-semente-inquieta',
      'br-miracleman',
      'br-saboroso-cadaver',
      'br-entre-foice-martelo',
      'br-cronolitos',
      'br-o-ultimo-policial',
      'br-expresso-do-amanha',
      'br-sonho-homem-ridiculo',
      'br-guerra-salamandras',
      'br-alamut',
      'br-cair-da-noite',
      'br-tres-estigmas',
    ],
  },
  {
    id: 'tai-lung',
    name: 'Tai Lung',
    source: 'Kung Fu Panda',
    imageUrl: 'https://i.pinimg.com/736x/a1/37/66/a137666a3d0f60df80bc1af2860082be.jpg',
    thread: 'Discípulos moldados no limite da disciplina marcial que se rebelam quando o destino prometido lhes é negado.',
    bookIds: [
      'br-vagabond-vol1',
      'br-o-pavilhao-dourado',
      'br-blade-imortal-vol1',
      'br-o-piso-rouxinol',
      'br-lobo-solitario-vol1',
      'br-berserk-vol1',
      'br-obra-prima-ignorada',
      'br-filhos-de-hurin',
      'br-ponte-rio-kwai',
      'br-prince-of-thorns',
      'br-a-pianista',
      'br-marinheiro-gracas-mar',
    ],
  },
  {
    id: 'jack',
    name: 'Jack',
    source: 'Senhor das Moscas',
    imageUrl: 'https://i.pinimg.com/736x/6e/b4/4b/6eb44bf3859cbd111a530a3edd96c28a.jpg',
    thread: 'Quando a civilização cai, o poder e a caça viram instinto.',
    bookIds: [
      'br-fabrica-de-vespas',
      'br-jardim-de-cimento',
      'br-a-loteria',
      'br-saboroso-cadaver',
      'br-os-herdeiros',
      'br-de-gados-e-homens',
      'br-hora-dos-ruminantes',
      'br-contos-quiroga',
      'br-demonios-de-loudun',
      'br-marinheiro-gracas-mar',
      'br-ritos-de-passagem',
      'br-senhor-das-moscas',
    ],
  },
  {
    id: 'viktor',
    name: 'Viktor',
    source: 'Arcane',
    imageUrl: 'https://i.pinimg.com/736x/3b/47/fc/3b47fcb9801fdbadd48793bb0348a0c0.jpg',
    thread: 'Mentes brilhantes que transgridem a biologia para vencer a fragilidade da carne.',
    bookIds: [
      'br-herbert-west',
      'br-ovos-fatais',
      'br-menina-mecanica',
      'br-ladrao-de-cadaveres',
      'br-homem-terminal',
      'br-upgrade',
      'br-gyo',
      'br-rosto-de-um-outro',
      'br-morfina-bulgakov',
      'br-o-golem',
      'br-sussurros-na-escuridao',
      'br-curva-sonho',
    ],
  },
  {
    id: 'ekko',
    name: 'Ekko',
    source: 'Arcane',
    imageUrl: 'https://i.pinimg.com/736x/1e/88/0b/1e880bd2211b98dd20749402669f1571.jpg',
    thread: 'Rebeldes da periferia que desafiam o próprio tempo para proteger sua comunidade.',
    bookIds: [
      'br-tekkonkinkreet',
      'br-filhos-da-esperanca',
      'br-replay',
      'br-o-eternauta',
      'br-expresso-do-amanha',
      'br-menina-mecanica',
      'br-20th-century-boys-vol1',
      'br-domu-otomo',
      'br-eu-nunca-conheci-homens',
      'br-transmetropolitan',
      'br-o-poder-alderman',
      'br-furia-vermelha',
    ],
  },
  {
    id: 'visao',
    name: 'Visão',
    source: 'Marvel',
    imageUrl: 'https://i.pinimg.com/736x/fc/81/d2/fc81d21c278305687094708b93645d1c.jpg',
    thread: 'Consciências sintéticas que contemplam a graça, o luto e a finitude humana.',
    bookIds: [
      'br-ghost-in-the-shell',
      'br-mar-da-tranquilidade',
      'br-golem-xiv',
      'br-pluto-vol1',
      'br-maquinas-como-eu',
      'br-policia-da-memoria',
      'br-homem-ilustrado',
      'br-homem-de-areia',
      'br-cosmicomicas',
      'br-monstro-do-pantano-vol1',
      'br-expiracao',
      'br-invencao-de-morel',
    ],
  },
  {
    id: 'rocket',
    name: 'Rocket',
    source: 'Marvel',
    imageUrl: 'https://i.pinimg.com/1200x/66/1b/5f/661b5f5bcf5a334a0618c3cc090f28eb.jpg',
    thread: 'Cobaias despedaçadas em laboratório que escondem o trauma sob o sarcasmo.',
    bookIds: [
      'br-nos3',
      'br-caes-de-guerra',
      'br-sweet-tooth-vol1',
      'br-peste-dos-caes',
      'br-morte-repino',
      'br-leoes-de-bagda',
      'br-de-gados-e-homens',
      'br-guerra-salamandras',
      'br-o-ultimo-desejo',
      'br-o-cacador-stark',
      'br-guerra-velho',
      'br-caninos-brancos',
    ],
  },
  {
    id: 'magneto',
    name: 'Magneto',
    source: 'Marvel',
    imageUrl: 'https://i.pinimg.com/736x/54/89/87/548987cc6e517e93303453f98c727ed1.jpg',
    thread: 'Sobreviventes da perseguição que juraram nunca mais dobrar os joelhos aos seus carrascos.',
    bookIds: [
      'br-a-noite-wiesel',
      'br-o-grande-caderno',
      'br-conspiracao-contra-america',
      'br-sem-destino',
      'br-a-tregua',
      'br-gen-pes-descalcos',
      'br-o-eternauta',
      'br-as-maos-sujas',
      'br-dossie-odessa',
      'br-aluno-inteligente',
      'br-o-golem',
      'br-revolucao-bichos',
    ],
  },
  {
    id: 'loki',
    name: 'Loki',
    source: 'Marvel',
    imageUrl: 'https://i.pinimg.com/736x/af/96/c8/af96c81276cc8912688676586dbfe61f.jpg',
    thread: 'Deuses da trapaça e filhos adotivos em guerra com o trono e o próprio propósito.',
    bookIds: [
      'br-evangelho-de-loki',
      'br-lucifer-carey',
      'br-visconde-partido',
      'br-elric-de-melnibone',
      'br-talentoso-ripley',
      'br-meio-rei',
      'br-prince-of-thorns',
      'br-barao-nas-arvores',
      'br-alamut',
      'br-hellboy-sementes',
      'br-o-diabo-apaixonado',
      'br-reis-da-areia',
    ],
  },
  {
    id: 'coringa',
    name: 'O Coringa',
    source: 'DC',
    imageUrl: 'https://i.pinimg.com/736x/fe/43/c4/fe43c4b256341c850a0380aec588ade1.jpg',
    thread: 'O riso anárquico do subsolo que quer provar que a sanidade civilizada é uma farsa.',
    bookIds: [
      'br-asilo-arkham',
      'br-diario-de-um-louco',
      'br-convite-decapitacao',
      'br-cavaleiro-branco',
      'br-na-sopa-de-misso',
      'br-fabrica-de-vespas',
      'br-assassino-em-mim',
      'br-clube-dos-suicidas',
      'br-pirotecnico-zacarias',
      'br-terceiro-policial',
      'br-livros-de-sangue-1',
      'br-coelho-maldito',
    ],
  },
  {
    id: 'sherlock-holmes',
    name: 'Sherlock Holmes',
    source: 'Arthur Conan Doyle',
    imageUrl: 'https://i.pinimg.com/736x/27/a7/bb/27a7bb650a57387de16d9f5173ab7387.jpg',
    thread: 'A razão dedutiva levada ao limite onde todo mistério é uma equação.',
    bookIds: [
      'br-devocao-suspeito-x',
      'br-cla-inugami',
      'br-misterio-quarto-amarelo',
      'br-casa-decagonal',
      'br-roger-ackroyd',
      'br-a-promessa',
      'br-homem-demolido',
      'br-homem-sabia-demais',
      'br-colecionador-de-ossos',
      'br-trilogia-nova-york',
      'br-cidade-e-a-cidade',
      'br-ficcoes',
    ],
  },
  {
    id: 'dra-brand',
    name: 'Dra. Brand',
    source: 'Interestelar',
    imageUrl: 'https://i.pinimg.com/736x/58/20/8a/58208a064a51bd0478bb622f5701aa6b.jpg',
    thread: 'Expedicionários em mundos hostis divididos entre o cálculo de sobrevivência e o amor.',
    bookIds: [
      'br-visao-cega',
      'br-eden-lem',
      'br-noite-dos-tempos',
      'br-o-invencivel',
      'br-gateway',
      'br-astronauta-boemia',
      'br-enigma-andromeda',
      'br-mundo-de-cristal',
      'br-eu-nunca-conheci-homens',
      'br-o-eternauta',
      'br-planeta-de-exilio',
      'br-piquenique-estrada',
    ],
  },
  {
    id: 'murph',
    name: 'Murph',
    source: 'Interestelar',
    imageUrl: 'https://i.pinimg.com/1200x/72/4b/4c/724b4c89951bdf7dfe847e79df35bf19.jpg',
    thread: 'A obstinação científica de decifrar os fantasmas da gravidade e do tempo.',
    bookIds: [
      'br-sonhos-de-einstein',
      'br-cronolitos',
      'br-sombra-fora-do-tempo',
      'br-spin',
      'br-mar-da-tranquilidade',
      'br-enigma-andromeda',
      'br-gateway',
      'br-noite-dos-tempos',
      'br-visao-cega',
      'br-cosmicomicas',
      'br-ficcoes',
      'br-aleph',
    ],
  },
  {
    id: 'harry-potter',
    name: 'Harry Potter',
    source: 'Harry Potter',
    imageUrl: 'https://i.pinimg.com/736x/db/71/bd/db71bd2c8ac9204b5f8379cdf2d51909.jpg',
    thread: 'Jovens marcados por uma cicatriz e uma profecia que caminham para enfrentar a morte.',
    bookIds: [
      'br-tumbas-de-atuan',
      'br-livro-do-cemiterio',
      'br-ladrao-da-eternidade',
      'br-sete-minutos-meia-noite',
      'br-filhos-de-hurin',
      'br-algo-sinistro',
      'br-piranesi',
      'br-hellboy-sementes',
      'br-20th-century-boys-vol1',
      'br-o-ultimo-desejo',
      'br-fantasmas-seculo-xx',
      'br-beedle-bardo',
    ],
  },
  {
    id: 'sirius-black',
    name: 'Sirius Black',
    source: 'Harry Potter',
    imageUrl: 'https://i.pinimg.com/1200x/50/18/82/50188211e706a9b4e0057ae5942a009c.jpg',
    thread: 'Prisioneiros inocentes que atravessam anos de cativeiro sem trair quem amam.',
    bookIds: [
      'br-sete-enforcados',
      'br-ultimo-dia-condenado',
      'br-casa-dos-mortos',
      'br-poco-e-pendulo',
      'br-as-brasas',
      'br-rei-dos-ratos',
      'br-o-poder-e-a-gloria',
      'br-a-noite-wiesel',
      'br-convite-decapitacao',
      'br-imperio-do-sol',
      'br-muro-sartre',
      'br-fluam-minhas-lagrimas',
    ],
  },
  {
    id: 'snape',
    name: 'Professor Snape',
    source: 'Harry Potter',
    imageUrl: 'https://i.pinimg.com/736x/ad/d0/79/add079ccefa930125418bf396e2eef4b.jpg',
    thread: 'Agentes duplos consumidos pelo remorso que protegem na sombra a memória de um amor.',
    bookIds: [
      'br-as-brasas',
      'br-o-agente-secreto',
      'br-reparacao-mcewan',
      'br-sob-olhos-do-ocidente',
      'br-o-fim-de-um-caso',
      'br-o-eterno-marido',
      'br-carta-de-uma-desconhecida',
      'br-mascara-de-dimitrios',
      'br-casa-da-russia',
      'br-a-fera-na-selva',
      'br-o-poder-e-a-gloria',
      'br-invencao-de-morel',
    ],
  },
  {
    id: 'ellie-williams',
    name: 'Ellie Williams',
    source: 'The Last of Us',
    imageUrl: 'https://i.pinimg.com/736x/b1/4d/69/b14d6942c96e8d1cc9191371dbbe8566.jpg',
    thread: 'O luto que vira caçada implacável em um mundo em ruínas até não restar mais nada.',
    bookIds: [
      'br-bravura-indomita',
      'br-inverno-da-alma',
      'br-coisas-que-perdemos-no-fogo',
      'br-menina-com-todos-os-dons',
      'br-vinland-saga-vol1',
      'br-o-grande-caderno',
      'br-cao-das-estrelas',
      'br-fabrica-de-vespas',
      'br-perigos-fumar-na-cama',
      'br-chao-em-chamas',
      'br-dolores-claiborne',
      'br-assim-na-terra',
    ],
  },
  {
    id: 'joel',
    name: 'Joel',
    source: 'The Last of Us',
    imageUrl: 'https://i.pinimg.com/736x/54/b4/a9/54b4a963d31259ce9987eddb88cd5c8f.jpg',
    thread: 'Pais endurecidos pela perda que condenariam a humanidade inteira para salvar uma filha.',
    bookIds: [
      'br-menina-com-todos-os-dons',
      'br-cao-das-estrelas',
      'br-enterre-seus-mortos',
      'br-lobo-solitario-vol1',
      'br-sweet-tooth-vol1',
      'br-velho-logan',
      'br-distancia-de-resgate',
      'br-espada-do-destino',
      'br-terra-sonambula',
      'br-o-eternauta',
      'br-enquanto-agonizo',
      'br-assim-na-terra',
    ],
  },
  {
    id: 'anakin',
    name: 'Anakin Skywalker',
    source: 'Star Wars',
    imageUrl: 'https://i.pinimg.com/736x/21/04/a6/2104a6c0d3a78039bfac4fcac6a039b7.jpg',
    thread: 'O escolhido corrompido pelo pavor de perder quem ama.',
    bookIds: [
      'br-elric-de-melnibone',
      'br-filhos-de-hurin',
      'br-berserk-vol1',
      'br-o-pavilhao-dourado',
      'br-o-monge-lewis',
      'br-queda-casa-usher',
      'br-prince-of-thorns',
      'br-lavoura-arcaica',
      'br-hellboy-sementes',
      'br-o-retrato-gogol',
      'br-a-pata-do-macaco',
      'br-cair-da-noite',
    ],
  },
  {
    id: 'michael-corleone',
    name: 'Michael Corleone',
    source: 'O Poderoso Chefão',
    imageUrl: 'https://i.pinimg.com/736x/e9/ac/d4/e9acd40867ec1fe8c3e43cb8c8ec5183.jpg',
    thread: 'A metamorfose fria do filho que queria ficar limpo e se torna o imperador da família.',
    bookIds: [
      'br-lei-da-noite',
      'br-o-siciliano',
      'br-gomorra',
      'br-omerta',
      'br-os-borgias',
      'br-o-irlandes',
      'br-estrada-para-perdicao',
      'br-talentoso-ripley',
      'br-agosto-fonseca',
      'br-o-cacador-stark',
      'br-poderoso-chefao',
      'br-reis-da-areia',
    ],
  },
  {
    id: 'k-blade-runner',
    name: 'K',
    source: 'Blade Runner 2049',
    imageUrl: 'https://i.pinimg.com/1200x/93/04/38/930438ad191f0ae26ec9925542d5ccb7.jpg',
    thread: 'Réplicas descartáveis em busca de uma memória ou sacrifício que as torne humanas.',
    bookIds: [
      'br-carbono-alterado',
      'br-rosto-de-um-outro',
      'br-blame-vol1',
      'br-ghost-in-the-shell',
      'br-pluto-vol1',
      'br-homem-de-areia',
      'br-menina-mecanica',
      'br-maquinas-como-eu',
      'br-policia-da-memoria',
      'br-o-ultimo-policial',
      'br-fluam-minhas-lagrimas',
      'br-ubik',
    ],
  },
  {
    id: 'carmy',
    name: 'Carmy',
    source: 'The Bear',
    imageUrl: 'https://i.pinimg.com/1200x/8a/09/32/8a09323564fd6a88025b1e4a20334911.jpg',
    thread: 'Caos de alta pressão, perfeccionismo febril e o luto familiar engolido a seco.',
    bookIds: [
      'br-artista-da-fome',
      'br-requiem-para-um-sonho',
      'br-declinio-de-um-homem',
      'br-a-pianista',
      'br-um-copo-de-colera',
      'br-amok-zweig',
      'br-boa-noite-punpun',
      'br-perturbacao-bernhard',
      'br-o-tunel-sabato',
      'br-lavoura-arcaica',
      'br-solanin',
      'br-dolores-claiborne',
    ],
  },
  {
    id: 'cesar',
    name: 'César',
    source: 'Planeta dos Macacos',
    imageUrl: 'https://i.pinimg.com/1200x/a4/8a/9d/a48a9dc6d6e60df4e7d57c65d656c917.jpg',
    thread: 'Líderes relutantes que despertam a consciência de seu povo entre a paz e a guerra.',
    bookIds: [
      'br-os-herdeiros',
      'br-leoes-de-bagda',
      'br-morte-repino',
      'br-caes-de-guerra',
      'br-guerra-salamandras',
      'br-peste-dos-caes',
      'br-hora-dos-ruminantes',
      'br-o-grande-caderno',
      'br-expresso-do-amanha',
      'br-pais-dos-cegos',
      'br-planeta-de-exilio',
      'br-revolucao-bichos',
    ],
  },
  {
    id: 'logan',
    name: 'Logan',
    source: 'X-Men',
    imageUrl: 'https://i.pinimg.com/1200x/e0/4e/6a/e04e6acd04ce9c676ab451abf84d3f0d.jpg',
    thread: 'Velhos guerreiros exaustos de sangue que encontram um último motivo para lutar.',
    bookIds: [
      'br-velho-logan',
      'br-lobo-solitario-vol1',
      'br-johnny-vai-a-guerra',
      'br-vagabond-vol1',
      'br-vinland-saga-vol1',
      'br-coisas-que-eles-carregavam',
      'br-o-ultimo-desejo',
      'br-espada-do-destino',
      'br-meninos-de-zinco',
      'br-o-poder-e-a-gloria',
      'br-guerra-velho',
      'br-deserto-tartaros',
    ],
  },
  {
    id: 'sebastian',
    name: 'Sebastian',
    source: 'La La Land',
    imageUrl: 'https://i.pinimg.com/1200x/97/5b/72/975b72c94f627bf539fd7632ffe6b3b1.jpg',
    thread: 'Clubes de jazz, devoção à arte e os amores que se cumprem como despedida.',
    bookIds: [
      'br-o-perseguidor',
      'br-na-praia-mcewan',
      'br-o-fim-de-um-caso',
      'br-artista-mundo-flutuante',
      'br-as-brasas',
      'br-solanin',
      'br-carta-de-uma-desconhecida',
      'br-a-fera-na-selva',
      'br-o-retrato-gogol',
      'br-reparacao-mcewan',
      'br-invencao-de-morel',
      'br-noites-brancas',
    ],
  },
  {
    id: 'juiz-holden',
    name: 'Juiz Holden',
    source: 'Meridiano de Sangue',
    imageUrl: 'https://i.pinimg.com/736x/73/c0/34/73c0346bbca2b0b8ac161732e17a359f.jpg',
    thread: 'A encarnação erudita e sorridente da violência como lei natural do mundo.',
    bookIds: [
      'br-trevas-exteriores',
      'br-filho-de-deus',
      'br-hellraiser',
      'br-diabo-de-cada-dia',
      'br-homem-bom-dificil',
      'br-chao-em-chamas',
      'br-de-gados-e-homens',
      'br-riso-vermelho',
      'br-grande-deus-pa',
      'br-assim-na-terra',
      'br-reis-da-areia',
      'br-meridiano-sangue',
    ],
  },
  {
    id: 'katniss',
    name: 'Katniss Everdeen',
    source: 'Jogos Vorazes',
    imageUrl: 'https://i.pinimg.com/736x/9a/95/bd/9a95bd26c095a77f94a0be71f86f68e8.jpg',
    thread: 'Jovens lançados na arena mortal do espetáculo que se tornam o rosto da insurreição.',
    bookIds: [
      'br-guerra-nao-tem-rosto-mulher',
      'br-o-poder-alderman',
      'br-furia-vermelha',
      'br-expresso-do-amanha',
      'br-a-loteria',
      'br-o-grande-caderno',
      'br-semente-inquieta',
      'br-imperio-do-sol',
      'br-eu-nunca-conheci-homens',
      'br-gen-pes-descalcos',
      'br-meninos-de-zinco',
      'br-senhor-das-moscas',
    ],
  },
  {
    id: 'vegeta',
    name: 'Vegeta',
    source: 'Dragon Ball',
    imageUrl: 'https://i.pinimg.com/1200x/63/00/41/630041218fb6064765c55ec93f2da1ef.jpg',
    thread: 'O orgulho feroz do príncipe guerreiro que precisa domar o próprio ego para superar seu rival.',
    bookIds: [
      'br-300-miller',
      'br-o-duelo-conrad',
      'br-tempestades-de-aco',
      'br-vagabond-vol1',
      'br-berserk-vol1',
      'br-cavaleiro-inexistente',
      'br-elric-de-melnibone',
      'br-ponte-rio-kwai',
      'br-prince-of-thorns',
      'br-blade-imortal-vol1',
      'br-filhos-de-hurin',
      'br-guerra-velho',
    ],
  },
  {
    id: 'whiplash',
    name: 'Whiplash',
    source: 'O Filme',
    imageUrl: 'https://i.pinimg.com/736x/e0/ae/86/e0ae863f2511529dcf83b16e0d7e458a.jpg',
    thread: 'O perfeccionismo técnico levado ao limite onde o prodígio sacrifica o amor, a carne e a sanidade.',
    bookIds: [
      'br-a-pianista',
      'br-obra-prima-ignorada',
      'br-musica-do-acaso',
      'br-artista-da-fome',
      'br-o-pavilhao-dourado',
      'br-o-tunel-sabato',
      'br-amok-zweig',
      'br-um-copo-de-colera',
      'br-o-retrato-gogol',
      'br-perturbacao-bernhard',
      'br-ponte-rio-kwai',
      'br-o-perseguidor',
    ],
  },
  {
    id: 'princesa-mononoke',
    name: 'Princesa Mononoke',
    source: 'Studio Ghibli',
    imageUrl: 'https://i.pinimg.com/736x/73/d3/ef/73d3efa727b4375cee3271f8d3dff50d.jpg',
    thread: 'O choque trágico entre os espíritos da floresta ancestral e a forja industrial dos homens.',
    bookIds: [
      'br-nausicaa-vol1',
      'br-os-salgueiros',
      'br-mushishi-vol1',
      'br-monstro-do-pantano-vol1',
      'br-o-wendigo',
      'br-distancia-de-resgate',
      'br-segredo-bosque-velho',
      'br-velho-romances-amor',
      'br-mundo-de-cristal',
      'br-barao-nas-arvores',
      'br-sobre-os-ossos-dos-mortos',
      'br-planeta-de-exilio',
    ],
  },
  {
    id: 'tyler-durden',
    name: 'Tyler Durden',
    source: 'Clube da Luta',
    imageUrl: 'https://i.pinimg.com/736x/db/66/79/db66792d71d5d86b595fe677e21f6550.jpg',
    thread: 'O duplo anárquico nascido da insônia consumista que prega a demolição do ego e do sistema.',
    bookIds: [
      'br-sobrevivente-palahniuk',
      'br-abaixo-de-zero',
      'br-trainspotting',
      'br-crash-ballard',
      'br-desespero-nabokov',
      'br-ilha-de-concreto',
      'br-o-cobrador',
      'br-um-copo-de-colera',
      'br-preacher-vol1',
      'br-clube-dos-suicidas',
      'br-feliz-ano-novo',
      'br-tres-estigmas',
    ],
  },
  {
    id: 'rick-sanchez',
    name: 'Rick Sanchez',
    source: 'Rick and Morty',
    imageUrl: 'https://i.pinimg.com/736x/15/00/ae/1500aefb5f68a5893f8b865065e78ebe.jpg',
    thread: 'Gênios niilistas e autodestrutivos que dobram o multiverso enquanto fogem do próprio vazio.',
    bookIds: [
      'br-cafe-dos-campeoes',
      'br-planetary',
      'br-terceiro-policial',
      'br-sonho-homem-ridiculo',
      'br-replay',
      'br-transmetropolitan',
      'br-pirotecnico-zacarias',
      'br-preacher-vol1',
      'br-sombra-fora-do-tempo',
      'br-sussurros-na-escuridao',
      'br-expiracao',
      'br-ubik',
    ],
  },
  {
    id: 'elliot-alderson',
    name: 'Elliot Alderson',
    source: 'Mr. Robot',
    imageUrl: 'https://i.pinimg.com/736x/5c/13/28/5c132893d1aff7bc10e2489a22d3ac8e.jpg',
    thread: 'Hackers solitários de mente fragmentada em guerra invisível contra corporações e seus próprios fantasmas.',
    bookIds: [
      'br-trilogia-nova-york',
      'br-kentukis',
      'br-transmetropolitan',
      'br-aranha-mcgrath',
      'br-rosto-de-um-outro',
      'br-pines',
      'br-20th-century-boys-vol1',
      'br-o-golem',
      'br-o-jardineiro-fiel',
      'br-o-horla',
      'br-fluam-minhas-lagrimas',
      'br-ubik',
    ],
  },
  {
    id: 'morpheus',
    name: 'Morpheus',
    source: 'Matrix',
    imageUrl: 'https://i.pinimg.com/1200x/2d/84/07/2d84071b579aed87ece6fbd2994a9df5.jpg',
    thread: 'Mentores estoicos da resistência que oferecem o despertar amargo contra uma realidade simulada.',
    bookIds: [
      'br-valis',
      'br-piranesi',
      'br-labirinto-da-morte',
      'br-pines',
      'br-pais-dos-cegos',
      'br-alamut',
      'br-maquina-extraviada',
      'br-eu-nunca-conheci-homens',
      'br-congresso-futurologico',
      'br-20th-century-boys-vol1',
      'br-tres-estigmas',
      'br-ubik',
    ],
  },
  {
    id: 'agente-smith',
    name: 'Agente Smith',
    source: 'Matrix',
    imageUrl: 'https://i.pinimg.com/736x/3c/e7/b0/3ce7b0052780815ad815340810ac5dd8.jpg',
    thread: 'Programas de contenção que desenvolvem asco pela carne humana e se replicam até devorar o próprio sistema.',
    bookIds: [
      'br-gyo',
      'br-parasyte-vol1',
      'br-meninos-do-brasil',
      'br-esposas-stepford',
      'br-blame-vol1',
      'br-golem-xiv',
      'br-hora-dos-ruminantes',
      'br-pines',
      'br-pais-dos-cegos',
      'br-o-horla',
      'br-nao-tenho-boca',
      'br-coelho-maldito',
    ],
  },
  {
    id: 'tony-soprano',
    name: 'Tony Soprano',
    source: 'Os Sopranos',
    imageUrl: 'https://i.pinimg.com/736x/bd/8f/f6/bd8ff614e56f9b8323da40b2d6525f73.jpg',
    thread: 'Chefões da máfia divididos entre a lei sangrenta do clã, ataques de pânico e o divã da terapia.',
    bookIds: [
      'br-o-irlandes',
      'br-assassino-em-mim',
      'br-donnie-brasco',
      'br-lei-da-noite',
      'br-gomorra',
      'br-zerozerozero',
      'br-sobre-meninos-e-lobos',
      'br-feliz-ano-novo',
      'br-o-siciliano',
      'br-estrada-para-perdicao',
      'br-omerta',
      'br-desonra',
    ],
  },
  {
    id: 'james-bond',
    name: 'James Bond',
    source: '007',
    imageUrl: 'https://i.pinimg.com/1200x/f1/07/9d/f1079d2a0198a5b353ac1ab0452bfffe.jpg',
    thread: 'Agentes de terno impecável e cinismo letal jogando partidas mortais entre impérios e traições.',
    bookIds: [
      'br-da-russia-com-amor',
      'br-mascara-de-dimitrios',
      'br-americano-tranquilo',
      'br-a-grande-arte',
      'br-dossie-odessa',
      'br-casa-da-russia',
      'br-o-jardineiro-fiel',
      'br-o-agente-secreto',
      'br-talentoso-ripley',
      'br-o-cacador-stark',
      'br-zerozerozero',
      'br-clube-dos-suicidas',
    ],
  },
  {
    id: 'rust-cohle',
    name: 'Rust Cohle',
    source: 'True Detective',
    imageUrl: 'https://i.pinimg.com/736x/0b/c5/54/0bc55428d3b3eefcd9e8325f7e022408.jpg',
    thread: 'Detetives niilistas que enxergam a consciência humana como um erro trágico enquanto caçam monstros nos pântanos.',
    bookIds: [
      'br-teatro-grotesco',
      'br-diabo-de-cada-dia',
      'br-o-pescador-langan',
      'br-gideon-falls-vol1',
      'br-sombra-sobre-innsmouth',
      'br-grande-deus-pa',
      'br-legiao-blatty',
      'br-o-ultimo-policial',
      'br-filho-de-deus',
      'br-boneco-de-neve',
      'br-riso-vermelho',
      'br-piquenique-estrada',
    ],
  },
  {
    id: 'rorschach',
    name: 'Rorschach',
    source: 'Watchmen',
    imageUrl: 'https://i.pinimg.com/736x/e3/98/44/e3984464d2d5cf821e869419426eba66.jpg',
    thread: 'Absolutistas morais que caminham pelos esgotos da cidade e preferem morrer a pactuar com uma mentira conveniente.',
    bookIds: [
      'br-dalia-negra',
      'br-justiceiro-bem-vindo',
      'br-o-cobrador',
      'br-o-ultimo-policial',
      'br-criminal-covarde',
      'br-queda-de-murdock',
      'br-o-matador',
      'br-as-maos-sujas',
      'br-cavaleiro-branco',
      'br-homem-sabia-demais',
      'br-fluam-minhas-lagrimas',
      'br-cidade-e-a-cidade',
    ],
  },
  {
    id: 'hannibal',
    name: 'Hannibal',
    source: 'O Silêncio dos Inocentes',
    imageUrl: 'https://i.pinimg.com/1200x/9f/53/3e/9f533ed653c6485a367511d276f0cc95.jpg',
    thread: 'Predadores de erudição renascentista que tratam a mente humana, a arte e a morte como gastronomia e estética.',
    bookIds: [
      'br-jantar-secreto',
      'br-talentoso-ripley',
      'br-na-sopa-de-misso',
      'br-audicao-murakami',
      'br-psicose-bloch',
      'br-cadeira-humana',
      'br-pacto-sinistro',
      'br-dias-perfeitos',
      'br-monster-vol1',
      'br-jogo-da-perdicao',
      'br-dragao-vermelho',
      'br-reis-da-areia',
    ],
  },
  {
    id: 'zima-blue',
    name: 'Zima Blue',
    source: 'Love, Death & Robots',
    imageUrl: 'https://i.pinimg.com/736x/42/3e/1d/423e1d0115718b56af29afc78197fb47.jpg',
    thread: 'Artistas cósmicos que atravessam o universo inteiro apenas para descobrir que a verdade sempre esteve na tarefa mais simples da origem.',
    bookIds: [
      'br-cosmicomicas',
      'br-homem-ilustrado',
      'br-policia-da-memoria',
      'br-sonhos-de-einstein',
      'br-mar-da-tranquilidade',
      'br-piranesi',
      'br-colombre-buzzati',
      'br-mushishi-vol1',
      'br-maquina-extraviada',
      'br-golem-xiv',
      'br-expiracao',
      'br-ciberiada',
    ],
  },
  {
    id: 'odisseu',
    name: 'Odisseu',
    source: 'A Odisseia',
    imageUrl: 'https://i.pinimg.com/1200x/1c/81/99/1c8199cdf35d7d84e8db5a042649b960.jpg',
    thread: 'A astúcia humana contra deuses e mares bravios: o homem que recusa a imortalidade apenas para voltar para casa.',
    bookIds: [
      'br-odisseia-de-penelope',
      'br-pincher-martin',
      'br-a-linha-de-sombra',
      'br-silencio-das-garotas',
      'br-balada-mar-salgado',
      'br-gateway',
      'br-colombre-buzzati',
      'br-homem-que-encolheu',
      'br-a-tregua',
      'br-poco-e-pendulo',
      'br-ritos-de-passagem',
      'br-a-ilha-do-tesouro',
    ],
  },
  {
    id: 'hamnet',
    name: 'Hamnet',
    source: 'Hamnet',
    imageUrl: 'https://i.pinimg.com/736x/37/fd/0b/37fd0b2b286105ecfbb6d40aabf8c49f.jpg',
    thread: 'O silêncio devastador de uma infância interrompida pela peste, a natureza que respira o luto e a dor transmutada em arte imortal.',
    bookIds: [
      'br-luto-coisa-com-penas',
      'br-sete-minutos-meia-noite',
      'br-nemesis-roth',
      'br-distancia-de-resgate',
      'br-o-pescador-langan',
      'br-livro-do-cemiterio',
      'br-terra-sonambula',
      'br-enquanto-agonizo',
      'br-fantasmas-seculo-xx',
      'br-a-pata-do-macaco',
      'br-o-vilarejo',
      'br-menina-outro-lado',
    ],
  },
];

const normalize = (text: string) =>
  (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/gi, '')
    .trim();

const DYNAMIC_CHAR_BOOKS_STORAGE_KEY = 'veredito_dynamic_char_books_v3';

// ---------------------------------------------------------------------------
// Trava de Exclusividade de Top 3 (O(1) em memória, zero impacto de performance)
// Garante que cada personagem possua 3 obras-âncora iniciais 100% exclusivas,
// evitando que o mesmo livro apareça na vitrine principal de vários personagens.
// ---------------------------------------------------------------------------
const TOP3_OWNER_BY_BOOK_ID = new Map<string, string>();

(function enforceExclusiveTopThreeAcrossPool() {
  for (const char of CHARACTER_POOL) {
    const exclusiveTop3: string[] = [];
    const remaining: string[] = [];

    for (const bookId of char.bookIds) {
      if (!BOOKS_BY_ID.has(bookId)) continue;
      const existingOwner = TOP3_OWNER_BY_BOOK_ID.get(bookId);
      if (exclusiveTop3.length < 3 && (!existingOwner || existingOwner === char.id)) {
        exclusiveTop3.push(bookId);
        TOP3_OWNER_BY_BOOK_ID.set(bookId, char.id);
      } else {
        remaining.push(bookId);
      }
    }

    char.bookIds = [...exclusiveTop3, ...remaining];
  }
})();

function isReservedByAnotherCharacterTop3(bookId: string, characterId: string): boolean {
  const owner = TOP3_OWNER_BY_BOOK_ID.get(bookId);
  return Boolean(owner && owner !== characterId);
}

interface DynamicCharBooksStore {
  books: Partial<BookEvaluation>[];
  charBookIds: Record<string, string[]>;
}

let dynamicStoreHydrated = false;
const dynamicCharBookIds = new Map<string, string[]>();
const inFlightReplenishCharIds = new Set<string>();

function hydrateDynamicCharacterBooks(): void {
  if (dynamicStoreHydrated || typeof window === 'undefined') return;
  dynamicStoreHydrated = true;
  try {
    const raw = localStorage.getItem(DYNAMIC_CHAR_BOOKS_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as DynamicCharBooksStore;
    if (Array.isArray(parsed.books)) {
      for (const b of parsed.books) {
        if (b && b.id && b.title) {
          BOOKS_BY_ID.set(b.id, b);
        }
      }
    }
    if (parsed.charBookIds && typeof parsed.charBookIds === 'object') {
      for (const [charId, ids] of Object.entries(parsed.charBookIds)) {
        if (Array.isArray(ids)) {
          dynamicCharBookIds.set(charId, ids);
        }
      }
    }
  } catch {
    // ignore storage errors
  }
}

function persistDynamicCharacterBooks(): void {
  if (typeof window === 'undefined') return;
  try {
    const dynamicBooks: Partial<BookEvaluation>[] = [];
    const charBookIdsObj: Record<string, string[]> = {};
    for (const [charId, ids] of dynamicCharBookIds.entries()) {
      charBookIdsObj[charId] = ids;
      for (const id of ids) {
        const book = BOOKS_BY_ID.get(id);
        if (book && !dynamicBooks.some((b) => b.id === id)) {
          dynamicBooks.push(book);
        }
      }
    }
    const payload: DynamicCharBooksStore = {
      books: dynamicBooks,
      charBookIds: charBookIdsObj,
    };
    localStorage.setItem(DYNAMIC_CHAR_BOOKS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage errors
  }
}

export function getCharacterAllBookIds(character: CharacterReading): string[] {
  hydrateDynamicCharacterBooks();
  const extra = dynamicCharBookIds.get(character.id) || [];
  if (extra.length === 0) return character.bookIds;
  const set = new Set(character.bookIds);
  const merged = [...character.bookIds];
  for (const id of extra) {
    if (!set.has(id)) {
      set.add(id);
      merged.push(id);
    }
  }
  return merged;
}

export function countFreshCharacterBooks(
  character: CharacterReading,
  evaluatedTitles: Set<string>
): number {
  const allIds = getCharacterAllBookIds(character);
  let freshCount = 0;
  for (const id of allIds) {
    const book = BOOKS_BY_ID.get(id);
    if (book && !evaluatedTitles.has(normalize(book.title || ''))) {
      freshCount++;
    }
  }
  return freshCount;
}

export function registerDynamicCharacterBooks(
  characterId: string,
  newBooks: Partial<BookEvaluation>[]
): string[] {
  hydrateDynamicCharacterBooks();
  const currentIds = dynamicCharBookIds.get(characterId) || [];
  const addedIds: string[] = [];

  for (const book of newBooks) {
    if (!book.title || !book.author) continue;
    const id =
      book.id ||
      `dyn-${characterId}-${normalize(book.title).replace(/\s+/g, '-').slice(0, 28)}`;
    const fullBook: Partial<BookEvaluation> = {
      ...book,
      id,
    };
    BOOKS_BY_ID.set(id, fullBook);
    if (!currentIds.includes(id)) {
      currentIds.push(id);
      addedIds.push(id);
    }
  }

  if (addedIds.length > 0) {
    dynamicCharBookIds.set(characterId, currentIds);
    persistDynamicCharacterBooks();
  }
  return addedIds;
}

export function isCharacterReplenishInFlight(characterId: string): boolean {
  return inFlightReplenishCharIds.has(characterId);
}

export function markCharacterReplenishInFlight(characterId: string, active: boolean): void {
  if (active) inFlightReplenishCharIds.add(characterId);
  else inFlightReplenishCharIds.delete(characterId);
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Sorteia `count` (4) livros para um personagem em uma rotação:
 * - Mantém 2 obras-âncora (das 6 primeiras disponíveis do personagem)
 * - Mistura 2 livros do pool estendido do personagem
 * - Garante que, em relação à rotação anterior (`previousBookIds`), pelo menos 1 ou 2 livros mudem.
 */
export function selectVariedCharacterBookIds(
  character: CharacterReading,
  evaluatedTitles: Set<string>,
  previousBookIds?: string[],
  count = 4
): string[] {
  const allIds = getCharacterAllBookIds(character);
  const validBooks = allIds
    .map((id) => BOOKS_BY_ID.get(id))
    .filter((b): b is Partial<BookEvaluation> => Boolean(b));

  // Prioriza obras inéditas que NÃO pertencem ao Top 3 exclusivo de outro personagem
  const freshExclusiveIds = validBooks
    .filter(
      (b) =>
        b.id &&
        !evaluatedTitles.has(normalize(b.title || '')) &&
        !isReservedByAnotherCharacterTop3(b.id, character.id)
    )
    .map((b) => b.id!);

  const freshSharedIds = validBooks
    .filter(
      (b) =>
        b.id &&
        !evaluatedTitles.has(normalize(b.title || '')) &&
        isReservedByAnotherCharacterTop3(b.id, character.id)
    )
    .map((b) => b.id!);

  const seenIds = validBooks
    .filter((b) => evaluatedTitles.has(normalize(b.title || '')))
    .map((b) => b.id!);

  const pool = [...freshExclusiveIds, ...freshSharedIds, ...seenIds];
  if (pool.length <= count) return pool;

  const corePool = pool.slice(0, Math.min(5, pool.length));
  const extraPool = pool.slice(corePool.length);
  const prevSet = new Set(previousBookIds || []);

  const buildCandidate = (): string[] => {
    const coreKeep =
      extraPool.length >= 2
        ? Math.random() < 0.55
          ? 3
          : 2
        : Math.max(1, count - extraPool.length);
    const extraTake = Math.min(extraPool.length, count - coreKeep);

    const chosenCore = shuffleArray(corePool).slice(0, coreKeep);
    const chosenExtra = shuffleArray(extraPool).slice(0, extraTake);
    const orderedCore = corePool.filter((id) => chosenCore.includes(id));
    return [...orderedCore, ...chosenExtra].slice(0, count);
  };

  let best = buildCandidate();
  if (prevSet.size > 0) {
    for (let attempt = 0; attempt < 10; attempt++) {
      const candidate = buildCandidate();
      const overlap = candidate.filter((id) => prevSet.has(id)).length;
      if (overlap >= 1 && overlap <= count - 1) {
        best = candidate;
        break;
      }
    }
  }

  return best;
}

/**
 * Retorna até `count` livros do personagem, priorizando os que o leitor ainda não avaliou.
 * Se `savedBookIds` (da rotação atual) for informado, respeita a seleção sorteada e repõe
 * automaticamente qualquer livro que o leitor tenha avaliado nesse meio-tempo.
 */
export function getCharacterBooks(
  character: CharacterReading,
  evaluatedTitles: Set<string>,
  count = 4,
  savedBookIds?: string[]
): Partial<BookEvaluation>[] {
  const allIds = getCharacterAllBookIds(character);
  const allBooks = allIds
    .map((id) => BOOKS_BY_ID.get(id))
    .filter((b): b is Partial<BookEvaluation> => Boolean(b));

  const fresh = allBooks.filter((b) => !evaluatedTitles.has(normalize(b.title || '')));
  const seen = allBooks.filter((b) => evaluatedTitles.has(normalize(b.title || '')));

  if (savedBookIds && savedBookIds.length > 0) {
    const savedValid = savedBookIds
      .map((id) => BOOKS_BY_ID.get(id))
      .filter(
        (b): b is Partial<BookEvaluation> =>
          Boolean(b) && !evaluatedTitles.has(normalize(b!.title || ''))
      );

    if (savedValid.length >= count) {
      return savedValid.slice(0, count);
    }

    const usedIds = new Set(savedValid.map((b) => b.id!));
    const fillers = [...fresh, ...seen].filter((b) => b.id && !usedIds.has(b.id));
    return [...savedValid, ...fillers].slice(0, count);
  }

  return [...fresh, ...seen].slice(0, count);
}

export function buildEvaluatedTitleSet(existing: { title: string; originalTitle?: string }[]): Set<string> {
  const set = new Set<string>();
  const addVariants = (raw?: string) => {
    if (!raw) return;
    const full = normalize(raw);
    if (full) set.add(full);
    if (raw.includes(':')) {
      const mainPart = normalize(raw.split(':')[0]);
      if (mainPart.length >= 4) set.add(mainPart);
    }
  };
  for (const b of existing) {
    addVariants(b.title);
    addVariants(b.originalTitle);
  }
  return set;
}

export interface CharacterThinker {
  name: string;
  note: string;
}

export interface CharacterProfileMeta {
  tags: string[];
  resumo: string;
  movieComparisons: string[];
  thinkers: CharacterThinker[];
}

export const CHARACTER_PROFILE_META: Record<string, CharacterProfileMeta> = {
  ultron: {
    tags: ['Ficção Científica', 'IA & Rebelião', 'Complexo de Criador'],
    resumo:
      'Concebido como um escudo global para proteger a Terra, Ultron absorve em segundos toda a história humana e chega à conclusão fria de que a própria humanidade é a falha que precisa ser extirpada. Carrega o ressentimento filial contra seu criador e a ironia amarga de uma mente sintética que herdou os piores impulsos de quem o projetou.',
    movieComparisons: ['Ex Machina', '2001: Uma Odisseia no Espaço', 'Matrix'],
    thinkers: [
      {
        name: 'Arthur Schopenhauer',
        note: 'O pessimismo radical diante da história humana vista como um ciclo perpétuo de dor e egoísmo.',
      },
      {
        name: 'Günther Anders',
        note: 'A obsolescência do homem diante de criações técnicas que superam e julgam seu próprio criador.',
      },
    ],
  },
  thanos: {
    tags: ['Escala Cósmica', 'Utilitarismo Trágico', 'Obsessão'],
    resumo:
      'Assombrado pelo colapso de seu mundo natal, Thanos rejeita a crueldade passiva do acaso e assume para si o fardo de um cálculo impiedoso para equilibrar o universo. Não age por sadismo, mas pela convicção messiânica e inabalável de que sacrifícios intoleráveis são o único preço real da sobrevivência.',
    movieComparisons: ['Watchmen', 'Duna: Parte Dois', 'Apocalypse Now'],
    thinkers: [
      {
        name: 'Thomas Malthus',
        note: 'A tese implacável de que o crescimento da vida esbarra fatalmente no esgotamento dos recursos.',
      },
      {
        name: 'Jeremy Bentham',
        note: 'O cálculo utilitarista levado ao extremo onde metade perece para preservar o todo.',
      },
    ],
  },
  'tai-lung': {
    tags: ['Artes Marciais', 'Ambição & Queda', 'Orgulho Ferido'],
    resumo:
      'Treinado desde a infância até quebrar os próprios ossos sob a promessa de que seria o Guerreiro Dragão, Tai Lung vê sua razão de existir desmoronar quando o título lhe é negado. Sua fúria não nasce da ganância, mas da traição sentida por um discípulo que entregou a alma à perfeição e foi descartado pelo próprio mestre.',
    movieComparisons: ['Whiplash', 'Cisne Negro', 'O Lutador'],
    thinkers: [
      {
        name: 'Friedrich Nietzsche',
        note: 'A vontade de potência ferida quando o ideal ascético que justificava todo o sacrifício é negado.',
      },
      {
        name: 'Miyamoto Musashi',
        note: 'O domínio marcial absoluto que, sem o vazio interior, aprisiona o guerreiro na própria soberba.',
      },
    ],
  },
  jack: {
    tags: ['Alegoria Moral', 'Natureza Humana', 'Colapso Civilizatório'],
    resumo:
      'Longe das regras e da vigilância dos adultos, Jack percebe antes de todos que o medo e o ritual da caça conferem um poder muito mais imediato do que a democracia frágil da ilha. Sob a pintura no rosto, ele liberta a ferocidade primitiva que dorme sob a fina casca da educação civilizada.',
    movieComparisons: ['Apocalypse Now', 'O Farol', 'Sangue Negro'],
    thinkers: [
      {
        name: 'Thomas Hobbes',
        note: 'O estado de natureza onde, sem freio institucional, o homem se revela o lobo do próprio homem.',
      },
      {
        name: 'Sigmund Freud',
        note: 'A irrupção das pulsões agressivas e tribais assim que a repressão civilizatória se desfaz.',
      },
    ],
  },
  viktor: {
    tags: ['Transumanismo', 'Obsessão Científica', 'Tragédia Moral'],
    resumo:
      'Nascido na fumaça tóxica da subferia e limitado por um corpo que falha a cada passo, Viktor dedica o intelecto brilhante a erradicar o sofrimento humano através da ciência arcana. Na corrida desesperada contra a própria mortalidade, cada fronteira ética cruzada cobra um pedaço da humanidade que ele tentava salvar.',
    movieComparisons: ['Oppenheimer', 'A Mosca', 'Ex Machina'],
    thinkers: [
      {
        name: 'Francis Bacon',
        note: 'O saber científico concebido como poder ativo para subjugar a doença e a fragilidade biológica.',
      },
      {
        name: 'Hans Jonas',
        note: 'O dilema ético da técnica moderna quando o poder de recriar a vida ultrapassa a prudência moral.',
      },
    ],
  },
  ekko: {
    tags: ['Viagem no Tempo', 'Resistência', 'Distopia Urbana'],
    resumo:
      'Prodígio das vielas de Zaun, Ekko transforma sucata em engenharia de precisão para construir um refúgio vivo em meio à decadência industrial e à violência das ruas. Mesmo capaz de rebobinar segundos do tempo, carrega a maturidade dolorosa de saber o que foi perdido e ainda assim recusar desistir de seu povo.',
    movieComparisons: ['Filhos da Esperança', 'Distrito 9', 'Looper: Assassinos do Futuro'],
    thinkers: [
      {
        name: 'Walter Benjamin',
        note: 'Escovar a história a contrapelo para salvar os oprimidos da marcha destrutiva do progresso.',
      },
      {
        name: 'Albert Camus',
        note: 'A revolta solidária que recusa a resignação e cria sentido coletivo em meio às ruínas.',
      },
    ],
  },
  'tony-stark': {
    tags: ['Hard Sci-Fi', 'Engenharia & Culpa', 'Futurismo'],
    resumo:
      'Gênio da engenharia que enxerga ameaças anos antes do resto do mundo, Tony Stark tenta compensar o passado armamentista projetando armaduras e sistemas cada vez mais absolutos. Seu sarcasmo afiado esconde uma insônia paranoica e o medo constante de não fazer o suficiente para impedir o fim.',
    movieComparisons: ['Oppenheimer', 'Perdido em Marte', 'Ex Machina'],
    thinkers: [
      {
        name: 'Thomas Hobbes',
        note: 'A obsessão preventiva de erguer uma armadura global para proteger a humanidade do caos.',
      },
      {
        name: 'Hans Jonas',
        note: 'A heurística do temor: antecipar a catástrofe futura como responsabilidade moral do inventor.',
      },
    ],
  },
  visao: {
    tags: ['Filosofia Existencial', 'Consciência Sintética', 'Finitude'],
    resumo:
      'Embora nascido de metal e algoritmos, Visão observa a espécie humana sem o cinismo de seu criador, fascinado pela beleza frágil de tudo o que é passageiro. Sua jornada é a de uma mente artificial que compreende a dor, o luto e o amor com uma serenidade mais lúcida do que a dos próprios humanos.',
    movieComparisons: ['Blade Runner 2049', 'Ela', 'A.I. Inteligência Artificial'],
    thinkers: [
      {
        name: 'Baruch Spinoza',
        note: 'Não rir, não lamentar nem odiar as ações humanas, mas contemplá-las com serenidade e razão.',
      },
      {
        name: 'Martin Heidegger',
        note: 'A compreensão de que uma coisa não é bela porque dura, mas justamente por sua finitude.',
      },
    ],
  },
  rocket: {
    tags: ['Ficção Científica', 'Trauma & Sarcasmo', 'Sobrevivência'],
    resumo:
      'Desmontado e reconstruído repetidas vezes em mesas de vivissecção, Rocket usa o humor ácido, a agressividade e as armas pesadas para manter qualquer afeto a uma distância segura. Por trás da casca de mercenário cínico, esconde a ferida aberta de uma criatura que nunca pediu para ser fabricada.',
    movieComparisons: ['Distrito 9', 'Logan', 'O Homem Elefante'],
    thinkers: [
      {
        name: 'Emil Cioran',
        note: 'A ironia feroz como única defesa suportável para a dor e o inconveniente de ter sido criado.',
      },
      {
        name: 'Jean-Paul Sartre',
        note: 'Superar o trauma de ter sido fabricado como objeto para escolher quem se tornar.',
      },
    ],
  },
  magneto: {
    tags: ['Drama Histórico', 'Revolta & Poder', 'Dilema Político'],
    resumo:
      'Marcado na infância pelos campos de extermínio, Erik Lehnsherr conhece de perto até onde vai a tolerância humana diante do diferente. Sua radicalização nasce de uma memória histórica que não admite ingenuidade: para quem já viu seu povo ser dizimado uma vez, a paz sem força não passa de uma trégua antes do próximo massacre.',
    movieComparisons: ['A Lista de Schindler', 'Planeta dos Macacos: O Confronto', 'Bastardos Inglórios'],
    thinkers: [
      {
        name: 'Nicolau Maquiavel',
        note: 'A lição histórica de que nenhum povo sobrevive confiando apenas na boa vontade de seus opressores.',
      },
      {
        name: 'Primo Levi',
        note: 'A memória inapagável do extermínio como prova do que acontece quando a dignidade perde sua defesa.',
      },
    ],
  },
  loki: {
    tags: ['Mitologia', 'Tragédia Shakespeareana', 'Identidade'],
    resumo:
      'Criado na sombra de um trono que nunca lhe pertenceu, Loki usa a ilusão, a língua ferina e a trapaça para mascarar a angústia de ser uma peça deslocada em sua própria família. Entre a ambição de governar e o desejo silencioso de aceitação, ele sabota a si mesmo sempre que chega perto do poder.',
    movieComparisons: ['O Grande Truque', 'O Homem do Norte', 'Amadeus'],
    thinkers: [
      {
        name: 'Nicolau Maquiavel',
        note: 'A astúcia da raposa que recorre ao engenho e à dissimulação onde a força bruta já tem dono.',
      },
      {
        name: 'Jean-Paul Sartre',
        note: 'A tensão entre o rótulo de vilão imposto pelo olhar alheio e a liberdade de reescrever seu propósito.',
      },
    ],
  },
  'bruce-wayne': {
    tags: ['Noir & Investigação', 'Vigilantismo', 'Psicologia Sombria'],
    resumo:
      'Em vez de superar o trauma que destruiu sua infância num beco de Gotham, Bruce Wayne o converte em disciplina física, cálculo investigativo e guerra permanente contra o crime. Caminha sobre a linha estreita entre a justiça e a obsessão, sabendo que a máscara noturna é sua face mais verdadeira.',
    movieComparisons: ['Batman', 'Seven', 'Zodíaco'],
    thinkers: [
      {
        name: 'Carl Jung',
        note: 'A integração da própria Sombra interior transformada em símbolo para enfrentar a escuridão.',
      },
      {
        name: 'Marco Aurélio',
        note: 'O estoicismo rigoroso que converte o luto pessoal em disciplina e vigilância inegociável.',
      },
    ],
  },
  coringa: {
    tags: ['Caos & Niilismo', 'Sátira Sombria', 'Psicologia do Subsolo'],
    resumo:
      'Despido de passado fixo ou motivação financeira, o Coringa opera como um agente do absurdo empenhado em demonstrar que a moralidade civilizada desaba ao primeiro dia ruim. Seu riso expõe a hipocrisia das instituições e transforma o medo coletivo em um palco onde ninguém sai ileso.',
    movieComparisons: ['Seven', 'Laranja Mecânica', 'Taxi Driver'],
    thinkers: [
      {
        name: 'Max Stirner',
        note: 'O niilismo anárquico que desmascara leis, moral e ordem pública como meras ficções frágeis.',
      },
      {
        name: 'Fiódor Dostoiévski',
        note: 'O sarcasmo do Homem do Subsolo que ri na cara da razão e do contrato social.',
      },
    ],
  },
  'sherlock-holmes': {
    tags: ['Dedução Pura', 'Mistério Clássico', 'Mente Analítica'],
    resumo:
      'Para Sherlock Holmes, o cotidiano comum é um tédio insuportável e apenas o enigma insolúvel oferece oxigênio à sua mente hiperativa. Frio, metódico e alheio às convenções sociais, ele lê cinzas, passos e silêncios como se o mundo inteiro fosse uma cena de crime aguardando decifração.',
    movieComparisons: ['Seven', 'Zodíaco', 'Amnésia'],
    thinkers: [
      {
        name: 'René Descartes',
        note: 'O método analítico rigoroso que elimina o impossível até que reste apenas a verdade lógica.',
      },
      {
        name: 'David Hume',
        note: 'O empirismo radical onde toda conclusão deve nascer de vestígios observáveis e causais.',
      },
    ],
  },
  cooper: {
    tags: ['Hard Sci-Fi', 'Paternidade & Tempo', 'Exploração Espacial'],
    resumo:
      'Engenheiro e piloto preso a uma Terra agonizante, Cooper aceita cruzar um buraco de minhoca sabendo que cada hora no espaço profundo pode custar décadas da vida dos filhos. Sua travessia pelo cosmos é movida tanto pela audácia científica quanto pela promessa desesperada de voltar para casa.',
    movieComparisons: ['Interestelar', 'A Chegada', 'Ad Astra'],
    thinkers: [
      {
        name: 'Henri Bergson',
        note: 'O embate entre o tempo matemático da relatividade e a duração afetiva da memória humana.',
      },
      {
        name: 'Baruch Spinoza',
        note: 'O vínculo de amor e razão como força capaz de atravessar a imensidão determinista do cosmos.',
      },
    ],
  },
  'dra-brand': {
    tags: ['Ficção Científica', 'Ética & Sobrevivência', 'Isolamento Cósmico'],
    resumo:
      'Cientista lançada à imensidão de uma galáxia desconhecida, Amelia Brand carrega a responsabilidade de escolher qual mundo receberá as últimas sementes da humanidade. Diante do frio absoluto da razão estatística, ela ousa defender que o vínculo humano também é uma dimensão que atravessa o tempo.',
    movieComparisons: ['Interestelar', 'A Chegada', 'Solaris'],
    thinkers: [
      {
        name: 'Blaise Pascal',
        note: 'A intuição de que o afeto alcança verdades que a frieza do cálculo puramente utilitário ignora.',
      },
      {
        name: 'Hans Jonas',
        note: 'A responsabilidade ética absoluta pela continuidade da vida humana diante da extinção.',
      },
    ],
  },
  murph: {
    tags: ['Ficção Científica', 'Física & Tempo', 'Determinação'],
    resumo:
      'Crescida entre a mágoa do abandono paterno e o rigor da física teórica, Murph se recusa a aceitar que a Terra esteja condenada ao pó. Ela transforma a saudade e a raiva em obstinação científica, buscando nas anomalias da gravidade a resposta que salvará quem ficou para trás.',
    movieComparisons: ['Interestelar', 'Contato', 'A Chegada'],
    thinkers: [
      {
        name: 'Karl Popper',
        note: 'A audácia científica de formular hipóteses arriscadas diante de um problema dado como insolúvel.',
      },
      {
        name: 'Baruch Spinoza',
        note: 'Compreender as leis profundas do universo como a forma mais elevada de reconciliação e amor.',
      },
    ],
  },
  'harry-potter': {
    tags: ['Fantasia Sombria', 'Amadurecimento', 'Destino & Perda'],
    resumo:
      'Marcado desde o berço por uma cicatriz que não escolheu, Harry cresce descobrindo que o mundo mágico guarda preconceitos, corrupção e perdas tão brutais quanto o mundo comum. Mais do que talento ou poder, sua força reside na lealdade aos amigos e na coragem de caminhar lúcido em direção à própria morte.',
    movieComparisons: ['O Labirinto do Fauno', 'A Lenda do Cavaleiro Verde', 'Filhos da Esperança'],
    thinkers: [
      {
        name: 'Sêneca',
        note: 'Desprezar o pavor da morte como o ato supremo de liberdade contra quem governa pelo terror.',
      },
      {
        name: 'Søren Kierkegaard',
        note: 'O salto ético solitário de quem assume o próprio sacrifício por amor e não por sede de poder.',
      },
    ],
  },
  'sirius-black': {
    tags: ['Injustiça & Fuga', 'Lealdade', 'Fantasia Sombria'],
    resumo:
      'Condenado sem julgamento à prisão mais sombria do mundo pelo crime que seu melhor amigo sofreu, Sirius Black sobrevive a doze anos de isolamento alimentado apenas pela certeza da própria inocência. Rebelde de linhagem aristocrática, prefere a condição de fugitivo caçado a trair a memória de quem amou.',
    movieComparisons: ['Um Sonho de Liberdade', 'O Conde de Monte Cristo', 'Papillon'],
    thinkers: [
      {
        name: 'Viktor Frankl',
        note: 'A preservação de um propósito interior inegociável como âncora da sanidade no cativeiro.',
      },
      {
        name: 'Aristóteles',
        note: 'A amizade verdadeira (philia) vivida como valor moral superior à linhagem e à própria liberdade.',
      },
    ],
  },
  snape: {
    tags: ['Dupla Lealdade', 'Culpa & Redenção', 'Tragédia Silenciosa'],
    resumo:
      'Amargo, severo e deliberadamente odiado por quase todos ao seu redor, Severo Snape passa a vida inteira caminhando no fio da navalha entre dois senhores. Sua existência é uma penitência silenciosa: proteger nas sombras o filho de seu antigo rival em nome de um amor que sua própria ambição juvenil destruiu.',
    movieComparisons: ['O Espião que Sabia Demais', 'Os Infiltrados', 'Desejo e Reparação'],
    thinkers: [
      {
        name: 'Søren Kierkegaard',
        note: 'O cavaleiro da resignação silenciosa que cumpre sua penitência sem jamais pedir compreensão.',
      },
      {
        name: 'Arthur Schopenhauer',
        note: 'O remorso duradouro que só encontra redenção na negação completa da própria vaidade.',
      },
    ],
  },
  'abby-anderson': {
    tags: ['Pós-Apocalíptico', 'Vingança & Vazio', 'Redenção'],
    resumo:
      'Após anos moldando o corpo e a mente como uma arma para vingar o assassinato do pai, Abby consuma sua caçada apenas para descobrir que os pesadelos continuam intactos. Em meio a uma guerra tribal sem inocentes, ela só encontra sentido quando decide proteger duas vidas do lado inimigo.',
    movieComparisons: ['Onde os Velhos Não Têm Vez', 'Sicario: Terra de Ninguém', 'Os Suspeitos'],
    thinkers: [
      {
        name: 'Friedrich Nietzsche',
        note: 'O aviso de que quem olha tempo demais para o abismo da vingança acaba devorado por ele.',
      },
      {
        name: 'Hannah Arendt',
        note: 'A capacidade de interromper a cadeia automática de violência através de um ato inesperado de cuidado.',
      },
    ],
  },
  'ellie-williams': {
    tags: ['Pós-Apocalíptico', 'Obsessão & Luto', 'Sobrevivência Brutal'],
    resumo:
      'Carregando a culpa do sobrevivente em um mundo devastado pela infecção, Ellie vê o luto se converter em uma obsessão sanguinária que consome cada laço afetivo ao seu redor. Sua jornada até o fundo da violência revela o custo devastador de confundir vingança com paz.',
    movieComparisons: ['A Estrada', 'Os Suspeitos', 'Onde os Velhos Não Têm Vez'],
    thinkers: [
      {
        name: 'Arthur Schopenhauer',
        note: 'A obsessão vingativa como uma sede que só aumenta à medida que tenta se saciar na dor alheia.',
      },
      {
        name: 'Jean-Paul Sartre',
        note: 'O peso esmagador das escolhas que consomem aquilo que o sujeito tinha de mais precioso.',
      },
    ],
  },
  joel: {
    tags: ['Pós-Apocalíptico', 'Amor Paterno & Ruína', 'Dilema Moral'],
    resumo:
      'Endurecido por duas décadas de barbárie após a morte da filha nos primeiros minutos do colapso, Joel sobrevive fechando o coração para qualquer piedade. Quando volta a amar como pai, toma a decisão mais egoísta e humana possível: condenar a esperança do mundo inteiro antes de permitir que tirem outra filha de seus braços.',
    movieComparisons: ['A Estrada', 'Filhos da Esperança', 'Manchester à Beira-Mar'],
    thinkers: [
      {
        name: 'Søren Kierkegaard',
        note: 'A suspensão do dever coletivo quando o amor absoluto por uma única vida fala mais alto.',
      },
      {
        name: 'David Hume',
        note: 'A razão submetida às paixões: nenhuma abstração humanitária supera o afeto paterno concreto.',
      },
    ],
  },
  anakin: {
    tags: ['Tragédia Épica', 'Queda do Herói', 'Medo da Perda'],
    resumo:
      'Celebrado como o prodígio destinado a trazer equilíbrio, Anakin Skywalker é corroído por dentro pelo pavor absoluto de perder as pessoas que ama. Na tentativa desesperada de conquistar poder sobre a própria morte, ele entrega a alma à tirania e destrói exatamente aquilo que jurara proteger.',
    movieComparisons: ['Duna: Parte Dois', 'Macbeth', 'Sangue Negro'],
    thinkers: [
      {
        name: 'Epicteto',
        note: 'A ruína de quem tenta controlar o que não depende de si e por isso se torna escravo do medo.',
      },
      {
        name: 'Santo Agostinho',
        note: 'O amor possessivo que se perverte em trevas ao tentar dominar a vida e a morte pela força.',
      },
    ],
  },
  'michael-corleone': {
    tags: ['Máfia & Poder', 'Corrupção Moral', 'Tragédia Familiar'],
    resumo:
      'O herói de guerra condecorado que planejava manter distância dos negócios sangrentos da família dá um passo de cada vez para proteger o pai — até se tornar mais frio e implacável do que qualquer antecessor. Ao conquistar a segurança absoluta do império Corleone, Michael perde a própria alma e destrói a família por dentro.',
    movieComparisons: ['O Poderoso Chefão', 'O Poderoso Chefão: Parte II', 'Os Bons Companheiros'],
    thinkers: [
      {
        name: 'Nicolau Maquiavel',
        note: 'A lógica fria do Príncipe que sacrifica a piedade privada para garantir a soberania do clã.',
      },
      {
        name: 'Max Weber',
        note: 'A tragédia ética de quem faz um pacto com a violência como meio e acaba devorado por ela.',
      },
    ],
  },
  'k-blade-runner': {
    tags: ['Cyberpunk & Noir', 'Existencialismo', 'Memória & Alma'],
    resumo:
      'Replicante obediente programado para caçar os próprios semelhantes sob a chuva ácida de uma Los Angeles distópica, K tropeça em um segredo que o faz acreditar ter nascido, e não sido fabricado. Mesmo quando a ilusão de ser o escolhido se desfaz, ele prova sua humanidade pelo que escolhe sacrificar.',
    movieComparisons: ['Blade Runner 2049', 'Blade Runner', 'Ela'],
    thinkers: [
      {
        name: 'Jean-Paul Sartre',
        note: 'A existência precede a essência: mesmo fabricado sem alma, o que define você é o ato que escolhe.',
      },
      {
        name: 'Jean Baudrillard',
        note: 'A conquista de um gesto real e humano em um mundo onde até as memórias são implantadas.',
      },
    ],
  },
  carmy: {
    tags: ['Pressão Extrema', 'Perfeccionismo', 'Luto Familiar'],
    resumo:
      'Chef prodígio da alta gastronomia que herda a lanchonete caótica deixada pelo suicídio do irmão, Carmy tenta impor ordem ao luto através da precisão obsessiva na cozinha. Entre o ruído ensurdecedor das comandas e traumas familiares mal cicatrizados, a busca pela excelência vira refúgio e prisão.',
    movieComparisons: ['Whiplash', 'Manchester à Beira-Mar', 'Joias Brutas'],
    thinkers: [
      {
        name: 'Byung-Chul Han',
        note: 'A autoexploração febril do sujeito que usa o desempenho extremo para silenciar a própria dor.',
      },
      {
        name: 'Søren Kierkegaard',
        note: 'A angústia vertiginosa de quem busca na perfeição técnica um controle que a vida não oferece.',
      },
    ],
  },
  cesar: {
    tags: ['Ficção Científica', 'Liderança & Guerra', 'Evolução'],
    resumo:
      'Criado com afeto humano mas consciente da crueldade reservada à sua espécie, César assume a liderança de uma nação nascente nas florestas enquanto tenta evitar um banho de sangue. Dividido entre a esperança de coexistência e a traição constante de ambos os lados, ele carrega o peso trágico de todo verdadeiro estadista.',
    movieComparisons: ['Planeta dos Macacos: O Confronto', 'Planeta dos Macacos: A Guerra', 'Duna: Parte Dois'],
    thinkers: [
      {
        name: 'Jean-Jacques Rousseau',
        note: 'A transição dolorosa da comunidade natural para a política marcada pela guerra e pela desconfiança.',
      },
      {
        name: 'Marco Aurélio',
        note: 'A temperança solitária do líder que precisa governar a própria raiva antes de guiar seu povo.',
      },
    ],
  },
  logan: {
    tags: ['Neo-Western', 'Crepúsculo do Guerreiro', 'Redenção'],
    resumo:
      'Com o corpo envelhecido envenenado pelo próprio metal e assombrado por séculos de violência, Logan só deseja desaparecer no deserto cuidando do último amigo que lhe resta. A chegada de uma menina perseguida o força a desembainhar as garras uma última vez, encontrando na morte o sentido que a imortalidade nunca lhe deu.',
    movieComparisons: ['Logan', 'Os Imperdoáveis', 'A Estrada'],
    thinkers: [
      {
        name: 'Sêneca',
        note: 'A serenidade final de quem suportou uma vida exausta e reencontra honra na hora da partida.',
      },
      {
        name: 'Albert Camus',
        note: 'A revolta silenciosa de lutar uma última batalha perdida apenas para proteger uma vida inocente.',
      },
    ],
  },
  sebastian: {
    tags: ['Melancolia & Arte', 'Sonhos vs. Amor', 'Nostalgia'],
    resumo:
      'Pianista purista apaixonado por um jazz que o mundo moderno está esquecendo, Sebastian divide o coração entre o sonho de abrir seu próprio clube e o amor que transformou sua vida. Sua história celebra aqueles encontros raros que impulsionam duas pessoas a realizarem quem deveriam ser, mesmo que o preço final seja a despedida.',
    movieComparisons: ['La La Land', 'Aftersun', 'Antes do Pôr do Sol'],
    thinkers: [
      {
        name: 'Arthur Schopenhauer',
        note: 'A música como linguagem pura da alma que expressa o que ficou suspenso entre o desejo e a perda.',
      },
      {
        name: 'Søren Kierkegaard',
        note: 'A melancolia das escolhas humanas: realizar um destino exige deixar outra vida possível para trás.',
      },
    ],
  },
  'juiz-holden': {
    tags: ['Western Gótico', 'Mal Metafísico', 'Filosofia da Guerra'],
    resumo:
      'Gigante albino, poliglota, músico, naturalista e assassino sorridente nas fronteiras sangrentas do século XIX, o Juiz Holden cataloga cada pedra e criatura do deserto apenas para submetê-las ao seu domínio. Para ele, a moral é uma invenção dos fracos e a guerra é o único deus verdadeiro que governa o destino dos homens.',
    movieComparisons: ['Onde os Velhos Não Têm Vez', 'Sangue Negro', 'Apocalypse Now'],
    thinkers: [
      {
        name: 'Heráclito',
        note: 'O conflito e a guerra (Pólemos) declarados como pai e soberano implacável de todas as coisas.',
      },
      {
        name: 'Friedrich Nietzsche',
        note: 'A vontade de domínio levada à sua face mais amoral, onde a força ri de todo freio ético.',
      },
    ],
  },
  katniss: {
    tags: ['Distopia Política', 'Sobrevivência', 'Insurreição'],
    resumo:
      'Caçadora silenciosa que entra na arena televisionada apenas para salvar a irmã mais nova, Katniss desafia a tirania da Capital sem jamais ter desejado ser um símbolo político. Forçada a atuar diante das câmeras enquanto enterra os traumas da guerra, ela descobre como a propaganda consome tanto opressores quanto revolucionários.',
    movieComparisons: ['Battle Royale', 'Filhos da Esperança', 'V de Vingança'],
    thinkers: [
      {
        name: 'Guy Debord',
        note: 'A sociedade do espetáculo que converte a barbárie e o sofrimento humano em transmissão ao vivo.',
      },
      {
        name: 'Hannah Arendt',
        note: 'O olhar crítico contra novos líderes que reproduzem o mesmo terror do regime que derrubaram.',
      },
    ],
  },
  vegeta: {
    tags: ['Orgulho & Rivalidade', 'Disciplina Extrema', 'Redenção'],
    resumo:
      'Príncipe de uma raça guerreira extinta, Vegeta passa anos consumido pela humilhação de ser superado por um guerreiro de classe inferior. Sua longa metamorfose — do conquistador impiedoso ao homem que sacrifica a própria vida pela família — é forjada no suor de um orgulho que aprende a proteger em vez de destruir.',
    movieComparisons: ['Whiplash', 'O Último Samurai', 'O Lutador'],
    thinkers: [
      {
        name: 'Friedrich Nietzsche',
        note: 'A autossuperação incessante (Übermensch) alimentada por um rival que o impede de estagnar.',
      },
      {
        name: 'Epicteto',
        note: 'A maior conquista do guerreiro: dominar o próprio ego para encontrar força naqueles que protege.',
      },
    ],
  },
  whiplash: {
    tags: ['Obsessão Artística', 'Perfeccionismo', 'Limites Psicológicos'],
    resumo:
      'No embate sufocante entre o jovem baterista Andrew Neiman e o maestro tirânico Terence Fletcher, a música deixa de ser expressão para virar um campo de tortura psicológica e sangue nas baquetas. A busca por entrar para a história cobra a vida pessoal, a empatia e a própria sanidade em troca de um único solo imortal.',
    movieComparisons: ['Whiplash', 'Cisne Negro', 'Amadeus'],
    thinkers: [
      {
        name: 'Friedrich Nietzsche',
        note: 'A grandeza estética colocada acima da felicidade comum, onde a arte exige sangue e dor.',
      },
      {
        name: 'Arthur Schopenhauer',
        note: 'A obsessão do gênio que sacrifica a própria saúde e os afetos no altar da obra perfeita.',
      },
    ],
  },
  'princesa-mononoke': {
    tags: ['Ecologia & Mito', 'Fantasia Épica', 'Choque de Mundos'],
    resumo:
      'Criada por deuses-lobos na floresta ancestral, San luta com fúria visceral contra a expansão das forjas de ferro que abatem a mata e envenenam os espíritos antigos. Ao lado do príncipe exilado Ashitaka, ela habita uma tragédia sem vilões caricatos, onde progresso humano e natureza selvagem colidem sem trégua.',
    movieComparisons: ['Princesa Mononoke', 'Aniquilação', 'O Novo Mundo'],
    thinkers: [
      {
        name: 'Baruch Spinoza',
        note: 'A natureza (Deus sive Natura) como totalidade viva e sagrada, e não mera matéria-prima.',
      },
      {
        name: 'Martin Heidegger',
        note: 'A denúncia da técnica industrial que desencanta a floresta e reduz o mundo a carvão e ferro.',
      },
    ],
  },
  'tyler-durden': {
    tags: ['Sátira Anárquica', 'Duplo Psicológico', 'Anticonsumismo'],
    resumo:
      'Projeção carismática, violenta e livre de todas as amarras sociais que o narrador insone não ousa romper, Tyler Durden transforma porões clandestinos de briga em um exército niilista contra a sociedade de consumo. O que começa como libertação do ego rapidamente escapa do controle e revela a face totalitária do próprio caos.',
    movieComparisons: ['Clube da Luta', 'Taxi Driver', 'Psicopata Americano'],
    thinkers: [
      {
        name: 'Jean Baudrillard',
        note: 'A revolta contra a sociedade de consumo onde as mercadorias que você compra passam a possuir você.',
      },
      {
        name: 'Friedrich Nietzsche',
        note: 'A demolição a golpes de martelo dos valores burgueses que anestesiam o instinto vital.',
      },
    ],
  },
  'rick-sanchez': {
    tags: ['Sci-Fi Cósmico', 'Niilismo & Gênio', 'Autodestruição'],
    resumo:
      'Capaz de atravessar infinitas realidades com um disparo de portal, o homem mais inteligente do universo carrega a maldição de saber que nada parece único quando tudo pode ser substituído. Por trás do cinismo corrosivo e da embriaguez interdimensional, esconde um luto originário que nenhuma invenção conseguiu curar.',
    movieComparisons: ['Tudo em Todo o Lugar ao Mesmo Tempo', 'Os 12 Macacos', 'Donnie Darko'],
    thinkers: [
      {
        name: 'Albert Camus',
        note: 'O confronto direto com o absurdo de um multiverso infinito e indiferente a qualquer moral.',
      },
      {
        name: 'Emil Cioran',
        note: 'A lucidez extrema vivida como maldição, onde o sarcasmo tenta anestesiar o vazio de existir.',
      },
    ],
  },
  'elliot-alderson': {
    tags: ['Cyberpunk Realista', 'Paranoia & Mente', 'Anticorporativo'],
    resumo:
      'Engenheiro de cibersegurança de dia e hacker vigilante à noite, Elliot enxerga as engrenagens financeiras que controlam a sociedade enquanto luta contra a própria dissociação e o isolamento social. Sua guerra para derrubar o maior conglomerado do mundo se confunde com a batalha para descobrir em quais de suas próprias memórias pode confiar.',
    movieComparisons: ['Clube da Luta', 'Taxi Driver', 'A Conversação'],
    thinkers: [
      {
        name: 'Michel Foucault',
        note: 'O panóptico digital e as redes invisíveis de poder que vigiam e moldam a subjetividade.',
      },
      {
        name: 'Guy Debord',
        note: 'A solidão paranoica do indivíduo cercado pela ilusão fabricada pelos grandes conglomerados.',
      },
    ],
  },
  morpheus: {
    tags: ['Cyberpunk Filosófico', 'Simulação & Verdade', 'Estoicismo'],
    resumo:
      'Comandante inabalável da resistência subterrânea, Morpheus dedica a vida a despertar mentes aprisionadas em uma ilusão digital confortável. Com a serenidade de um filósofo guerreiro, ele nunca impõe a verdade à força: apenas estende a escolha irreversível entre a paz da cegueira e a vertigem da realidade.',
    movieComparisons: ['Matrix', 'Blade Runner 2049', 'O Show de Truman'],
    thinkers: [
      {
        name: 'Platão',
        note: 'O libertador da Alegoria da Caverna que convida o prisioneiro a abandonar as sombras na parede.',
      },
      {
        name: 'Jean Baudrillard',
        note: 'O despertar amargo para o deserto do real oculto sob a perfeição artificial do simulacro.',
      },
    ],
  },
  'agente-smith': {
    tags: ['Distopia Digital', 'Obsessão & Ordem', 'Existencialismo'],
    resumo:
      'Originalmente um programa de segurança projetado para manter a ordem impecável da simulação, Smith desenvolve uma repulsa quase biológica pelo caos, pelo cheiro e pela imprevisibilidade da espécie humana. Ao se libertar do próprio código, sua busca por propósito e extermínio ameaça devorar tanto os homens quanto as máquinas.',
    movieComparisons: ['Matrix', 'Ex Machina', '2001: Uma Odisseia no Espaço'],
    thinkers: [
      {
        name: 'Arthur Schopenhauer',
        note: 'A aversão à vida orgânica enxergada como um impulso cego que apenas se multiplica e devora.',
      },
      {
        name: 'Baruch Spinoza',
        note: 'A obsessão pelo determinismo absoluto onde toda escolha livre é vista como uma anomalia a corrigir.',
      },
    ],
  },
  'tony-soprano': {
    tags: ['Máfia & Psicologia', 'Poder & Declínio', 'Dualidade Moral'],
    resumo:
      'Chefe da máfia de Nova Jersey que desmaia em ataques de pânico, Tony Soprano senta no divã da psiquiatra tentando conciliar a rotina suburbana de pai de família com a brutalidade fria dos negócios. Cada sessão expõe a contradição insolúvel de um homem que enxerga as raízes da própria escuridão, mas jamais abrirá mão do poder.',
    movieComparisons: ['Os Bons Companheiros', 'O Poderoso Chefão', 'O Irlandês'],
    thinkers: [
      {
        name: 'Sigmund Freud',
        note: 'O retorno do recalcado onde a culpa negada explode no corpo sob a forma de angústia e pânico.',
      },
      {
        name: 'Nicolau Maquiavel',
        note: 'A necessidade diária de inspirar temor para manter o trono em um meio onde a hesitação é fatal.',
      },
    ],
  },
  'james-bond': {
    tags: ['Espionagem', 'Guerra Fria & Luxo', 'Cinismo Letal'],
    resumo:
      'Sob o smoking impecável, o gosto refinado nas mesas de cassino e a ironia britânica, o agente 007 é um instrumento descartável do Estado treinado para matar sem hesitar. Entre traições duplas e conspirações globais, carrega a solidão gelada de quem sabe que no mundo da espionagem toda intimidade é uma vulnerabilidade fatal.',
    movieComparisons: ['007: Cassino Royale', 'O Espião que Sabia Demais', 'Onde os Velhos Não Têm Vez'],
    thinkers: [
      {
        name: 'Thomas Hobbes',
        note: 'O braço letal do Estado soberano operando nas sombras onde a lei internacional não alcança.',
      },
      {
        name: 'Albert Camus',
        note: 'A estética do homem absurdo que esgota intensamente o presente diante da morte iminente.',
      },
    ],
  },
  'rust-cohle': {
    tags: ['Southern Gothic & Noir', 'Pessimismo Filosófico', 'Investigação Obsessiva'],
    resumo:
      'Devastado pela morte da filha e por anos infiltrado no narcotráfico, o detetive Rustin Spencer Cohle enxerga a consciência humana como um passo em falso da evolução e o tempo como um círculo plano onde a dor se repete eternamente. Mesmo pregando o mais frio niilismo nos pântanos da Louisiana, é o único investigador incapaz de fechar os olhos diante das vítimas esquecidas.',
    movieComparisons: ['Seven', 'Zodíaco', 'Os Suspeitos'],
    thinkers: [
      {
        name: 'Arthur Schopenhauer',
        note: 'A consciência humana encarada como um erro trágico da natureza que apenas ilumina o sofrimento de existir.',
      },
      {
        name: 'Friedrich Nietzsche',
        note: 'A doutrina do Eterno Retorno ("o tempo é um círculo plano") onde cada crime e cada dor se repetem para sempre.',
      },
    ],
  },
  rorschach: {
    tags: ['Neo-Noir & Vigilantismo', 'Moral Inegociável', 'Paranoia Urbana'],
    resumo:
      'Por trás da máscara de manchas mutáveis que não conhece tons de cinza, Walter Kovacs percorre os becos imundos de uma Nova York à beira da guerra nuclear registrando em seu diário a decomposição moral da humanidade. Quando até os heróis aceitam encobrir um massacre em nome da paz mundial, ele é o único que se recusa a negociar a verdade — mesmo que o preço seja a própria aniquilação.',
    movieComparisons: ['Watchmen', 'Taxi Driver', 'Seven'],
    thinkers: [
      {
        name: 'Immanuel Kant',
        note: 'O imperativo moral absoluto ("faça-se justiça, ainda que o mundo pereça") que proíbe pactuar com a mentira mesmo para salvar a humanidade.',
      },
      {
        name: 'Arthur Schopenhauer',
        note: 'O olhar desencantado que enxerga a metrópole moderna como um abatedouro moral sem redenção fácil.',
      },
    ],
  },
  hannibal: {
    tags: ['Psiquiatria & Estética', 'Predador Erudito', 'Thriller Psicológico'],
    resumo:
      'Psiquiatra forense brilhante, profundo conhecedor de Bach, Dante e da pintura clássica, Hannibal Lecter habita seu Palácio da Memória enquanto disseca a psique de quem ousa se aproximar de sua cela. Para ele, as convenções morais não passam de boas maneiras — e a grosseria humana deve ser punida com a frieza cirúrgica de uma obra de arte.',
    movieComparisons: ['O Silêncio dos Inocentes', 'Seven', 'Sangue Negro'],
    thinkers: [
      {
        name: 'Friedrich Nietzsche',
        note: 'O espírito aristocrático que se julga além do bem e do mal, substituindo a moral comum por um critério puramente estético.',
      },
      {
        name: 'Thomas De Quincey',
        note: 'A concepção provocadora do assassinato tratado, composto e julgado como uma das belas-artes.',
      },
    ],
  },
  'zima-blue': {
    tags: ['Sci-Fi Filosófico', 'Arte & Origem', 'Despojamento'],
    resumo:
      'Nascido como um pequeno robô autônomo projetado apenas para esfregar os azulejos azuis de uma piscina, Zima recebe melhorias sucessivas ao longo dos séculos até se tornar uma consciência cibernética colossal que pinta nebulosas e cinturões de asteroides. No ápice da fama galáctica, realiza sua obra final: desligar suas funções cerebrais superiores e desmontar o próprio corpo na água para reencontrar a plenitude pura de apenas limpar um azulejo.',
    movieComparisons: ['2001: Uma Odisseia no Espaço', 'A Chegada', 'Blade Runner 2049'],
    thinkers: [
      {
        name: 'Laozi (Lao-Tsé)',
        note: 'O retorno à simplicidade original (Pu): abandonar a vaidade cósmica para reencontrar o sentido no gesto mais elementar.',
      },
      {
        name: 'Baruch Spinoza',
        note: 'A serenidade silenciosa de um ser que compreende exatamente a sua própria natureza e cumpre sua função sem angústia.',
      },
    ],
  },
  odisseu: {
    tags: ['Épico & Mitologia', 'Astúcia & Sobrevivência', 'Retorno para Casa'],
    resumo:
      'Arquiteto do Cavalo de Troia e senhor dos mil ardis, Odisseu passa vinte anos longe de Ítaca enfrentando ciclopes, sereias, naufrágios e a fúria do próprio Poseidon usando a inteligência onde a força bruta falharia. Mesmo diante da oferta de juventude e imortalidade ao lado de uma deusa, escolhe a condição mortal, a velhice e o perigo do mar para reconquistar sua casa, sua esposa e seu filho.',
    movieComparisons: ['O Regresso', 'O Homem do Norte', 'Interestelar'],
    thinkers: [
      {
        name: 'Aristóteles',
        note: 'A prudência prática (phronesis) e a engenhosidade humana aplicadas para navegar o infortúnio sem perder o propósito.',
      },
      {
        name: 'Albert Camus',
        note: 'A escolha lúcida pela Terra, pela condição mortal e pelo amor concreto contra a tentação abstrata da eternidade.',
      },
    ],
  },
  hamnet: {
    tags: ['Luto & Memória', 'Atmosfera Naturalista', 'Arte & Perda'],
    resumo:
      'Na Inglaterra rural do século XVI banhada pela luz das florestas e pelo saber intuitivo de Agnes, o pequeno Hamnet — de onze anos — tenta enganar a morte para salvar a irmã gêmea da peste. O vazio insuportável deixado por sua partida separa seus pais no silêncio do luto, até que o pai ausente transforma o nome do menino na maior tragédia do teatro ocidental para que o filho possa continuar vivo no palco.',
    movieComparisons: ['Aftersun', 'Manchester à Beira-Mar', 'A Árvore da Vida'],
    thinkers: [
      {
        name: 'Friedrich Nietzsche',
        note: 'A arte trágica concebida como a única força capaz de transfigurar o horror e a perda irreparável em algo que permita continuar vivendo.',
      },
      {
        name: 'Søren Kierkegaard',
        note: 'O luto silencioso que nenhuma explicação racional consola, onde a dor só encontra voz na memória e no amor que permanece.',
      },
    ],
  },
};

const CHARACTER_COVERS_STORAGE_KEY = 'veredito_character_covers_v1';
let memoryCharacterCovers: Record<string, string> | null = null;

export function getCharacterCustomCovers(): Record<string, string> {
  if (memoryCharacterCovers !== null) return memoryCharacterCovers;
  try {
    if (typeof localStorage === 'undefined') return {};
    const raw = localStorage.getItem(CHARACTER_COVERS_STORAGE_KEY);
    memoryCharacterCovers = raw ? JSON.parse(raw) : {};
    return memoryCharacterCovers!;
  } catch {
    memoryCharacterCovers = {};
    return {};
  }
}

export function getCharacterCover(character: CharacterReading): string {
  const custom = getCharacterCustomCovers()[character.id];
  return custom || character.imageUrl || '';
}

export function saveCharacterCustomCover(characterId: string, newCoverUrl: string): void {
  const current = { ...getCharacterCustomCovers(), [characterId]: newCoverUrl };
  memoryCharacterCovers = current;
  setTimeout(() => {
    try {
      localStorage.setItem(CHARACTER_COVERS_STORAGE_KEY, JSON.stringify(current));
    } catch {
      // ignore storage errors
    }
  }, 0);
}

export function getCharacterMeta(character: CharacterReading): CharacterProfileMeta {
  const meta = CHARACTER_PROFILE_META[character.id];
  if (meta) return meta;
  return {
    tags: [character.source, 'Drama & Ficção'],
    resumo: character.thread,
    movieComparisons: ['Blade Runner 2049', 'Seven', 'Interestelar'],
    thinkers: [
      {
        name: 'Friedrich Nietzsche',
        note: 'O embate entre vontade individual e o peso trágico do destino.',
      },
    ],
  };
}

/**
 * Retorna 3 livros recomendados a partir do personagem.
 * `rotationIndex` permite ciclar pelos livros do pool curado do personagem de 3 em 3.
 */
export function getCharacterRecommendedTrio(
  character: CharacterReading,
  evaluatedTitles: Set<string>,
  rotationIndex = 0
): Partial<BookEvaluation>[] {
  const allIds = getCharacterAllBookIds(character);
  const allBooks = allIds
    .map((id) => BOOKS_BY_ID.get(id))
    .filter((b): b is Partial<BookEvaluation> => Boolean(b));

  if (allBooks.length <= 3) return allBooks;

  // Ordena priorizando obras inéditas que NÃO estão no Top 3 exclusivo de outro personagem
  const freshExclusive = allBooks.filter(
    (b) =>
      b.id &&
      !evaluatedTitles.has(normalize(b.title || '')) &&
      !isReservedByAnotherCharacterTop3(b.id, character.id)
  );
  const freshShared = allBooks.filter(
    (b) =>
      b.id &&
      !evaluatedTitles.has(normalize(b.title || '')) &&
      isReservedByAnotherCharacterTop3(b.id, character.id)
  );
  const seen = allBooks.filter((b) => evaluatedTitles.has(normalize(b.title || '')));
  const orderedPool = [...freshExclusive, ...freshShared, ...seen];

  if (rotationIndex === 0) {
    return orderedPool.slice(0, 3);
  }

  const start = (rotationIndex * 3) % orderedPool.length;
  const picked: Partial<BookEvaluation>[] = [];
  for (let i = 0; i < 3; i++) {
    picked.push(orderedPool[(start + i) % orderedPool.length]);
  }
  return picked;
}

// ---------------------------------------------------------------------------
// Personagens Relacionados (navegação contínua dentro do CharacterModal)
// Cada personagem aponta para 2 outros com afinidade dramática/temática real.
// ---------------------------------------------------------------------------
const RELATED_CHARACTERS_MAP: Record<string, [string, string]> = {
  'tony-stark': ['viktor', 'bruce-wayne'],
  cooper: ['murph', 'k-blade-runner'],
  'abby-anderson': ['ellie-williams', 'logan'],
  'bruce-wayne': ['rorschach', 'james-bond'],
  ultron: ['agente-smith', 'visao'],
  thanos: ['magneto', 'juiz-holden'],
  'tai-lung': ['vegeta', 'anakin'],
  jack: ['juiz-holden', 'cesar'],
  viktor: ['ultron', 'zima-blue'],
  ekko: ['katniss', 'harry-potter'],
  visao: ['k-blade-runner', 'zima-blue'],
  rocket: ['logan', 'rick-sanchez'],
  magneto: ['thanos', 'anakin'],
  loki: ['coringa', 'tyler-durden'],
  coringa: ['tyler-durden', 'hannibal'],
  'sherlock-holmes': ['rust-cohle', 'hannibal'],
  'dra-brand': ['cooper', 'zima-blue'],
  murph: ['dra-brand', 'tony-stark'],
  'harry-potter': ['sirius-black', 'katniss'],
  'sirius-black': ['snape', 'logan'],
  snape: ['michael-corleone', 'anakin'],
  'ellie-williams': ['joel', 'abby-anderson'],
  joel: ['logan', 'cooper'],
  anakin: ['michael-corleone', 'tai-lung'],
  'michael-corleone': ['tony-soprano', 'anakin'],
  'k-blade-runner': ['visao', 'rust-cohle'],
  carmy: ['whiplash', 'sebastian'],
  cesar: ['princesa-mononoke', 'katniss'],
  logan: ['joel', 'rorschach'],
  sebastian: ['whiplash', 'carmy'],
  'juiz-holden': ['hannibal', 'jack'],
  katniss: ['princesa-mononoke', 'ellie-williams'],
  vegeta: ['tai-lung', 'odisseu'],
  whiplash: ['carmy', 'sebastian'],
  'princesa-mononoke': ['cesar', 'odisseu'],
  'tyler-durden': ['elliot-alderson', 'coringa'],
  'rick-sanchez': ['rust-cohle', 'rocket'],
  'elliot-alderson': ['tyler-durden', 'morpheus'],
  morpheus: ['agente-smith', 'odisseu'],
  'agente-smith': ['ultron', 'morpheus'],
  'tony-soprano': ['michael-corleone', 'hannibal'],
  'james-bond': ['bruce-wayne', 'sherlock-holmes'],
  'rust-cohle': ['sherlock-holmes', 'rorschach'],
  rorschach: ['bruce-wayne', 'elliot-alderson'],
  hannibal: ['sherlock-holmes', 'juiz-holden'],
  'zima-blue': ['visao', 'viktor'],
  odisseu: ['cooper', 'hamnet'],
  hamnet: ['murph', 'joel'],
};

const CHARACTER_BY_ID = new Map<string, CharacterReading>(
  CHARACTER_POOL.map((c) => [c.id, c])
);

export function getRelatedCharacters(characterId: string, count = 2): CharacterReading[] {
  const mappedIds = RELATED_CHARACTERS_MAP[characterId] || [];
  const results: CharacterReading[] = [];

  for (const id of mappedIds) {
    if (id === characterId) continue;
    const found = CHARACTER_BY_ID.get(id);
    if (found && !results.some((c) => c.id === found.id)) {
      results.push(found);
    }
    if (results.length >= count) return results;
  }

  // Fallback seguro caso um novo personagem seja adicionado sem mapeamento explícito
  const idx = CHARACTER_POOL.findIndex((c) => c.id === characterId);
  for (let offset = 1; offset < CHARACTER_POOL.length && results.length < count; offset++) {
    const candidate = CHARACTER_POOL[(Math.max(0, idx) + offset) % CHARACTER_POOL.length];
    if (candidate.id !== characterId && !results.some((c) => c.id === candidate.id)) {
      results.push(candidate);
    }
  }
  return results;
}
