import type { ColorPalette } from '@papercraft/project-schema';

/** The finite set of cut-paper silhouette families the generic renderer understands. */
export type PaperObjectShape =
  | 'polygon'
  | 'rect'
  | 'circle'
  | 'star'
  | 'gear'
  | 'composite'
  | 'linework'
  | 'path'
  | 'arch'
  | 'stack';

export const PAPER_OBJECT_SHAPES: PaperObjectShape[] = [
  'polygon',
  'rect',
  'circle',
  'star',
  'gear',
  'composite',
  'linework',
  'path',
  'arch',
  'stack',
];

export type PaperObjectCategory =
  | 'architecture'
  | 'nature'
  | 'vehicles'
  | 'machines'
  | 'instruments'
  | 'documents'
  | 'household'
  | 'signage'
  | 'abstract';

export const PAPER_OBJECT_CATEGORIES: PaperObjectCategory[] = [
  'architecture',
  'nature',
  'vehicles',
  'machines',
  'instruments',
  'documents',
  'household',
  'signage',
  'abstract',
];

export type PaperObjectColorKey = Exclude<keyof ColorPalette, 'id' | 'name'>;
export type PaperObjectParams = Record<string, number | string | boolean>;

/**
 * A renderer-agnostic description of one code-generated paper-craft object.
 * Every silhouette is fully described by its shape family, numeric/string params
 * and a deterministic seed, so it can be rebuilt identically on any frame.
 */
export interface PaperObjectDefinition {
  /** Unique kebab-case identifier used to look the object up. */
  id: string;
  /** Human-readable display name. */
  name: string;
  category: PaperObjectCategory;
  tags: string[];
  shape: PaperObjectShape;
  params: PaperObjectParams;
  primaryColorKey: PaperObjectColorKey;
  accentColorKey: PaperObjectColorKey;
  description: string;
  seed: number;
}

type CatalogRow = [
  id: string,
  name: string,
  shape: PaperObjectShape,
  params: PaperObjectParams,
  colors: [PaperObjectColorKey, PaperObjectColorKey],
  description: string,
  tags: string,
  seed: number,
];

const rowsByCategory: Record<PaperObjectCategory, CatalogRow[]> = {
  architecture: [
    ['lighthouse', 'Lighthouse', 'composite', { width: 70, height: 220, layers: 4, detail: 3, variant: 'beam' }, ['paperBase', 'accentPrimary'], 'Tapered coastal tower with a glowing lantern room.', 'coast tower beacon', 101],
    ['covered-bridge', 'Covered Bridge', 'arch', { width: 230, height: 96, layers: 3, detail: 6, variant: 'roof', ratio: 0.45 }, ['paperDark', 'paperWarm'], 'Timber truss bridge sheltered by a long pitched roof.', 'wood river span', 102],
    ['windmill', 'Windmill', 'composite', { width: 130, height: 210, blades: 4, detail: 5, variant: 'blades', ratio: 0.42 }, ['paperWarm', 'accentPrimary'], 'Conical mill with four broad rotating sails.', 'mill sails grain', 103],
    ['clock-tower', 'Clock Tower', 'stack', { width: 84, height: 250, layers: 5, detail: 4, variant: 'clock', ratio: 0.6 }, ['paperBase', 'goldHighlight'], 'Square masonry tower crowned by a brass clock face.', 'time civic spire', 104],
    ['gothic-cathedral', 'Gothic Cathedral', 'arch', { width: 200, height: 280, layers: 3, detail: 7, variant: 'lancet', ratio: 0.3, points: 5 }, ['paperWarm', 'paperDark'], 'Twin spires and a pointed rose window facade.', 'church stone spire', 105],
    ['roman-colosseum', 'Roman Colosseum', 'arch', { width: 250, height: 170, layers: 3, detail: 14, variant: 'arcade', ratio: 0.75 }, ['paperWarm', 'paperDark'], 'Elliptical arena with stacked rows of vanilla arches.', 'arena roman ruins', 106],
    ['suspension-bridge', 'Suspension Bridge', 'linework', { width: 280, height: 130, detail: 12, variant: 'cables', ratio: 0.3 }, ['inkPrimary', 'accentSecondary'], 'Catenary cables hanging between two tall pylons.', 'span cables steel', 107],
    ['watermill', 'Watermill', 'composite', { width: 170, height: 150, spokes: 10, layers: 2, variant: 'wheel', ratio: 0.55 }, ['paperDark', 'water'], 'Water-driven paddle wheel beside a low mill house.', 'river grind wheel', 108],
    ['water-tower', 'Water Tower', 'stack', { width: 110, height: 220, layers: 4, detail: 4, variant: 'tank', ratio: 0.7 }, ['accentSecondary', 'paperDark'], 'Elevated riveted tank on four lattice legs.', 'reservoir steel legs', 109],
    ['grain-silo', 'Grain Silo', 'stack', { width: 120, height: 240, layers: 6, detail: 3, variant: 'silo', ratio: 0.85 }, ['paperWarm', 'goldHighlight'], 'Cluster of round-topped cylindrical storage bins.', 'farm storage grain', 110],
    ['railway-station', 'Railway Station', 'composite', { width: 260, height: 160, layers: 3, detail: 8, variant: 'roof', ratio: 0.45 }, ['paperWarm', 'accentPrimary'], 'Long gabled terminus with a central booking hall.', 'train depot travel', 111],
    ['university-hall', 'University Hall', 'stack', { width: 220, height: 200, layers: 4, detail: 10, variant: 'columns', ratio: 0.55 }, ['paperBase', 'paperDark'], 'Neoclassical hall with a colonnaded portico.', 'school learning columns', 112],
    ['town-hall', 'Town Hall', 'composite', { width: 190, height: 180, layers: 3, detail: 6, variant: 'cupola', ratio: 0.6 }, ['paperWarm', 'accentSecondary'], 'Municipal building with stepped gable and cupola.', 'civic council square', 113],
    ['rope-bridge', 'Rope Bridge', 'linework', { width: 250, height: 110, detail: 14, variant: 'planks', ratio: 0.35 }, ['paperDark', 'paperWarm'], 'Sagging hand ropes above widely spaced foot planks.', 'crossing rope valley', 114],
    ['stone-aqueduct', 'Stone Aqueduct', 'arch', { width: 300, height: 150, layers: 2, detail: 9, variant: 'arcade', ratio: 0.55 }, ['paperWarm', 'paperDark'], 'Two-tiered stone water conduit with repeated arches.', 'roman water channel', 115],
    ['pagoda', 'Pagoda', 'stack', { width: 150, height: 250, layers: 5, detail: 4, variant: 'eaves', ratio: 0.8 }, ['accentPrimary', 'goldHighlight'], 'Five upswept tiered roofs tapering to a finial.', 'temple tier asia', 116],
    ['dome-observatory', 'Dome Observatory', 'composite', { width: 150, height: 160, layers: 2, detail: 5, variant: 'dome', ratio: 0.72 }, ['paperBase', 'accentSecondary'], 'Slit-domed observatory on a squat drum.', 'stars telescope science', 117],
    ['fortress-gate', 'Fortress Gate', 'arch', { width: 200, height: 190, layers: 3, detail: 8, variant: 'crenellation', ratio: 0.42 }, ['paperDark', 'paperWarm'], 'Battlemented gateway with a heavy portcullis.', 'castle wall defense', 118],
    ['factory-chimney', 'Factory Chimney', 'stack', { width: 66, height: 280, layers: 6, detail: 3, variant: 'smoke', ratio: 0.5 }, ['accentPrimary', 'paperDark'], 'Brick smokestack with a widening cap and drifting plume.', 'industry steam smoke', 119],
    ['thatched-cottage', 'Thatched Cottage', 'composite', { width: 160, height: 130, layers: 2, detail: 3, variant: 'roof', ratio: 0.7 }, ['paperWarm', 'foliage'], 'Low cottage beneath a deep shaggy thatch roof.', 'village home rural', 120],
    ['cable-car-station', 'Cable Car Station', 'composite', { width: 180, height: 140, layers: 3, detail: 4, variant: 'gable', ratio: 0.5 }, ['paperDark', 'goldHighlight'], 'Mountain depot with a deep gable and cable pulley.', 'tramway alpine cable', 121],
    ['coal-mine-headframe', 'Coal Mine Headframe', 'linework', { width: 130, height: 240, detail: 8, variant: 'lattice', ratio: 0.6 }, ['paperDark', 'goldHighlight'], 'Tapering steel pit frame with a top sheave wheel.', 'mining shaft industry', 122],
    ['art-deco-skyscraper', 'Art Deco Skyscraper', 'stack', { width: 110, height: 300, layers: 6, detail: 9, variant: 'steps', ratio: 0.55 }, ['accentSecondary', 'goldHighlight'], 'Setback tower with vertical fluting and a spire.', 'city modern height', 123],
    ['covered-market', 'Covered Market', 'arch', { width: 280, height: 130, layers: 2, detail: 10, variant: 'arcade', ratio: 0.62 }, ['paperWarm', 'accentPrimary'], 'Open-sided market hall with striped awnings.', 'bazaar stalls trade', 124],
  ],
  nature: [
    ['oak-tree', 'Oak Tree', 'composite', { width: 180, height: 200, layers: 3, detail: 9, variant: 'foliage', ratio: 0.85 }, ['foliage', 'paperDark'], 'Broad lobed crown above a gnarled trunk.', 'forest deciduous leaves', 201],
    ['pine-tree', 'Pine Tree', 'polygon', { width: 110, height: 230, points: 5, layers: 5, variant: 'conifer', ratio: 0.6 }, ['foliage', 'paperDark'], 'Stacked triangular boughs around a straight bole.', 'forest evergreen needles', 202],
    ['willow-tree', 'Willow Tree', 'linework', { width: 190, height: 200, detail: 14, variant: 'droop', ratio: 0.7 }, ['foliage', 'paperDark'], 'Long trailing fronds hanging from a rounded crown.', 'river tree soft', 203],
    ['palm-tree', 'Palm Tree', 'composite', { width: 160, height: 210, detail: 9, variant: 'fronds', ratio: 0.4 }, ['foliage', 'paperDark'], 'Slender curved trunk fanning into blade-like fronds.', 'tropical coast island', 204],
    ['birch-grove', 'Birch Grove', 'linework', { width: 200, height: 210, detail: 7, variant: 'trunks', ratio: 0.45 }, ['paperBase', 'foliage'], 'Three pale striped trunks with airy canopies.', 'forest white woods', 205],
    ['mushroom', 'Mushroom', 'composite', { width: 110, height: 120, layers: 2, detail: 6, variant: 'cap', ratio: 0.8 }, ['accentPrimary', 'paperBase'], 'Spotted domed cap over a short pale stalk.', 'fungus forest spore', 206],
    ['fern', 'Fern', 'linework', { width: 150, height: 160, detail: 16, variant: 'fronds', ratio: 0.35 }, ['foliage', 'paperDark'], 'Curved stem carrying many paired leaflets.', 'plant woodland green', 207],
    ['sunflower', 'Sunflower', 'composite', { width: 130, height: 210, points: 12, detail: 12, variant: 'petals', ratio: 0.5 }, ['goldHighlight', 'paperDark'], 'Tall stalk bearing a ring of golden petals.', 'flower summer field', 208],
    ['lotus-flower', 'Lotus Flower', 'star', { width: 150, height: 110, points: 9, innerRatio: 0.42, variant: 'petals', tilt: 0 }, ['accentPrimary', 'foliage'], 'Open water lily with layered pointed petals.', 'pond bloom water', 209],
    ['rose-bush', 'Rose Bush', 'composite', { width: 160, height: 140, layers: 3, detail: 7, variant: 'bloom', ratio: 0.7 }, ['accentPrimary', 'foliage'], 'Thorny thicket dotted with tightly furled blooms.', 'garden flower thorn', 210],
    ['cactus', 'Cactus', 'composite', { width: 110, height: 190, layers: 2, detail: 6, variant: 'arms', ratio: 0.5 }, ['foliage', 'goldHighlight'], 'Ribbed desert cactus with two upturned arms.', 'desert arid spines', 211],
    ['wheat-sheaf', 'Wheat Sheaf', 'linework', { width: 120, height: 190, detail: 18, variant: 'grain', ratio: 0.45 }, ['goldHighlight', 'paperDark'], 'Bound bundle of bearded grain heads.', 'harvest field grain', 212],
    ['mountain-peak', 'Mountain Peak', 'polygon', { width: 270, height: 190, points: 3, layers: 2, variant: 'snow', ratio: 0.4 }, ['paperDark', 'paperBase'], 'Angular summit with a jagged snow cap.', 'alpine rock snow', 213],
    ['volcano', 'Volcano', 'polygon', { width: 230, height: 180, points: 4, layers: 2, variant: 'lava', ratio: 0.35, glow: true }, ['paperDark', 'accentPrimary'], 'Truncated cone with a glowing crater and lava flow.', 'eruption magma rock', 214],
    ['glacier', 'Glacier', 'polygon', { width: 260, height: 150, points: 7, layers: 3, variant: 'crevasse', ratio: 0.5 }, ['water', 'paperBase'], 'Faceted ice tongue split by deep blue crevasses.', 'ice polar frozen', 215],
    ['waterfall', 'Waterfall', 'path', { width: 160, height: 230, detail: 8, variant: 'cascade', ratio: 0.3 }, ['water', 'paperBase'], 'Ribbon of water spilling over a rocky lip.', 'cascade river foam', 216],
    ['river-bend', 'River Bend', 'path', { width: 280, height: 140, detail: 6, variant: 'meander', ratio: 0.45 }, ['water', 'foliage'], 'Wide S-curve of water between cut-paper banks.', 'stream valley water', 217],
    ['lake', 'Lake', 'circle', { width: 240, height: 130, rings: 4, detail: 5, variant: 'ripple', ratio: 0.55 }, ['water', 'paperBase'], 'Still oval pool with concentric ripple rings.', 'pond calm reflection', 218],
    ['desert-dune', 'Desert Dune', 'path', { width: 280, height: 120, detail: 4, variant: 'dune', ratio: 0.4 }, ['paperWarm', 'goldHighlight'], 'Wind-sculpted sand ridge with a sharp lee edge.', 'sand arid hot', 219],
    ['sea-wave', 'Sea Wave', 'path', { width: 260, height: 130, detail: 5, variant: 'wave', ratio: 0.6 }, ['water', 'paperBase'], 'Cresting wave curling into a hollow barrel.', 'ocean surf water', 220],
    ['snowflake', 'Snowflake', 'star', { width: 130, height: 130, points: 6, spikes: 6, innerRatio: 0.38, variant: 'crystal' }, ['paperBase', 'water'], 'Six-fold crystal with branched icy arms.', 'winter cold crystal', 221],
    ['acorn', 'Acorn', 'composite', { width: 100, height: 130, layers: 2, detail: 4, variant: 'cap', ratio: 0.6 }, ['paperDark', 'goldHighlight'], 'Smooth nut seated in a scaly textured cup.', 'oak seed forest', 222],
    ['coral-reef', 'Coral Reef', 'linework', { width: 220, height: 170, detail: 14, variant: 'branch', ratio: 0.5 }, ['accentPrimary', 'water'], 'Branching coral colony with polyp dots.', 'ocean reef marine', 223],
    ['drifting-cloud', 'Drifting Cloud', 'composite', { width: 220, height: 110, layers: 3, detail: 5, variant: 'puff', ratio: 0.6 }, ['paperBase', 'skyTop'], 'Layered scalloped cloud with a soft underbelly.', 'sky weather cumulus', 224],
    ['lightning-bolt', 'Lightning Bolt', 'polygon', { width: 110, height: 220, points: 7, variant: 'zigzag', ratio: 0.35, glow: true }, ['goldHighlight', 'skyTop'], 'Forked zigzag flash with a bright core.', 'storm electric flash', 225],
    ['moon-crescent', 'Moon Crescent', 'circle', { width: 140, height: 140, rings: 2, variant: 'crescent', ratio: 0.72 }, ['goldHighlight', 'skyTop'], 'Thin lunar crescent cut from a dark disc.', 'night sky lunar', 226],
  ],
  vehicles: [
    ['steam-locomotive', 'Steam Locomotive', 'composite', { width: 280, height: 150, wheels: 4, spokes: 8, detail: 5, variant: 'train', ratio: 0.6 }, ['paperDark', 'accentPrimary'], 'Long boiler, tall cab and a flared smokestack.', 'rail train steam', 301],
    ['hot-air-balloon', 'Hot Air Balloon', 'composite', { width: 150, height: 250, layers: 6, detail: 8, variant: 'balloon', ratio: 0.85 }, ['accentPrimary', 'goldHighlight'], 'Gores of coloured paper above a wicker basket.', 'flight air basket', 302],
    ['horse-carriage', 'Horse Carriage', 'composite', { width: 250, height: 150, wheels: 2, spokes: 8, detail: 4, variant: 'carriage', ratio: 0.7 }, ['paperWarm', 'paperDark'], 'Sprung passenger coach with large spoked wheels.', 'transport horse road', 303],
    ['sailboat', 'Sailboat', 'composite', { width: 190, height: 220, detail: 2, variant: 'sails', ratio: 0.5 }, ['paperBase', 'accentSecondary'], 'Hull with a tall mainsail and triangular jib.', 'sailing sea wind', 304],
    ['steamship', 'Steamship', 'stack', { width: 280, height: 150, layers: 3, detail: 7, variant: 'ship', ratio: 0.6 }, ['paperDark', 'paperBase'], 'Paddle steamer with two decks and tall funnels.', 'ocean vessel steam', 305],
    ['biplane', 'Biplane', 'linework', { width: 260, height: 120, detail: 8, variant: 'wings', ratio: 0.4 }, ['accentSecondary', 'paperDark'], 'Two stacked wings linked by struts and bracing wire.', 'flight early aviation', 306],
    ['bicycle', 'Bicycle', 'circle', { width: 210, height: 130, wheels: 2, spokes: 12, detail: 5, variant: 'bicycle', ratio: 0.5 }, ['inkPrimary', 'accentPrimary'], 'Diamond frame between two spoked wheels.', 'cycle road pedal', 307],
    ['tram-car', 'Tram Car', 'rect', { width: 230, height: 150, wheels: 2, detail: 8, variant: 'windows', ratio: 0.66 }, ['accentSecondary', 'goldHighlight'], 'Long glazed streetcar with a roof-mounted trolley.', 'city rail transit', 308],
    ['covered-wagon', 'Covered Wagon', 'composite', { width: 240, height: 150, wheels: 4, detail: 5, variant: 'canvas', ratio: 0.7 }, ['paperWarm', 'paperDark'], 'Hooped canvas top above a wooden wagon bed.', 'pioneer trail west', 309],
    ['airship-zeppelin', 'Airship Zeppelin', 'path', { width: 300, height: 110, detail: 6, variant: 'dirigible', ratio: 0.45 }, ['paperWarm', 'accentSecondary'], 'Elongated ribbed envelope with a hanging gondola.', 'flight rigid airship', 310],
    ['submarine', 'Submarine', 'path', { width: 260, height: 110, detail: 6, variant: 'sub', ratio: 0.42 }, ['accentSecondary', 'goldHighlight'], 'Streamlined hull with conning tower and portholes.', 'ocean navy vessel', 311],
    ['cable-car', 'Cable Car', 'rect', { width: 160, height: 140, wheels: 2, detail: 5, variant: 'windows', ratio: 0.7 }, ['accentPrimary', 'paperDark'], 'Compact hillside car suspended under a cable.', 'tram incline city', 312],
    ['ox-cart', 'Ox Cart', 'composite', { width: 230, height: 130, wheels: 2, spokes: 8, detail: 4, variant: 'cart', ratio: 0.65 }, ['paperDark', 'paperWarm'], 'Heavy wooden cart with solid spoked wheels.', 'farm slow haul', 313],
    ['rowboat', 'Rowboat', 'path', { width: 220, height: 90, detail: 4, variant: 'hull', ratio: 0.4 }, ['paperWarm', 'inkPrimary'], 'Shallow pointed hull with two crossed oars.', 'water rowing small', 314],
    ['fire-engine', 'Fire Engine', 'composite', { width: 250, height: 160, wheels: 2, detail: 7, variant: 'engine', ratio: 0.65 }, ['accentPrimary', 'goldHighlight'], 'Horse-drawn pump carriage with a brass bell.', 'fire brigade rescue', 315],
    ['delivery-van', 'Delivery Van', 'rect', { width: 230, height: 150, wheels: 2, detail: 5, variant: 'windows', ratio: 0.7 }, ['paperBase', 'accentPrimary'], 'Boxy motor van with a separated driver cab.', 'goods road transport', 316],
    ['handcart', 'Handcart', 'composite', { width: 170, height: 140, wheels: 1, detail: 4, variant: 'cart', ratio: 0.55 }, ['paperWarm', 'paperDark'], 'Two-wheeled barrow tipped forward on its handles.', 'push load market', 317],
    ['stagecoach', 'Stagecoach', 'composite', { width: 250, height: 160, wheels: 4, detail: 6, variant: 'carriage', ratio: 0.7 }, ['paperDark', 'goldHighlight'], 'Coach body with luggage rack and a high driver seat.', 'mail road horse', 318],
  ],
  machines: [
    ['telegraph-key', 'Telegraph Key', 'composite', { width: 190, height: 110, layers: 2, detail: 4, variant: 'key', ratio: 0.5 }, ['paperDark', 'goldHighlight'], 'Brass lever and ebonite knob on a wooden base.', 'morse signal electric', 401],
    ['typewriter', 'Typewriter', 'composite', { width: 210, height: 160, layers: 3, detail: 11, variant: 'keys', ratio: 0.6 }, ['inkPrimary', 'paperBase'], 'Bank of round keys beneath a rising paper roll.', 'writing office mechanical', 402],
    ['printing-press', 'Printing Press', 'composite', { width: 240, height: 220, layers: 3, detail: 5, variant: 'press', ratio: 0.7 }, ['paperDark', 'goldHighlight'], 'Heavy screw press with a hinged platen.', 'newspaper ink print', 403],
    ['steam-engine', 'Steam Engine', 'composite', { width: 240, height: 160, wheels: 2, detail: 6, variant: 'piston', ratio: 0.6 }, ['accentSecondary', 'goldHighlight'], 'Flywheel driven by an exposed piston and cylinder.', 'power steam industry', 404],
    ['gear-train', 'Gear Train', 'gear', { width: 240, height: 140, teeth: 12, layers: 3, ratio: 0.72, variant: 'mesh' }, ['goldHighlight', 'paperDark'], 'Three interlocking toothed wheels on parallel shafts.', 'cogs transmission machine', 405],
    ['pendulum-clock', 'Pendulum Clock', 'composite', { width: 130, height: 250, layers: 2, detail: 4, variant: 'clock', ratio: 0.62 }, ['paperDark', 'goldHighlight'], 'Long-case clock with a glazed pendulum window.', 'time weight mechanism', 406],
    ['loom', 'Loom', 'linework', { width: 220, height: 200, detail: 12, variant: 'weave', ratio: 0.55 }, ['paperDark', 'accentPrimary'], 'Upright frame holding taut warp and a shuttle.', 'weaving thread textile', 407],
    ['water-pump', 'Water Pump', 'composite', { width: 130, height: 190, layers: 2, detail: 4, variant: 'pump', ratio: 0.5 }, ['accentSecondary', 'water'], 'Hand lever pump mounted on a stone trough.', 'well water handle', 408],
    ['windpump', 'Windpump', 'composite', { width: 180, height: 240, blades: 8, detail: 4, variant: 'blades', ratio: 0.5 }, ['accentSecondary', 'goldHighlight'], 'Multi-blade rotor on a lattice farm tower.', 'wind farm water', 409],
    ['sewing-machine', 'Sewing Machine', 'composite', { width: 200, height: 140, layers: 2, detail: 5, variant: 'needle', ratio: 0.6 }, ['inkPrimary', 'goldHighlight'], 'Curved arm, needle head and a flat work bed.', 'stitch cloth tailor', 410],
    ['hand-crank-grinder', 'Hand Crank Grinder', 'composite', { width: 150, height: 160, teeth: 10, detail: 3, variant: 'grind', ratio: 0.6 }, ['paperDark', 'goldHighlight'], 'Burr mill turned by a side crank handle.', 'grind coffee grain', 411],
    ['pulley-block', 'Pulley Block', 'circle', { width: 160, height: 180, wheels: 3, spokes: 6, detail: 4, variant: 'pulley', ratio: 0.7 }, ['paperDark', 'goldHighlight'], 'Tackle of stacked sheaves threaded with rope.', 'lift rope tackle', 412],
    ['wheel-and-axle', 'Wheel and Axle', 'gear', { width: 190, height: 190, teeth: 8, detail: 4, ratio: 0.5, variant: 'axle' }, ['paperWarm', 'paperDark'], 'Large wooden wheel turning a narrow central shaft.', 'simple machine lever', 413],
    ['dynamo', 'Dynamo', 'circle', { width: 170, height: 160, rings: 4, detail: 6, variant: 'coils', ratio: 0.6 }, ['accentSecondary', 'goldHighlight'], 'Horseshoe magnet wrapped in copper coils.', 'electric generator power', 414],
    ['telegraph-relay', 'Telegraph Relay', 'rect', { width: 190, height: 120, layers: 2, detail: 8, variant: 'coils', ratio: 0.65 }, ['paperDark', 'accentPrimary'], 'Electromagnet coils beneath a vibrating contact arm.', 'signal circuit electric', 415],
    ['adding-machine', 'Adding Machine', 'rect', { width: 210, height: 140, detail: 14, variant: 'keys', ratio: 0.7 }, ['inkPrimary', 'paperBase'], 'Rows of numbered keys above a paper tally roll.', 'calculate accounts office', 416],
    ['steam-turbine', 'Steam Turbine', 'gear', { width: 200, height: 150, teeth: 16, layers: 3, ratio: 0.68, variant: 'blades', glow: true }, ['accentSecondary', 'goldHighlight'], 'Bladed rotor enclosed in a split casing.', 'power rotor energy', 417],
    ['crushing-mill', 'Crushing Mill', 'gear', { width: 220, height: 170, teeth: 14, wheels: 2, detail: 5, ratio: 0.6, variant: 'rollers' }, ['paperDark', 'goldHighlight'], 'Twin toothed rollers above a hopper.', 'ore grinding industrial', 418],
    ['capstan-win', 'Capstan Winch', 'circle', { width: 150, height: 170, spokes: 8, detail: 4, variant: 'capstan', ratio: 0.62 }, ['paperDark', 'goldHighlight'], 'Vertical drum with radial bars for hauling cable.', 'anchor rope ship', 419],
  ],
  instruments: [
    ['pocket-watch', 'Pocket Watch', 'circle', { width: 140, height: 170, rings: 3, detail: 12, variant: 'watch', ratio: 0.72 }, ['goldHighlight', 'paperBase'], 'Round dial with a hinged lid and short chain.', 'time personal brass', 501],
    ['compass', 'Compass', 'circle', { width: 160, height: 160, points: 8, rings: 2, detail: 8, variant: 'compass', ratio: 0.78 }, ['goldHighlight', 'accentPrimary'], 'Needle pivoting over a rose of cardinal points.', 'navigation direction north', 502],
    ['sextant', 'Sextant', 'path', { width: 190, height: 190, points: 12, detail: 5, variant: 'arc', ratio: 0.65 }, ['goldHighlight', 'accentSecondary'], 'Open triangular frame carrying a graduated arc.', 'navigation stars horizon', 503],
    ['microscope', 'Microscope', 'composite', { width: 130, height: 230, layers: 3, detail: 5, variant: 'lens', ratio: 0.5 }, ['inkPrimary', 'goldHighlight'], 'Inclined tube over a stage and curved mirror.', 'science cells lens', 504],
    ['telescope', 'Telescope', 'path', { width: 250, height: 120, layers: 3, detail: 4, variant: 'tube', ratio: 0.4 }, ['goldHighlight', 'paperDark'], 'Long brass tube resting on a tripod mount.', 'astronomy stars sky', 505],
    ['barometer', 'Barometer', 'circle', { width: 150, height: 200, rings: 3, detail: 10, variant: 'gauge', ratio: 0.68 }, ['paperWarm', 'goldHighlight'], 'Round pressure dial in a wooden case.', 'weather pressure science', 506],
    ['gramophone', 'Gramophone', 'composite', { width: 200, height: 200, detail: 6, variant: 'horn', ratio: 0.6 }, ['goldHighlight', 'paperDark'], 'Flared horn rising from a wooden record box.', 'sound music recording', 507],
    ['tuning-fork', 'Tuning Fork', 'linework', { width: 110, height: 200, detail: 4, variant: 'fork', ratio: 0.35 }, ['goldHighlight', 'inkPrimary'], 'Two parallel tines joined by a short stem.', 'sound pitch vibration', 508],
    ['thermometer', 'Thermometer', 'rect', { width: 80, height: 210, detail: 12, variant: 'scale', ratio: 0.35 }, ['paperBase', 'accentPrimary'], 'Slim graduated tube with a coloured mercury column.', 'temperature weather scale', 509],
    ['abacus', 'Abacus', 'rect', { width: 200, height: 150, detail: 15, variant: 'beads', ratio: 0.7 }, ['paperDark', 'goldHighlight'], 'Beads threaded across rods in a wooden frame.', 'count arithmetic school', 510],
    ['slide-rule', 'Slide Rule', 'rect', { width: 240, height: 70, detail: 12, variant: 'scale', ratio: 0.28 }, ['paperWarm', 'inkPrimary'], 'Sliding logarithmic scales with a central cursor.', 'calculate engineer math', 511],
    ['protractor', 'Protractor', 'circle', { width: 190, height: 120, detail: 12, variant: 'arc', ratio: 0.55 }, ['paperBase', 'inkPrimary'], 'Semicircular angular scale with degree ticks.', 'geometry measure angle', 512],
    ['quill-pen', 'Quill Pen', 'path', { width: 120, height: 210, detail: 5, variant: 'quill', ratio: 0.35 }, ['paperBase', 'inkPrimary'], 'Barred feather tapering to a split nib.', 'writing ink letter', 513],
    ['hammer', 'Hammer', 'composite', { width: 180, height: 120, layers: 2, variant: 'hammer', ratio: 0.5 }, ['paperDark', 'goldHighlight'], 'Flat-faced head fixed to a tapered handle.', 'tool build strike', 514],
    ['wrench', 'Wrench', 'linework', { width: 180, height: 90, detail: 3, variant: 'wrench', ratio: 0.4 }, ['accentSecondary', 'paperDark'], 'Open-jaw spanner with a ringed far end.', 'tool bolt repair', 515],
    ['hand-saw', 'Hand Saw', 'polygon', { width: 240, height: 110, points: 14, detail: 12, variant: 'teeth', ratio: 0.35 }, ['accentSecondary', 'paperDark'], 'Tapered blade with a row of cutting teeth.', 'tool wood cut', 516],
    ['magnifying-glass', 'Magnifying Glass', 'circle', { width: 150, height: 190, rings: 2, variant: 'lens', ratio: 0.7 }, ['goldHighlight', 'paperBase'], 'Clear lens set in a rim with a short handle.', 'inspect detail lens', 517],
    ['stethoscope', 'Stethoscope', 'linework', { width: 160, height: 200, detail: 5, variant: 'tube', ratio: 0.5 }, ['accentSecondary', 'goldHighlight'], 'Twin earpieces joining a chest piece by tubing.', 'doctor medical sound', 518],
  ],
  documents: [
    ['newspaper', 'Newspaper', 'rect', { width: 210, height: 250, detail: 14, folds: 1, variant: 'columns', ratio: 0.72 }, ['paperBase', 'inkPrimary'], 'Folded broadsheet with headline and dense columns.', 'press news print', 601],
    ['ledger', 'Ledger', 'rect', { width: 200, height: 240, detail: 16, folds: 1, variant: 'ruled', ratio: 0.75 }, ['paperWarm', 'inkSecondary'], 'Ruled account book with rows of figures.', 'accounts money record', 602],
    ['wax-seal', 'Wax Seal', 'circle', { width: 120, height: 120, rings: 3, detail: 6, variant: 'seal', ratio: 0.8 }, ['accentPrimary', 'goldHighlight'], 'Irregular red wax blob stamped with a monogram.', 'letter stamp crest', 603],
    ['handwritten-letter', 'Handwritten Letter', 'rect', { width: 190, height: 250, detail: 8, folds: 2, variant: 'lines', ratio: 0.74 }, ['paperBase', 'inkPrimary'], 'Parchment sheet covered in flowing ink strokes.', 'mail correspondence quill', 604],
    ['envelope', 'Envelope', 'composite', { width: 220, height: 140, folds: 3, detail: 2, variant: 'flap', ratio: 0.65 }, ['paperWarm', 'accentPrimary'], 'Sealed flap and triangular folds on a paper packet.', 'mail post delivery', 605],
    ['folded-map', 'Folded Map', 'rect', { width: 260, height: 180, detail: 7, folds: 3, variant: 'map', ratio: 0.68 }, ['paperBase', 'accentPrimary'], 'Creased chart with a dotted route and two markers.', 'navigation route travel', 606],
    ['telegram', 'Telegram', 'rect', { width: 200, height: 150, detail: 9, variant: 'lines', ratio: 0.66 }, ['paperBase', 'inkPrimary'], 'Brief wire message on a narrow printed form.', 'message wire urgent', 607],
    ['passport', 'Passport', 'rect', { width: 150, height: 210, detail: 6, variant: 'stamp', ratio: 0.7 }, ['accentSecondary', 'goldHighlight'], 'Bound travel booklet with visa stamps and crest.', 'travel identity id border', 608],
    ['blueprint', 'Blueprint', 'rect', { width: 260, height: 190, detail: 10, variant: 'grid', ratio: 0.72 }, ['skyTop', 'paperBase'], 'Dark plan sheet with white technical linework.', 'design plan architect', 609],
    ['census-roll', 'Census Roll', 'rect', { width: 230, height: 170, detail: 15, variant: 'ruled', ratio: 0.7 }, ['paperWarm', 'inkSecondary'], 'Long ruled register of names and tallies.', 'record population list', 610],
    ['banknote', 'Banknote', 'rect', { width: 240, height: 110, detail: 9, variant: 'stamp', ratio: 0.45 }, ['paperBase', 'foliage'], 'Engraved note with guilloche border and numeral.', 'money currency cash', 611],
    ['postcard', 'Postcard', 'rect', { width: 210, height: 140, detail: 5, variant: 'stamp', ratio: 0.66 }, ['paperWarm', 'accentPrimary'], 'Picture card with stamp, address lines and caption.', 'mail travel greeting', 612],
    ['diary', 'Diary', 'rect', { width: 160, height: 220, detail: 11, folds: 1, variant: 'lines', ratio: 0.72 }, ['paperDark', 'paperBase'], 'Small bound journal with ribbon marker.', 'journal private writing', 613],
    ['contract-deed', 'Contract Deed', 'rect', { width: 200, height: 260, detail: 12, folds: 2, variant: 'seal', ratio: 0.76 }, ['paperBase', 'inkPrimary'], 'Formal document with clauses and a hanging seal.', 'legal agreement signature', 614],
    ['invitation-card', 'Invitation Card', 'rect', { width: 180, height: 120, detail: 6, variant: 'frame', ratio: 0.66 }, ['paperBase', 'goldHighlight'], 'Gilt-bordered card with centred ceremonial text.', 'event formal letter', 615],
    ['atlas', 'Atlas', 'composite', { width: 240, height: 200, layers: 2, detail: 8, variant: 'map', ratio: 0.7 }, ['paperDark', 'paperBase'], 'Open book spread showing two facing illustrated maps.', 'book geography world', 616],
  ],
  household: [
    ['lantern', 'Lantern', 'composite', { width: 120, height: 200, layers: 3, detail: 5, variant: 'glow', ratio: 0.6, glow: true }, ['paperDark', 'goldHighlight'], 'Glazed lantern with a wire handle and warm core.', 'light night portable', 701],
    ['oil-lamp', 'Oil Lamp', 'composite', { width: 140, height: 160, layers: 2, detail: 4, variant: 'flame', ratio: 0.7, glow: true }, ['goldHighlight', 'accentPrimary'], 'Glass chimney above a brass oil reservoir.', 'light flame table', 702],
    ['candle', 'Candle', 'rect', { width: 80, height: 190, detail: 3, variant: 'flame', ratio: 0.4, glow: true }, ['paperBase', 'goldHighlight'], 'Tall wax stick with a flickering tapered flame.', 'light wax flame', 703],
    ['candle-holder', 'Candle Holder', 'composite', { width: 130, height: 150, layers: 3, variant: 'base', ratio: 0.6 }, ['goldHighlight', 'paperDark'], 'Weighted brass stand with a circular drip pan.', 'table light brass', 704],
    ['teapot', 'Teapot', 'composite', { width: 190, height: 150, layers: 2, detail: 4, variant: 'spout', ratio: 0.75 }, ['paperBase', 'paperDark'], 'Bulbous pot with curved spout, handle and lid.', 'tea kitchen drink', 705],
    ['kettle', 'Kettle', 'composite', { width: 170, height: 160, layers: 2, detail: 3, variant: 'spout', ratio: 0.7 }, ['accentSecondary', 'paperDark'], 'Stovetop kettle with a hinged lid and bail handle.', 'boil water kitchen', 706],
    ['ceramic-jug', 'Ceramic Jug', 'composite', { width: 140, height: 180, layers: 2, detail: 3, variant: 'spout', ratio: 0.65 }, ['paperWarm', 'water'], 'Glazed jug with a broad lip and looped handle.', 'water vessel pottery', 707],
    ['wooden-bucket', 'Wooden Bucket', 'stack', { width: 130, height: 150, layers: 5, detail: 3, variant: 'staves', ratio: 0.75 }, ['paperDark', 'goldHighlight'], 'Tapered staves bound by two metal hoops.', 'water carry pail', 708],
    ['iron-key', 'Iron Key', 'linework', { width: 170, height: 90, detail: 5, variant: 'key', ratio: 0.45 }, ['paperDark', 'goldHighlight'], 'Ornate bow, shaft and toothed bit.', 'lock door access', 709],
    ['pocket-knife', 'Pocket Knife', 'composite', { width: 190, height: 80, layers: 2, variant: 'blade', ratio: 0.4 }, ['paperDark', 'goldHighlight'], 'Folding blade opened from a curved handle.', 'tool cut carry', 710],
    ['sewing-basket', 'Sewing Basket', 'composite', { width: 180, height: 130, layers: 3, detail: 5, variant: 'weave', ratio: 0.7 }, ['paperWarm', 'accentPrimary'], 'Woven basket holding thread, needle and cloth.', 'mend textile thread', 711],
    ['rocking-chair', 'Rocking Chair', 'linework', { width: 160, height: 200, detail: 7, variant: 'chair', ratio: 0.55 }, ['paperDark', 'paperWarm'], 'High-backed chair on curved rockers.', 'home rest furniture', 712],
    ['grandfather-clock', 'Grandfather Clock', 'stack', { width: 120, height: 260, layers: 4, detail: 4, variant: 'clock', ratio: 0.55 }, ['paperDark', 'goldHighlight'], 'Tall case clock with glazed pendulum door.', 'home time furniture', 713],
    ['wooden-crate', 'Wooden Crate', 'stack', { width: 160, height: 150, layers: 4, detail: 4, variant: 'crate', ratio: 0.8 }, ['paperWarm', 'paperDark'], 'Slatted shipping crate with diagonal braces.', 'storage cargo box', 714],
    ['watering-can', 'Watering Can', 'composite', { width: 190, height: 140, layers: 2, detail: 3, variant: 'spout', ratio: 0.7 }, ['accentSecondary', 'goldHighlight'], 'Round can with a long rose-headed spout.', 'garden water plants', 715],
    ['alarm-clock', 'Alarm Clock', 'composite', { width: 170, height: 160, detail: 8, variant: 'clock', ratio: 0.68 }, ['goldHighlight', 'paperDark'], 'Twin bell alarm clock with a small carrying handle.', 'morning wake time', 716],
    ['hand-mirror', 'Hand Mirror', 'circle', { width: 130, height: 200, rings: 2, variant: 'mirror', ratio: 0.68 }, ['goldHighlight', 'paperBase'], 'Oval glass in a decorated frame with a handle.', 'reflect dressing vanity', 717],
    ['fireplace-bellows', 'Fireplace Bellows', 'composite', { width: 200, height: 110, detail: 4, variant: 'bellows', ratio: 0.6 }, ['paperDark', 'paperWarm'], 'Pleated leather bag between two wooden boards.', 'hearth fire air', 718],
    ['clothes-iron', 'Clothes Iron', 'composite', { width: 150, height: 120, layers: 2, variant: 'iron', ratio: 0.6 }, ['paperDark', 'goldHighlight'], 'Heavy flat-bottomed iron with a curved handle.', 'laundry press heat', 719],
  ],
  signage: [
    ['direction-sign', 'Direction Sign', 'rect', { width: 200, height: 110, detail: 3, variant: 'arrow', ratio: 0.55, tilt: -4 }, ['paperDark', 'goldHighlight'], 'Pointing fingerboard naming two destinations.', 'wayfinding arrow road', 801],
    ['railway-sign', 'Railway Sign', 'circle', { width: 130, height: 130, rings: 2, detail: 3, variant: 'crossing', ratio: 0.75 }, ['goldHighlight', 'inkPrimary'], 'Circular warning disc crossed by an X.', 'track warning crossing', 802],
    ['shop-awning-sign', 'Shop Awning Sign', 'stack', { width: 220, height: 110, layers: 4, detail: 8, variant: 'stripes', ratio: 0.55 }, ['accentPrimary', 'paperBase'], 'Striped canvas awning above a shop name board.', 'store front trade', 803],
    ['mile-marker', 'Mile Marker', 'polygon', { width: 100, height: 160, points: 5, detail: 2, variant: 'number', ratio: 0.6 }, ['paperBase', 'inkPrimary'], 'Small roadside stone inscribed with a distance.', 'road distance travel', 804],
    ['notice-board', 'Notice Board', 'rect', { width: 210, height: 170, detail: 6, variant: 'pins', ratio: 0.75 }, ['paperWarm', 'accentPrimary'], 'Cork board scattered with pinned notices.', 'community message pin', 805],
    ['road-signpost', 'Road Signpost', 'linework', { width: 180, height: 210, detail: 4, variant: 'post', ratio: 0.45 }, ['paperDark', 'paperBase'], 'Tall post carrying overlapping arrow boards.', 'crossroads direction rural', 806],
    ['theater-marquee', 'Theater Marquee', 'arch', { width: 250, height: 130, layers: 2, detail: 12, variant: 'bulbs', ratio: 0.5, glow: true }, ['accentPrimary', 'goldHighlight'], 'Projecting canopy trimmed with a row of bulbs.', 'show entrance night', 807],
    ['street-lamp-sign', 'Street Lamp Sign', 'composite', { width: 130, height: 230, layers: 3, detail: 3, variant: 'lamp', ratio: 0.5, glow: true }, ['paperDark', 'goldHighlight'], 'Lamp post with a hanging street name plate.', 'city light wayfinding', 808],
    ['warning-beacon', 'Warning Beacon', 'star', { width: 130, height: 160, points: 8, spikes: 8, innerRatio: 0.5, variant: 'rays', glow: true }, ['accentPrimary', 'goldHighlight'], 'Flashing hazard lamp throwing radiating rays.', 'alert danger signal', 809],
    ['postal-sign', 'Postal Sign', 'rect', { width: 140, height: 170, detail: 5, variant: 'frame', ratio: 0.7 }, ['accentPrimary', 'paperBase'], 'Hanging post-office plaque with an envelope emblem.', 'mail office road', 810],
    ['market-price-board', 'Market Price Board', 'rect', { width: 210, height: 160, detail: 12, variant: 'ruled', ratio: 0.7 }, ['paperDark', 'goldHighlight'], 'Chalked price list in a framed market board.', 'prices goods stall', 811],
    ['boundary-plaque', 'Boundary Plaque', 'polygon', { width: 130, height: 150, points: 6, detail: 3, variant: 'crest', ratio: 0.65 }, ['paperWarm', 'paperDark'], 'Hexagonal enamel plaque marking a boundary.', 'territory limit mark', 812],
  ],
  abstract: [
    ['radiating-burst', 'Radiating Burst', 'star', { width: 190, height: 190, points: 12, spikes: 16, innerRatio: 0.45, variant: 'rays', glow: true }, ['goldHighlight', 'accentPrimary'], 'Alternating long and short rays around a bright core.', 'effect energy rays', 901],
    ['concentric-rings', 'Concentric Rings', 'circle', { width: 200, height: 200, rings: 6, detail: 6, variant: 'ripple', ratio: 0.8 }, ['accentSecondary', 'paperBase'], 'Evenly spaced cut rings around a hollow centre.', 'effect rings ripple', 902],
    ['dotted-wave', 'Dotted Wave', 'linework', { width: 260, height: 120, detail: 18, variant: 'dots', ratio: 0.45 }, ['water', 'paperBase'], 'Sine of punched dots rising and falling.', 'effect dots wave', 903],
    ['halftone-gradient', 'Halftone Gradient', 'circle', { width: 200, height: 200, detail: 28, variant: 'halftone', ratio: 0.85 }, ['inkPrimary', 'paperBase'], 'Field of dots growing denser toward one edge.', 'effect print texture', 904],
    ['paper-spiral', 'Paper Spiral', 'path', { width: 190, height: 190, detail: 24, variant: 'spiral', ratio: 0.5 }, ['accentPrimary', 'goldHighlight'], 'Continuous strip coiled inward in flat paper layers.', 'effect curl coil', 905],
    ['fold-crease', 'Fold Crease', 'linework', { width: 220, height: 160, detail: 8, folds: 3, variant: 'crease', ratio: 0.6 }, ['paperBase', 'paperDark'], 'Interlocking scored lines suggesting folded card.', 'effect paper fold', 906],
    ['spark-shower', 'Spark Shower', 'star', { width: 180, height: 200, points: 10, spikes: 14, innerRatio: 0.25, variant: 'sparks', glow: true }, ['goldHighlight', 'accentPrimary'], 'Scattered four-point sparks falling from a source.', 'effect glitter magic', 907],
    ['speed-lines', 'Speed Lines', 'linework', { width: 280, height: 130, detail: 16, variant: 'speed', ratio: 0.4 }, ['inkPrimary', 'paperBase'], 'Parallel tapered strokes converging on a vanishing point.', 'effect motion fast', 908],
    ['crosshatch-shadow', 'Crosshatch Shadow', 'linework', { width: 200, height: 170, detail: 20, variant: 'hatch', ratio: 0.65 }, ['inkSecondary', 'paperBase'], 'Diagonal ink hatching building a soft shadow.', 'effect shade texture', 909],
    ['starburst', 'Starburst', 'star', { width: 210, height: 210, points: 8, spikes: 12, innerRatio: 0.32, variant: 'burst', glow: true }, ['goldHighlight', 'paperBase'], 'Sharp irregular star with a nested inner point.', 'effect flash impact', 910],
    ['ripple-rings', 'Ripple Rings', 'linework', { width: 220, height: 150, detail: 5, rings: 5, variant: 'ripple', ratio: 0.5 }, ['water', 'paperBase'], 'Broken elliptical rings widening from a point.', 'effect wave water', 911],
    ['ascending-arrows', 'Ascending Arrows', 'polygon', { width: 180, height: 230, points: 6, layers: 4, detail: 4, variant: 'arrow', ratio: 0.5 }, ['accentSecondary', 'goldHighlight'], 'Chevrons stacked upward like rising progress.', 'effect growth up', 912],
    ['torn-edge-strip', 'Torn Edge Strip', 'rect', { width: 250, height: 110, detail: 16, variant: 'tear', ratio: 0.45 }, ['paperWarm', 'paperBase'], 'Long paper band with an irregular torn lower edge.', 'effect torn rough', 913],
    ['mosaic-tiles', 'Mosaic Tiles', 'stack', { width: 220, height: 200, layers: 6, detail: 12, variant: 'tiles', ratio: 0.85 }, ['accentPrimary', 'goldHighlight'], 'Offset grid of small coloured cut tiles.', 'effect pattern tiles', 914],
  ],
};

export function buildPaperObjectCatalog(): PaperObjectDefinition[] {
  return PAPER_OBJECT_CATEGORIES.flatMap((category) =>
    rowsByCategory[category].map(
      ([id, name, shape, params, [primaryColorKey, accentColorKey], description, tags, seed]) => ({
        id,
        name,
        category,
        tags: Array.from(
          new Set([category, shape, ...tags.split(/\s+/).filter(Boolean), ...name.toLowerCase().split('-')]),
        ),
        shape,
        params,
        primaryColorKey,
        accentColorKey,
        description,
        seed,
      }),
    ),
  );
}

/** All renderer-ready paper objects, grouped by category in declaration order. */
export const PAPER_OBJECT_CATALOG: PaperObjectDefinition[] = buildPaperObjectCatalog();
