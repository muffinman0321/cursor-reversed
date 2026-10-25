function y7(e) {
  return {
    status: "safe",
    value: e
  };
}
var sie = {
    status: "lossy"
  },
  Yuk = [{
    from: "number",
    to: "string",
    convert: e => y7(String(e))
  }, {
    from: "boolean",
    to: "string",
    convert: e => y7(String(e))
  }, {
    from: "date",
    to: "string",
    convert: e => y7(e instanceof Date ? E1a(e) : String(e))
  }, {
    from: "datetime",
    to: "string",
    convert: e => y7(e instanceof Date ? e.toISOString() : String(e))
  }, {
    from: "stringArray",
    to: "string",
    convert: e => Array.isArray(e) ? y7(e.join(", ")) : sie
  }, {
    from: "string",
    to: "number",
    convert: e => {
      if (typeof e == "string" && e.trim() === "") return y7(0);
      const t = Number(e);
      return Number.isFinite(t) ? y7(t) : sie;
    }
  }, {
    from: "date",
    to: "number",
    convert: e => e instanceof Date ? y7(e.getTime()) : sie
  }, {
    from: "datetime",
    to: "number",
    convert: e => e instanceof Date ? y7(e.getTime()) : sie
  }, {
    from: "string",
    to: "boolean",
    convert: e => e === "true" ? y7(!0) : e === "false" || e === "" ? y7(!1) : sie
  }, {
    from: "string",
    to: "stringArray",
    convert: e => typeof e != "string" ? sie : y7(e === "" ? [] : e.split(",").map(t => t.trim()).filter(Boolean))
  }, {
    from: "datetime",
    to: "date",
    convert: e => e instanceof Date ? y7(new Date(Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate()))) : sie
  }, {
    from: "string",
    to: "date",
    convert: e => {
      if (typeof e != "string" || e.trim() === "") return sie;
      const t = new Date(e);
      return Number.isNaN(t.getTime()) ? sie : y7(new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate())));
    }
  }, {
    from: "number",
    to: "date",
    convert: e => {
      const t = IMm(e);
      return t ? y7(new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()))) : sie;
    }
  }, {
    from: "date",
    to: "datetime",
    convert: e => e instanceof Date ? y7(e) : sie
  }, {
    from: "string",
    to: "datetime",
    convert: e => {
      if (typeof e != "string" || e.trim() === "") return sie;
      const t = new Date(e);
      return Number.isNaN(t.getTime()) ? sie : y7(t);
    }
  }, {
    from: "number",
    to: "datetime",
    convert: e => {
      const t = IMm(e);
      return t ? y7(t) : sie;
    }
  }],
  Xuk = new Map(Yuk.map(e => [`${e.from}:${e.to}`, e]));
function T1a(e) {
  switch (typeof e) {
    case "string":
      return "string";
    case "number":
      return Number.isFinite(e) ? "number" : "unsupported";
    case "boolean":
      return "boolean";
    default:
      return e instanceof Date ? e.getUTCHours() !== 0 || e.getUTCMinutes() !== 0 || e.getUTCSeconds() !== 0 || e.getUTCMilliseconds() !== 0 ? "datetime" : "date" : Array.isArray(e) && e.every(t => typeof t == "string") ? "stringArray" : "unsupported";
  }
}
function Zuk({
  value: e,
  from: t,
  to: n
}) {
  if (t === n) return y7(e);
  const i = Xuk.get(`${t}:${n}`);
  return i ? i.convert(e) : sie;
}
function IMm(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return;
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? void 0 : t;
}
function E1a(e) {
  const t = e.getUTCFullYear(),
    n = String(e.getUTCMonth() + 1).padStart(2, "0"),
    i = String(e.getUTCDate()).padStart(2, "0");
  return `${t}-${n}-${i}`;
}
function xMm(e) {
  const t = Quk(e),
    n = String(e.getHours()).padStart(2, "0"),
    i = String(e.getMinutes()).padStart(2, "0");
  return `${t}T${n}:${i}`;
}
function Quk(e) {
  const t = e.getFullYear(),
    n = String(e.getMonth() + 1).padStart(2, "0"),
    i = String(e.getDate()).padStart(2, "0");
  return `${t}-${n}-${i}`;
}
function AMm(e, t) {
  switch (t) {
    case "boolean":
      return String(e);
    case "stringArray":
      return Array.isArray(e) ? e.join(", ") : "";
    case "date":
      return e instanceof Date ? E1a(e) : String(e ?? "");
    case "datetime":
      return e instanceof Date ? xMm(e).replace("T", " ") : String(e ?? "");
    case "unsupported":
      {
        const n = e instanceof Uint8Array || typeof Buffer < "u" && Buffer.isBuffer(e),
          i = JSON.stringify(e);
        return n ? "Binary data" : i ?? String(e ?? "");
      }
    default:
      return String(e ?? "");
  }
}
I(), mi();
import { useCallback as wFe, useMemo as pIr, useRef as fMt } from "./react-runtime/react/esm-index-production.js";
function mIr(e, t, n) {
  return {
    ...e,
    [t]: n
  };
}
function Juk(e, t, n) {
  if (t === n) return e;
  const i = {};
  for (const [r, s] of Object.entries(e)) r === t ? i[n] = s : r !== n && (i[r] = s);
  return i;
}
function edk(e, t) {
  const n = {};
  for (const [i, r] of Object.entries(e)) i !== t && (n[i] = r);
  return n;
}
function tdk(e, t) {
  const n = {};
  for (const i of t) i in e && (n[i] = e[i]);
  return n;
}
function ndk(e, t, n) {
  const i = {};
  let r = !1;
  for (const [s, o] of Object.entries(e)) if (i[s] = o, s === t) {
    for (const [a, c] of n) a in i || (i[a] = c);
    r = !0;
  }
  if (!r) for (const [s, o] of n) s in i || (i[s] = o);
  return i;
}
function idk(e, t) {
  switch (t.type) {
    case "set":
    case "add":
      return mIr(e, t.key, t.value);
    case "rename":
      return Juk(e, t.currentKey, t.nextKey);
    case "remove":
      return edk(e, t.key);
    case "reorder":
      return tdk(e, t.reorderedKeys);
    case "insert_after":
      return ndk(e, t.afterKey, t.entries);
    default:
      return t;
  }
}
function rdk(e, t, n) {
  const i = e[t],
    r = Zuk({
      value: i,
      from: T1a(i),
      to: n
    });
  return r.status === "safe" ? {
    outcome: "applied",
    nextState: mIr(e, t, r.value)
  } : {
    outcome: "needs_confirmation",
    targetKind: n
  };
}
function RMm(e, t) {
  return JSON.stringify({
    [e]: t
  });
}
function sdk(e) {
  try {
    const t = JSON.parse(e);
    if (typeof t != "object" || t === null || Array.isArray(t)) return null;
    const n = Object.entries(t);
    return n.length > 0 ? n : null;
  } catch {
    return null;
  }
}
var odk = 20,
  MMm = 4,
  DMm = 24,
  adk = odk + MMm + DMm,
  cdk = 8,
  ldk = 7.5,
  udk = 4,
  ddk = 160 + DMm + MMm;
function hdk(e) {
  const t = e.reduce((i, r) => Math.max(i, r.length), 0),
    n = adk + cdk + t * ldk + udk;
  return `${Math.max(ddk, n)}px`;
}
var pdk = 100;
function mdk(e, t, n, i) {
  const {
      alert: r
    } = X2v(),
    s = fMt(n);
  s.current = n;
  const o = fMt(e);
  o.current = e;
  const a = fMt(i);
  a.current = i;
  const c = fMt(null),
    l = fMt([]),
    u = fMt([]),
    h = fMt(void 0),
    p = pIr(() => Object.entries(e), [e]),
    g = pIr(() => p.map(([F]) => F), [p]),
    f = pIr(() => new Map(g.map((F, H) => [F, H])), [g]),
    v = pIr(() => hdk(g), [g]),
    b = wFe((F, H) => {
      (H === void 0 || h.current !== H) && (l.current = [...l.current.slice(-pdk + 1), o.current], u.current = [], a.current?.()), h.current = H, t(F);
    }, [t]),
    y = wFe(F => {
      h.current = void 0, b(idk(o.current, F));
    }, [b]),
    w = wFe((F, H) => {
      b(mIr(o.current, F, H), F);
    }, [b]),
    E = wFe(F => {
      h.current === F && (h.current = void 0);
    }, []),
    x = wFe(() => {
      const F = l.current;
      return F.length === 0 ? !1 : (h.current = void 0, l.current = F.slice(0, -1), u.current = [...u.current, o.current], t(F[F.length - 1]), !0);
    }, [t]),
    A = wFe(() => {
      const F = u.current;
      return F.length === 0 ? !1 : (h.current = void 0, u.current = F.slice(0, -1), l.current = [...l.current, o.current], t(F[F.length - 1]), !0);
    }, [t]),
    M = wFe((F, H) => {
      const B = rdk(o.current, F, H);
      if (B.outcome === "applied") {
        b(B.nextState);
        return;
      }
      const G = XXn(H);
      r({
        title: `Convert to ${G.label}?`,
        description: "The current value cannot be preserved and the field will be empty.",
        suggestedAction: {
          label: "Convert",
          action: ({
            dismiss: j
          }) => {
            b(mIr(o.current, F, EMm(H))), j();
          }
        }
      });
    }, [b, r]),
    D = wFe(F => {
      const H = o.current,
        B = RMm(F, H[F]);
      c.current = {
        serializedText: B,
        entries: [[F, H[F]]]
      }, s.current.writeText(B).catch(() => {}), y({
        type: "remove",
        key: F
      });
    }, [y]),
    L = wFe(F => {
      const H = o.current,
        B = RMm(F, H[F]);
      c.current = {
        serializedText: B,
        entries: [[F, H[F]]]
      }, s.current.writeText(B).catch(() => {});
    }, []),
    O = wFe(F => {
      s.current.readText().then(H => {
        const B = c.current;
        if (B?.serializedText === H) {
          y({
            type: "insert_after",
            afterKey: F,
            entries: B.entries
          });
          return;
        }
        const G = sdk(H);
        G && y({
          type: "insert_after",
          afterKey: F,
          entries: G
        });
      }).catch(() => {
        const H = c.current;
        H && y({
          type: "insert_after",
          afterKey: F,
          entries: H.entries
        });
      });
    }, [y]);
  return {
    entries: p,
    keys: g,
    keyIndexMap: f,
    labelColumnWidth: v,
    dispatch: y,
    changeType: M,
    cutProperty: D,
    copyProperty: L,
    pasteProperty: O,
    setTextProperty: w,
    endTextEdit: E,
    undo: x,
    redo: A
  };
}
I(), mi();
import { useCallback as gdk } from "./react-runtime/react/esm-index-production.js";
import { jsx as PMm, jsxs as fdk } from "./react-runtime/react/esm-jsx-runtime-production.js";
var vdk = "lightning",
  _dk = "default",
  bdk = ["default", "green", "cyan", "blue", "purple", "magenta", "orange", "yellow", "red", "brand"],
  ydk = new Set(bdk),
  Sdk = new Set(D6e);
function kdk(e) {
  return typeof e == "string" && ydk.has(e);
}
function wdk(e) {
  return typeof e == "string" && Sdk.has(e);
}
function LMm(e) {
  const t = e.icon,
    n = wdk(t) ? t : vdk,
    i = e.color,
    r = kdk(i) ? i : _dk;
  return {
    icon: n,
    colorId: r
  };
}
function Cdk(e, t) {
  const n = LMm(e);
  if (t.icon !== n.icon) return {
    key: "icon",
    value: t.icon
  };
  if (t.colorId !== n.colorId) return {
    key: "color",
    value: t.colorId
  };
  if (e.icon !== void 0 && e.icon !== t.icon) return {
    key: "icon",
    value: t.icon
  };
  if (e.color !== void 0 && e.color !== t.colorId) return {
    key: "color",
    value: t.colorId
  };
}
function Tdk({
  frontmatter: e,
  onIconColorChange: t,
  onNameChange: n,
  onNameCommit: i
}) {
  const r = LMm(e),
    s = typeof e.name == "string" ? e.name : "",
    o = gdk(a => {
      n(a.target.value);
    }, [n]);
  return fdk("div", {
    className: "skill-icon-color-header",
    children: [PMm(vov, {
      "aria-label": "Edit skill icon",
      onChange: t,
      value: r
    }), PMm(tte, {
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
import { jsx as Km, jsxs as X4, Fragment as Edk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Idk(e) {
  return e < 1024 ? `${e}B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)}KB` : `${(e / (1024 * 1024)).toFixed(1)}MB`;
}
function xdk({
  onCommit: e,
  onDelete: t,
  existingKeys: n
}) {
  const [i, r] = kFe(""),
    s = YXn(null),
    o = YXn(!1),
    a = i.trim().length > 0 && n.has(i.trim());
  hIr(() => {
    s.current?.focus();
  }, []);
  const c = _P(() => {
    if (o.current) return;
    const l = i.trim();
    l.length > 0 && n.has(l) || (o.current = !0, l.length === 0 ? t() : e(l));
  }, [i, n, e, t]);
  return X4("div", {
    className: "fm-new-key",
    children: [Km("input", {
      "aria-invalid": a || void 0,
      className: "fm-key fm-key--editing",
      onBlur: c,
      onChange: l => r(l.target.value),
      onKeyDown: l => {
        l.key === "Enter" && (l.preventDefault(), c()), l.key === "Escape" && (l.preventDefault(), o.current = !0, t());
      },
      placeholder: "",
      ref: s,
      type: "text",
      value: i
    }), a && Km("span", {
      className: "fm-new-key__error",
      children: "Property already exists"
    })]
  });
}
function Adk({
  value: e,
  onChange: t,
  onEndEdit: n,
  placeholder: i
}) {
  const r = YXn(null),
    s = _P(() => {
      const u = r.current;
      u && (u.style.height = "0", u.style.height = `${u.scrollHeight}px`);
    }, []);
  hIr(() => {
    s();
  }, [s, e]);
  const o = _P(u => {
      u !== e && t(u);
    }, [t, e]),
    a = _P(u => {
      o(u.target.value);
    }, [o]),
    c = _P(() => {
      o(e), n();
    }, [o, n, e]),
    l = _P(u => {
      u.key === "Enter" && !u.shiftKey && (u.preventDefault(), o(e), n(), r.current?.blur());
    }, [o, n, e]);
  return Km("textarea", {
    className: "fm-value-input",
    onBlur: c,
    onChange: a,
    onInput: s,
    onKeyDown: l,
    placeholder: i,
    ref: r,
    rows: 1,
    value: e
  });
}
function Rdk({
  value: e,
  onCommit: t,
  placeholder: n
}) {
  const i = e === "" ? "" : String(typeof e == "number" ? e : ""),
    [r, s] = kFe(i);
  hIr(() => {
    s(i);
  }, [i]);
  const o = _P(() => {
    if (r === "") {
      e !== "" && t("");
      return;
    }
    const a = Number(r);
    Number.isFinite(a) && a !== e ? t(a) : s(i);
  }, [r, i, e, t]);
  return Km("input", {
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
function Mdk({
  value: e,
  onChange: t,
  existingKeys: n,
  description: i
}) {
  const [r, s] = kFe(!1),
    [o, a] = kFe(e),
    c = YXn(null),
    l = o.trim(),
    u = r && l.length > 0 && l !== e && n.has(l),
    h = _P(() => {
      a(e), s(!0), requestAnimationFrame(() => {
        c.current?.focus();
      });
    }, [e]),
    p = _P(() => {
      const g = o.trim();
      g.length > 0 && g !== e && n.has(g) || (s(!1), g.length > 0 && g !== e ? t(g) : a(e));
    }, [o, n, t, e]);
  if (!r) {
    const g = Km("span", {
      className: "fm-key",
      onClick: h,
      children: e
    });
    return i ? Km(Zh, {
      content: i,
      placement: "top",
      children: g
    }) : g;
  }
  return X4("div", {
    className: "fm-new-key",
    children: [Km("input", {
      "aria-invalid": u || void 0,
      className: "fm-key fm-key--editing",
      onBlur: p,
      onChange: g => a(g.target.value),
      onKeyDown: g => {
        g.key === "Enter" && (g.preventDefault(), p()), g.key === "Escape" && (a(e), s(!1));
      },
      ref: c,
      type: "text",
      value: o
    }), u && Km("span", {
      className: "fm-new-key__error",
      children: "Property already exists"
    })]
  });
}
function Ddk({
  values: e,
  onChange: t
}) {
  const [n, i] = kFe(""),
    r = _P(() => {
      const o = n.trim();
      o.length !== 0 && (t([...e, o]), i(""));
    }, [n, t, e]),
    s = _P(o => {
      t(e.filter((a, c) => c !== o));
    }, [t, e]);
  return X4("div", {
    className: "fm-tags",
    children: [e.map((o, a) => {
      const c = e.slice(0, a).filter(l => l === o).length;
      return Km(Ode, {
        color: "secondary",
        onClose: () => s(a),
        size: "md",
        variant: "filled",
        children: o
      }, `${o}-${c}`);
    }), Km("input", {
      className: "fm-tags__input",
      onBlur: r,
      onChange: o => i(o.target.value),
      onKeyDown: o => {
        o.key === "Enter" && (o.preventDefault(), r()), o.key === "Backspace" && n === "" && e.length > 0 && s(e.length - 1);
      },
      placeholder: e.length === 0 ? "Empty" : "",
      value: n
    })]
  });
}
function Pdk({
  value: e,
  onChange: t
}) {
  const n = e instanceof Date ? e : new Date(),
    i = E1a(n);
  return Km("span", {
    className: "fm-date-wrap",
    children: Km("input", {
      className: "fm-value-input fm-value-input--date",
      onChange: r => {
        const [s, o, a] = r.target.value.split("-").map(l => Number(l)),
          c = new Date(Date.UTC(s, o - 1, a));
        Number.isNaN(c.getTime()) || t(c);
      },
      type: "date",
      value: i
    })
  });
}
function Ldk({
  value: e,
  onChange: t
}) {
  const n = e instanceof Date ? e : new Date(),
    i = xMm(n);
  return Km("span", {
    className: "fm-date-wrap",
    children: Km("input", {
      className: "fm-value-input fm-value-input--date",
      onChange: r => {
        const s = new Date(r.target.value);
        Number.isNaN(s.getTime()) || t(s);
      },
      type: "datetime-local",
      value: i
    })
  });
}
function Ndk({
  propertyKey: e,
  kind: t,
  onChangeType: n,
  onRemove: i,
  onCut: r,
  onCopy: s,
  onPaste: o,
  isDragging: a,
  dragListeners: c,
  dragAttributes: l
}) {
  const [u, h] = kFe(!1),
    p = t === "unsupported" ? "question-circle" : XXn(t).icon,
    g = _P(b => {
      h(!1), b();
    }, []),
    f = t === "unsupported" ? void 0 : t,
    v = _P(b => {
      g(() => n(b));
    }, [n, g]);
  return X4("span", {
    className: "fm-row__handle fm-row__handle-group",
    children: [X4(Pi, {
      onOpenChange: h,
      open: u,
      children: [Km(Pi.Trigger, {
        children: Km(rp, {
          "aria-label": `${e} options`,
          className: "fm-row__handle-button",
          "data-menu-open": u || void 0,
          icon: p,
          size: "sm"
        })
      }), X4(Pi.Content, {
        "aria-label": "Property options",
        children: [Km(Pi.Section, {
          children: X4(Pi.SubMenu, {
            children: [Km(Pi.SubMenuTrigger, {
              children: "Change type"
            }), Km(Pi.SubMenuContent, {
              "aria-label": "Change type",
              children: Km(Pi.RadioGroup, {
                "aria-label": "Change type",
                onValueChange: v,
                value: f,
                children: TMm.map(b => Km(Pi.RadioItem, {
                  closeOnSelect: !0,
                  leading: Km(ki, {
                    "aria-hidden": !0,
                    name: b.icon
                  }),
                  value: b.kind,
                  children: b.label
                }, b.kind))
              })
            })]
          })
        }), X4(Pi.Section, {
          children: [Km(Pi.Item, {
            onSelect: () => g(r),
            children: "Cut"
          }), Km(Pi.Item, {
            onSelect: () => g(s),
            children: "Copy"
          }), Km(Pi.Item, {
            onSelect: () => g(o),
            children: "Paste"
          })]
        }), Km(Pi.Section, {
          children: Km(Pi.Item, {
            onSelect: () => g(i),
            children: "Remove"
          })
        })]
      })]
    }), Km("span", {
      className: "fm-row__drag-handle",
      children: Km(rp, {
        "aria-label": `Drag ${e}`,
        className: "fm-row__handle-button",
        "data-dragging": a || void 0,
        icon: "gripper",
        size: "sm",
        ...c,
        ...l
      })
    })]
  });
}
function Odk({
  kind: e,
  propertyKey: t,
  value: n,
  onSetValue: i,
  onSetTextValue: r,
  onEndTextEdit: s
}) {
  switch (e) {
    case "string":
      return Km(Adk, {
        onChange: r,
        onEndEdit: s,
        placeholder: "Empty",
        value: typeof n == "string" ? n : ""
      });
    case "number":
      return Km(Rdk, {
        onCommit: i,
        placeholder: "Empty",
        value: n
      });
    case "boolean":
      return Km("label", {
        className: "fm-checkbox",
        children: Km(_yt, {
          "aria-label": t,
          checked: typeof n == "boolean" ? n : !1,
          onCheckedChange: o => i(o),
          size: "sm"
        })
      });
    case "stringArray":
      return Km(Ddk, {
        onChange: o => i(o),
        values: Array.isArray(n) ? n.filter(o => typeof o == "string") : []
      });
    case "date":
      return Km(Pdk, {
        onChange: i,
        value: n
      });
    case "datetime":
      return Km(Ldk, {
        onChange: i,
        value: n
      });
    case "unsupported":
      {
        const a = n instanceof Uint8Array || typeof Buffer < "u" && Buffer.isBuffer(n) ? `Binary data ${Idk(n.byteLength)}` : JSON.stringify(n);
        return Km(Zh, {
          content: Km("span", {
            style: {
              whiteSpace: "nowrap"
            },
            children: "Unsupported type. Exit preview to edit."
          }),
          placement: "top",
          children: Km("span", {
            className: "fm-unsupported",
            children: a
          })
        });
      }
    default:
      return e;
  }
}
function Fdk(e) {
  return e === "unsupported" ? "question-circle" : XXn(e).icon;
}
var Bdk = zuk.memo(function ({
  entryKey: t,
  value: n,
  kind: i,
  dropIndicator: r,
  dispatch: s,
  existingKeys: o,
  onChangeType: a,
  onCut: c,
  onCopy: l,
  onPaste: u,
  isDuplicateKey: h,
  setTextProperty: p,
  endTextEdit: g,
  keyDescription: f
}) {
  const {
      attributes: v,
      listeners: b,
      setNodeRef: y,
      isDragging: w
    } = Vuk({
      id: t,
      disabled: h
    }),
    {
      role: E,
      ...x
    } = v,
    A = "Duplicate key in markdown source. Edit the raw frontmatter to resolve this before using preview controls.",
    M = gMt(() => AMm(n, i), [i, n]),
    D = _P(B => {
      s({
        type: "rename",
        currentKey: t,
        nextKey: B
      });
    }, [s, t]),
    L = _P(B => {
      s({
        type: "set",
        key: t,
        value: B
      });
    }, [s, t]),
    O = _P(B => {
      p(t, B);
    }, [t, p]),
    F = _P(() => {
      g(t);
    }, [g, t]),
    H = X4("div", {
      className: "fm-row",
      "data-dragging": w || void 0,
      "data-drop-indicator": r || void 0,
      "data-readonly": h || void 0,
      ref: y,
      children: [X4("div", {
        className: "fm-row__label",
        children: [h ? X4("span", {
          className: "fm-row__handle fm-row__handle-group",
          children: [Km(rp, {
            "aria-label": `${t} has duplicate frontmatter keys`,
            className: "fm-row__handle-button",
            disabled: !0,
            icon: Fdk(i),
            size: "sm"
          }), Km("span", {
            "aria-hidden": !0,
            className: "fm-row__drag-handle-placeholder"
          })]
        }) : Km(Ndk, {
          dragAttributes: x,
          dragListeners: b,
          isDragging: w,
          kind: i,
          onChangeType: B => a(t, B),
          onCopy: () => l(t),
          onCut: () => c(t),
          onPaste: () => u(t),
          onRemove: () => s({
            type: "remove",
            key: t
          }),
          propertyKey: t
        }), h ? Km("span", {
          className: "fm-key",
          children: t
        }) : Km(Mdk, {
          description: f,
          existingKeys: o,
          onChange: D,
          value: t
        })]
      }), Km("div", {
        className: "fm-row__value",
        children: h ? Km("span", {
          className: "fm-readonly-value",
          children: M || "Empty"
        }) : Km(Odk, {
          kind: i,
          onEndTextEdit: F,
          onSetTextValue: O,
          onSetValue: L,
          propertyKey: t,
          value: n
        })
      })]
    });
  return h ? Km(Zh, {
    content: A,
    placement: "top",
    children: H
  }) : H;
});
function Udk({
  entryKey: e,
  kind: t,
  value: n,
  width: i
}) {
  const r = gMt(() => AMm(n, t), [t, n]);
  return X4("div", {
    className: "fm-row fm-row--drag-preview",
    style: i ? {
      width: i
    } : void 0,
    children: [X4("div", {
      className: "fm-row__label",
      children: [Km(ki, {
        "aria-hidden": !0,
        className: "fm-row__drag-preview-icon",
        name: "gripper",
        size: "sm"
      }), Km("span", {
        className: "fm-key",
        children: e
      })]
    }), Km("div", {
      className: "fm-row__value",
      children: Km("span", {
        className: "fm-drag-preview-value",
        children: r || "Empty"
      })
    })]
  });
}
var $dk = {
    x: 0,
    y: 0,
    scaleX: 1,
    scaleY: 1
  },
  Hdk = [];
function Wdk() {
  return $dk;
}
function Gdk({
  frontmatter: e,
  duplicateKeys: t = Hdk,
  onChange: n,
  clipboardService: i,
  hiddenKeys: r,
  onUndoableAction: s,
  undoHandleRef: o,
  showSkillHeader: a = !1,
  knownKeys: c
}) {
  const [l, u] = kFe(!1),
    [h, p] = kFe(null),
    [g, f] = kFe(null),
    [v, b] = kFe(void 0),
    y = YXn(null),
    {
      entries: w,
      keys: E,
      keyIndexMap: x,
      labelColumnWidth: A,
      dispatch: M,
      changeType: D,
      cutProperty: L,
      copyProperty: O,
      pasteProperty: F,
      setTextProperty: H,
      endTextEdit: B,
      undo: G,
      redo: j
    } = mdk(e, n, i, s);
  hIr(() => (o && (o.current = {
    undo: G,
    redo: j
  }), () => {
    o && (o.current = null);
  }), [o, G, j]);
  const q = _P(me => {
      H("name", me);
    }, [H]),
    z = _P(() => {
      B("name");
    }, [B]),
    Y = _P(me => {
      const Ce = Cdk(e, me);
      Ce && M({
        type: "set",
        key: Ce.key,
        value: Ce.value
      });
    }, [M, e]),
    Z = gMt(() => new Set(E), [E]),
    X = gMt(() => new Set(t), [t]),
    K = gMt(() => new Map((c ?? []).map(me => [me.key, me.description])), [c]),
    Q = gMt(() => (c ?? []).filter(me => !Z.has(me.key)), [c, Z]),
    te = _P(me => {
      M({
        type: "add",
        key: me.key,
        value: EMm(me.kind)
      });
    }, [M]),
    ee = _P(me => {
      u(!1), M({
        type: "add",
        key: me,
        value: ""
      });
    }, [M]),
    ne = _P(() => {
      u(!1);
    }, []),
    oe = _P(() => {
      u(!0);
    }, []),
    ce = KVy(zVy(naa, {
      activationConstraint: {
        distance: 5
      }
    })),
    le = _P(me => {
      p(String(me.active.id)), f(null), b(y.current?.offsetWidth);
    }, []),
    ue = _P(me => {
      f(me.over?.id ? String(me.over.id) : null);
    }, []),
    de = _P(me => {
      p(null), f(null), b(void 0);
      const {
        active: Ce,
        over: ye
      } = me;
      if (!ye || Ce.id === ye.id) return;
      const ke = x.get(String(Ce.id)) ?? -1,
        Re = x.get(String(ye.id)) ?? -1;
      ke === -1 || Re === -1 || M({
        type: "reorder",
        reorderedKeys: C1a([...E], ke, Re)
      });
    }, [E, x, M]),
    pe = _P(() => {
      p(null), f(null), b(void 0);
    }, []),
    fe = gMt(() => ({
      "--fm-label-width": A
    }), [A]);
  return X4(Edk, {
    children: [a && Km(Tdk, {
      frontmatter: e,
      onIconColorChange: Y,
      onNameChange: q,
      onNameCommit: z
    }), Km(Qee, {
      action: "Properties",
      className: "fm-panel",
      contentClassName: "fm-panel__body",
      defaultOpen: !0,
      children: X4("div", {
        ref: y,
        style: fe,
        children: [X4(Kqy, {
          collisionDetection: eqy,
          onDragCancel: pe,
          onDragEnd: de,
          onDragOver: ue,
          onDragStart: le,
          sensors: ce,
          children: [Km(Buk, {
            items: E,
            strategy: Wdk,
            children: w.map(([me, Ce]) => {
              if (r?.has(me)) return null;
              const ye = T1a(Ce);
              let ke;
              if (h && g && g === me && h !== me) {
                const Re = x.get(h) ?? -1,
                  Ne = x.get(me) ?? -1;
                ke = Re < Ne ? "after" : "before";
              }
              return Km(Bdk, {
                dispatch: M,
                dropIndicator: ke,
                endTextEdit: B,
                entryKey: me,
                existingKeys: Z,
                isDuplicateKey: X.has(me),
                keyDescription: K.get(me),
                kind: ye,
                onChangeType: D,
                onCopy: O,
                onCut: L,
                onPaste: F,
                setTextProperty: H,
                value: Ce
              }, me);
            })
          }), Km(hzy, {
            dropAnimation: null,
            children: h != null && e[h] !== void 0 ? Km(Udk, {
              entryKey: h,
              kind: T1a(e[h]),
              value: e[h],
              width: v
            }) : null
          })]
        }), l && X4("div", {
          className: "fm-row",
          children: [X4("div", {
            className: "fm-row__label",
            children: [X4("span", {
              className: "fm-row__handle fm-row__handle-group",
              children: [Km(rp, {
                "aria-label": "Text property",
                className: "fm-row__handle-button",
                disabled: !0,
                icon: "paragraph",
                size: "sm"
              }), Km("span", {
                "aria-hidden": !0,
                className: "fm-row__drag-handle-placeholder"
              })]
            }), Km(xdk, {
              existingKeys: Z,
              onCommit: ee,
              onDelete: ne
            })]
          }), Km("div", {
            className: "fm-row__value",
            children: Km("input", {
              className: "fm-value-input",
              disabled: !0,
              placeholder: "Empty",
              value: ""
            })
          })]
        }), Q.length > 0 ? X4(Pi, {
          children: [Km(Pi.Trigger, {
            children: Km(Sr, {
              className: "fm-add-button",
              size: "sm",
              variant: "text",
              leadingIcon: "plus",
              children: "Add property"
            })
          }), X4(Pi.Content, {
            "aria-label": "Add property",
            children: [Km(Pi.Section, {
              children: Q.map(me => Km(Pi.Item, {
                description: me.description,
                leading: Km(ki, {
                  "aria-hidden": !0,
                  name: XXn(me.kind).icon
                }),
                onSelect: () => te(me),
                children: me.key
              }, me.key))
            }), Km(Pi.Section, {
              children: Km(Pi.Item, {
                leading: Km(ki, {
                  "aria-hidden": !0,
                  name: "pencil"
                }),
                onSelect: oe,
                children: "Custom property"
              })
            })]
          })]
        }) : Km(Sr, {
          className: "fm-add-button",
          onClick: oe,
          size: "sm",
          variant: "text",
          leadingIcon: "plus",
          children: "Add property"
        })]
      })
    })]
  });
}
NC(), mlr(), I();
var jdk = [{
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
I();
var NMm = 100,
  Vdk = class {
    constructor() {
      this.undoLog = [], this.redoLog = [], this.pendingProgrammaticBodyChanges = 0;
    }
    recordBodyChange() {
      return this.pendingProgrammaticBodyChanges > 0 ? (this.pendingProgrammaticBodyChanges--, "suppressed") : (this.recordUserAction("body"), "recorded");
    }
    recordFrontmatterChange() {
      this.recordUserAction("frontmatter");
    }
    takeNext(e) {
      return (e === "undo" ? this.undoLog : this.redoLog).pop();
    }
    recordRoutedAction(e, t) {
      (e === "undo" ? this.redoLog : this.undoLog).push(t), t === "body" && this.pendingProgrammaticBodyChanges++;
    }
    restoreRoutedAction(e, t) {
      (e === "undo" ? this.undoLog : this.redoLog).push(t);
    }
    recordUserAction(e) {
      this.undoLog.push(e), this.undoLog.length > NMm && this.undoLog.splice(0, this.undoLog.length - NMm), this.redoLog.length = 0;
    }
  };
I(), I(), mi();
import { memo as qdk, useEffect as zdk, useMemo as I1a, useState as Kdk } from "./react-runtime/react/esm-index-production.js";
I(), v1(), nif(), D_(), D0e(), Uof(), amf(), UCs(), P$f(), gWf(), fk(), UE(), e_s(), dgl(), yh();
var Ydk = Db,
  Xdk = Xy,
  x1a = zvt,
  A1a = RD,
  OMm = Kvt,
  Zdk = Jvs,
  R1a = eif,
  Qdk = qr;
I(), I();
function Xin(e) {
  const t = [],
    n = new Set();
  for (const i of e.cardOrder) e.cards[i] === void 0 || n.has(i) || (n.add(i), t.push(i));
  for (const i of Object.keys(e.cards)) n.has(i) || (n.add(i), t.push(i));
  return t;
}
I();
function Jdk(e, t) {
  return e.config.propertyDefinitions.find(n => n.id === t);
}
function vMt(e, t) {
  return e?.options?.find(n => n.id === t);
}
function FMm(e, t) {
  const n = e.properties[t];
  return typeof n == "string" ? n : void 0;
}
function ehk(e, t) {
  const {
      dependency: n
    } = e.config,
    i = FMm(t, n.completionPropertyId);
  return i !== void 0 && n.completionOptionIds.includes(i);
}
function thk(e, t) {
  const n = FMm(t, e.config.dependency.completionPropertyId);
  return n !== void 0 && (e.config.dependency.ignoredOptionIds ?? []).includes(n);
}
function nhk(e, t) {
  const n = Jdk(e, e.config.view.groupBy),
    i = vMt(n, t);
  return {
    label: i?.label ?? t,
    tone: i?.tone ?? "default",
    icon: i?.icon
  };
}
var _Mt = '["missing"]',
  gIr = "No Value";
function bMt(e, t) {
  const n = e.toLocaleLowerCase(),
    i = t.toLocaleLowerCase();
  return n < i ? -1 : n > i ? 1 : e < t ? -1 : e > t ? 1 : 0;
}
function rje(e, t) {
  return e.config.propertyDefinitions.find(n => n.id === t);
}
function fIr(e, t) {
  switch (e.type) {
    case "text":
    case "select":
      return typeof t != "string";
    case "number":
      return typeof t != "number";
    case "boolean":
      return typeof t != "boolean";
    case "multiSelect":
      return !Array.isArray(t) || t.length === 0;
    default:
      return e;
  }
}
function vIr(e, t) {
  const n = e.options.findIndex(i => i.id === t);
  return n === -1 ? e.options.length : n;
}
function ihk(e, t, n) {
  switch (e.type) {
    case "number":
      return typeof t == "number" && typeof n == "number" ? t - n : 0;
    case "boolean":
      return typeof t == "boolean" && typeof n == "boolean" ? Number(t) - Number(n) : 0;
    case "select":
      {
        if (typeof t != "string" || typeof n != "string") return 0;
        const i = vIr(e, t) - vIr(e, n);
        return i === 0 ? bMt(vMt(e, t)?.label ?? t, vMt(e, n)?.label ?? n) : i;
      }
    case "multiSelect":
      {
        if (!Array.isArray(t) || !Array.isArray(n)) return 0;
        const i = o => vMt(e, o)?.label ?? o,
          r = [...t].map(i).sort(bMt).join(", "),
          s = [...n].map(i).sort(bMt).join(", ");
        return bMt(r, s);
      }
    case "text":
      return typeof t == "string" && typeof n == "string" ? bMt(t, n) : 0;
    default:
      return e;
  }
}
function ZXn(e, t) {
  return JSON.stringify([e, t]);
}
function _Ir(e, t) {
  if (fIr(e, t)) return {
    key: _Mt,
    label: gIr,
    tone: "default"
  };
  switch (e.type) {
    case "select":
      {
        if (typeof t != "string") return {
          key: _Mt,
          label: gIr,
          tone: "default"
        };
        const n = vMt(e, t);
        return {
          key: ZXn(e.type, t),
          label: n?.label ?? t,
          tone: n?.tone ?? "default",
          ...(n?.icon === void 0 ? {} : {
            icon: n.icon
          })
        };
      }
    case "multiSelect":
      {
        if (!Array.isArray(t)) return {
          key: _Mt,
          label: gIr,
          tone: "default"
        };
        const n = [...t].sort((s, o) => {
            const a = vIr(e, s) - vIr(e, o);
            return a === 0 ? bMt(s, o) : a;
          }),
          [i] = n,
          r = n.length === 1 && i !== void 0 ? vMt(e, i)?.icon : void 0;
        return {
          key: ZXn(e.type, n),
          label: n.map(s => vMt(e, s)?.label ?? s).join(", "),
          tone: "default",
          ...(r === void 0 ? {} : {
            icon: r
          })
        };
      }
    case "boolean":
      return {
        key: ZXn(e.type, t),
        label: t === !0 ? "Yes" : "No",
        tone: "default"
      };
    case "number":
      return {
        key: ZXn(e.type, t),
        label: String(t),
        tone: "default"
      };
    case "text":
      return {
        key: ZXn(e.type, t),
        label: t === "" ? "Empty" : String(t),
        tone: "default"
      };
    default:
      return e;
  }
}