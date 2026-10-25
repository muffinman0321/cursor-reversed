function bqC(t, e) {
  const n = QSc(5),
    i = hnn(void 0),
    r = hnn(void 0);
  let s;
  n[0] !== t ? (s = c => {
    const u = new Pt(),
      d = u.add(new ei()),
      h = () => {
        const p = Ib_(t);
        d.value = p ? p.onDidChangeContent(c) : void 0;
      };
    return h(), u.add({
      dispose: t.subscribe("snapshotChanged", () => {
        h(), c();
      })
    }), () => u.dispose();
  }, n[0] = t, n[1] = s) : s = n[1];
  const o = s;
  let a;
  return n[2] !== e || n[3] !== t ? (a = () => {
    const c = Ib_(t);
    if (!c) {
      i.current = void 0, r.current = void 0;
      return;
    }
    const u = c.getVersionId(),
      d = r.current,
      h = i.current;
    if (h !== void 0 && d?.modelVersionId === u && d.delimiter === e) return h;
    const p = _qC(c, e);
    return i.current = p, r.current = {
      modelVersionId: u,
      delimiter: e
    }, p;
  }, n[2] = e, n[3] = t, n[4] = a) : a = n[4], vqC(o, a);
}
function yqC(t, e) {
  const n = e?.querySelector('tbody tr[data-index="0"]:not([data-csv-spacer])');
  if (!n) return;
  const i = [...n.querySelectorAll("td")].map(o => o.getBoundingClientRect().width),
    r = t ? [...t.querySelectorAll("thead tr th")].map(o => o.getBoundingClientRect().width) : [],
    s = Math.max(i.length, r.length);
  return Array.from({
    length: s
  }, (o, a) => Math.max(i[a] ?? 0, r[a] ?? 0));
}
function SqC(t, e) {
  return t === void 0 || t.length !== e.length ? !1 : t.every((n, i) => Math.abs(n - e[i]) < .5);
}
function kqC(t) {
  const e = QSc(16),
    {
      cells: n,
      measureRef: i,
      rowNumber: r,
      columnIndexes: s,
      virtualIndex: o
    } = t,
    a = r % 2 === 0,
    l = a || void 0;
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "glass--default-marker"
  }, e[0] = c) : c = e[0];
  let u;
  e[1] !== r ? (u = nH("td", {
    className: "glass-9f619 glass-17fpy1y glass-f6zju3 glass-1yxiud8 glass-cnij5n glass-yab65l glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-16dsc37 glass-j0a0fe glass-7wzq59 glass-u96u03 glass-1vjfegm glass-4b2ntj glass-1ua6jya glass-6ucuu3 glass-1sv74u glass-1kflixd glass-1hr2gdg glass-ss6m8b glass-87ps6o glass-uxw1ft",
    children: r
  }), e[1] = r, e[2] = u) : u = e[2];
  let d;
  if (e[3] !== n || e[4] !== s || e[5] !== a) {
    let p;
    e[7] !== n || e[8] !== a ? (p = f => nH("td", {
      ...{
        0: {
          className: "glass-9f619 glass-17fpy1y glass-f6zju3 glass-1yxiud8 glass-cnij5n glass-yab65l glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-1ua6jya glass-jck37l glass-dpxx8g glass-16dsc37 glass-126k92a glass-j0a0fe"
        },
        1: {
          className: "glass-9f619 glass-17fpy1y glass-f6zju3 glass-1yxiud8 glass-cnij5n glass-yab65l glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-dpxx8g glass-16dsc37 glass-126k92a glass-j0a0fe glass-i07v4r glass-jck37l"
        }
      }[!!a << 0],
      children: n[f] ?? ""
    }, f), e[7] = n, e[8] = a, e[9] = p) : p = e[9], d = s.map(p), e[3] = n, e[4] = s, e[5] = a, e[6] = d;
  } else d = e[6];
  let h;
  return e[10] !== i || e[11] !== l || e[12] !== u || e[13] !== d || e[14] !== o ? (h = p9n("tr", {
    "data-csv-row": !0,
    "data-index": o,
    "data-striped": l,
    ref: i,
    ...c,
    children: [u, d]
  }), e[10] = i, e[11] = l, e[12] = u, e[13] = d, e[14] = o, e[15] = h) : h = e[15], h;
}
function wqC({
  editorHandle: t,
  delimiter: e
}) {
  const n = bqC(t, e),
    i = hnn(null),
    r = hnn(null),
    s = hnn(null),
    o = hnn(null),
    a = hnn(void 0),
    [l, c] = gqC(void 0),
    u = Math.max(0, (n?.grid.rows.length ?? 0) - 1),
    d = kb_({
      count: u,
      estimateSize: () => C9s,
      getScrollElement: () => i.current,
      measureElement: (M, N, O) => {
        if (!(M instanceof HTMLElement)) return C9s;
        if (O.isScrolling) {
          const U = Number(M.dataset.index);
          return O.measurementsCache[U]?.size ?? C9s;
        }
        return M.getBoundingClientRect().height;
      },
      overscan: xb_
    }),
    h = d.getVirtualItems(),
    p = h.some(M => M.index === 0),
    f = d.getTotalSize(),
    g = h[0]?.start ?? 0,
    _ = f - (h.at(-1)?.end ?? f),
    b = ZSc((M = !1) => {
      if (!M && a.current !== void 0) return;
      const N = yqC(s.current, o.current);
      N === void 0 || SqC(a.current, N) || (a.current = N, c(N));
    }, []),
    y = ZSc(() => {
      const M = i.current,
        N = r.current;
      M && N && (N.scrollLeft = M.scrollLeft);
    }, []);
  JSc(() => {
    a.current = void 0, c(void 0);
  }, [n]), JSc(() => {
    b();
    const M = o.current;
    if (!M) return;
    const N = new ResizeObserver(() => {
      b(!0);
    });
    return N.observe(M), () => N.disconnect();
  }, [b, n, h.length, p]), JSc(() => {
    y();
  }, [y, n, l]);
  const S = ZSc(() => {
    y();
  }, [y]);
  if (n === void 0) return null;
  const {
      grid: k,
      columnCount: w,
      truncatedColumns: T
    } = n,
    I = k.rows[0] ?? [];
  if (k.rows.length === 0) return nH("div", {
    "data-component": "glass-csv-table",
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-euugli glass-2lwn1j glass-b3r6kr glass-1ua6jya",
    children: nH("div", {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-6s0dn4 glass-l56j7k glass-4b2ntj",
      children: D("glass.fileTab.csvTable.empty", "File is empty")
    })
  });
  const A = Array.from({
      length: w
    }, (M, N) => N),
    P = l !== void 0;
  return p9n("div", {
    "data-component": "glass-csv-table",
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-dt5ytf glass-euugli glass-2lwn1j glass-b3r6kr glass-1ua6jya",
    children: [nH("div", {
      className: "glass-2lah0s glass-so031l glass-1q0q8m5 glass-17fyfba",
      children: nH("div", {
        ref: r,
        className: "glass-b3r6kr",
        children: p9n("table", {
          ref: s,
          ...{
            0: {
              className: "glass-1vathgz glass-1gukg7c glass-11wthnw glass-1wd3ewq glass-1drmoe9 glass-ezivpi glass-gqtt45"
            },
            1: {
              className: "glass-1vathgz glass-1gukg7c glass-11wthnw glass-1wd3ewq glass-ezivpi glass-gqtt45 glass-140o2bo"
            }
          }[!!P << 0],
          children: [nH(Eb_, {
            columnCount: w,
            columnWidthsPx: l
          }), nH("thead", {
            children: p9n("tr", {
              children: [nH("th", {
                scope: "col",
                className: "glass-9f619 glass-17fpy1y glass-f6zju3 glass-1yxiud8 glass-cnij5n glass-yab65l glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-dpxx8g glass-16dsc37 glass-126k92a glass-j0a0fe glass-1wd3ewq glass-13ebx5f glass-7wzq59 glass-u96u03 glass-1vjfegm glass-1ua6jya glass-26q4nh"
              }), A.map(M => nH("th", {
                scope: "col",
                className: "glass-9f619 glass-17fpy1y glass-f6zju3 glass-1yxiud8 glass-cnij5n glass-yab65l glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-dpxx8g glass-16dsc37 glass-126k92a glass-j0a0fe glass-flfp0o glass-1wd3ewq glass-13ebx5f",
                children: I[M] ?? ""
              }, M))]
            })
          })]
        })
      })
    }), nH("div", {
      onScroll: S,
      ref: i,
      className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-ysyzu8",
      children: p9n("table", {
        ref: o,
        ...{
          0: {
            className: "glass-1vathgz glass-1gukg7c glass-11wthnw glass-1wd3ewq glass-1drmoe9 glass-ezivpi glass-gqtt45"
          },
          1: {
            className: "glass-1vathgz glass-1gukg7c glass-11wthnw glass-1wd3ewq glass-ezivpi glass-gqtt45 glass-140o2bo"
          }
        }[!!P << 0],
        children: [nH(Eb_, {
          columnCount: w,
          columnWidthsPx: l
        }), p9n("tbody", {
          children: [g > 0 && nH("tr", {
            "aria-hidden": !0,
            "data-csv-spacer": !0,
            children: nH("td", {
              colSpan: w + 1,
              className: "glass-9f619 glass-17fpy1y glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1ua6jya glass-dpxx8g glass-16dsc37 glass-126k92a glass-j0a0fe glass-47corl",
              children: nH("div", {
                style: {
                  height: g
                }
              })
            })
          }), h.map(M => {
            const N = M.index + 1;
            return nH(kqC, {
              cells: k.rows[N] ?? [],
              columnIndexes: A,
              measureRef: d.measureElement,
              rowNumber: N,
              virtualIndex: M.index
            }, N);
          }), _ > 0 && nH("tr", {
            "aria-hidden": !0,
            "data-csv-spacer": !0,
            children: nH("td", {
              colSpan: w + 1,
              className: "glass-9f619 glass-17fpy1y glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1ua6jya glass-dpxx8g glass-16dsc37 glass-126k92a glass-j0a0fe glass-47corl",
              children: nH("div", {
                style: {
                  height: _
                }
              })
            })
          })]
        })]
      })
    }), T && nH("div", {
      className: "glass-2lah0s glass-f6zju3 glass-1yxiud8 glass-cnij5n glass-yab65l glass-178xt8z glass-13fuv20 glass-1aeic0j glass-4b2ntj glass-1wm8ruf",
      children: D("glass.fileTab.csvTable.truncatedColumns", "Showing the first {0} columns. Switch to Raw to see the full file.", w9s)
    })]
  });
}
var xb_,
  CqC = L({
    "glass-csv-table-preview.react.js"() {
      "use strict";

      E(), XSc(), Ve(), Lt(), vSc(), fqC(), xb_ = 8;
    }
  });
import { c as G9s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as lji, useRef as m9n, useState as lXe } from "./react-runtime/react/esm-index-production.js";
import { jsx as T5, jsxs as cji } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ab_(t) {
  const e = G9s(133),
    {
      imageSrc: n,
      alt: i,
      path: r,
      resource: s,
      vector: o,
      inlinePreview: a,
      onActivate: l
    } = t,
    c = o === void 0 ? !1 : o,
    u = a === void 0 ? !1 : a,
    {
      workspace: d
    } = _f(),
    h = ji(d, QD),
    p = Qe(Sb),
    f = ji(d, S7),
    g = ji(d, a_),
    _ = ji(d, el),
    b = ji(d, Vu),
    y = c ? 1 : "fit";
  let S;
  e[0] !== c ? (S = c ? xOl.filter(EqC) : xOl, e[0] = c, e[1] = S) : S = e[1];
  const k = S,
    [w, T] = lXe(y);
  let I;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (I = {
    x: 0,
    y: 0
  }, e[2] = I) : I = e[2];
  const [A, P] = lXe(I),
    [M, N] = lXe(n);
  n !== M && (N(n), T(y), P({
    x: 0,
    y: 0
  }));
  const [O, U] = lXe(!1),
    [j, $] = lXe(!1),
    [H, W] = lXe(null),
    z = m9n(!1),
    K = m9n(void 0),
    G = m9n(null),
    Y = m9n(null),
    Q = m9n(null);
  let X;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (X = () => XMg(Y.current), e[3] = X) : X = e[3];
  const ee = X,
    [te, ie] = lXe(void 0),
    re = Mye(150);
  let se, oe;
  e[4] !== re || e[5] !== c ? (se = () => {
    if (c) return;
    const Xt = G.current;
    if (!Xt) return;
    const vn = () => {
      ie(ee());
    };
    vn();
    const Hn = new ResizeObserver(() => {
      re.trigger(vn);
    });
    return Hn.observe(Xt), () => {
      re.cancel(), Hn.disconnect();
    };
  }, oe = [ee, re, c], e[4] = re, e[5] = c, e[6] = se, e[7] = oe) : (se = e[6], oe = e[7]), lji(se, oe), typeof w == "number" && te !== void 0 && Math.abs(w - te) < .005 && T("fit");
  let le;
  e[8] !== u || e[9] !== w ? (le = Xt => {
    const {
        factor: vn,
        clientX: Hn,
        clientY: Rn
      } = Xt,
      Bn = w,
      Hi = G.current,
      vi = ee(),
      nr = Bn === "fit" ? vi ?? 1 : Bn,
      $i = Math.max(mAt, Math.min(fAt, nr * vn));
    if (!(Math.abs($i - nr) < .001) && (T($i), Hn !== void 0 && Rn !== void 0 && Hi)) {
      const mi = Hi.getBoundingClientRect(),
        _r = Hn - mi.left,
        rs = Rn - mi.top,
        As = mi.width / 2,
        Wr = mi.height / 2,
        Ji = u && Bn === "fit" ? 1 : u && vi !== void 0 && vi > 0 ? nr / vi : nr,
        gs = u && vi !== void 0 && vi > 0 ? $i / vi : $i;
      P(zs => {
        const Jr = (_r - As - zs.x) / Ji,
          mo = (rs - Wr - zs.y) / Ji;
        return {
          x: _r - As - Jr * gs,
          y: rs - Wr - mo * gs
        };
      });
    }
  }, e[8] = u, e[9] = w, e[10] = le) : le = e[10];
  const ce = le;
  let ae;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (ae = Xt => {
    T(vn => eM0(vn, Xt, ee));
  }, e[11] = ae) : ae = e[11];
  const de = ae,
    ue = !u;
  let pe;
  e[12] !== ue ? (pe = {
    enabled: ue,
    preventScroll: !0
  }, e[12] = ue, e[13] = pe) : pe = e[13], ZNs(G, pe);
  let me, fe;
  e[14] !== h ? (me = () => {
    const Xt = G.current;
    if (!Xt) return;
    const vn = h.createScoped(Xt);
    return Q.current = t3i.bindTo(vn), () => {
      Q.current = null, vn.dispose();
    };
  }, fe = [h], e[14] = h, e[15] = me, e[16] = fe) : (me = e[15], fe = e[16]), lji(me, fe);
  let be;
  e[17] !== y ? (be = Xt => {
    const {
      action: vn
    } = Xt;
    if (document.activeElement === G.current) e: switch (vn) {
      case "resetZoom":
        {
          T(y), P({
            x: 0,
            y: 0
          });
          break e;
        }
      case "zoomIn":
        {
          de(eBe);
          break e;
        }
      case "zoomOut":
        {
          de(1 / eBe);
          break e;
        }
      default:
        return vn;
    }
  }, e[17] = y, e[18] = be) : be = e[18], du("imagePreviewZoomRequested", be);
  let _e, Ee;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (_e = () => {
    const Xt = vn => {
      z.current && $(z9s(vn));
    };
    return window.addEventListener("keydown", Xt, !0), window.addEventListener("keyup", Xt, !0), () => {
      window.removeEventListener("keydown", Xt, !0), window.removeEventListener("keyup", Xt, !0);
    };
  }, Ee = [], e[19] = _e, e[20] = Ee) : (_e = e[19], Ee = e[20]), lji(_e, Ee);
  let ye, Te;
  e[21] !== u || e[22] !== ce ? (ye = () => {
    const Xt = G.current;
    if (!Xt) return;
    const vn = Hn => {
      if (!z.current || Hn.deltaY === 0) return;
      const Rn = vr ? Hn.metaKey : Hn.ctrlKey,
        Bn = vr && Hn.ctrlKey;
      if (u && !Rn && !Bn) return;
      Hn.preventDefault();
      const Hi = Math.max(-1, Math.min(1, Hn.deltaY / 100)),
        vi = Math.abs(Hi) * .5 + .5,
        nr = 1 + (IOl - 1) * vi,
        $i = Hi < 0 ? nr : 1 / nr;
      ce({
        factor: $i,
        clientX: Hn.clientX,
        clientY: Hn.clientY
      });
    };
    return Xt.addEventListener("wheel", vn, {
      passive: !1
    }), () => Xt.removeEventListener("wheel", vn);
  }, Te = [u, ce], e[21] = u, e[22] = ce, e[23] = ye, e[24] = Te) : (ye = e[23], Te = e[24]), lji(ye, Te);
  let Ce;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (Ce = function (vn) {
    let Hn = 0,
      Rn = 0;
    e: switch (vn.key) {
      case "ArrowLeft":
        {
          Hn = -XNi;
          break e;
        }
      case "ArrowRight":
        {
          Hn = XNi;
          break e;
        }
      case "ArrowUp":
        {
          Rn = -XNi;
          break e;
        }
      case "ArrowDown":
        {
          Rn = XNi;
          break e;
        }
      default:
        return;
    }
    vn.preventDefault(), P(Bn => ({
      x: Bn.x + Hn,
      y: Bn.y + Rn
    }));
  }, e[25] = Ce) : Ce = e[25];
  const De = Ce,
    Re = m9n(null);
  let Me, Fe;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (Me = () => () => Re.current?.(), Fe = [], e[26] = Me, e[27] = Fe) : (Me = e[26], Fe = e[27]), lji(Me, Fe);
  let we;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (we = Xt => {
    if (Xt.button !== 0) return;
    K.current = {
      x: Xt.clientX,
      y: Xt.clientY
    }, U(!0), Re.current?.();
    const vn = Rn => {
        P(Bn => ({
          x: Bn.x + Rn.movementX,
          y: Bn.y + Rn.movementY
        }));
      },
      Hn = () => {
        U(!1), document.removeEventListener("mousemove", vn), document.removeEventListener("mouseup", Hn), Re.current = null;
      };
    document.addEventListener("mousemove", vn), document.addEventListener("mouseup", Hn), Re.current = Hn, G.current?.focus(), Xt.preventDefault();
  }, e[28] = we) : we = e[28];
  const $e = we;
  let Le;
  e[29] !== l || e[30] !== ce ? (Le = Xt => {
    const vn = K.current;
    if (K.current = void 0, !vn) return;
    const Hn = Math.abs(Xt.clientX - vn.x),
      Rn = Math.abs(Xt.clientY - vn.y);
    if (Hn >= 5 || Rn >= 5) return;
    if (l) {
      l(Y.current);
      return;
    }
    const Bn = z9s(Xt.nativeEvent) ? 1 / eBe : eBe;
    ce({
      factor: Bn,
      clientX: Xt.clientX,
      clientY: Xt.clientY
    });
  }, e[29] = l, e[30] = ce, e[31] = Le) : Le = e[31];
  const qe = Le;
  let Ue;
  e[32] !== O ? (Ue = Xt => {
    O || $(z9s(Xt.nativeEvent));
  }, e[32] = O, e[33] = Ue) : Ue = e[33];
  const Pe = Ue;
  let Oe;
  e[34] !== Pe ? (Oe = Xt => {
    z.current = !0, Pe(Xt);
  }, e[34] = Pe, e[35] = Oe) : Oe = e[35];
  const Je = Oe;
  let it;
  e[36] === Symbol.for("react.memo_cache_sentinel") ? (it = () => {
    z.current = !1, $(!1);
  }, e[36] = it) : it = e[36];
  const rt = it;
  let Ke;
  e[37] === Symbol.for("react.memo_cache_sentinel") ? (Ke = Xt => {
    Xt.preventDefault(), Xt.stopPropagation(), W({
      x: Xt.clientX,
      y: Xt.clientY
    });
  }, e[37] = Ke) : Ke = e[37];
  const nt = Ke;
  let ze;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (ze = () => G.current?.focus(), e[38] = ze) : ze = e[38];
  const ct = ze;
  let ht;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (ht = () => {
    de(eBe), ct();
  }, e[39] = ht) : ht = e[39];
  const xe = ht;
  let lt;
  e[40] === Symbol.for("react.memo_cache_sentinel") ? (lt = () => {
    de(1 / eBe), ct();
  }, e[40] = lt) : lt = e[40];
  const He = lt;
  let Ne;
  e[41] !== y ? (Ne = () => {
    T(y), P({
      x: 0,
      y: 0
    }), ct();
  }, e[41] = y, e[42] = Ne) : Ne = e[42];
  const tt = Ne;
  let ot;
  e[43] !== p || e[44] !== f || e[45] !== g || e[46] !== _ || e[47] !== b ? (ot = {
    clipboardService: p,
    fileDialogService: f,
    fileService: g,
    notificationService: _,
    storageService: b
  }, e[43] = p, e[44] = f, e[45] = g, e[46] = _, e[47] = b, e[48] = ot) : ot = e[48];
  const gt = ot;
  let pt;
  e[49] !== i || e[50] !== gt || e[51] !== n || e[52] !== r || e[53] !== s ? (pt = PQt({
    services: gt,
    source: {
      alt: i,
      path: r,
      resource: s,
      src: n
    }
  }), e[49] = i, e[50] = gt, e[51] = n, e[52] = r, e[53] = s, e[54] = pt) : pt = e[54];
  const mt = pt,
    bt = A.x !== 0 || A.y !== 0;
  let It;
  e[55] !== bt || e[56] !== A.x || e[57] !== A.y ? (It = bt ? {
    transform: `translate(${A.x}px, ${A.y}px)`
  } : void 0, e[55] = bt, e[56] = A.x, e[57] = A.y, e[58] = It) : It = e[58];
  const Et = It,
    Tt = w === "fit" ? void 0 : u && te !== void 0 && te > 0 ? w / te : w;
  let Gt;
  e[59] !== Tt ? (Gt = Tt === void 0 ? void 0 : {
    transform: `scale(${Tt})`
  }, e[59] = Tt, e[60] = Gt) : Gt = e[60];
  const jt = Gt,
    Ft = j && !l;
  let Wt;
  e[61] !== u ? (Wt = Ma(f9n.root, u && QUi.outsidePanelEdge), e[61] = u, e[62] = Wt) : Wt = e[62];
  let nn;
  e[63] === Symbol.for("react.memo_cache_sentinel") ? (nn = () => {
    Q.current?.set(!1), $(!1);
  }, e[63] = nn) : nn = e[63];
  let tn;
  e[64] === Symbol.for("react.memo_cache_sentinel") ? (tn = () => {
    Q.current?.set(!0);
  }, e[64] = tn) : tn = e[64];
  let gn;
  e[65] !== O || e[66] !== Ft ? (gn = O ? {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1rea2x4 glass-1n2onr6 glass-jbqb8w glass-1t137rt glass-1rohswg glass-fk6m8 glass-i9pz9s"
  } : Ft ? {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1rea2x4 glass-1n2onr6 glass-jbqb8w glass-1t137rt glass-1rohswg glass-fk6m8 glass-zuqxi3"
  } : {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1rea2x4 glass-1n2onr6 glass-jbqb8w glass-1t137rt glass-1rohswg glass-fk6m8 glass-1huxd7x"
  }, e[65] = O, e[66] = Ft, e[67] = gn) : gn = e[67];
  let Tn;
  e[68] !== u || e[69] !== w ? (Tn = Ma(f9n.stage, w === "fit" || u ? f9n.stagePaddingNarrow : f9n.stagePaddingWide, !u && QUi.contentClearance), e[68] = u, e[69] = w, e[70] = Tn) : Tn = e[70];
  const In = !c && w !== "fit" && w >= Lks ? !0 : void 0,
    en = w === "fit" ? "fit" : "scaled",
    wn = u ? !0 : void 0;
  let fn;
  e[71] === Symbol.for("react.memo_cache_sentinel") ? (fn = {
    0: {
      className: "glass-1lliihq glass-dj266r glass-ack27t glass-at24cr glass-8x9d4c glass-87ps6o"
    },
    4: {
      className: "glass-1lliihq glass-dj266r glass-ack27t glass-at24cr glass-8x9d4c glass-87ps6o glass-193iq5w glass-mz0i5r glass-14atkfc glass-t7dq6l"
    },
    2: {
      className: "glass-1lliihq glass-dj266r glass-ack27t glass-at24cr glass-8x9d4c glass-87ps6o glass-1jpgh95"
    },
    6: {
      className: "glass-1lliihq glass-dj266r glass-ack27t glass-at24cr glass-8x9d4c glass-87ps6o glass-193iq5w glass-mz0i5r glass-14atkfc glass-t7dq6l glass-1jpgh95"
    },
    1: {
      className: "glass-1lliihq glass-dj266r glass-ack27t glass-at24cr glass-8x9d4c glass-87ps6o glass-1qd1gx7"
    },
    5: {
      className: "glass-1lliihq glass-dj266r glass-ack27t glass-at24cr glass-8x9d4c glass-87ps6o glass-193iq5w glass-mz0i5r glass-14atkfc glass-t7dq6l glass-1qd1gx7"
    },
    3: {
      className: "glass-1lliihq glass-dj266r glass-ack27t glass-at24cr glass-8x9d4c glass-87ps6o glass-1jpgh95 glass-1qd1gx7"
    },
    7: {
      className: "glass-1lliihq glass-dj266r glass-ack27t glass-at24cr glass-8x9d4c glass-87ps6o glass-193iq5w glass-mz0i5r glass-14atkfc glass-t7dq6l glass-1jpgh95 glass-1qd1gx7"
    }
  }, e[71] = fn) : fn = e[71];
  const xn = fn[!!(w === "fit" || u) << 2 | (w !== "fit") << 1 | (!c && w !== "fit" && w >= Lks) << 0];
  let di;
  e[72] !== i || e[73] !== n || e[74] !== jt || e[75] !== In || e[76] !== en || e[77] !== wn || e[78] !== xn ? (di = T5("img", {
    alt: i,
    "data-pixelated": In,
    "data-scale-mode": en,
    "data-inline-preview": wn,
    draggable: !1,
    ref: Y,
    src: n,
    ...xn,
    style: jt
  }), e[72] = i, e[73] = n, e[74] = jt, e[75] = In, e[76] = en, e[77] = wn, e[78] = xn, e[79] = di) : di = e[79];
  let Vn;
  e[80] !== Et || e[81] !== Tn || e[82] !== di ? (Vn = T5("div", {
    ...Tn,
    style: Et,
    children: di
  }), e[80] = Et, e[81] = Tn, e[82] = di, e[83] = Vn) : Vn = e[83];
  let Ti;
  e[84] !== i || e[85] !== qe || e[86] !== Je || e[87] !== Pe || e[88] !== gn || e[89] !== Vn ? (Ti = T5("div", {
    "aria-label": i,
    onBlur: nn,
    onClick: qe,
    onContextMenu: nt,
    onFocus: tn,
    onKeyDown: De,
    onMouseDown: $e,
    onMouseEnter: Je,
    onMouseLeave: rt,
    onMouseMove: Pe,
    ref: G,
    role: "region",
    tabIndex: 0,
    ...gn,
    children: Vn
  }), e[84] = i, e[85] = qe, e[86] = Je, e[87] = Pe, e[88] = gn, e[89] = Vn, e[90] = Ti) : Ti = e[90];
  let hi;
  e[91] === Symbol.for("react.memo_cache_sentinel") ? (hi = T5(to, {
    title: "Zoom out"
  }), e[91] = hi) : hi = e[91];
  const Ai = w !== "fit" && w <= mAt;
  let Ci;
  e[92] !== Ai ? (Ci = T5(Cs, {
    content: hi,
    placement: "top",
    children: T5(co, {
      "aria-label": "Zoom out",
      disabled: Ai,
      icon: "magnifying-glass-minus",
      onClick: He,
      rounded: !0,
      size: "md"
    })
  }), e[92] = Ai, e[93] = Ci) : Ci = e[93];
  let un;
  e[94] === Symbol.for("react.memo_cache_sentinel") ? (un = T5(to, {
    title: "Zoom in"
  }), e[94] = un) : un = e[94];
  const Ln = w !== "fit" && w >= fAt;
  let Jn;
  e[95] !== Ln ? (Jn = T5(Cs, {
    content: un,
    placement: "top",
    children: T5(co, {
      "aria-label": "Zoom in",
      disabled: Ln,
      icon: "magnifying-glass-plus",
      onClick: xe,
      rounded: !0,
      size: "md",
      iconSize: "base"
    })
  }), e[95] = Ln, e[96] = Jn) : Jn = e[96];
  let Pi;
  e[97] !== te || e[98] !== w ? (Pi = YMg(w, te), e[97] = te, e[98] = w, e[99] = Pi) : Pi = e[99];
  let Mi;
  e[100] !== Pi ? (Mi = T5(mn.Trigger, {
    children: T5(Fn, {
      rootStyle: f9n.zoomLabel,
      rounded: !0,
      size: "md",
      variant: "text",
      children: Pi
    })
  }), e[100] = Pi, e[101] = Mi) : Mi = e[101];
  let $n;
  e[102] !== tt ? ($n = Xt => {
    Xt === "fit" ? tt() : (T(Xt), P({
      x: 0,
      y: 0
    }), ct());
  }, e[102] = tt, e[103] = $n) : $n = e[103];
  let Nn;
  if (e[104] !== te || e[105] !== k) {
    let Xt;
    e[107] !== te ? (Xt = vn => T5(mn.RadioItem, {
      closeOnSelect: !0,
      value: vn,
      children: YMg(vn, te)
    }, vn === "fit" ? "fit" : vn), e[107] = te, e[108] = Xt) : Xt = e[108], Nn = k.map(Xt), e[104] = te, e[105] = k, e[106] = Nn;
  } else Nn = e[106];
  let Gn;
  e[109] !== w || e[110] !== $n || e[111] !== Nn ? (Gn = T5(mn.Content, {
    "aria-label": "Zoom level",
    placement: "top",
    children: T5(mn.RadioGroup, {
      "aria-label": "Zoom level",
      onValueChange: $n,
      value: w,
      children: Nn
    })
  }), e[109] = w, e[110] = $n, e[111] = Nn, e[112] = Gn) : Gn = e[112];
  let Ei;
  e[113] !== Mi || e[114] !== Gn ? (Ei = cji(mn, {
    children: [Mi, Gn]
  }), e[113] = Mi, e[114] = Gn, e[115] = Ei) : Ei = e[115];
  let Pn;
  e[116] !== Ci || e[117] !== Jn || e[118] !== Ei ? (Pn = cji(D1c, {
    "data-component": "glass-image-preview-toolbar",
    children: [Ci, Jn, Ei]
  }), e[116] = Ci, e[117] = Jn, e[118] = Ei, e[119] = Pn) : Pn = e[119];
  let An;
  e[120] === Symbol.for("react.memo_cache_sentinel") ? (An = Xt => {
    Xt || W(null);
  }, e[120] = An) : An = e[120];
  let zn;
  e[121] !== mt ? (zn = mt.map(TqC), e[121] = mt, e[122] = zn) : zn = e[122];
  let kn;
  e[123] !== zn ? (kn = T5(vl.Content, {
    "aria-label": "Image actions",
    children: zn
  }), e[123] = zn, e[124] = kn) : kn = e[124];
  let Di;
  e[125] !== H || e[126] !== kn ? (Di = T5(vl, {
    onOpenChange: An,
    open: H,
    children: kn
  }), e[125] = H, e[126] = kn, e[127] = Di) : Di = e[127];
  let on;
  return e[128] !== Wt || e[129] !== Ti || e[130] !== Pn || e[131] !== Di ? (on = cji("div", {
    "data-component": "glass-image-preview",
    ...Wt,
    children: [Ti, Pn, Di]
  }), e[128] = Wt, e[129] = Ti, e[130] = Pn, e[131] = Di, e[132] = on) : on = e[132], on;
}
function TqC(t) {
  return T5(vl.Item, {
    onSelect: () => {
      t.run();
    },
    children: t.label
  }, t.id);
}
function EqC(t) {
  return t !== "fit";
}
function q9s(t) {
  const e = G9s(9);
  let n, i, r;
  e[0] !== t ? ({
    expandable: n,
    isActive: i,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = n === void 0 ? !1 : n,
    o = i === void 0 ? !0 : i;
  if (!s) {
    let l;
    return e[4] !== r ? (l = T5(Ab_, {
      ...r
    }), e[4] = r, e[5] = l) : l = e[5], l;
  }
  let a;
  return e[6] !== o || e[7] !== r ? (a = T5(IqC, {
    ...r,
    isActive: o
  }), e[6] = o, e[7] = r, e[8] = a) : a = e[8], a;
}
function IqC(t) {
  const e = G9s(39);
  let n, i;
  e[0] !== t ? ({
    isActive: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = n === void 0 ? !0 : n,
    [s, o] = lXe(!1),
    [a, l] = lXe(null),
    {
      workspace: c
    } = _f(),
    u = Qe(Sb),
    d = ji(c, S7),
    h = ji(c, a_),
    p = ji(c, el),
    f = ji(c, Vu);
  let g;
  e[3] !== u || e[4] !== d || e[5] !== h || e[6] !== p || e[7] !== f || e[8] !== i.alt || e[9] !== i.imageSrc || e[10] !== i.path || e[11] !== i.resource ? (g = PQt({
    services: {
      clipboardService: u,
      fileDialogService: d,
      fileService: h,
      notificationService: p,
      storageService: f
    },
    source: {
      alt: i.alt,
      path: i.path,
      resource: i.resource,
      src: i.imageSrc
    }
  }), e[3] = u, e[4] = d, e[5] = h, e[6] = p, e[7] = f, e[8] = i.alt, e[9] = i.imageSrc, e[10] = i.path, e[11] = i.resource, e[12] = g) : g = e[12];
  const _ = g,
    [b, y] = lXe(i.imageSrc);
  i.imageSrc !== b && (y(i.imageSrc), o(!1), l(null)), !r && s && (o(!1), l(null));
  let S;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (S = H => {
    o(H), H || l(null);
  }, e[13] = S) : S = e[13];
  let k;
  e[14] !== i ? (k = T5(AqC, {
    ...i
  }), e[14] = i, e[15] = k) : k = e[15];
  let w;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (w = T5(yM.Backdrop, {}), e[16] = w) : w = e[16];
  const T = i.alt || "Image preview";
  let I;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (I = H => {
    H.preventDefault(), H.stopPropagation(), l({
      x: H.clientX,
      y: H.clientY
    });
  }, e[17] = I) : I = e[17];
  let A;
  e[18] !== i.alt || e[19] !== i.imageSrc ? (A = T5("img", {
    alt: i.alt,
    onContextMenu: I,
    src: i.imageSrc
  }), e[18] = i.alt, e[19] = i.imageSrc, e[20] = A) : A = e[20];
  let P;
  e[21] !== T || e[22] !== A ? (P = T5(yM.Popup, {
    "aria-label": T,
    className: "glass-image-preview-lightbox-popup",
    closeOnBackdropClick: !0,
    fullscreenMaxWidth: null,
    children: A
  }), e[21] = T, e[22] = A, e[23] = P) : P = e[23];
  let M;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (M = H => {
    H || l(null);
  }, e[24] = M) : M = e[24];
  let N;
  e[25] !== _ ? (N = _.map(xqC), e[25] = _, e[26] = N) : N = e[26];
  let O;
  e[27] !== N ? (O = T5(vl.Content, {
    "aria-label": "Image actions",
    children: N
  }), e[27] = N, e[28] = O) : O = e[28];
  let U;
  e[29] !== a || e[30] !== O ? (U = T5(vl, {
    onOpenChange: M,
    open: a,
    children: O
  }), e[29] = a, e[30] = O, e[31] = U) : U = e[31];
  let j;
  e[32] !== U || e[33] !== P ? (j = cji(yM.Portal, {
    children: [w, P, U]
  }), e[32] = U, e[33] = P, e[34] = j) : j = e[34];
  let $;
  return e[35] !== s || e[36] !== j || e[37] !== k ? ($ = cji(yM.Root, {
    motion: "smooth",
    onOpenChange: S,
    open: s,
    children: [k, j]
  }), e[35] = s, e[36] = j, e[37] = k, e[38] = $) : $ = e[38], $;
}
function xqC(t) {
  return T5(vl.Item, {
    onSelect: () => {
      t.run();
    },
    children: t.label
  }, t.id);
}
function AqC(t) {
  const e = G9s(3),
    {
      openFromElement: n
    } = Mrt();
  let i;
  return e[0] !== n || e[1] !== t ? (i = T5(Ab_, {
    ...t,
    onActivate: n
  }), e[0] = n, e[1] = t, e[2] = i) : i = e[2], i;
}
var f9n,
  z9s,
  ekc = L({
    "glass-image-preview.react.js"() {
      "use strict";

      E(), EL(), Rt(), nf(), Ri(), s0(), QMg(), Wct(), Av(), k1(), YTe(), JNs(), Yn(), S1(), vv(), xc(), fu(), Xg(), m9s(), f9n = {
        root: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          kAzted: "glass-2lwn1j",
          kVQacm: "glass-b3r6kr",
          kVAEAm: "glass-1n2onr6",
          $$css: !0
        },
        stage: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-l56j7k",
          kZKoxP: "glass-5yr21d",
          kB7OPa: "glass-9f619",
          $$css: !0
        },
        stagePaddingNarrow: {
          kmVPX3: "glass-4qekds",
          $$css: !0
        },
        stagePaddingWide: {
          kmVPX3: "glass-buaoic",
          $$css: !0
        },
        zoomLabel: {
          k7Eaqz: "glass-s3rnhp",
          kcqcaj: "glass-ss6m8b",
          $$css: !0
        }
      }, z9s = t => t.getModifierState("Alt");
    }
  });
function pnn(t, e) {
  const n = e.defaultView?.Element;
  return n !== void 0 && t instanceof n;
}
var V9s = L({
  "element-realm.js"() {
    "use strict";

    E();
  }
});
function Rb_(t, e) {
  if (!pnn(e, t.ownerDocument)) return;
  const n = e.closest("table"),
    i = t.ownerDocument.defaultView?.HTMLTableElement;
  if (!(!n || !i || !(n instanceof i) || !t.contains(n))) return n;
}
function RqC(t, e = okc) {
  const n = Math.max(1, t.width - e * 2),
    i = Math.max(1, t.height - e * 2);
  return n / i;
}
function tkc(t) {
  return akc.has(t.overflowX) || akc.has(t.overflowY) || t.contentVisibility === "auto" || Db_.test(t.contain);
}
function Pb_(t, e) {
  const n = t.ownerDocument.defaultView;
  if (!n || !e.contains(t)) return;
  let i = t.parentElement;
  for (; i && i !== e && e.contains(i);) {
    if (tkc(n.getComputedStyle(i))) return i;
    i = i.parentElement;
  }
}
function PqC(t) {
  let e = null;
  for (let n = t.closest("[contenteditable]"); n; n = n.parentElement?.closest("[contenteditable]") ?? null) e = n;
  return e;
}
function MqC(t) {
  const {
      tableRect: e,
      clipRect: n
    } = t,
    i = Math.min(e.right, n?.right ?? e.right);
  return {
    left: i,
    right: i + rkc + ikc
  };
}
function DqC(t) {
  const e = t.ownerDocument;
  return [...(t.rows[0]?.cells ?? [])].reverse().map(i => {
    let r;
    const s = e.createTreeWalker(i, NodeFilter.SHOW_TEXT);
    for (let o = s.nextNode(); o; o = s.nextNode()) {
      if (!o.textContent?.trim()) continue;
      const a = e.createRange();
      a.selectNodeContents(o);
      for (const l of a.getClientRects()) r = r ? {
        top: Math.min(r.top, l.top),
        right: Math.max(r.right, l.right),
        bottom: Math.max(r.bottom, l.bottom),
        left: Math.min(r.left, l.left)
      } : {
        top: l.top,
        right: l.right,
        bottom: l.bottom,
        left: l.left
      };
    }
    return r;
  });
}
function NqC(t) {
  const e = t.edge - Y9s;
  let n = e;
  for (const r of t.titlesFromLast) {
    if (!r) continue;
    if (r.right <= n - skc - X9s || r.left >= n + X9s) break;
    n = r.left - X9s;
  }
  return n - skc >= t.visibleLeft + Y9s ? n : e;
}
function Mb_(t) {
  const {
      tableRect: e,
      clipRect: n
    } = t,
    i = MqC(t);
  return {
    top: e.top,
    right: i.right,
    bottom: Math.min(e.bottom, n?.bottom ?? e.bottom),
    left: i.left
  };
}
function LqC(t) {
  const {
    host: e,
    target: n,
    point: i
  } = t;
  if (!(!pnn(n, e.ownerDocument) || !e.contains(n))) for (const r of n.getElementsByTagName("table")) {
    const s = r.getBoundingClientRect();
    if (i.y < s.top || i.y > s.bottom || i.x < s.left) continue;
    const o = Mb_({
      tableRect: s,
      clipRect: Pb_(r, e)?.getBoundingClientRect()
    });
    if (i.x >= o.left && i.x <= o.right && i.y >= o.top && i.y <= o.bottom) return r;
  }
}
function OqC(t, e) {
  const n = t.ownerDocument.defaultView;
  let i = Math.min(t.getBoundingClientRect().right, n?.innerWidth ?? 1 / 0);
  for (let r = e.parentElement; r && n; r = r.parentElement) tkc(n.getComputedStyle(r)) && (i = Math.min(i, r.getBoundingClientRect().left + r.clientLeft + r.clientWidth));
  return i;
}
function FqC(t, e) {
  return lkc.has(e.overflowY) && (!lkc.has(e.overflowX) || t.scrollHeight > t.clientHeight);
}
function BqC(t, e) {
  const n = t.ownerDocument.defaultView;
  if (!n || !e.contains(t)) return;
  const i = PqC(t);
  let r;
  for (let s = t.parentElement; s && e.contains(s); s = s === e ? null : s.parentElement) {
    const o = n.getComputedStyle(s);
    if (FqC(s, o)) return r ? {
      mount: r,
      scroller: s
    } : void 0;
    tkc(o) ? r = void 0 : !r && !i?.contains(s) && o.position !== "static" && (r = s);
  }
  return {
    mount: r ?? e
  };
}
function UqC(t) {
  const {
      table: e,
      scroller: n,
      pinned: i
    } = t,
    r = n.ownerDocument.defaultView;
  if (!r) return 0;
  const s = e.getBoundingClientRect().top,
    o = n.getBoundingClientRect().top + n.clientTop;
  let a = 0;
  for (const l of i) {
    const c = l.getBoundingClientRect(),
      u = r.getComputedStyle(l);
    if (u.position === "sticky") {
      const d = l.parentElement?.getBoundingClientRect();
      d && s >= d.top && s < d.bottom && (a = Math.max(a, (Number.parseFloat(u.top) || 0) + c.height));
    } else n.contains(l) || (a = Math.max(a, c.bottom - o));
  }
  return Math.round(a);
}
function jqC(t) {
  const {
      scroller: e,
      pinnedInset: n,
      railTop: i
    } = t,
    r = e.getBoundingClientRect().top + e.clientTop;
  return Math.round(e.scrollTop + i - r - n);
}
function $qC(t) {
  const n = (t.ownerDocument.defaultView?.getComputedStyle(t).position === "static" ? t.offsetParent : null) ?? t,
    i = n.getBoundingClientRect(),
    r = i.left + n.clientLeft,
    s = i.top + n.clientTop;
  return {
    top: s,
    right: r + n.clientWidth,
    bottom: s + n.clientHeight,
    left: r
  };
}