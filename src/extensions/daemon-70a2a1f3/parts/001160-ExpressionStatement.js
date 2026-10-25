EditorToolbar = class _EditorToolbar {
      #toolbar = null;
      #colorPicker = null;
      #editor;
      #buttons = null;
      #altText = null;
      #comment = null;
      #commentButtonDivider = null;
      #signatureDescriptionButton = null;
      static #l10nRemove = null;
      constructor(editor) {
        this.#editor = editor;
        _EditorToolbar.#l10nRemove ||= Object.freeze({
          freetext: "pdfjs-editor-remove-freetext-button",
          highlight: "pdfjs-editor-remove-highlight-button",
          ink: "pdfjs-editor-remove-ink-button",
          stamp: "pdfjs-editor-remove-stamp-button",
          signature: "pdfjs-editor-remove-signature-button"
        });
      }
      render() {
        const editToolbar = this.#toolbar = document.createElement("div");
        editToolbar.classList.add("editToolbar", "hidden");
        editToolbar.setAttribute("role", "toolbar");
        const signal = this.#editor._uiManager._signal;
        if (signal instanceof AbortSignal && !signal.aborted) {
          editToolbar.addEventListener("contextmenu", noContextMenu, {
            signal
          });
          editToolbar.addEventListener("pointerdown", _EditorToolbar.#pointerDown, {
            signal
          });
        }
        const buttons2 = this.#buttons = document.createElement("div");
        buttons2.className = "buttons";
        editToolbar.append(buttons2);
        const position = this.#editor.toolbarPosition;
        if (position) {
          const {
            style
          } = editToolbar;
          const x = this.#editor._uiManager.direction === "ltr" ? 1 - position[0] : position[0];
          style.insetInlineEnd = `${100 * x}%`;
          style.top = `calc(${100 * position[1]}% + var(--editor-toolbar-vert-offset))`;
        }
        return editToolbar;
      }
      get div() {
        return this.#toolbar;
      }
      static #pointerDown(e) {
        e.stopPropagation();
      }
      #focusIn(e) {
        this.#editor._focusEventsAllowed = false;
        stopEvent(e);
      }
      #focusOut(e) {
        this.#editor._focusEventsAllowed = true;
        stopEvent(e);
      }
      #addListenersToElement(element) {
        const signal = this.#editor._uiManager._signal;
        if (!(signal instanceof AbortSignal) || signal.aborted) {
          return false;
        }
        element.addEventListener("focusin", this.#focusIn.bind(this), {
          capture: true,
          signal
        });
        element.addEventListener("focusout", this.#focusOut.bind(this), {
          capture: true,
          signal
        });
        element.addEventListener("contextmenu", noContextMenu, {
          signal
        });
        return true;
      }
      hide() {
        this.#toolbar.classList.add("hidden");
        this.#colorPicker?.hideDropdown();
      }
      show() {
        this.#toolbar.classList.remove("hidden");
        this.#altText?.shown();
        this.#comment?.shown();
      }
      addDeleteButton() {
        const {
          editorType,
          _uiManager
        } = this.#editor;
        const button = document.createElement("button");
        button.classList.add("basic", "deleteButton");
        button.tabIndex = 0;
        button.setAttribute("data-l10n-id", _EditorToolbar.#l10nRemove[editorType]);
        if (this.#addListenersToElement(button)) {
          button.addEventListener("click", e => {
            _uiManager.delete();
          }, {
            signal: _uiManager._signal
          });
        }
        this.#buttons.append(button);
      }
      get #divider() {
        const divider = document.createElement("div");
        divider.className = "divider";
        return divider;
      }
      async addAltText(altText) {
        const button = await altText.render();
        this.#addListenersToElement(button);
        this.#buttons.append(button, this.#divider);
        this.#altText = altText;
      }
      addComment(comment, beforeElement = null) {
        if (this.#comment) {
          return;
        }
        const button = comment.renderForToolbar();
        if (!button) {
          return;
        }
        this.#addListenersToElement(button);
        const divider = this.#commentButtonDivider = this.#divider;
        if (!beforeElement) {
          this.#buttons.append(button, divider);
        } else {
          this.#buttons.insertBefore(button, beforeElement);
          this.#buttons.insertBefore(divider, beforeElement);
        }
        this.#comment = comment;
        comment.toolbar = this;
      }
      addColorPicker(colorPicker) {
        if (this.#colorPicker) {
          return;
        }
        this.#colorPicker = colorPicker;
        const button = colorPicker.renderButton();
        this.#addListenersToElement(button);
        this.#buttons.append(button, this.#divider);
      }
      async addEditSignatureButton(signatureManager) {
        const button = this.#signatureDescriptionButton = await signatureManager.renderEditButton(this.#editor);
        this.#addListenersToElement(button);
        this.#buttons.append(button, this.#divider);
      }
      removeButton(name17) {
        switch (name17) {
          case "comment":
            this.#comment?.removeToolbarCommentButton();
            this.#comment = null;
            this.#commentButtonDivider?.remove();
            this.#commentButtonDivider = null;
            break;
        }
      }
      async addButton(name17, tool) {
        switch (name17) {
          case "colorPicker":
            this.addColorPicker(tool);
            break;
          case "altText":
            await this.addAltText(tool);
            break;
          case "editSignature":
            await this.addEditSignatureButton(tool);
            break;
          case "delete":
            this.addDeleteButton();
            break;
          case "comment":
            this.addComment(tool);
            break;
        }
      }
      async addButtonBefore(name17, tool, beforeSelector) {
        const beforeElement = this.#buttons.querySelector(beforeSelector);
        if (!beforeElement) {
          return;
        }
        if (name17 === "comment") {
          this.addComment(tool, beforeElement);
        }
      }
      updateEditSignatureButton(description3) {
        if (this.#signatureDescriptionButton) {
          this.#signatureDescriptionButton.title = description3;
        }
      }
      remove() {
        this.#toolbar.remove();
        this.#colorPicker?.destroy();
        this.#colorPicker = null;
      }
    };
    FloatingToolbar = class {
      #buttons = null;
      #toolbar = null;
      #uiManager;
      constructor(uiManager) {
        this.#uiManager = uiManager;
      }
      #render() {
        const editToolbar = this.#toolbar = document.createElement("div");
        editToolbar.className = "editToolbar";
        editToolbar.setAttribute("role", "toolbar");
        const signal = this.#uiManager._signal;
        if (signal instanceof AbortSignal && !signal.aborted) {
          editToolbar.addEventListener("contextmenu", noContextMenu, {
            signal
          });
        }
        const buttons2 = this.#buttons = document.createElement("div");
        buttons2.className = "buttons";
        editToolbar.append(buttons2);
        if (this.#uiManager.hasCommentManager()) {
          this.#makeButton("commentButton", `pdfjs-comment-floating-button`, "pdfjs-comment-floating-button-label", () => {
            this.#uiManager.commentSelection("floating_button");
          });
        }
        this.#makeButton("highlightButton", `pdfjs-highlight-floating-button1`, "pdfjs-highlight-floating-button-label", () => {
          this.#uiManager.highlightSelection("floating_button");
        });
        return editToolbar;
      }
      #getLastPoint(boxes, isLTR) {
        let lastY = 0;
        let lastX = 0;
        for (const box of boxes) {
          const y = box.y + box.height;
          if (y < lastY) {
            continue;
          }
          const x = box.x + (isLTR ? box.width : 0);
          if (y > lastY) {
            lastX = x;
            lastY = y;
            continue;
          }
          if (isLTR) {
            if (x > lastX) {
              lastX = x;
            }
          } else if (x < lastX) {
            lastX = x;
          }
        }
        return [isLTR ? 1 - lastX : lastX, lastY];
      }
      show(parent, boxes, isLTR) {
        const [x, y] = this.#getLastPoint(boxes, isLTR);
        const {
          style
        } = this.#toolbar ||= this.#render();
        parent.append(this.#toolbar);
        style.insetInlineEnd = `${100 * x}%`;
        style.top = `calc(${100 * y}% + var(--editor-toolbar-vert-offset))`;
      }
      hide() {
        this.#toolbar.remove();
      }
      #makeButton(buttonClass, l10nId, labelL10nId, clickHandler) {
        const button = document.createElement("button");
        button.classList.add("basic", buttonClass);
        button.tabIndex = 0;
        button.setAttribute("data-l10n-id", l10nId);
        const span = document.createElement("span");
        button.append(span);
        span.className = "visuallyHidden";
        span.setAttribute("data-l10n-id", labelL10nId);
        const signal = this.#uiManager._signal;
        if (signal instanceof AbortSignal && !signal.aborted) {
          button.addEventListener("contextmenu", noContextMenu, {
            signal
          });
          button.addEventListener("click", clickHandler, {
            signal
          });
        }
        this.#buttons.append(button);
      }
    };
    IdManager = class {
      #id = 0;
      get id() {
        return `${AnnotationEditorPrefix}${this.#id++}`;
      }
    };
    ImageManager = class _ImageManager {
      #baseId = getUuid();
      #id = 0;
      #cache = null;
      static get _isSVGFittingCanvas() {
        const svg = `data:image/svg+xml;charset=UTF-8,<svg viewBox="0 0 1 1" width="1" height="1" xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1" style="fill:red;"/></svg>`;
        const canvas = new OffscreenCanvas(1, 3);
        const ctx = canvas.getContext("2d", {
          willReadFrequently: true
        });
        const image2 = new Image();
        image2.src = svg;
        const promise = image2.decode().then(() => {
          ctx.drawImage(image2, 0, 0, 1, 1, 0, 0, 1, 3);
          return new Uint32Array(ctx.getImageData(0, 0, 1, 1).data.buffer)[0] === 0;
        });
        return shadow(this, "_isSVGFittingCanvas", promise);
      }
      async #get(key, rawData) {
        this.#cache ||= new Map();
        let data = this.#cache.get(key);
        if (data === null) {
          return null;
        }
        if (data?.bitmap) {
          data.refCounter += 1;
          return data;
        }
        try {
          data ||= {
            bitmap: null,
            id: `image_${this.#baseId}_${this.#id++}`,
            refCounter: 0,
            isSvg: false
          };
          let image2;
          if (typeof rawData === "string") {
            data.url = rawData;
            image2 = await fetchData(rawData, "blob");
          } else if (rawData instanceof File) {
            image2 = data.file = rawData;
          } else if (rawData instanceof Blob) {
            image2 = rawData;
          }
          if (image2.type === "image/svg+xml") {
            const mustRemoveAspectRatioPromise = _ImageManager._isSVGFittingCanvas;
            const fileReader = new FileReader();
            const imageElement = new Image();
            const imagePromise = new Promise((resolve31, reject2) => {
              imageElement.onload = () => {
                data.bitmap = imageElement;
                data.isSvg = true;
                resolve31();
              };
              fileReader.onload = async () => {
                const url2 = data.svgUrl = fileReader.result;
                imageElement.src = (await mustRemoveAspectRatioPromise) ? `${url2}#svgView(preserveAspectRatio(none))` : url2;
              };
              imageElement.onerror = fileReader.onerror = reject2;
            });
            fileReader.readAsDataURL(image2);
            await imagePromise;
          } else {
            data.bitmap = await createImageBitmap(image2);
          }
          data.refCounter = 1;
        } catch (e) {
          warn(e);
          data = null;
        }
        this.#cache.set(key, data);
        if (data) {
          this.#cache.set(data.id, data);
        }
        return data;
      }
      async getFromFile(file) {
        const {
          lastModified,
          name: name17,
          size,
          type: type2
        } = file;
        return this.#get(`${lastModified}_${name17}_${size}_${type2}`, file);
      }
      async getFromUrl(url2) {
        return this.#get(url2, url2);
      }
      async getFromBlob(id, blobPromise) {
        const blob = await blobPromise;
        return this.#get(id, blob);
      }
      async getFromId(id) {
        this.#cache ||= new Map();
        const data = this.#cache.get(id);
        if (!data) {
          return null;
        }
        if (data.bitmap) {
          data.refCounter += 1;
          return data;
        }
        if (data.file) {
          return this.getFromFile(data.file);
        }
        if (data.blobPromise) {
          const {
            blobPromise
          } = data;
          delete data.blobPromise;
          return this.getFromBlob(data.id, blobPromise);
        }
        return this.getFromUrl(data.url);
      }
      getFromCanvas(id, canvas) {
        this.#cache ||= new Map();
        let data = this.#cache.get(id);
        if (data?.bitmap) {
          data.refCounter += 1;
          return data;
        }
        const offscreen = new OffscreenCanvas(canvas.width, canvas.height);
        const ctx = offscreen.getContext("2d");
        ctx.drawImage(canvas, 0, 0);
        data = {
          bitmap: offscreen.transferToImageBitmap(),
          id: `image_${this.#baseId}_${this.#id++}`,
          refCounter: 1,
          isSvg: false
        };
        this.#cache.set(id, data);
        this.#cache.set(data.id, data);
        return data;
      }
      getSvgUrl(id) {
        const data = this.#cache.get(id);
        if (!data?.isSvg) {
          return null;
        }
        return data.svgUrl;
      }
      deleteId(id) {
        this.#cache ||= new Map();
        const data = this.#cache.get(id);
        if (!data) {
          return;
        }
        data.refCounter -= 1;
        if (data.refCounter !== 0) {
          return;
        }
        const {
          bitmap
        } = data;
        if (!data.url && !data.file) {
          const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
          const ctx = canvas.getContext("bitmaprenderer");
          ctx.transferFromImageBitmap(bitmap);
          data.blobPromise = canvas.convertToBlob();
        }
        bitmap.close?.();
        data.bitmap = null;
      }
      isValidId(id) {
        return id.startsWith(`image_${this.#baseId}_`);
      }
    };
    CommandManager = class {
      #commands = [];
      #locked = false;
      #maxSize;
      #position = -1;
      constructor(maxSize = 128) {
        this.#maxSize = maxSize;
      }
      add({
        cmd,
        undo,
        post,
        mustExec,
        type: type2 = NaN,
        overwriteIfSameType = false,
        keepUndo = false
      }) {
        if (mustExec) {
          cmd();
        }
        if (this.#locked) {
          return;
        }
        const save = {
          cmd,
          undo,
          post,
          type: type2
        };
        if (this.#position === -1) {
          if (this.#commands.length > 0) {
            this.#commands.length = 0;
          }
          this.#position = 0;
          this.#commands.push(save);
          return;
        }
        if (overwriteIfSameType && this.#commands[this.#position].type === type2) {
          if (keepUndo) {
            save.undo = this.#commands[this.#position].undo;
          }
          this.#commands[this.#position] = save;
          return;
        }
        const next = this.#position + 1;
        if (next === this.#maxSize) {
          this.#commands.splice(0, 1);
        } else {
          this.#position = next;
          if (next < this.#commands.length) {
            this.#commands.splice(next);
          }
        }
        this.#commands.push(save);
      }
      undo() {
        if (this.#position === -1) {
          return;
        }
        this.#locked = true;
        const {
          undo,
          post
        } = this.#commands[this.#position];
        undo();
        post?.();
        this.#locked = false;
        this.#position -= 1;
      }
      redo() {
        if (this.#position < this.#commands.length - 1) {
          this.#position += 1;
          this.#locked = true;
          const {
            cmd,
            post
          } = this.#commands[this.#position];
          cmd();
          post?.();
          this.#locked = false;
        }
      }
      hasSomethingToUndo() {
        return this.#position !== -1;
      }
      hasSomethingToRedo() {
        return this.#position < this.#commands.length - 1;
      }
      cleanType(type2) {
        if (this.#position === -1) {
          return;
        }
        for (let i = this.#position; i >= 0; i--) {
          if (this.#commands[i].type !== type2) {
            this.#commands.splice(i + 1, this.#position - i);
            this.#position = i;
            return;
          }
        }
        this.#commands.length = 0;
        this.#position = -1;
      }
      destroy() {
        this.#commands = null;
      }
    };
    KeyboardManager = class {
      constructor(callbacks) {
        this.buffer = [];
        this.callbacks = new Map();
        this.allKeys = new Set();
        const {
          isMac
        } = util_FeatureTest.platform;
        for (const [keys, callback, options2 = {}] of callbacks) {
          for (const key of keys) {
            const isMacKey = key.startsWith("mac+");
            if (isMac && isMacKey) {
              this.callbacks.set(key.slice(4), {
                callback,
                options: options2
              });
              this.allKeys.add(key.split("+").at(-1));
            } else if (!isMac && !isMacKey) {
              this.callbacks.set(key, {
                callback,
                options: options2
              });
              this.allKeys.add(key.split("+").at(-1));
            }
          }
        }
      }
      #serialize(event) {
        if (event.altKey) {
          this.buffer.push("alt");
        }
        if (event.ctrlKey) {
          this.buffer.push("ctrl");
        }
        if (event.metaKey) {
          this.buffer.push("meta");
        }
        if (event.shiftKey) {
          this.buffer.push("shift");
        }
        this.buffer.push(event.key);
        const str3 = this.buffer.join("+");
        this.buffer.length = 0;
        return str3;
      }
      exec(self2, event) {
        if (!this.allKeys.has(event.key)) {
          return;
        }
        const info2 = this.callbacks.get(this.#serialize(event));
        if (!info2) {
          return;
        }
        const {
          callback,
          options: {
            bubbles = false,
            args = [],
            checker = null
          }
        } = info2;
        if (checker && !checker(self2, event)) {
          return;
        }
        callback.bind(self2, ...args, event)();
        if (!bubbles) {
          stopEvent(event);
        }
      }
    };
    ColorManager = class _ColorManager {
      static _colorsMapping = new Map([["CanvasText", [0, 0, 0]], ["Canvas", [255, 255, 255]]]);
      get _colors() {
        const colors = new Map([["CanvasText", null], ["Canvas", null]]);
        getColorValues(colors);
        return shadow(this, "_colors", colors);
      }
      convert(color) {
        const rgb = getRGB(color);
        if (!window.matchMedia("(forced-colors: active)").matches) {
          return rgb;
        }
        for (const [name17, RGB] of this._colors) {
          if (RGB.every((x, i) => x === rgb[i])) {
            return _ColorManager._colorsMapping.get(name17);
          }
        }
        return rgb;
      }
      getHexCode(name17) {
        const rgb = this._colors.get(name17);
        if (!rgb) {
          return name17;
        }
        return Util.makeHexColor(...rgb);
      }
    };