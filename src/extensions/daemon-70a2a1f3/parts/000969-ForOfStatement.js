for (const terminalSelection of selectedContext.terminalSelections) {
    const startLine = terminalSelection.range?.start?.line ?? 1;
    const endLine = terminalSelection.range?.end?.line ?? startLine;
    const extraAttributes = {};
    if (terminalSelection.title) {
      extraAttributes.title = terminalSelection.title;
    }
    if (terminalSelection.path) {
      extraAttributes.path = terminalSelection.path;
    }
    extraAttributes.lines = `${startLine}-${endLine}`;
    const formattedContent = formatCodeBlock({
      content: terminalSelection.content,
      filePath: "",
      startLineNumber: startLine,
      formattingOptions: {
        ...config2.formattingOptions,
        enableLineNumbers: false
      },
      tag: "terminal_selection",
      extraAttributes
    }, {
      addAmountOfOmittedLines: false
    });
    attachedFilesContent.push({
      type: "text",
      text: formattedContent
    });
  }
  if (attachedFilesContent.length > 0) {
    userContent.push({
      type: "text",
      text: `<attached_files>
${attachedFilesContent.map(part => part.text).join("\n")}
</attached_files>`
    });
  }
  if (selectedContext.folders.length > 0) {
    const folderContents = [];
    for (const folder of selectedContext.folders) {
      if (!folder.directoryTree) {
        continue;
      }
      const formattedTree = renderDirectoryTreeWithinBudget(folder.directoryTree);
      const folderPath = folder.path;
      folderContents.push(`Folder: ${folderPath}
Contents of directory:
${formattedTree.result}`);
    }
    if (folderContents.length > 0) {
      userContent.push({
        type: "text",
        text: `<attached_folders>
Here are some folder${selectedContext.folders.length > 1 ? "s" : ""} I manually attached to my message:

${folderContents.join("\n\n")}
</attached_folders>`
      });
    }
  }
  const writeExternalLinkContentToFile = async opts => {
    const {
      content,
      url: url2,
      title,
      index
    } = opts;
    try {
      let basename19;
      try {
        const urlObj = new URL(url2);
        const lastSegment = urlObj.pathname.split("/").filter(Boolean).pop();
        basename19 = lastSegment ? decodeURIComponent(lastSegment) : urlObj.hostname;
      } catch {
        basename19 = "link";
      }
      const knownTextExtensions = /\.(md|txt|html|htm|json|xml|csv|tsv|yaml|yml|rst|tex|log)$/i;
      if (!knownTextExtensions.test(basename19)) {
        basename19 = `${basename19}.md`;
      }
      const sanitized = sanitizeFilename(basename19) || "link.md";
      const dotIdx = sanitized.lastIndexOf(".");
      const stem = sanitized.slice(0, dotIdx);
      const ext2 = sanitized.slice(dotIdx);
      const safeFilename = `${stem}-${index}${ext2}`;
      let contentToWrite = content;
      if (contentToWrite.length > EXTERNAL_LINK_CONTENT_TRUNCATION_LIMIT) {
        const truncatedChars = contentToWrite.length - EXTERNAL_LINK_CONTENT_TRUNCATION_LIMIT;
        contentToWrite = contentToWrite.slice(0, EXTERNAL_LINK_CONTENT_TRUNCATION_LIMIT) + `

[${truncatedChars.toLocaleString()} characters truncated due to size]`;
        logger62.warn(ctx, "Truncated external link content before writing", {
          url: url2,
          originalLength: content.length,
          truncatedLength: contentToWrite.length
        });
      }
      const header = `Source URL: ${url2}
Title: ${title}

`;
      const fileContent = header + contentToWrite;
      const fileBytes = new TextEncoder().encode(fileContent);
      return await writeToUploadsDir(fileBytes, safeFilename);
    } catch (error3) {
      logger62.warn(ctx, "Failed to write external link content to file", {
        url: url2,
        error: error3 instanceof Error ? error3.message : String(error3)
      });
      return void 0;
    }
  };
  const externalLinksTask = async () => {
    if (selectedContext.externalLinks.length === 0) {
      return {
        linkContents: [],
        externalDocumentInfos: [],
        externalImages: []
      };
    }
    const indexedExternalLinks = selectedContext.externalLinks.map((link, i) => ({
      link,
      i
    }));
    const externalLinkResults = await asyncMapValues(indexedExternalLinks, async ({
      link,
      i
    }) => {
      const pageData = await config2.webScraperService.getContentInWebsiteFast(ctx, link.url);
      if (pageData === null) {
        return {
          linkContent: void 0,
          documentInfo: void 0,
          imageData: void 0
        };
      }
      if (pageData.imageData !== void 0 && pageData.imageData.length > 0 && pageData.imageMimeType !== void 0) {
        return {
          linkContent: void 0,
          documentInfo: void 0,
          imageData: {
            imageBytes: pageData.imageData,
            mimeType: pageData.imageMimeType
          }
        };
      }
      if (pageData.partialParsedPageContents.length <= EXTERNAL_LINK_INLINE_LIMIT) {
        return {
          linkContent: {
            url: pageData.pageUrl,
            title: pageData.pageTitle,
            content: pageData.partialParsedPageContents
          },
          documentInfo: void 0,
          imageData: void 0
        };
      }
      const documentInfo = await writeExternalLinkContentToFile({
        content: pageData.partialParsedPageContents,
        url: pageData.pageUrl,
        title: pageData.pageTitle,
        index: i
      });
      if (documentInfo !== void 0) {
        return {
          linkContent: void 0,
          documentInfo,
          imageData: void 0
        };
      }
      let content = pageData.partialParsedPageContents;
      if (content.length > EXTERNAL_LINK_INLINE_LIMIT) {
        const truncatedChars = content.length - EXTERNAL_LINK_INLINE_LIMIT;
        content = content.slice(0, EXTERNAL_LINK_INLINE_LIMIT) + `

[${truncatedChars.toLocaleString()} characters truncated due to size]`;
      }
      return {
        linkContent: {
          url: pageData.pageUrl,
          title: pageData.pageTitle,
          content
        },
        documentInfo: void 0,
        imageData: void 0
      };
    }, {
      max: EXTERNAL_LINK_ENRICHMENT_MAX_CONCURRENCY
    });
    const linkContents = [];
    const externalDocumentInfos = [];
    const externalImages = [];
    for (const result of externalLinkResults) {
      if (result.linkContent !== void 0) {
        linkContents.push(result.linkContent);
      }
      if (result.documentInfo !== void 0) {
        externalDocumentInfos.push(result.documentInfo);
      }
      if (result.imageData !== void 0) {
        externalImages.push(result.imageData);
      }
    }
    return {
      linkContents,
      externalDocumentInfos,
      externalImages
    };
  };
  const documentationTask = async () => {
    if (selectedContext.documentations.length === 0) {
      return void 0;
    }
    const documentationIdentifiers = selectedContext.documentations.map(doc => ({
      docId: doc.docId,
      name: doc.name
    }));
    return config2.documentationHydrationService.hydrateDocumentation(ctx, documentationIdentifiers, conversationQuery);
  };
  const hydrateSelectedPullRequestsTask = async () => {
    return Promise.all(selectedContext.selectedPullRequests.map(async pr2 => {
      if (pr2.blobId !== void 0 && pr2.blobId.length > 0) {
        if (!blobStore) {
          throw new Error("Blob store is required to hydrate selected pull request blob");
        }
        const blobData = await blobStore.getBlob(ctx, pr2.blobId);
        if (!blobData) {
          throw new Error("Selected pull request blob not found");
        }
        return SelectedPullRequest.fromBinary(blobData);
      }
      return pr2;
    }));
  };
  const hydrateGitPrDiffSelectionsTask = async () => {
    return Promise.all(selectedContext.gitPrDiffSelections.map(async selection => {
      if (selection.blobId !== void 0 && selection.blobId.length > 0) {
        if (!blobStore) {
          throw new Error("Blob store is required to hydrate git PR diff selection blob");
        }
        const blobData = await blobStore.getBlob(ctx, selection.blobId);
        if (!blobData) {
          throw new Error("Git PR diff selection blob not found");
        }
        return SelectedGitPRDiffSelection.fromBinary(blobData);
      }
      return selection;
    }));
  };
  const extraContextTask = async () => {
    const extraContextsToInclude2 = [];
    const seenExtraContexts = new Set();
    const textDecoder3 = new TextDecoder();
    const appendExtraContext = value => {
      if (value.length === 0 || seenExtraContexts.has(value)) {
        return;
      }
      seenExtraContexts.add(value);
      extraContextsToInclude2.push(value);
    };
    const hydratedExtraContextEntries = await Promise.all(selectedContext.extraContextEntries.map(async entry => {
      if (entry.dataOrBlobId.case === void 0) {
        return void 0;
      }
      if (entry.dataOrBlobId.case === "data") {
        return entry.dataOrBlobId.value;
      }
      if (entry.dataOrBlobId.case === "blobId") {
        if (!blobStore) {
          throw new Error("Blob store is required to hydrate extra context blob");
        }
        const blob = await blobStore.getBlob(ctx, entry.dataOrBlobId.value);
        if (!blob) {
          throw new Error("Extra context blob not found");
        }
        return textDecoder3.decode(blob);
      }
      return void 0;
    }));
    for (const extraContext of hydratedExtraContextEntries) {
      if (extraContext !== void 0) {
        appendExtraContext(extraContext);
      }
    }
    for (const extraContext of selectedContext.extraContext) {
      appendExtraContext(extraContext);
    }
    return extraContextsToInclude2;
  };
  const hydrateBlobStoreTask = async () => {
    const prs = await hydrateSelectedPullRequestsTask();
    const diffs = await hydrateGitPrDiffSelectionsTask();
    const extra = await extraContextTask();
    return {
      prs,
      diffs,
      extra
    };
  };
  const enrichStart = performance.now();
  const hasExternalLinks = selectedContext.externalLinks.length > 0;
  const hasDocumentation = selectedContext.documentations.length > 0;
  const hasBlobStoreWork = selectedContext.selectedPullRequests.length > 0 || selectedContext.gitPrDiffSelections.length > 0 || selectedContext.extraContextEntries.length > 0 || selectedContext.extraContext.length > 0;
  const timedExternalLinksTask = async () => {
    const start = performance.now();
    const result = await externalLinksTask();
    enrichContextExternalLinksDuration.histogram(ctx, performance.now() - start, {
      hasWork: hasExternalLinks ? "true" : "false"
    });
    return result;
  };
  const timedDocumentationTask = async () => {
    const start = performance.now();
    const result = await documentationTask();
    enrichContextDocumentationDuration.histogram(ctx, performance.now() - start, {
      hasWork: hasDocumentation ? "true" : "false"
    });
    return result;
  };
  const timedBlobStoreTask = async () => {
    const start = performance.now();
    const result = await hydrateBlobStoreTask();
    enrichContextBlobStoreDuration.histogram(ctx, performance.now() - start, {
      hasWork: hasBlobStoreWork ? "true" : "false"
    });
    return result;
  };
  const externalLinksResult = await timedExternalLinksTask();
  const documentationResult = await timedDocumentationTask();
  const blobResult = await timedBlobStoreTask();
  const {
    prs: hydratedSelectedPullRequests,
    diffs: hydratedGitPrDiffSelections,
    extra: extraContextsToInclude
  } = blobResult;
  const activeTaskCount = (hasExternalLinks ? 1 : 0) + (hasDocumentation ? 1 : 0) + (hasBlobStoreWork ? 1 : 0);
  enrichContextActiveTaskCount.histogram(ctx, activeTaskCount);
  enrichContextDuration.histogram(ctx, performance.now() - enrichStart);
  const postEnrichmentStart = performance.now();
  for (const documentInfo of externalLinksResult.externalDocumentInfos) {
    documentFilePaths.push(documentInfo.path);
    allDocumentInfos.push(documentInfo);
  }
  for (const externalImage of externalLinksResult.externalImages) {
    userContent.push({
      type: "image",
      image: externalImage.imageBytes,
      mimeType: externalImage.mimeType
    });
  }
  if (externalLinksResult.linkContents.length > 0) {
    let linksText = `<external_links>
### Potentially Relevant Websearch Results

You should respond as if these information are known to you. Refrain from saying "I am unable to browse the internet" or "I don't have access to the internet" or "I'm unable to provide real-time news updates". This is your internet search results. Please always cite any links you referenced from the above search results in your response in markdown format.

-------
`;
    for (const linkContent of externalLinksResult.linkContents) {
      linksText += `Website URL: ${linkContent.url}
Website Title: ${linkContent.title}
Website Content:
${linkContent.content}
____

`;
    }
    linksText += `</external_links>`;
    userContent.push({
      type: "text",
      text: linksText
    });
  }
  if (allDocumentInfos.length > 0) {
    const documentsList = allDocumentInfos.map(d => `- ${d.path}`).join("\n");
    userContent.push({
      type: "text",
      text: `<uploaded_documents>
The following documents have been saved to your filesystem. You can read them using your file-reading tool or other tools:
${documentsList}
</uploaded_documents>`
    });
  }
  if (allVideoInfos.length > 0) {
    const videosList = allVideoInfos.map(v2 => `- ${v2.path}`).join("\n");
    const watchVideoInstruction = canUseWatchVideoSubagent(config2) ? " You can watch them using your WatchVideo subagent." : "";
    userContent.push({
      type: "text",
      text: `<attached_videos>
The following videos have been attached by the user and saved to your filesystem.${watchVideoInstruction}
${videosList}
</attached_videos>`
    });
  }
  if (documentationResult !== void 0 && documentationResult.chunks.length > 0) {
    let docsText = `<documentation_context>
## Potentially Relevant Documentation:
-------
`;
    for (const chunk of documentationResult.chunks) {
      docsText += `Document Name: ${chunk.docName}
Document URL: ${chunk.pageUrl}
Document content:
${chunk.documentationChunk}
____

`;
    }
    docsText += `</documentation_context>`;
    userContent.push({
      type: "text",
      text: docsText
    });
  }
  const {
    selectedSkills,
    regularRules
  } = resolveSelectedContextSkillSections(selectedContext);
  const dropCustomPromptContext = config2.featureFlags?.dropCustomPromptContext === true;
  if (!dropCustomPromptContext && regularRules.length > 0) {
    const prefix = `<cursor_rules_context>
Cursor Rules are extra documentation provided by the user to help the AI understand the codebase.
Use them if they seem useful to the users most recent query, but do not use them if they seem unrelated.
`;
    const suffix = `</cursor_rules_context>`;
    const rulesText = regularRules.map(rule => {
      const ruleName = rule.fullPath ? getFilenameWithoutExtension(rule.fullPath) : "Cursor Rule";
      const content = rule.content?.slice(0, MAX_RULE_LENGTH) ?? "";
      return `Rule Name: ${ruleName}
Description: ${content}`;
    }).join("\n\n");
    userContent.push({
      type: "text",
      text: `${prefix}
${rulesText}
${suffix}

`
    });
  }
  const trackedSkillPaths = new Set();
  const trackedSkillIdentities = new Set();
  const skillIdentity = fullPath => `${getSkillSourceFromPath(fullPath)}:${getSkillIdFromPath(fullPath).toLowerCase()}`;
  if (!dropCustomPromptContext && selectedSkills.length > 0) {
    for (const skill of selectedSkills) {
      const fullPath = skill.fullPath?.trim();
      if (!fullPath || trackedSkillPaths.has(fullPath)) {
        continue;
      }
      trackedSkillPaths.add(fullPath);
      trackedSkillIdentities.add(skillIdentity(fullPath));
      recordSkillApplied(ctx, {
        entrypoint: "manually_attached",
        skillId: getSkillIdFromPath(fullPath),
        skillSource: getSkillSourceFromPath(fullPath),
        plugin: skill.plugin,
        marketplace: skill.marketplace,
        pluginId: skill.pluginId,
        marketplaceId: skill.marketplaceId,
        identityPath: fullPath,
        workspacePaths: requestContext.env?.workspacePaths,
        skillContent: findCatalogSkillContent(fullPath, requestContext) ?? (skill.isFullFileContent === true ? skill.content : void 0)
      });
    }
    userContent.push({
      type: "text",
      text: renderManuallyAttachedSkillsSection(selectedSkills) ?? ""
    });
  }
  if (selectedContext.cursorCommands.length > 0) {
    for (const cmd of selectedContext.cursorCommands) {
      const fullPath = cmd.fullPath?.trim() || findCatalogSkillPathForPathlessCommand(cmd, requestContext);
      if (!fullPath || !isSelectedContextSkillFile(fullPath) || cmd.content.trim().length === 0 || trackedSkillPaths.has(fullPath) || trackedSkillIdentities.has(skillIdentity(fullPath))) {
        continue;
      }
      trackedSkillPaths.add(fullPath);
      trackedSkillIdentities.add(skillIdentity(fullPath));
      const catalogSkill = findCatalogSkill(fullPath, requestContext);
      const pluginId = cmd.pluginCapability?.pluginId || catalogSkill?.pluginId;
      const plugin = catalogSkill?.plugin;
      recordSkillApplied(ctx, {
        entrypoint: "manually_attached",
        skillId: getSkillIdFromPath(fullPath),
        skillSource: getSkillSourceFromPath(fullPath),
        ...(plugin ? {
          plugin
        } : {}),
        ...(pluginId ? {
          pluginId
        } : {}),
        identityPath: fullPath,
        workspacePaths: requestContext.env?.workspacePaths,
        skillContent: findCatalogSkillContent(fullPath, requestContext)
      });
    }
    const commandsText = selectedContext.cursorCommands.map(cmd => `

--- Cursor Command: ${cmd.name} ---
${cmd.content}
--- End Command ---`).join("\n");
    if (commandsText) {
      userContent.push({
        type: "text",
        text: `<cursor_commands>${commandsText}
</cursor_commands>`
      });
    }
  }
  if (selectedContext.gitDiff) {
    userContent.push(buildGitDiffUncommittedUserContent(selectedContext.gitDiff));
  }
  if (selectedContext.gitDiffFromBranchToMain) {
    userContent.push(buildGitDiffUserContent(selectedContext.gitDiffFromBranchToMain));
  }
  if (selectedContext.gitCommits.length > 0) {
    userContent.push(buildGitCommitsUserContent(selectedContext.gitCommits));
  }
  if (hydratedSelectedPullRequests.length > 0) {
    userContent.push(buildGitPullRequestsUserContent(hydratedSelectedPullRequests));
  }
  const recentAgents = config2.modelInfo?.isComposerMatterhorn === true && config2.modelInfo?.isRawTrainingSlug === true ? [] : selectedContext.recentAgentsContext?.recentAgents ?? [];
  if (recentAgents.length > 0) {
    const recentAgentsText = recentAgents.map(recentAgent => {
      const trimmedOverview = recentAgent.overview?.trim();
      const overviewLine = trimmedOverview ? `
  overview: ${trimmedOverview}` : "";
      return `- ${recentAgent.name}${overviewLine}
  transcript_path: ${recentAgent.path}`;
    }).join("\n");
    userContent.push({
      type: "text",
      text: `<recent_agents_context>
The user has other recent agent conversations available as transcript files.
If they seem relevant to the user's current query, you may read them for additional context.
Do not read full transcript files in one go; search and read in targeted chunks.
${recentAgentsText}
</recent_agents_context>`
    });
  }
  if (selectedContext.selectedSubagents.length > 0) {
    const subagentNames = selectedContext.selectedSubagents.map(s3 => s3.name).join(", ");
    userContent.push({
      type: "text",
      text: `<subagent_delegation_context>
The user has indicated they want you to delegate work to the following subagent(s): ${subagentNames}

To delegate, call the Task tool with the subagent_type parameter. Example:
Task(subagent_type="${selectedContext.selectedSubagents[0]?.name}", prompt="your detailed task description")
</subagent_delegation_context>
`
    });
  }
  if (hydratedGitPrDiffSelections.length > 0) {
    const prDiffText = hydratedGitPrDiffSelections.map(selection => {
      const lineRange = selection.startLine === selection.endLine ? `line ${selection.startLine}` : `lines ${selection.startLine}-${selection.endLine}`;
      let text4 = `<pr_review_content>
File: ${selection.filePath}
Location: ${lineRange}
PR URL: ${selection.prUrl}`;
      if (selection.diffContent) {
        text4 += `
Diff Content:
${selection.diffContent}`;
      }
      text4 += `
</pr_review_content>`;
      return text4;
    }).join("\n\n");
    userContent.push({
      type: "text",
      text: `<pr_review_context>
The user has attached diffs from a pull request
${prDiffText}
</pr_review_context>`
    });
  }
  if (selectedContext.consoleLogs.length > 0) {
    const logsText = selectedContext.consoleLogs.map(log5 => `${log5.level} ${new Date(log5.timestamp).toLocaleTimeString()}: ${log5.message}`).join("\n");
    userContent.push({
      type: "text",
      text: `<console_logs_context>
Recent logs from the runtime connected to the AI agent.
${logsText}
</console_logs_context>`
    });
  }
  if (selectedContext.uiElements.length > 0) {
    const uiElementsText = selectedContext.uiElements.map(uiElement => {
      if (uiElement.component !== void 0 && uiElement.component !== "") {
        let parsedProps;
        if (uiElement.componentPropsJson !== void 0 && uiElement.componentPropsJson !== "") {
          try {
            parsedProps = JSON.parse(uiElement.componentPropsJson);
          } catch (_e2) {
            parsedProps = {
              error: "Invalid JSON"
            };
          }
        }
        return `<ui_element>
React Component: ${uiElement.component}
Props: ${parsedProps ? JSON.stringify(parsedProps, null, 2) : "None"}
xpath: ${uiElement.xpath}
</ui_element>`;
      } else {
        return `<ui_element>
${uiElement.element}
xpath: ${uiElement.xpath}
textContent: ${uiElement.textContent}
</ui_element>`;
      }
    }).join("\n\n");
    userContent.push({
      type: "text",
      text: `<selected_ui_elements>
The following UI elements have been selected by the user from the runtime.
${uiElementsText}
</selected_ui_elements>`
    });
  }
  if (selectedContext.selectedBrowsers.length > 0) {
    const browsersText = selectedContext.selectedBrowsers.map(browser => {
      const title = browser.pageTitle || "Untitled";
      return `- ${title}
  URL: ${browser.url}
  Browser ID: ${browser.browserId}`;
    }).join("\n");
    userContent.push({
      type: "text",
      text: `<browser_context>
The user has attached the following browser tab(s) as context. You can use the Browser ID to interact with these tabs using browser tools:
${browsersText}
</browser_context>`
    });
  }
  userContent.push(...buildSimulatedMessagePromptUserContent({
    selectedContext,
    simulatedMsgReason,
    modelInfo: config2.modelInfo,
    environmentParamForSubagent: config2.featureFlags?.environmentParamForSubagent === true,
    babysitV2Prompt: config2.featureFlags?.babysitV2Prompt === true,
    enablePrCreationForgeGuidance: config2.featureFlags?.prCreationForgeGuidance === true,
    resolvedMode: mode
  }));
  for (const extraContext of extraContextsToInclude) {
    userContent.push({
      type: "text",
      text: extraContext
    });
  }
  postEnrichmentAssemblyDuration.histogram(ctx, performance.now() - postEnrichmentStart);
  processSelectedContextDuration.histogram(ctx, performance.now() - processSelectedContextStart);
  return {
    userContent,
    selectedImages,
    selectedVideos,
    selectedDocuments,
    imageFilePaths,
    videoFilePaths,
    documentFilePaths
  };