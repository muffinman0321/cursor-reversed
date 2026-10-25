function _2p(e, t) {
  if (Bb(e)) return e;
  const n = e.getPreviousSibling(),
    i = e.getNextSibling(),
    r = rSe();
  if (r.setFormat(e.getFormatType()), r.setIndent(e.getIndent()), VIt(r, e.getChildren()), Bb(n) && t === n.getListType()) return n.append(r), e.remove(), Bb(i) && t === i.getListType() && (VIt(n, i.getChildren()), i.remove()), n;
  if (Bb(i) && t === i.getListType()) return i.getFirstChildOrThrow().insertBefore(r), e.remove(), i;
  {
    const s = Tne(t);
    return s.append(r), e.replace(s), Ene(s), s;
  }
}
function b2p(e, t) {
  const n = e.getLastChild(),
    i = t.getFirstChild();
  n && i && J2e(n) && J2e(i) && (b2p(n.getFirstChild(), i.getFirstChild()), i.remove());
  const r = t.getChildren();
  r.length > 0 && (e.append(...r), Ene(e)), t.remove();
}
function cNb(e) {
  e.update(() => {
    const t = dl();
    if (kc(t)) {
      const n = new Set(),
        i = t.getNodes(),
        r = t.anchor.getNode();
      if (v2p(r, i)) n.add(zKo(r));else for (let s = 0; s < i.length; s++) {
        const o = i[s];
        if (pZs(o)) {
          const a = zDb(o, oot);
          a != null && n.add(zKo(a));
        }
      }
      for (const s of n) {
        let o = s;
        const a = g2p(s);
        for (const c of a) {
          const l = Lx();
          VIt(l, c.getChildren()), o.insertAfter(l), o = l, c.__key === t.anchor.key && t.anchor.set(l.getKey(), 0, "element"), c.__key === t.focus.key && t.focus.set(l.getKey(), 0, "element"), c.remove();
        }
        s.remove();
      }
    }
  });
}
function Ene(e, t) {
  const n = t || e.getChildren();
  if (n !== void 0) for (let i = 0; i < n.length; i++) {
    const r = n[i];
    if (kT(r)) {
      const s = r.getValue(),
        o = aNb(r);
      s !== o && r.setValue(o);
    }
  }
}
function lNb(e) {
  const t = new Set();
  if (J2e(e) || t.has(e.getKey())) return;
  const n = e.getParent(),
    i = e.getNextSibling(),
    r = e.getPreviousSibling();
  if (J2e(i) && J2e(r)) {
    const s = r.getFirstChild();
    if (Bb(s)) {
      s.append(e);
      const o = i.getFirstChild();
      if (Bb(o)) {
        const a = o.getChildren();
        VIt(s, a), i.remove(), t.add(i.getKey());
      }
      Ene(s);
    }
  } else if (J2e(i)) {
    const s = i.getFirstChild();
    if (Bb(s)) {
      const o = s.getFirstChild();
      o !== null && o.insertBefore(e), Ene(s);
    }
  } else if (J2e(r)) {
    const s = r.getFirstChild();
    Bb(s) && (s.append(e), Ene(s));
  } else if (Bb(n)) {
    const s = rSe(),
      o = Tne(n.getListType());
    s.append(o), o.append(e), r ? r.insertAfter(s) : i ? i.insertBefore(s) : n.append(s), Ene(o);
  }
  Bb(n) && Ene(n);
}
function uNb(e) {
  if (J2e(e)) return;
  const t = e.getParent(),
    n = t ? t.getParent() : void 0,
    i = n ? n.getParent() : void 0;
  if (Bb(i) && kT(n) && Bb(t)) {
    const r = t ? t.getFirstChild() : void 0,
      s = t ? t.getLastChild() : void 0;
    if (e.is(r)) n.insertBefore(e), t.isEmpty() && n.remove();else if (e.is(s)) n.insertAfter(e), t.isEmpty() && n.remove();else {
      const o = t.getListType(),
        a = rSe(),
        c = Tne(o);
      a.append(c), e.getPreviousSiblings().forEach(h => c.append(h));
      const l = rSe(),
        u = Tne(o);
      l.append(u), VIt(u, e.getNextSiblings()), n.insertBefore(a), n.insertAfter(l), n.replace(e);
    }
    Ene(t), Ene(i);
  }
}
function dNb() {
  const e = dl();
  if (!kc(e) || !e.isCollapsed()) return !1;
  const t = e.anchor.getNode();
  if (!kT(t) || t.getTextContent() !== "") return !1;
  const n = zKo(t),
    i = t.getParent();
  HQt(Bb(i), "A ListItemNode must have a ListNode for a parent.");
  const r = i.getParent();
  let s;
  if (fte(r)) s = Lx(), n.insertAfter(s);else if (kT(r)) s = rSe(), r.insertAfter(s);else return !1;
  s.select();
  const o = t.getNextSiblings();
  if (o.length > 0) {
    const a = Tne(i.getListType());
    if (Wet(s)) s.insertAfter(a);else {
      const c = rSe();
      c.append(a), s.insertAfter(c);
    }
    o.forEach(c => {
      c.remove(), a.append(c);
    });
  }
  return oNb(t), !0;
}
var hNb = ku("INSERT_UNORDERED_LIST_COMMAND"),
  pNb = ku("INSERT_ORDERED_LIST_COMMAND"),
  mNb = ku("INSERT_CHECK_LIST_COMMAND"),
  gNb = ku("REMOVE_LIST_COMMAND");
yT(), ti();
function fNb() {
  const [e] = Fb();
  return sn(() => {
    Rn(tSe(e.registerCommand(mNb, () => (KKo(e, "check"), !0), nE), e.registerCommand(v8e, t => C2p(t, e, !1), nE), e.registerCommand(f8e, t => C2p(t, e, !0), nE), e.registerCommand(Q1e, t => {
      if (YKo() != null) {
        const i = e.getRootElement();
        return i?.focus(), !0;
      }
      return !1;
    }, nE), e.registerCommand(WZs, t => {
      const n = YKo();
      return n != null && e.isEditable() ? (e.update(() => {
        const i = lLe(n);
        kT(i) && (t.preventDefault(), i.toggleChecked());
      }), !0) : !1;
    }, nE), e.registerCommand(QLn, t => e.getEditorState().read(() => {
      const n = dl();
      if (kc(n) && n.isCollapsed()) {
        const {
            anchor: i
          } = n,
          r = i.type === "element";
        if (r || i.offset === 0) {
          const s = i.getNode(),
            o = JHe(s, a => Yc(a) && !a.isInline());
          if (kT(o)) {
            const a = o.getParent();
            if (Bb(a) && a.getListType() === "check" && (r || o.getFirstDescendant() === s)) {
              const c = e.getElementByKey(o.__key);
              if (c != null && document.activeElement !== c) return c.focus(), t.preventDefault(), !0;
            }
          }
        }
      }
      return !1;
    }), nE), vNb()));
  }), null;
}
var y2p = 0;
function vNb() {
  return y2p++ === 0 && (document.addEventListener("click", k2p), document.addEventListener("pointerdown", w2p)), () => {
    --y2p === 0 && (document.removeEventListener("click", k2p), document.removeEventListener("pointerdown", w2p));
  };
}
function S2p(e, t) {
  const n = e.target;
  if (n === null || !HIt(n)) return;
  const i = n.firstChild;
  if (i != null && HIt(i) && (i.tagName === "UL" || i.tagName === "OL")) return;
  const r = n.parentNode;
  if (!r || r.__lexicalListType !== "check") return;
  const s = e.pageX,
    o = n.getBoundingClientRect();
  (n.dir === "rtl" ? s < o.right && s > o.right - 20 : s > o.left && s < o.left + 20) && t();
}
function k2p(e) {
  S2p(e, () => {
    const t = e.target,
      n = _Nb(t);
    n != null && n.isEditable() && n.update(() => {
      if (e.target) {
        const i = lLe(t);
        kT(i) && (t.focus(), i.toggleChecked());
      }
    });
  });
}
function w2p(e) {
  S2p(e, () => {
    e.preventDefault();
  });
}
function _Nb(e) {
  let t = e;
  for (; t;) {
    if (t.__lexicalEditor) return t.__lexicalEditor;
    t = t.parentNode;
  }
  return null;
}
function YKo() {
  const e = document.activeElement;
  return e != null && e.tagName === "LI" && e.parentNode != null && e.parentNode.__lexicalListType === "check" ? e : null;
}
function bNb(e, t) {
  let n = t ? e.getPreviousSibling() : e.getNextSibling(),
    i = e;
  for (; n == null && kT(i);) i = i.getParentOrThrow().getParent(), i != null && (n = t ? i.getPreviousSibling() : i.getNextSibling());
  for (; kT(n);) {
    const r = t ? n.getLastChild() : n.getFirstChild();
    if (!Bb(r)) return n;
    n = t ? r.getLastChild() : r.getFirstChild();
  }
  return null;
}
function C2p(e, t, n) {
  const i = YKo();
  return i != null && t.update(() => {
    const r = lLe(i);
    if (!kT(r)) return;
    const s = bNb(r, n);
    if (s != null) {
      s.selectStart();
      const o = t.getElementByKey(s.__key);
      o != null && (e.preventDefault(), setTimeout(() => {
        o.focus();
      }, 0));
    }
  }), !1;
}
I(), yT(), ti(), I(), Ve(), yT(), ti(), yT();
var yNb = ku("INSERT_HORIZONTAL_RULE_COMMAND");
function SNb(e) {
  const [t] = Fb(),
    [n, i, r] = nNb(e.nodeKey),
    s = o => {
      if (n() && mte(dl())) {
        o.preventDefault();
        const c = BI(e.nodeKey);
        T2p(c) && c.remove(), i(!1);
      }
      return !1;
    };
  return sn(() => {
    Rn(tSe(t.registerCommand(gWi, o => {
      const a = t.getElementByKey(e.nodeKey);
      return o.target === a ? (o.shiftKey || r(), i(!n), !0) : !1;
    }, nE), t.registerCommand(JLn, s, nE), t.registerCommand(sGt, s, nE)));
  }), sn(() => {
    const o = t.getElementByKey(e.nodeKey);
    o !== null && (o.className = n() ? "selected" : "");
  }), null;
}
var Nfr = class xQm extends OWi {
  static getType() {
    return "horizontalrule";
  }
  static clone(t) {
    return new xQm(t.__key);
  }
  static importJSON(t) {
    return Ofr();
  }
  static importDOM() {
    return {
      hr: () => ({
        conversion: kNb,
        priority: 0
      })
    };
  }
  exportJSON() {
    return {
      type: "horizontalrule",
      version: 1
    };
  }
  exportDOM() {
    return {
      element: document.createElement("hr")
    };
  }
  createDOM() {
    return document.createElement("hr");
  }
  getTextContent() {
    return `
`;
  }
  isInline() {
    return !1;
  }
  updateDOM() {
    return !1;
  }
  decorate() {
    const t = this;
    return _e(SNb, {
      get nodeKey() {
        return t.__key;
      }
    });
  }
};
function kNb() {
  return {
    node: Ofr()
  };
}
function Ofr() {
  return cbe(new Nfr());
}
function T2p(e) {
  return e instanceof Nfr;
}
I(), yT(), ti();
function wNb() {
  const [e] = Fb();
  return Rn(e.registerCommand(yNb, t => {
    const n = dl();
    if (!kc(n)) return !1;
    if (n.focus.getNode() !== null) {
      const r = Ofr();
      KDb(r);
    }
    return !0;
  }, Bf)), null;
}
I(), ti(), I(), yT(), ti();
function CNb(e) {
  Rn(tSe(e.registerCommand(pNb, () => (KKo(e, "number"), !0), nE), e.registerCommand(hNb, () => (KKo(e, "bullet"), !0), nE), e.registerCommand(gNb, () => (cNb(e), !0), nE), e.registerCommand(mwt, () => !!dNb(), nE)));
}
function TNb() {
  const [e] = Fb();
  return sn(() => {
    if (!e.hasNodes([jIt, oot])) throw new Error("ListPlugin: ListNode and/or ListItemNode not registered on editor");
  }), CNb(e), null;
}
I(), yT(), ti(), I(), I(), ti(), I(), Ve(), ti(), I(), yT(), ti();
function ENb(e, t) {
  const n = [];
  for (let i = 0; i < e.length; i++) {
    const r = t(e[i]);
    r !== null && n.push(r);
  }
  return n;
}
function INb(e) {
  const t = e.getNodes();
  if (ENb(t, c => oZs(c) && c.canIndent() ? c : null).length > 0) return !0;
  const i = e.anchor,
    r = e.focus,
    s = r.isBefore(i) ? r : i,
    o = s.getNode(),
    a = DKo(o);
  if (a.canIndent()) {
    const c = a.getKey();
    let l = aZs();
    if (l.anchor.set(c, 0, "element"), l.focus.set(c, 0, "element"), l = eZs(l), l.anchor.is(s)) return !0;
  }
  return !1;
}
function xNb(e) {
  return e.registerCommand(b8e, t => {
    const n = dl();
    if (!kc(n)) return !1;
    t.preventDefault();
    const i = INb(n) ? t.shiftKey ? Xet : y8e : eNn;
    return e.dispatchCommand(i, void 0);
  }, Bf);
}
function ANb() {
  const [e] = Fb();
  return sn(() => {
    Rn(xNb(e));
  }), null;
}
I(), Ve(), ti(), Jt(), ro(), yT();
function RNb(e) {
  const t = e.anchor;
  if (t.type !== "text") return null;
  const n = t.getNode();
  if (!n.isSimpleText()) return null;
  let i = t.offset;
  const r = n.getTextContent(),
    o = r.slice(i).search(/\s/);
  return o !== -1 ? i = i + o : i = r.length, n.getTextContent().slice(0, i);
}
function MNb(e, t) {
  const n = ua().getSelection();
  if (n === null || !n.isCollapsed) return !1;
  const i = n.anchorNode,
    r = e,
    s = n.anchorOffset;
  if (i == null || s == null) return !1;
  try {
    t.setStart(i, r), t.setEnd(i, s);
  } catch {
    return !1;
  }
  return !0;
}
function XKo(e) {
  let t = null;
  return e.getEditorState().read(() => {
    const n = dl();
    kc(n) && (t = RNb(n));
  }), t;
}
function DNb(e, t) {
  return t !== 0 ? !1 : e.getEditorState().read(() => {
    const n = dl();
    if (kc(n)) {
      const s = n.anchor.getNode().getPreviousSibling();
      return _l(s) && s.isTextEntity();
    }
    return !1;
  });
}
var EvC = ku("SCROLL_TYPEAHEAD_OPTION_INTO_VIEW_COMMAND");
function PNb(e) {
  const [t] = Fb(),
    [n, i] = $t(null),
    r = PLb(n, i, e.anchorClassName, e.attachToElement),
    s = () => {
      e.onClose && e.onClose(), i(null);
    },
    o = a => {
      e.onOpen != null && n() === null && e.onOpen(a), i(a);
    };
  return sn(() => {
    const a = c => {
      c.target instanceof HTMLElement && !c.target.closest("." + (e.anchorClassName ?? ".typeahead-popover")) && s();
    };
    ua().document.addEventListener("mousedown", a), Rn(() => {
      ua().document.removeEventListener("mousedown", a);
    });
  }), sn(xv(n, () => {
    const a = () => {
        t.getEditorState().read(() => {
          const l = rn.document.createRange(),
            u = dl(),
            h = XKo(t);
          if (!kc(u) || !u.isCollapsed() || h === null || l === null) {
            e.onQueryChange(null), s();
            return;
          }
          const p = e.triggerFn(h, t);
          if (e.onQueryChange(p ? p.matchingString : null), p !== null && !DNb(t, p.leadOffset) && MNb(p.leadOffset, l) !== null) {
            rKc(() => o({
              getRect: () => l.getBoundingClientRect(),
              match: p
            }));
            return;
          }
          s();
        });
      },
      c = t.registerUpdateListener(a);
    Rn(() => {
      c();
    });
  })), _e(Dt, {
    get when() {
      return n() !== null && t !== null;
    },
    get children() {
      return _e(DLb, {
        close: s,
        get resolution() {
          return n();
        },
        editor: t,
        anchorElementRef: r,
        get options() {
          return e.options;
        },
        get menuRenderFn() {
          return e.menuRenderFn;
        },
        get onSelectOption() {
          return e.onSelectOption;
        },
        shouldSplitNodeWithQuery: !0
      });
    }
  });
}
I(), I(), ti();
function LNb(e, t, n = 1e3) {
  const i = () => t() || _Np();
  sn(() => {
    Rn(tPb(e, i(), n));
  });
}
function NNb(e, t, n = 1e3, i, r, s) {
  const o = () => t() || _Np();
  sn(() => {
    Rn(nPb(e, o(), n, i, r, s));
  });
}
function E2p(e) {
  const [t] = Fb();
  return LNb(t, () => e.externalHistoryState), null;
}
yT(), ho(), I(), xy(), Nrt();
function I2p(e) {
  return _l(e) && !Prt(e) && e.getTextContent() === "" && (e.isSegmented() || e.isToken());
}
function x2p(e) {
  return _l(e) && !Prt(e) && !e.isToken() && !e.isSegmented();
}
function ONb(e) {
  let t = e;
  for (; I2p(t);) t = t.getNextSibling();
  return x2p(t) ? t : null;
}
function A2p(e) {
  return I2p(e) && (Prt(e.getPreviousSibling()) || Prt(e.getNextSibling()));
}
function FNb(e) {
  if (!A2p(e)) return;
  const t = e.getPreviousSibling(),
    n = e.getNextSibling(),
    i = dl();
  if (kc(i) && i.isCollapsed() && i.anchor.type === "text" && i.anchor.key === e.getKey()) {
    const r = ONb(n);
    r ? r.select(0, 0) : x2p(t) && t.select();
  }
  e.remove();
}
function BNb() {
  for (const e of Qp().getAllTextNodes()) FNb(e);
}
function UNb(e) {
  return e.registerMutationListener(fLe, t => {
    if (e.isComposing()) return;
    let n = !1;
    e.getEditorState().read(() => {
      for (const [i, r] of t) {
        if (r === "destroyed") continue;
        const s = BI(i);
        if (s && A2p(s)) {
          n = !0;
          break;
        }
      }
    }), n && e.update(() => {
      BNb();
    });
  });
}
Nrt(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), zy(), yT(), xy(), i4(), Jt(), jg(), BU(), Rb(), Fo(), Si(), we(), ga(), Zp(), Ar(), Qt(), eo(), rr(), VD(), pN(), lo(), aZ(), qp(), di(), I(), BY(), Jt(), br(), Ct(), we(), f2(), E6(), hi(), qn(), Ui(), Qt(), pN(), Wi(), nt(), xu(), lo(), pr(), di(), FR(), Nc(), $i(), Ul(), Dg(), l2e(), ro(), I(), ro(), ii(), Ct(), we();
var R2p = class extends Ee {
    constructor(e) {
      if (super(), this.channelName = e, this._onDidReceiveData = this._register(new be()), this.onDidReceiveData = this._onDidReceiveData.event, "BroadcastChannel" in rn) try {
        this.broadcastChannel = new BroadcastChannel(e);
        const t = n => {
          this._onDidReceiveData.fire(n.data);
        };
        this.broadcastChannel.addEventListener("message", t), this._register(en(() => {
          this.broadcastChannel && (this.broadcastChannel.removeEventListener("message", t), this.broadcastChannel.close());
        }));
      } catch (t) {
        console.warn("Error while creating broadcast channel. Falling back to localStorage.", Wm(t));
      }
      this.broadcastChannel || (this.channelName = `BroadcastDataChannel.${e}`, this.createBroadcastChannel());
    }
    createBroadcastChannel() {
      const e = t => {
        t.key === this.channelName && t.newValue && this._onDidReceiveData.fire(JSON.parse(t.newValue));
      };
      rn.addEventListener("storage", e), this._register(en(() => rn.removeEventListener("storage", e)));
    }
    postData(e) {
      this.broadcastChannel ? this.broadcastChannel.postMessage(e) : (localStorage.removeItem(this.channelName), localStorage.setItem(this.channelName, JSON.stringify(e)));
    }
  },
  sI = class {
    constructor(e) {
      this.identifier = e;
    }
  },
  GF = class {
    constructor(e) {
      this.identifier = e;
    }
  };
async function M2p(e) {
  const t = [],
    n = ab.uriList.toLowerCase();
  if (e.has(n)) try {
    const i = await e.get(n)?.asString(),
      r = JSON.stringify(HHe.parse(i ?? ""));
    t.push(...knl(r));
  } catch {}
  return t;
}
var qIt = class {
  constructor(e, t, n, i, r, s, o, a) {
    this.options = e, this.fileService = t, this.workspacesService = n, this.editorService = i, this.workspaceEditingService = r, this.hostService = s, this.contextService = o, this.instantiationService = a;
  }
  async handleDrop(e, t, n, i, r) {
    const s = await this.instantiationService.invokeFunction(c => E1i(c, e));
    if (!s.length) return;
    if (await this.hostService.focus(t), this.options.allowWorkspaceOpen) {
      const c = id(s.filter(l => l.allowWorkspaceOpen && l.resource?.scheme === ft.file).map(l => l.resource));
      if (c.length > 0 && (await this.handleWorkspaceDrop(c))) return;
    }
    const o = id(s.filter(c => c.isExternal && c.resource?.scheme === ft.file).map(c => c.resource));
    o.length && this.workspacesService.addRecentlyOpened(o.map(c => ({
      fileUri: c
    })));
    const a = n?.();
    await this.editorService.openEditors(s.map(c => ({
      ...c,
      resource: c.resource,
      options: {
        ...c.options,
        ...r,
        pinned: !0
      }
    })), a, {
      validateTrust: !0
    }), i?.(a);
  }
  async handleWorkspaceDrop(e) {
    const t = [],
      n = [];
    return await Promise.all(e.map(async i => {
      if (mBt(i)) {
        t.push({
          workspaceUri: i
        });
        return;
      }
      try {
        const r = await this.fileService.stat(i);
        r.isDirectory && (t.push({
          folderUri: r.resource
        }), n.push({
          uri: r.resource
        }));
      } catch {}
    })), t.length === 0 ? !1 : (t.length > n.length || n.length === 1 ? await this.hostService.openWindow(t) : EMe(this.contextService.getWorkspace()) ? await this.workspaceEditingService.addFolders(n) : await this.workspaceEditingService.createAndEnterWorkspace(n), !0);
  }
};
qIt = re([C(1, Mi), C(2, JD), C(3, hn), C(4, bae), C(5, ec), C(6, ei), C(7, wt)], qIt);
function eWe(e, t, n, i) {
  if (t.length === 0 || !n.dataTransfer) return;
  const r = e.get(tm),
    s = e.get(hn),
    o = e.get(Mi),
    a = e.get(pc),
    c = id(t.map(g => Ae.isUri(g) ? {
      resource: g
    } : Fgs(g) ? Ae.isUri(g.editor.resource) ? {
      resource: g.editor.resource
    } : void 0 : {
      ...g,
      resource: g.selection ? q3(g.resource, g.selection) : g.resource
    })),
    l = c.filter(({
      resource: g
    }) => o.hasProvider(g));
  if (!i?.disableStandardTransfer) {
    const g = Ho ? `\r
` : `
`;
    n.dataTransfer.setData(CM.TEXT, l.map(({
      resource: v
    }) => a.getUriLabel(v, {
      noPrefix: !0
    })).join(g));
    const f = l.find(({
      isDirectory: v
    }) => !v);
    if (f) {
      const v = $d.uriToFileUri(f.resource);
      v.scheme === ft.file && n.dataTransfer.setData(CM.DOWNLOAD_URL, [ab.binary, _o(f.resource), v.toString()].join(":"));
    }
  }
  const u = l.filter(({
    isDirectory: g
  }) => !g);
  u.length && n.dataTransfer.setData(CM.RESOURCES, JSON.stringify(u.map(({
    resource: g
  }) => g.toString())));
  const h = yn.as(X5t.DragAndDropContribution).getAll();
  for (const g of h) g.setData(c, n);
  const p = [];
  for (const g of t) {
    let f;
    if (Fgs(g)) {
      const v = g.editor.toUntyped({
        preserveViewState: g.groupId
      });
      v && (f = {
        ...v,
        resource: Cd.getCanonicalUri(v)
      });
    } else if (Ae.isUri(g)) {
      const {
        selection: v,
        uri: b
      } = avt(g);
      f = {
        resource: b,
        options: v ? {
          selection: v
        } : void 0
      };
    } else g.isDirectory || (f = {
      resource: g.resource,
      options: {
        selection: g.selection
      }
    });
    if (f) {
      {
        const v = f.resource;
        if (v) {
          const b = r.files.get(v);
          b && (typeof f.languageId != "string" && (f.languageId = b.getLanguageId()), typeof f.encoding != "string" && (f.encoding = b.getEncoding()), typeof f.contents != "string" && b.isDirty() && !b.textEditorModel.isTooLargeForHeapOperation() && (f.contents = b.textEditorModel.getValue())), f.options?.viewState || (f.options = {
            ...f.options,
            viewState: (() => {
              for (const y of s.visibleEditorPanes) if (xc(y.input.resource, v)) {
                const w = y.getViewState();
                if (w) return w;
              }
            })()
          });
        }
      }
      p.push(f);
    }
  }
  if (p.length) {
    n.dataTransfer.setData(T$.EDITORS, bjc(p));
    const g = [];
    for (const f of p) f.resource ? g.push(f.options?.selection ? q3(f.resource, f.options.selection) : f.resource) : VV(f) ? f.modified.resource && g.push(f.modified.resource) : C0e(f) ? f.primary.resource && g.push(f.primary.resource) : $ve(f) && g.push(f.result.resource);
    i?.disableStandardTransfer || n.dataTransfer.setData(ab.uriList, HHe.create(g.slice(0, 1))), n.dataTransfer.setData(CM.INTERNAL_URI_LIST, HHe.create(g));
  }
}
var $Nb = class {
    constructor(e, t) {
      this.type = e, this.id = t;
    }
    update(e) {}
    getData() {
      return {
        type: this.type,
        id: this.id
      };
    }
  },
  sSe = class {
    constructor(e) {
      this.compositeId = e;
    }
    get id() {
      return this.compositeId;
    }
  },
  eOe = class {
    constructor(e) {
      this.viewId = e;
    }
    get id() {
      return this.viewId;
    }
  },
  tWe = class ecn extends Ee {
    constructor() {
      super(), this.transferData = SA.getInstance(), this.onDragStart = this._register(new be()), this.onDragEnd = this._register(new be()), this._register(this.onDragEnd.event(t => {
        const n = t.dragAndDropData.getData().id,
          i = t.dragAndDropData.getData().type;
        this.readDragData(i)?.getData().id === n && this.transferData.clearData(i === "view" ? eOe.prototype : sSe.prototype);
      }));
    }
    static get INSTANCE() {
      return ecn.instance || (ecn.instance = new ecn(), $O(ecn.instance)), ecn.instance;
    }
    readDragData(t) {
      if (this.transferData.hasData(t === "view" ? eOe.prototype : sSe.prototype)) {
        const n = this.transferData.getData(t === "view" ? eOe.prototype : sSe.prototype);
        if (n && n[0]) return new $Nb(t, n[0].id);
      }
    }
    writeDragData(t, n) {
      this.transferData.setData([n === "view" ? new eOe(t) : new sSe(t)], n === "view" ? eOe.prototype : sSe.prototype);
    }
    registerTarget(t, n) {
      const i = new We();
      return i.add(new BW(t, {
        onDragEnter: r => {
          if (r.preventDefault(), n.onDragEnter) {
            const s = this.readDragData("composite") || this.readDragData("view");
            s && n.onDragEnter({
              eventData: r,
              dragAndDropData: s
            });
          }
        },
        onDragLeave: r => {
          const s = this.readDragData("composite") || this.readDragData("view");
          n.onDragLeave && s && n.onDragLeave({
            eventData: r,
            dragAndDropData: s
          });
        },
        onDrop: r => {
          if (n.onDrop) {
            const s = this.readDragData("composite") || this.readDragData("view");
            if (!s) return;
            n.onDrop({
              eventData: r,
              dragAndDropData: s
            }), this.onDragEnd.fire({
              eventData: r,
              dragAndDropData: s
            });
          }
        },
        onDragOver: r => {
          if (r.preventDefault(), n.onDragOver) {
            const s = this.readDragData("composite") || this.readDragData("view");
            if (!s) return;
            n.onDragOver({
              eventData: r,
              dragAndDropData: s
            });
          }
        }
      })), n.onDragStart && this.onDragStart.event(r => {
        n.onDragStart(r);
      }, this, i), n.onDragEnd && this.onDragEnd.event(r => {
        n.onDragEnd(r);
      }, this, i), i;
    }
    registerDraggable(t, n, i) {
      t.draggable = !0;
      const r = new We();
      return r.add(new BW(t, {
        onDragStart: s => {
          const {
            id: o,
            type: a
          } = n();
          this.writeDragData(o, a), s.dataTransfer?.setDragImage(t, 0, 0), this.onDragStart.fire({
            eventData: s,
            dragAndDropData: this.readDragData(a)
          });
        },
        onDragEnd: s => {
          const {
              type: o
            } = n(),
            a = this.readDragData(o);
          a && this.onDragEnd.fire({
            eventData: s,
            dragAndDropData: a
          });
        },
        onDragEnter: s => {
          if (i.onDragEnter) {
            const o = this.readDragData("composite") || this.readDragData("view");
            if (!o) return;
            o && i.onDragEnter({
              eventData: s,
              dragAndDropData: o
            });
          }
        },
        onDragLeave: s => {
          const o = this.readDragData("composite") || this.readDragData("view");
          o && i.onDragLeave?.({
            eventData: s,
            dragAndDropData: o
          });
        },
        onDrop: s => {
          if (i.onDrop) {
            const o = this.readDragData("composite") || this.readDragData("view");
            if (!o) return;
            i.onDrop({
              eventData: s,
              dragAndDropData: o
            }), this.onDragEnd.fire({
              eventData: s,
              dragAndDropData: o
            });
          }
        },
        onDragOver: s => {
          if (i.onDragOver) {
            const o = this.readDragData("composite") || this.readDragData("view");
            if (!o) return;
            i.onDragOver({
              eventData: s,
              dragAndDropData: o
            });
          }
        }
      })), i.onDragStart && this.onDragStart.event(s => {
        i.onDragStart(s);
      }, this, r), i.onDragEnd && this.onDragEnd.event(s => {
        i.onDragEnd(s);
      }, this, r), r;
    }
  };
function zIt(e, t, n) {
  e && (e.dropEffect = n ? t : "none");
}
var $Hn = class {
  constructor(e, t) {
    this.toResource = e, this.instantiationService = t;
  }
  getDragURI(e) {
    const t = this.toResource(e);
    return t ? t.toString() : null;
  }
  getDragLabel(e) {
    const t = id(e.map(this.toResource));
    return t.length === 1 ? _o(t[0]) : t.length > 1 ? String(t.length) : void 0;
  }
  onDragStart(e, t) {
    const n = [],
      i = e.elements;
    for (const r of i) {
      const s = this.toResource(r);
      s && n.push(s);
    }
    this.onWillDragElements(i, t), n.length && this.instantiationService.invokeFunction(r => eWe(r, n, t));
  }
  onWillDragElements(e, t) {}
  onDragOver(e, t, n, i, r) {
    return !1;
  }
  drop(e, t, n, i, r) {}
  dispose() {}
};
$Hn = re([C(1, wt)], $Hn);
var D2p = class AQm extends Ee {
  constructor() {
    super(), this.broadcaster = this._register(new R2p(AQm.CHANNEL_NAME)), this.draggedOver = !1, this.registerListeners();
  }
  registerListeners() {
    this._register(It.runAndSubscribe(TU, ({
      window: t,
      disposables: n
    }) => {
      n.add(Yt(t, On.DRAG_OVER, () => this.markDraggedOver(!1), !0)), n.add(Yt(t, On.DRAG_LEAVE, () => this.clearDraggedOver(!1), !0));
    }, {
      window: rn,
      disposables: this._store
    })), this._register(this.broadcaster.onDidReceiveData(t => {
      t === !0 ? this.markDraggedOver(!0) : this.clearDraggedOver(!0);
    }));
  }
  get isDraggedOver() {
    return this.draggedOver;
  }
  markDraggedOver(t) {
    this.draggedOver !== !0 && (this.draggedOver = !0, t || this.broadcaster.postData(!0));
  }
  clearDraggedOver(t) {
    this.draggedOver !== !1 && (this.draggedOver = !1, t || this.broadcaster.postData(!1));
  }
};
D2p.CHANNEL_NAME = "monaco-workbench-global-dragged-over";
var HNb = D2p,
  WNb = new HNb();
function P2p() {
  return WNb.isDraggedOver;
}
I();
var L2p = "__skip__",
  N2p = "skip";
async function GNb(e, t) {
  const n = t.inputSchema;
  if (!n?.properties || Object.keys(n.properties).length === 0) return {};
  await Promise.resolve();
  const i = {},
    r = new Set(n.required || []);
  for (const [o, a] of Object.entries(n.properties)) {
    const c = a,
      l = r.has(o);
    let u;
    if (c.type === "boolean") {
      const h = [{
        label: "true",
        description: "True"
      }, {
        label: "false",
        description: "False"
      }];
      l || h.push({
        label: N2p,
        description: "Skip this parameter"
      });
      const p = await e.pick(h, {
        placeHolder: `${o}${l ? " (required)" : ""}: ${c.description || "Select a value"}`,
        ignoreFocusLost: !0
      });
      if (!p) return;
      p.label !== N2p && (u = p.label === "true");
    } else if (c.enum && Array.isArray(c.enum)) {
      const h = c.enum.map(g => ({
        label: g,
        description: g === c.default ? "Default" : void 0
      }));
      l || h.push({
        label: L2p,
        description: "Skip this parameter"
      });
      const p = await e.pick(h, {
        placeHolder: `${o}${l ? " (required)" : ""}: ${c.description || "Select a value"}`,
        ignoreFocusLost: !0
      });
      if (!p) return;
      p.label !== L2p && (u = p.label);
    } else {
      const h = await e.input({
        prompt: `${o}${l ? " (required)" : ""}: ${c.description || "Enter a value"}`,
        placeHolder: c.default !== void 0 ? `Default: ${c.default}` : void 0,
        value: c.default?.toString() || "",
        ignoreFocusLost: !0,
        validateInput: async p => {
          if (l && !p.trim()) return "This parameter is required";
          if (c.type === "number") {
            const g = Number(p);
            if (p.trim() && isNaN(g)) return "Please enter a valid number";
            if (c.minimum !== void 0 && g < c.minimum) return `Value must be at least ${c.minimum}`;
            if (c.maximum !== void 0 && g > c.maximum) return `Value must be at most ${c.maximum}`;
          } else if (c.type === "integer") {
            const g = Number(p);
            if (p.trim() && (!Number.isInteger(g) || isNaN(g))) return "Please enter a valid integer";
            if (c.minimum !== void 0 && g < c.minimum) return `Value must be at least ${c.minimum}`;
            if (c.maximum !== void 0 && g > c.maximum) return `Value must be at most ${c.maximum}`;
          } else if (c.type === "string") {
            if (c.minLength !== void 0 && p.length < c.minLength) return `Must be at least ${c.minLength} characters`;
            if (c.maxLength !== void 0 && p.length > c.maxLength) return `Must be at most ${c.maxLength} characters`;
          }
        }
      });
      if (h === void 0) return;
      (h.trim() || l) && (c.type === "number" || c.type === "integer" ? u = Number(h) : u = h);
    }
    u !== void 0 && (i[o] = u);
  }
  const s = {};
  for (const [o, a] of Object.entries(i)) s[o] = typeof a == "string" ? a : JSON.stringify(a);
  return s;
}
I(), ti(), ho(), Yy();
function Ffr(e) {
  const t = xr(),
    [n, i] = $t(t.contextKeyService.getContextKeyValue("scm.providerCount") ?? 0);
  return sn(() => {
    const r = t.contextKeyService.onDidChangeContext(s => {
      if (s.affectsSome(new Set(["scm.providerCount"]))) {
        const o = t.contextKeyService.getContextKeyValue("scm.providerCount") ?? 0;
        i(o);
      }
    });
    Rn(() => r.dispose());
  }), He(() => {
    const r = n(),
      s = e?.()?.data.gitWorktree?.worktreePath !== void 0;
    return r > 0 && !s;
  });
}
function ZKo(e) {
  return (e.getContextKeyValue("scm.providerCount") ?? 0) > 0;
}
function jNb(e, t) {
  const n = new vv(ZKo(e));
  return t.add(e.onDidChangeContext(i => {
    i.affectsSome(new Set(["scm.providerCount"])) && n.change(ZKo(e));
  })), n;
}
iT(), _Ee(), Frt(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), I();
var VNb = e => e.startsWith("bitbucket") ? "commits" : e.startsWith("gitlab") ? "-/commit" : "commit",
  qNb = e => e.startsWith("bitbucket") ? "pull-requests" : e.startsWith("gitlab") ? "-/merge_requests" : "pull";
Ui(), Ls(), Ar(), Qt(), lo(), aZ(), qp(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Su(), Si(), Ar(), iT(), ho(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), ho(), fXt(), I(), Cc(), kd(), dn(), nt(), wi(), us(), tr(), Hp(), VT(), Ih(), Sn(), lse(), KP(), Jt(), we();