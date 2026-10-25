const n = navigator.userAgent.indexOf("Chrome") >= 0,
    i = new TextEncoder(),
    r = new TextDecoder();
  function s() {
    let gt, st;
    return {
      promise: new Promise((St, kt) => {
        gt = St, st = kt;
      }),
      resolve: gt,
      reject: st
    };
  }
  let o = e.options;
  const a = e.isWorkspaceTrusted;
  let c = e.renderOptions;
  const l = de(),
    u = globalThis.acquireVsCodeApi,
    h = u();
  delete globalThis.acquireVsCodeApi;
  const p = new CSSStyleSheet();
  p.replaceSync(e.style.tokenizationCss);
  const g = typeof requestIdleCallback != "function" || typeof cancelIdleCallback != "function" ? gt => {
    setTimeout(() => {
      if (st) return;
      const tt = Date.now() + 15;
      gt(Object.freeze({
        didTimeout: !0,
        timeRemaining() {
          return Math.max(0, tt - Date.now());
        }
      }));
    });
    let st = !1;
    return {
      dispose() {
        st || (st = !0);
      }
    };
  } : (gt, st) => {
    const tt = requestIdleCallback(gt, typeof st == "number" ? {
      timeout: st
    } : void 0);
    let St = !1;
    return {
      dispose() {
        St || (St = !0, cancelIdleCallback(tt));
      }
    };
  };
  function f(gt) {
    for (const st of gt.composedPath()) if (st instanceof HTMLElement && st.classList.contains("output")) return {
      id: st.id
    };
  }
  let v;
  const b = gt => {
      const st = gt && f(gt);
      st && (v = void 0, setTimeout(() => {
        v?.id !== st.id && Ht("outputBlur", st);
      }, 0));
    },
    y = gt => gt.tagName.toLowerCase() === "input" || gt.tagName.toLowerCase() === "textarea" || "editContext" in gt && !!gt.editContext,
    w = gt => {
      v = f(gt);
      const st = window.document.activeElement;
      if (!st) return;
      const tt = v?.id;
      tt && (y(st) || st.tagName === "SELECT") && (Ht("outputInputFocus", {
        inputFocused: !0,
        id: tt
      }), st.addEventListener("blur", () => {
        Ht("outputInputFocus", {
          inputFocused: !1,
          id: tt
        });
      }, {
        once: !0
      }));
    },
    E = gt => {
      if (!gt || !gt.view || !gt.view.document) return;
      const st = v = f(gt);
      for (const tt of gt.composedPath()) if (tt instanceof HTMLAnchorElement && tt.href) {
        if (tt.href.startsWith("blob:")) st && Ht("outputFocus", st), F(tt.href, tt.download);else if (tt.href.startsWith("data:")) st && Ht("outputFocus", st), O(tt.href, tt.download);else if (tt.getAttribute("href")?.trim().startsWith("#")) {
          if (!tt.hash) {
            Ht("scroll-to-reveal", {
              scrollTop: 0
            });
            return;
          }
          const St = tt.hash.substring(1);
          let kt = gt.view.document.getElementById(St);
          if (!kt) {
            for (const bt of gt.view.document.querySelectorAll(".preview")) if (kt = bt.shadowRoot?.getElementById(St), kt) break;
          }
          if (kt) {
            const bt = kt.getBoundingClientRect().top + gt.view.scrollY;
            Ht("scroll-to-reveal", {
              scrollTop: bt
            });
            return;
          }
        } else {
          const St = tt.getAttribute("href");
          St && (St.startsWith("command:") && st && Ht("outputFocus", st), Ht("clicked-link", {
            href: St
          }));
        }
        gt.preventDefault(), gt.stopPropagation();
        return;
      }
      st && Ht("outputFocus", st);
    },
    x = () => {
      const gt = window.getSelection();
      gt && gt.removeAllRanges();
    },
    A = gt => {
      const st = window.getSelection();
      if (!st) return;
      const tt = window.document.getElementById(gt);
      if (!tt) return;
      st.removeAllRanges();
      const St = document.createRange();
      St.selectNode(tt), st.addRange(St);
    },
    M = gt => {
      if (!window.document.getElementById(gt)) return;
      const tt = window.document.activeElement;
      tt && y(tt) && tt.select();
    },
    D = gt => {
      if (!v?.id || !gt.shiftKey) return;
      if (gt.shiftKey && (gt.code === "ArrowUp" || gt.code === "ArrowDown")) {
        gt.stopPropagation();
        return;
      }
      if (!(gt.code === "PageUp" || gt.code === "PageDown") && !(gt.metaKey && (gt.code === "ArrowDown" || gt.code === "ArrowUp"))) return;
      const st = window.document.getElementById(v.id),
        tt = window.getSelection();
      if (!st || !tt?.anchorNode) return;
      const St = window.document.activeElement;
      if (St && y(St)) return;
      gt.stopPropagation(), gt.preventDefault();
      const {
          anchorNode: kt,
          anchorOffset: bt
        } = tt,
        Bt = document.createRange();
      gt.code === "PageDown" || gt.code === "ArrowDown" ? (Bt.setStart(kt, bt), Bt.setEnd(st, 1)) : (Bt.setStart(st, 0), Bt.setEnd(kt, bt)), tt.removeAllRanges(), tt.addRange(Bt);
    },
    L = gt => {
      if (!v?.id) return;
      const st = window.document.activeElement;
      if (!(st && y(st)) && (gt.key === "a" && gt.ctrlKey || gt.metaKey && gt.key === "a")) {
        gt.preventDefault();
        return;
      }
    },
    O = async (gt, st) => {
      Ht("clicked-data-url", {
        data: gt,
        downloadName: st
      });
    },
    F = async (gt, st) => {
      try {
        const St = await (await fetch(gt)).blob(),
          kt = new FileReader();
        kt.addEventListener("load", () => {
          O(kt.result, st);
        }), kt.readAsDataURL(St);
      } catch (tt) {
        console.error(tt.message);
      }
    };
  window.document.body.addEventListener("click", E), window.document.body.addEventListener("focusin", w), window.document.body.addEventListener("focusout", b), window.document.body.addEventListener("keydown", D), window.document.body.addEventListener("keydown", L);
  function H() {
    return Object.freeze({
      onDidReceiveKernelMessage: ye.event,
      postKernelMessage: gt => Ht("customKernelMessage", {
        message: gt
      })
    });
  }
  async function B(gt) {
    try {
      return await G(gt);
    } catch (st) {
      throw console.error(st), st;
    }
  }
  async function G(gt) {
    const st = await __import(gt);
    if (!st.activate) {
      console.error(`Notebook preload '${gt}' was expected to be a module but it does not export an 'activate' function`);
      return;
    }
    return st.activate(H());
  }
  const j = new class {
    constructor() {
      this.pending = new Map();
    }
    updateHeight(gt, st, tt) {
      this.pending.size || setTimeout(() => {
        this.updateImmediately();
      }, 0);
      const St = this.pending.get(gt);
      St && St.isOutput ? this.pending.set(gt, {
        id: gt,
        height: st,
        init: St.init,
        isOutput: St.isOutput
      }) : this.pending.set(gt, {
        id: gt,
        height: st,
        ...tt
      });
    }
    updateImmediately() {
      this.pending.size && (Ht("dimension", {
        updates: Array.from(this.pending.values())
      }), this.pending.clear());
    }
  }();
  function q(gt) {
    return gt > 2.1;
  }
  const z = new class {
    constructor() {
      this._observedElements = new WeakMap(), this._observer = new ResizeObserver(gt => {
        for (const st of gt) {
          if (!window.document.body.contains(st.target)) continue;
          const tt = this._observedElements.get(st.target);
          if (!tt || (this.postResizeMessage(tt.cellId), st.target.id !== tt.id) || !st.contentRect) continue;
          if (!tt.output) {
            this.updateHeight(tt, st.target.offsetHeight);
            continue;
          }
          const St = q(st.contentRect.height);
          St && tt.lastKnownPadding === 0 || !St && tt.lastKnownPadding !== 0 ? window.requestAnimationFrame(() => {
            St ? st.target.style.padding = `${e.style.outputNodePadding}px ${e.style.outputNodePadding}px ${e.style.outputNodePadding}px ${e.style.outputNodeLeftPadding}px` : st.target.style.padding = "0px", this.updateHeight(tt, St ? st.target.offsetHeight : 0);
          }) : this.updateHeight(tt, St ? st.target.offsetHeight : 0);
        }
      });
    }
    updateHeight(gt, st) {
      gt.lastKnownHeight !== st && (gt.lastKnownHeight = st, j.updateHeight(gt.id, st, {
        isOutput: gt.output
      }));
    }
    observe(gt, st, tt, St) {
      this._observedElements.has(gt) || (this._observedElements.set(gt, {
        id: st,
        output: tt,
        lastKnownPadding: e.style.outputNodePadding,
        lastKnownHeight: -1,
        cellId: St
      }), this._observer.observe(gt));
    }
    postResizeMessage(gt) {
      clearTimeout(this._outputResizeTimer), this._outputResizeTimer = setTimeout(() => {
        Ht("outputResized", {
          cellId: gt
        });
      }, 250);
    }
  }();
  let Y, Z, X, K;
  function Q(gt, st) {
    if (X = gt, st === void 0) return K = Date.now(), Y = void 0, gt.setAttribute("recentlyScrolled", "true"), clearTimeout(Z), Z = setTimeout(() => {
      X?.removeAttribute("recentlyScrolled");
    }, 300), !0;
    if (gt.hasAttribute("recentlyScrolled")) {
      if (K && Date.now() - K > 400) {
        if (Y && st < 0 && st < Y - 8) return clearTimeout(Z), X?.removeAttribute("recentlyScrolled"), !1;
        if (Y && st > 0 && st > Y + 8) return clearTimeout(Z), X?.removeAttribute("recentlyScrolled"), !1;
        clearTimeout(Z), Z = setTimeout(() => {
          X?.removeAttribute("recentlyScrolled");
        }, 50);
      } else clearTimeout(Z), Z = setTimeout(() => {
        X?.removeAttribute("recentlyScrolled");
      }, 300);
      return Y = st, !0;
    }
    return !1;
  }
  function te(gt) {
    for (let st = gt.target; st; st = st.parentNode) {
      if (!(st instanceof Element) || st.id === "container" || st.classList.contains("cell_container") || st.classList.contains("markup") || st.classList.contains("output_container")) return !1;
      if (gt.deltaY < 0 && st.scrollTop > 0) return Q(st), !0;
      if (gt.deltaY > 0 && st.scrollTop + st.clientHeight < st.scrollHeight) {
        if (st.scrollHeight - st.scrollTop - st.clientHeight < 2 || window.getComputedStyle(st).overflowY === "hidden" || window.getComputedStyle(st).overflowY === "visible") continue;
        return Q(st), !0;
      }
      if (Q(st, gt.deltaY)) return !0;
    }
    return !1;
  }
  const ee = gt => {
    gt.defaultPrevented || te(gt) || Ht("did-scroll-wheel", {
      payload: {
        deltaMode: gt.deltaMode,
        deltaX: gt.deltaX,
        deltaY: gt.deltaY,
        deltaZ: gt.deltaZ,
        wheelDelta: gt.wheelDelta && n ? gt.wheelDelta / window.devicePixelRatio : gt.wheelDelta,
        wheelDeltaX: gt.wheelDeltaX && n ? gt.wheelDeltaX / window.devicePixelRatio : gt.wheelDeltaX,
        wheelDeltaY: gt.wheelDeltaY && n ? gt.wheelDeltaY / window.devicePixelRatio : gt.wheelDeltaY,
        detail: gt.detail,
        shiftKey: gt.shiftKey,
        type: gt.type
      }
    });
  };
  function ne(gt, st) {
    const tt = window.document.getElementById(gt) ?? (st ? window.document.getElementById(st) : void 0);
    if (tt) {
      if (tt.contains(window.document.activeElement)) return;
      const St = tt.id;
      let kt = tt.querySelector('[tabindex="0"], [href], button, input, option, select, textarea');
      if (!kt) kt = tt, kt.tabIndex = -1, Ht("outputInputFocus", {
        inputFocused: !1,
        id: St
      });else {
        const bt = y(kt);
        Ht("outputInputFocus", {
          inputFocused: bt,
          id: St
        });
      }
      v = tt, Ht("outputFocus", {
        id: tt.id
      }), kt.focus();
    }
  }
  function oe(gt, st) {
    const tt = document.createElement("div");
    return tt.id = `focus-sink-${gt}`, tt.tabIndex = 0, tt.addEventListener("focus", () => {
      Ht("focus-editor", {
        cellId: gt,
        focusNext: st
      });
    }), tt;
  }
  function ce(gt, st = "mark", tt = {}) {
    function St(pn) {
      if (!pn.startContainer.ownerDocument) return [];
      if (pn.startContainer.nodeType === Node.TEXT_NODE && pn.startOffset > 0) {
        const Ln = pn.startContainer,
          Ni = pn.endOffset,
          Hi = Ln.splitText(pn.startOffset);
        pn.endContainer === Ln && pn.setEnd(Hi, Ni - pn.startOffset), pn.setStart(Hi, 0);
      }
      pn.endContainer.nodeType === Node.TEXT_NODE && pn.endOffset < pn.endContainer.length && pn.endContainer.splitText(pn.endOffset);
      const In = pn.startContainer.ownerDocument.createTreeWalker(pn.commonAncestorContainer, NodeFilter.SHOW_TEXT, Ln => pn.intersectsNode(Ln) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT);
      In.currentNode = pn.startContainer;
      const Nn = [];
      for (In.currentNode.nodeType === Node.TEXT_NODE && Nn.push(In.currentNode); In.nextNode() && pn.comparePoint(In.currentNode, 0) !== 1;) In.currentNode.nodeType === Node.TEXT_NODE && Nn.push(In.currentNode);
      return Nn;
    }
    function kt(pn, In, Nn) {
      const Ln = pn.ownerDocument.createElement(In);
      Object.keys(Nn).forEach(Hi => {
        Ln.setAttribute(Hi, Nn[Hi]);
      });
      const Ni = pn.ownerDocument.createRange();
      return Ni.selectNode(pn), Ni.surroundContents(Ln), Ln;
    }
    if (gt.collapsed) return {
      remove: () => {},
      update: () => {}
    };
    const bt = St(gt),
      Bt = [];
    for (const pn in bt) {
      const In = kt(bt[pn], st, tt);
      Bt.push(In);
    }
    function Xt(pn) {
      if (pn.childNodes.length === 1) pn.parentNode?.replaceChild(pn.firstChild, pn);else {
        for (; pn.firstChild;) pn.parentNode?.insertBefore(pn.firstChild, pn);
        pn.remove();
      }
    }
    function tn() {
      for (const pn in Bt) Xt(Bt[pn]);
    }
    function ln(pn, In = {}) {
      Object.keys(In).forEach(Nn => {
        pn.setAttribute(Nn, In[Nn]);
      });
    }
    function an(pn) {
      for (const In in Bt) ln(Bt[In], pn);
    }
    return {
      remove: tn,
      update: an
    };
  }
  function le(gt) {
    const st = window.getSelection();
    if (st) try {
      st.removeAllRanges();
      const tt = document.createRange();
      tt.setStart(gt.startContainer, gt.startOffset), tt.setEnd(gt.endContainer, gt.endOffset), st.addRange(tt);
    } catch (tt) {
      console.log(tt);
    }
  }
  function ue(gt, st, tt = "mark", St = {}) {
    if (st) {
      const kt = ce(gt, tt, St);
      return {
        range: gt,
        dispose: kt.remove,
        update: (bt, Bt) => {
          Bt === void 0 ? kt.update({
            style: `background-color: ${bt}`
          }) : kt.update({
            class: Bt
          });
        }
      };
    } else {
      window.document.execCommand("hiliteColor", !1, Re);
      const kt = window.getSelection().getRangeAt(0).cloneRange(),
        bt = {
          collapsed: kt.collapsed,
          commonAncestorContainer: kt.commonAncestorContainer,
          endContainer: kt.endContainer,
          endOffset: kt.endOffset,
          startContainer: kt.startContainer,
          startOffset: kt.startOffset
        };
      return {
        range: bt,
        dispose: () => {
          le(bt);
          try {
            document.designMode = "On", window.document.execCommand("removeFormat", !1, void 0), document.designMode = "Off", window.getSelection()?.removeAllRanges();
          } catch (Bt) {
            console.log(Bt);
          }
        },
        update: (Bt, Xt) => {
          le(bt);
          try {
            document.designMode = "On", window.document.execCommand("removeFormat", !1, void 0), window.document.execCommand("hiliteColor", !1, Bt), document.designMode = "Off", window.getSelection()?.removeAllRanges();
          } catch (tn) {
            console.log(tn);
          }
        }
      };
    }
  }
  function de(gt = () => {}) {
    const st = new Set();
    return {
      fire(tt) {
        for (const St of [...st]) St.fn.call(St.thisArg, tt);
      },
      event(tt, St, kt) {
        const bt = {
            fn: tt,
            thisArg: St
          },
          Bt = {
            dispose: () => {
              st.delete(bt), gt(st);
            }
          };
        return st.add(bt), gt(st), kt instanceof Array ? kt.push(Bt) : kt && kt.add(Bt), Bt;
      }
    };
  }
  function pe(gt, st, tt) {
    st.innerText = gt;
    const St = document.createElement("ul");
    for (const kt of tt) {
      console.error(kt);
      const bt = document.createElement("li");
      bt.innerText = kt.message, St.appendChild(bt);
    }
    st.appendChild(St);
  }
  const fe = new class {
    constructor() {
      this._requestPool = 0, this._requests = new Map();
    }
    getOutputItem(gt, st) {
      const tt = this._requestPool++,
        {
          promise: St,
          resolve: kt
        } = s();
      return this._requests.set(tt, {
        resolve: kt
      }), Ht("getOutputItem", {
        requestId: tt,
        outputId: gt,
        mime: st
      }), St;
    }
    resolveOutputItem(gt, st) {
      const tt = this._requests.get(gt);
      tt && (this._requests.delete(gt), tt.resolve(st));
    }
  }();
  let me = !1;
  function Ce(gt, st, tt, St, kt, bt) {
    function Bt(an, pn, In, Nn, Ln) {
      return Object.freeze({
        id: an,
        mime: pn,
        metadata: In,
        appendedText() {
          if (Ln) return r.decode(Ln.valueBytes);
        },
        data() {
          return Nn;
        },
        text() {
          return r.decode(Nn);
        },
        json() {
          return JSON.parse(this.text());
        },
        blob() {
          return new Blob([Nn], {
            type: this.mime
          });
        },
        get _allOutputItems() {
          return me || (me = !0, console.warn("'_allOutputItems' is proposed API. DO NOT ship an extension that depends on it!")), tn;
        }
      });
    }
    const Xt = new Map(),
      tn = Object.freeze(kt.map(an => {
        const pn = an.mime;
        return Object.freeze({
          mime: pn,
          getItem() {
            const In = Xt.get(pn);
            if (In) return In;
            const Nn = fe.getOutputItem(gt, pn).then(Ln => Ln ? Bt(gt, Ln.mime, tt, Ln.valueBytes) : void 0);
            return Xt.set(pn, Nn), Nn;
          }
        });
      })),
      ln = Bt(gt, st, tt, St, bt);
    return Xt.set(st, Promise.resolve(ln)), ln;
  }
  const ye = de(),
    ke = window.trustedTypes?.createPolicy("notebookRenderer", {
      createHTML: gt => gt,
      createScript: gt => gt
    });
  window.addEventListener("wheel", ee);
  const Re = window.getComputedStyle(window.document.getElementById("_defaultColorPalatte")).color,
    Ne = window.getComputedStyle(window.document.getElementById("_defaultColorPalatte")).backgroundColor;
  class Ke {
    constructor() {
      this._activeHighlightInfo = new Map();
    }
    addHighlights(st, tt) {
      for (let kt = st.length - 1; kt >= 0; kt--) {
        const bt = st[kt],
          Bt = ue(bt.originalRange, !0, "mark", bt.isShadow ? {
            style: "background-color: " + Re + ";"
          } : {
            class: "find-match"
          });
        bt.highlightResult = Bt;
      }
      const St = {
        matches: st,
        currentMatchIndex: -1
      };
      this._activeHighlightInfo.set(tt, St);
    }
    removeHighlights(st) {
      this._activeHighlightInfo.get(st)?.matches.forEach(tt => {
        tt.highlightResult?.dispose();
      }), this._activeHighlightInfo.delete(st);
    }
    highlightCurrentMatch(st, tt) {
      const St = this._activeHighlightInfo.get(tt);
      if (!St) {
        console.error("Modified current highlight match before adding highlight list.");
        return;
      }
      const kt = St.matches[St.currentMatchIndex];
      kt?.highlightResult?.update(Re, kt.isShadow ? void 0 : "find-match");
      const bt = St.matches[st];
      St.currentMatchIndex = st;
      const Bt = window.getSelection();
      if (bt && Bt && bt.highlightResult) {
        let Xt = 0;
        try {
          const tn = window.document.getElementById(bt.id).getBoundingClientRect().top,
            ln = document.createRange();
          ln.selectNode(bt.highlightResult.range.startContainer), bt.highlightResult.range.startContainer.parentElement?.scrollIntoView({
            behavior: "auto",
            block: "end",
            inline: "nearest"
          });
          const an = ln.getBoundingClientRect().top;
          ln.detach(), Xt = an - tn;
        } catch (tn) {
          console.error(tn);
        }
        bt.highlightResult?.update(Ne, bt.isShadow ? void 0 : "current-find-match"), window.document.getSelection()?.removeAllRanges(), Ht("didFindHighlightCurrent", {
          offset: Xt
        });
      }
    }
    unHighlightCurrentMatch(st, tt) {
      const St = this._activeHighlightInfo.get(tt);
      if (!St) return;
      const kt = St.matches[st];
      kt && kt.highlightResult && kt.highlightResult.update(Re, kt.isShadow ? void 0 : "find-match");
    }
    dispose() {
      window.document.getSelection()?.removeAllRanges(), this._activeHighlightInfo.forEach(st => {
        st.matches.forEach(tt => {
          tt.highlightResult?.dispose();
        });
      });
    }
  }
  class qe {
    constructor() {
      this._activeHighlightInfo = new Map(), this._matchesHighlight = new Highlight(), this._matchesHighlight.priority = 1, this._currentMatchesHighlight = new Highlight(), this._currentMatchesHighlight.priority = 2, CSS.highlights?.set("find-highlight", this._matchesHighlight), CSS.highlights?.set("current-find-highlight", this._currentMatchesHighlight);
    }
    _refreshRegistry(st = !0) {
      st && this._matchesHighlight.clear(), this._currentMatchesHighlight.clear(), this._activeHighlightInfo.forEach(tt => {
        if (st) for (let St = 0; St < tt.matches.length; St++) this._matchesHighlight.add(tt.matches[St].originalRange);
        tt.currentMatchIndex < tt.matches.length && tt.currentMatchIndex >= 0 && this._currentMatchesHighlight.add(tt.matches[tt.currentMatchIndex].originalRange);
      });
    }
    addHighlights(st, tt) {
      for (let kt = 0; kt < st.length; kt++) this._matchesHighlight.add(st[kt].originalRange);
      const St = {
        matches: st,
        currentMatchIndex: -1
      };
      this._activeHighlightInfo.set(tt, St);
    }
    highlightCurrentMatch(st, tt) {
      const St = this._activeHighlightInfo.get(tt);
      if (!St) {
        console.error("Modified current highlight match before adding highlight list.");
        return;
      }
      St.currentMatchIndex = st;
      const kt = St.matches[st];
      if (kt) {
        let bt = 0;
        try {
          const Bt = window.document.getElementById(kt.id).getBoundingClientRect().top;
          kt.originalRange.startContainer.parentElement?.scrollIntoView({
            behavior: "auto",
            block: "end",
            inline: "nearest"
          }), bt = kt.originalRange.getBoundingClientRect().top - Bt, Ht("didFindHighlightCurrent", {
            offset: bt
          });
        } catch (Bt) {
          console.error(Bt);
        }
      }
      this._refreshRegistry(!1);
    }
    unHighlightCurrentMatch(st, tt) {
      const St = this._activeHighlightInfo.get(tt);
      St && (St.currentMatchIndex = -1);
    }
    removeHighlights(st) {
      this._activeHighlightInfo.delete(st), this._refreshRegistry();
    }
    dispose() {
      window.document.getSelection()?.removeAllRanges(), this._currentMatchesHighlight.clear(), this._matchesHighlight.clear();
    }
  }
  const je = CSS.highlights ? new qe() : new Ke();
  function it(gt) {
    const tt = gt.getRangeAt(0).cloneRange(),
      St = gt.toString().length;
    gt.collapseToStart(), gt.modify("move", "backward", "lineboundary"), gt.modify("extend", "forward", "lineboundary");
    const kt = gt.toString(),
      bt = Ge(gt.getRangeAt(0), tt),
      Bt = {
        start: bt,
        end: bt + St
      };
    return gt.removeAllRanges(), gt.addRange(tt), {
      line: kt,
      range: Bt
    };
  }
  function Ge(gt, st) {
    const tt = Xe(gt.startContainer, st.startContainer),
      St = dt(tt, gt.startContainer) + gt.startOffset;
    return dt(tt, st.startContainer) + st.startOffset - St;
  }
  function Xe(gt, st) {
    const tt = new Range();
    return tt.setStart(gt, 0), tt.setEnd(st, 0), tt.commonAncestorContainer;
  }
  function Be(gt) {
    let st = 0;
    if (gt.nodeType === Node.TEXT_NODE) st += gt.textContent?.length || 0;else for (const tt of gt.childNodes) st += Be(tt);
    return st;
  }
  function dt(gt, st) {
    if (!st) return 0;
    let tt = 0;
    if (st === gt || !gt.contains(st)) return tt;
    let St = st.previousSibling;
    for (; St;) tt += Be(St), St = St.previousSibling;
    return tt + dt(gt, st.parentNode);
  }
  const et = (gt, st) => {
      let tt = !0,
        St = [];
      const kt = document.createRange();
      kt.selectNodeContents(window.document.getElementById("findStart"));
      const bt = window.getSelection();
      bt?.removeAllRanges(), bt?.addRange(kt), at.toggleDragDropEnabled(!1);
      try {
        for (document.designMode = "On"; tt && St.length < 500;) if (tt = window.find(gt, !!st.caseSensitive, !1, !1, !!st.wholeWord, !0, !1), tt) {
          const Bt = window.getSelection();
          if (!Bt) {
            console.log("no selection");
            break;
          }
          if (st.includeMarkup && Bt.rangeCount > 0 && Bt.getRangeAt(0).startContainer.nodeType === 1 && Bt.getRangeAt(0).startContainer.classList.contains("markup")) {
            const tn = Bt.anchorNode?.firstChild,
              ln = tn.shadowRoot,
              an = ln?.getSelection ? ln?.getSelection() : null;
            an && an.anchorNode && St.push({
              type: "preview",
              id: tn.id,
              cellId: tn.id,
              container: tn,
              isShadow: !0,
              originalRange: an.getRangeAt(0),
              searchPreviewInfo: st.shouldGetSearchPreviewInfo ? it(an) : void 0
            });
          }
          if (st.includeOutput && Bt.rangeCount > 0 && Bt.getRangeAt(0).startContainer.nodeType === 1 && Bt.getRangeAt(0).startContainer.classList.contains("output_container")) {
            const tn = Bt.getRangeAt(0).startContainer.parentElement.id,
              ln = Bt.anchorNode?.firstChild,
              an = ln.shadowRoot,
              pn = an?.getSelection ? an?.getSelection() : null;
            pn && pn.anchorNode && St.push({
              type: "output",
              id: ln.id,
              cellId: tn,
              container: ln,
              isShadow: !0,
              originalRange: pn.getRangeAt(0),
              searchPreviewInfo: st.shouldGetSearchPreviewInfo ? it(pn) : void 0
            });
          }
          const Xt = Bt.anchorNode?.parentElement;
          if (Xt) {
            const tn = St.length ? St[St.length - 1] : null;
            if (tn && tn.container.contains(Xt) && st.includeOutput) St.push({
              type: tn.type,
              id: tn.id,
              cellId: tn.cellId,
              container: tn.container,
              isShadow: !1,
              originalRange: Bt.getRangeAt(0),
              searchPreviewInfo: st.shouldGetSearchPreviewInfo ? it(Bt) : void 0
            });else for (let ln = Xt; ln && ln instanceof Element; ln = ln.parentElement) {
              if (ln.classList.contains("output") && st.includeOutput) {
                const an = ln.parentElement?.parentElement?.id;
                an && St.push({
                  type: "output",
                  id: ln.id,
                  cellId: an,
                  container: ln,
                  isShadow: !1,
                  originalRange: Bt.getRangeAt(0),
                  searchPreviewInfo: st.shouldGetSearchPreviewInfo ? it(Bt) : void 0
                });
                break;
              }
              if (ln.id === "container" || ln === window.document.body) break;
            }
          } else break;
        }
      } catch (Bt) {
        console.log(Bt);
      }
      St = St.filter(Bt => st.findIds.length ? st.findIds.includes(Bt.cellId) : !0), je.addHighlights(St, st.ownerID), window.document.getSelection()?.removeAllRanges(), at.toggleDragDropEnabled(o.dragAndDropEnabled), document.designMode = "Off", Ht("didFind", {
        matches: St.map((Bt, Xt) => ({
          type: Bt.type,
          id: Bt.id,
          cellId: Bt.cellId,
          index: Xt,
          searchPreviewInfo: Bt.searchPreviewInfo
        }))
      });
    },
    Qe = async (gt, st, tt = 5) => {
      if (!window.document.hasFocus() && tt > 0) {
        setTimeout(() => {
          Qe(gt, st, tt - 1);
        }, 50);
        return;
      }
      try {
        const St = window.document.getElementById(gt) ?? window.document.getElementById(st);
        let kt = St?.querySelector("img");
        if (!kt) {
          const bt = St?.querySelector("svg.output-image") ?? St?.querySelector("div.svgContainerStyle > svg");
          bt && (kt = new Image(), kt.src = "data:image/svg+xml," + encodeURIComponent(bt.outerHTML));
        }
        if (kt) {
          const bt = kt;
          await navigator.clipboard.write([new ClipboardItem({
            "image/png": new Promise(Bt => {
              const Xt = document.createElement("canvas");
              Xt.width = bt.naturalWidth, Xt.height = bt.naturalHeight, Xt.getContext("2d").drawImage(bt, 0, 0), Xt.toBlob(ln => {
                ln ? Bt(ln) : console.error("No blob data to write to clipboard"), Xt.remove();
              }, "image/png");
            })
          })]);
        } else console.error("Could not find image element to copy for output with id", gt);
      } catch (St) {
        console.error("Could not copy image:", St);
      }
    };
  window.addEventListener("message", async gt => {
    const st = gt;
    switch (st.data.type) {
      case "initializeMarkup":
        {
          try {
            await Promise.all(st.data.cells.map(tt => at.ensureMarkupCell(tt)));
          } finally {
            j.updateImmediately(), Ht("initializedMarkup", {
              requestId: st.data.requestId
            });
          }
          break;
        }
      case "createMarkupCell":
        at.ensureMarkupCell(st.data.cell);
        break;
      case "showMarkupCell":
        at.showMarkupCell(st.data.id, st.data.top, st.data.content, st.data.metadata);
        break;
      case "hideMarkupCells":
        for (const tt of st.data.ids) at.hideMarkupCell(tt);
        break;
      case "unhideMarkupCells":
        for (const tt of st.data.ids) at.unhideMarkupCell(tt);
        break;
      case "deleteMarkupCell":
        for (const tt of st.data.ids) at.deleteMarkupCell(tt);
        break;
      case "updateSelectedMarkupCells":
        at.updateSelectedCells(st.data.selectedCellIds);
        break;
      case "html":
        {
          const tt = st.data;
          tt.createOnIdle ? Ue.enqueueIdle(tt.outputId, St => at.renderOutputCell(tt, St)) : Ue.enqueue(tt.outputId, St => at.renderOutputCell(tt, St));
          break;
        }
      case "view-scroll":
        {
          st.data.widgets.forEach(tt => {
            Ue.enqueue(tt.outputId, () => {
              at.updateOutputsScroll([tt]);
            });
          }), at.updateMarkupScrolls(st.data.markupCells);
          break;
        }
      case "clear":
        mt.clearAll(), at.clearAll(), window.document.getElementById("container").innerText = "";
        break;
      case "clearOutput":
        {
          const {
            cellId: tt,
            rendererId: St,
            outputId: kt
          } = st.data;
          Ue.cancelOutput(kt), at.clearOutput(tt, kt, St);
          break;
        }
      case "hideOutput":
        {
          const {
            cellId: tt,
            outputId: St
          } = st.data;
          Ue.enqueue(St, () => {
            at.hideOutput(tt);
          });
          break;
        }
      case "showOutput":
        {
          const {
            outputId: tt,
            cellTop: St,
            cellId: kt,
            content: bt
          } = st.data;
          Ue.enqueue(tt, () => {
            at.showOutput(kt, tt, St), bt && at.updateAndRerender(kt, tt, bt);
          });
          break;
        }
      case "copyImage":
        {
          await Qe(st.data.outputId, st.data.altOutputId);
          break;
        }
      case "ack-dimension":
        {
          for (const {
            cellId: tt,
            outputId: St,
            height: kt
          } of st.data.updates) at.updateOutputHeight(tt, St, kt);
          break;
        }
      case "preload":
        {
          const tt = st.data.resources;
          for (const {
            uri: St
          } of tt) rt.load(St);
          break;
        }
      case "updateRenderers":
        {
          const {
            rendererData: tt
          } = st.data;
          mt.updateRendererData(tt);
          break;
        }
      case "focus-output":
        ne(st.data.cellOrOutputId, st.data.alternateId);
        break;
      case "blur-output":
        x();
        break;
      case "select-output-contents":
        A(st.data.cellOrOutputId);
        break;
      case "select-input-contents":
        M(st.data.cellOrOutputId);
        break;
      case "decorations":
        {
          let tt = window.document.getElementById(st.data.cellId);
          tt || (at.ensureOutputCell(st.data.cellId, -1e5, !0), tt = window.document.getElementById(st.data.cellId)), tt?.classList.add(...st.data.addedClassNames), tt?.classList.remove(...st.data.removedClassNames);
          break;
        }
      case "markupDecorations":
        {
          const tt = window.document.getElementById(st.data.cellId);
          tt && (tt?.classList.add(...st.data.addedClassNames), tt?.classList.remove(...st.data.removedClassNames));
          break;
        }
      case "customKernelMessage":
        ye.fire(st.data.message);
        break;
      case "customRendererMessage":
        mt.getRenderer(st.data.rendererId)?.receiveMessage(st.data.message);
        break;
      case "notebookStyles":
        {
          const tt = window.document.documentElement.style;
          for (let St = tt.length - 1; St >= 0; St--) {
            const kt = tt[St];
            kt && kt.startsWith("--notebook-") && tt.removeProperty(kt);
          }
          for (const [St, kt] of Object.entries(st.data.styles)) tt.setProperty(`--${St}`, kt);
          break;
        }
      case "notebookOptions":
        o = st.data.options, at.toggleDragDropEnabled(o.dragAndDropEnabled), c = st.data.renderOptions, l.fire(c);
        break;
      case "tokenizedCodeBlock":
        {
          const {
            codeBlockId: tt,
            html: St
          } = st.data;
          ht.highlightCodeBlock(tt, St);
          break;
        }
      case "tokenizedStylesChanged":
        {
          p.replaceSync(st.data.css);
          break;
        }
      case "find":
        {
          je.removeHighlights(st.data.options.ownerID), et(st.data.query, st.data.options);
          break;
        }
      case "findHighlightCurrent":
        {
          je?.highlightCurrentMatch(st.data.index, st.data.ownerID);
          break;
        }
      case "findUnHighlightCurrent":
        {
          je?.unHighlightCurrentMatch(st.data.index, st.data.ownerID);
          break;
        }
      case "findStop":
        {
          je.removeHighlights(st.data.ownerID);
          break;
        }
      case "returnOutputItem":
        fe.resolveOutputItem(st.data.requestId, st.data.output);
    }
  });
  const lt = "vscode.fallbackToNextRenderer";