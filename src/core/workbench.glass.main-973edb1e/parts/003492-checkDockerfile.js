async checkDockerfile(t) {
      const e = await this.createComposer({
        partialState: {
          unifiedMode: "agent"
        }
      });
      if (!e) {
        this._composerLogService.error("[composer] error creating composer for dockerfile check", e);
        return;
      }
      const {
        composerId: n,
        weakHandle: i
      } = e;
      this.composerContextService.removeAllListContext({
        composerHandle: i,
        contextType: "fileSelections"
      }), this.composerContextService.addContext({
        composerHandle: i,
        contextType: "externalLinks",
        value: {
          url: "https://cursor.com/environment-json-dockerfile.md",
          addedWithoutMention: !0,
          uuid: xi()
        },
        shouldShowPreview: !1
      }), this.composerContextService.addContext({
        composerHandle: i,
        contextType: "fileSelections",
        value: {
          uri: t
        },
        shouldShowPreview: !1
      });
      const r = "Is this a proper dockerfile for background agents?";
      this.updateComposer(i, {
        text: r,
        richText: r
      }), await this.composerChatService.submitChatMaybeAbortCurrent(n, r);
    }
    async fixCanvasError(t, e) {
      const n = lMr(t, e);
      await this.sendFormattedCanvasFixPrompt(n);
    }
    async newComposerChatWithReferencedCanvas(t, e) {
      const n = xui(t);
      if (this.cursorIgnoreService.shouldBlockUriFromReading(n)) return;
      const i = await this.createComposer({
        partialState: {
          unifiedMode: "agent"
        },
        openInNewTab: !0
      });
      if (!i) {
        this.logService.error("[composer] failed to create composer for newComposerChatWithReferencedCanvas");
        return;
      }
      const {
        composerId: r,
        weakHandle: s
      } = i;
      this.composerContextService.addContext({
        composerHandle: s,
        contextType: "fileSelections",
        value: {
          uri: n
        },
        shouldShowPreview: !1
      });
      const o = e?.trim();
      if (o) {
        const a = this.getComposer(s),
          l = a?.text ?? "",
          c = a?.richText ?? "",
          u = `${l}${o}`,
          d = WEk(c, o, u);
        this.updateComposer(s, {
          text: u,
          richText: d
        });
      }
      this.composerEventService.fireShouldForceText({
        composerId: r
      }), await this.composerViewsService.showAndFocus(r);
    }
    async sendFormattedCanvasFixPrompt(t) {
      const e = this._resolveActiveAgentComposerForWindow(),
        n = e?.composerId ?? this.composerDataService.selectedComposerId,
        i = e?.handle ?? this.composerDataService.getHandleIfLoaded(n);
      if (!i) {
        this.logService.error("[composer] no loaded composer for canvas fix");
        return;
      }
      this.updateComposer(i, {
        text: t,
        richText: ""
      }), this.composerEventService.fireShouldForceText({
        composerId: n
      });
    }
    async insertSelectionIntoComposer(t, e) {
      e?.origin === "terminal" && this.analyticsService.trackEvent("terminal.addToComposer", {
        mode: "composer"
      });
      const n = this.composerDataService.resolveComposerIdToSelected(t),
        i = this.composerDataService.getHandleIfLoaded(n);
      if (!i || !this.getComposer(i)) return;
      let s = [];
      if (e?.origin === "editor") {
        if (s = await Cfh(this.aiService, this._codeEditorService), s.length === 0) {
          const o = await this.getEditorCode();
          o && (s = [o]);
        }
      } else if (e?.origin === "terminal") {
        const o = await this.getTerminalText();
        if (o && (s = [o]), s.length === 0) {
          const a = this.terminalService.getActiveInstance(),
            l = a?.resource;
          if (l && !this.cursorIgnoreService.shouldBlockUriFromReading(l)) {
            const c = xi(),
              u = a?.title || "Terminal",
              d = `terminal:${l.toString()}`;
            this.composerContextService.addContextToLastFocused({
              composerHandle: this.composerDataService.getHandleIfLoaded(n),
              contextType: "terminalFiles",
              value: {
                uri: l,
                text: u,
                uuid: c
              },
              uuid: c,
              shouldShowPreview: !1
            });
            const h = this.composerDataService.getComposerData(i);
            if (h) {
              if (h.richText?.includes(`"storedKey":${JSON.stringify(d)}`)) return;
              const f = `@${u}`,
                g = await this.terminalService.getTerminalFilePathFromResource(l),
                _ = WFe(h.richText, [{
                  display: f,
                  mentionName: u,
                  typeaheadType: "terminal",
                  uuid: c,
                  storedKey: d,
                  text: g ?? f
                }]),
                b = h.text || "",
                y = b + (b && !b.endsWith(" ") ? " " : "") + f + " ";
              this.composerDataService.updateComposerData(i, {
                text: y,
                richText: _
              }), this.composerEventService.fireShouldForceText({
                composerId: n
              });
            }
          }
          return;
        }
      }
      if (s.length !== 0) for (const o of s) this.cursorIgnoreService.shouldBlockUriFromReading(st.revive(o.uri)) || this.addCodeSelectionWithInlineMention(n, o, e?.origin);
    }
    async fixPlainTextSelection(t, e, n) {
      const i = await this.createComposer({
        partialState: {}
      });
      if (!i) return;
      const {
        composerId: r,
        weakHandle: s
      } = i;
      this.updateComposer(s, {
        text: e,
        context: Ly()
      }), this.addPlainTextSelection(r, t, n), this.composerChatService.submitChatMaybeAbortCurrent(r, e);
    }
    addPlainTextSelection(t, e, n) {
      const i = this.composerDataService.resolveComposerIdToSelected(t),
        r = n?.fakeFileName ?? "plaintext.txt",
        s = this.workspaceContextService.resolveRelativePath(r),
        o = e.split(`
`),
        a = xi();
      if (this.composerViewsService.focus(t), this.composerContextService.addContextToLastFocused({
        composerHandle: this.composerDataService.getHandleIfLoaded(i),
        contextType: "selections",
        value: {
          uri: s,
          uuid: a,
          text: e,
          rawText: e,
          range: {
            selectionStartLineNumber: 1,
            selectionStartColumn: 1,
            positionLineNumber: o.length,
            positionColumn: Math.max(o[o.length - 1]?.length ?? 1, 1)
          }
        },
        uuid: a,
        shouldShowPreview: !1
      }), n?.addMention) {
        const l = this.composerDataService.getHandleIfLoaded(i),
          c = l ? this.composerDataService.getComposerData(l) : void 0;
        if (l && c) {
          const u = `@${r}`,
            d = WFe(c.richText, [{
              display: u,
              mentionName: u.substring(1),
              typeaheadType: "code",
              uuid: a,
              storedKey: a
            }]),
            h = c.text || "",
            p = h + (h && !h.endsWith(" ") ? " " : "") + u + " ";
          this.composerDataService.updateComposerData(l, {
            text: p,
            richText: d
          }), this.composerEventService.fireShouldForceText({
            composerId: i
          });
        }
      }
    }
    addCodeSelectionsWithInlineMentionsBatch(t, e, n) {
      if (e.length === 0) return;
      const i = this.composerDataService.getHandleIfLoaded(t),
        r = e.map(g => ({
          ...g,
          uuid: g.uuid ?? xi()
        }));
      for (const g of r) this.composerContextService.addContextToLastFocused({
        composerHandle: i,
        contextType: n === "terminal" ? "terminalSelections" : "selections",
        value: g,
        uuid: g.uuid,
        shouldShowPreview: !1
      });
      const s = this.composerDataService.getHandleIfLoaded(t),
        o = s ? this.composerDataService.getComposerData(s) : void 0;
      if (!o) return;
      const a = r.map(g => {
          const _ = st.revive(g.uri),
            b = _.scheme === Mt.terminal || _.scheme === Mt.vscodeTerminal;
          let y, S, k, w, T;
          if (b) {
            let I = "Terminal";
            if (_.scheme === Mt.vscodeTerminal ? I = this.terminalService.getInstanceFromResource(_)?.title || "Terminal" : I = this.terminalService.getActiveInstance()?.title || "Terminal", g.range) {
              const A = g.range.selectionStartLineNumber,
                P = g.range.positionLineNumber;
              A === P ? (y = `@${I} (${A})`, S = `${I} (${A})`) : (y = `@${I} (${A}-${P})`, S = `${I} (${A}-${P})`);
            } else y = `@${I}`, S = I;
            k = "terminal_selection", w = `terminal:${_.toString()}`;
          } else {
            const I = Yu(_.fsPath);
            if (g.range) {
              const P = g.range.selectionStartLineNumber,
                M = g.range.positionLineNumber;
              P === M ? (y = `@${I} (${P})`, S = `${I} (${P})`) : (y = `@${I} (${P}-${M})`, S = `${I} (${P}-${M})`);
            } else y = `@${I}`, S = I;
            k = "file", w = `file:${_.toString()}`, T = {
              iconClasses: gR(this.modelService, this.languageService, _)
            };
          }
          return {
            display: y,
            mentionName: S.startsWith("@") ? S.substring(1) : S,
            typeaheadType: k,
            uuid: g.uuid,
            storedKey: w,
            metadata: T
          };
        }),
        l = o.lastFocusedBubbleId,
        c = l && i ? this.composerDataService.getComposerBubble(i, l) : void 0,
        u = l ? c?.text || "" : o.text || "";
      let d = l ? c?.richText || "" : o.richText || "";
      u && !d && (d = JSON.stringify({
        root: {
          type: "root",
          version: 1,
          children: [{
            type: "paragraph",
            version: 1,
            format: "",
            indent: 0,
            direction: "ltr",
            children: [{
              type: "text",
              version: 1,
              detail: 0,
              format: 0,
              mode: "normal",
              style: "",
              text: u
            }]
          }],
          format: "",
          indent: 0,
          direction: "ltr"
        }
      }));
      const h = WFe(d, a),
        p = a.map(g => g.display).join(" "),
        f = u + (u && !u.endsWith(" ") ? " " : "") + p + " ";
      l && i ? this.composerDataService.updateComposerBubble(i, l, {
        text: f,
        richText: h
      }) : i && this.composerDataService.updateComposerData(i, {
        text: f,
        richText: h
      }), this.composerEventService.fireShouldForceText({
        composerId: t
      });
    }
    addCodeSelectionWithInlineMention(t, e, n) {
      const i = e.uuid ?? xi(),
        r = {
          ...e,
          uuid: i
        },
        s = this.composerDataService.getHandleIfLoaded(t);
      this.composerContextService.addContextToLastFocused({
        composerHandle: s,
        contextType: n === "terminal" ? "terminalSelections" : "selections",
        value: r,
        uuid: i,
        shouldShowPreview: !1
      }), this._addCodeSelectionInlineMentionAsync(t, r);
    }
    async _addCodeSelectionInlineMentionAsync(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(t),
        i = n ? this.composerDataService.getComposerData(n) : void 0;
      if (!i) return;
      let r, s;
      const o = st.revive(e.uri),
        a = o.scheme === Mt.terminal || o.scheme === Mt.vscodeTerminal;
      if (a) {
        let w = "Terminal";
        if (o.scheme === Mt.vscodeTerminal ? w = this.terminalService.getInstanceFromResource(o)?.title || "Terminal" : w = this.terminalService.getActiveInstance()?.title || "Terminal", e.range) {
          const T = e.range.selectionStartLineNumber,
            I = e.range.positionLineNumber;
          T === I ? (r = `@${w} (${T})`, s = `${w} (${T})`) : (r = `@${w} (${T}-${I})`, s = `${w} (${T}-${I})`);
        } else r = `@${w}`, s = w;
      } else {
        const w = Yu(o.fsPath);
        if (e.range) {
          const T = e.range.selectionStartLineNumber,
            I = e.range.positionLineNumber;
          T === I ? (r = `${w} (${T})`, s = `${w} (${T})`) : (r = `${w} (${T}-${I})`, s = `${w} (${T}-${I})`);
        } else r = w, s = w;
      }
      let l, c, u;
      a ? (l = "terminal_selection", u = `terminal:${o.toString()}`) : (l = "file", u = `file:${o.toString()}`, c = {
        iconClasses: gR(this.modelService, this.languageService, o)
      });
      const d = a ? r : l === "file" || l === "code" ? `@${r}` : r;
      let h;
      if (a) {
        if (o.scheme === Mt.vscodeTerminal) {
          const w = await this.terminalService.getTerminalFilePathFromResource(o);
          if (e.range) {
            const T = e.range.selectionStartLineNumber + P9e,
              I = e.range.positionLineNumber + P9e;
            T === I ? h = `${w}:${T}` : h = `${w}:${T}-${I}`;
          } else h = w;
        } else h = r;
      } else {
        const w = this.workspaceContextService.asRelativePath(o);
        if (e.range) {
          const T = e.range.selectionStartLineNumber,
            I = e.range.positionLineNumber;
          T === I ? h = `${w}:${T}` : h = `${w}:${T}-${I}`;
        } else h = w;
      }
      const p = i.lastFocusedBubbleId,
        f = p && n ? this.composerDataService.getComposerBubble(n, p) : void 0,
        g = p ? f?.text || "" : i.text || "";
      let _ = p ? f?.richText || "" : i.richText || "",
        b = !1;
      if (g && !_) b = !0;else if (g && _) try {
        const w = JSON.parse(_);
        if (w?.root?.children?.length === 1) {
          const T = w.root.children[0];
          T?.type === "paragraph" && (!T.children || T.children.length === 0) && (b = !0);
        }
      } catch {
        b = !0;
      }
      b && (_ = JSON.stringify({
        root: {
          type: "root",
          version: 1,
          children: [{
            type: "paragraph",
            version: 1,
            format: "",
            indent: 0,
            direction: "ltr",
            children: [{
              type: "text",
              version: 1,
              detail: 0,
              format: 0,
              mode: "normal",
              style: "",
              text: g
            }]
          }],
          format: "",
          indent: 0,
          direction: "ltr"
        }
      }));
      const y = WFe(_, [{
          display: d,
          mentionName: s,
          typeaheadType: l,
          uuid: e.uuid ?? xi(),
          storedKey: u,
          metadata: c,
          text: h
        }]),
        S = a ? r : l === "file" || l === "code" ? `@${r}` : r,
        k = g + (g && !g.endsWith(" ") ? " " : "") + S + " ";
      p && n ? this.composerDataService.updateComposerBubble(n, p, {
        text: k,
        richText: y
      }) : n && this.composerDataService.updateComposerData(n, {
        text: k,
        richText: y
      }), this.composerEventService.fireShouldForceText({
        composerId: t,
        bubbleId: p
      });
    }
    async getEditorCode(t, e) {
      return await SMr(this.aiService, t, e);
    }
    isComposerConversationEmpty(t) {
      const e = this.composerDataService.getHandleIfLoaded(t);
      return e ? e.data.createdFromBackgroundAgent?.bcId || (e.data.fullConversationHeadersOnly?.length ?? 0) > 0 ? !1 : this.composerDataService.getLoadedConversation(e).length === 0 : !0;
    }
    canComposerSubmit(t, e) {
      const n = t.data;
      if (!n || n.hasCorruptedCheckpoints) return !1;
      const i = this.composerDataService.getPendingUserDecisionGroup(t);
      if (n.status === "generating" && !e && !i) return !1;
      const r = (n.context.terminalSelections?.length ?? 0) > 0 && n.status !== "generating",
        s = a => (a?.selectedImages?.length ?? 0) > 0 || (a?.selectedVideos?.length ?? 0) > 0,
        o = s(n.context);
      if (e) {
        const a = this.composerDataService.getComposerBubble(t, e);
        if (!a) return !1;
        const l = s(a.context);
        return a.text.trim() !== "" || r || l;
      }
      return n.text.trim() !== "" || r || o;
    }
    async handleDeselectingComposer(t) {
      const e = await this.composerDataService.getComposerHandleById(t);
      try {
        if (!e) {
          this._composerLogService.error("[composer] No composer data handle found [handleDeselectingComposer]");
          return;
        }
        if (e.data.gitWorktree || this.composerDataService.selectedComposerIds.includes(t)) return;
        this.composerUtilsService.isComposerEmpty(e) && !e.data.isProject && this.composerDataService.unlistComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(t);
        const n = this.composerDataService.getHandleIfLoaded(t);
        if (!n) return;
        const i = this.composerCodeBlockService.getAllInlineDiffs(n);
        for (const s of i) {
          if (s?.composerMetadata?.codeblockId === void 0) {
            this._composerLogService.error("[composer] Inline diff has no codeblockId", s);
            continue;
          }
          const o = this.composerCodeBlockService.getComposerCodeBlock(n, s.uri, s.composerMetadata.codeblockId),
            a = this.inlineDiffService.getHandlerByDiffId(s.id);
          a && !a.active && o?.status === "accepted" && this.inlineDiffService.acceptDiff(s.id, {
            sourceContext: "composer_deselect"
          });
        }
        await new Promise(s => setTimeout(s, 100));
        const r = this.composerDataService.getHandleIfLoaded(t);
        if (!r) return;
        r.data.status !== "generating" && (this.cleanUpComposer(t), await new Promise(s => setTimeout(s, 100)));
      } finally {
        const n = this.composerDataService.getHandleIfLoaded(t);
        if (n) {
          const i = this.composerDataService.selectedComposerIds.includes(t),
            r = this.composerDataService.loadedComposers.ids.includes(t),
            s = n.data.isProject === !0;
          !i && !r && !s && this.composerUtilsService.isComposerEmpty(n) && this.deleteComposer(t);
        }
      }
    }
    handleOpenComposerPane(t, e) {
      this.openComposer(t, {
        ...e,
        view: "pane"
      });
    }
    async handleOpenComposerEditor(t, e) {
      const n = this.workbenchLayoutService.isVisible("workbench.parts.unifiedsidebar", Ut),
        i = this.composerViewsService.getComposerLocation(t),
        s = this.composerDataService.selectedComposerIds.filter(l => this.composerViewsService.getComposerLocation(l) === "pane"),
        o = i === "pane" && s.length === 1 && s[0] === t,
        a = n || o;
      if (e?.createNewIfEmptyPane && i === "pane" && !a) {
        if (s.length === 1 && s[0] === t) {
          const l = await this.createComposer({
            view: "pane",
            skipShowAndFocus: !0,
            openInNewTab: !0
          });
          l && this.handleOpenComposerPane(l.composerId);
        }
      }
      await this.openComposer(t, {
        ...e,
        view: "editor"
      }), e?.createNewIfEmptyPane && a && this.workbenchLayoutService.setPartHidden(!0, "workbench.parts.auxiliarybar");
    }
    handleOpenComposerBar(t, e) {
      this.openComposer(t, {
        ...e,
        view: "bar"
      });
    }
    handleOpenComposer(t, e) {
      switch (this.composerViewsService.getComposerLocation(t)) {
        case "editor":
          this.handleOpenComposerEditor(t, e);
          break;
        case "pane":
          this.handleOpenComposerPane(t, e);
          break;
        case "bar":
          this.handleOpenComposerBar(t, e);
          break;
      }
    }
    async fireSessionEndHookAsync(t, e) {
      if (this.cursorHooksService.hasSessionEndFired(t)) return;
      if (this.cursorHooksService.markSessionEndFired(t), !this.cursorHooksService.hasHookForStep(qd.sessionEnd)) {
        this.cursorHooksService.cleanupSessionTracking(t);
        return;
      }
      const n = this.cursorHooksService.getSessionMetadata(t),
        i = this.composerDataService.getHandleIfLoaded(t),
        r = i ? this.composerDataService.getComposerData(i) : void 0,
        s = n ? Date.now() - n.startTime : 0,
        o = n?.isBackgroundAgent ?? !!r?.createdFromBackgroundAgent?.bcId,
        a = r?.status ?? "unknown",
        l = r?.modelConfig,
        c = this.modelConfigService.getHookModelString(l) || "unknown",
        u = this.modelConfigService.getHookModelFields(l);
      try {
        await this.cursorHooksService.executeHookForStep(qd.sessionEnd, {
          conversation_id: t,
          generation_id: r?.latestChatGenerationUUID ?? "",
          model: c,
          ...u,
          reason: e,
          duration_ms: s,
          is_background_agent: o,
          final_status: a
        });
      } catch (d) {
        this._composerLogService.error("[composer] Error executing sessionEnd hook:", d);
      } finally {
        this.cursorHooksService.cleanupSessionTracking(t);
      }
    }
    fireSessionEndHook(t, e) {
      this.fireSessionEndHookAsync(t, e);
    }
    notifyComposerClosed(t, e) {
      this.fireSessionEndHook(t, e);
    }
    async closeComposer(t, e) {
      if (!this.composerDataService.selectedComposerIds.includes(t)) {
        this._composerLogService.error("[composer] Cannot close composer that is not selected", t);
        return;
      }
      if (this.fireSessionEndHook(t, "user_close"), !e?.skipOpenComposer) {
        if (this.composerDataService.selectedComposerIds.length === 1) {
          const o = this.composerViewsService.getComposerLocation(t);
          if (o === "pane") this.composerViewsService.hideAndBlur(t);else if (e?.openPrevComposerIfLast) {
            const a = this.composerDataService.allComposersData.allComposers.filter(l => l.composerId !== t);
            if (a.length > 0) {
              let l;
              for (const c of a) {
                l = c.composerId;
                break;
              }
              l ? this.openComposer(l, {
                skipShowAndFocus: !0
              }) : this.composerViewsService.hideAndBlur(t);
            } else this.resetComposer(t), this.composerViewsService.hideAndBlur(t);
            return;
          } else {
            const a = await this.createComposer({
              skipShowAndFocus: !0,
              openInNewTab: !1
            });
            a?.composerId && (t = a.composerId), this.backgroundComposerDataService.bcIdForThisWindow() !== void 0 ? await this.composerViewsService.close(t) : this.composerViewsService.hideAndBlur(t);
          }
          if (o !== "pane") return;
        }
        if (t === this.composerDataService.selectedComposerId) {
          const o = this.composerDataService.selectedComposerIds.filter(c => c !== t);
          let a = this.composerDataService.getLastFocusedComposerIds().filter(c => o.includes(c)),
            l = a.length > 0 ? a[0] : void 0;
          if (!l && o.length > 0) {
            for (const c of o) if (!this.composerDataService.getComposerDataIfLoaded(c)?.gitWorktree) {
              l = c;
              break;
            }
          }
          l && (await this.openComposer(l));
        }
      }
      const n = this.composerViewsService.getComposerLocation(t),
        i = this.composerDataService.selectedComposerIds.filter(s => this.composerViewsService.getComposerLocation(s) === "pane"),
        r = n === "pane" && i.length === 1;
      this.composerDataService.setAllComposersData("selectedComposerIds", s => s.includes(t) ? s.filter(o => o !== t) : s), await this.composerViewsService.close(t), r && this.workbenchLayoutService.setPartHidden(!0, "workbench.parts.auxiliarybar");
    }
    async openComposer(t, e) {
      const n = performance.now(),
        i = await this.openComposerImpl(t, e),
        r = performance.now(),
        s = {
          createdNewComposer: i ? "true" : "false",
          view: e?.view ?? "unknown"
        };
      this._metricsService.distribution({
        stat: "composer.openComposer",
        value: r - n,
        tags: s
      });
    }
    async openComposerImpl(t, e) {
      await this.applicationOpenRecentComposerModelSwitchService.applyPendingSwitchBeforeOpen(t);
      const n = this.composerDataService.selectedComposerId;
      if (e?.insertSelection && (this.terminalService.getActiveInstance()?.hasFocus ?? !1 ? await this.insertSelectionIntoComposer(t, {
        origin: "terminal"
      }) : await this.insertSelectionIntoComposer(t, {
        origin: "editor"
      })), e?.unifiedMode) {
        const i = this.composerModesService.getComposerUnifiedMode(t);
        if (e.unifiedMode !== i) {
          const r = this.composerDataService.getHandleIfLoaded(t);
          r && this.updateComposer(r, {
            unifiedMode: e.unifiedMode
          });
        }
      }
      if (this.composerDataService.selectedComposerIds.includes(t)) return this.composerDataService.setLastFocusedComposerId(t), await this.composerViewsService.showAndFocus(t, e), !1;
      if (!e?.openInNewTab && n && !e?.targetGroup && this.composerViewsService.swapComposerView(n, t), e?.openInNewTab && !e?.targetGroup && !this.composerDataService.selectedComposerIds.includes(t) ? this.composerDataService.setAllComposersData("selectedComposerIds", i => [...i.filter(r => r !== t), t]) : !e?.openInNewTab && !e?.targetGroup && this.composerDataService.setAllComposersData("selectedComposerIds", i => [...i.filter(s => s !== n && s !== t), t]), e?.targetGroup || this.composerDataService.setLastFocusedComposerId(t), e?.targetGroup) return await this.composerViewsService.showAndFocus(t, e), !1;
      try {
        await this.composerViewsService.showAndFocus(t, e);
      } catch (i) {
        this._composerLogService.error("[composer] Error showing and focusing composer", i);
      }
      return !1;
    }
    async createComposer(t) {
      const e = performance.now(),
        n = await this.createComposerImpl(t);
      try {
        if (n) {
          const r = this.composerDataService.selectedComposerIds;
          let s = 0;
          for (const o of r) {
            if (o === n.composerId) continue;
            const a = this.composerDataService.getComposerDataIfLoaded(o);
            a && a.status === "generating" && s++;
          }
          this.analyticsService.trackEvent("composer.new_chat", {
            composerId: n?.composerId,
            location: t?.view ?? this.composerViewsService.getComposerLocation(this.composerDataService.selectedComposerId),
            openInNewTab: t?.openInNewTab ?? !1,
            mode: t?.unifiedMode ?? this.composerModesService.getComposerUnifiedMode(this.composerDataService.selectedComposerId),
            concurrentRunning: s
          });
        }
      } catch {}
      if (t?.autoSubmit && n) {
        const r = this.composerDataService.getComposerData(n.weakHandle);
        await this.composerChatService.submitChatMaybeAbortCurrent(n.composerId, r?.text ?? "");
      }
      const i = performance.now();
      return this._metricsService.distribution({
        stat: "composer.createComposer",
        value: i - e
      }), this.composerEventService.fireResetComposer(), n;
    }