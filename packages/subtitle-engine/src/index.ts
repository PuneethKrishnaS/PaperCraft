import type { NarrationSegment, Project, SubtitleStyle } from '@papercraft/project-schema';

export interface SubtitleWord {
  word: string;
  startSec: number;
  endSec: number;
  isEmphasis?: boolean;
}

export interface SubtitleCue {
  index: number;
  startSec: number;
  endSec: number;
  text: string;
  lines: string[];
  words: SubtitleWord[];
}

/** Count user-perceived characters (grapheme clusters), not code points. */
export function countGraphemes(text: string): number {
  const Segmenter = (Intl as unknown as { Segmenter?: new (...args: unknown[]) => { segment(input: string): Iterable<unknown> } }).Segmenter;
  if (Segmenter) {
    const seg = new Segmenter('en', { granularity: 'grapheme' });
    return Array.from(seg.segment(text)).length;
  }
  return Array.from(text).length;
}

function splitLongWord(word: string, max: number): string[] {
  const Segmenter = (Intl as unknown as { Segmenter?: new (...args: unknown[]) => { segment(input: string): Iterable<unknown> } }).Segmenter;
  const parts = Segmenter
    ? Array.from(new Segmenter('en', { granularity: 'grapheme' }).segment(word)).map((p) => (p as { segment: string }).segment)
    : Array.from(word);
  const chunks: string[] = [];
  for (let i = 0; i < parts.length; i += max) chunks.push(parts.slice(i, i + max).join(''));
  return chunks;
}

export function wrapUnicodeLines(text: string, maxCharsPerLine = 32): string[] {
  const max = Math.max(4, maxCharsPerLine);
  const words = text.trim().split(/\s+/).filter(Boolean).flatMap((w) => splitLongWord(w, max));
  const lines: string[] = [];
  let current = '';

  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (countGraphemes(candidate) <= max || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function buildWordTimings(segment: NarrationSegment): SubtitleWord[] {
  const emphasisSet = new Set(segment.emphasisWords.map((w) => w.toLowerCase()));
  if (segment.wordTimings && segment.wordTimings.length > 0) {
    return segment.wordTimings.map((wt) => ({
      ...wt,
      isEmphasis: emphasisSet.has(wt.word.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase()),
    }));
  }

  const rawWords = segment.text.trim().split(/\s+/).filter(Boolean);
  if (rawWords.length === 0) return [];

  const totalSec = Math.max(0.2, segment.endSec - segment.startSec);
  const weights = rawWords.map((w) => Math.max(2, countGraphemes(w)));
  const totalWeight = weights.reduce((a, b) => a + b, 0);

  let cursor = segment.startSec;
  return rawWords.map((word, i) => {
    const dur = (weights[i] / totalWeight) * totalSec;
    const startSec = cursor;
    const endSec = i === rawWords.length - 1 ? segment.endSec : cursor + dur;
    cursor = endSec;
    const clean = word.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
    return {
      word,
      startSec,
      endSec,
      isEmphasis: emphasisSet.has(clean),
    };
  });
}

export function buildSubtitleCues(project: Project): SubtitleCue[] {
  const cues: SubtitleCue[] = [];
  let cursorSec = 0;

  project.scenes.forEach((scene, idx) => {
    const segStart = cursorSec;
    const segEnd = cursorSec + scene.durationSec;
    cursorSec = segEnd;

    if (!scene.subtitle.enabled) return;
    const text = (scene.subtitle.overrideText ?? scene.narrationSegment.text).trim();
    if (!text) return;

    const paddedStart = segStart + 0.12;
    const paddedEnd = Math.max(paddedStart + 0.3, segEnd - 0.12);

    const words = buildWordTimings({
      ...scene.narrationSegment,
      text,
      startSec: paddedStart,
      endSec: paddedEnd,
    });

    cues.push({
      index: idx + 1,
      startSec: paddedStart,
      endSec: paddedEnd,
      text,
      lines: wrapUnicodeLines(text, project.subtitleStyle.maxCharsPerLine),
      words,
    });
  });

  return cues;
}

function formatSrtTime(sec: number): string {
  const ms = Math.max(0, Math.round(sec * 1000));
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const rem = ms % 1000;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(rem).padStart(3, '0')}`;
}

export function generateSrt(cues: SubtitleCue[]): string {
  return cues
    .map((c, i) => `${i + 1}\n${formatSrtTime(c.startSec)} --> ${formatSrtTime(c.endSec)}\n${c.lines.join('\n')}\n`)
    .join('\n');
}

function formatAssTime(sec: number): string {
  const cs = Math.max(0, Math.round(sec * 100));
  const h = Math.floor(cs / 360000);
  const m = Math.floor((cs % 360000) / 6000);
  const s = Math.floor((cs % 6000) / 100);
  const rem = cs % 100;
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(rem).padStart(2, '0')}`;
}

export function generateAss(
  cues: SubtitleCue[],
  style: SubtitleStyle,
  width: number,
  height: number,
): string {
  const alignment = style.position === 'top' ? 8 : 2;
  // ASS accepts a single font name; use the project's primary family so non-Latin
  // scripts (Kannada, etc.) render with the configured font instead of hardcoded Georgia.
  const fontName = style.fontFamily.split(',')[0].trim().replace(/["']/g, '') || 'Georgia';
  const header = [
    '[Script Info]',
    'ScriptType: v4.00+',
    `PlayResX: ${width}`,
    `PlayResY: ${height}`,
    'ScaledBorderAndShadow: yes',
    '',
    '[V4+ Styles]',
    'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
    `Style: Default,${fontName},${style.fontSize},&H00EAF5FA,&H006DC3F0,&H00181614,&H96181614,0,0,0,0,100,100,0,0,3,2,0,${alignment},64,64,${style.safeMarginBottom},1`,
    '',
    '[Events]',
    'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text',
  ];

  const events = cues.map((c) => {
    const body = c.lines.join('\\N');
    return `Dialogue: 0,${formatAssTime(c.startSec)},${formatAssTime(c.endSec)},Default,,0,0,0,,${body}`;
  });

  return [...header, ...events].join('\n');
}

export * from './SubtitleOverlay';
