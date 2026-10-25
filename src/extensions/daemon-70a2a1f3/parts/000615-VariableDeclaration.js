var init_render2 = __esm({
  "../prompt-jsx/dist/render.js"() {
    "use strict";

    init_components();
    RenderContext = class {
      constructor(options2) {
        this.metadata = {};
        this.components = {
          ...builtinComponents,
          ...options2.components
        };
      }
      renderToMessages(node) {
        if (node == null || typeof node === "boolean") {
          return [];
        }
        if (typeof node === "string" || typeof node === "number") {
          return [{
            role: "user",
            content: String(node)
          }];
        }
        if (Array.isArray(node)) {
          return node.flatMap(child => this.renderToMessages(child));
        }
        const element = node;
        return this.renderElement(element);
      }
      renderElement(element) {
        if (typeof element.type === "function") {
          const result = element.type(element.props);
          return this.renderToMessages(result);
        }
        if (typeof element.type === "string") {
          return this.renderIntrinsicElement(element.type, element.props);
        }
        throw new Error(`Unknown element type: ${element.type}`);
      }
      renderIntrinsicElement(type2, props) {
        switch (type2) {
          case "System":
            return [{
              role: "system",
              content: this.renderContent(props.children),
              ...(props.name && {
                name: props.name
              })
            }];
          case "User":
            return [{
              role: "user",
              content: this.renderContent(props.children),
              ...(props.name && {
                name: props.name
              })
            }];
          case "Assistant":
            return [{
              role: "assistant",
              content: this.renderContent(props.children),
              ...(props.name && {
                name: props.name
              })
            }];
          case "Tool":
            return [{
              role: "tool",
              content: this.renderContent(props.children),
              toolCallId: props.tool_call_id,
              ...(props.name && {
                name: props.name
              })
            }];
          case "Fragment":
            return this.renderToMessages(props.children);
          case "p":
          case "section":
          case "ul":
          case "ol":
          case "li":
          case "h1":
          case "h2":
          case "h3":
          case "h4":
          case "h5":
          case "h6":
          case "x":
          case "pre":
            return [];
          case "br":
            return [];
          default:
            if (this.components[type2]) {
              const result = this.components[type2](props);
              return this.renderToMessages(result);
            }
            throw new Error(`Unknown component type: ${type2}`);
        }
      }
      renderContent(children) {
        if (children == null || typeof children === "boolean") {
          return "";
        }
        if (typeof children === "string" || typeof children === "number") {
          return String(children);
        }
        if (Array.isArray(children)) {
          return this.renderParagraphAwareContent(children);
        }
        return this.renderContentNode(children);
      }
      renderContentNode(node) {
        if (node == null || typeof node === "boolean") {
          return "";
        }
        if (typeof node === "string" || typeof node === "number") {
          return String(node);
        }
        if (Array.isArray(node)) {
          const flattened = [];
          for (const item of node) {
            if (Array.isArray(item)) {
              flattened.push(...item);
            } else {
              flattened.push(item);
            }
          }
          return this.renderParagraphAwareContent(flattened);
        }
        const element = node;
        if (typeof element.type === "function") {
          const renderedNode = element.type(element.props);
          return this.renderContent(renderedNode);
        }
        if (element.type === "p") {
          const paragraphContent = this.renderContent(element.props.children);
          return paragraphContent;
        }
        if (element.type === "Fragment") {
          return this.renderContent(element.props.children);
        }
        if (element.type === "h1" || element.type === "h2" || element.type === "h3" || element.type === "h4" || element.type === "h5" || element.type === "h6") {
          const headingContent = this.renderContent(element.props.children);
          return this.formatHeading(element.type, headingContent);
        }
        if (element.type === "x") {
          return this.renderXElement(element.props);
        }
        if (element.type === "section") {
          return this.renderSection(element.props);
        }
        if (element.type === "br") {
          return "\n";
        }
        if (element.type === "pre") {
          return this.renderPreContent(element.props.children);
        }
        if (element.type === "ul") {
          return this.renderUnorderedList(element.props.children);
        }
        if (element.type === "ol") {
          return this.renderOrderedList(element.props.children);
        }
        if (element.type === "li") {
          const itemContent = this.renderContent(element.props.children);
          return `- ${itemContent}`;
        }
        const messages = this.renderToMessages(element);
        return messages.map(msg => msg.content).join("\n");
      }
      renderParagraphAwareContent(nodes) {
        const flattenedNodes = this.flattenNodes(nodes);
        const paragraphs = [];
        let currentParagraph = [];
        const flushCurrentParagraph = () => {
          if (currentParagraph.length > 0) {
            const content = currentParagraph.join("");
            if (content.trim()) {
              paragraphs.push({
                content: this.normalizeWhitespace(content),
                isSection: false
              });
            } else if (content.includes("\n")) {
              paragraphs.push({
                content,
                isSection: false
              });
            }
            currentParagraph = [];
          }
        };
        for (const node of flattenedNodes) {
          if (node && typeof node === "object" && !Array.isArray(node) && "type" in node) {
            const element = node;
            if (typeof element.type === "function") {
              const resolvedNode = element.type(element.props);
              if (this.isBlockElement(resolvedNode)) {
                flushCurrentParagraph();
                const content = this.renderContentNode(resolvedNode);
                if (content.trim()) {
                  const isSection = this.isSectionElement(resolvedNode);
                  paragraphs.push({
                    content: content.trim(),
                    isSection
                  });
                }
              } else {
                const resolvedNodes = this.flattenNodes(Array.isArray(resolvedNode) ? resolvedNode : [resolvedNode]);
                for (const resolvedChild of resolvedNodes) {
                  const rendered = this.renderContentNode(resolvedChild);
                  if (rendered) {
                    currentParagraph.push(rendered);
                  }
                }
              }
            } else if (element.type === "p" || element.type === "section" || element.type === "ul" || element.type === "ol" || element.type === "h1" || element.type === "h2" || element.type === "h3" || element.type === "h4" || element.type === "h5" || element.type === "h6" || element.type === "x" || element.type === "pre") {
              flushCurrentParagraph();
              const content = this.renderContentNode(element);
              const isPre = element.type === "pre";
              const finalContent = isPre ? content : content.trim();
              if (finalContent || isPre) {
                const isSection = element.type === "section";
                paragraphs.push({
                  content: finalContent,
                  isSection
                });
              }
            } else {
              const rendered = this.renderContentNode(node);
              if (rendered !== null && rendered !== void 0) {
                currentParagraph.push(rendered);
              }
            }
          } else {
            const rendered = this.renderContentNode(node);
            if (rendered) {
              currentParagraph.push(rendered);
            }
          }
        }
        flushCurrentParagraph();
        if (paragraphs.length === 0) {
          return "";
        }
        let result = paragraphs[0].content;
        for (let i = 1; i < paragraphs.length; i++) {
          const prev = paragraphs[i - 1];
          const curr = paragraphs[i];
          const currIsOnlyNewlines = !curr.content.trim();
          const prevHasContentAndEndsWithNewline = prev.content.trim() && prev.content.endsWith("\n");
          if (currIsOnlyNewlines) {
            result += curr.content;
          } else if (prevHasContentAndEndsWithNewline) {
            result += curr.content;
          } else {
            result += `

${curr.content}`;
          }
        }
        return result.replace(/^\n+/, "").replace(/\n+$/, "");
      }
      flattenNodes(nodes) {
        const result = [];
        for (const node of nodes) {
          if (node == null || typeof node === "boolean") {
            continue;
          }
          if (Array.isArray(node)) {
            result.push(...this.flattenNodes(node));
          } else if (typeof node === "object" && "type" in node) {
            const element = node;
            if (element.type === "Fragment") {
              const children = element.props.children;
              if (children != null) {
                const childArray = Array.isArray(children) ? children : [children];
                result.push(...this.flattenNodes(childArray));
              }
            } else if (typeof element.type === "function") {
              const resolvedNode = element.type(element.props);
              if (resolvedNode != null) {
                const resolvedArray = Array.isArray(resolvedNode) ? resolvedNode : [resolvedNode];
                result.push(...this.flattenNodes(resolvedArray));
              }
            } else {
              result.push(node);
            }
          } else {
            result.push(node);
          }
        }
        return result;
      }
      formatHeading(type2, content) {
        if (!content.trim()) {
          return "";
        }
        const headingLevel = parseInt(type2.slice(1), 10);
        const prefix = "#".repeat(headingLevel);
        return `${prefix} ${content.trim()}`;
      }
      renderXElement(props) {
        const {
          children,
          key: _key,
          tag,
          ...attributes
        } = props;
        const tagName = tag || "x";
        const content = this.renderContent(children);
        const attributeString = Object.keys(attributes).filter(attr => attributes[attr] != null).map(attr => {
          const value = attributes[attr];
          if (typeof value === "boolean") {
            return value ? attr : "";
          }
          return `${attr}="${String(value).replace(/"/g, "&quot;")}"`;
        }).filter(attr => attr).join(" ");
        const attributePrefix = attributeString ? ` ${attributeString}` : "";
        if (!content.trim()) {
          return `<${tagName}${attributePrefix} />`;
        } else {
          return `<${tagName}${attributePrefix}>${content}</${tagName}>`;
        }
      }
      renderSection(props) {
        const {
          children,
          key: _key,
          title,
          ...attributes
        } = props;
        const tagName = String(title).toLowerCase().replace(/\s+/g, "-");
        const content = this.renderContent(children);
        const attributeString = Object.keys(attributes).filter(attr => attributes[attr] != null).map(attr => {
          const value = attributes[attr];
          if (typeof value === "boolean") {
            return value ? attr : "";
          }
          return `${attr}="${String(value).replace(/"/g, "&quot;")}"`;
        }).filter(attr => attr).join(" ");
        const attributePrefix = attributeString ? ` ${attributeString}` : "";
        if (!content.trim()) {
          return `<${tagName}${attributePrefix} />`;
        } else {
          return `<${tagName}${attributePrefix}>
${content}
</${tagName}>`;
        }
      }
      renderOrderedList(children, indent = 0, baseIndentWidth = 0) {
        if (children == null) {
          return "";
        }
        const items = [];
        let itemNumber = 1;
        const indentStr = " ".repeat(baseIndentWidth);
        const markerWidth = 3;
        const flattenedChildren = this.flattenListChildren(Array.isArray(children) ? children : [children]);
        for (const child of flattenedChildren) {
          if (child && typeof child === "object" && !Array.isArray(child) && "type" in child) {
            const element = child;
            if (element.type === "li") {
              const {
                textContent,
                nestedLists
              } = this.extractListItemContent(element.props.children, indent + 1, baseIndentWidth + markerWidth);
              if (textContent.trim() || nestedLists.length > 0) {
                if (textContent.trim()) {
                  items.push(`${indentStr}${itemNumber}. ${textContent.trim()}`);
                  items.push(...nestedLists);
                } else if (nestedLists.length > 0) {
                  const combinedNested = nestedLists.join("\n");
                  const firstNewline = combinedNested.indexOf("\n");
                  const totalIndent = baseIndentWidth + markerWidth;
                  if (firstNewline === -1) {
                    items.push(`${indentStr}${itemNumber}. ${combinedNested.trimStart()}`);
                  } else {
                    const firstLine = combinedNested.substring(0, firstNewline);
                    const rest = combinedNested.substring(firstNewline + 1);
                    items.push(`${indentStr}${itemNumber}. ${firstLine.trimStart()}`);
                    const reindented = rest.split("\n").map(line => {
                      const trimmed = line.trimStart();
                      return " ".repeat(totalIndent) + trimmed;
                    }).join("\n");
                    items.push(reindented);
                  }
                }
                itemNumber++;
              }
            } else {
              const rendered = this.renderContentNode(child);
              if (rendered.trim()) {
                items.push(indentStr + rendered.trim());
              }
            }
          } else {
            const rendered = this.renderContentNode(child);
            if (rendered.trim()) {
              items.push(indentStr + rendered.trim());
            }
          }
        }
        return items.join("\n");
      }
      renderUnorderedList(children, indent = 0, baseIndentWidth = 0) {
        if (children == null) {
          return "";
        }
        const items = [];
        const indentStr = " ".repeat(baseIndentWidth);
        const markerWidth = 2;
        const flattenedChildren = this.flattenListChildren(Array.isArray(children) ? children : [children]);
        for (const child of flattenedChildren) {
          if (child && typeof child === "object" && !Array.isArray(child) && "type" in child) {
            const element = child;
            if (element.type === "li") {
              const {
                textContent,
                nestedLists
              } = this.extractListItemContent(element.props.children, indent + 1, baseIndentWidth + markerWidth);
              if (textContent.trim() || nestedLists.length > 0) {
                if (textContent.trim()) {
                  items.push(`${indentStr}- ${textContent.trim()}`);
                }
                items.push(...nestedLists);
              }
            } else {
              const rendered = this.renderContentNode(child);
              if (rendered.trim()) {
                items.push(indentStr + rendered.trim());
              }
            }
          } else {
            const rendered = this.renderContentNode(child);
            if (rendered.trim()) {
              items.push(indentStr + rendered.trim());
            }
          }
        }
        return items.join("\n");
      }
      flattenListChildren(children) {
        const flattened = [];
        for (const child of children) {
          if (Array.isArray(child)) {
            flattened.push(...this.flattenListChildren(child));
          } else {
            flattened.push(child);
          }
        }
        return flattened;
      }
      extractListItemContent(children, nestedIndent, baseIndentWidth = 0) {
        if (children == null) {
          return {
            textContent: "",
            nestedLists: []
          };
        }
        const textParts = [];
        const nestedLists = [];
        const childArray = Array.isArray(children) ? children : [children];
        const flattenedChildren = this.flattenListChildren(childArray);
        for (const child of flattenedChildren) {
          if (child && typeof child === "object" && !Array.isArray(child) && "type" in child) {
            let element = child;
            if (typeof element.type === "function") {
              const resolvedNode = element.type(element.props);
              if (resolvedNode && typeof resolvedNode === "object" && !Array.isArray(resolvedNode) && "type" in resolvedNode) {
                element = resolvedNode;
              } else {
                const rendered = this.renderContent(resolvedNode);
                if (rendered) {
                  textParts.push(rendered);
                }
                continue;
              }
            }
            if (element.type === "ul") {
              const rendered = this.renderUnorderedList(element.props.children, nestedIndent, baseIndentWidth);
              if (rendered.trim()) {
                nestedLists.push(rendered);
              }
            } else if (element.type === "ol") {
              const rendered = this.renderOrderedList(element.props.children, nestedIndent, baseIndentWidth);
              if (rendered.trim()) {
                nestedLists.push(rendered);
              }
            } else {
              const rendered = this.renderContentNode(element);
              if (rendered) {
                textParts.push(rendered);
              }
            }
          } else {
            const rendered = this.renderContentNode(child);
            if (rendered) {
              textParts.push(rendered);
            }
          }
        }
        return {
          textContent: textParts.join(""),
          nestedLists
        };
      }
      renderPreContent(children) {
        if (children == null || typeof children === "boolean") {
          return "";
        }
        if (typeof children === "string" || typeof children === "number") {
          return String(children);
        }
        if (Array.isArray(children)) {
          return children.map(child => this.renderPreContent(child)).join("");
        }
        const element = children;
        if (typeof element.type === "function") {
          const renderedNode = element.type(element.props);
          return this.renderPreContent(renderedNode);
        }
        if (element.type === "Fragment") {
          return this.renderPreContent(element.props.children);
        }
        if (element.type === "br") {
          return "\n";
        }
        return this.renderPreContent(element.props.children);
      }
      isBlockElement(node) {
        if (node && typeof node === "object" && !Array.isArray(node) && "type" in node) {
          const type2 = node.type;
          return type2 === "p" || type2 === "section" || type2 === "ul" || type2 === "ol" || type2 === "h1" || type2 === "h2" || type2 === "h3" || type2 === "h4" || type2 === "h5" || type2 === "h6" || type2 === "x" || type2 === "pre";
        }
        return false;
      }
      isSectionElement(node) {
        return node !== null && typeof node === "object" && !Array.isArray(node) && "type" in node && node.type === "section";
      }
      normalizeWhitespace(text4) {
        const trailingNewlineMatch = text4.match(/\n+$/);
        const trailingNewlines = trailingNewlineMatch ? trailingNewlineMatch[0] : "";
        const normalized = text4.replace(/ +/g, " ").trim();
        return normalized + trailingNewlines;
      }
    };
  }
});
var init_types6 = __esm({
  "../prompt-jsx/dist/types.js"() {
    "use strict";
  }
});
var init_dist22 = __esm({
  "../prompt-jsx/dist/index.js"() {
    "use strict";

    init_components();
    init_components();
    init_jsx_runtime();
    init_jsx_runtime();
    init_render2();
    init_render2();
    init_types6();
  }
});
var init_dist23 = __esm({
  "../redacted-protos/dist/index.js"() {
    "use strict";

    init_redacted_index();
    init_type_guards();
  }
});
function extractCursorProviderOptions(message) {
  const providerOptions = message.providerOptions;
  return providerOptions?.cursor;
}
function getUserMessageTextContent(message) {
  if (message.role !== "user") {
    return void 0;
  }
  const content = message.content;
  if (typeof content === "string") {
    return content;
  }
  if (!Array.isArray(content)) {
    return void 0;
  }
  return content.filter(part => part !== null && typeof part === "object" && "type" in part && part.type === "text" && "text" in part && typeof part.text === "string").map(part => part.text).join("");
}
function isNotificationOnlyUserMessage(message) {
  const text4 = getUserMessageTextContent(message);
  if (text4 === void 0 || text4.length === 0) {
    return false;
  }
  const stack = [];
  for (const match2 of text4.matchAll(XML_TAG_REGEX)) {
    const [, closingSlash, closingTagName, openingTagName, selfClosingSlash] = match2;
    if (closingSlash !== void 0 && closingTagName !== void 0) {
      if (stack[stack.length - 1] === closingTagName) {
        stack.pop();
      }
      continue;
    }
    if (openingTagName === void 0) {
      continue;
    }
    if (stack.length === 0 && NOTIFICATION_TAG_NAMES.includes(openingTagName)) {
      return true;
    }
    if (selfClosingSlash === void 0) {
      stack.push(openingTagName);
    }
  }
  return false;
}
function requestBearingNotificationText(message) {
  const text4 = getUserMessageTextContent(message);
  if (text4 === void 0 || text4.length === 0) {
    return void 0;
  }
  let found;
  let openIndex;
  const stack = [];
  for (const match2 of text4.matchAll(XML_TAG_REGEX)) {
    const [tag, closingSlash, closingTagName, openingTagName, selfClosingSlash] = match2;
    const index = match2.index ?? 0;
    if (closingSlash !== void 0 && closingTagName !== void 0) {
      if (stack[stack.length - 1] === closingTagName) {
        stack.pop();
        if (stack.length === 0 && openIndex !== void 0) {
          found = text4.slice(openIndex, index + tag.length);
          openIndex = void 0;
        }
      }
      continue;
    }
    if (openingTagName === void 0) {
      continue;
    }
    const isRequestBearing = stack.length === 0 && openingTagName === SYSTEM_NOTIFICATION_TAG && REQUEST_BEARING_NOTIFICATION_SOURCES.has(SOURCE_ATTRIBUTE_REGEX.exec(tag)?.[1] ?? "");
    if (selfClosingSlash !== void 0) {
      found = isRequestBearing ? tag : found;
      continue;
    }
    if (isRequestBearing) {
      openIndex = index;
    }
    stack.push(openingTagName);
  }
  return openIndex !== void 0 ? text4.slice(openIndex) : found;
}
function isRequestBearingNotificationMessage(message) {
  return requestBearingNotificationText(message) !== void 0;
}
function isSyntheticUserMessage(message) {
  const cursor = extractCursorProviderOptions(message);
  return cursor?.isSummary === true || isNotificationOnlyUserMessage(message);
}
var NOTIFICATION_TAG_NAMES, XML_TAG_REGEX, AGENT_MESSAGE_NOTIFICATION_SOURCE, REQUEST_BEARING_NOTIFICATION_SOURCES, SOURCE_ATTRIBUTE_REGEX;
var init_synthetic_user_message = __esm({
  "../agent/dist/actions/user-message-action/synthetic-user-message.js"() {
    "use strict";

    init_dist2();
    NOTIFICATION_TAG_NAMES = ["system_notification", "agent_notification", "task_notification", "side_chat_boundary"];
    XML_TAG_REGEX = /<(?:(\/)\s*([A-Za-z_][\w:.-]*)\s*>|([A-Za-z_][\w:.-]*)(?:\s[^<>]*?)?(\/)?>)/g;
    AGENT_MESSAGE_NOTIFICATION_SOURCE = "agent_message";
    REQUEST_BEARING_NOTIFICATION_SOURCES = new Set(["goal", AGENT_MESSAGE_NOTIFICATION_SOURCE]);
    SOURCE_ATTRIBUTE_REGEX = /\ssource="([^"]*)"/;
  }
});
function getBrowserToolNames(mcpTools) {
  return mcpTools.filter(tool => BROWSER_MCP_PROVIDER_IDS.has(tool.providerIdentifier)).map(tool => tool.name);
}
function getBrowserMcpProviderName(browserTools) {
  if (!browserTools?.length) return void 0;
  const prefixedTool = browserTools.find(t => t.includes("-browser_"));
  if (!prefixedTool) return void 0;
  const idx = prefixedTool.indexOf("-browser_");
  return idx > 0 ? prefixedTool.substring(0, idx) : void 0;
}
var isEqual;
var init_common5 = __esm({
  "../agent/dist/common.js"() {
    "use strict";

    init_dist8();
    isEqual = (a, b2) => {
      if (a.length !== b2.length) return false;
      for (let i = 0; i < a.length; i++) {
        if (a[i] !== b2[i]) return false;
      }
      return true;
    };
  }
});
function getInlineVideoMaxBytes(config2) {
  return config2.featureFlags?.geminiVideoAttachmentInlineMaxBytes ?? DEFAULT_INLINE_VIDEO_MAX_BYTES;
}
function getSignedUrlVideoMaxBytes(config2) {
  return config2.featureFlags?.geminiVideoAttachmentSignedUrlMaxBytes ?? DEFAULT_SIGNED_URL_VIDEO_MAX_BYTES;
}
function isSignedUrlStorageAllowed(privacyMode) {
  return privacyMode === PrivacyMode.NO_TRAINING || privacyMode === PrivacyMode.USAGE_DATA_TRAINING_ALLOWED || privacyMode === PrivacyMode.USAGE_CODEBASE_TRAINING_ALLOWED;
}
function isGeminiModelId(modelId) {
  if (!modelId) {
    return false;
  }
  return modelId.toLowerCase().includes("gemini");
}
async function uploadAttachedMediaToSignedUrl(options2) {
  const body = options2.data;
  const response = await fetch(options2.putUrl, {
    method: "PUT",
    body,
    headers: {
      "Content-Type": options2.mimeType
    },
    signal: options2.signal
  });
  if (!response.ok) {
    throw new Error(`Failed to upload attached media: ${response.status} ${response.statusText}`);
  }
}
var DEFAULT_INLINE_VIDEO_MAX_BYTES, DEFAULT_SIGNED_URL_VIDEO_MAX_BYTES, GEMINI_VIDEO_SUBAGENT_MAX_BYTES;
var init_attached_media = __esm({
  "../agent/dist/attached-media.js"() {
    "use strict";

    init_privacy_mode_pb();
    DEFAULT_INLINE_VIDEO_MAX_BYTES = 15 * 1024 * 1024;
    DEFAULT_SIGNED_URL_VIDEO_MAX_BYTES = 15 * 1024 * 1024;
    GEMINI_VIDEO_SUBAGENT_MAX_BYTES = 1024 * 1024 * 1024;
  }
});
function buildGitCommitsUserContent(gitCommits) {
  if (gitCommits.length === 0) {
    return {
      type: "text",
      text: ""
    };
  }
  const formattedCommits = gitCommits.map(commit => formatSingleCommit(commit)).join("\n\n");
  const text4 = ["<git_commits>", `The following git commit${gitCommits.length > 1 ? "s have" : " has"} been manually attached:`, "", formattedCommits, "</git_commits>"].join("\n");
  return {
    type: "text",
    text: text4
  };
}
function formatSingleCommit(commit) {
  const sha = commit.sha ?? "unknown";
  const message = commit.message ?? "";
  const description3 = commit.description;
  const diff = commit.diff ?? "";
  const headerLength = `Commit: ${sha}
Message: ${message}
`.length + (description3 ? `Description:
${description3}
`.length : 0) + `
Diff:
`.length;
  const availableCharsForDiff = Math.max(0, MAX_GIT_COMMIT_CHAR_LENGTH - headerLength);
  const truncatedDiff = diff.length > availableCharsForDiff ? diff.slice(0, availableCharsForDiff - GIT_COMMIT_DIFF_TRUNCATION_NOTICE.length) + GIT_COMMIT_DIFF_TRUNCATION_NOTICE : diff;
  const parts = [`Commit: ${sha}`, `Message: ${message}`];
  if (description3?.trim()) {
    parts.push(`Description:
${description3}`);
  }
  if (truncatedDiff) {
    parts.push(`
Diff:
${truncatedDiff}`);
  }
  return parts.join("\n");
}
var GIT_COMMIT_APPROXIMATE_MAX_TOKENS_PER_COMMIT, GIT_COMMIT_CHARS_PER_TOKEN, MAX_GIT_COMMIT_CHAR_LENGTH, GIT_COMMIT_DIFF_TRUNCATION_NOTICE;
var init_git_commit_processing = __esm({
  "../agent/dist/git-commit-processing.js"() {
    "use strict";

    GIT_COMMIT_APPROXIMATE_MAX_TOKENS_PER_COMMIT = 8e3;
    GIT_COMMIT_CHARS_PER_TOKEN = 4;
    MAX_GIT_COMMIT_CHAR_LENGTH = GIT_COMMIT_APPROXIMATE_MAX_TOKENS_PER_COMMIT * GIT_COMMIT_CHARS_PER_TOKEN;
    GIT_COMMIT_DIFF_TRUNCATION_NOTICE = "\n\n[commit diff truncated due to size; run `git show <sha>` locally for the full output]";
  }
});
function formatParsedDiffWithTruncation(parsedDiff, maxCharLength, options2 = {}) {
  const {
    originalContent,
    truncationNotice: truncationNotice2 = DIFF_TRUNCATION_NOTICE,
    skipSorting = false
  } = options2;
  if (maxCharLength <= 0) {
    return DIFF_NO_BUDGET_MESSAGE;
  }
  if (parsedDiff.files.length === 0) {
    const content = originalContent ?? parsedDiff.preface;
    if (content.length <= maxCharLength) {
      return content;
    }
    return truncateWithNotice(content, maxCharLength, truncationNotice2);
  }
  const filesToProcess = skipSorting ? parsedDiff.files : [...parsedDiff.files].sort((a, b2) => a.content.length - b2.content.length);
  const allFilenames = parsedDiff.files.map(file => file.fileName);
  const includedFilenames = filesToProcess.map(file => file.fileName);
  const includedContents = filesToProcess.map(file => file.content);
  const prefaceLength = parsedDiff.preface.length;
  let totalContentLength = includedContents.reduce((sum, c) => sum + c.length, 0);
  const buildDiffString = maxCharsForSummary => {
    const summary = buildTruncatedFilenameSummary(allFilenames, includedFilenames, maxCharsForSummary);
    return parsedDiff.preface + includedContents.join("") + summary;
  };
  const computeExpectedLength = () => {
    const summary = buildTruncatedFilenameSummary(allFilenames, includedFilenames);
    return prefaceLength + totalContentLength + summary.length;
  };
  let left = 0;
  let right = includedContents.length;
  let bestCount = 0;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const testTotalContentLength = includedContents.slice(0, mid).reduce((sum, c) => sum + c.length, 0);
    const testIncludedFilenames = includedFilenames.slice(0, mid);
    const testSummary = buildTruncatedFilenameSummary(allFilenames, testIncludedFilenames);
    const testExpectedLength = prefaceLength + testTotalContentLength + testSummary.length;
    if (testExpectedLength <= maxCharLength) {
      bestCount = mid;
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  includedContents.splice(bestCount);
  includedFilenames.splice(bestCount);
  totalContentLength = includedContents.reduce((sum, c) => sum + c.length, 0);
  let diffString = buildDiffString();
  if (diffString.length > maxCharLength) {
    const summaryBudget = Math.max(0, maxCharLength - parsedDiff.preface.length);
    diffString = buildDiffString(summaryBudget);
  }
  if (diffString.length > maxCharLength) {
    const content = originalContent ?? diffString;
    return truncateWithNotice(content, maxCharLength, truncationNotice2);
  }
  return diffString;
}
function buildTruncatedFilenameSummary(allFilenames, includedFilenames, maxChars) {
  const includedSet = new Set(includedFilenames);
  const excludedFilenames = allFilenames.filter(filename => !includedSet.has(filename));
  if (excludedFilenames.length === 0) {
    return "";
  }
  const header = "\n\nThe following files were also edited, but their diff has been excluded for brevity:\n\n";
  const filenameLineLength = filename => `- ${filename}
`.length;
  const summaryLineLength = remainingCount2 => `
- ${remainingCount2} more filenames (paths not included for brevity)`.length;
  if (maxChars === void 0) {
    const fileLines2 = excludedFilenames.map(filename => `- ${filename}`).join("\n");
    return header + fileLines2;
  }
  let currentLength = header.length;
  const filesThatFit = [];
  for (const filename of excludedFilenames) {
    const lineLength = filenameLineLength(filename);
    const remainingCount2 = excludedFilenames.length - filesThatFit.length - 1;
    const needsSummary = remainingCount2 > 0;
    const summaryLength = needsSummary ? summaryLineLength(remainingCount2) : 0;
    if (currentLength + lineLength + summaryLength <= maxChars) {
      filesThatFit.push(filename);
      currentLength += lineLength;
    } else {
      break;
    }
  }
  const remainingCount = excludedFilenames.length - filesThatFit.length;
  if (filesThatFit.length === 0) {
    if (remainingCount > 0) {
      return `${header}- ${remainingCount} files (paths not included for brevity)`;
    }
    return "";
  }
  const fileLines = filesThatFit.map(filename => `- ${filename}`).join("\n");
  let result = header + fileLines;
  if (remainingCount > 0) {
    result += `
- ${remainingCount} more filenames (paths not included for brevity)`;
  }
  return result;
}
function truncateWithNotice(diffContent, maxCharLength, truncationNotice2 = DIFF_TRUNCATION_NOTICE) {
  if (maxCharLength < DIFF_NO_BUDGET_MESSAGE.length) {
    return "";
  }
  if (maxCharLength < truncationNotice2.length) {
    return DIFF_NO_BUDGET_MESSAGE;
  }
  const visibleLength = maxCharLength - truncationNotice2.length;
  if (visibleLength <= 0) {
    return DIFF_NO_BUDGET_MESSAGE;
  }
  return diffContent.slice(0, visibleLength) + truncationNotice2;
}
var DIFF_TRUNCATION_NOTICE, DIFF_NO_BUDGET_MESSAGE;
var init_diff_processing = __esm({
  "../agent/dist/diff-processing.js"() {
    "use strict";

    DIFF_TRUNCATION_NOTICE = "\n\n[diff truncated due to size]";
    DIFF_NO_BUDGET_MESSAGE = "[diff omitted due to size constraints]";
  }
});
function buildGitDiffContent(content, fullContentLengthCharCount, tagName, intro) {
  let diffContent = content ?? "";
  let wasTruncated = fullContentLengthCharCount > diffContent.length;
  if (diffContent.length > MAX_GIT_DIFF_CHAR_LENGTH) {
    wasTruncated = true;
    diffContent = formatGitDiffWithTruncation(diffContent, MAX_GIT_DIFF_CHAR_LENGTH);
  }
  const formattedDiff = wasTruncated && !diffContent.endsWith(GIT_DIFF_TRUNCATION_NOTICE) ? diffContent + GIT_DIFF_TRUNCATION_NOTICE : diffContent;
  const text4 = [`<${tagName}>`, `  ${intro}${formattedDiff}`, `  </${tagName}>`].join("\n");
  return {
    type: "text",
    text: text4
  };
}
function buildGitDiffUncommittedUserContent(gitDiff) {
  return buildGitDiffContent(gitDiff.content, gitDiff.fullContentLengthCharCount, "git_diff", GIT_DIFF_UNCOMMITTED_INTRO);
}
function buildGitDiffUserContent(gitDiff) {
  return buildGitDiffContent(gitDiff.content, gitDiff.fullContentLengthCharCount, "git_diff_from_branch_to_main", GIT_DIFF_INTRO);
}
function formatGitDiffWithTruncation(diffContent, maxCharLength) {
  if (maxCharLength <= 0) {
    return DIFF_NO_BUDGET_MESSAGE;
  }
  if (diffContent.length <= maxCharLength) {
    return diffContent;
  }
  const parsedDiff = parseGitDiffContent(diffContent);
  return formatParsedDiffWithTruncation(parsedDiff, maxCharLength, {
    originalContent: diffContent,
    truncationNotice: GIT_DIFF_TRUNCATION_NOTICE
  });
}
function parseGitDiffContent(diffContent) {
  const diffHeaderRegex = /^diff --git a\/(.+?) b\/(.+?)$/gm;
  const fileMatches = [];
  let match2 = diffHeaderRegex.exec(diffContent);
  while (match2 !== null) {
    const fileName = match2[2]?.trim() ?? match2[1]?.trim() ?? "unknown file";
    fileMatches.push({
      index: match2.index ?? 0,
      fileName
    });
    match2 = diffHeaderRegex.exec(diffContent);
  }
  if (fileMatches.length === 0) {
    return {
      preface: diffContent,
      files: []
    };
  }
  const files = [];
  const preface = diffContent.slice(0, fileMatches[0].index);
  for (let i = 0; i < fileMatches.length; i += 1) {
    const start = fileMatches[i]?.index ?? diffContent.length;
    const end = i + 1 < fileMatches.length ? fileMatches[i + 1]?.index ?? diffContent.length : diffContent.length;
    const fileContent = diffContent.slice(start, end);
    files.push({
      fileName: fileMatches[i]?.fileName ?? "unknown file",
      content: fileContent
    });
  }
  return {
    preface,
    files
  };
}