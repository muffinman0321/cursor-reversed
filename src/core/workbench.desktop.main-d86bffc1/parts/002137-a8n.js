function a8n(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function gEt(e) {
  return e.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}
function C4(e) {
  return gEt(e);
}
function Lep(e) {
  return `(function() {
	if (window.__cursorPlaceholderInjected) return;
	window.__cursorPlaceholderInjected = true;

	var style = document.createElement('style');
	style.textContent = \`
		* { margin: 0; padding: 0; box-sizing: border-box; }
		body {
			background: ${C4(e.background)};
			font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
			-webkit-font-smoothing: antialiased;
			user-select: none;
		}
		.browser-welcome-screen {
			position: absolute;
			inset: 0;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			background: ${C4(e.background)};
		}
		.browser-welcome-icon {
			color: ${C4(e.descriptionForeground)};
			opacity: 0.6;
			margin-bottom: 24px;
		}
		.browser-welcome-title {
			font-size: 14px;
			font-weight: 500;
			color: ${C4(e.foreground)};
			margin-bottom: 2px;
			max-width: 300px;
		}
		.browser-welcome-subtitle {
			font-size: 12px;
			color: ${C4(e.descriptionForeground)};
			max-width: 300px;
			text-align: center;
		}
	\`;
	document.head.appendChild(style);
	document.body.innerHTML = \`
		<div class="browser-welcome-screen">
			<div class="browser-welcome-icon">${v9o}</div>
			<div class="browser-welcome-title">Browser</div>
			<div class="browser-welcome-subtitle">Enter a URL above, or instruct the Agent to navigate and use the browser</div>
		</div>
	\`;
})()`;
}
function VG_(e, t) {
  switch (e) {
    case "dns":
      return {
        title: "This site can&#39;t be reached",
        subtitle: a8n(t),
        buttonLabel: "Restart Browser",
        buttonAction: "restart"
      };
    case "connection":
      return {
        title: "Connection Failed",
        subtitle: `Connection was refused. ${a8n(t)}`,
        buttonLabel: "Restart Browser",
        buttonAction: "restart"
      };
    case "network":
      return {
        title: "Connection Failed",
        subtitle: a8n(t),
        buttonLabel: "Restart Browser",
        buttonAction: "restart"
      };
    default:
      {
        const n = e;
        return {
          title: "Connection Failed",
          subtitle: a8n(t),
          buttonLabel: "Reload",
          buttonAction: "reload"
        };
      }
  }
}
function g9o(e, t) {
  const {
      title: n,
      subtitle: i,
      buttonLabel: r,
      buttonAction: s
    } = VG_(t.errorKind, t.errorMessage),
    o = t.errorDetails ? `
		<span class="browser-error-details-toggle-group">
			<span class="browser-error-details-separator">\xB7</span>
			<button class="browser-error-details-toggle">Show Details</button>
		</span>
	` : "",
    a = t.errorDetails ? `
		<div class="browser-error-details-box" style="display: none;">
			<div class="browser-error-details-content">
				<div class="browser-error-details-label">${a8n(t.errorDetails)}</div>
				<button class="browser-error-copy-button" title="Copy error details">
					<span class="copy-icon">${Nep}</span>
					<span class="check-icon" style="display:none">${Oep}</span>
				</button>
			</div>
		</div>
	` : "",
    c = gEt(n),
    l = gEt(i),
    u = gEt(o),
    h = gEt(a),
    p = gEt(r),
    g = gEt(s);
  return `(function() {
	if (window.__cursorPlaceholderInjected) return;
	window.__cursorPlaceholderInjected = true;

	var style = document.createElement('style');
	style.textContent = \`
		* { margin: 0; padding: 0; box-sizing: border-box; }
		body {
			background: ${C4(e.background)};
			font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
			-webkit-font-smoothing: antialiased;
		}
		.browser-error-overlay {
			width: 100%;
			height: 100vh;
			display: flex;
			align-items: flex-start;
			justify-content: center;
			padding-top: 120px;
			background: ${C4(e.background)};
		}
		.browser-error-content {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			text-align: left;
			gap: 8px;
			max-width: 520px;
			width: 90%;
		}
		.browser-error-icon {
			display: flex;
			align-items: center;
			justify-content: flex-start;
			color: ${C4(e.foreground)};
			opacity: 0.4;
			margin-bottom: 8px;
		}
		.browser-error-icon svg {
			width: 32px;
			height: 32px;
		}
		.browser-error-title {
			font-size: 16px;
			opacity: 0.8;
			color: ${C4(e.foreground)};
			margin: 0;
		}
		.browser-error-subtitle {
			font-size: 13px;
			line-height: 1.6;
			color: ${C4(e.textSecondary)};
			max-width: 480px;
			margin: 0;
			display: flex;
			flex-wrap: wrap;
			align-items: baseline;
			gap: 0 2px;
		}
		.browser-error-details-toggle-group {
			display: inline-flex;
			align-items: baseline;
			gap: 6px;
		}
		.browser-error-details-separator {
			color: ${C4(e.textSecondary)};
			opacity: 0.5;
		}
		.browser-error-details-toggle {
			padding: 0;
			background: transparent;
			border: none;
			color: ${C4(e.textSecondary)};
			font-size: 13px;
			cursor: pointer;
			font-family: inherit;
			transition: opacity 0.15s ease;
			outline: none;
		}
		.browser-error-details-toggle:focus-visible {
			outline: 1px solid ${C4(e.foreground)};
			outline-offset: -1px;
		}
		.browser-error-details-toggle:hover { opacity: 0.7; }
		.browser-error-details-box {
			width: 100%;
			max-width: 480px;
			background: color-mix(in srgb, ${C4(e.inputBackground)} 40%, transparent);
			border: 1px solid color-mix(in srgb, ${C4(e.strokeSecondary)} 40%, transparent);
			border-radius: 6px;
			padding: 6px 8px;
			font-family: monospace;
			margin-top: 4px;
			line-height: 1;
			user-select: text;
		}
		.browser-error-details-content {
			display: flex;
			align-items: center;
			gap: 8px;
		}
		.browser-error-details-label {
			flex: 1;
			min-width: 0;
			font-size: 11px;
			color: ${C4(e.textSecondary)};
			text-align: left;
			word-break: break-word;
		}
		.browser-error-copy-button {
			display: flex;
			align-items: center;
			justify-content: center;
			min-width: 24px;
			width: 24px;
			height: 24px;
			padding: 0;
			background: transparent;
			border: none;
			border-radius: 3px;
			color: ${C4(e.foreground)};
			opacity: 0.5;
			cursor: pointer;
			transition: opacity 0.15s ease, background-color 0.15s ease;
			flex-shrink: 0;
		}
		.browser-error-copy-button:hover {
			opacity: 1;
			background: ${C4(e.buttonHoverBackground)};
		}
		.browser-error-copy-button .copy-icon {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			width: 14px;
			height: 14px;
		}
		.browser-error-copy-button .check-icon {
			font-size: 12px;
			line-height: 1;
		}
		.browser-error-restart-button {
			padding: 4px 8px;
			background: transparent;
			color: ${C4(e.foreground)};
			border: 1px solid ${C4(e.strokeSecondary)};
			border-radius: 4px;
			cursor: pointer;
			font-size: 12px;
			font-family: inherit;
			margin-top: 4px;
		}
		.browser-error-restart-button:hover {
			background: ${C4(e.buttonHoverBackground)};
		}
	\`;
	document.head.appendChild(style);
	document.body.innerHTML = \`
		<div class="browser-error-overlay">
			<div class="browser-error-content">
				<div class="browser-error-icon">${v9o.replace(/"/g, "'")}</div>
				<div class="browser-error-title">${c}</div>
				<div class="browser-error-subtitle">${l}${u}</div>
				${h}
				<button class="browser-error-restart-button">${p}</button>
			</div>
		</div>
	\`;

	var detailsToggle = document.querySelector('.browser-error-details-toggle');
	if (detailsToggle) {
		detailsToggle.addEventListener('click', function() {
			var box = document.querySelector('.browser-error-details-box');
			var btn = this;
			if (!box) { return; }
			if (box.style.display === 'none') { box.style.display = 'block'; btn.textContent = 'Hide Details'; }
			else { box.style.display = 'none'; btn.textContent = 'Show Details'; }
		});
	}

	var copyBtn = document.querySelector('.browser-error-copy-button');
	if (copyBtn) {
		copyBtn.addEventListener('click', function() {
			if (window.cursorBrowser) { window.cursorBrowser.send('browser-error-action', {action: 'copy-details'}); }
			this.title = 'Copied!';
			this.querySelector('.copy-icon').style.display = 'none';
			this.querySelector('.check-icon').style.display = 'inline';
			var btn = this;
			setTimeout(function() {
				btn.querySelector('.copy-icon').style.display = 'inline';
				btn.querySelector('.check-icon').style.display = 'none';
				btn.title = 'Copy error details';
			}, 2000);
		});
	}

	var restartBtn = document.querySelector('.browser-error-restart-button');
	if (restartBtn) {
		restartBtn.addEventListener('click', function() {
			if (window.cursorBrowser) { window.cursorBrowser.send('browser-error-action', {action: '${g}'}); }
		});
	}
})()`;
}
function f9o() {
  const e = ua(),
    t = e.getComputedStyle(e.document.documentElement),
    n = (i, r) => t.getPropertyValue(i).trim() || r;
  return {
    background: n("--vscode-editor-background", "#1e1e1e"),
    foreground: n("--vscode-foreground", "#cccccc"),
    descriptionForeground: n("--vscode-descriptionForeground", "#8b8b8b"),
    textSecondary: n("--cursor-text-secondary", "#8b8b8b"),
    strokeSecondary: n("--cursor-stroke-secondary", "#3c3c3c"),
    inputBackground: n("--vscode-input-background", "#2d2d2d"),
    buttonHoverBackground: n("--vscode-button-secondaryHoverBackground", "#3c3c3c")
  };
}
var v9o,
  Nep,
  Oep,
  qG_ = W({
    "browserPlaceholderPages.js"() {
      "use strict";

      I(), Jt(), v9o = `<svg width="48" height="48" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
	<path d="M8 1C4.13 1 1 4.13 1 8s3.13 7 7 7 7-3.13 7-7-3.13-7-7-7zm5.94 6.5H11.5c-.08-1.68-.48-3.2-1.14-4.38A6.02 6.02 0 0 1 13.94 7.5zM8 14c-.82 0-2.07-1.87-2.24-5.5h4.48C10.07 12.13 8.82 14 8 14zm-2.24-6.5C5.93 3.87 7.18 2 8 2s2.07 1.87 2.24 5.5H5.76zM5.64 3.12C4.98 4.3 4.58 5.82 4.5 7.5H2.06A6.02 6.02 0 0 1 5.64 3.12zM2.06 8.5H4.5c.08 1.68.48 3.2 1.14 4.38A6.02 6.02 0 0 1 2.06 8.5zm8.3 4.38c.66-1.18 1.06-2.7 1.14-4.38h2.44a6.02 6.02 0 0 1-3.58 4.38z" fill="currentColor"/>
</svg>`, Nep = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M4 4l1-1h5.414L14 6.586V14l-1 1H5l-1-1V4zm9 3l-3-3H5v10h8V7zM3 1L2 2v10l1 1V2h6.414l-1-1H3z"/></svg>', Oep = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M14.431 3.323l-8.47 10-.79-.036-3.35-4.77.818-.574 2.978 4.24 8.051-9.506.763.646z"/></svg>';
    }
  });
function Dlr(e) {
  return Math.round(Math.pow(1.2, e) * 100);
}
function Plr(e) {
  return Math.log(e / 100) / Uep;
}
function Fep(e) {
  for (const t of Ort) if (t > e) return t;
  return b9o;
}
function Bep(e) {
  for (let t = Ort.length - 1; t >= 0; t--) if (Ort[t] < e) return Ort[t];
  return _9o;
}
var Ort,
  _9o,
  b9o,
  Uep,
  $ep = W({
    "browserZoomSteps.js"() {
      "use strict";

      I(), Ort = [25, 33, 50, 67, 75, 80, 90, 100, 110, 125, 150, 175, 200, 250, 300, 400, 500], _9o = Ort[0], b9o = Ort[Ort.length - 1], Uep = Math.log(1.2);
    }
  }),
  zG_ = W({
    "BrowserEditorContent.css"() {}
  });
function jEe(e) {
  return e.length <= y9o ? e : `${e.slice(0, y9o - 3)}...`;
}
function KG_(e) {
  const t = e.replace(/\s*·\s*GitHub$/, "").trim(),
    n = t.match(/^(.+?)\s+by\s+\S+\s+·\s+Pull Request/i);
  if (n) return n[1].trim();
  const i = t.match(/^(.+?)\s+·\s+Pull Request/i);
  return i ? i[1].trim() : null;
}
function YG_(e, t, n) {
  if (e.length === 1) return `GitHub: ${e[0]}`;
  if (e.length < 2) return null;
  const i = e[0],
    r = e[1];
  if (e.length < 4) return `${i}/${r}`;
  const s = e[2],
    o = e[3];
  switch (s) {
    case "pull":
      return XG_(i, r, o, t, n);
    case "issues":
      return `${i}/${r} #${o}`;
    case "blob":
    case "tree":
      {
        const a = e[e.length - 1];
        return `${r}/${a}`;
      }
    case "actions":
      return `${i}/${r} Actions`;
    case "commit":
      return `${i}/${r}@${o.slice(0, 7)}`;
    case "releases":
      return e.length >= 5 && e[4] ? `${r} ${e[4]}` : `${r} Releases`;
    default:
      return `${i}/${r}`;
  }
}
function XG_(e, t, n, i, r) {
  const s = `PR #${n}`,
    o = `${e}/${t} ${s}`,
    a = KG_(i);
  switch (r) {
    case "short":
      return a ? `${s}: ${a}` : s;
    case "full":
      return a ? `${o}: ${a}` : o;
    case "short-when-titled":
      return a ? `${s}: ${a}` : o;
  }
}
function Llr(e, t, n) {
  const i = `${n}\0${e}\0${t}`,
    r = S9o.get(i);
  if (r !== void 0) return r;
  const s = ZG_(e, t, n);
  return S9o.set(i, s), s;
}
function ZG_(e, t, n) {
  if (!e) return t || "Bookmark";
  const i = URL.parse(e);
  if (i === null) return jEe(t || e);
  const r = i.hostname.toLowerCase(),
    s = i.pathname,
    o = s.split("/").filter(Boolean),
    a = r.replace(/^www\./, "");
  if (a === "github.com") {
    const u = YG_(o, t, n);
    if (u) return jEe(u);
  }
  if (a === "stackoverflow.com" && o.length >= 3 && o[0] === "questions") {
    const u = o[2].replace(/-/g, " ");
    return jEe(`SO: ${u}`);
  }
  if (a === "youtube.com" || r === "youtu.be") {
    if (t && t !== "YouTube") {
      const u = t.replace(/\s*-\s*YouTube$/, "").trim();
      if (u) return jEe(u);
    }
    return "YouTube";
  }
  if (a === "npmjs.com" && o.length >= 2 && o[0] === "package") {
    const u = o.slice(1).join("/");
    return jEe(`npm: ${u}`);
  }
  if (a === "google.com" && s.startsWith("/search")) {
    const u = i.searchParams.get("q");
    if (u) return jEe(`Google: ${u}`);
  }
  if (r === "developer.mozilla.org") {
    const u = o[o.length - 1];
    if (u) return jEe(`MDN: ${u}`);
  }
  if ((r.includes("docs.") || s.includes("/docs/") || s.includes("/documentation/")) && t) {
    const u = t.replace(/\s*[|-]\s*.*$/, "").trim();
    if (u.length > 0) return jEe(u);
  }
  if (t) {
    const u = a.split(".")[0];
    if (!(t.toLowerCase().trimEnd() === u)) {
      const g = t.replace(/\s*[|-]\s*[^|-]*$/, "").trim();
      if (g.length > 3) return jEe(g);
    }
  }
  if (o.length > 0) {
    const u = o.find(h => h.length > 2 && !/^\d+$/.test(h) && h !== "index.html");
    if (u) {
      const h = u.replace(/[-_]/g, " ").replace(/\.[^.]+$/, "");
      return jEe(`${a}: ${h}`);
    }
  }
  const l = i.port ? `:${i.port}` : "";
  return jEe(a + l);
}
var y9o,
  S9o,
  QG_ = W({
    "browserBookmarkNaming.js"() {
      "use strict";

      I(), y9o = 50, S9o = new Map();
    }
  });
import { useCallback as kae, useState as JG_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as GR, jsxs as Tpe, Fragment as k9o } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ej_({
  onZoomIn: e,
  onZoomOut: t,
  onZoomReset: n,
  zoomPercent: i
}) {
  const r = kae(p => {
      p.stopPropagation();
    }, []),
    s = kae(p => {
      p.stopPropagation(), t();
    }, [t]),
    o = kae(p => {
      p.stopPropagation(), e();
    }, [e]),
    a = kae(p => {
      p.stopPropagation(), n();
    }, [n]),
    c = kae(p => {
      p.preventDefault();
    }, []),
    l = i <= Hep,
    u = i >= Wep,
    h = i === 100;
  return GR(Pi.Item, {
    closeOnSelect: !1,
    disabled: !0,
    onSelect: c,
    trailing: Tpe("div", {
      onMouseDown: r,
      style: Gep,
      children: [GR("button", {
        "aria-label": "Zoom out",
        disabled: l,
        onClick: s,
        style: {
          ...(l ? Nlr : c8n),
          borderRadius: "3px 0 0 3px"
        },
        type: "button",
        children: "\u2212"
      }), Tpe("span", {
        style: jep,
        children: [i, "%"]
      }), GR("button", {
        "aria-label": "Zoom in",
        disabled: u,
        onClick: o,
        style: {
          ...(u ? Nlr : c8n),
          borderRadius: "0 3px 3px 0"
        },
        type: "button",
        children: "+"
      }), GR("button", {
        "aria-label": "Reset zoom",
        disabled: h,
        onClick: a,
        style: {
          ...(h ? Nlr : c8n),
          marginLeft: "2px",
          border: "none",
          borderRadius: "3px"
        },
        title: "Reset zoom to 100%",
        type: "button",
        children: GR("i", {
          className: "codicon codicon-history",
          style: Vep
        })
      })]
    }),
    children: GR("span", {
      style: {
        color: "var(--vscode-foreground)"
      },
      children: "Zoom"
    })
  });
}
function tj_({
  url: e,
  isDev: t,
  triggerClassName: n,
  triggerSize: i,
  zoomPercent: r,
  onZoomIn: s,
  onZoomOut: o,
  onZoomReset: a,
  onTakeScreenshot: c,
  onCaptureAreaScreenshot: l,
  onHardReload: u,
  onCopyUrl: h,
  onClearHistory: p,
  onClearCookies: g,
  onClearCache: f,
  onClearCertificates: v,
  onAfterClear: b,
  isBookmarkBarVisible: y,
  onBookmarkBarVisibleChange: w,
  onOpen: E,
  menuMinWidth: x,
  menuMaxWidth: A
}) {
  const [M, D] = JG_(null),
    L = kae(async Q => {
      switch (Q) {
        case "history":
          await p();
          break;
        case "cookies":
          await g();
          break;
        case "cache":
          await f();
          break;
        case "certificates":
          await v();
          break;
        default:
          {
            const te = Q;
          }
      }
    }, [p, g, f, v]),
    O = kae(async () => {
      M && (await L(M), b?.()), D(null);
    }, [M, L, b]),
    F = kae(() => {
      D(null);
    }, []),
    H = kae(Q => {
      Q || F();
    }, [F]),
    B = kae(Q => {
      Q && E?.();
    }, [E]),
    G = kae(() => {
      D("history");
    }, []),
    j = kae(() => {
      D("cookies");
    }, []),
    q = kae(() => {
      D("cache");
    }, []),
    z = kae(() => {
      D("certificates");
    }, []),
    Y = M !== null,
    Z = M ? qep[M] : null,
    X = c || l,
    K = r !== void 0 && s && o && a;
  return Tpe(k9o, {
    children: [Tpe(Pi, {
      onOpenChange: B,
      children: [GR(Pi.Trigger, {
        children: n ? GR("button", {
          className: n,
          title: "Browser Menu",
          type: "button",
          children: GR("i", {
            className: "codicon codicon-ellipsis"
          })
        }) : GR(rp, {
          "aria-label": "More options",
          icon: "ellipsis",
          iconSize: (i ?? "sm") === "md" ? "base" : void 0,
          size: i ?? "sm",
          variant: (i ?? "sm") === "sm" ? "text" : "ghost"
        })
      }), Tpe(Pi.Content, {
        "aria-label": "Browser options",
        maxWidth: A,
        minWidth: x,
        children: [X ? Tpe(k9o, {
          children: [c && GR(Pi.Item, {
            disabled: !e,
            onSelect: c,
            children: "Take Screenshot"
          }), l && GR(Pi.Item, {
            disabled: !e,
            onSelect: l,
            children: "Capture Area Screenshot"
          }), Tpe(Pi.Section, {
            children: [GR(Pi.Item, {
              onSelect: u,
              children: "Hard Reload"
            }), GR(Pi.Item, {
              disabled: !e,
              onSelect: h,
              children: "Copy Current URL"
            })]
          })]
        }) : Tpe(k9o, {
          children: [GR(Pi.Item, {
            onSelect: u,
            children: "Hard Reload"
          }), GR(Pi.Item, {
            disabled: !e,
            onSelect: h,
            children: "Copy Current URL"
          })]
        }), K && GR(Pi.Section, {
          children: GR(ej_, {
            onZoomIn: s,
            onZoomOut: o,
            onZoomReset: a,
            zoomPercent: r
          })
        }), y !== void 0 && w && GR(Pi.Section, {
          children: GR(Pi.SwitchItem, {
            checked: y,
            onChange: w,
            children: "Show Bookmark Bar"
          })
        }), Tpe(Pi.Section, {
          children: [GR(Pi.Item, {
            onSelect: G,
            children: "Clear Browsing History"
          }), GR(Pi.Item, {
            onSelect: j,
            children: "Clear Cookies"
          }), GR(Pi.Item, {
            onSelect: q,
            children: "Clear Cache"
          })]
        }), t && GR(Pi.Section, {
          children: GR(Pi.Item, {
            onSelect: z,
            children: "Clear Accepted Certificates"
          })
        })]
      })]
    }), Tpe(Ql, {
      onOpenChange: H,
      open: Y,
      size: "sm",
      children: [Tpe(Ql.Header, {
        children: [Tpe("div", {
          children: [GR(Ql.Title, {
            children: Z?.title
          }), GR(Ql.Description, {
            children: Z?.description
          })]
        }), GR(Ql.Close, {})]
      }), Tpe(Ql.Footer, {
        children: [GR(Sr, {
          onClick: F,
          variant: "text",
          children: "Cancel"
        }), GR(Sr, {
          onClick: O,
          variant: "primary",
          children: "Clear"
        })]
      })]
    })]
  });
}
var Hep,
  Wep,
  c8n,
  Nlr,
  Gep,
  jep,
  Vep,
  qep,
  nj_ = W({
    "BrowserMoreMenu.react.js"() {
      "use strict";

      I(), mi(), Hep = 25, Wep = 500, c8n = {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "20px",
        height: "20px",
        padding: 0,
        background: "transparent",
        border: "1px solid var(--vscode-panel-border)",
        color: "var(--vscode-foreground)",
        cursor: "pointer",
        opacity: .7,
        fontSize: "12px",
        lineHeight: 1
      }, Nlr = {
        ...c8n,
        cursor: "not-allowed",
        opacity: .3
      }, Gep = {
        display: "flex",
        alignItems: "center",
        gap: "1px",
        color: "var(--vscode-foreground)"
      }, jep = {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: "36px",
        height: "20px",
        padding: "0 2px",
        fontSize: "10px",
        color: "var(--vscode-foreground)",
        borderTop: "1px solid var(--vscode-panel-border)",
        borderBottom: "1px solid var(--vscode-panel-border)",
        userSelect: "none"
      }, Vep = {
        fontSize: "12px"
      }, qep = {
        history: {
          title: "Clear Browsing History",
          description: "This will remove all browsing history entries."
        },
        cookies: {
          title: "Clear Cookies",
          description: "This will remove all cookies. You may be signed out of websites."
        },
        cache: {
          title: "Clear Cache",
          description: "This will clear the browser cache."
        },
        certificates: {
          title: "Clear Accepted Certificates",
          description: "This will remove all manually accepted certificates."
        }
      };
    }
  });
function zep(e) {
  for (const t of e) t.dispose();
}
function ij_(e, t, n, i = {}) {
  if (zXi) {
    const o = e();
    let a = [];
    if (o && o.length) for (let c = 0, l = o.length; c < l; c++) a.push(n(() => o[c], () => c));else i.fallback && (a = [i.fallback()]);
    return () => a;
  }
  const r = new Map();
  return Rn(() => zep(r.values())), () => {
    const o = e() || [];
    return o[kue], yr(() => {
      if (!o.length) return zep(r.values()), r.clear(), i.fallback ? [kD(h => (r.set(Olr, {
        dispose: h
      }), i.fallback()))] : [];
      const a = new Array(o.length),
        c = r.get(Olr);
      if (!r.size || c) {
        c?.dispose(), r.delete(Olr);
        for (let u = 0; u < o.length; u++) {
          const h = o[u],
            p = t(h, u);
          s(a, h, u, p);
        }
        return a;
      }
      const l = new Set(r.keys());
      for (let u = 0; u < o.length; u++) {
        const h = o[u],
          p = t(h, u);
        l.delete(p);
        const g = r.get(p);
        g ? (a[u] = g.mapped, g.setIndex?.(u), g.setItem(() => h)) : s(a, h, u, p);
      }
      for (const u of l) r.get(u)?.dispose(), r.delete(u);
      return a;
    });
  };
  function s(o, a, c, l) {
    kD(u => {
      const [h, p] = $t(a),
        g = {
          setItem: p,
          dispose: u
        };
      if (n.length > 1) {
        const [f, v] = $t(c);
        g.setIndex = v, g.mapped = n(h, f);
      } else g.mapped = n(h);
      r.set(l, g), o[c] = g.mapped;
    });
  }
}
function w9o(e) {
  const {
    by: t
  } = e;
  return He(ij_(() => e.each, typeof t == "function" ? t : n => n[t], e.children, "fallback" in e ? {
    fallback: () => e.fallback
  } : void 0));
}
var Olr,
  Kep = W({
    "keyed.js"() {
      "use strict";

      I(), ti(), Ve(), Olr = Symbol("fallback");
    }
  });
function Yep(e) {
  return e.startsWith("localhost") || e.startsWith("127.0.0.1");
}
function Xep(e) {
  const t = e.trim();
  if (!t) return !1;
  const n = URL.parse(t);
  return n !== null && Qep.has(n.protocol);
}
function Zep(e) {
  const t = e.trim();
  if (!t) return !1;
  if (Xep(t) || Yep(t)) return !0;
  const n = !t.includes(" "),
    i = t.includes("."),
    r = !t.includes("@");
  return n && i && r;
}
function rj_(e) {
  return Zep(e);
}
function sj_(e) {
  const t = e.trim();
  return t ? Xep(t) ? t : Yep(t) ? `http://${t}` : Zep(t) ? `https://${t}` : `https://www.google.com/search?q=${encodeURIComponent(t)}` : "";
}
var Qep,
  Jep = W({
    "browserNavigation.js"() {
      "use strict";

      I(), Qep = new Set(["http:", "https:", "file:", "about:"]);
    }
  });
function etp(e, t) {
  const n = t.trim();
  if (!n || n.length === 0) return [{
    text: e,
    isMatch: !1
  }];
  const i = e.toLowerCase(),
    r = n.toLowerCase(),
    s = [];
  let o = 0,
    a = i.indexOf(r);
  for (; a !== -1;) a > o && s.push({
    text: e.slice(o, a),
    isMatch: !1
  }), s.push({
    text: e.slice(a, a + n.length),
    isMatch: !0
  }), o = a + n.length, a = i.indexOf(r, o);
  return o < e.length && s.push({
    text: e.slice(o),
    isMatch: !1
  }), s.length > 0 ? s : [{
    text: e,
    isMatch: !1
  }];
}
function oj_(e) {
  let t;
  const n = () => {
    const o = e.selectedIndex();
    return o >= 0 ? o : e.hoveredIndex();
  };
  sn(() => {
    const o = e.selectedIndex();
    if (o >= 0 && t) {
      const a = t.querySelector(`[data-index="${o}"]`);
      a && a.scrollIntoView({
        block: "nearest"
      });
    }
  });
  const i = (o, a) => {
      a.preventDefault(), a.stopPropagation(), e.onSelect(o);
    },
    r = (o, a) => {
      a.preventDefault(), a.stopPropagation(), e.onDeleteHistoryEntry(o);
    },
    s = o => o.type === "search" ? (() => {
      var a = l8n();
      return Dn(() => Ki(a, `omnibox-item-icon-codicon ${Ft.asClassName(Oe.search)}`)), a;
    })() : o.favicon ? (() => {
      var a = ttp();
      return a.addEventListener("error", c => {
        const l = c.currentTarget;
        l.style.display = "none";
        const u = l.nextElementSibling;
        u && (u.style.display = "flex");
      }), Dn(() => Bs(a, "src", o.favicon)), a;
    })() : (() => {
      var a = l8n();
      return Dn(() => Ki(a, `omnibox-item-icon-codicon ${Ft.asClassName(Oe.globe)}`)), a;
    })();
  return _e(Dt, {
    get when() {
      return Wr(() => !!e.isVisible())() && e.suggestions().length > 0;
    },
    get children() {
      var o = ntp();
      o.addEventListener("mousedown", c => c.preventDefault());
      var a = t;
      return typeof a == "function" ? ou(a, o) : t = o, Fe(o, _e(w9o, {
        get each() {
          return e.suggestions();
        },
        by: c => c.type === "search" ? "search" : `url:${c.url}`,
        children: (c, l) => (() => {
          var u = otp(),
            h = u.firstChild,
            p = h.nextSibling,
            g = p.firstChild,
            f = p.nextSibling;
          return u.addEventListener("mouseenter", () => e.onHover(l())), u.addEventListener("click", v => i(c(), v)), Fe(h, () => s(c()), null), Fe(h, _e(Dt, {
            get when() {
              return Wr(() => c().type !== "search")() && c().favicon;
            },
            get children() {
              var v = l8n();
              return v.style.setProperty("display", "none"), Dn(() => Ki(v, `omnibox-item-icon-codicon omnibox-item-icon-fallback ${Ft.asClassName(Oe.globe)}`)), v;
            }
          }), null), Fe(g, _e(Dt, {
            get when() {
              return c().type === "search";
            },
            get children() {
              return itp();
            }
          }), null), Fe(g, _e(Nm, {
            get each() {
              return etp(c().title || c().url, e.query());
            },
            children: v => (() => {
              var b = C9o();
              return Fe(b, () => v.text), Dn(() => Ki(b, v.isMatch ? "omnibox-match-highlight" : "")), b;
            })()
          }), null), Fe(p, _e(Dt, {
            get when() {
              return Wr(() => !!(c().type !== "search" && c().title))() && c().title !== c().url;
            },
            get children() {
              var v = rtp();
              return Fe(v, _e(Nm, {
                get each() {
                  return etp(c().url, e.query());
                },
                children: b => (() => {
                  var y = C9o();
                  return Fe(y, () => b.text), Dn(() => Ki(y, b.isMatch ? "omnibox-match-highlight" : "")), y;
                })()
              })), v;
            }
          }), null), Fe(f, _e(Dt, {
            get when() {
              return c().isBookmarked;
            },
            get children() {
              var v = l8n();
              return Dn(() => Ki(v, `omnibox-bookmark-indicator ${Ft.asClassName(Oe.starFull)}`)), v;
            }
          }), null), Fe(f, _e(Dt, {
            get when() {
              return Wr(() => c().type === "history")() && !c().isBookmarked;
            },
            get children() {
              var v = stp(),
                b = v.firstChild;
              return v.addEventListener("click", y => r(c().url, y)), Dn(() => Ki(b, Ft.asClassName(Oe.close))), v;
            }
          }), null), Dn(v => {
            var b = `omnibox-suggestion-item ${n() === l() ? "selected" : ""}`,
              y = l();
            return b !== v.e && Ki(u, v.e = b), y !== v.t && Bs(u, "data-index", v.t = y), v;
          }, {
            e: void 0,
            t: void 0
          }), u;
        })()
      })), o;
    }
  });
}
function Flr(e, t) {
  const n = e.toLowerCase(),
    i = t.toLowerCase();
  if (!n.includes(i)) return 0;
  const r = n.indexOf(i);
  if (r === 0) return 100;
  const s = n[r - 1];
  return s === " " || s === "/" || s === "." || s === "-" || s === "_" ? 80 : 50;
}
function aj_(e, t, n) {
  const i = [],
    r = new Set(),
    s = e.toLowerCase(),
    o = new Set(n.map(l => l.url)),
    a = n.filter(l => {
      const u = l.url.toLowerCase().includes(s),
        h = (l.title || "").toLowerCase().includes(s),
        p = (l.customName || "").toLowerCase().includes(s);
      return u || h || p;
    }).map(l => {
      const u = l.customName || l.title || l.url,
        h = Flr(u, e),
        p = Flr(l.url, e);
      return {
        bookmark: l,
        score: Math.max(h, p)
      };
    }).sort((l, u) => u.score - l.score);
  for (const {
    bookmark: l
  } of a) r.has(l.url) || (r.add(l.url), i.push({
    type: "bookmark",
    url: l.url,
    title: l.customName || l.title || l.url,
    favicon: l.favicon,
    isBookmarked: !0
  }));
  const c = t.filter(l => {
    const u = l.url.toLowerCase().includes(s),
      h = (l.title || "").toLowerCase().includes(s);
    return u || h;
  }).map(l => {
    const u = l.title || l.url,
      h = Flr(u, e),
      p = Flr(l.url, e),
      g = Math.max(h, p),
      f = l.visitCount * (1 / (Date.now() - l.lastVisited + 1));
    return {
      entry: l,
      score: g + f * 10
    };
  }).sort((l, u) => u.score - l.score);
  for (const {
    entry: l
  } of c) r.has(l.url) || (r.add(l.url), i.push({
    type: "history",
    url: l.url,
    title: l.title || l.url,
    favicon: l.favicon,
    isBookmarked: o.has(l.url)
  }));
  if (!rj_(e)) {
    const l = `https://www.google.com/search?q=${encodeURIComponent(e)}`;
    !r.has(l) && !r.has(e) && (r.add(e), i.push({
      type: "search",
      url: l,
      title: e
    }));
  }
  return i.slice(0, 10);
}
var l8n,
  ttp,
  ntp,
  itp,
  rtp,
  stp,
  otp,
  C9o,
  cj_ = W({
    "OmniboxDropdown.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Kep(), Si(), Ar(), Jep(), l8n = Et("<i>"), ttp = Et("<img alt class=omnibox-item-favicon>"), ntp = Et("<div class=omnibox-dropdown>"), itp = Et("<span class=omnibox-search-prefix>Search Google for "), rtp = Et("<div class=omnibox-item-url>"), stp = Et('<button class=omnibox-delete-button title="Remove from history"><i>'), otp = Et("<div><div class=omnibox-item-icon></div><div class=omnibox-item-content><div class=omnibox-item-title></div></div><div class=omnibox-item-actions>"), C9o = Et("<span>");
    }
  });
function lj_(e) {
  return !(!!e.url && e.url !== "about:blank") || e.loadError || e.certificateError ? !1 : e.isLoading === !1 ? !0 : void 0;
}
var uj_ = W({
  "browserPageBackdrop.js"() {
    "use strict";

    I();
  }
});
function atp(e) {
  if (!e) return {
    protocol: "",
    domain: "",
    port: "",
    path: ""
  };
  try {
    const t = new URL(e),
      n = t.protocol + "//",
      i = t.hostname,
      r = t.port ? `:${t.port}` : "",
      s = t.pathname + t.search + t.hash;
    return {
      protocol: n,
      domain: i,
      port: r,
      path: s === "/" ? "" : s
    };
  } catch {
    return {
      protocol: "",
      domain: e,
      port: "",
      path: ""
    };
  }
}