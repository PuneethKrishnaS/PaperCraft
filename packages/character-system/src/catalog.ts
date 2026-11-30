/**
 * Famous figures in the history of computing, from Charles Babbage's
 * Analytical Engine to today's AI systems.
 *
 * Metadata only: the portrait artwork lives in `detail/looks.ts` and is
 * rendered by `FamousCharacter`. Keeping the two apart lets the catalog be
 * queried (CLI, asset manager, planner) without pulling in the drawing code.
 */

export type CharacterEra =
  | 'pioneers'
  | 'hardware'
  | 'microchips'
  | 'software'
  | 'web-networks'
  | 'ai-modern';

export const FAMOUS_CHARACTER_ERAS: CharacterEra[] = [
  'pioneers',
  'hardware',
  'microchips',
  'software',
  'web-networks',
  'ai-modern',
];

export const CHARACTER_ERA_LABELS: Record<CharacterEra, string> = {
  pioneers: 'Pioneers & Theory',
  hardware: 'Early Computers & Hardware',
  microchips: 'Circuits & Microprocessors',
  software: 'Software & Systems',
  'web-networks': 'Networks & The Web',
  'ai-modern': 'AI & Modern Computing',
};

export interface FamousCharacterDefinition {
  id: string;
  name: string;
  era: CharacterEra;
  /** Short role label, e.g. "Mathematician & writer". */
  role: string;
  /** One-line contribution to computing. */
  contribution: string;
  /** Lifespan or active era, e.g. "1815–1852". */
  years: string;
  /** Space-separated search tags. */
  tags: string;
  /** Stable integer seed for deterministic variation. */
  seed: number;
}

type Row = [string, string, CharacterEra, string, string, string, string, number];

const ROWS: Row[] = [
  // ---------------------------------------------------------------- pioneers
  ['charles-babbage', 'Charles Babbage', 'pioneers', 'Mathematician & inventor', 'Designed the Difference and Analytical Engines.', '1791–1871', 'engine difference analytical victorian', 1001],
  ['ada-lovelace', 'Ada Lovelace', 'pioneers', 'Mathematician & writer', 'Wrote the first algorithm intended for a machine.', '1815–1852', 'algorithm analytical engine poet daughter', 1002],
  ['george-boole', 'George Boole', 'pioneers', 'Mathematician & logician', 'Turned logic into algebra, the basis of digital circuits.', '1815–1864', 'boolean logic algebra binary', 1003],
  ['herman-hollerith', 'Herman Hollerith', 'pioneers', 'Statistician & inventor', 'Built the punched-card tabulating machine.', '1860–1929', 'punch card census tabulator ibm', 1004],
  ['joseph-jacquard', 'Joseph Marie Jacquard', 'pioneers', 'Weaver & inventor', 'Automated pattern weaving with punched cards.', '1752–1834', 'loom punch card weave automation', 1005],
  ['alan-turing', 'Alan Turing', 'pioneers', 'Mathematician & logician', 'Proposed the universal machine and broke Enigma.', '1912–1954', 'turing machine enigma codebreaker', 1006],
  ['alonzo-church', 'Alonzo Church', 'pioneers', 'Mathematician & logician', 'Lambda calculus gave computation a formal foundation.', '1903–1995', 'lambda calculus computability logic', 1007],
  ['john-von-neumann', 'John von Neumann', 'pioneers', 'Mathematician & physicist', 'Defined the stored-program computer architecture.', '1903–1957', 'stored program architecture edvac', 1008],
  ['claude-shannon', 'Claude Shannon', 'pioneers', 'Mathematician & engineer', 'Founded information theory and digital circuit design.', '1916–2001', 'information theory bit switching circuit', 1009],
  ['konrad-zuse', 'Konrad Zuse', 'pioneers', 'Engineer & inventor', 'Built the Z3, the first programmable digital computer.', '1910–1995', 'z3 relay programmable german', 1010],
  ['vannevar-bush', 'Vannevar Bush', 'pioneers', 'Engineer & science administrator', 'Built the Differential Analyser and imagined the memex.', '1890–1974', 'differential analyser memex analog', 1011],
  ['norbert-wiener', 'Norbert Wiener', 'pioneers', 'Mathematician & philosopher', 'Founded cybernetics, the study of control and feedback.', '1894–1964', 'cybernetics feedback control', 1012],

  // ---------------------------------------------------------------- hardware
  ['tommy-flowers', 'Tommy Flowers', 'hardware', 'Engineer', 'Designed Colossus, the first electronic codebreaking computer.', '1905–1998', 'colossus valve codebreaking bletchley', 1101],
  ['howard-aiken', 'Howard Aiken', 'hardware', 'Physicist & engineer', 'Built the Harvard Mark I automatic calculator.', '1900–1973', 'mark i harvard relay calculator', 1102],
  ['john-atanasoff', 'John Atanasoff', 'hardware', 'Physicist & engineer', 'Built the first electronic digital computer prototype.', '1903–1995', 'abc atanasoff berry electronic', 1103],
  ['john-mauchly', 'John Mauchly', 'hardware', 'Physicist & computer pioneer', 'Co-designed ENIAC, the first general-purpose electronic computer.', '1907–1980', 'eniac univac electronic computer', 1104],
  ['presper-eckert', 'J. Presper Eckert', 'hardware', 'Engineer', 'Co-designed ENIAC and the UNIVAC commercial computer.', '1919–1995', 'eniac univac engineer vacuum tube', 1105],
  ['grace-hopper', 'Grace Hopper', 'hardware', 'Computer scientist & rear admiral', 'Invented the compiler and championed COBOL.', '1906–1992', 'compiler cobol navy bug univac', 1106],
  ['jean-bartik', 'Jean Bartik', 'hardware', 'Programmer', 'One of the six original ENIAC programmers.', '1924–2011', 'eniac programmer six women', 1107],
  ['kathleen-antonelli', 'Kathleen Antonelli', 'hardware', 'Programmer', 'One of the six original ENIAC programmers.', '1921–2006', 'eniac programmer six women', 1108],
  ['betty-holberton', 'Betty Holberton', 'hardware', 'Programmer', 'ENIAC programmer and early computing standards pioneer.', '1917–2001', 'eniac programmer sort merge standards', 1109],
  ['jack-kilby', 'Jack Kilby', 'hardware', 'Electrical engineer', 'Invented the integrated circuit at Texas Instruments.', '1923–2005', 'integrated circuit chip texas instruments', 1110],
  ['robert-noyce', 'Robert Noyce', 'hardware', 'Engineer & entrepreneur', 'Co-invented the integrated circuit and co-founded Intel.', '1927–1990', 'integrated circuit intel silicon chip', 1111],
  ['gordon-moore', 'Gordon Moore', 'hardware', 'Engineer & businessman', 'Formulated Moore\u2019s law and co-founded Intel.', '1929–2023', 'moore law intel transistor', 1112],

  // -------------------------------------------------------------- microchips
  ['federico-faggin', 'Federico Faggin', 'microchips', 'Engineer & inventor', 'Designed the Intel 4004, the first microprocessor.', '1941–', '4004 microprocessor silicon intel', 1201],
  ['marcian-hoff', 'Marcian Hoff', 'microchips', 'Engineer', 'Architected the Intel 4004 microprocessor.', '1937–', '4004 microprocessor architecture intel', 1202],
  ['seymour-cray', 'Seymour Cray', 'microchips', 'Engineer', 'Designed the landmark Cray supercomputers.', '1925–1996', 'supercomputer cray vector', 1203],
  ['andy-grove', 'Andy Grove', 'microchips', 'Engineer & executive', 'Led Intel through the microprocessor era.', '1936–2024', 'intel microprocessor pentium', 1204],
  ['carver-mead', 'Carver Mead', 'microchips', 'Engineer & scientist', 'Pioneered very-large-scale integrated circuit design.', '1934–', 'vlsi chip design silicon', 1205],
  ['lynn-conway', 'Lynn Conway', 'microchips', 'Computer scientist & engineer', 'Created VLSI design methods and taught a generation of chip designers.', '1938–', 'vlsi chip design microelectronics', 1206],
  ['sophie-wilson', 'Sophie Wilson', 'microchips', 'Computer scientist', 'Designed the ARM instruction set.', '1957–', 'arm processor acorn risc', 1207],
  ['steve-wozniak', 'Steve Wozniak', 'microchips', 'Engineer & entrepreneur', 'Designed the Apple I and Apple II personal computers.', '1950–', 'apple personal computer engineer', 1208],
  ['steve-jobs', 'Steve Jobs', 'microchips', 'Entrepreneur & designer', 'Co-founded Apple and shaped the personal computer and smartphone.', '1955–2011', 'apple macintosh iphone design', 1209],
  ['bill-gates', 'Bill Gates', 'microchips', 'Programmer & entrepreneur', 'Co-founded Microsoft; MS-DOS and Windows.', '1955–', 'microsoft windows dos software', 1210],

  // ---------------------------------------------------------------- software
  ['john-backus', 'John Backus', 'software', 'Computer scientist', 'Led FORTRAN and introduced the Backus–Naur form.', '1924–2007', 'fortran compiler grammar', 1301],
  ['dennis-ritchie', 'Dennis Ritchie', 'software', 'Computer scientist', 'Created the C language and co-created Unix.', '1941–2011', 'c language unix bell labs', 1302],
  ['ken-thompson', 'Ken Thompson', 'software', 'Computer scientist', 'Co-created Unix and later designed Go.', '1943–', 'unix go bell labs', 1303],
  ['bjarne-stroustrup', 'Bjarne Stroustrup', 'software', 'Computer scientist', 'Created the C++ programming language.', '1950–', 'c++ programming language', 1304],
  ['guido-van-rossum', 'Guido van Rossum', 'software', 'Programmer', 'Created the Python programming language.', '1956–', 'python programming language', 1305],
  ['james-gosling', 'James Gosling', 'software', 'Computer scientist', 'Created the Java programming language.', '1955–', 'java programming language sun', 1306],
  ['brendan-eich', 'Brendan Eich', 'software', 'Programmer', 'Created JavaScript in ten days.', '1961–', 'javascript browser web language', 1307],
  ['linus-torvalds', 'Linus Torvalds', 'software', 'Software engineer', 'Created the Linux kernel and Git.', '1969–', 'linux kernel git open source', 1308],
  ['richard-stallman', 'Richard Stallman', 'software', 'Programmer & activist', 'Launched GNU and the free-software movement.', '1953–', 'gnu free software gpl', 1309],
  ['donald-knuth', 'Donald Knuth', 'software', 'Computer scientist', 'Wrote The Art of Computer Programming and created TeX.', '1938–', 'algorithms tex typesetting', 1310],
  ['edsger-dijkstra', 'Edsger Dijkstra', 'software', 'Computer scientist', 'Championed structured programming and shortest paths.', '1930–2002', 'algorithm shortest path structured programming', 1311],
  ['barbara-liskov', 'Barbara Liskov', 'software', 'Computer scientist', 'Formulated the Liskov substitution principle and built CLU.', '1939–', 'liskov substitution clu abstraction', 1312],

  // ------------------------------------------------------------ web-networks
  ['tim-berners-lee', 'Tim Berners-Lee', 'web-networks', 'Computer scientist', 'Invented the World Wide Web at CERN.', '1955–', 'world wide web http html cern', 1401],
  ['vint-cerf', 'Vint Cerf', 'web-networks', 'Computer scientist', 'Co-designed TCP/IP, the internet\u2019s core protocol.', '1943–', 'tcp ip internet protocol', 1402],
  ['bob-kahn', 'Bob Kahn', 'web-networks', 'Engineer', 'Co-designed TCP/IP with Vint Cerf.', '1938–', 'tcp ip internet protocol arpanet', 1403],
  ['radia-perlman', 'Radia Perlman', 'web-networks', 'Computer scientist', 'Invented the Spanning Tree Protocol.', '1951–', 'spanning tree network bridge', 1404],
  ['marc-andreessen', 'Marc Andreessen', 'web-networks', 'Software engineer & entrepreneur', 'Co-created Mosaic and Netscape, popularising the web.', '1971–', 'mosaic netscape browser web', 1405],
  ['larry-page', 'Larry Page', 'web-networks', 'Computer scientist & entrepreneur', 'Co-founded Google and PageRank.', '1973–', 'google pagerank search', 1406],
  ['sergey-brin', 'Sergey Brin', 'web-networks', 'Computer scientist & entrepreneur', 'Co-founded Google and PageRank.', '1973–', 'google pagerank search', 1407],
  ['jeff-bezos', 'Jeff Bezos', 'web-networks', 'Entrepreneur', 'Founded Amazon and built AWS cloud computing.', '1964–', 'amazon aws cloud ecommerce', 1408],
  ['paul-allen', 'Paul Allen', 'web-networks', 'Programmer & entrepreneur', 'Co-founded Microsoft with Bill Gates.', '1953–2018', 'microsoft cofounder software', 1409],
  ['margaret-hamilton', 'Margaret Hamilton', 'web-networks', 'Software engineer', 'Led the Apollo onboard flight software.', '1936–', 'apollo software nasa error', 1410],

  // --------------------------------------------------------------- ai-modern
  ['katherine-johnson', 'Katherine Johnson', 'ai-modern', 'Mathematician', 'Computed NASA orbital trajectories by hand.', '1918–2020', 'nasa orbital mechanics human computer', 1501],
  ['hedy-lamarr', 'Hedy Lamarr', 'ai-modern', 'Inventor & actress', 'Co-invented frequency-hopping spread spectrum.', '1914–2000', 'frequency hopping wireless patent', 1502],
  ['frances-allen', 'Frances Allen', 'ai-modern', 'Computer scientist', 'Pioneered compiler optimisation.', '1932–2020', 'compiler optimisation ibm', 1503],
  ['geoffrey-hinton', 'Geoffrey Hinton', 'ai-modern', 'Computer scientist', 'Pioneered deep learning and backpropagation.', '1947–', 'deep learning backpropagation neural network', 1504],
  ['yann-lecun', 'Yann LeCun', 'ai-modern', 'Computer scientist', 'Developed convolutional neural networks.', '1960–', 'convolutional neural network deep learning', 1505],
  ['fei-fei-li', 'Fei-Fei Li', 'ai-modern', 'Computer scientist', 'Created ImageNet and advanced human-centred AI.', '1976–', 'imagenet computer vision ai', 1506],
  ['jensen-huang', 'Jensen Huang', 'ai-modern', 'Engineer & entrepreneur', 'Co-founded Nvidia and pioneered accelerated computing.', '1963–', 'nvidia gpu accelerated computing ai', 1507],
  ['sam-altman', 'Sam Altman', 'ai-modern', 'Entrepreneur', 'Led OpenAI and scaled large language models.', '1985–', 'openai gpt large language model', 1508],
];

export const FAMOUS_CHARACTER_CATALOG: FamousCharacterDefinition[] = ROWS.map(
  ([id, name, era, role, contribution, years, tags, seed]) => ({
    id,
    name,
    era,
    role,
    contribution,
    years,
    tags,
    seed,
  }),
);

const BY_ID = new Map(FAMOUS_CHARACTER_CATALOG.map((item) => [item.id, item]));

/** Returns the catalog entry for an id, falling back to the first entry. */
export function getFamousCharacterDefinition(id: string): FamousCharacterDefinition {
  return BY_ID.get(id) ?? FAMOUS_CHARACTER_CATALOG[0];
}

/** Lists every figure, optionally restricted to one era. */
export function listFamousCharacters(era?: CharacterEra): FamousCharacterDefinition[] {
  return era ? FAMOUS_CHARACTER_CATALOG.filter((item) => item.era === era) : [...FAMOUS_CHARACTER_CATALOG];
}
