// Seward's Folly - timeline v1. WORD TIMES ARE ESTIMATES (spread across sentence pauses found with ffmpeg silencedetect).
// For exact lip/caption sync, regenerate on your computer: python3 src/engine/tools/timeline.py script.txt words.json ../../../public/05_seward/voice.wav timeline.ts
export const FPS = 30;
export const OLD_TOTAL = 384;
export const WORDS: [string, number, number][] = [['He', 0.15, 0.25], ['bought', 0.26, 0.57], ['a', 0.6, 0.65], ['frozen', 0.66, 0.97], ['wasteland', 1.0, 1.46], ['for', 1.5, 1.66], ['two', 1.67, 1.83], ['cents', 1.84, 2.1], ['an', 2.12, 2.23], ['acre,', 2.24, 2.5], ['and', 2.84, 2.97], ['the', 2.98, 3.11], ['whole', 3.13, 3.35], ['country', 3.36, 3.67], ['laughed.', 3.7, 4.05], ['It', 4.96, 5.21], ['was', 5.23, 5.61], ['1867.', 5.64, 6.28], ['William', 7.15, 7.53], ['Seward,', 7.56, 7.94], ['the', 8.23, 8.37], ['Secretary', 8.38, 8.81], ['of', 8.84, 8.94], ['State,', 8.94, 9.23], ['paid', 9.67, 9.95], ['Russia', 9.98, 10.41], ['7.2', 10.44, 10.66], ['million', 10.67, 11.17], ['dollars', 11.22, 11.71], ['for', 11.76, 11.97], ['Alaska.', 11.99, 12.49]];
export const CAPS: [number, number][] = [[0, 3], [4, 7], [8, 9], [10, 13], [14, 14], [15, 17], [18, 19], [20, 23], [24, 27], [28, 30]];
export const SHOT_START: Record<string, number> = {hook: 0, year: 147, seward: 213, deal: 288};
export const SHOT_REAL: Record<string, number> = {hook: 0.0, year: 4.9, seward: 7.1, deal: 9.6};
export const WORDS_REAL = WORDS;
export const END_REAL = 12.8;
export const VOICE_END = 12.8;
export const WARP: [number, number][] = [[0, 0], [12.8, 12.8]];
export const warp = (t: number) => t;
