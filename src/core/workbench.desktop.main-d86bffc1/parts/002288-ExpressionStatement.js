rc(oyp, {
  VISUALIZATION_RUNTIME_ASSETS: () => ayp
});
var ayp,
  Anb = W({
    "visualizationRuntimeAssets.js"() {
      "use strict";

      I(), Inb(), xnb(), ayp = {
        d3Js: Vbp,
        kitCss: ryp,
        kitChartsJs: nyp,
        kitRuntimeJs: Jbp,
        formsRuntimeJs: syp
      };
    }
  });
function Rnb(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function AHo(e) {
  return typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255;
}
function cyp(e) {
  return typeof e == "number" && Number.isSafeInteger(e);
}
function Mnb({
  width: e,
  height: t
}) {
  for (const n of [2, 1]) {
    const i = e * n,
      r = t * n;
    if (i <= lQ.maxPhysicalSide && r <= lQ.maxPhysicalSide && i * r <= lQ.maxPhysicalPixels) return n;
  }
}
function Dnb(e) {
  if (!Rnb(e) || typeof e.html != "string" || !cyp(e.width) || !cyp(e.height) || e.width < 1 || e.height < 1 || e.width > lQ.maxCssWidth || e.height > lQ.maxCssHeight || !Array.isArray(e.backgroundRgb) || e.backgroundRgb.length !== 3 || !AHo(e.backgroundRgb[0]) || !AHo(e.backgroundRgb[1]) || !AHo(e.backgroundRgb[2])) return {
    kind: "error",
    code: "invalid-input"
  };
  if (e.html.length > lQ.maxHtmlBytes || new TextEncoder().encode(e.html).byteLength > lQ.maxHtmlBytes) return {
    kind: "error",
    code: "too-large"
  };
  const t = e.width,
    n = e.height,
    i = Mnb({
      width: t,
      height: n
    });
  return i === void 0 ? {
    kind: "error",
    code: "too-large"
  } : {
    kind: "valid",
    request: {
      html: e.html,
      width: t,
      height: n,
      backgroundRgb: [e.backgroundRgb[0], e.backgroundRgb[1], e.backgroundRgb[2]]
    },
    scale: i
  };
}
var lQ,
  lyp,
  bpr,
  uyp = W({
    "staticHtmlPngCapture.js"() {
      "use strict";

      I(), lQ = Object.freeze({
        maxHtmlBytes: 4 * 1024 * 1024,
        maxCssWidth: 4096,
        maxCssHeight: 16384,
        maxPhysicalSide: 8192,
        maxPhysicalPixels: 16e6,
        maxPngBytes: 20 * 1024 * 1024,
        timeoutMs: 1e4
      }), lyp = "visualizationPngExport", bpr = 8;
    }
  }),
  RHo = {};
rc(RHo, {
  VISUALIZATION_EXPORT_ERROR_MESSAGE_TYPE: () => J7n,
  VISUALIZATION_EXPORT_PREPARE_TIMEOUT_MS: () => LHo,
  VISUALIZATION_EXPORT_REQUEST_MESSAGE_TYPE: () => PHo,
  VISUALIZATION_EXPORT_SNAPSHOT_MESSAGE_TYPE: () => Q7n,
  VISUALIZATION_PNG_EXPORT_SUPPORT: () => gyp,
  VISUALIZATION_READY_MESSAGE_TYPE: () => Z7n,
  parseVisualizationGuestMessage: () => pyp,
  parseVisualizationPngSaveCommandRequest: () => Pnb
});
function MHo(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function DHo(e) {
  return typeof e == "string" && e.length > 0 && e.length <= 128;
}
function dyp(e) {
  const t = Dnb(e);
  return t.kind === "valid" ? {
    kind: "snapshot",
    ...t.request
  } : void 0;
}
function hyp(e) {
  switch (e) {
    case "too-large":
      return {
        kind: "error",
        code: "too-large"
      };
    case "unsupported-content":
      return {
        kind: "error",
        code: "unsupported-content"
      };
    case "prepare-failed":
      return {
        kind: "error",
        code: "prepare-failed"
      };
    default:
      return;
  }
}
function pyp(e) {
  if (!(!MHo(e) || !DHo(e.frameInstanceId))) switch (e.type) {
    case Z7n:
      return {
        type: Z7n,
        frameInstanceId: e.frameInstanceId
      };
    case Q7n:
      {
        const t = dyp(e);
        return DHo(e.exportRequestId) && t !== void 0 ? {
          type: Q7n,
          frameInstanceId: e.frameInstanceId,
          exportRequestId: e.exportRequestId,
          preparation: t
        } : void 0;
      }
    case J7n:
      {
        const t = hyp(e.reason);
        return DHo(e.exportRequestId) && t !== void 0 ? {
          type: J7n,
          frameInstanceId: e.frameInstanceId,
          exportRequestId: e.exportRequestId,
          preparation: t
        } : void 0;
      }
    default:
      return;
  }
}
function Pnb(e) {
  if (!(!MHo(e) || typeof e.suggestedBaseName != "string" || e.suggestedBaseName.length === 0 || e.suggestedBaseName.length > 128 || !MHo(e.preparation))) {
    if (e.preparation.kind === "snapshot") {
      const t = dyp(e.preparation);
      return t === void 0 ? void 0 : {
        suggestedBaseName: e.suggestedBaseName,
        preparation: t
      };
    }
    if (e.preparation.kind === "error") {
      const t = hyp(e.preparation.code);
      if (t !== void 0) return {
        suggestedBaseName: e.suggestedBaseName,
        preparation: t
      };
    }
  }
}
var myp,
  Z7n,
  PHo,
  Q7n,
  J7n,
  LHo,
  gyp,
  fyp = W({
    "visualizationPngExport.js"() {
      "use strict";

      I(), uyp(), myp = `(function () {
	const sendToHost = window.parent.postMessage.bind(window.parent);
	const postToHost = (message) => sendToHost(message, '*');
	const params = new URL(location.href).searchParams;
	const parentOrigin = params.get('parentOrigin');
	const frameInstanceId = params.get('frameInstanceId');

	const measureHeight = () => {
		const body = document.body;
		const main = document.querySelector('main');
		if (!body && !main) {
			const docEl = document.documentElement;
			return Math.ceil(Math.max(docEl.scrollHeight, docEl.offsetHeight));
		}
		return Math.ceil(Math.max(
			(body && body.scrollHeight) || 0,
			(body && body.offsetHeight) || 0,
			(main && main.scrollHeight) || 0,
			(main && main.offsetHeight) || 0
		));
	};

	const measureVisualOverflow = (contentWidth, contentHeight) => {
		let left = 0;
		let top = 0;
		let right = contentWidth;
		let bottom = contentHeight;
		for (const node of document.querySelectorAll('svg *,canvas,img')) {
			const rect = node.getBoundingClientRect();
			if (rect.width === 0 && rect.height === 0) continue;
			const antialiasRadius =
				node instanceof SVGGraphicsElement ? 0.5 : 0;
			left = Math.min(
				left,
				Math.floor(rect.left - antialiasRadius)
			);
			top = Math.min(top, Math.floor(rect.top - antialiasRadius));
			right = Math.max(
				right,
				Math.ceil(rect.right + antialiasRadius)
			);
			bottom = Math.max(
				bottom,
				Math.ceil(rect.bottom + antialiasRadius)
			);
		}
		return {
			left: Math.max(0, -left),
			top: Math.max(0, -top),
			right: Math.max(0, right - contentWidth),
			bottom: Math.max(0, bottom - contentHeight)
		};
	};

	const reflectFormState = (source, clone) => {
		const forEachPair = (selector, reflect) => {
			const sourceNodes = source.querySelectorAll(selector);
			const cloneNodes = clone.querySelectorAll(selector);
			for (let index = 0; index < sourceNodes.length; index++) {
				reflect(sourceNodes[index], cloneNodes[index]);
			}
		};
		forEachPair('input', (sourceInput, cloneInput) => {
			cloneInput.setAttribute('value', sourceInput.value);
			cloneInput.toggleAttribute('checked', sourceInput.checked);
		});
		forEachPair('option', (sourceOption, cloneOption) => {
			cloneOption.toggleAttribute('selected', sourceOption.selected);
		});
		forEachPair('textarea', (sourceTextarea, cloneTextarea) => {
			cloneTextarea.textContent = sourceTextarea.value;
		});
		forEachPair('details', (sourceDetails, cloneDetails) => {
			cloneDetails.toggleAttribute('open', sourceDetails.open);
		});
	};

	const replaceCanvases = (source, clone) => {
		const sourceCanvases = source.querySelectorAll('canvas');
		const cloneCanvases = clone.querySelectorAll('canvas');
		let totalPixels = 0;
		let totalDataUrlBytes = 0;
		for (let index = 0; index < sourceCanvases.length; index++) {
			const sourceCanvas = sourceCanvases[index];
			const cloneCanvas = cloneCanvases[index];
			totalPixels += sourceCanvas.width * sourceCanvas.height;
			if (
				sourceCanvas.width > ${lQ.maxPhysicalSide} ||
				sourceCanvas.height > ${lQ.maxPhysicalSide} ||
				totalPixels > ${lQ.maxPhysicalPixels}
			) {
				throw new Error('too-large');
			}
			const dataUrl = sourceCanvas.toDataURL('image/png');
			if (!dataUrl.startsWith('data:image/png;base64,')) {
				throw new Error('unsupported-content');
			}
			totalDataUrlBytes += dataUrl.length;
			if (totalDataUrlBytes > ${lQ.maxHtmlBytes}) {
				throw new Error('too-large');
			}
			const image = document.createElement('img');
			for (const attribute of cloneCanvas.attributes) {
				image.setAttribute(attribute.name, attribute.value);
			}
			image.setAttribute('src', dataUrl);
			image.setAttribute('width', String(sourceCanvas.width));
			image.setAttribute('height', String(sourceCanvas.height));
			cloneCanvas.replaceWith(image);
		}
	};

	const resolveOpaqueBackground = () => {
		const probe = document.createElement('span');
		probe.style.backgroundColor = 'var(--background)';
		probe.hidden = true;
		document.body.appendChild(probe);
		const resolved = getComputedStyle(probe).backgroundColor;
		probe.remove();
		const pixel = document.createElement('canvas');
		pixel.width = 1;
		pixel.height = 1;
		const context = pixel.getContext('2d', { willReadFrequently: true });
		if (!context) {
			throw new Error('prepare-failed');
		}
		context.fillStyle = resolved;
		context.fillRect(0, 0, 1, 1);
		const color = context.getImageData(0, 0, 1, 1).data;
		return color[3] === 255
			? [color[0], color[1], color[2]]
			: document.documentElement.dataset.theme === 'dark'
				? [32, 32, 32]
				: [250, 250, 250];
	};

	const createExportSnapshot = async () => {
		await document.fonts.ready;
		const clone = document.documentElement.cloneNode(true);
		reflectFormState(document, clone);
		replaceCanvases(document, clone);
		for (const node of clone.querySelectorAll(
			'script, animate, animateMotion, animateTransform, set'
		)) {
			node.remove();
		}
		const head = clone.querySelector('head');
		if (!head) {
			throw new Error('prepare-failed');
		}
		const backgroundRgb = resolveOpaqueBackground();
		const background = 'rgb(' + backgroundRgb.join(' ') + ')';
		const body = document.body;
		const main = document.querySelector('main');
		const liveLayoutWidth = body
			? body.getBoundingClientRect().width
			: document.documentElement.getBoundingClientRect().width;
		const contentWidth = Math.ceil(Math.max(
			document.documentElement.clientWidth,
			(body && body.scrollWidth) || 0,
			(main && main.scrollWidth) || 0
		));
		const layoutWidth =
			Number.isFinite(liveLayoutWidth) && liveLayoutWidth > 0
				? liveLayoutWidth
				: contentWidth;
		const contentHeight = measureHeight();
		const visualOverflow = measureVisualOverflow(contentWidth, contentHeight);
		const width =
			contentWidth +
			visualOverflow.left +
			visualOverflow.right +
			${2 * bpr};
		const height =
			contentHeight +
			visualOverflow.top +
			visualOverflow.bottom +
			${2 * bpr};
		const exportStyle = document.createElement('style');
		exportStyle.textContent =
			'*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}' +
			'html{box-sizing:border-box!important;width:' + width + 'px!important;height:' + height + 'px!important;padding:${bpr}px!important;overflow:hidden!important;background:' + background + '!important}' +
			'body{box-sizing:border-box!important;position:relative!important;left:' + visualOverflow.left + 'px!important;top:' + visualOverflow.top + 'px!important;width:' + layoutWidth + 'px!important;overflow:visible!important;background:' + background + '!important}';
		head.appendChild(exportStyle);
		const html = '<!DOCTYPE html>\\n' + clone.outerHTML;
		if (
			!Number.isSafeInteger(width) ||
			!Number.isSafeInteger(height) ||
			width < 1 ||
			height < 1 ||
			width > ${lQ.maxCssWidth} ||
			height > ${lQ.maxCssHeight} ||
			html.length > ${lQ.maxHtmlBytes} ||
			new TextEncoder().encode(html).byteLength > ${lQ.maxHtmlBytes}
		) {
			throw new Error('too-large');
		}
		return { html, width, height, backgroundRgb };
	};

	const originMatchesParent = (origin) =>
		origin === parentOrigin ||
		(parentOrigin === 'file://' && origin === 'null');
	window.addEventListener('message', (event) => {
		if (
			event.source !== window.parent ||
			!originMatchesParent(event.origin) ||
			!event.data ||
			event.data.type !== 'visualization-export-request' ||
			event.data.frameInstanceId !== frameInstanceId ||
			typeof event.data.exportRequestId !== 'string'
		) {
			return;
		}
		const exportRequestId = event.data.exportRequestId;
		void createExportSnapshot().then(
			snapshot => postToHost({
				type: 'visualization-export-snapshot',
				frameInstanceId: frameInstanceId,
				exportRequestId: exportRequestId,
				html: snapshot.html,
				width: snapshot.width,
				height: snapshot.height,
				backgroundRgb: snapshot.backgroundRgb
			}),
			error => postToHost({
				type: 'visualization-export-error',
				frameInstanceId: frameInstanceId,
				exportRequestId: exportRequestId,
				reason: error instanceof Error &&
					(error.message === 'unsupported-content' ||
						error.message === 'too-large')
					? error.message
					: 'prepare-failed'
			})
		);
	});

	window.addEventListener('load', () => {
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				postToHost({
					type: 'visualization-ready',
					frameInstanceId: frameInstanceId
				});
			});
		});
	});
})();`, Z7n = "visualization-ready", PHo = "visualization-export-request", Q7n = "visualization-export-snapshot", J7n = "visualization-export-error", LHo = 3e3, gyp = {
        errorMessageType: J7n,
        guestBridgeScript: myp,
        prepareTimeoutMs: LHo,
        parseGuestMessage: pyp,
        readyMessageType: Z7n,
        requestMessageType: PHo,
        snapshotMessageType: Q7n
      };
    }
  });
function vyp({
  path: e,
  agentName: t
}) {
  return `Couldn't open ${e} from ${t}`;
}
function Lnb({
  path: e,
  agentName: t
}) {
  return `Opening ${e} from ${t}\u2026`;
}
var _yp = W({
  "unplacedAgentFile.js"() {
    "use strict";

    I();
  }
});
async function Nnb({
  bubbleId: e,
  composerDataHandle: t,
  services: n
}) {
  if (t.data.isNAL !== !0) return;
  const i = n.composerDataService.getComposerCapability(t, fs.TOOL_FORMER);
  if (!i) return;
  let r = e,
    s = i.getBubbleData(r);
  if (!s || s.tool !== ct.RUN_TERMINAL_COMMAND_V2) {
    const b = await i.getHydratedBubbleByToolCallId(r);
    b?.bubbleData.tool === ct.RUN_TERMINAL_COMMAND_V2 && (r = b.bubbleId, s = b.bubbleData);
  }
  if (!s || s.tool !== ct.RUN_TERMINAL_COMMAND_V2) return;
  const o = s.toolCallId;
  if (!o) return;
  const a = s.additionalData?.sessionId,
    c = n.toolCallHumanReviewService.getTerminalReviewModelForBubble(t, r),
    l = s.additionalData?.status;
  if (!!a && !s.params?.isBackground && (l === "running" || l === "loading") && a) try {
    n.terminalExecutionService.cancelStream(a);
  } catch {}
  i.setBubbleData(r, {
    status: "cancelled",
    additionalData: {
      ...s.additionalData,
      status: "cancelled"
    }
  }), c?.reset();
  let h = n.instantiationService,
    p;
  const g = n.workspaceCollectionService.getMaterializedWorkspaceIdentifiers(),
    f = t.data.workspaceIdentifier ?? (g.length === 1 ? g[0] : void 0),
    v = f !== void 0 && g.some(b => b.id === f.id);
  if (f && v) try {
    p = await n.workspaceCollectionService.createWorkspaceReference(f, P1.Terminal), h = p.object.instantiationService;
  } catch {}
  try {
    await h.invokeFunction(async b => {
      await b.get(S4).cancelExecByToolCallId(t.data.composerId, o);
    });
  } finally {
    p?.dispose();
  }
}
var Onb = W({
  "cancelRunTerminalFromTranscriptBubble.js"() {
    "use strict";

    I(), qm(), uu(), hz(), Yw();
  }
});
function Fnb({
  canvasService: e,
  clipboardService: t,
  composerFileService: n,
  composerDataHandle: i,
  composerDataService: r,
  glassCommandService: s,
  instantiationService: o,
  notificationService: a,
  openerService: c,
  pathService: l,
  resolveCloudCanvasSourceDirectory: u,
  terminalExecutionService: h,
  toolCallHumanReviewService: p,
  workspaceCollectionService: g,
  workspaceContextService: f
}) {
  const v = async (y, w, E) => {
      if (s) {
        const x = ypr(w ?? Bnb(y)),
          A = await yyp({
            composerDataHandle: i,
            composerFileService: n,
            instantiationService: o,
            path: y,
            workspaceContextService: f
          });
        return "unplaced" in A && A.unplaced ? (a.notify({
          severity: _i.Info,
          message: vyp(A.unplaced)
        }), !1) : (await s.executeCommand(gEe, {
          ...A,
          selection: x,
          splitRightInFullscreen: !0
        })) === !0;
      }
      return await wyp({
        canvasService: e,
        composerDataHandle: i,
        composerFileService: n,
        instantiationService: o,
        notificationService: a,
        openerService: c,
        options: E,
        path: y,
        pathService: l,
        range: w,
        resolveCloudCanvasSourceDirectory: u,
        workspaceContextService: f
      });
    },
    b = async (y, w, E) => {
      if (!Qqt(y)) {
        await v(y, w, E);
        return;
      }
      const x = performance.now(),
        A = M => {
          let D;
          try {
            D = o.invokeFunction(L => L.get(yp));
          } catch {
            return;
          }
          ek_(D, {
            outcome: M,
            matchKind: sEo(y),
            surface: s ? "glass" : "classic",
            durationMs: performance.now() - x
          });
        };
      try {
        A((await v(y, w, E)) ? "opened" : "failed");
      } catch (M) {
        throw A("threw"), M;
      }
    };
  return {
    copyToClipboard: y => {
      t.writeText(y);
    },
    onFileClick: (y, w) => {
      b(y, w);
    },
    onTerminalClick: y => {
      const w = h.getTerminalInstance(y);
      w && BZ(c, w.resource);
    },
    onUrlClick: y => {
      BZ(c, y);
    },
    preloadFileTab: async y => {
      try {
        if (!s) return;
        const w = await yyp({
          composerDataHandle: i,
          composerFileService: n,
          instantiationService: o,
          path: y,
          workspaceContextService: f
        });
        if ("unplaced" in w && w.unplaced) return;
        await s.executeCommand(PNh, w);
      } catch {}
    },
    openAgentFile: s ? y => $nb(s, y) : void 0,
    openFile: b,
    resolveClickedFile: s ? async y => Spr(i) === void 0 || Qqt(y) ? {
      kind: "deferred"
    } : Syp({
      composerDataHandle: i,
      composerFileService: n,
      instantiationService: o,
      path: y,
      workspaceContextService: f
    }) : void 0,
    resolveInlineCodeLinkPath: async ({
      agentWorkspacePath: y
    }) => {
      const w = Spr(i);
      return w === void 0 ? y : jnb({
        agentWorkspacePath: y,
        bcId: w,
        instantiationService: o
      });
    },
    stopShellCommand: y => {
      Nnb({
        bubbleId: y,
        composerDataHandle: i,
        services: {
          composerDataService: r,
          instantiationService: o,
          terminalExecutionService: h,
          toolCallHumanReviewService: p,
          workspaceCollectionService: g
        }
      });
    }
  };
}
function ypr(e) {
  if (e?.startLine !== void 0) return {
    startLineNumber: e.startLine,
    startColumn: 1,
    endLineNumber: e.endLine ?? e.startLine,
    endColumn: Number.MAX_SAFE_INTEGER
  };
}
function Bnb(e) {
  if (!e$n(e)) return;
  const t = Ae.parse(e);
  if (t.scheme !== ft.file) return;
  const {
    selection: n
  } = avt(t);
  return n === void 0 ? void 0 : {
    startLine: n.startLineNumber,
    endLine: n.endLineNumber
  };
}
function e$n(e) {
  return /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(e);
}
function byp(e, t) {
  return Im(e) ? e : t;
}
function Spr(e) {
  const t = e.data;
  return byp(e.composerId, WG(t) ? t.createdFromBackgroundAgent?.bcId : void 0);
}
function Unb(e) {
  return e$n(e) ? {
    uri: Ae.parse(e).toJSON()
  } : {
    path: e
  };
}
async function $nb(e, {
  agentId: t,
  path: n,
  range: i
}) {
  if (Qqt(n)) {
    await e.executeCommand(gEe, {
      path: n,
      pathOwnerAgentId: t,
      selection: ypr(i),
      splitRightInFullscreen: !0
    });
    return;
  }
  const r = NEo({
    bcId: t,
    absolutePath: n
  });
  r !== void 0 && (await e.executeCommand(gEe, {
    uri: r.toJSON(),
    selection: ypr(i),
    splitRightInFullscreen: !0
  }));
}
async function yyp(e) {
  const {
      composerDataHandle: t,
      instantiationService: n,
      path: i
    } = e,
    r = t.data.createdFromBackgroundAgent?.bcId ?? t.composerId;
  if (Qqt(i)) return {
    path: i,
    pathOwnerAgentId: r
  };
  const s = await Syp(e);
  switch (s.kind) {
    case "file":
      return {
        uri: s.uri.toJSON(),
        verifiedFile: s.verifiedFile,
        pathOwnerAgentId: r
      };
    case "unplaced":
      return {
        unplaced: {
          path: i,
          agentName: Hnb(n, s.cloudBcId)
        }
      };
    case "deferred":
      return {
        ...Unb(i),
        pathOwnerAgentId: r
      };
  }
}
async function Syp({
  composerDataHandle: e,
  composerFileService: t,
  instantiationService: n,
  path: i,
  workspaceContextService: r
}) {
  const s = await NHo({
    cloudWorkerFiles: !0,
    composerDataHandle: e,
    composerFileService: t,
    instantiationService: n,
    path: i,
    resolveCloudWorkerWorkspaceRootPath: a => n.invokeFunction(c => c.get(lar)).resolveWorkerWorkspaceRootPath(a, {
      timeoutMs: Cyp
    }),
    workspaceContextService: r
  });
  if (s) return {
    kind: "file",
    ...s
  };
  const o = Spr(e);
  return o !== void 0 && (kyp({
    cloudBcId: o,
    workspaceContextService: r
  }) !== void 0 || e$n(i) && Ae.parse(i).scheme === ft.file) ? {
    kind: "unplaced",
    cloudBcId: o
  } : {
    kind: "deferred"
  };
}
function Hnb(e, t) {
  try {
    const n = e.invokeFunction(i => i.get($f))?.getAgentHeader(t)?.name.value.trim();
    return n && n !== n$e ? n : "the agent";
  } catch {
    return "the agent";
  }
}
async function NHo({
  cloudWorkerFiles: e = !1,
  composerDataHandle: t,
  composerFileService: n,
  instantiationService: i,
  path: r,
  resolveCloudWorkerWorkspaceRootPath: s,
  workspaceContextService: o
}) {
  const a = e ? Spr(t) : void 0;
  if (e$n(r)) {
    const D = Ae.parse(r);
    if (a !== void 0 && D.scheme === ft.file) {
      const H = await OHo({
        bcId: a,
        absolutePath: D.path,
        resolveWorkspaceRootPath: s
      });
      return H ? {
        uri: H,
        verifiedFile: !1
      } : void 0;
    }
    if (!o.getWorkspaceFolder(D)) return {
      uri: D,
      verifiedFile: !1
    };
    const O = D.with({
      fragment: "",
      query: ""
    });
    return (await n.exists({
      uri: O,
      composerData: t.data
    })) ? {
      uri: d$e(D, t.data, o),
      verifiedFile: !1
    } : void 0;
  }
  const c = r.trim();
  if (!c) return;
  const l = t.data,
    u = i.invokeFunction(Vdr),
    h = kyp({
      cloudBcId: a,
      workspaceContextService: o
    });
  if (h !== void 0) {
    if (!su.isAbsolute(c)) return Wnb({
      bcId: h,
      relativePath: c,
      workingDirectory: Gnb(i, h),
      exists: L => n.exists({
        uri: L,
        composerData: l
      })
    });
    const D = await OHo({
      bcId: h,
      absolutePath: c,
      resolveWorkspaceRootPath: s
    });
    return D ? {
      uri: D,
      verifiedFile: !1
    } : void 0;
  }
  const p = D => a === void 0 || ZTh({
      bcId: a,
      uri: D
    }),
    g = await HUo(c, u),
    f = g && p(g) ? g : void 0,
    v = f ? void 0 : a,
    b = v === void 0 ? void 0 : await OHo({
      bcId: v,
      absolutePath: c,
      resolveWorkspaceRootPath: s
    });
  if (b) return {
    uri: b,
    verifiedFile: !1
  };
  const y = f ?? (await Dup(c, u)),
    w = y && p(y) ? y : void 0,
    E = w ?? o.resolveRelativePath(c),
    x = d$e(E, l, o);
  if (!p(x)) return;
  if (w && xc(x, E)) return {
    uri: x,
    verifiedFile: !0
  };
  const A = E.with({
    fragment: "",
    query: ""
  });
  if (await n.exists({
    uri: A,
    composerData: l
  })) return {
    uri: x,
    verifiedFile: !1
  };
}
function kyp({
  cloudBcId: e,
  workspaceContextService: t
}) {
  if (e === void 0) return;
  const n = t.getWorkspace().folders.map(i => i.uri);
  return XTh({
    bcId: e,
    folders: n
  }) === void 0 ? e : void 0;
}
async function OHo({
  bcId: e,
  absolutePath: t,
  resolveWorkspaceRootPath: n
}) {
  const i = PBn(e),
    r = zTh({
      bcId: e,
      absolutePath: t,
      workspaceRootPath: i
    });
  return r === void 0 || i !== void 0 || !n ? r : zTh({
    bcId: e,
    absolutePath: t,
    workspaceRootPath: await n(e)
  });
}
async function Wnb({
  bcId: e,
  relativePath: t,
  workingDirectory: n,
  exists: i
}) {
  const r = KTh({
      bcId: e,
      relativePath: t,
      workingDirectory: n
    }),
    s = KTh({
      bcId: e,
      relativePath: t
    });
  if (r !== void 0) {
    if (s === void 0 || xc(r, s)) return {
      uri: r,
      verifiedFile: !1
    };
    for (const o of [r, s]) if (await i(o)) return {
      uri: o,
      verifiedFile: !0
    };
    return {
      uri: r,
      verifiedFile: !1
    };
  }
}
function Gnb(e, t) {
  const n = e.invokeFunction(l => l.get($f))?.getAgentHeader(t),
    i = n?.transportRepoUrls?.value ?? [],
    r = l => i.find(u => BM(u) === BM(l)) ?? l,
    [s, ...o] = n?.trackedGitRepos.value ?? [],
    a = s?.repoUrl.value;
  if (a === void 0 || o.length === 0) return "";
  const c = [a, ...o.flatMap(l => l.repoUrl.value ?? [])].map(r);
  return su.relative(s.repoPath, eDo({
    workspaceRootPath: s.repoPath,
    repoName: rll(c)(c[0])
  }));
}
async function jnb({
  agentWorkspacePath: e,
  bcId: t,
  instantiationService: n
}) {
  if (e === void 0 || !nN(e)) return e;
  const i = await HUo(e, n.invokeFunction(Vdr));
  return i && ZTh({
    bcId: t,
    uri: i
  }) ? e : void 0;
}
async function wyp({
  canvasService: e,
  composerDataHandle: t,
  composerFileService: n,
  instantiationService: i,
  notificationService: r,
  openerService: s,
  options: o,
  path: a,
  pathService: c,
  range: l,
  resolveCloudCanvasSourceDirectory: u,
  workspaceContextService: h
}) {
  const p = t.data.createdFromBackgroundAgent?.bcId,
    g = p === void 0 ? void 0 : u?.(p),
    f = a.trim();
  if (f.length > 0) {
    const A = e$n(f) ? Ae.parse(f) : h.resolveRelativePath(f),
      M = await Lhr(A, h, c, {
        sourceDirectory: g
      });
    if (M?.kind === "bundle") return await e.openCanvasPath(M.canvasPath, {
      ownerAgentId: p,
      sourceResource: M.sourceResource
    }), !0;
  }
  const v = ypr(l),
    b = (await NHo({
      composerDataHandle: t,
      composerFileService: n,
      instantiationService: i,
      path: a,
      workspaceContextService: h
    }))?.uri;
  if (!b) return r.notify({
    severity: _i.Info,
    message: k(5266, null, a)
  }), !1;
  const y = await Lhr(b, h, c, {
    sourceDirectory: g
  });
  if (y !== void 0) return await e.openCanvasPath(y.canvasPath, {
    ownerAgentId: p,
    sourceResource: y.sourceResource
  }), !0;
  const w = v ? q3(b, v) : b,
    E = i.invokeFunction(A => ({
      fileService: A.get(Mi),
      editorService: A.get(hn),
      editorGroupsService: A.get(ys),
      prettyDialogService: A.get(m0)
    }));
  return (await E.fileService.exists(b)) ? (await Vgs({
    uri: w,
    services: {
      ...E,
      notificationService: r,
      workspaceContextService: h
    },
    openToSide: o?.openToSide
  }), !0) : (await BZ(s, w, o), !0);
}
var Cyp,
  Typ = W({
    "composerTranscriptToolRuntime.js"() {
      "use strict";

      I(), Sc(), A_(), hi(), ga(), Ui(), Qt(), YG(), Kw(), Q8e(), ut(), tr(), lo(), Wi(), rEo(), bNe(), N_(), lpe(), BFo(), a9(), bQi(), nzt(), _yp(), Tp(), Gc(), $i(), iT(), WR(), VUo(), L7n(), cae(), q1t(), Onb(), G7n(), Cyp = 3e3;
    }
  }),
  Eyp = W({
    "ComposerTranscript.css"() {}
  });
function FHo(e, t) {
  return {
    timeoutMs: e,
    signal: t,
    onTimeoutMessage: `Bitbucket Data Center request timed out after ${e} ms`
  };
}
function Vnb(e) {
  return Mfo(e) ? "timeout" : e instanceof Wo ? ps[e.code] : e instanceof Error ? e.name : typeof e;
}
function Iyp(e, t, n) {
  return {
    host: e,
    errorClass: Vnb(t),
    ...(n === void 0 ? {} : {
      requestId: n
    })
  };
}
function UZt(e) {
  return e.provider === "bitbucket" && e.gitEnterpriseUuid !== REi;
}
function qnb(e) {
  if (typeof e != "object" || e === null || Array.isArray(e)) return {};
  const t = {};
  for (const [n, i] of Object.entries(e)) n !== "" && typeof i == "string" && i !== "" && (t[n] = i);
  return t;
}
var xyp,
  BHo,
  Ayp = W({
    "bitbucketServerInstallations.js"() {
      "use strict";

      I(), Sc(), Ov(), fm(), xyp = 3e3, BHo = 25e3;
    }
  });
function t$n(e) {
  return e.provider === "github" && e.gitEnterpriseUuid === void 0;
}
function AHe(e) {
  return e.gitEnterpriseUuid ?? e.id;
}
function znb(e) {
  const t = {};
  for (const n of e) {
    const i = $Ho(n);
    i.length > 0 && (t[AHe(n.installation)] = i.map(String));
  }
  return t;
}
function Knb(e) {
  if (typeof e != "object" || e === null || Array.isArray(e)) return {};
  const t = {};
  for (const [n, i] of Object.entries(e)) Array.isArray(i) && i.every(r => typeof r == "string" && /^-?\d+$/.test(r)) && (t[n] = i);
  return t;
}
function Ynb(e) {
  const t = {};
  for (const n of e) UZt(n.installation) && (t[AHe(n.installation)] = n.installation.id);
  return t;
}
function Xnb(e, t = {}, n = {}) {
  const i = new Map();
  for (const r of e) {
    const s = Ryp(r.gitEnterpriseUuid, n),
      o = AHe(s);
    let a = i.get(o);
    a === void 0 && (a = {
      installation: s,
      repos: []
    }, i.set(o, a));
    const c = r.name.indexOf("/");
    a.repos.push({
      owner: c === -1 ? "" : r.name.slice(0, c),
      name: c === -1 ? r.name : r.name.slice(c + 1),
      htmlUrl: r.url.includes("://") ? r.url : `https://${r.url}`,
      repoNodeId: r.scmRepoNodeId ?? ""
    });
  }
  for (const r of Object.keys(t)) i.has(r) || i.set(r, {
    installation: Znb(r, n),
    repos: []
  });
  return [...i.entries()].map(([r, s]) => ({
    installation: s.installation,
    githubUsernames: [],
    repoResponses: [{
      repos: s.repos
    }, ...(t[r] ?? []).map(o => ({
      repos: [],
      installationId: BigInt(o),
      hasMoreRepos: !0
    }))]
  }));
}
function Znb(e, t) {
  return i$n.find(n => AHe(n) === e) ?? Ryp(e, t);
}
function Ryp(e, t) {
  if (e === void 0) {
    for (const r of i$n) if (r.id === "github.com") return r;
    throw new Error("github.com is missing from STATIC_SCM_PROVIDER_INSTALLATIONS");
  }
  const n = i$n.find(r => r.gitEnterpriseUuid === e);
  if (n !== void 0) return n;
  const i = Object.hasOwn(t, e) ? t[e] : void 0;
  return i !== void 0 ? kpr({
    uuid: e,
    hostname: i
  }, "bitbucket", "all") : {
    id: e,
    provider: "github",
    gitEnterpriseUuid: e,
    repositoryFetchMode: "paged"
  };
}
function Qnb(e, t, n) {
  const i = new Map(n.map(c => [AHe(c.installation), c])),
    r = [];
  let s, o;
  for (const [c, l] of t.entries()) {
    const u = e[c];
    if (l.status === "fulfilled" && l.value.status === "success") {
      r.push({
        installation: u,
        githubUsernames: l.value.githubUsernames,
        repoResponses: l.value.repoResponses
      });
      continue;
    }
    const h = l.status === "rejected" ? l.reason : new Error(`${u.id} repository access failed`);
    o ??= h, t$n(u) && (s = h);
    const p = i.get(AHe(u));
    p !== void 0 && r.push({
      ...p,
      installation: u
    });
  }
  const a = new Set(e.map(c => AHe(c)));
  for (const c of n) a.has(AHe(c.installation)) || r.push(c);
  return {
    partitions: r,
    githubDotcomError: s,
    firstError: o
  };
}
async function Jnb(e) {
  const [t, n] = await Promise.all([tib(e), nib(e)]);
  return [...i$n, ...t.map(i => kpr(i, "github", "paged")), ...n.map(i => kpr(i, "gitlab", "all"))];
}
async function eib(e) {
  return (await iib(e)).map(t => kpr(t, "bitbucket", "all"));
}
function kpr(e, t, n) {
  return {
    id: e.hostname !== "" ? e.hostname : e.uuid,
    provider: t,
    gitEnterpriseUuid: e.uuid,
    repositoryFetchMode: n
  };
}
async function UHo(e) {
  try {
    return ((await e()) ?? []).filter(t => t.uuid !== "");
  } catch {
    return [];
  }
}
function tib(e) {
  return UHo(async () => (await e.listGithubEnterpriseApps?.(new mao()))?.apps);
}
function nib(e) {
  return UHo(async () => (await e.listGitlabEnterpriseInstances?.(new gao()))?.instances);
}
function iib(e) {
  return UHo(() => Dhe(async t => (await e.listBitbucketServerInstances?.(new fao(), {
    signal: t
  }))?.instances, FHo(BHo)));
}
function rib(e, t) {
  return t$n(e) || t.githubConnected ? !1 : !t.installations.some(n => (n.repos?.length ?? 0) > 0);
}
function sib(e) {
  const t = new Map();
  for (const n of e) for (const i of n.repoResponses) for (const r of i.repos) r.htmlUrl !== "" && t.set(r.htmlUrl, n.installation.provider);
  return t;
}
function wpr(e, t) {
  if (e.repositoryFetchMode !== "all") return;
  const n = t.map(s => s.accessError).filter(s => s !== void 0 && s !== ""),
    i = n.find(s => !Oyp.has(s));
  if (i !== void 0) throw new Tpr(`${e.id} repository access failed: ${i}`);
  const r = n[0];
  if (r !== void 0) throw new Error(`${e.id} repository access failed: ${r}`);
}
async function Myp(e, t, n, i) {
  const r = new pA(n$n),
    s = await Promise.allSettled(n.map(c => r.queue(async () => {
      if (!c.hasMoreRepos) return {
        repos: c.repos ?? [],
        accessError: c.accessError,
        installationId: c.installationId
      };
      const l = await e.fetchAllInstallationRepos(new qVi({
        installationId: c.installationId,
        totalPages: c.totalPages,
        includeAllTeamOwnedRepos: i?.includeTeamOwnedRepos,
        gheApplication: t.gitEnterpriseUuid
      }), i?.signal === void 0 ? void 0 : {
        signal: i.signal
      });
      return wpr(t, [l]), {
        repos: l.repos,
        accessError: l.accessError,
        installationId: c.installationId,
        hasMoreRepos: l.hasMoreRepos
      };
    }))),
    o = s.find(c => c.status === "rejected" && c.reason instanceof Tpr);
  if (o !== void 0) throw o.reason;
  const a = s.find(c => c.status === "rejected");
  if (a !== void 0) throw a.reason;
  return s.flatMap(c => c.status === "fulfilled" ? [c.value] : []);
}
async function oib(e, t, n, i) {
  return i?.expandIncomplete === "installation-pages" ? aib(e, n, t.gitEnterpriseUuid, i) : Myp(e, t, n.map(r => ({
    installationId: r,
    hasMoreRepos: !0,
    repos: []
  })), i);
}
async function aib(e, t, n, i) {
  if (e.getInstallationRepos === void 0) throw new Error("getInstallationRepos is required to page incomplete installations");
  const r = e.getInstallationRepos,
    s = i?.signal === void 0 ? void 0 : {
      signal: i.signal
    },
    o = new pA(n$n);
  return Promise.all(t.map(a => o.queue(async () => {
    const c = [];
    let l = Cpr,
      u = !1;
    for (let h = 0; h < Nyp && !i?.shouldAbort?.(); h++) {
      const p = await r(new yOn({
        installationId: a,
        startPage: l,
        pageSize: HHo,
        gheApplication: n
      }), s);
      if (i?.shouldAbort?.() || (c.push(...p.repos), u = p.hasMore, !p.hasMore)) break;
      l += 1;
    }
    return {
      repos: c,
      installationId: a,
      hasMoreRepos: u
    };
  })));
}
async function cib(e, t, n, i) {
  const r = [],
    s = [];
  for (const a of n) {
    if (a.hasMoreRepos) {
      s.push(a.installationId);
      continue;
    }
    r.push({
      repos: a.repos ?? [],
      accessError: a.accessError,
      installationId: a.installationId
    });
  }
  if (s.length === 0) return r;
  const o = await oib(e, t, s, i);
  return [...r, ...o];
}
function Dyp(e) {
  return {
    repos: [],
    installationId: e,
    hasMoreRepos: !0
  };
}
async function lib(e, t, n, i, r) {
  const s = e.getInstallationRepos;
  if (s === void 0) throw new Error("getInstallationRepos is required to probe installation repo counts");
  const o = r?.signal === void 0 ? void 0 : {
      signal: r.signal
    },
    a = new pA(n$n);
  return Promise.all(n.map(c => a.queue(async () => {
    const l = c.repos ?? [];
    if (l.length > i) return Dyp(c.installationId);
    if (!c.hasMoreRepos) return {
      repos: l,
      accessError: c.accessError,
      installationId: c.installationId
    };
    const u = await s(new yOn({
      installationId: c.installationId,
      startPage: Cpr,
      pageSize: i + 1,
      gheApplication: t.gitEnterpriseUuid
    }), o);
    return wpr(t, [u]), u.repos.length > i || u.hasMore ? Dyp(c.installationId) : {
      repos: u.repos,
      accessError: u.accessError,
      installationId: c.installationId
    };
  })));
}