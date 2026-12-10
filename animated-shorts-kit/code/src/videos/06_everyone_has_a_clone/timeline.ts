// 06 everyone has a clone — 10 s opening, timeline v1.
// Word times are REAL: measured with Whisper word timestamps on public/06_everyone_has_a_clone/voice.wav
// (the final, pitch x1.36 / speed x1.25 processed narration). No guessed timings.
export const FPS = 30;
export const OLD_TOTAL = 300;              // 10.0 s picture (voice ends 8.75 s, then the last image holds)
export const WORDS: [string, number, number][] = [
  ['In', 0.0, 0.28], ['this', 0.28, 0.4], ['town,', 0.4, 0.74],
  ['everyone', 1.04, 1.22], ['has', 1.22, 1.56], ['a', 1.56, 1.68], ['clone.', 1.68, 2.16],
  ['If', 3.2, 3.66], ['yours', 3.66, 3.84], ['sees', 3.84, 4.12], ['your', 4.12, 4.32], ['face,', 4.32, 4.56],
  ['it', 4.96, 5.04], ['takes', 5.04, 5.2], ['your', 5.2, 5.42], ['place.', 5.42, 5.95],
  ['The', 7.44, 7.52], ['real', 7.52, 7.72], ['you', 7.72, 7.94], ['disappears.', 7.94, 8.75],
];
export const CAPS: [number, number][] = [[0, 1], [2, 2], [3, 4], [5, 6], [7, 8], [9, 10], [11, 11], [12, 13], [14, 15], [16, 16], [17, 18], [19, 19]];
/** key rule words, highlighted (engine v3 caption support) */
export const CAP_HI: number[] = [6, 11, 19];
export const SHOT_START: Record<string, number> = {hook: 0, world: 60, meet: 132, price: 222, after: 249};
export const SHOT_REAL: Record<string, number> = {hook: 0.0, world: 2.0, meet: 4.4, price: 7.4, after: 8.3};
export const WORDS_REAL = WORDS;
export const END_REAL = 10.0;
export const VOICE_END = 9.52;
export const WARP: [number, number][] = [[0, 0], [10, 10]];
export const warp = (t: number) => t;
