var jbh,
  $bh = L({
    "parser.js"() {
      E(), lsa(), Obh(), jbh = class {
        constructor(t) {
          this.atNewLine = !0, this.atScalar = !1, this.indent = 0, this.offset = 0, this.onKeyLine = !1, this.stack = [], this.source = "", this.type = "", this.lexer = new Lbh(), this.onNewLine = t;
        }
        *parse(t, e = !1) {
          this.onNewLine && this.offset === 0 && this.onNewLine(0);
          for (const n of this.lexer.lex(t, e)) yield* this.next(n);
          e || (yield* this.end());
        }
        *next(t) {
          if (this.source = t, this.atScalar) {
            this.atScalar = !1, yield* this.step(), this.offset += t.length;
            return;
          }
          const e = jS1(t);
          if (e) {
            if (e === "scalar") this.atNewLine = !1, this.atScalar = !0, this.type = "scalar";else {
              switch (this.type = e, yield* this.step(), e) {
                case "newline":
                  this.atNewLine = !0, this.indent = 0, this.onNewLine && this.onNewLine(this.offset + t.length);
                  break;
                case "space":
                  this.atNewLine && t[0] === " " && (this.indent += t.length);
                  break;
                case "explicit-key-ind":
                case "map-value-ind":
                case "seq-item-ind":
                  this.atNewLine && (this.indent += t.length);
                  break;
                case "doc-mode":
                case "flow-error-end":
                  return;
                default:
                  this.atNewLine = !1;
              }
              this.offset += t.length;
            }
          } else {
            const n = `Not a YAML token: ${t}`;
            yield* this.pop({
              type: "error",
              offset: this.offset,
              message: n,
              source: t
            }), this.offset += t.length;
          }
        }
        *end() {
          for (; this.stack.length > 0;) yield* this.pop();
        }
        get sourceToken() {
          return {
            type: this.type,
            offset: this.offset,
            indent: this.indent,
            source: this.source
          };
        }
        *step() {
          const t = this.peek(1);
          if (this.type === "doc-end" && t?.type !== "doc-end") {
            for (; this.stack.length > 0;) yield* this.pop();
            this.stack.push({
              type: "doc-end",
              offset: this.offset,
              source: this.source
            });
            return;
          }
          if (!t) return yield* this.stream();
          switch (t.type) {
            case "document":
              return yield* this.document(t);
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar":
              return yield* this.scalar(t);
            case "block-scalar":
              return yield* this.blockScalar(t);
            case "block-map":
              return yield* this.blockMap(t);
            case "block-seq":
              return yield* this.blockSequence(t);
            case "flow-collection":
              return yield* this.flowCollection(t);
            case "doc-end":
              return yield* this.documentEnd(t);
          }
          yield* this.pop();
        }
        peek(t) {
          return this.stack[this.stack.length - t];
        }
        *pop(t) {
          const e = t ?? this.stack.pop();
          if (!e) yield {
            type: "error",
            offset: this.offset,
            source: "",
            message: "Tried to pop an empty stack"
          };else if (this.stack.length === 0) yield e;else {
            const n = this.peek(1);
            switch (e.type === "block-scalar" ? e.indent = "indent" in n ? n.indent : 0 : e.type === "flow-collection" && n.type === "document" && (e.indent = 0), e.type === "flow-collection" && Ubh(e), n.type) {
              case "document":
                n.value = e;
                break;
              case "block-scalar":
                n.props.push(e);
                break;
              case "block-map":
                {
                  const i = n.items[n.items.length - 1];
                  if (i.value) {
                    n.items.push({
                      start: [],
                      key: e,
                      sep: []
                    }), this.onKeyLine = !0;
                    return;
                  } else if (i.sep) i.value = e;else {
                    Object.assign(i, {
                      key: e,
                      sep: []
                    }), this.onKeyLine = !i.explicitKey;
                    return;
                  }
                  break;
                }
              case "block-seq":
                {
                  const i = n.items[n.items.length - 1];
                  i.value ? n.items.push({
                    start: [],
                    value: e
                  }) : i.value = e;
                  break;
                }
              case "flow-collection":
                {
                  const i = n.items[n.items.length - 1];
                  !i || i.value ? n.items.push({
                    start: [],
                    key: e,
                    sep: []
                  }) : i.sep ? i.value = e : Object.assign(i, {
                    key: e,
                    sep: []
                  });
                  return;
                }
              default:
                yield* this.pop(), yield* this.pop(e);
            }
            if ((n.type === "document" || n.type === "block-map" || n.type === "block-seq") && (e.type === "block-map" || e.type === "block-seq")) {
              const i = e.items[e.items.length - 1];
              i && !i.sep && !i.value && i.start.length > 0 && Fbh(i.start) === -1 && (e.indent === 0 || i.start.every(r => r.type !== "comment" || r.indent < e.indent)) && (n.type === "document" ? n.end = i.start : n.items.push({
                start: i.start
              }), e.items.splice(-1, 1));
            }
          }
        }
        *stream() {
          switch (this.type) {
            case "directive-line":
              yield {
                type: "directive",
                offset: this.offset,
                source: this.source
              };
              return;
            case "byte-order-mark":
            case "space":
            case "comment":
            case "newline":
              yield this.sourceToken;
              return;
            case "doc-mode":
            case "doc-start":
              {
                const t = {
                  type: "document",
                  offset: this.offset,
                  start: []
                };
                this.type === "doc-start" && t.start.push(this.sourceToken), this.stack.push(t);
                return;
              }
          }
          yield {
            type: "error",
            offset: this.offset,
            message: `Unexpected ${this.type} token in YAML stream`,
            source: this.source
          };
        }
        *document(t) {
          if (t.value) return yield* this.lineEnd(t);
          switch (this.type) {
            case "doc-start":
              {
                Fbh(t.start) !== -1 ? (yield* this.pop(), yield* this.step()) : t.start.push(this.sourceToken);
                return;
              }
            case "anchor":
            case "tag":
            case "space":
            case "comment":
            case "newline":
              t.start.push(this.sourceToken);
              return;
          }
          const e = this.startBlockValue(t);
          e ? this.stack.push(e) : yield {
            type: "error",
            offset: this.offset,
            message: `Unexpected ${this.type} token in YAML document`,
            source: this.source
          };
        }
        *scalar(t) {
          if (this.type === "map-value-ind") {
            const e = i3r(this.peek(2)),
              n = Wyn(e);
            let i;
            t.end ? (i = t.end, i.push(this.sourceToken), delete t.end) : i = [this.sourceToken];
            const r = {
              type: "block-map",
              offset: t.offset,
              indent: t.indent,
              items: [{
                start: n,
                key: t,
                sep: i
              }]
            };
            this.onKeyLine = !0, this.stack[this.stack.length - 1] = r;
          } else yield* this.lineEnd(t);
        }
        *blockScalar(t) {
          switch (this.type) {
            case "space":
            case "comment":
            case "newline":
              t.props.push(this.sourceToken);
              return;
            case "scalar":
              if (t.source = this.source, this.atNewLine = !0, this.indent = 0, this.onNewLine) {
                let e = this.source.indexOf(`
`) + 1;
                for (; e !== 0;) this.onNewLine(this.offset + e), e = this.source.indexOf(`
`, e) + 1;
              }
              yield* this.pop();
              break;
            default:
              yield* this.pop(), yield* this.step();
          }
        }
        *blockMap(t) {
          const e = t.items[t.items.length - 1];
          switch (this.type) {
            case "newline":
              if (this.onKeyLine = !1, e.value) {
                const n = "end" in e.value ? e.value.end : void 0;
                (Array.isArray(n) ? n[n.length - 1] : void 0)?.type === "comment" ? n?.push(this.sourceToken) : t.items.push({
                  start: [this.sourceToken]
                });
              } else e.sep ? e.sep.push(this.sourceToken) : e.start.push(this.sourceToken);
              return;
            case "space":
            case "comment":
              if (e.value) t.items.push({
                start: [this.sourceToken]
              });else if (e.sep) e.sep.push(this.sourceToken);else {
                if (this.atIndentedComment(e.start, t.indent)) {
                  const i = t.items[t.items.length - 2]?.value?.end;
                  if (Array.isArray(i)) {
                    r3r(i, e.start), i.push(this.sourceToken), t.items.pop();
                    return;
                  }
                }
                e.start.push(this.sourceToken);
              }
              return;
          }
          if (this.indent >= t.indent) {
            const n = !this.onKeyLine && this.indent === t.indent,
              i = n && (e.sep || e.explicitKey) && this.type !== "seq-item-ind";
            let r = [];
            if (i && e.sep && !e.value) {
              const s = [];
              for (let o = 0; o < e.sep.length; ++o) {
                const a = e.sep[o];
                switch (a.type) {
                  case "newline":
                    s.push(o);
                    break;
                  case "space":
                    break;
                  case "comment":
                    a.indent > t.indent && (s.length = 0);
                    break;
                  default:
                    s.length = 0;
                }
              }
              s.length >= 2 && (r = e.sep.splice(s[1]));
            }
            switch (this.type) {
              case "anchor":
              case "tag":
                i || e.value ? (r.push(this.sourceToken), t.items.push({
                  start: r
                }), this.onKeyLine = !0) : e.sep ? e.sep.push(this.sourceToken) : e.start.push(this.sourceToken);
                return;
              case "explicit-key-ind":
                !e.sep && !e.explicitKey ? (e.start.push(this.sourceToken), e.explicitKey = !0) : i || e.value ? (r.push(this.sourceToken), t.items.push({
                  start: r,
                  explicitKey: !0
                })) : this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{
                    start: [this.sourceToken],
                    explicitKey: !0
                  }]
                }), this.onKeyLine = !0;
                return;
              case "map-value-ind":
                if (e.explicitKey) {
                  if (e.sep) {
                    if (e.value) t.items.push({
                      start: [],
                      key: null,
                      sep: [this.sourceToken]
                    });else if (TSt(e.sep, "map-value-ind")) this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{
                        start: r,
                        key: null,
                        sep: [this.sourceToken]
                      }]
                    });else if (Bbh(e.key) && !TSt(e.sep, "newline")) {
                      const s = Wyn(e.start),
                        o = e.key,
                        a = e.sep;
                      a.push(this.sourceToken), delete e.key, delete e.sep, this.stack.push({
                        type: "block-map",
                        offset: this.offset,
                        indent: this.indent,
                        items: [{
                          start: s,
                          key: o,
                          sep: a
                        }]
                      });
                    } else r.length > 0 ? e.sep = e.sep.concat(r, this.sourceToken) : e.sep.push(this.sourceToken);
                  } else if (TSt(e.start, "newline")) Object.assign(e, {
                    key: null,
                    sep: [this.sourceToken]
                  });else {
                    const s = Wyn(e.start);
                    this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{
                        start: s,
                        key: null,
                        sep: [this.sourceToken]
                      }]
                    });
                  }
                } else e.sep ? e.value || i ? t.items.push({
                  start: r,
                  key: null,
                  sep: [this.sourceToken]
                }) : TSt(e.sep, "map-value-ind") ? this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{
                    start: [],
                    key: null,
                    sep: [this.sourceToken]
                  }]
                }) : e.sep.push(this.sourceToken) : Object.assign(e, {
                  key: null,
                  sep: [this.sourceToken]
                });
                this.onKeyLine = !0;
                return;
              case "alias":
              case "scalar":
              case "single-quoted-scalar":
              case "double-quoted-scalar":
                {
                  const s = this.flowScalar(this.type);
                  i || e.value ? (t.items.push({
                    start: r,
                    key: s,
                    sep: []
                  }), this.onKeyLine = !0) : e.sep ? this.stack.push(s) : (Object.assign(e, {
                    key: s,
                    sep: []
                  }), this.onKeyLine = !0);
                  return;
                }
              default:
                {
                  const s = this.startBlockValue(t);
                  if (s) {
                    if (s.type === "block-seq") {
                      if (!e.explicitKey && e.sep && !TSt(e.sep, "newline")) {
                        yield* this.pop({
                          type: "error",
                          offset: this.offset,
                          message: "Unexpected block-seq-ind on same line with key",
                          source: this.source
                        });
                        return;
                      }
                    } else n && t.items.push({
                      start: r
                    });
                    this.stack.push(s);
                    return;
                  }
                }
            }
          }
          yield* this.pop(), yield* this.step();
        }
        *blockSequence(t) {
          const e = t.items[t.items.length - 1];
          switch (this.type) {
            case "newline":
              if (e.value) {
                const n = "end" in e.value ? e.value.end : void 0;
                (Array.isArray(n) ? n[n.length - 1] : void 0)?.type === "comment" ? n?.push(this.sourceToken) : t.items.push({
                  start: [this.sourceToken]
                });
              } else e.start.push(this.sourceToken);
              return;
            case "space":
            case "comment":
              if (e.value) t.items.push({
                start: [this.sourceToken]
              });else {
                if (this.atIndentedComment(e.start, t.indent)) {
                  const i = t.items[t.items.length - 2]?.value?.end;
                  if (Array.isArray(i)) {
                    r3r(i, e.start), i.push(this.sourceToken), t.items.pop();
                    return;
                  }
                }
                e.start.push(this.sourceToken);
              }
              return;
            case "anchor":
            case "tag":
              if (e.value || this.indent <= t.indent) break;
              e.start.push(this.sourceToken);
              return;
            case "seq-item-ind":
              if (this.indent !== t.indent) break;
              e.value || TSt(e.start, "seq-item-ind") ? t.items.push({
                start: [this.sourceToken]
              }) : e.start.push(this.sourceToken);
              return;
          }
          if (this.indent > t.indent) {
            const n = this.startBlockValue(t);
            if (n) {
              this.stack.push(n);
              return;
            }
          }
          yield* this.pop(), yield* this.step();
        }
        *flowCollection(t) {
          const e = t.items[t.items.length - 1];
          if (this.type === "flow-error-end") {
            let n;
            do yield* this.pop(), n = this.peek(1); while (n?.type === "flow-collection");
          } else if (t.end.length === 0) {
            switch (this.type) {
              case "comma":
              case "explicit-key-ind":
                !e || e.sep ? t.items.push({
                  start: [this.sourceToken]
                }) : e.start.push(this.sourceToken);
                return;
              case "map-value-ind":
                !e || e.value ? t.items.push({
                  start: [],
                  key: null,
                  sep: [this.sourceToken]
                }) : e.sep ? e.sep.push(this.sourceToken) : Object.assign(e, {
                  key: null,
                  sep: [this.sourceToken]
                });
                return;
              case "space":
              case "comment":
              case "newline":
              case "anchor":
              case "tag":
                !e || e.value ? t.items.push({
                  start: [this.sourceToken]
                }) : e.sep ? e.sep.push(this.sourceToken) : e.start.push(this.sourceToken);
                return;
              case "alias":
              case "scalar":
              case "single-quoted-scalar":
              case "double-quoted-scalar":
                {
                  const i = this.flowScalar(this.type);
                  !e || e.value ? t.items.push({
                    start: [],
                    key: i,
                    sep: []
                  }) : e.sep ? this.stack.push(i) : Object.assign(e, {
                    key: i,
                    sep: []
                  });
                  return;
                }
              case "flow-map-end":
              case "flow-seq-end":
                t.end.push(this.sourceToken);
                return;
            }
            const n = this.startBlockValue(t);
            n ? this.stack.push(n) : (yield* this.pop(), yield* this.step());
          } else {
            const n = this.peek(2);
            if (n.type === "block-map" && (this.type === "map-value-ind" && n.indent === t.indent || this.type === "newline" && !n.items[n.items.length - 1].sep)) yield* this.pop(), yield* this.step();else if (this.type === "map-value-ind" && n.type !== "flow-collection") {
              const i = i3r(n),
                r = Wyn(i);
              Ubh(t);
              const s = t.end.splice(1, t.end.length);
              s.push(this.sourceToken);
              const o = {
                type: "block-map",
                offset: t.offset,
                indent: t.indent,
                items: [{
                  start: r,
                  key: t,
                  sep: s
                }]
              };
              this.onKeyLine = !0, this.stack[this.stack.length - 1] = o;
            } else yield* this.lineEnd(t);
          }
        }
        flowScalar(t) {
          if (this.onNewLine) {
            let e = this.source.indexOf(`
`) + 1;
            for (; e !== 0;) this.onNewLine(this.offset + e), e = this.source.indexOf(`
`, e) + 1;
          }
          return {
            type: t,
            offset: this.offset,
            indent: this.indent,
            source: this.source
          };
        }
        startBlockValue(t) {
          switch (this.type) {
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar":
              return this.flowScalar(this.type);
            case "block-scalar-header":
              return {
                type: "block-scalar",
                offset: this.offset,
                indent: this.indent,
                props: [this.sourceToken],
                source: ""
              };
            case "flow-map-start":
            case "flow-seq-start":
              return {
                type: "flow-collection",
                offset: this.offset,
                indent: this.indent,
                start: this.sourceToken,
                items: [],
                end: []
              };
            case "seq-item-ind":
              return {
                type: "block-seq",
                offset: this.offset,
                indent: this.indent,
                items: [{
                  start: [this.sourceToken]
                }]
              };
            case "explicit-key-ind":
              {
                this.onKeyLine = !0;
                const e = i3r(t),
                  n = Wyn(e);
                return n.push(this.sourceToken), {
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{
                    start: n,
                    explicitKey: !0
                  }]
                };
              }
            case "map-value-ind":
              {
                this.onKeyLine = !0;
                const e = i3r(t),
                  n = Wyn(e);
                return {
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{
                    start: n,
                    key: null,
                    sep: [this.sourceToken]
                  }]
                };
              }
          }
          return null;
        }
        atIndentedComment(t, e) {
          return this.type !== "comment" || this.indent <= e ? !1 : t.every(n => n.type === "newline" || n.type === "space");
        }
        *documentEnd(t) {
          this.type !== "doc-mode" && (t.end ? t.end.push(this.sourceToken) : t.end = [this.sourceToken], this.type === "newline" && (yield* this.pop()));
        }
        *lineEnd(t) {
          switch (this.type) {
            case "comma":
            case "doc-start":
            case "doc-end":
            case "flow-seq-end":
            case "flow-map-end":
            case "map-value-ind":
              yield* this.pop(), yield* this.step();
              break;
            case "newline":
              this.onKeyLine = !1;
            case "space":
            case "comment":
            default:
              t.end ? t.end.push(this.sourceToken) : t.end = [this.sourceToken], this.type === "newline" && (yield* this.pop());
          }
        }
      };
    }
  });
function $S1(t) {
  const e = t.prettyErrors !== !1;
  return {
    lineCounter: t.lineCounter || e && new t3r() || null,
    prettyErrors: e
  };
}
function Hbh(t, e = {}) {
  const {
      lineCounter: n,
      prettyErrors: i
    } = $S1(e),
    r = new jbh(n?.addNewLine),
    s = new Abh(e);
  let o = null;
  for (const a of s.compose(r.parse(t), !0, t.length)) if (!o) o = a;else if (o.options.logLevel !== "silent") {
    o.errors.push(new jyn(a.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
    break;
  }
  return i && n && (o.errors.forEach(Zra(t, n)), o.warnings.forEach(Zra(t, n))), o;
}
var usa = L({
    "public-api.js"() {
      E(), Rbh(), VDr(), KDr(), L_h(), hR(), n3r(), $bh();
    }
  }),
  HS1 = L({
    "index.js"() {
      E(), Rbh(), VDr(), gbh(), KDr(), xDr(), hR(), fUt(), WY(), vUt(), bUt(), lsa(), Obh(), n3r(), $bh(), usa(), CDr();
    }
  }),
  Wbh = L({
    "index.js"() {
      E(), HS1();
    }
  }),
  Sdi,
  Gyn,
  s3r,
  qyn = L({
    "trusted-types.js"() {
      "use strict";

      E(), Sdi = (function () {
        if (typeof window > "u" || !window.trustedTypes) return null;
        if (window.__anysphereUiTrustedTypesPolicy) return window.__anysphereUiTrustedTypesPolicy;
        var t = window.trustedTypes.createPolicy("anysphereUiPolicy", {
          createHTML: function (e) {
            return e;
          }
        });
        return window.__anysphereUiTrustedTypesPolicy = t, t;
      })(), Gyn = function (t, e) {
        Sdi ? t.innerHTML = Sdi.createHTML(e) : t.innerHTML = e;
      }, s3r = function (t, e, n) {
        return Sdi ? t.parseFromString(Sdi.createHTML(e), n) : t.parseFromString(e, n);
      };
    }
  }),
  Gbh = L({
    "index.js"() {
      E();
    }
  });
function qbh(t, e) {
  let {
    $cursor: n
  } = t.selection;
  return !n || (e ? !e.endOfTextblock("backward", t) : n.parentOffset > 0) ? null : n;
}
function zbh(t, e, n) {
  let i = e.nodeBefore,
    r = i,
    s = e.pos - 1;
  for (; !r.isTextblock; s--) {
    if (r.type.spec.isolating) return !1;
    let u = r.lastChild;
    if (!u) return !1;
    r = u;
  }
  let o = e.nodeAfter,
    a = o,
    l = e.pos + 1;
  for (; !a.isTextblock; l++) {
    if (a.type.spec.isolating) return !1;
    let u = a.firstChild;
    if (!u) return !1;
    a = u;
  }
  let c = pDr(t.doc, s, l, Eg.empty);
  if (!c || c.from != s || c instanceof n_e && c.slice.size >= l - s) return !1;
  if (n) {
    let u = t.tr.step(c);
    u.setSelection(r_.create(u.doc, s)), n(u.scrollIntoView());
  }
  return !0;
}
function zyn(t, e, n = !1) {
  for (let i = t; i; i = e == "start" ? i.firstChild : i.lastChild) {
    if (i.isTextblock) return !0;
    if (n && i.childCount != 1) return !1;
  }
  return !1;
}
function dsa(t) {
  if (!t.parent.type.spec.isolating) for (let e = t.depth - 1; e >= 0; e--) {
    if (t.index(e) > 0) return t.doc.resolve(t.before(e + 1));
    if (t.node(e).type.spec.isolating) break;
  }
  return null;
}
function Vbh(t, e) {
  let {
    $cursor: n
  } = t.selection;
  return !n || (e ? !e.endOfTextblock("forward", t) : n.parentOffset < n.parent.content.size) ? null : n;
}
function hsa(t) {
  if (!t.parent.type.spec.isolating) for (let e = t.depth - 1; e >= 0; e--) {
    let n = t.node(e);
    if (t.index(e) + 1 < n.childCount) return t.doc.resolve(t.after(e + 1));
    if (n.type.spec.isolating) break;
  }
  return null;
}
function psa(t) {
  for (let e = 0; e < t.edgeCount; e++) {
    let {
      type: n
    } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
function WS1(t) {
  return (e, n) => {
    let {
      $from: i,
      $to: r
    } = e.selection;
    if (e.selection instanceof O1 && e.selection.node.isBlock) return !i.parentOffset || !dit(e.doc, i.pos) ? !1 : (n && n(e.tr.split(i.pos).scrollIntoView()), !0);
    if (!i.depth) return !1;
    let s = [],
      o,
      a,
      l = !1,
      c = !1;
    for (let p = i.depth;; p--) if (i.node(p).isBlock) {
      l = i.end(p) == i.pos + (i.depth - p), c = i.start(p) == i.pos - (i.depth - p), a = psa(i.node(p - 1).contentMatchAt(i.indexAfter(p - 1)));
      let g = t && t(r.parent, l, i);
      s.unshift(g || (l && a ? {
        type: a
      } : null)), o = p;
      break;
    } else {
      if (p == 1) return !1;
      s.unshift(null);
    }
    let u = e.tr;
    (e.selection instanceof r_ || e.selection instanceof W6e) && u.deleteSelection();
    let d = u.mapping.map(i.pos),
      h = dit(u.doc, d, s.length, s);
    if (h || (s[0] = a ? {
      type: a
    } : null, h = dit(u.doc, d, s.length, s)), !h) return !1;
    if (u.split(d, s.length, s), !l && c && i.node(o).type != a) {
      let p = u.mapping.map(i.before(o)),
        f = u.doc.resolve(p);
      a && i.node(o - 1).canReplaceWith(f.index(), f.index() + 1, a) && u.setNodeMarkup(u.mapping.map(i.before(o)), a);
    }
    return n && n(u.scrollIntoView()), !0;
  };
}
function GS1(t, e, n) {
  let i = e.nodeBefore,
    r = e.nodeAfter,
    s = e.index();
  return !i || !r || !i.type.compatibleContent(r.type) ? !1 : !i.content.size && e.parent.canReplace(s - 1, s) ? (n && n(t.tr.delete(e.pos - i.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(s, s + 1) || !(r.isTextblock || bSt(t.doc, e.pos)) ? !1 : (n && n(t.tr.join(e.pos).scrollIntoView()), !0);
}
function Kbh(t, e, n, i) {
  let r = e.nodeBefore,
    s = e.nodeAfter,
    o,
    a,
    l = r.type.spec.isolating || s.type.spec.isolating;
  if (!l && GS1(t, e, n)) return !0;
  let c = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (c && (o = (a = r.contentMatchAt(r.childCount)).findWrapping(s.type)) && a.matchType(o[0] || s.type).validEnd) {
    if (n) {
      let p = e.pos + s.nodeSize,
        f = xp.empty;
      for (let b = o.length - 1; b >= 0; b--) f = xp.from(o[b].create(null, f));
      f = xp.from(r.copy(f));
      let g = t.tr.step(new _he(e.pos - 1, p, e.pos, p, new Eg(f, 1, 0), o.length, !0)),
        _ = g.doc.resolve(p + 2 * o.length);
      _.nodeAfter && _.nodeAfter.type == r.type && bSt(g.doc, _.pos) && g.join(_.pos), n(g.scrollIntoView());
    }
    return !0;
  }
  let u = s.type.spec.isolating || i > 0 && l ? null : kS.findFrom(e, 1),
    d = u && u.$from.blockRange(u.$to),
    h = d && Iyn(d);
  if (h != null && h >= e.depth) return n && n(t.tr.lift(d, h).scrollIntoView()), !0;
  if (c && zyn(s, "start", !0) && zyn(r, "end")) {
    let p = r,
      f = [];
    for (; f.push(p), !p.isTextblock;) p = p.lastChild;
    let g = s,
      _ = 1;
    for (; !g.isTextblock; g = g.firstChild) _++;
    if (p.canReplace(p.childCount, p.childCount, g.content)) {
      if (n) {
        let b = xp.empty;
        for (let S = f.length - 1; S >= 0; S--) b = xp.from(f[S].copy(b));
        let y = t.tr.step(new _he(e.pos - f.length, e.pos + s.nodeSize, e.pos + _, e.pos + s.nodeSize - _, new Eg(b, f.length, 0), 0, !0));
        n(y.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Ybh(t) {
  return function (e, n) {
    let i = e.selection,
      r = t < 0 ? i.$from : i.$to,
      s = r.depth;
    for (; r.node(s).isInline;) {
      if (!s) return !1;
      s--;
    }
    return r.node(s).isTextblock ? (n && n(e.tr.setSelection(r_.create(e.doc, t < 0 ? r.start(s) : r.end(s)))), !0) : !1;
  };
}
function qS1(t, e = null) {
  return function (n, i) {
    let {
        $from: r,
        $to: s
      } = n.selection,
      o = r.blockRange(s),
      a = o && tra(o, t, e);
    return a ? (i && i(n.tr.wrap(o, a).scrollIntoView()), !0) : !1;
  };
}
function Xbh(t, e = null) {
  return function (n, i) {
    let r = !1;
    for (let s = 0; s < n.selection.ranges.length && !r; s++) {
      let {
        $from: {
          pos: o
        },
        $to: {
          pos: a
        }
      } = n.selection.ranges[s];
      n.doc.nodesBetween(o, a, (l, c) => {
        if (r) return !1;
        if (!(!l.isTextblock || l.hasMarkup(t, e))) if (l.type == t) r = !0;else {
          let u = n.doc.resolve(c),
            d = u.index();
          r = u.parent.canReplaceWith(d, d + 1, t);
        }
      });
    }
    if (!r) return !1;
    if (i) {
      let s = n.tr;
      for (let o = 0; o < n.selection.ranges.length; o++) {
        let {
          $from: {
            pos: a
          },
          $to: {
            pos: l
          }
        } = n.selection.ranges[o];
        s.setBlockType(a, l, t, e);
      }
      i(s.scrollIntoView());
    }
    return !0;
  };
}
function msa(...t) {
  return function (e, n, i) {
    for (let r = 0; r < t.length; r++) if (t[r](e, n, i)) return !0;
    return !1;
  };
}