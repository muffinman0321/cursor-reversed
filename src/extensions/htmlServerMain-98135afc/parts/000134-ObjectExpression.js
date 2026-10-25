{
        name: "object",
        description: {
          kind: "markdown",
          value: "The object element can represent an external resource, which, depending on the type of the resource, will either be treated as an image, as a nested browsing context, or as an external resource to be processed by a plugin."
        },
        attributes: [{
          name: "data",
          description: {
            kind: "markdown",
            value: "The address of the resource as a valid URL. At least one of **data** and **type** must be defined."
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "type",
          description: {
            kind: "markdown",
            value: "The [content type](https://developer.mozilla.org/en-US/docs/Glossary/Content_type) of the resource specified by **data**. At least one of **data** and **type** must be defined."
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "typemustmatch",
          valueSet: "v",
          description: {
            kind: "markdown",
            value: "This Boolean attribute indicates if the **type** attribute and the actual [content type](https://developer.mozilla.org/en-US/docs/Glossary/Content_type) of the resource must match to be used."
          }
        }, {
          name: "name",
          description: {
            kind: "markdown",
            value: "The name of valid browsing context (HTML5), or the name of the control (HTML 4)."
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "usemap",
          description: {
            kind: "markdown",
            value: "A hash-name reference to a [`<map>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/map \"The HTML <map> element is used with <area> elements to define an image map (a clickable link area).\") element; that is a '#' followed by the value of a [`name`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/map#attr-name) of a map element."
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: !1
          }
        }, {
          name: "form",
          description: {
            kind: "markdown",
            value: 'The form element, if any, that the object element is associated with (its _form owner_). The value of the attribute must be an ID of a [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form "The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.") element in the same document.'
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "width",
          description: {
            kind: "markdown",
            value: "The width of the display resource, in [CSS pixels](https://drafts.csswg.org/css-values/#px). -- (Absolute values only. [NO percentages](https://html.spec.whatwg.org/multipage/embedded-content.html#dimension-attributes))"
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "height",
          description: {
            kind: "markdown",
            value: "The height of the displayed resource, in [CSS pixels](https://drafts.csswg.org/css-values/#px). -- (Absolute values only. [NO percentages](https://html.spec.whatwg.org/multipage/embedded-content.html#dimension-attributes))"
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "archive",
          description: "A space-separated list of URIs for archives of resources for the object.",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: !1
          }
        }, {
          name: "border",
          description: "The width of a border around the control, in pixels.",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: !1
          }
        }, {
          name: "classid",
          description: "The URI of the object's implementation. It can be used together with, or in place of, the **data** attribute.",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: !1
          }
        }, {
          name: "codebase",
          description: "The base path used to resolve relative URIs specified by **classid**, **data**, or **archive**. If not specified, the default is the base URI of the current document.",
          browsers: [],
          status: {
            baseline: !1
          }
        }, {
          name: "codetype",
          description: "The content type of the data specified by **classid**.",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: !1
          }
        }, {
          name: "declare",
          description: "The presence of this Boolean attribute makes this element a declaration only. The object must be instantiated by a subsequent `<object>` element. In HTML5, repeat the <object> element completely each that that the resource is reused.",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: !1
          }
        }, {
          name: "standby",
          description: "A message that the browser can show while loading the object's implementation and data.",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: !1
          }
        }, {
          name: "tabindex",
          description: "The position of the element in the tabbing navigation order for the current document."
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/object"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "param",
        description: {
          kind: "markdown",
          value: "The param element defines parameters for plugins invoked by object elements. It does not represent anything on its own."
        },
        void: !0,
        attributes: [{
          name: "name",
          description: {
            kind: "markdown",
            value: "Name of the parameter."
          }
        }, {
          name: "value",
          description: {
            kind: "markdown",
            value: "Specifies the value of the parameter."
          }
        }, {
          name: "type",
          description: 'Only used if the `valuetype` is set to "ref". Specifies the MIME type of values found at the URI specified by value.'
        }, {
          name: "valuetype",
          description: `Specifies the type of the \`value\` attribute. Possible values are:

*   data: Default value. The value is passed to the object's implementation as a string.
*   ref: The value is a URI to a resource where run-time values are stored.
*   object: An ID of another [\`<object>\`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/object "The HTML <object> element represents an external resource, which can be treated as an image, a nested browsing context, or a resource to be handled by a plugin.") in the same document.`
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/param"
        }]
      }, {
        name: "video",
        description: {
          kind: "markdown",
          value: "A video element is used for playing videos or movies, and audio files with captions."
        },
        attributes: [{
          name: "src",
          browsers: ["C3", "CA18", "E12", "FF3.5", "FFA4", "S3.1", "SM3"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "crossorigin",
          valueSet: "xo",
          browsers: ["C33", "CA33", "E18", "FF74", "FFA79", "S10", "SM10"],
          status: {
            baseline: "high",
            baseline_low_date: "2020-07-28",
            baseline_high_date: "2023-01-28"
          }
        }, {
          name: "poster",
          browsers: ["C3", "CA18", "E12", "FF3.6", "FFA4", "S3.1", "SM3"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "preload",
          valueSet: "pl",
          browsers: ["C3", "CA18", "E12", "FF4", "FFA4", "S3.1", "SM3"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "autoplay",
          valueSet: "v",
          description: {
            kind: "markdown",
            value: 'A Boolean attribute; if specified, the video automatically begins to play back as soon as it can do so without stopping to finish loading the data.\n**Note**: Sites that automatically play audio (or video with an audio track) can be an unpleasant experience for users, so it should be avoided when possible. If you must offer autoplay functionality, you should make it opt-in (requiring a user to specifically enable it). However, this can be useful when creating media elements whose source will be set at a later time, under user control.\n\nTo disable video autoplay, `autoplay="false"` will not work; the video will autoplay if the attribute is there in the `<video>` tag at all. To remove autoplay the attribute needs to be removed altogether.\n\nIn some browsers (e.g. Chrome 70.0) autoplay is not working if no `muted` attribute is present.'
          },
          browsers: ["C3", "CA18", "E12", "FF3.5", "FFA4", "S3.1", "SM10"],
          status: {
            baseline: "high",
            baseline_low_date: "2016-09-13",
            baseline_high_date: "2019-03-13"
          }
        }, {
          name: "mediagroup"
        }, {
          name: "loop",
          valueSet: "v",
          browsers: ["C3", "CA18", "E12", "FF11", "FFA14", "S3.1", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "muted",
          valueSet: "v",
          browsers: ["C30", "CA30", "E12", "FF11", "FFA14", "S5", "SM4.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "controls",
          valueSet: "v",
          browsers: ["C3", "CA18", "E12", "FF3.5", "FFA4", "S3.1", "SM3"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "width",
          browsers: ["C3", "CA18", "E12", "FF3.5", "FFA4", "S3.1", "SM3"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "height",
          browsers: ["C3", "CA18", "E12", "FF3.5", "FFA4", "S3.1", "SM3"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/video"
        }],
        browsers: ["C3", "CA18", "E12", "FF3.5", "FFA4", "S3.1", "SM3"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "audio",
        description: {
          kind: "markdown",
          value: "An audio element represents a sound or audio stream."
        },
        attributes: [{
          name: "src",
          description: {
            kind: "markdown",
            value: 'The URL of the audio to embed. This is subject to [HTTP access controls](https://developer.mozilla.org/en-US/docs/HTTP_access_control). This is optional; you may instead use the [`<source>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/source "The HTML <source> element specifies multiple media resources for the <picture>, the <audio> element, or the <video> element.") element within the audio block to specify the audio to embed.'
          },
          browsers: ["C3", "CA18", "E12", "FF3.5", "FFA4", "S3.1", "SM3"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "crossorigin",
          valueSet: "xo",
          description: {
            kind: "markdown",
            value: 'This enumerated attribute indicates whether to use CORS to fetch the related image. [CORS-enabled resources](https://developer.mozilla.org/en-US/docs/CORS_Enabled_Image) can be reused in the [`<canvas>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/canvas "Use the HTML <canvas> element with either the canvas scripting API or the WebGL API to draw graphics and animations.") element without being _tainted_. The allowed values are:\n\nanonymous\n\nSends a cross-origin request without a credential. In other words, it sends the `Origin:` HTTP header without a cookie, X.509 certificate, or performing HTTP Basic authentication. If the server does not give credentials to the origin site (by not setting the `Access-Control-Allow-Origin:` HTTP header), the image will be _tainted_, and its usage restricted.\n\nuse-credentials\n\nSends a cross-origin request with a credential. In other words, it sends the `Origin:` HTTP header with a cookie, a certificate, or performing HTTP Basic authentication. If the server does not give credentials to the origin site (through `Access-Control-Allow-Credentials:` HTTP header), the image will be _tainted_ and its usage restricted.\n\nWhen not present, the resource is fetched without a CORS request (i.e. without sending the `Origin:` HTTP header), preventing its non-tainted used in [`<canvas>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/canvas "Use the HTML <canvas> element with either the canvas scripting API or the WebGL API to draw graphics and animations.") elements. If invalid, it is handled as if the enumerated keyword **anonymous** was used. See [CORS settings attributes](https://developer.mozilla.org/en-US/docs/HTML/CORS_settings_attributes) for additional information.'
          },
          browsers: ["C33", "CA33", "E18", "FF74", "FFA79", "S10", "SM10"],
          status: {
            baseline: "high",
            baseline_low_date: "2020-07-28",
            baseline_high_date: "2023-01-28"
          }
        }, {
          name: "preload",
          valueSet: "pl",
          description: {
            kind: "markdown",
            value: "This enumerated attribute is intended to provide a hint to the browser about what the author thinks will lead to the best user experience. It may have one of the following values:\n\n*   `none`: Indicates that the audio should not be preloaded.\n*   `metadata`: Indicates that only audio metadata (e.g. length) is fetched.\n*   `auto`: Indicates that the whole audio file can be downloaded, even if the user is not expected to use it.\n*   _empty string_: A synonym of the `auto` value.\n\nIf not set, `preload`'s default value is browser-defined (i.e. each browser may have its own default value). The spec advises it to be set to `metadata`.\n\n**Usage notes:**\n\n*   The `autoplay` attribute has precedence over\xA0`preload`. If `autoplay` is specified, the browser would obviously need to start downloading the audio for playback.\n*   The browser is not forced by the specification to follow the value of this attribute; it is a mere hint."
          },
          browsers: ["C3", "CA18", "E12", "FF4", "FFA4", "S3.1", "SM3"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "autoplay",
          valueSet: "v",
          description: {
            kind: "markdown",
            value: `A Boolean attribute:\xA0if specified, the audio will automatically begin playback as soon as it can do so, without waiting for the entire audio file to finish downloading.

**Note**: Sites that automatically play audio (or videos with an audio track) can be an unpleasant experience for users, so should be avoided when possible. If you must offer autoplay functionality, you should make it opt-in (requiring a user to specifically enable it). However, this can be useful when creating media elements whose source will be set at a later time, under user control.`
          }
        }, {
          name: "mediagroup"
        }, {
          name: "loop",
          valueSet: "v",
          description: {
            kind: "markdown",
            value: "A Boolean attribute:\xA0if specified, the audio player will\xA0automatically seek back to the start\xA0upon reaching the end of the audio."
          },
          browsers: ["C3", "CA18", "E12", "FF11", "FFA14", "S3.1", "SM3"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "muted",
          valueSet: "v",
          description: {
            kind: "markdown",
            value: "A Boolean attribute that indicates whether the audio will be initially silenced. Its default value is `false`."
          },
          browsers: ["C15", "CA18", "E18", "FF11", "FFA14", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "\u22642018-10-02",
            baseline_high_date: "\u22642021-04-02"
          }
        }, {
          name: "controls",
          valueSet: "v",
          description: {
            kind: "markdown",
            value: "If this attribute is present, the browser will offer controls to allow the user to control audio playback, including volume, seeking, and pause/resume playback."
          },
          browsers: ["C3", "CA18", "E12", "FF3.5", "FFA4", "S3.1", "SM3"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/audio"
        }],
        browsers: ["C3", "CA18", "E12", "FF3.5", "FFA4", "S3.1", "SM3"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "source",
        description: {
          kind: "markdown",
          value: "The source element allows authors to specify multiple alternative media resources for media elements. It does not represent anything on its own."
        },
        void: !0,
        attributes: [{
          name: "src",
          description: {
            kind: "markdown",
            value: 'Required for [`<audio>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio "The HTML <audio> element is used to embed sound content in documents. It may contain one or more audio sources, represented using the src attribute or the <source> element:\xA0the browser will choose the most suitable one. It can also be the destination for streamed media, using a MediaStream.") and [`<video>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video "The HTML Video element (<video>) embeds a media player which supports video playback into the document."), address of the media resource. The value of this attribute is ignored when the `<source>` element is placed inside a [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture "The HTML <picture> element contains zero or more <source> elements and one <img> element to provide versions of an image for different display/device scenarios.") element.'
          },
          browsers: ["C3", "CA18", "E12", "FF3.5", "FFA4", "S3.1", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "type",
          description: {
            kind: "markdown",
            value: "The MIME-type of the resource, optionally with a `codecs` parameter. See [RFC 4281](https://tools.ietf.org/html/rfc4281) for information about how to specify codecs."
          },
          browsers: ["C3", "CA18", "E12", "FF3.5", "FFA4", "S3.1", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "sizes",
          description: 'Is a list of source sizes that describes the final rendered width of the image represented by the source. Each source size consists of a comma-separated list of media condition-length pairs. This information is used by the browser to determine, before laying the page out, which image defined in [`srcset`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/source#attr-srcset) to use.  \nThe `sizes` attribute has an effect only when the [`<source>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/source "The HTML <source> element specifies multiple media resources for the <picture>, the <audio> element, or the <video> element.") element is the direct child of a [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture "The HTML <picture> element contains zero or more <source> elements and one <img> element to provide versions of an image for different display/device scenarios.") element.',
          browsers: ["C34", "CA34", "E13", "FF38", "FFA38", "S9.1", "SM9.3"],
          status: {
            baseline: "high",
            baseline_low_date: "2016-03-21",
            baseline_high_date: "2018-09-21"
          }
        }, {
          name: "srcset",
          description: "A list of one or more strings separated by commas indicating a set of possible images represented by the source for the browser to use. Each string is composed of:\n\n1.  one URL to an image,\n2.  a width descriptor, that is a positive integer directly followed by `'w'`. The default value, if missing, is the infinity.\n3.  a pixel density descriptor, that is a positive floating number directly followed by `'x'`. The default value, if missing, is `1x`.\n\nEach string in the list must have at least a width descriptor or a pixel density descriptor to be valid. Among the list, there must be only one string containing the same tuple of width descriptor and pixel density descriptor.  \nThe browser chooses the most adequate image to display at a given point of time.  \nThe `srcset` attribute has an effect only when the [`<source>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/source \"The HTML <source> element specifies multiple media resources for the <picture>, the <audio> element, or the <video> element.\") element is the direct child of a [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture \"The HTML <picture> element contains zero or more <source> elements and one <img> element to provide versions of an image for different display/device scenarios.\") element.",
          browsers: ["C34", "CA34", "E13", "FF38", "FFA38", "S9.1", "SM9.3"],
          status: {
            baseline: "high",
            baseline_low_date: "2016-03-21",
            baseline_high_date: "2018-09-21"
          }
        }, {
          name: "media",
          description: '[Media query](https://developer.mozilla.org/en-US/docs/CSS/Media_queries) of the resource\'s intended media; this should be used only in a [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture "The HTML <picture> element contains zero or more <source> elements and one <img> element to provide versions of an image for different display/device scenarios.") element.',
          browsers: ["C3", "CA18", "E12", "FF15", "FFA15", "S3.1", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/source"
        }],
        browsers: ["C3", "CA18", "E12", "FF3.5", "FFA4", "S3.1", "SM2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "track",
        description: {
          kind: "markdown",
          value: "The track element allows authors to specify explicit external timed text tracks for media elements. It does not represent anything on its own."
        },
        void: !0,
        attributes: [{
          name: "default",
          valueSet: "v",
          description: {
            kind: "markdown",
            value: "This attribute indicates that the track should be enabled unless the user's preferences indicate that another track is more appropriate. This may only be used on one `track` element per media element."
          },
          browsers: ["C23", "CA25", "E12", "FF31", "FFA31", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "kind",
          valueSet: "tk",
          description: {
            kind: "markdown",
            value: "How the text track is meant to be used. If omitted the default kind is `subtitles`. If the attribute is not present, it will use the `subtitles`. If the attribute contains an invalid value, it will use `metadata`. (Versions of Chrome earlier than 52 treated an invalid value as `subtitles`.)\xA0The following keywords are allowed:\n\n*   `subtitles`\n    *   Subtitles provide translation of content that cannot be understood by the viewer. For example dialogue or text that is not English in an English language film.\n    *   Subtitles may contain additional content, usually extra background information. For example the text at the beginning of the Star Wars films, or the date, time, and location of a scene.\n*   `captions`\n    *   Closed captions provide a transcription and possibly a translation of audio.\n    *   It may include important non-verbal information such as music cues or sound effects. It may indicate the cue's source (e.g. music, text, character).\n    *   Suitable for users who are deaf or when the sound is muted.\n*   `descriptions`\n    *   Textual description of the video content.\n    *   Suitable for users who are blind or where the video cannot be seen.\n*   `chapters`\n    *   Chapter titles are intended to be used when the user is navigating the media resource.\n*   `metadata`\n    *   Tracks used by scripts. Not visible to the user."
          },
          browsers: ["C23", "CA25", "E12", "FF31", "FFA31", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "label",
          description: {
            kind: "markdown",
            value: "A user-readable title of the text track which is used by the browser when listing available text tracks."
          },
          browsers: ["C23", "CA25", "E12", "FF31", "FFA31", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "src",
          description: {
            kind: "markdown",
            value: 'Address of the track (`.vtt` file). Must be a valid URL. This attribute must be specified and its URL value must have the same origin as the document \u2014 unless the [`<audio>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio "The HTML <audio> element is used to embed sound content in documents. It may contain one or more audio sources, represented using the src attribute or the <source> element:\xA0the browser will choose the most suitable one. It can also be the destination for streamed media, using a MediaStream.") or [`<video>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video "The HTML Video element (<video>) embeds a media player which supports video playback into the document.") parent element of the `track` element has a [`crossorigin`](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) attribute.'
          },
          browsers: ["C23", "CA25", "E12", "FF50", "FFA50", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2016-11-15",
            baseline_high_date: "2019-05-15"
          }
        }, {
          name: "srclang",
          description: {
            kind: "markdown",
            value: "Language of the track text data. It must be a valid [BCP 47](https://r12a.github.io/app-subtags/) language tag. If the `kind` attribute is set to\xA0`subtitles,` then `srclang` must be defined."
          },
          browsers: ["C23", "CA25", "E12", "FF31", "FFA31", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/track"
        }],
        browsers: ["C23", "CA25", "E12", "FF31", "FFA31", "S6", "SM6"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "map",
        description: {
          kind: "markdown",
          value: "The map element, in conjunction with an img element and any area element descendants, defines an image map. The element represents its children."
        },
        attributes: [{
          name: "name",
          description: {
            kind: "markdown",
            value: "The name attribute gives the map a name so that it can be referenced. The attribute must be present and must have a non-empty value with no space characters. The value of the name attribute must not be a compatibility-caseless match for the value of the name attribute of another map element in the same document. If the id attribute is also specified, both attributes must have the same value."
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/map"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "area",
        description: {
          kind: "markdown",
          value: "The area element represents either a hyperlink with some text and a corresponding area on an image map, or a dead area on an image map."
        },
        void: !0,
        attributes: [{
          name: "alt",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "coords",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "shape",
          valueSet: "sh",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "href",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "target",
          valueSet: "target",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "download",
          browsers: ["C54", "CA54", "E12", "FF20", "FFA20", "S10.1", "SM10.3"],
          status: {
            baseline: "high",
            baseline_low_date: "2017-03-27",
            baseline_high_date: "2019-09-27"
          }
        }, {
          name: "ping",
          browsers: ["C12", "CA18", "E17", "S6", "SM6"],
          status: {
            baseline: !1
          }
        }, {
          name: "rel",
          browsers: ["C16", "CA18", "E12", "FF30", "FFA30", "S5", "SM4.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "hreflang"
        }, {
          name: "type"
        }, {
          name: "accesskey",
          description: "Specifies a keyboard navigation accelerator for the element. Pressing ALT or a similar key in association with the specified character selects the form control correlated with that key sequence. Page designers are forewarned to avoid key sequences already bound to browsers. This attribute is global since HTML5."
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/area"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }