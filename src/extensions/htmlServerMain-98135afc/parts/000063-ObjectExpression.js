{
        name: "view-timeline-axis",
        syntax: "[ block | inline | x | y ]#",
        relevance: 50,
        browsers: ["E115", "S26", "SM26", "C115", "CA115", "O101"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline-axis"
        }],
        baseline: {
          status: "false"
        },
        description: "The view-timeline-axis CSS property is used to specify the scrollbar direction that will be used to provide the timeline for a named view progress timeline animation, which is progressed through based on the change in visibility of an element (known as the subject) inside a scrollable element (scroller). view-timeline-axis is set on the subject. See CSS scroll-driven animations for more details."
      }, {
        name: "view-timeline-inset",
        syntax: "[ [ auto | <length-percentage> ]{1,2} ]#",
        relevance: 50,
        browsers: ["E115", "S26", "SM26", "C115", "CA115", "O101"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline-inset"
        }],
        baseline: {
          status: "false"
        },
        description: "The view-timeline-inset CSS property is used to specify one or two values representing an adjustment to the position of the scrollport (see Scroll container for more details) in which the subject element of a named view progress timeline animation is deemed to be visible. Put another way, this allows you to specify start and/or end inset (or outset) values that offset the position of the timeline."
      }, {
        name: "view-timeline-name",
        syntax: "[ none | <dashed-ident> ]#",
        relevance: 50,
        browsers: ["E115", "S26", "SM26", "C115", "CA115", "O101"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-timeline-name"
        }],
        baseline: {
          status: "false"
        },
        description: "The view-timeline-name CSS property is used to define the name of a named view progress timeline, which is progressed through based on the change in visibility of an element (known as the subject) inside a scrollable element (scroller). view-timeline is set on the subject."
      }, {
        name: "view-transition-class",
        syntax: "none | <custom-ident>+",
        relevance: 50,
        browsers: ["E125", "FF144", "FFA144", "S18.2", "SM18.2", "C125", "CA125", "O111"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-transition-class"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-10-14"
        },
        description: "The view-transition-class CSS property provides the selected elements with an identifying class (a custom-ident), providing an additional method of styling the view transitions for those elements."
      }, {
        name: "view-transition-name",
        syntax: "none | <custom-ident> | match-element",
        relevance: 56,
        browsers: ["E111", "FF144", "FFA144", "S18", "SM18", "C111", "CA111", "O97"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/view-transition-name"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-10-14"
        },
        description: "The view-transition-name CSS property provides the selected element with a distinct identifying name (a custom-ident) and causes it to participate in a separate view transition from the root view transition \u2014 or no view transition if the none value is specified."
      }, {
        name: "white-space",
        syntax: "normal | pre | pre-wrap | pre-line | <'white-space-collapse'> || <'text-wrap-mode'>",
        relevance: 90,
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE5.5", "O4"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Specifies how whitespace is handled in an element."
      }, {
        name: "white-space-collapse",
        syntax: "collapse | preserve | preserve-breaks | preserve-spaces | break-spaces",
        values: [{
          name: "collapse",
          browsers: ["E114", "FF124", "FFA124", "S17.4", "SM17.4", "C114", "CA114", "O100"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-03-19"
          }
        }, {
          name: "preserve",
          browsers: ["E114", "FF124", "FFA124", "S17.4", "SM17.4", "C114", "CA114", "O100"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-03-19"
          }
        }, {
          name: "preserve-breaks",
          browsers: ["E114", "FF124", "FFA124", "S17.4", "SM17.4", "C114", "CA114", "O100"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-03-19"
          }
        }, {
          name: "preserve-spaces",
          browsers: ["FF124", "FFA124"],
          baseline: {
            status: "false"
          }
        }, {
          name: "break-spaces",
          browsers: ["E114", "FF124", "FFA124", "S17.4", "SM17.4", "C114", "CA114", "O100"],
          baseline: {
            status: "low",
            baseline_low_date: "2024-03-19"
          }
        }],
        relevance: 50,
        browsers: ["E114", "FF124", "FFA124", "S17.4", "SM17.4", "C114", "CA114", "O100"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/white-space-collapse"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-03-19"
        },
        description: "The white-space-collapse CSS property controls how white space inside an element is collapsed."
      }, {
        name: "x",
        syntax: "<length> | <percentage>",
        relevance: 50,
        browsers: ["E79", "FF69", "FFA79", "S9", "SM9", "C42", "CA42", "O29"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/x"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        },
        description: "The x CSS property defines the x-axis coordinate of the top left corner of the SVG rect shape, image image, foreignObject viewport or nested svg viewport relative to the nearest <svg> ancestor's user coordinate system. If present, it overrides the element's x attribute."
      }, {
        name: "y",
        syntax: "<length> | <percentage>",
        relevance: 50,
        browsers: ["E79", "FF69", "FFA79", "S9", "SM9", "C42", "CA42", "O29"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/y"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        },
        description: "The y CSS property defines the y-axis coordinate of the top left corner of the SVG rect shape, image image, foreignObject viewport and nested svg viewport relative to the nearest <svg> ancestor's user coordinate system. If present, it overrides the element's y attribute."
      }, {
        name: "ascent-override",
        atRule: "@font-face",
        syntax: "normal | <percentage>",
        relevance: 51,
        description: "Describes the ascent metric of a font."
      }, {
        name: "descent-override",
        atRule: "@font-face",
        syntax: "normal | <percentage>",
        relevance: 51,
        description: "Describes the descent metric of a font."
      }, {
        name: "font-display",
        atRule: "@font-face",
        syntax: "auto | block | swap | fallback | optional",
        values: [{
          name: "auto"
        }, {
          name: "block"
        }, {
          name: "swap"
        }, {
          name: "fallback"
        }, {
          name: "optional"
        }],
        relevance: 77,
        description: "The font-display descriptor determines how a font face is displayed based on whether and when it is downloaded and ready to use."
      }, {
        name: "line-gap-override",
        atRule: "@font-face",
        syntax: "normal | <percentage>",
        relevance: 51,
        description: "Describes the line-gap metric of a font."
      }, {
        name: "size-adjust",
        atRule: "@font-face",
        syntax: "<percentage>",
        relevance: 51,
        description: "A multiplier for glyph outlines and metrics of a font."
      }, {
        name: "base-palette",
        atRule: "@font-palette-values",
        syntax: "light | dark | <integer [0,\u221E]>",
        relevance: 50,
        description: "The base-palette CSS descriptor is used to specify the name or index of a pre-defined palette to be used for creating a new palette. If the specified base-palette does not exist, then the palette defined at index 0 will be used."
      }, {
        name: "override-colors",
        atRule: "@font-palette-values",
        syntax: "[ <integer [0,\u221E]> <color> ]#",
        relevance: 50,
        description: "The override-colors CSS descriptor is used to override colors in the chosen base-palette for a color font."
      }, {
        name: "bleed",
        atRule: "@page",
        syntax: "auto | <length>",
        relevance: 50,
        description: "The bleed CSS at-rule descriptor, used with the @page at-rule, specifies the extent of the page bleed area outside the page box. This property only has effect if crop marks are enabled using the marks property."
      }, {
        name: "marks",
        atRule: "@page",
        syntax: "none | [ crop || cross ]",
        relevance: 50,
        description: "The marks CSS at-rule descriptor, used with the @page at-rule, adds crop and/or cross marks to the presentation of the document. Crop marks indicate where the page should be cut. Cross marks are used to align sheets."
      }, {
        name: "page-orientation",
        atRule: "@page",
        syntax: "upright | rotate-left | rotate-right",
        values: [{
          name: "upright"
        }, {
          name: "rotate-left"
        }, {
          name: "rotate-right"
        }],
        relevance: 50,
        description: "The page-orientation CSS descriptor for the @page at-rule controls the rotation of a printed page. It handles the flow of content across pages when the orientation of a page is changed. This behavior differs from the size descriptor in that a user can define the direction in which to rotate the page."
      }, {
        name: "inherits",
        atRule: "@property",
        syntax: "true | false",
        values: [{
          name: "true"
        }, {
          name: "false"
        }],
        relevance: 53,
        description: "Specifies the inherit flag of the custom property registration represented by the @property rule, controlling whether or not the property inherits by default."
      }, {
        name: "initial-value",
        atRule: "@property",
        syntax: "<declaration-value>?",
        relevance: 53,
        description: "Specifies the initial value of the custom property registration represented by the @property rule, controlling the property\u2019s initial value."
      }, {
        name: "syntax",
        atRule: "@property",
        syntax: "<string>",
        relevance: 53,
        description: "Specifies the syntax of the custom property registration represented by the @property rule, controlling how the property\u2019s value is parsed at computed value time."
      }, {
        name: "navigation",
        atRule: "@view-transition",
        syntax: "auto | none",
        values: [{
          name: "auto"
        }, {
          name: "none"
        }],
        relevance: 55,
        description: ""
      }, {
        name: "types",
        atRule: "@view-transition",
        syntax: "none | <custom-ident>+",
        relevance: 50,
        description: ""
      }