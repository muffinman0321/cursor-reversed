function $Pr(t) {
  const e = [t.element],
    n = t.incompressible || !1;
  return {
    element: {
      elements: e,
      incompressible: n
    },
    children: ip.map(ip.from(t.children), $Pr),
    collapsible: t.collapsible,
    collapsed: t.collapsed
  };
}
function HPr(t) {
  const e = [t.element],
    n = t.incompressible || !1;
  let i, r;
  for (; [r, i] = ip.consume(ip.from(t.children), 2), !(r.length !== 1 || r[0].incompressible);) t = r[0], e.push(t.element);
  return {
    element: {
      elements: e,
      incompressible: n
    },
    children: ip.map(ip.concat(r, i), HPr),
    collapsible: t.collapsible,
    collapsed: t.collapsed
  };
}
function gna(t, e = 0) {
  let n;
  return e < t.element.elements.length - 1 ? n = [gna(t, e + 1)] : n = ip.map(ip.from(t.children), i => gna(i, 0)), e === 0 && t.element.incompressible ? {
    element: t.element.elements[e],
    children: n,
    incompressible: !0,
    collapsible: t.collapsible,
    collapsed: t.collapsed
  } : {
    element: t.element.elements[e],
    children: n,
    collapsible: t.collapsible,
    collapsed: t.collapsed
  };
}
function imh(t) {
  return gna(t, 0);
}
function rmh(t, e, n) {
  return t.element === e ? {
    ...t,
    children: n
  } : {
    ...t,
    children: ip.map(ip.from(t.children), i => rmh(i, e, n))
  };
}
function ib1(t, e) {
  return {
    ...e,
    identityProvider: e.identityProvider && {
      getId(n) {
        return e.identityProvider.getId(t(n));
      }
    },
    sorter: e.sorter && {
      compare(n, i) {
        return e.sorter.compare(n.elements[0], i.elements[0]);
      }
    },
    filter: e.filter && {
      filter(n, i) {
        const r = n.elements;
        for (let s = 0; s < r.length - 1; s++) {
          const o = e.filter.filter(r[s], i);
          i = H8t(fui(o) ? o.visibility : o);
        }
        return e.filter.filter(r[r.length - 1], i);
      }
    }
  };
}
var smh,
  omh,
  amh,
  lmh,
  cmh,
  rb1 = L({
    "compressedObjectTreeModel.js"() {
      "use strict";

      E(), OPr(), fna(), DHe(), ho(), qt(), PT(), smh = t => ({
        getId(e) {
          return e.elements.map(n => t.getId(n).toString()).join("\0");
        }
      }), omh = class {
        constructor(t, e = {}) {
          this.user = t, this.rootRef = null, this.nodes = new Map(), this.model = new jPr(t, e), this.enabled = typeof e.compressionEnabled > "u" ? !0 : e.compressionEnabled, this.identityProvider = e.identityProvider;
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
        setChildren(t, e = ip.empty(), n) {
          const i = n.diffIdentityProvider && smh(n.diffIdentityProvider);
          if (t === null) {
            const p = ip.map(e, this.enabled ? HPr : $Pr);
            this._setChildren(null, p, {
              diffIdentityProvider: i,
              diffDepth: 1 / 0
            });
            return;
          }
          const r = this.nodes.get(t);
          if (!r) throw new Pz(this.user, "Unknown compressed tree node");
          const s = this.model.getNode(r),
            o = this.model.getParentNodeLocation(r),
            a = this.model.getNode(o),
            l = imh(s),
            c = rmh(l, t, e),
            u = (this.enabled ? HPr : $Pr)(c),
            d = n.diffIdentityProvider ? (p, f) => n.diffIdentityProvider.getId(p) === n.diffIdentityProvider.getId(f) : void 0;
          if (dm(u.element.elements, s.element.elements, d)) {
            this._setChildren(r, u.children || ip.empty(), {
              diffIdentityProvider: i,
              diffDepth: 1
            });
            return;
          }
          const h = a.children.map(p => p === s ? u : p);
          this._setChildren(a.element, h, {
            diffIdentityProvider: i,
            diffDepth: s.depth - a.depth
          });
        }
        isCompressionEnabled() {
          return this.enabled;
        }
        setCompressionEnabled(t) {
          if (t === this.enabled) return;
          this.enabled = t;
          const n = this.model.getNode().children,
            i = ip.map(n, imh),
            r = ip.map(i, t ? HPr : $Pr);
          this._setChildren(null, r, {
            diffIdentityProvider: this.identityProvider,
            diffDepth: 1 / 0
          });
        }
        _setChildren(t, e, n) {
          const i = new Set(),
            r = o => {
              for (const a of o.element.elements) i.add(a), this.nodes.set(a, o.element);
            },
            s = o => {
              for (const a of o.element.elements) i.has(a) || this.nodes.delete(a);
            };
          this.model.setChildren(t, e, {
            ...n,
            onDidCreateNode: r,
            onDidDeleteNode: s
          });
        }
        has(t) {
          return this.nodes.has(t);
        }
        getListIndex(t) {
          const e = this.getCompressedNode(t);
          return this.model.getListIndex(e);
        }
        getListRenderCount(t) {
          const e = this.getCompressedNode(t);
          return this.model.getListRenderCount(e);
        }
        getNode(t) {
          if (typeof t > "u") return this.model.getNode();
          const e = this.getCompressedNode(t);
          return this.model.getNode(e);
        }
        getNodeLocation(t) {
          const e = this.model.getNodeLocation(t);
          return e === null ? null : e.elements[e.elements.length - 1];
        }
        getParentNodeLocation(t) {
          const e = this.getCompressedNode(t),
            n = this.model.getParentNodeLocation(e);
          return n === null ? null : n.elements[n.elements.length - 1];
        }
        getFirstElementChild(t) {
          const e = this.getCompressedNode(t);
          return this.model.getFirstElementChild(e);
        }
        getLastElementAncestor(t) {
          const e = typeof t > "u" ? void 0 : this.getCompressedNode(t);
          return this.model.getLastElementAncestor(e);
        }
        isCollapsible(t) {
          const e = this.getCompressedNode(t);
          return this.model.isCollapsible(e);
        }
        setCollapsible(t, e) {
          const n = this.getCompressedNode(t);
          return this.model.setCollapsible(n, e);
        }
        isCollapsed(t) {
          const e = this.getCompressedNode(t);
          return this.model.isCollapsed(e);
        }
        setCollapsed(t, e, n) {
          const i = this.getCompressedNode(t);
          return this.model.setCollapsed(i, e, n);
        }
        expandTo(t) {
          const e = this.getCompressedNode(t);
          this.model.expandTo(e);
        }
        rerender(t) {
          const e = this.getCompressedNode(t);
          this.model.rerender(e);
        }
        refilter() {
          this.model.refilter();
        }
        resort(t = null, e = !0) {
          const n = this.getCompressedNode(t);
          this.model.resort(n, e);
        }
        getCompressedNode(t) {
          if (t === null) return null;
          const e = this.nodes.get(t);
          if (!e) throw new Pz(this.user, `Tree element not found: ${t}`);
          return e;
        }
      }, amh = t => t[t.length - 1], lmh = class duy {
        constructor(e, n) {
          this.unwrapper = e, this.node = n;
        }
        get element() {
          return this.node.element === null ? null : this.unwrapper(this.node.element);
        }
        get children() {
          return this.node.children.map(e => new duy(this.unwrapper, e));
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
      }, cmh = class {
        constructor(t, e = {}) {
          this.rootRef = null, this.elementMapper = e.elementMapper || amh;
          const n = i => this.elementMapper(i.elements);
          this.nodeMapper = new LPr(i => new lmh(n, i)), this.model = new omh(t, ib1(n, e));
        }
        get onDidSpliceModel() {
          return sn.map(this.model.onDidSpliceModel, ({
            insertedNodes: t,
            deletedNodes: e
          }) => ({
            insertedNodes: t.map(n => this.nodeMapper.map(n)),
            deletedNodes: e.map(n => this.nodeMapper.map(n))
          }));
        }
        get onDidSpliceRenderedNodes() {
          return sn.map(this.model.onDidSpliceRenderedNodes, ({
            start: t,
            deleteCount: e,
            elements: n
          }) => ({
            start: t,
            deleteCount: e,
            elements: n.map(i => this.nodeMapper.map(i))
          }));
        }
        get onDidChangeCollapseState() {
          return sn.map(this.model.onDidChangeCollapseState, ({
            node: t,
            deep: e
          }) => ({
            node: this.nodeMapper.map(t),
            deep: e
          }));
        }
        get onDidChangeRenderNodeCount() {
          return sn.map(this.model.onDidChangeRenderNodeCount, t => this.nodeMapper.map(t));
        }
        setChildren(t, e = ip.empty(), n = {}) {
          this.model.setChildren(t, e, n);
        }
        isCompressionEnabled() {
          return this.model.isCompressionEnabled();
        }
        setCompressionEnabled(t) {
          this.model.setCompressionEnabled(t);
        }
        has(t) {
          return this.model.has(t);
        }
        getListIndex(t) {
          return this.model.getListIndex(t);
        }
        getListRenderCount(t) {
          return this.model.getListRenderCount(t);
        }
        getNode(t) {
          return this.nodeMapper.map(this.model.getNode(t));
        }
        getNodeLocation(t) {
          return t.element;
        }
        getParentNodeLocation(t) {
          return this.model.getParentNodeLocation(t);
        }
        getFirstElementChild(t) {
          const e = this.model.getFirstElementChild(t);
          return e === null || typeof e > "u" ? e : this.elementMapper(e.elements);
        }
        getLastElementAncestor(t) {
          const e = this.model.getLastElementAncestor(t);
          return e === null || typeof e > "u" ? e : this.elementMapper(e.elements);
        }
        isCollapsible(t) {
          return this.model.isCollapsible(t);
        }
        setCollapsible(t, e) {
          return this.model.setCollapsible(t, e);
        }
        isCollapsed(t) {
          return this.model.isCollapsed(t);
        }
        setCollapsed(t, e, n) {
          return this.model.setCollapsed(t, e, n);
        }
        expandTo(t) {
          return this.model.expandTo(t);
        }
        rerender(t) {
          return this.model.rerender(t);
        }
        refilter() {
          return this.model.refilter();
        }
        resort(t = null, e = !0) {
          return this.model.resort(t, e);
        }
        getCompressedTreeNode(t = null) {
          return this.model.getNode(t);
        }
      };
    }
  });
function sb1(t, e) {
  return e && {
    ...e,
    keyboardNavigationLabelProvider: e.keyboardNavigationLabelProvider && {
      getKeyboardNavigationLabel(n) {
        let i;
        try {
          i = t().getCompressedTreeNode(n);
        } catch {
          return e.keyboardNavigationLabelProvider.getKeyboardNavigationLabel(n);
        }
        return i.element.elements.length === 1 ? e.keyboardNavigationLabelProvider.getKeyboardNavigationLabel(n) : e.keyboardNavigationLabelProvider.getCompressedNodeKeyboardNavigationLabel(i.element.elements);
      }
    }
  };
}
var ghe,
  vna,
  umh,
  _na,
  bna = L({
    "objectTree.js"() {
      "use strict";

      E(), tyn(), rb1(), fna(), uM(), PT(), ghe = class extends G8t {
        constructor(t, e, n, i, r = {}) {
          super(t, e, n, i, r), this.user = t;
        }
        get onDidChangeCollapseState() {
          return this.model.onDidChangeCollapseState;
        }
        setChildren(t, e = ip.empty(), n) {
          this.model.setChildren(t, e, n);
        }
        rerender(t) {
          if (t === void 0) {
            this.view.rerender();
            return;
          }
          this.model.rerender(t);
        }
        updateElementHeight(t, e) {
          const n = this.model.getListIndex(t);
          n !== -1 && this.view.updateElementHeight(n, e);
        }
        resort(t, e = !0) {
          this.model.resort(t, e);
        }
        hasElement(t) {
          return this.model.has(t);
        }
        createModel(t, e) {
          return new jPr(t, e);
        }
      }, vna = class {
        constructor(t, e, n) {
          this._compressedTreeNodeProvider = t, this.stickyScrollDelegate = e, this.renderer = n, this.templateId = n.templateId, n.onDidChangeTwistieState && (this.onDidChangeTwistieState = n.onDidChangeTwistieState);
        }
        get compressedTreeNodeProvider() {
          return this._compressedTreeNodeProvider();
        }
        renderTemplate(t) {
          return {
            compressedTreeNode: void 0,
            data: this.renderer.renderTemplate(t)
          };
        }
        renderElement(t, e, n, i) {
          let r = this.stickyScrollDelegate.getCompressedNode(t);
          r || (r = this.compressedTreeNodeProvider.getCompressedTreeNode(t.element)), r.element.elements.length === 1 ? (n.compressedTreeNode = void 0, this.renderer.renderElement(t, e, n.data, i)) : (n.compressedTreeNode = r, this.renderer.renderCompressedElements(r, e, n.data, i));
        }
        disposeElement(t, e, n, i) {
          n.compressedTreeNode ? this.renderer.disposeCompressedElements?.(n.compressedTreeNode, e, n.data, i) : this.renderer.disposeElement?.(t, e, n.data, i);
        }
        disposeTemplate(t) {
          this.renderer.disposeTemplate(t.data);
        }
        renderTwistie(t, e) {
          return this.renderer.renderTwistie ? this.renderer.renderTwistie(t, e) : !1;
        }
      }, Ae([cl], vna.prototype, "compressedTreeNodeProvider", null), umh = class {
        constructor(t) {
          this.modelProvider = t, this.compressedStickyNodes = new Map();
        }
        getCompressedNode(t) {
          return this.compressedStickyNodes.get(t);
        }
        constrainStickyScrollNodes(t, e, n) {
          if (this.compressedStickyNodes.clear(), t.length === 0) return [];
          for (let i = 0; i < t.length; i++) {
            const r = t[i],
              s = r.position + r.height;
            if (i + 1 < t.length && s + t[i + 1].height > n || i >= e - 1 && e < t.length) {
              const a = t.slice(0, i),
                l = t.slice(i),
                c = this.compressStickyNodes(l);
              return [...a, c];
            }
          }
          return t;
        }
        compressStickyNodes(t) {
          if (t.length === 0) throw new Error("Can't compress empty sticky nodes");
          const e = this.modelProvider();
          if (!e.isCompressionEnabled()) return t[0];
          const n = [];
          for (let l = 0; l < t.length; l++) {
            const c = t[l],
              u = e.getCompressedTreeNode(c.node.element);
            if (u.element) {
              if (l !== 0 && u.element.incompressible) break;
              n.push(...u.element.elements);
            }
          }
          if (n.length < 2) return t[0];
          const i = t[t.length - 1],
            r = {
              elements: n,
              incompressible: !1
            },
            s = {
              ...i.node,
              children: [],
              element: r
            },
            o = new Proxy(t[0].node, {}),
            a = {
              node: o,
              startIndex: t[0].startIndex,
              endIndex: i.endIndex,
              position: t[0].position,
              height: t[0].height
            };
          return this.compressedStickyNodes.set(o, s), a;
        }
      }, _na = class extends ghe {
        constructor(t, e, n, i, r = {}) {
          const s = () => this,
            o = new umh(() => this.model),
            a = i.map(l => new vna(s, o, l));
          super(t, e, n, a, {
            ...sb1(s, r),
            stickyScrollDelegate: o
          });
        }
        setChildren(t, e = ip.empty(), n) {
          this.model.setChildren(t, e, n);
        }
        createModel(t, e) {
          return new cmh(t, e);
        }
        updateOptions(t = {}) {
          super.updateOptions(t), typeof t.compressionEnabled < "u" && this.model.setCompressionEnabled(t.compressionEnabled);
        }
        getCompressedTreeNode(t = null) {
          return this.model.getCompressedTreeNode(t);
        }
      };
    }
  });
function yna(t) {
  return {
    ...t,
    children: [],
    refreshPromise: void 0,
    stale: !0,
    slow: !1,
    forceExpanded: !1
  };
}
function Sna(t, e) {
  return e.parent ? e.parent === t ? !0 : Sna(t, e.parent) : !1;
}
function ob1(t, e) {
  return t === e || Sna(t, e) || Sna(e, t);
}
function dmh(t) {
  return {
    browserEvent: t.browserEvent,
    elements: t.elements.map(e => e.element)
  };
}
function WPr(t) {
  return {
    browserEvent: t.browserEvent,
    element: t.element && t.element.element,
    target: t.target
  };
}
function ab1(t) {
  return {
    browserEvent: t.browserEvent,
    element: t.element && t.element.element,
    anchor: t.anchor,
    isStickyScroll: t.isStickyScroll
  };
}
function kna(t) {
  return t instanceof H1t ? new fmh(t) : t;
}
function hmh(t) {
  return t && {
    ...t,
    collapseByDefault: !0,
    identityProvider: t.identityProvider && {
      getId(e) {
        return t.identityProvider.getId(e.element);
      }
    },
    dnd: t.dnd && new gmh(t.dnd),
    multipleSelectionController: t.multipleSelectionController && {
      isSelectionSingleChangeEvent(e) {
        return t.multipleSelectionController.isSelectionSingleChangeEvent({
          ...e,
          element: e.element
        });
      },
      isSelectionRangeChangeEvent(e) {
        return t.multipleSelectionController.isSelectionRangeChangeEvent({
          ...e,
          element: e.element
        });
      }
    },
    accessibilityProvider: t.accessibilityProvider && {
      ...t.accessibilityProvider,
      getPosInSet: void 0,
      getSetSize: void 0,
      getRole: t.accessibilityProvider.getRole ? e => t.accessibilityProvider.getRole(e.element) : () => "treeitem",
      isChecked: t.accessibilityProvider.isChecked ? e => !!t.accessibilityProvider?.isChecked(e.element) : void 0,
      getAriaLabel(e) {
        return t.accessibilityProvider.getAriaLabel(e.element);
      },
      getWidgetAriaLabel() {
        return t.accessibilityProvider.getWidgetAriaLabel();
      },
      getWidgetRole: t.accessibilityProvider.getWidgetRole ? () => t.accessibilityProvider.getWidgetRole() : () => "tree",
      getAriaLevel: t.accessibilityProvider.getAriaLevel && (e => t.accessibilityProvider.getAriaLevel(e.element)),
      getActiveDescendantId: t.accessibilityProvider.getActiveDescendantId && (e => t.accessibilityProvider.getActiveDescendantId(e.element))
    },
    filter: t.filter && {
      filter(e, n) {
        return t.filter.filter(e.element, n);
      }
    },
    keyboardNavigationLabelProvider: t.keyboardNavigationLabelProvider && {
      ...t.keyboardNavigationLabelProvider,
      getKeyboardNavigationLabel(e) {
        return t.keyboardNavigationLabelProvider.getKeyboardNavigationLabel(e.element);
      }
    },
    sorter: void 0,
    expandOnlyOnTwistieClick: typeof t.expandOnlyOnTwistieClick > "u" ? void 0 : typeof t.expandOnlyOnTwistieClick != "function" ? t.expandOnlyOnTwistieClick : e => t.expandOnlyOnTwistieClick(e.element),
    defaultFindVisibility: e => e.hasChildren && e.stale ? 1 : typeof t.defaultFindVisibility == "number" ? t.defaultFindVisibility : typeof t.defaultFindVisibility > "u" ? 2 : t.defaultFindVisibility(e.element)
  };
}
function wna(t, e) {
  e(t), t.children.forEach(n => wna(n, e));
}
function lb1(t) {
  const e = t && hmh(t);
  return e && {
    ...e,
    keyboardNavigationLabelProvider: e.keyboardNavigationLabelProvider && {
      ...e.keyboardNavigationLabelProvider,
      getCompressedNodeKeyboardNavigationLabel(n) {
        return t.keyboardNavigationLabelProvider.getCompressedNodeKeyboardNavigationLabel(n.map(i => i.element));
      }
    }
  };
}
function cb1(t) {
  return typeof t == "boolean" ? t ? 1 : 0 : fui(t) ? H8t(t.visibility) : H8t(t);
}