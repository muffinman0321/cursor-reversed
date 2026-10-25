N0o,
  ywh,
  Swh,
  kwh,
  wwh,
  Ib_ = W({
    "cursor-markdown-plugins.js"() {
      "use strict";

      I(), Zko(), ib_(), x0o(), vb_(), Sb_(), Cb_(), Eb_(), N0o = {
        id: "cursor-markdown-base",
        remarkPlugins: [Tb_],
        htmlBlockNames: jBn,
        preprocessMarkdown: Xc_,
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
      }, ywh = {
        id: "cursor-markdown-citations",
        remarkPlugins: [fb_],
        preprocessMarkdown: yb_,
        preserveMarkdownSource: e => e.includes("\u3010"),
        requiresRawHtml: !0,
        sanitizeSchema: {
          tagNames: ["cite"],
          attributes: {
            cite: ["dataCitationHref", "dataCitationIndex", "dataCitationType", "dataCitationStart", "dataCitationEnd", "data-citation-href", "data-citation-index", "data-citation-type", "data-citation-start", "data-citation-end"]
          }
        }
      }, Swh = {
        id: "cursor-markdown-subagent-links",
        sanitizeSchema: {
          protocols: {
            href: ["subagent"]
          }
        }
      }, kwh = {
        id: "cursor-markdown-remote-agent-file-links",
        remarkPlugins: [wb_]
      }, wwh = {
        id: "cursor-markdown-content-references",
        requiresRawHtml: !0,
        preprocessMarkdown: nb_,
        htmlBlockNames: [i1t],
        sanitizeSchema: {
          tagNames: [i1t],
          attributes: {
            [i1t]: ["kind", "src", "version"]
          }
        }
      };
    }
  }),
  Cwh