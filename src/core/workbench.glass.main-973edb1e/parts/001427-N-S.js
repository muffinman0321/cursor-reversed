function N$S(t) {
  const e = zLa(6),
    {
      activeFilter: n,
      onSelect: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = [{
    id: "all",
    label: "All Tasks",
    description: "Everything on the board"
  }, {
    id: "working",
    label: "Working",
    description: "Ready with dependencies satisfied"
  }, {
    id: "blocked",
    label: "Blocked",
    description: "Waiting on a dependency or cycle"
  }], e[0] = r) : r = e[0];
  const s = r;
  let o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = P4(mn.Trigger, {
    children: P4(Fn, {
      variant: "ghost",
      size: "md",
      "aria-haspopup": "menu",
      "aria-label": "Filter tasks",
      leadingIcon: "funnel-simple",
      children: "Filter"
    })
  }), e[1] = o) : o = e[1];
  let a;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = s.map(L$S), e[2] = a) : a = e[2];
  let l;
  return e[3] !== n || e[4] !== i ? (l = DCn(mn, {
    children: [o, P4(mn.Content, {
      "aria-label": "Project filters",
      children: P4(mn.Section, {
        title: "Status",
        children: P4(mn.RadioGroup, {
          "aria-label": "Status",
          value: n,
          onValueChange: i,
          children: a
        })
      })
    })]
  }), e[3] = n, e[4] = i, e[5] = l) : l = e[5], l;
}
function L$S(t) {
  return P4(mn.RadioItem, {
    value: t.id,
    label: t.label,
    description: t.description,
    closeOnSelect: !0,
    children: t.label
  }, t.id);
}
var VLa,
  O$S = L({
    "ProjectView.js"() {
      "use strict";

      E(), OjS(), ZjS(), KOr(), e$S(), R$S(), sha(), Ewa(), aCa(), xd(), Ob(), $Ma(), Sw(), n$(), VLa = [{
        id: "tasks",
        label: "Tasks"
      }, {
        id: "context",
        label: "Context"
      }, {
        id: "customize",
        label: "Customize"
      }];
    }
  });
import { jsx as VDp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as F$S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function B$S(t) {
  const e = F$S(9),
    {
      icon: n,
      size: i,
      tone: r
    } = t,
    s = i === void 0 ? "md" : i,
    o = r === void 0 ? "default" : r,
    a = KLa[s];
  let l;
  e[0] !== a ? (l = [KLa.root, a], e[0] = a, e[1] = l) : l = e[1];
  const c = KDp[s];
  let u;
  e[2] !== n || e[3] !== c ? (u = VDp($t, {
    name: n,
    size: c
  }), e[2] = n, e[3] = c, e[4] = u) : u = e[4];
  let d;
  return e[5] !== l || e[6] !== u || e[7] !== o ? (d = VDp(Vit, {
    tone: o,
    rootStyle: l,
    "aria-hidden": !0,
    children: u
  }), e[5] = l, e[6] = u, e[7] = o, e[8] = d) : d = e[8], d;
}
var KLa,
  KDp,
  U$S = L({
    "ProjectBadge.js"() {
      "use strict";

      E(), Kit(), xd(), KLa = {
        root: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kXLuUW: "ui-xymvpz",
          kaIpWk: "ui-1i4c3av",
          kKwaWg: "ui-14gc5zb",
          $$css: !0
        },
        sm: {
          kzqmXN: "ui-1pwdyn5",
          kZKoxP: "ui-1vatr1o",
          $$css: !0
        },
        md: {
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          $$css: !0
        },
        lg: {
          kzqmXN: "ui-jst10v",
          kZKoxP: "ui-170hpbr",
          $$css: !0
        },
        xl: {
          kzqmXN: "ui-tiusyp",
          kZKoxP: "ui-12tj2o0",
          $$css: !0
        }
      }, KDp = {
        sm: "xs",
        md: "sm",
        lg: "lg",
        xl: "xl"
      };
    }
  });
import { jsx as YLa, jsxs as YDp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as j$S } from "./react-runtime/react/esm-compiler-runtime-production.js";
function $$S(t) {
  const e = j$S(33);
  let n, i, r, s, o, a, l;
  e[0] !== t ? ({
    children: i,
    leading: r,
    trailing: l,
    selected: a,
    rootStyle: o,
    ref: s,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7]);
  const c = a === void 0 ? !1 : a,
    u = c || n.onClick !== void 0 || n.role === "button" || n.tabIndex !== void 0,
    d = u ? "background" : void 0,
    h = u ? "background" : void 0;
  let p;
  e[8] !== u || e[9] !== o || e[10] !== c ? (p = yn(XDp, Tqr.root, u && Tqr.interactive, c && Tqr.selected, o), e[8] = u, e[9] = o, e[10] = c, e[11] = p) : p = e[11];
  const f = r === void 0 ? !0 : void 0;
  let g;
  e[12] !== r || e[13] !== f ? (g = YLa("div", {
    className: "ui-78zum5 ui-y1keyj ui-2lwn1j ui-2lah0s ui-6s0dn4 ui-l56j7k",
    "aria-hidden": f,
    "data-project-list-glyph-slot": !0,
    children: r
  }), e[12] = r, e[13] = f, e[14] = g) : g = e[14];
  let _;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    0: {
      className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-6s0dn4 ui-11twubx ui-6ikm8r ui-10wlt62 ui-17v7654 ui-1iusha1"
    },
    1: {
      className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-6s0dn4 ui-11twubx ui-6ikm8r ui-10wlt62 ui-1iusha1 ui-1xpa7k"
    }
  }, e[15] = _) : _ = e[15];
  const b = _[(l !== void 0) << 0];
  let y;
  e[16] !== i ? (y = YLa("div", {
    className: "ui-78zum5 ui-2lwn1j ui-1mkiy5m ui-12lumcd ui-dt5ytf ui-l56j7k ui-137clkk ui-6ikm8r ui-10wlt62 ui-j9uezu ui-pf9j6y ui-ip9h3s ui-1bxrdft",
    "data-project-list-title-column": !0,
    children: i
  }), e[16] = i, e[17] = y) : y = e[17];
  let S;
  e[18] !== l ? (S = l === void 0 ? null : YLa("div", {
    className: "ui-3nfvp2 ui-2lah0s ui-6s0dn4 ui-g01cxk ui-1lty2u ui-okmix3 ui-47corl ui-rvovp9 ui-1pmo5vx ui-19991ni ui-7pq1vu ui-6ekqhr",
    "data-project-item-trailing-slot": !0,
    children: l
  }), e[18] = l, e[19] = S) : S = e[19];
  let k;
  e[20] !== S || e[21] !== b || e[22] !== y ? (k = YDp("div", {
    ...b,
    children: [y, S]
  }), e[20] = S, e[21] = b, e[22] = y, e[23] = k) : k = e[23];
  let w;
  return e[24] !== n || e[25] !== u || e[26] !== s || e[27] !== k || e[28] !== d || e[29] !== h || e[30] !== p || e[31] !== g ? (w = YDp("article", {
    ref: s,
    "data-project-list-item-surface": !0,
    "data-project-list-item-interactive": u,
    "data-project-card-layout": "list",
    "data-project-card-focus-treatment": d,
    "data-project-card-selection-treatment": h,
    ...n,
    ...p,
    children: [g, k]
  }), e[24] = n, e[25] = u, e[26] = s, e[27] = k, e[28] = d, e[29] = h, e[30] = p, e[31] = g, e[32] = w) : w = e[32], w;
}
var XDp,
  NCn,
  Tqr,
  H$S = L({
    "ProjectListItemSurface.js"() {
      "use strict";

      E(), Za(), XDp = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, NCn = 14, Tqr = {
        root: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kUk6DE: "ui-12lumcd",
          k7Eaqz: "ui-euugli",
          kAzted: "ui-phwom3",
          km5ZXQ: "ui-qr9sye",
          koQZXg: "ui-1yywrm5",
          kpe85a: "ui-1f2e1fj",
          kE3dHu: "ui-1t7xhzw",
          k9WMMc: "ui-dpxx8g",
          kMwMTN: "ui-1wd3ewq",
          khDVqt: "ui-uxw1ft",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kaIpWk: "ui-1m7fhj7",
          kWkggS: "ui-jbqb8w",
          kMeerF: "ui-1k57tk5",
          $$css: !0
        },
        interactive: {
          kWkggS: "ui-jbqb8w ui-qjnua1 ui-10co6l2",
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        selected: {
          kWkggS: "ui-i07v4r ui-1iuyybk ui-19wsfbc",
          $$css: !0
        }
      };
    }
  }),
  $yi,
  sX,
  XLa,
  QDp,
  W$S = L({
    "index.js"() {
      E(), $yi = 200, sX = function () {}, sX.prototype.append = function (e) {
        return e.length ? (e = sX.from(e), !this.length && e || e.length < $yi && this.leafAppend(e) || this.length < $yi && e.leafPrepend(this) || this.appendInner(e)) : this;
      }, sX.prototype.prepend = function (e) {
        return e.length ? sX.from(e).append(this) : this;
      }, sX.prototype.appendInner = function (e) {
        return new QDp(this, e);
      }, sX.prototype.slice = function (e, n) {
        return e === void 0 && (e = 0), n === void 0 && (n = this.length), e >= n ? sX.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, n));
      }, sX.prototype.get = function (e) {
        if (!(e < 0 || e >= this.length)) return this.getInner(e);
      }, sX.prototype.forEach = function (e, n, i) {
        n === void 0 && (n = 0), i === void 0 && (i = this.length), n <= i ? this.forEachInner(e, n, i, 0) : this.forEachInvertedInner(e, n, i, 0);
      }, sX.prototype.map = function (e, n, i) {
        n === void 0 && (n = 0), i === void 0 && (i = this.length);
        var r = [];
        return this.forEach(function (s, o) {
          return r.push(e(s, o));
        }, n, i), r;
      }, sX.from = function (e) {
        return e instanceof sX ? e : e && e.length ? new XLa(e) : sX.empty;
      }, XLa = (function (t) {
        function e(i) {
          t.call(this), this.values = i;
        }
        t && (e.__proto__ = t), e.prototype = Object.create(t && t.prototype), e.prototype.constructor = e;
        var n = {
          length: {
            configurable: !0
          },
          depth: {
            configurable: !0
          }
        };
        return e.prototype.flatten = function () {
          return this.values;
        }, e.prototype.sliceInner = function (r, s) {
          return r == 0 && s == this.length ? this : new e(this.values.slice(r, s));
        }, e.prototype.getInner = function (r) {
          return this.values[r];
        }, e.prototype.forEachInner = function (r, s, o, a) {
          for (var l = s; l < o; l++) if (r(this.values[l], a + l) === !1) return !1;
        }, e.prototype.forEachInvertedInner = function (r, s, o, a) {
          for (var l = s - 1; l >= o; l--) if (r(this.values[l], a + l) === !1) return !1;
        }, e.prototype.leafAppend = function (r) {
          if (this.length + r.length <= $yi) return new e(this.values.concat(r.flatten()));
        }, e.prototype.leafPrepend = function (r) {
          if (this.length + r.length <= $yi) return new e(r.flatten().concat(this.values));
        }, n.length.get = function () {
          return this.values.length;
        }, n.depth.get = function () {
          return 0;
        }, Object.defineProperties(e.prototype, n), e;
      })(sX), sX.empty = new XLa([]), QDp = (function (t) {
        function e(n, i) {
          t.call(this), this.left = n, this.right = i, this.length = n.length + i.length, this.depth = Math.max(n.depth, i.depth) + 1;
        }
        return t && (e.__proto__ = t), e.prototype = Object.create(t && t.prototype), e.prototype.constructor = e, e.prototype.flatten = function () {
          return this.left.flatten().concat(this.right.flatten());
        }, e.prototype.getInner = function (i) {
          return i < this.left.length ? this.left.get(i) : this.right.get(i - this.left.length);
        }, e.prototype.forEachInner = function (i, r, s, o) {
          var a = this.left.length;
          if (r < a && this.left.forEachInner(i, r, Math.min(s, a), o) === !1 || s > a && this.right.forEachInner(i, Math.max(r - a, 0), Math.min(this.length, s) - a, o + a) === !1) return !1;
        }, e.prototype.forEachInvertedInner = function (i, r, s, o) {
          var a = this.left.length;
          if (r > a && this.right.forEachInvertedInner(i, r - a, Math.max(s, a) - a, o + a) === !1 || s < a && this.left.forEachInvertedInner(i, Math.min(r, a), s, o) === !1) return !1;
        }, e.prototype.sliceInner = function (i, r) {
          if (i == 0 && r == this.length) return this;
          var s = this.left.length;
          return r <= s ? this.left.slice(i, r) : i >= s ? this.right.slice(i - s, r - s) : this.left.slice(i, s).append(this.right.slice(0, r - s));
        }, e.prototype.leafAppend = function (i) {
          var r = this.right.leafAppend(i);
          if (r) return new e(this.left, r);
        }, e.prototype.leafPrepend = function (i) {
          var r = this.left.leafPrepend(i);
          if (r) return new e(r, this.right);
        }, e.prototype.appendInner = function (i) {
          return this.left.depth >= Math.max(this.right.depth, i.depth) + 1 ? new e(this.left, new e(this.right, i)) : new e(this, i);
        }, e;
      })(sX);
    }
  });
function G$S(t, e) {
  let n;
  return t.forEach((i, r) => {
    if (i.selection && e-- == 0) return n = r, !1;
  }), t.slice(n);
}
function q$S(t, e, n, i) {
  let r = n.getMeta(wwt),
    s;
  if (r) return r.historyState;
  n.getMeta(JLa) && (t = new Mst(t.done, t.undone, null, 0, -1));
  let o = n.getMeta("appendedTransaction");
  if (n.steps.length == 0) return t;
  if (o && o.getMeta(wwt)) return o.getMeta(wwt).redo ? new Mst(t.done.addTransform(n, void 0, i, Eqr(e)), t.undone, ZDp(n.mapping.maps), t.prevTime, t.prevComposition) : new Mst(t.done, t.undone.addTransform(n, void 0, i, Eqr(e)), null, t.prevTime, t.prevComposition);
  if (n.getMeta("addToHistory") !== !1 && !(o && o.getMeta("addToHistory") === !1)) {
    let a = n.getMeta("composition"),
      l = t.prevTime == 0 || !o && t.prevComposition != a && (t.prevTime < (n.time || 0) - i.newGroupDelay || !z$S(n, t.prevRanges)),
      c = o ? QLa(t.prevRanges, n.mapping) : ZDp(n.mapping.maps);
    return new Mst(t.done.addTransform(n, l ? e.selection.getBookmark() : void 0, i, Eqr(e)), LCn.empty, c, n.time, a ?? t.prevComposition);
  } else return (s = n.getMeta("rebased")) ? new Mst(t.done.rebased(n, s), t.undone.rebased(n, s), QLa(t.prevRanges, n.mapping), t.prevTime, t.prevComposition) : new Mst(t.done.addMaps(n.mapping.maps), t.undone.addMaps(n.mapping.maps), QLa(t.prevRanges, n.mapping), t.prevTime, t.prevComposition);
}
function z$S(t, e) {
  if (!e) return !1;
  if (!t.docChanged) return !0;
  let n = !1;
  return t.mapping.maps[0].forEach((i, r) => {
    for (let s = 0; s < e.length; s += 2) i <= e[s + 1] && r >= e[s] && (n = !0);
  }), n;
}
function ZDp(t) {
  let e = [];
  for (let n = t.length - 1; n >= 0 && e.length == 0; n--) t[n].forEach((i, r, s, o) => e.push(s, o));
  return e;
}
function QLa(t, e) {
  if (!t) return null;
  let n = [];
  for (let i = 0; i < t.length; i += 2) {
    let r = e.map(t[i], 1),
      s = e.map(t[i + 1], -1);
    r <= s && n.push(r, s);
  }
  return n;
}
function V$S(t, e, n) {
  let i = Eqr(e),
    r = wwt.get(e).spec.config,
    s = (n ? t.undone : t.done).popEvent(e, i);
  if (!s) return null;
  let o = s.selection.resolve(s.transform.doc),
    a = (n ? t.done : t.undone).addTransform(s.transform, e.selection.getBookmark(), r, i),
    l = new Mst(n ? a : s.remaining, n ? s.remaining : a, null, 0, -1);
  return s.transform.setSelection(o).setMeta(wwt, {
    redo: n,
    historyState: l
  });
}
function Eqr(t) {
  let e = t.plugins;
  if (ZLa != e) {
    xqr = !1, ZLa = e;
    for (let n = 0; n < e.length; n++) if (e[n].spec.historyPreserveItems) {
      xqr = !0;
      break;
    }
  }
  return xqr;
}
function NGe(t) {
  return t.setMeta(JLa, !0);
}
function K$S(t = {}) {
  return t = {
    depth: t.depth || 100,
    newGroupDelay: t.newGroupDelay || 500
  }, new J1({
    key: wwt,
    state: {
      init() {
        return new Mst(LCn.empty, LCn.empty, null, 0, -1);
      },
      apply(e, n, i) {
        return q$S(n, i, e, t);
      }
    },
    config: t,
    props: {
      handleDOMEvents: {
        beforeinput(e, n) {
          let i = n.inputType,
            r = i == "historyUndo" ? Aqr : i == "historyRedo" ? Rqr : null;
          return !r || !e.editable ? !1 : (n.preventDefault(), r(e.state, e.dispatch));
        }
      }
    }
  });
}
function Iqr(t, e) {
  return (n, i) => {
    let r = wwt.getState(n);
    if (!r || (t ? r.undone : r.done).eventCount == 0) return !1;
    if (i) {
      let s = V$S(r, n, t);
      s && i(e ? s.scrollIntoView() : s);
    }
    return !0;
  };
}
var JDp,
  LCn,
  Pst,
  Mst,
  e3p,
  xqr,
  ZLa,
  wwt,
  JLa,
  Aqr,
  Rqr,
  Y$S,
  X$S,
  Cwt = L({
    "index.js"() {
      E(), W$S(), hit(), R0(), JDp = 500, LCn = class IGn {
        constructor(e, n) {
          this.items = e, this.eventCount = n;
        }
        popEvent(e, n) {
          if (this.eventCount == 0) return null;
          let i = this.items.length;
          for (;; i--) if (this.items.get(i - 1).selection) {
            --i;
            break;
          }
          let r, s;
          n && (r = this.remapping(i, this.items.length), s = r.maps.length);
          let o = e.tr,
            a,
            l,
            c = [],
            u = [];
          return this.items.forEach((d, h) => {
            if (!d.step) {
              r || (r = this.remapping(i, h + 1), s = r.maps.length), s--, u.push(d);
              return;
            }
            if (r) {
              u.push(new Pst(d.map));
              let p = d.step.map(r.slice(s)),
                f;
              p && o.maybeStep(p).doc && (f = o.mapping.maps[o.mapping.maps.length - 1], c.push(new Pst(f, void 0, void 0, c.length + u.length))), s--, f && r.appendMap(f, s);
            } else o.maybeStep(d.step);
            if (d.selection) return a = r ? d.selection.map(r.slice(s)) : d.selection, l = new IGn(this.items.slice(0, i).append(u.reverse().concat(c)), this.eventCount - 1), !1;
          }, this.items.length, 0), {
            remaining: l,
            transform: o,
            selection: a
          };
        }
        addTransform(e, n, i, r) {
          let s = [],
            o = this.eventCount,
            a = this.items,
            l = !r && a.length ? a.get(a.length - 1) : null;
          for (let u = 0; u < e.steps.length; u++) {
            let d = e.steps[u].invert(e.docs[u]),
              h = new Pst(e.mapping.maps[u], d, n),
              p;
            (p = l && l.merge(h)) && (h = p, u ? s.pop() : a = a.slice(0, a.length - 1)), s.push(h), n && (o++, n = void 0), r || (l = h);
          }
          let c = o - i.depth;
          return c > e3p && (a = G$S(a, c), o -= c), new IGn(a.append(s), o);
        }
        remapping(e, n) {
          let i = new lra();
          return this.items.forEach((r, s) => {
            let o = r.mirrorOffset != null && s - r.mirrorOffset >= e ? i.maps.length - r.mirrorOffset : void 0;
            i.appendMap(r.map, o);
          }, e, n), i;
        }
        addMaps(e) {
          return this.eventCount == 0 ? this : new IGn(this.items.append(e.map(n => new Pst(n))), this.eventCount);
        }
        rebased(e, n) {
          if (!this.eventCount) return this;
          let i = [],
            r = Math.max(0, this.items.length - n),
            s = e.mapping,
            o = e.steps.length,
            a = this.eventCount;
          this.items.forEach(h => {
            h.selection && a--;
          }, r);
          let l = n;
          this.items.forEach(h => {
            let p = s.getMirror(--l);
            if (p == null) return;
            o = Math.min(o, p);
            let f = s.maps[p];
            if (h.step) {
              let g = e.steps[p].invert(e.docs[p]),
                _ = h.selection && h.selection.map(s.slice(l + 1, p));
              _ && a++, i.push(new Pst(f, g, _));
            } else i.push(new Pst(f));
          }, r);
          let c = [];
          for (let h = n; h < o; h++) c.push(new Pst(s.maps[h]));
          let u = this.items.slice(0, r).append(c).append(i),
            d = new IGn(u, a);
          return d.emptyItemCount() > JDp && (d = d.compress(this.items.length - i.length)), d;
        }
        emptyItemCount() {
          let e = 0;
          return this.items.forEach(n => {
            n.step || e++;
          }), e;
        }
        compress(e = this.items.length) {
          let n = this.remapping(0, e),
            i = n.maps.length,
            r = [],
            s = 0;
          return this.items.forEach((o, a) => {
            if (a >= e) r.push(o), o.selection && s++;else if (o.step) {
              let l = o.step.map(n.slice(i)),
                c = l && l.getMap();
              if (i--, c && n.appendMap(c, i), l) {
                let u = o.selection && o.selection.map(n.slice(i));
                u && s++;
                let d = new Pst(c.invert(), l, u),
                  h,
                  p = r.length - 1;
                (h = r.length && r[p].merge(d)) ? r[p] = h : r.push(d);
              }
            } else o.map && i--;
          }, this.items.length, 0), new IGn(sX.from(r.reverse()), s);
        }
      }, LCn.empty = new LCn(sX.empty, 0), Pst = class Kuy {
        constructor(e, n, i, r) {
          this.map = e, this.step = n, this.selection = i, this.mirrorOffset = r;
        }
        merge(e) {
          if (this.step && e.step && !e.selection) {
            let n = e.step.merge(this.step);
            if (n) return new Kuy(n.getMap().invert(), n, this.selection);
          }
        }
      }, Mst = class {
        constructor(t, e, n, i, r) {
          this.done = t, this.undone = e, this.prevRanges = n, this.prevTime = i, this.prevComposition = r;
        }
      }, e3p = 20, xqr = !1, ZLa = null, wwt = new lk("history"), JLa = new lk("closeHistory"), Aqr = Iqr(!1, !0), Rqr = Iqr(!0, !0), Y$S = Iqr(!1, !1), X$S = Iqr(!0, !1);
    }
  }),
  Twt = L({
    "index.js"() {
      E();
    }
  });
function eOa(t) {
  t.dispatch(NGe(t.state.tr));
}
function Q$S(t, e) {
  const n = t.nodes.paragraph;
  if (!n) return null;
  const i = [];
  for (const r of e.split(`
`)) {
    const s = r.length === 0 ? n.createAndFill() : n.createAndFill(null, t.text(r));
    if (!s) return null;
    i.push(s);
  }
  return i;
}
function t3p(t, e, n) {
  const i = n.replace(/\r\n/g, `
`);
  if (i.length !== 0) {
    if (i.includes(`
`)) {
      const r = Q$S(e, i);
      if (r) {
        t.replaceSelection(new Eg(xp.fromArray(r), 1, 1)).scrollIntoView();
        return;
      }
    }
    t.insertText(i).scrollIntoView();
  }
}
function tOa(t, e) {
  if (e.length === 0) return !1;
  const n = t.state.tr;
  return t3p(n, t.state.schema, e), t.dispatch(n.setMeta("uiEvent", "paste")), !0;
}
var nOa = L({
  "insertPlainTextIntoEditor.js"() {
    "use strict";

    E(), Twt(), kdi(), Cwt(), ORe();
  }
});
import { jsxs as Z$S, jsx as Hyi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as n3p } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as J$S, useEffect as eHS, useId as tHS, cloneElement as nHS } from "./react-runtime/react/esm-index-production.js";
function iHS(t) {
  const e = t.trim();
  return e ? /^[a-z0-9_\s-]+$/.test(e) ? e.split(/[\s_-]+/).filter(Boolean).map(n => r3p[n] ?? n.charAt(0).toUpperCase() + n.slice(1)).join(" ") : e : "";
}
function rHS(t) {
  if (!Omp(t.type)) return null;
  const e = t.description?.trim().replace(/^#+\s*/, "") ?? "",
    n = t.path?.trim(),
    i = t.authorshipLabel?.trim(),
    r = yn(LW.root, i3p.root),
    s = {
      className: "ui-1wd3ewq"
    },
    o = {
      className: "ui-4b2ntj ui-1yn0g08"
    },
    a = {
      className: "ui-19aaqeu"
    };
  return Z$S("span", {
    className: r.className,
    style: r.style,
    children: [Hyi("span", {
      className: pi("ui-slash-menu__structured-tooltip-title", s.className),
      style: s.style,
      children: iHS(t.title)
    }), n ? Hyi("span", {
      className: pi("ui-slash-menu__structured-tooltip-path", o.className),
      style: o.style,
      children: n
    }) : null, i ? Hyi("span", {
      className: pi("ui-slash-menu__structured-tooltip-author", o.className),
      style: o.style,
      children: `Created by ${i}`
    }) : null, e.length > 0 ? Hyi("span", {
      className: pi("ui-slash-menu__structured-tooltip-description", a.className),
      style: a.style,
      children: e
    }) : null]
  });
}
function sHS(t) {
  switch (t) {
    case "Shift":
    case "Control":
    case "Alt":
    case "Meta":
    case "CapsLock":
    case "NumLock":
    case "ScrollLock":
    case "Fn":
    case "FnLock":
    case "Hyper":
    case "Super":
    case "OS":
      return !0;
    default:
      return !1;
  }
}
function iOa(t) {
  return t instanceof Element ? t.closest(".ProseMirror") != null || t.closest(".agent-prompt-input-root") != null : !1;
}
function oHS(t, e) {
  if (t.getAttribute("data-command-chip-tooltip") === e) return !0;
  for (const n of t.querySelectorAll("[data-command-chip-tooltip]")) if (n.getAttribute("data-command-chip-tooltip") === e) return !0;
  return !1;
}
function aHS(t) {
  const e = n3p(3),
    [n, i] = J$S(!1);
  let r, s;
  return e[0] !== t ? (r = () => {
    const o = () => {
        i(!0);
      },
      a = u => {
        u.isComposing || sHS(u.key) || !iOa(u.target) && !iOa(document.activeElement) || o();
      },
      l = u => {
        iOa(u.target) && o();
      },
      c = u => {
        const d = u.target;
        if (!(d instanceof Element)) return;
        const h = d.closest(".ui-prompt-input-command-chip");
        if (h == null || !oHS(h, t)) return;
        const p = "relatedTarget" in u ? u.relatedTarget : null;
        p instanceof Node && h.contains(p) || i(!1);
      };
    return document.addEventListener("keydown", a, !0), document.addEventListener("beforeinput", l, !0), document.addEventListener("input", l, !0), document.addEventListener("pointerleave", c, !0), document.addEventListener("mouseleave", c, !0), () => {
      document.removeEventListener("keydown", a, !0), document.removeEventListener("beforeinput", l, !0), document.removeEventListener("input", l, !0), document.removeEventListener("pointerleave", c, !0), document.removeEventListener("mouseleave", c, !0);
    };
  }, s = [t], e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), eHS(r, s), n;
}
function lHS(t) {
  const e = n3p(13),
    {
      type: n,
      title: i,
      description: r,
      path: s,
      authorshipLabel: o,
      children: a
    } = t;
  let l;
  e[0] !== o || e[1] !== r || e[2] !== s || e[3] !== i || e[4] !== n ? (l = rHS({
    type: n,
    title: i,
    description: r,
    path: s,
    authorshipLabel: o
  }), e[0] = o, e[1] = r, e[2] = s, e[3] = i, e[4] = n, e[5] = l) : l = e[5];
  const c = l,
    u = tHS(),
    d = aHS(u);
  if (c == null) return a;
  let h;
  e[6] !== a || e[7] !== u ? (h = nHS(a, {
    "data-command-chip-tooltip": u
  }), e[6] = a, e[7] = u, e[8] = h) : h = e[8];
  let p;
  return e[9] !== c || e[10] !== d || e[11] !== h ? (p = Hyi(Ejt, {
    content: c,
    disabled: d,
    interactive: !1,
    children: h
  }), e[9] = c, e[10] = d, e[11] = h, e[12] = p) : p = e[12], p;
}
var i3p,
  r3p,
  cHS = L({
    "prompt-input-command-chip-tooltip.js"() {
      "use strict";

      E(), Za(), $8(), rv(), Dxa(), Ijt(), i3p = {
        root: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-137clkk",
          $$css: !0
        }
      }, r3p = {
        ai: "AI",
        api: "API",
        aws: "AWS",
        ce: "CE",
        cd: "CD",
        ci: "CI",
        cli: "CLI",
        css: "CSS",
        db: "DB",
        emfile: "EMFILE",
        gcp: "GCP",
        github: "GitHub",
        grpc: "gRPC",
        html: "HTML",
        http: "HTTP",
        ide: "IDE",
        ios: "iOS",
        json: "JSON",
        mcp: "MCP",
        oom: "OOM",
        pr: "PR",
        rpc: "RPC",
        s3: "S3",
        sdk: "SDK",
        sql: "SQL",
        ssh: "SSH",
        ui: "UI",
        uri: "URI",
        url: "URL",
        ux: "UX",
        xss: "XSS",
        yaml: "YAML"
      };
    }
  });
function s3p(t) {
  return t.storage;
}
function o3p(t, e) {
  return s3p(t)[e];
}
function a3p(t, e, n) {
  const i = s3p(t),
    r = i[e];
  return r !== void 0 ? r : (i[e] = n, n);
}
var Pqr = L({
  "tiptap-storage.js"() {
    "use strict";

    E();
  }
});
import { jsx as Wyi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as uHS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as dHS } from "./react-runtime/react/esm-index-production.js";
function hHS() {
  return LSt(c3p);
}
var l3p,
  c3p,
  pHS = L({
    "CommandChipNodeView.js"() {
      "use strict";

      E(), Za(), U0e(), S_i(), rv(), cHS(), Dfp(), ist(), Pqr(), R_i(), l3p = "ui-prompt-input-command-chip", c3p = dHS(function (e) {
        const n = uHS(38),
          {
            node: i,
            editor: r
          } = e;
        let s, o, a, l, c, u;
        if (n[0] !== r || n[1] !== i.attrs.authorshipLabel || n[2] !== i.attrs.badgeAppearance || n[3] !== i.attrs.content || n[4] !== i.attrs.description || n[5] !== i.attrs.displayName || n[6] !== i.attrs.id || n[7] !== i.attrs.name || n[8] !== i.attrs.sourceUri || n[9] !== i.attrs.tooltipPath || n[10] !== i.attrs.type) {
          const I = o3p(r, Ghe),
            {
              onCommandChipClick: A,
              isCommandChipClickable: P
            } = I ?? {};
          s = {
            id: i.attrs.id ?? "",
            name: i.attrs.name ?? "",
            displayName: typeof i.attrs.displayName == "string" ? i.attrs.displayName : void 0,
            content: i.attrs.content ?? "",
            type: i.attrs.type ?? void 0,
            description: i.attrs.description ?? void 0,
            tooltipPath: i.attrs.tooltipPath ?? void 0,
            authorshipLabel: i.attrs.authorshipLabel ?? void 0,
            badgeAppearance: fGe(i.attrs.badgeAppearance),
            sourceUri: typeof i.attrs.sourceUri == "string" && i.attrs.sourceUri.length > 0 ? i.attrs.sourceUri : void 0
          }, a = Ffp(s, A, P);
          const M = pi(a ? "ui-prompt-input-command-chip__label ui-prompt-input-command-chip__label--clickable" : "ui-prompt-input-command-chip__label", yn(hGe.label, a && hGe.labelClickable, !s.badgeAppearance && hGe.plainLabelBox).className);
          o = N => {
            N.preventDefault(), N.stopPropagation(), A(s);
          }, l = M, c = s.badgeAppearance ? void 0 : "", u = cAa(s), n[0] = r, n[1] = i.attrs.authorshipLabel, n[2] = i.attrs.badgeAppearance, n[3] = i.attrs.content, n[4] = i.attrs.description, n[5] = i.attrs.displayName, n[6] = i.attrs.id, n[7] = i.attrs.name, n[8] = i.attrs.sourceUri, n[9] = i.attrs.tooltipPath, n[10] = i.attrs.type, n[11] = s, n[12] = o, n[13] = a, n[14] = l, n[15] = c, n[16] = u;
        } else s = n[11], o = n[12], a = n[13], l = n[14], c = n[15], u = n[16];
        let d;
        n[17] !== l || n[18] !== c || n[19] !== u ? (d = Wyi("span", {
          className: l,
          "data-command-chip-plain": c,
          children: u
        }), n[17] = l, n[18] = c, n[19] = u, n[20] = d) : d = n[20];
        const h = d;
        let p;
        n[21] !== s.badgeAppearance || n[22] !== h ? (p = s.badgeAppearance ? Wyi(Pfp, {
          appearance: s.badgeAppearance,
          children: h
        }) : h, n[21] = s.badgeAppearance, n[22] = h, n[23] = p) : p = n[23];
        const f = p;
        let g;
        n[24] === Symbol.for("react.memo_cache_sentinel") ? (g = pi(l3p, yn(hGe.root).className), n[24] = g) : g = n[24];
        const _ = a ? "button" : void 0,
          b = a ? o : void 0,
          y = s.displayName ?? s.name,
          S = s.type ?? "";
        let k;
        n[25] !== f ? (k = Wyi("span", {
          children: f
        }), n[25] = f, n[26] = k) : k = n[26];
        let w;
        n[27] !== s.authorshipLabel || n[28] !== s.description || n[29] !== s.tooltipPath || n[30] !== S || n[31] !== k || n[32] !== y ? (w = Wyi(lHS, {
          authorshipLabel: s.authorshipLabel,
          description: s.description,
          path: s.tooltipPath,
          title: y,
          type: S,
          children: k
        }), n[27] = s.authorshipLabel, n[28] = s.description, n[29] = s.tooltipPath, n[30] = S, n[31] = k, n[32] = y, n[33] = w) : w = n[33];
        let T;
        return n[34] !== w || n[35] !== _ || n[36] !== b ? (T = Wyi(Tit, {
          as: "span",
          className: g,
          contentEditable: !1,
          "data-type": "command",
          role: _,
          onClick: b,
          children: w
        }), n[34] = w, n[35] = _, n[36] = b, n[37] = T) : T = n[37], T;
      });
    }
  });
function mHS(t) {
  var e;
  const {
      char: n,
      allowSpaces: i,
      allowToIncludeChar: r,
      allowedPrefixes: s,
      startOfLine: o,
      $position: a
    } = t,
    l = i && !r,
    c = q01(n),
    u = new RegExp(`\\s${c}$`),
    d = o ? "^" : "",
    h = r ? "" : c,
    p = l ? new RegExp(`${d}${c}.*?(?=\\s${h}|$)`, "gm") : new RegExp(`${d}(?:^)?${c}[^\\s${h}]*`, "gm"),
    f = ((e = a.nodeBefore) == null ? void 0 : e.isText) && a.nodeBefore.text;
  if (!f) return null;
  const g = a.pos - f.length,
    _ = Array.from(f.matchAll(p)).pop();
  if (!_ || _.input === void 0 || _.index === void 0) return null;
  const b = _.input.slice(Math.max(0, _.index - 1), _.index),
    y = new RegExp(`^[${s?.join("")}\0]?$`).test(b);
  if (s !== null && !y) return null;
  const S = g + _.index;
  let k = S + _[0].length;
  return l && u.test(f.slice(k - 1, k + 1)) && (_[0] += " ", k += 1), S < a.pos && k >= a.pos ? {
    range: {
      from: S,
      to: k
    },
    query: _[0].slice(n.length),
    text: _[0]
  } : null;
}