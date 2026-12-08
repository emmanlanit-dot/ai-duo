import {camAt} from './src/engine/camera/camera';
for (const f of [40,100,140,210,250,330,480,540,620,700,800,950,1050,1090,1140,1200,1300,1500,1580,1650]) {
  const c: any = camAt(f / 30);
  console.log(f, c.key, 'pos', [c.p.x, c.p.y, c.p.z].map((v: number) => v.toFixed(1)).join(','), 'look', c.look ? [c.look.x, c.look.y, c.look.z].map((v: number) => v.toFixed(1)).join(',') : '');
}
