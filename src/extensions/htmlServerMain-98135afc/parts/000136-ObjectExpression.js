{
        name: "th",
        description: {
          kind: "markdown",
          value: "The th element represents a header cell in a table."
        },
        attributes: [{
          name: "colspan",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "rowspan",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "headers",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "scope",
          valueSet: "s",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "sorted"
        }, {
          name: "abbr",
          description: {
            kind: "markdown",
            value: "This attribute contains a short abbreviated description of the cell's content. Some user-agents, such as speech readers, may present this description before the content itself."
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "align",
          description: 'This enumerated attribute specifies how the cell content\'s horizontal alignment will be handled. Possible values are:\n\n*   `left`: The content is aligned to the left of the cell.\n*   `center`: The content is centered in the cell.\n*   `right`: The content is aligned to the right of the cell.\n*   `justify` (with text only): The content is stretched out inside the cell so that it covers its entire width.\n*   `char` (with text only): The content is aligned to a character inside the `<th>` element with minimal offset. This character is defined by the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th#attr-char) and [`charoff`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th#attr-charoff) attributes.\n\nThe default value when this attribute is not specified is `left`.\n\n**Note:** Do not use this attribute as it is obsolete in the latest standard.\n\n*   To achieve the same effect as the `left`, `center`, `right` or `justify` values, apply the CSS [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align "The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.") property to the element.\n*   To achieve the same effect as the `char` value, give the [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align "The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.") property the same value you would use for the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th#attr-char). Unimplemented in CSS3.',
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: !1
          }
        }, {
          name: "axis",
          description: "This attribute contains a list of space-separated strings. Each string is the `id` of a group of cells that this header applies to.\n\n**Note:** Do not use this attribute as it is obsolete in the latest standard: use the [`scope`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th#attr-scope) attribute instead.",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: !1
          }
        }, {
          name: "bgcolor",
          description: `This attribute defines the background color of each cell in a column. It consists of a 6-digit hexadecimal code as defined in [sRGB](https://www.w3.org/Graphics/Color/sRGB) and is prefixed by '#'. This attribute may be used with one of sixteen predefined color strings:

\xA0

\`black\` = "#000000"

\xA0

\`green\` = "#008000"

\xA0

\`silver\` = "#C0C0C0"

\xA0

\`lime\` = "#00FF00"

\xA0

\`gray\` = "#808080"

\xA0

\`olive\` = "#808000"

\xA0

\`white\` = "#FFFFFF"

\xA0

\`yellow\` = "#FFFF00"

\xA0

\`maroon\` = "#800000"

\xA0

\`navy\` = "#000080"

\xA0

\`red\` = "#FF0000"

\xA0

\`blue\` = "#0000FF"

\xA0

\`purple\` = "#800080"

\xA0

\`teal\` = "#008080"

\xA0

\`fuchsia\` = "#FF00FF"

\xA0

\`aqua\` = "#00FFFF"

**Note:** Do not use this attribute, as it is non-standard and only implemented in some versions of Microsoft Internet Explorer: The [\`<th>\`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th "The HTML <th> element defines a cell as header of a group of table cells. The exact nature of this group is defined by the scope and headers attributes.") element should be styled using [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS). To create a similar effect use the [\`background-color\`](https://developer.mozilla.org/en-US/docs/Web/CSS/background-color "The background-color CSS property sets the background color of an element.") property in [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) instead.`,
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: !1
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/th"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "form",
        description: {
          kind: "markdown",
          value: "The form element represents a collection of form-associated elements, some of which can represent editable values that can be submitted to a server for processing."
        },
        attributes: [{
          name: "accept-charset",
          description: {
            kind: "markdown",
            value: 'A space- or comma-delimited list of character encodings that the server accepts. The browser uses them in the order in which they are listed. The default value, the reserved string `"UNKNOWN"`, indicates the same encoding as that of the document containing the form element.  \nIn previous versions of HTML, the different character encodings could be delimited by spaces or commas. In HTML5, only spaces are allowed as delimiters.'
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "action",
          description: {
            kind: "markdown",
            value: 'The URI of a program that processes the form information. This value can be overridden by a [`formaction`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attr-formaction) attribute on a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button "The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.") or [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input "The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.") element.'
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "autocomplete",
          valueSet: "o",
          description: {
            kind: "markdown",
            value: "Indicates whether input elements can by default have their values automatically completed by the browser. This setting can be overridden by an `autocomplete` attribute on an element belonging to the form. Possible values are:\n\n*   `off`: The user must explicitly enter a value into each field for every use, or the document provides its own auto-completion method; the browser does not automatically complete entries.\n*   `on`: The browser can automatically complete values based on values that the user has previously entered in the form.\n\nFor most modern browsers (including Firefox 38+, Google Chrome 34+, IE 11+) setting the autocomplete attribute will not prevent a browser's password manager from asking the user if they want to store login fields (username and password), if the user permits the storage the browser will autofill the login the next time the user visits the page. See [The autocomplete attribute and login fields](https://developer.mozilla.org/en-US/docs/Web/Security/Securing_your_site/Turning_off_form_autocompletion#The_autocomplete_attribute_and_login_fields).\n**Note:** If you set `autocomplete` to `off` in a form because the document provides its own auto-completion, then you should also set `autocomplete` to `off` for each of the form's `input` elements that the document can auto-complete. For details, see the note regarding Google Chrome in the [Browser Compatibility chart](#compatChart)."
          },
          browsers: ["C14", "CA18", "E12", "FF4", "FFA4", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "enctype",
          valueSet: "et",
          description: {
            kind: "markdown",
            value: 'When the value of the `method` attribute is `post`, enctype is the [MIME type](https://en.wikipedia.org/wiki/Mime_type) of content that is used to submit the form to the server. Possible values are:\n\n*   `application/x-www-form-urlencoded`: The default value if the attribute is not specified.\n*   `multipart/form-data`: The value used for an [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input "The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.") element with the `type` attribute set to "file".\n*   `text/plain`: (HTML5)\n\nThis value can be overridden by a [`formenctype`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attr-formenctype) attribute on a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button "The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.") or [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input "The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.") element.'
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "method",
          valueSet: "m",
          description: {
            kind: "markdown",
            value: 'The [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) method that the browser uses to submit the form. Possible values are:\n\n*   `post`: Corresponds to the HTTP [POST method](https://www.w3.org/Protocols/rfc2616/rfc2616-sec9.html#sec9.5) ; form data are included in the body of the form and sent to the server.\n*   `get`: Corresponds to the HTTP [GET method](https://www.w3.org/Protocols/rfc2616/rfc2616-sec9.html#sec9.3); form data are appended to the `action` attribute URI with a \'?\' as separator, and the resulting URI is sent to the server. Use this method when the form has no side-effects and contains only ASCII characters.\n*   `dialog`: Use when the form is inside a\xA0[`<dialog>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog "The HTML <dialog> element represents a dialog box or other interactive component, such as an inspector or window.") element to close the dialog when submitted.\n\nThis value can be overridden by a [`formmethod`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attr-formmethod) attribute on a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button "The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.") or [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input "The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.") element.'
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "name",
          description: {
            kind: "markdown",
            value: "The name of the form. In HTML 4, its use is deprecated (`id` should be used instead). It must be unique among the forms in a document and not just an empty string in HTML 5."
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "novalidate",
          valueSet: "v",
          description: {
            kind: "markdown",
            value: 'This Boolean attribute indicates that the form is not to be validated when submitted. If this attribute is not specified (and therefore the form is validated), this default setting can be overridden by a [`formnovalidate`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attr-formnovalidate) attribute on a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button "The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.") or [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input "The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.") element belonging to the form.'
          },
          browsers: ["C10", "CA18", "E12", "FF4", "FFA4", "S10.1", "SM10.3"],
          status: {
            baseline: "high",
            baseline_low_date: "2017-03-27",
            baseline_high_date: "2019-09-27"
          }
        }, {
          name: "target",
          valueSet: "target",
          description: {
            kind: "markdown",
            value: 'A name or keyword indicating where to display the response that is received after submitting the form. In HTML 4, this is the name/keyword for a frame. In HTML5, it is a name/keyword for a _browsing context_ (for example, tab, window, or inline frame). The following keywords have special meanings:\n\n*   `_self`: Load the response into the same HTML 4 frame (or HTML5 browsing context) as the current one. This value is the default if the attribute is not specified.\n*   `_blank`: Load the response into a new unnamed HTML 4 window or HTML5 browsing context.\n*   `_parent`: Load the response into the HTML 4 frameset parent of the current frame, or HTML5 parent browsing context of the current one. If there is no parent, this option behaves the same way as `_self`.\n*   `_top`: HTML 4: Load the response into the full original window, and cancel all other frames. HTML5: Load the response into the top-level browsing context (i.e., the browsing context that is an ancestor of the current one, and has no parent). If there is no parent, this option behaves the same way as `_self`.\n*   _iframename_: The response is displayed in a named [`<iframe>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe "The HTML Inline Frame element (<iframe>) represents a nested browsing context, embedding another HTML page into the current one.").\n\nHTML5: This value can be overridden by a [`formtarget`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attr-formtarget) attribute on a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button "The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.") or [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input "The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.") element.'
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "accept",
          description: 'A comma-separated list of content types that the server accepts.\n\n**Usage note:** This attribute has been removed in HTML5 and should no longer be used. Instead, use the [`accept`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-accept) attribute of the specific [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input "The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.") element.'
        }, {
          name: "autocapitalize",
          description: "This is a nonstandard attribute used by iOS Safari Mobile which controls whether and how the text value for textual form control descendants should be automatically capitalized as it is entered/edited by the user. If the `autocapitalize` attribute is specified on an individual form control descendant, it trumps the form-wide `autocapitalize` setting. The non-deprecated values are available in iOS 5 and later. The default value is `sentences`. Possible values are:\n\n*   `none`: Completely disables automatic capitalization\n*   `sentences`: Automatically capitalize the first letter of sentences.\n*   `words`: Automatically capitalize the first letter of words.\n*   `characters`: Automatically capitalize all characters.\n*   `on`: Deprecated since iOS 5.\n*   `off`: Deprecated since iOS 5."
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/form"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S3", "SM2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "label",
        description: {
          kind: "markdown",
          value: "The label element represents a caption in a user interface. The caption can be associated with a specific form control, known as the label element's labeled control, either using the for attribute, or by putting the form control inside the label element itself."
        },
        attributes: [{
          name: "form",
          description: {
            kind: "markdown",
            value: 'The [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form "The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.") element with which the label is associated (its _form owner_). If specified, the value of the attribute is the `id` of a [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form "The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.") element in the same document. This lets you place label elements anywhere within a document, not just as descendants of their form elements.'
          }
        }, {
          name: "for",
          description: {
            kind: "markdown",
            value: "The [`id`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes#attr-id) of a [labelable](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/Content_categories#Form_labelable) form-related element in the same document as the `<label>` element. The first element in the document with an `id` matching the value of the `for` attribute is the _labeled control_ for this label element, if it is a labelable element. If it is\xA0not labelable then the `for` attribute has no effect. If there are other elements which also match the `id` value, later in the document, they are not considered.\n\n**Note**: A `<label>` element can have both a `for` attribute and a contained control element, as long as the `for` attribute points to the contained control element."
          },
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/label"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "input",
        description: {
          kind: "markdown",
          value: "The input element represents a typed data field, usually with a form control to allow the user to edit the data."
        },
        void: !0,
        attributes: [{
          name: "accept",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "alt",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "autocomplete",
          valueSet: "inputautocomplete",
          browsers: ["C14", "CA18", "E12", "FF4", "FFA4", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "autofocus",
          valueSet: "v"
        }, {
          name: "checked",
          valueSet: "v",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "dirname",
          browsers: ["C17", "CA18", "E79", "FF116", "FFA116", "S6", "SM6"],
          status: {
            baseline: "high",
            baseline_low_date: "2023-08-01",
            baseline_high_date: "2026-02-01"
          }
        }, {
          name: "disabled",
          valueSet: "v",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "form",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "formaction",
          browsers: ["C9", "CA18", "E12", "FF4", "FFA4", "S5", "SM4.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "formenctype",
          valueSet: "et",
          browsers: ["C9", "CA18", "E12", "FF4", "FFA4", "S5", "SM4.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "formmethod",
          valueSet: "fm",
          browsers: ["C9", "CA18", "E12", "FF4", "FFA4", "S5", "SM4.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "formnovalidate",
          valueSet: "v",
          browsers: ["C4", "CA18", "E12", "FF4", "FFA4", "S5", "SM4"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "formtarget",
          browsers: ["C9", "CA18", "E12", "FF4", "FFA4", "S5", "SM4.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "height"
        }, {
          name: "inputmode",
          valueSet: "im"
        }, {
          name: "list"
        }, {
          name: "max",
          browsers: ["C4", "CA18", "E12", "FF16", "FFA16", "S5", "SM4"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "maxlength",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "min",
          browsers: ["C4", "CA18", "E12", "FF16", "FFA16", "S5", "SM4"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "minlength",
          browsers: ["C40", "CA40", "E17", "FF51", "FFA51", "S10.1", "SM10.3"],
          status: {
            baseline: "high",
            baseline_low_date: "2018-04-30",
            baseline_high_date: "2020-10-30"
          }
        }, {
          name: "multiple",
          valueSet: "v",
          browsers: ["C2", "CA18", "E12", "FF3.6", "FFA4", "S4", "SM3.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "name",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "pattern",
          browsers: ["C4", "CA18", "E12", "FF4", "FFA4", "S5", "SM4"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "placeholder",
          browsers: ["C3", "CA18", "E12", "FF4", "FFA4", "S4", "SM3.2"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "popovertarget",
          browsers: ["C114", "CA114", "E114", "FF125", "FFA125", "S17", "SM17"],
          status: {
            baseline: "low",
            baseline_low_date: "2024-04-16"
          }
        }, {
          name: "popovertargetaction",
          browsers: ["C114", "CA114", "E114", "FF125", "FFA125", "S17", "SM17"],
          status: {
            baseline: "low",
            baseline_low_date: "2024-04-16"
          }
        }, {
          name: "readonly",
          valueSet: "v",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "required",
          valueSet: "v",
          browsers: ["C4", "CA18", "E12", "FF4", "FFA4", "S5", "SM4"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "size",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "src",
          browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "step",
          browsers: ["C5", "CA18", "E12", "FF16", "FFA16", "S5", "SM4"],
          status: {
            baseline: "high",
            baseline_low_date: "2015-07-29",
            baseline_high_date: "2018-01-29"
          }
        }, {
          name: "type",
          valueSet: "t"
        }, {
          name: "value"
        }, {
          name: "width"
        }],
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Elements/input"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }