var yH,
  e5o,
  Fcr,
  dQh,
  Irt,
  f2e = W({
    "canvasService.js"() {
      "use strict";

      I(), Rcr(), Sc(), Fo(), gn(), Ov(), Lr(), Ct(), Ui(), Qt(), we(), Wi(), wi(), B$_(), Il(), ul(), lo(), di(), Mn(), nt(), ii(), OR(), B2(), S2(), m2e(), Pcr(), z$_(), dir(), jr(), em(), $i(), Gc(), ea(), wo(), Vn(), Tu(), UR(), XBo(), Ks(), fm(), $u(), Ocr(), Ul(), Cw(), Bv(), yH = vn("canvasService"), e5o = 12e4, Fcr = 3e4, dQh = [1e3, 2e3], Irt = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
          super(), this.commandService = e, this.structuredLogService = t, this.editorService = s, this.editorGroupsService = o, this.analyticsService = a, this.cursorAuthenticationService = c, this.storageService = l, this.fileService = u, this.uriIdentityService = h, this.workspaceContextService = p, this.pathService = g, this.hostService = f, this.experimentService = v, this.openerService = b, this.cloudCanvasNotFoundRetryDelaysMs = dQh, this._providerReadyResolvers = [], this.canvasSessionsByPath = new Map(), this.cloudCanvasResolveFlights = this._register(new fo()), this.cloudCanvasContentRevisions = new Map(), this.cloudCanvasBundleCache = new Map(), this._onCanvasError = this._register(new be()), this.onCanvasError = this._onCanvasError.event, this._canvasErrors = new Map(), this._onCanvasErrorCleared = this._register(new be()), this.onCanvasErrorCleared = this._onCanvasErrorCleared.event, this.cloudCanvasIndexes = this._register(new fo()), this._mergedCanvasIndexSnapshot = g2e, this._isGlass = !!n.isGlass, this._providerWaitTimeoutMs = n.enableSmokeTestDriver ? 9e4 : 1e4, this.urlResolver = this._register(new iQh(n, i, r, this.structuredLogService)), this.canvasIndex = this._register(new cQh(this.fileService, this.uriIdentityService, async () => {
            const y = this.workspaceContextService.getWorkspace();
            return Vzt(y, this.pathService);
          }, It.any(this.workspaceContextService.onDidChangeWorkbenchState, this.workspaceContextService.onDidChangeWorkspaceFolders))), this.userCanvasIndex = this._register(new JBo({
            focus: this.hostService,
            query: y => this.queryUserCanvasIndex(y),
            uriIdentityService: this.uriIdentityService,
            focusedIntervalMs: 3e4,
            unfocusedIntervalMs: 6e4,
            maxIntervalMs: 6e4,
            isCancellation: y => $2(y) || Ia(y)
          })), this.onDidChangeCanvasIndex = It.map(It.any(this.canvasIndex.onDidChange, this.userCanvasIndex.onDidChange), () => this.getCanvasIndexSnapshot()), this.onDidChangeUserCanvasIndex = this.userCanvasIndex.onDidChange;
        }
        getCanvasError(e) {
          return this._canvasErrors.get(e);
        }
        fireCanvasError(e) {
          this._canvasErrors.set(e.canvasId, e), this._onCanvasError.fire(e);
        }
        fireCanvasErrorCleared(e) {
          this._canvasErrors.delete(e), this._onCanvasErrorCleared.fire(e);
        }
        getCanvasIndexSnapshot() {
          const e = nH_(this.canvasIndex.getSnapshot(), this.userCanvasIndex.getSnapshot());
          return ZBo(this._mergedCanvasIndexSnapshot, e, this.uriIdentityService) ? this._mergedCanvasIndexSnapshot : (this._mergedCanvasIndexSnapshot = e, e);
        }
        getUserCanvasIndexSnapshot() {
          return this.userCanvasIndex.getSnapshot();
        }
        getCachedUserStoreId() {
          return this._cachedUserStoreId;
        }
        async resolveUserStoreId() {
          if (this._cachedUserStoreId !== void 0) return this._cachedUserStoreId;
          if (this.rememberUserStoreIdFromSnapshot(this.userCanvasIndex.getSnapshot()), this._cachedUserStoreId !== void 0) return this._cachedUserStoreId;
          try {
            const t = await (await this.cursorAuthenticationService.dashboardClient()).listUserCanvases(new aqi({
              pageSize: 1,
              pageToken: ""
            }), {
              headers: git(!0)
            });
            this.rememberUserStoreId(t.canvases[0]?.storeId);
          } catch {}
          return this._cachedUserStoreId;
        }
        async resolveUserCloudCanvasAddress(e) {
          const t = sQh(this.userCanvasIndex.getSnapshot(), e);
          if (t !== void 0) return this.rememberUserStoreId(t.storeId), t;
          const n = await this.resolveUserStoreId();
          if (n !== void 0) return zYt({
            storeId: n,
            canvasId: e
          });
        }
        async queryUserCanvasIndex(e) {
          if (e.throwIfAborted(), !this.experimentService.checkFeatureGate($Ee, {
            disableExposureLog: !0
          })) return {
            status: "ready",
            entries: []
          };
          try {
            const t = await this.resolveUserStoreCanvasesDir();
            if (e.throwIfAborted(), t !== void 0 && (await this.fileService.exists(t))) {
              const n = await Z$_({
                fileService: this.fileService,
                canvasesDir: t,
                signal: e
              });
              let i = {
                  status: "unavailable"
                },
                r = !1;
              try {
                i = await this.queryUserCanvasIndexViaRpc(e);
              } catch (o) {
                if ($2(o) || e.aborted) throw o;
                r = !0;
              }
              const s = Q$_(n, i);
              return this.rememberUserStoreIdFromSnapshot(s), r ? {
                snapshot: s,
                shouldBackoff: !0
              } : s;
            }
            return await this.queryUserCanvasIndexViaRpc(e);
          } catch (t) {
            if ($2(t) || e.aborted) throw t;
            return {
              status: "unavailable"
            };
          }
        }
        async resolveAgentStoreScopePath(e) {
          let t;
          try {
            t = await this.commandService.executeCommand(mEi, {
              agentId: e.agentId,
              mount: e.mount
            });
          } catch {
            return;
          }
          const n = t?.scopes?.find(i => i.scope === e.scope)?.path;
          return n !== void 0 && n.length > 0 ? n : void 0;
        }
        async resolveUserStoreCanvasesDir() {
          const e = await this.resolveAgentStoreScopePath({
            agentId: "",
            mount: "self",
            scope: "user"
          });
          if (e !== void 0) return Zr(Ae.file(e), W9t);
        }
        rememberUserStoreId(e) {
          e === void 0 || !mzi(e) || (this._cachedUserStoreId = e);
        }
        rememberUserStoreIdFromSnapshot(e) {
          if (e.status === "ready") for (const t of e.entries) {
            const n = UEe(t.file.path);
            if (n !== void 0) {
              this.rememberUserStoreId(n.storeId);
              return;
            }
          }
        }
        async resolveUserStoreReplicaSource(e) {
          const t = this.userCanvasIndex.getSnapshot();
          if (t.status === "ready") {
            for (const r of t.entries) if (Ert(r.file.path)?.canvasId === e.canvasId) return r.file.path;
          }
          const n = await this.resolveUserStoreCanvasesDir();
          if (n === void 0) return;
          const i = Zr(n, e.canvasId, Dcr);
          return (await this.fileService.exists(i)) ? i.fsPath : void 0;
        }
        async queryUserCanvasIndexViaRpc(e) {
          const t = await this.cursorAuthenticationService.dashboardClient(),
            n = [];
          let i = "";
          for (let r = 0; r < Irt.USER_CANVAS_LIST_MAX_PAGES; r++) {
            e.throwIfAborted();
            const s = await t.listUserCanvases(new aqi({
              pageSize: Irt.USER_CANVAS_LIST_PAGE_SIZE,
              pageToken: i
            }), {
              signal: e,
              headers: git(!0)
            });
            for (const a of s.canvases) {
              this.rememberUserStoreId(a.storeId);
              const c = J$_({
                storeId: a.storeId,
                canvasId: a.canvasId,
                title: a.title,
                updatedAt: a.updatedAt
              });
              c !== void 0 && n.push(c);
            }
            const o = s.nextPageToken?.trim() ?? "";
            if (o.length === 0) break;
            i = o;
          }
          return {
            status: "ready",
            entries: n
          };
        }
        getCloudCanvasIndex({
          ownerAgentId: e,
          sourceDirectory: t
        }) {
          const n = `${e}\0${this.uriIdentityService.extUri.getComparisonKey(t)}`;
          let i = this.cloudCanvasIndexes.get(n);
          return i !== void 0 || (i = new JBo({
            focus: this.hostService,
            query: async r => {
              r.throwIfAborted();
              const s = await this.resolveAgentStoreScopePath({
                agentId: e,
                mount: "peer",
                scope: "agent"
              });
              if (r.throwIfAborted(), s === void 0) return {
                status: "ready",
                entries: []
              };
              const o = this.workspaceContextService.resolveRelativePath(s),
                a = Ae.joinPath(o, "artifacts", ...Uul.split("/"));
              return Y$_({
                fileService: this.fileService,
                bundleDirectory: a,
                sourceDirectory: t,
                signal: r
              });
            },
            uriIdentityService: this.uriIdentityService
          }), this.cloudCanvasIndexes.set(n, i)), i;
        }
        registerCanvasServerProvider(e) {
          this.canvasServerProvider = e;
          for (const t of this._providerReadyResolvers) t();
          return this._providerReadyResolvers = [], en(() => {
            this.canvasServerProvider === e && (this.canvasServerProvider = void 0);
          });
        }
        waitForProvider(e) {
          return this.canvasServerProvider ? Promise.resolve(!0) : new Promise(t => {
            const n = setTimeout(() => t(!1), e);
            this._providerReadyResolvers.push(() => {
              clearTimeout(n), t(!0);
            });
          });
        }
        resolveManagedCanvasPath(e) {
          const t = jV(e);
          if (!(!PEi(t) || !Vue(t))) return t;
        }
        logCanvasOpenFailure(e) {
          BA_(this.structuredLogService, e);
        }
        async getManagedCanvasesDirectory() {
          const e = this.workspaceContextService.getWorkspace(),
            t = await Vzt(e, this.pathService);
          return await this.fileService.createFolder(t), t;
        }
        async createManagedCanvasFile(e, t) {
          const n = await this.getManagedCanvasesDirectory(),
            i = lQh(e),
            r = await rH_(this.fileService, n, i),
            s = r.fsPath;
          if (!Vue(s)) throw new Error(`Refusing to write canvas file at non-managed path: ${s}`);
          return await this.fileService.createFile(r, Ai.fromString(t)), {
            path: s,
            resource: r
          };
        }
        async ensureManagedCanvasFile(e, t) {
          const n = await this.getManagedCanvasesDirectory(),
            i = uQh(n, e),
            r = i.fsPath;
          if (!Vue(r)) throw new Error(`Refusing to write canvas file at non-managed path: ${r}`);
          let s = !0;
          if (await this.fileService.exists(i)) try {
            s = (await this.fileService.readFile(i)).value.toString() !== t;
          } catch {
            s = !0;
          }
          return s && (await this.fileService.createFile(i, Ai.fromString(t), {
            overwrite: !0
          })), {
            path: r,
            resource: i
          };
        }
        async writeManagedCanvasDataFile(e, t) {
          if (!Vue(e.fsPath)) throw new Error(`Refusing to write canvas data beside non-managed path: ${e.fsPath}`);
          const n = e.with({
              path: Ful(e.path)
            }),
            i = `${JSON.stringify(t, null, 2)}
`;
          (await this.fileService.exists(n)) ? await this.fileService.writeFile(n, Ai.fromString(i)) : await this.fileService.createFile(n, Ai.fromString(i), {
            overwrite: !0
          });
        }
        async openCanvasPath(e, t) {
          const n = UEe(e);
          if (n !== void 0) return this.openCloudCanvas(n);
          const i = Date.now(),
            r = this.resolveManagedCanvasPath(e);
          if (!r) return this.logCanvasOpenFailure({
            failureReason: eKt.InvalidCanvasPath
          }), !1;
          if (this._isGlass) {
            try {
              if ((await this.commandService.executeCommand("glass.openCanvasTab", {
                canvasPath: r,
                ownerAgentId: t?.ownerAgentId,
                sourceAgentId: t?.ownerAgentId,
                sourceResource: t?.sourceResource?.toString(),
                cloudCanvasTitle: t?.cloudCanvasTitle,
                local: t?.local,
                splitRightInFullscreen: !0
              })) === !1) return FA(this.structuredLogService, "Canvas open skipped: no tab surface available"), !1;
            } catch {
              return this.logCanvasOpenFailure({
                failureReason: eKt.BrowserOpenFailed
              }), !1;
            }
            const o = Date.now() - i;
            return cye(this.structuredLogService, "Canvas opened successfully", {
              durationMs: o,
              viewMode: "glass"
            }), this.analyticsService.trackEvent("canvas_opened", {
              viewMode: "glass",
              durationMs: o,
              cloud: zBo(r)
            }), !0;
          }
          try {
            const o = new wpe(r, t),
              a = this.findCanvasEditorsForPath(r, t?.ownerAgentId).filter(({
                editor: h
              }) => h.resource?.toString() !== o.resource.toString()),
              [c, ...l] = a,
              u = c !== void 0 ? this.editorGroupsService.getGroup(c.groupId) : void 0;
            c !== void 0 && u !== void 0 && (await u.replaceEditors([{
              editor: c.editor,
              replacement: o,
              options: {
                pinned: !0
              }
            }]), l.length > 0 && (await this.editorService.closeEditors(l))), await this.editorService.openEditor(o, {
              pinned: !0,
              revealIfOpened: !0,
              revealIfVisible: !0
            }, u ?? f1);
          } catch {
            return this.logCanvasOpenFailure({
              failureReason: eKt.BrowserOpenFailed
            }), !1;
          }
          const s = Date.now() - i;
          return cye(this.structuredLogService, "Canvas opened successfully", {
            durationMs: s,
            viewMode: "classic"
          }), this.analyticsService.trackEvent("canvas_opened", {
            viewMode: "classic",
            durationMs: s,
            cloud: zBo(r)
          }), !0;
        }
        findCanvasEditorsForPath(e, t) {
          const n = new wpe(e, {
            ownerAgentId: t
          });
          try {
            const i = [];
            for (const r of this.editorGroupsService.groups) for (const s of r.editors) s instanceof wpe && s.matches(n) && i.push({
              groupId: r.id,
              editor: s
            });
            return i;
          } finally {
            n.dispose();
          }
        }
        async openCloudCanvas(e) {
          if (!this.experimentService.checkFeatureGate($Ee, {
            disableExposureLog: !0
          })) return FA(this.structuredLogService, "Cloud canvas open skipped: feature gate off"), !1;
          const t = Date.now(),
            n = await this.resolveUserStoreReplicaSource(e);
          if (n !== void 0) return this.openCanvasPath(n, {
            cloudCanvasTitle: this.cloudCanvasTitleFromIndex(n)
          });
          const i = this._isGlass ? "glass" : "classic";
          try {
            if (this._isGlass) {
              const s = kpe(e),
                o = this.cloudCanvasTitleFromIndex(s);
              if ((await this.commandService.executeCommand("glass.openCanvasTab", {
                canvasPath: s,
                ...(o !== void 0 ? {
                  cloudCanvasTitle: o
                } : {}),
                splitRightInFullscreen: !0
              })) === !1) return FA(this.structuredLogService, "Cloud canvas open skipped: no tab surface available"), !1;
            } else {
              const s = new wpe(void 0, {
                  cloudCanvasAddress: e
                }),
                a = (await this.editorService.openEditor(s, {
                  pinned: !0,
                  revealIfOpened: !0,
                  revealIfVisible: !0
                }, f1))?.input;
              a instanceof wpe && a !== s && (s.dispose(), a.bumpPreviewEpoch());
            }
          } catch {
            return this.logCanvasOpenFailure({
              failureReason: eKt.BrowserOpenFailed
            }), !1;
          }
          const r = Date.now() - t;
          return cye(this.structuredLogService, "Cloud canvas opened", {
            canvasId: e.canvasId,
            viewMode: i,
            durationMs: r
          }), this.analyticsService.trackEvent("canvas_opened", {
            viewMode: i,
            durationMs: r,
            cloud: !0
          }), !0;
        }
        cloudCanvasTitleFromIndex(e) {
          const t = this.getCanvasIndexSnapshot();
          if (t.status !== "ready") return;
          const n = t.entries.find(i => Rvt(i.file.path, e))?.name.trim();
          return n !== void 0 && n.length > 0 ? n : void 0;
        }
        async resolveCloudCanvasTitle(e) {
          try {
            if (!this.experimentService.checkFeatureGate($Ee, {
              disableExposureLog: !0
            })) return;
            const t = await this.cursorAuthenticationService.dashboardClient();
            return (await op(t.getCanvasMetadata(new cqi({
              storeId: e.storeId,
              canvasId: e.canvasId
            })), Fcr))?.metadata?.title?.trim() || void 0;
          } catch {
            return;
          }
        }
        async resolveCloudCanvasShareState(e) {
          try {
            if (!this.experimentService.checkFeatureGate($Ee, {
              disableExposureLog: !0
            })) return null;
            const t = await this.cursorAuthenticationService.dashboardClient(),
              i = (await op(t.getCanvasMetadata(new cqi({
                storeId: e.storeId,
                canvasId: e.canvasId
              })), Fcr))?.metadata;
            return i === void 0 ? null : F$_(i.toJson());
          } catch {
            return null;
          }
        }
        async setCloudCanvasVisibility(e, t) {
          switch ((await (await this.cursorAuthenticationService.dashboardClient()).setCanvasVisibility(new suo({
            storeId: e.storeId,
            canvasId: e.canvasId,
            visibility: sH_(t)
          }))).visibility) {
            case RLe.PRIVATE:
              return "private";
            case RLe.TEAM_VIEW:
              return "team-view";
            case RLe.PUBLIC:
              return "public";
            default:
              throw new Error("Unexpected canvas visibility in server echo");
          }
        }
        async deleteCloudCanvas(e) {
          await (await this.cursorAuthenticationService.dashboardClient()).deleteCanvas(new cuo({
            storeId: e.storeId,
            canvasId: e.canvasId
          })), this.userCanvasIndex.requestRefresh();
        }
        requestUserCanvasIndexRefresh() {
          this.userCanvasIndex.requestRefresh();
        }
        async openCloudCanvasWithFallback(e) {
          try {
            if (!this.experimentService.checkFeatureGate($Ee, {
              disableExposureLog: !1
            })) return FA(this.structuredLogService, "Cloud canvas open skipped: feature gate off"), !1;
          } catch {
            return !1;
          }
          if (await this.openCloudCanvas(e)) return !0;
          try {
            return await this.openerService.open(Ae.parse(mpo(e)), {
              openExternal: !0
            }), !0;
          } catch {
            return !1;
          }
        }
        peekCloudCanvasBundle(e) {
          return this.cloudCanvasBundleCache.get(kpe(e));
        }
        async resolveCloudCanvasBundle(e, t = ur.None, n) {
          const i = kpe(e);
          let r = this.cloudCanvasResolveFlights.get(i);
          if (n !== void 0) {
            const s = this.cloudCanvasContentRevisions.get(i);
            s === void 0 ? (this.cloudCanvasContentRevisions.set(i, n), r?.isInFlight === !0 && r.invalidate()) : n > s && (this.cloudCanvasContentRevisions.set(i, n), r?.invalidate());
          }
          return r === void 0 && (r = new MTe(), this.cloudCanvasResolveFlights.set(i, r)), BP(r.run(async s => {
            const o = await this.doResolveCloudCanvasBundle(e);
            return s.throwIfStale(), o.status === "ready" && this.cloudCanvasBundleCache.set(i, o), o;
          }), t);
        }
        async doResolveCloudCanvasBundle(e) {
          const t = Date.now();
          if (!this.experimentService.checkFeatureGate($Ee, {
            disableExposureLog: !0
          })) return {
            status: "error",
            reason: "gate_off"
          };
          let n;
          for (let s = 0;; s++) try {
            const o = await this.cursorAuthenticationService.dashboardClient();
            n = await op(o.getCanvasPayload(new ruo({
              storeId: e.storeId,
              canvasId: e.canvasId
            })), Fcr);
            break;
          } catch (o) {
            const a = iH_(o);
            if (a === "not_found" && s < this.cloudCanvasNotFoundRetryDelaysMs.length) {
              await $l(this.cloudCanvasNotFoundRetryDelaysMs[s]);
              continue;
            }
            return FA(this.structuredLogService, "Cloud canvas resolve failed: fetch", {
              canvasId: e.canvasId,
              reason: a,
              errorName: o instanceof Error ? o.name : "unknown"
            }), {
              status: "error",
              reason: a
            };
          }
          if (n === void 0) return FA(this.structuredLogService, "Cloud canvas resolve failed: fetch timeout", {
            canvasId: e.canvasId,
            waitedMs: Date.now() - t
          }), {
            status: "error",
            reason: "fetch_failed"
          };
          const i = n.metadata;
          if (i === void 0 || i.storeId !== e.storeId || i.canvasId.toLowerCase() !== e.canvasId) return FA(this.structuredLogService, "Cloud canvas resolve failed: response identity mismatch", {
            canvasId: e.canvasId
          }), {
            status: "error",
            reason: "fetch_failed"
          };
          const r = n.renderBundleGzip;
          if (r.byteLength > QZh) return {
            status: "error",
            reason: "too_large"
          };
          if (!U$_(r)) return {
            status: "error",
            reason: "invalid_bundle"
          };
          if (!this.canvasServerProvider && (!(await this.waitForProvider(this._providerWaitTimeoutMs)) || !this.canvasServerProvider)) return FA(this.structuredLogService, "Cloud canvas resolve failed: provider timeout", {
            canvasId: e.canvasId,
            waitedMs: Date.now() - t
          }), {
            status: "error",
            reason: "provider_unavailable"
          };
          try {
            const s = await this.canvasServerProvider.stageCloudCanvasBundle(r);
            return cye(this.structuredLogService, "Cloud canvas bundle resolved", {
              canvasId: e.canvasId,
              durationMs: Date.now() - t
            }), {
              status: "ready",
              bundle: {
                file: G$_(e, s),
                title: i.title?.trim() || void 0
              }
            };
          } catch (s) {
            return FA(this.structuredLogService, "Cloud canvas resolve failed: staging exception", {
              canvasId: e.canvasId,
              errorName: s instanceof Error ? s.name : "unknown"
            }), {
              status: "error",
              reason: "provider_unavailable"
            };
          }
        }
        async registerCanvasSession(e) {
          const t = Date.now();
          let n = !1;
          if (!this.canvasServerProvider && (n = !0, !(await this.waitForProvider(this._providerWaitTimeoutMs)) || !this.canvasServerProvider)) {
            FA(this.structuredLogService, "Canvas session acquire failed: provider timeout", {
              waitedMs: Date.now() - t
            });
            return;
          }
          let i;
          try {
            const r = await this.canvasServerProvider.registerCanvas(e);
            if (!r.canvasId) {
              FA(this.structuredLogService, "Canvas session acquire failed: registration returned no id");
              return;
            }
            i = r.canvasId;
            const s = await this.canvasServerProvider.getCanvasUrl(i);
            if (!s) {
              FA(this.structuredLogService, "Canvas session acquire failed: no URL returned", {
                canvasId: i
              }), await this.destroyCanvas(i).catch(() => {});
              return;
            }
            const o = await this.urlResolver.getCanvasUrl(i, s),
              a = i;
            return cye(this.structuredLogService, "Canvas session acquired", {
              canvasId: a,
              durationMs: Date.now() - t,
              waitedForProvider: n
            }), {
              canvasId: a,
              url: o
            };
          } catch {
            i && (await this.destroyCanvas(i).catch(() => {})), FA(this.structuredLogService, "Canvas session acquire failed: exception", {
              canvasId: i,
              durationMs: Date.now() - t
            });
            return;
          }
        }
        async acquireSession(e, t) {
          const n = t?.kind ?? "source",
            i = `${n}:${Lul(e)}`;
          for (;;) {
            let r = this.canvasSessionsByPath.get(i);
            if (r?.teardownPromise) {
              await r.teardownPromise.catch(() => {});
              continue;
            }
            r || (r = {
              registrationPromise: this.registerCanvasSession({
                kind: n,
                path: e
              }),
              referenceCount: 0,
              teardownPromise: void 0
            }, this.canvasSessionsByPath.set(i, r));
            const s = await r.registrationPromise;
            if (!s) {
              this.canvasSessionsByPath.get(i) === r && this.canvasSessionsByPath.delete(i);
              return;
            }
            if (r.teardownPromise) {
              await r.teardownPromise.catch(() => {});
              continue;
            }
            r.referenceCount++;
            let o = !1;
            return {
              canvasId: s.canvasId,
              url: s.url,
              dispose: async () => {
                if (o || (o = !0, r.referenceCount--, r.referenceCount > 0)) return;
                const a = this.destroyCanvas(s.canvasId).finally(() => {
                  this.canvasSessionsByPath.get(i) === r && this.canvasSessionsByPath.delete(i);
                });
                r.teardownPromise = a, await a;
              }
            };
          }
        }
        async getInlinePreviewUrl(e) {
          const t = Date.now(),
            n = this.resolveManagedCanvasPath(e);
          if (!n) {
            FA(this.structuredLogService, "Canvas inline preview skipped: invalid path");
            return;
          }
          if (!this.canvasServerProvider && (!(await this.waitForProvider(3e3)) || !this.canvasServerProvider)) {
            FA_(this.structuredLogService, "Canvas inline preview failed: provider timeout", {
              waitedMs: Date.now() - t
            });
            return;
          }
          try {
            const r = await this.canvasServerProvider.registerCanvas({
              kind: "source",
              path: n
            });
            if (!r.canvasId) {
              FA(this.structuredLogService, "Canvas inline preview failed: registration returned no id");
              return;
            }
            const s = await this.canvasServerProvider.getCanvasUrl(r.canvasId, !0);
            if (!s) {
              FA(this.structuredLogService, "Canvas inline preview failed: no URL", {
                canvasId: r.canvasId
              });
              return;
            }
            return await this.urlResolver.getCanvasUrl(r.canvasId, s);
          } catch (r) {
            FA(this.structuredLogService, "Canvas inline preview failed: exception", {
              durationMs: Date.now() - t,
              errorName: r instanceof Error ? r.name : "unknown"
            });
            return;
          }
        }
        async destroyCanvas(e) {
          if (!this.canvasServerProvider) {
            await this.urlResolver.disposeCanvasTunnel(e), FA(this.structuredLogService, "Canvas destroy skipped: no provider", {
              canvasId: e
            });
            return;
          }
          try {
            await this.canvasServerProvider.destroyCanvas(e), cye(this.structuredLogService, "Canvas destroyed", {
              canvasId: e
            });
          } finally {
            await this.urlResolver.disposeCanvasTunnel(e);
          }
        }
        async shareCanvas(e, t, n = ur.None) {
          const i = Date.now(),
            r = jV(e);
          if (!this.canvasServerProvider && (!(await this.waitForProvider(this._providerWaitTimeoutMs)) || !this.canvasServerProvider)) return FA(this.structuredLogService, "Canvas shareCanvas failed: provider timeout", {
            waitedMs: Date.now() - i
          }), {
            kind: "failure",
            reason: "provider_unavailable"
          };
          const s = this.canvasServerProvider;
          let o = !1;
          try {
            const a = await BP(op(Promise.resolve(s.shareCanvas(r, t, n)), e5o, () => {
              o = !0, FA(this.structuredLogService, "Canvas shareCanvas failed: operation timeout", {
                durationMs: Date.now() - i,
                timeoutMs: e5o
              });
            }), n);
            return a === void 0 ? n.isCancellationRequested ? (FA(this.structuredLogService, "Canvas shareCanvas failed: cancelled", {
              durationMs: Date.now() - i
            }), {
              kind: "failure",
              reason: "cancelled"
            }) : o ? {
              kind: "failure",
              reason: "timed_out"
            } : {
              kind: "failure",
              reason: "provider_unavailable"
            } : {
              kind: "success",
              result: a
            };
          } catch (a) {
            return Ia(a) || a instanceof Ml ? (FA(this.structuredLogService, "Canvas shareCanvas failed: cancelled", {
              durationMs: Date.now() - i
            }), {
              kind: "failure",
              reason: "cancelled"
            }) : (FA(this.structuredLogService, "Canvas shareCanvas failed: exception", {
              durationMs: Date.now() - i,
              errorName: a instanceof Error ? a.name : "unknown"
            }), {
              kind: "failure",
              reason: "provider_unavailable",
              message: q$_(a)
            });
          }
        }
        async deleteCanvasShare(e) {
          try {
            await (await this.cursorAuthenticationService.dashboardClient()).deleteSharedCanvas(new nuo({
              shareId: e
            })), cye(this.structuredLogService, "Deleted shared canvas", {
              shareId: e
            });
          } catch (t) {
            const n = t instanceof Error ? t.name : "unknown";
            throw FA(this.structuredLogService, "Canvas deleteCanvasShare failed", {
              shareId: e,
              errorName: n
            }), t;
          }
        }
        async lookupShareForCanvas(e) {
          const t = jV(e);
          let n;
          try {
            const i = await this.cursorAuthenticationService.getAccessToken();
            if (i === void 0) {
              FA(this.structuredLogService, "Canvas lookupShareForCanvas: no access token; treating as never-shared");
              return;
            }
            const r = this.cursorAuthenticationService.getAuthIdFromToken(i);
            if (r === void 0) {
              FA(this.structuredLogService, "Canvas lookupShareForCanvas: could not derive authId; treating as never-shared");
              return;
            }
            const s = Pul(this.storageService);
            n = await Dul({
              authId: r,
              canvasPath: t,
              localSalt: s
            });
          } catch (i) {
            const r = i instanceof Error ? i.name : "unknown";
            FA(this.structuredLogService, "Canvas lookupShareForCanvas: failed to compute canvas_key", {
              errorName: r
            });
            return;
          }
          try {
            const r = await (await this.cursorAuthenticationService.dashboardClient()).lookupSharedCanvasByKey(new iuo({
              canvasKey: n
            }));
            if (r.shareId === void 0 || r.visibility === void 0 || r.shareUrl === void 0 || r.updatedAt === void 0) return;
            const s = r.visibility === pjt.TEAM ? "team" : "private";
            return {
              shareId: r.shareId,
              shareUrl: r.shareUrl,
              visibility: s,
              updatedAt: r.updatedAt
            };
          } catch (i) {
            const r = i instanceof Error ? i.name : "unknown";
            FA(this.structuredLogService, "Canvas lookupShareForCanvas: backend lookup failed", {
              errorName: r
            });
            return;
          }
        }
      }, Irt.USER_CANVAS_LIST_PAGE_SIZE = 50, Irt.USER_CANVAS_LIST_MAX_PAGES = 20, Irt = re([C(0, Wn), C(1, Yh), C(2, nr), C(3, F2), C(4, hL), C(5, hn), C(6, ys), C(7, Yo), C(8, Xs), C(9, _n), C(10, Mi), C(11, xa), C(12, ei), C(13, ql), C(14, ec), C(15, zr), C(16, zs)], Irt), xi.registerCommand("canvas.handleCanvasError", (e, t, n, i) => {
        const r = e.get(yH);
        (i === "runtime-error" || i === "compile-error" || i === "canvas-missing") && r.fireCanvasError({
          canvasId: t,
          error: n,
          errorKind: i
        });
      }), xi.registerCommand("canvas.handleCanvasErrorCleared", (e, t) => {
        e.get(yH).fireCanvasErrorCleared(t);
      }), un(yH, Irt, 1);
    }
  }),
  rEt,
  t5o,
  hQh,
  KYt = W({
    "agentLayoutEventService.js"() {
      "use strict";

      I(), Ct(), we(), nt(), Mn(), rEt = vn("agentLayoutEventService"), t5o = class OUa extends Ee {
        constructor() {
          super(...arguments), this._onDidChangeActiveComposer = this._register(new be()), this.onDidChangeActiveComposer = this._onDidChangeActiveComposer.event, this._onDidNavigateAgents = this._register(new be()), this.onDidNavigateAgents = this._onDidNavigateAgents.event, this._onDidFinalizeNavigation = this._register(new be()), this.onDidFinalizeNavigation = this._onDidFinalizeNavigation.event, this._onDidRequestFocusSearchInput = this._register(new be()), this.onDidRequestFocusSearchInput = this._onDidRequestFocusSearchInput.event, this._onDidChangeMRU = this._register(new be()), this.onDidChangeMRU = this._onDidChangeMRU.event, this._isInNavigationMode = !1, this._mruList = [];
        }
        isInNavigationMode() {
          return this._isInNavigationMode;
        }
        enterNavigationMode() {
          this._isInNavigationMode = !0;
        }
        exitNavigationMode() {
          this._isInNavigationMode = !1;
        }
        fireDidChangeActiveComposer(t) {
          this.recordAgentVisit(t.currentComposerId, t.currentType), this._onDidChangeActiveComposer.fire(t);
        }
        fireDidNavigateAgents(t) {
          this._onDidNavigateAgents.fire(t);
        }
        fireDidFinalizeNavigation() {
          this._onDidFinalizeNavigation.fire({});
        }
        fireDidRequestFocusSearchInput() {
          this._onDidRequestFocusSearchInput.fire({});
        }
        getMRUList() {
          return this._mruList;
        }
        recordAgentVisit(t, n, i) {
          const r = i?.behindComposerId;
          if (r !== void 0 && !this._mruList.some(a => a.composerId === r)) return;
          const s = this._mruList.findIndex(a => a.composerId === t);
          s !== -1 && this._mruList.splice(s, 1);
          const o = r === void 0 ? -1 : this._mruList.findIndex(a => a.composerId === r);
          this._mruList.splice(o + 1, 0, {
            composerId: t,
            type: n,
            timestamp: Date.now()
          }), this._mruList.length > OUa.MAX_MRU_SIZE && (this._mruList.length = OUa.MAX_MRU_SIZE), this._onDidChangeMRU.fire({
            entries: [...this._mruList]
          });
        }
        removeFromMRU(t) {
          const n = this._mruList.findIndex(i => i.composerId === t);
          n !== -1 && (this._mruList.splice(n, 1), this._onDidChangeMRU.fire({
            entries: [...this._mruList]
          }));
        }
      }, t5o.MAX_MRU_SIZE = 10, hQh = t5o, un(rEt, hQh, 1);
    }
  }),
  NUn,
  pQh,
  Bcr = W({
    "browserScreenshotService.js"() {
      "use strict";

      I(), Ct(), we(), nt(), Mn(), NUn = Zu("browserScreenshotService"), pQh = class extends Ee {
        constructor() {
          super(...arguments), this.screenshots = new Map(), this.composerToViewId = new Map(), this._onScreenshotUpdate = this._register(new be()), this.onScreenshotUpdate = this._onScreenshotUpdate.event;
        }
        getLatestScreenshot(e) {
          return this.screenshots.get(e);
        }
        getViewIdsWithScreenshots() {
          return Array.from(this.screenshots.keys());
        }
        updateScreenshot(e, t, n) {
          const i = {
            viewId: e,
            screenshotData: t,
            timestamp: Date.now(),
            url: n
          };
          this.screenshots.set(e, i), this._onScreenshotUpdate.fire(i);
        }
        clearScreenshot(e) {
          this.screenshots.delete(e);
        }
        registerComposerViewId(e, t) {
          this.composerToViewId.set(e, t);
        }
        getViewIdForComposer(e) {
          return this.composerToViewId.get(e);
        }
      }, un(NUn, pQh, 2, 1);
    }
  });