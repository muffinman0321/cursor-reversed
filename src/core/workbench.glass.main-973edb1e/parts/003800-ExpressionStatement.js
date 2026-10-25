tdu = Ae([F(0, ia), F(1, yi), F(2, kr), F(3, _n), F(4, Nuu), F(5, vX), F(6, Xu), F(7, zh), F(8, zD), F(9, Dd), F(10, sr), F(11, Huu), F(12, Ql), F(13, RO)], tdu);
var Fty = t => {
  if (t === void 0) throw new Error("x is undefined");
  return t;
};
Cn(BCt, tdu, 1), E(), ym(), Un(), Ve(), Ss(), qt(), wr(), ta(), _z(), au(), Ep(), rp(), $o(), A0(), Rs(), cC(), Cze(), kt(), Js(), Gs(), ao(), Gl(), Hm(), Yi(), x2(), qn(), Ns(), _d(), Lk(), xv(), bs(), D$(), za(), E(), _z();
var Bty = 32 * 1024,
  z6x = 20,
  V6x = 128 * 1024;
function K6x(t, e) {
  return Math.max(t, e ?? 0) < V6x;
}
var Y6x = 26,
  X6x = 34,
  Q6x = 74;
function Uty(t) {
  const e = [];
  let n = t >>> 0;
  for (; n > 127;) e.push(n & 127 | 128), n >>>= 7;
  return e.push(n & 127), new Uint8Array(e);
}
function ndu(t, e) {
  const n = Uty(t),
    i = Uty(e),
    r = new Uint8Array(n.byteLength + i.byteLength);
  return r.set(n, 0), r.set(i, n.byteLength), r;
}
function Z6x(t) {
  let e = 0;
  for (let n = 0; n < t.length; n++) {
    const i = t.charCodeAt(n);
    if (i <= 127) e += 1;else if (i <= 2047) e += 2;else if (i >= 55296 && i <= 56319) {
      const r = n + 1 < t.length ? t.charCodeAt(n + 1) : 0;
      r >= 56320 && r <= 57343 ? (e += 4, n++) : e += 3;
    } else e += 3;
  }
  return e;
}
function Sio(t) {
  let e = 0;
  for (const r of t) e += r.byteLength;
  const n = new Uint8Array(e);
  let i = 0;
  for (const r of t) n.set(r, i), i += r.byteLength;
  return n;
}
function* J6x(t, e = {}) {
  const n = e.yieldCheckBytes ?? Bty,
    i = e.maxBlockingMs ?? z6x;
  let r = performance.now();
  function s(p) {
    return p < n ? !1 : i === 0 ? !0 : performance.now() - r >= i;
  }
  function o() {
    r = performance.now();
  }
  let a = [],
    l = 0;
  const c = {
      sessionId: t.sessionId,
      modelUuid: t.modelUuid,
      startingModelValue: void 0,
      startingModelVersion: t.startingModelVersion,
      relativePath: t.relativePath,
      uri: t.uri,
      clientVersion: t.clientVersion,
      clientCommit: t.clientCommit,
      modelChangesMayBeOutOfOrder: t.modelChangesMayBeOutOfOrder,
      privacyModeStatus: t.privacyModeStatus,
      timeOrigin: t.timeOrigin,
      changes: [],
      sessionEvents: [],
      events: []
    },
    u = new Soi(c).toBinary();
  a.push(u), l += u.byteLength;
  const d = t.changes ?? [];
  for (const p of d) {
    const f = new REr(p).toBinary(),
      g = ndu(X6x, f.byteLength),
      _ = g.byteLength + f.byteLength;
    a.push(g), a.push(f), l += _, s(l) && (yield Sio(a), a = [], l = 0, o());
  }
  const h = t.sessionEvents ?? [];
  for (const p of h) {
    const f = new jGo(p).toBinary(),
      g = ndu(Q6x, f.byteLength),
      _ = g.byteLength + f.byteLength;
    a.push(g), a.push(f), l += _, s(l) && (yield Sio(a), a = [], l = 0, o());
  }
  if (t.startingModelValue) {
    const p = t.startingModelValue,
      f = Z6x(p),
      g = ndu(Y6x, f),
      _ = new TextEncoder();
    let b = 0,
      y = !0;
    for (; b < p.length;) {
      let S = Math.min(b + n, p.length);
      if (S < p.length) {
        const T = p.charCodeAt(S - 1);
        T >= 55296 && T <= 56319 && S++;
      }
      const k = p.slice(b, S),
        w = _.encode(k);
      if (y) {
        const T = new Uint8Array(g.byteLength + w.byteLength);
        T.set(g, 0), T.set(w, g.byteLength), a.push(T), l += T.byteLength, y = !1;
      } else a.push(w), l += w.byteLength;
      b = S, s(l) && (yield Sio(a), a = [], l = 0, o());
    }
  }
  l > 0 && (yield Sio(a));
}
function jty(t, e) {
  return `${t.sessionId}::${t.modelUuid}::${t.relativePath}::${e ?? 0}::${performance.now()}`;
}
var idu = [Mt.file, Mt.untitled, Mt.vscodeRemote],
  e5x = new Set(["composer-diff-temp-original", "composer-diff-temp-modified"]),
  $ty = 256e3,
  t5x = 1e6,
  yer = 1e6,
  n5x = 1e5,
  i5x = 12,
  r5x = 60 * 1e3,
  Hty = 1e3,
  kio = 4e3,
  Wty = 600 * 1e3,
  s5x = 1 / 0,
  Gty = 10 * 1e3,
  o5x = .01,
  qty = 500;
async function a5x(t, e) {
  return await Promise.race([t, new Promise(n => setTimeout(() => n(void 0), e))]);
}