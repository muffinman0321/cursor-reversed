function uNw(t, e, n, i) {
  const {
      alert: r
    } = XGe(),
    s = ien(n);
  s.current = n;
  const o = ien(t);
  o.current = t;
  const a = ien(i);
  a.current = i;
  const l = ien(null),
    c = ien([]),
    u = ien([]),
    d = ien(void 0),
    h = lMs(() => Object.entries(t), [t]),
    p = lMs(() => h.map(([M]) => M), [h]),
    f = lMs(() => new Map(p.map((M, N) => [M, N])), [p]),
    g = lMs(() => cNw(p), [p]),
    _ = KKe((M, N) => {
      (N === void 0 || d.current !== N) && (c.current = [...c.current.slice(-bRv + 1), o.current], u.current = [], a.current?.()), d.current = N, e(M);
    }, [e]),
    b = KKe(M => {
      d.current = void 0, _(oNw(o.current, M));
    }, [_]),
    y = KKe((M, N) => {
      _(cMs(o.current, M, N), M);
    }, [_]),
    S = KKe(M => {
      d.current === M && (d.current = void 0);
    }, []),
    k = KKe(() => {
      const M = c.current;
      return M.length === 0 ? !1 : (d.current = void 0, c.current = M.slice(0, -1), u.current = [...u.current, o.current], e(M[M.length - 1]), !0);
    }, [e]),
    w = KKe(() => {
      const M = u.current;
      return M.length === 0 ? !1 : (d.current = void 0, u.current = M.slice(0, -1), c.current = [...c.current, o.current], e(M[M.length - 1]), !0);
    }, [e]),
    T = KKe((M, N) => {
      const O = aNw(o.current, M, N);
      if (O.outcome === "applied") {
        _(O.nextState);
        return;
      }
      const U = z4i(N);
      r({
        title: `Convert to ${U.label}?`,
        description: "The current value cannot be preserved and the field will be empty.",
        suggestedAction: {
          label: "Convert",
          action: ({
            dismiss: j
          }) => {
            _(cMs(o.current, M, rRv(N))), j();
          }
        }
      });
    }, [_, r]),
    I = KKe(M => {
      const N = o.current,
        O = hRv(M, N[M]);
      l.current = {
        serializedText: O,
        entries: [[M, N[M]]]
      }, s.current.writeText(O).catch(() => {}), b({
        type: "remove",
        key: M
      });
    }, [b]),
    A = KKe(M => {
      const N = o.current,
        O = hRv(M, N[M]);
      l.current = {
        serializedText: O,
        entries: [[M, N[M]]]
      }, s.current.writeText(O).catch(() => {});
    }, []),
    P = KKe(M => {
      s.current.readText().then(N => {
        const O = l.current;
        if (O?.serializedText === N) {
          b({
            type: "insert_after",
            afterKey: M,
            entries: O.entries
          });
          return;
        }
        const U = lNw(N);
        U && b({
          type: "insert_after",
          afterKey: M,
          entries: U
        });
      }).catch(() => {
        const N = l.current;
        N && b({
          type: "insert_after",
          afterKey: M,
          entries: N.entries
        });
      });
    }, [b]);
  return {
    entries: h,
    keys: p,
    keyIndexMap: f,
    labelColumnWidth: g,
    dispatch: b,
    changeType: T,
    cutProperty: I,
    copyProperty: A,
    pasteProperty: P,
    setTextProperty: y,
    endTextEdit: S,
    undo: k,
    redo: w
  };
}
var pRv,
  ztc,
  Vtc,
  mRv,
  fRv,
  gRv,
  vRv,
  _Rv,
  bRv,
  dNw = L({
    "useFrontmatterActions.react.js"() {
      "use strict";

      E(), Rt(), dRv(), pRv = 20, ztc = 4, Vtc = 24, mRv = pRv + ztc + Vtc, fRv = 8, gRv = 7.5, vRv = 4, _Rv = 160 + Vtc + ztc, bRv = 100;
    }
  }),
  hNw = L({
    "SkillIconColorHeader.css"() {}
  });
import { useCallback as pNw } from "./react-runtime/react/esm-index-production.js";
import { jsx as yRv, jsxs as mNw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function fNw(t) {
  return typeof t == "string" && TRv.has(t);
}
function gNw(t) {
  return typeof t == "string" && ERv.has(t);
}
function SRv(t) {
  const e = t.icon,
    n = gNw(e) ? e : kRv,
    i = t.color,
    r = fNw(i) ? i : wRv;
  return {
    icon: n,
    colorId: r
  };
}
function vNw(t, e) {
  const n = SRv(t);
  if (e.icon !== n.icon) return {
    key: "icon",
    value: e.icon
  };
  if (e.colorId !== n.colorId) return {
    key: "color",
    value: e.colorId
  };
  if (t.icon !== void 0 && t.icon !== e.icon) return {
    key: "icon",
    value: e.icon
  };
  if (t.color !== void 0 && t.color !== e.colorId) return {
    key: "color",
    value: e.colorId
  };
}
function _Nw({
  frontmatter: t,
  onIconColorChange: e,
  onNameChange: n,
  onNameCommit: i
}) {
  const r = SRv(t),
    s = typeof t.name == "string" ? t.name : "",
    o = pNw(a => {
      n(a.target.value);
    }, [n]);
  return mNw("div", {
    className: "skill-icon-color-header",
    children: [yRv(xjr, {
      "aria-label": "Edit skill icon",
      onChange: e,
      value: r
    }), yRv(ww, {
      "aria-label": "Skill name",
      onBlur: i,
      onChange: o,
      placeholder: "Skill name",
      size: "lg",
      style: {
        fontSize: "16px",
        fontWeight: 500
      },
      type: "text",
      value: s,
      variant: "ghost"
    })]
  });
}
var kRv,
  wRv,
  CRv,
  TRv,
  ERv,
  bNw = L({
    "SkillIconColorHeader.react.js"() {
      "use strict";

      E(), Rt(), hNw(), kRv = "lightning", wRv = "default", CRv = ["default", "green", "cyan", "blue", "purple", "magenta", "orange", "yellow", "red", "brand"], TRv = new Set(CRv), ERv = new Set(UHe);
    }
  }),
  yNw = L({
    "MarkdownFrontmatterPanel.css"() {}
  });
import SNw, { useCallback as ZO, useEffect as uMs, useMemo as ren, useRef as V4i, useState as YKe } from "./react-runtime/react/esm-index-production.js";
import { jsx as cv, jsxs as eq, Fragment as kNw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function wNw(t) {
  return t < 1024 ? `${t}B` : t < 1024 * 1024 ? `${(t / 1024).toFixed(1)}KB` : `${(t / (1024 * 1024)).toFixed(1)}MB`;
}
function CNw({
  onCommit: t,
  onDelete: e,
  existingKeys: n
}) {
  const [i, r] = YKe(""),
    s = V4i(null),
    o = V4i(!1),
    a = i.trim().length > 0 && n.has(i.trim());
  uMs(() => {
    s.current?.focus();
  }, []);
  const l = ZO(() => {
    if (o.current) return;
    const c = i.trim();
    c.length > 0 && n.has(c) || (o.current = !0, c.length === 0 ? e() : t(c));
  }, [i, n, t, e]);
  return eq("div", {
    className: "fm-new-key",
    children: [cv("input", {
      "aria-invalid": a || void 0,
      className: "fm-key fm-key--editing",
      onBlur: l,
      onChange: c => r(c.target.value),
      onKeyDown: c => {
        c.key === "Enter" && (c.preventDefault(), l()), c.key === "Escape" && (c.preventDefault(), o.current = !0, e());
      },
      placeholder: "",
      ref: s,
      type: "text",
      value: i
    }), a && cv("span", {
      className: "fm-new-key__error",
      children: "Property already exists"
    })]
  });
}
function TNw({
  value: t,
  onChange: e,
  onEndEdit: n,
  placeholder: i
}) {
  const r = V4i(null),
    s = ZO(() => {
      const u = r.current;
      u && (u.style.height = "0", u.style.height = `${u.scrollHeight}px`);
    }, []);
  uMs(() => {
    s();
  }, [s, t]);
  const o = ZO(u => {
      u !== t && e(u);
    }, [e, t]),
    a = ZO(u => {
      o(u.target.value);
    }, [o]),
    l = ZO(() => {
      o(t), n();
    }, [o, n, t]),
    c = ZO(u => {
      u.key === "Enter" && !u.shiftKey && (u.preventDefault(), o(t), n(), r.current?.blur());
    }, [o, n, t]);
  return cv("textarea", {
    className: "fm-value-input",
    onBlur: l,
    onChange: a,
    onInput: s,
    onKeyDown: c,
    placeholder: i,
    ref: r,
    rows: 1,
    value: t
  });
}
function ENw({
  value: t,
  onCommit: e,
  placeholder: n
}) {
  const i = t === "" ? "" : String(typeof t == "number" ? t : ""),
    [r, s] = YKe(i);
  uMs(() => {
    s(i);
  }, [i]);
  const o = ZO(() => {
    if (r === "") {
      t !== "" && e("");
      return;
    }
    const a = Number(r);
    Number.isFinite(a) && a !== t ? e(a) : s(i);
  }, [r, i, t, e]);
  return cv("input", {
    className: "fm-value-input fm-native-undo-input",
    onBlur: o,
    onChange: a => s(a.target.value),
    onKeyDown: a => {
      a.key === "Enter" && (a.preventDefault(), o());
    },
    placeholder: n,
    type: "number",
    value: r
  });
}
function INw({
  value: t,
  onChange: e,
  existingKeys: n,
  description: i
}) {
  const [r, s] = YKe(!1),
    [o, a] = YKe(t),
    l = V4i(null),
    c = o.trim(),
    u = r && c.length > 0 && c !== t && n.has(c),
    d = ZO(() => {
      a(t), s(!0), requestAnimationFrame(() => {
        l.current?.focus();
      });
    }, [t]),
    h = ZO(() => {
      const p = o.trim();
      p.length > 0 && p !== t && n.has(p) || (s(!1), p.length > 0 && p !== t ? e(p) : a(t));
    }, [o, n, e, t]);
  if (!r) {
    const p = cv("span", {
      className: "fm-key",
      onClick: d,
      children: t
    });
    return i ? cv(Cs, {
      content: i,
      placement: "top",
      children: p
    }) : p;
  }
  return eq("div", {
    className: "fm-new-key",
    children: [cv("input", {
      "aria-invalid": u || void 0,
      className: "fm-key fm-key--editing",
      onBlur: h,
      onChange: p => a(p.target.value),
      onKeyDown: p => {
        p.key === "Enter" && (p.preventDefault(), h()), p.key === "Escape" && (a(t), s(!1));
      },
      ref: l,
      type: "text",
      value: o
    }), u && cv("span", {
      className: "fm-new-key__error",
      children: "Property already exists"
    })]
  });
}
function xNw({
  values: t,
  onChange: e
}) {
  const [n, i] = YKe(""),
    r = ZO(() => {
      const o = n.trim();
      o.length !== 0 && (e([...t, o]), i(""));
    }, [n, e, t]),
    s = ZO(o => {
      e(t.filter((a, l) => l !== o));
    }, [e, t]);
  return eq("div", {
    className: "fm-tags",
    children: [t.map((o, a) => {
      const l = t.slice(0, a).filter(c => c === o).length;
      return cv(DD, {
        color: "secondary",
        onClose: () => s(a),
        size: "md",
        variant: "filled",
        children: o
      }, `${o}-${l}`);
    }), cv("input", {
      className: "fm-tags__input",
      onBlur: r,
      onChange: o => i(o.target.value),
      onKeyDown: o => {
        o.key === "Enter" && (o.preventDefault(), r()), o.key === "Backspace" && n === "" && t.length > 0 && s(t.length - 1);
      },
      placeholder: t.length === 0 ? "Empty" : "",
      value: n
    })]
  });
}
function ANw({
  value: t,
  onChange: e
}) {
  const n = t instanceof Date ? t : new Date(),
    i = Gtc(n);
  return cv("span", {
    className: "fm-date-wrap",
    children: cv("input", {
      className: "fm-value-input fm-value-input--date",
      onChange: r => {
        const [s, o, a] = r.target.value.split("-").map(c => Number(c)),
          l = new Date(Date.UTC(s, o - 1, a));
        Number.isNaN(l.getTime()) || e(l);
      },
      type: "date",
      value: i
    })
  });
}
function RNw({
  value: t,
  onChange: e
}) {
  const n = t instanceof Date ? t : new Date(),
    i = oRv(n);
  return cv("span", {
    className: "fm-date-wrap",
    children: cv("input", {
      className: "fm-value-input fm-value-input--date",
      onChange: r => {
        const s = new Date(r.target.value);
        Number.isNaN(s.getTime()) || e(s);
      },
      type: "datetime-local",
      value: i
    })
  });
}
function PNw({
  propertyKey: t,
  kind: e,
  onChangeType: n,
  onRemove: i,
  onCut: r,
  onCopy: s,
  onPaste: o,
  isDragging: a,
  dragListeners: l,
  dragAttributes: c
}) {
  const [u, d] = YKe(!1),
    h = e === "unsupported" ? "question-circle" : z4i(e).icon,
    p = ZO(_ => {
      d(!1), _();
    }, []),
    f = e === "unsupported" ? void 0 : e,
    g = ZO(_ => {
      p(() => n(_));
    }, [n, p]);
  return eq("span", {
    className: "fm-row__handle fm-row__handle-group",
    children: [eq(mn, {
      onOpenChange: d,
      open: u,
      children: [cv(mn.Trigger, {
        children: cv(co, {
          "aria-label": `${t} options`,
          className: "fm-row__handle-button",
          "data-menu-open": u || void 0,
          icon: h,
          size: "sm"
        })
      }), eq(mn.Content, {
        "aria-label": "Property options",
        children: [cv(mn.Section, {
          children: eq(mn.SubMenu, {
            children: [cv(mn.SubMenuTrigger, {
              children: "Change type"
            }), cv(mn.SubMenuContent, {
              "aria-label": "Change type",
              children: cv(mn.RadioGroup, {
                "aria-label": "Change type",
                onValueChange: g,
                value: f,
                children: qtc.map(_ => cv(mn.RadioItem, {
                  closeOnSelect: !0,
                  leading: cv($t, {
                    "aria-hidden": !0,
                    name: _.icon
                  }),
                  value: _.kind,
                  children: _.label
                }, _.kind))
              })
            })]
          })
        }), eq(mn.Section, {
          children: [cv(mn.Item, {
            onSelect: () => p(r),
            children: "Cut"
          }), cv(mn.Item, {
            onSelect: () => p(s),
            children: "Copy"
          }), cv(mn.Item, {
            onSelect: () => p(o),
            children: "Paste"
          })]
        }), cv(mn.Section, {
          children: cv(mn.Item, {
            onSelect: () => p(i),
            children: "Remove"
          })
        })]
      })]
    }), cv("span", {
      className: "fm-row__drag-handle",
      children: cv(co, {
        "aria-label": `Drag ${t}`,
        className: "fm-row__handle-button",
        "data-dragging": a || void 0,
        icon: "gripper",
        size: "sm",
        ...l,
        ...c
      })
    })]
  });
}
function MNw({
  kind: t,
  propertyKey: e,
  value: n,
  onSetValue: i,
  onSetTextValue: r,
  onEndTextEdit: s
}) {
  switch (t) {
    case "string":
      return cv(TNw, {
        onChange: r,
        onEndEdit: s,
        placeholder: "Empty",
        value: typeof n == "string" ? n : ""
      });
    case "number":
      return cv(ENw, {
        onCommit: i,
        placeholder: "Empty",
        value: n
      });
    case "boolean":
      return cv("label", {
        className: "fm-checkbox",
        children: cv(X3, {
          "aria-label": e,
          checked: typeof n == "boolean" ? n : !1,
          onCheckedChange: o => i(o),
          size: "sm"
        })
      });
    case "stringArray":
      return cv(xNw, {
        onChange: o => i(o),
        values: Array.isArray(n) ? n.filter(o => typeof o == "string") : []
      });
    case "date":
      return cv(ANw, {
        onChange: i,
        value: n
      });
    case "datetime":
      return cv(RNw, {
        onChange: i,
        value: n
      });
    case "unsupported":
      {
        const a = n instanceof Uint8Array || typeof Buffer < "u" && Buffer.isBuffer(n) ? `Binary data ${wNw(n.byteLength)}` : JSON.stringify(n);
        return cv(Cs, {
          content: cv("span", {
            style: {
              whiteSpace: "nowrap"
            },
            children: "Unsupported type. Exit preview to edit."
          }),
          placement: "top",
          children: cv("span", {
            className: "fm-unsupported",
            children: a
          })
        });
      }
    default:
      return t;
  }
}
function DNw(t) {
  return t === "unsupported" ? "question-circle" : z4i(t).icon;
}
function NNw({
  entryKey: t,
  kind: e,
  value: n,
  width: i
}) {
  const r = ren(() => aRv(n, e), [e, n]);
  return eq("div", {
    className: "fm-row fm-row--drag-preview",
    style: i ? {
      width: i
    } : void 0,
    children: [eq("div", {
      className: "fm-row__label",
      children: [cv($t, {
        "aria-hidden": !0,
        className: "fm-row__drag-preview-icon",
        name: "gripper",
        size: "sm"
      }), cv("span", {
        className: "fm-key",
        children: t
      })]
    }), cv("div", {
      className: "fm-row__value",
      children: cv("span", {
        className: "fm-drag-preview-value",
        children: r || "Empty"
      })
    })]
  });
}
function LNw() {
  return xRv;
}
function ONw({
  frontmatter: t,
  duplicateKeys: e = ARv,
  onChange: n,
  clipboardService: i,
  hiddenKeys: r,
  onUndoableAction: s,
  undoHandleRef: o,
  showSkillHeader: a = !1,
  knownKeys: l
}) {
  const [c, u] = YKe(!1),
    [d, h] = YKe(null),
    [p, f] = YKe(null),
    [g, _] = YKe(void 0),
    b = V4i(null),
    {
      entries: y,
      keys: S,
      keyIndexMap: k,
      labelColumnWidth: w,
      dispatch: T,
      changeType: I,
      cutProperty: A,
      copyProperty: P,
      pasteProperty: M,
      setTextProperty: N,
      endTextEdit: O,
      undo: U,
      redo: j
    } = uNw(t, n, i, s);
  uMs(() => (o && (o.current = {
    undo: U,
    redo: j
  }), () => {
    o && (o.current = null);
  }), [o, U, j]);
  const $ = ZO(ae => {
      N("name", ae);
    }, [N]),
    H = ZO(() => {
      O("name");
    }, [O]),
    W = ZO(ae => {
      const de = vNw(t, ae);
      de && T({
        type: "set",
        key: de.key,
        value: de.value
      });
    }, [T, t]),
    z = ren(() => new Set(S), [S]),
    K = ren(() => new Set(e), [e]),
    G = ren(() => new Map((l ?? []).map(ae => [ae.key, ae.description])), [l]),
    Y = ren(() => (l ?? []).filter(ae => !z.has(ae.key)), [l, z]),
    Q = ZO(ae => {
      T({
        type: "add",
        key: ae.key,
        value: rRv(ae.kind)
      });
    }, [T]),
    X = ZO(ae => {
      u(!1), T({
        type: "add",
        key: ae,
        value: ""
      });
    }, [T]),
    ee = ZO(() => {
      u(!1);
    }, []),
    te = ZO(() => {
      u(!0);
    }, []),
    ie = L7l(N7l(rLn, {
      activationConstraint: {
        distance: 5
      }
    })),
    re = ZO(ae => {
      h(String(ae.active.id)), f(null), _(b.current?.offsetWidth);
    }, []),
    se = ZO(ae => {
      f(ae.over?.id ? String(ae.over.id) : null);
    }, []),
    oe = ZO(ae => {
      h(null), f(null), _(void 0);
      const {
        active: de,
        over: ue
      } = ae;
      if (!ue || de.id === ue.id) return;
      const pe = k.get(String(de.id)) ?? -1,
        me = k.get(String(ue.id)) ?? -1;
      pe === -1 || me === -1 || T({
        type: "reorder",
        reorderedKeys: rMs([...S], pe, me)
      });
    }, [S, k, T]),
    le = ZO(() => {
      h(null), f(null), _(void 0);
    }, []),
    ce = ren(() => ({
      "--fm-label-width": w
    }), [w]);
  return eq(kNw, {
    children: [a && cv(_Nw, {
      frontmatter: t,
      onIconColorChange: W,
      onNameChange: $,
      onNameCommit: H
    }), cv(ZY, {
      action: "Properties",
      className: "fm-panel",
      contentClassName: "fm-panel__body",
      defaultOpen: !0,
      children: eq("div", {
        ref: b,
        style: ce,
        children: [eq(OTs, {
          collisionDetection: JAt,
          onDragCancel: le,
          onDragEnd: oe,
          onDragOver: se,
          onDragStart: re,
          sensors: ie,
          children: [cv(oMs, {
            items: S,
            strategy: LNw,
            children: y.map(([ae, de]) => {
              if (r?.has(ae)) return null;
              const ue = Wtc(de);
              let pe;
              if (d && p && p === ae && d !== ae) {
                const me = k.get(d) ?? -1,
                  fe = k.get(ae) ?? -1;
                pe = me < fe ? "after" : "before";
              }
              return cv(IRv, {
                dispatch: T,
                dropIndicator: pe,
                endTextEdit: O,
                entryKey: ae,
                existingKeys: z,
                isDuplicateKey: K.has(ae),
                keyDescription: G.get(ae),
                kind: ue,
                onChangeType: I,
                onCopy: P,
                onCut: A,
                onPaste: M,
                setTextProperty: N,
                value: de
              }, ae);
            })
          }), cv(FTs, {
            dropAnimation: null,
            children: d != null && t[d] !== void 0 ? cv(NNw, {
              entryKey: d,
              kind: Wtc(t[d]),
              value: t[d],
              width: g
            }) : null
          })]
        }), c && eq("div", {
          className: "fm-row",
          children: [eq("div", {
            className: "fm-row__label",
            children: [eq("span", {
              className: "fm-row__handle fm-row__handle-group",
              children: [cv(co, {
                "aria-label": "Text property",
                className: "fm-row__handle-button",
                disabled: !0,
                icon: "paragraph",
                size: "sm"
              }), cv("span", {
                "aria-hidden": !0,
                className: "fm-row__drag-handle-placeholder"
              })]
            }), cv(CNw, {
              existingKeys: z,
              onCommit: X,
              onDelete: ee
            })]
          }), cv("div", {
            className: "fm-row__value",
            children: cv("input", {
              className: "fm-value-input",
              disabled: !0,
              placeholder: "Empty",
              value: ""
            })
          })]
        }), Y.length > 0 ? eq(mn, {
          children: [cv(mn.Trigger, {
            children: cv(Fn, {
              className: "fm-add-button",
              size: "sm",
              variant: "text",
              leadingIcon: "plus",
              children: "Add property"
            })
          }), eq(mn.Content, {
            "aria-label": "Add property",
            children: [cv(mn.Section, {
              children: Y.map(ae => cv(mn.Item, {
                description: ae.description,
                leading: cv($t, {
                  "aria-hidden": !0,
                  name: z4i(ae.kind).icon
                }),
                onSelect: () => Q(ae),
                children: ae.key
              }, ae.key))
            }), cv(mn.Section, {
              children: cv(mn.Item, {
                leading: cv($t, {
                  "aria-hidden": !0,
                  name: "pencil"
                }),
                onSelect: te,
                children: "Custom property"
              })
            })]
          })]
        }) : cv(Fn, {
          className: "fm-add-button",
          onClick: te,
          size: "sm",
          variant: "text",
          leadingIcon: "plus",
          children: "Add property"
        })]
      })
    })]
  });
}
var IRv,
  xRv,
  ARv,
  FNw = L({
    "MarkdownFrontmatterPanel.react.js"() {
      "use strict";

      E(), Rt(), nee(), nen(), dRv(), dNw(), bNw(), yNw(), IRv = SNw.memo(function ({
        entryKey: e,
        value: n,
        kind: i,
        dropIndicator: r,
        dispatch: s,
        existingKeys: o,
        onChangeType: a,
        onCut: l,
        onCopy: c,
        onPaste: u,
        isDuplicateKey: d,
        setTextProperty: h,
        endTextEdit: p,
        keyDescription: f
      }) {
        const {
            attributes: g,
            listeners: _,
            setNodeRef: b,
            isDragging: y
          } = aMs({
            id: e,
            disabled: d
          }),
          {
            role: S,
            ...k
          } = g,
          w = "Duplicate key in markdown source. Edit the raw frontmatter to resolve this before using preview controls.",
          T = ren(() => aRv(n, i), [i, n]),
          I = ZO(O => {
            s({
              type: "rename",
              currentKey: e,
              nextKey: O
            });
          }, [s, e]),
          A = ZO(O => {
            s({
              type: "set",
              key: e,
              value: O
            });
          }, [s, e]),
          P = ZO(O => {
            h(e, O);
          }, [e, h]),
          M = ZO(() => {
            p(e);
          }, [p, e]),
          N = eq("div", {
            className: "fm-row",
            "data-dragging": y || void 0,
            "data-drop-indicator": r || void 0,
            "data-readonly": d || void 0,
            ref: b,
            children: [eq("div", {
              className: "fm-row__label",
              children: [d ? eq("span", {
                className: "fm-row__handle fm-row__handle-group",
                children: [cv(co, {
                  "aria-label": `${e} has duplicate frontmatter keys`,
                  className: "fm-row__handle-button",
                  disabled: !0,
                  icon: DNw(i),
                  size: "sm"
                }), cv("span", {
                  "aria-hidden": !0,
                  className: "fm-row__drag-handle-placeholder"
                })]
              }) : cv(PNw, {
                dragAttributes: k,
                dragListeners: _,
                isDragging: y,
                kind: i,
                onChangeType: O => a(e, O),
                onCopy: () => c(e),
                onCut: () => l(e),
                onPaste: () => u(e),
                onRemove: () => s({
                  type: "remove",
                  key: e
                }),
                propertyKey: e
              }), d ? cv("span", {
                className: "fm-key",
                children: e
              }) : cv(INw, {
                description: f,
                existingKeys: o,
                onChange: I,
                value: e
              })]
            }), cv("div", {
              className: "fm-row__value",
              children: d ? cv("span", {
                className: "fm-readonly-value",
                children: T || "Empty"
              }) : cv(MNw, {
                kind: i,
                onEndTextEdit: M,
                onSetTextValue: P,
                onSetValue: A,
                propertyKey: e,
                value: n
              })
            })]
          });
        return d ? cv(Cs, {
          content: w,
          placement: "top",
          children: N
        }) : N;
      }), xRv = {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1
      }, ARv = [];
    }
  }),
  RRv,
  BNw = L({
    "knownFrontmatterKeys.js"() {
      "use strict";

      E(), RRv = [{
        key: "description",
        kind: "string",
        description: "Tells the agent when to use this skill"
      }, {
        key: "globs",
        kind: "stringArray",
        description: "Attach when files matching these patterns are read"
      }, {
        key: "disable-model-invocation",
        kind: "boolean",
        description: "Only runs when you invoke it explicitly"
      }];
    }
  }),
  Ktc,
  PRv,
  UNw = L({
    "markdownEditorUndoStack.js"() {
      "use strict";

      E(), Ktc = 100, PRv = class {
        constructor() {
          this.undoLog = [], this.redoLog = [], this.pendingProgrammaticBodyChanges = 0;
        }
        recordBodyChange() {
          return this.pendingProgrammaticBodyChanges > 0 ? (this.pendingProgrammaticBodyChanges--, "suppressed") : (this.recordUserAction("body"), "recorded");
        }
        recordFrontmatterChange() {
          this.recordUserAction("frontmatter");
        }
        takeNext(t) {
          return (t === "undo" ? this.undoLog : this.redoLog).pop();
        }
        recordRoutedAction(t, e) {
          (t === "undo" ? this.redoLog : this.undoLog).push(e), e === "body" && this.pendingProgrammaticBodyChanges++;
        }
        restoreRoutedAction(t, e) {
          (t === "undo" ? this.undoLog : this.redoLog).push(e);
        }
        recordUserAction(t) {
          this.undoLog.push(t), this.undoLog.length > Ktc && this.undoLog.splice(0, this.undoLog.length - Ktc), this.redoLog.length = 0;
        }
      };
    }
  }),
  MRv,
  DRv,
  dMs,
  hMs,
  Ytc,
  NRv,
  pMs,
  LRv,
  mMs = L({
    "migration-bridge.js"() {
      E(), wE(), Wbh(), Dy(), U0e(), $0h(), sha(), Hpi(), Ewa(), aCa(), R0(), hR(), n3r(), usa(), Zu(), MRv = J1, DRv = lk, dMs = SSt, hMs = QN, Ytc = kSt, NRv = t3r, pMs = Hbh, LRv = yr;
    }
  });
function m6n(t) {
  const e = [],
    n = new Set();
  for (const i of t.cardOrder) t.cards[i] === void 0 || n.has(i) || (n.add(i), e.push(i));
  for (const i of Object.keys(t.cards)) n.has(i) || (n.add(i), e.push(i));
  return e;
}
var ORv = L({
  "projectCardOrder.js"() {
    "use strict";

    E();
  }
});
function jNw(t, e) {
  return t.config.propertyDefinitions.find(n => n.id === e);
}
function sen(t, e) {
  return t?.options?.find(n => n.id === e);
}
function FRv(t, e) {
  const n = t.properties[e];
  return typeof n == "string" ? n : void 0;
}
function $Nw(t, e) {
  const {
      dependency: n
    } = t.config,
    i = FRv(e, n.completionPropertyId);
  return i !== void 0 && n.completionOptionIds.includes(i);
}
function HNw(t, e) {
  const n = FRv(e, t.config.dependency.completionPropertyId);
  return n !== void 0 && (t.config.dependency.ignoredOptionIds ?? []).includes(n);
}
function WNw(t, e) {
  const n = jNw(t, t.config.view.groupBy),
    i = sen(n, e);
  return {
    label: i?.label ?? e,
    tone: i?.tone ?? "default",
    icon: i?.icon
  };
}
var Xtc = L({
  "projectProperties.js"() {
    "use strict";

    E();
  }
});
function oen(t, e) {
  const n = t.toLocaleLowerCase(),
    i = e.toLocaleLowerCase();
  return n < i ? -1 : n > i ? 1 : t < e ? -1 : t > e ? 1 : 0;
}
function odt(t, e) {
  return t.config.propertyDefinitions.find(n => n.id === e);
}
function fMs(t, e) {
  switch (t.type) {
    case "text":
    case "select":
      return typeof e != "string";
    case "number":
      return typeof e != "number";
    case "boolean":
      return typeof e != "boolean";
    case "multiSelect":
      return !Array.isArray(e) || e.length === 0;
    default:
      return t;
  }
}
function gMs(t, e) {
  const n = t.options.findIndex(i => i.id === e);
  return n === -1 ? t.options.length : n;
}
function GNw(t, e, n) {
  switch (t.type) {
    case "number":
      return typeof e == "number" && typeof n == "number" ? e - n : 0;
    case "boolean":
      return typeof e == "boolean" && typeof n == "boolean" ? Number(e) - Number(n) : 0;
    case "select":
      {
        if (typeof e != "string" || typeof n != "string") return 0;
        const i = gMs(t, e) - gMs(t, n);
        return i === 0 ? oen(sen(t, e)?.label ?? e, sen(t, n)?.label ?? n) : i;
      }
    case "multiSelect":
      {
        if (!Array.isArray(e) || !Array.isArray(n)) return 0;
        const i = o => sen(t, o)?.label ?? o,
          r = [...e].map(i).sort(oen).join(", "),
          s = [...n].map(i).sort(oen).join(", ");
        return oen(r, s);
      }
    case "text":
      return typeof e == "string" && typeof n == "string" ? oen(e, n) : 0;
    default:
      return t;
  }
}
function K4i(t, e) {
  return JSON.stringify([t, e]);
}
function vMs(t, e) {
  if (fMs(t, e)) return {
    key: KRt,
    label: X4i,
    tone: "default"
  };
  switch (t.type) {
    case "select":
      {
        if (typeof e != "string") return {
          key: KRt,
          label: X4i,
          tone: "default"
        };
        const n = sen(t, e);
        return {
          key: K4i(t.type, e),
          label: n?.label ?? e,
          tone: n?.tone ?? "default",
          ...(n?.icon === void 0 ? {} : {
            icon: n.icon
          })
        };
      }
    case "multiSelect":
      {
        if (!Array.isArray(e)) return {
          key: KRt,
          label: X4i,
          tone: "default"
        };
        const n = [...e].sort((s, o) => {
            const a = gMs(t, s) - gMs(t, o);
            return a === 0 ? oen(s, o) : a;
          }),
          [i] = n,
          r = n.length === 1 && i !== void 0 ? sen(t, i)?.icon : void 0;
        return {
          key: K4i(t.type, n),
          label: n.map(s => sen(t, s)?.label ?? s).join(", "),
          tone: "default",
          ...(r === void 0 ? {} : {
            icon: r
          })
        };
      }
    case "boolean":
      return {
        key: K4i(t.type, e),
        label: e === !0 ? "Yes" : "No",
        tone: "default"
      };
    case "number":
      return {
        key: K4i(t.type, e),
        label: String(e),
        tone: "default"
      };
    case "text":
      return {
        key: K4i(t.type, e),
        label: e === "" ? "Empty" : String(e),
        tone: "default"
      };
    default:
      return t;
  }
}
function qNw(t, e) {
  const n = new Map();
  if (e.type === "select") {
    const s = [...(e.id === t.config.view.groupBy ? t.config.view.groupOrder : []), ...e.options.map(o => o.id)];
    for (const o of s) {
      const a = vMs(e, o);
      n.set(a.key, a);
    }
  } else if (e.type === "boolean") for (const r of [!0, !1]) {
    const s = vMs(e, r);
    n.set(s.key, s);
  }
  for (const r of m6n(t)) {
    const s = t.cards[r];
    if (s === void 0) continue;
    const o = vMs(e, s.properties[e.id]);
    n.set(o.key, o);
  }
  const i = [...n.values()];
  return e.type === "text" || e.type === "multiSelect" ? i.sort((r, s) => r.key === KRt ? 1 : s.key === KRt ? -1 : oen(r.label, s.label)) : e.type === "number" && i.sort((r, s) => r.key === KRt ? 1 : s.key === KRt ? -1 : Number(r.label) - Number(s.label)), i;
}
function Qtc(t) {
  return JSON.stringify(t);
}
function f6n(t, e, n) {
  const i = Qtc(n);
  t.set(i, {
    key: i,
    label: e,
    value: n
  });
}
function Ztc(t, e) {
  const n = odt(t, e);
  if (n === void 0) return [];
  const i = new Map();
  switch (n.type) {
    case "select":
    case "multiSelect":
      for (const r of n.options) f6n(i, r.label, {
        kind: "option",
        value: r.id
      });
      break;
    case "boolean":
      f6n(i, "Yes", {
        kind: "boolean",
        value: !0
      }), f6n(i, "No", {
        kind: "boolean",
        value: !1
      });
      break;
    case "number":
    case "text":
      for (const r of m6n(t)) {
        const s = t.cards[r]?.properties[e];
        n.type === "number" && typeof s == "number" ? f6n(i, String(s), {
          kind: "number",
          value: s
        }) : n.type === "text" && typeof s == "string" && f6n(i, s === "" ? "Empty" : s, {
          kind: "text",
          value: s
        });
      }
      break;
    default:
      return n;
  }
  return f6n(i, X4i, {
    kind: "missing"
  }), [...i.values()];
}
function _Ms(t) {
  switch (t.type) {
    case "text":
      return ["is", "isNot", "contains", "doesNotContain"];
    case "number":
      return ["is", "isNot", "greaterThan", "lessThan"];
    case "multiSelect":
      return ["contains", "doesNotContain"];
    case "boolean":
    case "select":
      return ["is", "isNot"];
    default:
      return t;
  }
}
function Y4i(t, e) {
  return e.kind !== "missing" || t === "is" || t === "isNot";
}
function zNw(t, e) {
  const n = odt(t, e),
    i = Ztc(t, e)[0]?.value,
    r = n === void 0 ? void 0 : _Ms(n)[0];
  return i === void 0 || r === void 0 ? void 0 : {
    propertyId: e,
    operator: r,
    value: i
  };
}
function BRv(t) {
  const {
    sortBy: e,
    sortDirection: n
  } = t.config.view;
  return {
    groupBy: t.config.view.groupBy,
    sort: e === void 0 ? void 0 : {
      propertyId: e,
      direction: n ?? "asc"
    },
    filter: t.config.view.filter
  };
}
function Jtc(t, e) {
  const n = odt(t, t.config.view.groupBy)?.id ?? t.config.propertyDefinitions[0]?.id ?? e.groupBy,
    i = odt(t, e.groupBy)?.id ?? n,
    r = e.sort !== void 0 && odt(t, e.sort.propertyId) !== void 0 ? e.sort : void 0,
    s = e.filter,
    o = s === void 0 ? void 0 : odt(t, s.propertyId),
    a = s !== void 0 && o !== void 0 && _Ms(o).includes(s.operator) && Ztc(t, s.propertyId).some(l => l.key === Qtc(s.value)) && Y4i(s.operator, s.value) ? s : void 0;
  return {
    groupBy: i,
    sort: r,
    filter: a
  };
}