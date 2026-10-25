{
        name: "cursor",
        browsers: ["E12", "FF1", "FFA95", "S1.2", "SM13.4", "C1", "CA18", "IE4", "O7"],
        values: [{
          name: "alias",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "IE10", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "Indicates an alias of/shortcut to something is to be created. Often rendered as an arrow with a small curved arrow next to it."
        }, {
          name: "all-scroll",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "IE6", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "Indicates that the something can be scrolled in any direction. Often rendered as arrows pointing up, down, left, and right with a dot in the middle."
        }, {
          name: "auto",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "SM13.4", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-12-07",
            baseline_high_date: "2024-06-07"
          },
          description: "The UA determines the cursor to display based on the current context."
        }, {
          name: "cell",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "SM13.4", "C1", "CA18", "IE10", "O10.6"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-12-07",
            baseline_high_date: "2024-06-07"
          },
          description: "Indicates that a cell or set of cells may be selected. Often rendered as a thick plus-sign with a dot in the middle."
        }, {
          name: "col-resize",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "IE6", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "Indicates that the item/column can be resized horizontally. Often rendered as arrows pointing left and right with a vertical bar separating them."
        }, {
          name: "context-menu",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "IE10", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "A context menu is available for the object under the cursor. Often rendered as an arrow with a small menu-like graphic next to it."
        }, {
          name: "copy",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "IE10", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "Indicates something is to be copied. Often rendered as an arrow with a small plus sign next to it."
        }, {
          name: "crosshair",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "A simple crosshair (e.g., short line segments resembling a '+' sign). Often used to indicate a two dimensional bitmap selection mode."
        }, {
          name: "default",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "The platform-dependent default cursor. Often rendered as an arrow."
        }, {
          name: "e-resize",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "Indicates that east edge is to be moved."
        }, {
          name: "ew-resize",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "IE10", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "Indicates a bidirectional east-west resize cursor."
        }, {
          name: "grab",
          browsers: ["E14", "FF27", "FFA95", "S11", "C68", "CA68", "O55"],
          baseline: {
            status: "false"
          },
          description: "Indicates that something can be grabbed."
        }, {
          name: "grabbing",
          browsers: ["E79", "FF27", "FFA95", "S11", "C68", "CA68", "O55"],
          baseline: {
            status: "false"
          },
          description: "Indicates that something is being grabbed."
        }, {
          name: "help",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "Help is available for the object under the cursor. Often rendered as a question mark or a balloon."
        }, {
          name: "move",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "Indicates something is to be moved."
        }, {
          name: "-moz-grab",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "SM13.4", "C1", "CA18", "IE4", "O7"],
          description: "Indicates that something can be grabbed."
        }, {
          name: "-moz-grabbing",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "SM13.4", "C1", "CA18", "IE4", "O7"],
          description: "Indicates that something is being grabbed."
        }, {
          name: "-moz-zoom-in",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "SM13.4", "C1", "CA18", "IE4", "O7"],
          description: "Indicates that something can be zoomed (magnified) in."
        }, {
          name: "-moz-zoom-out",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "SM13.4", "C1", "CA18", "IE4", "O7"],
          description: "Indicates that something can be zoomed (magnified) out."
        }, {
          name: "ne-resize",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "Indicates that movement starts from north-east corner."
        }, {
          name: "nesw-resize",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "IE10", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "Indicates a bidirectional north-east/south-west cursor."
        }, {
          name: "no-drop",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "IE6", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "Indicates that the dragged item cannot be dropped at the current cursor location. Often rendered as a hand or pointer with a small circle with a line through it."
        }, {
          name: "none",
          browsers: ["E12", "FF3", "FFA95", "S5", "C5", "CA18", "IE9", "O15"],
          baseline: {
            status: "false"
          },
          description: "No cursor is rendered for the element."
        }, {
          name: "not-allowed",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "IE6", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "Indicates that the requested action will not be carried out. Often rendered as a circle with a line through it."
        }, {
          name: "n-resize",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "Indicates that north edge is to be moved."
        }, {
          name: "ns-resize",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "IE10", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "Indicates a bidirectional north-south cursor."
        }, {
          name: "nw-resize",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "Indicates that movement starts from north-west corner."
        }, {
          name: "nwse-resize",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "IE10", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "Indicates a bidirectional north-west/south-east cursor."
        }, {
          name: "pointer",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE6", "O7"],
          baseline: {
            status: "false"
          },
          description: "The cursor is a pointer that indicates a link."
        }, {
          name: "progress",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE6", "O7"],
          baseline: {
            status: "false"
          },
          description: "A progress indicator. The program is performing some processing, but is different from 'wait' in that the user may still interact with the program. Often rendered as a spinning beach ball, or an arrow with a watch or hourglass."
        }, {
          name: "row-resize",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "IE6", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "Indicates that the item/row can be resized vertically. Often rendered as arrows pointing up and down with a horizontal bar separating them."
        }, {
          name: "se-resize",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "Indicates that movement starts from south-east corner."
        }, {
          name: "s-resize",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "Indicates that south edge is to be moved."
        }, {
          name: "sw-resize",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "Indicates that movement starts from south-west corner."
        }, {
          name: "text",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "SM13.4", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-12-07",
            baseline_high_date: "2024-06-07"
          },
          description: "Indicates text that may be selected. Often rendered as a vertical I-beam."
        }, {
          name: "vertical-text",
          browsers: ["E12", "FF1.5", "FFA95", "S3", "C1", "CA18", "O10.6"],
          baseline: {
            status: "false"
          },
          description: "Indicates vertical-text that may be selected. Often rendered as a horizontal I-beam."
        }, {
          name: "wait",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "Indicates that the program is busy and the user should wait. Often rendered as a watch or hourglass."
        }, {
          name: "-webkit-grab",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "SM13.4", "C1", "CA18", "IE4", "O7"],
          description: "Indicates that something can be grabbed."
        }, {
          name: "-webkit-grabbing",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "SM13.4", "C1", "CA18", "IE4", "O7"],
          description: "Indicates that something is being grabbed."
        }, {
          name: "-webkit-zoom-in",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "SM13.4", "C1", "CA18", "IE4", "O7"],
          description: "Indicates that something can be zoomed (magnified) in."
        }, {
          name: "-webkit-zoom-out",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "SM13.4", "C1", "CA18", "IE4", "O7"],
          description: "Indicates that something can be zoomed (magnified) out."
        }, {
          name: "w-resize",
          browsers: ["E12", "FF1", "FFA95", "S1.2", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "false"
          },
          description: "Indicates that west edge is to be moved."
        }, {
          name: "zoom-in",
          browsers: ["E12", "FF24", "FFA95", "S9", "C37", "CA37", "O24"],
          baseline: {
            status: "false"
          },
          description: "Indicates that something can be zoomed (magnified) in."
        }, {
          name: "zoom-out",
          browsers: ["E12", "FF24", "FFA95", "S9", "C37", "CA37", "O24"],
          baseline: {
            status: "false"
          },
          description: "Indicates that something can be zoomed (magnified) out."
        }],
        syntax: "[ [ <url> [ <x> <y> ]? , ]* <cursor-predefined> ]",
        relevance: 92,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cursor"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-12-07",
          baseline_high_date: "2024-06-07"
        },
        description: "Allows control over cursor appearance in an element",
        restrictions: ["url", "number", "enum"]
      }, {
        name: "direction",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C2", "CA18", "IE5.5", "O9.2"],
        values: [{
          name: "ltr",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C2", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Left-to-right direction."
        }, {
          name: "rtl",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C2", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Right-to-left direction."
        }],
        syntax: "ltr | rtl",
        relevance: 72,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/direction"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies the inline base direction or directionality of any bidi paragraph, embedding, isolate, or override established by the box. Note: for HTML content use the 'dir' attribute and 'bdo' element rather than this property.",
        restrictions: ["enum"]
      }, {
        name: "display",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
        values: [{
          name: "block",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The element generates a block-level box"
        }, {
          name: "contents",
          browsers: ["E79", "FF37", "FFA37", "S11.1", "SM11.3", "C65", "CA65", "O52"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The element itself does not generate any boxes, but its children and pseudo-elements still generate boxes as normal."
        }, {
          name: "flex",
          browsers: ["E12", "FF20", "FFA20", "S9", "SM9", "C29", "CA29", "IE11", "O16"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-09-30",
            baseline_high_date: "2018-03-30"
          },
          description: "The element generates a principal flex container box and establishes a flex formatting context."
        }, {
          name: "flexbox",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "The element lays out its contents using flow layout (block-and-inline layout). Standardized as 'flex'."
        }, {
          name: "flow-root",
          browsers: ["E79", "FF53", "FFA53", "S13", "SM13", "C58", "CA58", "O45"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The element generates a block container box, and lays out its contents using flow layout."
        }, {
          name: "grid",
          browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "IE10", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-10-17",
            baseline_high_date: "2020-04-17"
          },
          description: "The element generates a principal grid container box, and establishes a grid formatting context."
        }, {
          name: "inline",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The element generates an inline-level box."
        }, {
          name: "inline-block",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "A block box, which itself is flowed as a single inline box, similar to a replaced element. The inside of an inline-block is formatted as a block box, and the box itself is formatted as an inline box."
        }, {
          name: "inline-flex",
          browsers: ["E12", "FF20", "FFA20", "S9", "SM9", "C29", "CA29", "IE11", "O16"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-09-30",
            baseline_high_date: "2018-03-30"
          },
          description: "Inline-level flex container."
        }, {
          name: "inline-flexbox",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "Inline-level flex container. Standardized as 'inline-flex'"
        }, {
          name: "inline-table",
          browsers: ["E12", "FF3", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Inline-level table wrapper box containing table box."
        }, {
          name: "list-item",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE6", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "One or more block boxes and one marker box."
        }, {
          name: "-moz-box",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "The element lays out its contents using flow layout (block-and-inline layout). Standardized as 'flex'."
        }, {
          name: "-moz-deck",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"]
        }, {
          name: "-moz-grid",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"]
        }, {
          name: "-moz-grid-group",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"]
        }, {
          name: "-moz-grid-line",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"]
        }, {
          name: "-moz-groupbox",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"]
        }, {
          name: "-moz-inline-box",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "Inline-level flex container. Standardized as 'inline-flex'"
        }, {
          name: "-moz-inline-grid",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"]
        }, {
          name: "-moz-inline-stack",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"]
        }, {
          name: "-moz-marker",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"]
        }, {
          name: "-moz-popup",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"]
        }, {
          name: "-moz-stack",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"]
        }, {
          name: "-ms-flexbox",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "The element lays out its contents using flow layout (block-and-inline layout). Standardized as 'flex'."
        }, {
          name: "-ms-grid",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "The element generates a principal grid container box, and establishes a grid formatting context."
        }, {
          name: "-ms-inline-flexbox",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "Inline-level flex container. Standardized as 'inline-flex'"
        }, {
          name: "-ms-inline-grid",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "Inline-level grid container."
        }, {
          name: "none",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The element and its descendants generates no boxes."
        }, {
          name: "ruby",
          browsers: ["FF38", "FFA38", "C121", "CA121", "IE7", "O107"],
          baseline: {
            status: "false"
          },
          description: "The element generates a principal ruby container box, and establishes a ruby formatting context."
        }, {
          name: "ruby-base",
          browsers: ["FF38", "FFA38", "IE7"],
          baseline: {
            status: "false"
          }
        }, {
          name: "ruby-base-container",
          browsers: ["FF38", "FFA38", "IE7"],
          baseline: {
            status: "false"
          }
        }, {
          name: "ruby-text",
          browsers: ["FF38", "FFA38", "C121", "CA121", "IE7", "O107"],
          baseline: {
            status: "false"
          }
        }, {
          name: "ruby-text-container",
          browsers: ["FF38", "FFA38", "IE7"],
          baseline: {
            status: "false"
          }
        }, {
          name: "run-in",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "The element generates a run-in box. Run-in elements act like inlines or blocks, depending on the surrounding elements."
        }, {
          name: "table",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The element generates a principal table wrapper box containing an additionally-generated table box, and establishes a table formatting context."
        }, {
          name: "table-caption",
          browsers: ["E15", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          }
        }, {
          name: "table-cell",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "table-column",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "table-column-group",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "table-footer-group",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "table-header-group",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "table-row",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "table-row-group",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE8", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "-webkit-box",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "The element lays out its contents using flow layout (block-and-inline layout). Standardized as 'flex'."
        }, {
          name: "-webkit-flex",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "The element lays out its contents using flow layout (block-and-inline layout)."
        }, {
          name: "-webkit-inline-box",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "Inline-level flex container. Standardized as 'inline-flex'"
        }, {
          name: "-webkit-inline-flex",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          description: "Inline-level flex container."
        }],
        syntax: "[ <display-outside> || <display-inside> ] | <display-listitem> | <display-internal> | <display-box> | <display-legacy>",
        relevance: 96,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "In combination with 'float' and 'position', determines the type of box or boxes that are generated for an element.",
        restrictions: ["enum"]
      }, {
        name: "empty-cells",
        browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE8", "O4"],
        values: [{
          name: "hide",
          browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE8", "O4"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No borders or backgrounds are drawn around/behind empty cells."
        }, {
          name: "-moz-show-background",
          browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE8", "O4"]
        }, {
          name: "show",
          browsers: ["E12", "FF1", "FFA4", "S1.2", "SM1", "C1", "CA18", "IE8", "O4"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Borders and backgrounds are drawn around/behind empty cells (like normal cells)."
        }],
        syntax: "show | hide",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/empty-cells"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "In the separated borders model, this property controls the rendering of borders and backgrounds around cells that have no visible content.",
        restrictions: ["enum"]
      }, {
        name: "enable-background",
        values: [{
          name: "accumulate",
          description: "If the ancestor container element has a property of new, then all graphics elements within the current container are rendered both on the parent's background image and onto the target."
        }, {
          name: "new",
          description: "Create a new background image canvas. All children of the current container element can access the background, and they will be rendered onto both the parent's background image canvas in addition to the target device."
        }],
        relevance: 50,
        description: "Deprecated. Use 'isolation' property instead when support allows. Specifies how the accumulation of the background image is managed.",
        restrictions: ["integer", "length", "percentage", "enum"]
      }, {
        name: "fallback",
        browsers: ["FF33"],
        atRule: "@counter-style",
        syntax: "<counter-style-name>",
        relevance: 50,
        description: "@counter-style descriptor. Specifies a fallback counter style to be used when the current counter style can't create a representation for a given counter value.",
        restrictions: ["identifier"]
      }, {
        name: "fill",
        browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "url()",
          description: "A URL reference to a paint server element, which is an element that defines a paint server: 'hatch', 'linearGradient', 'mesh', 'pattern', 'radialGradient' and 'solidcolor'."
        }, {
          name: "none",
          browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "No paint is applied in this layer."
        }],
        syntax: "<paint>",
        relevance: 81,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Paints the interior of the given graphical element.",
        restrictions: ["color", "enum", "url"]
      }, {
        name: "fill-opacity",
        browsers: ["E15", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        syntax: "<'opacity'>",
        relevance: 56,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill-opacity"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Specifies the opacity of the painting operation used to paint the interior the current object.",
        restrictions: ["number(0-1)"]
      }, {
        name: "fill-rule",
        browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "evenodd",
          browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Determines the 'insideness' of a point on the canvas by drawing a ray from that point to infinity in any direction and counting the number of path segments from the given shape that the ray crosses."
        }, {
          name: "nonzero",
          browsers: ["E15", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2017-04-05",
            baseline_high_date: "2019-10-05"
          },
          description: "Determines the 'insideness' of a point on the canvas by drawing a ray from that point to infinity in any direction and then examining the places where a segment of the shape crosses the ray."
        }],
        syntax: "nonzero | evenodd",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill-rule"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-04-05",
          baseline_high_date: "2019-10-05"
        },
        description: "Indicates the algorithm (or winding rule) which is to be used to determine what parts of the canvas are included inside the shape.",
        restrictions: ["enum"]
      }, {
        name: "filter",
        browsers: ["E12", "FF35", "FFA35", "S9.1", "SM9.3", "C53", "CA53", "O40"],
        values: [{
          name: "none",
          browsers: ["E12", "FF35", "FFA35", "S6", "SM6", "C18", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No filter effects are applied."
        }, {
          name: "blur()",
          description: "Applies a Gaussian blur to the input image."
        }, {
          name: "brightness()",
          description: "Applies a linear multiplier to input image, making it appear more or less bright."
        }, {
          name: "contrast()",
          description: "Adjusts the contrast of the input."
        }, {
          name: "drop-shadow()",
          description: "Applies a drop shadow effect to the input image."
        }, {
          name: "grayscale()",
          description: "Converts the input image to grayscale."
        }, {
          name: "hue-rotate()",
          description: "Applies a hue rotation on the input image. "
        }, {
          name: "invert()",
          description: "Inverts the samples in the input image."
        }, {
          name: "opacity()",
          description: "Applies transparency to the samples in the input image."
        }, {
          name: "saturate()",
          description: "Saturates the input image."
        }, {
          name: "sepia()",
          description: "Converts the input image to sepia."
        }, {
          name: "url()",
          browsers: ["E12", "FF35", "FFA35", "S9.1", "SM9.3", "C53", "CA53", "O40"],
          description: "A filter reference to a <filter> element."
        }],
        syntax: "none | <filter-value-list>",
        relevance: 74,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/filter"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2016-09-07",
          baseline_high_date: "2019-03-07"
        },
        description: "Processes an element's rendering before it is displayed in the document, by applying one or more filter effects.",
        restrictions: ["enum", "url"]
      }