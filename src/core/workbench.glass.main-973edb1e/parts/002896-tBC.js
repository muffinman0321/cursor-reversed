function tBC(t) {
  const e = J9C(34),
    {
      onClose: n,
      onSaved: i,
      workspace: r
    } = t;
  let s;
  e[0] !== n || e[1] !== i ? (s = j => {
    i?.(j), n();
  }, e[0] = n, e[1] = i, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== o || e[4] !== r ? (a = {
    onSaved: o,
    workspace: r
  }, e[3] = o, e[4] = r, e[5] = a) : a = e[5];
  const {
    canSave: l,
    errorMessage: c,
    folders: u,
    handleAddFolder: d,
    handleCancelRemoteFolderPick: h,
    handlePickFolder: p,
    handleRemoveFolder: f,
    handleSave: g,
    hasOpenedRemotePicker: _,
    isExistingMultiRoot: b,
    isPickingRemoteFolder: y,
    isSaving: S,
    lockedFolders: k,
    needsMoreFolders: w,
    remoteAuthority: T,
    setWorkspaceName: I,
    workspaceName: A
  } = Q9C(a);
  let P;
  e[6] !== n ? (P = j => {
    j || n();
  }, e[6] = n, e[7] = P) : P = e[7];
  const M = P;
  let N;
  e[8] !== d || e[9] !== h || e[10] !== _ || e[11] !== y || e[12] !== T ? (N = T !== void 0 && _ && tMt(H9C, {
    onAdd: d,
    onBack: h,
    remoteAuthority: T,
    visible: y
  }), e[8] = d, e[9] = h, e[10] = _, e[11] = y, e[12] = T, e[13] = N) : N = e[13];
  let O;
  e[14] !== l || e[15] !== c || e[16] !== u || e[17] !== p || e[18] !== f || e[19] !== g || e[20] !== b || e[21] !== y || e[22] !== S || e[23] !== k || e[24] !== w || e[25] !== n || e[26] !== T || e[27] !== I || e[28] !== A ? (O = !(y && T !== void 0) && $Ui(eBC, {
    children: [tMt(xr.Header, {
      description: T !== void 0 ? "Name this workspace and choose folders on this remote" : "Name this workspace and choose folders to include",
      descriptionFontSize: "base",
      title: b ? "Edit Workspace" : "Add Folders",
      children: tMt(xr.Close, {})
    }), $Ui(xr.Content, {
      children: [$Ui("div", {
        className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-14q74kp",
        children: [tMt(Jt, {
          color: "secondary",
          size: "sm",
          weight: "medium",
          children: "Name"
        }), tMt(ww, {
          "aria-label": "Workspace name",
          onChange: j => I(j.target.value),
          placeholder: "Workspace name",
          value: A
        })]
      }), tMt(O9C, {
        errorMessage: c,
        folders: u,
        hintMessage: w ? "Add a folder to save this workspace." : void 0,
        lockedFolders: k,
        onPickFolder: p,
        onRemoveFolder: f
      })]
    }), $Ui(xr.Footer, {
      children: [tMt(Fn, {
        onClick: n,
        variant: "text",
        children: "Cancel"
      }), tMt(Fn, {
        disabled: !l,
        onClick: () => void g(),
        variant: "primary",
        children: S ? "Saving..." : "Save"
      })]
    })]
  }), e[14] = l, e[15] = c, e[16] = u, e[17] = p, e[18] = f, e[19] = g, e[20] = b, e[21] = y, e[22] = S, e[23] = k, e[24] = w, e[25] = n, e[26] = T, e[27] = I, e[28] = A, e[29] = O) : O = e[29];
  let U;
  return e[30] !== M || e[31] !== N || e[32] !== O ? (U = $Ui(xr, {
    onOpenChange: M,
    open: !0,
    size: "xl",
    children: [N, O]
  }), e[30] = M, e[31] = N, e[32] = O, e[33] = U) : U = e[33], U;
}
var nBC = L({
    "edit-workspace-modal.react.js"() {
      "use strict";

      E(), Rt(), B9C(), W9C(), Z9C();
    }
  }),
  Wp_ = {};
fa(Wp_, {
  GlassStartupPerformanceDialog: () => bBC,
  markTimesFromPerformanceMarks: () => Gp_,
  positiveDurationMs: () => V4n
});
import { c as HUi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as iBC, useRef as rBC, useState as sBC } from "./react-runtime/react/esm-index-production.js";
import { jsx as PS, jsxs as aq } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oBC(t) {
  return t.includes("CreateWorkbenchContribution/") && !t.includes("CreateWorkbenchContributions/");
}
function Gp_(t) {
  const e = new Map();
  for (const {
    name: n,
    startTime: i
  } of t) e.has(n) || e.set(n, i);
  return e;
}
function aBC() {
  return Gp_(rmn());
}
function lBC(t, e, n) {
  const i = t.get(e),
    r = t.get(n);
  if (!(i === void 0 || r === void 0)) return Math.round(r - i);
}
function V4n(t, e, n) {
  const i = lBC(t, e, n);
  if (!(i === void 0 || i < 0)) return i;
}
function Jtn(t) {
  return t === void 0 ? "\u2014" : `${t}ms`;
}
function cBC(t) {
  return oBC(t) ? !1 : Vp_.has(t) || t.startsWith("glass/") ? !0 : t.startsWith("code/") ? !t.includes("workbench.contrib.") : !1;
}
function yyc(t) {
  const e = t.match(zp_);
  if (e) {
    const n = e[1] === "will" ? "will" : "did",
      i = e[2] === "1" ? "Starting" : "Ready";
    return `code/${n}Contributions/${i}`;
  }
  return t;
}
function uBC(t) {
  const e = t.get(Fce);
  if (e === void 0) return [];
  const n = [...t.entries()].filter(([i, r]) => cBC(i) && r + .5 >= e).sort((i, r) => i[1] - r[1] || i[0].localeCompare(r[0]));
  return !n.some(([i]) => i === Fce) && t.has(Fce) && n.unshift([Fce, e]), n.map(([i, r]) => ({
    name: i,
    at: Math.round(r - e)
  }));
}
function dBC(t, e) {
  const n = ["Glass Startup Performance", ""];
  for (const {
    title: i,
    rows: r
  } of [{
    title: "Workbench",
    rows: W4s
  }, {
    title: "Glass present",
    rows: G4s
  }]) {
    n.push(`## ${i}`);
    for (const s of r) {
      const o = V4n(t, s.from, s.to);
      o !== void 0 && n.push(`${s.label}	${o}ms	${s.from} \u2192 ${s.to}`);
    }
    n.push("");
  }
  n.push(`## Marks (offset from ${Fce})`), n.push("Name	Offset");
  for (const i of e) n.push(`${yyc(i.name)}	${i.at}ms`);
  return n.join(`
`);
}
function hBC(t) {
  const e = V4n(t, Fce, sye),
    n = V4n(t, Fce, y9e),
    i = V4n(t, Fce, $4s);
  let r = "No present marks on the timeline yet";
  return e !== void 0 ? (r = `didPresentShell in ${Jtn(e)} (workbench main \u2192 present)`, n !== void 0 && (r = `${r} \xB7 usable ${Jtn(n)}`)) : t.has(H4s) && (r = "didPresentShell missing \u2014 commit recorded (often occluded / no paint)"), i !== void 0 && (r = `${r} \xB7 require ${Jtn(i)}`), r;
}
function pBC(t) {
  return t.from.startsWith("glass/") || t.to.startsWith("glass/");
}
function mBC(t) {
  const e = HUi(36),
    {
      row: n,
      ms: i,
      glass: r
    } = t;
  if (r) {
    let p;
    e[0] !== n.label ? (p = PS("td", {
      className: "glass-oyc9vk glass-1jkygx glass-2lprc glass-1o7kk3e glass-dpxx8g glass-16dsc37 glass-so031l glass-1q0q8m5 glass-eaf4i8 glass-j0a0fe glass-13faqbe glass-1ja60sm glass-198joy4 glass-18ygewo glass-1s688f",
      children: n.label
    }), e[0] = n.label, e[1] = p) : p = e[1];
    let f;
    e[2] !== i ? (f = Jtn(i), e[2] = i, e[3] = f) : f = e[3];
    let g;
    e[4] !== f ? (g = PS("td", {
      className: "glass-oyc9vk glass-2lprc glass-1o7kk3e glass-dpxx8g glass-16dsc37 glass-so031l glass-1q0q8m5 glass-10cfkro glass-mpsg8l glass-ss6m8b glass-uxw1ft glass-198joy4 glass-18ygewo glass-1s688f",
      children: f
    }), e[4] = f, e[5] = g) : g = e[5];
    let _;
    e[6] !== n.from ? (_ = PS("div", {
      className: "glass-eaf4i8 glass-j0a0fe glass-13faqbe",
      children: n.from
    }), e[6] = n.from, e[7] = _) : _ = e[7];
    let b;
    e[8] === Symbol.for("react.memo_cache_sentinel") ? (b = PS("div", {
      "aria-hidden": "true",
      className: "glass-o5v014 glass-wq05k6 glass-87ps6o glass-1e7ydrk",
      children: "\u2192"
    }), e[8] = b) : b = e[8];
    let y;
    e[9] !== n.to ? (y = PS("div", {
      className: "glass-eaf4i8 glass-j0a0fe glass-13faqbe",
      children: n.to
    }), e[9] = n.to, e[10] = y) : y = e[10];
    let S;
    e[11] !== _ || e[12] !== y ? (S = PS("td", {
      className: "glass-oyc9vk glass-1jkygx glass-2lprc glass-dpxx8g glass-16dsc37 glass-so031l glass-1q0q8m5 glass-mpsg8l glass-y5h43f glass-1ja60sm glass-euugli glass-eaf4i8 glass-j0a0fe glass-13faqbe glass-193t4r6 glass-1heor9g glass-18ygewo glass-1s688f",
      children: aq("div", {
        className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-euugli",
        children: [_, b, y]
      })
    }), e[11] = _, e[12] = y, e[13] = S) : S = e[13];
    let k;
    return e[14] !== p || e[15] !== g || e[16] !== S ? (k = aq("tr", {
      className: "glass-162gavy",
      children: [p, g, S]
    }), e[14] = p, e[15] = g, e[16] = S, e[17] = k) : k = e[17], k;
  }
  let s;
  e[18] !== n.label ? (s = PS("td", {
    className: "glass-oyc9vk glass-1jkygx glass-2lprc glass-1o7kk3e glass-dpxx8g glass-16dsc37 glass-so031l glass-1q0q8m5 glass-1jfuf7k glass-eaf4i8 glass-j0a0fe glass-13faqbe glass-1ja60sm glass-198joy4",
    children: n.label
  }), e[18] = n.label, e[19] = s) : s = e[19];
  let o;
  e[20] !== i ? (o = Jtn(i), e[20] = i, e[21] = o) : o = e[21];
  let a;
  e[22] !== o ? (a = PS("td", {
    className: "glass-oyc9vk glass-2lprc glass-1o7kk3e glass-dpxx8g glass-16dsc37 glass-so031l glass-1q0q8m5 glass-1jfuf7k glass-10cfkro glass-mpsg8l glass-ss6m8b glass-uxw1ft glass-198joy4",
    children: o
  }), e[22] = o, e[23] = a) : a = e[23];
  let l;
  e[24] !== n.from ? (l = PS("div", {
    className: "glass-eaf4i8 glass-j0a0fe glass-13faqbe",
    children: n.from
  }), e[24] = n.from, e[25] = l) : l = e[25];
  let c;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (c = PS("div", {
    "aria-hidden": "true",
    className: "glass-o5v014 glass-wq05k6 glass-87ps6o glass-1e7ydrk",
    children: "\u2192"
  }), e[26] = c) : c = e[26];
  let u;
  e[27] !== n.to ? (u = PS("div", {
    className: "glass-eaf4i8 glass-j0a0fe glass-13faqbe",
    children: n.to
  }), e[27] = n.to, e[28] = u) : u = e[28];
  let d;
  e[29] !== l || e[30] !== u ? (d = PS("td", {
    className: "glass-oyc9vk glass-1jkygx glass-2lprc glass-dpxx8g glass-16dsc37 glass-so031l glass-1q0q8m5 glass-1jfuf7k glass-mpsg8l glass-y5h43f glass-1ja60sm glass-19aaqeu glass-euugli glass-eaf4i8 glass-j0a0fe glass-13faqbe glass-193t4r6",
    children: aq("div", {
      className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-euugli",
      children: [l, c, u]
    })
  }), e[29] = l, e[30] = u, e[31] = d) : d = e[31];
  let h;
  return e[32] !== s || e[33] !== a || e[34] !== d ? (h = aq("tr", {
    children: [s, a, d]
  }), e[32] = s, e[33] = a, e[34] = d, e[35] = h) : h = e[35], h;
}
function qp_(t) {
  const e = HUi(19),
    {
      times: n,
      rows: i
    } = t;
  let r, s, o, a, l, c;
  if (e[0] !== i || e[1] !== n) {
    c = Symbol.for("react.early_return_sentinel");
    e: {
      const h = [];
      for (const p of i) {
        const f = V4n(n, p.from, p.to);
        f !== void 0 && h.push({
          row: p,
          ms: f
        });
      }
      if (h.length === 0) {
        let p;
        e[8] === Symbol.for("react.memo_cache_sentinel") ? (p = PS(Jt, {
          as: "p",
          color: "secondary",
          size: "sm",
          children: "No intervals for this section."
        }), e[8] = p) : p = e[8], c = p;
        break e;
      }
      a = "glass-145sy1 glass-1e1y6u3 glass-b3r6kr glass-5pb957 glass-1op6l6i glass-1mmyrcj glass-1vd3t3d", r = "glass-h8yej3 glass-1mwwwfo glass-f1vpex glass-1wm8ruf glass-140o2bo", e[9] === Symbol.for("react.memo_cache_sentinel") ? (s = aq("colgroup", {
        children: [PS("col", {
          className: "glass-1nxa2st"
        }), PS("col", {
          className: "glass-uy85t"
        }), PS("col", {})]
      }), o = PS("thead", {
        children: aq("tr", {
          children: [PS("th", {
            className: "glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-dpxx8g glass-3ajldb glass-so031l glass-1q0q8m5 glass-1jfuf7k glass-4b2ntj glass-k50ysn glass-uxw1ft glass-198joy4",
            scope: "col",
            children: "Interval"
          }), PS("th", {
            className: "glass-13ly8rp glass-1xlntvz glass-1o7kk3e glass-dpxx8g glass-3ajldb glass-so031l glass-1q0q8m5 glass-1jfuf7k glass-4b2ntj glass-k50ysn glass-uxw1ft glass-10cfkro glass-198joy4",
            scope: "col",
            children: "Duration"
          }), PS("th", {
            className: "glass-13ly8rp glass-1jkygx glass-1xlntvz glass-dpxx8g glass-3ajldb glass-so031l glass-1q0q8m5 glass-1jfuf7k glass-4b2ntj glass-k50ysn glass-uxw1ft glass-193t4r6",
            scope: "col",
            children: "Marks"
          })]
        })
      }), e[9] = s, e[10] = o) : (s = e[9], o = e[10]), l = PS("tbody", {
        children: h.map(fBC)
      });
    }
    e[0] = i, e[1] = n, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c;
  } else r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7];
  if (c !== Symbol.for("react.early_return_sentinel")) return c;
  let u;
  e[11] !== r || e[12] !== s || e[13] !== o || e[14] !== l ? (u = aq("table", {
    className: r,
    children: [s, o, l]
  }), e[11] = r, e[12] = s, e[13] = o, e[14] = l, e[15] = u) : u = e[15];
  let d;
  return e[16] !== a || e[17] !== u ? (d = PS("div", {
    className: a,
    children: u
  }), e[16] = a, e[17] = u, e[18] = d) : d = e[18], d;
}
function fBC(t) {
  const {
    row: e,
    ms: n
  } = t;
  return PS(mBC, {
    glass: pBC(e),
    ms: n,
    row: e
  }, e.label);
}
function gBC(t) {
  const e = HUi(22),
    {
      row: n
    } = t;
  if (n.name.startsWith("glass/")) {
    let c;
    e[0] !== n.name ? (c = yyc(n.name), e[0] = n.name, e[1] = c) : c = e[1];
    let u;
    e[2] !== c ? (u = PS("td", {
      className: "glass-oyc9vk glass-1jkygx glass-2lprc glass-1o7kk3e glass-dpxx8g glass-16dsc37 glass-so031l glass-1q0q8m5 glass-mpsg8l glass-y5h43f glass-1ja60sm glass-eaf4i8 glass-j0a0fe glass-13faqbe glass-198joy4 glass-18ygewo glass-1s688f",
      children: c
    }), e[2] = c, e[3] = u) : u = e[3];
    let d;
    e[4] !== n.at ? (d = Jtn(n.at), e[4] = n.at, e[5] = d) : d = e[5];
    let h;
    e[6] !== d ? (h = PS("td", {
      className: "glass-oyc9vk glass-2lprc glass-dpxx8g glass-16dsc37 glass-so031l glass-1q0q8m5 glass-10cfkro glass-mpsg8l glass-ss6m8b glass-uxw1ft glass-193t4r6 glass-18ygewo glass-1s688f",
      children: d
    }), e[6] = d, e[7] = h) : h = e[7];
    let p;
    return e[8] !== u || e[9] !== h ? (p = aq("tr", {
      className: "glass-162gavy",
      children: [u, h]
    }), e[8] = u, e[9] = h, e[10] = p) : p = e[10], p;
  }
  let r;
  e[11] !== n.name ? (r = yyc(n.name), e[11] = n.name, e[12] = r) : r = e[12];
  let s;
  e[13] !== r ? (s = PS("td", {
    className: "glass-oyc9vk glass-1jkygx glass-2lprc glass-1o7kk3e glass-dpxx8g glass-16dsc37 glass-so031l glass-1q0q8m5 glass-1jfuf7k glass-mpsg8l glass-y5h43f glass-1ja60sm glass-eaf4i8 glass-j0a0fe glass-13faqbe glass-198joy4",
    children: r
  }), e[13] = r, e[14] = s) : s = e[14];
  let o;
  e[15] !== n.at ? (o = Jtn(n.at), e[15] = n.at, e[16] = o) : o = e[16];
  let a;
  e[17] !== o ? (a = PS("td", {
    className: "glass-oyc9vk glass-2lprc glass-dpxx8g glass-16dsc37 glass-so031l glass-1q0q8m5 glass-1jfuf7k glass-10cfkro glass-mpsg8l glass-ss6m8b glass-uxw1ft glass-193t4r6",
    children: o
  }), e[17] = o, e[18] = a) : a = e[18];
  let l;
  return e[19] !== s || e[20] !== a ? (l = aq("tr", {
    children: [s, a]
  }), e[19] = s, e[20] = a, e[21] = l) : l = e[21], l;
}
function vBC(t) {
  const e = HUi(10),
    {
      markRows: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = PS(Jt, {
    as: "h3",
    className: "glass-dj266r glass-14z9mp glass-at24cr glass-1lziwak glass-1wd3ewq glass-fc7y3v glass-1yxxptd glass-1s688f",
    size: "md",
    weight: "medium",
    children: "Marks timeline"
  }), e[0] = i) : i = e[0];
  let r;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    className: "glass-dj266r glass-14z9mp glass-at24cr glass-1lziwak glass-1l59rab glass-spwq11"
  }, e[1] = r) : r = e[1];
  let s;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = PS("code", {
    className: "glass-mpsg8l glass-1wx7ac5",
    children: Fce
  }), e[2] = s) : s = e[2];
  let o;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (o = aq("div", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli",
    children: [i, aq(Jt, {
      as: "p",
      className: r.className,
      color: "secondary",
      size: "sm",
      children: ["Offset is ms after ", s, ", not step cost. Highlighted rows are ", PS("code", {
        className: "glass-mpsg8l glass-1wx7ac5",
        children: "glass/*"
      }), ". Gaps are not exclusive idle time."]
    })]
  }), e[3] = o) : o = e[3];
  let a, l;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = aq("colgroup", {
    children: [PS("col", {}), PS("col", {
      className: "glass-uy85t"
    })]
  }), l = PS("thead", {
    children: aq("tr", {
      children: [PS("th", {
        className: "glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-dpxx8g glass-3ajldb glass-so031l glass-1q0q8m5 glass-1jfuf7k glass-4b2ntj glass-k50ysn glass-uxw1ft glass-198joy4",
        scope: "col",
        children: "Mark"
      }), PS("th", {
        className: "glass-13ly8rp glass-1xlntvz glass-dpxx8g glass-3ajldb glass-so031l glass-1q0q8m5 glass-1jfuf7k glass-4b2ntj glass-k50ysn glass-uxw1ft glass-10cfkro glass-193t4r6",
        scope: "col",
        title: `Milliseconds after ${Fce} (t=0)`,
        children: "Offset"
      })]
    })
  }), e[4] = a, e[5] = l) : (a = e[4], l = e[5]);
  let c;
  e[6] !== n ? (c = n.map(_BC), e[6] = n, e[7] = c) : c = e[7];
  let u;
  return e[8] !== c ? (u = aq("section", {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-euugli",
    children: [o, PS("div", {
      className: "glass-145sy1 glass-1e1y6u3 glass-b3r6kr glass-5pb957 glass-1op6l6i glass-1mmyrcj glass-1vd3t3d",
      children: aq("table", {
        className: "glass-h8yej3 glass-1mwwwfo glass-f1vpex glass-1wm8ruf glass-140o2bo",
        children: [a, l, PS("tbody", {
          children: c
        })]
      })
    })]
  }), e[8] = c, e[9] = u) : u = e[9], u;
}
function _BC(t) {
  return PS(gBC, {
    row: t
  }, t.name);
}
function bBC(t) {
  const e = HUi(27),
    {
      open: n,
      onClose: i
    } = t,
    r = Qe(Sb),
    [s, o] = sBC(!1),
    a = rBC(void 0);
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = aBC(), e[0] = l) : l = e[0];
  const c = l;
  let u;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = uBC(c), e[1] = u) : u = e[1];
  const d = u;
  let h;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (h = hBC(c), e[2] = h) : h = e[2];
  const p = h;
  let f, g;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (f = () => () => {
    a.current !== void 0 && window.clearTimeout(a.current);
  }, g = [], e[3] = f, e[4] = g) : (f = e[3], g = e[4]), iBC(f, g);
  let _;
  e[5] !== i ? (_ = j => {
    j || (o(!1), i());
  }, e[5] = i, e[6] = _) : _ = e[6];
  const b = _;
  let y;
  e[7] !== r ? (y = async () => {
    await r.writeText(dBC(c, d)), o(!0), a.current !== void 0 && window.clearTimeout(a.current), a.current = window.setTimeout(() => {
      a.current = void 0, o(!1);
    }, 1500);
  }, e[7] = r, e[8] = y) : y = e[8];
  const S = y;
  let k;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (k = PS(xr.Header, {
    description: p,
    title: "Glass Startup Performance",
    children: PS(xr.Close, {})
  }), e[9] = k) : k = e[9];
  let w;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (w = PS(Jt, {
    as: "h3",
    className: "glass-dj266r glass-14z9mp glass-at24cr glass-1lziwak glass-1wd3ewq glass-fc7y3v glass-1yxxptd glass-1s688f",
    size: "md",
    weight: "medium",
    children: "Workbench"
  }), e[10] = w) : w = e[10];
  let T;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (T = aq("section", {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-euugli",
    children: [aq("div", {
      className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli",
      children: [w, PS(Jt, {
        as: "p",
        className: "glass-dj266r glass-14z9mp glass-at24cr glass-1lziwak glass-1l59rab glass-spwq11",
        color: "secondary",
        size: "sm",
        children: "Spans may nest; do not sum durations (e.g. require + pre-workbench can extend past didPresentShell)."
      })]
    }), PS(qp_, {
      rows: W4s,
      times: c
    })]
  }), e[11] = T) : T = e[11];
  let I;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (I = PS(xr.Content, {
    children: PS(Uf, {
      direction: "vertical",
      maxHeight: 520,
      children: aq("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1m87ff3 glass-euugli glass-h8yej3 glass-g31tg3 glass-1xlntvz",
        children: [T, aq("section", {
          className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-euugli",
          children: [PS("div", {
            className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli",
            children: PS(Jt, {
              as: "h3",
              className: "glass-dj266r glass-14z9mp glass-at24cr glass-1lziwak glass-1wd3ewq glass-fc7y3v glass-1yxxptd glass-1s688f",
              size: "md",
              weight: "medium",
              children: "Glass present"
            })
          }), PS(qp_, {
            rows: G4s,
            times: c
          })]
        }), d.length > 0 ? PS(vBC, {
          markRows: d
        }) : null]
      })
    })
  }), e[12] = I) : I = e[12];
  let A;
  e[13] !== S ? (A = () => void S(), e[13] = S, e[14] = A) : A = e[14];
  const P = s ? "Copied" : "Copy report";
  let M;
  e[15] !== A || e[16] !== P ? (M = PS(Fn, {
    onClick: A,
    size: "md",
    variant: "secondary",
    children: P
  }), e[15] = A, e[16] = P, e[17] = M) : M = e[17];
  let N;
  e[18] !== i ? (N = PS(Fn, {
    onClick: i,
    size: "md",
    variant: "primary",
    children: "Close"
  }), e[18] = i, e[19] = N) : N = e[19];
  let O;
  e[20] !== M || e[21] !== N ? (O = PS(xr.Footer, {
    children: aq("div", {
      className: "glass-78zum5 glass-h8yej3 glass-13a6bvl glass-6s0dn4 glass-1oot3zn",
      children: [M, N]
    })
  }), e[20] = M, e[21] = N, e[22] = O) : O = e[22];
  let U;
  return e[23] !== b || e[24] !== n || e[25] !== O ? (U = aq(xr, {
    "aria-label": "Glass startup performance",
    onOpenChange: b,
    open: n,
    size: "xxl",
    children: [k, I, O]
  }), e[23] = b, e[24] = n, e[25] = O, e[26] = U) : U = e[26], U;
}
var Fce,
  $4s,
  H4s,
  zp_,
  W4s,
  G4s,
  Vp_,
  yBC = L({
    "glass-startup-performance-dialog.react.js"() {
      "use strict";

      E(), Rt(), uP(), S9e(), Yn(), S1(), Fce = "code/willLoadWorkbenchMain", $4s = "code/didLoadWorkbenchMain", H4s = "glass/didCommitShell", zp_ = /^code\/(will|did)CreateWorkbenchContributions\/(\d+)$/, W4s = [{
        label: "import(workbench main) / require",
        from: Fce,
        to: $4s
      }, {
        label: "wait for window config",
        from: "code/willWaitForWindowConfig",
        to: "code/didWaitForWindowConfig"
      }, {
        label: "pre-workbench services",
        from: $4s,
        to: "code/willStartWorkbench"
      }, {
        label: "init storage",
        from: "code/willInitStorage",
        to: "code/didInitStorage"
      }, {
        label: "init workspace service",
        from: "code/willInitWorkspaceService",
        to: "code/didInitWorkspaceService"
      }, {
        label: "overall workbench load",
        from: "code/willStartWorkbench",
        to: "code/didStartWorkbench"
      }, {
        label: "contributions (Starting)",
        from: "code/willCreateWorkbenchContributions/1",
        to: "code/didCreateWorkbenchContributions/1"
      }, {
        label: "contributions (Ready)",
        from: "code/willCreateWorkbenchContributions/2",
        to: "code/didCreateWorkbenchContributions/2"
      }, {
        label: "lifecycle Starting \u2192 Ready",
        from: "code/willStartWorkbench",
        to: "code/LifecyclePhase/Ready"
      }, {
        label: "lifecycle Ready \u2192 Restored",
        from: "code/LifecyclePhase/Ready",
        to: "code/LifecyclePhase/Restored"
      }], G4s = [{
        label: "Workbench main \u2192 present",
        from: Fce,
        to: sye
      }, {
        label: "React root \u2192 present",
        from: VMn,
        to: sye
      }, {
        label: "Commit \u2192 present",
        from: H4s,
        to: sye
      }, {
        label: "Present \u2192 usable",
        from: sye,
        to: y9e
      }, {
        label: "Workbench main \u2192 usable",
        from: Fce,
        to: y9e
      }, {
        label: "Workbench main \u2192 commit",
        from: Fce,
        to: H4s
      }, {
        label: "Workbench main \u2192 React root",
        from: Fce,
        to: VMn
      }], Vp_ = new Set([...W4s, ...G4s].flatMap(t => [t.from, t.to]));
    }
  });
import { startTransition as q4s, useCallback as Kp_, useEffect as SBC, useEffectEvent as kBC, useRef as Syc, useState as K4n } from "./react-runtime/react/esm-index-production.js";
function WUi() {
  return XZy(Y4n) ? Y4n : void 0;
}
function wBC() {
  const t = ["wal", "sqliteFree"];
  for (const e of C1r) Xvd(e) && t.push(e);
  return t.push(...w1r, "sqliteOverhead"), t;
}
function CBC(t) {
  const e = Qe(Vu),
    [n, i] = K4n(() => WUi()?.breakdown ?? k1r()),
    [r, s] = K4n(!1),
    [o, a] = K4n(() => WUi() !== void 0),
    [l, c] = K4n(() => WUi() !== void 0),
    [u, d] = K4n(void 0),
    [h, p] = K4n(() => new Set(WUi()?.resolvedIds ?? [])),
    f = Syc(0),
    g = Syc(void 0),
    _ = Syc(!1),
    b = Kp_(() => {
      g.current !== void 0 && (clearTimeout(g.current), g.current = void 0);
    }, []),
    y = Kp_(() => {
      e.cancelStorageSizeBreakdown(qo.APPLICATION).catch(() => {});
    }, [e]),
    S = async w => {
      b();
      const T = ++f.current,
        I = w?.bypassCache === !0;
      I && (Y4n = void 0);
      const A = I ? void 0 : WUi();
      d(void 0);
      let P = !1;
      const M = () => T === f.current;
      A ? (i(A.breakdown), p(new Set(A.resolvedIds)), c(!0), a(!0)) : (s(!0), a(!1), Y4n || (c(!1), p(new Set())));
      try {
        if (!A) {
          try {
            await e.cancelStorageSizeBreakdown(qo.APPLICATION);
          } catch (z) {
            if (!TBC(z)) throw z;
          }
          if (!M()) return;
        }
        const N = await e.getStorageSizeBreakdown(qo.APPLICATION, {
          phase: "overview"
        });
        if (!M()) return;
        if (!N) {
          i(k1r()), p(new Set()), c(!1), a(!1), d("This database cannot report a size breakdown (browser IndexedDB).");
          return;
        }
        if (A) {
          const z = Qvd(D3o(A.breakdown, N)),
            K = [...A.resolvedIds];
          q4s(() => {
            i(z), p(new Set(K)), c(!0), a(!0);
          }), Y4n = {
            at: Date.now(),
            breakdown: z,
            resolvedIds: K
          };
          return;
        }
        let O = N,
          U = Promise.resolve();
        const j = (z, K) => (U = U.then(() => {
          M() && (O = D3o(O, z), q4s(() => {
            i(O), p(G => {
              const Y = new Set(G);
              return Xvd(K) && Y.add(K), Y;
            });
          }));
        }), U);
        q4s(() => {
          i(O), c(!0), p(() => new Set(["wal", "sqliteFree"]));
        });
        const $ = Promise.all(C1r.map(async z => {
          const K = await e.getStorageSizeBreakdown(qo.APPLICATION, {
            phase: z
          });
          !M() || !K || (await j(K, z));
        }));
        $.catch(() => {});
        for (const z of w1r) {
          if (!M()) return;
          const K = await e.getStorageSizeBreakdown(qo.APPLICATION, {
            phase: z
          });
          !M() || !K || (await j(K, z));
        }
        if (await $, await U, !M()) return;
        const H = Qvd(O),
          W = wBC();
        q4s(() => {
          i(H), p(new Set(W)), a(!0);
        }), Y4n = {
          at: Date.now(),
          breakdown: H,
          resolvedIds: W
        }, _.current = !1;
      } catch (N) {
        if (!M()) return;
        if (Ra(N) && !_.current) {
          _.current = !0, P = !0;
          return;
        }
        d(N instanceof Error ? N.message : String(N)), i(k1r()), p(new Set()), c(!1), a(!1);
      } finally {
        M() && (P ? S(w) : s(!1));
      }
    },
    k = kBC(() => {
      S();
    });
  return SBC(() => {
    if (!t) {
      f.current += 1, b(), y();
      return;
    }
    return k(), () => {
      f.current += 1, b(), g.current = setTimeout(() => {
        g.current = void 0, y();
      }, 0);
    };
  }, [y, b, t]), {
    breakdown: n,
    loading: r,
    complete: o,
    overviewReady: l,
    error: u,
    resolvedIds: h,
    refresh: S
  };
}
function TBC(t) {
  const e = t instanceof Error ? t.message : String(t);
  return /Call not found:/i.test(e);
}
var Y4n,
  EBC = L({
    "use-storage-size-breakdown.react.js"() {
      "use strict";

      E(), bi(), Smn(), Yn(), fu();
    }
  }),
  Yp_ = {};
fa(Yp_, {
  GlassStorageDialog: () => xBC
});
import { c as IBC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as Xp_, useState as Qp_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as kT, jsxs as Bce } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Zp_(t) {
  const e = t.key;
  return e === nti ? T7.barOther : kyc[e];
}
function Jp_(t) {
  const e = t.key;
  return e === nti ? "Other" : w9t[e].label;
}
function em_(t) {
  return ZZy(t) ? kT(to, {
    subtitle: t.categories.map(e => `${w9t[e.id].label} \xB7 ${Nke(e.bytes)}`).join(`
`),
    title: `Other \xB7 ${Nke(t.bytes)}`
  }) : kT(to, {
    title: `${Jp_(t)} \xB7 ${Nke(t.bytes)}`
  });
}