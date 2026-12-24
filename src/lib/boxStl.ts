// 仕切り箱(上が開いた箱)のメッシュを作り、STL(バイナリ)に書き出す。2026-12-24 作成。
// 寸法の単位は mm。外形 W×D×H の直方体から、列×行のポケットを抜いた形。
// 頂点はすべて同じ格子の上に置く(隣り合う面の辺がずれると、すき間のあるメッシュになるため)。

export type Vec3 = [number, number, number];
export type Tri = [Vec3, Vec3, Vec3];

export interface BoxSpec {
  width: number; // 外形の幅(X)
  depth: number; // 外形の奥行(Y)
  height: number; // 外形の高さ(Z)
  wall: number; // 外側の壁と仕切りの厚み
  bottom: number; // 底の厚み
  cols: number; // 横の区画の数
  rows: number; // 奥行の区画の数
}

export interface BoxResult {
  tris: Tri[];
  pocketW: number;
  pocketD: number;
  pocketH: number;
  volumeCm3: number;
}

// 作れない寸法のときは理由を返す。作れるときは null。
export function checkSpec(s: BoxSpec): string | null {
  const nums = [s.width, s.depth, s.height, s.wall, s.bottom, s.cols, s.rows];
  if (nums.some((n) => !Number.isFinite(n) || n <= 0)) return '0より大きい数字を入れてください。';
  if (!Number.isInteger(s.cols) || !Number.isInteger(s.rows)) return '区画の数は整数で入れてください。';
  if (s.cols > 12 || s.rows > 12) return '区画の数は縦横それぞれ12までにしてください。';
  if (s.width > 1000 || s.depth > 1000 || s.height > 1000) return '寸法は1,000mmまでにしてください。';
  if (s.bottom >= s.height) return '底の厚みが高さ以上です。';
  const pw = (s.width - s.wall * (s.cols + 1)) / s.cols;
  const pd = (s.depth - s.wall * (s.rows + 1)) / s.rows;
  if (pw < 1 || pd < 1) return '壁の厚みか区画の数が多すぎて、中の幅が1mm未満になります。';
  return null;
}

export function buildBox(s: BoxSpec): BoxResult {
  const err = checkSpec(s);
  if (err) throw new Error(err);
  const pocketW = (s.width - s.wall * (s.cols + 1)) / s.cols;
  const pocketD = (s.depth - s.wall * (s.rows + 1)) / s.rows;
  const lines = (total: number, pocket: number, n: number) => {
    const a = [0];
    for (let i = 0; i < n; i++) {
      const start = s.wall + i * (pocket + s.wall);
      a.push(start, start + pocket);
    }
    a.push(total);
    return a;
  };
  const xs = lines(s.width, pocketW, s.cols);
  const ys = lines(s.depth, pocketD, s.rows);
  const H = s.height;
  const b = s.bottom;
  const tris: Tri[] = [];
  // 外から見て反時計回りの4点
  const quad = (p: Vec3, q: Vec3, r: Vec3, t: Vec3) => {
    tris.push([p, q, r], [p, r, t]);
  };
  for (let i = 0; i < xs.length - 1; i++) {
    for (let j = 0; j < ys.length - 1; j++) {
      const [x0, x1, y0, y1] = [xs[i], xs[i + 1], ys[j], ys[j + 1]];
      quad([x0, y0, 0], [x0, y1, 0], [x1, y1, 0], [x1, y0, 0]); // 底の裏
      const pocket = i % 2 === 1 && j % 2 === 1;
      const z = pocket ? b : H;
      quad([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]); // 上面、またはポケットの床
      if (pocket) {
        quad([x0, y0, b], [x0, y0, H], [x1, y0, H], [x1, y0, b]); // 手前の壁の内側(+Y向き)
        quad([x1, y1, b], [x1, y1, H], [x0, y1, H], [x0, y1, b]); // 奥の壁の内側(-Y向き)
        quad([x0, y1, b], [x0, y1, H], [x0, y0, H], [x0, y0, b]); // 左の壁の内側(+X向き)
        quad([x1, y0, b], [x1, y0, H], [x1, y1, H], [x1, y1, b]); // 右の壁の内側(-X向き)
      }
    }
  }
  for (let i = 0; i < xs.length - 1; i++) {
    const [x0, x1] = [xs[i], xs[i + 1]];
    quad([x0, 0, 0], [x1, 0, 0], [x1, 0, H], [x0, 0, H]);
    quad([x1, s.depth, 0], [x0, s.depth, 0], [x0, s.depth, H], [x1, s.depth, H]);
  }
  for (let j = 0; j < ys.length - 1; j++) {
    const [y0, y1] = [ys[j], ys[j + 1]];
    quad([0, y1, 0], [0, y0, 0], [0, y0, H], [0, y1, H]);
    quad([s.width, y0, 0], [s.width, y1, 0], [s.width, y1, H], [s.width, y0, H]);
  }
  const volume = s.width * s.depth * H - s.cols * s.rows * pocketW * pocketD * (H - b);
  return { tris, pocketW, pocketD, pocketH: H - b, volumeCm3: volume / 1000 };
}

export function toBinaryStl(tris: Tri[]): ArrayBuffer {
  const buf = new ArrayBuffer(84 + tris.length * 50);
  const v = new DataView(buf);
  v.setUint32(80, tris.length, true);
  let o = 84;
  for (const [p, q, r] of tris) {
    const a = [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
    const c = [r[0] - p[0], r[1] - p[1], r[2] - p[2]];
    const n = [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]];
    const len = Math.hypot(n[0], n[1], n[2]) || 1;
    for (const k of [n[0] / len, n[1] / len, n[2] / len, ...p, ...q, ...r]) {
      v.setFloat32(o, k, true);
      o += 4;
    }
    o += 2;
  }
  return buf;
}
