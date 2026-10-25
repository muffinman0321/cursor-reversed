function vMi(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function dXt(t) {
  return t.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}
function BG(t) {
  return dXt(t);
}
function NKf(t) {
  return `(function() {
	if (window.__cursorPlaceholderInjected) return;
	window.__cursorPlaceholderInjected = true;

	var style = document.createElement('style');
	style.textContent = \`
		* { margin: 0; padding: 0; box-sizing: border-box; }
		body {
			background: ${BG(t.background)};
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
			background: ${BG(t.background)};
		}
		.browser-welcome-icon {
			color: ${BG(t.descriptionForeground)};
			opacity: 0.6;
			margin-bottom: 24px;
		}
		.browser-welcome-title {
			font-size: 14px;
			font-weight: 500;
			color: ${BG(t.foreground)};
			margin-bottom: 2px;
			max-width: 300px;
		}
		.browser-welcome-subtitle {
			font-size: 12px;
			color: ${BG(t.descriptionForeground)};
			max-width: 300px;
			text-align: center;
		}
	\`;
	document.head.appendChild(style);
	document.body.innerHTML = \`
		<div class="browser-welcome-screen">
			<div class="browser-welcome-icon">${YTl}</div>
			<div class="browser-welcome-title">Browser</div>
			<div class="browser-welcome-subtitle">Enter a URL above, or instruct the Agent to navigate and use the browser</div>
		</div>
	\`;
})()`;
}
function Z10(t, e) {
  switch (t) {
    case "dns":
      return {
        title: "This site can&#39;t be reached",
        subtitle: vMi(e),
        buttonLabel: "Restart Browser",
        buttonAction: "restart"
      };
    case "connection":
      return {
        title: "Connection Failed",
        subtitle: `Connection was refused. ${vMi(e)}`,
        buttonLabel: "Restart Browser",
        buttonAction: "restart"
      };
    case "network":
      return {
        title: "Connection Failed",
        subtitle: vMi(e),
        buttonLabel: "Restart Browser",
        buttonAction: "restart"
      };
    default:
      {
        const n = t;
        return {
          title: "Connection Failed",
          subtitle: vMi(e),
          buttonLabel: "Reload",
          buttonAction: "reload"
        };
      }
  }
}
function VTl(t, e) {
  const {
      title: n,
      subtitle: i,
      buttonLabel: r,
      buttonAction: s
    } = Z10(e.errorKind, e.errorMessage),
    o = e.errorDetails ? `
		<span class="browser-error-details-toggle-group">
			<span class="browser-error-details-separator">\xB7</span>
			<button class="browser-error-details-toggle">Show Details</button>
		</span>
	` : "",
    a = e.errorDetails ? `
		<div class="browser-error-details-box" style="display: none;">
			<div class="browser-error-details-content">
				<div class="browser-error-details-label">${vMi(e.errorDetails)}</div>
				<button class="browser-error-copy-button" title="Copy error details">
					<span class="copy-icon">${LKf}</span>
					<span class="check-icon" style="display:none">${OKf}</span>
				</button>
			</div>
		</div>
	` : "",
    l = dXt(n),
    c = dXt(i),
    u = dXt(o),
    d = dXt(a),
    h = dXt(r),
    p = dXt(s);
  return `(function() {
	if (window.__cursorPlaceholderInjected) return;
	window.__cursorPlaceholderInjected = true;

	var style = document.createElement('style');
	style.textContent = \`
		* { margin: 0; padding: 0; box-sizing: border-box; }
		body {
			background: ${BG(t.background)};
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
			background: ${BG(t.background)};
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
			color: ${BG(t.foreground)};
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
			color: ${BG(t.foreground)};
			margin: 0;
		}
		.browser-error-subtitle {
			font-size: 13px;
			line-height: 1.6;
			color: ${BG(t.textSecondary)};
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
			color: ${BG(t.textSecondary)};
			opacity: 0.5;
		}
		.browser-error-details-toggle {
			padding: 0;
			background: transparent;
			border: none;
			color: ${BG(t.textSecondary)};
			font-size: 13px;
			cursor: pointer;
			font-family: inherit;
			transition: opacity 0.15s ease;
			outline: none;
		}
		.browser-error-details-toggle:focus-visible {
			outline: 1px solid ${BG(t.foreground)};
			outline-offset: -1px;
		}
		.browser-error-details-toggle:hover { opacity: 0.7; }
		.browser-error-details-box {
			width: 100%;
			max-width: 480px;
			background: color-mix(in srgb, ${BG(t.inputBackground)} 40%, transparent);
			border: 1px solid color-mix(in srgb, ${BG(t.strokeSecondary)} 40%, transparent);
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
			color: ${BG(t.textSecondary)};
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
			color: ${BG(t.foreground)};
			opacity: 0.5;
			cursor: pointer;
			transition: opacity 0.15s ease, background-color 0.15s ease;
			flex-shrink: 0;
		}
		.browser-error-copy-button:hover {
			opacity: 1;
			background: ${BG(t.buttonHoverBackground)};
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
			color: ${BG(t.foreground)};
			border: 1px solid ${BG(t.strokeSecondary)};
			border-radius: 4px;
			cursor: pointer;
			font-size: 12px;
			font-family: inherit;
			margin-top: 4px;
		}
		.browser-error-restart-button:hover {
			background: ${BG(t.buttonHoverBackground)};
		}
	\`;
	document.head.appendChild(style);
	document.body.innerHTML = \`
		<div class="browser-error-overlay">
			<div class="browser-error-content">
				<div class="browser-error-icon">${YTl.replace(/"/g, "'")}</div>
				<div class="browser-error-title">${l}</div>
				<div class="browser-error-subtitle">${c}${u}</div>
				${d}
				<button class="browser-error-restart-button">${h}</button>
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
			if (window.cursorBrowser) { window.cursorBrowser.send('browser-error-action', {action: '${p}'}); }
		});
	}
})()`;
}
function KTl() {
  const t = al(),
    e = t.getComputedStyle(t.document.documentElement),
    n = (i, r) => e.getPropertyValue(i).trim() || r;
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
var YTl,
  LKf,
  OKf,
  J10 = L({
    "browserPlaceholderPages.js"() {
      "use strict";

      E(), qn(), YTl = `<svg width="48" height="48" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
	<path d="M8 1C4.13 1 1 4.13 1 8s3.13 7 7 7 7-3.13 7-7-3.13-7-7-7zm5.94 6.5H11.5c-.08-1.68-.48-3.2-1.14-4.38A6.02 6.02 0 0 1 13.94 7.5zM8 14c-.82 0-2.07-1.87-2.24-5.5h4.48C10.07 12.13 8.82 14 8 14zm-2.24-6.5C5.93 3.87 7.18 2 8 2s2.07 1.87 2.24 5.5H5.76zM5.64 3.12C4.98 4.3 4.58 5.82 4.5 7.5H2.06A6.02 6.02 0 0 1 5.64 3.12zM2.06 8.5H4.5c.08 1.68.48 3.2 1.14 4.38A6.02 6.02 0 0 1 2.06 8.5zm8.3 4.38c.66-1.18 1.06-2.7 1.14-4.38h2.44a6.02 6.02 0 0 1-3.58 4.38z" fill="currentColor"/>
</svg>`, LKf = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M4 4l1-1h5.414L14 6.586V14l-1 1H5l-1-1V4zm9 3l-3-3H5v10h8V7zM3 1L2 2v10l1 1V2h6.414l-1-1H3z"/></svg>', OKf = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M14.431 3.323l-8.47 10-.79-.036-3.35-4.77.818-.574 2.978 4.24 8.051-9.506.763.646z"/></svg>';
    }
  });
function Bvs(t) {
  return Math.round(Math.pow(1.2, t) * 100);
}
function Uvs(t) {
  return Math.log(t / 100) / UKf;
}
function FKf(t) {
  for (const e of qIt) if (e > t) return e;
  return QTl;
}
function BKf(t) {
  for (let e = qIt.length - 1; e >= 0; e--) if (qIt[e] < t) return qIt[e];
  return XTl;
}
var qIt,
  XTl,
  QTl,
  UKf,
  jKf = L({
    "browserZoomSteps.js"() {
      "use strict";

      E(), qIt = [25, 33, 50, 67, 75, 80, 90, 100, 110, 125, 150, 175, 200, 250, 300, 400, 500], XTl = qIt[0], QTl = qIt[qIt.length - 1], UKf = Math.log(1.2);
    }
  }),
  eS0 = L({
    "BrowserEditorContent.css"() {}
  });
function h9e(t) {
  return t.length <= ZTl ? t : `${t.slice(0, ZTl - 3)}...`;
}
function tS0(t) {
  const e = t.replace(/\s*·\s*GitHub$/, "").trim(),
    n = e.match(/^(.+?)\s+by\s+\S+\s+·\s+Pull Request/i);
  if (n) return n[1].trim();
  const i = e.match(/^(.+?)\s+·\s+Pull Request/i);
  return i ? i[1].trim() : null;
}
function nS0(t, e, n) {
  if (t.length === 1) return `GitHub: ${t[0]}`;
  if (t.length < 2) return null;
  const i = t[0],
    r = t[1];
  if (t.length < 4) return `${i}/${r}`;
  const s = t[2],
    o = t[3];
  switch (s) {
    case "pull":
      return iS0(i, r, o, e, n);
    case "issues":
      return `${i}/${r} #${o}`;
    case "blob":
    case "tree":
      {
        const a = t[t.length - 1];
        return `${r}/${a}`;
      }
    case "actions":
      return `${i}/${r} Actions`;
    case "commit":
      return `${i}/${r}@${o.slice(0, 7)}`;
    case "releases":
      return t.length >= 5 && t[4] ? `${r} ${t[4]}` : `${r} Releases`;
    default:
      return `${i}/${r}`;
  }
}
function iS0(t, e, n, i, r) {
  const s = `PR #${n}`,
    o = `${t}/${e} ${s}`,
    a = tS0(i);
  switch (r) {
    case "short":
      return a ? `${s}: ${a}` : s;
    case "full":
      return a ? `${o}: ${a}` : o;
    case "short-when-titled":
      return a ? `${s}: ${a}` : o;
  }
}
function _Mi(t, e, n) {
  const i = `${n}\0${t}\0${e}`,
    r = JTl.get(i);
  if (r !== void 0) return r;
  const s = rS0(t, e, n);
  return JTl.set(i, s), s;
}
function rS0(t, e, n) {
  if (!t) return e || "Bookmark";
  const i = URL.parse(t);
  if (i === null) return h9e(e || t);
  const r = i.hostname.toLowerCase(),
    s = i.pathname,
    o = s.split("/").filter(Boolean),
    a = r.replace(/^www\./, "");
  if (a === "github.com") {
    const u = nS0(o, e, n);
    if (u) return h9e(u);
  }
  if (a === "stackoverflow.com" && o.length >= 3 && o[0] === "questions") {
    const u = o[2].replace(/-/g, " ");
    return h9e(`SO: ${u}`);
  }
  if (a === "youtube.com" || r === "youtu.be") {
    if (e && e !== "YouTube") {
      const u = e.replace(/\s*-\s*YouTube$/, "").trim();
      if (u) return h9e(u);
    }
    return "YouTube";
  }
  if (a === "npmjs.com" && o.length >= 2 && o[0] === "package") {
    const u = o.slice(1).join("/");
    return h9e(`npm: ${u}`);
  }
  if (a === "google.com" && s.startsWith("/search")) {
    const u = i.searchParams.get("q");
    if (u) return h9e(`Google: ${u}`);
  }
  if (r === "developer.mozilla.org") {
    const u = o[o.length - 1];
    if (u) return h9e(`MDN: ${u}`);
  }
  if ((r.includes("docs.") || s.includes("/docs/") || s.includes("/documentation/")) && e) {
    const u = e.replace(/\s*[|-]\s*.*$/, "").trim();
    if (u.length > 0) return h9e(u);
  }
  if (e) {
    const u = a.split(".")[0];
    if (!(e.toLowerCase().trimEnd() === u)) {
      const p = e.replace(/\s*[|-]\s*[^|-]*$/, "").trim();
      if (p.length > 3) return h9e(p);
    }
  }
  if (o.length > 0) {
    const u = o.find(d => d.length > 2 && !/^\d+$/.test(d) && d !== "index.html");
    if (u) {
      const d = u.replace(/[-_]/g, " ").replace(/\.[^.]+$/, "");
      return h9e(`${a}: ${d}`);
    }
  }
  const c = i.port ? `:${i.port}` : "";
  return h9e(a + c);
}
var ZTl,
  JTl,
  $Kf = L({
    "browserBookmarkNaming.js"() {
      "use strict";

      E(), ZTl = 50, JTl = new Map();
    }
  });
import { useCallback as iye, useState as sS0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as uN, jsxs as ETe, Fragment as eEl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oS0({
  onZoomIn: t,
  onZoomOut: e,
  onZoomReset: n,
  zoomPercent: i
}) {
  const r = iye(h => {
      h.stopPropagation();
    }, []),
    s = iye(h => {
      h.stopPropagation(), e();
    }, [e]),
    o = iye(h => {
      h.stopPropagation(), t();
    }, [t]),
    a = iye(h => {
      h.stopPropagation(), n();
    }, [n]),
    l = iye(h => {
      h.preventDefault();
    }, []),
    c = i <= WKf,
    u = i >= GKf,
    d = i === 100;
  return uN(mn.Item, {
    closeOnSelect: !1,
    disabled: !0,
    onSelect: l,
    trailing: ETe("div", {
      onMouseDown: r,
      style: qKf,
      children: [uN("button", {
        "aria-label": "Zoom out",
        disabled: c,
        onClick: s,
        style: {
          ...(c ? jvs : bMi),
          borderRadius: "3px 0 0 3px"
        },
        type: "button",
        children: "\u2212"
      }), ETe("span", {
        style: zKf,
        children: [i, "%"]
      }), uN("button", {
        "aria-label": "Zoom in",
        disabled: u,
        onClick: o,
        style: {
          ...(u ? jvs : bMi),
          borderRadius: "0 3px 3px 0"
        },
        type: "button",
        children: "+"
      }), uN("button", {
        "aria-label": "Reset zoom",
        disabled: d,
        onClick: a,
        style: {
          ...(d ? jvs : bMi),
          marginLeft: "2px",
          border: "none",
          borderRadius: "3px"
        },
        title: "Reset zoom to 100%",
        type: "button",
        children: uN("i", {
          className: "codicon codicon-history",
          style: VKf
        })
      })]
    }),
    children: uN("span", {
      style: {
        color: "var(--vscode-foreground)"
      },
      children: "Zoom"
    })
  });
}
function HKf({
  url: t,
  isDev: e,
  triggerClassName: n,
  triggerSize: i,
  zoomPercent: r,
  onZoomIn: s,
  onZoomOut: o,
  onZoomReset: a,
  onTakeScreenshot: l,
  onCaptureAreaScreenshot: c,
  onHardReload: u,
  onCopyUrl: d,
  onClearHistory: h,
  onClearCookies: p,
  onClearCache: f,
  onClearCertificates: g,
  onAfterClear: _,
  isBookmarkBarVisible: b,
  onBookmarkBarVisibleChange: y,
  onOpen: S,
  menuMinWidth: k,
  menuMaxWidth: w
}) {
  const [T, I] = sS0(null),
    A = iye(async Y => {
      switch (Y) {
        case "history":
          await h();
          break;
        case "cookies":
          await p();
          break;
        case "cache":
          await f();
          break;
        case "certificates":
          await g();
          break;
        default:
          {
            const Q = Y;
          }
      }
    }, [h, p, f, g]),
    P = iye(async () => {
      T && (await A(T), _?.()), I(null);
    }, [T, A, _]),
    M = iye(() => {
      I(null);
    }, []),
    N = iye(Y => {
      Y || M();
    }, [M]),
    O = iye(Y => {
      Y && S?.();
    }, [S]),
    U = iye(() => {
      I("history");
    }, []),
    j = iye(() => {
      I("cookies");
    }, []),
    $ = iye(() => {
      I("cache");
    }, []),
    H = iye(() => {
      I("certificates");
    }, []),
    W = T !== null,
    z = T ? KKf[T] : null,
    K = l || c,
    G = r !== void 0 && s && o && a;
  return ETe(eEl, {
    children: [ETe(mn, {
      onOpenChange: O,
      children: [uN(mn.Trigger, {
        children: n ? uN("button", {
          className: n,
          title: "Browser Menu",
          type: "button",
          children: uN("i", {
            className: "codicon codicon-ellipsis"
          })
        }) : uN(co, {
          "aria-label": "More options",
          icon: "ellipsis",
          iconSize: (i ?? "sm") === "md" ? "base" : void 0,
          size: i ?? "sm",
          variant: (i ?? "sm") === "sm" ? "text" : "ghost"
        })
      }), ETe(mn.Content, {
        "aria-label": "Browser options",
        maxWidth: w,
        minWidth: k,
        children: [K ? ETe(eEl, {
          children: [l && uN(mn.Item, {
            disabled: !t,
            onSelect: l,
            children: "Take Screenshot"
          }), c && uN(mn.Item, {
            disabled: !t,
            onSelect: c,
            children: "Capture Area Screenshot"
          }), ETe(mn.Section, {
            children: [uN(mn.Item, {
              onSelect: u,
              children: "Hard Reload"
            }), uN(mn.Item, {
              disabled: !t,
              onSelect: d,
              children: "Copy Current URL"
            })]
          })]
        }) : ETe(eEl, {
          children: [uN(mn.Item, {
            onSelect: u,
            children: "Hard Reload"
          }), uN(mn.Item, {
            disabled: !t,
            onSelect: d,
            children: "Copy Current URL"
          })]
        }), G && uN(mn.Section, {
          children: uN(oS0, {
            onZoomIn: s,
            onZoomOut: o,
            onZoomReset: a,
            zoomPercent: r
          })
        }), b !== void 0 && y && uN(mn.Section, {
          children: uN(mn.SwitchItem, {
            checked: b,
            onChange: y,
            children: "Show Bookmark Bar"
          })
        }), ETe(mn.Section, {
          children: [uN(mn.Item, {
            onSelect: U,
            children: "Clear Browsing History"
          }), uN(mn.Item, {
            onSelect: j,
            children: "Clear Cookies"
          }), uN(mn.Item, {
            onSelect: $,
            children: "Clear Cache"
          })]
        }), e && uN(mn.Section, {
          children: uN(mn.Item, {
            onSelect: H,
            children: "Clear Accepted Certificates"
          })
        })]
      })]
    }), ETe(xr, {
      onOpenChange: N,
      open: W,
      size: "sm",
      children: [ETe(xr.Header, {
        children: [ETe("div", {
          children: [uN(xr.Title, {
            children: z?.title
          }), uN(xr.Description, {
            children: z?.description
          })]
        }), uN(xr.Close, {})]
      }), ETe(xr.Footer, {
        children: [uN(Fn, {
          onClick: M,
          variant: "text",
          children: "Cancel"
        }), uN(Fn, {
          onClick: P,
          variant: "primary",
          children: "Clear"
        })]
      })]
    })]
  });
}
var WKf,
  GKf,
  bMi,
  jvs,
  qKf,
  zKf,
  VKf,
  KKf,
  YKf = L({
    "BrowserMoreMenu.react.js"() {
      "use strict";

      E(), Rt(), WKf = 25, GKf = 500, bMi = {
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
      }, jvs = {
        ...bMi,
        cursor: "not-allowed",
        opacity: .3
      }, qKf = {
        display: "flex",
        alignItems: "center",
        gap: "1px",
        color: "var(--vscode-foreground)"
      }, zKf = {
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
      }, VKf = {
        fontSize: "12px"
      }, KKf = {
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
function XKf(t) {
  for (const e of t) e.dispose();
}
function aS0(t, e, n, i = {}) {
  if (srs) {
    const o = t();
    let a = [];
    if (o && o.length) for (let l = 0, c = o.length; l < c; l++) a.push(n(() => o[l], () => l));else i.fallback && (a = [i.fallback()]);
    return () => a;
  }
  const r = new Map();
  return Zn(() => XKf(r.values())), () => {
    const o = t() || [];
    return o[g4], ws(() => {
      if (!o.length) return XKf(r.values()), r.clear(), i.fallback ? [Mx(d => (r.set($vs, {
        dispose: d
      }), i.fallback()))] : [];
      const a = new Array(o.length),
        l = r.get($vs);
      if (!r.size || l) {
        l?.dispose(), r.delete($vs);
        for (let u = 0; u < o.length; u++) {
          const d = o[u],
            h = e(d, u);
          s(a, d, u, h);
        }
        return a;
      }
      const c = new Set(r.keys());
      for (let u = 0; u < o.length; u++) {
        const d = o[u],
          h = e(d, u);
        c.delete(h);
        const p = r.get(h);
        p ? (a[u] = p.mapped, p.setIndex?.(u), p.setItem(() => d)) : s(a, d, u, h);
      }
      for (const u of c) r.get(u)?.dispose(), r.delete(u);
      return a;
    });
  };
  function s(o, a, l, c) {
    Mx(u => {
      const [d, h] = Yt(a),
        p = {
          setItem: h,
          dispose: u
        };
      if (n.length > 1) {
        const [f, g] = Yt(l);
        p.setIndex = g, p.mapped = n(d, f);
      } else p.mapped = n(d);
      r.set(c, p), o[l] = p.mapped;
    });
  }
}
function tEl(t) {
  const {
    by: e
  } = t;
  return vt(aS0(() => t.each, typeof e == "function" ? e : n => n[e], t.children, "fallback" in t ? {
    fallback: () => t.fallback
  } : void 0));
}
var $vs,
  QKf = L({
    "keyed.js"() {
      "use strict";

      E(), _i(), ut(), $vs = Symbol("fallback");
    }
  });
function ZKf(t) {
  return t.startsWith("localhost") || t.startsWith("127.0.0.1");
}
function nEl(t) {
  const e = t.trim();
  if (!e) return !1;
  const n = URL.parse(e);
  return n !== null && eYf.has(n.protocol);
}
function JKf(t) {
  const e = t.trim();
  if (!e) return !1;
  if (nEl(e) || ZKf(e)) return !0;
  const n = !e.includes(" "),
    i = e.includes("."),
    r = !e.includes("@");
  return n && i && r;
}
function Hvs(t) {
  return JKf(t);
}
function yMi(t) {
  const e = t.trim();
  return e ? nEl(e) ? e : ZKf(e) ? `http://${e}` : JKf(e) ? `https://${e}` : `https://www.google.com/search?q=${encodeURIComponent(e)}` : "";
}
var eYf,
  SMi = L({
    "browserNavigation.js"() {
      "use strict";

      E(), eYf = new Set(["http:", "https:", "file:", "about:"]);
    }
  });
function tYf(t, e) {
  const n = e.trim();
  if (!n || n.length === 0) return [{
    text: t,
    isMatch: !1
  }];
  const i = t.toLowerCase(),
    r = n.toLowerCase(),
    s = [];
  let o = 0,
    a = i.indexOf(r);
  for (; a !== -1;) a > o && s.push({
    text: t.slice(o, a),
    isMatch: !1
  }), s.push({
    text: t.slice(a, a + n.length),
    isMatch: !0
  }), o = a + n.length, a = i.indexOf(r, o);
  return o < t.length && s.push({
    text: t.slice(o),
    isMatch: !1
  }), s.length > 0 ? s : [{
    text: t,
    isMatch: !1
  }];
}
function lS0(t) {
  let e;
  const n = () => {
    const o = t.selectedIndex();
    return o >= 0 ? o : t.hoveredIndex();
  };
  jn(() => {
    const o = t.selectedIndex();
    if (o >= 0 && e) {
      const a = e.querySelector(`[data-index="${o}"]`);
      a && a.scrollIntoView({
        block: "nearest"
      });
    }
  });
  const i = (o, a) => {
      a.preventDefault(), a.stopPropagation(), t.onSelect(o);
    },
    r = (o, a) => {
      a.preventDefault(), a.stopPropagation(), t.onDeleteHistoryEntry(o);
    },
    s = o => o.type === "search" ? (() => {
      var a = kMi();
      return Wn(() => Lr(a, `omnibox-item-icon-codicon ${ni.asClassName(yt.search)}`)), a;
    })() : o.favicon ? (() => {
      var a = nYf();
      return a.addEventListener("error", l => {
        const c = l.currentTarget;
        c.style.display = "none";
        const u = c.nextElementSibling;
        u && (u.style.display = "flex");
      }), Wn(() => So(a, "src", o.favicon)), a;
    })() : (() => {
      var a = kMi();
      return Wn(() => Lr(a, `omnibox-item-icon-codicon ${ni.asClassName(yt.globe)}`)), a;
    })();
  return Ie(Bt, {
    get when() {
      return Kr(() => !!t.isVisible())() && t.suggestions().length > 0;
    },
    get children() {
      var o = iYf();
      o.addEventListener("mousedown", l => l.preventDefault());
      var a = e;
      return typeof a == "function" ? td(a, o) : e = o, je(o, Ie(tEl, {
        get each() {
          return t.suggestions();
        },
        by: l => l.type === "search" ? "search" : `url:${l.url}`,
        children: (l, c) => (() => {
          var u = aYf(),
            d = u.firstChild,
            h = d.nextSibling,
            p = h.firstChild,
            f = h.nextSibling;
          return u.addEventListener("mouseenter", () => t.onHover(c())), u.addEventListener("click", g => i(l(), g)), je(d, () => s(l()), null), je(d, Ie(Bt, {
            get when() {
              return Kr(() => l().type !== "search")() && l().favicon;
            },
            get children() {
              var g = kMi();
              return g.style.setProperty("display", "none"), Wn(() => Lr(g, `omnibox-item-icon-codicon omnibox-item-icon-fallback ${ni.asClassName(yt.globe)}`)), g;
            }
          }), null), je(p, Ie(Bt, {
            get when() {
              return l().type === "search";
            },
            get children() {
              return rYf();
            }
          }), null), je(p, Ie(Nu, {
            get each() {
              return tYf(l().title || l().url, t.query());
            },
            children: g => (() => {
              var _ = iEl();
              return je(_, () => g.text), Wn(() => Lr(_, g.isMatch ? "omnibox-match-highlight" : "")), _;
            })()
          }), null), je(h, Ie(Bt, {
            get when() {
              return Kr(() => !!(l().type !== "search" && l().title))() && l().title !== l().url;
            },
            get children() {
              var g = sYf();
              return je(g, Ie(Nu, {
                get each() {
                  return tYf(l().url, t.query());
                },
                children: _ => (() => {
                  var b = iEl();
                  return je(b, () => _.text), Wn(() => Lr(b, _.isMatch ? "omnibox-match-highlight" : "")), b;
                })()
              })), g;
            }
          }), null), je(f, Ie(Bt, {
            get when() {
              return l().isBookmarked;
            },
            get children() {
              var g = kMi();
              return Wn(() => Lr(g, `omnibox-bookmark-indicator ${ni.asClassName(yt.starFull)}`)), g;
            }
          }), null), je(f, Ie(Bt, {
            get when() {
              return Kr(() => l().type === "history")() && !l().isBookmarked;
            },
            get children() {
              var g = oYf(),
                _ = g.firstChild;
              return g.addEventListener("click", b => r(l().url, b)), Wn(() => Lr(_, ni.asClassName(yt.close))), g;
            }
          }), null), Wn(g => {
            var _ = `omnibox-suggestion-item ${n() === c() ? "selected" : ""}`,
              b = c();
            return _ !== g.e && Lr(u, g.e = _), b !== g.t && So(u, "data-index", g.t = b), g;
          }, {
            e: void 0,
            t: void 0
          }), u;
        })()
      })), o;
    }
  });
}
function Wvs(t, e) {
  const n = t.toLowerCase(),
    i = e.toLowerCase();
  if (!n.includes(i)) return 0;
  const r = n.indexOf(i);
  if (r === 0) return 100;
  const s = n[r - 1];
  return s === " " || s === "/" || s === "." || s === "-" || s === "_" ? 80 : 50;
}
function Gvs(t, e, n) {
  const i = [],
    r = new Set(),
    s = t.toLowerCase(),
    o = new Set(n.map(c => c.url)),
    a = n.filter(c => {
      const u = c.url.toLowerCase().includes(s),
        d = (c.title || "").toLowerCase().includes(s),
        h = (c.customName || "").toLowerCase().includes(s);
      return u || d || h;
    }).map(c => {
      const u = c.customName || c.title || c.url,
        d = Wvs(u, t),
        h = Wvs(c.url, t);
      return {
        bookmark: c,
        score: Math.max(d, h)
      };
    }).sort((c, u) => u.score - c.score);
  for (const {
    bookmark: c
  } of a) r.has(c.url) || (r.add(c.url), i.push({
    type: "bookmark",
    url: c.url,
    title: c.customName || c.title || c.url,
    favicon: c.favicon,
    isBookmarked: !0
  }));
  const l = e.filter(c => {
    const u = c.url.toLowerCase().includes(s),
      d = (c.title || "").toLowerCase().includes(s);
    return u || d;
  }).map(c => {
    const u = c.title || c.url,
      d = Wvs(u, t),
      h = Wvs(c.url, t),
      p = Math.max(d, h),
      f = c.visitCount * (1 / (Date.now() - c.lastVisited + 1));
    return {
      entry: c,
      score: p + f * 10
    };
  }).sort((c, u) => u.score - c.score);
  for (const {
    entry: c
  } of l) r.has(c.url) || (r.add(c.url), i.push({
    type: "history",
    url: c.url,
    title: c.title || c.url,
    favicon: c.favicon,
    isBookmarked: o.has(c.url)
  }));
  if (!Hvs(t)) {
    const c = `https://www.google.com/search?q=${encodeURIComponent(t)}`;
    !r.has(c) && !r.has(t) && (r.add(t), i.push({
      type: "search",
      url: c,
      title: t
    }));
  }
  return i.slice(0, 10);
}
var kMi,
  nYf,
  iYf,
  rYf,
  sYf,
  oYf,
  aYf,
  iEl,
  qvs = L({
    "OmniboxDropdown.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), QKf(), vs(), na(), SMi(), kMi = Ct("<i>"), nYf = Ct("<img alt class=omnibox-item-favicon>"), iYf = Ct("<div class=omnibox-dropdown>"), rYf = Ct("<span class=omnibox-search-prefix>Search Google for "), sYf = Ct("<div class=omnibox-item-url>"), oYf = Ct('<button class=omnibox-delete-button title="Remove from history"><i>'), aYf = Ct("<div><div class=omnibox-item-icon></div><div class=omnibox-item-content><div class=omnibox-item-title></div></div><div class=omnibox-item-actions>"), iEl = Ct("<span>");
    }
  });
function cS0(t) {
  return !(!!t.url && t.url !== "about:blank") || t.loadError || t.certificateError ? !1 : t.isLoading === !1 ? !0 : void 0;
}
var uS0 = L({
  "browserPageBackdrop.js"() {
    "use strict";

    E();
  }
});
function lYf(t) {
  if (!t) return {
    protocol: "",
    domain: "",
    port: "",
    path: ""
  };
  try {
    const e = new URL(t),
      n = e.protocol + "//",
      i = e.hostname,
      r = e.port ? `:${e.port}` : "",
      s = e.pathname + e.search + e.hash;
    return {
      protocol: n,
      domain: i,
      port: r,
      path: s === "/" ? "" : s
    };
  } catch {
    return {
      protocol: "",
      domain: t,
      port: "",
      path: ""
    };
  }
}