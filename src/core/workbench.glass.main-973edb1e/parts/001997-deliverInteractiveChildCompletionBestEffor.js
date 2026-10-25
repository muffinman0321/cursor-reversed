async deliverInteractiveChildCompletionBestEffort(t) {
          try {
            const e = this.experimentService.checkFeatureGate(Lul, {
                disableExposureLog: !0
              }),
              n = this.composerDataService.getComposerData(t.composerHandle),
              i = n?.subagentInfo?.parentComposerId;
            if (i === void 0) return;
            const r = S9f(t.composerHandle, t),
              s = iIt({
                composer: n,
                getComposer: g => this.composerDataService.getHandleIfLoaded(g)?.data,
                includeSideChats: !0
              }),
              o = t.composerHandle.data.fullConversationHeadersOnly.filter(g => g.type === qr.HUMAN),
              a = o.at(-1),
              l = a === void 0 ? void 0 : t.composerHandle.data.conversationMap[a.bubbleId],
              c = o.length > 1 && l !== void 0 && l.isSimulatedMsg !== !0 && l.subagentSpawnTaskToolCallId === void 0,
              u = jqk({
                inboxGateEnabled: e,
                wakeEnabled: this.environmentService.isGlass === !0,
                subagentTypeName: n?.subagentInfo?.subagentTypeName,
                isTaskOrigin: n?.subagentInfo?.subagentType === Qse.TASK,
                currentTurnIsDirectUserEntered: c,
                parentComposerId: i,
                owningProjectAgentId: s,
                ...r
              });
            if (u === "none") return;
            wxi(i, g => {
              const _ = this.composerDataService.getHandleIfLoaded(g);
              if (!(_ === void 0 || _.data.hasInteractiveChildInboxActivity === !0)) return {
                stamp: () => {
                  this.composerDataService.updateComposerDataSetStore(_, b => b("hasInteractiveChildInboxActivity", !0));
                }
              };
            });
            const d = vd0(t.composerHandle),
              h = y9f(t.composerHandle),
              p = t.turnEnded.status === "success" ? void 0 : t.turnEnded.error;
            if (u === "background-task") {
              this.backgroundWorkService.enqueue($qk({
                parentComposerId: i,
                childComposerId: t.childComposerId,
                runId: t.runId,
                turnId: d?.runId,
                currentTurnIsDirectUserEntered: c,
                status: t.turnEnded.status,
                title: this.composerDataService.getComposerTitle(t.childComposerId),
                errorText: p,
                resultText: h
              }));
              return;
            }
            const f = await this.resolveAgentStoreFilesDir(i);
            if (f === void 0) return;
            await Wqk(this.fileService, {
              parentStoreFilesDir: f,
              turn: {
                parentComposerId: i,
                childComposerId: t.childComposerId,
                runId: d?.runId ?? t.runId,
                status: t.turnEnded.status,
                errorText: p,
                resultText: h,
                finishedAt: new Date(),
                pathTimestamp: d?.pathTimestamp
              }
            });
          } catch (e) {
            this.logService.warn("[AgentCompatService] Failed to persist or wake interactive-child completion", {
              conversationId: t.childComposerId,
              error: e
            });
          }
        }
        async flushTranscriptForConversation(t) {
          const e = this._activeCheckpointHandlers.get(t);
          if (e) try {
            await e.flush();
          } catch (n) {
            this.logService.warn("[AgentCompatService] Failed to flush transcript for conversation", {
              conversationId: t,
              error: n
            });
          }
        }
        async getConversationStateForCloudTransfer(t, e) {
          const n = Yp();
          let i = e;
          if (!i) {
            const _ = this._activeCheckpointHandlers.get(t);
            _ && (i = _.getLatestCheckpoint());
          }
          const r = new UD(this.storageService, t);
          if (!i) {
            const _ = this.composerDataService.getHandleIfLoaded(t);
            i = _ ? this.composerDataService.getComposerData(_)?.conversationState : void 0;
          }
          if (!i) {
            console.warn("[AgentCompatService] No conversation state found for cloud transfer", {
              composerId: t
            });
            return;
          }
          const s = mg.fromBinary(i.toBinary()),
            o = new Set(),
            a = new Map(),
            l = new Set(),
            c = [],
            u = _ => {
              _ && _.length > 0 && o.add(av(_));
            },
            d = _ => {
              for (const b of _.turns) u(b);
              _.summary && u(_.summary), u(_.summaryArchive);
              for (const b of _.todos) u(b);
              _.plan && u(_.plan);
              for (const [, b] of Object.entries(_.fileStates)) u(b);
              for (const b of Object.values(_.fileStatesV2)) u(b.content), u(b.initialContent);
              for (const b of _.summaryArchives) u(b);
              for (const b of _.rootPromptMessagesJson) u(b);
              for (const b of Object.values(_.subagentStates)) b.conversationState && d(b.conversationState);
              for (const b of Object.values(_.subagentStateRefs)) if (u(b), b && b.length > 0) {
                const y = av(b);
                l.has(y) || (l.add(y), c.push(y));
              }
            };
          d(s);
          const h = new Set(),
            p = async () => {
              const _ = [...o].filter(y => !h.has(y));
              for (const y of _) h.add(y);
              const b = await hms(n, r, _);
              for (const [y, S] of b.entries()) {
                const k = _[y];
                S.ok ? S.blob && a.set(k, S.blob) : this.logService.error("[AgentCompatService] Failed to fetch blob for cloud transfer", {
                  blobIdHex: k,
                  error: S.error
                });
              }
            };
          for (await p(); c.length > 0;) {
            const _ = c.splice(0);
            for (const b of _) {
              const y = a.get(b);
              if (y) try {
                const S = VBt.fromBinary(y);
                S.conversationState && d(S.conversationState);
              } catch (S) {
                this.logService.error("[AgentCompatService] Failed to decode subagent state blob for cloud transfer", {
                  blobIdHex: b,
                  error: S
                });
              }
            }
            await p();
          }
          await this.collectNestedBlobs(n, r, a, new Set(o)), await this.collectConversationStateGraphBlobs(n, s, r, a);
          try {
            await this.embedPastChatTranscriptsForCloudTransfer(a);
          } catch (_) {
            console.warn("[AgentCompatService] Failed to embed past chat transcripts for cloud transfer", {
              composerId: t,
              error: _
            });
          }
          try {
            await this.embedPlanSelectionsForCloudTransfer(a);
          } catch (_) {
            console.warn("[AgentCompatService] Failed to embed plan selections for cloud transfer", {
              composerId: t,
              error: _
            });
          }
          try {
            await this.embedImplicitFileMentionsForCloudTransfer(a);
          } catch (_) {
            console.warn("[AgentCompatService] Failed to embed implicit file mentions for cloud transfer", {
              composerId: t,
              error: _
            });
          }
          const f = s.toBinary(),
            g = await gd0(f);
          return a.set(av(g), f), {
            conversationStateStructure: s,
            blobs: a
          };
        }
        static encodeTranscriptFilename(t) {
          return `${encodeURIComponent(t).replace(/%/g, "_")}.txt`;
        }
        static getBasename(t) {
          const n = t.replace(/\\/g, "/").split("/");
          return n[n.length - 1] ?? t;
        }
        static countLinesAndLastColumn(t) {
          const e = t.split(`
`),
            n = Math.max(1, e.length),
            i = (e[e.length - 1]?.length ?? 0) + 1;
          return {
            endLine: n,
            endCol: i
          };
        }
        static extractAtMentionTokens(t) {
          const e = [],
            n = /@([^\s]+)/g;
          let i;
          for (; (i = n.exec(t)) !== null;) {
            const s = (i[1] ?? "").replace(/[)\],.?!;:]+$/g, "");
            s.trim().length > 0 && e.push(s);
          }
          return e;
        }
        async embedPastChatTranscriptsForCloudTransfer(t) {
          const e = this.workspaceContextService.getWorkspace(),
            n = await Dze(e, this.pathService),
            i = new Map(),
            r = new _be(B2i);
          for (const [s, o] of t) {
            await r.yieldIfExhausted();
            let a;
            try {
              a = Qk.fromBinary(o);
            } catch {
              continue;
            }
            const l = a.selectedContext,
              c = l?.pastChats ?? [];
            if (!l || c.length === 0) continue;
            l.codeSelections || (l.codeSelections = []);
            const u = l.codeSelections,
              d = new Set(u.map(p => p.relativePath).filter(p => typeof p == "string"));
            let h = !1;
            for (const p of c) {
              const f = p.agentId ?? "";
              if (f.trim().length === 0) continue;
              const g = WRn(f),
                _ = Kbe.encodeTranscriptFilename(f),
                b = _.replace(/\.txt$/, ""),
                y = `agent-transcripts/${g}/${g}.txt`,
                S = `${b}.jsonl`,
                k = `agent-transcripts/${g}/${g}.jsonl`,
                w = `agent-transcripts/${S}`,
                T = `agent-transcripts/${_}`;
              if (d.has(k) || d.has(y) || d.has(w) || d.has(T)) continue;
              const I = i.get(f);
              let A = I?.text,
                P = I?.relativePath ?? k,
                M = I?.uri ?? st.joinPath(n, g, `${g}.jsonl`);
              if (A === void 0) {
                const j = await EIf(this.fileService, olt({
                  transcriptsDir: n,
                  conversationId: f,
                  preferJsonl: !0
                }), {
                  maxBytes: Wml,
                  headBytes: Gml
                });
                if (j) {
                  A = j.content, M = j.uri;
                  const $ = st.joinPath(n, g, `${g}.jsonl`),
                    H = st.joinPath(n, g, `${g}.txt`),
                    W = st.joinPath(n, S),
                    z = st.joinPath(n, _);
                  P = new Map([[$.path, k], [H.path, y], [W.path, w], [z.path, T]]).get(j.uri.path) ?? k;
                } else A = "";
                i.set(f, {
                  text: A,
                  uri: M,
                  relativePath: P
                });
              }
              if (A.trim().length === 0) continue;
              const {
                  endLine: N,
                  endCol: O
                } = Kbe.countLinesAndLastColumn(A),
                U = new $Bt({
                  content: A,
                  path: M.toString(),
                  relativePath: P,
                  range: new i6e({
                    start: new kY({
                      line: 1,
                      column: 1
                    }),
                    end: new kY({
                      line: N,
                      column: O
                    })
                  })
                });
              u.push(U), d.add(k), d.add(y), d.add(w), d.add(T), h = !0;
            }
            if (h) try {
              t.set(s, a.toBinary());
            } catch (p) {
              console.warn("[AgentCompatService] Failed to re-serialize UserMessage after embedding transcripts", {
                blobIdHex: s,
                error: p
              });
            }
          }
        }
        async embedPlanSelectionsForCloudTransfer(t) {
          const e = [],
            n = new _be(B2i);
          for (const [i, r] of t) {
            await n.yieldIfExhausted();
            let s;
            try {
              s = gW.fromBinary(r);
            } catch {
              continue;
            }
            if (s.message.case !== "toolCall") continue;
            const o = s.message.value;
            if (o.tool.case !== "createPlanToolCall") continue;
            const a = o.tool.value,
              l = a.args?.plan ?? "",
              c = a.result?.planUri ?? "",
              u = Kbe.getBasename(c);
            l.trim().length === 0 || c.trim().length === 0 || u.trim().length === 0 || e.push({
              planUri: c,
              planText: l,
              basename: u
            });
          }
          if (e.length !== 0) for (const [i, r] of t) {
            await n.yieldIfExhausted();
            let s;
            try {
              s = Qk.fromBinary(r);
            } catch {
              continue;
            }
            const o = s.text ?? "";
            if (o.trim().length === 0) continue;
            const a = e.find(g => !!(o.includes(g.planUri) || o.includes(g.basename)));
            if (!a) continue;
            s.selectedContext || (s.selectedContext = new Xse());
            const l = s.selectedContext;
            l.codeSelections || (l.codeSelections = []);
            const c = l.codeSelections;
            if (c.some(g => {
              const _ = g.relativePath ?? "",
                b = g.path ?? "";
              return _.includes(a.basename) || b.includes(a.basename);
            })) continue;
            const d = `.cursor/plans/${a.basename}`,
              h = a.planText,
              {
                endLine: p,
                endCol: f
              } = Kbe.countLinesAndLastColumn(h);
            c.push(new $Bt({
              content: h,
              path: a.planUri,
              relativePath: d,
              range: new i6e({
                start: new kY({
                  line: 1,
                  column: 1
                }),
                end: new kY({
                  line: p,
                  column: f
                })
              })
            }));
            try {
              t.set(i, s.toBinary());
            } catch (g) {
              console.warn("[AgentCompatService] Failed to re-serialize UserMessage after embedding plan selection", {
                blobIdHex: i,
                error: g
              });
            }
          }
        }
        async embedImplicitFileMentionsForCloudTransfer(t) {
          const n = this.workspaceContextService.getWorkspace().folders.map(c => c.uri);
          if (n.length === 0) return;
          const i = 512e3,
            r = 24e3,
            s = 6,
            o = new Set([".ts", ".tsx", ".js", ".jsx", ".json", ".md", ".txt", ".proto", ".yml", ".yaml", ".toml", ".sql"]),
            a = async c => {
              for (const u of n) {
                const d = st.joinPath(u, c);
                try {
                  const h = await this.fileService.readFile(d);
                  if (h.value.byteLength > i) return;
                  const p = h.value.toString();
                  return p.includes("\0") ? void 0 : {
                    uri: d,
                    content: p
                  };
                } catch {}
              }
            },
            l = new _be(B2i);
          for (const [c, u] of t) {
            await l.yieldIfExhausted();
            let d;
            try {
              d = Qk.fromBinary(u);
            } catch {
              continue;
            }
            const h = d.text ?? "";
            if (h.trim().length === 0) continue;
            const p = Kbe.extractAtMentionTokens(h).filter(y => y.includes("/") || y.includes("\\")).slice(0, s);
            if (p.length === 0) continue;
            d.selectedContext || (d.selectedContext = new Xse());
            const f = d.selectedContext;
            f.codeSelections || (f.codeSelections = []);
            const g = f.codeSelections,
              _ = new Set(g.map(y => y.relativePath).filter(y => typeof y == "string"));
            let b = !1;
            for (const y of p) {
              const S = y.replace(/\\/g, "/"),
                k = S.includes(".") ? S.slice(S.lastIndexOf(".")).toLowerCase() : "";
              if (!o.has(k) || _.has(S)) continue;
              const w = await a(S);
              if (!w) continue;
              const T = w.content,
                I = T.length > r ? `${T.slice(0, r)}

... (truncated) ...
` : T,
                {
                  endLine: A,
                  endCol: P
                } = Kbe.countLinesAndLastColumn(I);
              g.push(new $Bt({
                content: I,
                path: w.uri.toString(),
                relativePath: S,
                range: new i6e({
                  start: new kY({
                    line: 1,
                    column: 1
                  }),
                  end: new kY({
                    line: A,
                    column: P
                  })
                })
              })), _.add(S), b = !0;
            }
            if (b) try {
              t.set(c, d.toBinary());
            } catch (y) {
              console.warn("[AgentCompatService] Failed to re-serialize UserMessage after embedding implicit file mentions", {
                blobIdHex: c,
                error: y
              });
            }
          }
        }
        async collectConversationStateGraphBlobs(t, e, n, i) {
          const r = new Set();
          await fze(e, {
            getBlob: async (d, h) => {
              const p = av(h),
                f = i.get(p);
              if (f) return f;
              throw r.add(p), new Error(`${b2i}: ${p}`);
            }
          });
          const s = [...r],
            o = new Map();
          for (const [d, h] of (await hms(t, n, s)).entries()) h.ok && h.blob && o.set(s[d], h.blob);
          const c = (await fze(e, {
              getBlob: async (d, h) => {
                const p = av(h),
                  f = i.get(p);
                if (f) return f;
                const g = o.get(p) ?? (await n.getBlob(d, h));
                if (!g) throw new Error(`${b2i}: ${p}`);
                return i.set(p, g), g;
              }
            })).map(d => av(d)).filter(d => !i.get(d)),
            u = await hms(t, n, c, d => !d.ok || !d.blob);
          for (const [d, h] of u.entries()) {
            const p = c[d];
            if (!h.ok) throw h.error;
            if (!h.blob) throw new Error(`${b2i}: ${p}`);
            i.set(p, h.blob);
          }
        }
        async collectNestedBlobs(t, e, n, i, r = new Set(), s = new Set()) {
          const o = new Set(),
            a = d => {
              if (d && d.length > 0) {
                const h = av(d);
                i.has(h) || o.add(h);
              }
            },
            l = d => {
              d && d.length > 0 && r.add(av(d)), a(d);
            },
            c = d => {
              const h = Qk.fromBinary(d);
              if (!h.selectedContext) return !1;
              const p = [];
              lls(h.selectedContext, p);
              for (const f of p) a(f);
              return !0;
            },
            u = new _be(B2i);
          for (const [d, h] of n) if (!i.has(d + ":parsed") && (i.add(d + ":parsed"), await u.yieldIfExhausted(), !s.has(d))) {
            if (r.has(d)) try {
              c(h);
              continue;
            } catch {}
            try {
              const p = vW.fromBinary(h);
              let f = !1;
              if (p.turn.case === "agentConversationTurn") {
                f = !0;
                const g = p.turn.value;
                l(g.userMessage);
                for (const _ of g.steps) _.length > 0 && s.add(av(_)), a(_);
              } else if (p.turn.case === "shellConversationTurn") {
                f = !0;
                const g = p.turn.value;
                a(g.shellCommand), a(g.shellOutput);
              }
              if (f) continue;
            } catch {}
            try {
              if (gW.fromBinary(h).message.case) continue;
            } catch {}
            try {
              const p = X$o.fromBinary(h);
              let f = !1;
              for (const g of p.summarizedMessages) f = !0, a(g);
              if (p.summaryMessage && p.summaryMessage.length > 0 && (f = !0, a(p.summaryMessage)), f) continue;
            } catch {}
            try {
              if (c(h)) continue;
            } catch {}
          }
          if (o.size > 0) {
            const d = [...o];
            for (const p of d) i.add(p);
            const h = await hms(t, e, d);
            for (const [p, f] of h.entries()) {
              const g = d[p];
              f.ok ? f.blob && n.set(g, f.blob) : this.logService.error("[AgentCompatService] Failed to fetch nested blob", {
                blobIdHex: g,
                error: f.error
              });
            }
            await this.collectNestedBlobs(t, e, n, i, r, s);
          }
        }