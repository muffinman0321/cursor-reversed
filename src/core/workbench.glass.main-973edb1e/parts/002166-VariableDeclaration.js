var a5,
  ACl,
  Ggs,
  czf,
  BIt,
  Mle = L({
    "canvasService.js"() {
      "use strict";

      E(), Lgs(), _a(), za(), Xn(), Kg(), fo(), qt(), Rr(), Sn(), Ve(), fs(), ds(), Sb0(), zo(), zp(), kc(), wr(), Un(), kt(), bi(), AM(), PO(), ID(), STe(), $gs(), Ab0(), eds(), ao(), jm(), $o(), Nd(), Ss(), Rs(), er(), sh(), A2(), CCl(), bs(), Gd(), Mu(), JYt(), bd(), fT(), pf(), a5 = Qn("canvasService"), ACl = 12e4, Ggs = 3e4, czf = [1e3, 2e3], BIt = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
          super(), this.commandService = t, this.structuredLogService = e, this.editorService = s, this.editorGroupsService = o, this.analyticsService = a, this.cursorAuthenticationService = l, this.storageService = c, this.fileService = u, this.uriIdentityService = d, this.workspaceContextService = h, this.pathService = p, this.hostService = f, this.experimentService = g, this.openerService = _, this.cloudCanvasNotFoundRetryDelaysMs = czf, this._providerReadyResolvers = [], this.canvasSessionsByPath = new Map(), this.cloudCanvasResolveFlights = this._register(new ua()), this.cloudCanvasContentRevisions = new Map(), this.cloudCanvasBundleCache = new Map(), this._onCanvasError = this._register(new Ze()), this.onCanvasError = this._onCanvasError.event, this._canvasErrors = new Map(), this._onCanvasErrorCleared = this._register(new Ze()), this.onCanvasErrorCleared = this._onCanvasErrorCleared.event, this.cloudCanvasIndexes = this._register(new ua()), this._mergedCanvasIndexSnapshot = a9e, this._isGlass = !!n.isGlass, this._providerWaitTimeoutMs = n.enableSmokeTestDriver ? 9e4 : 1e4, this.urlResolver = this._register(new tzf(n, i, r, this.structuredLogService)), this.canvasIndex = this._register(new ozf(this.fileService, this.uriIdentityService, async () => {
            const b = this.workspaceContextService.getWorkspace();
            return REt(b, this.pathService);
          }, sn.any(this.workspaceContextService.onDidChangeWorkbenchState, this.workspaceContextService.onDidChangeWorkspaceFolders))), this.userCanvasIndex = this._register(new xCl({
            focus: this.hostService,
            query: b => this.queryUserCanvasIndex(b),
            uriIdentityService: this.uriIdentityService,
            focusedIntervalMs: 3e4,
            unfocusedIntervalMs: 6e4,
            maxIntervalMs: 6e4,
            isCancellation: b => xP(b) || Ra(b)
          })), this.onDidChangeCanvasIndex = sn.map(sn.any(this.canvasIndex.onDidChange, this.userCanvasIndex.onDidChange), () => this.getCanvasIndexSnapshot()), this.onDidChangeUserCanvasIndex = this.userCanvasIndex.onDidChange;
        }
        getCanvasError(t) {
          return this._canvasErrors.get(t);
        }
        fireCanvasError(t) {
          this._canvasErrors.set(t.canvasId, t), this._onCanvasError.fire(t);
        }
        fireCanvasErrorCleared(t) {
          this._canvasErrors.delete(t), this._onCanvasErrorCleared.fire(t);
        }
        getCanvasIndexSnapshot() {
          const t = TCl(this.canvasIndex.getSnapshot(), this.userCanvasIndex.getSnapshot());
          return ECl(this._mergedCanvasIndexSnapshot, t, this.uriIdentityService) ? this._mergedCanvasIndexSnapshot : (this._mergedCanvasIndexSnapshot = t, t);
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
            const e = await (await this.cursorAuthenticationService.dashboardClient()).listUserCanvases(new cJr({
              pageSize: 1,
              pageToken: ""
            }), {
              headers: Vat(!0)
            });
            this.rememberUserStoreId(e.canvases[0]?.storeId);
          } catch {}
          return this._cachedUserStoreId;
        }
        async resolveUserCloudCanvasAddress(t) {
          const e = izf(this.userCanvasIndex.getSnapshot(), t);
          if (e !== void 0) return this.rememberUserStoreId(e.storeId), e;
          const n = await this.resolveUserStoreId();
          if (n !== void 0) return JPn({
            storeId: n,
            canvasId: t
          });
        }
        async queryUserCanvasIndex(t) {
          if (t.throwIfAborted(), !this.experimentService.checkFeatureGate(CMe, {
            disableExposureLog: !0
          })) return {
            status: "ready",
            entries: []
          };
          try {
            const e = await this.resolveUserStoreCanvasesDir();
            if (t.throwIfAborted(), e !== void 0 && (await this.fileService.exists(e))) {
              const n = await Db0({
                fileService: this.fileService,
                canvasesDir: e,
                signal: t
              });
              let i = {
                  status: "unavailable"
                },
                r = !1;
              try {
                i = await this.queryUserCanvasIndexViaRpc(t);
              } catch (o) {
                if (xP(o) || t.aborted) throw o;
                r = !0;
              }
              const s = Nb0(n, i);
              return this.rememberUserStoreIdFromSnapshot(s), r ? {
                snapshot: s,
                shouldBackoff: !0
              } : s;
            }
            return await this.queryUserCanvasIndexViaRpc(t);
          } catch (e) {
            if (xP(e) || t.aborted) throw e;
            return {
              status: "unavailable"
            };
          }
        }
        async resolveAgentStoreScopePath(t) {
          let e;
          try {
            e = await this.commandService.executeCommand(vti, {
              agentId: t.agentId,
              mount: t.mount
            });
          } catch {
            return;
          }
          const n = e?.scopes?.find(i => i.scope === t.scope)?.path;
          return n !== void 0 && n.length > 0 ? n : void 0;
        }
        async resolveUserStoreCanvasesDir() {
          const t = await this.resolveAgentStoreScopePath({
            agentId: "",
            mount: "self",
            scope: "user"
          });
          if (t !== void 0) return js(st.file(t), Amn);
        }
        rememberUserStoreId(t) {
          t === void 0 || !Pes(t) || (this._cachedUserStoreId = t);
        }
        rememberUserStoreIdFromSnapshot(t) {
          if (t.status === "ready") for (const e of t.entries) {
            const n = yTe(e.file.path);
            if (n !== void 0) {
              this.rememberUserStoreId(n.storeId);
              return;
            }
          }
        }
        async resolveUserStoreReplicaSource(t) {
          const e = this.userCanvasIndex.getSnapshot();
          if (e.status === "ready") {
            for (const r of e.entries) if (s9e(r.file.path)?.canvasId === t.canvasId) return r.file.path;
          }
          const n = await this.resolveUserStoreCanvasesDir();
          if (n === void 0) return;
          const i = js(n, t.canvasId, Bgs);
          return (await this.fileService.exists(i)) ? i.fsPath : void 0;
        }
        async queryUserCanvasIndexViaRpc(t) {
          const e = await this.cursorAuthenticationService.dashboardClient(),
            n = [];
          let i = "";
          for (let r = 0; r < BIt.USER_CANVAS_LIST_MAX_PAGES; r++) {
            t.throwIfAborted();
            const s = await e.listUserCanvases(new cJr({
              pageSize: BIt.USER_CANVAS_LIST_PAGE_SIZE,
              pageToken: i
            }), {
              signal: t,
              headers: Vat(!0)
            });
            for (const a of s.canvases) {
              this.rememberUserStoreId(a.storeId);
              const l = Ob0({
                storeId: a.storeId,
                canvasId: a.canvasId,
                title: a.title,
                updatedAt: a.updatedAt
              });
              l !== void 0 && n.push(l);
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
          ownerAgentId: t,
          sourceDirectory: e
        }) {
          const n = `${t}\0${this.uriIdentityService.extUri.getComparisonKey(e)}`;
          let i = this.cloudCanvasIndexes.get(n);
          return i !== void 0 || (i = new xCl({
            focus: this.hostService,
            query: async r => {
              r.throwIfAborted();
              const s = await this.resolveAgentStoreScopePath({
                agentId: t,
                mount: "peer",
                scope: "agent"
              });
              if (r.throwIfAborted(), s === void 0) return {
                status: "ready",
                entries: []
              };
              const o = this.workspaceContextService.resolveRelativePath(s),
                a = st.joinPath(o, "artifacts", ...nfh.split("/"));
              return Pb0({
                fileService: this.fileService,
                bundleDirectory: a,
                sourceDirectory: e,
                signal: r
              });
            },
            uriIdentityService: this.uriIdentityService
          }), this.cloudCanvasIndexes.set(n, i)), i;
        }
        registerCanvasServerProvider(t) {
          this.canvasServerProvider = t;
          for (const e of this._providerReadyResolvers) e();
          return this._providerReadyResolvers = [], On(() => {
            this.canvasServerProvider === t && (this.canvasServerProvider = void 0);
          });
        }
        waitForProvider(t) {
          return this.canvasServerProvider ? Promise.resolve(!0) : new Promise(e => {
            const n = setTimeout(() => e(!1), t);
            this._providerReadyResolvers.push(() => {
              clearTimeout(n), e(!0);
            });
          });
        }
        resolveManagedCanvasPath(t) {
          const e = rne(t);
          if (!(!aMr(e) || !M0e(e))) return e;
        }
        logCanvasOpenFailure(t) {
          ht0(this.structuredLogService, t);
        }
        async getManagedCanvasesDirectory() {
          const t = this.workspaceContextService.getWorkspace(),
            e = await REt(t, this.pathService);
          return await this.fileService.createFolder(e), e;
        }
        async createManagedCanvasFile(t, e) {
          const n = await this.getManagedCanvasesDirectory(),
            i = azf(t),
            r = await jb0(this.fileService, n, i),
            s = r.fsPath;
          if (!M0e(s)) throw new Error(`Refusing to write canvas file at non-managed path: ${s}`);
          return await this.fileService.createFile(r, Ar.fromString(e)), {
            path: s,
            resource: r
          };
        }
        async ensureManagedCanvasFile(t, e) {
          const n = await this.getManagedCanvasesDirectory(),
            i = lzf(n, t),
            r = i.fsPath;
          if (!M0e(r)) throw new Error(`Refusing to write canvas file at non-managed path: ${r}`);
          let s = !0;
          if (await this.fileService.exists(i)) try {
            s = (await this.fileService.readFile(i)).value.toString() !== e;
          } catch {
            s = !0;
          }
          return s && (await this.fileService.createFile(i, Ar.fromString(e), {
            overwrite: !0
          })), {
            path: r,
            resource: i
          };
        }
        async writeManagedCanvasDataFile(t, e) {
          if (!M0e(t.fsPath)) throw new Error(`Refusing to write canvas data beside non-managed path: ${t.fsPath}`);
          const n = t.with({
              path: efh(t.path)
            }),
            i = `${JSON.stringify(e, null, 2)}
`;
          (await this.fileService.exists(n)) ? await this.fileService.writeFile(n, Ar.fromString(i)) : await this.fileService.createFile(n, Ar.fromString(i), {
            overwrite: !0
          });
        }
        async openCanvasPath(t, e) {
          const n = yTe(t);
          if (n !== void 0) return this.openCloudCanvas(n);
          const i = Date.now(),
            r = this.resolveManagedCanvasPath(t);
          if (!r) return this.logCanvasOpenFailure({
            failureReason: e2n.InvalidCanvasPath
          }), !1;
          if (this._isGlass) {
            try {
              if ((await this.commandService.executeCommand("glass.openCanvasTab", {
                canvasPath: r,
                ownerAgentId: e?.ownerAgentId,
                sourceAgentId: e?.ownerAgentId,
                sourceResource: e?.sourceResource?.toString(),
                cloudCanvasTitle: e?.cloudCanvasTitle,
                local: e?.local,
                splitRightInFullscreen: !0
              })) === !1) return VD(this.structuredLogService, "Canvas open skipped: no tab surface available"), !1;
            } catch {
              return this.logCanvasOpenFailure({
                failureReason: e2n.BrowserOpenFailed
              }), !1;
            }
            const o = Date.now() - i;
            return tMe(this.structuredLogService, "Canvas opened successfully", {
              durationMs: o,
              viewMode: "glass"
            }), this.analyticsService.trackEvent("canvas_opened", {
              viewMode: "glass",
              durationMs: o,
              cloud: Ogs(r)
            }), !0;
          }
          try {
            const o = new kTe(r, e),
              a = this.findCanvasEditorsForPath(r, e?.ownerAgentId).filter(({
                editor: d
              }) => d.resource?.toString() !== o.resource.toString()),
              [l, ...c] = a,
              u = l !== void 0 ? this.editorGroupsService.getGroup(l.groupId) : void 0;
            l !== void 0 && u !== void 0 && (await u.replaceEditors([{
              editor: l.editor,
              replacement: o,
              options: {
                pinned: !0
              }
            }]), c.length > 0 && (await this.editorService.closeEditors(c))), await this.editorService.openEditor(o, {
              pinned: !0,
              revealIfOpened: !0,
              revealIfVisible: !0
            }, u ?? hB);
          } catch {
            return this.logCanvasOpenFailure({
              failureReason: e2n.BrowserOpenFailed
            }), !1;
          }
          const s = Date.now() - i;
          return tMe(this.structuredLogService, "Canvas opened successfully", {
            durationMs: s,
            viewMode: "classic"
          }), this.analyticsService.trackEvent("canvas_opened", {
            viewMode: "classic",
            durationMs: s,
            cloud: Ogs(r)
          }), !0;
        }
        findCanvasEditorsForPath(t, e) {
          const n = new kTe(t, {
            ownerAgentId: e
          });
          try {
            const i = [];
            for (const r of this.editorGroupsService.groups) for (const s of r.editors) s instanceof kTe && s.matches(n) && i.push({
              groupId: r.id,
              editor: s
            });
            return i;
          } finally {
            n.dispose();
          }
        }
        async openCloudCanvas(t) {
          if (!this.experimentService.checkFeatureGate(CMe, {
            disableExposureLog: !0
          })) return VD(this.structuredLogService, "Cloud canvas open skipped: feature gate off"), !1;
          const e = Date.now(),
            n = await this.resolveUserStoreReplicaSource(t);
          if (n !== void 0) return this.openCanvasPath(n, {
            cloudCanvasTitle: this.cloudCanvasTitleFromIndex(n)
          });
          const i = this._isGlass ? "glass" : "classic";
          try {
            if (this._isGlass) {
              const s = bTe(t),
                o = this.cloudCanvasTitleFromIndex(s);
              if ((await this.commandService.executeCommand("glass.openCanvasTab", {
                canvasPath: s,
                ...(o !== void 0 ? {
                  cloudCanvasTitle: o
                } : {}),
                splitRightInFullscreen: !0
              })) === !1) return VD(this.structuredLogService, "Cloud canvas open skipped: no tab surface available"), !1;
            } else {
              const s = new kTe(void 0, {
                  cloudCanvasAddress: t
                }),
                a = (await this.editorService.openEditor(s, {
                  pinned: !0,
                  revealIfOpened: !0,
                  revealIfVisible: !0
                }, hB))?.input;
              a instanceof kTe && a !== s && (s.dispose(), a.bumpPreviewEpoch());
            }
          } catch {
            return this.logCanvasOpenFailure({
              failureReason: e2n.BrowserOpenFailed
            }), !1;
          }
          const r = Date.now() - e;
          return tMe(this.structuredLogService, "Cloud canvas opened", {
            canvasId: t.canvasId,
            viewMode: i,
            durationMs: r
          }), this.analyticsService.trackEvent("canvas_opened", {
            viewMode: i,
            durationMs: r,
            cloud: !0
          }), !0;
        }
        cloudCanvasTitleFromIndex(t) {
          const e = this.getCanvasIndexSnapshot();
          if (e.status !== "ready") return;
          const n = e.entries.find(i => xRe(i.file.path, t))?.name.trim();
          return n !== void 0 && n.length > 0 ? n : void 0;
        }
        async resolveCloudCanvasTitle(t) {
          try {
            if (!this.experimentService.checkFeatureGate(CMe, {
              disableExposureLog: !0
            })) return;
            const e = await this.cursorAuthenticationService.dashboardClient();
            return (await Xd(e.getCanvasMetadata(new uJr({
              storeId: t.storeId,
              canvasId: t.canvasId
            })), Ggs))?.metadata?.title?.trim() || void 0;
          } catch {
            return;
          }
        }
        async resolveCloudCanvasShareState(t) {
          try {
            if (!this.experimentService.checkFeatureGate(CMe, {
              disableExposureLog: !0
            })) return null;
            const e = await this.cursorAuthenticationService.dashboardClient(),
              i = (await Xd(e.getCanvasMetadata(new uJr({
                storeId: t.storeId,
                canvasId: t.canvasId
              })), Ggs))?.metadata;
            return i === void 0 ? null : yb0(i.toJson());
          } catch {
            return null;
          }
        }
        async setCloudCanvasVisibility(t, e) {
          switch ((await (await this.cursorAuthenticationService.dashboardClient()).setCanvasVisibility(new oza({
            storeId: t.storeId,
            canvasId: t.canvasId,
            visibility: $b0(e)
          }))).visibility) {
            case bqe.PRIVATE:
              return "private";
            case bqe.TEAM_VIEW:
              return "team-view";
            case bqe.PUBLIC:
              return "public";
            default:
              throw new Error("Unexpected canvas visibility in server echo");
          }
        }
        async deleteCloudCanvas(t) {
          await (await this.cursorAuthenticationService.dashboardClient()).deleteCanvas(new cza({
            storeId: t.storeId,
            canvasId: t.canvasId
          })), this.userCanvasIndex.requestRefresh();
        }
        requestUserCanvasIndexRefresh() {
          this.userCanvasIndex.requestRefresh();
        }
        async openCloudCanvasWithFallback(t) {
          try {
            if (!this.experimentService.checkFeatureGate(CMe, {
              disableExposureLog: !1
            })) return VD(this.structuredLogService, "Cloud canvas open skipped: feature gate off"), !1;
          } catch {
            return !1;
          }
          if (await this.openCloudCanvas(t)) return !0;
          try {
            return await this.openerService.open(st.parse(Des(t)), {
              openExternal: !0
            }), !0;
          } catch {
            return !1;
          }
        }
        peekCloudCanvasBundle(t) {
          return this.cloudCanvasBundleCache.get(bTe(t));
        }
        async resolveCloudCanvasBundle(t, e = Qs.None, n) {
          const i = bTe(t);
          let r = this.cloudCanvasResolveFlights.get(i);
          if (n !== void 0) {
            const s = this.cloudCanvasContentRevisions.get(i);
            s === void 0 ? (this.cloudCanvasContentRevisions.set(i, n), r?.isInFlight === !0 && r.invalidate()) : n > s && (this.cloudCanvasContentRevisions.set(i, n), r?.invalidate());
          }
          return r === void 0 && (r = new hJ(), this.cloudCanvasResolveFlights.set(i, r)), zN(r.run(async s => {
            const o = await this.doResolveCloudCanvasBundle(t);
            return s.throwIfStale(), o.status === "ready" && this.cloudCanvasBundleCache.set(i, o), o;
          }), e);
        }
        async doResolveCloudCanvasBundle(t) {
          const e = Date.now();
          if (!this.experimentService.checkFeatureGate(CMe, {
            disableExposureLog: !0
          })) return {
            status: "error",
            reason: "gate_off"
          };
          let n;
          for (let s = 0;; s++) try {
            const o = await this.cursorAuthenticationService.dashboardClient();
            n = await Xd(o.getCanvasPayload(new sza({
              storeId: t.storeId,
              canvasId: t.canvasId
            })), Ggs);
            break;
          } catch (o) {
            const a = Ub0(o);
            if (a === "not_found" && s < this.cloudCanvasNotFoundRetryDelaysMs.length) {
              await pd(this.cloudCanvasNotFoundRetryDelaysMs[s]);
              continue;
            }
            return VD(this.structuredLogService, "Cloud canvas resolve failed: fetch", {
              canvasId: t.canvasId,
              reason: a,
              errorName: o instanceof Error ? o.name : "unknown"
            }), {
              status: "error",
              reason: a
            };
          }
          if (n === void 0) return VD(this.structuredLogService, "Cloud canvas resolve failed: fetch timeout", {
            canvasId: t.canvasId,
            waitedMs: Date.now() - e
          }), {
            status: "error",
            reason: "fetch_failed"
          };
          const i = n.metadata;
          if (i === void 0 || i.storeId !== t.storeId || i.canvasId.toLowerCase() !== t.canvasId) return VD(this.structuredLogService, "Cloud canvas resolve failed: response identity mismatch", {
            canvasId: t.canvasId
          }), {
            status: "error",
            reason: "fetch_failed"
          };
          const r = n.renderBundleGzip;
          if (r.byteLength > Qqf) return {
            status: "error",
            reason: "too_large"
          };
          if (!kb0(r)) return {
            status: "error",
            reason: "invalid_bundle"
          };
          if (!this.canvasServerProvider && (!(await this.waitForProvider(this._providerWaitTimeoutMs)) || !this.canvasServerProvider)) return VD(this.structuredLogService, "Cloud canvas resolve failed: provider timeout", {
            canvasId: t.canvasId,
            waitedMs: Date.now() - e
          }), {
            status: "error",
            reason: "provider_unavailable"
          };
          try {
            const s = await this.canvasServerProvider.stageCloudCanvasBundle(r);
            return tMe(this.structuredLogService, "Cloud canvas bundle resolved", {
              canvasId: t.canvasId,
              durationMs: Date.now() - e
            }), {
              status: "ready",
              bundle: {
                file: Tb0(t, s),
                title: i.title?.trim() || void 0
              }
            };
          } catch (s) {
            return VD(this.structuredLogService, "Cloud canvas resolve failed: staging exception", {
              canvasId: t.canvasId,
              errorName: s instanceof Error ? s.name : "unknown"
            }), {
              status: "error",
              reason: "provider_unavailable"
            };
          }
        }
        async registerCanvasSession(t) {
          const e = Date.now();
          let n = !1;
          if (!this.canvasServerProvider && (n = !0, !(await this.waitForProvider(this._providerWaitTimeoutMs)) || !this.canvasServerProvider)) {
            VD(this.structuredLogService, "Canvas session acquire failed: provider timeout", {
              waitedMs: Date.now() - e
            });
            return;
          }
          let i;
          try {
            const r = await this.canvasServerProvider.registerCanvas(t);
            if (!r.canvasId) {
              VD(this.structuredLogService, "Canvas session acquire failed: registration returned no id");
              return;
            }
            i = r.canvasId;
            const s = await this.canvasServerProvider.getCanvasUrl(i);
            if (!s) {
              VD(this.structuredLogService, "Canvas session acquire failed: no URL returned", {
                canvasId: i
              }), await this.destroyCanvas(i).catch(() => {});
              return;
            }
            const o = await this.urlResolver.getCanvasUrl(i, s),
              a = i;
            return tMe(this.structuredLogService, "Canvas session acquired", {
              canvasId: a,
              durationMs: Date.now() - e,
              waitedForProvider: n
            }), {
              canvasId: a,
              url: o
            };
          } catch {
            i && (await this.destroyCanvas(i).catch(() => {})), VD(this.structuredLogService, "Canvas session acquire failed: exception", {
              canvasId: i,
              durationMs: Date.now() - e
            });
            return;
          }
        }
        async acquireSession(t, e) {
          const n = e?.kind ?? "source",
            i = `${n}:${pSt(t)}`;
          for (;;) {
            let r = this.canvasSessionsByPath.get(i);
            if (r?.teardownPromise) {
              await r.teardownPromise.catch(() => {});
              continue;
            }
            r || (r = {
              registrationPromise: this.registerCanvasSession({
                kind: n,
                path: t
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
        async getInlinePreviewUrl(t) {
          const e = Date.now(),
            n = this.resolveManagedCanvasPath(t);
          if (!n) {
            VD(this.structuredLogService, "Canvas inline preview skipped: invalid path");
            return;
          }
          if (!this.canvasServerProvider && (!(await this.waitForProvider(3e3)) || !this.canvasServerProvider)) {
            dt0(this.structuredLogService, "Canvas inline preview failed: provider timeout", {
              waitedMs: Date.now() - e
            });
            return;
          }
          try {
            const r = await this.canvasServerProvider.registerCanvas({
              kind: "source",
              path: n
            });
            if (!r.canvasId) {
              VD(this.structuredLogService, "Canvas inline preview failed: registration returned no id");
              return;
            }
            const s = await this.canvasServerProvider.getCanvasUrl(r.canvasId, !0);
            if (!s) {
              VD(this.structuredLogService, "Canvas inline preview failed: no URL", {
                canvasId: r.canvasId
              });
              return;
            }
            return await this.urlResolver.getCanvasUrl(r.canvasId, s);
          } catch (r) {
            VD(this.structuredLogService, "Canvas inline preview failed: exception", {
              durationMs: Date.now() - e,
              errorName: r instanceof Error ? r.name : "unknown"
            });
            return;
          }
        }
        async destroyCanvas(t) {
          if (!this.canvasServerProvider) {
            await this.urlResolver.disposeCanvasTunnel(t), VD(this.structuredLogService, "Canvas destroy skipped: no provider", {
              canvasId: t
            });
            return;
          }
          try {
            await this.canvasServerProvider.destroyCanvas(t), tMe(this.structuredLogService, "Canvas destroyed", {
              canvasId: t
            });
          } finally {
            await this.urlResolver.disposeCanvasTunnel(t);
          }
        }
        async shareCanvas(t, e, n = Qs.None) {
          const i = Date.now(),
            r = rne(t);
          if (!this.canvasServerProvider && (!(await this.waitForProvider(this._providerWaitTimeoutMs)) || !this.canvasServerProvider)) return VD(this.structuredLogService, "Canvas shareCanvas failed: provider timeout", {
            waitedMs: Date.now() - i
          }), {
            kind: "failure",
            reason: "provider_unavailable"
          };
          const s = this.canvasServerProvider;
          let o = !1;
          try {
            const a = await zN(Xd(Promise.resolve(s.shareCanvas(r, e, n)), ACl, () => {
              o = !0, VD(this.structuredLogService, "Canvas shareCanvas failed: operation timeout", {
                durationMs: Date.now() - i,
                timeoutMs: ACl
              });
            }), n);
            return a === void 0 ? n.isCancellationRequested ? (VD(this.structuredLogService, "Canvas shareCanvas failed: cancelled", {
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
            return Ra(a) || a instanceof Mc ? (VD(this.structuredLogService, "Canvas shareCanvas failed: cancelled", {
              durationMs: Date.now() - i
            }), {
              kind: "failure",
              reason: "cancelled"
            }) : (VD(this.structuredLogService, "Canvas shareCanvas failed: exception", {
              durationMs: Date.now() - i,
              errorName: a instanceof Error ? a.name : "unknown"
            }), {
              kind: "failure",
              reason: "provider_unavailable",
              message: xb0(a)
            });
          }
        }
        async deleteCanvasShare(t) {
          try {
            await (await this.cursorAuthenticationService.dashboardClient()).deleteSharedCanvas(new iza({
              shareId: t
            })), tMe(this.structuredLogService, "Deleted shared canvas", {
              shareId: t
            });
          } catch (e) {
            const n = e instanceof Error ? e.name : "unknown";
            throw VD(this.structuredLogService, "Canvas deleteCanvasShare failed", {
              shareId: t,
              errorName: n
            }), e;
          }
        }
        async lookupShareForCanvas(t) {
          const e = rne(t);
          let n;
          try {
            const i = await this.cursorAuthenticationService.getAccessToken();
            if (i === void 0) {
              VD(this.structuredLogService, "Canvas lookupShareForCanvas: no access token; treating as never-shared");
              return;
            }
            const r = this.cursorAuthenticationService.getAuthIdFromToken(i);
            if (r === void 0) {
              VD(this.structuredLogService, "Canvas lookupShareForCanvas: could not derive authId; treating as never-shared");
              return;
            }
            const s = Qmh(this.storageService);
            n = await Xmh({
              authId: r,
              canvasPath: e,
              localSalt: s
            });
          } catch (i) {
            const r = i instanceof Error ? i.name : "unknown";
            VD(this.structuredLogService, "Canvas lookupShareForCanvas: failed to compute canvas_key", {
              errorName: r
            });
            return;
          }
          try {
            const r = await (await this.cursorAuthenticationService.dashboardClient()).lookupSharedCanvasByKey(new rza({
              canvasKey: n
            }));
            if (r.shareId === void 0 || r.visibility === void 0 || r.shareUrl === void 0 || r.updatedAt === void 0) return;
            const s = r.visibility === cIn.TEAM ? "team" : "private";
            return {
              shareId: r.shareId,
              shareUrl: r.shareUrl,
              visibility: s,
              updatedAt: r.updatedAt
            };
          } catch (i) {
            const r = i instanceof Error ? i.name : "unknown";
            VD(this.structuredLogService, "Canvas lookupShareForCanvas: backend lookup failed", {
              errorName: r
            });
            return;
          }
        }
      }, BIt.USER_CANVAS_LIST_PAGE_SIZE = 50, BIt.USER_CANVAS_LIST_MAX_PAGES = 20, BIt = Ae([F(0, sr), F(1, qh), F(2, cs), F(3, EF), F(4, e5), F(5, mr), F(6, wa), F(7, Zr), F(8, ts), F(9, yi), F(10, Vr), F(11, rh), F(12, kr), F(13, yd), F(14, Ec), F(15, Pr), F(16, oc)], BIt), us.registerCommand("canvas.handleCanvasError", (t, e, n, i) => {
        const r = t.get(a5);
        (i === "runtime-error" || i === "compile-error" || i === "canvas-missing") && r.fireCanvasError({
          canvasId: e,
          error: n,
          errorKind: i
        });
      }), us.registerCommand("canvas.handleCanvasErrorCleared", (t, e) => {
        t.get(a5).fireCanvasErrorCleared(e);
      }), Cn(a5, BIt, 1);
    }
  }),
  UIt,
  RCl,
  uzf,
  eXt = L({
    "agentLayoutEventService.js"() {
      "use strict";

      E(), qt(), Ve(), kt(), Un(), UIt = Qn("agentLayoutEventService"), RCl = class Evu extends at {
        constructor() {
          super(...arguments), this._onDidChangeActiveComposer = this._register(new Ze()), this.onDidChangeActiveComposer = this._onDidChangeActiveComposer.event, this._onDidNavigateAgents = this._register(new Ze()), this.onDidNavigateAgents = this._onDidNavigateAgents.event, this._onDidFinalizeNavigation = this._register(new Ze()), this.onDidFinalizeNavigation = this._onDidFinalizeNavigation.event, this._onDidRequestFocusSearchInput = this._register(new Ze()), this.onDidRequestFocusSearchInput = this._onDidRequestFocusSearchInput.event, this._onDidChangeMRU = this._register(new Ze()), this.onDidChangeMRU = this._onDidChangeMRU.event, this._isInNavigationMode = !1, this._mruList = [];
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
        fireDidChangeActiveComposer(e) {
          this.recordAgentVisit(e.currentComposerId, e.currentType), this._onDidChangeActiveComposer.fire(e);
        }
        fireDidNavigateAgents(e) {
          this._onDidNavigateAgents.fire(e);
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
        recordAgentVisit(e, n, i) {
          const r = i?.behindComposerId;
          if (r !== void 0 && !this._mruList.some(a => a.composerId === r)) return;
          const s = this._mruList.findIndex(a => a.composerId === e);
          s !== -1 && this._mruList.splice(s, 1);
          const o = r === void 0 ? -1 : this._mruList.findIndex(a => a.composerId === r);
          this._mruList.splice(o + 1, 0, {
            composerId: e,
            type: n,
            timestamp: Date.now()
          }), this._mruList.length > Evu.MAX_MRU_SIZE && (this._mruList.length = Evu.MAX_MRU_SIZE), this._onDidChangeMRU.fire({
            entries: [...this._mruList]
          });
        }
        removeFromMRU(e) {
          const n = this._mruList.findIndex(i => i.composerId === e);
          n !== -1 && (this._mruList.splice(n, 1), this._onDidChangeMRU.fire({
            entries: [...this._mruList]
          }));
        }
      }, RCl.MAX_MRU_SIZE = 10, uzf = RCl, Cn(UIt, uzf, 1);
    }
  }),
  ZPi,
  dzf,
  qgs = L({
    "browserScreenshotService.js"() {
      "use strict";

      E(), qt(), Ve(), kt(), Un(), ZPi = gl("browserScreenshotService"), dzf = class extends at {
        constructor() {
          super(...arguments), this.screenshots = new Map(), this.composerToViewId = new Map(), this._onScreenshotUpdate = this._register(new Ze()), this.onScreenshotUpdate = this._onScreenshotUpdate.event;
        }
        getLatestScreenshot(t) {
          return this.screenshots.get(t);
        }
        getViewIdsWithScreenshots() {
          return Array.from(this.screenshots.keys());
        }
        updateScreenshot(t, e, n) {
          const i = {
            viewId: t,
            screenshotData: e,
            timestamp: Date.now(),
            url: n
          };
          this.screenshots.set(t, i), this._onScreenshotUpdate.fire(i);
        }
        clearScreenshot(t) {
          this.screenshots.delete(t);
        }
        registerComposerViewId(t, e) {
          this.composerToViewId.set(t, e);
        }
        getViewIdForComposer(t) {
          return this.composerToViewId.get(t);
        }
      }, Cn(ZPi, dzf, 2, 1);
    }
  });