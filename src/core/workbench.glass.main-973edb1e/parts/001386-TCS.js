function TCS(t) {
  const e = wCS(65),
    {
      node: n,
      isDir: i,
      treeId: r,
      draggable: s,
      dragData: o,
      onMoveItem: a,
      acceptExternalDrops: l,
      onExternalDrop: c,
      dropTargetDir: u,
      onRowDropTargetChange: d,
      onRowDragOverChange: h,
      onRowDragStart: p,
      onRowDragEnd: f,
      isSelected: g,
      selectionCount: _
    } = t,
    b = !!s;
  let y;
  e[0] !== b || e[1] !== o || e[2] !== i || e[3] !== n.path ? (y = b ? o ?? new Cwe({
    filePath: n.path,
    isDirectory: i
  }) : obp, e[0] = b, e[1] = o, e[2] = i, e[3] = n.path, e[4] = y) : y = e[4];
  const S = y,
    k = CCS(null),
    w = g && _ > 1;
  let T;
  e[5] !== n.path || e[6] !== p || e[7] !== w ? (T = be => {
    be.dataTransfer && (be.dataTransfer.effectAllowed = "copyMove"), p?.(n.path), w && k.current && be.dataTransfer && be.dataTransfer.setDragImage(k.current, -MRa, -MRa);
  }, e[5] = n.path, e[6] = p, e[7] = w, e[8] = T) : T = e[8];
  const I = T,
    A = `${r}-${n.path}`,
    P = !b;
  let M;
  e[9] !== S || e[10] !== I || e[11] !== f || e[12] !== A || e[13] !== P ? (M = {
    id: A,
    data: S,
    disabled: P,
    onDragStart: I,
    onDragEnd: f
  }, e[9] = S, e[10] = I, e[11] = f, e[12] = A, e[13] = P, e[14] = M) : M = e[14];
  const {
    ref: N,
    isDragging: O
  } = JWe(M);
  let U;
  e[15] !== i || e[16] !== n.path ? (U = i ? n.path : sbp(n.path), e[15] = i, e[16] = n.path, e[17] = U) : U = e[17];
  const j = U;
  let $;
  e[18] !== i || e[19] !== n.path || e[20] !== n.segments ? ($ = i ? PRa(n.path, n.segments) : void 0, e[18] = i, e[19] = n.path, e[20] = n.segments, e[21] = $) : $ = e[21];
  const H = $;
  let W;
  e[22] !== j || e[23] !== H ? (W = be => {
    if (H) {
      const ge = ibp(be.target);
      if (ge != null) return ge;
    }
    return j;
  }, e[22] = j, e[23] = H, e[24] = W) : W = e[24];
  const z = W,
    K = !!a || l && !!c;
  let G;
  e[25] !== l || e[26] !== c || e[27] !== a ? (G = (be, ge) => be === null ? l && !!c : !!a && v$r(be.payload.filePath, ge, be.payload.isDirectory), e[25] = l, e[26] = c, e[27] = a, e[28] = G) : G = e[28];
  const Y = G,
    Q = !K,
    X = l ? nbi : void 0;
  let ee;
  e[29] !== Y || e[30] !== n.path || e[31] !== h || e[32] !== d || e[33] !== z ? (ee = (be, ge) => {
    h?.(n.path, !0);
    const _e = z(be);
    d?.(Y(ge, _e) ? _e : null);
  }, e[29] = Y, e[30] = n.path, e[31] = h, e[32] = d, e[33] = z, e[34] = ee) : ee = e[34];
  const te = ee;
  let ie;
  e[35] !== Y || e[36] !== d || e[37] !== z ? (ie = (be, ge) => {
    const _e = z(be),
      Ee = Y(ge, _e);
    be.dataTransfer && (be.dataTransfer.dropEffect = g$r(be, Ee, ge !== null)), d?.(Ee ? _e : null);
  }, e[35] = Y, e[36] = d, e[37] = z, e[38] = ie) : ie = e[38];
  const re = ie;
  let se;
  e[39] !== n.path || e[40] !== h ? (se = () => {
    h?.(n.path, !1);
  }, e[39] = n.path, e[40] = h, e[41] = se) : se = e[41];
  const oe = se;
  let le;
  e[42] !== Y || e[43] !== n.path || e[44] !== c || e[45] !== a || e[46] !== h || e[47] !== d || e[48] !== z ? (le = (be, ge) => {
    h?.(n.path, !1), d?.(null);
    const _e = z(be);
    if (Y(ge, _e)) {
      if (ge) {
        a?.(ge.payload.filePath, _e, ge.payload.isDirectory, ibi(be));
        return;
      }
      c?.(be, _e);
    }
  }, e[42] = Y, e[43] = n.path, e[44] = c, e[45] = a, e[46] = h, e[47] = d, e[48] = z, e[49] = le) : le = e[49];
  const ce = le;
  let ae;
  e[50] !== Q || e[51] !== X || e[52] !== te || e[53] !== re || e[54] !== oe || e[55] !== ce ? (ae = {
    accept: Cwe,
    disabled: Q,
    acceptNativeTypes: X,
    onDragEnter: te,
    onDragOver: re,
    onDragLeave: oe,
    onDrop: ce
  }, e[50] = Q, e[51] = X, e[52] = te, e[53] = re, e[54] = oe, e[55] = ce, e[56] = ae) : ae = e[56];
  const {
      ref: de
    } = _2e(ae),
    ue = u != null && u !== "" && n.path === u;
  let pe;
  e: {
    if (!H || u == null || u === "") {
      pe = -1;
      break e;
    }
    for (let be = 0; be < H.length - 1; be++) if (H[be] === u) {
      pe = be;
      break e;
    }
    pe = -1;
  }
  const me = pe;
  let fe;
  return e[57] !== me || e[58] !== N || e[59] !== de || e[60] !== O || e[61] !== H || e[62] !== w || e[63] !== ue ? (fe = {
    dragRef: N,
    isDragging: O,
    dropRef: de,
    dragCountRef: k,
    showDragCount: w,
    segmentDirPaths: H,
    showDropTarget: ue,
    activeSegmentIndex: me
  }, e[57] = me, e[58] = N, e[59] = de, e[60] = O, e[61] = H, e[62] = w, e[63] = ue, e[64] = fe) : fe = e[64], fe;
}
var obp,
  MRa,
  _$r = L({
    "file-tree-row-dnd.js"() {
      "use strict";

      E(), JRe(), tbi(), f$r(), d0t(), h0t(), obp = new Cwe({
        filePath: "",
        isDirectory: !1
      }), MRa = 4;
    }
  });
function abp(t, e) {
  return e === "/" ? t.replace(/\\/g, "/") : t.replace(/\//g, "\\");
}
var lbp = L({
  "format-file-tree-path-label.js"() {
    "use strict";

    E();
  }
});
import { jsxs as V0t, jsx as Fne, Fragment as ECS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cbp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import ICS, { memo as xCS, useState as ACS, useId as ubp } from "./react-runtime/react/esm-index-production.js";
function RCS(t) {
  return [qhe.base, t.isSelected ? null : qhe.interactiveUnselected, t.isSelected ? qhe.selected : null, t.isActive ? qhe.active : null, t.isContextMenuTarget ? qhe.contextMenuTarget : null, t.isDropTarget ? qhe.dropInto : null, t.isIgnored ? qhe.ignored : null, t.isDragging ? qhe.dragging : null, UCS(t.status), t.tone === "muted" ? qhe.muted : null, qhe.indent(t.indentPx)];
}
function PCS() {
  return dbp.base;
}
function MCS(t, e = "default") {
  return [K0t.base, jCS(t), e === "muted" ? K0t.muted : null];
}
function DCS(t) {
  return [JHt.base, $CS(t)];
}
function NCS(t) {
  return t ? pbp.active : null;
}
function LCS() {
  return hbp.base;
}
function OCS() {
  return mbp.base;
}
function FCS() {
  return DRa.add;
}
function BCS() {
  return DRa.del;
}
function UCS(t) {
  switch (t) {
    case "added":
      return qhe.statusAdded;
    case "untracked":
      return qhe.statusUntracked;
    case "modified":
      return qhe.statusModified;
    case "renamed":
      return qhe.statusRenamed;
    case "deleted":
    case void 0:
      return null;
  }
}
function jCS(t) {
  switch (t) {
    case "added":
      return K0t.statusAdded;
    case "untracked":
      return K0t.statusUntracked;
    case "modified":
      return K0t.statusModified;
    case "renamed":
      return K0t.statusRenamed;
    case "deleted":
      return K0t.statusDeleted;
    case void 0:
      return null;
  }
}
function $CS(t) {
  switch (t) {
    case "added":
      return JHt.added;
    case "untracked":
      return JHt.untracked;
    case "modified":
      return JHt.modified;
    case "renamed":
      return JHt.renamed;
    case "deleted":
      return JHt.deleted;
  }
}
function HCS(t) {
  const e = cbp(25),
    {
      id: n,
      segments: i,
      segmentDirPaths: r,
      activeSegmentIndex: s,
      status: o,
      tone: a,
      title: l,
      href: c,
      pathLabelTooltip: u,
      pathSeparator: d
    } = t,
    h = s === void 0 ? -1 : s,
    p = u === void 0 ? "tooltip" : u;
  let f;
  e[0] !== o || e[1] !== a ? (f = yn(MCS(o, a)), e[0] = o, e[1] = a, e[2] = f) : f = e[2];
  const g = f;
  let _;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (_ = yn(LCS()), e[3] = _) : _ = e[3];
  const b = _;
  let y;
  e[4] !== d || e[5] !== l ? (y = abp(l, d), e[4] = d, e[5] = l, e[6] = y) : y = e[6];
  const S = y;
  let k = i[0];
  if (i.length > 1) {
    let N;
    if (e[7] !== h || e[8] !== d || e[9] !== r || e[10] !== i) {
      const O = [];
      N = i.map((U, j) => {
        const $ = O.at(-1);
        O.push($ === void 0 ? U : `${$}/${U}`);
        const H = yn(NCS(j === h));
        return V0t(ICS.Fragment, {
          children: [j > 0 ? Fne("span", {
            className: b.className,
            style: b.style,
            children: d
          }) : null, Fne("span", {
            ...kCS(r?.[j]),
            className: H.className,
            style: H.style,
            children: U
          })]
        }, O[j]);
      }), e[7] = h, e[8] = d, e[9] = r, e[10] = i, e[11] = N;
    } else N = e[11];
    k = N;
  }
  const w = p === "native" ? S : void 0;
  let T;
  e[12] !== n || e[13] !== g.className || e[14] !== g.style || e[15] !== k || e[16] !== w ? (T = Fne(Jt, {
    id: n,
    size: "md",
    truncate: !0,
    className: g.className,
    style: g.style,
    title: w,
    children: k
  }), e[12] = n, e[13] = g.className, e[14] = g.style, e[15] = k, e[16] = w, e[17] = T) : T = e[17];
  const I = T;
  let A;
  e[18] !== c || e[19] !== I ? (A = c === void 0 ? I : Fne("a", {
    href: c,
    tabIndex: -1,
    className: "ui-1heor9g ui-78zum5 ui-1iyjqo2 ui-s83m0k ui-euugli ui-6ikm8r ui-10wlt62 ui-krqix3",
    children: I
  }), e[18] = c, e[19] = I, e[20] = A) : A = e[20];
  const P = A;
  let M;
  return e[21] !== S || e[22] !== P || e[23] !== p ? (M = p === "tooltip" ? Fne(Cs, {
    content: S,
    openDelay: 500,
    placement: "right",
    children: P
  }) : P, e[21] = S, e[22] = P, e[23] = p, e[24] = M) : M = e[24], M;
}
function WCS(t) {
  switch (t) {
    case "added":
      return "A";
    case "untracked":
      return "U";
    case "modified":
      return "M";
    case "renamed":
      return "R";
    case "deleted":
      return "D";
    case void 0:
      return;
  }
}
function GCS(t) {
  return t.preventDefault();
}
function qCS(t) {
  return t.stopPropagation();
}
function zCS(t) {
  return t.stopPropagation();
}
function VCS(t) {
  return t.stopPropagation();
}
function KCS(t) {
  return t.stopPropagation();
}
var qhe,
  dbp,
  K0t,
  JHt,
  hbp,
  pbp,
  mbp,
  b$r,
  y$r,
  fbp,
  DRa,
  eWt,
  NRa = L({
    "file-tree-entry-view.js"() {
      "use strict";

      E(), W6(), Za(), tbi(), d$r(), _$r(), lbp(), Ob(), tL(), Zu(), N0t(), xd(), ort(), uR(), qhe = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          kB7OPa: "ui-9f619",
          kVAEAm: "ui-1n2onr6",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          kZKoxP: "ui-1gq4xhb",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-17v7654",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kIxVMA: "ui-1njmyyh",
          ksF3WI: "ui-y7i79c",
          kYm2EN: "ui-1talola",
          kqGeR4: "ui-famn59",
          kkrTdU: "ui-1ypdohk",
          khDVqt: "ui-uxw1ft",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          kMwMTN: "ui-1wd3ewq",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1evy7pa",
          kMeerF: "ui-1s780dp ui-at8dtc ui-4xl6zf",
          k3XXqK: "ui-1t137rt ui-1de710j ui-9v5kkp",
          kjBf7l: "ui-14ytart ui-1xwnvu1 ui-z2lg3n",
          kInvED: "ui-1wfwxd8 ui-167vgm8 ui-y9f4xx",
          $$css: !0
        },
        interactiveUnselected: {
          kWkggS: "ui-jbqb8w ui-1iuyybk ui-1a9ecnp ui-bc7umr",
          $$css: !0
        },
        selected: {
          kWkggS: "ui-flfp0o",
          $$css: !0
        },
        active: {
          kWkggS: "ui-flfp0o",
          $$css: !0
        },
        contextMenuTarget: {
          kWkggS: "ui-1ciwos8",
          $$css: !0
        },
        ignored: {
          kMwMTN: "ui-19aaqeu",
          kSiTet: "ui-1us6l5c",
          $$css: !0
        },
        dragging: {
          kSiTet: "ui-ti2d7y",
          $$css: !0
        },
        dropInto: {
          kWkggS: "ui-162gavy",
          kMeerF: "ui-1qgsegg",
          k3XXqK: "ui-aatb59",
          kjBf7l: "ui-dfyhys",
          kInvED: "ui-1g40iwv",
          $$css: !0
        },
        statusAdded: {
          kMwMTN: "ui-t1zr94",
          $$css: !0
        },
        statusUntracked: {
          kMwMTN: "ui-al71sd",
          $$css: !0
        },
        statusModified: {
          kMwMTN: "ui-1q7yeqr",
          $$css: !0
        },
        statusRenamed: {
          kMwMTN: "ui-1d0l12",
          $$css: !0
        },
        muted: {
          kMwMTN: "ui-19aaqeu ui-1gzqcuk ui-iq000t",
          $$css: !0
        },
        indent: t => [{
          kE3dHu: t != null ? "ui-13e46o5" : t,
          $$css: !0
        }, {
          "--x-paddingLeft": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }]
      }, dbp = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzQI83: "ui-1c4vz4f",
          kCS8Yb: "ui-fbp3lg",
          kzqmXN: "ui-16bvwqk",
          k7Eaqz: "ui-cbmsab",
          ks0D6T: "ui-2kwetn",
          kZKoxP: "ui-1a6rlst",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-1lbmi28",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kkrTdU: "ui-1ypdohk",
          kysU6D: "ui-jyslct",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kB7OPa: "ui-9f619",
          $$css: !0
        }
      }, K0t = {
        base: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          k7Eaqz: "ui-euugli",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        statusAdded: {
          kMwMTN: "ui-t1zr94",
          $$css: !0
        },
        statusUntracked: {
          kMwMTN: "ui-al71sd",
          $$css: !0
        },
        statusModified: {
          kMwMTN: "ui-1q7yeqr",
          $$css: !0
        },
        statusRenamed: {
          kMwMTN: "ui-1d0l12",
          $$css: !0
        },
        statusDeleted: {
          kMwMTN: "ui-r243le",
          kMnn75: "ui-5lhwog",
          $$css: !0
        },
        muted: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        }
      }, JHt = {
        base: {
          koQZXg: "ui-8x9d4c",
          kmuXW: "ui-2lah0s",
          kGuDYH: "ui-1wm8ruf",
          k63SB2: "ui-1yl5bsf",
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        },
        deleted: {
          kMwMTN: "ui-r243le",
          $$css: !0
        },
        added: {
          kMwMTN: "ui-t1zr94",
          $$css: !0
        },
        untracked: {
          kMwMTN: "ui-al71sd",
          $$css: !0
        },
        modified: {
          kMwMTN: "ui-1q7yeqr",
          $$css: !0
        },
        renamed: {
          kMwMTN: "ui-1d0l12",
          $$css: !0
        }
      }, hbp = {
        base: {
          kMwMTN: "ui-1lbmi28",
          kGuDYH: "ui-11wthnw",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1f1oiij",
          k1K539: "ui-at24cr",
          koQZXg: "ui-7cu23a",
          $$css: !0
        }
      }, pbp = {
        active: {
          kWkggS: "ui-162gavy",
          kIxVMA: "ui-1njmyyh",
          ksF3WI: "ui-y7i79c",
          kYm2EN: "ui-1talola",
          kqGeR4: "ui-famn59",
          kGVxlE: "ui-9txa94",
          $$css: !0
        }
      }, mbp = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          koQZXg: "ui-8x9d4c",
          kmuXW: "ui-2lah0s",
          kGuDYH: "ui-1wm8ruf",
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        }
      }, b$r = {
        restIcon: {
          k1xSpc: "ui-1lliihq ui-up7835 ui-11nzqvk",
          $$css: !0
        },
        hoverChevron: {
          k1xSpc: "ui-1s85apg ui-1gielv5 ui-120b6io",
          k1ekBW: "ui-11xpdln ui-4wkmsb",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        hoverChevronOpen: {
          k3aq6I: "ui-1iffjtl",
          $$css: !0
        }
      }, y$r = {
        actionControl: {
          kfzvcC: "ui-67bb7w ui-7gqb9v ui-49ix2u",
          $$css: !0
        },
        actionControlInTabOrder: {
          k33iCy: "ui-pboyhx",
          $$css: !0
        }
      }, fbp = [y$r.actionControl, y$r.actionControlInTabOrder], DRa = {
        add: {
          kMwMTN: "ui-t1zr94",
          $$css: !0
        },
        del: {
          kMwMTN: "ui-r243le",
          $$css: !0
        }
      }, eWt = xCS(function (e) {
        const n = cbp(170),
          {
            node: i,
            tone: r,
            status: s,
            ignored: o,
            depth: a,
            posInSet: l,
            setSize: c,
            tabIndex: u,
            disabled: d,
            isActive: h,
            isContextMenuTarget: p,
            indentVariant: f,
            indentStep: g,
            indentBasePx: _,
            showIcons: b,
            folderIconVariant: y,
            fileHref: S,
            fileIconVariant: k,
            pathLabelTooltip: w,
            pathSeparator: T,
            rowHeightPx: I,
            leadingAccessory: A,
            trailingAccessory: P,
            trailingAction: M,
            renderTrailingAction: N,
            isOpen: O,
            isLoading: U,
            onRowClick: j,
            onToggle: $,
            onFileDoubleClick: H,
            onContextMenu: W,
            isSelected: z,
            selectable: K,
            selectionCount: G,
            draggable: Y,
            dragData: Q,
            onMoveItem: X,
            acceptExternalDrops: ee,
            onExternalDrop: te,
            dropTargetDir: ie,
            onRowDropTargetChange: re,
            onRowDragOverChange: se,
            onRowDragStart: oe,
            onRowDragEnd: le,
            treeId: ce,
            onFocusNext: ae,
            onFocusPrev: de,
            onFocusParent: ue,
            onFocusFirstChild: pe,
            onToggleSelection: me,
            onRegister: fe,
            onFocusedItemChange: be
          } = e,
          ge = r === void 0 ? "default" : r,
          _e = u === void 0 ? 0 : u,
          Ee = d === void 0 ? !1 : d,
          ye = h === void 0 ? !1 : h,
          Te = p === void 0 ? !1 : p,
          Ce = f === void 0 ? "default" : f,
          De = g === void 0 ? ebi : g,
          Re = _ === void 0 ? xRa : _,
          Me = b === void 0 ? !0 : b,
          Fe = y === void 0 ? "chevron" : y,
          we = w === void 0 ? "tooltip" : w,
          $e = T === void 0 ? "/" : T,
          Le = I === void 0 ? dwn : I,
          qe = U === void 0 ? !1 : U,
          Ue = z === void 0 ? !1 : z,
          Pe = K === void 0 ? !1 : K,
          Oe = G === void 0 ? 0 : G,
          Je = ee === void 0 ? !1 : ee,
          it = ie === void 0 ? null : ie,
          rt = !!i.children;
        let Ke;
        n[0] !== i.path || n[1] !== fe ? (Ke = wo => {
          fe?.(i.path, wo);
        }, n[0] = i.path, n[1] = fe, n[2] = Ke) : Ke = n[2];
        const nt = Ke,
          ze = Ee ? !1 : Y;
        let ct;
        n[3] !== Je || n[4] !== Q || n[5] !== it || n[6] !== rt || n[7] !== Ue || n[8] !== i || n[9] !== te || n[10] !== X || n[11] !== le || n[12] !== se || n[13] !== oe || n[14] !== re || n[15] !== Oe || n[16] !== ze || n[17] !== ce ? (ct = {
          node: i,
          isDir: rt,
          treeId: ce,
          draggable: ze,
          dragData: Q,
          onMoveItem: X,
          acceptExternalDrops: Je,
          onExternalDrop: te,
          dropTargetDir: it,
          onRowDropTargetChange: re,
          onRowDragOverChange: se,
          onRowDragStart: oe,
          onRowDragEnd: le,
          isSelected: Ue,
          selectionCount: Oe
        }, n[3] = Je, n[4] = Q, n[5] = it, n[6] = rt, n[7] = Ue, n[8] = i, n[9] = te, n[10] = X, n[11] = le, n[12] = se, n[13] = oe, n[14] = re, n[15] = Oe, n[16] = ze, n[17] = ce, n[18] = ct) : ct = n[18];
        const {
          dragRef: ht,
          isDragging: xe,
          dropRef: lt,
          dragCountRef: He,
          showDragCount: Ne,
          segmentDirPaths: tt,
          showDropTarget: ot,
          activeSegmentIndex: gt
        } = TCS(ct);
        let pt;
        n[19] !== ht || n[20] !== lt || n[21] !== nt ? (pt = [ht, lt, nt], n[19] = ht, n[20] = lt, n[21] = nt, n[22] = pt) : pt = n[22];
        const mt = H6(pt);
        let bt;
        n[23] !== Ee || n[24] !== rt || n[25] !== i.path || n[26] !== j ? (bt = wo => {
          Ee || j?.(i.path, rt, wo);
        }, n[23] = Ee, n[24] = rt, n[25] = i.path, n[26] = j, n[27] = bt) : bt = n[27];
        const It = bt;
        let Et;
        n[28] !== Ee || n[29] !== rt || n[30] !== i.path || n[31] !== H ? (Et = wo => {
          Ee || rt || H?.(i.path, wo);
        }, n[28] = Ee, n[29] = rt, n[30] = i.path, n[31] = H, n[32] = Et) : Et = n[32];
        const Tt = Et;
        let Gt;
        n[33] !== It || n[34] !== Ee || n[35] !== rt || n[36] !== O || n[37] !== i.path || n[38] !== pe || n[39] !== ae || n[40] !== ue || n[41] !== de || n[42] !== $ || n[43] !== me ? (Gt = wo => {
          const bl = wo.metaKey || wo.ctrlKey;
          e: switch (wo.key) {
            case "Enter":
              {
                if (wo.altKey || bl || wo.shiftKey) return;
                wo.preventDefault(), It();
                break e;
              }
            case " ":
              {
                if (wo.altKey) return;
                if (wo.preventDefault(), bl) {
                  me?.(i.path);
                  break e;
                }
                It();
                break e;
              }
            case "ArrowDown":
              {
                if (wo.altKey) return;
                wo.preventDefault(), ae?.(i.path, {
                  extendSelection: wo.shiftKey,
                  preserveSelection: bl && !wo.shiftKey
                });
                break e;
              }
            case "ArrowUp":
              {
                if (wo.altKey) return;
                wo.preventDefault(), de?.(i.path, {
                  extendSelection: wo.shiftKey,
                  preserveSelection: bl && !wo.shiftKey
                });
                break e;
              }
            case "ArrowRight":
              {
                if (wo.altKey || bl || wo.shiftKey || (wo.preventDefault(), Ee)) return;
                rt && (O ? pe?.(i.path) : $?.(i.path));
                break e;
              }
            case "ArrowLeft":
              {
                if (wo.altKey || bl || wo.shiftKey || (wo.preventDefault(), Ee)) return;
                rt && O ? $?.(i.path) : ue?.(i.path);
                break e;
              }
            default:
          }
        }, n[33] = It, n[34] = Ee, n[35] = rt, n[36] = O, n[37] = i.path, n[38] = pe, n[39] = ae, n[40] = ue, n[41] = de, n[42] = $, n[43] = me, n[44] = Gt) : Gt = n[44];
        const jt = Gt;
        let Ft;
        n[45] !== rt || n[46] !== i.path || n[47] !== be ? (Ft = () => {
          be?.(i.path, rt);
        }, n[45] = rt, n[46] = i.path, n[47] = be, n[48] = Ft) : Ft = n[48];
        const Wt = Ft,
          [nn, tn] = ACS(!1);
        let gn;
        n[49] === Symbol.for("react.memo_cache_sentinel") ? (gn = () => {
          tn(!0);
        }, n[49] = gn) : gn = n[49];
        const In = N !== void 0 ? gn : void 0;
        let en;
        n[50] !== Ee || n[51] !== rt || n[52] !== i.path || n[53] !== W ? (en = wo => {
          if (Ee) {
            wo.preventDefault();
            return;
          }
          W?.(wo, i.path, rt);
        }, n[50] = Ee, n[51] = rt, n[52] = i.path, n[53] = W, n[54] = en) : en = n[54];
        const wn = en,
          fn = Ce === "flat" ? 0 : Re + a * De;
        let xn;
        n[55] !== Ee || n[56] !== rt || n[57] !== i.path || n[58] !== W ? (xn = wo => {
          if (Ee) {
            wo.preventDefault();
            return;
          }
          !rt || !W || (wo.preventDefault(), wo.stopPropagation(), W(wo, i.path, !0, {
            variant: "createOnly"
          }));
        }, n[55] = Ee, n[56] = rt, n[57] = i.path, n[58] = W, n[59] = xn) : xn = n[59];
        const di = xn;
        let Vn;
        n[60] !== a || n[61] !== rt || n[62] !== O || n[63] !== i || n[64] !== N || n[65] !== M || n[66] !== nn ? (Vn = M !== void 0 ? M : nn ? N?.({
          node: i,
          depth: a,
          isDirectory: rt,
          isOpen: O
        }) ?? null : null, n[60] = a, n[61] = rt, n[62] = O, n[63] = i, n[64] = N, n[65] = M, n[66] = nn, n[67] = Vn) : Vn = n[67];
        const Ti = Vn,
          hi = Ti != null,
          Ai = _e === 0 ? fbp : y$r.actionControl,
          Ci = ubp(),
          un = ubp(),
          Ln = rt && Fe === "folder",
          Jn = hi || Ln,
          Pi = `${Le}px`;
        let Mi;
        if (n[68] !== Jn || n[69] !== o || n[70] !== fn || n[71] !== ye || n[72] !== Te || n[73] !== rt || n[74] !== xe || n[75] !== Ue || n[76] !== ot || n[77] !== s || n[78] !== Pi || n[79] !== ge) {
          const wo = {
            "--ui-file-tree-row-height": Pi,
            "--ui-file-tree-row-gap": `${ZHt}px`
          };
          Mi = yr({
            rootClass: "ui-file-tree-entry",
            stylexStyles: [...(Jn ? [{
              "ui--default-marker": "ui--default-marker",
              $$css: !0
            }] : []), RCS({
              isActive: ye,
              isContextMenuTarget: Te,
              isDragging: xe,
              isDropTarget: ot,
              isIgnored: o,
              isSelected: Ue,
              status: s,
              tone: ge,
              indentPx: fn
            })],
            className: rt ? "ui-file-tree-entry--dir" : void 0,
            style: wo
          }), n[68] = Jn, n[69] = o, n[70] = fn, n[71] = ye, n[72] = Te, n[73] = rt, n[74] = xe, n[75] = Ue, n[76] = ot, n[77] = s, n[78] = Pi, n[79] = ge, n[80] = Mi;
        } else Mi = n[80];
        const $n = Mi;
        let Nn;
        n[81] === Symbol.for("react.memo_cache_sentinel") ? (Nn = {
          className: "ui-ixxii4 ui-1agkon0 ui-3rpodo ui-493x5y ui-1yxiud8 ui-b6dno7 ui-yab65l ui-1njmyyh ui-y7i79c ui-1talola ui-famn59 ui-1wm8ruf ui-k50ysn ui-uxw1ft ui-47corl ui-1x3a6yq ui-db05xe"
        }, n[81] = Nn) : Nn = n[81];
        const Gn = Nn,
          Ei = rt ? "ui-file-tree-entry__chevron" : "ui-file-tree-entry__icon";
        let Pn;
        n[82] !== Ei ? (Pn = yr({
          rootClass: "ui-file-tree-entry__leading",
          className: Ei,
          stylexStyles: PCS()
        }), n[82] = Ei, n[83] = Pn) : Pn = n[83];
        const An = Pn;
        let zn;
        n[84] !== rt || n[85] !== s ? (zn = rt ? void 0 : WCS(s), n[84] = rt, n[85] = s, n[86] = zn) : zn = n[86];
        const kn = zn;
        let Di;
        n[87] !== s || n[88] !== kn ? (Di = s ? yr({
          rootClass: "ui-file-tree-entry__status-badge",
          stylexStyles: DCS(s),
          className: `ui-file-tree-entry__status-badge--${kn}`
        }) : void 0, n[87] = s, n[88] = kn, n[89] = Di) : Di = n[89];
        const on = Di;
        let Xt;
        n[90] === Symbol.for("react.memo_cache_sentinel") ? (Xt = yr({
          rootClass: "ui-file-tree-entry__diff",
          stylexStyles: OCS()
        }), n[90] = Xt) : Xt = n[90];
        const vn = Xt;
        let Hn;
        n[91] === Symbol.for("react.memo_cache_sentinel") ? (Hn = yr({
          rootClass: "ui-file-tree-entry__diff-add",
          stylexStyles: FCS()
        }), n[91] = Hn) : Hn = n[91];
        const Rn = Hn;
        let Bn;
        n[92] === Symbol.for("react.memo_cache_sentinel") ? (Bn = yr({
          rootClass: "ui-file-tree-entry__diff-del",
          stylexStyles: BCS()
        }), n[92] = Bn) : Bn = n[92];
        const Hi = Bn;
        let vi;
        n[93] !== rt || n[94] !== i.diff || n[95] !== on || n[96] !== kn ? (vi = () => kn && on ? Fne("span", {
          className: on.className,
          style: on.style,
          children: kn
        }) : !rt && i.diff ? V0t("span", {
          className: vn.className,
          style: vn.style,
          children: [i.diff.additions > 0 && V0t("span", {
            className: Rn.className,
            style: Rn.style,
            children: ["+", i.diff.additions]
          }), i.diff.deletions > 0 && V0t("span", {
            className: Hi.className,
            style: Hi.style,
            children: ["-", i.diff.deletions]
          })]
        }) : null, n[93] = rt, n[94] = i.diff, n[95] = on, n[96] = kn, n[97] = vi) : vi = n[97];
        const nr = vi;
        let $i;
        n[98] !== nr || n[99] !== P ? ($i = P !== void 0 ? P : nr(), n[98] = nr, n[99] = P, n[100] = $i) : $i = n[100];
        const mi = $i,
          _r = $n.className,
          rs = Ue || void 0,
          As = Pe ? Ue : void 0,
          Wr = o || void 0,
          Ji = ye ? !0 : void 0,
          gs = Te ? !0 : void 0,
          zs = ge === "default" ? void 0 : ge,
          Jr = xe || void 0,
          mo = ot || void 0,
          ml = Ee || void 0;
        let Pa;
        n[101] !== Jn ? (Pa = Jn ? {
          "data-file-tree-entry": !0
        } : {}, n[101] = Jn, n[102] = Pa) : Pa = n[102];
        let Or;
        n[103] !== a || n[104] !== rt ? (Or = SCS(a, rt), n[103] = a, n[104] = rt, n[105] = Or) : Or = n[105];
        const go = a + 1,
          $s = rt ? O : void 0,
          ha = hi ? `${Ci} ${un}` : void 0;
        let Jo;
        n[106] !== k || n[107] !== di || n[108] !== rt || n[109] !== qe || n[110] !== O || n[111] !== An || n[112] !== i.path || n[113] !== Me || n[114] !== Ln ? (Jo = Me && (rt ? Fne("button", {
          type: "button",
          className: An.className,
          style: An.style,
          tabIndex: -1,
          "aria-label": "Folder options",
          onMouseDown: GCS,
          onContextMenu: di,
          children: qe ? Fne(Ig, {
            indeterminate: !0,
            variant: "ring",
            size: "xs"
          }) : Ln ? V0t(ECS, {
            children: [Fne($t, {
              name: O ? "folder-open" : "folder",
              size: "base",
              rootStyle: b$r.restIcon
            }), Fne($t, {
              name: "chevron-right",
              size: "base",
              rootStyle: [b$r.hoverChevron, O && b$r.hoverChevronOpen]
            })]
          }) : Fne($t, {
            name: O ? "chevron-down" : "chevron-right",
            size: "sm"
          })
        }) : Fne("span", {
          className: An.className,
          style: An.style,
          children: Fne(I4, {
            name: i.path,
            size: "base",
            variant: k
          })
        })), n[106] = k, n[107] = di, n[108] = rt, n[109] = qe, n[110] = O, n[111] = An, n[112] = i.path, n[113] = Me, n[114] = Ln, n[115] = Jo) : Jo = n[115];
        const Ol = rt ? void 0 : S;
        let Zs;
        n[116] !== gt || n[117] !== Ci || n[118] !== i.path || n[119] !== i.segments || n[120] !== we || n[121] !== $e || n[122] !== tt || n[123] !== s || n[124] !== Ol || n[125] !== ge ? (Zs = Fne(HCS, {
          id: Ci,
          segments: i.segments,
          segmentDirPaths: tt,
          activeSegmentIndex: gt,
          status: s,
          tone: ge,
          title: i.path,
          href: Ol,
          pathLabelTooltip: we,
          pathSeparator: $e
        }), n[116] = gt, n[117] = Ci, n[118] = i.path, n[119] = i.segments, n[120] = we, n[121] = $e, n[122] = tt, n[123] = s, n[124] = Ol, n[125] = ge, n[126] = Zs) : Zs = n[126];
        let io;
        n[127] !== Ai || n[128] !== hi || n[129] !== mi || n[130] !== Ti || n[131] !== un ? (io = hi ? V0t("span", {
          className: "ui-rvj5dj ui-6s0dn4 ui-4xo5sw ui-8x9d4c ui-2lah0s ui-euugli",
          children: [Fne("span", {
            id: un,
            className: "ui-78zum5 ui-6s0dn4 ui-euugli ui-1agbcgv ui-crlgei ui-1hc1fzr ui-1blyawq ui-1m2va0s ui-47corl",
            children: mi
          }), Fne("span", {
            className: "ui-78zum5 ui-6s0dn4 ui-11twubx ui-1agbcgv ui-crlgei ui-g01cxk ui-109td2s ui-1kgon1u ui-lshs6z ui-nsyzls ui-kuhm8k ui-8u565s ui-1d9mcvc ui-1xart24",
            role: "presentation",
            onClick: qCS,
            onDoubleClick: zCS,
            onKeyDown: VCS,
            onContextMenu: KCS,
            children: Fne(yw, {
              buttonRootStyle: Ai,
              iconButtonRootStyle: Ai,
              children: Ti
            })
          })]
        }) : mi, n[127] = Ai, n[128] = hi, n[129] = mi, n[130] = Ti, n[131] = un, n[132] = io) : io = n[132];
        let Yo;
        n[133] !== He || n[134] !== Oe || n[135] !== Ne ? (Yo = Ne && V0t("div", {
          ref: He,
          "aria-hidden": !0,
          className: Gn.className,
          style: Gn.style,
          children: [Oe, " items"]
        }), n[133] = He, n[134] = Oe, n[135] = Ne, n[136] = Yo) : Yo = n[136];
        let nc;
        return n[137] !== It || n[138] !== In || n[139] !== wn || n[140] !== Tt || n[141] !== Wt || n[142] !== jt || n[143] !== A || n[144] !== mt || n[145] !== l || n[146] !== $n.className || n[147] !== $n.style || n[148] !== c || n[149] !== s || n[150] !== rs || n[151] !== As || n[152] !== Wr || n[153] !== Ji || n[154] !== gs || n[155] !== zs || n[156] !== Jr || n[157] !== mo || n[158] !== ml || n[159] !== Pa || n[160] !== Or || n[161] !== go || n[162] !== $s || n[163] !== ha || n[164] !== Jo || n[165] !== Zs || n[166] !== io || n[167] !== Yo || n[168] !== _e ? (nc = V0t("div", {
          ref: mt,
          className: _r,
          "data-selected": rs,
          "aria-selected": As,
          "data-ignored": Wr,
          "data-active": Ji,
          "data-context-menu-target": gs,
          "data-status": s,
          "data-tone": zs,
          "data-dragging": Jr,
          "data-drop-target": mo,
          "aria-disabled": ml,
          ...Pa,
          ...Or,
          onClick: It,
          onDoubleClick: Tt,
          onContextMenu: wn,
          onFocus: Wt,
          onPointerEnter: In,
          onFocusCapture: In,
          onKeyDown: jt,
          role: "treeitem",
          "aria-level": go,
          "aria-setsize": c,
          "aria-posinset": l,
          "aria-expanded": $s,
          "aria-labelledby": ha,
          tabIndex: _e,
          style: $n.style,
          children: [A, Jo, Zs, io, Yo]
        }), n[137] = It, n[138] = In, n[139] = wn, n[140] = Tt, n[141] = Wt, n[142] = jt, n[143] = A, n[144] = mt, n[145] = l, n[146] = $n.className, n[147] = $n.style, n[148] = c, n[149] = s, n[150] = rs, n[151] = As, n[152] = Wr, n[153] = Ji, n[154] = gs, n[155] = zs, n[156] = Jr, n[157] = mo, n[158] = ml, n[159] = Pa, n[160] = Or, n[161] = go, n[162] = $s, n[163] = ha, n[164] = Jo, n[165] = Zs, n[166] = io, n[167] = Yo, n[168] = _e, n[169] = nc) : nc = n[169], nc;
      });
    }
  });
import { jsx as Y0t, jsxs as YCS, Fragment as XCS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { memo as QCS, useMemo as gbp, useState as S$r, useLayoutEffect as k$r, useCallback as yGe, useSyncExternalStore as ZCS, useId as JCS, useRef as LRa, useEffect as vbp } from "./react-runtime/react/esm-index-production.js";
function eTS({
  stackBottom: t,
  topFade: e,
  bottomFade: n
}) {
  const i = t > 0 ? `transparent ${t}px, black calc(${t}px + ${w$r})` : e ? `transparent 0px, black ${w$r}` : "black 0px",
    r = n ? `, black calc(100% - ${w$r}), transparent 100%` : "";
  return `linear-gradient(to bottom, ${i}${r})`;
}
function tTS({
  rowCount: t,
  scrollTop: e,
  viewportHeight: n,
  rowHeight: i,
  overscan: r
}) {
  const s = t * i,
    o = Math.max(0, s - n),
    a = Math.min(Math.max(0, e), o),
    l = Math.min(Math.max(0, t - 1), Math.max(0, Math.floor(a / i) - r)),
    c = Math.min(t, Math.ceil((a + n) / i) + r);
  return {
    startIndex: t === 0 ? 0 : l,
    endIndex: t === 0 ? 0 : Math.max(c, l + 1),
    totalHeight: s
  };
}