function aci(r) {
  const e = mJn(27),
    {
      prompt: a,
      index: s,
      readOnly: l,
      hasNextPrompt: u,
      onUpdatePromptConfig: p
    } = r;
  let m;
  e[0] !== s || e[1] !== a ? (m = oan(a, s), e[0] = s, e[1] = a, e[2] = m) : m = e[2];
  const b = m,
    g = p,
    _ = s > 0;
  if (!u && !_) return null;
  const k = `automations-prompt-${s}-filter`;
  let x;
  e[3] !== s || e[4] !== g ? (x = i(P => {
    g?.(s, {
      isFilter: P
    });
  }, "t2"), e[3] = s, e[4] = g, e[5] = x) : x = e[5];
  const C = x;
  let E;
  e[6] !== s || e[7] !== g ? (E = i(P => {
    g?.(s, {
      runMode: P
    });
  }, "t3"), e[6] = s, e[7] = g, e[8] = E) : E = e[8];
  const A = E;
  let $;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? ($ = Ne({
    rootClass: "ui-automations-prompt-chain-config",
    stylexStyles: pOi.base,
    className: "automations-prompt-chain-config"
  }), e[9] = $) : $ = e[9];
  let I;
  e[10] !== k || e[11] !== C || e[12] !== u || e[13] !== a || e[14] !== l || e[15] !== g ? (I = u && pB("label", {
    htmlFor: k,
    className: Ne({
      rootClass: "ui-automations-prompt-chain-config__field",
      stylexStyles: mOi.base,
      className: "automations-prompt-chain-config__field"
    }).className,
    children: [lm(BZt, {
      id: k,
      checked: a.isFilter === !0,
      onCheckedChange: C,
      disabled: l || g === void 0,
      size: "sm"
    }), lm("span", {
      children: "Use as filter [DEV]"
    })]
  }), e[10] = k, e[11] = C, e[12] = u, e[13] = a, e[14] = l, e[15] = g, e[16] = I) : I = e[16];
  let R;
  e[17] !== A || e[18] !== l || e[19] !== b || e[20] !== _ || e[21] !== g ? (R = _ && lm(ici, {
    runMode: b,
    disabled: l || g === void 0,
    onChange: A
  }), e[17] = A, e[18] = l, e[19] = b, e[20] = _, e[21] = g, e[22] = R) : R = e[22];
  let M;
  return e[23] !== $.className || e[24] !== I || e[25] !== R ? (M = pB("div", {
    className: $.className,
    children: [I, R]
  }), e[23] = $.className, e[24] = I, e[25] = R, e[26] = M) : M = e[26], M;
}
i(aci, "ChainPromptConfigRow");
function oci({
  prompts: r,
  selectedModel: e,
  selectedModelSelection: a,
  onRemovePrompt: s,
  onPromptChange: l,
  onModelChange: u,
  onModelChangeSilent: p,
  existingActionTypes: m,
  onAddAction: b,
  triggers: g,
  workflowActions: _,
  readOnly: k = !1,
  toolValidationState: x,
  onValidatePrompt: C,
  availableMcpServers: E,
  onAddMcpAction: A,
  evidenceHighlights: $,
  activeSuggestionCount: I = 0,
  activeSuggestionLabels: R,
  emptyPromptError: M,
  prefillToolWarning: P = !1,
  standardModels: j,
  allAvailableAndMigratedModels: L = j,
  parameterizedModels: z,
  modelPickerPresentation: B,
  modelPickerDisplayConfiguration: F,
  isModelCatalogLoading: q = !1,
  commands: H,
  showDeveloperRequestId: Z = !1,
  headerContent: V,
  chainPrompts: K
}) {
  qki(() => {
    if (k || p === void 0 || e !== "") return;
    const ie = j[0]?.id;
    if (ie !== void 0 && ie !== "") {
      if (z !== void 0 && z.length > 0) {
        const W = vBe({
          modelId: ie,
          parameterizedModels: z
        });
        W !== null && p(lan({
          selection: W,
          parameterizedModels: z
        }), san(W, z));
        return;
      }
      p(ie, void 0);
    }
  }, [k, e, j, z, p]);
  const X = fJn([]),
    J = fJn(0);
  for (; X.current.length < r.length;) X.current.push(`prompt-${J.current}`), J.current += 1;
  X.current.length > r.length && (X.current.length = r.length);
  const te = L.find(ie => ie.id === e)?.displayName ?? (e !== "" ? e : j[0]?.displayName) ?? "",
    ne = q ? null : lm(uan, {
      modelId: e,
      modelSelection: a,
      displayName: te,
      standardModels: j,
      parameterizedModels: z,
      modelPickerDisplayConfiguration: F,
      presentation: B,
      readOnly: k,
      onSelect: u
    });
  return pB("div", {
    className: Ne({
      rootClass: "ui-automations-section",
      stylexStyles: wWt(),
      className: "automations-section"
    }).className,
    children: [lm("div", {
      className: Ne({
        rootClass: "ui-automations-section-header",
        stylexStyles: _Wt(),
        className: "automations-section-header"
      }).className,
      children: lm("h3", {
        className: Ne({
          rootClass: "ui-automations-section-title",
          stylexStyles: vWt(),
          className: "automations-section-title"
        }).className,
        children: "Agent Instructions"
      })
    }), V, pB("div", {
      className: Ne({
        rootClass: "ui-automations-prompts-list",
        stylexStyles: fOi.base,
        className: "automations-prompts-list"
      }).className,
      children: [lm("div", {
        className: "ui-78zum5 ui-dt5ytf ui-ehausa",
        children: r.map((ie, W) => lm(lrn, {
          footerStart: q ? null : K !== void 0 ? lm(Ysi, {
            prompt: ie,
            index: W,
            workflowSelectedModel: e,
            workflowSelectedModelSelection: a,
            workflowModelDisplayName: te,
            standardModels: j,
            allAvailableAndMigratedModels: L,
            parameterizedModels: z,
            modelPickerDisplayConfiguration: F,
            presentation: B,
            readOnly: k,
            onSelect: (oe, le) => K.onUpdatePromptConfig(W, {
              model: oe,
              modelSelection: le
            })
          }) : ne,
          footerEnd: r.length > 1 && !k ? lm($a, {
            variant: "ghost",
            size: "sm",
            onClick: () => s(W),
            children: "Remove"
          }) : void 0,
          afterFooter: K !== void 0 ? lm(aci, {
            prompt: ie,
            index: W,
            readOnly: k,
            hasNextPrompt: W < r.length - 1,
            onUpdatePromptConfig: K.onUpdatePromptConfig
          }) : void 0,
          children: lm(Wze, {
            value: ie.text,
            onChange: oe => l(W, oe),
            placeholder: "Type @ for tools, / for commands...",
            rows: 4,
            editorStyle: bOi.base,
            existingActionTypes: m,
            onAddAction: b,
            triggers: g,
            workflowActions: _,
            availableMcpServers: E,
            onAddMcpAction: A,
            readOnly: k,
            onBlur: k ? void 0 : C,
            evidenceHighlights: $,
            commands: H
          })
        }, X.current[W]))
      }), K !== void 0 && !k && lm("div", {
        className: Ne({
          rootClass: "ui-automations-prompts-add-row",
          stylexStyles: gOi.base,
          className: "automations-prompts-add-row"
        }).className,
        children: lm($a, {
          variant: "ghost",
          size: "sm",
          onClick: K.onAddPrompt,
          leadingIcon: "plus",
          children: lm("span", {
            children: "Add prompt [DEV]"
          })
        })
      }), lm("div", {
        className: Ne({
          rootClass: "ui-automations-caption-slot",
          stylexStyles: h1e(),
          className: "automations-caption-slot"
        }).className,
        children: M !== void 0 ? lm(uv, {
          variant: "warning",
          message: M
        }) : !k && x !== void 0 ? lm(pan, {
          state: x,
          activeSuggestionCount: I,
          activeSuggestionLabels: R,
          showWarningOverride: P,
          showDeveloperRequestId: Z
        }) : k ? null : lm(uv, {
          variant: "hint",
          message: "Type @ for tools, / for commands"
        })
      })]
    })]
  });
}
i(oci, "PromptsSection"), Li();
var yOi = {
  base: {
    kaIpWk: "ui-1m7fhj7",
    kWkggS: "ui-f1vpex",
    kLKAdn: "ui-oyc9vk",
    kpe85a: "ui-1jkygx",
    kGO01o: "ui-2lprc",
    kE3dHu: "ui-1o7kk3e",
    kGVxlE: "ui-zvx7k4",
    $$css: !0
  }
};
function sci() {
  return yOi.base;
}
i(sci, "automationsStatCardStyleForProps");
var wOi = {
  base: {
    kMwMTN: "ui-19aaqeu",
    kGuDYH: "ui-fifm61",
    kLWn49: "ui-1d3mw78",
    $$css: !0
  }
};
function cci() {
  return wOi.base;
}
i(cci, "automationsStatCardLabelStyleForProps");
var _Oi = {
  base: {
    keoZOQ: "ui-1om1abp",
    kAzted: "ui-jwf9q1",
    kMwMTN: "ui-1wd3ewq",
    kGuDYH: "ui-19d36u7",
    kLWn49: "ui-19v9tvf",
    $$css: !0
  }
};
function lci() {
  return _Oi.base;
}
i(lci, "automationsStatCardValueStyleForProps");
function Q0e(r) {
  const e = Vki(10),
    {
      label: a,
      children: s
    } = r;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Ne({
    rootClass: "ui-automations-stat-card",
    stylexStyles: sci(),
    className: "automations-stat-card"
  }), e[0] = l) : l = e[0];
  const u = l.className;
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = Ne({
    rootClass: "ui-automations-stat-card__label",
    stylexStyles: cci(),
    className: "automations-stat-card__label"
  }), e[1] = p) : p = e[1];
  let m;
  e[2] !== a ? (m = gJn("div", {
    className: p.className,
    children: a
  }), e[2] = a, e[3] = m) : m = e[3];
  let b;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (b = Ne({
    rootClass: "ui-automations-stat-card__value",
    stylexStyles: lci(),
    className: "automations-stat-card__value"
  }), e[4] = b) : b = e[4];
  let g;
  e[5] !== s ? (g = gJn("div", {
    className: b.className,
    children: s
  }), e[5] = s, e[6] = g) : g = e[6];
  let _;
  return e[7] !== m || e[8] !== g ? (_ = Zki("div", {
    className: u,
    children: [m, g]
  }), e[7] = m, e[8] = g, e[9] = _) : _ = e[9], _;
}
i(Q0e, "StatCard"), zo(), Li(), td();
var vOi = {
  base: {
    kVAEAm: "ui-7wzq59",
    k87sOh: "ui-13vifvy",
    kY2c9j: "ui-1355qak",
    kHBbk8: "ui-c8icb0",
    k1xSpc: "ui-78zum5",
    kmuXW: "ui-2lah0s",
    kWkggS: "ui-y2pxbc",
    kmkexE: "ui-4qwxf0",
    kqrdQj: "ui-5t8hh9",
    $$css: !0
  }
};
function uci() {
  return vOi.base;
}
i(uci, "automationsStickyToolbarStyleForProps");
var kOi = {
    static: {
      kVAEAm: "ui-1uhb9sk",
      $$css: !0
    }
  },
  xOi = {
    base: {
      k1xSpc: "ui-78zum5",
      kzqmXN: "ui-h8yej3",
      kZKoxP: "ui-1vqgdyp",
      kmuXW: "ui-2lah0s",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-ehausa",
      keoZOQ: "ui-dj266r",
      km5ZXQ: "ui-ack27t",
      k1K539: "ui-at24cr",
      koQZXg: "ui-8x9d4c",
      kLKAdn: "ui-exx8yu",
      kpe85a: "ui-1yxiud8",
      kGO01o: "ui-18d9i69",
      kE3dHu: "ui-1o7kk3e",
      $$css: !0
    }
  };
function dci() {
  return xOi.base;
}
i(dci, "automationsStickyToolbarInnerStyleForProps");
var pci = Xki(null);
function kBe(r) {
  const {
    overflowY: e
  } = getComputedStyle(r);
  return e === "auto" || e === "scroll";
}
i(kBe, "isScrollable");
function mci(r) {
  let e = r?.parentElement ?? null;
  for (; e;) {
    if (kBe(e)) return e;
    e = e.parentElement;
  }
  return null;
}
i(mci, "findScrollParent");
function fci(r) {
  const e = r.nextElementSibling;
  if (e instanceof HTMLElement && kBe(e)) return e;
  let a = r.parentElement;
  for (; a;) {
    const s = a.querySelector(".automations-panel-scroll") ?? a.querySelector("[data-automations-scroll]");
    if (s instanceof HTMLElement && kBe(s)) return s;
    a = a.parentElement;
  }
  return null;
}
i(fci, "findAutomationsScrollContainer");
function hci(r) {
  return r.kind === "single" ? [r.element] : [r.leading, r.trailing];
}
i(hci, "portalTargetElements");
function gci(r) {
  const e = Kki(38),
    {
      children: a,
      leadingContent: s,
      trailingContent: l,
      rootStyle: u,
      disableSticky: p
    } = r,
    m = p === void 0 ? !1 : p,
    b = Yki(pci),
    g = Qki(null),
    [_, k] = e3i(!1);
  let x, C;
  e[0] !== m || e[1] !== b ? (x = i(() => {
    if (m) return;
    if (b !== null) {
      const H = b.kind === "single" ? b.element : b.leading,
        Z = hci(b),
        V = fci(H);
      if (V === null) return;
      const K = i(() => {
        const X = V.scrollTop > 0;
        for (const J of Z) X ? J.setAttribute("data-stuck", "true") : J.removeAttribute("data-stuck");
      }, "handleScroll");
      return V.addEventListener("scroll", K, {
        passive: !0
      }), K(), () => {
        V.removeEventListener("scroll", K);
        for (const X of Z) X.removeAttribute("data-stuck");
      };
    }
    const B = mci(g.current),
      F = B ?? window,
      q = i(() => {
        const H = B ? B.scrollTop > 0 : window.scrollY > 0;
        k(Z => Z === H ? Z : H);
      }, "handleScroll_0");
    return F.addEventListener("scroll", q, {
      passive: !0
    }), q(), () => F.removeEventListener("scroll", q);
  }, "t2"), C = [b, m], e[0] = m, e[1] = b, e[2] = x, e[3] = C) : (x = e[2], C = e[3]), Jki(x, C);
  let E;
  e[4] !== a || e[5] !== s || e[6] !== l ? (E = KAt(ZAt, {
    children: [s, a, l]
  }), e[4] = a, e[5] = s, e[6] = l, e[7] = E) : E = e[7];
  const A = E;
  if (b !== null) {
    if (b.kind === "single") {
      let Z;
      return e[8] !== A || e[9] !== b.element ? (Z = VAt(A, b.element), e[8] = A, e[9] = b.element, e[10] = Z) : Z = e[10], Z;
    }
    let B;
    e[11] !== a || e[12] !== s ? (B = KAt(ZAt, {
      children: [s, a]
    }), e[11] = a, e[12] = s, e[13] = B) : B = e[13];
    let F;
    e[14] !== b.leading || e[15] !== B ? (F = VAt(B, b.leading), e[14] = b.leading, e[15] = B, e[16] = F) : F = e[16];
    let q;
    e[17] !== b.trailing || e[18] !== l ? (q = l != null ? VAt(l, b.trailing) : null, e[17] = b.trailing, e[18] = l, e[19] = q) : q = e[19];
    let H;
    return e[20] !== F || e[21] !== q ? (H = KAt(ZAt, {
      children: [F, q]
    }), e[20] = F, e[21] = q, e[22] = H) : H = e[22], H;
  }
  let $, I, R;
  e[23] !== m || e[24] !== u ? ($ = _n(uci(), m && kOi.static, u), I = g, R = Wr(m ? void 0 : "ui-automations-sticky-toolbar", $.className, "automations-sticky-toolbar"), e[23] = m, e[24] = u, e[25] = $, e[26] = I, e[27] = R) : ($ = e[25], I = e[26], R = e[27]);
  const M = m ? void 0 : _,
    P = $.style;
  let j;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (j = Ne({
    rootClass: "ui-automations-sticky-toolbar__inner",
    stylexStyles: dci(),
    className: "automations-sticky-toolbar__inner"
  }), e[28] = j) : j = e[28];
  let L;
  e[29] !== A || e[30] !== j.className ? (L = bJn("div", {
    className: j.className,
    children: A
  }), e[29] = A, e[30] = j.className, e[31] = L) : L = e[31];
  let z;
  return e[32] !== $.style || e[33] !== L || e[34] !== I || e[35] !== R || e[36] !== M ? (z = bJn("div", {
    ref: I,
    className: R,
    "data-stuck": M,
    style: P,
    children: L
  }), e[32] = $.style, e[33] = L, e[34] = I, e[35] = R, e[36] = M, e[37] = z) : z = e[37], z;
}
i(gci, "StickyToolbar"), Aa(), Li(), td();
var man = {
    base: {
      kysU6D: "ui-jyslct",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kWqL5O: "ui-gfja2r",
      kSWEuD: "ui-11pwa6s",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kZ1KPB: "ui-yj58a3",
      k4WBpm: "ui-1b16gh4",
      kWkggS: "ui-jbqb8w",
      kMwMTN: "ui-1heor9g",
      kVVagm: "ui-ln7xf2",
      k9WMMc: "ui-16tdsg8",
      kkrTdU: "ui-1ypdohk",
      kYPGJ8: "ui-tgyt42",
      $$css: !0
    }
  },
  bci = {
    spin: {
      kmuXW: "ui-2lah0s",
      k44tkh: "ui-1q3qbx4",
      kyAemX: "ui-1esw782",
      ko0y90: "ui-a4qsjk",
      $$css: !0
    },
    dialogTitle: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-ehausa",
      $$css: !0
    }
  },
  COi = {
    base: {
      kaIpWk: "ui-1m7fhj7",
      kWkggS: "ui-doowgk",
      $$css: !0
    }
  },
  SOi = {
    base: {
      kaIpWk: "ui-1043rbw",
      kLKAdn: "ui-oyc9vk",
      kpe85a: "ui-1jkygx",
      kGO01o: "ui-2lprc",
      kE3dHu: "ui-1o7kk3e",
      kWkggS: "ui-pj9qch",
      kMwMTN: "ui-3v2sks",
      kMv6JI: "ui-ul7cyv",
      kGuDYH: "ui-1j6dyjg",
      kLWn49: "ui-1ksxc8v",
      kXHlph: "ui-w2csxc",
      khDVqt: "ui-1sdyfia",
      $$css: !0
    }
  },
  EOi = {
    base: {
      kVAEAm: "ui-1n2onr6",
      $$css: !0
    }
  },
  AOi = {
    base: {
      kVAEAm: "ui-10l6tqk",
      k87sOh: "ui-1epp9v1",
      kCIrl2: "ui-1qo02jc",
      kLKAdn: "ui-f6zju3",
      kpe85a: "ui-g31tg3",
      kGO01o: "ui-cnij5n",
      kE3dHu: "ui-43mhey",
      kaIpWk: "ui-1e1y6u3",
      kWkggS: "ui-pj9qch",
      kMwMTN: "ui-4b2ntj",
      kSiTet: "ui-g01cxk ui-6hc9ts ui-xoqj5e",
      kmkexE: "ui-1xgicu4",
      kGzVvX: "ui-1vm225t",
      kDPRdz: "ui-xs50az",
      $$css: !0
    }
  },
  TOi = {
    base: {
      k1K539: "ui-14q74kp",
      kMwMTN: "ui-4b2ntj",
      kGuDYH: "ui-fifm61",
      kLWn49: "ui-1d3mw78",
      $$css: !0
    }
  },
  $Oi = {
    base: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-ehausa",
      k1K539: "ui-1vnbkiq",
      $$css: !0
    }
  },
  IOi = {
    base: {
      kzqmXN: "ui-1kky2od",
      kZKoxP: "ui-lup9mm",
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    }
  },
  NOi = {
    base: {
      kaIpWk: "ui-1e1y6u3",
      kLKAdn: "ui-493x5y",
      kpe85a: "ui-g31tg3",
      kGO01o: "ui-b6dno7",
      kE3dHu: "ui-43mhey",
      kWkggS: "ui-pj9qch",
      kGuDYH: "ui-1j6dyjg",
      kLWn49: "ui-1xxsxie",
      $$css: !0
    }
  },
  ROi = {
    base: {
      kLKAdn: "ui-13ly8rp",
      kpe85a: "ui-1jkygx",
      kGO01o: "ui-1xlntvz",
      kE3dHu: "ui-1o7kk3e",
      $$css: !0
    }
  },
  MOi = {
    base: {
      kMwMTN: "ui-19aaqeu",
      kGuDYH: "ui-4z9k3i",
      k63SB2: "ui-1yl5bsf",
      kLWn49: "ui-d4r4e8",
      $$css: !0
    }
  };
function yci() {
  return COi.base;
}
i(yci, "automationsWebhookPanelStyleForProps");
function fan() {
  return SOi.base;
}
i(fan, "automationsWebhookPanelCodeStyleForProps");
function han() {
  return EOi.base;
}
i(han, "automationsWebhookPanelCodeWrapStyleForProps");
function gan() {
  return AOi.base;
}
i(gan, "automationsWebhookPanelCopyButtonStyleForProps");
function wci() {
  return TOi.base;
}
i(wci, "automationsWebhookPanelDescriptionStyleForProps");
var POi = {
  base: {
    k1K539: "ui-1qaq26d",
    kMwMTN: "ui-4b2ntj",
    kGuDYH: "ui-1j6dyjg",
    k63SB2: "ui-1yl5bsf",
    kLWn49: "ui-1xxsxie",
    $$css: !0
  }
};
function ban() {
  return POi.base;
}
i(ban, "automationsWebhookPanelFieldLabelStyleForProps");
var jOi = {
  base: {
    k1xSpc: "ui-78zum5",
    kzqmXN: "ui-h8yej3",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-l56j7k",
    kOIVth: "ui-ehausa",
    kaIpWk: "ui-1043rbw",
    kLKAdn: "ui-oyc9vk",
    kpe85a: "ui-1jkygx",
    kGO01o: "ui-2lprc",
    kE3dHu: "ui-1o7kk3e",
    kWkggS: "ui-pj9qch",
    kMwMTN: "ui-19aaqeu",
    kGuDYH: "ui-1j6dyjg",
    k63SB2: "ui-1yl5bsf",
    kLWn49: "ui-1xxsxie",
    kmkexE: "ui-qd5s71",
    kGzVvX: "ui-6ff8kc",
    kWCcOm: "ui-ijokvz",
    $$css: !0
  }
};
function _ci() {
  return jOi.base;
}
i(_ci, "automationsWebhookPanelGenerateStyleForProps");
function vci() {
  return $Oi.base;
}
i(vci, "automationsWebhookPanelHeaderStyleForProps");
function kci() {
  return IOi.base;
}
i(kci, "automationsWebhookPanelHeaderIconStyleForProps");
var LOi = {
  base: {
    kzqmXN: "ui-smyaan",
    kZKoxP: "ui-1kpxq89",
    $$css: !0
  }
};
function sU() {
  return LOi.base;
}
i(sU, "automationsWebhookPanelIconSmStyleForProps");
function xci() {
  return NOi.base;
}
i(xci, "automationsWebhookPanelInlineCodeStyleForProps");
function Cci() {
  return ROi.base;
}
i(Cci, "automationsWebhookPanelInnerStyleForProps");
var DOi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-ehausa",
    $$css: !0
  }
};
function Sci() {
  return DOi.base;
}
i(Sci, "automationsWebhookPanelSectionsStyleForProps");
function Eci() {
  return MOi.base;
}
i(Eci, "automationsWebhookPanelTitleStyleForProps");
var FOi = {
  base: {
    kzqmXN: "ui-w4jnvo",
    kZKoxP: "ui-1qx5ct2",
    kMwMTN: "ui-1m3z5z6",
    $$css: !0
  }
};
function Aci() {
  return FOi.base;
}
i(Aci, "automationsWebhookPanelTitleIconStyleForProps");
function Tci(r) {
  const e = t3i(53),
    {
      agentId: a,
      endpoint: s,
      writeClipboardText: l,
      createWebhookApiKey: u,
      isCreatingApiKey: p,
      isTeamAdmin: m
    } = r,
    b = p === void 0 ? !1 : p,
    g = m === void 0 ? !1 : m,
    [_, k] = XAt(null),
    x = n3i(null),
    [C, E] = XAt(null),
    [A, $] = XAt(!1),
    I = `Authorization: Bearer ${C ?? "<YOUR_API_KEY>"}`;
  let R;
  e[0] !== l ? (R = i((Ue, et) => {
    l(Ue).then(() => {
      k(et), x.current && clearTimeout(x.current), x.current = setTimeout(() => k(null), 2e3);
    }).catch($ci);
  }, "t3"), e[0] = l, e[1] = R) : R = e[1];
  const M = R;
  let P;
  e[2] !== a || e[3] !== u ? (P = i(() => {
    u !== void 0 && u(a, "automations-webhook").then(Ue => {
      Ue?.apiKey && E(Ue.apiKey);
    });
  }, "t4"), e[2] = a, e[3] = u, e[4] = P) : P = e[4];
  const j = P;
  let L;
  e[5] !== j || e[6] !== g ? (L = i(() => {
    if (!g) {
      $(!0);
      return;
    }
    j();
  }, "t5"), e[5] = j, e[6] = g, e[7] = L) : L = e[7];
  const z = L;
  let B;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (B = Ne({
    rootClass: "ui-automations-webhook-panel",
    stylexStyles: yci(),
    className: "automations-webhook-panel"
  }), e[8] = B) : B = e[8];
  const F = B.className;
  let q;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (q = Ne({
    rootClass: "ui-automations-webhook-panel__inner",
    stylexStyles: Cci(),
    className: "automations-webhook-panel__inner"
  }), e[9] = q) : q = e[9];
  const H = q.className;
  let Z;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (Z = Ne({
    rootClass: "ui-automations-webhook-panel__header",
    stylexStyles: vci(),
    className: "automations-webhook-panel__header"
  }), e[10] = Z) : Z = e[10];
  let V, K;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (V = Jk("div", {
    className: Z.className,
    children: [Zh(Mn, {
      name: "link",
      size: "base",
      className: Ne({
        rootClass: "ui-automations-webhook-panel__header-icon",
        stylexStyles: kci(),
        className: "automations-webhook-panel__header-icon"
      }).className
    }), Zh("span", {
      className: Ne({
        rootClass: "ui-automations-webhook-panel__title",
        stylexStyles: Eci(),
        className: "automations-webhook-panel__title"
      }).className,
      children: "Configure Webhooks"
    })]
  }), K = Ne({
    rootClass: "ui-automations-webhook-panel__description",
    stylexStyles: wci(),
    className: "automations-webhook-panel__description"
  }), e[11] = V, e[12] = K) : (V = e[11], K = e[12]);
  let X, J;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (X = Jk("p", {
    className: K.className,
    children: ["Trigger this automation from any external service using a", " ", Zh("code", {
      className: Ne({
        rootClass: "ui-automations-webhook-panel__inline-code",
        stylexStyles: xci(),
        className: "automations-webhook-panel__inline-code"
      }).className,
      children: "POST"
    }), " ", "request. The webhook payload is forwarded to the automation run context."]
  }), J = Ne({
    rootClass: "ui-automations-webhook-panel__sections",
    stylexStyles: Sci(),
    className: "automations-webhook-panel__sections"
  }), e[13] = X, e[14] = J) : (X = e[13], J = e[14]);
  const te = J.className;
  let ne, ie;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (ne = Zh("div", {
    className: Ne({
      rootClass: "ui-automations-webhook-panel__field-label",
      stylexStyles: ban(),
      className: "automations-webhook-panel__field-label"
    }).className,
    children: "Endpoint"
  }), ie = Wr(Ne({
    rootClass: "ui-automations-webhook-panel__code-wrap",
    stylexStyles: han(),
    className: "automations-webhook-panel__code-wrap"
  }).className, "ui--default-marker"), e[15] = ne, e[16] = ie) : (ne = e[15], ie = e[16]);
  let W;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (W = Ne({
    rootClass: "ui-automations-webhook-panel__code",
    stylexStyles: fan(),
    className: "automations-webhook-panel__code"
  }), e[17] = W) : W = e[17];
  let oe;
  e[18] !== s ? (oe = Zh("pre", {
    className: W.className,
    children: s
  }), e[18] = s, e[19] = oe) : oe = e[19];
  let le;
  e[20] !== s || e[21] !== M ? (le = i(() => M(s, "endpoint"), "t20"), e[20] = s, e[21] = M, e[22] = le) : le = e[22];
  let Q;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (Q = Ne({
    rootClass: "ui-automations-button-reset",
    stylexStyles: [man.base, gan()],
    className: "automations-button-reset automations-webhook-panel__copy-button"
  }), e[23] = Q) : Q = e[23];
  let ce;
  e[24] !== _ ? (ce = _ === "endpoint" ? Zh(Mn, {
    name: "check",
    size: "sm",
    className: Ne({
      rootClass: "ui-automations-webhook-panel__icon-sm",
      stylexStyles: sU(),
      className: "automations-webhook-panel__icon-sm"
    }).className
  }) : Zh(Mn, {
    name: "copy",
    size: "sm",
    className: Ne({
      rootClass: "ui-automations-webhook-panel__icon-sm",
      stylexStyles: sU(),
      className: "automations-webhook-panel__icon-sm"
    }).className
  }), e[24] = _, e[25] = ce) : ce = e[25];
  let de;
  e[26] !== le || e[27] !== ce ? (de = Zh("button", {
    type: "button",
    onClick: le,
    className: Q.className,
    "aria-label": "Copy webhook endpoint",
    children: ce
  }), e[26] = le, e[27] = ce, e[28] = de) : de = e[28];
  let pe;
  e[29] !== oe || e[30] !== de ? (pe = Jk("div", {
    children: [ne, Jk("div", {
      className: ie,
      "data-automations-webhook-code-wrap": "",
      children: [oe, de]
    })]
  }), e[29] = oe, e[30] = de, e[31] = pe) : pe = e[31];
  let ye;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (ye = Zh("div", {
    className: Ne({
      rootClass: "ui-automations-webhook-panel__field-label",
      stylexStyles: ban(),
      className: "automations-webhook-panel__field-label"
    }).className,
    children: "Authorization header"
  }), e[32] = ye) : ye = e[32];
  let ue;
  e[33] !== I || e[34] !== _ || e[35] !== u || e[36] !== C || e[37] !== M || e[38] !== z || e[39] !== b ? (ue = Jk("div", {
    children: [ye, C !== null ? Jk("div", {
      className: Wr(Ne({
        rootClass: "ui-automations-webhook-panel__code-wrap",
        stylexStyles: han(),
        className: "automations-webhook-panel__code-wrap"
      }).className, "ui--default-marker"),
      "data-automations-webhook-code-wrap": "",
      children: [Zh("pre", {
        className: Ne({
          rootClass: "ui-automations-webhook-panel__code",
          stylexStyles: fan(),
          className: "automations-webhook-panel__code"
        }).className,
        children: I
      }), Zh("button", {
        type: "button",
        onClick: () => M(I, "authorization"),
        className: Ne({
          rootClass: "ui-automations-button-reset",
          stylexStyles: [man.base, gan()],
          className: "automations-button-reset automations-webhook-panel__copy-button"
        }).className,
        "aria-label": "Copy webhook authorization header",
        children: _ === "authorization" ? Zh(Mn, {
          name: "check",
          size: "sm",
          className: Ne({
            rootClass: "ui-automations-webhook-panel__icon-sm",
            stylexStyles: sU(),
            className: "automations-webhook-panel__icon-sm"
          }).className
        }) : Zh(Mn, {
          name: "copy",
          size: "sm",
          className: Ne({
            rootClass: "ui-automations-webhook-panel__icon-sm",
            stylexStyles: sU(),
            className: "automations-webhook-panel__icon-sm"
          }).className
        })
      })]
    }) : Zh("button", {
      type: "button",
      onClick: z,
      disabled: b || u === void 0,
      className: Ne({
        rootClass: "ui-automations-button-reset",
        stylexStyles: [man.base, _ci()],
        className: "automations-button-reset automations-webhook-panel__generate"
      }).className,
      children: b ? Jk(yJn, {
        children: [Zh(Mn, {
          name: "spinner",
          size: "sm",
          className: Ne({
            rootClass: "ui-automations-webhook-panel__icon-sm",
            stylexStyles: [sU(), bci.spin],
            className: "automations-webhook-panel__icon-sm automations-spin"
          }).className
        }), "Generating..."]
      }) : Jk(yJn, {
        children: [Zh(Mn, {
          name: "key",
          size: "sm",
          className: Ne({
            rootClass: "ui-automations-webhook-panel__icon-sm",
            stylexStyles: sU(),
            className: "automations-webhook-panel__icon-sm"
          }).className
        }), "Generate authorization header"]
      })
    })]
  }), e[33] = I, e[34] = _, e[35] = u, e[36] = C, e[37] = M, e[38] = z, e[39] = b, e[40] = ue) : ue = e[40];
  let ge;
  e[41] !== pe || e[42] !== ue ? (ge = Jk("div", {
    className: H,
    children: [V, X, Jk("div", {
      className: te,
      children: [pe, ue]
    })]
  }), e[41] = pe, e[42] = ue, e[43] = ge) : ge = e[43];
  let we;
  e[44] === Symbol.for("react.memo_cache_sentinel") ? (we = Ne({
    rootClass: "ui-automations-webhook-dialog-title",
    stylexStyles: bci.dialogTitle,
    className: "automations-webhook-dialog-title"
  }), e[44] = we) : we = e[44];
  let Ce, Ae;
  e[45] === Symbol.for("react.memo_cache_sentinel") ? (Ce = Zh(u3, {
    title: Jk("span", {
      className: we.className,
      children: [Zh(Mn, {
        name: "shield",
        size: "base",
        className: Ne({
          rootClass: "ui-automations-webhook-panel__title-icon",
          stylexStyles: Aci(),
          className: "automations-webhook-panel__title-icon"
        }).className
      }), "Admin Required"]
    }),
    description: "Generating an authorization header requires admin privileges. Please contact a team admin to generate the webhook authorization header for you."
  }), Ae = Zh(l3, {}), e[45] = Ce, e[46] = Ae) : (Ce = e[45], Ae = e[46]);
  let Se;
  e[47] === Symbol.for("react.memo_cache_sentinel") ? (Se = Zh(q4, {
    children: Zh($a, {
      variant: "secondary",
      onClick: () => $(!1),
      children: "Close"
    })
  }), e[47] = Se) : Se = e[47];
  let je;
  e[48] !== A ? (je = Jk(rd, {
    open: A,
    onOpenChange: $,
    children: [Ce, Ae, Se]
  }), e[48] = A, e[49] = je) : je = e[49];
  let He;
  return e[50] !== ge || e[51] !== je ? (He = Jk("div", {
    className: F,
    children: [ge, je]
  }), e[50] = ge, e[51] = je, e[52] = He) : He = e[52], He;
}
i(Tci, "WebhookConfigPanel");
function $ci() {}
i($ci, "_temp");
var OOi = ["private", "team", "team_editable", "team_editable_user", "team_visible"];
Aa(), Li();
var zOi = {
  base: {
    k1xSpc: "ui-3nfvp2",
    k7Eaqz: "ui-euugli",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-11twubx",
    $$css: !0
  }
};
function Ici() {
  return zOi.base;
}
i(Ici, "automationsHeaderTargetButtonContentStyleForProps");
var BOi = {
  base: {
    kmuXW: "ui-2lah0s",
    $$css: !0
  }
};
function Nci() {
  return BOi.base;
}
i(Nci, "automationsHeaderTargetButtonIconStyleForProps");
var qOi = {
  base: {
    k1xSpc: "ui-78zum5",
    k7Eaqz: "ui-euugli",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-1oot3zn",
    $$css: !0
  }
};
function Rci() {
  return qOi.base;
}
i(Rci, "automationsTestModalBodyStyleForProps");
var UOi = {
  base: {
    k7Eaqz: "ui-euugli",
    ks0D6T: "ui-193iq5w",
    $$css: !0
  }
};
function Mci() {
  return UOi.base;
}
i(Mci, "automationsTestModalBranchTargetStyleForProps");
var GOi = {
  base: {
    kB7OPa: "ui-9f619",
    k1xSpc: "ui-78zum5",
    kzqmXN: "ui-h8yej3",
    kZKoxP: "ui-10w6t97",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-1qughib",
    kEafiO: "ui-178xt8z",
    kPef9Z: "ui-13fuv20",
    kLZC3w: "ui-1w002xl",
    kWqL5O: "ui-s1s249",
    kSWEuD: "ui-32b0ac",
    k26BEO: "ui-1ppb01f",
    kt9PQ7: "ui-so031l",
    kfdmCh: "ui-1q0q8m5",
    kL6WhQ: "ui-1g95lbd",
    kZ1KPB: "ui-e0pwq",
    k4WBpm: "ui-19ypqd9",
    kaZRDh: "ui-fektcw",
    kaIpWk: "ui-1043rbw",
    kWkggS: "ui-jbqb8w",
    kLKAdn: "ui-exx8yu",
    kpe85a: "ui-16b7oty",
    kGO01o: "ui-18d9i69",
    kE3dHu: "ui-o7x2bt",
    kMwMTN: "ui-1wd3ewq",
    kMv6JI: "ui-jb2p0i",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-1fc57z9",
    kkrTdU: "ui-1ypdohk",
    kI3sdo: "ui-1a2a7pz",
    kmkexE: "ui-pd0tk5",
    kaVNsj: "ui-1g5a2ak",
    kOJeXU: "ui-bddc4d",
    $$css: !0
  }
};
function Pci() {
  return GOi.base;
}
i(Pci, "automationsTestModalDropdownStyleForProps");
var WOi = {
  base: {
    kmuXW: "ui-2lah0s",
    kMwMTN: "ui-4b2ntj",
    $$css: !0
  }
};
function jci() {
  return WOi.base;
}
i(jci, "automationsTestModalDropdownIconStyleForProps");
var HOi = {
  base: {
    k1xSpc: "ui-78zum5",
    k7Eaqz: "ui-euugli",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-pkkfsy",
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kg5iWk: "ui-lyipyv",
    k8aIck: "ui-jlip5",
    kqG3fB: "ui-kyw5k8",
    $$css: !0
  }
};
function Lci() {
  return HOi.base;
}
i(Lci, "automationsTestModalDropdownLabelStyleForProps");
var VOi = {
  base: {
    k1xSpc: "ui-3nfvp2",
    ks0D6T: "ui-193iq5w",
    kGNEyG: "ui-6s0dn4",
    kEafiO: "ui-178xt8z",
    kPef9Z: "ui-13fuv20",
    kLZC3w: "ui-1w002xl",
    kWqL5O: "ui-s1s249",
    kSWEuD: "ui-32b0ac",
    k26BEO: "ui-1ppb01f",
    kt9PQ7: "ui-so031l",
    kfdmCh: "ui-1q0q8m5",
    kL6WhQ: "ui-1g95lbd",
    kZ1KPB: "ui-e0pwq",
    k4WBpm: "ui-19ypqd9",
    kaZRDh: "ui-fektcw",
    kaIpWk: "ui-1043rbw",
    kWkggS: "ui-flfp0o",
    kLKAdn: "ui-f6zju3",
    kpe85a: "ui-16b7oty",
    kGO01o: "ui-cnij5n",
    kE3dHu: "ui-o7x2bt",
    kMwMTN: "ui-1wd3ewq",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-1fc57z9",
    $$css: !0
  }
};
function Dci() {
  return VOi.base;
}
i(Dci, "automationsTestModalEnvPillStyleForProps");
var ZOi = {
  base: {
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kg5iWk: "ui-lyipyv",
    k8aIck: "ui-jlip5",
    kqG3fB: "ui-kyw5k8",
    $$css: !0
  }
};
function Fci() {
  return ZOi.base;
}
i(Fci, "automationsTestModalEnvPillTextStyleForProps");
var KOi = {
  base: {
    k1xSpc: "ui-78zum5",
    kwnvtZ: "ui-1a02dak",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-11twubx",
    k7Eaqz: "ui-euugli",
    kqYdga: "ui-xirhbc",
    kW0zDU: "ui-1g6pph",
    $$css: !0
  }
};
function Oci() {
  return KOi.base;
}
i(Oci, "automationsTestModalEnvRowStyleForProps");
var XOi = {
  base: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-1cy8zhl",
    kjj79g: "ui-1qughib",
    kOIVth: "ui-ehausa",
    kEafiO: "ui-178xt8z",
    kPef9Z: "ui-13fuv20",
    kLZC3w: "ui-1dzbbm0",
    kWqL5O: "ui-s1s249",
    kSWEuD: "ui-32b0ac",
    k26BEO: "ui-pczu2a",
    kt9PQ7: "ui-so031l",
    kfdmCh: "ui-1q0q8m5",
    kL6WhQ: "ui-1kz400p",
    kZ1KPB: "ui-e0pwq",
    k4WBpm: "ui-19ypqd9",
    kaZRDh: "ui-1mjpuqh",
    kaIpWk: "ui-1043rbw",
    kWkggS: "ui-ia6czg",
    kLKAdn: "ui-13ly8rp",
    kpe85a: "ui-16b7oty",
    kGO01o: "ui-1xlntvz",
    kE3dHu: "ui-o7x2bt",
    keoZOQ: "ui-1e66mq1",
    k1K539: "ui-14q74kp",
    $$css: !0
  }
};
function zci() {
  return XOi.base;
}
i(zci, "automationsTestModalErrorStyleForProps");
var YOi = {
  base: {
    k1xSpc: "ui-3nfvp2",
    kmuXW: "ui-2lah0s",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-l56j7k",
    kaIpWk: "ui-1e1y6u3",
    kLKAdn: "ui-493x5y",
    kpe85a: "ui-14ndyrl",
    kGO01o: "ui-b6dno7",
    kE3dHu: "ui-1e7ydrk",
    kMwMTN: "ui-jz5xfr",
    kWkggS: "ui-jbqb8w",
    kEafiO: "ui-972fbf",
    kPef9Z: "ui-1ejq31n",
    kWqL5O: "ui-gfja2r",
    kSWEuD: "ui-11pwa6s",
    kt9PQ7: "ui-1qhh985",
    kfdmCh: "ui-1sy0etr",
    kZ1KPB: "ui-yj58a3",
    k4WBpm: "ui-1b16gh4",
    kkrTdU: "ui-1ypdohk",
    kmkexE: "ui-vcpnt5",
    kDPRdz: "ui-15ytwcw",
    $$css: !0
  }
};
function Bci() {
  return YOi.base;
}
i(Bci, "automationsTestModalErrorDismissStyleForProps");
var JOi = {
  base: {
    kUk6DE: "ui-98rzlu",
    kMwMTN: "ui-jz5xfr",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-d4r4e8",
    $$css: !0
  }
};
function qci() {
  return JOi.base;
}
i(qci, "automationsTestModalErrorMessageStyleForProps");
var QOi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-pkkfsy",
    $$css: !0
  }
};
function Uci() {
  return QOi.base;
}
i(Uci, "automationsTestModalFieldStyleForProps");
var ezi = {
  base: {
    kMwMTN: "ui-19aaqeu",
    kGuDYH: "ui-fifm61",
    k63SB2: "ui-1yl5bsf",
    kLWn49: "ui-1d3mw78",
    $$css: !0
  }
};
function Gci() {
  return ezi.base;
}
i(Gci, "automationsTestModalFieldLabelStyleForProps");
var tzi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-1oot3zn",
    $$css: !0
  }
};
function N3() {
  return tzi.base;
}
i(N3, "automationsTestModalFieldStackStyleForProps");
var nzi = {
  base: {
    kMwMTN: "ui-4b2ntj",
    kGuDYH: "ui-fifm61",
    kLWn49: "ui-1d3mw78",
    $$css: !0
  }
};
function eye() {
  return nzi.base;
}
i(eye, "automationsTestModalHintStyleForProps");