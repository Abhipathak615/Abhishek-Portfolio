import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
const o = (t) => t < 25.19 ? t : t < 49.14 ? t - 7.29 : t < 68.63 ? t - 7.77 : t - 10.52;
const FR = [18,63,108,144,255,414,465,579,630,714,777,846,888,996,1080,1176,1221,1291,1336,1393,1432,1492,1573,1642,1702,1762,1807,1859,1934];
const T = [0.6, 2.1, 3.6, 4.8, 8.5, 13.8, 15.5, 19.3, 21.0, 23.8, 33.2, 35.5, 36.9, 40.5, 43.3, 46.5, 48.0, 50.8, 52.3, 54.2, 55.5, 57.5, 60.2, 62.5, 64.5, 66.5, 68.0, 72.5, 75.0];
const serveUrl = await bundle({entryPoint: 'src/index.ts'});
const inputProps = {preview: true};
const composition = await selectComposition({serveUrl, id: 'Reel', inputProps});
for (const [i, t] of T.entries()) {
  const frame = FR[i];
  await renderStill({composition, serveUrl, frame, inputProps, output: `out/s${String(i).padStart(2, '0')}.png`, scale: 0.5});
  console.log(i, t, '->', (frame / 30).toFixed(1));
}
