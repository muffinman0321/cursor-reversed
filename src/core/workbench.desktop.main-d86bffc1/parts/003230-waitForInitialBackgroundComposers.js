async waitForInitialBackgroundComposers() {
      let i = 0;
      for (; !this.backgroundComposerDataService.data.hasFetchedInitialBackgroundComposers && i < 300;) await new Promise(r => setTimeout(r, 100)), i++;
      this.backgroundComposerDataService.data.hasFetchedInitialBackgroundComposers || console.warn("Timeout waiting for initial background composers to be fetched. Proceeding anyway.");
    }
    stripWorkspacePrefix(e) {
      const t = ["/workspace/", "file:///workspace/"];
      for (const n of t) if (e.startsWith(n)) {
        const i = e.slice(n.length);
        if (e.startsWith("file://")) {
          const r = this.workspaceContextService.resolveRelativePath(i);
          return r ? r.toString() : e;
        }
        return i;
      }
      return e;
    }
    filterBlobIdOnlyValues(e) {
      const t = new Ste();
      e.invocationContext && (t.invocationContext = e.invocationContext), e.files.length > 0 && (t.files = e.files), e.codeSelections.length > 0 && (t.codeSelections = e.codeSelections), e.terminals.length > 0 && (t.terminals = e.terminals), e.terminalSelections.length > 0 && (t.terminalSelections = e.terminalSelections), e.folders.length > 0 && (t.folders = e.folders), e.externalLinks.length > 0 && (t.externalLinks = e.externalLinks), e.cursorRules.length > 0 && (t.cursorRules = e.cursorRules), e.gitDiffFromBranchToMain && (t.gitDiffFromBranchToMain = e.gitDiffFromBranchToMain), e.cursorCommands.length > 0 && (t.cursorCommands = e.cursorCommands), e.documentations.length > 0 && (t.documentations = e.documentations), e.uiElements.length > 0 && (t.uiElements = e.uiElements), e.consoleLogs.length > 0 && (t.consoleLogs = e.consoleLogs);
      for (const n of e.selectedImages) (n.dataOrBlobId.case === "data" || n.dataOrBlobId.case === "blobIdWithData") && t.selectedImages.push(n);
      for (const n of e.extraContextEntries) n.dataOrBlobId.case === "data" && t.extraContextEntries.push(n);
      return e.extraContext.length > 0 && (t.extraContext = e.extraContext), t;
    }