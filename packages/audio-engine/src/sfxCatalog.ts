import fs from 'node:fs';
import path from 'node:path';

/**
 * Reusable, fully procedural sound-effect catalog.
 *
 * Every entry is described by a small synthesis recipe ("family") plus a bag of
 * numeric / string / boolean parameters. No external audio assets are used and
 * rendering is deterministic: the same id always produces byte-identical PCM.
 */

export type SfxFamily =
  | 'noise-burst'
  | 'tonal-sweep'
  | 'click-train'
  | 'rustle'
  | 'impact'
  | 'whoosh'
  | 'footsteps'
  | 'drone'
  | 'spark'
  | 'bell'
  | 'morse'
  | 'filtered-noise';

export type SfxCategory =
  | 'paper'
  | 'mechanical'
  | 'impact'
  | 'whoosh-movement'
  | 'footsteps'
  | 'historical-machines'
  | 'electric-signal'
  | 'ambient-weather'
  | 'bells-music'
  | 'animal-nature'
  | 'ui-interface';

export type SfxParams = Record<string, number | string | boolean>;

export interface SfxDefinition {
  id: string;
  name: string;
  category: SfxCategory;
  family: SfxFamily;
  params: SfxParams;
  tags: string[];
  license: 'procedural-CC0-equivalent';
}

/** Compact tuple form keeps the data table readable without sacrificing typing. */
type SfxRow = [string, string, SfxCategory, SfxFamily, SfxParams, string[]];

const ROWS: SfxRow[] = [
  // ------------------------------- paper (17) -------------------------------
  ['paper-page-turn', 'Paper Page Turn', 'paper', 'rustle', { density: 0.62, brightness: 0.55, decay: 0.22, duration: 0.55 }, ['paper', 'page', 'flip']],
  ['paper-crumple', 'Paper Crumple', 'paper', 'rustle', { density: 0.9, brightness: 0.72, decay: 0.45, duration: 0.9 }, ['paper', 'crumple', 'wrinkle']],
  ['paper-tear-slow', 'Slow Paper Tear', 'paper', 'rustle', { density: 0.4, brightness: 0.66, decay: 0.6, duration: 1.1 }, ['paper', 'tear', 'slow']],
  ['paper-tear-quick', 'Quick Paper Tear', 'paper', 'noise-burst', { frequency: 1400, brightness: 0.82, decay: 0.11, duration: 0.35 }, ['paper', 'tear', 'rip']],
  ['paper-tear', 'Paper Tear', 'paper', 'noise-burst', { frequency: 1200, brightness: 0.74, decay: 0.16, duration: 0.5 }, ['paper', 'tear', 'foley']],
  ['paper-fold', 'Paper Fold', 'paper', 'noise-burst', { frequency: 320, brightness: 0.4, decay: 0.13, duration: 0.4 }, ['paper', 'fold', 'crease']],
  ['paper-unfold', 'Paper Unfold', 'paper', 'rustle', { density: 0.5, brightness: 0.48, decay: 0.3, duration: 0.7 }, ['paper', 'unfold', 'open']],
  ['paper-rustle', 'Paper Rustle', 'paper', 'rustle', { density: 0.7, brightness: 0.58, decay: 0.3, duration: 0.75 }, ['paper', 'rustle', 'foley']],
  ['paper-flutter', 'Paper Flutter', 'paper', 'whoosh', { brightness: 0.6, decay: 0.4, duration: 0.8 }, ['paper', 'flutter', 'air']],
  ['paper-slide', 'Paper Slide', 'paper', 'filtered-noise', { frequency: 900, brightness: 0.35, decay: 0.4, duration: 0.65 }, ['paper', 'slide', 'surface']],
  ['paper-shuffle', 'Paper Shuffle', 'paper', 'click-train', { rate: 16, count: 11, pitch: 2100, brightness: 0.6, decay: 0.012, duration: 0.8 }, ['paper', 'shuffle', 'stack']],
  ['cardboard-rip', 'Cardboard Rip', 'paper', 'noise-burst', { frequency: 620, brightness: 0.5, decay: 0.24, duration: 0.6 }, ['cardboard', 'rip', 'tear']],
  ['paper-stack-drop', 'Paper Stack Drop', 'paper', 'impact', { frequency: 140, brightness: 0.35, decay: 0.12, duration: 0.4 }, ['paper', 'stack', 'drop']],
  ['parchment-unroll', 'Parchment Unroll', 'paper', 'filtered-noise', { frequency: 520, brightness: 0.4, decay: 0.55, duration: 1.1 }, ['parchment', 'scroll', 'unroll']],
  ['quill-scratch', 'Quill Scratch', 'paper', 'rustle', { density: 0.55, brightness: 0.8, decay: 0.35, duration: 0.7 }, ['quill', 'ink', 'write']],
  ['quill-write', 'Quill Writing', 'paper', 'rustle', { density: 0.48, brightness: 0.64, decay: 0.4, duration: 0.85 }, ['quill', 'writing', 'script']],
  ['pencil-sketch', 'Pencil Sketch', 'paper', 'rustle', { density: 0.34, brightness: 0.52, decay: 0.5, duration: 0.9 }, ['pencil', 'sketch', 'graphite']],

  // ---------------------------- mechanical (23) -----------------------------
  ['gears-meshing', 'Gears Meshing', 'mechanical', 'click-train', { rate: 22, count: 22, pitch: 1180, brightness: 0.5, decay: 0.018, duration: 1.0 }, ['gears', 'teeth', 'machine']],
  ['gear-turn', 'Gear Turn', 'mechanical', 'click-train', { rate: 9, count: 9, pitch: 260, brightness: 0.42, decay: 0.03, duration: 1.0 }, ['gear', 'turn', 'ratchet']],
  ['clock-tick', 'Clock Tick', 'mechanical', 'click-train', { rate: 4.2, count: 5, pitch: 1650, brightness: 0.45, decay: 0.014, duration: 1.0 }, ['clock', 'tick', 'time']],
  ['clock-tock', 'Clock Tock', 'mechanical', 'click-train', { rate: 4.2, count: 5, pitch: 820, brightness: 0.35, decay: 0.022, duration: 1.0 }, ['clock', 'tock', 'time']],
  ['typewriter-key', 'Typewriter Key', 'mechanical', 'impact', { frequency: 280, brightness: 0.68, decay: 0.035, duration: 0.25 }, ['typewriter', 'key', 'strike']],
  ['typewriter-return', 'Typewriter Carriage Return', 'mechanical', 'click-train', { rate: 30, count: 18, pitch: 1950, brightness: 0.72, decay: 0.01, duration: 0.75 }, ['typewriter', 'return', 'bell']],
  ['camera-shutter', 'Camera Shutter', 'mechanical', 'click-train', { rate: 38, count: 5, pitch: 2400, brightness: 0.8, decay: 0.009, duration: 0.3 }, ['camera', 'shutter', 'photo']],
  ['mechanical-click', 'Mechanical Click', 'mechanical', 'click-train', { rate: 12, count: 6, pitch: 1400, brightness: 0.55, decay: 0.012, duration: 0.6 }, ['click', 'switch', 'mechanism']],
  ['lever-pull', 'Lever Pull', 'mechanical', 'whoosh', { brightness: 0.32, decay: 0.24, duration: 0.6 }, ['lever', 'pull', 'machine']],
  ['spring-coil', 'Spring Coil', 'mechanical', 'tonal-sweep', { startFreq: 180, endFreq: 640, brightness: 0.3, decay: 0.3, duration: 0.55 }, ['spring', 'coil', 'twang']],
  ['ratchet-turn', 'Ratchet Turn', 'mechanical', 'click-train', { rate: 26, count: 20, pitch: 900, brightness: 0.6, decay: 0.01, duration: 0.85 }, ['ratchet', 'click', 'wheel']],
  ['piston-thump', 'Piston Thump', 'mechanical', 'impact', { frequency: 85, brightness: 0.25, decay: 0.16, duration: 0.45 }, ['piston', 'engine', 'thump']],
  ['metal-hinge', 'Metal Hinge', 'mechanical', 'noise-burst', { frequency: 1500, brightness: 0.7, decay: 0.18, duration: 0.5 }, ['hinge', 'metal', 'squeak']],
  ['wrench-turn', 'Wrench Turn', 'mechanical', 'click-train', { rate: 7, count: 7, pitch: 620, brightness: 0.4, decay: 0.035, duration: 0.95 }, ['wrench', 'bolt', 'tool']],
  ['switch-toggle', 'Switch Toggle', 'mechanical', 'click-train', { rate: 20, count: 2, pitch: 2200, brightness: 0.75, decay: 0.008, duration: 0.22 }, ['switch', 'toggle', 'click']],
  ['door-latch', 'Door Latch', 'mechanical', 'impact', { frequency: 420, brightness: 0.62, decay: 0.045, duration: 0.3 }, ['door', 'latch', 'lock']],
  ['wooden-door-creak', 'Wooden Door Creak', 'mechanical', 'tonal-sweep', { startFreq: 180, endFreq: 270, brightness: 0.28, decay: 0.5, duration: 1.1 }, ['door', 'creak', 'wood']],
  ['pulley-creak', 'Pulley Creak', 'mechanical', 'tonal-sweep', { startFreq: 240, endFreq: 340, brightness: 0.3, decay: 0.4, duration: 0.85 }, ['pulley', 'creak', 'rope']],
  ['escapement', 'Clock Escapement', 'mechanical', 'click-train', { rate: 18, count: 16, pitch: 3000, brightness: 0.85, decay: 0.006, duration: 0.9 }, ['escapement', 'clock', 'tick']],
  ['printing-press', 'Printing Press', 'mechanical', 'impact', { frequency: 95, brightness: 0.4, decay: 0.22, duration: 0.7 }, ['press', 'print', 'thud']],
  ['metal-scrape', 'Metal Scrape', 'mechanical', 'filtered-noise', { frequency: 1800, brightness: 0.8, decay: 0.4, duration: 0.8 }, ['metal', 'scrape', 'friction']],
  ['door-open', 'Door Open', 'mechanical', 'whoosh', { brightness: 0.3, decay: 0.35, duration: 0.9 }, ['door', 'open', 'hinge']],
  ['spring-snap', 'Spring Snap', 'mechanical', 'tonal-sweep', { startFreq: 720, endFreq: 130, brightness: 0.45, decay: 0.18, duration: 0.4 }, ['spring', 'snap', 'release']],

  // ------------------------------- impact (15) ------------------------------
  ['coin-drop', 'Coin Drop', 'impact', 'bell', { frequency: 2100, brightness: 0.7, decay: 0.35, duration: 0.7 }, ['coin', 'drop', 'metal']],
  ['glass-clink', 'Glass Clink', 'impact', 'bell', { frequency: 2650, brightness: 0.85, decay: 0.28, duration: 0.6 }, ['glass', 'clink', 'ceramic']],
  ['wood-knock', 'Wood Knock', 'impact', 'impact', { frequency: 190, brightness: 0.35, decay: 0.09, duration: 0.35 }, ['wood', 'knock', 'tap']],
  ['metal-clang', 'Metal Clang', 'impact', 'bell', { frequency: 720, brightness: 0.9, decay: 0.55, duration: 0.9 }, ['metal', 'clang', 'resonance']],
  ['book-thud', 'Book Thud', 'impact', 'impact', { frequency: 110, brightness: 0.28, decay: 0.1, duration: 0.35 }, ['book', 'thud', 'drop']],
  ['hammer-strike', 'Hammer Strike', 'impact', 'impact', { frequency: 130, brightness: 0.55, decay: 0.08, duration: 0.4 }, ['hammer', 'strike', 'hit']],
  ['stone-drop', 'Stone Drop', 'impact', 'impact', { frequency: 90, brightness: 0.3, decay: 0.14, duration: 0.45 }, ['stone', 'drop', 'heavy']],
  ['paperweight-set', 'Paperweight Set', 'impact', 'impact', { frequency: 150, brightness: 0.25, decay: 0.11, duration: 0.4 }, ['paperweight', 'set', 'desk']],
  ['drawer-close', 'Drawer Close', 'impact', 'impact', { frequency: 160, brightness: 0.38, decay: 0.13, duration: 0.45 }, ['drawer', 'close', 'wood']],
  ['cup-clink', 'Cup Clink', 'impact', 'bell', { frequency: 1850, brightness: 0.65, decay: 0.24, duration: 0.5 }, ['cup', 'clink', 'ceramic']],
  ['floor-thump', 'Floor Thump', 'impact', 'impact', { frequency: 70, brightness: 0.2, decay: 0.18, duration: 0.5 }, ['floor', 'thump', 'body']],
  ['object-place', 'Object Place', 'impact', 'impact', { frequency: 180, brightness: 0.42, decay: 0.1, duration: 0.35 }, ['object', 'place', 'set-down']],
  ['impact', 'Generic Impact', 'impact', 'impact', { frequency: 120, brightness: 0.5, decay: 0.15, duration: 0.45 }, ['impact', 'hit', 'foley']],
  ['cork-pop', 'Cork Pop', 'impact', 'noise-burst', { frequency: 480, brightness: 0.6, decay: 0.03, duration: 0.2 }, ['cork', 'pop', 'bottle']],
  ['metal-drop', 'Metal Drop', 'impact', 'bell', { frequency: 980, brightness: 0.8, decay: 0.42, duration: 0.75 }, ['metal', 'drop', 'ring']],

  // -------------------------- whoosh / movement (13) ------------------------
  ['whoosh', 'Whoosh', 'whoosh-movement', 'whoosh', { brightness: 0.55, decay: 0.35, duration: 0.7 }, ['whoosh', 'swish', 'air']],
  ['sword-swish', 'Sword Swish', 'whoosh-movement', 'whoosh', { brightness: 0.85, decay: 0.16, duration: 0.45 }, ['sword', 'swish', 'blade']],
  ['fabric-sweep', 'Fabric Sweep', 'whoosh-movement', 'whoosh', { brightness: 0.3, decay: 0.4, duration: 0.8 }, ['fabric', 'cloth', 'sweep']],
  ['curtain-draw', 'Curtain Draw', 'whoosh-movement', 'whoosh', { brightness: 0.42, decay: 0.5, duration: 1.0 }, ['curtain', 'draw', 'theatre']],
  ['air-rush', 'Air Rush', 'whoosh-movement', 'whoosh', { brightness: 0.72, decay: 0.28, duration: 0.6 }, ['air', 'rush', 'vent']],
  ['page-flyby', 'Page Flyby', 'whoosh-movement', 'whoosh', { brightness: 0.65, decay: 0.2, duration: 0.5 }, ['page', 'flyby', 'paper']],
  ['arm-swing', 'Arm Swing', 'whoosh-movement', 'whoosh', { brightness: 0.38, decay: 0.25, duration: 0.55 }, ['arm', 'swing', 'body']],
  ['swoop', 'Swoop', 'whoosh-movement', 'whoosh', { brightness: 0.5, decay: 0.3, duration: 0.75 }, ['swoop', 'motion', 'air']],
  ['paper-airplane', 'Paper Airplane', 'whoosh-movement', 'whoosh', { brightness: 0.58, decay: 0.55, duration: 1.0 }, ['paper', 'airplane', 'glide']],
  ['fan-pass', 'Fan Pass', 'whoosh-movement', 'whoosh', { brightness: 0.45, decay: 0.3, duration: 0.65 }, ['fan', 'pass', 'air']],
  ['rush-past', 'Rush Past', 'whoosh-movement', 'whoosh', { brightness: 0.8, decay: 0.22, duration: 0.6 }, ['rush', 'past', 'motion']],
  ['cloth-flip', 'Cloth Flip', 'whoosh-movement', 'whoosh', { brightness: 0.5, decay: 0.18, duration: 0.4 }, ['cloth', 'flip', 'fabric']],
  ['dust-devil', 'Dust Devil', 'whoosh-movement', 'filtered-noise', { frequency: 380, brightness: 0.3, decay: 0.6, duration: 1.2 }, ['dust', 'wind', 'swirl']],

  // ------------------------------ footsteps (12) ----------------------------
  ['boot-steps-gravel', 'Boot Steps on Gravel', 'footsteps', 'footsteps', { rate: 2.2, count: 5, pitch: 105, brightness: 0.8, decay: 0.055, duration: 1.2 }, ['boots', 'gravel', 'walking']],
  ['footsteps', 'Footsteps', 'footsteps', 'footsteps', { rate: 2.4, count: 5, pitch: 115, brightness: 0.4, decay: 0.05, duration: 1.1 }, ['steps', 'walking', 'foley']],
  ['soft-steps-carpet', 'Soft Steps on Carpet', 'footsteps', 'footsteps', { rate: 2.0, count: 5, pitch: 90, brightness: 0.15, decay: 0.07, duration: 1.3 }, ['carpet', 'soft', 'steps']],
  ['heel-clicks-hardwood', 'Heel Clicks on Hardwood', 'footsteps', 'footsteps', { rate: 2.6, count: 6, pitch: 320, brightness: 0.7, decay: 0.035, duration: 1.2 }, ['heels', 'hardwood', 'click']],
  ['running-steps', 'Running Steps', 'footsteps', 'footsteps', { rate: 4.6, count: 10, pitch: 130, brightness: 0.55, decay: 0.04, duration: 1.2 }, ['running', 'steps', 'fast']],
  ['walking-steps', 'Walking Steps', 'footsteps', 'footsteps', { rate: 1.9, count: 4, pitch: 100, brightness: 0.35, decay: 0.06, duration: 1.2 }, ['walking', 'steps', 'slow']],
  ['snow-crunch-steps', 'Snow Crunch Steps', 'footsteps', 'footsteps', { rate: 2.1, count: 5, pitch: 85, brightness: 0.85, decay: 0.05, duration: 1.2 }, ['snow', 'crunch', 'steps']],
  ['wooden-floor-steps', 'Wooden Floor Steps', 'footsteps', 'footsteps', { rate: 2.3, count: 5, pitch: 150, brightness: 0.4, decay: 0.05, duration: 1.1 }, ['wood', 'floor', 'steps']],
  ['muddy-steps', 'Muddy Steps', 'footsteps', 'footsteps', { rate: 1.8, count: 4, pitch: 75, brightness: 0.2, decay: 0.09, duration: 1.3 }, ['mud', 'steps', 'squelch']],
  ['tiptoe-steps', 'Tiptoe Steps', 'footsteps', 'footsteps', { rate: 3.0, count: 7, pitch: 180, brightness: 0.18, decay: 0.03, duration: 1.2 }, ['tiptoe', 'quiet', 'steps']],
  ['metal-stairs', 'Metal Stairs', 'footsteps', 'footsteps', { rate: 2.5, count: 6, pitch: 380, brightness: 0.78, decay: 0.04, duration: 1.2 }, ['metal', 'stairs', 'clang']],
  ['marching-steps', 'Marching Steps', 'footsteps', 'footsteps', { rate: 2.0, count: 6, pitch: 110, brightness: 0.5, decay: 0.06, duration: 1.5 }, ['marching', 'boots', 'parade']],

  // ------------------------ historical machines (15) ------------------------
  ['steam-hiss', 'Steam Hiss', 'historical-machines', 'filtered-noise', { frequency: 2600, brightness: 0.55, decay: 0.5, duration: 1.1 }, ['steam', 'hiss', 'valve']],
  ['train-whistle', 'Train Whistle', 'historical-machines', 'tonal-sweep', { startFreq: 620, endFreq: 780, brightness: 0.45, decay: 0.7, duration: 1.2 }, ['train', 'whistle', 'steam']],
  ['telegraph-morse-a', 'Telegraph Morse A', 'historical-machines', 'morse', { pattern: '.-', pitch: 640, unit: 0.07, duration: 0.85 }, ['telegraph', 'morse', 'code']],
  ['telegraph-tick', 'Telegraph Tick', 'historical-machines', 'click-train', { rate: 8, count: 8, pitch: 1650, brightness: 0.5, decay: 0.012, duration: 1.0 }, ['telegraph', 'tick', 'key']],
  ['locomotive-chug', 'Locomotive Chug', 'historical-machines', 'impact', { frequency: 78, brightness: 0.35, decay: 0.12, duration: 1.1 }, ['locomotive', 'chug', 'engine']],
  ['mill-wheel', 'Mill Wheel', 'historical-machines', 'click-train', { rate: 12, count: 12, pitch: 340, brightness: 0.35, decay: 0.04, duration: 1.1 }, ['mill', 'wheel', 'water']],
  ['sewing-machine', 'Sewing Machine', 'historical-machines', 'click-train', { rate: 26, count: 24, pitch: 1250, brightness: 0.6, decay: 0.012, duration: 1.0 }, ['sewing', 'machine', 'needle']],
  ['gramophone-crackle', 'Gramophone Crackle', 'historical-machines', 'spark', { density: 0.45, brightness: 0.7, decay: 0.005, duration: 1.0 }, ['gramophone', 'vinyl', 'crackle']],
  ['wind-up-mechanism', 'Wind-up Mechanism', 'historical-machines', 'click-train', { rate: 34, count: 30, pitch: 1450, brightness: 0.62, decay: 0.009, duration: 1.0 }, ['wind-up', 'spring', 'clockwork']],
  ['bellows-pump', 'Bellows Pump', 'historical-machines', 'whoosh', { brightness: 0.35, decay: 0.32, duration: 0.85 }, ['bellows', 'pump', 'air']],
  ['windmill-turn', 'Windmill Turn', 'historical-machines', 'rustle', { density: 0.45, brightness: 0.4, decay: 0.5, duration: 1.2 }, ['windmill', 'blades', 'wind']],
  ['water-wheel', 'Water Wheel', 'historical-machines', 'filtered-noise', { frequency: 440, brightness: 0.42, decay: 0.6, duration: 1.2 }, ['water', 'wheel', 'stream']],
  ['typewriter-carriage', 'Typewriter Carriage', 'historical-machines', 'click-train', { rate: 28, count: 20, pitch: 1750, brightness: 0.7, decay: 0.011, duration: 0.85 }, ['typewriter', 'carriage', 'return']],
  ['steam-valve', 'Steam Valve', 'historical-machines', 'filtered-noise', { frequency: 3200, brightness: 0.75, decay: 0.45, duration: 1.0 }, ['steam', 'valve', 'release']],
  ['hand-crank', 'Hand Crank', 'historical-machines', 'click-train', { rate: 14, count: 14, pitch: 480, brightness: 0.42, decay: 0.028, duration: 1.1 }, ['crank', 'handle', 'machine']],

  // ---------------------------- electric / signal (12) ----------------------
  ['spark-gap', 'Spark Gap', 'electric-signal', 'spark', { density: 0.85, brightness: 0.95, decay: 0.004, duration: 0.6 }, ['spark', 'gap', 'electric']],
  ['electric-spark', 'Electric Spark', 'electric-signal', 'spark', { density: 0.7, brightness: 0.9, decay: 0.006, duration: 0.55 }, ['electric', 'spark', 'zap']],
  ['electrical-buzz', 'Electrical Buzz', 'electric-signal', 'drone', { frequency: 120, brightness: 0.55, depth: 0.2, decay: 0.5, duration: 0.9 }, ['buzz', 'electric', 'hum']],
  ['radio-static', 'Radio Static', 'electric-signal', 'filtered-noise', { frequency: 2400, brightness: 0.5, decay: 0.6, duration: 1.0 }, ['radio', 'static', 'noise']],
  ['capacitor-discharge', 'Capacitor Discharge', 'electric-signal', 'noise-burst', { frequency: 3000, brightness: 0.95, decay: 0.045, duration: 0.3 }, ['capacitor', 'discharge', 'zap']],
  ['transformer-hum', 'Transformer Hum', 'electric-signal', 'drone', { frequency: 60, brightness: 0.3, depth: 0.12, decay: 0.7, duration: 1.0 }, ['transformer', 'hum', 'mains']],
  ['current-surge', 'Current Surge', 'electric-signal', 'tonal-sweep', { startFreq: 180, endFreq: 1600, brightness: 0.65, decay: 0.3, duration: 0.6 }, ['current', 'surge', 'rise']],
  ['relay-click', 'Relay Click', 'electric-signal', 'click-train', { rate: 14, count: 4, pitch: 1900, brightness: 0.7, decay: 0.008, duration: 0.4 }, ['relay', 'click', 'switch']],
  ['neon-flicker', 'Neon Flicker', 'electric-signal', 'spark', { density: 0.55, brightness: 0.85, decay: 0.008, duration: 0.8 }, ['neon', 'flicker', 'buzz']],
  ['signal-beep', 'Signal Beep', 'electric-signal', 'tonal-sweep', { startFreq: 880, endFreq: 880, brightness: 0.2, decay: 0.35, duration: 0.4 }, ['beep', 'signal', 'tone']],
  ['voltage-crackle', 'Voltage Crackle', 'electric-signal', 'spark', { density: 0.95, brightness: 1.0, decay: 0.003, duration: 0.7 }, ['voltage', 'crackle', 'arc']],
  ['static-discharge', 'Static Discharge', 'electric-signal', 'noise-burst', { frequency: 2200, brightness: 0.9, decay: 0.02, duration: 0.25 }, ['static', 'discharge', 'shock']],

  // --------------------------- ambient / weather (14) -----------------------
  ['rain-light', 'Light Rain', 'ambient-weather', 'filtered-noise', { frequency: 3400, brightness: 0.45, decay: 0.8, duration: 1.2 }, ['rain', 'light', 'weather']],
  ['rain-heavy', 'Heavy Rain', 'ambient-weather', 'filtered-noise', { frequency: 1800, brightness: 0.65, decay: 0.8, duration: 1.2 }, ['rain', 'heavy', 'storm']],
  ['wind-through-valley', 'Wind Through Valley', 'ambient-weather', 'whoosh', { brightness: 0.35, decay: 0.9, duration: 1.4 }, ['wind', 'valley', 'air']],
  ['wind-gust', 'Wind Gust', 'ambient-weather', 'whoosh', { brightness: 0.55, decay: 0.35, duration: 0.9 }, ['wind', 'gust', 'weather']],
  ['thunder-rumble', 'Thunder Rumble', 'ambient-weather', 'drone', { frequency: 48, brightness: 0.35, depth: 0.4, decay: 0.9, duration: 1.5 }, ['thunder', 'rumble', 'storm']],
  ['fire-crackle', 'Fire Crackle', 'ambient-weather', 'spark', { density: 0.6, brightness: 0.6, decay: 0.007, duration: 1.1 }, ['fire', 'crackle', 'hearth']],
  ['ocean-waves', 'Ocean Waves', 'ambient-weather', 'filtered-noise', { frequency: 620, brightness: 0.4, decay: 0.9, duration: 1.5 }, ['ocean', 'waves', 'sea']],
  ['stream-babble', 'Stream Babble', 'ambient-weather', 'filtered-noise', { frequency: 1500, brightness: 0.55, decay: 0.7, duration: 1.2 }, ['stream', 'water', 'brook']],
  ['ambient-room', 'Ambient Room', 'ambient-weather', 'drone', { frequency: 85, brightness: 0.25, depth: 0.15, decay: 0.8, duration: 1.2 }, ['room', 'ambience', 'tone']],
  ['forest-ambience', 'Forest Ambience', 'ambient-weather', 'filtered-noise', { frequency: 800, brightness: 0.4, decay: 0.8, duration: 1.4 }, ['forest', 'ambience', 'leaves']],
  ['snowfall', 'Snowfall', 'ambient-weather', 'rustle', { density: 0.2, brightness: 0.35, decay: 0.7, duration: 1.3 }, ['snow', 'quiet', 'weather']],
  ['cave-drip', 'Cave Drip', 'ambient-weather', 'noise-burst', { frequency: 900, brightness: 0.7, decay: 0.03, duration: 0.5 }, ['cave', 'drip', 'water']],
  ['distant-thunder', 'Distant Thunder', 'ambient-weather', 'impact', { frequency: 55, brightness: 0.15, decay: 0.5, duration: 1.4 }, ['thunder', 'distant', 'storm']],
  ['bamboo-wind', 'Bamboo Wind', 'ambient-weather', 'whoosh', { brightness: 0.42, decay: 0.7, duration: 1.3 }, ['bamboo', 'wind', 'nature']],

  // ------------------------------ bells / music (12) ------------------------
  ['church-bell', 'Church Bell', 'bells-music', 'bell', { frequency: 220, brightness: 0.55, decay: 1.2, duration: 1.6 }, ['church', 'bell', 'toll']],
  ['small-bell', 'Small Bell', 'bells-music', 'bell', { frequency: 1320, brightness: 0.75, decay: 0.5, duration: 0.8 }, ['bell', 'small', 'ring']],
  ['dinner-bell', 'Dinner Bell', 'bells-music', 'bell', { frequency: 880, brightness: 0.65, decay: 0.6, duration: 0.9 }, ['dinner', 'bell', 'ring']],
  ['cowbell', 'Cowbell', 'bells-music', 'bell', { frequency: 540, brightness: 0.85, decay: 0.4, duration: 0.7 }, ['cowbell', 'metal', 'farm']],
  ['sleigh-bells', 'Sleigh Bells', 'bells-music', 'bell', { frequency: 2600, brightness: 0.9, decay: 0.25, duration: 0.8 }, ['sleigh', 'bells', 'jingle']],
  ['tuning-fork', 'Tuning Fork', 'bells-music', 'bell', { frequency: 440, brightness: 0.12, decay: 0.9, duration: 1.2 }, ['tuning', 'fork', 'pure']],
  ['xylophone-note', 'Xylophone Note', 'bells-music', 'bell', { frequency: 1046, brightness: 0.7, decay: 0.3, duration: 0.6 }, ['xylophone', 'note', 'mallet']],
  ['harp-pluck', 'Harp Pluck', 'bells-music', 'bell', { frequency: 392, brightness: 0.5, decay: 0.55, duration: 0.9 }, ['harp', 'pluck', 'string']],
  ['music-box', 'Music Box', 'bells-music', 'bell', { frequency: 1568, brightness: 0.8, decay: 0.45, duration: 0.8 }, ['music', 'box', 'celesta']],
  ['gong', 'Gong', 'bells-music', 'bell', { frequency: 110, brightness: 0.6, decay: 1.4, duration: 1.8 }, ['gong', 'large', 'resonance']],
  ['chime', 'Wind Chime', 'bells-music', 'bell', { frequency: 1760, brightness: 0.75, decay: 0.65, duration: 1.0 }, ['chime', 'wind', 'bell']],
  ['bell-toll', 'Bell Toll', 'bells-music', 'bell', { frequency: 165, brightness: 0.4, decay: 1.1, duration: 1.5 }, ['bell', 'toll', 'funeral']],

  // ---------------------------- animal / nature (12) ------------------------
  ['bird-chirp', 'Bird Chirp', 'animal-nature', 'tonal-sweep', { startFreq: 2400, endFreq: 3600, brightness: 0.55, decay: 0.06, duration: 0.4 }, ['bird', 'chirp', 'nature']],
  ['bird-call', 'Bird Call', 'animal-nature', 'tonal-sweep', { startFreq: 1200, endFreq: 1750, brightness: 0.4, decay: 0.18, duration: 0.7 }, ['bird', 'call', 'song']],
  ['cricket-chirp', 'Cricket Chirp', 'animal-nature', 'click-train', { rate: 30, count: 22, pitch: 4200, brightness: 0.9, decay: 0.008, duration: 0.9 }, ['cricket', 'chirp', 'insect']],
  ['frog-croak', 'Frog Croak', 'animal-nature', 'drone', { frequency: 140, brightness: 0.6, depth: 0.6, decay: 0.15, duration: 0.6 }, ['frog', 'croak', 'amphibian']],
  ['dog-bark', 'Dog Bark', 'animal-nature', 'noise-burst', { frequency: 420, brightness: 0.65, decay: 0.07, duration: 0.35 }, ['dog', 'bark', 'animal']],
  ['cat-meow', 'Cat Meow', 'animal-nature', 'tonal-sweep', { startFreq: 480, endFreq: 720, brightness: 0.35, decay: 0.3, duration: 0.8 }, ['cat', 'meow', 'animal']],
  ['horse-hooves', 'Horse Hooves', 'animal-nature', 'footsteps', { rate: 3.2, count: 8, pitch: 95, brightness: 0.5, decay: 0.045, duration: 1.3 }, ['horse', 'hooves', 'gallop']],
  ['wings-flutter', 'Wings Flutter', 'animal-nature', 'rustle', { density: 0.75, brightness: 0.5, decay: 0.25, duration: 0.7 }, ['wings', 'flutter', 'bird']],
  ['insect-swarm', 'Insect Swarm', 'animal-nature', 'drone', { frequency: 240, brightness: 0.7, depth: 0.45, decay: 0.6, duration: 1.2 }, ['insect', 'swarm', 'buzz']],
  ['owl-hoot', 'Owl Hoot', 'animal-nature', 'tonal-sweep', { startFreq: 320, endFreq: 260, brightness: 0.25, decay: 0.3, duration: 0.9 }, ['owl', 'hoot', 'night']],
  ['cicada', 'Cicada', 'animal-nature', 'drone', { frequency: 3800, brightness: 0.75, depth: 0.5, decay: 0.8, duration: 1.2 }, ['cicada', 'insect', 'summer']],
  ['rustling-leaves', 'Rustling Leaves', 'animal-nature', 'rustle', { density: 0.6, brightness: 0.62, decay: 0.5, duration: 1.1 }, ['leaves', 'rustle', 'trees']],

  // ---------------------------- ui / interface (12) -------------------------
  ['ui-confirm', 'UI Confirm', 'ui-interface', 'tonal-sweep', { startFreq: 660, endFreq: 990, brightness: 0.25, decay: 0.2, duration: 0.35 }, ['ui', 'confirm', 'positive']],
  ['ui-cancel', 'UI Cancel', 'ui-interface', 'tonal-sweep', { startFreq: 520, endFreq: 300, brightness: 0.2, decay: 0.2, duration: 0.35 }, ['ui', 'cancel', 'negative']],
  ['ui-hover', 'UI Hover', 'ui-interface', 'click-train', { rate: 60, count: 1, pitch: 2600, brightness: 0.4, decay: 0.006, duration: 0.12 }, ['ui', 'hover', 'subtle']],
  ['ui-click', 'UI Click', 'ui-interface', 'click-train', { rate: 50, count: 2, pitch: 1800, brightness: 0.55, decay: 0.008, duration: 0.18 }, ['ui', 'click', 'press']],
  ['ui-error', 'UI Error', 'ui-interface', 'tonal-sweep', { startFreq: 300, endFreq: 190, brightness: 0.35, decay: 0.22, duration: 0.5 }, ['ui', 'error', 'warning']],
  ['ui-success', 'UI Success', 'ui-interface', 'bell', { frequency: 880, brightness: 0.5, decay: 0.35, duration: 0.6 }, ['ui', 'success', 'chime']],
  ['ui-notification', 'UI Notification', 'ui-interface', 'bell', { frequency: 1320, brightness: 0.55, decay: 0.3, duration: 0.55 }, ['ui', 'notification', 'alert']],
  ['ui-toggle', 'UI Toggle', 'ui-interface', 'click-train', { rate: 40, count: 2, pitch: 1100, brightness: 0.5, decay: 0.01, duration: 0.2 }, ['ui', 'toggle', 'switch']],
  ['ui-slide', 'UI Slide', 'ui-interface', 'whoosh', { brightness: 0.6, decay: 0.12, duration: 0.3 }, ['ui', 'slide', 'transition']],
  ['ui-typing', 'UI Typing', 'ui-interface', 'click-train', { rate: 18, count: 9, pitch: 1500, brightness: 0.5, decay: 0.007, duration: 0.6 }, ['ui', 'typing', 'keys']],
  ['ui-alert', 'UI Alert', 'ui-interface', 'morse', { pattern: '-.-', pitch: 780, unit: 0.06, duration: 0.75 }, ['ui', 'alert', 'morse']],
  ['ui-open', 'UI Open', 'ui-interface', 'noise-burst', { frequency: 900, brightness: 0.6, decay: 0.06, duration: 0.25 }, ['ui', 'open', 'reveal']],
];

export const SFX_CATALOG: SfxDefinition[] = ROWS.map(
  ([id, name, category, family, params, tags]) => ({
    id,
    name,
    category,
    family,
    params,
    tags,
    license: 'procedural-CC0-equivalent',
  }),
);

const BY_ID = new Map<string, SfxDefinition>(SFX_CATALOG.map((def) => [def.id, def]));

/** All catalog ids, in declaration order. */
export function sfxIdSet(): Set<string> {
  return new Set(BY_ID.keys());
}

/** Look up a single definition by id (undefined for unknown ids). */
export function getSfxDefinition(id: string): SfxDefinition | undefined {
  return BY_ID.get(id);
}

// ---------------------------------------------------------------------------
// Deterministic rendering
// ---------------------------------------------------------------------------

const SR = 44100;
const TWO_PI = Math.PI * 2;

function hashString(text: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function num(params: SfxParams, key: string, fallback: number): number {
  const value = params[key];
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function str(params: SfxParams, key: string, fallback: string): string {
  const value = params[key];
  return typeof value === 'string' ? value : fallback;
}

function int(params: SfxParams, key: string, fallback: number): number {
  return Math.max(1, Math.round(num(params, key, fallback)));
}

type Renderer = (out: Float32Array, params: SfxParams, rand: () => number) => void;

function renderNoiseBurst(out: Float32Array, p: SfxParams, rand: () => number): void {
  const decay = Math.max(0.01, num(p, 'decay', 0.12));
  const bright = Math.min(1, Math.max(0, num(p, 'brightness', 0.6)));
  const freq = num(p, 'frequency', 180);
  const lpAmount = 0.04 + 0.5 * (1 - bright);
  let lp = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const raw = rand() * 2 - 1;
    lp += lpAmount * (raw - lp);
    const hp = raw - lp * (0.4 + 0.3 * bright);
    const env = Math.exp(-t / decay) * Math.min(1, t / 0.0015);
    const thump = Math.sin(TWO_PI * freq * t) * 0.12;
    out[i] = (hp * 0.55 + lp * 0.45) * env + thump * env;
  }
}

function renderTonalSweep(out: Float32Array, p: SfxParams, rand: () => number): void {
  const base = num(p, 'frequency', 220);
  const f0 = Math.max(20, num(p, 'startFreq', base));
  const f1 = Math.max(20, num(p, 'endFreq', num(p, 'pitch', f0 * 1.5)));
  const bright = Math.min(1, Math.max(0, num(p, 'brightness', 0.35)));
  const dur = out.length / SR;
  const ratio = f1 / f0;
  let phase = 0;
  for (let i = 0; i < out.length; i++) {
    const u = i / out.length;
    const f = f0 * Math.pow(ratio, u);
    phase += (TWO_PI * f) / SR;
    const env = Math.pow(Math.sin(Math.PI * Math.min(1, u)), 0.7);
    const partials = Math.sin(phase) + Math.sin(2 * phase) * 0.22 * bright;
    out[i] = (partials + (rand() * 2 - 1) * 0.06 * bright) * env * 0.6;
  }
}

function renderClickTrain(out: Float32Array, p: SfxParams, rand: () => number): void {
  const count = Math.min(64, int(p, 'count', 6));
  const rate = Math.max(0.5, num(p, 'rate', 8));
  const pitch = Math.max(40, num(p, 'pitch', 1500));
  const decay = Math.max(0.002, num(p, 'decay', 0.02));
  const bright = Math.min(1, Math.max(0, num(p, 'brightness', 0.5)));
  const dur = out.length / SR;
  const events: number[] = [];
  for (let k = 0; k < count; k++) {
    const at = 0.015 + k / rate + (rand() - 0.5) * 0.003;
    if (at < dur) events.push(at);
  }
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    let value = 0;
    for (const at of events) {
      const dt = t - at;
      if (dt >= 0 && dt < decay * 5) {
        const env = Math.exp(-dt / decay);
        value += (Math.sin(TWO_PI * pitch * dt) * 0.65 + (rand() * 2 - 1) * 0.35 * bright) * env;
      }
    }
    out[i] = value * 0.45;
  }
}

function renderRustle(out: Float32Array, p: SfxParams, rand: () => number): void {
  const density = Math.min(1, Math.max(0, num(p, 'density', 0.6)));
  const bright = Math.min(1, Math.max(0, num(p, 'brightness', 0.55)));
  const lpAmount = 0.25 + 0.55 * (1 - bright);
  let lp = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const u = i / out.length;
    const raw = rand() * 2 - 1;
    lp += lpAmount * (raw - lp);
    const hp = raw - lp * 0.85;
    const crackle = Math.sin(TWO_PI * (6 + density * 22) * t + 0.7 * Math.sin(TWO_PI * 3.1 * t));
    const am = (0.45 + 0.55 * Math.max(0, crackle)) * (0.6 + 0.4 * Math.sin(Math.PI * u));
    out[i] = (hp * 0.55 + lp * 0.25) * am * 0.55;
  }
}

function renderImpact(out: Float32Array, p: SfxParams, rand: () => number): void {
  const freq = Math.max(20, num(p, 'frequency', 110));
  const decay = Math.max(0.01, num(p, 'decay', 0.18));
  const bright = Math.min(1, Math.max(0, num(p, 'brightness', 0.5)));
  let phase = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const env = Math.exp(-t / decay);
    const glide = freq * (1 + 2 * Math.exp(-t / 0.03));
    phase += (TWO_PI * glide) / SR;
    const click = (rand() * 2 - 1) * Math.exp(-t / 0.008) * bright;
    out[i] = (Math.sin(phase) * 0.7 + click * 0.5) * env * 0.6;
  }
}

function renderWhoosh(out: Float32Array, p: SfxParams, rand: () => number): void {
  const bright = Math.min(1, Math.max(0, num(p, 'brightness', 0.5)));
  let lp = 0;
  let lp2 = 0;
  for (let i = 0; i < out.length; i++) {
    const u = i / out.length;
    const raw = rand() * 2 - 1;
    const cutoff = 0.03 + bright * 0.25 * (1 - Math.abs(2 * u - 1));
    lp += cutoff * (raw - lp);
    lp2 += cutoff * (lp - lp2);
    const env = Math.pow(Math.sin(Math.PI * Math.min(1, u)), 1.3);
    out[i] = (lp2 * 2.2 + raw * 0.04 * bright) * env * 0.7;
  }
}

function renderFootsteps(out: Float32Array, p: SfxParams, rand: () => number): void {
  const rate = Math.max(0.5, num(p, 'rate', 2.4));
  const count = Math.min(24, int(p, 'count', Math.ceil(out.length / SR * rate)));
  const pitch = Math.max(30, num(p, 'pitch', 110));
  const decay = Math.max(0.01, num(p, 'decay', 0.06));
  const bright = Math.min(1, Math.max(0, num(p, 'brightness', 0.45)));
  const dur = out.length / SR;
  const events: { at: number; gain: number; freq: number }[] = [];
  for (let k = 0; k < count; k++) {
    const at = 0.03 + k / rate + (rand() - 0.5) * 0.012;
    if (at < dur) {
      events.push({
        at,
        gain: k % 2 === 0 ? 1 : 0.78,
        freq: pitch * (0.9 + 0.2 * rand()),
      });
    }
  }
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    let value = 0;
    for (const ev of events) {
      const dt = t - ev.at;
      if (dt >= 0 && dt < decay * 5) {
        const env = Math.exp(-dt / decay) * ev.gain;
        value += (Math.sin(TWO_PI * ev.freq * dt) * 0.5 + (rand() * 2 - 1) * 0.5 * bright) * env;
      }
    }
    out[i] = value * 0.5;
  }
}

function renderDrone(out: Float32Array, p: SfxParams, rand: () => number): void {
  const freq = Math.max(20, num(p, 'frequency', 82));
  const bright = Math.min(1, Math.max(0, num(p, 'brightness', 0.35)));
  const depth = Math.min(1, Math.max(0, num(p, 'depth', 0.25)));
  const dur = out.length / SR;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const am = 1 - depth * 0.5 * (1 - Math.cos(TWO_PI * 0.7 * t));
    const env = Math.min(1, t / 0.08) * Math.min(1, Math.max(0, (dur - t) / 0.2));
    const tone =
      Math.sin(TWO_PI * freq * t) * 0.5 +
      Math.sin(TWO_PI * freq * 1.5 * t) * 0.18 * bright +
      Math.sin(TWO_PI * freq * 2 * t) * 0.12 * bright +
      (rand() * 2 - 1) * 0.03 * bright;
    out[i] = tone * am * env * 0.6;
  }
}

function renderSpark(out: Float32Array, p: SfxParams, rand: () => number): void {
  const density = Math.min(1, Math.max(0, num(p, 'density', 0.6)));
  const bright = Math.min(1, Math.max(0, num(p, 'brightness', 0.8)));
  const decay = Math.max(0.001, num(p, 'decay', 0.006));
  const dur = out.length / SR;
  const eventCount = Math.max(1, Math.round(dur * (4 + density * 26)));
  const events: number[] = [];
  for (let k = 0; k < eventCount; k++) {
    events.push(((k + rand()) / eventCount) * dur);
  }
  const crackleFreq = 2000 + 4000 * bright;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    let value = 0;
    for (const at of events) {
      const dt = t - at;
      if (dt >= 0 && dt < decay * 5) {
        const env = Math.exp(-dt / decay);
        value += (rand() * 2 - 1) * env + Math.sin(TWO_PI * crackleFreq * dt) * 0.25 * bright * env;
      }
    }
    out[i] = value * 0.4;
  }
}

function renderBell(out: Float32Array, p: SfxParams, rand: () => number): void {
  const freq = Math.max(40, num(p, 'frequency', 440));
  const decay = Math.max(0.05, num(p, 'decay', 0.7));
  const bright = Math.min(1, Math.max(0, num(p, 'brightness', 0.6)));
  const ratios = [1, 2.0, 2.76, 5.4, 8.9];
  const amps = [1, 0.5, 0.35, 0.2, 0.12];
  const phases = ratios.map(() => rand() * TWO_PI);
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    let value = 0;
    for (let k = 0; k < ratios.length; k++) {
      const partialDecay = decay / (1 + 0.25 * k);
      value +=
        Math.sin(TWO_PI * freq * ratios[k] * t + phases[k]) *
        amps[k] *
        Math.exp(-t / partialDecay);
    }
    const strike = (rand() * 2 - 1) * Math.exp(-t / 0.004) * 0.25 * bright;
    out[i] = value * 0.4 + strike;
  }
}

function renderMorse(out: Float32Array, p: SfxParams, rand: () => number): void {
  const pattern = str(p, 'pattern', '.-..').slice(0, 24) || '.-..';
  const pitch = Math.max(100, num(p, 'pitch', 620));
  const unit = Math.max(0.02, num(p, 'unit', 0.08));
  const dur = out.length / SR;
  const events: { start: number; length: number }[] = [];
  let cursor = 0.02;
  for (const ch of pattern) {
    const length = ch === '-' ? unit * 3 : unit;
    if (cursor + length > dur) break;
    events.push({ start: cursor, length });
    cursor += length + unit;
  }
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    let value = 0;
    for (const ev of events) {
      const local = t - ev.start;
      if (local >= 0 && local < ev.length) {
        const key = Math.min(1, local / 0.004) * Math.min(1, (ev.length - local) / 0.004);
        value += Math.sin(TWO_PI * pitch * local) * key;
      }
    }
    out[i] = value * 0.42 + (rand() * 2 - 1) * 0.005;
  }
}

function renderFilteredNoise(out: Float32Array, p: SfxParams, rand: () => number): void {
  const freq = Math.min(SR * 0.45, Math.max(30, num(p, 'frequency', 700)));
  const resonance = Math.min(1, Math.max(0, num(p, 'brightness', 0.5)));
  const decay = Math.max(0.02, num(p, 'decay', 0.3));
  const cutoff = 2 * Math.sin((Math.PI * freq) / SR);
  const damping = 1 / (0.3 + resonance * 2.5);
  let low = 0;
  let band = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const raw = rand() * 2 - 1;
    low += cutoff * band;
    const high = raw - low - damping * band;
    band += cutoff * high;
    const env = Math.exp(-t / decay) * Math.min(1, t / 0.002);
    out[i] = band * env * 1.2;
  }
}

function renderNeutral(out: Float32Array, rand: () => number): void {
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const u = i / out.length;
    const tone = Math.sin(TWO_PI * 220 * t) * 0.6 + Math.sin(TWO_PI * 330 * t) * 0.15;
    out[i] = (tone + (rand() * 2 - 1) * 0.03) * Math.sin(Math.PI * u) * 0.5;
  }
}

const RENDERERS: Record<SfxFamily, Renderer> = {
  'noise-burst': renderNoiseBurst,
  'tonal-sweep': renderTonalSweep,
  'click-train': renderClickTrain,
  rustle: renderRustle,
  impact: renderImpact,
  whoosh: renderWhoosh,
  footsteps: renderFootsteps,
  drone: renderDrone,
  spark: renderSpark,
  bell: renderBell,
  morse: renderMorse,
  'filtered-noise': renderFilteredNoise,
};

function writeWav16Mono(filePath: string, samples: Float32Array): void {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const dataSize = samples.length * 2;
  const buf = Buffer.alloc(44 + dataSize);

  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < samples.length; i++) {
    buf.writeInt16LE(Math.round(samples[i] * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filePath, buf);
}

/**
 * Render a catalog id (or an unknown id, which yields a soft neutral tone) to a
 * deterministic 16-bit mono 44.1 kHz WAV. Returns the output path.
 */
export function synthesizeSfxById(id: string, outPath: string, durationSec?: number): string {
  const def = BY_ID.get(id);
  const requested = durationSec ?? num(def?.params ?? {}, 'duration', 0.8);
  const duration = Math.min(8, Math.max(0.05, requested));
  const n = Math.max(2205, Math.round(duration * SR));
  const out = new Float32Array(n);
  const rand = mulberry32(hashString(`papercraft-sfx-v1:${id}`));

  if (def) {
    RENDERERS[def.family](out, def.params, rand);
  } else {
    renderNeutral(out, rand);
  }

  // Normalize to a safe peak, then apply boundary fades so there are no clicks.
  let peak = 0;
  for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(out[i]));
  if (peak > 1e-6) {
    const gain = Math.min(4, 0.88 / peak);
    for (let i = 0; i < n; i++) out[i] *= gain;
  }

  const fadeIn = Math.max(1, Math.min(Math.round(SR * 0.02), Math.floor(n / 5)));
  const fadeOut = Math.max(1, Math.min(Math.round(SR * 0.05), Math.floor(n / 4)));
  for (let i = 0; i < n; i++) {
    const fi = i < fadeIn ? i / fadeIn : 1;
    const fo = i >= n - fadeOut ? (n - i) / fadeOut : 1;
    const value = out[i] * fi * fo;
    out[i] = Math.max(-0.97, Math.min(0.97, value));
  }

  writeWav16Mono(outPath, out);
  return outPath;
}
