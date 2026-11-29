export const FPS = 30;
// source-time -> output-time (cuts: 25.19-32.48, 49.14-49.62, 68.63-71.38)
export const o = (t: number) => t < 25.19 ? t : t < 49.14 ? t - 7.29 : t < 68.63 ? t - 7.77 : t - 10.52;
export const f = (t: number) => Math.round(o(t) * FPS);
export const TOTAL_FRAMES = Math.ceil(65.36 * FPS);

export type Shot = {t: number; layout: 'A' | 'B'; scale?: number};
export const SHOTS: Shot[] = [
  {t: 0, layout: 'B'}, {t: 4.5, layout: 'A', scale: 1.15}, {t: 5.47, layout: 'B'},
  {t: 14.3, layout: 'A', scale: 1}, {t: 17.3, layout: 'B'}, {t: 20.2, layout: 'A', scale: 1.15},
  {t: 22.6, layout: 'A', scale: 1}, {t: 32.48, layout: 'B'}, {t: 36.3, layout: 'A', scale: 1.15},
  {t: 37.8, layout: 'B'}, {t: 42.8, layout: 'A', scale: 1}, {t: 44.0, layout: 'B'},
  {t: 47.5, layout: 'A', scale: 1.15}, {t: 49.62, layout: 'B'}, {t: 55.0, layout: 'A', scale: 1},
  {t: 56.43, layout: 'A', scale: 1.15}, {t: 58.1, layout: 'A', scale: 1}, {t: 59.4, layout: 'B'},
  {t: 63.6, layout: 'A', scale: 1.15}, {t: 65.6, layout: 'A', scale: 1}, {t: 67.3, layout: 'B'},
  {t: 71.38, layout: 'B'},
];

// Headline: array of lines; each line array of [text, serif?]
export type Seg = [string, boolean?];
export const HEADLINES: {t: number; end: number; lines: Seg[][]}[] = [
  {t: 0, end: 4.5, lines: [[['₹1 Mein Bachao']], [['Lakhon', true], [' Ki Jaan']]]},
  {t: 5.47, end: 14.3, lines: [[['Sardiyon Ki']], [['Asli', true], [' Problem']]]},
  {t: 17.3, end: 20.2, lines: [[['Aage Ka Raasta']], [['Dikhta', true], [' Hi Nahi']]]},
  {t: 33.7, end: 49.13, lines: [[['₹1 Shampoo']], [['Hack', true]]]},
  {t: 49.62, end: 55.0, lines: [[['Iska']], [['Result', true]]]},
  {t: 59.4, end: 63.6, lines: [[['Share', true], [' Kijiye']]]},
  {t: 67.3, end: 68.62, lines: [[['Aapka Ek']], [['Share', true]]]},
  {t: 71.38, end: 99, lines: [[['Is ']], [['Nuskhe', true], [' Ko Azmayein']]]},
];

export const SCENES: {t: number; end: number; kind: string; p?: any}[] = [
  {t: 0, end: 1.5, kind: 'hook'},
  {t: 1.5, end: 2.5, kind: 'sachet'},
  {t: 2.5, end: 4.5, kind: 'people'},
  {t: 5.47, end: 10.0, kind: 'video', p: {src: 'sardi_street.mp4', chip: '8°C', chipSub: 'Sardiyan shuru', arrow: true}},
  {t: 10.0, end: 14.3, kind: 'video', p: {src: 'fog_window.mp4', pill: 'Sheeshe Par Fog', pillAt: 12.5, rot: 2}},
  {t: 17.3, end: 20.2, kind: 'video', p: {src: 'fog_highway.mp4', chip: '10%', chipSub: 'Visibility', arrow: true}},
  {t: 32.48, end: 33.7, kind: 'title'},
  {t: 33.7, end: 49.13, kind: 'steps'},
  {t: 49.62, end: 51.3, kind: 'shield', p: {mode: 'clear'}},
  {t: 51.3, end: 53.1, kind: 'fortyeight'},
  {t: 53.1, end: 55.0, kind: 'shield', p: {mode: 'clean', pillAt: 53.3}},
  {t: 59.4, end: 60.8, kind: 'video', p: {src: 'phone.mp4', portrait: false, pill: 'Zyada Se Zyada Share', pillAt: 59.6}},
  {t: 60.8, end: 63.6, kind: 'video', p: {src: 'accident.mp4', portrait: false, pill: 'Road Durghatnayein', pillAt: 61.2}},
  {t: 67.3, end: 68.62, kind: 'oneshare'},
  {t: 71.38, end: 99, kind: 'cta'},
];
export const STEPS = [
  {t: 33.7, n: 1, title: [['Sheesha '], ['Saaf', true], [' Karo']] as Seg[], sub: 'Sookhe kapde se'},
  {t: 38.7, n: 2, title: [['Shampoo '], ['Failao', true]] as Seg[], sub: '₹1 sachet, poore sheeshe par'},
  {t: 44.0, n: 3, title: [['Phir Se '], ['Ponchho', true]] as Seg[], sub: 'Sookhe kapde se, perfect saaf'},
];
export const BADGES = [{t: 22.6, end: 25.18, text: 'Khud Azmaya Hua'}];

export const CAPTIONS: [number, string][] = [
  [0.0, 'matra ₹1 mein'], [1.5, 'aap bacha'], [1.9, 'sakte hain'], [2.5, 'lakhon logon ki'],
  [3.5, 'aur swayam ki'], [4.2, 'jaan'], [4.5, 'samjhiye kaise'], [5.5, 'sardiyan'],
  [6.4, 'shuru ho chuki hain'], [7.2, 'aksar aapne'], [7.6, 'dekha hoga'], [8.2, 'sardiyon ke'],
  [9.1, 'darmiyan'], [10.0, 'aapki jo gaadi'], [11.0, 'hoti hai'], [11.5, 'uske sheeshon par'],
  [12.5, 'fog lagna'], [13.4, 'aam baat hai'], [14.3, 'jiske kaaran'], [15.0, 'aap paate hain ki'],
  [16.2, 'aage ka raasta'], [17.3, 'aapko bilkul'], [18.0, 'saaf aur spasht'], [19.1, 'nazar nahi aata'],
  [20.2, 'jo main tarika'], [21.6, 'aapko batane'], [22.3, 'ja raha hoon'], [22.6, 'ye wo tarika hai'],
  [23.5, 'jo maine khud'], [24.2, 'azmaya hua hai'],
  [32.5, 'samjhiye'], [32.9, 'karna kya hai'], [33.7, 'sabse pehle'], [34.2, 'aapko apni'],
  [35.2, 'gaadi ke sheeshe ko'], [36.3, 'bilkul saaf'], [37.1, 'kar lena hai'], [37.8, 'sookhe kapde se'],
  [38.7, 'iske baad'], [39.4, 'ek rupaye ka'], [40.1, 'shampoo lene ke baad'], [41.2, 'us shampoo ko'],
  [42.0, 'poore sheeshe par'], [42.8, 'faila lena hai'], [43.6, 'achhe se'], [44.0, 'aur failane ke baad'],
  [45.3, 'sookhe kapde se'], [46.5, 'perfect saaf'], [47.5, 'kar lena hai'], [48.2, 'achhe se'],
  [49.7, 'aap paayenge ki'], [50.7, 'agle'], [51.3, '48 ghante tak'], [53.1, 'door-door tak'],
  [54.0, 'aapke sheeshe par'], [55.0, 'fog nazar'], [55.7, 'nahi aayega'], [56.5, 'aap is tarike ko'],
  [58.1, 'zyada se zyada'], [58.9, 'logon mein'], [59.4, 'share kijiye'], [60.8, 'jisse ki'],
  [61.7, 'road par hone wali'], [62.8, 'durghatnayein'], [63.6, 'jo aap aksar'], [64.4, 'dekha karte hain'],
  [65.6, 'wo durghatnayein'], [66.4, 'na hon'], [67.3, 'aapke ek share'], [68.0, 'karne se'],
  [71.4, 'aur ye jo'], [72.0, 'nuskha hai'], [72.6, 'ise aap bhi'], [73.2, 'azmaayein'], [73.9, 'namaskar'],
];
