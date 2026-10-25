Qal,
  wvf,
  Cvf,
  Tvf,
  Evf,
  mWk = L({
    "cursor-markdown-plugins.js"() {
      "use strict";

      E(), jrl(), GHk(), Gal(), rWk(), lWk(), dWk(), pWk(), Qal = {
        id: "cursor-markdown-base",
        remarkPlugins: [hWk],
        htmlBlockNames: mIi,
        preprocessMarkdown: _Ok,
        sanitizeSchema: {
          attributes: {
            img: ["src", "alt", "width", "height", "loading"],
            video: ["src", "controls", "muted", "preload", "width", "height", "poster"],
            audio: ["src", "controls", "muted", "preload"],
            source: ["src", "type"],
            shell: ["shell_tool_call_id", "shellToolCallId"],
            diff: ["edit_tool_call_id", "editToolCallId"],
            textreference: ["path", "start", "end", "alt"],
            preview: ["url", "title", "description", "image"]
          },
          protocols: {
            href: ["file"]
          }
        }
      }, wvf = {
        id: "cursor-markdown-citations",
        remarkPlugins: [iWk],
        preprocessMarkdown: aWk,
        preserveMarkdownSource: t => t.includes("\u3010"),
        requiresRawHtml: !0,
        sanitizeSchema: {
          tagNames: ["cite"],
          attributes: {
            cite: ["dataCitationHref", "dataCitationIndex", "dataCitationType", "dataCitationStart", "dataCitationEnd", "data-citation-href", "data-citation-index", "data-citation-type", "data-citation-start", "data-citation-end"]
          }
        }
      }, Cvf = {
        id: "cursor-markdown-subagent-links",
        sanitizeSchema: {
          protocols: {
            href: ["subagent"]
          }
        }
      }, Tvf = {
        id: "cursor-markdown-remote-agent-file-links",
        remarkPlugins: [uWk]
      }, Evf = {
        id: "cursor-markdown-content-references",
        requiresRawHtml: !0,
        preprocessMarkdown: WHk,
        htmlBlockNames: [UVt],
        sanitizeSchema: {
          tagNames: [UVt],
          attributes: {
            [UVt]: ["kind", "src", "version"]
          }
        }
      };
    }
  }),
  Ivf