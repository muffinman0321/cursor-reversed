{
        name: "scroll-padding-right",
        syntax: "auto | <length-percentage>",
        relevance: 50,
        browsers: ["E79", "FF68", "FFA68", "S14.1", "SM14.5", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-right"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The scroll-padding-right property defines offsets for the right of the optimal viewing region of the scrollport: the region used as the target region for placing things in view of the user. This allows the author to exclude regions of the scrollport that are obscured by other content (such as fixed-positioned toolbars or sidebars) or simply to put more breathing room between a targeted element and the edges of the scrollport."
      }, {
        name: "scroll-padding-top",
        syntax: "auto | <length-percentage>",
        relevance: 51,
        browsers: ["E79", "FF68", "FFA68", "S14.1", "SM14.5", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-top"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The scroll-padding-top property defines offsets for the top of the optimal viewing region of the scrollport: the region used as the target region for placing things in view of the user. This allows the author to exclude regions of the scrollport that are obscured by other content (such as fixed-positioned toolbars or sidebars) or simply to put more breathing room between a targeted element and the edges of the scrollport."
      }, {
        name: "scroll-snap-align",
        syntax: "[ none | start | end | center ]{1,2}",
        relevance: 56,
        browsers: ["E79", "FF68", "FFA68", "S11", "SM11", "C69", "CA69", "O56"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-align"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "The scroll-snap-align property specifies the box\u2019s snap position as an alignment of its snap area (as the alignment subject) within its snap container\u2019s snapport (as the alignment container). The two values specify the snapping alignment in the block axis and inline axis, respectively. If only one value is specified, the second value defaults to the same value."
      }, {
        name: "scroll-snap-stop",
        syntax: "normal | always",
        values: [{
          name: "normal",
          browsers: ["E79", "FF103", "FFA103", "S15", "SM15", "C75", "CA75", "O62"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-07-26",
            baseline_high_date: "2025-01-26"
          }
        }, {
          name: "always",
          browsers: ["E79", "FF103", "FFA103", "S15", "SM15", "C75", "CA75", "O62"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-07-26",
            baseline_high_date: "2025-01-26"
          }
        }],
        relevance: 52,
        browsers: ["E79", "FF103", "FFA103", "S15", "SM15", "C75", "CA75", "O62"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-stop"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-07-26",
          baseline_high_date: "2025-01-26"
        },
        description: 'The scroll-snap-stop CSS property defines whether the scroll container is allowed to "pass over" possible snap positions.'
      }, {
        name: "scroll-snap-type-x",
        status: "obsolete",
        syntax: "none | mandatory | proximity",
        values: [{
          name: "none"
        }, {
          name: "mandatory"
        }, {
          name: "proximity"
        }],
        relevance: 0,
        description: `The scroll-snap-type-x CSS property defines how strictly snap points are enforced on the horizontal axis of the scroll container in case there is one.

Specifying any precise animations or physics used to enforce those snap points is not covered by this property but instead left up to the user agent.`
      }, {
        name: "scroll-snap-type-y",
        status: "obsolete",
        syntax: "none | mandatory | proximity",
        values: [{
          name: "none"
        }, {
          name: "mandatory"
        }, {
          name: "proximity"
        }],
        relevance: 0,
        description: `The scroll-snap-type-y CSS property defines how strictly snap points are enforced on the vertical axis of the scroll container in case there is one.

Specifying any precise animations or physics used to enforce those snap points is not covered by this property but instead left up to the user agent.`
      }, {
        name: "scroll-target-group",
        syntax: "none | auto",
        values: [{
          name: "none",
          browsers: ["E140", "C140", "CA140", "O124"],
          baseline: {
            status: "false"
          }
        }, {
          name: "auto",
          browsers: ["E140", "C140", "CA140", "O124"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E140", "C140", "CA140", "O124"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-target-group"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "scroll-timeline",
        syntax: "[ <'scroll-timeline-name'> <'scroll-timeline-axis'>? ]#",
        relevance: 50,
        browsers: ["E115", "S26", "SM26", "C115", "CA115", "O101"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-timeline"
        }],
        baseline: {
          status: "false"
        },
        description: "Defines a name that can be used to identify the source element of a scroll timeline, along with the scrollbar axis that should provide the timeline."
      }, {
        name: "scroll-timeline-axis",
        syntax: "[ block | inline | x | y ]#",
        relevance: 50,
        browsers: ["E115", "S26", "SM26", "C115", "CA115", "O101"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-timeline-axis"
        }],
        baseline: {
          status: "false"
        },
        description: "Specifies the scrollbar that will be used to provide the timeline for a scroll-timeline animation"
      }, {
        name: "scroll-timeline-name",
        syntax: "[ none | <dashed-ident> ]#",
        relevance: 50,
        browsers: ["E115", "S26", "SM26", "C115", "CA115", "O101"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-timeline-name"
        }],
        baseline: {
          status: "false"
        },
        description: "Defines a name that can be used to identify an element as the source of a scroll-timeline."
      }, {
        name: "scrollbar-color",
        syntax: "auto | <color>{2}",
        relevance: 57,
        browsers: ["E121", "FF64", "FFA64", "S26.2", "SM26.2", "C121", "CA121", "O107"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-color"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-12-12"
        },
        description: "The scrollbar-color CSS property sets the color of the scrollbar track and thumb."
      }, {
        name: "scrollbar-gutter",
        syntax: "auto | stable && both-edges?",
        relevance: 56,
        browsers: ["E94", "FF97", "FFA97", "S18.2", "SM18.2", "C94", "CA94", "O80"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-gutter"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-12-11"
        },
        description: "The scrollbar-gutter CSS property allows authors to reserve space for the scrollbar, preventing unwanted layout changes as the content grows while also avoiding unnecessary visuals when scrolling isn't needed."
      }, {
        name: "scrollbar-width",
        syntax: "auto | thin | none",
        values: [{
          name: "auto",
          browsers: ["E121", "FF64", "FFA64", "S18.2", "SM18.2", "C121", "CA121", "O107"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-12-11"
          }
        }, {
          name: "thin",
          browsers: ["E121", "FF64", "FFA64", "S18.2", "SM18.2", "C121", "CA121", "O107"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-12-11"
          }
        }, {
          name: "none",
          browsers: ["E121", "FF64", "FFA64", "S18.2", "SM18.2", "C121", "CA121", "O107"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-12-11"
          }
        }],
        relevance: 70,
        browsers: ["E121", "FF64", "FFA64", "S18.2", "SM18.2", "C121", "CA121", "O107"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-12-11"
        },
        description: "The scrollbar-width property allows the author to set the maximum thickness of an element\u2019s scrollbars when they are shown. "
      }, {
        name: "speak-as",
        atRule: "@counter-style",
        syntax: "auto | bullets | numbers | words | spell-out | <counter-style-name>",
        relevance: 50,
        browsers: ["S11.1", "SM11.3"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/speak-as"
        }],
        baseline: {
          status: "false"
        },
        description: "The speak-as descriptor specifies how a counter symbol constructed with a given @counter-style will be represented in the spoken form. For example, an author can specify a counter symbol to be either spoken as its numerical value or just represented with an audio cue."
      }, {
        name: "stroke-color",
        status: "experimental",
        syntax: "<color>",
        relevance: 50,
        browsers: ["S11.1", "SM11.3"],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "text-autospace",
        syntax: "normal | <autospace> | auto",
        relevance: 50,
        browsers: ["E140", "FF145", "FFA145", "S18.4", "SM18.4", "C140", "CA140", "O124"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-autospace"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-11-11"
        },
        description: ""
      }, {
        name: "text-box",
        syntax: "normal | <'text-box-trim'> || <'text-box-edge'>",
        relevance: 50,
        browsers: ["E133", "S18.2", "SM18.2", "C133", "CA133", "O118"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box"
        }],
        baseline: {
          status: "false"
        },
        description: "The text-box CSS property is a shorthand that corresponds to the text-box-trim and text-box-edge properties, which together specify the amount of space to trim from the block-start edge and block-end edge of a text element's block container."
      }, {
        name: "text-box-edge",
        syntax: "auto | <text-edge>",
        relevance: 50,
        browsers: ["E133", "S18.2", "SM18.2", "C133", "CA133", "O118"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box-edge"
        }],
        baseline: {
          status: "false"
        },
        description: "The text-box-edge CSS property specifies an amount of space to trim from a text element's block container."
      }, {
        name: "text-box-trim",
        syntax: "none | trim-start | trim-end | trim-both",
        values: [{
          name: "none",
          browsers: ["E133", "S18.2", "SM18.2", "C133", "CA133", "O118"],
          baseline: {
            status: "false"
          }
        }, {
          name: "trim-start",
          browsers: ["E133", "S18.2", "SM18.2", "C133", "CA133", "O118"],
          baseline: {
            status: "false"
          }
        }, {
          name: "trim-end",
          browsers: ["E133", "S18.2", "SM18.2", "C133", "CA133", "O118"],
          baseline: {
            status: "false"
          }
        }, {
          name: "trim-both",
          browsers: ["E133", "S18.2", "SM18.2", "C133", "CA133", "O118"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E133", "S18.2", "SM18.2", "C133", "CA133", "O118"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-box-trim"
        }],
        baseline: {
          status: "false"
        },
        description: "The text-box-trim CSS property specifies which of the over and under edges of text content to trim from a text element's block container."
      }, {
        name: "text-combine-upright",
        syntax: "none | all | [ digits <integer>? ]",
        relevance: 50,
        browsers: ["E79", "FF48", "FFA48", "S15.4", "SM15.4", "C48", "CA48", "IE11", "O35"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-combine-upright"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-14",
          baseline_high_date: "2024-09-14"
        },
        description: `The text-combine-upright CSS property specifies the combination of multiple characters into the space of a single character. If the combined text is wider than 1em, the user agent must fit the contents within 1em. The resulting composition is treated as a single upright glyph for layout and decoration. This property only has an effect in vertical writing modes.

This is used to produce an effect that is known as tate-ch\u016B-yoko (\u7E26\u4E2D\u6A2A) in Japanese, or as \u76F4\u66F8\u6A6B\u5411 in Chinese.`
      }, {
        name: "text-decoration-inset",
        syntax: "<length>{1,2} | auto",
        relevance: 50,
        browsers: ["FF146", "FFA146"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-inset"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "text-decoration-skip",
        status: "experimental",
        syntax: "none | [ objects || [ spaces | [ leading-spaces || trailing-spaces ] ] || edges || box-decoration ]",
        relevance: 50,
        browsers: ["S12.1", "SM12.2", "O44"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-skip"
        }],
        baseline: {
          status: "false"
        },
        description: "The text-decoration-skip CSS property specifies what parts of the element\u2019s content any text decoration affecting the element must skip over. It controls all text decoration lines drawn by the element and also any text decoration lines drawn by its ancestors."
      }, {
        name: "text-decoration-skip-ink",
        syntax: "auto | all | none",
        values: [{
          name: "auto",
          browsers: ["E79", "FF70", "FFA79", "S15.4", "SM15.4", "C64", "CA64", "O51"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          }
        }, {
          name: "all",
          browsers: ["FF75", "FFA79", "S15.4", "SM15.4"],
          baseline: {
            status: "false"
          }
        }, {
          name: "none",
          browsers: ["E79", "FF70", "FFA79", "S15.4", "SM15.4", "C64", "CA64", "O51"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          }
        }],
        relevance: 53,
        browsers: ["E79", "FF70", "FFA79", "S15.4", "SM15.4", "C64", "CA64", "O50"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-skip-ink"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-14",
          baseline_high_date: "2024-09-14"
        },
        description: "The text-decoration-skip-ink CSS property specifies how overlines and underlines are drawn when they pass over glyph ascenders and descenders."
      }, {
        name: "text-decoration-thickness",
        syntax: "auto | from-font | <length> | <percentage>",
        relevance: 56,
        browsers: ["E89", "FF70", "FFA79", "S12.1", "SM12.2", "C89", "CA89", "O75"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-thickness"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-03-04",
          baseline_high_date: "2023-09-04"
        },
        description: "The text-decoration-thickness CSS property sets the thickness, or width, of the decoration line that is used on text in an element, such as a line-through, underline, or overline."
      }, {
        name: "text-emphasis",
        syntax: "<'text-emphasis-style'> || <'text-emphasis-color'>",
        relevance: 50,
        browsers: ["E99", "FF46", "FFA46", "S7", "SM7", "C99", "CA99", "O85"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-03",
          baseline_high_date: "2024-09-03"
        },
        description: "The text-emphasis CSS property is a shorthand property for setting text-emphasis-style and text-emphasis-color in one declaration. This property will apply the specified emphasis mark to each character of the element's text, except separator characters, like spaces,  and control characters."
      }, {
        name: "text-emphasis-color",
        syntax: "<color>",
        relevance: 50,
        browsers: ["E99", "FF46", "FFA46", "S7", "SM7", "C99", "CA99", "O85"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-color"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-03",
          baseline_high_date: "2024-09-03"
        },
        description: "The text-emphasis-color CSS property defines the color used to draw emphasis marks on text being rendered in the HTML document. This value can also be set and reset using the text-emphasis shorthand."
      }, {
        name: "text-emphasis-position",
        syntax: "auto | [ over | under ] && [ right | left ]?",
        relevance: 50,
        browsers: ["E99", "FF46", "FFA46", "S7", "SM7", "C99", "CA99", "O85"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-position"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-03",
          baseline_high_date: "2024-09-03"
        },
        description: "The text-emphasis-position CSS property describes where emphasis marks are drawn at. The effect of emphasis marks on the line height is the same as for ruby text: if there isn't enough place, the line height is increased."
      }, {
        name: "text-emphasis-style",
        syntax: "none | [ [ filled | open ] || [ dot | circle | double-circle | triangle | sesame ] ] | <string>",
        relevance: 50,
        browsers: ["E99", "FF46", "FFA46", "S7", "SM7", "C99", "CA99", "O85"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-emphasis-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-03",
          baseline_high_date: "2024-09-03"
        },
        description: "The text-emphasis-style CSS property defines the type of emphasis used. It can also be set, and reset, using the text-emphasis shorthand."
      }, {
        name: "text-size-adjust",
        status: "experimental",
        syntax: "none | auto | <percentage>",
        relevance: 61,
        browsers: ["E79", "C54", "CA54", "O41"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-size-adjust"
        }],
        baseline: {
          status: "false"
        },
        description: "The text-size-adjust CSS property controls the text inflation algorithm used on some smartphones and tablets. Other browsers will ignore this property."
      }, {
        name: "text-spacing-trim",
        status: "experimental",
        syntax: "space-all | normal | space-first | trim-start",
        values: [{
          name: "space-all",
          browsers: ["E123", "C123", "CA123", "O109"],
          baseline: {
            status: "false"
          }
        }, {
          name: "normal",
          browsers: ["E123", "C123", "CA123", "O109"],
          baseline: {
            status: "false"
          }
        }, {
          name: "space-first",
          browsers: ["E123", "C123", "CA123", "O109"],
          baseline: {
            status: "false"
          }
        }, {
          name: "trim-start",
          browsers: ["E123", "C123", "CA123", "O109"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E123", "C123", "CA123", "O109"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-spacing-trim"
        }],
        baseline: {
          status: "false"
        },
        description: "The text-spacing-trim CSS property controls the internal spacing set on Chinese/Japanese/Korean (CJK) punctuation characters between adjacent characters (kerning) and at the start or end of text lines."
      }, {
        name: "text-underline-offset",
        syntax: "auto | <length> | <percentage>",
        relevance: 58,
        browsers: ["E87", "FF70", "FFA79", "S12.1", "SM12.2", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-offset"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-11-19",
          baseline_high_date: "2023-05-19"
        },
        description: "The text-underline-offset CSS property sets the offset distance of an underline text decoration line (applied using text-decoration) from its original position."
      }, {
        name: "text-wrap",
        syntax: "<'text-wrap-mode'> || <'text-wrap-style'>",
        relevance: 60,
        browsers: ["E114", "FF121", "FFA121", "S17.4", "SM17.4", "C114", "CA114", "O100"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-03-05"
        },
        description: "The text-wrap CSS property controls how text inside an element is wrapped."
      }, {
        name: "text-wrap-mode",
        syntax: "wrap | nowrap",
        values: [{
          name: "wrap",
          browsers: ["E130", "FF124", "FFA124", "S17.4", "SM17.4", "C130", "CA130", "O115"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-10-17"
          }
        }, {
          name: "nowrap",
          browsers: ["E130", "FF124", "FFA124", "S17.4", "SM17.4", "C130", "CA130", "O115"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-10-17"
          }
        }],
        relevance: 51,
        browsers: ["E130", "FF124", "FFA124", "S17.4", "SM17.4", "C130", "CA130", "O115"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap-mode"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-10-17"
        },
        description: 'The text-wrap-mode CSS property controls whether the text inside an element is wrapped. The different values provide alternate ways of wrapping the content of a block element. It can also be set, and reset, using the {{CSSXRef("text-wrap")}} shorthand.'
      }, {
        name: "text-wrap-style",
        syntax: "auto | balance | stable | pretty",
        values: [{
          name: "auto",
          browsers: ["E130", "FF124", "FFA124", "S17.5", "SM17.5", "C130", "CA130", "O115"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-10-17"
          }
        }, {
          name: "balance",
          browsers: ["E130", "FF124", "FFA124", "S17.5", "SM17.5", "C130", "CA130", "O115"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-10-17"
          }
        }, {
          name: "stable",
          browsers: ["E130", "FF124", "FFA124", "S17.5", "SM17.5", "C130", "CA130", "O115"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-10-17"
          }
        }, {
          name: "pretty",
          browsers: ["E130", "S26", "SM26", "C130", "CA130", "O115"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E130", "FF124", "FFA124", "S17.5", "SM17.5", "C130", "CA130", "O115"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-wrap-style"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-10-17"
        },
        description: 'The text-wrap-style CSS property controls how text inside an element is wrapped. The different values provide alternate ways of wrapping the content of a block element. It can also be set, and reset, using the {{CSSXRef("text-wrap")}} shorthand.'
      }, {
        name: "timeline-scope",
        syntax: "none | <dashed-ident>#",
        relevance: 51,
        browsers: ["E116", "S26", "SM26", "C116", "CA116", "O102"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/timeline-scope"
        }],
        baseline: {
          status: "false"
        },
        description: "The timeline-scope CSS property modifies the scope of a named animation timeline."
      }, {
        name: "timeline-trigger",
        syntax: "none | [ <'timeline-trigger-name'> <'timeline-trigger-source'> <'timeline-trigger-range'> [ '/' <'timeline-trigger-exit-range'> ]? ]#",
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "timeline-trigger-name",
        syntax: "none | <dashed-ident>#",
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "timeline-trigger-exit-range",
        syntax: "[ <'timeline-trigger-exit-range-start'> <'timeline-trigger-exit-range-end'>? ]#",
        relevance: 50,
        description: ""
      }, {
        name: "timeline-trigger-exit-range-end",
        syntax: "[ auto | normal | <length-percentage> | <timeline-range-name> <length-percentage>? ]#",
        relevance: 50,
        description: ""
      }, {
        name: "timeline-trigger-exit-range-start",
        syntax: "[ auto | normal | <length-percentage> | <timeline-range-name> <length-percentage>? ]#",
        relevance: 50,
        description: ""
      }, {
        name: "timeline-trigger-range",
        syntax: "[ <'timeline-trigger-range-start'> <'timeline-trigger-range-end'>? ]#",
        relevance: 50,
        description: ""
      }, {
        name: "timeline-trigger-range-end",
        syntax: "[ normal | <length-percentage> | <timeline-range-name> <length-percentage>? ]#",
        relevance: 50,
        description: ""
      }, {
        name: "timeline-trigger-range-start",
        syntax: "[ normal | <length-percentage> | <timeline-range-name> <length-percentage>? ]#",
        relevance: 50,
        description: ""
      }, {
        name: "timeline-trigger-source",
        syntax: "<single-animation-timeline>#",
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "transform-box",
        syntax: "content-box | border-box | fill-box | stroke-box | view-box",
        values: [{
          name: "content-box",
          browsers: ["E118", "FF125", "FFA125", "S13.1", "SM13.4", "C118", "CA118", "O104"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-04-16"
          }
        }, {
          name: "border-box",
          browsers: ["E118", "FF55", "FFA55", "S11", "SM11", "C118", "CA118", "O104"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-10-13"
          }
        }, {
          name: "fill-box",
          browsers: ["E79", "FF55", "FFA55", "S11", "SM11", "C64", "CA64", "O51"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "stroke-box",
          browsers: ["E118", "FF125", "FFA125", "S13.1", "SM13.4", "C118", "CA118", "O104"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-04-16"
          }
        }, {
          name: "view-box",
          browsers: ["E79", "FF55", "FFA55", "S11", "SM11", "C64", "CA64", "O51"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }],
        relevance: 51,
        browsers: ["E79", "FF55", "FFA55", "S11", "SM11", "C64", "CA64", "O51"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-box"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "The transform-box CSS property defines the layout box to which the transform and transform-origin properties relate."
      }, {
        name: "transition-behavior",
        syntax: "<transition-behavior-value>#",
        relevance: 50,
        browsers: ["E117", "FF129", "FFA129", "S17.4", "SM17.4", "C117", "CA117", "O103"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transition-behavior"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-08-06"
        },
        description: "The transition-behavior CSS property specifies whether transitions will be started for properties whose animation behavior is discrete."
      }, {
        name: "translate",
        syntax: "none | <length-percentage> [ <length-percentage> <length>? ]?",
        relevance: 54,
        browsers: ["E104", "FF72", "FFA79", "S14.1", "SM14.5", "C104", "CA104", "O90"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/translate"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-08-05",
          baseline_high_date: "2025-02-05"
        },
        description: "The translate CSS property allows you to specify translation transforms individually and independently of the transform property. This maps better to typical user interface usage, and saves having to remember the exact order of transform functions to specify in the transform value."
      }, {
        name: "trigger-scope",
        syntax: "none | all | <dashed-ident>#",
        relevance: 50,
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "vector-effect",
        syntax: "none | non-scaling-stroke | non-scaling-size | non-rotation | fixed-position",
        values: [{
          name: "none",
          browsers: ["E79", "FF15", "FFA15", "S5.1", "SM5", "C6", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "non-scaling-stroke",
          browsers: ["E79", "FF15", "FFA15", "S5.1", "SM5", "C6", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "non-scaling-size"
        }, {
          name: "non-rotation"
        }, {
          name: "fixed-position"
        }],
        relevance: 50,
        browsers: ["E79", "FF15", "FFA15", "S5.1", "SM5", "C6", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/vector-effect"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "The vector-effect CSS property suppresses specific transformation effects in SVG, thus permitting effects like a road on a map staying the same width no matter how the map is zoomed, or allowing a diagram key to retain its position and size regardless of other transforms. It can only be used with SVG elements that accept the vector-effect attribute. When used, the CSS value overrides any values of the element's vector-effect attribute."
      }, {
        name: "view-timeline",
        syntax: "[ <'view-timeline-name'> [ <'view-timeline-axis'> || <'view-timeline-inset'> ]? ]#",
        relevance: 51,
        browsers: ["E115", "S26", "SM26", "C115", "CA115", "O101"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline"
        }],
        baseline: {
          status: "false"
        },
        description: "The view-timeline CSS shorthand property is used to define a named view progress timeline, which is progressed through based on the change in visibility of an element (known as the subject) inside a scrollable element (scroller). view-timeline is set on the subject."
      }