{
        name: "output",
        description: {
          kind: "markdown",
          value: "The output element represents the result of a calculation performed by the application, or the result of a user action."
        },
        attributes: [{
          name: "for",
          description: {
            kind: "markdown",
            value: "A space-separated list of other elements\u2019 [`id`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id)s, indicating that those elements contributed input values to (or otherwise affected) the calculation."
          },
          browsers: ["C10", "CA18", "E18", "FF4", "FFA4", "S7", "SM7"],
          status: {
            baseline: "high",
            baseline_low_date: "\u22642018-10-02",
            baseline_high_date: "\u22642021-04-02"
          }
        }, {
          name: "form",
          description: {
            kind: "markdown",
            value: 'The [form element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form) that this element is associated with (its "form owner"). The value of the attribute must be an `id` of a form element in the same document. If this attribute is not specified, the output element must be a descendant of a form element. This attribute enables you to place output elements anywhere within a document, not just as descendants of their form elements.'
          },
          browsers: ["C10", "CA18", "E18", "FF4", "FFA4", "S7", "SM7"],
          status: {
            baseline: "high",
            baseline_low_date: "\u22642018-10-02",
            baseline_high_date: "\u22642021-04-02"
          }
        }, {
          name: "name",
          description: {
            kind: "markdown",
            value: 'The name of the element, exposed in the [`HTMLFormElement`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement "The HTMLFormElement interface represents a <form> element in the DOM; it allows access to and in some cases modification of aspects of the form, as well as access to its component elements.") API.'
          },
          browsers: ["C10", "CA18", "E18", "FF4", "FFA4", "S7", "SM7"],
          status: {
            baseline: "high",
            baseline_low_date: "\u22642018-10-02",
            baseline_high_date: "\u22642021-04-02"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/output"
        }],
        browsers: ["C10", "CA18", "E18", "FF4", "FFA4", "S7", "SM7"],
        status: {
          baseline: "high",
          baseline_low_date: "\u22642018-10-02",
          baseline_high_date: "\u22642021-04-02"
        }
      }, {
        name: "progress",
        description: {
          kind: "markdown",
          value: "The progress element represents the completion progress of a task. The progress is either indeterminate, indicating that progress is being made but that it is not clear how much more work remains to be done before the task is complete (e.g. because the task is waiting for a remote host to respond), or the progress is a number in the range zero to a maximum, giving the fraction of work that has so far been completed."
        },
        attributes: [{
          name: "value",
          description: {
            kind: "markdown",
            value: "This attribute specifies how much of the task that has been completed. It must be a valid floating point number between 0 and `max`, or between 0 and 1 if `max` is omitted. If there is no `value` attribute, the progress bar is indeterminate; this indicates that an activity is ongoing with no indication of how long it is expected to take."
          },
          browsers: ["C6", "CA18", "E12", "FF6", "FFA6", "S6", "SM7"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "max",
          description: {
            kind: "markdown",
            value: "This attribute describes how much work the task indicated by the `progress` element requires. The `max` attribute, if present, must have a value greater than zero and be a valid floating point number. The default value is 1."
          },
          browsers: ["C6", "CA18", "E12", "FF6", "FFA6", "S6", "SM7"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/progress"
        }],
        browsers: ["C6", "CA18", "E12", "FF6", "FFA6", "S6", "SM7"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "meter",
        description: {
          kind: "markdown",
          value: "The meter element represents a scalar measurement within a known range, or a fractional value; for example disk usage, the relevance of a query result, or the fraction of a voting population to have selected a particular candidate."
        },
        attributes: [{
          name: "value",
          description: {
            kind: "markdown",
            value: "The current numeric value. This must be between the minimum and maximum values (`min` attribute and `max` attribute) if they are specified. If unspecified or malformed, the value is 0. If specified, but not within the range given by the `min` attribute and `max` attribute, the value is equal to the nearest end of the range.\n\n**Usage note:** Unless the `value` attribute is between `0` and `1` (inclusive), the `min` and `max` attributes should define the range so that the `value` attribute's value is within it."
          },
          browsers: ["C6", "CA18", "E13", "FF16", "FFA16", "S6", "SM10.3"],
          status: {
            baseline: "high",
            baseline_low_date: "2017-03-27",
            baseline_high_date: "2019-09-27"
          }
        }, {
          name: "min",
          description: {
            kind: "markdown",
            value: "The lower numeric bound of the measured range. This must be less than the maximum value (`max` attribute), if specified. If unspecified, the minimum value is 0."
          },
          browsers: ["C6", "CA18", "E13", "FF16", "FFA16", "S6", "SM10.3"],
          status: {
            baseline: "high",
            baseline_low_date: "2017-03-27",
            baseline_high_date: "2019-09-27"
          }
        }, {
          name: "max",
          description: {
            kind: "markdown",
            value: "The upper numeric bound of the measured range. This must be greater than the minimum value (`min` attribute), if specified. If unspecified, the maximum value is 1."
          },
          browsers: ["C6", "CA18", "E13", "FF16", "FFA16", "S6", "SM10.3"],
          status: {
            baseline: "high",
            baseline_low_date: "2017-03-27",
            baseline_high_date: "2019-09-27"
          }
        }, {
          name: "low",
          description: {
            kind: "markdown",
            value: "The upper numeric bound of the low end of the measured range. This must be greater than the minimum value (`min` attribute), and it also must be less than the high value and maximum value (`high` attribute and `max` attribute, respectively), if any are specified. If unspecified, or if less than the minimum value, the `low` value is equal to the minimum value."
          },
          browsers: ["C6", "CA18", "E13", "FF16", "FFA16", "S6", "SM10.3"],
          status: {
            baseline: "high",
            baseline_low_date: "2017-03-27",
            baseline_high_date: "2019-09-27"
          }
        }, {
          name: "high",
          description: {
            kind: "markdown",
            value: "The lower numeric bound of the high end of the measured range. This must be less than the maximum value (`max` attribute), and it also must be greater than the low value and minimum value (`low` attribute and **min** attribute, respectively), if any are specified. If unspecified, or if greater than the maximum value, the `high` value is equal to the maximum value."
          },
          browsers: ["C6", "CA18", "E13", "FF16", "FFA16", "S6", "SM10.3"],
          status: {
            baseline: "high",
            baseline_low_date: "2017-03-27",
            baseline_high_date: "2019-09-27"
          }
        }, {
          name: "optimum",
          description: {
            kind: "markdown",
            value: "This attribute indicates the optimal numeric value. It must be within the range (as defined by the `min` attribute and `max` attribute). When used with the `low` attribute and `high` attribute, it gives an indication where along the range is considered preferable. For example, if it is between the `min` attribute and the `low` attribute, then the lower range is considered preferred."
          },
          browsers: ["C6", "CA18", "E13", "FF16", "FFA16", "S6", "SM10.3"],
          status: {
            baseline: "high",
            baseline_low_date: "2017-03-27",
            baseline_high_date: "2019-09-27"
          }
        }, {
          name: "form",
          description: "This attribute associates the element with a `form` element that has ownership of the `meter` element. For example, a `meter` might be displaying a range corresponding to an `input` element of `type` _number_. This attribute is only used if the `meter` element is being used as a form-associated element; even then, it may be omitted if the element appears as a descendant of a `form` element."
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/meter"
        }],
        browsers: ["C6", "CA18", "E13", "FF16", "FFA16", "S6", "SM10.3"],
        status: {
          baseline: "high",
          baseline_low_date: "2017-03-27",
          baseline_high_date: "2019-09-27"
        }
      }, {
        name: "fieldset",
        description: {
          kind: "markdown",
          value: "The fieldset element represents a set of form controls optionally grouped under a common name."
        },
        attributes: [{
          name: "disabled",
          valueSet: "v",
          description: {
            kind: "markdown",
            value: "If this Boolean attribute is set, all form controls that are descendants of the `<fieldset>`, are disabled, meaning they are not editable and won't be submitted along with the `<form>`. They won't receive any browsing events, like mouse clicks or focus-related events. By default browsers display such controls grayed out. Note that form elements inside the [`<legend>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/legend \"The HTML <legend> element represents a caption for the content of its parent <fieldset>.\") element won't be disabled."
          },
          browsers: ["C20", "CA25", "E79", "FF4", "FFA4", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "form",
          description: {
            kind: "markdown",
            value: 'This attribute takes the value of the `id` attribute of a [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form "The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.") element you want the `<fieldset>` to be part of, even if it is not inside the form.'
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "name",
          description: {
            kind: "markdown",
            value: 'The name associated with the group.\n\n**Note**: The caption for the fieldset is given by the first [`<legend>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/legend "The HTML <legend> element represents a caption for the content of its parent <fieldset>.") element nested inside it.'
          },
          browsers: ["C19", "CA25", "E12", "FF4", "FFA4", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/fieldset"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "legend",
        description: {
          kind: "markdown",
          value: "The legend element represents a caption for the rest of the contents of the legend element's parent fieldset element, if any."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/legend"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "details",
        description: {
          kind: "markdown",
          value: "The details element represents a disclosure widget from which the user can obtain additional information or controls."
        },
        attributes: [{
          name: "open",
          valueSet: "v",
          description: {
            kind: "markdown",
            value: "This Boolean attribute indicates whether or not the details \u2014 that is, the contents of the `<details>` element \u2014 are currently visible. The default, `false`, means the details are not visible."
          },
          browsers: ["C12", "CA18", "E79", "FF49", "FFA49", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }, {
          name: "name",
          description: {
            kind: "markdown",
            value: "This attribute enables multiple `<details>` elements to be connected, with only one open at a time. This allows developers to easily create UI features such as accordions without scripting.\n\nThe `name` attribute specifies a group name \u2014 give multiple `<details>` elements the same `name` value to group them. Only one of the grouped `<details>` elements can be open at a time \u2014 opening one will cause another to close. If multiple grouped `<details>` elements are given the `open` attribute, only the first one in the source order will be rendered open.\n\n**Note**: `<details>` elements don't have to be adjacent to one another in the source to be part of the same group."
          },
          browsers: ["C120", "CA120", "E120", "FF130", "FFA130", "S17.2", "SM17.2"],
          status: {
            baseline: "low",
            baseline_low_date: "2024-09-03"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/details"
        }],
        browsers: ["C12", "CA18", "E79", "FF49", "FFA49", "S6", "SM6"],
        status: {
          baseline: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        }
      }, {
        name: "summary",
        description: {
          kind: "markdown",
          value: "The summary element represents a summary, caption, or legend for the rest of the contents of the summary element's parent details element, if any."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/summary"
        }],
        browsers: ["C12", "CA18", "E79", "FF49", "FFA49", "S6", "SM6"],
        status: {
          baseline: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        }
      }, {
        name: "dialog",
        description: {
          kind: "markdown",
          value: "The dialog element represents a part of an application that a user interacts with to perform a task, for example a dialog box, inspector, or window."
        },
        attributes: [{
          name: "open",
          description: "Indicates that the dialog is active and available for interaction. When the `open` attribute is not set, the dialog shouldn't be shown to the user.",
          browsers: ["C37", "CA37", "E79", "FF98", "FFA98", "S15.4", "SM15.4"],
          status: {
            baseline: "high",
            baseline_low_date: "2022-03-14",
            baseline_high_date: "2024-09-14"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/dialog"
        }],
        browsers: ["C37", "CA37", "E79", "FF98", "FFA98", "S15.4", "SM15.4"],
        status: {
          baseline: "high",
          baseline_low_date: "2022-03-14",
          baseline_high_date: "2024-09-14"
        }
      }, {
        name: "script",
        description: {
          kind: "markdown",
          value: "The script element allows authors to include dynamic script and data blocks in their documents. The element does not represent content for the user."
        },
        attributes: [{
          name: "src",
          description: {
            kind: "markdown",
            value: "This attribute specifies the URI of an external script; this can be used as an alternative to embedding a script directly within a document.\n\nIf a `script` element has a `src` attribute specified, it should not have a script embedded inside its tags."
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "type",
          description: {
            kind: "markdown",
            value: 'This attribute indicates the type of script represented. The value of this attribute will be in one of the following categories:\n\n*   **Omitted or a JavaScript MIME type:** For HTML5-compliant browsers this indicates the script is JavaScript. HTML5 specification urges authors to omit the attribute rather than provide a redundant MIME type. In earlier browsers, this identified the scripting language of the embedded or imported (via the `src` attribute) code. JavaScript MIME types are [listed in the specification](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types#JavaScript_types).\n*   **`module`:** For HTML5-compliant browsers the code is treated as a JavaScript module. The processing of the script contents is not affected by the `charset` and `defer` attributes. For information on using `module`, see [ES6 in Depth: Modules](https://hacks.mozilla.org/2015/08/es6-in-depth-modules/). Code may behave differently when the `module` keyword is used.\n*   **Any other value:** The embedded content is treated as a data block which won\'t be processed by the browser. Developers must use a valid MIME type that is not a JavaScript MIME type to denote data blocks. The `src` attribute will be ignored.\n\n**Note:** in Firefox you could specify the version of JavaScript contained in a `<script>` element by including a non-standard `version` parameter inside the `type` attribute \u2014 for example `type="text/javascript;version=1.8"`. This has been removed in Firefox 59 (see [bug\xA01428745](https://bugzilla.mozilla.org/show_bug.cgi?id=1428745 "FIXED: Remove support for version parameter from script loader")).'
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "charset"
        }, {
          name: "async",
          valueSet: "v",
          description: {
            kind: "markdown",
            value: `This is a Boolean attribute indicating that the browser should, if possible, load the script asynchronously.

This attribute must not be used if the \`src\` attribute is absent (i.e. for inline scripts). If it is included in this case it will have no effect.

Browsers usually assume the worst case scenario and load scripts synchronously, (i.e. \`async="false"\`) during HTML parsing.

Dynamically inserted scripts (using [\`document.createElement()\`](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement "In an HTML document, the document.createElement() method creates the HTML element specified by tagName, or an HTMLUnknownElement if tagName isn't recognized.")) load asynchronously by default, so to turn on synchronous loading (i.e. scripts load in the order they were inserted) set \`async="false"\`.

See [Browser compatibility](#Browser_compatibility) for notes on browser support. See also [Async scripts for asm.js](https://developer.mozilla.org/en-US/docs/Games/Techniques/Async_scripts).`
          },
          browsers: ["C1", "CA18", "E12", "FF3.6", "FFA4", "S4", "SM3.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "defer",
          valueSet: "v",
          description: {
            kind: "markdown",
            value: 'This Boolean attribute is set to indicate to a browser that the script is meant to be executed after the document has been parsed, but before firing [`DOMContentLoaded`](https://developer.mozilla.org/en-US/docs/Web/Events/DOMContentLoaded "/en-US/docs/Web/Events/DOMContentLoaded").\n\nScripts with the `defer` attribute will prevent the `DOMContentLoaded` event from firing until the script has loaded and finished evaluating.\n\nThis attribute must not be used if the `src` attribute is absent (i.e. for inline scripts), in this case it would have no effect.\n\nTo achieve a similar effect for dynamically inserted scripts use `async="false"` instead. Scripts with the `defer` attribute will execute in the order in which they appear in the document.'
          },
          browsers: ["C1", "CA18", "E12", "FF3.5", "FFA4", "S3", "SM2"],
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
            value: 'Normal `script` elements pass minimal information to the [`window.onerror`](https://developer.mozilla.org/en-US/docs/Web/API/GlobalEventHandlers/onerror "The onerror property of the GlobalEventHandlers mixin is an EventHandler that processes error events.") for scripts which do not pass the standard [CORS](https://developer.mozilla.org/en-US/docs/Glossary/CORS "CORS: CORS (Cross-Origin Resource Sharing) is a system, consisting of transmitting HTTP headers, that determines whether browsers block frontend JavaScript code from accessing responses for cross-origin requests.") checks. To allow error logging for sites which use a separate domain for static media, use this attribute. See [CORS settings attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for a more descriptive explanation of its valid arguments.'
          },
          browsers: ["C19", "CA25", "E14", "FF14", "FFA14", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2016-08-02",
            baseline_high_date: "2019-02-02"
          }
        }, {
          name: "nonce",
          description: {
            kind: "markdown",
            value: "A cryptographic nonce (number used once) to list the allowed inline scripts in a [script-src Content-Security-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/script-src). The server must generate a unique nonce value each time it transmits a policy. It is critical to provide a nonce that cannot be guessed as bypassing a resource's policy is otherwise trivial."
          }
        }, {
          name: "integrity",
          description: "This attribute contains inline metadata that a user agent can use to verify that a fetched resource has been delivered free of unexpected manipulation. See [Subresource Integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity).",
          browsers: ["C45", "CA45", "E17", "FF43", "FFA43", "S11.1", "SM11.3"],
          status: {
            baseline: "high",
            baseline_low_date: "2018-04-30",
            baseline_high_date: "2020-10-30"
          }
        }, {
          name: "nomodule",
          description: "This Boolean attribute is set to indicate that the script should not be executed in browsers that support [ES2015 modules](https://hacks.mozilla.org/2015/08/es6-in-depth-modules/) \u2014 in effect, this can be used to serve fallback scripts to older browsers that do not support modular JavaScript code.",
          browsers: ["C61", "CA61", "E16", "FF60", "FFA60", "S11", "SM11"],
          status: {
            baseline: "high",
            baseline_low_date: "2018-05-09",
            baseline_high_date: "2020-11-09"
          }
        }, {
          name: "referrerpolicy",
          description: 'Indicates which [referrer](https://developer.mozilla.org/en-US/docs/Web/API/Document/referrer) to send when fetching the script, or resources fetched by the script:\n\n*   `no-referrer`: The [`Referer`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer "The Referer request header contains the address of the previous web page from which a link to the currently requested page was followed. The Referer header allows servers to identify where people are visiting them from and may use that data for analytics, logging, or optimized caching, for example.") header will not be sent.\n*   `no-referrer-when-downgrade` (default): The [`Referer`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer "The Referer request header contains the address of the previous web page from which a link to the currently requested page was followed. The Referer header allows servers to identify where people are visiting them from and may use that data for analytics, logging, or optimized caching, for example.") header will not be sent to [origin](https://developer.mozilla.org/en-US/docs/Glossary/origin "origin: Web content\'s origin is defined by the scheme (protocol), host (domain), and port of the URL used to access it. Two objects have the same origin only when the scheme, host, and port all match.")s without [TLS](https://developer.mozilla.org/en-US/docs/Glossary/TLS "TLS: Transport Layer Security (TLS), previously known as Secure Sockets Layer (SSL), is a protocol used by applications to communicate securely across a network, preventing tampering with and eavesdropping on email, web browsing, messaging, and other protocols.") ([HTTPS](https://developer.mozilla.org/en-US/docs/Glossary/HTTPS "HTTPS: HTTPS (HTTP Secure) is an encrypted version of the HTTP protocol. It usually uses SSL or TLS to encrypt all communication between a client and a server. This secure connection allows clients to safely exchange sensitive data with a server, for example for banking activities or online shopping.")).\n*   `origin`: The sent referrer will be limited to the origin of the referring page: its [scheme](https://developer.mozilla.org/en-US/docs/Archive/Mozilla/URIScheme), [host](https://developer.mozilla.org/en-US/docs/Glossary/host "host: A host is a device connected to the Internet (or a local network). Some hosts called servers offer additional services like serving webpages or storing files and emails."), and [port](https://developer.mozilla.org/en-US/docs/Glossary/port "port: For a computer connected to a network with an IP address, a port is a communication endpoint. Ports are designated by numbers, and below 1024 each port is associated by default with a specific protocol.").\n*   `origin-when-cross-origin`: The referrer sent to other origins will be limited to the scheme, the host, and the port. Navigations on the same origin will still include the path.\n*   `same-origin`: A referrer will be sent for [same origin](https://developer.mozilla.org/en-US/docs/Glossary/Same-origin_policy "same origin: The same-origin policy is a critical security mechanism that restricts how a document or script loaded from one origin can interact with a resource from another origin."), but cross-origin requests will contain no referrer information.\n*   `strict-origin`: Only send the origin of the document as the referrer when the protocol security level stays the same (e.g. HTTPS\u2192HTTPS), but don\'t send it to a less secure destination (e.g. HTTPS\u2192HTTP).\n*   `strict-origin-when-cross-origin`: Send a full URL when performing a same-origin request, but only send the origin when the protocol security level stays the same (e.g.HTTPS\u2192HTTPS), and send no header to a less secure destination (e.g. HTTPS\u2192HTTP).\n*   `unsafe-url`: The referrer will include the origin _and_ the path (but not the [fragment](https://developer.mozilla.org/en-US/docs/Web/API/HTMLHyperlinkElementUtils/hash), [password](https://developer.mozilla.org/en-US/docs/Web/API/HTMLHyperlinkElementUtils/password), or [username](https://developer.mozilla.org/en-US/docs/Web/API/HTMLHyperlinkElementUtils/username)). **This value is unsafe**, because it leaks origins and paths from TLS-protected resources to insecure origins.\n\n**Note**: An empty string value (`""`) is both the default value, and a fallback value if `referrerpolicy` is not supported. If `referrerpolicy` is not explicitly specified on the `<script>` element, it will adopt a higher-level referrer policy, i.e. one set on the whole document or domain. If a higher-level policy is not available,\xA0the empty string is treated as being equivalent to `no-referrer-when-downgrade`.',
          browsers: ["C70", "CA70", "E79", "FF65", "FFA65", "S14", "SM14"],
          status: {
            baseline: "high",
            baseline_low_date: "2020-09-16",
            baseline_high_date: "2023-03-16"
          }
        }, {
          name: "text",
          description: "Like the `textContent` attribute, this attribute sets the text content of the element. Unlike the `textContent` attribute, however, this attribute is evaluated as executable code after the node is inserted into the DOM."
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/script"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "noscript",
        description: {
          kind: "markdown",
          value: "The noscript element represents nothing if scripting is enabled, and represents its children if scripting is disabled. It is used to present different markup to user agents that support scripting and those that don't support scripting, by affecting how the document is parsed."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/noscript"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "template",
        description: {
          kind: "markdown",
          value: "The template element is used to declare fragments of HTML that can be cloned and inserted in the document by script."
        },
        attributes: [],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/template"
        }],
        browsers: ["C26", "CA26", "E13", "FF22", "FFA22", "S8", "SM8"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-11-12",
          baseline_high_date: "2018-05-12"
        }
      }, {
        name: "canvas",
        description: {
          kind: "markdown",
          value: "The canvas element provides scripts with a resolution-dependent bitmap canvas, which can be used for rendering graphs, game graphics, art, or other visual images on the fly."
        },
        attributes: [{
          name: "width",
          description: {
            kind: "markdown",
            value: "The width of the coordinate space in CSS pixels. Defaults to 300."
          },
          browsers: ["C1", "CA18", "E12", "FF1.5", "FFA4", "S2", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "height",
          description: {
            kind: "markdown",
            value: "The height of the coordinate space in CSS pixels. Defaults to 150."
          },
          browsers: ["C1", "CA18", "E12", "FF1.5", "FFA4", "S2", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "moz-opaque",
          description: "Lets the canvas know whether or not translucency will be a factor. If the canvas knows there's no translucency, painting performance can be optimized. This is only supported by Mozilla-based browsers; use the standardized [`canvas.getContext('2d', { alpha: false })`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext \"The HTMLCanvasElement.getContext() method returns a drawing context on the canvas, or null if the context identifier is not supported.\") instead.",
          browsers: ["FF3.5", "FFA4"],
          status: {
            baseline: !1
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/canvas"
        }],
        browsers: ["C1", "CA18", "E12", "FF1.5", "FFA4", "S2", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "slot",
        description: {
          kind: "markdown",
          value: "The slot element is a placeholder inside a web component that you can fill with your own markup, which lets you create separate DOM trees and present them together."
        },
        attributes: [{
          name: "name",
          description: {
            kind: "markdown",
            value: "The slot's name.\nA **named slot** is a `<slot>` element with a `name` attribute."
          },
          browsers: ["C53", "CA53", "E79", "FF63", "FFA63", "S10", "SM10"],
          status: {
            baseline: "high",
            baseline_low_date: "2020-01-15",
            baseline_high_date: "2022-07-15"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/slot"
        }],
        browsers: ["C53", "CA53", "E79", "FF63", "FFA63", "S10", "SM10"],
        status: {
          baseline: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        }
      }