import * as THREE from '../vendor/three.module.js';

export const sea = 0;
export const terrainSize = 1240;
export const terrainSegments = 420;
export const lagoon = { x: -20, z: 123, rx: 99, rz: 70, y: 13 };
const river = [[131,-204],[163,-147],[143,-99],[174,-45],[152,11],[174,56],[136,108],[185,171],[214,231],[264,274]];
export const riverPath = new THREE.CatmullRomCurve3(river.map(([x,z]) => new THREE.Vector3(x,0,z)));
const riverBanks = riverPath.getPoints(52).map(({x,z}) => [x,z]);
export const riverLevel = z => 7.3 + (270-z)*.025;
const fract = value => value - Math.floor(value);
export const hash = (x, y) => fract(Math.sin(x * 117.7 + y * 317.1) * 43758.5453);
export const mix = THREE.MathUtils.lerp;
export const clamp = THREE.MathUtils.clamp;
export const smooth = THREE.MathUtils.smoothstep;
export function noise(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const a = smooth(x - ix, 0, 1), b = smooth(z - iz, 0, 1);
  return mix(mix(hash(ix, iz), hash(ix + 1, iz), a), mix(hash(ix, iz + 1), hash(ix + 1, iz + 1), a), b);
}

export function ellipse(x, z, cx, cz, rx, rz) {
  return Math.hypot((x - cx) / rx, (z - cz) / rz);
}

export function riverDistance(x, z) {
  let closest = Infinity;
  for (let i = 1; i < riverBanks.length; i++) {
    const [ax, az] = riverBanks[i - 1], [bx, bz] = riverBanks[i];
    const dx = bx - ax, dz = bz - az;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1);
    closest = Math.min(closest, Math.hypot(x - ax - t * dx, z - az - t * dz));
  }
  return closest;
}

export function landscape(x, z) {
  const shore = 1 - Math.min(ellipse(x, z, -73, -151, 365, 304),
    ellipse(x, z, 87, 22, 303, 280), ellipse(x, z, -16, 199, 228, 291),
    ellipse(x, z, -81, 363, 128, 145))
    + .071 * (noise(x * .017, z * .019) - .46) + .036 * (noise(x * .05, z * .05) - .5);
  if (shore < 0) return -4 + shore * 52;
  const shoreRise = smooth(shore, 0, .12);
  const ridge = 37 * Math.exp(-(ellipse(x, z, -216, -61, 114, 141) ** 2));
  const east = 46 * Math.exp(-(ellipse(x, z, 260, -63, 83, 184) ** 2));
  const r = Math.hypot((x + 63) * .97, z + 286);
  const cone = 221 * Math.exp(-((r / 108) ** 1.07)) - 31 * Math.exp(-((r / 15) ** 2));
  const azimuth = Math.atan2(z + 286,x + 63);
  const erosion = Math.sin(azimuth*9. + r*.028) * Math.sin(azimuth*15. - r*.011);
  const flank = 1 + .54 * (noise(x * .033, z * .033) - .5) + .16 * erosion * smooth(r,15,75);
  let height = shoreRise * (18 + ridge + east + cone * flank + 17 * (noise(x * .028, z * .028) - .45)) - 3;
  // Radial gullies have uneven widths and run into broken ledges on the
  // upper flanks. Fade the relief before it reaches the forest habitats.
  if(r<163){
    const upper=smooth(height,66,119)*(1-smooth(r,94,163));
    const bearing=azimuth+.13*Math.sin(r*.045)+.08*Math.sin(azimuth*5.);
    const gully=Math.pow(.5+.5*Math.sin(bearing*12.+.24*Math.sin(r*.13)),6);
    const faceted=1-Math.abs(noise(x*.18+z*.058,z*.175-x*.047)*2-1);
    const scree=noise(x*.26-26,z*.25+31);
    const breach=Math.pow(Math.max(0,Math.cos(azimuth+1.42)),11)*(1-smooth(r,16,61));
    height+=upper*((faceted-.5)*7.8+(scree-.5)*3.2-gully*11.6-breach*17.);
  }
  const clearing = Math.exp(-(ellipse(x, z, -242, -32, 88, 53) ** 4));
  height = mix(height, 23 + 3 * noise(x * .023, z * .023), clearing * .87);
  const lake = ellipse(x, z, lagoon.x, lagoon.z, lagoon.rx, lagoon.rz)
    + .13 * (noise(x*.032,z*.032) - .5);
  if (lake < 1.23) height = mix(lagoon.y - 7 + lake ** 2 * 3, height, smooth(lake, .87, 1.23));
  const stream = riverDistance(x, z);
  if (stream < 27) {
    const width=6.7+1.8*noise(z*.034,6.1);
    const bed=riverLevel(z)+(stream-width)*.36;
    height=mix(Math.min(height,bed),height,smooth(stream,10,27));
  }
  return height;
}


export const parkLandmarks = {
  pier: { name: 'Southwest Landing', x: -250, z: 213, reelTime: 11 },
  station: { name: 'Lagoon Station', x: -64, z: 54, reelTime: 74 },
  bridge: { name: 'River Crossing', x: 156, z: 82, reelTime: 63 },
};
export const parkRoad = [
  [-230,210],[-204,220],[-144,220],[-138,172],[-138,114],[-115,67],[-92,54],
  [-68,48],[-42,31],[-6,25],[39,43],[70,58],[107,83],
];
export const crossingEnds = [[107,83],[196,78]];
