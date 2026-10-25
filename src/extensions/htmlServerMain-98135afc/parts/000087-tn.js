function tn(t, e) {
  if (t.length < e.length) return !1;
  for (let n = 0; n < e.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function Tw(t, e) {
  let n = t.length - e.length;
  return n > 0 ? t.lastIndexOf(e) === n : n === 0 ? t === e : !1;
}
function Hu(t, e) {
  let n = "";
  for (; e > 0;) (e & 1) === 1 && (n += t), t += t, e = e >>> 1;
  return n;
}
function ji(t, e) {
  let n = t.charCodeAt(e);
  return NF <= n && n <= LF || WF <= n && n <= UF || qF <= n && n <= HF;
}
var NF,
  LF,
  WF,
  UF,
  qF,
  HF,
  Gr = J(() => {
    "use strict";

    NF = 97, LF = 122, WF = 65, UF = 90, qF = 48, HF = 57;
  });
function Kr(t) {
  return typeof t < "u";
}
var Bu = J(() => {
  "use strict";
});
function Dw(t) {
  if (t) return typeof t == "string" ? {
    kind: "markdown",
    value: t
  } : {
    kind: "markdown",
    value: t.value
  };
}
var Rw = J(() => {
  "use strict";
});
function jF(t) {
  if (!t) return "";
  let e;
  switch (t?.baseline) {
    case "low":
      e = ju.BASELINE_LOW;
      break;
    case "high":
      e = ju.BASELINE_HIGH;
      break;
    default:
      e = ju.BASELINE_LIMITED;
  }
  return `![Baseline icon](${e})`;
}
function $F(t, e) {
  if (!t) return "";
  if (t.baseline === !1) {
    let i = JF(e),
      r = "Limited availability across major browsers";
    return i && (r += ` (Not fully implemented in ${i})`), r;
  }
  let n = t.baseline_low_date?.split("-")[0];
  return `${t.baseline === "low" ? "Newly" : "Widely"} available across major browsers (Baseline since ${n})`;
}
function JF(t) {
  if (!t) return "";
  let e = new Map(Object.entries(VF));
  for (let n of t) {
    let i = GF.exec(n);
    if (!i) continue;
    let r = i[1];
    e.delete(r);
  }
  return KF.format(Object.values(Array.from(e.entries()).reduce((n, [i, r]) => r.name in n || i === "E" ? (n[r.name] = r.name, n) : (n[r.name] = `${r.name} on ${r.platform}`, n), {})));
}
function zn(t, e = {}, n) {
  let i = {
    kind: n ? "markdown" : "plaintext",
    value: ""
  };
  if (t.description && e.documentation !== !1) {
    let r = Dw(t.description);
    r && (i.value += r.value);
  }
  if (t.status && e.documentation !== !1) {
    i.value.length && (i.value += `

`);
    let r = $F(t.status, t.browsers);
    n ? i.value += `${jF(t.status)} _${r}_` : i.value += r;
  }
  if (t.references && t.references.length > 0 && e.references !== !1 && (i.value.length && (i.value += `

`), n ? i.value += t.references.map(r => `[${r.name}](${r.url})`).join(" | ") : i.value += t.references.map(r => `${r.name}: ${r.url}`).join(`
`)), i.value !== "") return i;
}
var ju,
  VF,
  GF,
  KF,
  Jr,
  sa = J(() => {
    "use strict";

    Rw();
    ju = {
      BASELINE_LIMITED: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTAiIHZpZXdCb3g9IjAgMCA1NDAgMzAwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxzdHlsZT4KICAgIC5ncmF5LXNoYXBlIHsKICAgICAgZmlsbDogI0M2QzZDNjsgLyogTGlnaHQgbW9kZSAqLwogICAgfQoKICAgIEBtZWRpYSAocHJlZmVycy1jb2xvci1zY2hlbWU6IGRhcmspIHsKICAgICAgLmdyYXktc2hhcGUgewogICAgICAgIGZpbGw6ICM1NjU2NTY7IC8qIERhcmsgbW9kZSAqLwogICAgICB9CiAgICB9CiAgPC9zdHlsZT4KICA8cGF0aCBkPSJNMTUwIDBMMjQwIDkwTDIxMCAxMjBMMTIwIDMwTDE1MCAwWiIgZmlsbD0iI0YwOTQwOSIvPgogIDxwYXRoIGQ9Ik00MjAgMzBMNTQwIDE1MEw0MjAgMjcwTDM5MCAyNDBMNDgwIDE1MEwzOTAgNjBMNDIwIDMwWiIgY2xhc3M9ImdyYXktc2hhcGUiLz4KICA8cGF0aCBkPSJNMzMwIDE4MEwzMDAgMjEwTDM5MCAzMDBMNDIwIDI3MEwzMzAgMTgwWiIgZmlsbD0iI0YwOTQwOSIvPgogIDxwYXRoIGQ9Ik0xMjAgMzBMMTUwIDYwTDYwIDE1MEwxNTAgMjQwTDEyMCAyNzBMMCAxNTBMMTIwIDMwWiIgY2xhc3M9ImdyYXktc2hhcGUiLz4KICA8cGF0aCBkPSJNMzkwIDBMNDIwIDMwTDE1MCAzMDBMMTIwIDI3MEwzOTAgMFoiIGZpbGw9IiNGMDk0MDkiLz4KPC9zdmc+",
      BASELINE_LOW: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTAiIHZpZXdCb3g9IjAgMCA1NDAgMzAwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxzdHlsZT4KICAgIC5ibHVlLXNoYXBlIHsKICAgICAgZmlsbDogI0E4QzdGQTsgLyogTGlnaHQgbW9kZSAqLwogICAgfQoKICAgIEBtZWRpYSAocHJlZmVycy1jb2xvci1zY2hlbWU6IGRhcmspIHsKICAgICAgLmJsdWUtc2hhcGUgewogICAgICAgIGZpbGw6ICMyRDUwOUU7IC8qIERhcmsgbW9kZSAqLwogICAgICB9CiAgICB9CgogICAgLmRhcmtlci1ibHVlLXNoYXBlIHsKICAgICAgICBmaWxsOiAjMUI2RUYzOwogICAgfQoKICAgIEBtZWRpYSAocHJlZmVycy1jb2xvci1zY2hlbWU6IGRhcmspIHsKICAgICAgICAuZGFya2VyLWJsdWUtc2hhcGUgewogICAgICAgICAgICBmaWxsOiAjNDE4NUZGOwogICAgICAgIH0KICAgIH0KCiAgPC9zdHlsZT4KICA8cGF0aCBkPSJNMTUwIDBMMTgwIDMwTDE1MCA2MEwxMjAgMzBMMTUwIDBaIiBjbGFzcz0iYmx1ZS1zaGFwZSIvPgogIDxwYXRoIGQ9Ik0yMTAgNjBMMjQwIDkwTDIxMCAxMjBMMTgwIDkwTDIxMCA2MFoiIGNsYXNzPSJibHVlLXNoYXBlIi8+CiAgPHBhdGggZD0iTTQ1MCA2MEw0ODAgOTBMNDUwIDEyMEw0MjAgOTBMNDUwIDYwWiIgY2xhc3M9ImJsdWUtc2hhcGUiLz4KICA8cGF0aCBkPSJNNTEwIDEyMEw1NDAgMTUwTDUxMCAxODBMNDgwIDE1MEw1MTAgMTIwWiIgY2xhc3M9ImJsdWUtc2hhcGUiLz4KICA8cGF0aCBkPSJNNDUwIDE4MEw0ODAgMjEwTDQ1MCAyNDBMNDIwIDIxMEw0NTAgMTgwWiIgY2xhc3M9ImJsdWUtc2hhcGUiLz4KICA8cGF0aCBkPSJNMzkwIDI0MEw0MjAgMjcwTDM5MCAzMDBMMzYwIDI3MEwzOTAgMjQwWiIgY2xhc3M9ImJsdWUtc2hhcGUiLz4KICA8cGF0aCBkPSJNMzMwIDE4MEwzNjAgMjEwTDMzMCAyNDBMMzAwIDIxMEwzMzAgMTgwWiIgY2xhc3M9ImJsdWUtc2hhcGUiLz4KICA8cGF0aCBkPSJNOTAgNjBMMTIwIDkwTDkwIDEyMEw2MCA5MEw5MCA2MFoiIGNsYXNzPSJibHVlLXNoYXBlIi8+CiAgPHBhdGggZD0iTTM5MCAwTDQyMCAzMEwxNTAgMzAwTDAgMTUwTDMwIDEyMEwxNTAgMjQwTDM5MCAwWiIgY2xhc3M9ImRhcmtlci1ibHVlLXNoYXBlIi8+Cjwvc3ZnPg==",
      BASELINE_HIGH: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTAiIHZpZXdCb3g9IjAgMCA1NDAgMzAwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxzdHlsZT4KICAgIC5ncmVlbi1zaGFwZSB7CiAgICAgIGZpbGw6ICNDNEVFRDA7IC8qIExpZ2h0IG1vZGUgKi8KICAgIH0KCiAgICBAbWVkaWEgKHByZWZlcnMtY29sb3Itc2NoZW1lOiBkYXJrKSB7CiAgICAgIC5ncmVlbi1zaGFwZSB7CiAgICAgICAgZmlsbDogIzEyNTIyNTsgLyogRGFyayBtb2RlICovCiAgICAgIH0KICAgIH0KICA8L3N0eWxlPgogIDxwYXRoIGQ9Ik00MjAgMzBMMzkwIDYwTDQ4MCAxNTBMMzkwIDI0MEwzMzAgMTgwTDMwMCAyMTBMMzkwIDMwMEw1NDAgMTUwTDQyMCAzMFoiIGNsYXNzPSJncmVlbi1zaGFwZSIvPgogIDxwYXRoIGQ9Ik0xNTAgMEwzMCAxMjBMNjAgMTUwTDE1MCA2MEwyMTAgMTIwTDI0MCA5MEwxNTAgMFoiIGNsYXNzPSJncmVlbi1zaGFwZSIvPgogIDxwYXRoIGQ9Ik0zOTAgMEw0MjAgMzBMMTUwIDMwMEwwIDE1MEwzMCAxMjBMMTUwIDI0MEwzOTAgMFoiIGZpbGw9IiMxRUE0NDYiLz4KPC9zdmc+"
    };
    VF = {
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
    }, GF = /(E|FFA|FF|SM|S|CA|C|IE|O)([\d|\.]+)?/, KF = new Intl.ListFormat("en", {
      style: "long",
      type: "disjunction"
    });
    Jr = class {
      isApplicable() {
        return !0;
      }
      constructor(e, n) {
        this.id = e, this._tags = [], this._tagMap = {}, this._valueSetMap = {}, this._tags = n.tags || [], this._globalAttributes = n.globalAttributes || [], this._tags.forEach(i => {
          this._tagMap[i.name.toLowerCase()] = i;
        }), n.valueSets && n.valueSets.forEach(i => {
          this._valueSetMap[i.name] = i.values;
        });
      }
      getId() {
        return this.id;
      }
      provideTags() {
        return this._tags;
      }
      provideAttributes(e) {
        let n = [],
          i = s => {
            n.push(s);
          },
          r = this._tagMap[e.toLowerCase()];
        return r && r.attributes.forEach(i), this._globalAttributes.forEach(i), n;
      }
      provideValues(e, n) {
        let i = [];
        n = n.toLowerCase();
        let r = a => {
            a.forEach(l => {
              l.name.toLowerCase() === n && (l.values && l.values.forEach(o => {
                i.push(o);
              }), l.valueSet && this._valueSetMap[l.valueSet] && this._valueSetMap[l.valueSet].forEach(o => {
                i.push(o);
              }));
            });
          },
          s = this._tagMap[e.toLowerCase()];
        return s && r(s.attributes), r(this._globalAttributes), i;
      }
    };
  });
function XF(t) {
  return tn(t, "'") || tn(t, '"') ? t.slice(1, -1) : t;
}
function ZF(t) {
  return !(tn(t, "http") || tn(t, "https") || tn(t, "//"));
}
function QF(t, e, n) {
  let i,
    r = t.lastIndexOf("/");
  if (r === -1) i = tC(n, 1, -1);else {
    let s = e.slice(r + 1),
      a = aa(n.end, -1 - s.length),
      l = s.indexOf(" "),
      o;
    l !== -1 ? o = aa(a, l) : o = aa(n.end, -1), i = te.create(a, o);
  }
  return i;
}
function eC(t, e, n) {
  return e ? (t = t + "/", {
    label: t,
    kind: ee.Folder,
    textEdit: Z.replace(n, t),
    command: {
      title: "Suggest",
      command: "editor.action.triggerSuggest"
    }
  }) : {
    label: t,
    kind: ee.File,
    textEdit: Z.replace(n, t)
  };
}
function aa(t, e) {
  return be.create(t.line, t.character + e);
}
function tC(t, e, n) {
  let i = aa(t.start, e),
    r = aa(t.end, n);
  return te.create(i, r);
}
var El,
  YF,
  Iw = J(() => {
    "use strict";

    Ct();
    Gr();
    El = class {
      constructor(e, n) {
        this.dataManager = e, this.readDirectory = n, this.atributeCompletions = [];
      }
      onHtmlAttributeValue(e) {
        this.dataManager.isPathAttribute(e.tag, e.attribute) && this.atributeCompletions.push(e);
      }
      async computeCompletions(e, n) {
        let i = {
          items: [],
          isIncomplete: !1
        };
        for (let r of this.atributeCompletions) {
          let s = XF(e.getText(r.range));
          if (ZF(s)) if (s === "." || s === "..") i.isIncomplete = !0;else {
            let a = QF(r.value, s, r.range),
              l = await this.providePathSuggestions(r.value, a, e, n, r);
            for (let o of l) i.items.push(o);
          }
        }
        return i;
      }
      async providePathSuggestions(e, n, i, r, s) {
        let a = e.substring(0, e.lastIndexOf("/") + 1),
          l = r.resolveReference(a || ".", i.uri);
        if (l) try {
          let o = [],
            c = await this.readDirectory(l),
            h = this.getExtensionFilter(s);
          for (let [d, u] of c) if (d.charCodeAt(0) !== YF) {
            let b = eC(d, u === ra.Directory, n);
            h ? u === ra.Directory ? o.push(b) : h.extensions.some(y => d.toLowerCase().endsWith(y)) ? (b.sortText = "0_" + d, o.push(b)) : h.exclusive || (b.sortText = "1_" + d, o.push(b)) : o.push(b);
          }
          return o;
        } catch {}
        return [];
      }
      getExtensionFilter(e) {
        if (e) {
          if (e.tag === "link" && e.attribute === "href" && e.attributes) {
            let n = e.attributes.rel;
            if (n === "stylesheet" || n === '"stylesheet"' || n === "'stylesheet'") return {
              extensions: [".css", ".scss", ".sass", ".less"],
              exclusive: !1
            };
            if (n === "icon" || n === '"icon"' || n === "'icon'" || n === "apple-touch-icon" || n === '"apple-touch-icon"' || n === "'apple-touch-icon'") return {
              extensions: [".ico", ".png", ".svg", ".jpg", ".jpeg", ".gif", ".webp"],
              exclusive: !1
            };
          }
          if (e.tag === "script" && e.attribute === "src") return {
            extensions: [".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx"],
            exclusive: !1
          };
          if (e.tag === "img" && e.attribute === "src") return {
            extensions: [".png", ".jpg", ".jpeg", ".gif", ".svg", ".webp", ".bmp", ".ico"],
            exclusive: !1
          };
          if (e.tag === "video" && e.attribute === "src") return {
            extensions: [".mp4", ".webm", ".ogg", ".mov", ".avi"],
            exclusive: !1
          };
          if (e.tag === "audio" && e.attribute === "src") return {
            extensions: [".mp3", ".wav", ".ogg", ".m4a", ".aac", ".flac"],
            exclusive: !1
          };
        }
      }
    }, YF = 46;
  });
function nC(t) {
  return /^["']*$/.test(t);
}
function Tl(t) {
  return /^\s*$/.test(t);
}
function Pw(t, e, n, i) {
  let r = Ve(t, e, n),
    s = r.scan();
  for (; s === U.Whitespace;) s = r.scan();
  return s === i;
}
function iC(t, e, n) {
  for (; e > n && !Tl(t[e - 1]);) e--;
  return e;
}
function rC(t, e, n) {
  for (; e < n && !Tl(t[e]);) e++;
  return e;
}
var Ow,
  Ml,
  zw = J(() => {
    "use strict";

    On();
    Ct();
    qu();
    Ow = He(ot());
    Gr();
    Bu();
    sa();
    Iw();
    Ml = class {
      constructor(e, n) {
        this.lsOptions = e, this.dataManager = n, this.completionParticipants = [];
      }
      setCompletionParticipants(e) {
        this.completionParticipants = e || [];
      }
      async doComplete2(e, n, i, r, s) {
        if (!this.lsOptions.fileSystemProvider || !this.lsOptions.fileSystemProvider.readDirectory) return this.doComplete(e, n, i, s);
        let a = new El(this.dataManager, this.lsOptions.fileSystemProvider.readDirectory),
          l = this.completionParticipants;
        this.completionParticipants = [a].concat(l);
        let o = this.doComplete(e, n, i, s);
        try {
          let c = await a.computeCompletions(e, r);
          return {
            isIncomplete: o.isIncomplete || c.isIncomplete,
            items: c.items.concat(o.items)
          };
        } finally {
          this.completionParticipants = l;
        }
      }
      doComplete(e, n, i, r) {
        let s = this._doComplete(e, n, i, r);
        return this.convertCompletionList(s);
      }
      _doComplete(e, n, i, r) {
        let s = {
            isIncomplete: !1,
            items: []
          },
          a = this.completionParticipants,
          l = this.dataManager.getDataProviders().filter(S => S.isApplicable(e.languageId) && (!r || r[S.getId()] !== !1)),
          o = this.doesSupportMarkdown(),
          c = e.getText(),
          h = e.offsetAt(n),
          d = i.findNodeBefore(h);
        if (!d) return s;
        let u = Ve(c, d.start),
          b = "",
          M,
          y;
        function P(S, E = h) {
          return S > h && (S = h), {
            start: e.positionAt(S),
            end: e.positionAt(E)
          };
        }
        function T(S, E) {
          let R = P(S, E);
          return l.forEach(j => {
            j.provideTags().forEach(V => {
              s.items.push({
                label: V.name,
                kind: ee.Property,
                documentation: zn(V, void 0, o),
                textEdit: Z.replace(R, V.name),
                insertTextFormat: ye.PlainText
              });
            });
          }), s;
        }
        function m(S) {
          let E = S;
          for (; E > 0;) {
            let R = c.charAt(E - 1);
            if (`
\r`.indexOf(R) >= 0) return c.substring(E, S);
            if (!Tl(R)) return null;
            E--;
          }
          return c.substring(0, S);
        }
        function v(S, E, R = h) {
          if (r && r.hideEndTagSuggestions) return s;
          let j = P(S, R),
            V = Pw(c, R, ce.WithinEndTag, U.EndTagClose) ? "" : ">",
            W = d;
          for (E && (W = W.parent); W;) {
            let Y = W.tag;
            if (Y && (!W.closed || W.endTagStart && W.endTagStart > h)) {
              let ie = {
                  label: "/" + Y,
                  kind: ee.Property,
                  filterText: "/" + Y,
                  textEdit: Z.replace(j, "/" + Y + V),
                  insertTextFormat: ye.PlainText
                },
                he = m(W.start),
                pe = m(S - 1);
              if (he !== null && pe !== null && he !== pe) {
                let Ke = he + "</" + Y + V;
                ie.textEdit = Z.replace(P(S - 1 - pe.length), Ke), ie.filterText = pe + "</" + Y;
              }
              return s.items.push(ie), s;
            }
            W = W.parent;
          }
          return E || l.forEach(Y => {
            Y.provideTags().forEach(ie => {
              s.items.push({
                label: "/" + ie.name,
                kind: ee.Property,
                documentation: zn(ie, void 0, o),
                filterText: "/" + ie.name + V,
                textEdit: Z.replace(j, "/" + ie.name + V),
                insertTextFormat: ye.PlainText
              });
            });
          }), s;
        }
        let I = (S, E) => {
          if (r && r.hideAutoCompleteProposals) return s;
          if (y ?? (y = this.dataManager.getVoidElements(l)), !this.dataManager.isVoidElement(E, y)) {
            let R = e.positionAt(S);
            s.items.push({
              label: "</" + E + ">",
              kind: ee.Property,
              filterText: "</" + E + ">",
              textEdit: Z.insert(R, "$0</" + E + ">"),
              insertTextFormat: ye.Snippet
            });
          }
          return s;
        };
        function $(S, E) {
          return T(S, E), v(S, !0, E), s;
        }
        function k() {
          let S = Object.create(null);
          return d.attributeNames.forEach(E => {
            S[E] = !0;
          }), S;
        }
        function f(S, E = h) {
          let R = h;
          for (; R < E && c[R] !== "<";) R++;
          let j = c.substring(S, E),
            V = P(S, R),
            W = "";
          if (!Pw(c, E, ce.AfterAttributeName, U.DelimiterAssign)) {
            let ie = r?.attributeDefaultValue ?? "doublequotes";
            ie === "empty" ? W = "=$1" : ie === "singlequotes" ? W = "='$1'" : W = '="$1"';
          }
          let Y = k();
          return Y[j] = !1, l.forEach(ie => {
            ie.provideAttributes(b).forEach(he => {
              if (Y[he.name]) return;
              Y[he.name] = !0;
              let pe = he.name,
                Ke;
              he.valueSet !== "v" && W.length && (pe = pe + W, (he.valueSet || he.name === "style") && (Ke = {
                title: "Suggest",
                command: "editor.action.triggerSuggest"
              })), s.items.push({
                label: he.name,
                kind: he.valueSet === "handler" ? ee.Function : ee.Value,
                documentation: zn(he, void 0, o),
                textEdit: Z.replace(V, pe),
                insertTextFormat: ye.Snippet,
                command: Ke
              });
            });
          }), p(V, Y), s;
        }
        function p(S, E) {
          let R = "data-",
            j = {};
          j[R] = `${R}$1="$2"`;
          function V(W) {
            W.attributeNames.forEach(Y => {
              tn(Y, R) && !j[Y] && !E[Y] && (j[Y] = Y + '="$1"');
            }), W.children.forEach(Y => V(Y));
          }
          i && i.roots.forEach(W => V(W)), Object.keys(j).forEach(W => s.items.push({
            label: W,
            kind: ee.Value,
            textEdit: Z.replace(S, j[W]),
            insertTextFormat: ye.Snippet
          }));
        }
        function w(S, E = h) {
          let R, j, V;
          if (h > S && h <= E && nC(c[S])) {
            let W = S + 1,
              Y = E;
            E > S && c[E - 1] === c[S] && Y--;
            let ie = iC(c, h, W),
              he = rC(c, h, Y);
            R = P(ie, he), V = h >= W && h <= Y ? c.substring(W, h) : "", j = !1;
          } else R = P(S, E), V = c.substring(S, h), j = !0;
          if (a.length > 0) {
            let W = b.toLowerCase(),
              Y = M.toLowerCase(),
              ie = P(S, E);
            for (let he of a) he.onHtmlAttributeValue && he.onHtmlAttributeValue({
              document: e,
              position: n,
              tag: W,
              attribute: Y,
              value: V,
              range: ie,
              attributes: d.attributes
            });
          }
          return l.forEach(W => {
            W.provideValues(b, M).forEach(Y => {
              let ie = j ? '"' + Y.name + '"' : Y.name;
              s.items.push({
                label: Y.name,
                filterText: ie,
                kind: ee.Unit,
                documentation: zn(Y, void 0, o),
                textEdit: Z.replace(R, ie),
                insertTextFormat: ye.PlainText
              });
            });
          }), A(), s;
        }
        function z(S) {
          return h === u.getTokenEnd() && (B = u.scan(), B === S && u.getTokenOffset() === h) ? u.getTokenEnd() : h;
        }
        function x() {
          for (let S of a) S.onHtmlContent && S.onHtmlContent({
            document: e,
            position: n
          });
          return A();
        }
        function A() {
          let S = h - 1,
            E = n.character;
          for (; S >= 0 && ji(c, S);) S--, E--;
          if (S >= 0 && c[S] === "&") {
            let R = te.create(be.create(n.line, E - 1), n);
            for (let j in Bi) if (Tw(j, ";")) {
              let V = "&" + j;
              s.items.push({
                label: V,
                kind: ee.Keyword,
                documentation: Ow.t("Character entity representing '{0}'", Bi[j]),
                textEdit: Z.replace(R, V),
                insertTextFormat: ye.PlainText
              });
            }
          }
          return s;
        }
        function H(S, E) {
          let R = P(S, E);
          s.items.push({
            label: "!DOCTYPE",
            kind: ee.Property,
            documentation: "A preamble for an HTML document.",
            textEdit: Z.replace(R, "!DOCTYPE html>"),
            insertTextFormat: ye.PlainText
          });
        }
        let B = u.scan();
        for (; B !== U.EOS && u.getTokenOffset() <= h;) {
          switch (B) {
            case U.StartTagOpen:
              if (u.getTokenEnd() === h) {
                let S = z(U.StartTag);
                return n.line === 0 && H(h, S), $(h, S);
              }
              break;
            case U.StartTag:
              if (u.getTokenOffset() <= h && h <= u.getTokenEnd()) return T(u.getTokenOffset(), u.getTokenEnd());
              b = u.getTokenText();
              break;
            case U.AttributeName:
              if (u.getTokenOffset() <= h && h <= u.getTokenEnd()) return f(u.getTokenOffset(), u.getTokenEnd());
              M = u.getTokenText();
              break;
            case U.DelimiterAssign:
              if (u.getTokenEnd() === h) {
                let S = z(U.AttributeValue);
                return w(h, S);
              }
              break;
            case U.AttributeValue:
              if (u.getTokenOffset() <= h && h <= u.getTokenEnd()) return w(u.getTokenOffset(), u.getTokenEnd());
              break;
            case U.Whitespace:
              if (h <= u.getTokenEnd()) switch (u.getScannerState()) {
                case ce.AfterOpeningStartTag:
                  let S = u.getTokenOffset(),
                    E = z(U.StartTag);
                  return $(S, E);
                case ce.WithinTag:
                case ce.AfterAttributeName:
                  return f(u.getTokenEnd());
                case ce.BeforeAttributeValue:
                  return w(u.getTokenEnd());
                case ce.AfterOpeningEndTag:
                  return v(u.getTokenOffset() - 1, !1);
                case ce.WithinContent:
                  return x();
              }
              break;
            case U.EndTagOpen:
              if (h <= u.getTokenEnd()) {
                let S = u.getTokenOffset() + 1,
                  E = z(U.EndTag);
                return v(S, !1, E);
              }
              break;
            case U.EndTag:
              if (h <= u.getTokenEnd()) {
                let S = u.getTokenOffset() - 1;
                for (; S >= 0;) {
                  let E = c.charAt(S);
                  if (E === "/") return v(S, !1, u.getTokenEnd());
                  if (!Tl(E)) break;
                  S--;
                }
              }
              break;
            case U.StartTagClose:
              if (h <= u.getTokenEnd() && b) return I(u.getTokenEnd(), b);
              break;
            case U.Content:
              if (h <= u.getTokenEnd()) return x();
              break;
            default:
              if (h <= u.getTokenEnd()) return s;
              break;
          }
          B = u.scan();
        }
        return s;
      }
      doQuoteComplete(e, n, i, r) {
        let s = e.offsetAt(n);
        if (s <= 0) return null;
        let a = r?.attributeDefaultValue ?? "doublequotes";
        if (a === "empty" || e.getText().charAt(s - 1) !== "=") return null;
        let o = a === "doublequotes" ? '"$1"' : "'$1'",
          c = i.findNodeBefore(s);
        if (c && c.attributes && c.start < s && (!c.endTagStart || c.endTagStart > s)) {
          let h = Ve(e.getText(), c.start),
            d = h.scan();
          for (; d !== U.EOS && h.getTokenEnd() <= s;) {
            if (d === U.AttributeName && h.getTokenEnd() === s - 1) return d = h.scan(), d !== U.DelimiterAssign || (d = h.scan(), d === U.Unknown || d === U.AttributeValue) ? null : o;
            d = h.scan();
          }
        }
        return null;
      }
      doTagComplete(e, n, i) {
        let r = e.offsetAt(n);
        if (r <= 0) return null;
        let s = e.getText().charAt(r - 1);
        if (s === ">") {
          let a = i.findNodeBefore(r);
          if (a && a.tag && a.start < r && (!a.endTagStart || a.endTagStart > r)) {
            let l = this.dataManager.getVoidElements(e.languageId);
            if (!this.dataManager.isVoidElement(a.tag, l)) {
              let o = Ve(e.getText(), a.start),
                c = o.scan();
              for (; c !== U.EOS && o.getTokenEnd() <= r;) {
                if (c === U.StartTagClose && o.getTokenEnd() === r) return `$0</${a.tag}>`;
                c = o.scan();
              }
            }
          }
        } else if (s === "/") {
          let a = i.findNodeBefore(r);
          for (; a && a.closed && !(a.endTagStart && a.endTagStart > r);) a = a.parent;
          if (a && a.tag) {
            let l = Ve(e.getText(), a.start),
              o = l.scan();
            for (; o !== U.EOS && l.getTokenEnd() <= r;) {
              if (o === U.EndTagOpen && l.getTokenEnd() === r) return e.getText().charAt(r) !== ">" ? `${a.tag}>` : a.tag;
              o = l.scan();
            }
          }
        }
        return null;
      }
      convertCompletionList(e) {
        return this.doesSupportMarkdown() || e.items.forEach(n => {
          n.documentation && typeof n.documentation != "string" && (n.documentation = {
            kind: "plaintext",
            value: n.documentation.value
          });
        }), e;
      }
      doesSupportMarkdown() {
        if (!Kr(this.supportsMarkdown)) {
          if (!Kr(this.lsOptions.clientCapabilities)) return this.supportsMarkdown = !0, this.supportsMarkdown;
          let e = this.lsOptions.clientCapabilities.textDocument?.completion?.completionItem?.documentationFormat;
          this.supportsMarkdown = Array.isArray(e) && e.indexOf(Ie.Markdown) !== -1;
        }
        return this.supportsMarkdown;
      }
    };
  });
function sC(t) {
  return t.length <= 1 ? t.replace(/['"]/, "") : ((t[0] === "'" || t[0] === '"') && (t = t.slice(1)), (t[t.length - 1] === "'" || t[t.length - 1] === '"') && (t = t.slice(0, -1)), t);
}
var Nw,
  Dl,
  Lw = J(() => {
    "use strict";

    On();
    Ct();
    Bu();
    sa();
    qu();
    Gr();
    Nw = He(ot()), Dl = class {
      constructor(e, n) {
        this.lsOptions = e, this.dataManager = n;
      }
      doHover(e, n, i, r) {
        let s = this.convertContents.bind(this),
          a = this.doesSupportMarkdown(),
          l = e.offsetAt(n),
          o = i.findNodeAt(l),
          c = e.getText();
        if (!o || !o.tag) return null;
        let h = this.dataManager.getDataProviders().filter(f => f.isApplicable(e.languageId));
        function d(f, p, w) {
          for (let z of h) {
            let x = null;
            if (z.provideTags().forEach(A => {
              if (A.name.toLowerCase() === f.toLowerCase()) {
                let H = zn(A, r, a);
                H || (H = {
                  kind: a ? "markdown" : "plaintext",
                  value: ""
                }), x = {
                  contents: H,
                  range: p
                };
              }
            }), x) return x.contents = s(x.contents), x;
          }
          return null;
        }
        function u(f, p, w) {
          for (let z of h) {
            let x = null;
            if (z.provideAttributes(f).forEach(A => {
              if (p === A.name && A.description) {
                let H = zn(A, r, a);
                H ? x = {
                  contents: H,
                  range: w
                } : x = null;
              }
            }), x) return x.contents = s(x.contents), x;
          }
          return null;
        }
        function b(f, p, w, z) {
          for (let x of h) {
            let A = null;
            if (x.provideValues(f, p).forEach(H => {
              if (w === H.name && H.description) {
                let B = zn(H, r, a);
                B ? A = {
                  contents: B,
                  range: z
                } : A = null;
              }
            }), A) return A.contents = s(A.contents), A;
          }
          return null;
        }
        function M(f, p) {
          let w = T(f);
          for (let z in Bi) {
            let x = null,
              A = "&" + z;
            if (w === A) {
              let H = Bi[z].charCodeAt(0).toString(16).toUpperCase(),
                B = "U+";
              if (H.length < 4) {
                let E = 4 - H.length,
                  R = 0;
                for (; R < E;) B += "0", R += 1;
              }
              B += H;
              let S = Nw.t("Character entity representing '{0}', unicode equivalent '{1}'", Bi[z], B);
              S ? x = {
                contents: S,
                range: p
              } : x = null;
            }
            if (x) return x.contents = s(x.contents), x;
          }
          return null;
        }
        function y(f, p) {
          let w = Ve(e.getText(), p),
            z = w.scan();
          for (; z !== U.EOS && (w.getTokenEnd() < l || w.getTokenEnd() === l && z !== f);) z = w.scan();
          return z === f && l <= w.getTokenEnd() ? {
            start: e.positionAt(w.getTokenOffset()),
            end: e.positionAt(w.getTokenEnd())
          } : null;
        }
        function P() {
          let f = l - 1,
            p = n.character;
          for (; f >= 0 && ji(c, f);) f--, p--;
          let w = f + 1,
            z = p;
          for (; ji(c, w);) w++, z++;
          if (f >= 0 && c[f] === "&") {
            let x = null;
            return c[w] === ";" ? x = te.create(be.create(n.line, p), be.create(n.line, z + 1)) : x = te.create(be.create(n.line, p), be.create(n.line, z)), x;
          }
          return null;
        }
        function T(f) {
          let p = l - 1,
            w = "&";
          for (; p >= 0 && ji(f, p);) p--;
          for (p = p + 1; ji(f, p);) w += f[p], p += 1;
          return w += ";", w;
        }
        if (o.endTagStart && l >= o.endTagStart) {
          let f = y(U.EndTag, o.endTagStart);
          return f ? d(o.tag, f, !1) : null;
        }
        let m = y(U.StartTag, o.start);
        if (m) return d(o.tag, m, !0);
        let v = y(U.AttributeName, o.start);
        if (v) {
          let f = o.tag,
            p = e.getText(v);
          return u(f, p, v);
        }
        let I = P();
        if (I) return M(c, I);
        function $(f, p) {
          let w = Ve(e.getText(), f),
            z = w.scan(),
            x;
          for (; z !== U.EOS && w.getTokenEnd() <= p;) z = w.scan(), z === U.AttributeName && (x = w.getTokenText());
          return x;
        }
        let k = y(U.AttributeValue, o.start);
        if (k) {
          let f = o.tag,
            p = sC(e.getText(k)),
            w = $(o.start, e.offsetAt(k.start));
          if (w) return b(f, w, p, k);
        }
        return null;
      }
      convertContents(e) {
        if (!this.doesSupportMarkdown()) {
          if (typeof e == "string") return e;
          if ("kind" in e) return {
            kind: "plaintext",
            value: e.value
          };
          if (Array.isArray(e)) e.map(n => typeof n == "string" ? n : n.value);else return e.value;
        }
        return e;
      }
      doesSupportMarkdown() {
        if (!Kr(this.supportsMarkdown)) {
          if (!Kr(this.lsOptions.clientCapabilities)) return this.supportsMarkdown = !0, this.supportsMarkdown;
          let e = this.lsOptions.clientCapabilities?.textDocument?.hover?.contentFormat;
          this.supportsMarkdown = Array.isArray(e) && e.indexOf(Ie.Markdown) !== -1;
        }
        return this.supportsMarkdown;
      }
    };
  });
function Ww(t, e) {
  return t;
}
var Uw = J(() => {
  "use strict";
});