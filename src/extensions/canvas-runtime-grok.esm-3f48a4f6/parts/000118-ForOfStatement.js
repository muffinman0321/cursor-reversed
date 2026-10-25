for (const e of SUPPORTED_LANGS) for (const n of e) if (langGrammarMap.set(n.name, e), n.aliases) for (const t of n.aliases) langGrammarMap.set(t, e);
var canvasShikiPaletteDark = {
    foreground: "#F0F0F0",
    comment: "#F0F0F099",
    string: "#E39AA8",
    stringExpression: "#E39AA8",
    keyword: "#7BB3DC",
    function: "#E8A66B",
    type: "#E8C168",
    class: "#E8C168",
    constant: "#E8C168",
    variable: "#F0F0F0",
    parameter: "#F0F0F0",
    property: "#F0F0F0",
    punctuation: "#F0F0F0BD",
    tag: "#7BB3DC",
    attribute: "#F0F0F0",
    link: "#7BAFE9"
  },
  canvasShikiPaletteLight = {
    foreground: "#141414",
    comment: "#14141499",
    string: "#A3305C",
    stringExpression: "#A3305C",
    keyword: "#1F5C9E",
    function: "#A85A16",
    type: "#8A6100",
    class: "#8A6100",
    constant: "#8A6100",
    variable: "#141414",
    parameter: "#141414",
    property: "#141414",
    punctuation: "#141414BD",
    tag: "#1F5C9E",
    attribute: "#141414",
    link: "#2778C1"
  };
function applyCanvasShikiVars(e, n, t) {
  const a = e.style;
  a.setProperty("--shiki-foreground", n.foreground), a.setProperty("--shiki-background", t), a.setProperty("--shiki-token-comment", n.comment), a.setProperty("--shiki-token-string", n.string), a.setProperty("--shiki-token-string-expression", n.stringExpression), a.setProperty("--shiki-token-keyword", n.keyword), a.setProperty("--shiki-token-function", n.function), a.setProperty("--shiki-token-type", n.type), a.setProperty("--shiki-token-class", n.class), a.setProperty("--shiki-token-constant", n.constant), a.setProperty("--shiki-token-constant-variable", n.constant), a.setProperty("--shiki-token-variable", n.variable), a.setProperty("--shiki-token-language-variable", n.keyword), a.setProperty("--shiki-token-parameter", n.parameter), a.setProperty("--shiki-token-property", n.property), a.setProperty("--shiki-token-punctuation", n.punctuation), a.setProperty("--shiki-token-tag", n.tag), a.setProperty("--shiki-token-attribute", n.attribute), a.setProperty("--shiki-token-link", n.link);
}
var import_jsx_runtime31 = __toESM(require_jsx_runtime(), 1),
  import_react28 = __toESM(require_react(), 1),
  import_jsx_runtime32 = __toESM(require_jsx_runtime(), 1),
  import_jsx_runtime33 = __toESM(require_jsx_runtime(), 1),
  import_react29 = __toESM(require_react(), 1),
  import_jsx_runtime34 = __toESM(require_jsx_runtime(), 1),
  CANVAS_DESIGN_CAPABLE_MESSAGE_TYPE = "cursor-canvas-design-capable",
  CANVAS_DESIGN_MODE_MESSAGE_TYPE = "cursor-canvas-design-mode",
  CANVAS_DESIGN_SELECT_MESSAGE_TYPE = "cursor-canvas-design-select",
  CANVAS_DESIGN_CLEAR_MESSAGE_TYPE = "cursor-canvas-design-clear",
  CANVAS_DESIGN_PICKED_MESSAGE_TYPE = "cursor-canvas-design-picked",
  CANVAS_DESIGN_TEXT_EXCERPT_MAX_CHARS = 200,
  CANVAS_DESIGN_PROP_VALUE_MAX_CHARS = 120,
  CANVAS_DESIGN_STACK_MAX_DEPTH = 12;
function isCanvasDesignClearMessage(e) {
  return isRecord(e) && e.type === CANVAS_DESIGN_CLEAR_MESSAGE_TYPE;
}
function isRecord(e) {
  return "object" == typeof e && null !== e;
}
var CANVAS_DESIGN_NAME_MAX_CHARS = 64,
  JSX_NAME_PATTERN = /^[A-Za-z_$][\w$-]*(?:\.[A-Za-z_$][\w$-]*)*$/;
function isCanvasDesignJsxName(e) {
  return "string" == typeof e && e.length <= CANVAS_DESIGN_NAME_MAX_CHARS && JSX_NAME_PATTERN.test(e);
}
function parseCanvasDesignModeMessage(e) {
  if (isRecord(e) && e.type === CANVAS_DESIGN_MODE_MESSAGE_TYPE) return "boolean" == typeof e.enabled ? {
    type: CANVAS_DESIGN_MODE_MESSAGE_TYPE,
    enabled: e.enabled
  } : void 0;
}
function parseCanvasDesignSelectMessage(e) {
  if (!isRecord(e) || e.type !== CANVAS_DESIGN_SELECT_MESSAGE_TYPE) return;
  const n = e.depth;
  return Number.isSafeInteger(n) && n >= 0 ? {
    type: CANVAS_DESIGN_SELECT_MESSAGE_TYPE,
    depth: n
  } : void 0;
}
var CANVAS_ERROR_PANEL_ATTRIBUTE = "data-cursor-canvas-error",
  CANVAS_ERROR_PANEL_MESSAGE_ATTRIBUTE = "data-cursor-canvas-error-message",
  CANVAS_ERROR_PANEL_TITLE = "This canvas failed to load",
  CANVAS_ERROR_PANEL_BODY = "Its code ran into an error. Ask the agent that made it to fix it.",
  CANVAS_ERROR_PANEL_DETAILS_LABEL = "Error details",
  CANVAS_ERROR_PANEL_MAX_MESSAGE_CHARS = 4e3;
function escapeHtml(e) {
  return e.replace(/[&<>"']/g, e => {
    switch (e) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      default:
        return "&#39;";
    }
  });
}
function truncateCanvasErrorMessage(e) {
  return e.length > CANVAS_ERROR_PANEL_MAX_MESSAGE_CHARS ? `${e.slice(0, CANVAS_ERROR_PANEL_MAX_MESSAGE_CHARS)}…` : e;
}
var PANEL_CSS = `[${CANVAS_ERROR_PANEL_ATTRIBUTE}]{box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;width:100%;min-height:min(70vh,520px);margin:0;padding:48px 24px;text-align:center;font-family:inherit;font-size:13px;line-height:18px;color:inherit}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] h2{margin:0;font-size:15px;line-height:22px;font-weight:600}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] p{margin:0;max-width:420px;opacity:.72}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] details{margin:8px 0 0;width:100%;max-width:640px;text-align:left}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] details[hidden]{display:none}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] summary{width:max-content;margin:0 auto;padding:2px 6px;border-radius:4px;cursor:pointer;opacity:.72;user-select:none}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] summary:hover{opacity:1}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] summary:focus-visible{outline:2px solid currentColor;outline-offset:2px}\n[${CANVAS_ERROR_PANEL_ATTRIBUTE}] pre{margin:8px 0 0;padding:10px 12px;max-height:240px;overflow:auto;white-space:pre-wrap;word-break:break-word;border-radius:6px;border:1px solid color-mix(in srgb,currentColor 16%,transparent);background:color-mix(in srgb,currentColor 5%,transparent);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:17px;user-select:text}`;
function canvasErrorPanelHtml(e) {
  const n = truncateCanvasErrorMessage(e.trim());
  return `<style>${PANEL_CSS}</style><div ${CANVAS_ERROR_PANEL_ATTRIBUTE}="" role="alert"><h2>${CANVAS_ERROR_PANEL_TITLE}</h2><p>${CANVAS_ERROR_PANEL_BODY}</p><details${n ? "" : " hidden"}><summary>${CANVAS_ERROR_PANEL_DETAILS_LABEL}</summary><pre ${CANVAS_ERROR_PANEL_MESSAGE_ATTRIBUTE}="">${escapeHtml(n)}</pre></details></div>`;
}
var CANVAS_FRAME_FIND_MESSAGE_TYPE = "cursor-canvas-frame-find",
  CANVAS_FRAME_FIND_RESULT_MESSAGE_TYPE = "cursor-canvas-frame-find-result",
  CANVAS_FRAME_FIND_REQUEST_MESSAGE_TYPE = "cursor-canvas-frame-find-request",
  CANVAS_FRAME_FIND_HIGHLIGHT_NAME = "cursor-canvas-find",
  CANVAS_FRAME_FIND_CURRENT_HIGHLIGHT_NAME = "cursor-canvas-find-current",
  CANVAS_FRAME_FIND_CSS = `::highlight(${CANVAS_FRAME_FIND_HIGHLIGHT_NAME}){background-color:color-mix(in srgb,#ffc000 30%,transparent)}\n::highlight(${CANVAS_FRAME_FIND_CURRENT_HIGHLIGHT_NAME}){background-color:#ffc000;color:#1f1f1f}`,
  FIND_SKIP_SELECTOR = 'script,style,noscript,template,textarea,input,select,[contenteditable]:not([contenteditable="false"])',
  CANVAS_FRAME_FIND_SHORTCUT_TEST = "(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&(e.key==='f'||e.key==='F')";
function canvasFrameFindScript() {
  return `var findState={query:'',current:0,observer:null,pending:false};\nfunction findFold(data){var lower=data.toLowerCase();if(lower.length===data.length)return{text:lower,map:null};var text='',map=[];for(var i=0;i<data.length;i++){var ch=data.charAt(i).toLowerCase();for(var j=0;j<ch.length;j++)map.push(i);text+=ch}return{text:text,map:map}}\nfunction findIndex(){var nodes=[],starts=[],maps=[],text='';var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(node){var el=node.parentElement;if(!el||el.closest(${JSON.stringify(FIND_SKIP_SELECTOR)}))return NodeFilter.FILTER_REJECT;return !el.checkVisibility||el.checkVisibility({visibilityProperty:true})?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});for(var node=walker.nextNode();node;node=walker.nextNode()){var folded=findFold(node.data);nodes.push(node);starts.push(text.length);maps.push(folded.map);text+=folded.text}return{nodes:nodes,starts:starts,maps:maps,text:text}}\nfunction findPosition(index,offset){var low=0,high=index.starts.length-1;while(low<high){var mid=(low+high+1)>>1;if(index.starts[mid]<=offset)low=mid;else high=mid-1}var unit=offset-index.starts[low],map=index.maps[low];return{node:index.nodes[low],offset:map?map[unit]:unit}}\nfunction findRange(index,from,to){var start=findPosition(index,from),end=findPosition(index,to-1);return new StaticRange({startContainer:start.node,startOffset:start.offset,endContainer:end.node,endOffset:end.offset+1})}\nfunction findReveal(range){var live=document.createRange();live.setStart(range.startContainer,range.startOffset);live.setEnd(range.endContainer,range.endOffset);var el=range.startContainer.parentElement;if(el&&el.scrollIntoView)el.scrollIntoView({block:'nearest',inline:'nearest'});var box=live.getBoundingClientRect(),inset=parseFloat(getComputedStyle(document.documentElement).paddingTop)||0;if(box.top<inset||box.bottom>innerHeight)scrollBy(0,box.top-inset-(innerHeight-inset-box.height)/2)}\nfunction findPaint(ranges,current){var registry=self.CSS&&CSS.highlights;if(!registry)return;registry.delete(${JSON.stringify(CANVAS_FRAME_FIND_HIGHLIGHT_NAME)});registry.delete(${JSON.stringify(CANVAS_FRAME_FIND_CURRENT_HIGHLIGHT_NAME)});if(!ranges.length)return;var all=new Highlight();for(var i=0;i<ranges.length;i++)all.add(ranges[i]);registry.set(${JSON.stringify(CANVAS_FRAME_FIND_HIGHLIGHT_NAME)},all);registry.set(${JSON.stringify(CANVAS_FRAME_FIND_CURRENT_HIGHLIGHT_NAME)},new Highlight(ranges[current]))}\nfunction findRun(reveal){var query=findState.query,needle=query.toLowerCase(),ranges=[];if(needle){var index=findIndex(),at=index.text.indexOf(needle);while(at>=0){ranges.push(findRange(index,at,at+needle.length));at=index.text.indexOf(needle,at+needle.length)}}var total=ranges.length,current=total?((findState.current%total)+total)%total:0;findState.current=current;findPaint(ranges,current);if(reveal&&total)findReveal(ranges[current]);try{parent.postMessage({type:${JSON.stringify(CANVAS_FRAME_FIND_RESULT_MESSAGE_TYPE)},query:query,total:total,current:current},'*')}catch{}}\nfunction findWatch(active){if(active&&!findState.observer&&typeof MutationObserver!=='undefined'){findState.observer=new MutationObserver(function(){if(findState.pending)return;findState.pending=true;requestAnimationFrame(function(){findState.pending=false;if(findState.query)findRun(false)})});findState.observer.observe(document.body,{subtree:true,childList:true,characterData:true})}else if(!active&&findState.observer){findState.observer.disconnect();findState.observer=null}}\nfunction canvasFind(message){findState.query=typeof message.query==='string'?message.query:'';findState.current=typeof message.current==='number'&&isFinite(message.current)?Math.trunc(message.current):0;findWatch(findState.query.length>0);findRun(true)}\nfunction canvasFindRequest(){try{parent.postMessage({type:${JSON.stringify(CANVAS_FRAME_FIND_REQUEST_MESSAGE_TYPE)}},'*')}catch{}}`;
}
var CANVAS_VIEWPORT_HEIGHT_CSS_VAR = "--cursor-canvas-viewport-height",
  CANVAS_BODY_PADDING_VERTICAL_PX = 24,
  CANVAS_BODY_PADDING_HORIZONTAL_PX = 32,
  CANVAS_BODY_PADDING_NARROW_PX = 16,
  CANVAS_NARROW_VIEWPORT_MEDIA_QUERY = "(max-width: 479.98px)",
  CANVAS_FRAME_SANDBOX = "allow-scripts",
  CANVAS_FRAME_CLOSE_REQUEST_MESSAGE_TYPE = "cursor-canvas-frame-close-request",
  CANVAS_FRAME_SCROLL_TO_TOP_MESSAGE = {
    type: "cursor-canvas-frame-scroll-to-top"
  },
  CANVAS_FRAME_CONTENT_COLUMN_MESSAGE_TYPE = "cursor-canvas-frame-content-column",
  CANVAS_FRAME_CONTENT_COLUMN_CSS_VAR = "--cursor-canvas-content-column",
  CANVAS_FRAME_GUTTER_CSS_VAR = "--cursor-canvas-gutter",
  CANVAS_FRAME_TOP_INSET_CSS_VAR = "--cursor-canvas-top-inset",
  CANVAS_FRAME_BOTTOM_INSET_CSS_VAR = "--cursor-canvas-bottom-inset",
  CANVAS_FRAME_SCROLLED_MESSAGE_TYPE = "cursor-canvas-frame-scrolled",
  EMBEDDER_BRIDGE_SCRIPT = `<script>\naddEventListener('keydown',function(e){if(${CANVAS_FRAME_FIND_SHORTCUT_TEST}){e.preventDefault();canvasFindRequest();return}if(e.key!=='Escape')return;try{parent.postMessage({type:'${CANVAS_FRAME_CLOSE_REQUEST_MESSAGE_TYPE}'},'*')}catch{}},true);\nvar scrolled=false;addEventListener('scroll',function(){var next=scrollY>0;if(next===scrolled)return;scrolled=next;try{parent.postMessage({type:'${CANVAS_FRAME_SCROLLED_MESSAGE_TYPE}',isScrolled:next},'*')}catch{}},{passive:true});\naddEventListener('message',function(e){if(e.source!==parent||!e.data)return;\nif(e.data.type==='${CANVAS_FRAME_SCROLL_TO_TOP_MESSAGE.type}'){scrollTo(0,0);return}\nif(e.data.type==='${CANVAS_FRAME_FIND_MESSAGE_TYPE}'){canvasFind(e.data);return}\nif(e.data.type!=='${CANVAS_FRAME_CONTENT_COLUMN_MESSAGE_TYPE}')return;\nvar column=e.data.columnWidthPx,gutter=e.data.gutterPx,inset=e.data.topInsetPx,bottom=e.data.bottomInsetPx,style=document.documentElement.style;\nif(typeof column==='number'&&column>0)style.setProperty('${CANVAS_FRAME_CONTENT_COLUMN_CSS_VAR}',column+'px');else style.removeProperty('${CANVAS_FRAME_CONTENT_COLUMN_CSS_VAR}');\nif(typeof gutter==='number'&&gutter>=0)style.setProperty('${CANVAS_FRAME_GUTTER_CSS_VAR}',gutter+'px');else style.removeProperty('${CANVAS_FRAME_GUTTER_CSS_VAR}');\nif(typeof inset==='number'&&inset>=0)style.setProperty('${CANVAS_FRAME_TOP_INSET_CSS_VAR}',inset+'px');else style.removeProperty('${CANVAS_FRAME_TOP_INSET_CSS_VAR}');\nif(typeof bottom==='number'&&bottom>=0)style.setProperty('${CANVAS_FRAME_BOTTOM_INSET_CSS_VAR}',bottom+'px');else style.removeProperty('${CANVAS_FRAME_BOTTOM_INSET_CSS_VAR}')});\n${canvasFrameFindScript()}\n<\/script>`,
  CSP_QUOTE = String.fromCodePoint(39),
  cspKeyword = e => `${CSP_QUOTE}${e}${CSP_QUOTE}`,
  CSP_NONE = cspKeyword("none"),
  CSP_UNSAFE_INLINE = cspKeyword("unsafe-inline"),
  CANVAS_FRAME_CONTENT_SECURITY_POLICY = [["default-src", CSP_NONE], ["script-src", CSP_UNSAFE_INLINE, "blob:"], ["sandbox", CANVAS_FRAME_SANDBOX], ["style-src", CSP_UNSAFE_INLINE], ["img-src", "data:", "blob:"], ["font-src", "data:"], ["connect-src", CSP_NONE], ["worker-src", CSP_NONE], ["child-src", CSP_NONE], ["frame-src", CSP_NONE], ["object-src", CSP_NONE], ["base-uri", CSP_NONE], ["form-action", CSP_NONE]].map(e => e.join(" ")).join("; "),
  CANVAS_FRAME_PERMISSIONS_POLICY = ["accelerometer", "camera", "geolocation", "gyroscope", "magnetometer", "microphone", "payment", "usb", "clipboard-read", "clipboard-write"].map(e => `${e}=()`).join(", "),
  SCRIPT_ESCAPES = {
    "<": String.raw`\u003c`,
    ">": String.raw`\u003e`,
    "&": String.raw`\u0026`,
    "\u2028": String.raw`\u2028`,
    "\u2029": String.raw`\u2029`
  },
  CANVAS_FRAME_BASE_FONT_SIZE_PX = 13,
  CANVAS_FRAME_BASE_LINE_HEIGHT = 1.385,
  import_react32 = __toESM(require_react(), 1),
  import_client = __toESM(require_client(), 1),
  import_react31 = __toESM(require_react(), 1),
  CANVAS_SOURCE_ANCHORS_GLOBAL = "__cursorCanvasSourceAnchors",
  CANVAS_SOURCE_ATTRIBUTE = "data-cursor-source",
  CANVAS_JSX_DEV_GLOBAL = "jsxDEV",
  MAX_PROPS = 16,
  componentAnchors = new WeakMap();
function readAnchor(e) {
  if (!(void 0 === e || !Number.isSafeInteger(e.lineNumber) || !Number.isSafeInteger(e.columnNumber) || e.lineNumber <= 0 || e.columnNumber <= 0)) return {
    line: e.lineNumber,
    column: e.columnNumber
  };
}
function snapshotPrimitiveProps(e) {
  const n = {};
  let t = 0;
  for (const [a, r] of Object.entries(e)) if ("children" !== a && "key" !== a && "ref" !== a && a !== CANVAS_SOURCE_ATTRIBUTE) {
    if ("string" == typeof r) n[a] = r.slice(0, CANVAS_DESIGN_PROP_VALUE_MAX_CHARS);else {
      if (!("boolean" == typeof r || "number" == typeof r && Number.isFinite(r))) continue;
      n[a] = r;
    }
    if (t += 1, t >= MAX_PROPS) break;
  }
  return n;
}
function componentName(e) {
  if ("function" == typeof e) {
    const n = e;
    return isCanvasDesignJsxName(n.displayName) ? n.displayName : isCanvasDesignJsxName(n.name) ? n.name : "Component";
  }
  if ("object" == typeof e && null !== e) {
    const n = e;
    if (isCanvasDesignJsxName(n.displayName)) return n.displayName;
    if (void 0 !== n.type) return componentName(n.type);
    if (void 0 !== n.render) return componentName(n.render);
  }
  return "Component";
}
function withKey(e, n) {
  return void 0 === n ? {
    ...e
  } : {
    ...e,
    key: n
  };
}
function sourceAnchorJsxDEV(e, n, t, a, r) {
  const i = readAnchor(r),
    s = e;
  if (void 0 === i || e === import_react31.default.Fragment) return import_react31.default.createElement(s, withKey(n, t));
  if ("string" == typeof e) return import_react31.default.createElement(s, {
    ...withKey(n, t),
    [CANVAS_SOURCE_ATTRIBUTE]: `${i.line}:${i.column}`
  });
  const o = import_react31.default.createElement(s, withKey(n, t));
  return componentAnchors.set(o.props, {
    name: componentName(e),
    anchor: i,
    props: snapshotPrimitiveProps(n)
  }), o;
}
function installSourceAnchorRuntime() {
  globalThis[CANVAS_JSX_DEV_GLOBAL] = sourceAnchorJsxDEV;
}
function readCanvasSourceAnchorsGlobal() {
  const e = globalThis[CANVAS_SOURCE_ANCHORS_GLOBAL];
  if ("object" != typeof e || null === e) return;
  const n = e.sourceFile;
  return "string" == typeof n && n.length > 0 ? {
    sourceFile: n
  } : void 0;
}
function fiberOf(e) {
  let n = e;
  for (; null !== n;) {
    if (n.nodeType === Node.ELEMENT_NODE) for (const e of Object.keys(n)) if (e.startsWith("__reactFiber$")) return n[e];
    n = n.parentNode;
  }
}
function componentAnchorOf(e) {
  for (const n of [e.memoizedProps, e.pendingProps]) if ("object" == typeof n && null !== n) {
    const e = componentAnchors.get(n);
    if (void 0 !== e) return e;
  }
}
function parseAttributeAnchor(e) {
  if ("string" != typeof e) return;
  const n = e.split(":"),
    t = Number.parseInt(n[0] ?? "", 10),
    a = Number.parseInt(n[1] ?? "", 10);
  return !Number.isSafeInteger(t) || !Number.isSafeInteger(a) || t <= 0 || a <= 0 ? void 0 : {
    line: t,
    column: a
  };
}
function resolveCanvasSelection(e) {
  let n = fiberOf(e);
  if (void 0 === n) return;
  const t = [];
  let a = e instanceof Element ? e : e?.parentElement ?? void 0;
  for (; null != n && t.length < CANVAS_DESIGN_STACK_MAX_DEPTH;) {
    const e = n.memoizedProps;
    if ("string" == typeof n.type && n.stateNode instanceof Element) {
      a = n.stateNode;
      const r = parseAttributeAnchor(e?.[CANVAS_SOURCE_ATTRIBUTE]);
      void 0 !== r && t.push({
        entry: {
          kind: "element",
          name: n.type,
          anchor: r,
          props: snapshotPrimitiveProps(e ?? {})
        },
        dom: n.stateNode
      });
    } else if ("string" != typeof n.type && void 0 !== a) {
      const e = componentAnchorOf(n);
      void 0 !== e && t.push({
        entry: {
          kind: "component",
          name: e.name,
          anchor: e.anchor,
          props: e.props
        },
        dom: a
      });
    }
    n = n.return ?? void 0;
  }
  return 0 === t.length ? void 0 : {
    entries: t
  };
}
function excerptText(e) {
  const n = e.innerText;
  return ("string" == typeof n ? n : e.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, CANVAS_DESIGN_TEXT_EXCERPT_MAX_CHARS);
}
function selectionFrom(e, n) {
  const t = e.entries[n];
  if (void 0 === t) return;
  const a = t.dom.getBoundingClientRect();
  return {
    stack: e.entries.slice(n).map(e => e.entry),
    tag: t.dom.tagName.toLowerCase(),
    text: excerptText(t.dom),
    rect: {
      x: a.x,
      y: a.y,
      width: a.width,
      height: a.height
    }
  };
}
function themeIsLight() {
  const e = globalThis.__cursorCanvas?.state?.get("theme");
  return "light" === e?.kind || "hc-light" === e?.kind;
}
function createRing() {
  const e = document.createElement("div"),
    n = e.style;
  return n.position = "fixed", n.pointerEvents = "none", n.zIndex = "2147483646", n.borderRadius = "4px", n.boxSizing = "border-box", n.display = "none", n.transition = "top 60ms ease-out, left 60ms ease-out, width 60ms ease-out, height 60ms ease-out", e;
}
function placeRing(e, n, t) {
  if (void 0 === n || !n.isConnected) return void (e.style.display = "none");
  const a = n.getBoundingClientRect(),
    r = themeIsLight() ? "17,17,17" : "245,245,245";
  e.style.display = "block", e.style.left = a.left - 2 + "px", e.style.top = a.top - 2 + "px", e.style.width = `${a.width + 4}px`, e.style.height = `${a.height + 4}px`, "pick" === t ? (e.style.border = `1.5px solid rgba(${r},0.9)`, e.style.background = `rgba(${r},0.06)`) : (e.style.border = `1px dashed rgba(${r},0.55)`, e.style.background = `rgba(${r},0.03)`);
}
function postToParent(e) {
  if ("undefined" != typeof window && window.parent !== window) try {
    window.parent.postMessage(e, "*");
  } catch {}
}
function installCanvasDesignPicker() {
  const e = readCanvasSourceAnchorsGlobal();
  if (void 0 === e || "undefined" == typeof window || "undefined" == typeof document) return;
  let n,
    t,
    a,
    r,
    i = !1;
  const s = () => {
      const {
        hover: e,
        pick: s
      } = (void 0 !== n && void 0 !== t || (n = createRing(), t = createRing(), document.body.append(n, t)), {
        hover: n,
        pick: t
      });
      placeRing(e, i ? a : void 0, "hover"), placeRing(s, r?.resolution.entries[r.depth]?.dom, "pick");
    },
    o = () => {
      const e = void 0 === r ? void 0 : selectionFrom(r.resolution, r.depth);
      postToParent({
        type: CANVAS_DESIGN_PICKED_MESSAGE_TYPE,
        selection: e ?? null
      }), s();
    },
    l = e => {
      const n = resolveCanvasSelection(e.target),
        t = n?.entries[0]?.dom;
      t !== a && (a = t, s());
    },
    c = e => {
      if (0 !== e.button) return;
      e.preventDefault(), e.stopPropagation();
      const n = resolveCanvasSelection(e.target);
      r = void 0 === n ? void 0 : {
        resolution: n,
        depth: 0
      }, o();
    },
    u = e => {
      "Escape" === e.key && void 0 !== r && (r = void 0, o());
    };
  window.addEventListener("message", e => {
    if (e.source !== window.parent) return;
    const n = parseCanvasDesignModeMessage(e.data);
    if (void 0 !== n) return void (e => {
      if (e !== i) {
        if (i = e, i) document.addEventListener("mousemove", l, !0), document.addEventListener("click", c, !0), document.addEventListener("keydown", u, !0), window.addEventListener("scroll", s, !0), window.addEventListener("resize", s), document.documentElement.style.cursor = "crosshair";else if (document.removeEventListener("mousemove", l, !0), document.removeEventListener("click", c, !0), document.removeEventListener("keydown", u, !0), window.removeEventListener("scroll", s, !0), window.removeEventListener("resize", s), document.documentElement.style.cursor = "", a = void 0, void 0 !== r) return r = void 0, void o();
        s();
      }
    })(n.enabled);
    if (isCanvasDesignClearMessage(e.data)) return void (void 0 !== r && (r = void 0, o()));
    const t = parseCanvasDesignSelectMessage(e.data);
    if (void 0 !== t && void 0 !== r) {
      const e = r.depth + t.depth;
      void 0 !== r.resolution.entries[e] && (r = {
        resolution: r.resolution,
        depth: e
      }, o());
    }
  }), postToParent({
    type: CANVAS_DESIGN_CAPABLE_MESSAGE_TYPE,
    sourceFile: e.sourceFile
  });
}
var CANVAS_PREVIEW_RESIZE_MESSAGE_TYPE = "cursor-canvas-preview-resize";
function getCanvasRuntimeGlobal() {
  return globalThis;
}
function getCursorCanvas() {
  return getCanvasRuntimeGlobal().__cursorCanvas;
}
function reportErrorToHost(e, n) {
  try {
    getCursorCanvas()?.reportError?.(e, n);
  } catch (e) {
    console.warn("[CursorCanvas] Failed to report error to host", {
      errorType: e instanceof Error ? e.name : typeof e
    });
  }
}
function isLightKind(e) {
  return "light" === e || "hc-light" === e;
}
function isCanvasPreviewMode() {
  if ("undefined" == typeof window || !window.location) return !1;
  try {
    return new URLSearchParams(window.location.search).has("preview");
  } catch {
    return !1;
  }
}
function applyBodyTheme(e, n) {
  const t = document.body.style;
  if (t.background = e.background, t.color = e.foreground, t.colorScheme = isLightKind(e.kind) ? "light" : "dark", t.fontFamily = e.fontFamily, t.fontSize = `${CANVAS_FRAME_BASE_FONT_SIZE_PX}px`, t.lineHeight = String(CANVAS_FRAME_BASE_LINE_HEIGHT), t.setProperty("--cursor-canvas-focus-ring-color", e.focusRing), n?.previewMode) t.padding = "0";else {
    const e = n?.narrowViewport ? CANVAS_BODY_PADDING_NARROW_PX : CANVAS_BODY_PADDING_VERTICAL_PX,
      a = n?.narrowViewport ? CANVAS_BODY_PADDING_NARROW_PX : CANVAS_BODY_PADDING_HORIZONTAL_PX;
    t.padding = "", t.paddingTop = `${e}px`, t.paddingBottom = `${e}px`, t.setProperty("padding-inline", `var(${CANVAS_FRAME_GUTTER_CSS_VAR}, ${a}px)`);
  }
  const a = isLightKind(e.kind) ? canvasShikiPaletteLight : canvasShikiPaletteDark;
  applyCanvasShikiVars(document.body, a, e.background);
}
function CanvasShell({
  children: e,
  previewMode: n,
  useBodyTheme: t
}) {
  const a = t(),
    r = useNarrowViewport();
  return import_react32.default.useLayoutEffect(() => {
    applyBodyTheme(a, {
      previewMode: n,
      narrowViewport: r
    });
  }, [a, n, r]), e;
}
function narrowViewportQuery() {
  if ("undefined" != typeof window && "function" == typeof window.matchMedia) return window.matchMedia(CANVAS_NARROW_VIEWPORT_MEDIA_QUERY);
}
function subscribeToNarrowViewport(e) {
  const n = narrowViewportQuery();
  return n?.addEventListener("change", e), () => n?.removeEventListener("change", e);
}
function useNarrowViewport() {
  return import_react32.default.useSyncExternalStore(subscribeToNarrowViewport, () => narrowViewportQuery()?.matches ?? !1);
}
function applyPreviewLayoutOverrides(e) {
  e.style.pointerEvents = "none", e.style.minHeight = "0", e.style.setProperty(CANVAS_VIEWPORT_HEIGHT_CSS_VAR, "100vh"), document.body.style.padding = "0", document.body.style.minHeight = "0", document.documentElement.style.minHeight = "0";
  const n = document.createElement("style");
  n.textContent = "#root > *:first-child{padding-inline:0!important;padding-block-start:0!important}", document.head.appendChild(n);
}
var PREVIEW_CONTENT_BOTTOM_PADDING_PX = CANVAS_BODY_PADDING_VERTICAL_PX;
function measureNaturalContentHeight(e) {
  const n = e.getBoundingClientRect();
  let t = n.top;
  const a = e => {
    if (!(e instanceof HTMLElement || e instanceof SVGElement)) return;
    const n = e.getBoundingClientRect();
    if (n.height <= 0 || n.width <= 0) return;
    if (e.children.length > 0) {
      for (let n = 0; n < e.children.length; n++) {
        const t = e.children.item(n);
        t && a(t);
      }
      return;
    }
    const r = e.tagName,
      i = "IMG" === r || "SVG" === r || "CANVAS" === r || "VIDEO" === r || "INPUT" === r || "BUTTON" === r,
      s = (e.textContent ?? "").trim().length > 0;
    (i || s) && n.bottom > t && (t = n.bottom);
  };
  return a(e), Math.ceil(Math.max(0, t - n.top));
}
function measureNaturalContentWidth(e) {
  const n = e.firstElementChild;
  if (!(n instanceof HTMLElement)) return 0;
  const t = n.getBoundingClientRect();
  return Math.ceil(Math.max(0, t.width));
}
function installPreviewResizeReporter(e) {
  if ("undefined" == typeof ResizeObserver || "undefined" == typeof window || !window.parent) return;
  let n = -1,
    t = -1;
  const a = () => {
    const a = measureNaturalContentHeight(e);
    if (a <= 0) return;
    const r = measureNaturalContentWidth(e);
    ((e, a) => {
      if (!(e <= 0 || e === n && a === t)) {
        n = e, t = a;
        try {
          const n = {
            type: CANVAS_PREVIEW_RESIZE_MESSAGE_TYPE,
            height: e,
            width: a
          };
          window.parent.postMessage(n, "*");
        } catch {}
      }
    })(a + PREVIEW_CONTENT_BOTTOM_PADDING_PX, r);
  };
  new ResizeObserver(() => {
    a();
  }).observe(e);
}
function errorMessageOf(e) {
  return e instanceof Error ? e.message : String(e);
}
function renderBootstrapError(e, n = "module") {
  const t = document.getElementById("root") ?? document.body;
  t && (t.innerHTML = canvasErrorPanelHtml(e)), reportErrorToHost(e, n);
}
var HostRuntimeErrorBoundary = class extends import_react32.default.Component {
    constructor() {
      super(...arguments), this.state = {
        errorMessage: null
      };
    }
    static getDerivedStateFromError(e) {
      return {
        errorMessage: errorMessageOf(e)
      };
    }
    componentDidCatch(e, n) {
      console.error("[CursorCanvas] Runtime error", e, n), reportErrorToHost(errorMessageOf(e), "render");
    }
    render() {
      const {
        errorMessage: e
      } = this.state;
      return null === e ? this.props.children : this.props.silent ? null : import_react32.default.createElement("div", {
        dangerouslySetInnerHTML: {
          __html: canvasErrorPanelHtml(e)
        }
      });
    }
  },
  REACT_ELEMENT_TYPE_KEY = "$$typeof";
function describeInvalidCanvasDefaultExport(e) {
  const n = "Default export a component: `export default function Canvas() { ... }`.";
  if (void 0 === e) return `The canvas module has no default export. ${n}`;
  if ("function" == typeof e) {
    const t = Object.prototype.toString.call(e);
    return "[object AsyncFunction]" === t || "[object AsyncGeneratorFunction]" === t ? "The canvas default export is an async function. React components cannot be async; load data in an effect and keep the component synchronous." : "[object GeneratorFunction]" === t ? `The canvas default export is a generator function, not a React component. ${n}` : void 0;
  }
  if ("object" == typeof e && null !== e && REACT_ELEMENT_TYPE_KEY in e) return "props" in e ? "The canvas default export is a JSX element, not a component. Wrap it in a function: `export default function Canvas() { return ...; }`." : void 0;
  return `The canvas default export is ${null === e ? "null" : Array.isArray(e) ? "an array" : "a " + typeof e}, not a React component. ${n}`;
}
async function mountCanvasWithKit(e, n) {
  const t = isCanvasPreviewMode(),
    a = getCanvasRuntimeGlobal();
  a.React = import_react32.default, Object.assign(a, import_react32.default), Object.assign(a, n.globals), installSourceAnchorRuntime();
  const r = document.getElementById("root");
  if (r instanceof HTMLElement) {
    t && applyPreviewLayoutOverrides(r);
    try {
      const a = (await import(e)).default,
        i = describeInvalidCanvasDefaultExport(a);
      if (void 0 !== i) throw new Error(i);
      (0, import_client.createRoot)(r).render(import_react32.default.createElement(HostRuntimeErrorBoundary, {
        silent: t
      }, import_react32.default.createElement(CanvasShell, {
        previewMode: t,
        useBodyTheme: n.useBodyTheme
      }, import_react32.default.createElement(a)))), t ? installPreviewResizeReporter(r) : installCanvasDesignPicker();
    } catch (e) {
      if (t) return void console.warn("[CursorCanvas] Preview render failed", {
        message: e instanceof Error ? e.message : String(e)
      });
      renderBootstrapError(e instanceof Error ? e.message : String(e));
    }
  } else t || renderBootstrapError("Canvas root element was not found.", "frame");
}
function useGrokBodyTheme() {
  const e = useGrokTheme();
  return import_react33.default.useMemo(() => ({
    kind: e.kind,
    background: e.bg.base,
    foreground: e.text.primary,
    focusRing: e.text.primary,
    fontFamily: e.font.family
  }), [e]);
}
async function mountCanvas(e) {
  await mountCanvasWithKit(e, {
    globals: grok_exports,
    useBodyTheme: useGrokBodyTheme
  });
}
export { mountCanvas };