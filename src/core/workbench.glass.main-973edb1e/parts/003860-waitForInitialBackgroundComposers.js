async waitForInitialBackgroundComposers() {
      let i = 0;
      for (; !this.backgroundComposerDataService.data.hasFetchedInitialBackgroundComposers && i < 300;) await new Promise(r => setTimeout(r, 100)), i++;
      this.backgroundComposerDataService.data.hasFetchedInitialBackgroundComposers || console.warn("Timeout waiting for initial background composers to be fetched. Proceeding anyway.");
    }
    stripWorkspacePrefix(t) {
      const e = ["/workspace/", "file:///workspace/"];
      for (const n of e) if (t.startsWith(n)) {
        const i = t.slice(n.length);
        if (t.startsWith("file://")) {
          const r = this.workspaceContextService.resolveRelativePath(i);
          return r ? r.toString() : t;
        }
        return i;
      }
      return t;
    }
    filterBlobIdOnlyValues(t) {
      const e = new Xse();
      t.invocationContext && (e.invocationContext = t.invocationContext), t.files.length > 0 && (e.files = t.files), t.codeSelections.length > 0 && (e.codeSelections = t.codeSelections), t.terminals.length > 0 && (e.terminals = t.terminals), t.terminalSelections.length > 0 && (e.terminalSelections = t.terminalSelections), t.folders.length > 0 && (e.folders = t.folders), t.externalLinks.length > 0 && (e.externalLinks = t.externalLinks), t.cursorRules.length > 0 && (e.cursorRules = t.cursorRules), t.gitDiffFromBranchToMain && (e.gitDiffFromBranchToMain = t.gitDiffFromBranchToMain), t.cursorCommands.length > 0 && (e.cursorCommands = t.cursorCommands), t.documentations.length > 0 && (e.documentations = t.documentations), t.uiElements.length > 0 && (e.uiElements = t.uiElements), t.consoleLogs.length > 0 && (e.consoleLogs = t.consoleLogs);
      for (const n of t.selectedImages) (n.dataOrBlobId.case === "data" || n.dataOrBlobId.case === "blobIdWithData") && e.selectedImages.push(n);
      for (const n of t.extraContextEntries) n.dataOrBlobId.case === "data" && e.extraContextEntries.push(n);
      return t.extraContext.length > 0 && (e.extraContext = t.extraContext), e;
    }