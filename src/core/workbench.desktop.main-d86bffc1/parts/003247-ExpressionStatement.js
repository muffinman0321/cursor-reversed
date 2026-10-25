X5a = re([C(0, Co), C(1, _n), C(2, ei), C(3, wt), C(4, A5a), C(5, oH), C(6, ic), C(7, wc), C(8, CS), C(9, sl), C(10, Wn), C(11, F5a), C(12, ju), C(13, QD)], X5a);
var ejm = e => {
  if (e === void 0) throw new Error("x is undefined");
  return e;
};
un(itt, X5a, 1), I(), hm(), Mn(), we(), ea(), Ct(), di(), eo(), J$(), Xa(), Gl(), Tp(), $i(), Dv(), wo(), lT(), ENe(), nt(), rr(), tr(), jr(), ga(), qp(), hi(), H2(), Jt(), ro(), jc(), O0(), rg(), Ks(), v2e(), Fo(), I(), J$();
var tjm = 32 * 1024,
  kow = 20,
  wow = 128 * 1024;
function Cow(e, t) {
  return Math.max(e, t ?? 0) < wow;
}
var Tow = 26,
  Eow = 34,
  Iow = 74;
function njm(e) {
  const t = [];
  let n = e >>> 0;
  for (; n > 127;) t.push(n & 127 | 128), n >>>= 7;
  return t.push(n & 127), new Uint8Array(t);
}
function Z5a(e, t) {
  const n = njm(e),
    i = njm(t),
    r = new Uint8Array(n.byteLength + i.byteLength);
  return r.set(n, 0), r.set(i, n.byteLength), r;
}
function xow(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const i = e.charCodeAt(n);
    if (i <= 127) t += 1;else if (i <= 2047) t += 2;else if (i >= 55296 && i <= 56319) {
      const r = n + 1 < e.length ? e.charCodeAt(n + 1) : 0;
      r >= 56320 && r <= 57343 ? (t += 4, n++) : t += 3;
    } else t += 3;
  }
  return t;
}
function lDr(e) {
  let t = 0;
  for (const r of e) t += r.byteLength;
  const n = new Uint8Array(t);
  let i = 0;
  for (const r of e) n.set(r, i), i += r.byteLength;
  return n;
}
function* Aow(e, t = {}) {
  const n = t.yieldCheckBytes ?? tjm,
    i = t.maxBlockingMs ?? kow;
  let r = performance.now();
  function s(g) {
    return g < n ? !1 : i === 0 ? !0 : performance.now() - r >= i;
  }
  function o() {
    r = performance.now();
  }
  let a = [],
    c = 0;
  const l = {
      sessionId: e.sessionId,
      modelUuid: e.modelUuid,
      startingModelValue: void 0,
      startingModelVersion: e.startingModelVersion,
      relativePath: e.relativePath,
      uri: e.uri,
      clientVersion: e.clientVersion,
      clientCommit: e.clientCommit,
      modelChangesMayBeOutOfOrder: e.modelChangesMayBeOutOfOrder,
      privacyModeStatus: e.privacyModeStatus,
      timeOrigin: e.timeOrigin,
      changes: [],
      sessionEvents: [],
      events: []
    },
    u = new I2n(l).toBinary();
  a.push(u), c += u.byteLength;
  const h = e.changes ?? [];
  for (const g of h) {
    const f = new Pji(g).toBinary(),
      v = Z5a(Eow, f.byteLength),
      b = v.byteLength + f.byteLength;
    a.push(v), a.push(f), c += b, s(c) && (yield lDr(a), a = [], c = 0, o());
  }
  const p = e.sessionEvents ?? [];
  for (const g of p) {
    const f = new xio(g).toBinary(),
      v = Z5a(Iow, f.byteLength),
      b = v.byteLength + f.byteLength;
    a.push(v), a.push(f), c += b, s(c) && (yield lDr(a), a = [], c = 0, o());
  }
  if (e.startingModelValue) {
    const g = e.startingModelValue,
      f = xow(g),
      v = Z5a(Tow, f),
      b = new TextEncoder();
    let y = 0,
      w = !0;
    for (; y < g.length;) {
      let E = Math.min(y + n, g.length);
      if (E < g.length) {
        const M = g.charCodeAt(E - 1);
        M >= 55296 && M <= 56319 && E++;
      }
      const x = g.slice(y, E),
        A = b.encode(x);
      if (w) {
        const M = new Uint8Array(v.byteLength + A.byteLength);
        M.set(v, 0), M.set(A, v.byteLength), a.push(M), c += M.byteLength, w = !1;
      } else a.push(A), c += A.byteLength;
      y = E, s(c) && (yield lDr(a), a = [], c = 0, o());
    }
  }
  c > 0 && (yield lDr(a));
}
function ijm(e, t) {
  return `${e.sessionId}::${e.modelUuid}::${e.relativePath}::${t ?? 0}::${performance.now()}`;
}
var Q5a = [ft.file, ft.untitled, ft.vscodeRemote],
  Row = new Set(["composer-diff-temp-original", "composer-diff-temp-modified"]),
  rjm = 256e3,
  Mow = 1e6,
  Vti = 1e6,
  Dow = 1e5,
  Pow = 12,
  Low = 60 * 1e3,
  sjm = 1e3,
  uDr = 4e3,
  ojm = 600 * 1e3,
  Now = 1 / 0,
  ajm = 10 * 1e3,
  Oow = .01,
  cjm = 500;
async function Fow(e, t) {
  return await Promise.race([e, new Promise(n => setTimeout(() => n(void 0), t))]);
}