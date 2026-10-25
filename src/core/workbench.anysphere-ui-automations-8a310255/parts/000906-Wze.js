function Wze({
  value: r,
  onChange: e,
  placeholder: a = "Agent instructions; Type @ for tools, / for commands...",
  rows: s = 8,
  editorStyle: l,
  readOnly: u = !1,
  existingActionTypes: p = [],
  onAddAction: m,
  workflowActions: b = [],
  availableMcpServers: g = [],
  onAddMcpAction: _,
  onBlur: k,
  evidenceHighlights: x,
  commands: C = []
}) {
  const E = _Y(null),
    [A, $] = N$e(null),
    I = A?.type ?? null,
    R = P4(De => {
      if (De === null) {
        $(null);
        return;
      }
      const Ze = {
        type: De
      };
      $(Ge => Ge?.type === De ? Ge : Ze);
    }, []),
    [M, P] = N$e({
      x: 0,
      y: 0
    }),
    [j, L] = N$e(""),
    [z, B] = N$e({
      basis: {
        menuIdentity: null,
        query: "",
        orderedVisibleOptionIds: []
      },
      selectedIndex: 0
    }),
    F = _Y(!1),
    q = _Y(!1),
    H = _Y(0),
    Z = _Y(0),
    V = P4(De => sii(De, Z), []),
    K = C,
    X = ES(() => new Set(K.map(De => De.name.toLowerCase())), [K]),
    J = ES(() => x?.join("\0") ?? "", [x]),
    te = _Y({
      key: "",
      value: void 0
    });
  te.current.key !== J && (te.current = {
    key: J,
    value: x
  });
  const ne = te.current.value,
    ie = ES(() => {
      const De = new Set();
      for (const Ze of b) {
        if (Ze.action.kind !== "mcp") continue;
        const Ge = Ze.action.server?.name;
        Ge && De.add(Ge);
      }
      return De;
    }, [b]),
    W = ES(() => {
      const De = x1e.map(at => ({
          id: `action-${at}`,
          label: A1[at].label,
          actionType: at
        })),
        Ze = b.filter(at => at.action.kind === "mcp").map(at => {
          const Me = at.action.kind === "mcp" ? at.action.server?.name ?? "MCP" : "MCP";
          return {
            id: `action-mcp-${at.id}`,
            label: `MCP: ${Me}`,
            actionType: "mcp",
            mentionType: at.id
          };
        }),
        Ge = g.filter(at => !ie.has(at.name)).map(at => ({
          id: `available-mcp-${at.id}`,
          label: `MCP: ${at.name}`,
          actionType: "mcp",
          mentionType: `mcp:${at.name}`,
          mcpServer: at
        }));
      return [...De, ...Ze, ...Ge];
    }, [b, g, ie]),
    oe = ES(() => K.map(De => ({
      id: `cmd-${De.name}`,
      name: De.name,
      description: De.description,
      source: De.source,
      sourceLabel: De.sourceLabel,
      itemType: De.itemType
    })), [K]),
    le = ES(() => {
      if (!j) return W;
      const De = j.toLowerCase();
      return W.filter(Ze => Ze.label.toLowerCase().split(/\s+/).some(at => at.startsWith(De)));
    }, [W, j]),
    Q = ES(() => {
      let De = oe;
      if (j) {
        const at = j.toLowerCase();
        De = oe.filter(Me => Me.name.toLowerCase().includes(at) || Me.description?.toLowerCase().includes(at));
      }
      const Ze = De.filter(at => at.itemType !== "skill"),
        Ge = De.filter(at => at.itemType === "skill");
      return [...Ze, ...Ge];
    }, [oe, j]),
    ce = ES(() => I === "action" ? le : I === "slashCommand" ? Q : [], [I, le, Q]),
    de = ES(() => ce.map(De => De.id), [ce]),
    pe = ES(() => ({
      menuIdentity: A,
      query: j,
      orderedVisibleOptionIds: de
    }), [A, de, j]),
    ye = Gze(z.basis, pe);
  ye || B({
    basis: pe,
    selectedIndex: 0
  });
  const ue = ye ? z.selectedIndex : 0,
    ge = P4(De => {
      B(Ze => {
        const Ge = Gze(Ze.basis, pe) ? Ze.selectedIndex : 0,
          at = De(Ge);
        return Ze.selectedIndex === at && Gze(Ze.basis, pe) ? Ze : {
          basis: pe,
          selectedIndex: at
        };
      });
    }, [pe]);
  I$e(() => {
    if (!E.current || F.current) return;
    Uze(E.current);
    const De = eU(E.current),
      Ze = H.current === 0 && X.size > 0;
    H.current = X.size, (De !== r || Ze) && uii(E.current, r, X, V), Ern(E.current, r), Srn(ne) && q.current === !1 && Crn(E.current, ne);
  }, [r, X, ne, V]);
  const we = P4(() => {
    const De = E.current;
    if (!De) return;
    De.scrollHeight > De.clientHeight ? De.dataset.scrollFade = "true" : delete De.dataset.scrollFade;
  }, []);
  I$e(() => {
    const De = E.current;
    if (!De) return;
    we();
    const Ze = new ResizeObserver(we);
    return Ze.observe(De), () => Ze.disconnect();
  }, [we]);
  const Ce = P4(() => {
      if (!E.current) return;
      Uze(E.current), F.current = !0;
      const De = eU(E.current);
      Ern(E.current, De), e(De), F.current = !1;
      const Ze = window.getSelection();
      if (!Ze || Ze.rangeCount === 0) {
        R(null);
        return;
      }
      const Ge = Ze.getRangeAt(0),
        at = Ge.startContainer;
      if (at.nodeType !== Node.TEXT_NODE) {
        R(null);
        return;
      }
      const Me = at.textContent || "",
        We = Ge.startOffset,
        re = Me.substring(0, We),
        Je = re.lastIndexOf("/");
      if (Je !== -1) {
        const lt = re.substring(Je + 1),
          Fe = Je > 0 ? Me[Je - 1] : " ";
        if ((Fe === " " || Fe === `
` || Je === 0) && !lt.includes(" ")) {
          const ze = Ge.getBoundingClientRect();
          P({
            x: ze.left,
            y: ze.bottom
          }), L(lt), R("slashCommand");
          return;
        }
      }
      const rt = re.lastIndexOf("@");
      if (rt !== -1) {
        const lt = re.substring(rt + 1),
          Fe = rt > 0 ? Me[rt - 1] : " ";
        if ((Fe === " " || Fe === `
` || rt === 0) && !lt.includes(" ")) {
          const ze = Ge.getBoundingClientRect();
          P({
            x: ze.left,
            y: ze.bottom
          }), L(lt), R("action");
          return;
        }
      }
      R(null), L(""), we();
    }, [e, R, we]),
    Ae = P4((De, Ze, Ge) => {
      if (!E.current) return;
      const at = window.getSelection();
      if (!at || at.rangeCount === 0) return;
      const Me = at.getRangeAt(0),
        We = Me.startContainer;
      if (We.nodeType !== Node.TEXT_NODE) return;
      const re = We.textContent || "",
        Je = Me.startOffset,
        lt = re.substring(0, Je).lastIndexOf(De);
      if (lt === -1) return;
      const Fe = re.substring(0, lt),
        ze = re.substring(Je),
        Re = We.parentNode;
      if (!Re) return;
      const vt = document.createTextNode(Fe),
        Rt = document.createTextNode(` ${ze}`);
      Re.insertBefore(vt, We), Re.insertBefore(Ze, We), Re.insertBefore(Rt, We), Re.removeChild(We);
      const ht = document.createRange();
      ht.setStart(Rt, 1), ht.collapse(!0), at.removeAllRanges(), at.addRange(ht), F.current = !0, e(eU(E.current)), F.current = !1, Ge?.(), R(null), L("");
    }, [e, R]),
    Se = P4(De => {
      const Ze = krn(De.label, De.mentionType ?? De.actionType, V),
        Ge = De.mcpServer !== void 0,
        at = Ge || !p.includes(De.actionType);
      Ae("@", Ze, () => {
        Ge && _ ? _(De.mcpServer) : m && at && m(De.actionType);
      });
      const Me = De.mentionType ?? De.actionType;
      at ? setTimeout(() => V(Me), 150) : requestAnimationFrame(() => V(Me));
    }, [Ae, m, _, p, V]),
    je = P4(De => {
      const Ze = xrn(De.name);
      Ae("/", Ze);
    }, [Ae]),
    He = P4(De => {
      E.current && (De.remove(), F.current = !0, e(eU(E.current)), F.current = !1);
    }, [e]),
    Ue = P4(De => {
      if (De.key === "Backspace" || De.key === "Delete") {
        const Ge = window.getSelection();
        if (Ge && Ge.rangeCount > 0 && Ge.isCollapsed) {
          const at = Ge.getRangeAt(0),
            Me = at.startContainer;
          if (Me.nodeType === Node.TEXT_NODE) {
            const We = at.startOffset;
            if (De.key === "Backspace" && We === 0 && Zee(Me.previousSibling)) {
              De.preventDefault(), He(Me.previousSibling);
              return;
            }
            if (De.key === "Delete" && We === (Me.textContent?.length ?? 0) && Zee(Me.nextSibling)) {
              De.preventDefault(), He(Me.nextSibling);
              return;
            }
          }
          if (Me === E.current) {
            const We = Array.from(Me.childNodes),
              re = at.startOffset;
            if (De.key === "Backspace" && re > 0 && Zee(We[re - 1])) {
              De.preventDefault(), He(We[re - 1]);
              return;
            }
            if (De.key === "Delete" && re < We.length && Zee(We[re])) {
              De.preventDefault(), He(We[re]);
              return;
            }
          }
        }
      }
      if (I === null || ce.length === 0) return;
      const Ze = Math.min(ue, ce.length - 1);
      switch (De.key) {
        case "ArrowDown":
          De.preventDefault(), ge(Ge => (Ge + 1) % ce.length);
          break;
        case "ArrowUp":
          De.preventDefault(), ge(Ge => (Ge - 1 + ce.length) % ce.length);
          break;
        case "Enter":
        case "Tab":
          {
            De.preventDefault();
            const Ge = ce[Ze];
            if (Ge === void 0) break;
            I === "action" ? Se(Ge) : I === "slashCommand" && je(Ge);
            break;
          }
        case "Escape":
          De.preventDefault(), R(null);
          break;
      }
    }, [I, ce, ue, Se, je, He, R, ge]);
  I$e(() => {
    if (I === null) return;
    const De = i(Ge => {
      Ge.target instanceof Element && Ge.target.closest('[data-component="menu-popup"]') || R(null);
    }, "handleScroll");
    window.addEventListener("scroll", De, {
      capture: !0,
      passive: !0
    });
    const Ze = E.current;
    return Ze?.addEventListener("scroll", De, {
      passive: !0
    }), () => {
      window.removeEventListener("scroll", De, {
        capture: !0
      }), Ze?.removeEventListener("scroll", De);
    };
  }, [I, R]);
  const et = s * 24,
    ut = I !== null && ce.length > 0,
    nt = I !== null && ce.length === 0 && j !== "",
    Ve = P4(De => {
      De || (R(null), L(""));
    }, [R]),
    Ie = P4((De, Ze) => {
      if (Ze) return Ze;
      switch (De) {
        case "team":
          return "Team";
        case "repo":
          return "Repo";
        case "plugin":
          return "Plugin";
        default:
          return "Global";
      }
    }, []);
  return MT("div", {
    className: Ne({
      rootClass: "ui-automations-prompt-editor-root",
      stylexStyles: nFi.base,
      className: "automations-prompt-editor-root"
    }).className,
    children: [AS("div", {
      ref: E,
      role: "textbox",
      "aria-multiline": "true",
      "aria-readonly": u,
      tabIndex: u ? void 0 : 0,
      contentEditable: !u,
      onInput: u ? void 0 : Ce,
      onKeyDown: u ? void 0 : Ue,
      onFocus: u ? void 0 : () => {
        q.current = !0, E.current !== null && Uze(E.current);
      },
      onBlur: u ? void 0 : () => {
        q.current = !1, k?.(), E.current !== null && Srn(x) && Crn(E.current, x);
      },
      onPaste: u ? void 0 : De => {
        De.preventDefault(), E.current !== null && oii(E.current, De.clipboardData.getData("text/plain")) && Ce();
      },
      "aria-placeholder": u ? void 0 : a,
      "data-placeholder": u ? void 0 : a,
      className: Ne({
        rootClass: "ui-automations-prompt-editor",
        stylexStyles: [tFi.base, u && aFi.base, l],
        className: ["automations-prompt-editor", u ? "automations-prompt-editor--readonly" : ""].filter(Boolean).join(" ")
      }).className,
      style: {
        minHeight: et
      }
    }), MT(Bi, {
      open: ut || nt,
      onOpenChange: Ve,
      virtualFocus: !0,
      activeIndex: ut ? ue : null,
      onActiveIndexChange: De => {
        De !== null && ge(() => De);
      },
      placement: "bottom-start",
      offset: 4,
      children: [AS(dii, {
        position: M
      }), MT(Bi.Content, {
        size: Vti,
        backdrop: !1,
        width: I === "slashCommand" ? 288 : 224,
        maxHeight: 256,
        children: [I === "action" && le.length > 0 && (() => {
          const De = le.filter(Ge => Ge.actionType !== "mcp"),
            Ze = le.filter(Ge => Ge.actionType === "mcp");
          return MT(HYn, {
            children: [De.length > 0 && AS(Bi.Section, {
              title: "Actions",
              children: De.map(Ge => AS(Bi.Item, {
                label: Ge.label,
                onSelect: () => Se(Ge),
                closeOnSelect: !1,
                children: Ge.label
              }, Ge.id))
            }), Ze.length > 0 && AS(Bi.Section, {
              title: "MCP Servers",
              children: Ze.map(Ge => AS(Bi.Item, {
                label: Ge.label,
                onSelect: () => Se(Ge),
                closeOnSelect: !1,
                children: Ge.label
              }, Ge.id))
            })]
          });
        })(), I === "action" && le.length === 0 && j && MT(Bi.EmptyState, {
          children: ['No actions match "', j, '"']
        }), I === "slashCommand" && Q.length > 0 && (() => {
          const De = Q.filter(Ge => Ge.itemType !== "skill"),
            Ze = Q.filter(Ge => Ge.itemType === "skill");
          return MT(HYn, {
            children: [De.length > 0 && AS(Bi.Section, {
              title: "Commands",
              children: De.map(Ge => MT(Bi.Item, {
                label: Ge.name,
                onSelect: () => je(Ge),
                closeOnSelect: !1,
                trailing: AS("span", {
                  className: Ne({
                    rootClass: "ui-automations",
                    stylexStyles: null,
                    className: "automations-mention-source-tag"
                  }).className,
                  children: Ie(Ge.source, Ge.sourceLabel)
                }),
                description: Ge.description,
                children: ["/", Ge.name]
              }, Ge.id))
            }), Ze.length > 0 && AS(Bi.Section, {
              title: "Skills",
              children: Ze.map(Ge => MT(Bi.Item, {
                label: Ge.name,
                onSelect: () => je(Ge),
                closeOnSelect: !1,
                trailing: AS("span", {
                  className: Ne({
                    rootClass: "ui-automations",
                    stylexStyles: null,
                    className: "automations-mention-source-tag"
                  }).className,
                  children: Ie(Ge.source)
                }),
                description: Ge.description,
                children: ["/", Ge.name]
              }, Ge.id))
            })]
          });
        })(), I === "slashCommand" && Q.length === 0 && j && MT(Bi.EmptyState, {
          children: ['No commands match "', j, '"']
        })]
      })]
    })]
  });
}
i(Wze, "PromptTextareaWithMentions");
var oFi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-1qqbgdy",
    $$css: !0
  }
};
function pii() {
  return oFi.base;
}
i(pii, "automationsMemoriesModalBodyStyleForProps");
var sFi = {
  base: {
    kskxy: "ui-3d5gib",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-dod15v",
    kVAM5u: "ui-qz0629",
    $$css: !0
  }
};
function mii() {
  return sFi.base;
}
i(mii, "automationsMemoriesModalEditorStyleForProps");
var cFi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-pkkfsy",
    $$css: !0
  }
};
function Arn() {
  return cFi.base;
}
i(Arn, "automationsMemoriesModalFieldStyleForProps");
var lFi = {
  base: {
    kLKAdn: "ui-exx8yu",
    kpe85a: "ui-17v7654",
    kGO01o: "ui-18d9i69",
    kE3dHu: "ui-1lfpczk",
    kMwMTN: "ui-19aaqeu",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-d4r4e8",
    $$css: !0
  }
};
function Trn() {
  return lFi.base;
}
i(Trn, "automationsMemoriesModalFieldLabelStyleForProps");
var uFi = {
  base: {
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-d4r4e8",
    kMwMTN: "ui-4b2ntj",
    $$css: !0
  }
};
function $rn() {
  return uFi.base;
}
i($rn, "automationsMemoriesModalInlineMessageStyleForProps");
var dFi = {
  base: {
    kAzted: "ui-i3av73",
    kVAM5u: "ui-qz0629",
    kMwMTN: "ui-4b2ntj",
    $$css: !0
  }
};
function Irn() {
  return dFi.base;
}
i(Irn, "automationsMemoriesModalPlaceholderBoxStyleForProps");
var pFi = {
  base: {
    kMwMTN: "ui-jz5xfr",
    $$css: !0
  }
};
function fii() {
  return pFi.base;
}
i(fii, "automationsMemoriesModalPlaceholderBoxErrorStyleForProps");
var mFi = {
  base: {
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-d4r4e8",
    kMwMTN: "ui-4b2ntj",
    $$css: !0
  }
};
function hii() {
  return mFi.base;
}
i(hii, "automationsMemoriesModalStatusStyleForProps");
var fFi = {
  base: {
    kMwMTN: "ui-1f5xtb",
    $$css: !0
  }
};
function gii() {
  return fFi.base;
}
i(gii, "automationsMemoriesModalStatusErrorStyleForProps");
var hFi = {
  base: {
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
    kLKAdn: "ui-1gv78wz",
    kpe85a: "ui-17v7654",
    kGO01o: "ui-1cea8gx",
    kE3dHu: "ui-1lfpczk",
    kMwMTN: "ui-1wd3ewq",
    kGuDYH: "ui-4z9k3i",
    kKX8nH: "ui-1j61x8r",
    k63SB2: "ui-20ajya",
    kLWn49: "ui-1fc57z9",
    k8Qsv1: "ui-ltfok3",
    k4mVRr: "ui-vmrr65",
    kL3a3j: "ui-1a9ecnp",
    k5T3Qt: "ui-1uvtmcs",
    kWC4TW: "ui-1owu3us",
    $$css: !0
  }
};
function Nrn() {
  return hFi.base;
}
i(Nrn, "automationsTextFieldStyleForProps");
var gFi = {
    data: [],
    isLoading: !1,
    error: null,
    refetch: i(async () => {}, "refetch")
  },
  bFi = {
    data: null,
    isLoading: !1,
    error: null,
    refetch: i(async () => {}, "refetch")
  },
  yFi = {
    mutate: i(() => {}, "mutate"),
    mutateAsync: i(async () => {
      throw new Error("Automation memory updates are not available");
    }, "mutateAsync"),
    isPending: !1,
    error: null
  },
  wFi = {
    mutate: i(() => {}, "mutate"),
    mutateAsync: i(async () => {
      throw new Error("Automation memory deletes are not available");
    }, "mutateAsync"),
    isPending: !1,
    error: null
  };
function bii(r, e) {
  return gFi;
}
i(bii, "useDisabledAutomationMemories");
function yii() {
  return bFi;
}
i(yii, "useDisabledAutomationMemory");
function wii() {
  return yFi;
}
i(wii, "useDisabledUpdateAutomationMemory");
function _ii() {
  return wFi;
}
i(_ii, "useDisabledDeleteAutomationMemory");
var z0e = {
  kind: "idle"
};
function vii(r, e) {
  return e !== null ? e : r[0]?.file ?? null;
}
i(vii, "canonicalizeSelectedFile");
function kii(r) {
  switch (r.kind) {
    case "idle":
    case "pending":
      return null;
    case "delete-confirmation":
      return {
        message: "Click Confirm delete to delete this memory file.",
        status: "error"
      };
    case "outcome":
      return {
        message: r.message,
        status: r.status
      };
    case "conflict":
      return {
        message: "Memory changed elsewhere. Loaded latest content.",
        status: "error"
      };
    default:
      return r;
  }
}
i(kii, "getMemoryFeedbackPresentation");
function xii(r) {
  const e = zYn(12),
    {
      automationId: a,
      memoryEnabled: s,
      isConfigOpen: l,
      onConfigOpenChange: u,
      commands: p
    } = r,
    m = L0(),
    b = m.useAutomationMemories !== void 0 && m.useAutomationMemory !== void 0 && m.useUpdateAutomationMemory !== void 0 && m.useDeleteAutomationMemory !== void 0;
  if (s && a !== null) {
    let x;
    return e[0] !== a || e[1] !== p || e[2] !== l || e[3] !== b || e[4] !== u || e[5] !== m ? (x = Hh(Sii, {
      automationId: a,
      commands: p,
      isConfigOpen: l,
      memoryRuntimeAvailable: b,
      onConfigOpenChange: u,
      runtime: m
    }, a), e[0] = a, e[1] = p, e[2] = l, e[3] = b, e[4] = u, e[5] = m, e[6] = x) : x = e[6], x;
  }
  if (!l) return null;
  const g = b ? s !== !0 ? "Memory tool is disabled for this automation" : "Save this automation to enable and configure memory notes" : "Memory configuration is not available in this surface.";
  let _;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (_ = [], e[7] = _) : _ = e[7];
  let k;
  return e[8] !== p || e[9] !== g || e[10] !== u ? (k = Hh(Hze, {
    kind: "empty",
    commands: p,
    isLoadingFiles: !1,
    memoryFiles: _,
    modalMessage: g,
    onConfigOpenChange: u,
    onSelectedFileChange: Cii
  }), e[8] = p, e[9] = g, e[10] = u, e[11] = k) : k = e[11], k;
}
i(xii, "MemoriesSection");
function Cii() {}
i(Cii, "_temp");
function Sii({
  automationId: r,
  commands: e,
  isConfigOpen: a,
  memoryRuntimeAvailable: s,
  onConfigOpenChange: l,
  runtime: u
}) {
  const p = u.useAutomationMemories ?? bii,
    {
      data: m = [],
      isLoading: b,
      error: g
    } = p(r, !0),
    [_, k] = S$e(null),
    x = bY(new Map()),
    [C, E] = S$e(() => new Map()),
    A = bY(!0);
  RAt(() => (A.current = !0, () => {
    A.current = !1;
  }), []);
  const $ = cme((z, B) => {
      if (x.current.has(z)) return null;
      const F = {
        operation: B
      };
      return x.current.set(z, F), E(q => {
        const H = new Map(q);
        return H.set(z, B), H;
      }), F;
    }, []),
    I = cme((z, B) => x.current.get(z) !== B ? !1 : (x.current.delete(z), A.current && E(F => {
      if (!F.has(z)) return F;
      const q = new Map(F);
      return q.delete(z), q;
    }), !0), []),
    R = BYn(() => vii(m, _), [m, _]);
  R !== _ && k(R);
  const M = cme(z => {
      k(z);
    }, []),
    P = cme(z => {
      k(z[0]?.file ?? null);
    }, []),
    j = R !== null && !m.some(z => z.file === R),
    L = s ? g !== null ? "Failed to load memory files. Please try again later." : R === null && m.length === 0 && !b ? "No memory files yet. The agent will create notes after it runs." : null : "Memory configuration is not available in this surface.";
  return R !== null ? Hh(Eii, {
    automationId: r,
    commands: e,
    isConfigOpen: a,
    isLoadingFiles: b,
    memoryFiles: m,
    modalMessage: L,
    onBeginOperation: $,
    onCompleteOperation: I,
    onConfigOpenChange: l,
    onDeleted: P,
    onSelectedFileChange: M,
    pendingOperation: C.get(R) ?? null,
    runtime: u,
    selectedFile: R,
    selectedFileMissing: j
  }, R) : a ? Hh(Hze, {
    kind: "empty",
    commands: e,
    isLoadingFiles: b,
    memoryFiles: m,
    modalMessage: L,
    onConfigOpenChange: l,
    onSelectedFileChange: M
  }) : null;
}
i(Sii, "EnabledAutomationMemorySession");
function Eii({
  automationId: r,
  commands: e,
  isConfigOpen: a,
  isLoadingFiles: s,
  memoryFiles: l,
  modalMessage: u,
  onBeginOperation: p,
  onCompleteOperation: m,
  onConfigOpenChange: b,
  onDeleted: g,
  onSelectedFileChange: _,
  pendingOperation: k,
  runtime: x,
  selectedFile: C,
  selectedFileMissing: E
}) {
  const A = x.useAutomationMemory ?? yii,
    {
      data: $,
      isLoading: I,
      error: R
    } = A({
      automationId: r,
      file: C,
      enabled: !0
    }),
    M = x.useUpdateAutomationMemory ?? wii,
    P = x.useDeleteAutomationMemory ?? _ii,
    j = M(),
    L = P(),
    [z, B] = S$e(() => $?.content ?? ""),
    [F, q] = S$e(z0e),
    H = bY(!0),
    Z = bY($),
    V = bY(null),
    K = bY(E);
  RAt(() => (H.current = !0, () => {
    H.current = !1;
  }), []), RAt(() => {
    E && (K.current = !0), Z.current = $, $ != null && (K.current || B($.content), q(le => le.kind === "idle" || le.kind === "pending" ? le : V.current === $.content ? (V.current = null, le) : (V.current = null, z0e)));
  }, [$, E]);
  const X = BYn(() => $ == null ? !1 : z !== $.content, [z, $]),
    J = i(le => {
      if (!H.current) return null;
      const Q = p(C, le);
      return Q === null ? null : (q({
        kind: "pending",
        operation: le
      }), Q);
    }, "beginOperation"),
    te = i(le => m(C, le) && H.current, "completeOperation"),
    ne = i(() => {
      $ != null && (K.current = !1, V.current = null, B($.content), q(z0e));
    }, "handleReset"),
    ie = cme(le => {
      V.current = null, B(le), q(Q => Q.kind === "pending" ? Q : z0e);
    }, []),
    W = i(async () => {
      if ($ == null) return;
      const le = J("save");
      if (le !== null) try {
        const Q = await j.mutateAsync({
          automationId: r,
          file: C,
          content: z,
          version: $.version
        });
        if (!te(le)) return;
        if (V.current = Z.current === $ ? Q.content : null, K.current = !1, Q.conflict) {
          B(Q.content), q({
            kind: "conflict",
            operation: le.operation
          });
          return;
        }
        q({
          kind: "outcome",
          operation: le.operation,
          status: "success",
          message: "Memory saved"
        });
      } catch (Q) {
        if (!te(le)) return;
        V.current = null, q({
          kind: "outcome",
          operation: le.operation,
          status: "error",
          message: Q instanceof Error ? Q.message : "Failed to save"
        });
      }
    }, "handleSave"),
    oe = i(async () => {
      if ($ == null) return;
      if (F.kind !== "delete-confirmation") {
        q({
          kind: "delete-confirmation"
        });
        return;
      }
      const le = J("delete");
      if (le !== null) try {
        const Q = await L.mutateAsync({
          automationId: r,
          file: C,
          version: $.version
        });
        if (!te(le)) return;
        if (Q.conflict) {
          V.current = Z.current === $ ? Q.content : null, K.current = !1, B(Q.content), q({
            kind: "conflict",
            operation: le.operation
          });
          return;
        }
        q(z0e), x.toast.success("Memory deleted"), g(Q.files);
      } catch (Q) {
        if (!te(le)) return;
        V.current = null, q({
          kind: "outcome",
          operation: le.operation,
          status: "error",
          message: Q instanceof Error ? Q.message : "Failed to delete"
        });
      }
    }, "handleDelete");
  return a ? Hh(Hze, {
    kind: "file",
    commands: e,
    draftContent: z,
    feedback: F,
    isDirty: X,
    isLoadingFiles: s,
    isLoadingMemory: I,
    memoryData: $,
    memoryError: R,
    memoryFiles: l,
    modalMessage: u,
    pendingOperation: k,
    onConfigOpenChange: b,
    onDelete: oe,
    onDraftContentChange: ie,
    onReset: ne,
    onSave: W,
    onSelectedFileChange: _,
    selectedFile: C,
    selectedFileMissing: E
  }) : null;
}
i(Eii, "MemoryFileSession");
function Hze(r) {
  const e = zYn(62),
    a = r.kind === "file" ? r.selectedFile : null;
  let s;
  e[0] !== r.feedback || e[1] !== r.kind ? (s = r.kind === "file" ? kii(r.feedback) : null, e[0] = r.feedback, e[1] = r.kind, e[2] = s) : s = e[2];
  const l = s,
    u = r.kind === "file" ? r.pendingOperation : null;
  let p;
  e[3] !== r.kind || e[4] !== r.memoryFiles || e[5] !== r.selectedFile || e[6] !== r.selectedFileMissing ? (p = r.memoryFiles.map(Aii), r.kind === "file" && r.selectedFileMissing && p.unshift({
    value: r.selectedFile,
    label: r.selectedFile,
    disabled: !0
  }), e[3] = r.kind, e[4] = r.memoryFiles, e[5] = r.selectedFile, e[6] = r.selectedFileMissing, e[7] = p) : p = e[7];
  let m;
  e[8] !== r ? (m = i(z => {
    z || r.onConfigOpenChange(!1);
  }, "t1"), e[8] = r, e[9] = m) : m = e[9];
  let b;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (b = Hh(u3, {
    title: "Memory Notes",
    description: "View and edit files the agent keeps in memories/",
    children: Hh(rd.Close, {})
  }), e[10] = b) : b = e[10];
  let g;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (g = Ne({
    rootClass: "ui-automations-memories-modal__body",
    stylexStyles: pii(),
    className: "automations-memories-modal__body"
  }), e[11] = g) : g = e[11];
  const _ = g.className;
  let k;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (k = Ne({
    rootClass: "ui-automations-memories-modal__field",
    stylexStyles: Arn(),
    className: "automations-memories-modal__field"
  }), e[12] = k) : k = e[12];
  let x;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (x = Hh("label", {
    className: Ne({
      rootClass: "ui-automations-memories-modal__field-label",
      stylexStyles: Trn(),
      className: "automations-memories-modal__field-label"
    }).className,
    htmlFor: "automation-memory-file-select",
    children: "File"
  }), e[13] = x) : x = e[13];
  const C = r.memoryFiles.length === 0 || r.isLoadingFiles,
    E = r.isLoadingFiles ? "Loading..." : "Select a file";
  let A;
  e[14] !== p || e[15] !== r.onSelectedFileChange || e[16] !== a || e[17] !== C || e[18] !== E ? (A = vY("div", {
    className: k.className,
    children: [x, Hh(eii, {
      id: "automation-memory-file-select",
      "aria-label": "Memory file",
      value: a,
      onValueChange: r.onSelectedFileChange,
      options: p,
      disabled: C,
      placeholder: E,
      variant: "outline",
      hug: !1,
      matchAnchorWidth: !0
    })]
  }), e[14] = p, e[15] = r.onSelectedFileChange, e[16] = a, e[17] = C, e[18] = E, e[19] = A) : A = e[19];
  let $;
  e[20] !== r.modalMessage ? ($ = r.modalMessage !== null && Hh("p", {
    className: Ne({
      rootClass: "ui-automations-memories-modal__inline-message",
      stylexStyles: $rn(),
      className: "automations-memories-modal__inline-message"
    }).className,
    children: r.modalMessage
  }), e[20] = r.modalMessage, e[21] = $) : $ = e[21];
  let I;
  e[22] !== u || e[23] !== r ? (I = r.kind === "file" && r.selectedFileMissing && vY(Bvi, {
    children: [Hh("p", {
      className: Ne({
        rootClass: "ui-automations-memories-modal__inline-message",
        stylexStyles: $rn(),
        className: "automations-memories-modal__inline-message"
      }).className,
      children: r.memoryFiles.length === 0 ? "This memory file was removed elsewhere. Your unsaved draft is preserved. No other memory files are available." : "This memory file was removed elsewhere. Your unsaved draft is preserved. Choose another file to discard it."
    }), r.memoryFiles.length === 0 && Hh($a, {
      type: "button",
      variant: "outline",
      size: "sm",
      disabled: u !== null,
      onClick: () => r.onSelectedFileChange(null),
      children: "Discard draft"
    })]
  }), e[22] = u, e[23] = r, e[24] = I) : I = e[24];
  let R;
  e[25] !== u || e[26] !== r.commands || e[27] !== r.draftContent || e[28] !== r.isLoadingMemory || e[29] !== r.kind || e[30] !== r.memoryError || e[31] !== r.modalMessage || e[32] !== r.onDraftContentChange || e[33] !== r.selectedFileMissing ? (R = r.kind === "file" && (r.modalMessage === null || r.selectedFileMissing) && vY("div", {
    className: Ne({
      rootClass: "ui-automations-memories-modal__field",
      stylexStyles: Arn(),
      className: "automations-memories-modal__field"
    }).className,
    children: [Hh("span", {
      className: Ne({
        rootClass: "ui-automations-memories-modal__field-label",
        stylexStyles: Trn(),
        className: "automations-memories-modal__field-label"
      }).className,
      children: "Content"
    }), !r.selectedFileMissing && r.isLoadingMemory ? Hh("div", {
      className: Ne({
        rootClass: "ui-automations-text-field",
        stylexStyles: [Nrn(), Irn()],
        className: "automations-text-field automations-memories-modal__placeholder-box"
      }).className,
      children: "Loading..."
    }) : !r.selectedFileMissing && r.memoryError !== null ? Hh("div", {
      className: Ne({
        rootClass: "ui-automations-text-field",
        stylexStyles: [Nrn(), Irn(), fii()],
        className: "automations-text-field automations-memories-modal__placeholder-box automations-memories-modal__placeholder-box--error"
      }).className,
      children: "Failed to load memory content. Please try again later."
    }) : Hh(Wze, {
      value: r.draftContent,
      onChange: r.onDraftContentChange,
      placeholder: "Add memory notes...",
      rows: 6,
      editorStyle: mii(),
      commands: r.commands,
      readOnly: u !== null
    })]
  }), e[25] = u, e[26] = r.commands, e[27] = r.draftContent, e[28] = r.isLoadingMemory, e[29] = r.kind, e[30] = r.memoryError, e[31] = r.modalMessage, e[32] = r.onDraftContentChange, e[33] = r.selectedFileMissing, e[34] = R) : R = e[34];
  let M;
  e[35] !== l || e[36] !== r.kind || e[37] !== r.modalMessage || e[38] !== r.selectedFileMissing ? (M = r.kind === "file" && (r.modalMessage === null || r.selectedFileMissing) && l !== null && Hh("p", {
    className: Ne({
      rootClass: "ui-automations-memories-modal__status",
      stylexStyles: [hii(), l.status === "error" && gii()],
      className: `automations-memories-modal__status ${l.status === "error" ? "automations-memories-modal__status--error" : ""}`
    }).className,
    children: l.message
  }), e[35] = l, e[36] = r.kind, e[37] = r.modalMessage, e[38] = r.selectedFileMissing, e[39] = M) : M = e[39];
  let P;
  e[40] !== $ || e[41] !== I || e[42] !== R || e[43] !== M || e[44] !== A ? (P = Hh(l3, {
    children: vY("div", {
      className: _,
      children: [A, $, I, R, M]
    })
  }), e[40] = $, e[41] = I, e[42] = R, e[43] = M, e[44] = A, e[45] = P) : P = e[45];
  let j;
  e[46] !== u || e[47] !== r.feedback || e[48] !== r.isDirty || e[49] !== r.isLoadingMemory || e[50] !== r.kind || e[51] !== r.memoryData || e[52] !== r.modalMessage || e[53] !== r.onDelete || e[54] !== r.onReset || e[55] !== r.onSave || e[56] !== r.selectedFileMissing ? (j = r.kind === "file" && (r.modalMessage === null || r.selectedFileMissing) ? vY(q4, {
    children: [Hh($a, {
      type: "button",
      variant: "outline",
      size: "md",
      className: Ne({
        rootClass: "ui-automations-row-button",
        stylexStyles: qC(),
        className: "automations-row-button"
      }).className,
      onClick: r.onReset,
      disabled: r.isLoadingMemory || u !== null || !r.isDirty,
      children: "Reset"
    }), Hh($a, {
      type: "button",
      variant: "outline",
      size: "md",
      className: Ne({
        rootClass: "ui-automations-row-button",
        stylexStyles: qC(),
        className: "automations-row-button"
      }).className,
      onClick: r.onDelete,
      disabled: r.isLoadingMemory || u !== null || r.isDirty || r.selectedFileMissing || r.memoryData === null || r.memoryData === void 0,
      children: u === "delete" ? "Deleting..." : r.feedback.kind === "delete-confirmation" ? "Confirm delete" : "Delete"
    }), Hh($a, {
      type: "button",
      size: "md",
      className: Ne({
        rootClass: "ui-automations-row-button",
        stylexStyles: qC(),
        className: "automations-row-button"
      }).className,
      onClick: r.onSave,
      disabled: r.isLoadingMemory || u !== null || r.selectedFileMissing || !r.isDirty,
      children: u === "save" ? "Saving..." : "Save"
    })]
  }) : null, e[46] = u, e[47] = r.feedback, e[48] = r.isDirty, e[49] = r.isLoadingMemory, e[50] = r.kind, e[51] = r.memoryData, e[52] = r.modalMessage, e[53] = r.onDelete, e[54] = r.onReset, e[55] = r.onSave, e[56] = r.selectedFileMissing, e[57] = j) : j = e[57];
  let L;
  return e[58] !== m || e[59] !== P || e[60] !== j ? (L = vY(rd, {
    open: !0,
    size: "xl",
    "data-block-global-shortcuts": "Escape",
    onOpenChange: m,
    children: [b, P, j]
  }), e[58] = m, e[59] = P, e[60] = j, e[61] = L) : L = e[61], L;
}
i(Hze, "MemoriesModal");
function Aii(r) {
  return {
    value: r.file,
    label: r.file
  };
}
i(Aii, "_temp2"), Aa(), Li();
function _Fi(r) {
  return r;
}
i(_Fi, "getPoolDisplayName");
function Rrn(r) {
  const e = r?.trim();
  return e && e.length > 0 ? e : void 0;
}
i(Rrn, "normalizeWorkerName");
function Kee(r) {
  return Rrn(r.displayName) || Rrn(r.labels?.find(e => e.key === "name")?.value) || r.workerId;
}
i(Kee, "getWorkerDisplayName");
function Tii(r) {
  const e = Kee(r).trim();
  return e.split("#")[0]?.trim() || e;
}
i(Tii, "getWorkerHostName");
function Mrn(r) {
  const e = r?.trim() ?? "";
  return e.length === 0 ? "/workspace" : e.replace(/\/+$/, "");
}
i(Mrn, "normalizePrivateWorkerWorkspacePath");
function $ii(r) {
  const e = Kee(r),
    a = Tii(r),
    s = Mrn(r.workspaceRootPath);
  if (s === "/workspace") return {
    directoryLabel: e,
    workerLabel: void 0,
    fullLabel: e
  };
  const l = s.split("/").filter(Boolean).at(-1) || s;
  return {
    directoryLabel: l,
    workerLabel: a,
    fullLabel: `${l} ${a}`
  };
}
i($ii, "getPrivateWorkerMenuDisplayParts");
function Prn(r) {
  return $ii(r).fullLabel;
}
i(Prn, "getPrivateWorkerMenuDisplayName");