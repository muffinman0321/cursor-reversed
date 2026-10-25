async checkDockerfile(e) {
      const t = await this.createComposer({
        partialState: {
          unifiedMode: "agent"
        }
      });
      if (!t) {
        this._composerLogService.error("[composer] error creating composer for dockerfile check", t);
        return;
      }
      const {
        composerId: n,
        weakHandle: i
      } = t;
      this.composerContextService.removeAllListContext({
        composerHandle: i,
        contextType: "fileSelections"
      }), this.composerContextService.addContext({
        composerHandle: i,
        contextType: "externalLinks",
        value: {
          url: "https://cursor.com/environment-json-dockerfile.md",
          addedWithoutMention: !0,
          uuid: zn()
        },
        shouldShowPreview: !1
      }), this.composerContextService.addContext({
        composerHandle: i,
        contextType: "fileSelections",
        value: {
          uri: e
        },
        shouldShowPreview: !1
      });
      const r = "Is this a proper dockerfile for background agents?";
      this.updateComposer(i, {
        text: r,
        richText: r
      }), await this.composerChatService.submitChatMaybeAbortCurrent(n, r);
    }
    async fixCanvasError(e, t) {
      const n = NEi(e, t);
      await this.sendFormattedCanvasFixPrompt(n);
    }
    async newComposerChatWithReferencedCanvas(e, t) {
      const n = LEi(e);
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
      const o = t?.trim();
      if (o) {
        const a = this.getComposer(s),
          c = a?.text ?? "",
          l = a?.richText ?? "",
          u = `${c}${o}`,
          h = GYv(l, o, u);
        this.updateComposer(s, {
          text: u,
          richText: h
        });
      }
      this.composerEventService.fireShouldForceText({
        composerId: r
      }), await this.composerViewsService.showAndFocus(r);
    }
    async sendFormattedCanvasFixPrompt(e) {
      const t = this._resolveActiveAgentComposerForWindow(),
        n = t?.composerId ?? this.composerDataService.selectedComposerId,
        i = t?.handle ?? this.composerDataService.getHandleIfLoaded(n);
      if (!i) {
        this.logService.error("[composer] no loaded composer for canvas fix");
        return;
      }
      this.updateComposer(i, {
        text: e,
        richText: ""
      }), this.composerEventService.fireShouldForceText({
        composerId: n
      });
    }
    async insertSelectionIntoComposer(e, t) {
      t?.origin === "terminal" && this.analyticsService.trackEvent("terminal.addToComposer", {
        mode: "composer"
      });
      const n = this.composerDataService.resolveComposerIdToSelected(e),
        i = this.composerDataService.getHandleIfLoaded(n);
      if (!i || !this.getComposer(i)) return;
      let s = [];
      if (t?.origin === "editor") {
        if (s = await LJg(this.aiService, this._codeEditorService), s.length === 0) {
          const o = await this.getEditorCode();
          o && (s = [o]);
        }
      } else if (t?.origin === "terminal") {
        const o = await this.getTerminalText();
        if (o && (s = [o]), s.length === 0) {
          const a = this.terminalService.getActiveInstance(),
            c = a?.resource;
          if (c && !this.cursorIgnoreService.shouldBlockUriFromReading(c)) {
            const l = zn(),
              u = a?.title || "Terminal",
              h = `terminal:${c.toString()}`;
            this.composerContextService.addContextToLastFocused({
              composerHandle: this.composerDataService.getHandleIfLoaded(n),
              contextType: "terminalFiles",
              value: {
                uri: c,
                text: u,
                uuid: l
              },
              uuid: l,
              shouldShowPreview: !1
            });
            const p = this.composerDataService.getComposerData(i);
            if (p) {
              if (p.richText?.includes(`"storedKey":${JSON.stringify(h)}`)) return;
              const f = `@${u}`,
                v = await this.terminalService.getTerminalFilePathFromResource(c),
                b = ETe(p.richText, [{
                  display: f,
                  mentionName: u,
                  typeaheadType: "terminal",
                  uuid: l,
                  storedKey: h,
                  text: v ?? f
                }]),
                y = p.text || "",
                w = y + (y && !y.endsWith(" ") ? " " : "") + f + " ";
              this.composerDataService.updateComposerData(i, {
                text: w,
                richText: b
              }), this.composerEventService.fireShouldForceText({
                composerId: n
              });
            }
          }
          return;
        }
      }
      if (s.length !== 0) for (const o of s) this.cursorIgnoreService.shouldBlockUriFromReading(Ae.revive(o.uri)) || this.addCodeSelectionWithInlineMention(n, o, t?.origin);
    }
    async fixPlainTextSelection(e, t, n) {
      const i = await this.createComposer({
        partialState: {}
      });
      if (!i) return;
      const {
        composerId: r,
        weakHandle: s
      } = i;
      this.updateComposer(s, {
        text: t,
        context: zS()
      }), this.addPlainTextSelection(r, e, n), this.composerChatService.submitChatMaybeAbortCurrent(r, t);
    }
    addPlainTextSelection(e, t, n) {
      const i = this.composerDataService.resolveComposerIdToSelected(e),
        r = n?.fakeFileName ?? "plaintext.txt",
        s = this.workspaceContextService.resolveRelativePath(r),
        o = t.split(`
`),
        a = zn();
      if (this.composerViewsService.focus(e), this.composerContextService.addContextToLastFocused({
        composerHandle: this.composerDataService.getHandleIfLoaded(i),
        contextType: "selections",
        value: {
          uri: s,
          uuid: a,
          text: t,
          rawText: t,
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
        const c = this.composerDataService.getHandleIfLoaded(i),
          l = c ? this.composerDataService.getComposerData(c) : void 0;
        if (c && l) {
          const u = `@${r}`,
            h = ETe(l.richText, [{
              display: u,
              mentionName: u.substring(1),
              typeaheadType: "code",
              uuid: a,
              storedKey: a
            }]),
            p = l.text || "",
            g = p + (p && !p.endsWith(" ") ? " " : "") + u + " ";
          this.composerDataService.updateComposerData(c, {
            text: g,
            richText: h
          }), this.composerEventService.fireShouldForceText({
            composerId: i
          });
        }
      }
    }
    addCodeSelectionsWithInlineMentionsBatch(e, t, n) {
      if (t.length === 0) return;
      const i = this.composerDataService.getHandleIfLoaded(e),
        r = t.map(v => ({
          ...v,
          uuid: v.uuid ?? zn()
        }));
      for (const v of r) this.composerContextService.addContextToLastFocused({
        composerHandle: i,
        contextType: n === "terminal" ? "terminalSelections" : "selections",
        value: v,
        uuid: v.uuid,
        shouldShowPreview: !1
      });
      const s = this.composerDataService.getHandleIfLoaded(e),
        o = s ? this.composerDataService.getComposerData(s) : void 0;
      if (!o) return;
      const a = r.map(v => {
          const b = Ae.revive(v.uri),
            y = b.scheme === ft.terminal || b.scheme === ft.vscodeTerminal;
          let w, E, x, A, M;
          if (y) {
            let D = "Terminal";
            if (b.scheme === ft.vscodeTerminal ? D = this.terminalService.getInstanceFromResource(b)?.title || "Terminal" : D = this.terminalService.getActiveInstance()?.title || "Terminal", v.range) {
              const L = v.range.selectionStartLineNumber,
                O = v.range.positionLineNumber;
              L === O ? (w = `@${D} (${L})`, E = `${D} (${L})`) : (w = `@${D} (${L}-${O})`, E = `${D} (${L}-${O})`);
            } else w = `@${D}`, E = D;
            x = "terminal_selection", A = `terminal:${b.toString()}`;
          } else {
            const D = du(b.fsPath);
            if (v.range) {
              const O = v.range.selectionStartLineNumber,
                F = v.range.positionLineNumber;
              O === F ? (w = `@${D} (${O})`, E = `${D} (${O})`) : (w = `@${D} (${O}-${F})`, E = `${D} (${O}-${F})`);
            } else w = `@${D}`, E = D;
            x = "file", A = `file:${b.toString()}`, M = {
              iconClasses: w1(this.modelService, this.languageService, b)
            };
          }
          return {
            display: w,
            mentionName: E.startsWith("@") ? E.substring(1) : E,
            typeaheadType: x,
            uuid: v.uuid,
            storedKey: A,
            metadata: M
          };
        }),
        c = o.lastFocusedBubbleId,
        l = c && i ? this.composerDataService.getComposerBubble(i, c) : void 0,
        u = c ? l?.text || "" : o.text || "";
      let h = c ? l?.richText || "" : o.richText || "";
      u && !h && (h = JSON.stringify({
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
      const p = ETe(h, a),
        g = a.map(v => v.display).join(" "),
        f = u + (u && !u.endsWith(" ") ? " " : "") + g + " ";
      c && i ? this.composerDataService.updateComposerBubble(i, c, {
        text: f,
        richText: p
      }) : i && this.composerDataService.updateComposerData(i, {
        text: f,
        richText: p
      }), this.composerEventService.fireShouldForceText({
        composerId: e
      });
    }
    addCodeSelectionWithInlineMention(e, t, n) {
      const i = t.uuid ?? zn(),
        r = {
          ...t,
          uuid: i
        },
        s = this.composerDataService.getHandleIfLoaded(e);
      this.composerContextService.addContextToLastFocused({
        composerHandle: s,
        contextType: n === "terminal" ? "terminalSelections" : "selections",
        value: r,
        uuid: i,
        shouldShowPreview: !1
      }), this._addCodeSelectionInlineMentionAsync(e, r);
    }
    async _addCodeSelectionInlineMentionAsync(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(e),
        i = n ? this.composerDataService.getComposerData(n) : void 0;
      if (!i) return;
      let r, s;
      const o = Ae.revive(t.uri),
        a = o.scheme === ft.terminal || o.scheme === ft.vscodeTerminal;
      if (a) {
        let A = "Terminal";
        if (o.scheme === ft.vscodeTerminal ? A = this.terminalService.getInstanceFromResource(o)?.title || "Terminal" : A = this.terminalService.getActiveInstance()?.title || "Terminal", t.range) {
          const M = t.range.selectionStartLineNumber,
            D = t.range.positionLineNumber;
          M === D ? (r = `@${A} (${M})`, s = `${A} (${M})`) : (r = `@${A} (${M}-${D})`, s = `${A} (${M}-${D})`);
        } else r = `@${A}`, s = A;
      } else {
        const A = du(o.fsPath);
        if (t.range) {
          const M = t.range.selectionStartLineNumber,
            D = t.range.positionLineNumber;
          M === D ? (r = `${A} (${M})`, s = `${A} (${M})`) : (r = `${A} (${M}-${D})`, s = `${A} (${M}-${D})`);
        } else r = A, s = A;
      }
      let c, l, u;
      a ? (c = "terminal_selection", u = `terminal:${o.toString()}`) : (c = "file", u = `file:${o.toString()}`, l = {
        iconClasses: w1(this.modelService, this.languageService, o)
      });
      const h = a ? r : c === "file" || c === "code" ? `@${r}` : r;
      let p;
      if (a) {
        if (o.scheme === ft.vscodeTerminal) {
          const A = await this.terminalService.getTerminalFilePathFromResource(o);
          if (t.range) {
            const M = t.range.selectionStartLineNumber + bHe,
              D = t.range.positionLineNumber + bHe;
            M === D ? p = `${A}:${M}` : p = `${A}:${M}-${D}`;
          } else p = A;
        } else p = r;
      } else {
        const A = this.workspaceContextService.asRelativePath(o);
        if (t.range) {
          const M = t.range.selectionStartLineNumber,
            D = t.range.positionLineNumber;
          M === D ? p = `${A}:${M}` : p = `${A}:${M}-${D}`;
        } else p = A;
      }
      const g = i.lastFocusedBubbleId,
        f = g && n ? this.composerDataService.getComposerBubble(n, g) : void 0,
        v = g ? f?.text || "" : i.text || "";
      let b = g ? f?.richText || "" : i.richText || "",
        y = !1;
      if (v && !b) y = !0;else if (v && b) try {
        const A = JSON.parse(b);
        if (A?.root?.children?.length === 1) {
          const M = A.root.children[0];
          M?.type === "paragraph" && (!M.children || M.children.length === 0) && (y = !0);
        }
      } catch {
        y = !0;
      }
      y && (b = JSON.stringify({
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
              text: v
            }]
          }],
          format: "",
          indent: 0,
          direction: "ltr"
        }
      }));
      const w = ETe(b, [{
          display: h,
          mentionName: s,
          typeaheadType: c,
          uuid: t.uuid ?? zn(),
          storedKey: u,
          metadata: l,
          text: p
        }]),
        E = a ? r : c === "file" || c === "code" ? `@${r}` : r,
        x = v + (v && !v.endsWith(" ") ? " " : "") + E + " ";
      g && n ? this.composerDataService.updateComposerBubble(n, g, {
        text: x,
        richText: w
      }) : n && this.composerDataService.updateComposerData(n, {
        text: x,
        richText: w
      }), this.composerEventService.fireShouldForceText({
        composerId: e,
        bubbleId: g
      });
    }
    async getEditorCode(e, t) {
      return await rdl(this.aiService, e, t);
    }
    isComposerConversationEmpty(e) {
      const t = this.composerDataService.getHandleIfLoaded(e);
      return t ? t.data.createdFromBackgroundAgent?.bcId || (t.data.fullConversationHeadersOnly?.length ?? 0) > 0 ? !1 : this.composerDataService.getLoadedConversation(t).length === 0 : !0;
    }
    canComposerSubmit(e, t) {
      const n = e.data;
      if (!n || n.hasCorruptedCheckpoints) return !1;
      const i = this.composerDataService.getPendingUserDecisionGroup(e);
      if (n.status === "generating" && !t && !i) return !1;
      const r = (n.context.terminalSelections?.length ?? 0) > 0 && n.status !== "generating",
        s = a => (a?.selectedImages?.length ?? 0) > 0 || (a?.selectedVideos?.length ?? 0) > 0,
        o = s(n.context);
      if (t) {
        const a = this.composerDataService.getComposerBubble(e, t);
        if (!a) return !1;
        const c = s(a.context);
        return a.text.trim() !== "" || r || c;
      }
      return n.text.trim() !== "" || r || o;
    }
    async handleDeselectingComposer(e) {
      const t = await this.composerDataService.getComposerHandleById(e);
      try {
        if (!t) {
          this._composerLogService.error("[composer] No composer data handle found [handleDeselectingComposer]");
          return;
        }
        if (t.data.gitWorktree || this.composerDataService.selectedComposerIds.includes(e)) return;
        this.composerUtilsService.isComposerEmpty(t) && !t.data.isProject && this.composerDataService.unlistComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(e);
        const n = this.composerDataService.getHandleIfLoaded(e);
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
        const r = this.composerDataService.getHandleIfLoaded(e);
        if (!r) return;
        r.data.status !== "generating" && (this.cleanUpComposer(e), await new Promise(s => setTimeout(s, 100)));
      } finally {
        const n = this.composerDataService.getHandleIfLoaded(e);
        if (n) {
          const i = this.composerDataService.selectedComposerIds.includes(e),
            r = this.composerDataService.loadedComposers.ids.includes(e),
            s = n.data.isProject === !0;
          !i && !r && !s && this.composerUtilsService.isComposerEmpty(n) && this.deleteComposer(e);
        }
      }
    }
    handleOpenComposerPane(e, t) {
      this.openComposer(e, {
        ...t,
        view: "pane"
      });
    }
    async handleOpenComposerEditor(e, t) {
      const n = this.workbenchLayoutService.isVisible("workbench.parts.unifiedsidebar", rn),
        i = this.composerViewsService.getComposerLocation(e),
        s = this.composerDataService.selectedComposerIds.filter(c => this.composerViewsService.getComposerLocation(c) === "pane"),
        o = i === "pane" && s.length === 1 && s[0] === e,
        a = n || o;
      if (t?.createNewIfEmptyPane && i === "pane" && !a) {
        if (s.length === 1 && s[0] === e) {
          const c = await this.createComposer({
            view: "pane",
            skipShowAndFocus: !0,
            openInNewTab: !0
          });
          c && this.handleOpenComposerPane(c.composerId);
        }
      }
      await this.openComposer(e, {
        ...t,
        view: "editor"
      }), t?.createNewIfEmptyPane && a && this.workbenchLayoutService.setPartHidden(!0, "workbench.parts.auxiliarybar");
    }
    handleOpenComposerBar(e, t) {
      this.openComposer(e, {
        ...t,
        view: "bar"
      });
    }
    handleOpenComposer(e, t) {
      switch (this.composerViewsService.getComposerLocation(e)) {
        case "editor":
          this.handleOpenComposerEditor(e, t);
          break;
        case "pane":
          this.handleOpenComposerPane(e, t);
          break;
        case "bar":
          this.handleOpenComposerBar(e, t);
          break;
      }
    }
    async fireSessionEndHookAsync(e, t) {
      if (this.cursorHooksService.hasSessionEndFired(e)) return;
      if (this.cursorHooksService.markSessionEndFired(e), !this.cursorHooksService.hasHookForStep(Au.sessionEnd)) {
        this.cursorHooksService.cleanupSessionTracking(e);
        return;
      }
      const n = this.cursorHooksService.getSessionMetadata(e),
        i = this.composerDataService.getHandleIfLoaded(e),
        r = i ? this.composerDataService.getComposerData(i) : void 0,
        s = n ? Date.now() - n.startTime : 0,
        o = n?.isBackgroundAgent ?? !!r?.createdFromBackgroundAgent?.bcId,
        a = r?.status ?? "unknown",
        c = r?.modelConfig,
        l = this.modelConfigService.getHookModelString(c) || "unknown",
        u = this.modelConfigService.getHookModelFields(c);
      try {
        await this.cursorHooksService.executeHookForStep(Au.sessionEnd, {
          conversation_id: e,
          generation_id: r?.latestChatGenerationUUID ?? "",
          model: l,
          ...u,
          reason: t,
          duration_ms: s,
          is_background_agent: o,
          final_status: a
        });
      } catch (h) {
        this._composerLogService.error("[composer] Error executing sessionEnd hook:", h);
      } finally {
        this.cursorHooksService.cleanupSessionTracking(e);
      }
    }
    fireSessionEndHook(e, t) {
      this.fireSessionEndHookAsync(e, t);
    }
    notifyComposerClosed(e, t) {
      this.fireSessionEndHook(e, t);
    }
    async closeComposer(e, t) {
      if (!this.composerDataService.selectedComposerIds.includes(e)) {
        this._composerLogService.error("[composer] Cannot close composer that is not selected", e);
        return;
      }
      if (this.fireSessionEndHook(e, "user_close"), !t?.skipOpenComposer) {
        if (this.composerDataService.selectedComposerIds.length === 1) {
          const o = this.composerViewsService.getComposerLocation(e);
          if (o === "pane") this.composerViewsService.hideAndBlur(e);else if (t?.openPrevComposerIfLast) {
            const a = this.composerDataService.allComposersData.allComposers.filter(c => c.composerId !== e);
            if (a.length > 0) {
              let c;
              for (const l of a) {
                c = l.composerId;
                break;
              }
              c ? this.openComposer(c, {
                skipShowAndFocus: !0
              }) : this.composerViewsService.hideAndBlur(e);
            } else this.resetComposer(e), this.composerViewsService.hideAndBlur(e);
            return;
          } else {
            const a = await this.createComposer({
              skipShowAndFocus: !0,
              openInNewTab: !1
            });
            a?.composerId && (e = a.composerId), this.backgroundComposerDataService.bcIdForThisWindow() !== void 0 ? await this.composerViewsService.close(e) : this.composerViewsService.hideAndBlur(e);
          }
          if (o !== "pane") return;
        }
        if (e === this.composerDataService.selectedComposerId) {
          const o = this.composerDataService.selectedComposerIds.filter(l => l !== e);
          let a = this.composerDataService.getLastFocusedComposerIds().filter(l => o.includes(l)),
            c = a.length > 0 ? a[0] : void 0;
          if (!c && o.length > 0) {
            for (const l of o) if (!this.composerDataService.getComposerDataIfLoaded(l)?.gitWorktree) {
              c = l;
              break;
            }
          }
          c && (await this.openComposer(c));
        }
      }
      const n = this.composerViewsService.getComposerLocation(e),
        i = this.composerDataService.selectedComposerIds.filter(s => this.composerViewsService.getComposerLocation(s) === "pane"),
        r = n === "pane" && i.length === 1;
      this.composerDataService.setAllComposersData("selectedComposerIds", s => s.includes(e) ? s.filter(o => o !== e) : s), await this.composerViewsService.close(e), r && this.workbenchLayoutService.setPartHidden(!0, "workbench.parts.auxiliarybar");
    }
    async openComposer(e, t) {
      const n = performance.now(),
        i = await this.openComposerImpl(e, t),
        r = performance.now(),
        s = {
          createdNewComposer: i ? "true" : "false",
          view: t?.view ?? "unknown"
        };
      this._metricsService.distribution({
        stat: "composer.openComposer",
        value: r - n,
        tags: s
      });
    }
    async openComposerImpl(e, t) {
      await this.applicationOpenRecentComposerModelSwitchService.applyPendingSwitchBeforeOpen(e);
      const n = this.composerDataService.selectedComposerId;
      if (t?.insertSelection && (this.terminalService.getActiveInstance()?.hasFocus ?? !1 ? await this.insertSelectionIntoComposer(e, {
        origin: "terminal"
      }) : await this.insertSelectionIntoComposer(e, {
        origin: "editor"
      })), t?.unifiedMode) {
        const i = this.composerModesService.getComposerUnifiedMode(e);
        if (t.unifiedMode !== i) {
          const r = this.composerDataService.getHandleIfLoaded(e);
          r && this.updateComposer(r, {
            unifiedMode: t.unifiedMode
          });
        }
      }
      if (this.composerDataService.selectedComposerIds.includes(e)) return this.composerDataService.setLastFocusedComposerId(e), await this.composerViewsService.showAndFocus(e, t), !1;
      if (!t?.openInNewTab && n && !t?.targetGroup && this.composerViewsService.swapComposerView(n, e), t?.openInNewTab && !t?.targetGroup && !this.composerDataService.selectedComposerIds.includes(e) ? this.composerDataService.setAllComposersData("selectedComposerIds", i => [...i.filter(r => r !== e), e]) : !t?.openInNewTab && !t?.targetGroup && this.composerDataService.setAllComposersData("selectedComposerIds", i => [...i.filter(s => s !== n && s !== e), e]), t?.targetGroup || this.composerDataService.setLastFocusedComposerId(e), t?.targetGroup) return await this.composerViewsService.showAndFocus(e, t), !1;
      try {
        await this.composerViewsService.showAndFocus(e, t);
      } catch (i) {
        this._composerLogService.error("[composer] Error showing and focusing composer", i);
      }
      return !1;
    }
    async createComposer(e) {
      const t = performance.now(),
        n = await this.createComposerImpl(e);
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
            location: e?.view ?? this.composerViewsService.getComposerLocation(this.composerDataService.selectedComposerId),
            openInNewTab: e?.openInNewTab ?? !1,
            mode: e?.unifiedMode ?? this.composerModesService.getComposerUnifiedMode(this.composerDataService.selectedComposerId),
            concurrentRunning: s
          });
        }
      } catch {}
      if (e?.autoSubmit && n) {
        const r = this.composerDataService.getComposerData(n.weakHandle);
        await this.composerChatService.submitChatMaybeAbortCurrent(n.composerId, r?.text ?? "");
      }
      const i = performance.now();
      return this._metricsService.distribution({
        stat: "composer.createComposer",
        value: i - t
      }), this.composerEventService.fireResetComposer(), n;
    }