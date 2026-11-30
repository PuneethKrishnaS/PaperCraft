import type { CharacterLook } from './kit';

/**
 * Portrait recipes for every figure in `catalog.ts`.
 *
 * Each look selects hair, facial hair, glasses, hat, clothing, expression and
 * a held prop. Shapes are shared; the combination is what makes a figure read
 * as a specific person at gallery size.
 */
export const FAMOUS_CHARACTER_LOOKS: Record<string, CharacterLook> = {
  // ---------------------------------------------------------------- pioneers
  'charles-babbage': {
    face: 'long', skin: 'fair', hair: 'receding', hairColor: 'grey', beard: 'muttonchops',
    outfit: 'suit', outfitColor: 'inkPrimary', collar: 'cravat', expression: 'thoughtful',
    prop: 'gear', motif: 'gear', age: 'old',
  },
  'ada-lovelace': {
    face: 'oval', skin: 'fair', hair: 'long-wavy', hairColor: 'dark-brown',
    outfit: 'dress', outfitColor: 'accentSecondary', trimColor: 'paperBase', collar: 'necklace',
    expression: 'smile', prop: 'punch-card', motif: 'punch-grid', age: 'young',
  },
  'george-boole': {
    face: 'long', skin: 'light', hair: 'short', hairColor: 'dark-brown', beard: 'full',
    outfit: 'suit', outfitColor: 'inkPrimary', collar: 'tie', expression: 'thoughtful',
    prop: 'code', motif: 'binary', age: 'middle',
  },
  'herman-hollerith': {
    face: 'square', skin: 'light', hair: 'side-part', hairColor: 'dark-brown', beard: 'moustache',
    glasses: 'round', outfit: 'suit', outfitColor: 'accentSecondary', collar: 'tie',
    expression: 'stern', prop: 'punch-card', motif: 'punch-grid', age: 'middle',
  },
  'joseph-jacquard': {
    face: 'oval', skin: 'medium', hair: 'slick', hairColor: 'grey',
    outfit: 'waistcoat', outfitColor: 'accentPrimary', trimColor: 'goldHighlight', collar: 'cravat',
    expression: 'thoughtful', prop: 'loom', motif: 'loom-threads', age: 'middle',
  },
  'alan-turing': {
    face: 'oval', skin: 'fair', hair: 'short', hairColor: 'dark-brown',
    outfit: 'suit', outfitColor: 'accentSecondary', collar: 'tie', expression: 'thoughtful',
    prop: 'paper-tape', motif: 'binary', age: 'young',
  },
  'alonzo-church': {
    face: 'long', skin: 'fair', hair: 'slick', hairColor: 'grey', beard: 'moustache',
    glasses: 'round', outfit: 'suit', outfitColor: 'inkPrimary', collar: 'tie',
    expression: 'stern', prop: 'code', motif: 'code-lines', age: 'old',
  },
  'john-von-neumann': {
    face: 'round', skin: 'light', hair: 'slick', hairColor: 'dark-brown',
    outfit: 'suit', outfitColor: 'inkPrimary', collar: 'tie', expression: 'smile',
    prop: 'eniac-panel', motif: 'circuit', age: 'middle',
  },
  'claude-shannon': {
    face: 'long', skin: 'fair', hair: 'side-part', hairColor: 'brown', glasses: 'round',
    outfit: 'suit', outfitColor: 'accentSecondary', collar: 'bow-tie', expression: 'smile',
    prop: 'radio-wave', motif: 'binary', age: 'middle',
  },
  'konrad-zuse': {
    face: 'square', skin: 'fair', hair: 'side-part', hairColor: 'dark-brown', glasses: 'round',
    outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open', expression: 'thoughtful',
    prop: 'relay', motif: 'circuit', age: 'middle',
  },
  'vannevar-bush': {
    face: 'long', skin: 'fair', hair: 'slick', hairColor: 'grey', glasses: 'round',
    outfit: 'suit', outfitColor: 'paperDark', collar: 'tie', expression: 'thoughtful',
    prop: 'differential', motif: 'gear', age: 'old',
  },
  'norbert-wiener': {
    face: 'round', skin: 'fair', hair: 'receding', hairColor: 'grey', beard: 'goatee',
    glasses: 'round', outfit: 'suit', outfitColor: 'inkPrimary', collar: 'tie',
    expression: 'thoughtful', prop: 'brain', motif: 'neural', age: 'old',
  },

  // ---------------------------------------------------------------- hardware
  'tommy-flowers': {
    face: 'round', skin: 'fair', hair: 'receding', hairColor: 'grey', glasses: 'round',
    outfit: 'suit', outfitColor: 'paperDark', collar: 'tie', expression: 'thoughtful',
    prop: 'valve', motif: 'valve-glow', age: 'middle',
  },
  'howard-aiken': {
    face: 'square', skin: 'fair', hair: 'slick', hairColor: 'grey', beard: 'moustache',
    glasses: 'round', outfit: 'suit', outfitColor: 'inkPrimary', collar: 'tie',
    expression: 'stern', prop: 'eniac-panel', motif: 'circuit', age: 'old',
  },
  'john-atanasoff': {
    face: 'oval', skin: 'fair', hair: 'side-part', hairColor: 'grey', glasses: 'round',
    outfit: 'lab-coat', outfitColor: 'paperBase', collar: 'open', expression: 'thoughtful',
    prop: 'differential', motif: 'gear', age: 'old',
  },
  'john-mauchly': {
    face: 'round', skin: 'light', hair: 'receding', hairColor: 'dark-brown', glasses: 'round',
    outfit: 'suit', outfitColor: 'accentSecondary', collar: 'tie', expression: 'smile',
    prop: 'eniac-panel', motif: 'valve-glow', age: 'middle',
  },
  'presper-eckert': {
    face: 'oval', skin: 'fair', hair: 'side-part', hairColor: 'dark-brown',
    outfit: 'suit', outfitColor: 'paperDark', collar: 'tie', expression: 'smile',
    prop: 'eniac-panel', motif: 'circuit', age: 'young',
  },
  'grace-hopper': {
    face: 'round', skin: 'fair', hair: 'bob', hairColor: 'grey', glasses: 'round',
    outfit: 'uniform', outfitColor: 'accentSecondary', trimColor: 'goldHighlight', collar: 'open',
    expression: 'smile', prop: 'moth', motif: 'binary', age: 'middle',
  },
  'jean-bartik': {
    face: 'oval', skin: 'light', hair: 'updo', hairColor: 'dark-brown',
    outfit: 'dress', outfitColor: 'accentSecondary', collar: 'necklace', expression: 'smile',
    prop: 'punch-card', motif: 'punch-grid', age: 'young',
  },
  'kathleen-antonelli': {
    face: 'round', skin: 'light', hair: 'updo', hairColor: 'brown',
    outfit: 'dress', outfitColor: 'water', collar: 'necklace', expression: 'smile',
    prop: 'punch-card', motif: 'punch-grid', age: 'young',
  },
  'betty-holberton': {
    face: 'oval', skin: 'fair', hair: 'bob', hairColor: 'auburn',
    outfit: 'dress', outfitColor: 'accentSecondary', collar: 'necklace', expression: 'smile',
    prop: 'punch-card', motif: 'punch-grid', age: 'young',
  },
  'jack-kilby': {
    face: 'square', skin: 'fair', hair: 'side-part', hairColor: 'grey', glasses: 'round',
    outfit: 'suit', outfitColor: 'paperDark', collar: 'tie', expression: 'smile',
    prop: 'chip', motif: 'chip-grid', age: 'old',
  },
  'robert-noyce': {
    face: 'oval', skin: 'fair', hair: 'slick', hairColor: 'dark-brown',
    outfit: 'suit', outfitColor: 'inkPrimary', collar: 'tie', expression: 'smile',
    prop: 'chip', motif: 'chip-grid', age: 'middle',
  },
  'gordon-moore': {
    face: 'long', skin: 'fair', hair: 'side-part', hairColor: 'grey', glasses: 'round',
    outfit: 'suit', outfitColor: 'accentSecondary', collar: 'tie', expression: 'thoughtful',
    prop: 'wafer', motif: 'chip-grid', age: 'old',
  },

  // -------------------------------------------------------------- microchips
  'federico-faggin': {
    face: 'oval', skin: 'medium', hair: 'side-part', hairColor: 'dark-brown', beard: 'moustache',
    glasses: 'round', outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open',
    expression: 'thoughtful', prop: 'chip', motif: 'circuit', age: 'middle',
  },
  'marcian-hoff': {
    face: 'square', skin: 'fair', hair: 'side-part', hairColor: 'brown', glasses: 'round',
    outfit: 'suit', outfitColor: 'paperDark', collar: 'tie', expression: 'neutral',
    prop: 'chip', motif: 'chip-grid', age: 'middle',
  },
  'seymour-cray': {
    face: 'long', skin: 'fair', hair: 'short', hairColor: 'blonde',
    outfit: 'sweater', outfitColor: 'accentPrimary', collar: 'open', expression: 'thoughtful',
    prop: 'supercomputer', motif: 'circuit', age: 'middle',
  },
  'andy-grove': {
    face: 'square', skin: 'light', hair: 'slick', hairColor: 'grey', glasses: 'thick',
    outfit: 'suit', outfitColor: 'inkPrimary', collar: 'tie', expression: 'stern',
    prop: 'chip', motif: 'chip-grid', age: 'old',
  },
  'carver-mead': {
    face: 'long', skin: 'fair', hair: 'wild', hairColor: 'grey', beard: 'full',
    outfit: 'sweater', outfitColor: 'foliage', collar: 'open', expression: 'thoughtful',
    prop: 'wafer', motif: 'atom', age: 'old',
  },
  'lynn-conway': {
    face: 'oval', skin: 'fair', hair: 'long-straight', hairColor: 'brown',
    outfit: 'blouse', outfitColor: 'accentSecondary', collar: 'necklace', expression: 'smile',
    prop: 'wafer', motif: 'chip-grid', age: 'middle',
  },
  'sophie-wilson': {
    face: 'round', skin: 'fair', hair: 'pixie', hairColor: 'auburn',
    outfit: 'blouse', outfitColor: 'accentPrimary', collar: 'open', expression: 'smile',
    prop: 'chip', motif: 'circuit', age: 'middle',
  },
  'steve-wozniak': {
    face: 'round', skin: 'light', hair: 'wild', hairColor: 'dark-brown', beard: 'full',
    outfit: 'sweater', outfitColor: 'water', collar: 'open', expression: 'smile',
    prop: 'apple', motif: 'circuit', age: 'middle',
  },
  'steve-jobs': {
    face: 'oval', skin: 'fair', hair: 'receding', hairColor: 'grey', beard: 'stubble',
    glasses: 'round', outfit: 'turtleneck', outfitColor: 'inkPrimary', collar: 'none',
    expression: 'thoughtful', prop: 'apple', motif: 'code-lines', age: 'middle',
  },
  'bill-gates': {
    face: 'oval', skin: 'fair', hair: 'side-part', hairColor: 'brown', glasses: 'round',
    outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open', expression: 'smile',
    prop: 'laptop', motif: 'code-lines', age: 'middle',
  },

  // ---------------------------------------------------------------- software
  'john-backus': {
    face: 'long', skin: 'fair', hair: 'side-part', hairColor: 'grey', glasses: 'thick',
    outfit: 'suit', outfitColor: 'paperDark', collar: 'tie', expression: 'thoughtful',
    prop: 'code', motif: 'code-lines', age: 'old',
  },
  'dennis-ritchie': {
    face: 'long', skin: 'fair', hair: 'long-wavy', hairColor: 'dark-brown', beard: 'full',
    outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open', expression: 'thoughtful',
    prop: 'code', motif: 'code-lines', age: 'middle',
  },
  'ken-thompson': {
    face: 'oval', skin: 'fair', hair: 'long-wavy', hairColor: 'brown', beard: 'full',
    outfit: 'sweater', outfitColor: 'paperDark', collar: 'open', expression: 'neutral',
    prop: 'code', motif: 'code-lines', age: 'middle',
  },
  'bjarne-stroustrup': {
    face: 'square', skin: 'fair', hair: 'short', hairColor: 'brown', beard: 'full',
    glasses: 'round', outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open',
    expression: 'thoughtful', prop: 'code', motif: 'code-lines', age: 'middle',
  },
  'guido-van-rossum': {
    face: 'round', skin: 'fair', hair: 'short', hairColor: 'dark-brown', beard: 'stubble',
    glasses: 'round', outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open',
    expression: 'smile', prop: 'snake', motif: 'code-lines', age: 'middle',
  },
  'james-gosling': {
    face: 'oval', skin: 'fair', hair: 'wild', hairColor: 'grey', beard: 'full',
    outfit: 'sweater', outfitColor: 'paperDark', collar: 'open', expression: 'thoughtful',
    prop: 'coffee-cup', motif: 'code-lines', age: 'middle',
  },
  'brendan-eich': {
    face: 'oval', skin: 'fair', hair: 'short', hairColor: 'brown', beard: 'stubble',
    outfit: 'sweater', outfitColor: 'accentPrimary', collar: 'open', expression: 'smile',
    prop: 'code', motif: 'code-lines', age: 'young',
  },
  'linus-torvalds': {
    face: 'oval', skin: 'fair', hair: 'shoulder', hairColor: 'blonde', beard: 'stubble',
    outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open', expression: 'smile',
    prop: 'penguin', motif: 'code-lines', age: 'middle',
  },
  'richard-stallman': {
    face: 'long', skin: 'fair', hair: 'long-wavy', hairColor: 'brown', beard: 'long',
    outfit: 'robe', outfitColor: 'paperDark', collar: 'open', expression: 'stern',
    prop: 'gnu', motif: 'code-lines', age: 'middle',
  },
  'donald-knuth': {
    face: 'round', skin: 'fair', hair: 'receding', hairColor: 'grey', beard: 'full',
    glasses: 'round', outfit: 'suit', outfitColor: 'accentSecondary', collar: 'bow-tie',
    expression: 'thoughtful', prop: 'book', motif: 'code-lines', age: 'old',
  },
  'edsger-dijkstra': {
    face: 'long', skin: 'fair', hair: 'slick', hairColor: 'grey', glasses: 'thick',
    outfit: 'suit', outfitColor: 'paperDark', collar: 'tie', expression: 'stern',
    prop: 'code', motif: 'code-lines', age: 'old',
  },
  'barbara-liskov': {
    face: 'oval', skin: 'fair', hair: 'bob', hairColor: 'grey', glasses: 'round',
    outfit: 'blouse', outfitColor: 'accentSecondary', collar: 'necklace', expression: 'thoughtful',
    prop: 'code', motif: 'code-lines', age: 'old',
  },

  // ------------------------------------------------------------ web-networks
  'tim-berners-lee': {
    face: 'oval', skin: 'fair', hair: 'receding', hairColor: 'brown', beard: 'stubble',
    outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open', expression: 'smile',
    prop: 'globe', motif: 'network', age: 'middle',
  },
  'vint-cerf': {
    face: 'long', skin: 'fair', hair: 'receding', hairColor: 'grey', beard: 'full',
    glasses: 'round', outfit: 'suit', outfitColor: 'paperDark', collar: 'tie',
    expression: 'smile', prop: 'network', motif: 'network', age: 'old',
  },
  'bob-kahn': {
    face: 'square', skin: 'fair', hair: 'side-part', hairColor: 'grey', beard: 'full',
    glasses: 'round', outfit: 'suit', outfitColor: 'inkPrimary', collar: 'tie',
    expression: 'thoughtful', prop: 'network', motif: 'network', age: 'old',
  },
  'radia-perlman': {
    face: 'round', skin: 'fair', hair: 'long-straight', hairColor: 'auburn',
    outfit: 'blouse', outfitColor: 'accentPrimary', collar: 'open', expression: 'smile',
    prop: 'network', motif: 'network', age: 'middle',
  },
  'marc-andreessen': {
    face: 'oval', skin: 'fair', hair: 'short', hairColor: 'brown',
    outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open', expression: 'smile',
    prop: 'globe', motif: 'network', age: 'young',
  },
  'larry-page': {
    face: 'oval', skin: 'fair', hair: 'short', hairColor: 'dark-brown',
    outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open', expression: 'neutral',
    prop: 'globe', motif: 'network', age: 'young',
  },
  'sergey-brin': {
    face: 'round', skin: 'fair', hair: 'curly', hairColor: 'dark-brown', beard: 'stubble',
    outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open', expression: 'smile',
    prop: 'globe', motif: 'network', age: 'young',
  },
  'jeff-bezos': {
    face: 'square', skin: 'tan', hair: 'bald', hairColor: 'dark-brown',
    outfit: 'jacket', outfitColor: 'inkPrimary', collar: 'open', expression: 'smile',
    prop: 'rocket', motif: 'network', age: 'middle',
  },
  'paul-allen': {
    face: 'long', skin: 'fair', hair: 'side-part', hairColor: 'brown', beard: 'full',
    glasses: 'round', outfit: 'suit', outfitColor: 'accentSecondary', collar: 'tie',
    expression: 'thoughtful', prop: 'laptop', motif: 'code-lines', age: 'middle',
  },
  'margaret-hamilton': {
    face: 'oval', skin: 'fair', hair: 'shoulder', hairColor: 'dark-brown',
    outfit: 'dress', outfitColor: 'accentSecondary', collar: 'necklace', expression: 'smile',
    prop: 'rocket', motif: 'code-lines', age: 'middle',
  },

  // --------------------------------------------------------------- ai-modern
  'katherine-johnson': {
    face: 'round', skin: 'deep', hair: 'updo', hairColor: 'black', glasses: 'round',
    outfit: 'dress', outfitColor: 'accentSecondary', collar: 'necklace', expression: 'smile',
    prop: 'compass', motif: 'stars', age: 'old',
  },
  'hedy-lamarr': {
    face: 'heart', skin: 'fair', hair: 'long-wavy', hairColor: 'black',
    outfit: 'dress', outfitColor: 'accentPrimary', collar: 'necklace', expression: 'smile',
    prop: 'radio-wave', motif: 'waves', age: 'young',
  },
  'frances-allen': {
    face: 'oval', skin: 'fair', hair: 'bob', hairColor: 'grey', glasses: 'round',
    outfit: 'blouse', outfitColor: 'accentSecondary', collar: 'necklace', expression: 'thoughtful',
    prop: 'code', motif: 'code-lines', age: 'old',
  },
  'geoffrey-hinton': {
    face: 'round', skin: 'fair', hair: 'wild', hairColor: 'grey', beard: 'full',
    outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open', expression: 'thoughtful',
    prop: 'neural-net', motif: 'neural', age: 'old',
  },
  'yann-lecun': {
    face: 'long', skin: 'fair', hair: 'side-part', hairColor: 'grey', beard: 'stubble',
    glasses: 'round', outfit: 'sweater', outfitColor: 'paperDark', collar: 'open',
    expression: 'thoughtful', prop: 'neural-net', motif: 'neural', age: 'middle',
  },
  'fei-fei-li': {
    face: 'oval', skin: 'light', hair: 'long-straight', hairColor: 'black',
    outfit: 'blouse', outfitColor: 'accentPrimary', collar: 'open', expression: 'smile',
    prop: 'brain', motif: 'neural', age: 'young',
  },
  'jensen-huang': {
    face: 'square', skin: 'tan', hair: 'slick', hairColor: 'black',
    outfit: 'jacket', outfitColor: 'inkPrimary', collar: 'open', expression: 'smile',
    prop: 'chip', motif: 'chip-grid', age: 'middle',
  },
  'sam-altman': {
    face: 'oval', skin: 'fair', hair: 'short', hairColor: 'brown', beard: 'stubble',
    outfit: 'sweater', outfitColor: 'accentSecondary', collar: 'open', expression: 'smile',
    prop: 'neural-net', motif: 'neural', age: 'young',
  },
};

/** Fallback look used when an id has no bespoke recipe. */
export const DEFAULT_CHARACTER_LOOK: CharacterLook = FAMOUS_CHARACTER_LOOKS['ada-lovelace'];

export function getFamousCharacterLook(id: string): CharacterLook {
  return FAMOUS_CHARACTER_LOOKS[id] ?? DEFAULT_CHARACTER_LOOK;
}
