function wTe() {
  return Object.values(dr);
}
var ETe,
  dr,
  eE = g({
    "codicons.js"() {
      "use strict";

      p(), STe(), rst(), ETe = {
        dialogError: _("dialog-error", "error"),
        dialogWarning: _("dialog-warning", "warning"),
        dialogInfo: _("dialog-info", "info"),
        dialogClose: _("dialog-close", "close"),
        treeItemExpanded: _("tree-item-expanded", "chevron-down"),
        treeFilterOnTypeOn: _("tree-filter-on-type-on", "list-filter"),
        treeFilterOnTypeOff: _("tree-filter-on-type-off", "list-selection"),
        treeFilterClear: _("tree-filter-clear", "close"),
        treeItemLoading: _("tree-item-loading", "loading"),
        menuSelection: _("menu-selection", "check"),
        menuSubmenu: _("menu-submenu", "chevron-right"),
        menuBarMore: _("menubar-more", "more"),
        scrollbarButtonLeft: _("scrollbar-button-left", "triangle-left"),
        scrollbarButtonRight: _("scrollbar-button-right", "triangle-right"),
        scrollbarButtonUp: _("scrollbar-button-up", "triangle-up"),
        scrollbarButtonDown: _("scrollbar-button-down", "triangle-down"),
        toolBarMore: _("toolbar-more", "more"),
        quickInputBack: _("quick-input-back", "arrow-left"),
        dropDownButton: _("drop-down-button", 60084),
        symbolCustomColor: _("symbol-customcolor", 60252),
        exportIcon: _("export", 60332),
        workspaceUnspecified: _("workspace-unspecified", 60355),
        newLine: _("newline", 60394),
        gitFetch: _("git-fetch", 60445),
        lightbulbSparkleAutofix: _("lightbulb-sparkle-autofix", 60447),
        debugBreakpointPending: _("debug-breakpoint-pending", 60377),
        circles: _("circles", 62352)
      }, dr = {
        ...yTe,
        ...ETe
      };
    }
  }),
  t9,
  If,
  bTe = g({
    "themables.js"() {
      "use strict";

      p(), eE(), (e => {
        function t(n) {
          return n && typeof n == "object" && typeof n.id == "string";
        }
        e.isThemeColor = t;
      })(t9 || (t9 = {})), (e => {
        e.iconNameSegment = "[A-Za-z0-9]+", e.iconNameExpression = "[A-Za-z0-9-]+", e.iconModifierExpression = "~[A-Za-z]+", e.iconNameCharacter = "[A-Za-z0-9~-]";
        const t = new RegExp(`^(${e.iconNameExpression})(${e.iconModifierExpression})?$`);
        function n(f) {
          if (!f) return n(dr.error);
          const v = t.exec(f.id);
          if (!v) return n(dr.error);
          const [, T, S] = v,
            k = ["codicon", "codicon-" + T];
          return S && k.push("codicon-modifier-" + S.substring(1)), k;
        }
        e.asClassNameArray = n;
        function r(f) {
          if (!f) return r(dr.error);
          const v = t.exec(f.id);
          if (!v) return r(dr.error);
          const [, T, S] = v;
          let k = `codicon codicon-${T}`;
          return S && (k += ` codicon-modifier-${S.substring(1)}`), k;
        }
        e.asClassName = r;
        function s(f) {
          if (!f) return s(dr.error);
          const v = t.exec(f.id);
          if (!v) return s(dr.error);
          const [, T, S] = v;
          let k = `.codicon.codicon-${T}`;
          return S && (k += `.codicon-modifier-${S.substring(1)}`), k;
        }
        e.asCSSSelector = s;
        function i(f) {
          return f && typeof f == "object" && typeof f.id == "string" && (typeof f.color > "u" || t9.isThemeColor(f.color));
        }
        e.isThemeIcon = i;
        const a = new RegExp(`^\\$\\((${e.iconNameExpression}(?:${e.iconModifierExpression})?)\\)$`);
        function o(f) {
          const v = a.exec(f);
          if (!v) return;
          const [, T] = v;
          return {
            id: T
          };
        }
        e.fromString = o;
        function l(f) {
          return {
            id: f
          };
        }
        e.fromId = l;
        function d(f, v) {
          let T = f.id;
          const S = T.lastIndexOf("~");
          return S !== -1 && (T = T.substring(0, S)), v && (T = `${T}~${v}`), {
            id: T
          };
        }
        e.modify = d;
        function u(f) {
          const v = f.id.lastIndexOf("~");
          if (v !== -1) return f.id.substring(v + 1);
        }
        e.getModifier = u;
        function m(f, v) {
          return f.id === v.id && f.color?.id === v.color?.id;
        }
        e.isEqual = m;
      })(If || (If = {}));
    }
  });
async function sst(e, t, n) {
  let r = n && n.get("storage.serviceMachineId", -1) || null;
  if (r) return r;
  try {
    const i = (await t.readFile(e.serviceMachineIdResource)).value.toString();
    r = G0(i) ? i : null;
  } catch {
    r = null;
  }
  if (!r) {
    r = St();
    try {
      await t.writeFile(e.serviceMachineIdResource, ie.fromString(r));
    } catch {}
  }
  return n?.store("storage.serviceMachineId", r, -1, 1), r;
}
var ist = g({
  "serviceMachineId.js"() {
    "use strict";

    p(), at(), Bn();
  }
});
async function ast(e, t, n, r, s, i) {
  const a = {
    "X-Market-Client-Id": `VSCode ${RTe(e)}`,
    "User-Agent": `VSCode ${RTe(e)} (Code)`
  };
  if (r_e(e, t) && h2(n) === 3) {
    const o = await sst(t, r, s);
    a["X-Market-User-Id"] = o, a["VSCode-SessionId"] = i.machineId || o;
  }
  return a;
}
function RTe(e) {
  return e.vscodeVersion;
}
var ost = g({
  "marketplace.js"() {
    "use strict";

    p(), ist(), yf();
  }
});
import is from "electron";
import { release as CTe } from "os";