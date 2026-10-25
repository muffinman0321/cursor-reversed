atDirectives: [{
        name: "@charset",
        browsers: ["E12", "FF1.5", "FFA4", "S4", "SM4", "C2", "CA18", "IE5.5", "O9"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@charset"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Defines character set of the document."
      }, {
        name: "@counter-style",
        browsers: ["E91", "FF33", "FFA33", "S17", "SM17", "C91", "CA91", "O77"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@counter-style"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2023-09-18"
        },
        description: "Defines a custom counter style."
      }, {
        name: "@font-face",
        browsers: ["E12", "FF3.5", "FFA4", "S3.1", "SM2", "C1", "CA18", "IE4", "O10"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-face"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Allows for linking to fonts that are automatically activated when needed. This permits authors to work around the limitation of 'web-safe' fonts, allowing for consistent rendering independent of the fonts available in a given user's environment."
      }, {
        name: "@font-feature-values",
        browsers: ["E111", "FF34", "FFA34", "S9.1", "SM9.3", "C111", "CA111", "O97"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-feature-values"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2023-03-13",
          baseline_high_date: "2025-09-13"
        },
        description: "Defines named values for the indices used to select alternate glyphs for a given font family."
      }, {
        name: "@import",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE5.5", "O3.5"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@import"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Includes content of another file."
      }, {
        name: "@keyframes",
        browsers: ["E12", "FF16", "FFA16", "S9", "SM9", "C43", "CA43", "IE10", "O30"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@keyframes"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "Defines set of animation key frames."
      }, {
        name: "@layer",
        browsers: ["E99", "FF97", "FFA97", "S15.4", "SM15.4", "C99", "CA99", "O85"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@layer"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-03-14",
          baseline_high_date: "2024-09-14"
        },
        description: "Declare a cascade layer and the order of precedence in case of multiple cascade layers."
      }, {
        name: "@media",
        browsers: ["E12", "FF1", "FFA4", "S3", "SM1", "C1", "CA18", "IE6", "O9.2"],
        descriptors: [{
          name: "-webkit-device-pixel-ratio",
          references: [{
            name: "W3C Reference",
            url: "https://compat.spec.whatwg.org/#descdef-media--webkit-device-pixel-ratio"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/-webkit-device-pixel-ratio"
          }],
          type: "range",
          syntax: "<number>",
          description: "The -webkit-device-pixel-ratio is a non-standard Boolean CSS media feature which is an alternative to the standard resolution media feature.",
          browsers: ["E12", "FF63", "FFA63", "S3", "SM1", "C1", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2018-10-23",
            baseline_high_date: "2021-04-23"
          }
        }, {
          name: "-webkit-transform-3d",
          references: [{
            name: "W3C Reference",
            url: "https://compat.spec.whatwg.org/#descdef-media--webkit-transform-3d"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/-webkit-transform-3d"
          }],
          type: "discrete",
          syntax: "<mq-boolean>",
          description: "The -webkit-transform-3d Boolean CSS media feature is a WebKit extension whose value is true if vendor-prefixed CSS 3D transforms are supported.",
          browsers: ["E12", "FF49", "FFA49", "S4", "SM3.2", "C2", "CA18", "O15"],
          baseline: {
            status: "high",
            baseline_low_date: "2016-09-20",
            baseline_high_date: "2019-03-20"
          }
        }, {
          name: "any-hover",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-any-hover"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-hover"
          }],
          type: "discrete",
          syntax: "none | hover",
          values: [{
            name: "none"
          }, {
            name: "hover"
          }],
          description: "The any-hover CSS media feature can be used to test whether any available input mechanism can hover over elements.",
          browsers: ["E16", "FF64", "FFA64", "S9", "SM9", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2018-12-11",
            baseline_high_date: "2021-06-11"
          }
        }, {
          name: "any-pointer",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-any-pointer"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/any-pointer"
          }],
          type: "discrete",
          syntax: "none | coarse | fine",
          values: [{
            name: "none"
          }, {
            name: "coarse"
          }, {
            name: "fine"
          }],
          description: "The any-pointer CSS media feature tests whether the user has any pointing device (such as a mouse), and if so, how accurate it is.",
          browsers: ["E12", "FF64", "FFA64", "S9", "SM9", "C41", "CA41", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2018-12-11",
            baseline_high_date: "2021-06-11"
          }
        }, {
          name: "aspect-ratio",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-aspect-ratio"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/aspect-ratio"
          }],
          type: "range",
          syntax: "<ratio>",
          description: "The aspect-ratio CSS media feature can be used to test the aspect ratio of the viewport.",
          browsers: ["E12", "FF3.5", "FFA4", "S5", "SM4.2", "C3", "CA18", "IE9", "O10"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "color",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-color"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/color"
          }],
          type: "range",
          syntax: "<integer>",
          description: "The color CSS media feature can be used to test the number of bits per color component (red, green, blue) of the output device.",
          browsers: ["E12", "FF2", "FFA4", "S3", "SM1", "C1", "CA18", "IE9", "O10"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "color-gamut",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-color-gamut"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/color-gamut"
          }],
          type: "discrete",
          syntax: "srgb | p3 | rec2020",
          values: [{
            name: "srgb"
          }, {
            name: "p3"
          }, {
            name: "rec2020"
          }],
          description: "The color-gamut CSS media feature is used to apply CSS styles based on the approximate range of color gamut supported by the user agent and the output device.",
          browsers: ["E79", "FF110", "FFA110", "S10", "SM10", "C58", "CA58", "O45"],
          baseline: {
            status: "high",
            baseline_low_date: "2023-02-14",
            baseline_high_date: "2025-08-14"
          }
        }, {
          name: "color-index",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-color-index"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/color-index"
          }],
          type: "range",
          syntax: "<integer>",
          description: "The color-index CSS media feature can be used to test the number of entries in the output device's color lookup table.",
          browsers: ["E79", "S8", "SM8", "C29", "CA29", "O16"],
          baseline: {
            status: "false"
          }
        }, {
          name: "device-aspect-ratio",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-device-aspect-ratio"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/device-aspect-ratio"
          }],
          type: "range",
          syntax: "<ratio>",
          description: "The device-aspect-ratio CSS media feature can be used to test the width-to-height aspect ratio of an output device.",
          status: "obsolete",
          browsers: ["E12", "FF2", "FFA4", "S3", "SM1", "C1", "CA18", "IE9", "O10"],
          baseline: {
            status: "false"
          }
        }, {
          name: "device-height",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-device-height"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/device-height"
          }],
          type: "range",
          syntax: "<length>",
          description: "The device-height CSS media feature can be used to test the height of an output device's rendering surface.",
          status: "obsolete",
          browsers: ["E12", "FF2", "FFA4", "S3", "SM1", "C1", "CA18", "IE9", "O10"],
          baseline: {
            status: "false"
          }
        }, {
          name: "device-width",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-device-width"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/device-width"
          }],
          type: "range",
          syntax: "<length>",
          description: "The device-width CSS media feature can be used to test the width of an output device's rendering surface.",
          status: "obsolete",
          browsers: ["E12", "FF2", "FFA4", "S3", "SM1", "C1", "CA18", "IE9", "O10"],
          baseline: {
            status: "false"
          }
        }, {
          name: "display-mode",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-display-mode"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/display-mode"
          }],
          type: "discrete",
          syntax: "fullscreen | standalone | minimal-ui | browser | picture-in-picture",
          values: [{
            name: "fullscreen"
          }, {
            name: "standalone"
          }, {
            name: "minimal-ui"
          }, {
            name: "browser"
          }, {
            name: "picture-in-picture"
          }],
          description: "The display-mode CSS media feature can be used to test whether a web app is being displayed in a normal browser tab or in some alternative way, such as a standalone app or fullscreen mode.",
          browsers: ["E79", "FF47", "FFA47", "S13", "SM12.2", "C42", "CA42", "O29"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "dynamic-range",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-dynamic-range"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/dynamic-range"
          }],
          type: "discrete",
          syntax: "standard | high",
          values: [{
            name: "standard"
          }, {
            name: "high"
          }],
          description: "The dynamic-range CSS media feature can be used to test the combination of brightness, contrast ratio, and color depth that are supported by the user agent and the output device.",
          browsers: ["E98", "FF100", "FFA100", "S13.1", "SM13.4", "C98", "CA98", "O84"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-05-03",
            baseline_high_date: "2024-11-03"
          }
        }, {
          name: "environment-blending",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-environment-blending"
          }],
          type: "discrete",
          syntax: "opaque | additive | subtractive",
          values: [{
            name: "opaque"
          }, {
            name: "additive"
          }, {
            name: "subtractive"
          }],
          description: ""
        }, {
          name: "forced-colors",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-forced-colors"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/forced-colors"
          }],
          type: "discrete",
          syntax: "none | active",
          values: [{
            name: "none"
          }, {
            name: "active"
          }],
          description: "The forced-colors CSS media feature is used to detect if the user agent has enabled a forced colors mode where it enforces a user-chosen limited color palette on the page. An example of a forced colors mode is Windows High Contrast mode.",
          browsers: ["E79", "FF89", "FFA89", "S16", "SM16", "C89", "CA89", "O75"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          }
        }, {
          name: "grid",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-grid"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/grid"
          }],
          type: "discrete",
          syntax: "<mq-boolean>",
          description: "The grid CSS media feature can be used to test whether the output device uses a grid-based screen.",
          browsers: ["E12", "FF2", "FFA4", "S3", "SM1", "C1", "CA18", "IE10", "O10"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "height",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-height"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/height"
          }],
          type: "range",
          syntax: "<length>",
          description: "The height CSS media feature can be used to apply styles based on the height of the viewport (or the page box, for paged media).",
          browsers: ["E12", "FF2", "FFA4", "S3", "SM1", "C1", "CA18", "IE9", "O10"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "horizontal-viewport-segments",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-horizontal-viewport-segments"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/horizontal-viewport-segments"
          }],
          type: "range",
          syntax: "<integer>",
          description: "Detects whether the device has a specified number of viewport segments laid out horizontally (side by side).",
          status: "experimental",
          browsers: ["E138", "C138", "CA138", "O122"],
          baseline: {
            status: "false"
          }
        }, {
          name: "hover",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-hover"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/hover"
          }],
          type: "discrete",
          syntax: "none | hover",
          values: [{
            name: "none"
          }, {
            name: "hover"
          }],
          description: "The hover CSS media feature can be used to test whether the user's primary input mechanism can hover over elements.",
          browsers: ["E12", "FF64", "FFA64", "S9", "SM9", "C38", "CA50", "O25"],
          baseline: {
            status: "high",
            baseline_low_date: "2018-12-11",
            baseline_high_date: "2021-06-11"
          }
        }, {
          name: "inverted-colors",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-inverted-colors"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/inverted-colors"
          }],
          type: "discrete",
          syntax: "none | inverted",
          values: [{
            name: "none"
          }, {
            name: "inverted"
          }],
          description: "The inverted-colors CSS media feature is used to test if the user agent or the underlying operating system has inverted all colors.",
          browsers: ["S9.1", "SM10"],
          baseline: {
            status: "false"
          }
        }, {
          name: "monochrome",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-monochrome"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/monochrome"
          }],
          type: "range",
          syntax: "<integer>",
          description: "The monochrome CSS media feature can be used to test the number of bits per pixel in the monochrome frame buffer of the output device.",
          browsers: ["E79", "FF2", "FFA4", "S3", "SM1", "C1", "CA18", "O10"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "nav-controls",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-nav-controls"
          }],
          type: "discrete",
          syntax: "none | back",
          values: [{
            name: "none"
          }, {
            name: "back"
          }],
          description: ""
        }, {
          name: "orientation",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-orientation"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/orientation"
          }],
          type: "discrete",
          syntax: "portrait | landscape",
          values: [{
            name: "portrait"
          }, {
            name: "landscape"
          }],
          description: "The orientation CSS media feature can be used to test the orientation of the viewport (or the page box, for paged media).",
          browsers: ["E12", "FF2", "FFA4", "S5", "SM4.2", "C3", "CA18", "IE9", "O10.6"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "overflow-block",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-overflow-block"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/overflow-block"
          }],
          type: "discrete",
          syntax: "none | scroll | paged",
          values: [{
            name: "none"
          }, {
            name: "scroll"
          }, {
            name: "paged"
          }],
          description: "The overflow-block CSS media feature can be used to test how the output device handles content that overflows the initial containing block along the block axis.",
          browsers: ["E113", "FF66", "FFA66", "S17", "SM17", "C113", "CA113", "O99"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-09-18"
          }
        }, {
          name: "overflow-inline",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-overflow-inline"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/overflow-inline"
          }],
          type: "discrete",
          syntax: "none | scroll",
          values: [{
            name: "none"
          }, {
            name: "scroll"
          }],
          description: "The overflow-inline CSS media feature can be used to test how the output device handles content that overflows the initial containing block along the inline axis.",
          browsers: ["E113", "FF66", "FFA66", "S17", "SM17", "C113", "CA113", "O99"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-09-18"
          }
        }, {
          name: "pointer",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-pointer"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/pointer"
          }],
          type: "discrete",
          syntax: "none | coarse | fine",
          values: [{
            name: "none"
          }, {
            name: "coarse"
          }, {
            name: "fine"
          }],
          description: "The pointer CSS media feature tests whether the user has a pointing device (such as a mouse), and if so, how accurate the primary pointing device is.",
          browsers: ["E12", "FF64", "FFA64", "S9", "SM9", "C41", "CA50", "O28"],
          baseline: {
            status: "high",
            baseline_low_date: "2018-12-11",
            baseline_high_date: "2021-06-11"
          }
        }, {
          name: "prefers-color-scheme",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-prefers-color-scheme"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme"
          }],
          type: "discrete",
          syntax: "light | dark",
          values: [{
            name: "light"
          }, {
            name: "dark"
          }],
          description: "The prefers-color-scheme CSS media feature is used to detect if a user has requested light or dark color themes.",
          browsers: ["E79", "FF67", "FFA67", "S12.1", "SM13", "C76", "CA76", "O62"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "prefers-contrast",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-prefers-contrast"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-contrast"
          }],
          type: "discrete",
          syntax: "no-preference | less | more | custom",
          values: [{
            name: "no-preference"
          }, {
            name: "less"
          }, {
            name: "more"
          }, {
            name: "custom"
          }],
          description: "The prefers-contrast CSS media feature is used to detect whether the user has requested the web content to be presented with a lower or higher contrast.",
          browsers: ["E96", "FF101", "FFA101", "S14.1", "SM14.5", "C96", "CA96", "O82"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-05-31",
            baseline_high_date: "2024-11-30"
          }
        }, {
          name: "prefers-reduced-data",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-prefers-reduced-data"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-data"
          }],
          type: "discrete",
          syntax: "no-preference | reduce",
          values: [{
            name: "no-preference"
          }, {
            name: "reduce"
          }],
          description: "The prefers-reduced-data CSS media feature is used to detect if the user has requested the web content that consumes less internet traffic.",
          status: "experimental",
          browsers: ["O71"],
          baseline: {
            status: "false"
          }
        }, {
          name: "prefers-reduced-motion",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-prefers-reduced-motion"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion"
          }],
          type: "discrete",
          syntax: "no-preference | reduce",
          values: [{
            name: "no-preference"
          }, {
            name: "reduce"
          }],
          description: "The prefers-reduced-motion CSS media feature is used to detect if a user has enabled a setting on their device to minimize the amount of non-essential motion. The setting is used to convey to the browser on the device that the user prefers an interface that removes, reduces, or replaces motion-based animations.",
          browsers: ["E79", "FF63", "FFA64", "S10.1", "SM10.3", "C74", "CA74", "O62"],
          baseline: {
            status: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "prefers-reduced-transparency",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-prefers-reduced-transparency"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-transparency"
          }],
          type: "discrete",
          syntax: "no-preference | reduce",
          values: [{
            name: "no-preference"
          }, {
            name: "reduce"
          }],
          description: "The prefers-reduced-transparency CSS media feature is used to detect if a user has enabled a setting on their device to reduce the transparent or translucent layer effects used on the device. Switching on such a setting can help improve contrast and readability for some users.",
          status: "experimental",
          browsers: ["E118", "C118", "CA118", "O104"],
          baseline: {
            status: "false"
          }
        }, {
          name: "resolution",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-resolution"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/resolution"
          }],
          type: "range",
          syntax: "<resolution> | infinite",
          description: "The resolution CSS media feature can be used to test the pixel density of the output device.",
          browsers: ["E12", "FF8", "FFA8", "S16", "SM16", "C29", "CA29", "IE9", "O16"],
          baseline: {
            status: "high",
            baseline_low_date: "2022-09-12",
            baseline_high_date: "2025-03-12"
          }
        }, {
          name: "scan",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-scan"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/scan"
          }],
          type: "discrete",
          syntax: "interlace | progressive",
          values: [{
            name: "interlace"
          }, {
            name: "progressive"
          }],
          description: "The scan CSS media feature is used to apply CSS styles based on the scanning process of the output device.",
          browsers: ["E104", "FF63", "FFA63", "S16.4", "SM16.4", "C104", "CA104", "O90"],
          baseline: {
            status: "high",
            baseline_low_date: "2023-03-27",
            baseline_high_date: "2025-09-27"
          }
        }, {
          name: "scripting",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-scripting"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/scripting"
          }],
          type: "discrete",
          syntax: "none | initial-only | enabled",
          values: [{
            name: "none"
          }, {
            name: "initial-only"
          }, {
            name: "enabled"
          }],
          description: "The scripting CSS media feature can be used to test whether scripting (such as JavaScript) is available.",
          browsers: ["E120", "FF113", "FFA113", "S17", "SM17", "C120", "CA120", "O106"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-12-07"
          }
        }, {
          name: "shape",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/css-round-display-1/#descdef-media-shape"
          }],
          type: "discrete",
          syntax: "rect | round",
          values: [{
            name: "rect"
          }, {
            name: "round"
          }],
          description: "The shape CSS media feature can be used to test the shape of the device to distinguish rectangular and round displays."
        }, {
          name: "update",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-update"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/update"
          }],
          type: "discrete",
          syntax: "none | slow | fast",
          values: [{
            name: "none"
          }, {
            name: "slow"
          }, {
            name: "fast"
          }],
          description: "The update CSS media feature can be used to test how frequently (if at all) the output device is able to modify the appearance of content once rendered.",
          browsers: ["E113", "FF102", "FFA102", "S17", "SM17", "C113", "CA113", "O99"],
          baseline: {
            status: "low",
            baseline_low_date: "2023-09-18"
          }
        }, {
          name: "vertical-viewport-segments",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-vertical-viewport-segments"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/vertical-viewport-segments"
          }],
          type: "range",
          syntax: "<integer>",
          description: "Detects whether the device has a specified number of viewport segments laid out vertically (top to bottom)",
          status: "experimental",
          browsers: ["E138", "C138", "CA138", "O122"],
          baseline: {
            status: "false"
          }
        }, {
          name: "video-color-gamut",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-video-color-gamut"
          }],
          type: "discrete",
          syntax: "srgb | p3 | rec2020",
          values: [{
            name: "srgb"
          }, {
            name: "p3"
          }, {
            name: "rec2020"
          }],
          description: ""
        }, {
          name: "video-dynamic-range",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-video-dynamic-range"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/video-dynamic-range"
          }],
          type: "discrete",
          syntax: "standard | high",
          values: [{
            name: "standard"
          }, {
            name: "high"
          }],
          description: "The video-dynamic-range CSS media feature can be used to test the combination of brightness, contrast ratio, and color depth that are supported by the video plane of the user agent and the output device.",
          browsers: ["FF100", "FFA100", "O84"],
          baseline: {
            status: "false"
          }
        }, {
          name: "width",
          references: [{
            name: "W3C Reference",
            url: "https://drafts.csswg.org/mediaqueries-5/#descdef-media-width"
          }, {
            name: "MDN Reference",
            url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media/width"
          }],
          type: "range",
          syntax: "<length>",
          description: "The width CSS media feature can be used to test the width of the viewport (or the page box, for paged media).",
          browsers: ["E12", "FF2", "FFA4", "S3", "SM1", "C1", "CA18", "IE9", "O10"],
          baseline: {
            status: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@media"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Defines a stylesheet for a particular media type."
      }, {
        name: "@-moz-document",
        browsers: ["FF1.8"],
        description: "Gecko-specific at-rule that restricts the style rules contained within it based on the URL of the document."
      }, {
        name: "@-moz-keyframes",
        browsers: ["FF5"],
        description: "Defines set of animation key frames."
      }, {
        name: "@-ms-viewport",
        browsers: ["E", "IE10"],
        description: "Specifies the size, zoom factor, and orientation of the viewport."
      }, {
        name: "@namespace",
        browsers: ["E12", "FF1", "FFA4", "S1", "SM1", "C1", "CA18", "IE9", "O8"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@namespace"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        },
        description: "Declares a prefix and associates it with a namespace name."
      }, {
        name: "@-o-keyframes",
        browsers: ["O12"],
        description: "Defines set of animation key frames."
      }, {
        name: "@-o-viewport",
        browsers: ["O11"],
        description: "Specifies the size, zoom factor, and orientation of the viewport."
      }, {
        name: "@page",
        browsers: ["E12", "FF19", "FFA19", "S18.2", "SM18.2", "C2", "CA18", "IE8", "O6"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@page"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-12-11"
        },
        description: "Directive defines various page parameters."
      }, {
        name: "@property",
        browsers: ["E85", "FF128", "FFA128", "S16.4", "SM16.4", "C85", "CA85", "O71"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@property"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-07-09"
        },
        description: "Describes the aspect of custom properties and variables."
      }, {
        name: "@supports",
        browsers: ["E12", "FF22", "FFA22", "S9", "SM9", "C28", "CA28", "O12.1"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@supports"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2015-09-30",
          baseline_high_date: "2018-03-30"
        },
        description: "A conditional group rule whose condition tests whether the user agent supports CSS property:value pairs."
      }, {
        name: "@-webkit-keyframes",
        browsers: ["C", "S4"],
        description: "Defines set of animation key frames."
      }, {
        name: "@container",
        description: "The @container CSS at-rule is a conditional group rule that applies styles to a containment context.",
        browsers: ["E105", "FF110", "FFA110", "S16", "SM16", "C105", "CA105", "O91"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@container"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2023-02-14",
          baseline_high_date: "2025-08-14"
        }
      }, {
        name: "@document",
        description: "The @document CSS at-rule restricts the style rules contained within it based on the URL of the document. It is designed primarily for user-defined style sheets (see userchrome.org for more information), though it can be used on author-defined style sheets, too.",
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@document"
        }],
        baseline: {
          status: "false"
        }
      }, {
        name: "@font-palette-values",
        description: "The @font-palette-values CSS at-rule allows you to customize the default values of font-palette created by the font-maker.",
        browsers: ["E101", "FF107", "FFA107", "S15.4", "SM15.4", "C101", "CA101", "O87"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@font-palette-values"
        }],
        baseline: {
          status: "high",
          baseline_low_date: "2022-11-15",
          baseline_high_date: "2025-05-15"
        }
      }, {
        name: "@position-try",
        description: "The @position-try CSS at-rule is used to define a custom position try fallback option, which can be used to define positioning and alignment for anchor-positioned elements. One or more sets of position try fallback options can be applied to the anchored element via the position-try-fallbacks property or position-try shorthand. When the positioned element is moved to a position where it starts to overflow its containing block or the viewport, the browser will select the first position try fallback option it finds that places the positioned element fully back on-screen.",
        browsers: ["E125", "FF147", "FFA147", "S26", "SM26", "C125", "CA125", "O111"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@position-try"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2026-01-13"
        }
      }, {
        name: "@scope",
        description: "The @scope CSS at-rule enables you to select elements in specific DOM subtrees, targeting elements precisely without writing overly-specific selectors that are hard to override, and without coupling your selectors too tightly to the DOM structure.",
        browsers: ["E118", "FF146", "FFA146", "S17.4", "SM17.4", "C118", "CA118", "O104"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@scope"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2025-12-09"
        }
      }, {
        name: "@starting-style",
        description: "The @starting-style CSS at-rule is used to define starting values for properties set on an element that you want to transition from when the element receives its first style update, i.e., when an element is first displayed on a previously loaded page.",
        browsers: ["E117", "FF129", "FFA129", "S17.5", "SM17.5", "C117", "CA117", "O103"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@starting-style"
        }],
        baseline: {
          status: "low",
          baseline_low_date: "2024-08-06"
        }
      }, {
        name: "@view-transition",
        description: "The @view-transition CSS at-rule is used to opt in the current and destination documents to undergo a view transition, in the case of a cross-document navigation.",
        browsers: ["E126", "S18.2", "SM18.2", "C126", "CA126", "O112"],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@view-transition"
        }],
        baseline: {
          status: "false"
        }
      }]