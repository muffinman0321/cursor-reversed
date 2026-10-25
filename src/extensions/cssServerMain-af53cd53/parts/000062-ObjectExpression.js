{
        name: "contain-intrinsic-size",
        syntax: "[ auto? [ none | <length> ] ]{1,2}",
        relevance: 54,
        browsers: ["E83", "FF107", "FFA107", "S17", "SM17", "C83", "CA83", "O69"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-size"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-09-18"
        },
        description: "Size of an element when the element is subject to size containment."
      }, {
        name: "contain-intrinsic-width",
        syntax: "auto? [ none | <length> ]",
        relevance: 50,
        browsers: ["E95", "FF107", "FFA107", "S17", "SM17", "C95", "CA95", "O81"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/contain-intrinsic-width"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-09-18"
        },
        description: "Width of an element when the element is subject to size containment."
      }, {
        name: "container",
        syntax: "<'container-name'> [ / <'container-type'> ]?",
        relevance: 54,
        browsers: ["E105", "FF110", "FFA110", "S16", "SM16", "C105", "CA105", "O91"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2023-02-14",
          baseline_high_date: "2025-08-14"
        },
        description: "The container shorthand CSS property establishes the element as a query container and specifies the name or name for the containment context used in a container query."
      }, {
        name: "container-name",
        syntax: "none | <custom-ident>+",
        relevance: 51,
        browsers: ["E105", "FF110", "FFA110", "S16", "SM16", "C105", "CA105", "O91"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-name"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2023-02-14",
          baseline_high_date: "2025-08-14"
        },
        description: "The container-name CSS property specifies a list of query container names used by the @container at-rule in a container query."
      }, {
        name: "container-type",
        syntax: "normal | [ [ size | inline-size ] || scroll-state ]",
        relevance: 56,
        browsers: ["E105", "FF110", "FFA110", "S16", "SM16", "C105", "CA105", "O91"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/container-type"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2023-02-14",
          baseline_high_date: "2025-08-14"
        },
        description: "The container-type CSS property is used to define the type of containment used in a container query."
      }, {
        name: "content-visibility",
        syntax: "visible | auto | hidden",
        values: [{
          name: "visible",
          browsers: ["E85", "FF125", "FFA125", "S18", "SM18", "C85", "CA85", "O71"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-09-16"
          }
        }, {
          name: "auto",
          browsers: ["E85", "FF125", "FFA125", "S26", "SM26", "C85", "CA85", "O71"],
          baseline: {
            status: "low",
            baseline_low_date: "2025-09-15"
          }
        }, {
          name: "hidden",
          browsers: ["E85", "FF125", "FFA125", "S18", "SM18", "C85", "CA85", "O71"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-09-16"
          }
        }],
        relevance: 54,
        browsers: ["E85", "FF125", "FFA125", "S18", "SM18", "C85", "CA85", "O71"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content-visibility"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-09-16"
        },
        description: "Controls whether or not an element renders its contents at all, along with forcing a strong set of containments, allowing user agents to potentially omit large swathes of layout and rendering work until it becomes needed."
      }, {
        name: "corner-block-end-shape",
        syntax: "<corner-shape-value>{1,2}",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-block-end-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-block-start-shape",
        syntax: "<corner-shape-value>{1,2}",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-block-start-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-bottom-shape",
        syntax: "<corner-shape-value>{1,2}",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-bottom-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-bottom-left-shape",
        syntax: "<corner-shape-value>",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-bottom-left-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-bottom-right-shape",
        syntax: "<corner-shape-value>",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-bottom-right-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-end-end-shape",
        syntax: "<corner-shape-value>",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-end-end-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-end-start-shape",
        syntax: "<corner-shape-value>",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-end-start-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-inline-end-shape",
        syntax: "<corner-shape-value>{1,2}",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-inline-end-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-inline-start-shape",
        syntax: "<corner-shape-value>{1,2}",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-inline-start-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-left-shape",
        syntax: "<corner-shape-value>{1,2}",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-left-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-right-shape",
        syntax: "<corner-shape-value>{1,2}",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-right-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-shape",
        syntax: "<corner-shape-value>{1,4}",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-start-start-shape",
        syntax: "<corner-shape-value>",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-start-start-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-start-end-shape",
        syntax: "<corner-shape-value>",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-start-end-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-top-shape",
        syntax: "<corner-shape-value>{1,2}",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-top-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-top-left-shape",
        syntax: "<corner-shape-value>",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-top-left-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "corner-top-right-shape",
        syntax: "<corner-shape-value>",
        relevance: 50,
        browsers: ["E139", "C139", "CA139", "O123"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-top-right-shape"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "counter-set",
        syntax: "[ <counter-name> <integer>? ]+ | none",
        relevance: 50,
        browsers: ["E85", "FF68", "FFA68", "S17.2", "SM17.2", "C85", "CA85", "O71"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/counter-set"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-12-11"
        },
        description: "The counter-set CSS property sets a CSS counter to a given value. It manipulates the value of existing counters, and will only create new counters if there isn't already a counter of the given name on the element."
      }, {
        name: "cx",
        syntax: "<length> | <percentage>",
        relevance: 52,
        browsers: ["E79", "FF69", "FFA79", "S9", "SM9", "C43", "CA43", "O30"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cx"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        },
        description: "The cx CSS property defines the x-axis center point of an SVG circle or ellipse element. If present, it overrides the element's cx attribute."
      }, {
        name: "cy",
        syntax: "<length> | <percentage>",
        relevance: 52,
        browsers: ["E79", "FF69", "FFA79", "S9", "SM9", "C43", "CA43", "O30"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/cy"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        },
        description: "The cy CSS property defines the y-axis center point of an SVG circle or ellipse elements. If present, it overrides the element's cy attribute."
      }, {
        name: "d",
        syntax: "none | path(<string>)",
        relevance: 50,
        browsers: ["E79", "FF97", "FFA97", "C52", "CA52", "O39"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/d"
        }],
        baseline: {
          status: "false"
        },
        description: "The d CSS property defines a path to be drawn by the SVG path element. If present, it overrides the element's d attribute."
      }, {
        name: "dominant-baseline",
        syntax: "auto | text-bottom | alphabetic | ideographic | middle | central | mathematical | hanging | text-top",
        values: [{
          name: "auto",
          browsers: ["E79", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "text-bottom"
        }, {
          name: "alphabetic",
          browsers: ["E79", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "ideographic",
          browsers: ["E79", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "middle",
          browsers: ["E79", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "central",
          browsers: ["E79", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "mathematical",
          browsers: ["E79", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "hanging",
          browsers: ["E79", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "text-top"
        }],
        relevance: 50,
        browsers: ["E79", "FF1", "FFA4", "S4", "SM3.2", "C1", "CA18", "O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/dominant-baseline"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        },
        description: "The dominant-baseline CSS property specifies the specific baseline used to align the box's text and inline-level contents. It also indicates the default alignment baseline of any boxes participating in baseline alignment in the box's alignment context. If present, it overrides the shape's dominant-baseline attribute."
      }, {
        name: "dynamic-range-limit",
        syntax: "standard | no-limit | constrained | <dynamic-range-limit-mix()>",
        relevance: 50,
        browsers: ["E136", "S26", "SM26", "C136", "CA136", "O121"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/dynamic-range-limit"
        }],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "field-sizing",
        syntax: "content | fixed",
        values: [{
          name: "content",
          browsers: ["E123", "S26.2", "SM26.2", "C123", "CA123", "O109"],
          baseline: {
            status: "false"
          }
        }, {
          name: "fixed",
          browsers: ["E123", "S26.2", "SM26.2", "C123", "CA123", "O109"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E123", "S26.2", "SM26.2", "C123", "CA123", "O109"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/field-sizing"
        }],
        baseline: {
          status: "false"
        },
        description: "The field-sizing CSS property enables you to control the sizing behavior of elements that are given a default preferred size, such as form control elements. This property enables you to override the default sizing behavior, allowing form controls to adjust in size to fit their contents."
      }, {
        name: "font-optical-sizing",
        syntax: "auto | none",
        values: [{
          name: "auto",
          browsers: ["E17", "FF62", "FFA62", "S13.1", "SM13.4", "C79", "CA79", "O66"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-03-24",
            baseline_high_date: "2022-09-24"
          }
        }, {
          name: "none",
          browsers: ["E17", "FF62", "FFA62", "S13.1", "SM13.4", "C79", "CA79", "O66"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-03-24",
            baseline_high_date: "2022-09-24"
          }
        }],
        relevance: 51,
        browsers: ["E17", "FF62", "FFA62", "S13.1", "SM13.4", "C79", "CA79", "O66"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-optical-sizing"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-03-24",
          baseline_high_date: "2022-09-24"
        },
        description: "The font-optical-sizing CSS property allows developers to control whether browsers render text with slightly differing visual representations to optimize viewing at different sizes, or not. This only works for fonts that have an optical size variation axis."
      }, {
        name: "font-palette",
        syntax: "normal | light | dark | <palette-identifier> | <palette-mix()>",
        relevance: 50,
        browsers: ["E101", "FF107", "FFA107", "S15.4", "SM15.4", "C101", "CA101", "O87"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-palette"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-11-15",
          baseline_high_date: "2025-05-15"
        },
        description: "The font-palette CSS property allows specifying one of the many palettes contained in a font that a user agent should use for the font. Users can also override the values in a palette or create a new palette by using the @font-palette-values at-rule."
      }, {
        name: "font-smooth",
        status: "nonstandard",
        syntax: "auto | never | always | <absolute-size> | <length>",
        relevance: 0,
        browsers: ["O15"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-smooth"
        }],
        baseline: {
          status: "false"
        },
        description: "The font-smooth CSS property controls the application of anti-aliasing when fonts are rendered."
      }, {
        name: "font-synthesis-position",
        status: "experimental",
        syntax: "auto | none",
        values: [{
          name: "auto",
          browsers: ["FF118", "FFA118"],
          baseline: {
            status: "false"
          }
        }, {
          name: "none",
          browsers: ["FF118", "FFA118"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["FF118", "FFA118"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-position"
        }],
        baseline: {
          status: "false"
        },
        description: 'The font-synthesis-position CSS property lets you specify whether or not a browser may synthesize the subscript and superscript "position" typefaces when they are missing in a font family, while using font-variant-position to set the positions.'
      }, {
        name: "font-synthesis-small-caps",
        syntax: "auto | none",
        values: [{
          name: "auto",
          browsers: ["E97", "FF111", "FFA111", "S16.4", "SM16.4", "C97", "CA97", "O83"],
          baseline: {
            status: "high",
            baseline_low_date: "2023-03-27",
            baseline_high_date: "2025-09-27"
          }
        }, {
          name: "none",
          browsers: ["E97", "FF111", "FFA111", "S16.4", "SM16.4", "C97", "CA97", "O83"],
          baseline: {
            status: "high",
            baseline_low_date: "2023-03-27",
            baseline_high_date: "2025-09-27"
          }
        }],
        relevance: 50,
        browsers: ["E97", "FF111", "FFA111", "S16.4", "SM16.4", "C97", "CA97", "O83"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-small-caps"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2023-03-27",
          baseline_high_date: "2025-09-27"
        },
        description: "The font-synthesis-small-caps CSS property lets you specify whether or not the browser may synthesize small-caps typeface when it is missing in a font family. Small-caps glyphs typically use the form of uppercase letters but are reduced to the size of lowercase letters."
      }, {
        name: "font-synthesis-style",
        syntax: "auto | none",
        values: [{
          name: "auto",
          browsers: ["E97", "FF111", "FFA111", "S16.4", "SM16.4", "C97", "CA97", "O83"],
          baseline: {
            status: "high",
            baseline_low_date: "2023-03-27",
            baseline_high_date: "2025-09-27"
          }
        }, {
          name: "none",
          browsers: ["E97", "FF111", "FFA111", "S16.4", "SM16.4", "C97", "CA97", "O83"],
          baseline: {
            status: "high",
            baseline_low_date: "2023-03-27",
            baseline_high_date: "2025-09-27"
          }
        }],
        relevance: 50,
        browsers: ["E97", "FF111", "FFA111", "S16.4", "SM16.4", "C97", "CA97", "O83"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-style"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2023-03-27",
          baseline_high_date: "2025-09-27"
        },
        description: "The font-synthesis-style CSS property lets you specify whether or not the browser may synthesize the oblique typeface when it is missing in a font family."
      }, {
        name: "font-synthesis-weight",
        syntax: "auto | none",
        values: [{
          name: "auto",
          browsers: ["E97", "FF111", "FFA111", "S16.4", "SM16.4", "C97", "CA97", "O83"],
          baseline: {
            status: "high",
            baseline_low_date: "2023-03-27",
            baseline_high_date: "2025-09-27"
          }
        }, {
          name: "none",
          browsers: ["E97", "FF111", "FFA111", "S16.4", "SM16.4", "C97", "CA97", "O83"],
          baseline: {
            status: "high",
            baseline_low_date: "2023-03-27",
            baseline_high_date: "2025-09-27"
          }
        }],
        relevance: 50,
        browsers: ["E97", "FF111", "FFA111", "S16.4", "SM16.4", "C97", "CA97", "O83"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis-weight"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2023-03-27",
          baseline_high_date: "2025-09-27"
        },
        description: "The font-synthesis-weight CSS property lets you specify whether or not the browser may synthesize the bold typeface when it is missing in a font family."
      }, {
        name: "font-variant-emoji",
        syntax: "normal | text | emoji | unicode",
        values: [{
          name: "normal",
          browsers: ["E131", "FF141", "FFA141", "C131", "CA131", "O116"],
          baseline: {
            status: "false"
          }
        }, {
          name: "text",
          browsers: ["E131", "FF141", "FFA141", "C131", "CA131", "O116"],
          baseline: {
            status: "false"
          }
        }, {
          name: "emoji",
          browsers: ["E131", "FF141", "FFA141", "C131", "CA131", "O116"],
          baseline: {
            status: "false"
          }
        }, {
          name: "unicode",
          browsers: ["E131", "FF141", "FFA141", "C131", "CA131", "O116"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 50,
        browsers: ["E131", "FF141", "FFA141", "C131", "CA131", "O116"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-emoji"
        }],
        baseline: {
          status: "false"
        },
        description: "The font-variant-emoji CSS property specifies the default presentation style for displaying emojis."
      }, {
        name: "font-variation-settings",
        atRule: "@font-face",
        syntax: "normal | [ <string> <number> ]#",
        relevance: 59,
        browsers: ["E17", "FF62", "FFA62", "S11", "SM11", "C62", "CA62", "O49"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variation-settings"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2018-09-05",
          baseline_high_date: "2021-03-05"
        },
        description: "The font-variation-settings CSS property provides low-level control over OpenType or TrueType font variations, by specifying the four letter axis names of the features you want to vary, along with their variation values."
      }, {
        name: "font-width",
        status: "experimental",
        syntax: "normal | <percentage [0,\u221E]> | ultra-condensed | extra-condensed | condensed | semi-condensed | semi-expanded | expanded | extra-expanded | ultra-expanded",
        relevance: 50,
        browsers: ["S18.4"],
        baseline: {
          status: "false"
        },
        description: ""
      }, {
        name: "forced-color-adjust",
        syntax: "auto | none | preserve-parent-color",
        values: [{
          name: "auto",
          browsers: ["E79", "FF113", "FFA113", "C89", "CA89", "O75"],
          baseline: {
            status: "false"
          }
        }, {
          name: "none",
          browsers: ["E79", "FF113", "FFA113", "C89", "CA89", "O75"],
          baseline: {
            status: "false"
          }
        }, {
          name: "preserve-parent-color",
          browsers: ["E106", "C106", "CA106", "O92"],
          baseline: {
            status: "false"
          }
        }],
        relevance: 59,
        browsers: ["E79", "FF113", "FFA113", "C89", "CA89", "IE10", "O75"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/forced-color-adjust"
        }],
        baseline: {
          status: "false"
        },
        description: "Allows authors to opt certain elements out of forced colors mode. This then restores the control of those values to CSS"
      }, {
        name: "gap",
        syntax: "<'row-gap'> <'column-gap'>?",
        relevance: 80,
        browsers: ["E16", "FF52", "FFA52", "S10.1", "SM10.3", "C57", "CA57", "O44"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/gap"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2017-10-17",
          baseline_high_date: "2020-04-17"
        },
        description: "The gap CSS property is a shorthand property for row-gap and column-gap specifying the gutters between grid rows and columns."
      }, {
        name: "hanging-punctuation",
        syntax: "none | [ first || [ force-end | allow-end ] || last ]",
        relevance: 50,
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hanging-punctuation"
        }],
        baseline: {
          status: "false"
        },
        description: "The hanging-punctuation CSS property specifies whether a punctuation mark should hang at the start or end of a line of text. Hanging punctuation may be placed outside the line box."
      }, {
        name: "hyphenate-character",
        syntax: "auto | <string>",
        relevance: 50,
        browsers: ["E106", "FF98", "FFA98", "S17", "SM17", "C106", "CA106", "O92"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphenate-character"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-09-18"
        },
        description: "A hyphenate character used at the end of a line."
      }, {
        name: "hyphenate-limit-chars",
        syntax: "[ auto | <integer> ]{1,3}",
        relevance: 50,
        browsers: ["E109", "FF137", "FFA137", "C109", "CA109", "O95"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/hyphenate-limit-chars"
        }],
        baseline: {
          status: "false"
        },
        description: "The hyphenate-limit-chars CSS property specifies the minimum word length to allow hyphenation of words as well as the minimum number of characters before and after the hyphen."
      }, {
        name: "image-resolution",
        status: "experimental",
        syntax: "[ from-image || <resolution> ] && snap?",
        relevance: 50,
        description: "The image-resolution property specifies the intrinsic resolution of all raster images used in or on the element. It affects both content images (e.g. replaced elements and generated content) and decorative images (such as background-image). The intrinsic resolution of an image is used to determine the image\u2019s intrinsic dimensions."
      }, {
        name: "initial-letter",
        syntax: "normal | [ <number> <integer>? ]",
        relevance: 50,
        browsers: ["E110", "C110", "CA110", "O96"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/initial-letter"
        }],
        baseline: {
          status: "false"
        },
        description: "The initial-letter CSS property specifies styling for dropped, raised, and sunken initial letters."
      }, {
        name: "initial-letter-align",
        status: "experimental",
        syntax: "[ auto | alphabetic | hanging | ideographic ]",
        relevance: 50,
        description: "The initial-letter-align CSS property specifies the alignment of initial letters within a paragraph."
      }, {
        name: "inset",
        syntax: "<'top'>{1,4}",
        relevance: 69,
        browsers: ["E87", "FF66", "FFA66", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The inset CSS property defines the logical block and inline start and end offsets of an element, which map to physical offsets depending on the element's writing mode, directionality, and text orientation. It corresponds to the top and bottom, or right and left properties depending on the values defined for writing-mode, direction, and text-orientation."
      }, {
        name: "inset-block",
        syntax: "<'top'>{1,2}",
        relevance: 54,
        browsers: ["E87", "FF63", "FFA63", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-block"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The inset-block CSS property defines the logical block start and end offsets of an element, which maps to physical offsets depending on the element's writing mode, directionality, and text orientation. It corresponds to the top and bottom, or right and left properties depending on the values defined for writing-mode, direction, and text-orientation."
      }, {
        name: "inset-block-end",
        syntax: "<'top'>",
        relevance: 53,
        browsers: ["E87", "FF63", "FFA63", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-block-end"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The inset-block-end CSS property defines the logical block end offset of an element, which maps to a physical offset depending on the element's writing mode, directionality, and text orientation. It corresponds to the top, right, bottom, or left property depending on the values defined for writing-mode, direction, and text-orientation."
      }, {
        name: "inset-block-start",
        syntax: "<'top'>",
        relevance: 55,
        browsers: ["E87", "FF63", "FFA63", "S14.1", "SM14.5", "C87", "CA87", "O73"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/inset-block-start"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2021-04-26",
          baseline_high_date: "2023-10-26"
        },
        description: "The inset-block-start CSS property defines the logical block start offset of an element, which maps to a physical offset depending on the element's writing mode, directionality, and text orientation. It corresponds to the top, right, bottom, or left property depending on the values defined for writing-mode, direction, and text-orientation."
      }