export interface GeodesicData {
  verts: [number, number, number][];
  edges: [number, number][];
}

/**
 * Generates a frequency-subdivided icosahedron geodesic sphere.
 * Frequency 3 produces 92 vertices and 270 edges, perfectly matching
 * the reference branding in /public/brand/logo-3d.jpeg and logo-fallback.html.
 */
export function generateGeodesic(freq: number = 3): GeodesicData {
  const t = (1 + Math.sqrt(5)) / 2;
  const V: [number, number, number][] = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]
  ];
  const F: [number, number, number][] = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
  ];

  const verts: [number, number, number][] = [];
  const map = new Map<string, number>();
  const edges = new Set<string>();

  const norm = (p: number[]): [number, number, number] => {
    const l = Math.hypot(p[0], p[1], p[2]);
    return [p[0] / l, p[1] / l, p[2] / l];
  };

  const idx = (p: number[]): number => {
    const np = norm(p);
    const k = np.map(c => Math.round(c * 1e4)).join(',');
    if (!map.has(k)) {
      map.set(k, verts.length);
      verts.push(np);
    }
    return map.get(k)!;
  };

  const addE = (a: number, b: number) => {
    if (a !== b) edges.add(a < b ? `${a}-${b}` : `${b}-${a}`);
  };

  for (const [a, b, c] of F) {
    const A = V[a], B = V[b], C = V[c];
    const P = (i: number, j: number) => {
      const k = freq - i - j;
      return [0, 1, 2].map(d => (A[d] * k + B[d] * i + C[d] * j) / freq);
    };

    const id: number[][] = [];
    for (let i = 0; i <= freq; i++) {
      id[i] = [];
      for (let j = 0; j <= freq - i; j++) {
        id[i][j] = idx(P(i, j));
      }
    }

    for (let i = 0; i < freq; i++) {
      for (let j = 0; j < freq - i; j++) {
        const p = id[i][j], q = id[i + 1][j], r = id[i][j + 1];
        addE(p, q);
        addE(q, r);
        addE(r, p);
        if (i + j < freq - 1) {
          const s = id[i + 1][j + 1];
          addE(q, s);
          addE(s, r);
        }
      }
    }
  }

  return {
    verts,
    edges: Array.from(edges).map(e => e.split('-').map(Number) as [number, number])
  };
}

export const defaultGeodesic = generateGeodesic(3);
