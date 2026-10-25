var $o,
  fr,
  gg = Z(() => {
    "use strict";

    $o = class t {
      constructor(e, n, i, r) {
        this._uri = e, this._languageId = n, this._version = i, this._content = r, this._lineOffsets = void 0;
      }
      get uri() {
        return this._uri;
      }
      get languageId() {
        return this._languageId;
      }
      get version() {
        return this._version;
      }
      getText(e) {
        if (e) {
          let n = this.offsetAt(e.start),
            i = this.offsetAt(e.end);
          return this._content.substring(n, i);
        }
        return this._content;
      }
      update(e, n) {
        for (let i of e) if (t.isIncremental(i)) {
          let r = bg(i.range),
            s = this.offsetAt(r.start),
            a = this.offsetAt(r.end);
          this._content = this._content.substring(0, s) + i.text + this._content.substring(a, this._content.length);
          let o = Math.max(r.start.line, 0),
            l = Math.max(r.end.line, 0),
            c = this._lineOffsets,
            h = mg(i.text, !1, s);
          if (l - o === h.length) for (let w = 0, y = h.length; w < y; w++) c[w + o + 1] = h[w];else h.length < 1e4 ? c.splice(o + 1, l - o, ...h) : this._lineOffsets = c = c.slice(0, o + 1).concat(h, c.slice(l + 1));
          let m = i.text.length - (a - s);
          if (m !== 0) for (let w = o + 1 + h.length, y = c.length; w < y; w++) c[w] = c[w] + m;
        } else if (t.isFull(i)) this._content = i.text, this._lineOffsets = void 0;else throw new Error("Unknown change event received");
        this._version = n;
      }
      getLineOffsets() {
        return this._lineOffsets === void 0 && (this._lineOffsets = mg(this._content, !0)), this._lineOffsets;
      }
      positionAt(e) {
        e = Math.max(Math.min(e, this._content.length), 0);
        let n = this.getLineOffsets(),
          i = 0,
          r = n.length;
        if (r === 0) return {
          line: 0,
          character: e
        };
        for (; i < r;) {
          let a = Math.floor((i + r) / 2);
          n[a] > e ? r = a : i = a + 1;
        }
        let s = i - 1;
        return e = this.ensureBeforeEOL(e, n[s]), {
          line: s,
          character: e - n[s]
        };
      }
      offsetAt(e) {
        let n = this.getLineOffsets();
        if (e.line >= n.length) return this._content.length;
        if (e.line < 0) return 0;
        let i = n[e.line];
        if (e.character <= 0) return i;
        let r = e.line + 1 < n.length ? n[e.line + 1] : this._content.length,
          s = Math.min(i + e.character, r);
        return this.ensureBeforeEOL(s, i);
      }
      ensureBeforeEOL(e, n) {
        for (; e > n && fg(this._content.charCodeAt(e - 1));) e--;
        return e;
      }
      get lineCount() {
        return this.getLineOffsets().length;
      }
      static isIncremental(e) {
        let n = e;
        return n != null && typeof n.text == "string" && n.range !== void 0 && (n.rangeLength === void 0 || typeof n.rangeLength == "number");
      }
      static isFull(e) {
        let n = e;
        return n != null && typeof n.text == "string" && n.range === void 0 && n.rangeLength === void 0;
      }
    };
    (function (t) {
      function e(r, s, a, o) {
        return new $o(r, s, a, o);
      }
      t.create = e;
      function n(r, s, a) {
        if (r instanceof $o) return r.update(s, a), r;
        throw new Error("TextDocument.update: document must be created by TextDocument.create");
      }
      t.update = n;
      function i(r, s) {
        let a = r.getText(),
          o = Rh(s.map(hS), (h, m) => {
            let w = h.range.start.line - m.range.start.line;
            return w === 0 ? h.range.start.character - m.range.start.character : w;
          }),
          l = 0,
          c = [];
        for (let h of o) {
          let m = r.offsetAt(h.range.start);
          if (m < l) throw new Error("Overlapping edit");
          m > l && c.push(a.substring(l, m)), h.newText.length && c.push(h.newText), l = r.offsetAt(h.range.end);
        }
        return c.push(a.substr(l)), c.join("");
      }
      t.applyEdits = i;
    })(fr || (fr = {}));
  });
var wg,
  Ye,
  Et = Z(() => {
    "use strict";

    Kr();
    gg();
    (function (t) {
      t.LATEST = {
        textDocument: {
          completion: {
            completionItem: {
              documentationFormat: [at.Markdown, at.PlainText]
            }
          },
          hover: {
            contentFormat: [at.Markdown, at.PlainText]
          }
        }
      };
    })(wg || (wg = {}));
    (function (t) {
      t[t.Unknown = 0] = "Unknown", t[t.File = 1] = "File", t[t.Directory = 2] = "Directory", t[t.SymbolicLink = 64] = "SymbolicLink";
    })(Ye || (Ye = {}));
  });
function _g(t) {
  switch (t) {
    case "nonstandard":
      return `\u{1F6A8}\uFE0F Property is nonstandard. Avoid using it.

`;
    case "obsolete":
      return `\u{1F6A8}\uFE0F\uFE0F\uFE0F Property is obsolete. Avoid using it.

`;
    default:
      return "";
  }
}
function Sg(t, e) {
  if (t.status === "false") {
    let i = wS(e),
      r = "Limited availability across major browsers";
    return i && (r += ` (Not fully implemented in ${i})`), r;
  }
  let n = t.baseline_low_date?.split("-")[0];
  return `${t.status === "low" ? "Newly" : "Widely"} available across major browsers (Baseline since ${n})`;
}
function mS(t) {
  if (!t) return "";
  let e;
  switch (t?.status) {
    case "low":
      e = Dh.BASELINE_LOW;
      break;
    case "high":
      e = Dh.BASELINE_HIGH;
      break;
    default:
      e = Dh.BASELINE_LIMITED;
  }
  return `![Baseline icon](${e})`;
}
function Bt(t, e, n) {
  let i;
  if (e ? i = {
    kind: "markdown",
    value: bS(t, n)
  } : i = {
    kind: "plaintext",
    value: fS(t, n)
  }, i.value !== "") return i;
}
function Ph(t) {
  return t = t.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&"), t.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function fS(t, e) {
  if (!t.description || t.description === "") return "";
  if (typeof t.description != "string") return t.description.value;
  let n = "";
  if (e?.documentation !== !1) {
    let i = "";
    t.status && (i = _g(t.status), n += i), n += t.description, t.baseline && !i && (n += `

${Sg(t.baseline, t.browsers)}`), "syntax" in t && (n += `

Syntax: ${t.syntax}`);
  }
  return t.references && t.references.length > 0 && e?.references !== !1 && (n.length > 0 && (n += `

`), n += t.references.map(i => `${i.name}: ${i.url}`).join(" | ")), n;
}
function bS(t, e) {
  if (!t.description || t.description === "") return "";
  let n = "";
  if (e?.documentation !== !1) {
    let i = "";
    t.status && (i = _g(t.status), n += i), typeof t.description == "string" ? n += Ph(t.description) : n += t.description.kind === at.Markdown ? t.description.value : Ph(t.description.value), t.baseline && !i && (n += `

${mS(t.baseline)} _${Sg(t.baseline, t.browsers)}_`), "syntax" in t && t.syntax && (n += `

Syntax: ${Ph(t.syntax)}`);
  }
  return t.references && t.references.length > 0 && e?.references !== !1 && (n.length > 0 && (n += `

`), n += t.references.map(i => `[${i.name}](${i.url})`).join(" | ")), n;
}
function wS(t) {
  if (!t) return "";
  let e = new Map(Object.entries(pS));
  for (let n of t) {
    let i = uS.exec(n);
    if (!i) continue;
    let r = i[1];
    e.delete(r);
  }
  return gS.format(Object.values(Array.from(e.entries()).reduce((n, [i, r]) => r.name in n || i === "E" ? (n[r.name] = r.name, n) : (n[r.name] = `${r.name} on ${r.platform}`, n), {})));
}
var pS,
  uS,
  Dh,
  gS,
  yg = Z(() => {
    "use strict";

    Et();
    pS = {
      C: {
        name: "Chrome",
        platform: "desktop"
      },
      CA: {
        name: "Chrome",
        platform: "Android"
      },
      E: {
        name: "Edge",
        platform: "desktop"
      },
      FF: {
        name: "Firefox",
        platform: "desktop"
      },
      FFA: {
        name: "Firefox",
        platform: "Android"
      },
      S: {
        name: "Safari",
        platform: "macOS"
      },
      SM: {
        name: "Safari",
        platform: "iOS"
      }
    }, uS = /(E|FFA|FF|SM|S|CA|C|IE|O)([\d|\.]+)?/, Dh = {
      BASELINE_LIMITED: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTAiIHZpZXdCb3g9IjAgMCA1NDAgMzAwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxzdHlsZT4KICAgIC5ncmF5LXNoYXBlIHsKICAgICAgZmlsbDogI0M2QzZDNjsgLyogTGlnaHQgbW9kZSAqLwogICAgfQoKICAgIEBtZWRpYSAocHJlZmVycy1jb2xvci1zY2hlbWU6IGRhcmspIHsKICAgICAgLmdyYXktc2hhcGUgewogICAgICAgIGZpbGw6ICM1NjU2NTY7IC8qIERhcmsgbW9kZSAqLwogICAgICB9CiAgICB9CiAgPC9zdHlsZT4KICA8cGF0aCBkPSJNMTUwIDBMMjQwIDkwTDIxMCAxMjBMMTIwIDMwTDE1MCAwWiIgZmlsbD0iI0YwOTQwOSIvPgogIDxwYXRoIGQ9Ik00MjAgMzBMNTQwIDE1MEw0MjAgMjcwTDM5MCAyNDBMNDgwIDE1MEwzOTAgNjBMNDIwIDMwWiIgY2xhc3M9ImdyYXktc2hhcGUiLz4KICA8cGF0aCBkPSJNMzMwIDE4MEwzMDAgMjEwTDM5MCAzMDBMNDIwIDI3MEwzMzAgMTgwWiIgZmlsbD0iI0YwOTQwOSIvPgogIDxwYXRoIGQ9Ik0xMjAgMzBMMTUwIDYwTDYwIDE1MEwxNTAgMjQwTDEyMCAyNzBMMCAxNTBMMTIwIDMwWiIgY2xhc3M9ImdyYXktc2hhcGUiLz4KICA8cGF0aCBkPSJNMzkwIDBMNDIwIDMwTDE1MCAzMDBMMTIwIDI3MEwzOTAgMFoiIGZpbGw9IiNGMDk0MDkiLz4KPC9zdmc+",
      BASELINE_LOW: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTAiIHZpZXdCb3g9IjAgMCA1NDAgMzAwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxzdHlsZT4KICAgIC5ibHVlLXNoYXBlIHsKICAgICAgZmlsbDogI0E4QzdGQTsgLyogTGlnaHQgbW9kZSAqLwogICAgfQoKICAgIEBtZWRpYSAocHJlZmVycy1jb2xvci1zY2hlbWU6IGRhcmspIHsKICAgICAgLmJsdWUtc2hhcGUgewogICAgICAgIGZpbGw6ICMyRDUwOUU7IC8qIERhcmsgbW9kZSAqLwogICAgICB9CiAgICB9CgogICAgLmRhcmtlci1ibHVlLXNoYXBlIHsKICAgICAgICBmaWxsOiAjMUI2RUYzOwogICAgfQoKICAgIEBtZWRpYSAocHJlZmVycy1jb2xvci1zY2hlbWU6IGRhcmspIHsKICAgICAgICAuZGFya2VyLWJsdWUtc2hhcGUgewogICAgICAgICAgICBmaWxsOiAjNDE4NUZGOwogICAgICAgIH0KICAgIH0KCiAgPC9zdHlsZT4KICA8cGF0aCBkPSJNMTUwIDBMMTgwIDMwTDE1MCA2MEwxMjAgMzBMMTUwIDBaIiBjbGFzcz0iYmx1ZS1zaGFwZSIvPgogIDxwYXRoIGQ9Ik0yMTAgNjBMMjQwIDkwTDIxMCAxMjBMMTgwIDkwTDIxMCA2MFoiIGNsYXNzPSJibHVlLXNoYXBlIi8+CiAgPHBhdGggZD0iTTQ1MCA2MEw0ODAgOTBMNDUwIDEyMEw0MjAgOTBMNDUwIDYwWiIgY2xhc3M9ImJsdWUtc2hhcGUiLz4KICA8cGF0aCBkPSJNNTEwIDEyMEw1NDAgMTUwTDUxMCAxODBMNDgwIDE1MEw1MTAgMTIwWiIgY2xhc3M9ImJsdWUtc2hhcGUiLz4KICA8cGF0aCBkPSJNNDUwIDE4MEw0ODAgMjEwTDQ1MCAyNDBMNDIwIDIxMEw0NTAgMTgwWiIgY2xhc3M9ImJsdWUtc2hhcGUiLz4KICA8cGF0aCBkPSJNMzkwIDI0MEw0MjAgMjcwTDM5MCAzMDBMMzYwIDI3MEwzOTAgMjQwWiIgY2xhc3M9ImJsdWUtc2hhcGUiLz4KICA8cGF0aCBkPSJNMzMwIDE4MEwzNjAgMjEwTDMzMCAyNDBMMzAwIDIxMEwzMzAgMTgwWiIgY2xhc3M9ImJsdWUtc2hhcGUiLz4KICA8cGF0aCBkPSJNOTAgNjBMMTIwIDkwTDkwIDEyMEw2MCA5MEw5MCA2MFoiIGNsYXNzPSJibHVlLXNoYXBlIi8+CiAgPHBhdGggZD0iTTM5MCAwTDQyMCAzMEwxNTAgMzAwTDAgMTUwTDMwIDEyMEwxNTAgMjQwTDM5MCAwWiIgY2xhc3M9ImRhcmtlci1ibHVlLXNoYXBlIi8+Cjwvc3ZnPg==",
      BASELINE_HIGH: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTAiIHZpZXdCb3g9IjAgMCA1NDAgMzAwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxzdHlsZT4KICAgIC5ncmVlbi1zaGFwZSB7CiAgICAgIGZpbGw6ICNDNEVFRDA7IC8qIExpZ2h0IG1vZGUgKi8KICAgIH0KCiAgICBAbWVkaWEgKHByZWZlcnMtY29sb3Itc2NoZW1lOiBkYXJrKSB7CiAgICAgIC5ncmVlbi1zaGFwZSB7CiAgICAgICAgZmlsbDogIzEyNTIyNTsgLyogRGFyayBtb2RlICovCiAgICAgIH0KICAgIH0KICA8L3N0eWxlPgogIDxwYXRoIGQ9Ik00MjAgMzBMMzkwIDYwTDQ4MCAxNTBMMzkwIDI0MEwzMzAgMTgwTDMwMCAyMTBMMzkwIDMwMEw1NDAgMTUwTDQyMCAzMFoiIGNsYXNzPSJncmVlbi1zaGFwZSIvPgogIDxwYXRoIGQ9Ik0xNTAgMEwzMCAxMjBMNjAgMTUwTDE1MCA2MEwyMTAgMTIwTDI0MCA5MEwxNTAgMFoiIGNsYXNzPSJncmVlbi1zaGFwZSIvPgogIDxwYXRoIGQ9Ik0zOTAgMEw0MjAgMzBMMTUwIDMwMEwwIDE1MEwzMCAxMjBMMTUwIDI0MEwzOTAgMFoiIGZpbGw9IiMxRUE0NDYiLz4KPC9zdmc+"
    };
    gS = new Intl.ListFormat("en", {
      style: "long",
      type: "disjunction"
    });
  });
function He(t, e, n = 0, i = 1) {
  let s = t.getText().match(/^([-+]?[0-9]*\.?[0-9]+)(%?)$/);
  if (s) {
    s[2] && (e = 100);
    let a = parseFloat(s[1]) / e;
    if (a >= n && a <= i) return a;
  }
  throw new Error();
}
function Uo(t) {
  let e = t.getText();
  if (e === "none") return 0;
  let n = /^(?<numberString>[-+]?[0-9]*\.?[0-9]+)(?<unit>deg|rad|grad|turn)?$/iu.exec(e);
  if (n?.groups?.numberString) {
    let i = Number.parseFloat(n.groups.numberString);
    if (!Number.isNaN(i)) switch (n.groups.unit) {
      case "deg":
        return i % _i;
      case "grad":
        return i * FS % _i;
      case "rad":
        return i * Ag % _i;
      case "turn":
        return i * _i % _i;
      default:
        return i % _i;
    }
  }
  throw new Error(`Failed to parse '${e}' as angle`);
}
function Eg(t) {
  let e = t.getName();
  return e ? SS.test(e) : !1;
}
function Oh(t) {
  return _S.test(t) || yS.test(t) || vS.test(t);
}
function Pe(t) {
  return t < vg ? 0 : t <= CS ? t - vg : (t < Bo && (t += Bo - xS), t >= Bo && t <= AS ? t - Bo + 10 : 0);
}
function Fg(t) {
  if (t[0] !== "#") return null;
  switch (t.length) {
    case 4:
      return {
        red: Pe(t.charCodeAt(1)) * 17 / 255,
        green: Pe(t.charCodeAt(2)) * 17 / 255,
        blue: Pe(t.charCodeAt(3)) * 17 / 255,
        alpha: 1
      };
    case 5:
      return {
        red: Pe(t.charCodeAt(1)) * 17 / 255,
        green: Pe(t.charCodeAt(2)) * 17 / 255,
        blue: Pe(t.charCodeAt(3)) * 17 / 255,
        alpha: Pe(t.charCodeAt(4)) * 17 / 255
      };
    case 7:
      return {
        red: (Pe(t.charCodeAt(1)) * 16 + Pe(t.charCodeAt(2))) / 255,
        green: (Pe(t.charCodeAt(3)) * 16 + Pe(t.charCodeAt(4))) / 255,
        blue: (Pe(t.charCodeAt(5)) * 16 + Pe(t.charCodeAt(6))) / 255,
        alpha: 1
      };
    case 9:
      return {
        red: (Pe(t.charCodeAt(1)) * 16 + Pe(t.charCodeAt(2))) / 255,
        green: (Pe(t.charCodeAt(3)) * 16 + Pe(t.charCodeAt(4))) / 255,
        blue: (Pe(t.charCodeAt(5)) * 16 + Pe(t.charCodeAt(6))) / 255,
        alpha: (Pe(t.charCodeAt(7)) * 16 + Pe(t.charCodeAt(8))) / 255
      };
  }
  return null;
}
function kg(t, e, n, i = 1) {
  if (t = t / 60, e === 0) return {
    red: n,
    green: n,
    blue: n,
    alpha: i
  };
  {
    let r = (o, l, c) => {
        for (; c < 0;) c += 6;
        for (; c >= 6;) c -= 6;
        return c < 1 ? (l - o) * c + o : c < 3 ? l : c < 4 ? (l - o) * (4 - c) + o : o;
      },
      s = n <= .5 ? n * (e + 1) : n + e - n * e,
      a = n * 2 - s;
    return {
      red: r(a, s, t + 2),
      green: r(a, s, t),
      blue: r(a, s, t - 2),
      alpha: i
    };
  }
}
function Ih(t) {
  let e = t.red,
    n = t.green,
    i = t.blue,
    r = t.alpha,
    s = Math.max(e, n, i),
    a = Math.min(e, n, i),
    o = 0,
    l = 0,
    c = (a + s) / 2,
    h = s - a;
  if (h > 0) {
    switch (l = Math.min(c <= .5 ? h / (2 * c) : h / (2 - 2 * c), 1), s) {
      case e:
        o = (n - i) / h + (n < i ? 6 : 0);
        break;
      case n:
        o = (i - e) / h + 2;
        break;
      case i:
        o = (e - n) / h + 4;
        break;
    }
    o *= 60, o = Math.round(o);
  }
  return {
    h: o,
    s: l,
    l: c,
    a: r
  };
}
function ES(t, e, n, i = 1) {
  if (e + n >= 1) {
    let l = e / (e + n);
    return {
      red: l,
      green: l,
      blue: l,
      alpha: i
    };
  }
  let r = kg(t, 1, .5, i),
    s = r.red;
  s *= 1 - e - n, s += e;
  let a = r.green;
  a *= 1 - e - n, a += e;
  let o = r.blue;
  return o *= 1 - e - n, o += e, {
    red: s,
    green: a,
    blue: o,
    alpha: i
  };
}
function Mg(t) {
  let e = Ih(t),
    n = Math.min(t.red, t.green, t.blue),
    i = 1 - Math.max(t.red, t.green, t.blue);
  return {
    h: e.h,
    w: n,
    b: i,
    a: e.a
  };
}
function kS(t) {
  let e = {
    x: 0,
    y: 0,
    z: 0,
    alpha: t.alpha ?? 1
  };
  e.y = (t.l + 16) / 116, e.x = t.a / 500 + e.y, e.z = e.y - t.b / 200;
  let n;
  for (n in e) {
    let i = e[n] * e[n] * e[n];
    i > .008856 ? e[n] = i : e[n] = (e[n] - 16 / 116) / 7.787;
  }
  return e.x = e.x * 95.047, e.y = e.y * 100, e.z = e.z * 108.883, e;
}
function MS(t) {
  let e = t.l + .3963377774 * t.a + .2158037573 * t.b,
    n = t.l - .1055613458 * t.a - .0638541728 * t.b,
    i = t.l - .0894841775 * t.a - 1.291485548 * t.b,
    r = e ** 3,
    s = n ** 3,
    a = i ** 3,
    o = 1.2270138511 * r - .5577999807 * s + .281256149 * a,
    l = -.0405801784 * r + 1.1122568696 * s - .0716766787 * a,
    c = -.0763812845 * r - .4214819784 * s + 1.5861632204 * a;
  return {
    x: o * 100,
    y: l * 100,
    z: c * 100,
    alpha: t.alpha ?? 1
  };
}
function RS(t) {
  let e = t.x / 100,
    n = t.y / 100,
    i = t.z / 100,
    r = 3.2406254773200533 * e - 1.5372079722103187 * n - .4986285986982479 * i,
    s = -.9689307147293197 * e + 1.8757560608852415 * n + .041517523842953964 * i,
    a = .055710120445510616 * e + -.2040210505984867 * n + 1.0569959422543882 * i,
    o = l => l <= .0031308 ? 12.92 * l : Math.min(1.055 * Math.pow(l, 1 / 2.4) - .055, 1);
  return {
    red: Math.round(o(r) * 255),
    blue: Math.round(o(a) * 255),
    green: Math.round(o(s) * 255),
    alpha: t.alpha
  };
}
function Rg(t) {
  let e = t.red,
    n = t.green,
    i = t.blue;
  e > .04045 ? e = Math.pow((e + .055) / 1.055, 2.4) : e = e / 12.92, n > .04045 ? n = Math.pow((n + .055) / 1.055, 2.4) : n = n / 12.92, i > .04045 ? i = Math.pow((i + .055) / 1.055, 2.4) : i = i / 12.92, e = e * 100, n = n * 100, i = i * 100;
  let r = e * .4124 + n * .3576 + i * .1805,
    s = e * .2126 + n * .7152 + i * .0722,
    a = e * .0193 + n * .1192 + i * .9505;
  return {
    x: r,
    y: s,
    z: a,
    alpha: t.alpha
  };
}
function DS(t, e = !0) {
  let s = t.x / 95.047,
    a = t.y / 100,
    o = t.z / 108.883;
  s > .008856 ? s = Math.pow(s, 1 / 3) : s = 7.787 * s + 16 / 116, a > .008856 ? a = Math.pow(a, 1 / 3) : a = 7.787 * a + 16 / 116, o > .008856 ? o = Math.pow(o, 1 / 3) : o = 7.787 * o + 16 / 116;
  let l = 116 * a - 16,
    c = 500 * (s - a),
    h = 200 * (a - o);
  return e ? {
    l: Math.round((l + Number.EPSILON) * 100) / 100,
    a: Math.round((c + Number.EPSILON) * 100) / 100,
    b: Math.round((h + Number.EPSILON) * 100) / 100,
    alpha: t.alpha
  } : {
    l,
    a: c,
    b: h,
    alpha: t.alpha
  };
}
function PS(t, e = !0) {
  let n = t.x / 100,
    i = t.y / 100,
    r = t.z / 100,
    s = .8189330101 * n + .3618667424 * i - .1288597137 * r,
    a = .0329845436 * n + .9293118715 * i + .0361456387 * r,
    o = .0482003018 * n + .2643662691 * i + .633851707 * r,
    l = Math.cbrt(s),
    c = Math.cbrt(a),
    h = Math.cbrt(o),
    m = .2104542553 * l + .793617785 * c - .0040720468 * h,
    w = 1.9779984951 * l - 2.428592205 * c + .4505937099 * h,
    y = .0259040371 * l + .7827717662 * c - .808675766 * h;
  return e ? {
    l: Number(m.toFixed(5)),
    a: Number(w.toFixed(5)),
    b: Number(y.toFixed(5)),
    alpha: t.alpha
  } : {
    l: m,
    a: w,
    b: y,
    alpha: t.alpha
  };
}
function Th(t, e = !0) {
  let n = Rg(t);
  return DS(n, e);
}
function zh(t, e = !0) {
  let n = Rg(t),
    i = PS(n, e);
  return {
    ...i,
    l: i.l * 100
  };
}
function Dg(t) {
  let e = Math.sqrt(Math.pow(t.a, 2) + Math.pow(t.b, 2)),
    n = Math.atan2(t.b, t.a) * Ag;
  for (; n < 0;) n = n + 360;
  return {
    l: t.l,
    c: e,
    h: n,
    alpha: t.alpha
  };
}
function Pg(t) {
  let e = Th(t, !1),
    n = Dg(e);
  return {
    l: Math.round((n.l + Number.EPSILON) * 100) / 100,
    c: Math.round((n.c + Number.EPSILON) * 100) / 100,
    h: Math.round((n.h + Number.EPSILON) * 100) / 100,
    alpha: n.alpha
  };
}
function Og(t) {
  let e = zh(t, !1),
    n = Dg(e);
  return {
    l: Number(n.l.toFixed(3)),
    c: Number(n.c.toFixed(5)),
    h: Number(n.h.toFixed(3)),
    alpha: n.alpha
  };
}
function Ig(t, e) {
  let n = e(t),
    i = RS(n);
  return {
    red: (i.red >= 0 ? Math.min(i.red, 255) : 0) / 255,
    green: (i.green >= 0 ? Math.min(i.green, 255) : 0) / 255,
    blue: (i.blue >= 0 ? Math.min(i.blue, 255) : 0) / 255,
    alpha: t.alpha ?? 1
  };
}
function Tg(t, e, n, i = 1) {
  return Ig({
    l: t,
    a: e,
    b: n,
    alpha: i
  }, kS);
}
function zg(t, e, n, i = 1) {
  return Ig({
    l: t,
    a: e,
    b: n,
    alpha: i
  }, MS);
}
function Ng(t, e, n, i = 1) {
  return {
    l: t,
    a: e * Math.cos(n * Cg),
    b: e * Math.sin(n * Cg),
    alpha: i
  };
}
function OS(t, e, n, i = 1) {
  let r = Ng(t, e, n, i);
  return Tg(r.l, r.a, r.b, i);
}
function IS(t, e, n, i = 1) {
  let r = Ng(t, e, n, i);
  return zg(r.l, r.a, r.b, i);
}
function Wg(t) {
  if (t.type === u.HexColorValue) {
    let e = t.getText();
    return Fg(e);
  } else if (t.type === u.Function) {
    let e = t,
      n = e.getName(),
      i = e.getArguments().getChildren();
    if (i.length === 1) {
      let r = i[0].getChildren();
      if (r.length === 1 && r[0].type === u.Expression && (i = r[0].getChildren(), i.length === 3)) {
        let s = i[2];
        if (s instanceof Zn) {
          let a = s.getLeft(),
            o = s.getRight(),
            l = s.getOperator();
          a && o && l && l.matches("/") && (i = [i[0], i[1], a, o]);
        }
      }
    }
    if (!n || i.length < 3 || i.length > 4) return null;
    try {
      let r = i.length === 4 ? He(i[3], 1) : 1;
      switch (n) {
        case "rgb":
        case "rgba":
          return {
            red: He(i[0], 255),
            green: He(i[1], 255),
            blue: He(i[2], 255),
            alpha: r
          };
        case "hsl":
        case "hsla":
          {
            let s = Uo(i[0]),
              a = He(i[1], 100),
              o = He(i[2], 100);
            return kg(s, a, o, r);
          }
        case "hwb":
          {
            let s = Uo(i[0]),
              a = He(i[1], 100),
              o = He(i[2], 100);
            return ES(s, a, o, r);
          }
        case "lab":
          {
            let s = He(i[0], 100),
              a = He(i[1], 125, -1),
              o = He(i[2], 125, -1);
            return Tg(s * 100, a * 125, o * 125, r);
          }
        case "lch":
          {
            let s = He(i[0], 100),
              a = He(i[1], 230),
              o = Uo(i[2]);
            return OS(s * 100, a * 230, o, r);
          }
        case "oklab":
          {
            let s = He(i[0], 1),
              a = He(i[1], .4, -1),
              o = He(i[2], .4, -1);
            return zg(s, a * .4, o * .4, r);
          }
        case "oklch":
          {
            let s = He(i[0], 1),
              a = He(i[1], .4),
              o = Uo(i[2]);
            return IS(s, a * .4, o, r);
          }
      }
    } catch {
      return null;
    }
  } else if (t.type === u.Identifier) {
    if (t.parent && t.parent.type !== u.Term) return null;
    let e = t.parent;
    if (e && e.parent && e.parent.type === u.BinaryExpression) {
      let r = e.parent;
      if (r.parent && r.parent.type === u.ListEntry && r.parent.key === r) return null;
    }
    let n = t.getText().toLowerCase();
    if (n === "none") return null;
    let i = ms[n];
    if (i) return Fg(i);
  }
  return null;
}
var Ce,
  _S,
  xg,
  SS,
  ms,
  yS,
  Vo,
  vS,
  _i,
  FS,
  Ag,
  vg,
  CS,
  xS,
  Bo,
  AS,
  Cg,
  Lg = Z(() => {
    "use strict";

    Je();
    Ce = Ge(gt()), _S = /(^#([0-9A-F]{3}){1,2}$)|(^#([0-9A-F]{4}){1,2}$)/i, xg = [{
      label: "rgb",
      func: "rgb($red, $green, $blue)",
      insertText: "rgb(${1:red}, ${2:green}, ${3:blue})",
      desc: Ce.t("Creates a Color from red, green, and blue values.")
    }, {
      label: "rgba",
      func: "rgba($red, $green, $blue, $alpha)",
      insertText: "rgba(${1:red}, ${2:green}, ${3:blue}, ${4:alpha})",
      desc: Ce.t("Creates a Color from red, green, blue, and alpha values.")
    }, {
      label: "rgb relative",
      func: "rgb(from $color $red $green $blue)",
      insertText: "rgb(from ${1:color} ${2:r} ${3:g} ${4:b})",
      desc: Ce.t("Creates a Color from the red, green, and blue values of another Color.")
    }, {
      label: "hsl",
      func: "hsl($hue, $saturation, $lightness)",
      insertText: "hsl(${1:hue}, ${2:saturation}, ${3:lightness})",
      desc: Ce.t("Creates a Color from hue, saturation, and lightness values.")
    }, {
      label: "hsla",
      func: "hsla($hue, $saturation, $lightness, $alpha)",
      insertText: "hsla(${1:hue}, ${2:saturation}, ${3:lightness}, ${4:alpha})",
      desc: Ce.t("Creates a Color from hue, saturation, lightness, and alpha values.")
    }, {
      label: "hsl relative",
      func: "hsl(from $color $hue $saturation $lightness)",
      insertText: "hsl(from ${1:color} ${2:h} ${3:s} ${4:l})",
      desc: Ce.t("Creates a Color from the hue, saturation, and lightness values of another Color.")
    }, {
      label: "hwb",
      func: "hwb($hue $white $black)",
      insertText: "hwb(${1:hue} ${2:white} ${3:black})",
      desc: Ce.t("Creates a Color from hue, white, and black values.")
    }, {
      label: "hwb relative",
      func: "hwb(from $color $hue $white $black)",
      insertText: "hwb(from ${1:color} ${2:h} ${3:w} ${4:b})",
      desc: Ce.t("Creates a Color from the hue, white, and black values of another Color.")
    }, {
      label: "lab",
      func: "lab($lightness $a $b)",
      insertText: "lab(${1:lightness} ${2:a} ${3:b})",
      desc: Ce.t("Creates a Color from lightness, a, and b values.")
    }, {
      label: "lab relative",
      func: "lab(from $color $lightness $a $b)",
      insertText: "lab(from ${1:color} ${2:l} ${3:a} ${4:b})",
      desc: Ce.t("Creates a Color from the lightness, a, and b values of another Color.")
    }, {
      label: "oklab",
      func: "oklab($lightness $a $b)",
      insertText: "oklab(${1:lightness} ${2:a} ${3:b})",
      desc: Ce.t("Creates a Color from lightness, a, and b values.")
    }, {
      label: "oklab relative",
      func: "oklab(from $color $lightness $a $b)",
      insertText: "oklab(from ${1:color} ${2:l} ${3:a} ${4:b})",
      desc: Ce.t("Creates a Color from the lightness, a, and b values of another Color.")
    }, {
      label: "lch",
      func: "lch($lightness $chroma $hue)",
      insertText: "lch(${1:lightness} ${2:chroma} ${3:hue})",
      desc: Ce.t("Creates a Color from lightness, chroma, and hue values.")
    }, {
      label: "lch relative",
      func: "lch(from $color $lightness $chroma $hue)",
      insertText: "lch(from ${1:color} ${2:l} ${3:c} ${4:h})",
      desc: Ce.t("Creates a Color from the lightness, chroma, and hue values of another Color.")
    }, {
      label: "oklch",
      func: "oklch($lightness $chroma $hue)",
      insertText: "oklch(${1:lightness} ${2:chroma} ${3:hue})",
      desc: Ce.t("Creates a Color from lightness, chroma, and hue values.")
    }, {
      label: "oklch relative",
      func: "oklch(from $color $lightness $chroma $hue)",
      insertText: "oklch(from ${1:color} ${2:l} ${3:c} ${4:h})",
      desc: Ce.t("Creates a Color from the lightness, chroma, and hue values of another Color.")
    }, {
      label: "color",
      func: "color($color-space $red $green $blue)",
      insertText: "color(${1|srgb,srgb-linear,display-p3,a98-rgb,prophoto-rgb,rec2020,xyx,xyz-d50,xyz-d65|} ${2:red} ${3:green} ${4:blue})",
      desc: Ce.t("Creates a Color in a specific color space from red, green, and blue values.")
    }, {
      label: "color relative",
      func: "color(from $color $color-space $red $green $blue)",
      insertText: "color(from ${1:color} ${2|srgb,srgb-linear,display-p3,a98-rgb,prophoto-rgb,rec2020,xyx,xyz-d50,xyz-d65|} ${3:r} ${4:g} ${5:b})",
      desc: Ce.t("Creates a Color in a specific color space from the red, green, and blue values of another Color.")
    }, {
      label: "color-mix",
      func: "color-mix(in $color-space, $color $percentage, $color $percentage)",
      insertText: "color-mix(in ${1|srgb,srgb-linear,lab,oklab,xyz,xyz-d50,xyz-d65|}, ${3:color} ${4:percentage}, ${5:color} ${6:percentage})",
      desc: Ce.t("Mix two colors together in a rectangular color space.")
    }, {
      label: "color-mix hue",
      func: "color-mix(in $color-space $interpolation-method hue, $color $percentage, $color $percentage)",
      insertText: "color-mix(in ${1|hsl,hwb,lch,oklch|} ${2|shorter hue,longer hue,increasing hue,decreasing hue|}, ${3:color} ${4:percentage}, ${5:color} ${6:percentage})",
      desc: Ce.t("Mix two colors together in a polar color space.")
    }, {
      label: "lab",
      func: "lab($lightness $channel_a $channel_b $alpha)",
      insertText: "lab(${1:lightness} ${2:a} ${3:b} ${4:alpha})",
      desc: Ce.t("css.builtin.lab", "Creates a Color from Lightness, Channel a, Channel b and alpha values.")
    }, {
      label: "lab relative",
      func: "lab(from $color $lightness $channel_a $channel_b $alpha)",
      insertText: "lab(from ${1:color} ${2:lightness} ${3:channel_a} ${4:channel_b} ${5:alpha})",
      desc: Ce.t("css.builtin.lab", "Creates a Color from Lightness, Channel a, Channel b and alpha values of another Color.")
    }, {
      label: "lch",
      func: "lch($lightness $chrome $hue $alpha)",
      insertText: "lch(${1:lightness} ${2:chrome} ${3:hue} ${4:alpha})",
      desc: Ce.t("css.builtin.lab", "Creates a Color from Lightness, Chroma, Hue and alpha values.")
    }, {
      label: "lch relative",
      func: "lch(from $color $lightness $chrome $hue $alpha)",
      insertText: "lch(from ${1:color} ${2:lightness} ${3:chrome} ${4:hue} ${5:alpha})",
      desc: Ce.t("css.builtin.lab", "Creates a Color from Lightness, Chroma, Hue and alpha values of another Color.")
    }], SS = /^(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)$/iu, ms = {
      aliceblue: "#f0f8ff",
      antiquewhite: "#faebd7",
      aqua: "#00ffff",
      aquamarine: "#7fffd4",
      azure: "#f0ffff",
      beige: "#f5f5dc",
      bisque: "#ffe4c4",
      black: "#000000",
      blanchedalmond: "#ffebcd",
      blue: "#0000ff",
      blueviolet: "#8a2be2",
      brown: "#a52a2a",
      burlywood: "#deb887",
      cadetblue: "#5f9ea0",
      chartreuse: "#7fff00",
      chocolate: "#d2691e",
      coral: "#ff7f50",
      cornflowerblue: "#6495ed",
      cornsilk: "#fff8dc",
      crimson: "#dc143c",
      cyan: "#00ffff",
      darkblue: "#00008b",
      darkcyan: "#008b8b",
      darkgoldenrod: "#b8860b",
      darkgray: "#a9a9a9",
      darkgrey: "#a9a9a9",
      darkgreen: "#006400",
      darkkhaki: "#bdb76b",
      darkmagenta: "#8b008b",
      darkolivegreen: "#556b2f",
      darkorange: "#ff8c00",
      darkorchid: "#9932cc",
      darkred: "#8b0000",
      darksalmon: "#e9967a",
      darkseagreen: "#8fbc8f",
      darkslateblue: "#483d8b",
      darkslategray: "#2f4f4f",
      darkslategrey: "#2f4f4f",
      darkturquoise: "#00ced1",
      darkviolet: "#9400d3",
      deeppink: "#ff1493",
      deepskyblue: "#00bfff",
      dimgray: "#696969",
      dimgrey: "#696969",
      dodgerblue: "#1e90ff",
      firebrick: "#b22222",
      floralwhite: "#fffaf0",
      forestgreen: "#228b22",
      fuchsia: "#ff00ff",
      gainsboro: "#dcdcdc",
      ghostwhite: "#f8f8ff",
      gold: "#ffd700",
      goldenrod: "#daa520",
      gray: "#808080",
      grey: "#808080",
      green: "#008000",
      greenyellow: "#adff2f",
      honeydew: "#f0fff0",
      hotpink: "#ff69b4",
      indianred: "#cd5c5c",
      indigo: "#4b0082",
      ivory: "#fffff0",
      khaki: "#f0e68c",
      lavender: "#e6e6fa",
      lavenderblush: "#fff0f5",
      lawngreen: "#7cfc00",
      lemonchiffon: "#fffacd",
      lightblue: "#add8e6",
      lightcoral: "#f08080",
      lightcyan: "#e0ffff",
      lightgoldenrodyellow: "#fafad2",
      lightgray: "#d3d3d3",
      lightgrey: "#d3d3d3",
      lightgreen: "#90ee90",
      lightpink: "#ffb6c1",
      lightsalmon: "#ffa07a",
      lightseagreen: "#20b2aa",
      lightskyblue: "#87cefa",
      lightslategray: "#778899",
      lightslategrey: "#778899",
      lightsteelblue: "#b0c4de",
      lightyellow: "#ffffe0",
      lime: "#00ff00",
      limegreen: "#32cd32",
      linen: "#faf0e6",
      magenta: "#ff00ff",
      maroon: "#800000",
      mediumaquamarine: "#66cdaa",
      mediumblue: "#0000cd",
      mediumorchid: "#ba55d3",
      mediumpurple: "#9370d8",
      mediumseagreen: "#3cb371",
      mediumslateblue: "#7b68ee",
      mediumspringgreen: "#00fa9a",
      mediumturquoise: "#48d1cc",
      mediumvioletred: "#c71585",
      midnightblue: "#191970",
      mintcream: "#f5fffa",
      mistyrose: "#ffe4e1",
      moccasin: "#ffe4b5",
      navajowhite: "#ffdead",
      navy: "#000080",
      oldlace: "#fdf5e6",
      olive: "#808000",
      olivedrab: "#6b8e23",
      orange: "#ffa500",
      orangered: "#ff4500",
      orchid: "#da70d6",
      palegoldenrod: "#eee8aa",
      palegreen: "#98fb98",
      paleturquoise: "#afeeee",
      palevioletred: "#d87093",
      papayawhip: "#ffefd5",
      peachpuff: "#ffdab9",
      peru: "#cd853f",
      pink: "#ffc0cb",
      plum: "#dda0dd",
      powderblue: "#b0e0e6",
      purple: "#800080",
      red: "#ff0000",
      rebeccapurple: "#663399",
      rosybrown: "#bc8f8f",
      royalblue: "#4169e1",
      saddlebrown: "#8b4513",
      salmon: "#fa8072",
      sandybrown: "#f4a460",
      seagreen: "#2e8b57",
      seashell: "#fff5ee",
      sienna: "#a0522d",
      silver: "#c0c0c0",
      skyblue: "#87ceeb",
      slateblue: "#6a5acd",
      slategray: "#708090",
      slategrey: "#708090",
      snow: "#fffafa",
      springgreen: "#00ff7f",
      steelblue: "#4682b4",
      tan: "#d2b48c",
      teal: "#008080",
      thistle: "#d8bfd8",
      tomato: "#ff6347",
      turquoise: "#40e0d0",
      violet: "#ee82ee",
      wheat: "#f5deb3",
      white: "#ffffff",
      whitesmoke: "#f5f5f5",
      yellow: "#ffff00",
      yellowgreen: "#9acd32"
    }, yS = new RegExp(`^(${Object.keys(ms).join("|")})$`, "i"), Vo = {
      currentColor: "The value of the 'color' property. The computed value of the 'currentColor' keyword is the computed value of the 'color' property. If the 'currentColor' keyword is set on the 'color' property itself, it is treated as 'color:inherit' at parse time.",
      transparent: "Fully transparent. This keyword can be considered a shorthand for rgba(0,0,0,0) which is its computed value."
    }, vS = new RegExp(`^(${Object.keys(Vo).join("|")})$`, "i");
    _i = 360, FS = .9, Ag = _i / 2 / Math.PI;
    vg = 48, CS = 57, xS = 65, Bo = 97, AS = 102;
    Cg = Math.PI / 180;
  });