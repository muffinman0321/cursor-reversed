async deliverInteractiveChildCompletionBestEffort(e) {
          try {
            const t = this.experimentService.checkFeatureGate(uEo, {
                disableExposureLog: !0
              }),
              n = this.composerDataService.getComposerData(e.composerHandle),
              i = n?.subagentInfo?.parentComposerId;
            if (i === void 0) return;
            const r = VHh(e.composerHandle, e),
              s = zit({
                composer: n,
                getComposer: v => this.composerDataService.getHandleIfLoaded(v)?.data,
                includeSideChats: !0
              }),
              o = e.composerHandle.data.fullConversationHeadersOnly.filter(v => v.type === kr.HUMAN),
              a = o.at(-1),
              c = a === void 0 ? void 0 : e.composerHandle.data.conversationMap[a.bubbleId],
              l = o.length > 1 && c !== void 0 && c.isSimulatedMsg !== !0 && c.subagentSpawnTaskToolCallId === void 0,
              u = lk_({
                inboxGateEnabled: t,
                wakeEnabled: this.environmentService.isGlass === !0,
                subagentTypeName: n?.subagentInfo?.subagentTypeName,
                isTaskOrigin: n?.subagentInfo?.subagentType === _he.TASK,
                currentTurnIsDirectUserEntered: l,
                parentComposerId: i,
                owningProjectAgentId: s,
                ...r
              });
            if (u === "none") return;
            iTh(i, v => {
              const b = this.composerDataService.getHandleIfLoaded(v);
              if (!(b === void 0 || b.data.hasInteractiveChildInboxActivity === !0)) return {
                stamp: () => {
                  this.composerDataService.updateComposerDataSetStore(b, y => y("hasInteractiveChildInboxActivity", !0));
                }
              };
            });
            const h = hB_(e.composerHandle),
              p = jHh(e.composerHandle),
              g = e.turnEnded.status === "success" ? void 0 : e.turnEnded.error;
            if (u === "background-task") {
              this.backgroundWorkService.enqueue(uk_({
                parentComposerId: i,
                childComposerId: e.childComposerId,
                runId: e.runId,
                turnId: h?.runId,
                currentTurnIsDirectUserEntered: l,
                status: e.turnEnded.status,
                title: this.composerDataService.getComposerTitle(e.childComposerId),
                errorText: g,
                resultText: p
              }));
              return;
            }
            const f = await this.resolveAgentStoreFilesDir(i);
            if (f === void 0) return;
            await hk_(this.fileService, {
              parentStoreFilesDir: f,
              turn: {
                parentComposerId: i,
                childComposerId: e.childComposerId,
                runId: h?.runId ?? e.runId,
                status: e.turnEnded.status,
                errorText: g,
                resultText: p,
                finishedAt: new Date(),
                pathTimestamp: h?.pathTimestamp
              }
            });
          } catch (t) {
            this.logService.warn("[AgentCompatService] Failed to persist or wake interactive-child completion", {
              conversationId: e.childComposerId,
              error: t
            });
          }
        }
        async flushTranscriptForConversation(e) {
          const t = this._activeCheckpointHandlers.get(e);
          if (t) try {
            await t.flush();
          } catch (n) {
            this.logService.warn("[AgentCompatService] Failed to flush transcript for conversation", {
              conversationId: e,
              error: n
            });
          }
        }
        async getConversationStateForCloudTransfer(e, t) {
          const n = Vh();
          let i = t;
          if (!i) {
            const b = this._activeCheckpointHandlers.get(e);
            b && (i = b.getLatestCheckpoint());
          }
          const r = new AN(this.storageService, e);
          if (!i) {
            const b = this.composerDataService.getHandleIfLoaded(e);
            i = b ? this.composerDataService.getComposerData(b)?.conversationState : void 0;
          }
          if (!i) {
            console.warn("[AgentCompatService] No conversation state found for cloud transfer", {
              composerId: e
            });
            return;
          }
          const s = ig.fromBinary(i.toBinary()),
            o = new Set(),
            a = new Map(),
            c = new Set(),
            l = [],
            u = b => {
              b && b.length > 0 && o.add(av(b));
            },
            h = b => {
              for (const y of b.turns) u(y);
              b.summary && u(b.summary), u(b.summaryArchive);
              for (const y of b.todos) u(y);
              b.plan && u(b.plan);
              for (const [, y] of Object.entries(b.fileStates)) u(y);
              for (const y of Object.values(b.fileStatesV2)) u(y.content), u(y.initialContent);
              for (const y of b.summaryArchives) u(y);
              for (const y of b.rootPromptMessagesJson) u(y);
              for (const y of Object.values(b.subagentStates)) y.conversationState && h(y.conversationState);
              for (const y of Object.values(b.subagentStateRefs)) if (u(y), y && y.length > 0) {
                const w = av(y);
                c.has(w) || (c.add(w), l.push(w));
              }
            };
          h(s);
          const p = new Set(),
            g = async () => {
              const b = [...o].filter(w => !p.has(w));
              for (const w of b) p.add(w);
              const y = await aor(n, r, b);
              for (const [w, E] of y.entries()) {
                const x = b[w];
                E.ok ? E.blob && a.set(x, E.blob) : this.logService.error("[AgentCompatService] Failed to fetch blob for cloud transfer", {
                  blobIdHex: x,
                  error: E.error
                });
              }
            };
          for (await g(); l.length > 0;) {
            const b = l.splice(0);
            for (const y of b) {
              const w = a.get(y);
              if (w) try {
                const E = OGt.fromBinary(w);
                E.conversationState && h(E.conversationState);
              } catch (E) {
                this.logService.error("[AgentCompatService] Failed to decode subagent state blob for cloud transfer", {
                  blobIdHex: y,
                  error: E
                });
              }
            }
            await g();
          }
          await this.collectNestedBlobs(n, r, a, new Set(o)), await this.collectConversationStateGraphBlobs(n, s, r, a);
          try {
            await this.embedPastChatTranscriptsForCloudTransfer(a);
          } catch (b) {
            console.warn("[AgentCompatService] Failed to embed past chat transcripts for cloud transfer", {
              composerId: e,
              error: b
            });
          }
          try {
            await this.embedPlanSelectionsForCloudTransfer(a);
          } catch (b) {
            console.warn("[AgentCompatService] Failed to embed plan selections for cloud transfer", {
              composerId: e,
              error: b
            });
          }
          try {
            await this.embedImplicitFileMentionsForCloudTransfer(a);
          } catch (b) {
            console.warn("[AgentCompatService] Failed to embed implicit file mentions for cloud transfer", {
              composerId: e,
              error: b
            });
          }
          const f = s.toBinary(),
            v = await dB_(f);
          return a.set(av(v), f), {
            conversationStateStructure: s,
            blobs: a
          };
        }
        static encodeTranscriptFilename(e) {
          return `${encodeURIComponent(e).replace(/%/g, "_")}.txt`;
        }
        static getBasename(e) {
          const n = e.replace(/\\/g, "/").split("/");
          return n[n.length - 1] ?? e;
        }
        static countLinesAndLastColumn(e) {
          const t = e.split(`
`),
            n = Math.max(1, t.length),
            i = (t[t.length - 1]?.length ?? 0) + 1;
          return {
            endLine: n,
            endCol: i
          };
        }
        static extractAtMentionTokens(e) {
          const t = [],
            n = /@([^\s]+)/g;
          let i;
          for (; (i = n.exec(e)) !== null;) {
            const s = (i[1] ?? "").replace(/[)\],.?!;:]+$/g, "");
            s.trim().length > 0 && t.push(s);
          }
          return t;
        }
        async embedPastChatTranscriptsForCloudTransfer(e) {
          const t = this.workspaceContextService.getWorkspace(),
            n = await o$e(t, this.pathService),
            i = new Map(),
            r = new wbe(B4n);
          for (const [s, o] of e) {
            await r.yieldIfExhausted();
            let a;
            try {
              a = o0.fromBinary(o);
            } catch {
              continue;
            }
            const c = a.selectedContext,
              l = c?.pastChats ?? [];
            if (!c || l.length === 0) continue;
            c.codeSelections || (c.codeSelections = []);
            const u = c.codeSelections,
              h = new Set(u.map(g => g.relativePath).filter(g => typeof g == "string"));
            let p = !1;
            for (const g of l) {
              const f = g.agentId ?? "";
              if (f.trim().length === 0) continue;
              const v = jzt(f),
                b = gpe.encodeTranscriptFilename(f),
                y = b.replace(/\.txt$/, ""),
                w = `agent-transcripts/${v}/${v}.txt`,
                E = `${y}.jsonl`,
                x = `agent-transcripts/${v}/${v}.jsonl`,
                A = `agent-transcripts/${E}`,
                M = `agent-transcripts/${b}`;
              if (h.has(x) || h.has(w) || h.has(A) || h.has(M)) continue;
              const D = i.get(f);
              let L = D?.text,
                O = D?.relativePath ?? x,
                F = D?.uri ?? Ae.joinPath(n, v, `${v}.jsonl`);
              if (L === void 0) {
                const j = await APh(this.fileService, r$e({
                  transcriptsDir: n,
                  conversationId: f,
                  preferJsonl: !0
                }), {
                  maxBytes: mRo,
                  headBytes: gRo
                });
                if (j) {
                  L = j.content, F = j.uri;
                  const q = Ae.joinPath(n, v, `${v}.jsonl`),
                    z = Ae.joinPath(n, v, `${v}.txt`),
                    Y = Ae.joinPath(n, E),
                    Z = Ae.joinPath(n, b);
                  O = new Map([[q.path, x], [z.path, w], [Y.path, A], [Z.path, M]]).get(j.uri.path) ?? x;
                } else L = "";
                i.set(f, {
                  text: L,
                  uri: F,
                  relativePath: O
                });
              }
              if (L.trim().length === 0) continue;
              const {
                  endLine: H,
                  endCol: B
                } = gpe.countLinesAndLastColumn(L),
                G = new Lwt({
                  content: L,
                  path: F.toString(),
                  relativePath: O,
                  range: new G1e({
                    start: new q$({
                      line: 1,
                      column: 1
                    }),
                    end: new q$({
                      line: H,
                      column: B
                    })
                  })
                });
              u.push(G), h.add(x), h.add(w), h.add(A), h.add(M), p = !0;
            }
            if (p) try {
              e.set(s, a.toBinary());
            } catch (g) {
              console.warn("[AgentCompatService] Failed to re-serialize UserMessage after embedding transcripts", {
                blobIdHex: s,
                error: g
              });
            }
          }
        }
        async embedPlanSelectionsForCloudTransfer(e) {
          const t = [],
            n = new wbe(B4n);
          for (const [i, r] of e) {
            await n.yieldIfExhausted();
            let s;
            try {
              s = Pq.fromBinary(r);
            } catch {
              continue;
            }
            if (s.message.case !== "toolCall") continue;
            const o = s.message.value;
            if (o.tool.case !== "createPlanToolCall") continue;
            const a = o.tool.value,
              c = a.args?.plan ?? "",
              l = a.result?.planUri ?? "",
              u = gpe.getBasename(l);
            c.trim().length === 0 || l.trim().length === 0 || u.trim().length === 0 || t.push({
              planUri: l,
              planText: c,
              basename: u
            });
          }
          if (t.length !== 0) for (const [i, r] of e) {
            await n.yieldIfExhausted();
            let s;
            try {
              s = o0.fromBinary(r);
            } catch {
              continue;
            }
            const o = s.text ?? "";
            if (o.trim().length === 0) continue;
            const a = t.find(v => !!(o.includes(v.planUri) || o.includes(v.basename)));
            if (!a) continue;
            s.selectedContext || (s.selectedContext = new Ste());
            const c = s.selectedContext;
            c.codeSelections || (c.codeSelections = []);
            const l = c.codeSelections;
            if (l.some(v => {
              const b = v.relativePath ?? "",
                y = v.path ?? "";
              return b.includes(a.basename) || y.includes(a.basename);
            })) continue;
            const h = `.cursor/plans/${a.basename}`,
              p = a.planText,
              {
                endLine: g,
                endCol: f
              } = gpe.countLinesAndLastColumn(p);
            l.push(new Lwt({
              content: p,
              path: a.planUri,
              relativePath: h,
              range: new G1e({
                start: new q$({
                  line: 1,
                  column: 1
                }),
                end: new q$({
                  line: g,
                  column: f
                })
              })
            }));
            try {
              e.set(i, s.toBinary());
            } catch (v) {
              console.warn("[AgentCompatService] Failed to re-serialize UserMessage after embedding plan selection", {
                blobIdHex: i,
                error: v
              });
            }
          }
        }
        async embedImplicitFileMentionsForCloudTransfer(e) {
          const n = this.workspaceContextService.getWorkspace().folders.map(l => l.uri);
          if (n.length === 0) return;
          const i = 512e3,
            r = 24e3,
            s = 6,
            o = new Set([".ts", ".tsx", ".js", ".jsx", ".json", ".md", ".txt", ".proto", ".yml", ".yaml", ".toml", ".sql"]),
            a = async l => {
              for (const u of n) {
                const h = Ae.joinPath(u, l);
                try {
                  const p = await this.fileService.readFile(h);
                  if (p.value.byteLength > i) return;
                  const g = p.value.toString();
                  return g.includes("\0") ? void 0 : {
                    uri: h,
                    content: g
                  };
                } catch {}
              }
            },
            c = new wbe(B4n);
          for (const [l, u] of e) {
            await c.yieldIfExhausted();
            let h;
            try {
              h = o0.fromBinary(u);
            } catch {
              continue;
            }
            const p = h.text ?? "";
            if (p.trim().length === 0) continue;
            const g = gpe.extractAtMentionTokens(p).filter(w => w.includes("/") || w.includes("\\")).slice(0, s);
            if (g.length === 0) continue;
            h.selectedContext || (h.selectedContext = new Ste());
            const f = h.selectedContext;
            f.codeSelections || (f.codeSelections = []);
            const v = f.codeSelections,
              b = new Set(v.map(w => w.relativePath).filter(w => typeof w == "string"));
            let y = !1;
            for (const w of g) {
              const E = w.replace(/\\/g, "/"),
                x = E.includes(".") ? E.slice(E.lastIndexOf(".")).toLowerCase() : "";
              if (!o.has(x) || b.has(E)) continue;
              const A = await a(E);
              if (!A) continue;
              const M = A.content,
                D = M.length > r ? `${M.slice(0, r)}

... (truncated) ...
` : M,
                {
                  endLine: L,
                  endCol: O
                } = gpe.countLinesAndLastColumn(D);
              v.push(new Lwt({
                content: D,
                path: A.uri.toString(),
                relativePath: E,
                range: new G1e({
                  start: new q$({
                    line: 1,
                    column: 1
                  }),
                  end: new q$({
                    line: L,
                    column: O
                  })
                })
              })), b.add(E), y = !0;
            }
            if (y) try {
              e.set(l, h.toBinary());
            } catch (w) {
              console.warn("[AgentCompatService] Failed to re-serialize UserMessage after embedding implicit file mentions", {
                blobIdHex: l,
                error: w
              });
            }
          }
        }
        async collectConversationStateGraphBlobs(e, t, n, i) {
          const r = new Set();
          await V7e(t, {
            getBlob: async (h, p) => {
              const g = av(p),
                f = i.get(g);
              if (f) return f;
              throw r.add(g), new Error(`${Isr}: ${g}`);
            }
          });
          const s = [...r],
            o = new Map();
          for (const [h, p] of (await aor(e, n, s)).entries()) p.ok && p.blob && o.set(s[h], p.blob);
          const l = (await V7e(t, {
              getBlob: async (h, p) => {
                const g = av(p),
                  f = i.get(g);
                if (f) return f;
                const v = o.get(g) ?? (await n.getBlob(h, p));
                if (!v) throw new Error(`${Isr}: ${g}`);
                return i.set(g, v), v;
              }
            })).map(h => av(h)).filter(h => !i.get(h)),
            u = await aor(e, n, l, h => !h.ok || !h.blob);
          for (const [h, p] of u.entries()) {
            const g = l[h];
            if (!p.ok) throw p.error;
            if (!p.blob) throw new Error(`${Isr}: ${g}`);
            i.set(g, p.blob);
          }
        }
        async collectNestedBlobs(e, t, n, i, r = new Set(), s = new Set()) {
          const o = new Set(),
            a = h => {
              if (h && h.length > 0) {
                const p = av(h);
                i.has(p) || o.add(p);
              }
            },
            c = h => {
              h && h.length > 0 && r.add(av(h)), a(h);
            },
            l = h => {
              const p = o0.fromBinary(h);
              if (!p.selectedContext) return !1;
              const g = [];
              nEo(p.selectedContext, g);
              for (const f of g) a(f);
              return !0;
            },
            u = new wbe(B4n);
          for (const [h, p] of n) if (!i.has(h + ":parsed") && (i.add(h + ":parsed"), await u.yieldIfExhausted(), !s.has(h))) {
            if (r.has(h)) try {
              l(p);
              continue;
            } catch {}
            try {
              const g = LG.fromBinary(p);
              let f = !1;
              if (g.turn.case === "agentConversationTurn") {
                f = !0;
                const v = g.turn.value;
                c(v.userMessage);
                for (const b of v.steps) b.length > 0 && s.add(av(b)), a(b);
              } else if (g.turn.case === "shellConversationTurn") {
                f = !0;
                const v = g.turn.value;
                a(v.shellCommand), a(v.shellOutput);
              }
              if (f) continue;
            } catch {}
            try {
              if (Pq.fromBinary(p).message.case) continue;
            } catch {}
            try {
              const g = Ieo.fromBinary(p);
              let f = !1;
              for (const v of g.summarizedMessages) f = !0, a(v);
              if (g.summaryMessage && g.summaryMessage.length > 0 && (f = !0, a(g.summaryMessage)), f) continue;
            } catch {}
            try {
              if (l(p)) continue;
            } catch {}
          }
          if (o.size > 0) {
            const h = [...o];
            for (const g of h) i.add(g);
            const p = await aor(e, t, h);
            for (const [g, f] of p.entries()) {
              const v = h[g];
              f.ok ? f.blob && n.set(v, f.blob) : this.logService.error("[AgentCompatService] Failed to fetch nested blob", {
                blobIdHex: v,
                error: f.error
              });
            }
            await this.collectNestedBlobs(e, t, n, i, r, s);
          }
        }