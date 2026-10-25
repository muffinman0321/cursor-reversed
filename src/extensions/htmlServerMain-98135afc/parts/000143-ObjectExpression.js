{
        name: "accesskey",
        description: {
          kind: "markdown",
          value: "Provides a hint for generating a keyboard shortcut for the current element. This attribute consists of a space-separated list of characters. The browser should use the first one that exists on the computer keyboard layout."
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/accesskey"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "autocapitalize",
        description: {
          kind: "markdown",
          value: "Controls whether and how text input is automatically capitalized as it is entered/edited by the user. It can have the following values:\n\n*   `off` or `none`, no autocapitalization is applied (all letters default to lowercase)\n*   `on` or `sentences`, the first letter of each sentence defaults to a capital letter; all other letters default to lowercase\n*   `words`, the first letter of each word defaults to a capital letter; all other letters default to lowercase\n*   `characters`, all letters should default to uppercase"
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/autocapitalize"
        }],
        browsers: ["C43", "CA43", "E79", "FF111", "FFA111", "SM5"],
        status: {
          baseline: !1
        }
      }, {
        name: "autocorrect",
        description: {
          kind: "markdown",
          value: "Controls whether autocorrection of editable text is enabled for spelling and/or punctuation errors."
        },
        valueSet: "o",
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/autocorrect"
        }],
        browsers: ["FF136", "FFA136", "S14.1", "SM14.5"],
        status: {
          baseline: !1
        }
      }, {
        name: "autofocus",
        description: {
          kind: "markdown",
          value: "Indicates that an element should be focused on page load, or when the [`<dialog>`](https://developer.mozilla.org/docs/Web/HTML/Element/dialog) that it is part of is displayed."
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/autofocus"
        }],
        browsers: ["C79", "CA79", "E79", "FF110", "FFA110", "S15.4", "SM16.4"],
        status: {
          baseline: "high",
          baseline_low_date: "2023-03-27",
          baseline_high_date: "2025-09-27"
        }
      }, {
        name: "class",
        description: {
          kind: "markdown",
          value: 'A space-separated list of the classes of the element. Classes allows CSS and JavaScript to select and access specific elements via the [class selectors](https://developer.mozilla.org/docs/Web/CSS/Class_selectors) or functions like the method [`Document.getElementsByClassName()`](https://developer.mozilla.org/docs/Web/API/Document/getElementsByClassName "returns an array-like object of all child elements which have all of the given class names.").'
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/class"
        }]
      }, {
        name: "contenteditable",
        description: {
          kind: "markdown",
          value: "An enumerated attribute indicating if the element should be editable by the user. If so, the browser modifies its widget to allow editing. The attribute must take one of the following values:\n\n*   `true` or the _empty string_, which indicates that the element must be editable;\n*   `false`, which indicates that the element must not be editable."
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/contenteditable"
        }],
        browsers: ["C1", "CA18", "E12", "FF3", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "contextmenu",
        description: {
          kind: "markdown",
          value: 'The `[**id**](#attr-id)` of a [`<menu>`](https://developer.mozilla.org/docs/Web/HTML/Element/menu "The HTML <menu> element represents a group of commands that a user can perform or activate. This includes both list menus, which might appear across the top of a screen, as well as context menus, such as those that might appear underneath a button after it has been clicked.") to use as the contextual menu for this element.'
        }
      }, {
        name: "dir",
        description: {
          kind: "markdown",
          value: "An enumerated attribute indicating the directionality of the element's text. It can have the following values:\n\n*   `ltr`, which means _left to right_ and is to be used for languages that are written from the left to the right (like English);\n*   `rtl`, which means _right to left_ and is to be used for languages that are written from the right to the left (like Arabic);\n*   `auto`, which lets the user agent decide. It uses a basic algorithm as it parses the characters inside the element until it finds a character with a strong directionality, then it applies that directionality to the whole element."
        },
        valueSet: "d",
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/dir"
        }]
      }, {
        name: "draggable",
        description: {
          kind: "markdown",
          value: "An enumerated attribute indicating whether the element can be dragged, using the [Drag and Drop API](https://developer.mozilla.org/docs/DragDrop/Drag_and_Drop). It can have the following values:\n\n*   `true`, which indicates that the element may be dragged\n*   `false`, which indicates that the element may not be dragged."
        },
        valueSet: "b",
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/draggable"
        }]
      }, {
        name: "dropzone",
        description: {
          kind: "markdown",
          value: "An enumerated attribute indicating what types of content can be dropped on an element, using the [Drag and Drop API](https://developer.mozilla.org/docs/DragDrop/Drag_and_Drop). It can have the following values:\n\n*   `copy`, which indicates that dropping will create a copy of the element that was dragged\n*   `move`, which indicates that the element that was dragged will be moved to this new location.\n*   `link`, will create a link to the dragged data."
        }
      }, {
        name: "enterkeyhint",
        description: {
          kind: "markdown",
          value: "An enumerated attribute defining what action label (or icon) to present for the enter key on virtual keyboards."
        },
        valueSet: "enterkeyhint",
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/enterkeyhint"
        }],
        browsers: ["C77", "CA77", "E79", "FF94", "FFA94", "S13.1", "SM13.4"],
        status: {
          baseline: "high",
          baseline_low_date: "2021-11-02",
          baseline_high_date: "2024-05-02"
        }
      }, {
        name: "exportparts",
        description: {
          kind: "markdown",
          value: "Used to transitively export shadow parts from a nested shadow tree into a containing light tree."
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/exportparts"
        }],
        browsers: ["C73", "CA73", "E79", "FF72", "FFA79", "S13.1", "SM13.4"],
        status: {
          baseline: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        }
      }, {
        name: "hidden",
        description: {
          kind: "markdown",
          value: "A Boolean attribute indicates that the element is not yet, or is no longer, _relevant_. For example, it can be used to hide elements of the page that can't be used until the login process has been completed. The browser won't render such elements. This attribute must not be used to hide content that could legitimately be shown."
        },
        valueSet: "v",
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/hidden"
        }]
      }, {
        name: "id",
        description: {
          kind: "markdown",
          value: "Defines a unique identifier (ID) which must be unique in the whole document. Its purpose is to identify the element when linking (using a fragment identifier), scripting, or styling (with CSS)."
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/id"
        }]
      }, {
        name: "inert",
        description: {
          kind: "markdown",
          value: "Indicates that the element and all of its flat tree descendants become _inert_. Modal `<dialog>`s generated with [`showModal()`](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/showModal) escape inertness, meaning that they don't inherit inertness from their ancestors, but can only be made inert by having the `inert` attribute explicitly set on themselves."
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/inert"
        }],
        browsers: ["C102", "CA102", "E102", "FF112", "FFA112", "S15.5", "SM15.5"],
        status: {
          baseline: "high",
          baseline_low_date: "2023-04-11",
          baseline_high_date: "2025-10-11"
        }
      }, {
        name: "inputmode",
        description: {
          kind: "markdown",
          value: 'Provides a hint to browsers as to the type of virtual keyboard configuration to use when editing this element or its contents. Used primarily on [`<input>`](https://developer.mozilla.org/docs/Web/HTML/Element/input "The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.") elements, but is usable on any element while in `[contenteditable](https://developer.mozilla.org/docs/Web/HTML/Global_attributes#attr-contenteditable)` mode.'
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/inputmode"
        }],
        browsers: ["C66", "CA66", "E79", "FF95", "FFA79", "S12.1", "SM12.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2021-12-07",
          baseline_high_date: "2024-06-07"
        }
      }, {
        name: "is",
        description: {
          kind: "markdown",
          value: "Allows you to specify that a standard HTML element should behave like a registered custom built-in element (see [Using custom elements](https://developer.mozilla.org/docs/Web/Web_Components/Using_custom_elements) for more details)."
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/is"
        }],
        browsers: ["C67", "CA67", "E79", "FF63", "FFA63"],
        status: {
          baseline: !1
        }
      }, {
        name: "itemid",
        description: {
          kind: "markdown",
          value: "The unique, global identifier of an item."
        }
      }, {
        name: "itemprop",
        description: {
          kind: "markdown",
          value: "Used to add properties to an item. Every HTML element may have an `itemprop` attribute specified, where an `itemprop` consists of a name and value pair."
        }
      }, {
        name: "itemref",
        description: {
          kind: "markdown",
          value: "Properties that are not descendants of an element with the `itemscope` attribute can be associated with the item using an `itemref`. It provides a list of element ids (not `itemid`s) with additional properties elsewhere in the document."
        }
      }, {
        name: "itemscope",
        description: {
          kind: "markdown",
          value: "`itemscope` (usually) works along with `[itemtype](https://developer.mozilla.org/docs/Web/HTML/Global_attributes#attr-itemtype)` to specify that the HTML contained in a block is about a particular item. `itemscope` creates the Item and defines the scope of the `itemtype` associated with it. `itemtype` is a valid URL of a vocabulary (such as [schema.org](https://schema.org/)) that describes the item and its properties context."
        },
        valueSet: "v"
      }, {
        name: "itemtype",
        description: {
          kind: "markdown",
          value: "Specifies the URL of the vocabulary that will be used to define `itemprop`s (item properties) in the data structure. `[itemscope](https://developer.mozilla.org/docs/Web/HTML/Global_attributes#attr-itemscope)` is used to set the scope of where in the data structure the vocabulary set by `itemtype` will be active."
        }
      }, {
        name: "lang",
        description: {
          kind: "markdown",
          value: "Helps define the language of an element: the language that non-editable elements are in, or the language that editable elements should be written in by the user. The attribute contains one \u201Clanguage tag\u201D (made of hyphen-separated \u201Clanguage subtags\u201D) in the format defined in [_Tags for Identifying Languages (BCP47)_](https://www.ietf.org/rfc/bcp/bcp47.txt). [**xml:lang**](#attr-xml:lang) has priority over it."
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/lang"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "nonce",
        description: {
          kind: "markdown",
          value: 'Defines a cryptographic nonce ("number used once") which can be used by [Content Security Policy](https://developer.mozilla.org/docs/Web/HTTP/Guides/CSP) to determine whether or not a given fetch will be allowed to proceed for a given element.'
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/nonce"
        }],
        browsers: ["C61", "CA61", "E79", "FF75", "FFA79", "S15.5", "SM15.5"],
        status: {
          baseline: "high",
          baseline_low_date: "2022-05-16",
          baseline_high_date: "2024-11-16"
        }
      }, {
        name: "part",
        description: {
          kind: "markdown",
          value: 'A space-separated list of the part names of the element. Part names allows CSS to select and style specific elements in a shadow tree via the [`::part`](https://developer.mozilla.org/docs/Web/CSS/::part "The ::part CSS pseudo-element represents any element within a shadow tree that has a matching part attribute.") pseudo-element.'
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/part"
        }],
        browsers: ["C73", "CA73", "E79", "FF72", "FFA79", "S13.1", "SM13.4"],
        status: {
          baseline: "high",
          baseline_low_date: "2020-07-28",
          baseline_high_date: "2023-01-28"
        }
      }, {
        name: "popover",
        description: {
          kind: "markdown",
          value: "Designates an element as a popover element."
        },
        valueSet: "popover",
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover"
        }],
        browsers: ["C114", "CA114", "E114", "FF125", "FFA125", "S17", "SM17"],
        status: {
          baseline: "low",
          baseline_low_date: "2024-04-16"
        }
      }, {
        name: "role",
        valueSet: "roles"
      }, {
        name: "slot",
        description: {
          kind: "markdown",
          value: "Assigns a slot in a [shadow DOM](https://developer.mozilla.org/docs/Web/Web_Components/Shadow_DOM) shadow tree to an element: An element with a `slot` attribute is assigned to the slot created by the [`<slot>`](https://developer.mozilla.org/docs/Web/HTML/Element/slot \"The HTML <slot> element\u2014part of the Web Components technology suite\u2014is a placeholder inside a web component that you can fill with your own markup, which lets you create separate DOM trees and present them together.\") element whose `[name](https://developer.mozilla.org/docs/Web/HTML/Element/slot#attr-name)` attribute's value matches that `slot` attribute's value."
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/slot"
        }],
        browsers: ["C53", "CA53", "E79", "FF63", "FFA63", "S10", "SM10"],
        status: {
          baseline: "high",
          baseline_low_date: "2020-01-15",
          baseline_high_date: "2022-07-15"
        }
      }, {
        name: "spellcheck",
        description: {
          kind: "markdown",
          value: "An enumerated attribute defines whether the element may be checked for spelling errors. It may have the following values:\n\n*   `true`, which indicates that the element should be, if possible, checked for spelling errors;\n*   `false`, which indicates that the element should not be checked for spelling errors."
        },
        valueSet: "b",
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/spellcheck"
        }],
        browsers: ["C9", "CA47", "E12", "FF2", "FFA57", "S5.1", "SM5"],
        status: {
          baseline: "high",
          baseline_low_date: "2017-11-28",
          baseline_high_date: "2020-05-28"
        }
      }, {
        name: "style",
        description: {
          kind: "markdown",
          value: 'Contains [CSS](https://developer.mozilla.org/docs/Web/CSS) styling declarations to be applied to the element. Note that it is recommended for styles to be defined in a separate file or files. This attribute and the [`<style>`](https://developer.mozilla.org/docs/Web/HTML/Element/style "The HTML <style> element contains style information for a document, or part of a document.") element have mainly the purpose of allowing for quick styling, for example for testing purposes.'
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/style"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S1", "SM1"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "tabindex",
        description: {
          kind: "markdown",
          value: `An integer attribute indicating if the element can take input focus (is _focusable_), if it should participate to sequential keyboard navigation, and if so, at what position. It can take several values:

*   a _negative value_ means that the element should be focusable, but should not be reachable via sequential keyboard navigation;
*   \`0\` means that the element should be focusable and reachable via sequential keyboard navigation, but its relative order is defined by the platform convention;
*   a _positive value_ means that the element should be focusable and reachable via sequential keyboard navigation; the order in which the elements are focused is the increasing value of the [**tabindex**](#attr-tabindex). If several elements share the same tabindex, their relative order follows their relative positions in the document.`
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/tabindex"
        }],
        browsers: ["C1", "CA18", "E12", "FF1.5", "FFA4", "S3.1", "SM2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "title",
        description: {
          kind: "markdown",
          value: "Contains a text representing advisory information related to the element it belongs to. Such information can typically, but not necessarily, be presented to the user as a tooltip."
        },
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/title"
        }],
        browsers: ["C1", "CA18", "E12", "FF1", "FFA4", "S4", "SM3.2"],
        status: {
          baseline: "high",
          baseline_low_date: "2015-07-29",
          baseline_high_date: "2018-01-29"
        }
      }, {
        name: "translate",
        description: {
          kind: "markdown",
          value: "An enumerated attribute that is used to specify whether an element's attribute values and the values of its [`Text`](https://developer.mozilla.org/docs/Web/API/Text \"The Text interface represents the textual content of Element or Attr. If an element has no markup within its content, it has a single child implementing Text that contains the element's text. However, if the element contains markup, it is parsed into information items and Text nodes that form its children.\") node children are to be translated when the page is localized, or whether to leave them unchanged. It can have the following values:\n\n*   empty string and `yes`, which indicates that the element will be translated.\n*   `no`, which indicates that the element will not be translated."
        },
        valueSet: "y",
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/translate"
        }],
        browsers: ["C19", "CA25", "E79", "FF111", "FFA111", "S6", "SM6"],
        status: {
          baseline: "high",
          baseline_low_date: "2023-03-14",
          baseline_high_date: "2025-09-14"
        }
      }, {
        name: "virtualkeyboardpolicy",
        description: {
          kind: "markdown",
          value: "When specified on an element that the element's content is editable (for example, it is an `<input>` or `<textarea>` element, or an element with the `contenteditable` attribute set), it controls the on-screen virtual keyboard behavior on devices such as tablets, mobile phones, or other devices where a hardware keyboard may not be available."
        },
        valueSet: "b",
        references: [{
          name: "MDN Reference",
          url: "https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/virtualkeyboardpolicy"
        }],
        browsers: ["C94", "CA94", "E94"],
        status: {
          baseline: !1
        }
      }, {
        name: "onabort",
        description: {
          kind: "markdown",
          value: "The loading of a resource has been aborted."
        }
      }, {
        name: "onblur",
        description: {
          kind: "markdown",
          value: "An element has lost focus (does not bubble)."
        }
      }, {
        name: "oncanplay",
        description: {
          kind: "markdown",
          value: "The user agent can play the media, but estimates that not enough data has been loaded to play the media up to its end without having to stop for further buffering of content."
        }
      }, {
        name: "oncanplaythrough",
        description: {
          kind: "markdown",
          value: "The user agent can play the media up to its end without having to stop for further buffering of content."
        }
      }, {
        name: "onchange",
        description: {
          kind: "markdown",
          value: "The change event is fired for <input>, <select>, and <textarea> elements when a change to the element's value is committed by the user."
        }
      }, {
        name: "onclick",
        description: {
          kind: "markdown",
          value: "A pointing device button has been pressed and released on an element."
        }
      }, {
        name: "oncontextmenu",
        description: {
          kind: "markdown",
          value: "The right button of the mouse is clicked (before the context menu is displayed)."
        }
      }, {
        name: "ondblclick",
        description: {
          kind: "markdown",
          value: "A pointing device button is clicked twice on an element."
        }
      }, {
        name: "ondrag",
        description: {
          kind: "markdown",
          value: "An element or text selection is being dragged (every 350ms)."
        }
      }, {
        name: "ondragend",
        description: {
          kind: "markdown",
          value: "A drag operation is being ended (by releasing a mouse button or hitting the escape key)."
        }
      }, {
        name: "ondragenter",
        description: {
          kind: "markdown",
          value: "A dragged element or text selection enters a valid drop target."
        }
      }, {
        name: "ondragleave",
        description: {
          kind: "markdown",
          value: "A dragged element or text selection leaves a valid drop target."
        }
      }, {
        name: "ondragover",
        description: {
          kind: "markdown",
          value: "An element or text selection is being dragged over a valid drop target (every 350ms)."
        }
      }, {
        name: "ondragstart",
        description: {
          kind: "markdown",
          value: "The user starts dragging an element or text selection."
        }
      }, {
        name: "ondrop",
        description: {
          kind: "markdown",
          value: "An element is dropped on a valid drop target."
        }
      }, {
        name: "ondurationchange",
        description: {
          kind: "markdown",
          value: "The duration attribute has been updated."
        }
      }, {
        name: "onemptied",
        description: {
          kind: "markdown",
          value: "The media has become empty; for example, this event is sent if the media has already been loaded (or partially loaded), and the load() method is called to reload it."
        }
      }, {
        name: "onended",
        description: {
          kind: "markdown",
          value: "Playback has stopped because the end of the media was reached."
        }
      }, {
        name: "onerror",
        description: {
          kind: "markdown",
          value: "A resource failed to load."
        }
      }, {
        name: "onfocus",
        description: {
          kind: "markdown",
          value: "An element has received focus (does not bubble)."
        }
      }, {
        name: "onformchange"
      }, {
        name: "onforminput"
      }, {
        name: "oninput",
        description: {
          kind: "markdown",
          value: "The value of an element changes or the content of an element with the attribute contenteditable is modified."
        }
      }, {
        name: "oninvalid",
        description: {
          kind: "markdown",
          value: "A submittable element has been checked and doesn't satisfy its constraints."
        }
      }, {
        name: "onkeydown",
        description: {
          kind: "markdown",
          value: "A key is pressed down."
        }
      }, {
        name: "onkeypress",
        description: {
          kind: "markdown",
          value: "A key is pressed down and that key normally produces a character value (use input instead)."
        }
      }, {
        name: "onkeyup",
        description: {
          kind: "markdown",
          value: "A key is released."
        }
      }, {
        name: "onload",
        description: {
          kind: "markdown",
          value: "A resource and its dependent resources have finished loading."
        }
      }, {
        name: "onloadeddata",
        description: {
          kind: "markdown",
          value: "The first frame of the media has finished loading."
        }
      }, {
        name: "onloadedmetadata",
        description: {
          kind: "markdown",
          value: "The metadata has been loaded."
        }
      }, {
        name: "onloadstart",
        description: {
          kind: "markdown",
          value: "Progress has begun."
        }
      }, {
        name: "onmousedown",
        description: {
          kind: "markdown",
          value: "A pointing device button (usually a mouse) is pressed on an element."
        }
      }, {
        name: "onmousemove",
        description: {
          kind: "markdown",
          value: "A pointing device is moved over an element."
        }
      }, {
        name: "onmouseout",
        description: {
          kind: "markdown",
          value: "A pointing device is moved off the element that has the listener attached or off one of its children."
        }
      }, {
        name: "onmouseover",
        description: {
          kind: "markdown",
          value: "A pointing device is moved onto the element that has the listener attached or onto one of its children."
        }
      }, {
        name: "onmouseup",
        description: {
          kind: "markdown",
          value: "A pointing device button is released over an element."
        }
      }, {
        name: "onmousewheel"
      }, {
        name: "onmouseenter",
        description: {
          kind: "markdown",
          value: "A pointing device is moved onto the element that has the listener attached."
        }
      }, {
        name: "onmouseleave",
        description: {
          kind: "markdown",
          value: "A pointing device is moved off the element that has the listener attached."
        }
      }, {
        name: "onpause",
        description: {
          kind: "markdown",
          value: "Playback has been paused."
        }
      }, {
        name: "onplay",
        description: {
          kind: "markdown",
          value: "Playback has begun."
        }
      }, {
        name: "onplaying",
        description: {
          kind: "markdown",
          value: "Playback is ready to start after having been paused or delayed due to lack of data."
        }
      }, {
        name: "onprogress",
        description: {
          kind: "markdown",
          value: "In progress."
        }
      }, {
        name: "onratechange",
        description: {
          kind: "markdown",
          value: "The playback rate has changed."
        }
      }, {
        name: "onreset",
        description: {
          kind: "markdown",
          value: "A form is reset."
        }
      }, {
        name: "onresize",
        description: {
          kind: "markdown",
          value: "The document view has been resized."
        }
      }, {
        name: "onreadystatechange",
        description: {
          kind: "markdown",
          value: "The readyState attribute of a document has changed."
        }
      }, {
        name: "onscroll",
        description: {
          kind: "markdown",
          value: "The document view or an element has been scrolled."
        }
      }, {
        name: "onseeked",
        description: {
          kind: "markdown",
          value: "A seek operation completed."
        }
      }, {
        name: "onseeking",
        description: {
          kind: "markdown",
          value: "A seek operation began."
        }
      }, {
        name: "onselect",
        description: {
          kind: "markdown",
          value: "Some text is being selected."
        }
      }, {
        name: "onshow",
        description: {
          kind: "markdown",
          value: "A contextmenu event was fired on/bubbled to an element that has a contextmenu attribute"
        }
      }, {
        name: "onstalled",
        description: {
          kind: "markdown",
          value: "The user agent is trying to fetch media data, but data is unexpectedly not forthcoming."
        }
      }, {
        name: "onsubmit",
        description: {
          kind: "markdown",
          value: "A form is submitted."
        }
      }, {
        name: "onsuspend",
        description: {
          kind: "markdown",
          value: "Media data loading has been suspended."
        }
      }, {
        name: "ontimeupdate",
        description: {
          kind: "markdown",
          value: "The time indicated by the currentTime attribute has been updated."
        }
      }, {
        name: "onvolumechange",
        description: {
          kind: "markdown",
          value: "The volume has changed."
        }
      }, {
        name: "onwaiting",
        description: {
          kind: "markdown",
          value: "Playback has stopped because of a temporary lack of data."
        }
      }, {
        name: "onpointercancel",
        description: {
          kind: "markdown",
          value: "The pointer is unlikely to produce any more events."
        }
      }, {
        name: "onpointerdown",
        description: {
          kind: "markdown",
          value: "The pointer enters the active buttons state."
        }
      }, {
        name: "onpointerenter",
        description: {
          kind: "markdown",
          value: "Pointing device is moved inside the hit-testing boundary."
        }
      }, {
        name: "onpointerleave",
        description: {
          kind: "markdown",
          value: "Pointing device is moved out of the hit-testing boundary."
        }
      }, {
        name: "onpointerlockchange",
        description: {
          kind: "markdown",
          value: "The pointer was locked or released."
        }
      }, {
        name: "onpointerlockerror",
        description: {
          kind: "markdown",
          value: "It was impossible to lock the pointer for technical reasons or because the permission was denied."
        }
      }, {
        name: "onpointermove",
        description: {
          kind: "markdown",
          value: "The pointer changed coordinates."
        }
      }, {
        name: "onpointerout",
        description: {
          kind: "markdown",
          value: "The pointing device moved out of hit-testing boundary or leaves detectable hover range."
        }
      }, {
        name: "onpointerover",
        description: {
          kind: "markdown",
          value: "The pointing device is moved into the hit-testing boundary."
        }
      }, {
        name: "onpointerup",
        description: {
          kind: "markdown",
          value: "The pointer leaves the active buttons state."
        }
      }, {
        name: "aria-activedescendant",
        references: [{
          name: "WAI-ARIA Reference",
          url: "https://www.w3.org/TR/wai-aria-1.1/#aria-activedescendant"
        }],
        description: {
          kind: "markdown",
          value: "Identifies the currently active element when DOM focus is on a [`composite`](https://www.w3.org/TR/wai-aria-1.1/#composite) widget, [`textbox`](https://www.w3.org/TR/wai-aria-1.1/#textbox), [`group`](https://www.w3.org/TR/wai-aria-1.1/#group), or [`application`](https://www.w3.org/TR/wai-aria-1.1/#application)."
        }
      }