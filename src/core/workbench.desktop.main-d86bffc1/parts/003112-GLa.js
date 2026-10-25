function GLa(e, t) {
  const n = yFk(13),
    i = qi(qt);
  let r;
  n[0] !== e || n[1] !== i || n[2] !== t ? (r = () => kXt(i, e, t), n[0] = e, n[1] = i, n[2] = t, n[3] = r) : r = n[3];
  const s = r;
  let o;
  n[4] !== e || n[5] !== i ? (o = h => {
    const p = i.onDidChangeConfiguration(g => {
      g.affectsConfiguration(e) && h();
    });
    return () => p.dispose();
  }, n[4] = e, n[5] = i, n[6] = o) : o = n[6];
  const a = SFk(o, s, s);
  let c;
  n[7] !== e || n[8] !== i ? (c = h => {
    Klr(i, e, h);
  }, n[7] = e, n[8] = i, n[9] = c) : c = n[9];
  const l = c;
  let u;
  return n[10] !== l || n[11] !== a ? (u = [a, l], n[10] = l, n[11] = a, n[12] = u) : u = n[12], u;
}
Ec(), jc(), Wi(), tr();
import { jsx as Zsn, jsxs as kFk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var wFk = {
  resetButton: {
    kSiTet: "glass-197sbye",
    kMwMTN: "glass-efb0sa",
    $$css: !0
  }
};
function CFk({
  isGlass: e
}) {
  const t = qi(P0),
    n = qi(Uf),
    i = qi(Mi),
    r = qi(pi),
    s = qi(Z_),
    [o, a] = zH(l9e, !1),
    [c, l] = GLa(l9e, !1),
    [u, h] = zH(ygt, ""),
    [p, g] = GLa(ygt, ""),
    f = e ? c : o,
    v = e ? l : a,
    b = e ? p : u,
    y = e ? g : h,
    [w, E] = bFk(!1),
    x = d6m(() => {
      w || (E(!0), (async () => {
        try {
          const M = b.trim();
          if (M !== "") {
            const D = Ae.joinPath(s.currentProfile.globalStorageHome, "customSounds");
            await i.createFolder(D);
            const L = M.toLowerCase().split(".").pop() || "mp3",
              O = Ae.joinPath(D, `custom-chime.${L}`);
            await i.copy(Ae.file(M), O, !0), await t.playCustomSound(O.fsPath, !0);
          } else await t.playSound(Fw.done1, !0, y5t);
        } catch (M) {
          console.error("Error playing preview sound:", M), r.error("Failed to play sound. Please check the file path is valid and the file is a supported audio format (mp3, wav, ogg).");
        } finally {
          E(!1);
        }
      })());
    }, [t, b, i, w, r, s]),
    A = d6m(() => {
      (async () => {
        const M = await n.showOpenDialog({
          title: "Select Custom Chime Sound",
          filters: [{
            name: "Audio Files",
            extensions: ["mp3", "wav", "ogg", "aac", "m4a", "flac"]
          }, {
            name: "All Files",
            extensions: ["*"]
          }],
          canSelectMany: !1,
          canSelectFiles: !0,
          canSelectFolders: !1,
          availableFileSystems: [ft.file]
        });
        M && M.length > 0 && y(M[0].fsPath);
      })();
    }, [n, y]);
  return Zsn(to.Entry, {
    description: "Play a sound when agents finish or need attention",
    label: "Completion Sound",
    searchAliases: ["chime", "sound"],
    supplemental: f ? kFk("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-h8yej3 glass-1l7klhg glass-1om1abp",
      children: [Zsn(Sr, {
        onClick: A,
        size: "md",
        variant: "outline",
        children: "Choose Custom Sound..."
      }), Zsn(Sr, {
        disabled: w,
        onClick: x,
        size: "md",
        variant: "outline",
        children: "Preview"
      }), Zsn("span", {
        className: "glass-fifm61 glass-efb0sa glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
        children: b === "" ? "Default Sound" : b.split("/").pop()?.split("\\").pop() ?? "Default Sound"
      }), b === "" ? null : Zsn(rp, {
        "aria-label": "Reset to default sound",
        icon: "close",
        onClick: () => y(""),
        rootStyle: wFk.resetButton,
        size: "sm"
      })]
    }) : void 0,
    children: Zsn(hb, {
      checked: f,
      onCheckedChange: v
    })
  });
}
I(), mi();
import { c as TFk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as EFk } from "./react-runtime/react/esm-index-production.js";
j$e(), _$e(), ZYt(), wo(), vR(), Ec();
import { jsx as h6m, jsxs as IFk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var xFk = "Entry-level plan with access to premium models, unlimited Tab completions, and more.";
function AFk(e) {
  const t = TFk(20),
    {
      isMerged: n,
      nextUpgrade: i
    } = e,
    r = qi(Xs),
    s = qi(m1),
    o = qi(_2e),
    a = qi(pye),
    [c, l] = EFk(!1);
  let u;
  t[0] !== n || t[1] !== i ? (u = _oa(n, i), t[0] = n, t[1] = i, t[2] = u) : u = t[2];
  const h = u;
  let p;
  t[3] !== r || t[4] !== h || t[5] !== s || t[6] !== o || t[7] !== a ? (p = () => {
    l(!0), boa(h, {
      usageDataService: a,
      unifiedSkuBillingService: o,
      startStripePro: () => oEt("pro", {
        cursorAuthenticationService: r,
        uiOverlayService: s
      }, A => r.pay(A, !1))
    }).finally(() => l(!1));
  }, t[3] = r, t[4] = h, t[5] = s, t[6] = o, t[7] = a, t[8] = p) : p = t[8];
  const g = p,
    f = h.kind === "stripePro" ? "Upgrade to Pro" : h.label,
    v = h.kind === "stripePro" ? xFk : h.description;
  let b;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (b = ["upgrade", "pro", "plan"], t[9] = b) : b = t[9];
  const y = c ? "loading" : "arrow-circle-up";
  let w;
  t[10] !== y ? (w = h6m(ki, {
    "aria-hidden": !0,
    name: y
  }), t[10] = y, t[11] = w) : w = t[11];
  let E;
  t[12] !== g || t[13] !== c || t[14] !== w ? (E = IFk(Sr, {
    disabled: c,
    onClick: g,
    size: "sm",
    variant: "primary",
    children: [w, "Upgrade"]
  }), t[12] = g, t[13] = c, t[14] = w, t[15] = E) : E = t[15];
  let x;
  return t[16] !== v || t[17] !== f || t[18] !== E ? (x = h6m(to.Entry, {
    description: v,
    label: f,
    searchAliases: b,
    children: E
  }), t[16] = v, t[17] = f, t[18] = E, t[19] = x) : x = t[19], x;
}
I(), mi(), Na();
import { c as RFk } from "./react-runtime/react/esm-compiler-runtime-production.js";
Xa(), uP(), Ec();
import { jsx as Qsn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var MFk = ["https://open-vsx.org", "https://marketplace.cursorapi.com"];
function DFk() {
  const e = RFk(7),
    t = qi(Ko),
    n = qi(Co),
    i = ST("extension_signature_verification"),
    r = PL(n, PFk),
    [s, o] = Ece("extensionSigningVerificationEnabled");
  if (!i) return null;
  const a = t.extensionsGallery?.serviceUrl ?? "";
  let c;
  e[0] !== a ? (c = MFk.some(h => a.startsWith(h)), e[0] = a, e[1] = c) : c = e[1];
  const l = c;
  let u;
  return e[2] !== r || e[3] !== o || e[4] !== l || e[5] !== s ? (u = Qsn(Vv, {
    title: "Extension Security",
    children: Qsn(to.Root, {
      accessibleLabel: "Extension Security",
      children: l ? Qsn(to.Entry, {
        description: `Verify extension signatures when installing and loading extensions. May require an editor restart to take effect.${r ? " (controlled by admin)" : ""}`,
        disabled: r,
        label: "Verify Extension Signatures",
        searchAliases: ["extension", "signature", "verification", "security"],
        children: Qsn(hb, {
          checked: r || s,
          disabled: r,
          onCheckedChange: o
        })
      }) : Qsn(to.Preview, {
        children: Qsn("p", {
          className: "glass-dj266r glass-od5an3 glass-z9dl7a glass-yfqnmn glass-sag5q8 glass-nm25rq glass-1vm07il glass-mkeg23 glass-1y0btm7 glass-1w54iyz glass-1e1y6u3 glass-12l4cra glass-fifm61",
          children: "Extension signature verification is only available with the OpenVSX or Cursor marketplace. Your current marketplace does not support this feature."
        })
      })
    })
  }), e[2] = r, e[3] = o, e[4] = l, e[5] = s, e[6] = u) : u = e[6], u;
}
function PFk(e) {
  return e.teamAdminSettings?.extensionSigningSettings?.verificationEnabled ?? !1;
}
I(), mi(), xo();
import { c as oDt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as jLa, useEffect as LFk, useState as Jsn, useSyncExternalStore as p6m } from "./react-runtime/react/esm-index-production.js";
bd(), JG(), ea(), $i(), Ks(), ep(), I(), mi();
import { c as NFk } from "./react-runtime/react/esm-compiler-runtime-production.js";
I();
import { c as m6m } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as YQ, jsxs as iRr } from "./react-runtime/react/esm-jsx-runtime-production.js";
var OFk = [[{
    width: 5,
    color: "#31AF85"
  }, {
    width: 2,
    color: "#7C818E"
  }, {
    width: 2,
    color: "#DFAF49"
  }], [{
    width: 12,
    color: "#7C818E"
  }], [{
    width: 5,
    color: "#31AF85"
  }, {
    width: 2,
    color: "#ED4E71"
  }, {
    width: 2,
    color: "#7C818E"
  }], [{
    width: 5,
    color: "#31AF85"
  }, {
    width: 2,
    color: "#7C818E"
  }, {
    width: 2,
    color: "#DFAF49"
  }]],
  FFk = [12, 9],
  BFk = [void 0, 3, 6, 3];
function UFk(e) {
  return e === void 0 ? void 0 : {
    paddingLeft: e
  };
}
var g6m = "M16.541 5.69629L14.835 4.5H1.5C0.671573 4.5 2.41598e-08 3.82843 0 3V1.5C0 0.671573 0.671573 2.41596e-08 1.5 0H16.5C17.3284 0 18 0.671573 18 1.5V3C18 3.82843 17.3284 4.5 16.5 4.5H16.541V5.69629Z";
function $Fk() {
  const e = m6m(2);
  let t;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = YQ("svg", {
    className: "glass-1lliihq glass-1x862rh",
    fill: "none",
    height: "5",
    viewBox: "0 0 18 6",
    width: "14",
    children: YQ("path", {
      d: g6m,
      fill: "white",
      opacity: "0.55"
    })
  }), e[0] = t) : t = e[0];
  let n;
  return e[1] === Symbol.for("react.memo_cache_sentinel") ? (n = YQ("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-1e1y6u3 glass-1fgtraw glass-10h3iyq glass-1pb4q2h glass-1im8l7k",
    "aria-hidden": !0,
    children: iRr("div", {
      className: "glass-78zum5 glass-dt5ytf glass-l56j7k glass-6s0dn4 glass-b3r6kr glass-9f619 glass-1bapvo7 glass-1691je0 glass-1qx5ct2 glass-1dkv9o9",
      children: [t, YQ("svg", {
        className: "glass-1lliihq glass-pk2tj9 glass-1xr3403",
        fill: "none",
        height: "5",
        viewBox: "0 0 18 6",
        width: "14",
        children: YQ("path", {
          d: g6m,
          fill: "white",
          opacity: "0.55"
        })
      }), YQ("div", {
        className: "glass-r9ek0c glass-1i4c3av glass-smyaan glass-36qwtl glass-16abuhx glass-1ksfsxq"
      })]
    })
  }), e[1] = n) : n = e[1], n;
}
function HFk() {
  const e = m6m(3);
  let t;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = iRr("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1a0b3ju glass-5yr21d glass-1xc55vz glass-f4egzd glass-7loc1 glass-9f619",
    children: [YQ("div", {
      className: "glass-1i4c3av glass-1ftt334 glass-jm9jq1 glass-16abuhx"
    }), YQ("div", {
      className: "glass-1i4c3av glass-1ftt334 glass-jm9jq1 glass-16abuhx"
    }), YQ("div", {
      className: "glass-1i4c3av glass-1ftt334 glass-jm9jq1 glass-16abuhx"
    })]
  }), e[0] = t) : t = e[0];
  let n;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (n = YQ("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1a0b3ju glass-1nj7uno glass-ftg0ou glass-ti2d7y glass-1wjhrq0 glass-7loc1 glass-9f619 glass-1iyjqo2",
    children: OFk.map(GFk)
  }), e[1] = n) : n = e[1];
  let i;
  return e[2] === Symbol.for("react.memo_cache_sentinel") ? (i = YQ("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-1e1y6u3 glass-1fgtraw glass-10h3iyq glass-1pb4q2h glass-1im8l7k",
    "aria-hidden": !0,
    children: iRr("div", {
      className: "glass-78zum5 glass-l56j7k glass-6s0dn4 glass-b3r6kr glass-9f619 glass-1bapvo7 glass-1691je0 glass-1qx5ct2 glass-1dkv9o9 glass-1q0g3np",
      children: [t, iRr("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1a0b3ju glass-1iyjqo2 glass-5yr21d glass-1k7wse1 glass-1ffv37p glass-k35gh9 glass-1uhho1l glass-9f619",
        children: [n, YQ("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1a0b3ju glass-1nj7uno glass-1frzhxr glass-ti2d7y glass-1wjhrq0 glass-7loc1 glass-9f619 glass-1iyjqo2",
          children: FFk.map(WFk)
        })]
      })]
    })
  }), e[2] = i) : i = e[2], i;
}
function WFk(e, t) {
  return YQ("div", {
    className: "glass-78zum5 glass-12mrbbr glass-wq05k6",
    children: YQ("div", {
      className: "glass-1i4c3av glass-jm9jq1 glass-12peec7",
      style: {
        width: e
      }
    })
  }, t);
}
function GFk(e, t) {
  return YQ("div", {
    className: "glass-78zum5 glass-12mrbbr glass-wq05k6",
    style: UFk(BFk[t]),
    children: e.map(jFk)
  }, t);
}
function jFk(e, t) {
  return YQ("div", {
    className: "glass-1i4c3av glass-jm9jq1",
    style: {
      width: e.width,
      backgroundColor: e.color
    }
  }, t);
}
import { jsx as hlt, jsxs as rRr } from "./react-runtime/react/esm-jsx-runtime-production.js";
var VFk = [{
  value: "agent",
  label: "Agent"
}, {
  value: "editor",
  label: "Editor"
}];
function qFk(e) {
  const t = NFk(34),
    {
      value: n,
      disabled: i,
      onSelect: r
    } = e;
  let s;
  t[0] !== r ? (s = O => {
    r(O);
  }, t[0] = r, t[1] = s) : s = t[1];
  const o = s;
  let a;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-17d4w8g glass-1dmp6jm glass-1y1aw1k glass-cicffo glass-10b6aqq glass-1lqa7cf glass-c342km glass-ng3xce glass-jbqb8w glass-qjnua1 glass-1ypdohk glass-1s07b3s glass-1e8aii2 glass-1g2r6go glass-wji4o3 glass-87ps6o glass-byyjgo glass-1mdnquu glass-4xl6zf glass-9v5kkp glass-8w47nc glass-y9f4xx"
    },
    1: {
      className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-17d4w8g glass-1dmp6jm glass-1y1aw1k glass-cicffo glass-10b6aqq glass-1lqa7cf glass-c342km glass-ng3xce glass-1ypdohk glass-1s07b3s glass-1e8aii2 glass-1g2r6go glass-wji4o3 glass-87ps6o glass-4xl6zf glass-9v5kkp glass-8w47nc glass-y9f4xx glass-1hc1fzr glass-1o7uuvo glass-flfp0o glass-qjnua1"
    }
  }, t[2] = a) : a = t[2];
  const c = a[(n === "agent") << 0],
    l = n === "agent";
  let u;
  t[3] !== o ? (u = () => o("agent"), t[3] = o, t[4] = u) : u = t[4];
  let h, p;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (h = hlt("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k",
    children: hlt($Fk, {})
  }), p = hlt("span", {
    className: "glass-jb2p0i glass-1j6dyjg glass-k50ysn glass-1jdifae glass-o5v014",
    children: "Agent"
  }), t[5] = h, t[6] = p) : (h = t[5], p = t[6]);
  let g;
  t[7] !== i || t[8] !== c || t[9] !== l || t[10] !== u ? (g = rRr("button", {
    ...c,
    "aria-pressed": l,
    disabled: i,
    onClick: u,
    type: "button",
    children: [h, p]
  }), t[7] = i, t[8] = c, t[9] = l, t[10] = u, t[11] = g) : g = t[11];
  let f;
  t[12] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-17d4w8g glass-1dmp6jm glass-1y1aw1k glass-cicffo glass-10b6aqq glass-1lqa7cf glass-c342km glass-ng3xce glass-jbqb8w glass-qjnua1 glass-1ypdohk glass-1s07b3s glass-1e8aii2 glass-1g2r6go glass-wji4o3 glass-87ps6o glass-byyjgo glass-1mdnquu glass-4xl6zf glass-9v5kkp glass-8w47nc glass-y9f4xx glass-e0pwq glass-19ypqd9 glass-1arpupx"
    },
    1: {
      className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-17d4w8g glass-1dmp6jm glass-1y1aw1k glass-cicffo glass-10b6aqq glass-1lqa7cf glass-c342km glass-ng3xce glass-1ypdohk glass-1s07b3s glass-1e8aii2 glass-1g2r6go glass-wji4o3 glass-87ps6o glass-4xl6zf glass-9v5kkp glass-8w47nc glass-y9f4xx glass-e0pwq glass-19ypqd9 glass-1arpupx glass-1hc1fzr glass-1o7uuvo glass-flfp0o glass-qjnua1"
    }
  }, t[12] = f) : f = t[12];
  const v = f[(n === "editor") << 0],
    b = n === "editor";
  let y;
  t[13] !== o ? (y = () => o("editor"), t[13] = o, t[14] = y) : y = t[14];
  let w, E;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (w = hlt("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k",
    children: hlt(HFk, {})
  }), E = hlt("span", {
    className: "glass-jb2p0i glass-1j6dyjg glass-k50ysn glass-1jdifae glass-o5v014",
    children: "Editor"
  }), t[15] = w, t[16] = E) : (w = t[15], E = t[16]);
  let x;
  t[17] !== i || t[18] !== v || t[19] !== b || t[20] !== y ? (x = rRr("button", {
    ...v,
    "aria-pressed": b,
    disabled: i,
    onClick: y,
    type: "button",
    children: [w, E]
  }), t[17] = i, t[18] = v, t[19] = b, t[20] = y, t[21] = x) : x = t[21];
  let A;
  t[22] !== x || t[23] !== g ? (A = rRr("div", {
    className: "glass-3nfvp2 glass-8ehbqq glass-1m7fhj7 glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-b3r6kr glass-2lah0s",
    "aria-label": "Window Layout",
    role: "group",
    children: [g, x]
  }), t[22] = x, t[23] = g, t[24] = A) : A = t[24];
  let M;
  t[25] !== o ? (M = O => {
    O !== null && o(O);
  }, t[25] = o, t[26] = M) : M = t[26];
  let D;
  t[27] !== i || t[28] !== M || t[29] !== n ? (D = hlt("div", {
    className: "glass-1s85apg glass-barsff",
    children: hlt(_1, {
      "aria-label": "Window Layout",
      disabled: i,
      onValueChange: M,
      options: VFk,
      placement: "bottom-end",
      value: n
    })
  }), t[27] = i, t[28] = M, t[29] = n, t[30] = D) : D = t[30];
  let L;
  return t[31] !== A || t[32] !== D ? (L = rRr("div", {
    className: "glass-78zum5 glass-13a6bvl",
    children: [A, D]
  }), t[31] = A, t[32] = D, t[33] = L) : L = t[33], L;
}
I(), we(), Ec(), Vn();
import { c as zFk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as KFk } from "./react-runtime/react/esm-index-production.js";
function f6m(e, t, n) {
  const i = zFk(7),
    r = qi(_n);
  let s;
  i[0] !== n || i[1] !== r ? (s = () => n(r), i[0] = n, i[1] = r, i[2] = s) : s = i[2];
  const o = s;
  let a;
  return i[3] !== t || i[4] !== e || i[5] !== r ? (a = c => {
    const l = new We();
    return l.add(r.onDidChangeValue(e, t, l)(c)), () => l.dispose();
  }, i[3] = t, i[4] = e, i[5] = r, i[6] = a) : a = i[6], KFk(a, o, o);
}
jr(), Ec(), wi(), Sn(), Vn();
import { jsx as rO, jsxs as YFk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var v6m = "workbench.statusBar.visible",
  XFk = "Open chat as editor tabs is unavailable while non-chat content is placed in the Secondary Side Bar.",
  ZFk = [{
    value: a3t,
    label: "Compact"
  }, {
    value: O_n,
    label: "Balanced"
  }, {
    value: N_n,
    label: "Detailed"
  }],
  QFk = {
    [X8c]: O_n,
    [Z8c]: a3t
  },
  JFk = [{
    value: "breadcrumb",
    label: "Breadcrumb"
  }, {
    value: "island",
    label: "Island"
  }],
  e3k = "default-agent",
  t3k = "default-editor";
function n3k(e) {
  const t = PNs(e);
  return QFk[t] ?? t;
}
function i3k() {
  const e = oDt(1);
  let t;
  return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = rO(Vv, {
    title: "Layout",
    children: YFk(to.Root, {
      accessibleLabel: "Layout",
      children: [rO(r3k, {}), rO(s3k, {}), rO(a3k, {}), rO(c3k, {}), rO(l3k, {}), rO(u3k, {}), rO(d3k, {})]
    })
  }), e[0] = t) : t = e[0], t;
}
function r3k() {
  const e = qi(LN),
    t = qi(Yo),
    n = qi(Wn),
    i = qi(qt),
    r = qi(hn),
    s = qi(nr),
    o = qi(Vc),
    a = qi(_n),
    c = jLa(() => o.getSideBarPosition() === 0 ? "editor" : "agent", [o]),
    l = p6m(jLa(b => {
      const y = o.onDidChangePartVisibility(b),
        w = i.onDidChangeConfiguration(E => {
          E.affectsConfiguration("workbench.sideBar.location") && b();
        });
      return () => {
        y.dispose(), w.dispose();
      };
    }, [i, o]), c, c),
    [u, h] = Jsn(!1),
    [p, g] = Jsn(void 0),
    f = p ?? l,
    v = jLa(b => {
      b === f || u || (h(!0), g(b), (async () => {
        try {
          t.trackEvent("agent_layout.switch_layout", {
            selectedLayout: b === "agent" ? N3.Agent : N3.Editor
          }), await _jp(b === "agent" ? e3k : t3k, o, n, a, e, r, s.isGlass === !0);
        } finally {
          h(!1), g(void 0);
        }
      })());
    }, [e, t, n, r, s, u, o, f, a]);
  return rO(to.Entry, {
    align: "top",
    className: "glass-12h1iku",
    description: "Switch between Agent and Editor default layouts",
    label: "Window Layout",
    searchAliases: ["layout", "agent", "editor", "window layout"],
    children: rO(qFk, {
      disabled: u,
      onSelect: v,
      value: f
    })
  });
}
function s3k() {
  const e = oDt(8),
    [t, n] = GLa(CSi, TSi);
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = ["conversation density", "tool calls", "terminal", "shell", "edit file", "compact"], e[0] = i) : i = e[0];
  let r;
  e[1] !== n ? (r = a => {
    a !== null && n(a);
  }, e[1] = n, e[2] = r) : r = e[2];
  let s;
  e[3] !== t ? (s = n3k(t), e[3] = t, e[4] = s) : s = e[4];
  let o;
  return e[5] !== r || e[6] !== s ? (o = rO(to.Entry, {
    description: "Choose how much detail Agent tool calls show in the conversation",
    label: "Conversation Density",
    searchAliases: i,
    children: rO(_1, {
      "aria-label": "Conversation Density",
      onValueChange: r,
      options: ZFk,
      placement: "bottom-end",
      value: s
    })
  }), e[5] = r, e[6] = s, e[7] = o) : o = e[7], o;
}
function o3k(e) {
  return e1r(e, "show") === "show";
}
function a3k() {
  const e = oDt(6),
    t = qi(_n),
    n = J0r(),
    i = f6m(-1, Lzn, o3k);
  if (!n) return null;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = ["title bar", "titlebar", "window chrome"], e[0] = r) : r = e[0];
  let s;
  e[1] !== t ? (s = a => {
    Ffa(t, a ? "show" : "hide");
  }, e[1] = t, e[2] = s) : s = e[2];
  let o;
  return e[3] !== s || e[4] !== i ? (o = rO(to.Entry, {
    description: "Show title bar in agent layout",
    label: "Title Bar",
    searchAliases: r,
    children: rO(hb, {
      checked: i,
      onCheckedChange: s
    })
  }), e[3] = s, e[4] = i, e[5] = o) : o = e[5], o;
}
function c3k() {
  const e = oDt(13),
    t = qi(Wn),
    n = qi(qt);
  let i;
  e[0] !== n ? (i = () => n.getValue(v6m) ?? !0, e[0] = n, e[1] = i) : i = e[1];
  const r = i,
    [s, o] = Jsn(),
    [a, c] = Jsn(!1);
  let l;
  e[2] !== n ? (l = v => {
    const b = n.onDidChangeConfiguration(y => {
      y.affectsConfiguration(v6m) && (o(void 0), v());
    });
    return () => b.dispose();
  }, e[2] = n, e[3] = l) : l = e[3];
  const u = p6m(l, r, r),
    h = s ?? u;
  let p;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (p = ["status bar", "statusbar"], e[4] = p) : p = e[4];
  let g;
  e[5] !== t || e[6] !== a || e[7] !== h ? (g = v => {
    if (a || h === v) return;
    c(!0), o(v);
    const b = () => {
      o(void 0), c(!1);
    };
    t.executeCommand("workbench.action.toggleStatusbarVisibility").then(b, b);
  }, e[5] = t, e[6] = a, e[7] = h, e[8] = g) : g = e[8];
  let f;
  return e[9] !== a || e[10] !== h || e[11] !== g ? (f = rO(to.Entry, {
    description: "Show status bar at the bottom of the window",
    label: "Status Bar",
    searchAliases: p,
    children: rO(hb, {
      checked: h,
      disabled: a,
      onCheckedChange: g
    })
  }), e[9] = a, e[10] = h, e[11] = g, e[12] = f) : f = e[12], f;
}
function l3k() {
  const e = oDt(6),
    [t, n] = Ece("reviewControlLocation");
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = ["review", "diff", "breadcrumb", "island"], e[0] = i) : i = e[0];
  let r;
  e[1] !== n ? (r = o => {
    o !== null && n(o);
  }, e[1] = n, e[2] = r) : r = e[2];
  let s;
  return e[3] !== t || e[4] !== r ? (s = rO(to.Entry, {
    description: "Show inline diff review controls in top level breadcrumbs or floating island",
    label: "Review Control Location",
    searchAliases: i,
    children: rO(_1, {
      "aria-label": "Review Control Location",
      onValueChange: r,
      options: JFk,
      placement: "bottom-end",
      value: t
    })
  }), e[3] = t, e[4] = r, e[5] = s) : s = e[5], s;
}
function u3k() {
  const e = oDt(4),
    [t, n] = Ece("autoHideEditorWhenEmpty");
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = ["editor", "hide", "empty", "maximize chat"], e[0] = i) : i = e[0];
  let r;
  return e[1] !== t || e[2] !== n ? (r = rO(to.Entry, {
    description: "When all editors are closed, hide the editor area and maximize chat",
    label: "Auto-Hide Editor When Empty",
    searchAliases: i,
    children: rO(hb, {
      checked: t,
      onCheckedChange: n
    })
  }), e[1] = t, e[2] = n, e[3] = r) : r = e[3], r;
}
function d3k() {
  const e = oDt(19),
    t = qi(zr),
    n = qi(ah);
  let i;
  e[0] !== t ? (i = () => Z_r(t), e[0] = t, e[1] = i) : i = e[1];
  const [r] = Jsn(i),
    [s, o] = Ece("chatEditorGroupEnabled", r);
  let a;
  e[2] !== n ? (a = () => R9p(n), e[2] = n, e[3] = a) : a = e[3];
  const [c, l] = Jsn(a);
  let u, h;
  e[4] !== n ? (u = () => {
    const E = M9p(n, () => {
      l(R9p(n));
    });
    return () => E.dispose();
  }, h = [n], e[4] = n, e[5] = u, e[6] = h) : (u = e[5], h = e[6]), LFk(u, h);
  const p = s && !c;
  let g;
  e[7] !== c || e[8] !== o || e[9] !== p ? (g = rO(hb, {
    checked: p,
    disabled: c,
    onCheckedChange: o
  }), e[7] = c, e[8] = o, e[9] = p, e[10] = g) : g = e[10];
  const f = g;
  let v, b;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (v = rO(E7t, {
    "aria-hidden": "true",
    className: "cursor-badge",
    size: "sm",
    children: "NEW"
  }), b = ["chat", "editor tabs", "tabs"], e[11] = v, e[12] = b) : (v = e[11], b = e[12]);
  let y;
  e[13] !== c || e[14] !== f ? (y = c ? rO(Zh, {
    content: XFk,
    children: rO("span", {
      children: f
    })
  }) : f, e[13] = c, e[14] = f, e[15] = y) : y = e[15];
  let w;
  return e[16] !== c || e[17] !== y ? (w = rO(to.Entry, {
    description: "Show chats as editor tabs inside the chat area instead of the legacy stacked view",
    disabled: c,
    label: "Open Chat as Editor Tabs",
    labelAccessory: v,
    searchAliases: b,
    children: y
  }), e[16] = c, e[17] = y, e[18] = w) : w = e[18], w;
}
I(), mi(), xo(), Na();
import { c as VLa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as qLa } from "./react-runtime/react/esm-index-production.js";
Ec(), wi(), tr();
import { jsx as sO, jsxs as qFe } from "./react-runtime/react/esm-jsx-runtime-production.js";
var h3k = "Are you sure? This replaces your settings and extensions with your vscode ones. This cannot be undone.",
  p3k = 5e3,
  m3k = 'You haven\u2019t marked any dialogs as "Don\u2019t ask again". Any hidden dialogs will appear here to manage.',
  g3k = 'Reset "Don\u2019t Ask Again" Dialogs',
  _6m = [{
    key: "doNotShowYoloModeWarningAgain",
    label: "About Allowlist"
  }, {
    key: "doNotShowFullYoloModeWarningAgain",
    label: "Run Everything Mode Warning"
  }],
  sRr = {
    confirmSurface: {
      kLKAdn: "glass-1y1aw1k",
      kwRFfy: "glass-pdmqnj",
      kGO01o: "glass-wib8y2",
      kZCmMZ: "glass-1g0dm76",
      k1xSpc: "glass-78zum5",
      kXwgrk: "glass-dt5ytf",
      kOIVth: "glass-167g77z",
      ks0D6T: "glass-16em4ew",
      $$css: !0
    },
    confirmButton: {
      kGuDYH: "glass-fifm61",
      $$css: !0
    },
    importButtonBusy: {
      kSiTet: "glass-byyjgo",
      k1ekBW: "glass-19991ni",
      kIyJzY: "glass-1g2r6go",
      $$css: !0
    }
  };
function f3k() {
  const e = VLa(13),
    t = qi(Wn);
  let n;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = ["editor settings", "font", "minimap", "formatting"], e[0] = n) : n = e[0];
  let i;
  e[1] !== t ? (i = sO(to.Entry, {
    description: "Configure font, formatting, minimap and more",
    label: "Editor Settings",
    searchAliases: n,
    children: sO(Sr, {
      onClick: () => {
        t.executeCommand("workbench.action.openGlobalSettings");
      },
      size: "sm",
      variant: "outline",
      children: "Open"
    })
  }), e[1] = t, e[2] = i) : i = e[2];
  let r;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (r = ["keyboard shortcuts", "keybindings"], e[3] = r) : r = e[3];
  let s;
  e[4] !== t ? (s = sO(to.Entry, {
    description: "Configure keyboard shortcuts",
    label: "Keyboard Shortcuts",
    searchAliases: r,
    children: sO(Sr, {
      onClick: () => {
        t.executeCommand("workbench.action.openGlobalKeybindings");
      },
      size: "sm",
      variant: "outline",
      children: "Open"
    })
  }), e[4] = t, e[5] = s) : s = e[5];
  let o;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (o = sO(v3k, {}), e[6] = o) : o = e[6];
  let a;
  e[7] !== i || e[8] !== s ? (a = qFe(to.Root, {
    accessibleLabel: "Preferences",
    children: [i, s, o]
  }), e[7] = i, e[8] = s, e[9] = a) : a = e[9];
  let c;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (c = sO(_3k, {}), e[10] = c) : c = e[10];
  let l;
  return e[11] !== a ? (l = qFe(Vv, {
    title: "Preferences",
    children: [a, c]
  }), e[11] = a, e[12] = l) : l = e[12], l;
}
function v3k() {
  const e = VLa(20),
    t = qi(Wn),
    n = qi(pi),
    [i, r] = qLa(!1),
    [s, o] = qLa(!1),
    [a, c] = vAt(p3k);
  let l;
  e[0] !== t || e[1] !== c || e[2] !== n ? (l = () => {
    r(!1), o(!0), (async () => {
      try {
        await t.executeCommand(I_n, !0), o(!1), c(), n.info("VS Code import completed!");
      } catch (x) {
        console.error("Error importing extensions:", x), n.error("Error importing extensions, please try again."), o(!1);
      }
    })();
  }, e[0] = t, e[1] = c, e[2] = n, e[3] = l) : l = e[3];
  const u = l;
  let h;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (h = ["import", "vscode", "extensions", "migrate"], e[4] = h) : h = e[4];
  const p = s ? sRr.importButtonBusy : void 0;
  let g;
  e[5] !== a ? (g = a ? sO(ki, {
    "aria-hidden": !0,
    name: "check"
  }) : null, e[5] = a, e[6] = g) : g = e[6];
  const f = a ? "Success!" : s ? "Importing" : "Import";
  let v;
  e[7] !== s || e[8] !== p || e[9] !== g || e[10] !== f ? (v = sO(T1e.Trigger, {
    render: qFe(Sr, {
      disabled: s,
      rootStyle: p,
      size: "sm",
      variant: "outline",
      children: [g, f]
    })
  }), e[7] = s, e[8] = p, e[9] = g, e[10] = f, e[11] = v) : v = e[11];
  let b;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (b = sO("p", {
    className: "glass-dj266r glass-at24cr glass-fifm61 glass-19aaqeu",
    children: h3k
  }), e[12] = b) : b = e[12];
  let y;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (y = sO(T1e.Close, {
    render: sO(Sr, {
      rootStyle: sRr.confirmButton,
      size: "sm",
      variant: "secondary",
      children: "Cancel"
    })
  }), e[13] = y) : y = e[13];
  let w;
  e[14] !== u ? (w = qFe(T1e.Popup, {
    "aria-label": "Confirm VS Code import",
    offset: 6,
    placement: "bottom-end",
    surfaceStyle: sRr.confirmSurface,
    children: [b, qFe("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-13a6bvl glass-17d4w8g",
      children: [y, sO(Sr, {
        onClick: u,
        rootStyle: sRr.confirmButton,
        size: "sm",
        variant: "primary",
        children: "Confirm"
      })]
    })]
  }), e[14] = u, e[15] = w) : w = e[15];
  let E;
  return e[16] !== i || e[17] !== v || e[18] !== w ? (E = sO(to.Entry, {
    description: "Import settings, extensions, and keybindings from VS Code",
    label: "Import Settings from VS Code",
    searchAliases: h,
    children: qFe(T1e.Root, {
      onOpenChange: r,
      open: i,
      children: [v, w]
    })
  }), e[16] = i, e[17] = v, e[18] = w, e[19] = E) : E = e[19], E;
}
function _3k() {
  const e = VLa(16),
    t = qi(Co),
    [n, i] = qLa(!1),
    r = PL(t, S3k);
  let s;
  e[0] !== t ? (s = v => {
    if (v.kind === "composerState") {
      t.setApplicationUserPersistentStorage("composerState", v.key, !1);
      return;
    }
    const b = {
      ...(t.applicationUserPersistentStorage.dialogDontAskAgainPreferences ?? {})
    };
    b[v.key] = !1, t.setApplicationUserPersistentStorage("dialogDontAskAgainPreferences", b);
  }, e[0] = t, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== t ? (a = () => {
    const v = t.applicationUserPersistentStorage.dialogDontAskAgainPreferences ?? {};
    t.setApplicationUserPersistentStorage("dialogDontAskAgainPreferences", Object.fromEntries(Object.keys(v).map(y3k)));
    for (const {
      key: b
    } of _6m) t.setApplicationUserPersistentStorage("composerState", b, !1);
  }, e[2] = t, e[3] = a) : a = e[3];
  const c = a;
  let l;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (l = ["dialogs", "warnings", "reset", "don't ask again"], e[4] = l) : l = e[4];
  let u;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (u = () => i(b3k), e[5] = u) : u = e[5];
  const h = n ? "Hide" : "Show";
  let p;
  e[6] !== h ? (p = sO(to.Entry, {
    description: "See warnings and tips that you\u2019ve hidden",
    label: g3k,
    searchAliases: l,
    children: sO(Sr, {
      onClick: u,
      size: "sm",
      variant: "outline",
      children: h
    })
  }), e[6] = h, e[7] = p) : p = e[7];
  let g;
  e[8] !== c || e[9] !== n || e[10] !== r || e[11] !== o ? (g = n ? sO(to.Preview, {
    children: r.length === 0 ? sO("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-kh2ocl glass-5yr21d glass-1p5oq8j glass-8e5d8q glass-wxc41k glass-d3ty66",
      children: qFe("div", {
        className: "glass-78zum5 glass-j6ak53 glass-dt5ytf glass-6s0dn4 glass-195vfkc glass-2b8uid",
        children: [sO("p", {
          className: "glass-dj266r glass-at24cr glass-fifm61 glass-k50ysn glass-1d3mw78 glass-19aaqeu",
          children: "No Hidden Dialogs Yet"
        }), sO("p", {
          className: "glass-dj266r glass-at24cr glass-fifm61 glass-1d3mw78 glass-4b2ntj",
          children: m3k
        })]
      })
    }) : qFe("div", {
      className: "glass-exx8yu glass-nuq7ks glass-18d9i69 glass-f18ygs glass-78zum5 glass-dt5ytf glass-1v2ro7d glass-1qjc9v5 glass-h8yej3",
      children: [sO("div", {
        className: "glass-78zum5 glass-dt5ytf",
        children: r.map((v, b) => qFe("div", {
          className: "glass-1n2onr6 glass-78zum5 glass-1qughib glass-6s0dn4 glass-1y1aw1k glass-wib8y2 glass-1e1y6u3 glass-fifm61",
          children: [b === 0 ? null : sO("div", {
            className: "glass-10l6tqk glass-13vifvy glass-pnmzw7 glass-lftelb glass-jm9jq1 glass-iw1gut"
          }), sO("div", {
            className: "glass-1iyjqo2 glass-euugli glass-uxw1ft glass-b3r6kr glass-lyipyv",
            children: v.label
          }), sO(Sr, {
            onClick: () => o(v),
            size: "sm",
            variant: "secondary",
            children: "Restore"
          })]
        }, `${v.kind}:${v.key}`))
      }), sO("div", {
        className: "glass-78zum5 glass-13a6bvl glass-167g77z glass-kh2ocl glass-1d0ri9u glass-1xpa7k glass-sag5q8 glass-1uhho1l glass-178xt8z glass-13fuv20 glass-1aeic0j glass-1a02dak",
        children: sO(Sr, {
          onClick: c,
          size: "sm",
          variant: "outline",
          children: "Reset All"
        })
      })]
    })
  }) : null, e[8] = c, e[9] = n, e[10] = r, e[11] = o, e[12] = g) : g = e[12];
  let f;
  return e[13] !== p || e[14] !== g ? (f = qFe(to.Root, {
    accessibleLabel: "Hidden dialogs",
    children: [p, g]
  }), e[13] = p, e[14] = g, e[15] = f) : f = e[15], f;
}
function b3k(e) {
  return !e;
}
function y3k(e) {
  return [e, !1];
}
function S3k(e) {
  const t = Object.entries(e.dialogDontAskAgainPreferences ?? {}).filter(C3k).map(w3k),
    n = _6m.filter(i => {
      const {
        key: r
      } = i;
      return e.composerState[r] === !0;
    }).map(k3k);
  return [...t, ...n];
}
function k3k(e) {
  const {
    key: t,
    label: n
  } = e;
  return {
    kind: "composerState",
    key: t,
    label: n
  };
}
function w3k(e) {
  const [t] = e;
  return {
    kind: "dialog",
    key: t,
    label: T3k(t)
  };
}
function C3k(e) {
  const [, t] = e;
  return !!t;
}
function T3k(e) {
  return e.replace(/([A-Z])/g, " $1").replace(/^./, t => t.toUpperCase()).replace(/Cursor/g, "Cursor ").replace(/Dont/g, "Don't").trim();
}
I(), mi(), $u(), $I(), ii(), Ar(), eo(), Na(), qp(), ap(), Tg(), WR(), sE(), Tp(), Bv(), wo();
import { c as E3k } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as zLa, useEffect as KLa, useMemo as b6m, useRef as I3k, useState as oRr } from "./react-runtime/react/esm-index-production.js";
Ec(), wi(), lo(), Vn(), I(), mg(), fm(), $u(), Su(), Na(), qp();
import { c as eon } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as YLa, useRef as x3k } from "./react-runtime/react/esm-index-production.js";
_$e(), wo(), I(), wo(), Ec();
import { c as A3k } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as XLa } from "./react-runtime/react/esm-index-production.js";