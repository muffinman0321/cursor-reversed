var lgl,
  ugl = W({
    "parser.js"() {
      I(), Zvs(), sgl(), lgl = class {
        constructor(e) {
          this.atNewLine = !0, this.atScalar = !1, this.indent = 0, this.offset = 0, this.onKeyLine = !1, this.stack = [], this.source = "", this.type = "", this.lexer = new rgl(), this.onNewLine = e;
        }
        *parse(e, t = !1) {
          this.onNewLine && this.offset === 0 && this.onNewLine(0);
          for (const n of this.lexer.lex(e, t)) yield* this.next(n);
          t || (yield* this.end());
        }
        *next(e) {
          if (this.source = e, this.atScalar) {
            this.atScalar = !1, yield* this.step(), this.offset += e.length;
            return;
          }
          const t = Qnf(e);
          if (t) {
            if (t === "scalar") this.atNewLine = !1, this.atScalar = !0, this.type = "scalar";else {
              switch (this.type = t, yield* this.step(), t) {
                case "newline":
                  this.atNewLine = !0, this.indent = 0, this.onNewLine && this.onNewLine(this.offset + e.length);
                  break;
                case "space":
                  this.atNewLine && e[0] === " " && (this.indent += e.length);
                  break;
                case "explicit-key-ind":
                case "map-value-ind":
                case "seq-item-ind":
                  this.atNewLine && (this.indent += e.length);
                  break;
                case "doc-mode":
                case "flow-error-end":
                  return;
                default:
                  this.atNewLine = !1;
              }
              this.offset += e.length;
            }
          } else {
            const n = `Not a YAML token: ${e}`;
            yield* this.pop({
              type: "error",
              offset: this.offset,
              message: n,
              source: e
            }), this.offset += e.length;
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
          const e = this.peek(1);
          if (this.type === "doc-end" && e?.type !== "doc-end") {
            for (; this.stack.length > 0;) yield* this.pop();
            this.stack.push({
              type: "doc-end",
              offset: this.offset,
              source: this.source
            });
            return;
          }
          if (!e) return yield* this.stream();
          switch (e.type) {
            case "document":
              return yield* this.document(e);
            case "alias":
            case "scalar":
            case "single-quoted-scalar":
            case "double-quoted-scalar":
              return yield* this.scalar(e);
            case "block-scalar":
              return yield* this.blockScalar(e);
            case "block-map":
              return yield* this.blockMap(e);
            case "block-seq":
              return yield* this.blockSequence(e);
            case "flow-collection":
              return yield* this.flowCollection(e);
            case "doc-end":
              return yield* this.documentEnd(e);
          }
          yield* this.pop();
        }
        peek(e) {
          return this.stack[this.stack.length - e];
        }
        *pop(e) {
          const t = e ?? this.stack.pop();
          if (!t) yield {
            type: "error",
            offset: this.offset,
            source: "",
            message: "Tried to pop an empty stack"
          };else if (this.stack.length === 0) yield t;else {
            const n = this.peek(1);
            switch (t.type === "block-scalar" ? t.indent = "indent" in n ? n.indent : 0 : t.type === "flow-collection" && n.type === "document" && (t.indent = 0), t.type === "flow-collection" && cgl(t), n.type) {
              case "document":
                n.value = t;
                break;
              case "block-scalar":
                n.props.push(t);
                break;
              case "block-map":
                {
                  const i = n.items[n.items.length - 1];
                  if (i.value) {
                    n.items.push({
                      start: [],
                      key: t,
                      sep: []
                    }), this.onKeyLine = !0;
                    return;
                  } else if (i.sep) i.value = t;else {
                    Object.assign(i, {
                      key: t,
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
                    value: t
                  }) : i.value = t;
                  break;
                }
              case "flow-collection":
                {
                  const i = n.items[n.items.length - 1];
                  !i || i.value ? n.items.push({
                    start: [],
                    key: t,
                    sep: []
                  }) : i.sep ? i.value = t : Object.assign(i, {
                    key: t,
                    sep: []
                  });
                  return;
                }
              default:
                yield* this.pop(), yield* this.pop(t);
            }
            if ((n.type === "document" || n.type === "block-map" || n.type === "block-seq") && (t.type === "block-map" || t.type === "block-seq")) {
              const i = t.items[t.items.length - 1];
              i && !i.sep && !i.value && i.start.length > 0 && ogl(i.start) === -1 && (t.indent === 0 || i.start.every(r => r.type !== "comment" || r.indent < t.indent)) && (n.type === "document" ? n.end = i.start : n.items.push({
                start: i.start
              }), t.items.splice(-1, 1));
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
                const e = {
                  type: "document",
                  offset: this.offset,
                  start: []
                };
                this.type === "doc-start" && e.start.push(this.sourceToken), this.stack.push(e);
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
        *document(e) {
          if (e.value) return yield* this.lineEnd(e);
          switch (this.type) {
            case "doc-start":
              {
                ogl(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
                return;
              }
            case "anchor":
            case "tag":
            case "space":
            case "comment":
            case "newline":
              e.start.push(this.sourceToken);
              return;
          }
          const t = this.startBlockValue(e);
          t ? this.stack.push(t) : yield {
            type: "error",
            offset: this.offset,
            message: `Unexpected ${this.type} token in YAML document`,
            source: this.source
          };
        }
        *scalar(e) {
          if (this.type === "map-value-ind") {
            const t = yxi(this.peek(2)),
              n = N6t(t);
            let i;
            e.end ? (i = e.end, i.push(this.sourceToken), delete e.end) : i = [this.sourceToken];
            const r = {
              type: "block-map",
              offset: e.offset,
              indent: e.indent,
              items: [{
                start: n,
                key: e,
                sep: i
              }]
            };
            this.onKeyLine = !0, this.stack[this.stack.length - 1] = r;
          } else yield* this.lineEnd(e);
        }
        *blockScalar(e) {
          switch (this.type) {
            case "space":
            case "comment":
            case "newline":
              e.props.push(this.sourceToken);
              return;
            case "scalar":
              if (e.source = this.source, this.atNewLine = !0, this.indent = 0, this.onNewLine) {
                let t = this.source.indexOf(`
`) + 1;
                for (; t !== 0;) this.onNewLine(this.offset + t), t = this.source.indexOf(`
`, t) + 1;
              }
              yield* this.pop();
              break;
            default:
              yield* this.pop(), yield* this.step();
          }
        }
        *blockMap(e) {
          const t = e.items[e.items.length - 1];
          switch (this.type) {
            case "newline":
              if (this.onKeyLine = !1, t.value) {
                const n = "end" in t.value ? t.value.end : void 0;
                (Array.isArray(n) ? n[n.length - 1] : void 0)?.type === "comment" ? n?.push(this.sourceToken) : e.items.push({
                  start: [this.sourceToken]
                });
              } else t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
              return;
            case "space":
            case "comment":
              if (t.value) e.items.push({
                start: [this.sourceToken]
              });else if (t.sep) t.sep.push(this.sourceToken);else {
                if (this.atIndentedComment(t.start, e.indent)) {
                  const i = e.items[e.items.length - 2]?.value?.end;
                  if (Array.isArray(i)) {
                    Sxi(i, t.start), i.push(this.sourceToken), e.items.pop();
                    return;
                  }
                }
                t.start.push(this.sourceToken);
              }
              return;
          }
          if (this.indent >= e.indent) {
            const n = !this.onKeyLine && this.indent === e.indent,
              i = n && (t.sep || t.explicitKey) && this.type !== "seq-item-ind";
            let r = [];
            if (i && t.sep && !t.value) {
              const s = [];
              for (let o = 0; o < t.sep.length; ++o) {
                const a = t.sep[o];
                switch (a.type) {
                  case "newline":
                    s.push(o);
                    break;
                  case "space":
                    break;
                  case "comment":
                    a.indent > e.indent && (s.length = 0);
                    break;
                  default:
                    s.length = 0;
                }
              }
              s.length >= 2 && (r = t.sep.splice(s[1]));
            }
            switch (this.type) {
              case "anchor":
              case "tag":
                i || t.value ? (r.push(this.sourceToken), e.items.push({
                  start: r
                }), this.onKeyLine = !0) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
                return;
              case "explicit-key-ind":
                !t.sep && !t.explicitKey ? (t.start.push(this.sourceToken), t.explicitKey = !0) : i || t.value ? (r.push(this.sourceToken), e.items.push({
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
                if (t.explicitKey) {
                  if (t.sep) {
                    if (t.value) e.items.push({
                      start: [],
                      key: null,
                      sep: [this.sourceToken]
                    });else if (aZe(t.sep, "map-value-ind")) this.stack.push({
                      type: "block-map",
                      offset: this.offset,
                      indent: this.indent,
                      items: [{
                        start: r,
                        key: null,
                        sep: [this.sourceToken]
                      }]
                    });else if (agl(t.key) && !aZe(t.sep, "newline")) {
                      const s = N6t(t.start),
                        o = t.key,
                        a = t.sep;
                      a.push(this.sourceToken), delete t.key, delete t.sep, this.stack.push({
                        type: "block-map",
                        offset: this.offset,
                        indent: this.indent,
                        items: [{
                          start: s,
                          key: o,
                          sep: a
                        }]
                      });
                    } else r.length > 0 ? t.sep = t.sep.concat(r, this.sourceToken) : t.sep.push(this.sourceToken);
                  } else if (aZe(t.start, "newline")) Object.assign(t, {
                    key: null,
                    sep: [this.sourceToken]
                  });else {
                    const s = N6t(t.start);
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
                } else t.sep ? t.value || i ? e.items.push({
                  start: r,
                  key: null,
                  sep: [this.sourceToken]
                }) : aZe(t.sep, "map-value-ind") ? this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{
                    start: [],
                    key: null,
                    sep: [this.sourceToken]
                  }]
                }) : t.sep.push(this.sourceToken) : Object.assign(t, {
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
                  i || t.value ? (e.items.push({
                    start: r,
                    key: s,
                    sep: []
                  }), this.onKeyLine = !0) : t.sep ? this.stack.push(s) : (Object.assign(t, {
                    key: s,
                    sep: []
                  }), this.onKeyLine = !0);
                  return;
                }
              default:
                {
                  const s = this.startBlockValue(e);
                  if (s) {
                    if (s.type === "block-seq") {
                      if (!t.explicitKey && t.sep && !aZe(t.sep, "newline")) {
                        yield* this.pop({
                          type: "error",
                          offset: this.offset,
                          message: "Unexpected block-seq-ind on same line with key",
                          source: this.source
                        });
                        return;
                      }
                    } else n && e.items.push({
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
        *blockSequence(e) {
          const t = e.items[e.items.length - 1];
          switch (this.type) {
            case "newline":
              if (t.value) {
                const n = "end" in t.value ? t.value.end : void 0;
                (Array.isArray(n) ? n[n.length - 1] : void 0)?.type === "comment" ? n?.push(this.sourceToken) : e.items.push({
                  start: [this.sourceToken]
                });
              } else t.start.push(this.sourceToken);
              return;
            case "space":
            case "comment":
              if (t.value) e.items.push({
                start: [this.sourceToken]
              });else {
                if (this.atIndentedComment(t.start, e.indent)) {
                  const i = e.items[e.items.length - 2]?.value?.end;
                  if (Array.isArray(i)) {
                    Sxi(i, t.start), i.push(this.sourceToken), e.items.pop();
                    return;
                  }
                }
                t.start.push(this.sourceToken);
              }
              return;
            case "anchor":
            case "tag":
              if (t.value || this.indent <= e.indent) break;
              t.start.push(this.sourceToken);
              return;
            case "seq-item-ind":
              if (this.indent !== e.indent) break;
              t.value || aZe(t.start, "seq-item-ind") ? e.items.push({
                start: [this.sourceToken]
              }) : t.start.push(this.sourceToken);
              return;
          }
          if (this.indent > e.indent) {
            const n = this.startBlockValue(e);
            if (n) {
              this.stack.push(n);
              return;
            }
          }
          yield* this.pop(), yield* this.step();
        }
        *flowCollection(e) {
          const t = e.items[e.items.length - 1];
          if (this.type === "flow-error-end") {
            let n;
            do yield* this.pop(), n = this.peek(1); while (n?.type === "flow-collection");
          } else if (e.end.length === 0) {
            switch (this.type) {
              case "comma":
              case "explicit-key-ind":
                !t || t.sep ? e.items.push({
                  start: [this.sourceToken]
                }) : t.start.push(this.sourceToken);
                return;
              case "map-value-ind":
                !t || t.value ? e.items.push({
                  start: [],
                  key: null,
                  sep: [this.sourceToken]
                }) : t.sep ? t.sep.push(this.sourceToken) : Object.assign(t, {
                  key: null,
                  sep: [this.sourceToken]
                });
                return;
              case "space":
              case "comment":
              case "newline":
              case "anchor":
              case "tag":
                !t || t.value ? e.items.push({
                  start: [this.sourceToken]
                }) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
                return;
              case "alias":
              case "scalar":
              case "single-quoted-scalar":
              case "double-quoted-scalar":
                {
                  const i = this.flowScalar(this.type);
                  !t || t.value ? e.items.push({
                    start: [],
                    key: i,
                    sep: []
                  }) : t.sep ? this.stack.push(i) : Object.assign(t, {
                    key: i,
                    sep: []
                  });
                  return;
                }
              case "flow-map-end":
              case "flow-seq-end":
                e.end.push(this.sourceToken);
                return;
            }
            const n = this.startBlockValue(e);
            n ? this.stack.push(n) : (yield* this.pop(), yield* this.step());
          } else {
            const n = this.peek(2);
            if (n.type === "block-map" && (this.type === "map-value-ind" && n.indent === e.indent || this.type === "newline" && !n.items[n.items.length - 1].sep)) yield* this.pop(), yield* this.step();else if (this.type === "map-value-ind" && n.type !== "flow-collection") {
              const i = yxi(n),
                r = N6t(i);
              cgl(e);
              const s = e.end.splice(1, e.end.length);
              s.push(this.sourceToken);
              const o = {
                type: "block-map",
                offset: e.offset,
                indent: e.indent,
                items: [{
                  start: r,
                  key: e,
                  sep: s
                }]
              };
              this.onKeyLine = !0, this.stack[this.stack.length - 1] = o;
            } else yield* this.lineEnd(e);
          }
        }
        flowScalar(e) {
          if (this.onNewLine) {
            let t = this.source.indexOf(`
`) + 1;
            for (; t !== 0;) this.onNewLine(this.offset + t), t = this.source.indexOf(`
`, t) + 1;
          }
          return {
            type: e,
            offset: this.offset,
            indent: this.indent,
            source: this.source
          };
        }
        startBlockValue(e) {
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
                const t = yxi(e),
                  n = N6t(t);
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
                const t = yxi(e),
                  n = N6t(t);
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
        atIndentedComment(e, t) {
          return this.type !== "comment" || this.indent <= t ? !1 : e.every(n => n.type === "newline" || n.type === "space");
        }
        *documentEnd(e) {
          this.type !== "doc-mode" && (e.end ? e.end.push(this.sourceToken) : e.end = [this.sourceToken], this.type === "newline" && (yield* this.pop()));
        }
        *lineEnd(e) {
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
              e.end ? e.end.push(this.sourceToken) : e.end = [this.sourceToken], this.type === "newline" && (yield* this.pop());
          }
        }
      };
    }
  });
function Jnf(e) {
  const t = e.prettyErrors !== !1;
  return {
    lineCounter: e.lineCounter || t && new Jvs() || null,
    prettyErrors: t
  };
}
function eif(e, t = {}) {
  const {
      lineCounter: n,
      prettyErrors: i
    } = Jnf(t),
    r = new lgl(n?.addNewLine),
    s = new Qml(t);
  let o = null;
  for (const a of s.compose(r.parse(e), !0, e.length)) if (!o) o = a;else if (o.options.logLevel !== "silent") {
    o.errors.push(new D6t(a.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
    break;
  }
  return i && n && (o.errors.forEach(Hvs(e, n)), o.warnings.forEach(Hvs(e, n))), o;
}
var dgl = W({
    "public-api.js"() {
      I(), Jml(), hxi(), pxi(), rml(), UE(), e_s(), ugl();
    }
  }),
  tif = W({
    "index.js"() {
      I(), Jml(), hxi(), Uml(), pxi(), zIi(), UE(), Zvt(), L$(), Jvt(), t_t(), Zvs(), sgl(), e_s(), ugl(), dgl(), GIi();
    }
  }),
  nif = W({
    "index.js"() {
      I(), tif();
    }
  }),
  VCn,
  qCn,
  kxi,
  zCn = W({
    "trusted-types.js"() {
      "use strict";

      I(), VCn = (function () {
        if (typeof window > "u" || !window.trustedTypes) return null;
        if (window.__anysphereUiTrustedTypesPolicy) return window.__anysphereUiTrustedTypesPolicy;
        var e = window.trustedTypes.createPolicy("anysphereUiPolicy", {
          createHTML: function (t) {
            return t;
          }
        });
        return window.__anysphereUiTrustedTypesPolicy = e, e;
      })(), qCn = function (e, t) {
        VCn ? e.innerHTML = VCn.createHTML(t) : e.innerHTML = t;
      }, kxi = function (e, t, n) {
        return VCn ? e.parseFromString(VCn.createHTML(t), n) : e.parseFromString(t, n);
      };
    }
  }),
  hgl = W({
    "index.js"() {
      I();
    }
  });
function pgl(e, t) {
  let {
    $cursor: n
  } = e.selection;
  return !n || (t ? !t.endOfTextblock("backward", e) : n.parentOffset > 0) ? null : n;
}
function mgl(e, t, n) {
  let i = t.nodeBefore,
    r = i,
    s = t.pos - 1;
  for (; !r.isTextblock; s--) {
    if (r.type.spec.isolating) return !1;
    let u = r.lastChild;
    if (!u) return !1;
    r = u;
  }
  let o = t.nodeAfter,
    a = o,
    c = t.pos + 1;
  for (; !a.isTextblock; c++) {
    if (a.type.spec.isolating) return !1;
    let u = a.firstChild;
    if (!u) return !1;
    a = u;
  }
  let l = DIi(e.doc, s, c, gm.empty);
  if (!l || l.from != s || l instanceof Rse && l.slice.size >= c - s) return !1;
  if (n) {
    let u = e.tr.step(l);
    u.setSelection(Vg.create(u.doc, s)), n(u.scrollIntoView());
  }
  return !0;
}
function O6t(e, t, n = !1) {
  for (let i = e; i; i = t == "start" ? i.firstChild : i.lastChild) {
    if (i.isTextblock) return !0;
    if (n && i.childCount != 1) return !1;
  }
  return !1;
}
function t_s(e) {
  if (!e.parent.type.spec.isolating) for (let t = e.depth - 1; t >= 0; t--) {
    if (e.index(t) > 0) return e.doc.resolve(e.before(t + 1));
    if (e.node(t).type.spec.isolating) break;
  }
  return null;
}
function ggl(e, t) {
  let {
    $cursor: n
  } = e.selection;
  return !n || (t ? !t.endOfTextblock("forward", e) : n.parentOffset < n.parent.content.size) ? null : n;
}
function n_s(e) {
  if (!e.parent.type.spec.isolating) for (let t = e.depth - 1; t >= 0; t--) {
    let n = e.node(t);
    if (e.index(t) + 1 < n.childCount) return e.doc.resolve(e.after(t + 1));
    if (n.type.spec.isolating) break;
  }
  return null;
}
function i_s(e) {
  for (let t = 0; t < e.edgeCount; t++) {
    let {
      type: n
    } = e.edge(t);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
function iif(e) {
  return (t, n) => {
    let {
      $from: i,
      $to: r
    } = t.selection;
    if (t.selection instanceof M_ && t.selection.node.isBlock) return !i.parentOffset || !L6e(t.doc, i.pos) ? !1 : (n && n(t.tr.split(i.pos).scrollIntoView()), !0);
    if (!i.depth) return !1;
    let s = [],
      o,
      a,
      c = !1,
      l = !1;
    for (let g = i.depth;; g--) if (i.node(g).isBlock) {
      c = i.end(g) == i.pos + (i.depth - g), l = i.start(g) == i.pos - (i.depth - g), a = i_s(i.node(g - 1).contentMatchAt(i.indexAfter(g - 1)));
      let v = e && e(r.parent, c, i);
      s.unshift(v || (c && a ? {
        type: a
      } : null)), o = g;
      break;
    } else {
      if (g == 1) return !1;
      s.unshift(null);
    }
    let u = t.tr;
    (t.selection instanceof Vg || t.selection instanceof E0e) && u.deleteSelection();
    let h = u.mapping.map(i.pos),
      p = L6e(u.doc, h, s.length, s);
    if (p || (s[0] = a ? {
      type: a
    } : null, p = L6e(u.doc, h, s.length, s)), !p) return !1;
    if (u.split(h, s.length, s), !c && l && i.node(o).type != a) {
      let g = u.mapping.map(i.before(o)),
        f = u.doc.resolve(g);
      a && i.node(o - 1).canReplaceWith(f.index(), f.index() + 1, a) && u.setNodeMarkup(u.mapping.map(i.before(o)), a);
    }
    return n && n(u.scrollIntoView()), !0;
  };
}
function rif(e, t, n) {
  let i = t.nodeBefore,
    r = t.nodeAfter,
    s = t.index();
  return !i || !r || !i.type.compatibleContent(r.type) ? !1 : !i.content.size && t.parent.canReplace(s - 1, s) ? (n && n(e.tr.delete(t.pos - i.nodeSize, t.pos).scrollIntoView()), !0) : !t.parent.canReplace(s, s + 1) || !(r.isTextblock || iZe(e.doc, t.pos)) ? !1 : (n && n(e.tr.join(t.pos).scrollIntoView()), !0);
}
function fgl(e, t, n, i) {
  let r = t.nodeBefore,
    s = t.nodeAfter,
    o,
    a,
    c = r.type.spec.isolating || s.type.spec.isolating;
  if (!c && rif(e, t, n)) return !0;
  let l = !c && t.parent.canReplace(t.index(), t.index() + 1);
  if (l && (o = (a = r.contentMatchAt(r.childCount)).findWrapping(s.type)) && a.matchType(o[0] || s.type).validEnd) {
    if (n) {
      let g = t.pos + s.nodeSize,
        f = jd.empty;
      for (let y = o.length - 1; y >= 0; y--) f = jd.from(o[y].create(null, f));
      f = jd.from(r.copy(f));
      let v = e.tr.step(new Ree(t.pos - 1, g, t.pos, g, new gm(f, 1, 0), o.length, !0)),
        b = v.doc.resolve(g + 2 * o.length);
      b.nodeAfter && b.nodeAfter.type == r.type && iZe(v.doc, b.pos) && v.join(b.pos), n(v.scrollIntoView());
    }
    return !0;
  }
  let u = s.type.spec.isolating || i > 0 && c ? null : lb.findFrom(t, 1),
    h = u && u.$from.blockRange(u.$to),
    p = h && b6t(h);
  if (p != null && p >= t.depth) return n && n(e.tr.lift(h, p).scrollIntoView()), !0;
  if (l && O6t(s, "start", !0) && O6t(r, "end")) {
    let g = r,
      f = [];
    for (; f.push(g), !g.isTextblock;) g = g.lastChild;
    let v = s,
      b = 1;
    for (; !v.isTextblock; v = v.firstChild) b++;
    if (g.canReplace(g.childCount, g.childCount, v.content)) {
      if (n) {
        let y = jd.empty;
        for (let E = f.length - 1; E >= 0; E--) y = jd.from(f[E].copy(y));
        let w = e.tr.step(new Ree(t.pos - f.length, t.pos + s.nodeSize, t.pos + b, t.pos + s.nodeSize - b, new gm(y, f.length, 0), 0, !0));
        n(w.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function vgl(e) {
  return function (t, n) {
    let i = t.selection,
      r = e < 0 ? i.$from : i.$to,
      s = r.depth;
    for (; r.node(s).isInline;) {
      if (!s) return !1;
      s--;
    }
    return r.node(s).isTextblock ? (n && n(t.tr.setSelection(Vg.create(t.doc, e < 0 ? r.start(s) : r.end(s)))), !0) : !1;
  };
}
function sif(e, t = null) {
  return function (n, i) {
    let {
        $from: r,
        $to: s
      } = n.selection,
      o = r.blockRange(s),
      a = o && jfs(o, e, t);
    return a ? (i && i(n.tr.wrap(o, a).scrollIntoView()), !0) : !1;
  };
}
function _gl(e, t = null) {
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
      n.doc.nodesBetween(o, a, (c, l) => {
        if (r) return !1;
        if (!(!c.isTextblock || c.hasMarkup(e, t))) if (c.type == e) r = !0;else {
          let u = n.doc.resolve(l),
            h = u.index();
          r = u.parent.canReplaceWith(h, h + 1, e);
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
            pos: c
          }
        } = n.selection.ranges[o];
        s.setBlockType(a, c, e, t);
      }
      i(s.scrollIntoView());
    }
    return !0;
  };
}
function r_s(...e) {
  return function (t, n, i) {
    for (let r = 0; r < e.length; r++) if (e[r](t, n, i)) return !0;
    return !1;
  };
}