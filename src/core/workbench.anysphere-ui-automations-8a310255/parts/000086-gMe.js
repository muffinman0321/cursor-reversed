function gMe(r) {
  if (!r) return {};
  const e = {};
  r & 1 && (e.fontStyle = "italic"), r & 2 && (e.fontWeight = "bold");
  const a = [];
  return r & 4 && a.push("underline"), r & 8 && a.push("line-through"), a.length > 0 && (e.textDecoration = a.join(" ")), e;
}
function xP(r) {
  return r.split(/\r\n|\r|\n/).map(e => [{
    content: e,
    col: 0
  }]);
}
var VB = Te({
  "code-token.ts"() {
    "use strict";

    i(gMe, "getFontStyle"), i(xP, "makeFallbackTokens");
  }
});
function Wyr(r) {
  if (!(r instanceof TypeError)) return null;
  const e = Vyr.exec(r.message)?.[1];
  return e !== void 0 && URL.canParse(e) ? e : null;
}
function Hyr(r, e) {
  let a = null,
    s = null,
    l = 0;
  return async () => {
    if (a !== null) return a.value;
    try {
      if (s === null) return a = {
        value: e(await r())
      }, a.value;
      const u = new URL(s);
      l += 1, u.searchParams.set("retry", String(l));
      const p = await import(u.href);
      return a = {
        value: e(p)
      }, a.value;
    } catch (u) {
      throw s = Wyr(u) ?? s, u;
    }
  };
}
var Vyr,
  VCi = Te({
    "retrying-import.ts"() {
      "use strict";

      Vyr = /dynamically imported module: (\S+)$/, i(Wyr, "failedModuleUrl"), i(Hyr, "retryingImport");
    }
  });
function Zyr(r, e) {
  const a = Hyr(r, m => ({
    module: m,
    component: {
      default: e(m)
    }
  }));
  let s = null;
  const l = i(async () => (s = await a(), s.module), "preload"),
    u = i(async () => {
      for (let m = 1;; m++) try {
        return await a();
      } catch (b) {
        if (m >= Yyr) throw b;
        await Kyr(Jyr * 2 ** (m - 1));
      }
    }, "loadForRender");
  return {
    Component: _fi(() => s === null ? u().then(m => (s = m, m.component)) : Xyr(s.component)),
    preload: l
  };
}
function Kyr(r) {
  return new Promise(e => {
    setTimeout(e, r);
  });
}
function Xyr(r) {
  return Object.assign(Promise.resolve(r), {
    then(e) {
      return Promise.resolve(e?.(r));
    }
  });
}
var Yyr,
  Jyr,
  ZCi = Te({
    "preloadable-lazy.ts"() {
      "use strict";

      VCi(), Yyr = 3, Jyr = 500, i(Zyr, "preloadableLazy"), i(Kyr, "waitBeforeRetry"), i(Xyr, "settled");
    }
  });
function QLt(r) {
  return !e2r.has(r);
}
var Qyr,
  e2r,
  KCi = Te({
    "cursor-outline-font-glyphs.ts"() {
      "use strict";

      Qyr = [], e2r = new Set(Qyr), i(QLt, "cursorIconHasOutlineFontGlyph");
    }
  });
function bMe() {
  return kfi(n2r);
}
var t2r,
  n2r,
  r2r = Te({
    "file-icon-variant-context.tsx"() {
      "use strict";

      t2r = "seti", n2r = vfi(t2r), i(bMe, "useFileIconVariant");
    }
  }),
  i2r,
  XCi = Te({
    "mixed-file-icon-styles.ts"() {
      "use strict";

      i2r = new Set(["book-open", "bowtie", "check-square", "clock", "cog", "crown", "currency-eth", "cursor-logo", "database", "elephant", "file-text", "file-type-babel", "file-type-bazel", "file-type-bevy", "file-type-bicep", "file-type-biomejs", "file-type-bower", "file-type-bun", "file-type-clojure", "file-type-crystal", "file-type-dart", "file-type-docker", "file-type-elixir", "file-type-eslint", "file-type-f-sharp", "file-type-firebase", "file-type-geckodriver", "file-type-git-meta", "file-type-godot", "file-type-grails", "file-type-groovy", "file-type-grunt", "file-type-haml", "file-type-handlebars", "file-type-ionic", "file-type-julia", "file-type-jupyter", "file-type-kotlin", "file-type-liquid", "file-type-maven", "file-type-npm", "file-type-ocaml", "file-type-odata", "file-type-perl", "file-type-platformio", "file-type-powershell", "file-type-prisma", "file-type-prolog", "file-type-puppet", "file-type-python", "file-type-rescript", "file-type-rollup", "file-type-rust", "file-type-scala", "file-type-slim", "file-type-sublime", "file-type-swift", "file-type-terraform", "file-type-vite", "file-type-vsc", "file-type-vue", "file-type-web-assembly", "file-type-webpack", "file-type-windows", "file-type-yarn", "gem", "image-square", "lightbulb", "lock-locked", "package-zipper", "pipe", "play-circle", "pug", "star", "table"]);
    }
  });
function a2r(r) {
  if (Object.hasOwn(wMe, r)) return r;
  if (r.endsWith(".")) return;
  const e = r.split(".");
  for (let a = 1; a < e.length; a++) {
    const s = e.slice(a).join(".");
    if (Object.hasOwn(wMe, s)) return s;
  }
}
function o2r(r) {
  const e = r.trim();
  if (e.length === 0) return yMe;
  const a = e.split(/[/\\]/),
    l = (a.pop() ?? e).toLowerCase();
  if (u2r.has(l)) return {
    icon: "cursor-logo",
    color: "iconSecondary"
  };
  if (a.some(m => m.toLowerCase() === ".vscode") && l2r.has(l)) return {
    icon: "file-type-vsc",
    color: "iconBluePrimary"
  };
  const u = d2r[l];
  if (u !== void 0) return u;
  if (l === ".env" || l.startsWith(".env.")) return {
    icon: "cog",
    color: "iconSecondary"
  };
  const p = a2r(l);
  return p === void 0 ? yMe : wMe[p] ?? yMe;
}
function eDt(r) {
  return i2r.has(r) ? "filled" : "outline";
}
function s2r(r) {
  return m2r.find(e => e.matches(r))?.mapping;
}
function tDt({
  filenameOrExt: r,
  preferred: e
}) {
  const a = r.replace(/^file:\/\//iu, "").replace(p2r, ""),
    s = s2r(a);
  if (s !== void 0 && QLt(s.icon)) return {
    variant: e === "seti" ? "cursor" : e,
    iconName: s.icon,
    style: e === "cursor-mixed" ? eDt(s.icon) : "outline",
    color: s.color
  };
  if (e === "seti") return {
    variant: "seti"
  };
  const l = o2r(r);
  return QLt(l.icon) ? {
    variant: e,
    iconName: l.icon,
    style: e === "cursor-mixed" ? eDt(l.icon) : "outline",
    color: l.color
  } : {
    variant: "seti"
  };
}
function c2r(r, e) {
  return tDt({
    filenameOrExt: r,
    preferred: e
  }).variant;
}