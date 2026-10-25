const userContent = [];
  const selectedImages = [];
  const selectedVideos = [];
  const selectedDocuments = [];
  const imageFilePaths = [];
  const videoFilePaths = [];
  const documentFilePaths = [];
  const processSelectedContextStart = performance.now();
  const invocationContextStart = performance.now();
  let resolvedInvocationContext;
  if (selectedContext.invocationContext) {
    const sourceInvocationContext = selectedContext.invocationContext;
    if (sourceInvocationContext.data.case === "blobId") {
      if (!blobStore) {
        throw new Error("Blob store is required to hydrate invocation context blob");
      }
      const blobData = await blobStore.getBlob(ctx, sourceInvocationContext.data.value);
      if (!blobData) {
        throw new Error("Invocation context blob not found");
      }
      resolvedInvocationContext = InvocationContext.fromBinary(blobData);
    } else {
      resolvedInvocationContext = sourceInvocationContext;
    }
  }
  if (resolvedInvocationContext) {
    const invocationContext = resolvedInvocationContext;
    if (invocationContext.data.case === "slackThread") {
      const slackThread = invocationContext.data.value;
      const hasChannelInfo = slackThread.channelName !== void 0 && slackThread.channelName.length > 0 || slackThread.channelPurpose !== void 0 && slackThread.channelPurpose.length > 0 || slackThread.channelTopic !== void 0 && slackThread.channelTopic.length > 0;
      const hasThreadContext = slackThread.thread !== void 0 && slackThread.thread.length > 0;
      let slackContextText = "<slack_context>\n";
      if (hasChannelInfo) {
        slackContextText += "<slack_channel>\n";
        if (slackThread.channelName !== void 0 && slackThread.channelName.length > 0) {
          slackContextText += `Channel: #${slackThread.channelName}
`;
        }
        if (slackThread.channelPurpose !== void 0 && slackThread.channelPurpose.length > 0) {
          slackContextText += `Channel purpose: ${slackThread.channelPurpose}
`;
        }
        if (slackThread.channelTopic !== void 0 && slackThread.channelTopic.length > 0) {
          slackContextText += `Channel topic: ${slackThread.channelTopic}
`;
        }
        slackContextText += "</slack_channel>\n";
      }
      const senderLine = formatSlackSenderLine(slackThread.senderName, slackThread.senderId, slackThread.senderType);
      if (hasThreadContext || senderLine !== void 0) {
        slackContextText += "<slack_thread>\n";
        if (hasThreadContext) {
          slackContextText += `The user shared the following Slack thread for additional context
${slackThread.thread}
`;
        }
        if (senderLine !== void 0) {
          slackContextText += `${senderLine}
`;
        }
        slackContextText += "</slack_thread>\n";
      }
      slackContextText += "</slack_context>";
      userContent.push({
        type: "text",
        text: slackContextText
      });
    } else if (invocationContext.data.case === "microsoftTeamsThread") {
      const teamsThread = invocationContext.data.value;
      const hasChannelMetadata = teamsThread.channelName !== void 0 && teamsThread.channelName.length > 0 || teamsThread.channelDescription !== void 0 && teamsThread.channelDescription.length > 0 || teamsThread.teamName !== void 0 && teamsThread.teamName.length > 0 || teamsThread.teamDescription !== void 0 && teamsThread.teamDescription.length > 0;
      const hasTeamsThreadContext = teamsThread.thread !== void 0 && teamsThread.thread.length > 0;
      let teamsContextText = "<microsoft_teams_context>\n";
      if (hasChannelMetadata) {
        teamsContextText += "<microsoft_teams_channel>\n";
        if (teamsThread.teamName !== void 0 && teamsThread.teamName.length > 0) {
          teamsContextText += `Team: ${teamsThread.teamName}
`;
        }
        if (teamsThread.teamDescription !== void 0 && teamsThread.teamDescription.length > 0) {
          teamsContextText += `Team description: ${teamsThread.teamDescription}
`;
        }
        if (teamsThread.channelName !== void 0 && teamsThread.channelName.length > 0) {
          teamsContextText += `Channel: #${teamsThread.channelName}
`;
        }
        if (teamsThread.channelDescription !== void 0 && teamsThread.channelDescription.length > 0) {
          teamsContextText += `Channel description: ${teamsThread.channelDescription}
`;
        }
        teamsContextText += "</microsoft_teams_channel>\n";
      }
      if (hasTeamsThreadContext) {
        teamsContextText += `<microsoft_teams_thread>
The user shared the following Microsoft Teams thread for additional context
${teamsThread.thread}
</microsoft_teams_thread>
`;
      }
      teamsContextText += "</microsoft_teams_context>";
      userContent.push({
        type: "text",
        text: teamsContextText
      });
    } else if (invocationContext.data.case === "githubPr") {
      const pr2 = invocationContext.data.value;
      userContent.push({
        type: "text",
        text: `<github_pr_context>
Here is the context of the Pull Request you are working on:
PR Title: ${pr2.title}${pr2.description !== "" ? `
PR Description:
${pr2.description}` : ""}${pr2.comments !== "" ? `
Recent PR Comments/Reviews:
${pr2.comments}` : ""}${pr2.ciFailures !== void 0 && pr2.ciFailures !== "" ? `
Possibly Relevant CI Failures:
${pr2.ciFailures}` : ""}${formatPrCodeTourView(pr2.codeTourView, options2?.prCodeTourToolName)}
</github_pr_context>`
      });
    } else if (invocationContext.data.case === "ideState") {
      const ideState = invocationContext.data.value;
      let recentlyViewedFiles = ideState.recentlyViewedFiles;
      let visibleFiles = ideState.visibleFiles;
      if (!config2.enableTerminalFiles) {
        recentlyViewedFiles = recentlyViewedFiles.filter(f2 => extractTerminalId(f2.path) === null);
        visibleFiles = visibleFiles.filter(f2 => extractTerminalId(f2.path) === null);
      }
      let recentlyViewedSection = "";
      if (recentlyViewedFiles.length > 0) {
        recentlyViewedSection = "Recently viewed files (recent at the top, oldest at the bottom):\n";
        const reversedFiles = [...recentlyViewedFiles].reverse();
        for (const file of reversedFiles) {
          recentlyViewedSection += `- ${file.path}`;
          if (file.totalLines !== -1) {
            recentlyViewedSection += ` (total lines: ${file.totalLines})`;
          }
          if (file.activeCommand && config2.enableTerminalFiles) {
            recentlyViewedSection += ` (active command: ${file.activeCommand})`;
          }
          recentlyViewedSection += "\n";
        }
        recentlyViewedSection += "\n";
      }
      let visibleFilesSection = "";
      if (visibleFiles.length === 0) {
        visibleFilesSection = "User currently doesn't have any open files in their IDE.\n";
      } else {
        visibleFilesSection = "Files that are currently open and visible in the user's IDE:\n";
        for (const file of visibleFiles) {
          visibleFilesSection += `- ${file.path}`;
          const hasTotalLines = file.totalLines !== -1;
          if (file.cursorPosition !== void 0) {
            if (hasTotalLines) {
              visibleFilesSection += ` (currently focused file, cursor is on line ${file.cursorPosition.line}, total lines: ${file.totalLines})`;
            } else {
              visibleFilesSection += ` (currently focused file, cursor is on line ${file.cursorPosition.line})`;
            }
          } else if (hasTotalLines) {
            visibleFilesSection += ` (total lines: ${file.totalLines})`;
          }
          if (file.activeCommand && config2.enableTerminalFiles) {
            visibleFilesSection += ` (active command: ${file.activeCommand})`;
          }
          visibleFilesSection += "\n";
        }
      }
      let currentlyViewedPrSection = "";
      const viewedPrs = ideState.currentlyViewedPrs;
      if (viewedPrs && viewedPrs.length > 0) {
        currentlyViewedPrSection = viewedPrs.length === 1 ? "\nCurrently viewing Pull Request:\n" : "\nCurrently viewing Pull Requests:\n";
        for (const viewedPr of viewedPrs) {
          if (viewedPr.number === void 0) {
            continue;
          }
          currentlyViewedPrSection += `PR #${viewedPr.number}`;
          if (viewedPr.title) {
            currentlyViewedPrSection += `: ${viewedPr.title}`;
          }
          currentlyViewedPrSection += "\n";
          if (viewedPr.url) {
            currentlyViewedPrSection += `- URL: ${viewedPr.url}
`;
          }
          if (viewedPr.summaryJson) {
            try {
              const summaryForBranch = JSON.parse(viewedPr.summaryJson);
              const headRef = summaryForBranch.headRef?.trim();
              const baseRef = summaryForBranch.baseRef?.trim();
              if (headRef) {
                currentlyViewedPrSection += `- Branch: ${headRef}${baseRef ? ` \u2192 ${baseRef}` : ""}
`;
              }
            } catch {}
          }
          if (viewedPr.description) {
            const maxDescriptionLength = 500;
            if (viewedPr.description.length > maxDescriptionLength) {
              const truncated = viewedPr.description.slice(0, maxDescriptionLength);
              currentlyViewedPrSection += `- Description: ${truncated}... (truncated, full description in summary.json)
`;
            } else {
              currentlyViewedPrSection += `- Description: ${viewedPr.description}
`;
            }
          }
          if (viewedPr.folderPath) {
            currentlyViewedPrSection += `- Some additional details about the PR are available in the folder ${viewedPr.folderPath}
`;
            currentlyViewedPrSection += `  - Contents:
`;
            currentlyViewedPrSection += `    - all.diff: Complete diff of all files in one file
`;
            currentlyViewedPrSection += `    - diffs/: Individual diff files if you need to read specific files
`;
            currentlyViewedPrSection += `    - summary.json: Metadata about the PR and changed files
`;
            currentlyViewedPrSection += `    - comments.json: Review comments on the PR
`;
            if (viewedPr.summaryJson) {
              try {
                const summary = JSON.parse(viewedPr.summaryJson);
                const totalDiffChars = summary.totalDiffSizeChars ?? summary.totalDiffSizeBytes;
                currentlyViewedPrSection += `- Summary: ${summary.totalFiles} files, ${summary.totalDiffLines} lines, ${totalDiffChars} chars
`;
                currentlyViewedPrSection += `- Files changed:
`;
                for (const file of summary.files || []) {
                  const diffFileName = file.diffFileName || `${file.path.replace(/\//g, "__")}.diff`;
                  const diffChars = file.diffSizeChars ?? file.diffSizeBytes;
                  const originalChars = file.originalSizeChars ?? file.originalSizeBytes;
                  currentlyViewedPrSection += `  - ${file.path} (diff: diffs/${diffFileName})
`;
                  currentlyViewedPrSection += `    ${file.status}, ${file.diffLines} diff lines, ${diffChars} diff chars`;
                  if (originalChars !== void 0) {
                    currentlyViewedPrSection += `, ${originalChars} original chars`;
                  }
                  currentlyViewedPrSection += `
`;
                }
              } catch {
                currentlyViewedPrSection += `- Read summary.json for file list and diff sizes.
`;
              }
            }
          }
        }
      }
      userContent.push({
        type: "text",
        text: `<open_and_recently_viewed_files>
${recentlyViewedSection}${visibleFilesSection}${currentlyViewedPrSection}
Note: these files may or may not be relevant to the current conversation. Use the read file tool if you need to get the contents of some of them.
</open_and_recently_viewed_files>`
      });
    }
  }
  if (config2.enableAgentNotes && (requestContext.conversationNotesListing || requestContext.sharedNotesListing)) {
    const isMetaAgentNotes = config2.featureFlags?.metaAgentNotes === true;
    if (!isMetaAgentNotes) {
      const parts = ["<agent_notes>\nAgent notes for this conversation:\n"];
      if (requestContext.conversationNotesListing) {
        parts.push(`
Conversation notes:
${requestContext.conversationNotesListing}
`);
      }
      if (requestContext.sharedNotesListing) {
        parts.push(`
Shared notes:
${requestContext.sharedNotesListing}
`);
      }
      parts.push("</agent_notes>");
      userContent.push({
        type: "text",
        text: parts.join("")
      });
    }
  }
  const invocationContextKind = resolvedInvocationContext?.data.case ?? "none";
  invocationContextDuration.histogram(ctx, performance.now() - invocationContextStart, {
    kind: invocationContextKind
  });
  const blobHydrationStart = performance.now();
  const hasImages = selectedContext.selectedImages.length > 0;
  const hasVideos = selectedContext.selectedVideos.length > 0;
  const hasDocs = selectedContext.selectedDocuments.length > 0;
  const imageProcessingPromise = Promise.all(selectedContext.selectedImages.map(async (selectedImg, i) => {
    let imgBlobId;
    let imgData;
    let processedSelectedImage;
    if (selectedImg.dataOrBlobId?.case === "data") {
      imgData = selectedImg.dataOrBlobId.value;
      imgBlobId = await getBlobId(imgData);
      await blobStore.setBlob(ctx, imgBlobId, imgData);
      processedSelectedImage = new SelectedImage({
        ...selectedImg,
        dataOrBlobId: {
          case: "blobId",
          value: new Uint8Array(imgBlobId)
        }
      });
    } else if (selectedImg.dataOrBlobId?.case === "blobId") {
      imgBlobId = selectedImg.dataOrBlobId.value;
      imgData = await blobStore.getBlob(ctx, imgBlobId);
      if (!imgData) {
        throw new Error("Image not found");
      }
      processedSelectedImage = selectedImg;
    } else if (selectedImg.dataOrBlobId?.case === "blobIdWithData") {
      const blobIdWithData = selectedImg.dataOrBlobId.value;
      imgBlobId = blobIdWithData.blobId;
      imgData = blobIdWithData.data;
      await blobStore.setBlobLocallyOnly(ctx, imgBlobId, imgData);
      processedSelectedImage = new SelectedImage({
        ...selectedImg,
        dataOrBlobId: {
          case: "blobId",
          value: new Uint8Array(imgBlobId)
        }
      });
    } else if (selectedImg.dataOrBlobId?.case === "promptUploadRef") {
      throw new Error("Image still references an unresolved prompt upload.");
    }
    let imageFilePath;
    const resolvedMimeType = selectedImg.mimeType && selectedImg.mimeType.trim() !== "" ? selectedImg.mimeType : (imgData ? detectImageMimeType(imgData, selectedImg.path) : void 0) || "image/png";
    if (imgData) {
      if (config2.enableImageFiles && resourceAccessor && requestContext?.env !== void 0 && requestContext.env.projectFolder !== void 0 && requestContext.env.projectFolder !== "") {
        try {
          const mimeType = resolvedMimeType;
          const originalPath = selectedImg.path;
          const extensionFromPath = originalPath !== void 0 ? import_node_path73.default.extname(originalPath).replace(/^\./, "").toLowerCase() : void 0;
          let extension4 = "png";
          if (extensionFromPath && extensionFromPath !== "") {
            extension4 = extensionFromPath === "jpeg" ? "jpg" : extensionFromPath;
          } else if (mimeType.includes("jpeg") || mimeType.includes("jpg")) {
            extension4 = "jpg";
          } else if (mimeType.includes("gif")) {
            extension4 = "gif";
          } else if (mimeType.includes("webp")) {
            extension4 = "webp";
          }
          const originalFilename = originalPath !== void 0 ? import_node_path73.default.basename(originalPath) : void 0;
          const baseFilename = originalFilename !== void 0 && originalFilename !== "" ? import_node_path73.default.basename(originalFilename, import_node_path73.default.extname(originalFilename)) : selectedImg.uuid || `image-${Date.now()}-${i}`;
          const safeBaseFilename = sanitizeFilename(baseFilename) || `image-${Date.now()}-${i}`;
          const fileName = `${safeBaseFilename}.${extension4}`;
          const workspaceRoot = requestContext.env.workspacePaths[0];
          if (workspaceRoot !== void 0 && originalPath !== void 0 && originalPath !== "") {
            const normalizedOriginalPath = import_node_path73.default.normalize(originalPath);
            const normalizedWorkspaceRoot = import_node_path73.default.normalize(workspaceRoot);
            const relativePath2 = import_node_path73.default.relative(normalizedWorkspaceRoot, normalizedOriginalPath);
            if (!relativePath2.startsWith("..") && !import_node_path73.default.isAbsolute(relativePath2)) {
              imageFilePath = normalizedOriginalPath;
            }
          }
          if (imageFilePath === void 0) {
            const projectFolder = requestContext.env.projectFolder;
            const assetsDir = import_node_path73.default.join(projectFolder, "assets");
            const filePath = import_node_path73.default.join(assetsDir, fileName);
            imageFilePath = filePath;
            const writeExecutor = resourceAccessor.get(writeExecutorResource);
            void writeExecutor.execute(ctx, new WriteArgs({
              path: filePath,
              fileBytes: new Uint8Array(imgData),
              returnFileContentAfterWrite: false
            })).then(() => {}).catch(() => {});
          }
        } catch (_error) {}
      }
    }
    return {
      selectedImage: processedSelectedImage,
      imgData,
      mimeType: resolvedMimeType,
      imageFilePath
    };
  }));
  const videoProcessingPromise = Promise.all(selectedContext.selectedVideos.map(async (selectedVideo, i) => {
    const readableVideoPath = selectedVideo.path.trim();
    const pathOnlyVideo = !selectedVideo.dataOrBlobId?.case ? await resolveTrustedPathOnlyAttachmentPath({
      ctx,
      readablePath: readableVideoPath,
      requestContext,
      attachmentKind: "video",
      treatNonAbsoluteAsPathOnly: true
    }) : {
      hasPathOnlyPayload: false,
      trustedPath: void 0
    };
    const displayFilename = selectedVideo.filename;
    const mimeType = selectedVideo.mimeType;
    const fps = selectedVideo.fps;
    if (pathOnlyVideo.hasPathOnlyPayload) {
      if (pathOnlyVideo.trustedPath === void 0) {
        return {
          processedSelectedVideo: void 0,
          videoData: void 0,
          mimeType,
          fps,
          filename: displayFilename,
          localFilePath: void 0
        };
      }
      const trustedPathOnlyVideoPath = pathOnlyVideo.trustedPath;
      if (!mimeType || !mimeType.startsWith("video/")) {
        throw new Error(`Video attachments require a video/* mime type, got ${mimeType}`);
      }
      return {
        processedSelectedVideo: new SelectedVideo({
          ...selectedVideo,
          path: trustedPathOnlyVideoPath
        }),
        videoData: void 0,
        mimeType,
        fps,
        localFilePath: trustedPathOnlyVideoPath,
        filename: displayFilename || import_node_path73.default.basename(trustedPathOnlyVideoPath)
      };
    }
    const materializeToFilesystem = selectedVideo.materializeToFilesystem === true;
    if (!materializeToFilesystem && !isGeminiModelId(_modelId)) {
      throw new Error("Video attachments are only supported for Gemini models");
    }
    if (fps !== void 0 && (!Number.isFinite(fps) || fps < .25 || fps > 20)) {
      throw new Error(`Video fps must be between 0.25 and 20, got ${fps}`);
    }
    if (!mimeType || !mimeType.startsWith("video/")) {
      throw new Error(`Video attachments require a video/* mime type, got ${mimeType}`);
    }
    let videoBlobId;
    let videoData;
    let processedSelectedVideo;
    const useSignedUrl = !materializeToFilesystem && isSignedUrlStorageAllowed(privacyMode) && config2.attachedMediaUrlProvider !== void 0;
    const maxVideoBytes = useSignedUrl ? getSignedUrlVideoMaxBytes(config2) : getInlineVideoMaxBytes(config2);
    if (selectedVideo.dataOrBlobId?.case === "signedUrl") {
      if (!useSignedUrl) {
        throw new Error("Attached media signed URLs are not available in this privacy mode");
      }
      const incomingSignedUrl = selectedVideo.dataOrBlobId.value;
      const renewed = await config2.attachedMediaUrlProvider.getSignedUrlForAttachedMedia(ctx, {
        conversationId: incomingSignedUrl.conversationId,
        key: incomingSignedUrl.key,
        mimeType
      });
      const signedUrl = new SelectedVideo_SignedUrl({
        url: renewed.getUrl,
        key: renewed.key,
        expiresAtUnixMs: renewed.expiresAtUnixMs,
        refreshAfterUnixMs: renewed.refreshAfterUnixMs,
        conversationId: incomingSignedUrl.conversationId
      });
      processedSelectedVideo = new SelectedVideo({
        ...selectedVideo,
        dataOrBlobId: {
          case: "signedUrl",
          value: signedUrl
        }
      });
      return {
        processedSelectedVideo,
        videoData: void 0,
        videoUrl: signedUrl.url,
        mimeType,
        fps,
        filename: displayFilename
      };
    } else if (selectedVideo.dataOrBlobId?.case === "data") {
      videoData = selectedVideo.dataOrBlobId.value;
      if (videoData.length > maxVideoBytes) {
        throw new Error(`Video exceeds maximum size of ${maxVideoBytes} bytes (${Math.round(maxVideoBytes / 1024 / 1024)}MB)`);
      }
      if (!useSignedUrl) {
        videoBlobId = await getBlobId(videoData);
        await blobStore.setBlob(ctx, videoBlobId, videoData);
        processedSelectedVideo = new SelectedVideo({
          ...selectedVideo,
          dataOrBlobId: {
            case: "blobId",
            value: new Uint8Array(videoBlobId)
          }
        });
      }
    } else if (selectedVideo.dataOrBlobId?.case === "blobId") {
      videoBlobId = selectedVideo.dataOrBlobId.value;
      videoData = await blobStore.getBlob(ctx, videoBlobId);
      if (!videoData) {
        throw new Error("Video not found in blob store");
      }
      if (videoData.length > maxVideoBytes) {
        throw new Error(`Video exceeds maximum size of ${maxVideoBytes} bytes (${Math.round(maxVideoBytes / 1024 / 1024)}MB)`);
      }
      processedSelectedVideo = selectedVideo;
    } else if (selectedVideo.dataOrBlobId?.case === "blobIdWithData") {
      const blobIdWithData = selectedVideo.dataOrBlobId.value;
      videoBlobId = blobIdWithData.blobId;
      videoData = blobIdWithData.data;
      if (videoData.length > maxVideoBytes) {
        throw new Error(`Video exceeds maximum size of ${maxVideoBytes} bytes (${Math.round(maxVideoBytes / 1024 / 1024)}MB)`);
      }
      if (!useSignedUrl) {
        await blobStore.setBlobLocallyOnly(ctx, videoBlobId, videoData);
        processedSelectedVideo = new SelectedVideo({
          ...selectedVideo,
          dataOrBlobId: {
            case: "blobId",
            value: new Uint8Array(videoBlobId)
          }
        });
      }
    } else {
      throw new Error("Video attachment has no data");
    }
    let videoFilePath;
    const filename = selectedVideo.filename || (selectedVideo.path.length > 0 ? import_node_path73.default.basename(selectedVideo.path) : `video-${Date.now()}-${i}`);
    if (materializeToFilesystem && videoData) {
      const videoRootPath = requestContext?.env?.projectFolder ?? requestContext?.env?.workspacePaths?.[0];
      if (resourceAccessor && videoRootPath !== void 0) {
        try {
          const safeFilename = appendRandomUploadSuffix(filename, `video-${Date.now()}-${i}`);
          const uploadsDir = import_node_path73.default.join(videoRootPath, "uploads");
          const filePath = import_node_path73.default.join(uploadsDir, safeFilename);
          const writeExecutor = resourceAccessor.get(writeExecutorResource);
          await writeExecutor.execute(ctx, new WriteArgs({
            path: filePath,
            fileBytes: new Uint8Array(videoData),
            returnFileContentAfterWrite: false
          }));
          videoFilePath = filePath;
          processedSelectedVideo = new SelectedVideo({
            ...(processedSelectedVideo ?? selectedVideo),
            path: filePath
          });
        } catch (error3) {
          logger62.warn(ctx, "Failed to write video to filesystem", {
            errorType: getSafeErrorType(error3)
          });
          processedSelectedVideo = void 0;
        }
      }
    }
    if (materializeToFilesystem && videoFilePath === void 0) {
      processedSelectedVideo = void 0;
    } else if (useSignedUrl && videoData !== void 0) {
      const conversationId = config2.conversationId ?? "";
      const signedUrls = await config2.attachedMediaUrlProvider.getSignedUrlForAttachedMedia(ctx, {
        conversationId,
        mimeType,
        contentLengthBytes: videoData.length
      });
      await uploadAttachedMediaToSignedUrl({
        putUrl: signedUrls.putUrl,
        data: new Uint8Array(videoData),
        mimeType,
        signal: ctx.signal
      });
      processedSelectedVideo = new SelectedVideo({
        ...selectedVideo,
        dataOrBlobId: {
          case: "signedUrl",
          value: new SelectedVideo_SignedUrl({
            url: signedUrls.getUrl,
            key: signedUrls.key,
            expiresAtUnixMs: signedUrls.expiresAtUnixMs,
            refreshAfterUnixMs: signedUrls.refreshAfterUnixMs,
            conversationId
          })
        }
      });
      return {
        processedSelectedVideo,
        videoData: void 0,
        videoUrl: signedUrls.getUrl,
        mimeType,
        fps,
        filename: displayFilename
      };
    }
    return {
      processedSelectedVideo,
      videoData: materializeToFilesystem ? void 0 : videoData,
      mimeType,
      fps,
      filename,
      localFilePath: videoFilePath
    };
  }));
  const documentProcessingPromise = Promise.all(selectedContext.selectedDocuments.map(async (selectedDoc, i) => {
    const selectedDocPath = selectedDoc.path.trim();
    const trimmedFilename = selectedDoc.filename.trim();
    const readablePath = selectedDocPath || (import_node_path73.default.isAbsolute(trimmedFilename) ? trimmedFilename : "");
    const displayFilename = trimmedFilename && !import_node_path73.default.isAbsolute(trimmedFilename) ? trimmedFilename : import_node_path73.default.basename(readablePath);
    const hydratedDocument = await hydrateSelectedAttachmentData({
      ctx,
      blobStore,
      attachment: selectedDoc,
      dataOrBlobId: selectedDoc.dataOrBlobId,
      missingBlobError: "Document not found in blob store",
      sizeErrorLabel: "Document",
      withBlobId: blobId => new SelectedDocument({
        ...selectedDoc,
        dataOrBlobId: {
          case: "blobId",
          value: blobId
        }
      })
    });
    const docData = hydratedDocument.data;
    let processedSelectedDocument = hydratedDocument.processedAttachment;
    const pathOnlyDocument = !selectedDoc.dataOrBlobId?.case ? await resolveTrustedPathOnlyAttachmentPath({
      ctx,
      readablePath,
      requestContext,
      attachmentKind: "document",
      treatNonAbsoluteAsPathOnly: false
    }) : {
      hasPathOnlyPayload: false,
      trustedPath: void 0
    };
    if (pathOnlyDocument.trustedPath !== void 0) {
      processedSelectedDocument = new SelectedDocument({
        ...selectedDoc,
        path: pathOnlyDocument.trustedPath
      });
    }
    let documentFilePath;
    const filename = displayFilename || `document-${Date.now()}-${i}`;
    if (docData) {
      const projectFolder = requestContext?.env?.projectFolder;
      const workspaceRootPath = requestContext?.env?.workspacePaths?.[0];
      const documentRootPath = projectFolder ?? workspaceRootPath;
      if (resourceAccessor && documentRootPath !== void 0) {
        try {
          const safeFilename = appendRandomUploadSuffix(filename, `document-${Date.now()}-${i}`);
          const uploadsDir = import_node_path73.default.join(documentRootPath, "uploads");
          const filePath = import_node_path73.default.join(uploadsDir, safeFilename);
          const writeExecutor = resourceAccessor.get(writeExecutorResource);
          await writeExecutor.execute(ctx, new WriteArgs({
            path: filePath,
            fileBytes: new Uint8Array(docData),
            returnFileContentAfterWrite: false
          }));
          documentFilePath = filePath;
          processedSelectedDocument = new SelectedDocument({
            ...(processedSelectedDocument ?? selectedDoc),
            path: filePath
          });
        } catch (error3) {
          logger62.warn(ctx, "Failed to write document to filesystem", {
            errorType: getSafeErrorType(error3)
          });
          processedSelectedDocument = void 0;
        }
      }
    } else if (!docData && processedSelectedDocument && pathOnlyDocument.trustedPath !== void 0) {
      documentFilePath = pathOnlyDocument.trustedPath;
    }
    if (docData && documentFilePath === void 0) {
      processedSelectedDocument = void 0;
    }
    return {
      selectedDocument: processedSelectedDocument,
      docData,
      mimeType: selectedDoc.mimeType,
      filename,
      documentFilePath
    };
  }));
  const [imageProcessingResults, videoProcessingResults, documentProcessingResults] = await Promise.all([imageProcessingPromise, videoProcessingPromise, documentProcessingPromise]);
  blobHydrationDuration.histogram(ctx, performance.now() - blobHydrationStart, {
    hasImages: hasImages ? "true" : "false",
    hasVideos: hasVideos ? "true" : "false",
    hasDocs: hasDocs ? "true" : "false"
  });
  const allDocumentInfos = [];
  const allVideoInfos = [];
  for (const result of imageProcessingResults) {
    if (result.selectedImage) {
      selectedImages.push(result.selectedImage);
    }
    if (result.imageFilePath) {
      imageFilePaths.push(result.imageFilePath);
    }
    if (result.imgData && result.imgData.byteLength > 0) {
      userContent.push({
        type: "image",
        image: new Uint8Array(result.imgData),
        mimeType: result.mimeType
      });
    } else if (result.imgData) {
      logger62.warn(ctx, "Skipping empty image attachment data", {
        mimeType: result.mimeType
      });
    }
  }
  for (const result of videoProcessingResults) {
    if (result.processedSelectedVideo) {
      selectedVideos.push(result.processedSelectedVideo);
    }
    if (result.localFilePath) {
      videoFilePaths.push(result.localFilePath);
      allVideoInfos.push({
        path: result.localFilePath
      });
    }
    if ("videoUrl" in result && result.videoUrl) {
      userContent.push({
        type: "image",
        image: new URL(result.videoUrl),
        mimeType: result.mimeType,
        providerOptions: {
          cursor: {
            mimeType: result.mimeType,
            ...(result.fps !== void 0 ? {
              videoFps: result.fps
            } : {})
          }
        }
      });
    } else if (result.videoData && result.videoData.byteLength > 0) {
      const base64Data = Buffer.from(result.videoData).toString("base64");
      const dataUrl = `data:${result.mimeType};base64,${base64Data}`;
      userContent.push({
        type: "image",
        image: dataUrl,
        mimeType: result.mimeType,
        providerOptions: result.fps !== void 0 ? {
          cursor: {
            videoFps: result.fps
          }
        } : void 0
      });
    }
  }
  const getUploadsRootPath = () => {
    const projectFolder = requestContext?.env?.projectFolder;
    const workspaceRootPath = requestContext?.env?.workspacePaths?.[0];
    return projectFolder ?? workspaceRootPath;
  };
  const writeToUploadsDir = async (fileBytes, safeFilename) => {
    const documentRootPath = getUploadsRootPath();
    if (!resourceAccessor || documentRootPath === void 0) {
      return void 0;
    }
    const uploadsDir = import_node_path73.default.join(documentRootPath, "uploads");
    const filePath = import_node_path73.default.join(uploadsDir, safeFilename);
    const writeExecutor = resourceAccessor.get(writeExecutorResource);
    await writeExecutor.execute(ctx, new WriteArgs({
      path: filePath,
      fileBytes: new Uint8Array(fileBytes),
      returnFileContentAfterWrite: false
    }));
    return {
      path: filePath
    };
  };
  const writeCodeSelectionToFile = async opts => {
    const {
      content,
      originalPath,
      startLine,
      endLine,
      index
    } = opts;
    try {
      const originalBasename = import_node_path73.default.basename(originalPath) || "selection";
      const originalExt = import_node_path73.default.extname(originalBasename);
      const stem = originalExt.length > 0 ? originalBasename.slice(0, -originalExt.length) : originalBasename;
      const safeStem = sanitizeFilename(stem) || "selection";
      const safeExt = originalExt.length > 0 ? sanitizeFilename(originalExt.replace(/^\./, "")) || "txt" : "txt";
      const safeFilename = `${safeStem}-L${startLine}-L${endLine}-${index}.${safeExt}`;
      const fileBytes = new TextEncoder().encode(content);
      return await writeToUploadsDir(fileBytes, safeFilename);
    } catch (error3) {
      logger62.warn(ctx, "Failed to write long code selection to file", {
        originalPath,
        startLine,
        endLine,
        error: error3 instanceof Error ? error3.message : String(error3)
      });
      return void 0;
    }
  };
  for (const result of documentProcessingResults) {
    if (result.selectedDocument) {
      selectedDocuments.push(result.selectedDocument);
    }
    if (result.documentFilePath) {
      documentFilePaths.push(result.documentFilePath);
      allDocumentInfos.push({
        path: result.documentFilePath
      });
    }
  }
  const attachedFilesContent = [];
  for (let i = 0; i < selectedContext.codeSelections.length; i++) {
    const codeSelection = selectedContext.codeSelections[i];
    const startLine = codeSelection.range?.start?.line ?? 1;
    const endLine = codeSelection.range?.end?.line ?? startLine;
    const isJupyterNotebook3 = codeSelection.path.endsWith(".ipynb");
    if (config2.enableLongCodeSelectionSpillToFile && codeSelection.content.length > CODE_SELECTION_INLINE_LIMIT) {
      const spilled = await writeCodeSelectionToFile({
        content: codeSelection.content,
        originalPath: codeSelection.path,
        startLine,
        endLine,
        index: i
      });
      if (spilled !== void 0) {
        allDocumentInfos.push(spilled);
        attachedFilesContent.push({
          type: "text",
          text: `<code_selection lines="${startLine}-${endLine}" source="${codeSelection.path}" file="${spilled.path}">
The selection from \`${codeSelection.path}\` (lines ${startLine}-${endLine}) was too large to inline. Its full contents have been saved to \`${spilled.path}\`; read that file when you need the selection.
</code_selection>`
        });
        continue;
      }
    }
    const formattedContent = formatCodeBlock({
      content: codeSelection.content,
      filePath: codeSelection.path,
      startLineNumber: startLine,
      totalLineNumbersInFile: void 0,
      formattingOptions: {
        ...config2.formattingOptions,
        enableLineNumbers: config2.formattingOptions.enableLineNumbers !== false && !isJupyterNotebook3
      },
      tag: "code_selection",
      extraAttributes: {
        lines: `${startLine}-${endLine}`
      }
    }, {
      addAmountOfOmittedLines: false
    });
    attachedFilesContent.push({
      type: "text",
      text: formattedContent
    });
  }
  for (const terminal of selectedContext.terminals) {
    const extraAttributes = {};
    if (terminal.title) {
      extraAttributes.title = terminal.title;
    }
    if (terminal.path) {
      extraAttributes.path = terminal.path;
    }
    const formattedContent = formatCodeBlock({
      content: terminal.content,
      filePath: "",
      startLineNumber: 1,
      formattingOptions: {
        ...config2.formattingOptions,
        enableLineNumbers: false
      },
      tag: "terminal_output",
      extraAttributes: Object.keys(extraAttributes).length > 0 ? extraAttributes : void 0
    }, {
      addAmountOfOmittedLines: false
    });
    const truncatedContent = truncateOutput(formattedContent, SHELL_CHAR_HARD_LIMIT, true);
    attachedFilesContent.push({
      type: "text",
      text: truncatedContent.output
    });
  }