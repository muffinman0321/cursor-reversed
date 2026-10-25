{
        name: "text-align",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE3", "O3.5"],
        values: [{
          name: "center",
          browsers: ["E79", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The inline contents are centered within the line box."
        }, {
          name: "end",
          browsers: ["E79", "FF1", "FFA4", "S3.1", "SM2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The inline contents are aligned to the end edge of the line box."
        }, {
          name: "justify",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "The text is justified according to the method specified by the 'text-justify' property."
        }, {
          name: "left",
          browsers: ["E79", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The inline contents are aligned to the left edge of the line box. In vertical text, 'left' aligns to the edge of the line box that would be the start edge for left-to-right text."
        }, {
          name: "right",
          browsers: ["E79", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The inline contents are aligned to the right edge of the line box. In vertical text, 'right' aligns to the edge of the line box that would be the end edge for left-to-right text."
        }, {
          name: "start",
          browsers: ["E79", "FF1", "FFA4", "S3.1", "SM2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "The inline contents are aligned to the start edge of the line box."
        }],
        syntax: "start | end | left | right | center | justify | match-parent",
        relevance: 93,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Describes how inline contents of a block are horizontally aligned if the contents do not completely fill the line box.",
        restrictions: ["string"]
      }, {
        name: "text-align-last",
        browsers: ["E12", "FF49", "FFA49", "S16", "SM16", "C47", "CA47", "IE5.5", "O34"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF12", "FFA14", "S16", "SM16", "C47", "CA47", "IE11", "O34"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          },
          description: "Content on the affected line is aligned per 'text-align' unless 'text-align' is set to 'justify', in which case it is 'start-aligned'."
        }, {
          name: "center",
          browsers: ["E12", "FF12", "FFA14", "S16", "SM16", "C47", "CA47", "O34"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          },
          description: "The inline contents are centered within the line box."
        }, {
          name: "justify",
          browsers: ["E12", "FF12", "FFA14", "S16", "SM16", "C47", "CA47", "O34"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          },
          description: "The text is justified according to the method specified by the 'text-justify' property."
        }, {
          name: "left",
          browsers: ["E12", "FF12", "FFA14", "S16", "SM16", "C47", "CA47", "O34"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          },
          description: "The inline contents are aligned to the left edge of the line box. In vertical text, 'left' aligns to the edge of the line box that would be the start edge for left-to-right text."
        }, {
          name: "right",
          browsers: ["E12", "FF12", "FFA14", "S16", "SM16", "C47", "CA47", "O34"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          },
          description: "The inline contents are aligned to the right edge of the line box. In vertical text, 'right' aligns to the edge of the line box that would be the end edge for left-to-right text."
        }],
        syntax: "auto | start | end | left | right | center | justify",
        relevance: 51,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align-last"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-09-12",
          baseline_high_date: "2025-03-12"
        },
        description: "Describes how the last line of a block or a line right before a forced line break is aligned when 'text-align' is set to 'justify'.",
        restrictions: ["enum"]
      }, {
        name: "text-anchor",
        browsers: ["E14", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        values: [{
          name: "end",
          browsers: ["E14", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-08-02",
            baseline_high_date: "2019-02-02"
          },
          description: "The rendered characters are aligned such that the end of the resulting rendered text is at the initial current text position."
        }, {
          name: "middle",
          browsers: ["E14", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-08-02",
            baseline_high_date: "2019-02-02"
          },
          description: "The rendered characters are aligned such that the geometric middle of the resulting rendered text is at the initial current text position."
        }, {
          name: "start",
          browsers: ["E14", "FF3", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-08-02",
            baseline_high_date: "2019-02-02"
          },
          description: "The rendered characters are aligned such that the start of the resulting rendered text is at the initial current text position."
        }],
        syntax: "start | middle | end",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-anchor"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2016-08-02",
          baseline_high_date: "2019-02-02"
        },
        description: "Used to align (start-, middle- or end-alignment) a string of text relative to a given point.",
        restrictions: ["enum"]
      }, {
        name: "text-decoration",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE3", "O3.5"],
        values: [{
          name: "dashed",
          browsers: ["E79", "FF50", "FFA50", "S26.2", "SM26.2", "C57", "CA57", "O44"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-12-12"
          },
          description: "Produces a dashed line style."
        }, {
          name: "dotted",
          browsers: ["E79", "FF50", "FFA50", "S26.2", "SM26.2", "C57", "CA57", "O44"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-12-12"
          },
          description: "Produces a dotted line."
        }, {
          name: "double",
          browsers: ["E79", "FF50", "FFA50", "S26.2", "SM26.2", "C57", "CA57", "O44"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-12-12"
          },
          description: "Produces a double line."
        }, {
          name: "line-through",
          browsers: ["E12", "FF3", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Each line of text has a line through the middle."
        }, {
          name: "none",
          browsers: ["E12", "FF3", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Produces no line."
        }, {
          name: "overline",
          browsers: ["E12", "FF3", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Each line of text has a line above it."
        }, {
          name: "solid",
          browsers: ["E79", "FF50", "FFA50", "S26.2", "SM26.2", "C57", "CA57", "O44"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-12-12"
          },
          description: "Produces a solid line."
        }, {
          name: "underline",
          browsers: ["E12", "FF3", "FFA4", "S1", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Each line of text is underlined."
        }, {
          name: "wavy",
          browsers: ["E79", "FF50", "FFA50", "S26.2", "SM26.2", "C57", "CA57", "O44"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-12-12"
          },
          description: "Produces a wavy line."
        }],
        syntax: "<'text-decoration-line'> || <'text-decoration-style'> || <'text-decoration-color'> || <'text-decoration-thickness'>",
        relevance: 92,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Decorations applied to font used for an element's text.",
        restrictions: ["enum", "color"]
      }, {
        name: "text-decoration-color",
        browsers: ["E79", "FF36", "FFA36", "S12.1", "SM12.2", "C57", "CA57", "O44"],
        syntax: "<color>",
        relevance: 58,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Specifies the color of text decoration (underlines overlines, and line-throughs) set on the element with text-decoration-line.",
        restrictions: ["color"]
      }, {
        name: "text-decoration-line",
        browsers: ["E79", "FF36", "FFA36", "S12.1", "SM12.2", "C57", "CA57", "O44"],
        values: [{
          name: "line-through",
          browsers: ["E79", "FF6", "FFA6", "S8", "SM8", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Each line of text has a line through the middle."
        }, {
          name: "none",
          browsers: ["E79", "FF6", "FFA6", "S8", "SM8", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Neither produces nor inhibits text decoration."
        }, {
          name: "overline",
          browsers: ["E79", "FF6", "FFA6", "S8", "SM8", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Each line of text has a line above it."
        }, {
          name: "underline",
          browsers: ["E79", "FF6", "FFA6", "S8", "SM8", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Each line of text is underlined."
        }],
        syntax: "none | [ underline || overline || line-through || blink ] | spelling-error | grammar-error",
        relevance: 61,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-line"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Specifies what line decorations, if any, are added to the element.",
        restrictions: ["enum"]
      }, {
        name: "text-decoration-style",
        browsers: ["E79", "FF36", "FFA36", "S12.1", "SM12.2", "C57", "CA57", "O44"],
        values: [{
          name: "dashed",
          browsers: ["E79", "FF6", "FFA6", "S8", "SM8", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Produces a dashed line style."
        }, {
          name: "dotted",
          browsers: ["E79", "FF6", "FFA6", "S8", "SM8", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Produces a dotted line."
        }, {
          name: "double",
          browsers: ["E79", "FF6", "FFA6", "S8", "SM8", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Produces a double line."
        }, {
          name: "none",
          description: "Produces no line."
        }, {
          name: "solid",
          browsers: ["E79", "FF6", "FFA6", "S8", "SM8", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Produces a solid line."
        }, {
          name: "wavy",
          browsers: ["E79", "FF6", "FFA6", "S8", "SM8", "C57", "CA57", "O44"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Produces a wavy line."
        }],
        syntax: "solid | double | dotted | dashed | wavy",
        relevance: 56,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "Specifies the line style for underline, line-through and overline text decoration.",
        restrictions: ["enum"]
      }, {
        name: "text-indent",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE3", "O3.5"],
        values: [],
        syntax: "<length-percentage> && hanging? && each-line?",
        relevance: 69,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-indent"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies the indentation applied to lines of inline content in a block. The indentation only affects the first line of inline content in the block unless the 'hanging' keyword is specified, in which case it affects all lines except the first.",
        restrictions: ["percentage", "length"]
      }, {
        name: "text-justify",
        browsers: ["E145", "FF55", "FFA55", "C145", "CA145", "IE11"],
        values: [{
          name: "auto",
          browsers: ["E145", "FF55", "FFA55", "C145", "CA145"],
          baseline: {
            status: "false"
          },
          description: "The UA determines the justification algorithm to follow, based on a balance between performance and adequate presentation quality."
        }, {
          name: "distribute",
          description: "Justification primarily changes spacing both at word separators and at grapheme cluster boundaries in all scripts except those in the connected and cursive groups. This value is sometimes used in e.g. Japanese, often with the 'text-align-last' property."
        }, {
          name: "distribute-all-lines"
        }, {
          name: "inter-cluster",
          description: "Justification primarily changes spacing at word separators and at grapheme cluster boundaries in clustered scripts. This value is typically used for Southeast Asian scripts such as Thai."
        }, {
          name: "inter-ideograph",
          description: "Justification primarily changes spacing at word separators and at inter-graphemic boundaries in scripts that use no word spaces. This value is typically used for CJK languages."
        }, {
          name: "inter-word",
          browsers: ["E145", "FF55", "FFA55", "C145", "CA145"],
          baseline: {
            status: "false"
          },
          description: "Justification primarily changes spacing at word separators. This value is typically used for languages that separate words using spaces, like English or (sometimes) Korean."
        }, {
          name: "kashida",
          description: "Justification primarily stretches Arabic and related scripts through the use of kashida or other calligraphic elongation."
        }, {
          name: "newspaper"
        }],
        syntax: "auto | inter-character | inter-word | none",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-justify"
        }],
        baseline: {
          status: "false"
        },
        description: "Selects the justification algorithm used when 'text-align' is set to 'justify'. The property applies to block containers, but the UA may (but is not required to) also support it on inline elements.",
        restrictions: ["enum"]
      }, {
        name: "text-orientation",
        browsers: ["E79", "FF41", "FFA41", "S14", "SM14", "C48", "CA48", "O35"],
        values: [{
          name: "sideways",
          browsers: ["E79", "FF44", "FFA44", "S7", "SM7", "C12", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "This value is equivalent to 'sideways-right' in 'vertical-rl' writing mode and equivalent to 'sideways-left' in 'vertical-lr' writing mode."
        }, {
          name: "sideways-right",
          browsers: ["E79", "FF41", "FFA41", "S14", "SM14", "C48", "CA48", "O35"],
          description: "In vertical writing modes, this causes text to be set as if in a horizontal layout, but rotated 90\xB0 clockwise."
        }, {
          name: "upright",
          browsers: ["E79", "FF41", "FFA41", "S13.1", "SM13.4", "C12", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-03-24",
            baseline_high_date: "2022-09-24"
          },
          description: "In vertical writing modes, characters from horizontal-only scripts are rendered upright, i.e. in their standard horizontal orientation."
        }],
        syntax: "mixed | upright | sideways",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-orientation"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-09-16",
          baseline_high_date: "2023-03-16"
        },
        description: "Specifies the orientation of text within a line.",
        restrictions: ["enum"]
      }, {
        name: "text-overflow",
        browsers: ["E12", "FF7", "FFA7", "S1.3", "SM1", "C1", "CA18", "IE6", "O11"],
        values: [{
          name: "clip",
          browsers: ["E12", "FF7", "FFA7", "S1.3", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Clip inline content that overflows. Characters may be only partially rendered."
        }, {
          name: "ellipsis",
          browsers: ["E12", "FF7", "FFA7", "S1.3", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Render an ellipsis character (U+2026) to represent clipped inline content."
        }],
        syntax: "[ clip | ellipsis | <string> ]{1,2}",
        relevance: 82,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-overflow"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Text can overflow for example when it is prevented from wrapping.",
        restrictions: ["enum", "string"]
      }, {
        name: "text-rendering",
        browsers: ["E79", "FF1", "FFA46", "S5", "SM4.2", "C4", "CA18", "O15"],
        values: [{
          name: "auto",
          browsers: ["E79", "FF1", "FFA46", "S5", "SM4.2", "C4", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "geometricPrecision",
          browsers: ["E79", "FF1", "FFA46", "S6", "SM6", "C13", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Indicates that the user agent shall emphasize geometric precision over legibility and rendering speed."
        }, {
          name: "optimizeLegibility",
          browsers: ["E79", "FF50", "FFA50", "S5", "SM4.2", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Indicates that the user agent shall emphasize legibility over rendering speed and geometric precision."
        }, {
          name: "optimizeSpeed",
          browsers: ["E79", "FF50", "FFA50", "S5", "SM4.2", "C31", "CA31", "O18"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          },
          description: "Indicates that the user agent shall emphasize rendering speed over legibility and geometric precision."
        }],
        syntax: "auto | optimizeSpeed | optimizeLegibility | geometricPrecision",
        relevance: 66,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-rendering"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "The creator of SVG content might want to provide a hint to the implementation about what tradeoffs to make as it renders text. The 'text-rendering' property provides these hints.",
        restrictions: ["enum"]
      }, {
        name: "text-shadow",
        browsers: ["E12", "FF3.5", "FFA4", "S1.1", "SM1", "C2", "CA18", "IE10", "O9.5"],
        values: [{
          name: "none",
          browsers: ["E12", "FF3.5", "FFA4", "S1.1", "SM1", "C2", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No shadow."
        }],
        syntax: "none | <shadow-t>#",
        relevance: 72,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-shadow"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Enables shadow effects to be applied to the text of the element.",
        restrictions: ["length", "color"]
      }, {
        name: "text-transform",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
        values: [{
          name: "capitalize",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE4", "O7"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Puts the first typographic letter unit of each word in titlecase."
        }, {
          name: "lowercase",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Puts all letters in lowercase."
        }, {
          name: "none",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "No effects."
        }, {
          name: "uppercase",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "Puts all letters in uppercase."
        }],
        syntax: "none | [ capitalize | uppercase | lowercase ] || full-width || full-size-kana | math-auto",
        relevance: 86,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-transform"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Controls capitalization effects of an element's text.",
        restrictions: ["enum"]
      }, {
        name: "text-underline-position",
        browsers: ["E12", "FF74", "FFA79", "S12.1", "SM12.2", "C33", "CA33", "IE6", "O20"],
        values: [{
          name: "above"
        }, {
          name: "auto",
          browsers: ["E79", "FF74", "FFA79", "S12.1", "SM12.2", "C33", "CA33", "IE6", "O20"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-07-28",
            baseline_high_date: "2023-01-28"
          },
          description: "The user agent may use any algorithm to determine the underline's position. In horizontal line layout, the underline should be aligned as for alphabetic. In vertical line layout, if the language is set to Japanese or Korean, the underline should be aligned as for over."
        }, {
          name: "below",
          description: "The underline is aligned with the under edge of the element's content box."
        }],
        syntax: "auto | from-font | [ under || [ left | right ] ]",
        relevance: 52,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-position"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        },
        description: "Sets the position of an underline specified on the same element: it does not affect underlines specified by ancestor elements. This property is typically used in vertical writing contexts such as in Japanese documents where it often desired to have the underline appear 'over' (to the right of) the affected run of text",
        restrictions: ["enum"]
      }, {
        name: "top",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE5", "O6"],
        values: [{
          name: "auto",
          browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE11", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          },
          description: "For non-replaced elements, the effect of this value depends on which of related properties have the value 'auto' as well"
        }],
        syntax: "auto | <length-percentage> | <anchor()> | <anchor-size()>",
        relevance: 95,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/top"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies how far an absolutely positioned box's top margin edge is offset below the top edge of the box's 'containing block'.",
        restrictions: ["length", "percentage"]
      }, {
        name: "touch-action",
        browsers: ["E12", "FF52", "FFA52", "S13", "SM9.3", "C36", "CA36", "IE11", "O23"],
        values: [{
          name: "auto",
          description: "The user agent may determine any permitted touch behaviors for touches that begin on the element."
        }, {
          name: "cross-slide-x",
          browsers: ["E12", "FF52", "FFA52", "S13", "SM9.3", "C36", "CA36", "IE11", "O23"]
        }, {
          name: "cross-slide-y",
          browsers: ["E12", "FF52", "FFA52", "S13", "SM9.3", "C36", "CA36", "IE11", "O23"]
        }, {
          name: "double-tap-zoom",
          browsers: ["E12", "FF52", "FFA52", "S13", "SM9.3", "C36", "CA36", "IE11", "O23"]
        }, {
          name: "manipulation",
          browsers: ["E12", "FF52", "FFA52", "S13", "SM9.3", "C36", "CA36", "IE11", "O23"],
          baseline: {
            status: "high",
            baseline_low_date: "2019-09-19",
            baseline_high_date: "2022-03-19"
          },
          description: "The user agent may consider touches that begin on the element only for the purposes of scrolling and continuous zooming."
        }, {
          name: "none",
          browsers: ["E12", "FF52", "FFA52", "S13", "SM13", "C36", "CA36", "IE11", "O23"],
          baseline: {
            status: "high",
            baseline_low_date: "2019-09-19",
            baseline_high_date: "2022-03-19"
          },
          description: "Touches that begin on the element must not trigger default touch behaviors."
        }, {
          name: "pan-x",
          browsers: ["E12", "FF52", "FFA52", "S13", "SM13", "C36", "CA36", "IE11", "O23"],
          baseline: {
            status: "high",
            baseline_low_date: "2019-09-19",
            baseline_high_date: "2022-03-19"
          },
          description: "The user agent may consider touches that begin on the element only for the purposes of horizontally scrolling the element's nearest ancestor with horizontally scrollable content."
        }, {
          name: "pan-y",
          browsers: ["E12", "FF52", "FFA52", "S13", "SM13", "C36", "CA36", "IE11", "O23"],
          baseline: {
            status: "high",
            baseline_low_date: "2019-09-19",
            baseline_high_date: "2022-03-19"
          },
          description: "The user agent may consider touches that begin on the element only for the purposes of vertically scrolling the element's nearest ancestor with vertically scrollable content."
        }, {
          name: "pinch-zoom",
          browsers: ["E12", "FF85", "FFA85", "S13", "SM13", "C56", "CA56", "IE11", "O43"],
          baseline: {
            status: "high",
            baseline_low_date: "2021-01-26",
            baseline_high_date: "2023-07-26"
          }
        }],
        syntax: "auto | none | [ [ pan-x | pan-left | pan-right ] || [ pan-y | pan-up | pan-down ] || pinch-zoom ] | manipulation",
        relevance: 71,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/touch-action"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2019-09-19",
          baseline_high_date: "2022-03-19"
        },
        description: "Determines whether touch input may trigger default behavior supplied by user agent.",
        restrictions: ["enum"]
      }