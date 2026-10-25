function createCmapTable(e, t, a) {
  const r = function getRanges(e, t, a) {
      const r = [];
      for (const t in e) e[t] >= a || r.push({
        fontCharCode: 0 | t,
        glyphId: e[t]
      });
      if (t) for (const [e, i] of t) i >= a || r.push({
        fontCharCode: e,
        glyphId: i
      });
      0 === r.length && r.push({
        fontCharCode: 0,
        glyphId: 0
      });
      r.sort((e, t) => e.fontCharCode - t.fontCharCode);
      const i = [],
        n = r.length;
      for (let e = 0; e < n;) {
        const t = r[e].fontCharCode,
          a = [r[e].glyphId];
        ++e;
        let s = t;
        for (; e < n && s + 1 === r[e].fontCharCode;) {
          a.push(r[e].glyphId);
          ++s;
          ++e;
          if (65535 === s) break;
        }
        i.push([t, s, a]);
      }
      return i;
    }(e, t, a),
    i = r.at(-1)[1] > 65535 ? 2 : 1;
  let n,
    s,
    o,
    c,
    l = "\0\0" + string16(i) + "\0\0" + string32(4 + 8 * i);
  for (n = r.length - 1; n >= 0 && !(r[n][0] <= 65535); --n);
  const h = n + 1;
  r[n][0] < 65535 && 65535 === r[n][1] && (r[n][1] = 65534);
  const u = r[n][1] < 65535 ? 1 : 0,
    d = h + u,
    f = OpenTypeFileBuilder.getSearchParams(d, 2);
  let g,
    p,
    m,
    b,
    y = "",
    w = "",
    x = "",
    S = "",
    k = "",
    C = 0;
  for (n = 0, s = h; n < s; n++) {
    g = r[n];
    p = g[0];
    m = g[1];
    y += string16(p);
    w += string16(m);
    b = g[2];
    let e = !0;
    for (o = 1, c = b.length; o < c; ++o) if (b[o] !== b[o - 1] + 1) {
      e = !1;
      break;
    }
    if (e) {
      x += string16(b[0] - p & 65535);
      S += string16(0);
    } else {
      const e = 2 * (d - n) + 2 * C;
      C += m - p + 1;
      x += string16(0);
      S += string16(e);
      for (o = 0, c = b.length; o < c; ++o) k += string16(b[o]);
    }
  }
  if (u > 0) {
    w += "ÿÿ";
    y += "ÿÿ";
    x += "\0";
    S += "\0\0";
  }
  const v = "\0\0" + string16(2 * d) + string16(f.range) + string16(f.entry) + string16(f.rangeShift) + w + "\0\0" + y + x + S + k;
  let F = "",
    T = "";
  if (i > 1) {
    l += "\0\0\n" + string32(4 + 8 * i + 4 + v.length);
    F = "";
    for (n = 0, s = r.length; n < s; n++) {
      g = r[n];
      p = g[0];
      b = g[2];
      let e = b[0];
      for (o = 1, c = b.length; o < c; ++o) if (b[o] !== b[o - 1] + 1) {
        m = g[0] + o - 1;
        F += string32(p) + string32(m) + string32(e);
        p = m + 1;
        e = b[o];
      }
      F += string32(p) + string32(g[1]) + string32(e);
    }
    T = "\0\f\0\0" + string32(F.length + 16) + "\0\0\0\0" + string32(F.length / 12);
  }
  return l + "\0" + string16(v.length + 4) + v + T + F;
}
function createOS2Table(e, t, a) {
  a ||= {
    unitsPerEm: 0,
    yMax: 0,
    yMin: 0,
    ascent: 0,
    descent: 0
  };
  let r = 0,
    i = 0,
    n = 0,
    s = 0,
    o = null,
    c = 0,
    l = -1;
  if (t) {
    for (let e in t) {
      e |= 0;
      (o > e || !o) && (o = e);
      c < e && (c = e);
      l = getUnicodeRangeFor(e, l);
      if (l < 32) r |= 1 << l;else if (l < 64) i |= 1 << l - 32;else if (l < 96) n |= 1 << l - 64;else {
        if (!(l < 123)) throw new FormatError("Unicode ranges Bits > 123 are reserved for internal usage");
        s |= 1 << l - 96;
      }
    }
    c > 65535 && (c = 65535);
  } else {
    o = 0;
    c = 255;
  }
  const h = e.bbox || [0, 0, 0, 0],
    u = a.unitsPerEm || (e.fontMatrix ? 1 / Math.max(...e.fontMatrix.slice(0, 4).map(Math.abs)) : 1e3),
    d = e.ascentScaled ? 1 : u / ti,
    f = a.ascent || Math.round(d * (e.ascent || h[3]));
  let g = a.descent || Math.round(d * (e.descent || h[1]));
  g > 0 && e.descent > 0 && h[1] < 0 && (g = -g);
  const p = a.yMax || f,
    m = -a.yMin || -g;
  return "\0$ô\0\0\0»\0\0\0»\0\0ß\x001\0\0\0\0" + String.fromCharCode(e.fixedPitch ? 9 : 0) + "\0\0\0\0\0\0" + string32(r) + string32(i) + string32(n) + string32(s) + "*21*" + string16(e.italicAngle ? 1 : 0) + string16(o || e.firstChar) + string16(c || e.lastChar) + string16(f) + string16(g) + "\0d" + string16(p) + string16(m) + "\0\0\0\0\0\0\0\0" + string16(e.xHeight) + string16(e.capHeight) + string16(0) + string16(o || e.firstChar) + "\0";
}
function createPostTable(e) {
  return "\0\0\0" + string32(Math.floor(65536 * e.italicAngle)) + "\0\0\0\0" + string32(e.fixedPitch ? 1 : 0) + "\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0";
}
function createPostscriptName(e) {
  return e.replaceAll(/[^\x21-\x7E]|[[\](){}<>/%]/g, "").slice(0, 63);
}
function createNameTable(e, t) {
  t || (t = [[], []]);
  const a = [t[0][0] || "Original licence", t[0][1] || e, t[0][2] || "Unknown", t[0][3] || "uniqueID", t[0][4] || e, t[0][5] || "Version 0.11", t[0][6] || createPostscriptName(e), t[0][7] || "Unknown", t[0][8] || "Unknown", t[0][9] || "Unknown"],
    r = [];
  let i, n, s, o, c;
  for (i = 0, n = a.length; i < n; i++) {
    c = t[1][i] || a[i];
    const e = [];
    for (s = 0, o = c.length; s < o; s++) e.push(string16(c.charCodeAt(s)));
    r.push(e.join(""));
  }
  const l = [a, r],
    h = ["\0", "\0"],
    u = ["\0\0", "\0"],
    d = ["\0\0", "\t"],
    f = a.length * h.length;
  let g = "\0\0" + string16(f) + string16(12 * f + 6),
    p = 0;
  for (i = 0, n = h.length; i < n; i++) {
    const e = l[i];
    for (s = 0, o = e.length; s < o; s++) {
      c = e[s];
      g += h[i] + u[i] + d[i] + string16(s) + string16(c.length) + string16(p);
      p += c.length;
    }
  }
  g += a.join("") + r.join("");
  return g;
}