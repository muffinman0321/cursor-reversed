function TBi(e) {
  const t = Srv(8),
    {
      src: n,
      fallback: i,
      size: r
    } = e,
    s = r === void 0 ? Yau : r,
    [o, a] = krv(null);
  if (!(n !== void 0 && n !== "" && o !== n)) return i;
  let l, u;
  t[0] !== n ? (l = () => a(n), u = p => {
    $3i({
      src: n,
      naturalWidth: p.currentTarget.naturalWidth,
      naturalHeight: p.currentTarget.naturalHeight
    }) && a(n);
  }, t[0] = n, t[1] = l, t[2] = u) : (l = t[1], u = t[2]);
  let h;
  return t[3] !== s || t[4] !== n || t[5] !== l || t[6] !== u ? (h = yrv("img", {
    src: n,
    alt: "",
    draggable: !1,
    width: s,
    height: s,
    className: "ui-19kjcj4 ui-1lliihq ui-2lah0s ui-12gg3l5",
    onError: l,
    onLoad: u
  }), t[3] = s, t[4] = n, t[5] = l, t[6] = u, t[7] = h) : h = t[7], h;
}
var Jau = W({
  "TrayBrandIcon.js"() {
    "use strict";

    I(), H3i(), CBi();
  }
});
import { jsx as BFs, jsxs as wrv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Crv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function UFs(e) {
  const t = Crv(16),
    {
      src: n,
      statusDot: i,
      title: r,
      rootStyle: s
    } = e;
  let o, a, c;
  t[0] !== s ? (o = Pn(ecu.root, s), a = "true", c = ri("ui-prompt-input-mcp-mention-icon", o.className), t[0] = s, t[1] = o, t[2] = a, t[3] = c) : (o = t[1], a = t[2], c = t[3]);
  let l;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (l = BFs(ki, {
    name: "logo-mcp",
    size: "sm"
  }), t[4] = l) : l = t[4];
  let u;
  t[5] !== n ? (u = BFs(TBi, {
    fallback: l,
    src: n
  }), t[5] = n, t[6] = u) : u = t[6];
  let h;
  t[7] !== i ? (h = i ? BFs("span", {
    ...{
      0: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm"
      },
      4: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-16kho9k"
      },
      2: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-4bbodi"
      },
      6: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-4bbodi"
      },
      1: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-xa9ouo"
      },
      5: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-xa9ouo"
      },
      3: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-xa9ouo"
      },
      7: {
        className: "ui-10l6tqk ui-1bkpikb ui-1t1qrwb ui-1v4s8kt ui-ols6we ui-9f619 ui-1i4c3av ui-vndefy ui-1y0btm7 ui-vrsg4d ui-1vjfegm ui-xa9ouo"
      }
    }[(i === "error") << 2 | (i === "warning") << 1 | (i === "neutral") << 0]
  }) : null, t[7] = i, t[8] = h) : h = t[8];
  let p;
  return t[9] !== o.style || t[10] !== a || t[11] !== c || t[12] !== u || t[13] !== h || t[14] !== r ? (p = wrv("span", {
    "aria-hidden": a,
    className: c,
    style: o.style,
    title: r,
    children: [u, h]
  }), t[9] = o.style, t[10] = a, t[11] = c, t[12] = u, t[13] = h, t[14] = r, t[15] = p) : p = t[15], p;
}
var ecu,
  tcu = W({
    "MentionChipImageIcon.js"() {
      "use strict";

      I(), Ac(), Tf(), Jau(), ip(), ecu = {
        root: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-1kky2od",
          kZKoxP: "ui-lup9mm",
          kXLuUW: "ui-xymvpz",
          $$css: !0
        }
      };
    }
  }),
  EBi,
  $Fs,
  HFs,
  ncu = W({
    "mention-chip-dom.js"() {
      "use strict";

      I(), EBi = "ui-pill ui-prompt-input-mention-chip", $Fs = {
        "data-variant": "filled",
        "data-color": "blue",
        "data-radius": "base"
      }, HFs = "promptInputMentionChipIntendedRemoval";
    }
  });
import { jsx as hJe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as b7t } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Trv(e) {
  const t = b7t(26);
  let n, i, r, s, o, a, c, l;
  t[0] !== e ? ({
    onActivate: r,
    color: i,
    render: c,
    ref: a,
    onClick: s,
    onKeyDown: o,
    ...n
  } = e, l = M => {
    s?.(M), !(!r || M.defaultPrevented) && (M.preventDefault(), M.stopPropagation(), r(M));
  }, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c, t[8] = l) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7], l = t[8]);
  const u = l;
  let h;
  t[9] !== r || t[10] !== o ? (h = M => {
    o?.(M), !(!r || M.defaultPrevented || !rcu(M)) && (M.preventDefault(), M.stopPropagation(), r(M));
  }, t[9] = r, t[10] = o, t[11] = h) : h = t[11];
  const p = h;
  let g;
  t[12] !== i ? (g = Pn(icu, U_e.root, i !== void 0 && scu.tint(i)), t[12] = i, t[13] = g) : g = t[13];
  const f = g,
    v = r ? "button" : void 0,
    b = r ? 0 : void 0,
    y = `${EBi} ${f.className ?? ""}`,
    w = s || r ? u : void 0,
    E = o || r ? p : void 0;
  let x;
  t[14] !== n || t[15] !== f.style || t[16] !== v || t[17] !== b || t[18] !== y || t[19] !== w || t[20] !== E ? (x = {
    ...$Fs,
    role: v,
    tabIndex: b,
    ...n,
    className: y,
    style: f.style,
    onClick: w,
    onKeyDown: E
  }, t[14] = n, t[15] = f.style, t[16] = v, t[17] = b, t[18] = y, t[19] = w, t[20] = E, t[21] = x) : x = t[21];
  let A;
  return t[22] !== a || t[23] !== c || t[24] !== x ? (A = {
    defaultTagName: "span",
    render: c,
    ref: a,
    props: x
  }, t[22] = a, t[23] = c, t[24] = x, t[25] = A) : A = t[25], i6t(A);
}
function Erv(e) {
  const t = b7t(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Pn(U_e.iconSlot), t[0] = i) : i = t[0];
  let r;
  return t[1] !== n ? (r = hJe("span", {
    "aria-hidden": "true",
    "data-mention-chip-icon": "",
    ...i,
    children: n
  }), t[1] = n, t[2] = r) : r = t[2], r;
}
function Irv(e) {
  const t = b7t(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Pn(U_e.label), t[0] = i) : i = t[0];
  let r;
  return t[1] !== n ? (r = hJe("span", {
    ...i,
    children: n
  }), t[1] = n, t[2] = r) : r = t[2], r;
}
function xrv(e) {
  const t = b7t(3),
    {
      children: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Pn(U_e.lineRange), t[0] = i) : i = t[0];
  let r;
  return t[1] !== n ? (r = hJe("span", {
    "data-mention-chip-detail": "",
    ...i,
    children: n
  }), t[1] = n, t[2] = r) : r = t[2], r;
}
function Arv(e) {
  const t = b7t(5),
    {
      status: n
    } = e;
  let i;
  t[0] !== n ? (i = Pn(U_e.statusDot, n === "error" && U_e.statusDotError, n === "warning" && U_e.statusDotWarning, n === "neutral" && U_e.statusDotNeutral), t[0] = n, t[1] = i) : i = t[1];
  let r;
  return t[2] !== n || t[3] !== i ? (r = hJe("span", {
    "aria-hidden": "true",
    "data-mention-chip-status-dot": n,
    ...i
  }), t[2] = n, t[3] = i, t[4] = r) : r = t[4], r;
}
function Rrv(e) {
  const t = b7t(8),
    {
      icon: n,
      color: i
    } = e,
    r = iQe();
  switch (n.kind) {
    case "cursor":
      {
        let s;
        return t[0] !== i || t[1] !== n.name ? (s = hJe(ki, {
          name: n.name,
          color: i,
          size: kBi
        }), t[0] = i, t[1] = n.name, t[2] = s) : s = t[2], s;
      }
    case "image":
      {
        let s;
        return t[3] !== n.src ? (s = hJe(UFs, {
          src: n.src,
          rootStyle: U_e.imageGlyph
        }), t[3] = n.src, t[4] = s) : s = t[4], s;
      }
    case "seti":
      {
        let s;
        return t[5] !== r || t[6] !== n.fileName ? (s = r === "seti" ? hJe(GDe, {
          name: n.fileName,
          size: 18,
          rootStyle: U_e.setiGlyph
        }) : hJe(GDe, {
          name: n.fileName,
          size: kBi
        }), t[5] = r, t[6] = n.fileName, t[7] = s) : s = t[7], s;
      }
    default:
      return n;
  }
}
var icu,
  rcu,
  scu,
  Nde,
  ocu = W({
    "MentionChip.js"() {
      "use strict";

      I(), Ac(), fAn(), tcu(), ncu(), CBi(), r6t(), wUt(), AUt(), ip(), icu = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, rcu = e => e.key === "Enter" || e.key === " ", scu = {
        tint: e => [{
          kMwMTN: e != null ? "ui-14rh7hd" : e,
          $$css: !0
        }, {
          "--x-color": e ?? void 0
        }]
      }, Nde = {
        Root: Trv,
        Icon: Erv,
        Glyph: Rrv,
        Label: Irv,
        Detail: xrv,
        Status: Arv
      };
    }
  });
import { jsx as acu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Mrv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Drv(e) {
  return e.tooltipContent && e.tooltipContent.kind === "quote" ? acu("span", {
    ...Pn(U_e.quoteTooltip),
    children: e.tooltipContent.text
  }) : e.tooltipText;
}
function ccu(e) {
  const t = Mrv(6),
    {
      chip: n,
      children: i
    } = e;
  if (!n.tooltipContent) return i;
  const r = n.tooltipText;
  let s;
  t[0] !== n ? (s = Drv(n), t[0] = n, t[1] = s) : s = t[1];
  let o;
  return t[2] !== i || t[3] !== n.tooltipText || t[4] !== s ? (o = acu(Zh, {
    "aria-label": r,
    content: s,
    offset: 6,
    placement: "top",
    children: i
  }), t[2] = i, t[3] = n.tooltipText, t[4] = s, t[5] = o) : o = t[5], o;
}
var lcu = W({
  "MentionChipTooltip.js"() {
    "use strict";

    I(), Ac(), fAn(), C2();
  }
});
function u8(e) {
  if (Object.prototype.toString.call(e) !== "[object Object]") return;
  const t = Object.getPrototypeOf(e);
  if (!(t !== Object.prototype && t !== null)) return e;
}
function aUe(e) {
  return typeof e == "string" && e.length > 0 ? e : void 0;
}
function WFs(e) {
  const t = u8(e),
    n = aUe(t?.name);
  if (n === void 0 || !M6e(n)) return;
  const i = aUe(t?.color),
    r = i !== void 0 && mcu.has(i) ? i : void 0;
  return r === void 0 ? {
    name: n
  } : {
    name: n,
    color: r
  };
}
function vAn(e) {
  const t = u8(e);
  return t ? typeof t.scheme == "string" && typeof t.path == "string" : !1;
}
function Prv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "fileSelection" && vAn(t.uri);
}
function Lrv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "folderSelection" && typeof t.relativePath == "string";
}
function Nrv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "docSelection" && typeof t.docId == "string" && typeof t.name == "string" && (t.url === void 0 || typeof t.url == "string");
}
function Orv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "cursorRule" && typeof t.filename == "string";
}
function Frv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "terminalFile" && vAn(t.uri) && typeof t.text == "string";
}
function Brv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "codeSelection" && (vAn(t.uri) || u8(t.uri) !== void 0);
}
function Urv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "browserConnection" && typeof t.mode == "string";
}
function $rv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "browserSelection" && typeof t.browserId == "string" && typeof t.url == "string";
}
function Hrv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "gitPRDiffSelection" && typeof t.prUrl == "string" && typeof t.filePath == "string" && typeof t.startLine == "number" && Number.isFinite(t.startLine) && typeof t.endLine == "number" && Number.isFinite(t.endLine) && typeof t.diffContent == "string";
}
function Wrv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "chatSelection" && typeof t.agentId == "string" && typeof t.selectedText == "string";
}
function Grv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "pastChatSelection" && typeof t.agentId == "string" && typeof t.name == "string" && (t.isSideChat === void 0 || t.isSideChat === !0) && (t.transcriptUri === void 0 || vAn(t.transcriptUri));
}
function jrv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "branch" && typeof t.commandFilename == "string" && typeof t.content == "string";
}
function Vrv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "mcpSelection";
}
function qrv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "canvasSelection" && typeof t.referenceId == "string" && t.referenceId.length > 0;
}
function zrv(e) {
  const t = u8(e);
  return t !== void 0 && t.case === "uiElement" && typeof t.element == "string" && typeof t.xpath == "string" && typeof t.textContent == "string" && typeof t.extra == "string";
}
function GFs(e) {
  const t = u8(e);
  if (!t) return {};
  const n = aUe(t.mentionTypeRaw),
    i = aUe(t.mentionType),
    r = n ?? (i && !pSt(i) ? i : void 0);
  return {
    uuid: aUe(t.uuid),
    label: aUe(t.label),
    rawText: aUe(t.rawText),
    plainText: aUe(t.plainText),
    secondaryText: aUe(t.secondaryText),
    mentionType: pSt(t.mentionType),
    mentionTypeRaw: r,
    chipIcon: WFs(t.chipIcon),
    payload: y7t(t.payload)
  };
}
function jFs(e) {
  const t = GFs(e);
  if (!t.uuid) return;
  const n = t.mentionTypeRaw?.toLowerCase(),
    i = t.mentionType ?? (n && IBi.has(n) ? n : "file");
  return {
    uuid: t.uuid,
    type: i,
    label: t.label ?? t.rawText ?? t.uuid,
    rawText: t.rawText,
    ...(t.plainText !== void 0 ? {
      plainText: t.plainText
    } : {}),
    ...(t.chipIcon !== void 0 ? {
      chipIcon: t.chipIcon
    } : {}),
    secondaryText: t.secondaryText,
    payload: t.payload
  };
}
function Krv(e) {
  return IBi.has(e);
}
function ucu(e) {
  const t = pSt(e.mentionType);
  if (t !== void 0) return t;
  const n = (e.mentionTypeRaw ?? e.mentionType ?? "").trim().toLowerCase();
  return n.length > 0 && IBi.has(n) ? n : "file";
}
function pSt(e) {
  if (typeof e == "string") return dcu.has(e) ? e : void 0;
}
function y7t(e) {
  const t = u8(e);
  if (!t) return;
  const n = t.case;
  if (typeof n != "string" || !pcu.has(n)) return;
  const i = n;
  switch (i) {
    case "fileSelection":
      return Prv(e) ? e : void 0;
    case "folderSelection":
      return Lrv(e) ? e : void 0;
    case "docSelection":
      return Nrv(e) ? e : void 0;
    case "cursorRule":
      return Orv(e) ? e : void 0;
    case "terminalFile":
      return Frv(e) ? e : void 0;
    case "codeSelection":
      return Brv(e) ? e : void 0;
    case "browserConnection":
      return Urv(e) ? e : void 0;
    case "browserSelection":
      return $rv(e) ? e : void 0;
    case "gitPRDiffSelection":
      return Hrv(e) ? e : void 0;
    case "chatSelection":
      return Wrv(e) ? e : void 0;
    case "pastChatSelection":
      return Grv(e) ? e : void 0;
    case "uiElement":
      return zrv(e) ? e : void 0;
    case "branch":
      return jrv(e) ? e : void 0;
    case "mcpSelection":
      return Vrv(e) ? e : void 0;
    case "canvasSelection":
      return qrv(e) ? e : void 0;
    default:
      return i;
  }
}
var IBi,
  dcu,
  hcu,
  pcu,
  mcu,
  pJe = W({
    "mention-chip-utils.js"() {
      "use strict";

      I(), lDe(), IBi = new Set(["subagent", "mode", "skill", "command", "action", "reference"]), dcu = new Set(Object.keys({
        file: !0,
        code: !0,
        chat: !0,
        folder: !0,
        doc: !0,
        cursorRule: !0,
        browser: !0,
        terminal: !0,
        branch: !0,
        mcp: !0,
        canvas: !0,
        clipboard: !0
      })), hcu = ["fileSelection", "folderSelection", "docSelection", "cursorRule", "terminalFile", "codeSelection", "browserConnection", "browserSelection", "gitPRDiffSelection", "chatSelection", "pastChatSelection", "uiElement", "branch", "mcpSelection", "canvasSelection"], pcu = new Set(hcu), mcu = new Set(["primary", "secondary", "tertiary", "quaternary", "git-added", "git-modified", "git-removed", "git-untracked", "cyan", "blue", "red", "green", "success", "danger", "yellow", "magenta", "orange", "purple", "accent", "brand"]);
    }
  });
function S7t(e) {
  return e !== void 0 && Number.isFinite(e) && e >= 1 ? Math.floor(e) : void 0;
}
function Yrv(e) {
  if (!e) return {
    startLine: 1,
    endLine: 1
  };
  const t = S7t(e.selectionStartLineNumber) ?? S7t(e.startLineNumber) ?? S7t(e.startLine) ?? 1,
    n = S7t(e.positionLineNumber) ?? S7t(e.endLineNumber) ?? S7t(e.endLine) ?? t;
  return {
    startLine: t,
    endLine: Math.max(t, n)
  };
}
function Xrv(e) {
  if (e?.case === "codeSelection") {
    if (vAn(e.uri)) return e.uri;
    if (typeof e.filePath == "string" && e.filePath.length > 0) return {
      scheme: "file",
      path: e.filePath
    };
  }
}
function gcu(e) {
  switch (e.kind) {
    case "openWorkspaceFile":
    case "revealCodeSelection":
    case "openTerminalTranscript":
      return e.uri;
    default:
      return;
  }
}
function fcu(e, t) {
  switch (e) {
    case "folder":
      return {
        kind: "noop"
      };
    case "file":
      return t?.case === "fileSelection" ? {
        kind: "openWorkspaceFile",
        uri: t.uri
      } : {
        kind: "noop"
      };
    case "code":
      {
        const n = Xrv(t);
        if (n && t?.case === "codeSelection") {
          const {
            startLine: i,
            endLine: r
          } = Yrv(t.range);
          return {
            kind: "revealCodeSelection",
            uri: n,
            startLine: i,
            endLine: r
          };
        }
        return {
          kind: "noop"
        };
      }
    case "browser":
      return t?.case === "browserSelection" ? {
        kind: "openBrowserTab",
        url: t.url
      } : {
        kind: "noop"
      };
    case "doc":
      return t?.case === "docSelection" ? {
        kind: "openDoc",
        docId: t.docId,
        name: t.name,
        url: t.url
      } : {
        kind: "noop"
      };
    case "cursorRule":
      return t?.case === "cursorRule" ? {
        kind: "openCursorRuleFile",
        filename: t.filename
      } : {
        kind: "noop"
      };
    case "terminal":
      return t?.case === "terminalFile" ? {
        kind: "openTerminalTranscript",
        uri: t.uri
      } : {
        kind: "noop"
      };
    case "branch":
      return {
        kind: "noop"
      };
    case "chat":
      return {
        kind: "noop"
      };
    case "clipboard":
      return {
        kind: "noop"
      };
    case "mcp":
      return {
        kind: "noop"
      };
    case "canvas":
      return t?.case === "canvasSelection" ? {
        kind: "openCanvas",
        referenceId: t.referenceId
      } : {
        kind: "noop"
      };
    default:
      return e;
  }
}
var vcu = W({
  "mention-chip-action.js"() {
    "use strict";

    I(), pJe();
  }
});
function Zrv(e) {
  const t = zFs.length,
    n = (e % t + t) % t;
  return `var(${zFs[n]})`;
}
function VFs(e) {
  return e.replace(/\s+/gu, " ").trim();
}
function _cu(e, t) {
  const n = VFs(e);
  return n.length <= t ? `"${n}"` : `"${n.slice(0, Math.max(0, t - 3)).trimEnd()}..."`;
}
function Qrv(e) {
  if (xBi.has(e)) return xBi.get(e);
  const t = Jrv(e);
  return xBi.set(e, t), t;
}
function Jrv(e) {
  if (typeof e.extra != "string" || e.extra.length === 0) return;
  let t;
  try {
    t = JSON.parse(e.extra);
  } catch {
    return;
  }
  if (!t || typeof t != "object" || Array.isArray(t)) return;
  const n = t;
  if (typeof n.hueIndex == "number" && Number.isFinite(n.hueIndex)) return Zrv(n.hueIndex);
  if (typeof n.chipColor == "string" && n.chipColor.length > 0) return n.chipColor;
}
function bcu(e) {
  return (e.secondaryText ?? e.rawText ?? e.label ?? e.uuid ?? "").trim();
}
function esv(e) {
  if (e?.case === "mcpSelection") switch (e.status) {
    case "error":
      return "error";
    case "needsAuth":
    case "degraded":
    case "disconnected":
    case "initializing":
      return "warning";
    case "disabled":
      return "neutral";
    default:
      return;
  }
}
function tsv(e, t) {
  if (e === "reference" && t) try {
    const {
      protocol: n
    } = new URL(t);
    if (n === "http:" || n === "https:") return {
      kind: "openBrowserTab",
      url: t
    };
  } catch {}
  return {
    kind: "noop"
  };
}
function nsv(e) {
  const t = y7t(e.payload),
    n = ucu(e);
  if (Krv(n)) {
    const f = e.label ?? e.rawText ?? "",
      v = bcu(e) || f || e.uuid || "",
      b = e.chipIcon;
    return {
      primaryText: f,
      secondaryText: void 0,
      tooltipText: v,
      icon: {
        kind: "cursor",
        name: b?.name ?? mrv(n)
      },
      iconColor: b?.color,
      action: tsv(n, e.rawText)
    };
  }
  const i = n,
    r = e.label ?? e.rawText ?? "",
    s = e.label ?? r.split(/[/\\]/u).pop() ?? r;
  let o = r,
    a,
    c,
    l;
  if (t?.case === "chatSelection") {
    const f = VFs(t.selectedText);
    return o = _cu(t.selectedText, ycu), a = void 0, {
      primaryText: o,
      secondaryText: a,
      tooltipText: f,
      tooltipContent: {
        kind: "quote",
        text: `"${f}"`
      },
      icon: {
        kind: "cursor",
        name: "chat-bubble-ellipsis"
      },
      action: fcu(i, t)
    };
  } else if (i === "code") a = _rv(e.secondaryText, t), o = s;else if (i === "clipboard") {
    const f = VFs(e.plainText ?? "");
    f.length > 0 && (l = {
      kind: "quote",
      text: _cu(f, Scu)
    });
  } else i === "mcp" && (c = esv(t));
  const {
      icon: u
    } = brv({
      mentionType: i,
      menuKindRaw: e.mentionTypeRaw,
      primaryText: o,
      rawText: e.rawText,
      uuid: e.uuid,
      payload: t
    }),
    h = fcu(i, t),
    p = i === "mcp" ? o || e.uuid || "" : bcu({
      ...e,
      payload: t
    }) || o || e.uuid || "",
    g = t?.case === "uiElement" ? Qrv(t) : void 0;
  return {
    primaryText: o,
    secondaryText: a,
    tooltipText: p,
    tooltipContent: l,
    icon: u,
    statusDot: c,
    action: h,
    chipColor: g
  };
}
function qFs(e) {
  return {
    uuid: e.id,
    label: e.label,
    rawText: e.rawText,
    secondaryText: e.type === "canvas" ? e.secondaryText : e.secondaryText ?? e.description,
    mentionType: e.type,
    mentionTypeRaw: e.type,
    payload: e.payload
  };
}
var zFs,
  xBi,
  ycu,
  Scu,
  EPe,
  ABi = W({
    "mention-chip-resolve.js"() {
      "use strict";

      I(), vcu(), CBi(), pJe(), zFs = ["--cursor-blue", "--cursor-purple", "--cursor-green", "--cursor-orange", "--cursor-cyan", "--cursor-magenta", "--cursor-red", "--cursor-yellow"], xBi = new WeakMap(), ycu = 36, Scu = 200, EPe = e => nsv(e);
    }
  });
function isv(e) {
  if (typeof e == "string" && kcu.has(e)) return e;
}
function rsv(e) {
  return e === "skill" || e === "command" || e === "subagent";
}
var kcu,
  wcu = W({
    "prompt-input-command-kind.js"() {
      "use strict";

      I(), kcu = new Set(["skill", "subagent", "command", "mode", "action", "mention", "heading", "divider"]);
    }
  });
function Ccu(e, t) {
  return Nvt[e] === Nvt[t];
}
var Tcu = W({
  "IconColorPickerGlyphs.js"() {
    "use strict";

    I(), lDe();
  }
});
import { jsx as ssv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as KFs, useLayoutEffect as Ecu, useEffect as Icu, useMemo as mSt, useRef as xcu, useCallback as RBi, memo as osv, useImperativeHandle as asv, createElement as Acu } from "./react-runtime/react/esm-index-production.js";
function Rcu(e) {
  if (e !== void 0) switch (typeof e) {
    case "number":
      return e;
    case "string":
      {
        if (e.endsWith("px")) return parseFloat(e);
        break;
      }
  }
}
function csv({
  box: e,
  defaultHeight: t,
  defaultWidth: n,
  disabled: i,
  element: r,
  mode: s,
  style: o
}) {
  const {
      styleHeight: a,
      styleWidth: c
    } = mSt(() => ({
      styleHeight: Rcu(o?.height),
      styleWidth: Rcu(o?.width)
    }), [o?.height, o?.width]),
    [l, u] = KFs({
      height: t,
      width: n
    }),
    h = i || s === "only-height" && a !== void 0 || s === "only-width" && c !== void 0 || a !== void 0 && c !== void 0;
  return k7t(() => {
    if (r === null || h) return;
    const p = new ResizeObserver(g => {
      for (const f of g) {
        const {
          contentRect: v,
          target: b
        } = f;
        r === b && u(y => y.height === v.height && y.width === v.width ? y : {
          height: v.height,
          width: v.width
        });
      }
    });
    return p.observe(r, {
      box: e
    }), () => {
      p?.unobserve(r);
    };
  }, [e, h, r, a, c]), mSt(() => ({
    height: a ?? l.height,
    width: c ?? l.width
  }), [l, a, c]);
}
function lsv(e) {
  const t = xcu(() => {
    throw new Error("Cannot call during render.");
  });
  return k7t(() => {
    t.current = e;
  }, [e]), RBi(n => t.current?.(n), [t]);
}
function usv(e = !1) {
  if (gSt === null || e) {
    const t = document.createElement("div"),
      n = t.style;
    n.width = "50px", n.height = "50px", n.overflow = "scroll", n.direction = "rtl";
    const i = document.createElement("div"),
      r = i.style;
    return r.width = "100px", r.height = "100px", t.appendChild(i), document.body.appendChild(t), t.scrollLeft > 0 ? gSt = "positive-descending" : (t.scrollLeft = 1, t.scrollLeft === 0 ? gSt = "negative" : gSt = "positive-ascending"), document.body.removeChild(t), gSt;
  }
  return gSt;
}
function YFs({
  containerElement: e,
  direction: t,
  isRtl: n,
  scrollOffset: i
}) {
  if (t === "horizontal" && n) switch (usv()) {
    case "negative":
      return -i;
    case "positive-descending":
      {
        if (e) {
          const {
            clientWidth: r,
            scrollLeft: s,
            scrollWidth: o
          } = e;
          return o - r - s;
        }
        break;
      }
  }
  return i;
}
function mJe(e, t = "Assertion error") {
  if (!e) throw console.error(t), Error(t);
}
function _An(e, t) {
  if (e === t) return !0;
  if (!!e != !!t || (mJe(e !== void 0), mJe(t !== void 0), Object.keys(e).length !== Object.keys(t).length)) return !1;
  for (const n in e) if (!Object.is(t[n], e[n])) return !1;
  return !0;
}
function Mcu({
  cachedBounds: e,
  itemCount: t,
  itemSize: n
}) {
  if (t === 0) return 0;
  if (typeof n == "number") return t * n;
  {
    const i = e.get(e.size === 0 ? 0 : e.size - 1);
    mJe(i !== void 0, "Unexpected bounds cache miss");
    const r = (i.scrollOffset + i.size) / e.size;
    return t * r;
  }
}
function dsv({
  align: e,
  cachedBounds: t,
  index: n,
  itemCount: i,
  itemSize: r,
  containerScrollOffset: s,
  containerSize: o
}) {
  if (n < 0 || n >= i) throw RangeError(`Invalid index specified: ${n}`, {
    cause: `Index ${n} is not within the range of 0 - ${i - 1}`
  });
  const a = Mcu({
      cachedBounds: t,
      itemCount: i,
      itemSize: r
    }),
    c = t.get(n),
    l = Math.max(0, Math.min(a - o, c.scrollOffset)),
    u = Math.max(0, c.scrollOffset - o + c.size);
  switch (e === "smart" && (s >= u && s <= l ? e = "auto" : e = "center"), e) {
    case "start":
      return l;
    case "end":
      return u;
    case "center":
      return c.scrollOffset <= o / 2 ? 0 : c.scrollOffset + c.size / 2 >= a - o / 2 ? a - o : c.scrollOffset + c.size / 2 - o / 2;
    case "auto":
    default:
      return s >= u && s <= l ? s : s < u ? u : l;
  }
}
function Dcu({
  cachedBounds: e,
  containerScrollOffset: t,
  containerSize: n,
  itemCount: i,
  overscanCount: r
}) {
  const s = i - 1;
  let o = 0,
    a = -1,
    c = 0,
    l = -1,
    u = 0;
  for (; u < s;) {
    const h = e.get(u);
    if (h.scrollOffset + h.size > t) break;
    u++;
  }
  for (o = u, c = Math.max(0, o - r); u < s;) {
    const h = e.get(u);
    if (h.scrollOffset + h.size >= t + n) break;
    u++;
  }
  return a = Math.min(s, u), l = Math.min(i - 1, a + r), o < 0 && (o = 0, a = -1, c = 0, l = -1), {
    startIndexVisible: o,
    stopIndexVisible: a,
    startIndexOverscan: c,
    stopIndexOverscan: l
  };
}
function hsv({
  itemCount: e,
  itemProps: t,
  itemSize: n
}) {
  const i = new Map();
  return {
    get(r) {
      for (mJe(r < e, `Invalid index ${r}`); i.size - 1 < r;) {
        const o = i.size;
        let a;
        switch (typeof n) {
          case "function":
            {
              a = n(o, t);
              break;
            }
          case "number":
            {
              a = n;
              break;
            }
        }
        if (o === 0) i.set(o, {
          size: a,
          scrollOffset: 0
        });else {
          const c = i.get(o - 1);
          mJe(c !== void 0, `Unexpected bounds cache miss for index ${r}`), i.set(o, {
            scrollOffset: c.scrollOffset + c.size,
            size: a
          });
        }
      }
      const s = i.get(r);
      return mJe(s !== void 0, `Unexpected bounds cache miss for index ${r}`), s;
    },
    set(r, s) {
      i.set(r, s);
    },
    get size() {
      return i.size;
    }
  };
}
function psv({
  itemCount: e,
  itemProps: t,
  itemSize: n
}) {
  return mSt(() => hsv({
    itemCount: e,
    itemProps: t,
    itemSize: n
  }), [e, t, n]);
}
function msv({
  containerSize: e,
  itemSize: t
}) {
  let n;
  switch (typeof t) {
    case "string":
      {
        mJe(t.endsWith("%"), `Invalid item size: "${t}"; string values must be percentages (e.g. "100%")`), mJe(e !== void 0, "Container size must be defined if a percentage item size is specified"), n = e * parseInt(t) / 100;
        break;
      }
    default:
      {
        n = t;
        break;
      }
  }
  return n;
}
function gsv({
  containerElement: e,
  containerStyle: t,
  defaultContainerSize: n = 0,
  direction: i,
  isRtl: r = !1,
  itemCount: s,
  itemProps: o,
  itemSize: a,
  onResize: c,
  overscanCount: l
}) {
  const [u, h] = KFs({
      startIndexVisible: 0,
      startIndexOverscan: 0,
      stopIndexVisible: -1,
      stopIndexOverscan: -1
    }),
    {
      startIndexVisible: p,
      startIndexOverscan: g,
      stopIndexVisible: f,
      stopIndexOverscan: v
    } = {
      startIndexVisible: Math.min(s - 1, u.startIndexVisible),
      startIndexOverscan: Math.min(s - 1, u.startIndexOverscan),
      stopIndexVisible: Math.min(s - 1, u.stopIndexVisible),
      stopIndexOverscan: Math.min(s - 1, u.stopIndexOverscan)
    },
    {
      height: b = n,
      width: y = n
    } = csv({
      defaultHeight: i === "vertical" ? n : void 0,
      defaultWidth: i === "horizontal" ? n : void 0,
      element: e,
      mode: i === "vertical" ? "only-height" : "only-width",
      style: t
    }),
    w = xcu({
      height: 0,
      width: 0
    }),
    E = i === "vertical" ? b : y,
    x = msv({
      containerSize: E,
      itemSize: a
    });
  Ecu(() => {
    if (typeof c == "function") {
      const F = w.current;
      (F.height !== b || F.width !== y) && (c({
        height: b,
        width: y
      }, {
        ...F
      }), F.height = b, F.width = y);
    }
  }, [b, c, y]);
  const A = psv({
      itemCount: s,
      itemProps: o,
      itemSize: x
    }),
    M = RBi(F => A.get(F), [A]),
    D = RBi(() => Mcu({
      cachedBounds: A,
      itemCount: s,
      itemSize: x
    }), [A, s, x]),
    L = RBi(F => {
      const H = YFs({
        containerElement: e,
        direction: i,
        isRtl: r,
        scrollOffset: F
      });
      return Dcu({
        cachedBounds: A,
        containerScrollOffset: H,
        containerSize: E,
        itemCount: s,
        overscanCount: l
      });
    }, [A, e, E, i, r, s, l]);
  k7t(() => {
    const F = (i === "vertical" ? e?.scrollTop : e?.scrollLeft) ?? 0;
    h(L(F));
  }, [e, i, L]), k7t(() => {
    if (!e) return;
    const F = () => {
      h(H => {
        const {
            scrollLeft: B,
            scrollTop: G
          } = e,
          j = YFs({
            containerElement: e,
            direction: i,
            isRtl: r,
            scrollOffset: i === "vertical" ? G : B
          }),
          q = Dcu({
            cachedBounds: A,
            containerScrollOffset: j,
            containerSize: E,
            itemCount: s,
            overscanCount: l
          });
        return _An(q, H) ? H : q;
      });
    };
    return e.addEventListener("scroll", F), () => {
      e.removeEventListener("scroll", F);
    };
  }, [A, e, E, i, s, l]);
  const O = lsv(({
    align: F = "auto",
    containerScrollOffset: H,
    index: B
  }) => {
    let G = dsv({
      align: F,
      cachedBounds: A,
      containerScrollOffset: H,
      containerSize: E,
      index: B,
      itemCount: s,
      itemSize: x
    });
    if (e) {
      if (G = YFs({
        containerElement: e,
        direction: i,
        isRtl: r,
        scrollOffset: G
      }), typeof e.scrollTo != "function") {
        const j = L(G);
        _An(u, j) || h(j);
      }
      return G;
    }
  });
  return {
    getCellBounds: M,
    getEstimatedSize: D,
    scrollToIndex: O,
    startIndexOverscan: g,
    startIndexVisible: p,
    stopIndexOverscan: v,
    stopIndexVisible: f
  };
}
function fsv(e) {
  return mSt(() => e, Object.values(e));
}
function vsv(e, t) {
  const {
      ariaAttributes: n,
      style: i,
      ...r
    } = e,
    {
      ariaAttributes: s,
      style: o,
      ...a
    } = t;
  return _An(n, s) && _An(i, o) && _An(r, a);
}
function _sv(e) {
  return e != null && typeof e == "object" && "getAverageRowHeight" in e && typeof e.getAverageRowHeight == "function";
}
function Pcu({
  children: e,
  className: t,
  defaultHeight: n = 0,
  listRef: i,
  onResize: r,
  onRowsRendered: s,
  overscanCount: o = 3,
  rowComponent: a,
  rowCount: c,
  rowHeight: l,
  rowProps: u,
  tagName: h = "div",
  style: p,
  ...g
}) {
  const f = fsv(u),
    v = mSt(() => osv(a, vsv), [a]),
    [b, y] = KFs(null),
    w = _sv(l),
    E = mSt(() => w ? G => l.getRowHeight(G) ?? l.getAverageRowHeight() : l, [w, l]),
    {
      getCellBounds: x,
      getEstimatedSize: A,
      scrollToIndex: M,
      startIndexOverscan: D,
      startIndexVisible: L,
      stopIndexOverscan: O,
      stopIndexVisible: F
    } = gsv({
      containerElement: b,
      containerStyle: p,
      defaultContainerSize: n,
      direction: "vertical",
      itemCount: c,
      itemProps: f,
      itemSize: E,
      onResize: r,
      overscanCount: o
    });
  asv(i, () => ({
    get element() {
      return b;
    },
    scrollToRow({
      align: G = "auto",
      behavior: j = "auto",
      index: q
    }) {
      const z = M({
        align: G,
        containerScrollOffset: b?.scrollTop ?? 0,
        index: q
      });
      typeof b?.scrollTo == "function" && b.scrollTo({
        behavior: j,
        top: z
      });
    }
  }), [b, M]), k7t(() => {
    if (!b) return;
    const G = Array.from(b.children).filter((j, q) => {
      if (j.hasAttribute("aria-hidden")) return !1;
      const z = `${D + q}`;
      return j.setAttribute(Lcu, z), !0;
    });
    if (w) return l.observeRowElements(G);
  }, [b, w, l, D, O]), Icu(() => {
    D >= 0 && O >= 0 && s && s({
      startIndex: L,
      stopIndex: F
    }, {
      startIndex: D,
      stopIndex: O
    });
  }, [s, D, L, O, F]);
  const H = mSt(() => {
      const G = [];
      if (c > 0) for (let j = D; j <= O; j++) {
        const q = x(j);
        G.push(Acu(v, {
          ...f,
          ariaAttributes: {
            "aria-posinset": j + 1,
            "aria-setsize": c,
            role: "listitem"
          },
          key: j,
          index: j,
          style: {
            position: "absolute",
            left: 0,
            transform: `translateY(${q.scrollOffset}px)`,
            height: w ? void 0 : q.size,
            width: "100%"
          }
        }));
      }
      return G;
    }, [v, x, w, c, f, D, O]),
    B = ssv("div", {
      "aria-hidden": !0,
      style: {
        height: A(),
        width: "100%",
        zIndex: -1
      }
    });
  return Acu(h, {
    role: "list",
    ...g,
    className: t,
    ref: y,
    style: {
      position: "relative",
      maxHeight: "100%",
      flexGrow: 1,
      overflowY: "auto",
      ...p
    }
  }, H, e, B);
}
var k7t,
  gSt,
  Lcu,
  Ncu = W({
    "react-window.js"() {
      I(), k7t = typeof window < "u" ? Ecu : Icu, gSt = null, Lcu = "data-react-window-index";
    }
  });
import { jsx as MBi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ocu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as bsv } from "./react-runtime/react/esm-index-production.js";