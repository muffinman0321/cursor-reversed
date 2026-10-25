function tTi(e) {
  const t = [e.element],
    n = e.incompressible || !1;
  return {
    element: {
      elements: t,
      incompressible: n
    },
    children: ba.map(ba.from(e.children), tTi),
    collapsible: e.collapsible,
    collapsed: e.collapsed
  };
}
function nTi(e) {
  const t = [e.element],
    n = e.incompressible || !1;
  let i, r;
  for (; [r, i] = ba.consume(ba.from(e.children), 2), !(r.length !== 1 || r[0].incompressible);) e = r[0], t.push(e.element);
  return {
    element: {
      elements: t,
      incompressible: n
    },
    children: ba.map(ba.concat(r, i), nTi),
    collapsible: e.collapsible,
    collapsed: e.collapsed
  };
}
function vps(e, t = 0) {
  let n;
  return t < e.element.elements.length - 1 ? n = [vps(e, t + 1)] : n = ba.map(ba.from(e.children), i => vps(i, 0)), t === 0 && e.element.incompressible ? {
    element: e.element.elements[t],
    children: n,
    incompressible: !0,
    collapsible: e.collapsible,
    collapsed: e.collapsed
  } : {
    element: e.element.elements[t],
    children: n,
    collapsible: e.collapsible,
    collapsed: e.collapsed
  };
}
function Trl(e) {
  return vps(e, 0);
}
function Erl(e, t, n) {
  return e.element === t ? {
    ...e,
    children: n
  } : {
    ...e,
    children: ba.map(ba.from(e.children), i => Erl(i, t, n))
  };
}
function cYg(e, t) {
  return {
    ...t,
    identityProvider: t.identityProvider && {
      getId(n) {
        return t.identityProvider.getId(e(n));
      }
    },
    sorter: t.sorter && {
      compare(n, i) {
        return t.sorter.compare(n.elements[0], i.elements[0]);
      }
    },
    filter: t.filter && {
      filter(n, i) {
        const r = n.elements;
        for (let s = 0; s < r.length - 1; s++) {
          const o = t.filter.filter(r[s], i);
          i = mvt(_kn(o) ? o.visibility : o);
        }
        return t.filter.filter(r[r.length - 1], i);
      }
    }
  };
}
var Irl,
  xrl,
  Arl,
  Rrl,
  Mrl,
  lYg = W({
    "compressedObjectTreeModel.js"() {
      "use strict";

      I(), Y1i(), eTi(), GU(), br(), Ct(), Ag(), Irl = e => ({
        getId(t) {
          return t.elements.map(n => e.getId(n).toString()).join("\0");
        }
      }), xrl = class {
        constructor(e, t = {}) {
          this.user = e, this.rootRef = null, this.nodes = new Map(), this.model = new bkn(e, t), this.enabled = typeof t.compressionEnabled > "u" ? !0 : t.compressionEnabled, this.identityProvider = t.identityProvider;
        }
        get onDidSpliceRenderedNodes() {
          return this.model.onDidSpliceRenderedNodes;
        }
        get onDidSpliceModel() {
          return this.model.onDidSpliceModel;
        }
        get onDidChangeCollapseState() {
          return this.model.onDidChangeCollapseState;
        }
        get onDidChangeRenderNodeCount() {
          return this.model.onDidChangeRenderNodeCount;
        }
        get size() {
          return this.nodes.size;
        }
        setChildren(e, t = ba.empty(), n) {
          const i = n.diffIdentityProvider && Irl(n.diffIdentityProvider);
          if (e === null) {
            const g = ba.map(t, this.enabled ? nTi : tTi);
            this._setChildren(null, g, {
              diffIdentityProvider: i,
              diffDepth: 1 / 0
            });
            return;
          }
          const r = this.nodes.get(e);
          if (!r) throw new WU(this.user, "Unknown compressed tree node");
          const s = this.model.getNode(r),
            o = this.model.getParentNodeLocation(r),
            a = this.model.getNode(o),
            c = Trl(s),
            l = Erl(c, e, t),
            u = (this.enabled ? nTi : tTi)(l),
            h = n.diffIdentityProvider ? (g, f) => n.diffIdentityProvider.getId(g) === n.diffIdentityProvider.getId(f) : void 0;
          if (nh(u.element.elements, s.element.elements, h)) {
            this._setChildren(r, u.children || ba.empty(), {
              diffIdentityProvider: i,
              diffDepth: 1
            });
            return;
          }
          const p = a.children.map(g => g === s ? u : g);
          this._setChildren(a.element, p, {
            diffIdentityProvider: i,
            diffDepth: s.depth - a.depth
          });
        }
        isCompressionEnabled() {
          return this.enabled;
        }
        setCompressionEnabled(e) {
          if (e === this.enabled) return;
          this.enabled = e;
          const n = this.model.getNode().children,
            i = ba.map(n, Trl),
            r = ba.map(i, e ? nTi : tTi);
          this._setChildren(null, r, {
            diffIdentityProvider: this.identityProvider,
            diffDepth: 1 / 0
          });
        }
        _setChildren(e, t, n) {
          const i = new Set(),
            r = o => {
              for (const a of o.element.elements) i.add(a), this.nodes.set(a, o.element);
            },
            s = o => {
              for (const a of o.element.elements) i.has(a) || this.nodes.delete(a);
            };
          this.model.setChildren(e, t, {
            ...n,
            onDidCreateNode: r,
            onDidDeleteNode: s
          });
        }
        has(e) {
          return this.nodes.has(e);
        }
        getListIndex(e) {
          const t = this.getCompressedNode(e);
          return this.model.getListIndex(t);
        }
        getListRenderCount(e) {
          const t = this.getCompressedNode(e);
          return this.model.getListRenderCount(t);
        }
        getNode(e) {
          if (typeof e > "u") return this.model.getNode();
          const t = this.getCompressedNode(e);
          return this.model.getNode(t);
        }
        getNodeLocation(e) {
          const t = this.model.getNodeLocation(e);
          return t === null ? null : t.elements[t.elements.length - 1];
        }
        getParentNodeLocation(e) {
          const t = this.getCompressedNode(e),
            n = this.model.getParentNodeLocation(t);
          return n === null ? null : n.elements[n.elements.length - 1];
        }
        getFirstElementChild(e) {
          const t = this.getCompressedNode(e);
          return this.model.getFirstElementChild(t);
        }
        getLastElementAncestor(e) {
          const t = typeof e > "u" ? void 0 : this.getCompressedNode(e);
          return this.model.getLastElementAncestor(t);
        }
        isCollapsible(e) {
          const t = this.getCompressedNode(e);
          return this.model.isCollapsible(t);
        }
        setCollapsible(e, t) {
          const n = this.getCompressedNode(e);
          return this.model.setCollapsible(n, t);
        }
        isCollapsed(e) {
          const t = this.getCompressedNode(e);
          return this.model.isCollapsed(t);
        }
        setCollapsed(e, t, n) {
          const i = this.getCompressedNode(e);
          return this.model.setCollapsed(i, t, n);
        }
        expandTo(e) {
          const t = this.getCompressedNode(e);
          this.model.expandTo(t);
        }
        rerender(e) {
          const t = this.getCompressedNode(e);
          this.model.rerender(t);
        }
        refilter() {
          this.model.refilter();
        }
        resort(e = null, t = !0) {
          const n = this.getCompressedNode(e);
          this.model.resort(n, t);
        }
        getCompressedNode(e) {
          if (e === null) return null;
          const t = this.nodes.get(e);
          if (!t) throw new WU(this.user, `Tree element not found: ${e}`);
          return t;
        }
      }, Arl = e => e[e.length - 1], Rrl = class $Ym {
        constructor(t, n) {
          this.unwrapper = t, this.node = n;
        }
        get element() {
          return this.node.element === null ? null : this.unwrapper(this.node.element);
        }
        get children() {
          return this.node.children.map(t => new $Ym(this.unwrapper, t));
        }
        get depth() {
          return this.node.depth;
        }
        get visibleChildrenCount() {
          return this.node.visibleChildrenCount;
        }
        get visibleChildIndex() {
          return this.node.visibleChildIndex;
        }
        get collapsible() {
          return this.node.collapsible;
        }
        get collapsed() {
          return this.node.collapsed;
        }
        get visible() {
          return this.node.visible;
        }
        get filterData() {
          return this.node.filterData;
        }
      }, Mrl = class {
        constructor(e, t = {}) {
          this.rootRef = null, this.elementMapper = t.elementMapper || Arl;
          const n = i => this.elementMapper(i.elements);
          this.nodeMapper = new K1i(i => new Rrl(n, i)), this.model = new xrl(e, cYg(n, t));
        }
        get onDidSpliceModel() {
          return It.map(this.model.onDidSpliceModel, ({
            insertedNodes: e,
            deletedNodes: t
          }) => ({
            insertedNodes: e.map(n => this.nodeMapper.map(n)),
            deletedNodes: t.map(n => this.nodeMapper.map(n))
          }));
        }
        get onDidSpliceRenderedNodes() {
          return It.map(this.model.onDidSpliceRenderedNodes, ({
            start: e,
            deleteCount: t,
            elements: n
          }) => ({
            start: e,
            deleteCount: t,
            elements: n.map(i => this.nodeMapper.map(i))
          }));
        }
        get onDidChangeCollapseState() {
          return It.map(this.model.onDidChangeCollapseState, ({
            node: e,
            deep: t
          }) => ({
            node: this.nodeMapper.map(e),
            deep: t
          }));
        }
        get onDidChangeRenderNodeCount() {
          return It.map(this.model.onDidChangeRenderNodeCount, e => this.nodeMapper.map(e));
        }
        setChildren(e, t = ba.empty(), n = {}) {
          this.model.setChildren(e, t, n);
        }
        isCompressionEnabled() {
          return this.model.isCompressionEnabled();
        }
        setCompressionEnabled(e) {
          this.model.setCompressionEnabled(e);
        }
        has(e) {
          return this.model.has(e);
        }
        getListIndex(e) {
          return this.model.getListIndex(e);
        }
        getListRenderCount(e) {
          return this.model.getListRenderCount(e);
        }
        getNode(e) {
          return this.nodeMapper.map(this.model.getNode(e));
        }
        getNodeLocation(e) {
          return e.element;
        }
        getParentNodeLocation(e) {
          return this.model.getParentNodeLocation(e);
        }
        getFirstElementChild(e) {
          const t = this.model.getFirstElementChild(e);
          return t === null || typeof t > "u" ? t : this.elementMapper(t.elements);
        }
        getLastElementAncestor(e) {
          const t = this.model.getLastElementAncestor(e);
          return t === null || typeof t > "u" ? t : this.elementMapper(t.elements);
        }
        isCollapsible(e) {
          return this.model.isCollapsible(e);
        }
        setCollapsible(e, t) {
          return this.model.setCollapsible(e, t);
        }
        isCollapsed(e) {
          return this.model.isCollapsed(e);
        }
        setCollapsed(e, t, n) {
          return this.model.setCollapsed(e, t, n);
        }
        expandTo(e) {
          return this.model.expandTo(e);
        }
        rerender(e) {
          return this.model.rerender(e);
        }
        refilter() {
          return this.model.refilter();
        }
        resort(e = null, t = !0) {
          return this.model.resort(e, t);
        }
        getCompressedTreeNode(e = null) {
          return this.model.getNode(e);
        }
      };
    }
  });
function uYg(e, t) {
  return t && {
    ...t,
    keyboardNavigationLabelProvider: t.keyboardNavigationLabelProvider && {
      getKeyboardNavigationLabel(n) {
        let i;
        try {
          i = e().getCompressedTreeNode(n);
        } catch {
          return t.keyboardNavigationLabelProvider.getKeyboardNavigationLabel(n);
        }
        return i.element.elements.length === 1 ? t.keyboardNavigationLabelProvider.getKeyboardNavigationLabel(n) : t.keyboardNavigationLabelProvider.getCompressedNodeKeyboardNavigationLabel(i.element.elements);
      }
    }
  };
}
var Tee,
  _ps,
  Drl,
  bps,
  yps = W({
    "objectTree.js"() {
      "use strict";

      I(), Bue(), lYg(), eTi(), dw(), Ag(), Tee = class extends fvt {
        constructor(e, t, n, i, r = {}) {
          super(e, t, n, i, r), this.user = e;
        }
        get onDidChangeCollapseState() {
          return this.model.onDidChangeCollapseState;
        }
        setChildren(e, t = ba.empty(), n) {
          this.model.setChildren(e, t, n);
        }
        rerender(e) {
          if (e === void 0) {
            this.view.rerender();
            return;
          }
          this.model.rerender(e);
        }
        updateElementHeight(e, t) {
          const n = this.model.getListIndex(e);
          n !== -1 && this.view.updateElementHeight(n, t);
        }
        resort(e, t = !0) {
          this.model.resort(e, t);
        }
        hasElement(e) {
          return this.model.has(e);
        }
        createModel(e, t) {
          return new bkn(e, t);
        }
      }, _ps = class {
        constructor(e, t, n) {
          this._compressedTreeNodeProvider = e, this.stickyScrollDelegate = t, this.renderer = n, this.templateId = n.templateId, n.onDidChangeTwistieState && (this.onDidChangeTwistieState = n.onDidChangeTwistieState);
        }
        get compressedTreeNodeProvider() {
          return this._compressedTreeNodeProvider();
        }
        renderTemplate(e) {
          return {
            compressedTreeNode: void 0,
            data: this.renderer.renderTemplate(e)
          };
        }
        renderElement(e, t, n, i) {
          let r = this.stickyScrollDelegate.getCompressedNode(e);
          r || (r = this.compressedTreeNodeProvider.getCompressedTreeNode(e.element)), r.element.elements.length === 1 ? (n.compressedTreeNode = void 0, this.renderer.renderElement(e, t, n.data, i)) : (n.compressedTreeNode = r, this.renderer.renderCompressedElements(r, t, n.data, i));
        }
        disposeElement(e, t, n, i) {
          n.compressedTreeNode ? this.renderer.disposeCompressedElements?.(n.compressedTreeNode, t, n.data, i) : this.renderer.disposeElement?.(e, t, n.data, i);
        }
        disposeTemplate(e) {
          this.renderer.disposeTemplate(e.data);
        }
        renderTwistie(e, t) {
          return this.renderer.renderTwistie ? this.renderer.renderTwistie(e, t) : !1;
        }
      }, re([Po], _ps.prototype, "compressedTreeNodeProvider", null), Drl = class {
        constructor(e) {
          this.modelProvider = e, this.compressedStickyNodes = new Map();
        }
        getCompressedNode(e) {
          return this.compressedStickyNodes.get(e);
        }
        constrainStickyScrollNodes(e, t, n) {
          if (this.compressedStickyNodes.clear(), e.length === 0) return [];
          for (let i = 0; i < e.length; i++) {
            const r = e[i],
              s = r.position + r.height;
            if (i + 1 < e.length && s + e[i + 1].height > n || i >= t - 1 && t < e.length) {
              const a = e.slice(0, i),
                c = e.slice(i),
                l = this.compressStickyNodes(c);
              return [...a, l];
            }
          }
          return e;
        }
        compressStickyNodes(e) {
          if (e.length === 0) throw new Error("Can't compress empty sticky nodes");
          const t = this.modelProvider();
          if (!t.isCompressionEnabled()) return e[0];
          const n = [];
          for (let c = 0; c < e.length; c++) {
            const l = e[c],
              u = t.getCompressedTreeNode(l.node.element);
            if (u.element) {
              if (c !== 0 && u.element.incompressible) break;
              n.push(...u.element.elements);
            }
          }
          if (n.length < 2) return e[0];
          const i = e[e.length - 1],
            r = {
              elements: n,
              incompressible: !1
            },
            s = {
              ...i.node,
              children: [],
              element: r
            },
            o = new Proxy(e[0].node, {}),
            a = {
              node: o,
              startIndex: e[0].startIndex,
              endIndex: i.endIndex,
              position: e[0].position,
              height: e[0].height
            };
          return this.compressedStickyNodes.set(o, s), a;
        }
      }, bps = class extends Tee {
        constructor(e, t, n, i, r = {}) {
          const s = () => this,
            o = new Drl(() => this.model),
            a = i.map(c => new _ps(s, o, c));
          super(e, t, n, a, {
            ...uYg(s, r),
            stickyScrollDelegate: o
          });
        }
        setChildren(e, t = ba.empty(), n) {
          this.model.setChildren(e, t, n);
        }
        createModel(e, t) {
          return new Mrl(e, t);
        }
        updateOptions(e = {}) {
          super.updateOptions(e), typeof e.compressionEnabled < "u" && this.model.setCompressionEnabled(e.compressionEnabled);
        }
        getCompressedTreeNode(e = null) {
          return this.model.getCompressedTreeNode(e);
        }
      };
    }
  });
function Sps(e) {
  return {
    ...e,
    children: [],
    refreshPromise: void 0,
    stale: !0,
    slow: !1,
    forceExpanded: !1
  };
}
function kps(e, t) {
  return t.parent ? t.parent === e ? !0 : kps(e, t.parent) : !1;
}
function dYg(e, t) {
  return e === t || kps(e, t) || kps(t, e);
}
function Prl(e) {
  return {
    browserEvent: e.browserEvent,
    elements: e.elements.map(t => t.element)
  };
}
function iTi(e) {
  return {
    browserEvent: e.browserEvent,
    element: e.element && e.element.element,
    target: e.target
  };
}
function hYg(e) {
  return {
    browserEvent: e.browserEvent,
    element: e.element && e.element.element,
    anchor: e.anchor,
    isStickyScroll: e.isStickyScroll
  };
}
function wps(e) {
  return e instanceof vve ? new Frl(e) : e;
}
function Lrl(e) {
  return e && {
    ...e,
    collapseByDefault: !0,
    identityProvider: e.identityProvider && {
      getId(t) {
        return e.identityProvider.getId(t.element);
      }
    },
    dnd: e.dnd && new Brl(e.dnd),
    multipleSelectionController: e.multipleSelectionController && {
      isSelectionSingleChangeEvent(t) {
        return e.multipleSelectionController.isSelectionSingleChangeEvent({
          ...t,
          element: t.element
        });
      },
      isSelectionRangeChangeEvent(t) {
        return e.multipleSelectionController.isSelectionRangeChangeEvent({
          ...t,
          element: t.element
        });
      }
    },
    accessibilityProvider: e.accessibilityProvider && {
      ...e.accessibilityProvider,
      getPosInSet: void 0,
      getSetSize: void 0,
      getRole: e.accessibilityProvider.getRole ? t => e.accessibilityProvider.getRole(t.element) : () => "treeitem",
      isChecked: e.accessibilityProvider.isChecked ? t => !!e.accessibilityProvider?.isChecked(t.element) : void 0,
      getAriaLabel(t) {
        return e.accessibilityProvider.getAriaLabel(t.element);
      },
      getWidgetAriaLabel() {
        return e.accessibilityProvider.getWidgetAriaLabel();
      },
      getWidgetRole: e.accessibilityProvider.getWidgetRole ? () => e.accessibilityProvider.getWidgetRole() : () => "tree",
      getAriaLevel: e.accessibilityProvider.getAriaLevel && (t => e.accessibilityProvider.getAriaLevel(t.element)),
      getActiveDescendantId: e.accessibilityProvider.getActiveDescendantId && (t => e.accessibilityProvider.getActiveDescendantId(t.element))
    },
    filter: e.filter && {
      filter(t, n) {
        return e.filter.filter(t.element, n);
      }
    },
    keyboardNavigationLabelProvider: e.keyboardNavigationLabelProvider && {
      ...e.keyboardNavigationLabelProvider,
      getKeyboardNavigationLabel(t) {
        return e.keyboardNavigationLabelProvider.getKeyboardNavigationLabel(t.element);
      }
    },
    sorter: void 0,
    expandOnlyOnTwistieClick: typeof e.expandOnlyOnTwistieClick > "u" ? void 0 : typeof e.expandOnlyOnTwistieClick != "function" ? e.expandOnlyOnTwistieClick : t => e.expandOnlyOnTwistieClick(t.element),
    defaultFindVisibility: t => t.hasChildren && t.stale ? 1 : typeof e.defaultFindVisibility == "number" ? e.defaultFindVisibility : typeof e.defaultFindVisibility > "u" ? 2 : e.defaultFindVisibility(t.element)
  };
}
function Cps(e, t) {
  t(e), e.children.forEach(n => Cps(n, t));
}
function pYg(e) {
  const t = e && Lrl(e);
  return t && {
    ...t,
    keyboardNavigationLabelProvider: t.keyboardNavigationLabelProvider && {
      ...t.keyboardNavigationLabelProvider,
      getCompressedNodeKeyboardNavigationLabel(n) {
        return e.keyboardNavigationLabelProvider.getCompressedNodeKeyboardNavigationLabel(n.map(i => i.element));
      }
    }
  };
}
function mYg(e) {
  return typeof e == "boolean" ? e ? 1 : 0 : _kn(e) ? mvt(e.visibility) : mvt(e);
}