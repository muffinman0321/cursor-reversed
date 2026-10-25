AltText = class _AltText {
      #altText = null;
      #altTextDecorative = false;
      #altTextButton = null;
      #altTextButtonLabel = null;
      #altTextTooltip = null;
      #altTextTooltipTimeout = null;
      #altTextWasFromKeyBoard = false;
      #badge = null;
      #editor = null;
      #guessedText = null;
      #textWithDisclaimer = null;
      #useNewAltTextFlow = false;
      static #l10nNewButton = null;
      static _l10n = null;
      constructor(editor) {
        this.#editor = editor;
        this.#useNewAltTextFlow = editor._uiManager.useNewAltTextFlow;
        _AltText.#l10nNewButton ||= Object.freeze({
          added: "pdfjs-editor-new-alt-text-added-button",
          "added-label": "pdfjs-editor-new-alt-text-added-button-label",
          missing: "pdfjs-editor-new-alt-text-missing-button",
          "missing-label": "pdfjs-editor-new-alt-text-missing-button-label",
          review: "pdfjs-editor-new-alt-text-to-review-button",
          "review-label": "pdfjs-editor-new-alt-text-to-review-button-label"
        });
      }
      static initialize(l10n) {
        _AltText._l10n ??= l10n;
      }
      async render() {
        const altText = this.#altTextButton = document.createElement("button");
        altText.className = "altText";
        altText.tabIndex = "0";
        const label = this.#altTextButtonLabel = document.createElement("span");
        altText.append(label);
        if (this.#useNewAltTextFlow) {
          altText.classList.add("new");
          altText.setAttribute("data-l10n-id", _AltText.#l10nNewButton.missing);
          label.setAttribute("data-l10n-id", _AltText.#l10nNewButton["missing-label"]);
        } else {
          altText.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-button");
          label.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-button-label");
        }
        const signal = this.#editor._uiManager._signal;
        altText.addEventListener("contextmenu", noContextMenu, {
          signal
        });
        altText.addEventListener("pointerdown", event => event.stopPropagation(), {
          signal
        });
        const onClick = event => {
          event.preventDefault();
          this.#editor._uiManager.editAltText(this.#editor);
          if (this.#useNewAltTextFlow) {
            this.#editor._reportTelemetry({
              action: "pdfjs.image.alt_text.image_status_label_clicked",
              data: {
                label: this.#label
              }
            });
          }
        };
        altText.addEventListener("click", onClick, {
          capture: true,
          signal
        });
        altText.addEventListener("keydown", event => {
          if (event.target === altText && event.key === "Enter") {
            this.#altTextWasFromKeyBoard = true;
            onClick(event);
          }
        }, {
          signal
        });
        await this.#setState();
        return altText;
      }
      get #label() {
        return this.#altText && "added" || this.#altText === null && this.guessedText && "review" || "missing";
      }
      finish() {
        if (!this.#altTextButton) {
          return;
        }
        this.#altTextButton.focus({
          focusVisible: this.#altTextWasFromKeyBoard
        });
        this.#altTextWasFromKeyBoard = false;
      }
      isEmpty() {
        if (this.#useNewAltTextFlow) {
          return this.#altText === null;
        }
        return !this.#altText && !this.#altTextDecorative;
      }
      hasData() {
        if (this.#useNewAltTextFlow) {
          return this.#altText !== null || !!this.#guessedText;
        }
        return this.isEmpty();
      }
      get guessedText() {
        return this.#guessedText;
      }
      async setGuessedText(guessedText) {
        if (this.#altText !== null) {
          return;
        }
        this.#guessedText = guessedText;
        this.#textWithDisclaimer = await _AltText._l10n.get("pdfjs-editor-new-alt-text-generated-alt-text-with-disclaimer", {
          generatedAltText: guessedText
        });
        this.#setState();
      }
      toggleAltTextBadge(visibility = false) {
        if (!this.#useNewAltTextFlow || this.#altText) {
          this.#badge?.remove();
          this.#badge = null;
          return;
        }
        if (!this.#badge) {
          const badge = this.#badge = document.createElement("div");
          badge.className = "noAltTextBadge";
          this.#editor.div.append(badge);
        }
        this.#badge.classList.toggle("hidden", !visibility);
      }
      serialize(isForCopying) {
        let altText = this.#altText;
        if (!isForCopying && this.#guessedText === altText) {
          altText = this.#textWithDisclaimer;
        }
        return {
          altText,
          decorative: this.#altTextDecorative,
          guessedText: this.#guessedText,
          textWithDisclaimer: this.#textWithDisclaimer
        };
      }
      get data() {
        return {
          altText: this.#altText,
          decorative: this.#altTextDecorative
        };
      }
      set data({
        altText,
        decorative,
        guessedText,
        textWithDisclaimer,
        cancel = false
      }) {
        if (guessedText) {
          this.#guessedText = guessedText;
          this.#textWithDisclaimer = textWithDisclaimer;
        }
        if (this.#altText === altText && this.#altTextDecorative === decorative) {
          return;
        }
        if (!cancel) {
          this.#altText = altText;
          this.#altTextDecorative = decorative;
        }
        this.#setState();
      }
      toggle(enabled = false) {
        if (!this.#altTextButton) {
          return;
        }
        if (!enabled && this.#altTextTooltipTimeout) {
          clearTimeout(this.#altTextTooltipTimeout);
          this.#altTextTooltipTimeout = null;
        }
        this.#altTextButton.disabled = !enabled;
      }
      shown() {
        this.#editor._reportTelemetry({
          action: "pdfjs.image.alt_text.image_status_label_displayed",
          data: {
            label: this.#label
          }
        });
      }
      destroy() {
        this.#altTextButton?.remove();
        this.#altTextButton = null;
        this.#altTextButtonLabel = null;
        this.#altTextTooltip = null;
        this.#badge?.remove();
        this.#badge = null;
      }
      async #setState() {
        const button = this.#altTextButton;
        if (!button) {
          return;
        }
        if (this.#useNewAltTextFlow) {
          button.classList.toggle("done", !!this.#altText);
          button.setAttribute("data-l10n-id", _AltText.#l10nNewButton[this.#label]);
          this.#altTextButtonLabel?.setAttribute("data-l10n-id", _AltText.#l10nNewButton[`${this.#label}-label`]);
          if (!this.#altText) {
            this.#altTextTooltip?.remove();
            return;
          }
        } else {
          if (!this.#altText && !this.#altTextDecorative) {
            button.classList.remove("done");
            this.#altTextTooltip?.remove();
            return;
          }
          button.classList.add("done");
          button.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-edit-button");
        }
        let tooltip = this.#altTextTooltip;
        if (!tooltip) {
          this.#altTextTooltip = tooltip = document.createElement("span");
          tooltip.className = "tooltip";
          tooltip.setAttribute("role", "tooltip");
          tooltip.id = `alt-text-tooltip-${this.#editor.id}`;
          const DELAY_TO_SHOW_TOOLTIP = 100;
          const signal = this.#editor._uiManager._signal;
          signal.addEventListener("abort", () => {
            clearTimeout(this.#altTextTooltipTimeout);
            this.#altTextTooltipTimeout = null;
          }, {
            once: true
          });
          button.addEventListener("mouseenter", () => {
            this.#altTextTooltipTimeout = setTimeout(() => {
              this.#altTextTooltipTimeout = null;
              this.#altTextTooltip.classList.add("show");
              this.#editor._reportTelemetry({
                action: "alt_text_tooltip"
              });
            }, DELAY_TO_SHOW_TOOLTIP);
          }, {
            signal
          });
          button.addEventListener("mouseleave", () => {
            if (this.#altTextTooltipTimeout) {
              clearTimeout(this.#altTextTooltipTimeout);
              this.#altTextTooltipTimeout = null;
            }
            this.#altTextTooltip?.classList.remove("show");
          }, {
            signal
          });
        }
        if (this.#altTextDecorative) {
          tooltip.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-decorative-tooltip");
        } else {
          tooltip.removeAttribute("data-l10n-id");
          tooltip.textContent = this.#altText;
        }
        if (!tooltip.parentNode) {
          button.append(tooltip);
        }
        const element = this.#editor.getElementForAltText();
        element?.setAttribute("aria-describedby", tooltip.id);
      }
    };
    Comment = class {
      #commentStandaloneButton = null;
      #commentToolbarButton = null;
      #commentWasFromKeyBoard = false;
      #editor = null;
      #initialText = null;
      #richText = null;
      #text = null;
      #date = null;
      #deleted = false;
      #popupPosition = null;
      constructor(editor) {
        this.#editor = editor;
      }
      renderForToolbar() {
        const button = this.#commentToolbarButton = document.createElement("button");
        button.className = "comment";
        return this.#render(button, false);
      }
      renderForStandalone() {
        const button = this.#commentStandaloneButton = document.createElement("button");
        button.className = "annotationCommentButton";
        const position = this.#editor.commentButtonPosition;
        if (position) {
          const {
            style
          } = button;
          style.insetInlineEnd = `calc(${100 * (this.#editor._uiManager.direction === "ltr" ? 1 - position[0] : position[0])}% - var(--comment-button-dim))`;
          style.top = `calc(${100 * position[1]}% - var(--comment-button-dim))`;
          const color = this.#editor.commentButtonColor;
          if (color) {
            style.backgroundColor = color;
          }
        }
        return this.#render(button, true);
      }
      focusButton() {
        setTimeout(() => {
          (this.#commentStandaloneButton ?? this.#commentToolbarButton)?.focus();
        }, 0);
      }
      onUpdatedColor() {
        if (!this.#commentStandaloneButton) {
          return;
        }
        const color = this.#editor.commentButtonColor;
        if (color) {
          this.#commentStandaloneButton.style.backgroundColor = color;
        }
        this.#editor._uiManager.updatePopupColor(this.#editor);
      }
      get commentButtonWidth() {
        return (this.#commentStandaloneButton?.getBoundingClientRect().width ?? 0) / this.#editor.parent.boundingClientRect.width;
      }
      get commentPopupPositionInLayer() {
        if (this.#popupPosition) {
          return this.#popupPosition;
        }
        if (!this.#commentStandaloneButton) {
          return null;
        }
        const {
          x,
          y,
          height
        } = this.#commentStandaloneButton.getBoundingClientRect();
        const {
          x: parentX,
          y: parentY,
          width: parentWidth,
          height: parentHeight
        } = this.#editor.parent.boundingClientRect;
        return [(x - parentX) / parentWidth, (y + height - parentY) / parentHeight];
      }
      set commentPopupPositionInLayer(pos) {
        this.#popupPosition = pos;
      }
      hasDefaultPopupPosition() {
        return this.#popupPosition === null;
      }
      removeStandaloneCommentButton() {
        this.#commentStandaloneButton?.remove();
        this.#commentStandaloneButton = null;
      }
      removeToolbarCommentButton() {
        this.#commentToolbarButton?.remove();
        this.#commentToolbarButton = null;
      }
      setCommentButtonStates({
        selected,
        hasPopup
      }) {
        if (!this.#commentStandaloneButton) {
          return;
        }
        this.#commentStandaloneButton.classList.toggle("selected", selected);
        this.#commentStandaloneButton.ariaExpanded = hasPopup;
      }
      #render(comment, isStandalone) {
        if (!this.#editor._uiManager.hasCommentManager()) {
          return null;
        }
        comment.tabIndex = "0";
        comment.ariaHasPopup = "dialog";
        if (isStandalone) {
          comment.ariaControls = "commentPopup";
          comment.setAttribute("data-l10n-id", "pdfjs-show-comment-button");
        } else {
          comment.ariaControlsElements = [this.#editor._uiManager.getCommentDialogElement()];
          comment.setAttribute("data-l10n-id", "pdfjs-editor-edit-comment-button");
        }
        const signal = this.#editor._uiManager._signal;
        if (!(signal instanceof AbortSignal) || signal.aborted) {
          return comment;
        }
        comment.addEventListener("contextmenu", noContextMenu, {
          signal
        });
        if (isStandalone) {
          comment.addEventListener("focusin", e => {
            this.#editor._focusEventsAllowed = false;
            stopEvent(e);
          }, {
            capture: true,
            signal
          });
          comment.addEventListener("focusout", e => {
            this.#editor._focusEventsAllowed = true;
            stopEvent(e);
          }, {
            capture: true,
            signal
          });
        }
        comment.addEventListener("pointerdown", event => event.stopPropagation(), {
          signal
        });
        const onClick = event => {
          event.preventDefault();
          if (comment === this.#commentToolbarButton) {
            this.edit();
          } else {
            this.#editor.toggleComment(true);
          }
        };
        comment.addEventListener("click", onClick, {
          capture: true,
          signal
        });
        comment.addEventListener("keydown", event => {
          if (event.target === comment && event.key === "Enter") {
            this.#commentWasFromKeyBoard = true;
            onClick(event);
          }
        }, {
          signal
        });
        comment.addEventListener("pointerenter", () => {
          this.#editor.toggleComment(false, true);
        }, {
          signal
        });
        comment.addEventListener("pointerleave", () => {
          this.#editor.toggleComment(false, false);
        }, {
          signal
        });
        return comment;
      }
      edit(options2) {
        const position = this.commentPopupPositionInLayer;
        let posX, posY;
        if (position) {
          [posX, posY] = position;
        } else {
          [posX, posY] = this.#editor.commentButtonPosition;
          const {
            width,
            height,
            x,
            y
          } = this.#editor;
          posX = x + posX * width;
          posY = y + posY * height;
        }
        const parentDimensions = this.#editor.parent.boundingClientRect;
        const {
          x: parentX,
          y: parentY,
          width: parentWidth,
          height: parentHeight
        } = parentDimensions;
        this.#editor._uiManager.editComment(this.#editor, parentX + posX * parentWidth, parentY + posY * parentHeight, {
          ...options2,
          parentDimensions
        });
      }
      finish() {
        if (!this.#commentToolbarButton) {
          return;
        }
        this.#commentToolbarButton.focus({
          focusVisible: this.#commentWasFromKeyBoard
        });
        this.#commentWasFromKeyBoard = false;
      }
      isDeleted() {
        return this.#deleted || this.#text === "";
      }
      isEmpty() {
        return this.#text === null;
      }
      hasBeenEdited() {
        return this.isDeleted() || this.#text !== this.#initialText;
      }
      serialize() {
        return this.data;
      }
      get data() {
        return {
          text: this.#text,
          richText: this.#richText,
          date: this.#date,
          deleted: this.isDeleted()
        };
      }
      set data(text4) {
        if (text4 !== this.#text) {
          this.#richText = null;
        }
        if (text4 === null) {
          this.#text = "";
          this.#deleted = true;
          return;
        }
        this.#text = text4;
        this.#date = new Date();
        this.#deleted = false;
      }
      setInitialText(text4, richText = null) {
        this.#initialText = text4;
        this.data = text4;
        this.#date = null;
        this.#richText = richText;
      }
      shown() {}
      destroy() {
        this.#commentToolbarButton?.remove();
        this.#commentToolbarButton = null;
        this.#commentStandaloneButton?.remove();
        this.#commentStandaloneButton = null;
        this.#text = "";
        this.#richText = null;
        this.#date = null;
        this.#editor = null;
        this.#commentWasFromKeyBoard = false;
        this.#deleted = false;
      }
    };
    TouchManager = class _TouchManager {
      #container;
      #isPinching = false;
      #isPinchingStopped = null;
      #isPinchingDisabled;
      #onPinchStart;
      #onPinching;
      #onPinchEnd;
      #pointerDownAC = null;
      #signal;
      #touchInfo = null;
      #touchManagerAC;
      #touchMoveAC = null;
      constructor({
        container,
        isPinchingDisabled = null,
        isPinchingStopped = null,
        onPinchStart = null,
        onPinching = null,
        onPinchEnd = null,
        signal
      }) {
        this.#container = container;
        this.#isPinchingStopped = isPinchingStopped;
        this.#isPinchingDisabled = isPinchingDisabled;
        this.#onPinchStart = onPinchStart;
        this.#onPinching = onPinching;
        this.#onPinchEnd = onPinchEnd;
        this.#touchManagerAC = new AbortController();
        this.#signal = AbortSignal.any([signal, this.#touchManagerAC.signal]);
        container.addEventListener("touchstart", this.#onTouchStart.bind(this), {
          passive: false,
          signal: this.#signal
        });
      }
      get MIN_TOUCH_DISTANCE_TO_PINCH() {
        return 35 / OutputScale.pixelRatio;
      }
      #onTouchStart(evt) {
        if (this.#isPinchingDisabled?.()) {
          return;
        }
        if (evt.touches.length === 1) {
          if (this.#pointerDownAC) {
            return;
          }
          const pointerDownAC = this.#pointerDownAC = new AbortController();
          const signal = AbortSignal.any([this.#signal, pointerDownAC.signal]);
          const container = this.#container;
          const opts = {
            capture: true,
            signal,
            passive: false
          };
          const cancelPointerDown = e => {
            if (e.pointerType === "touch") {
              this.#pointerDownAC?.abort();
              this.#pointerDownAC = null;
            }
          };
          container.addEventListener("pointerdown", e => {
            if (e.pointerType === "touch") {
              stopEvent(e);
              cancelPointerDown(e);
            }
          }, opts);
          container.addEventListener("pointerup", cancelPointerDown, opts);
          container.addEventListener("pointercancel", cancelPointerDown, opts);
          return;
        }
        if (!this.#touchMoveAC) {
          this.#touchMoveAC = new AbortController();
          const signal = AbortSignal.any([this.#signal, this.#touchMoveAC.signal]);
          const container = this.#container;
          const opt = {
            signal,
            capture: false,
            passive: false
          };
          container.addEventListener("touchmove", this.#onTouchMove.bind(this), opt);
          const onTouchEnd = this.#onTouchEnd.bind(this);
          container.addEventListener("touchend", onTouchEnd, opt);
          container.addEventListener("touchcancel", onTouchEnd, opt);
          opt.capture = true;
          container.addEventListener("pointerdown", stopEvent, opt);
          container.addEventListener("pointermove", stopEvent, opt);
          container.addEventListener("pointercancel", stopEvent, opt);
          container.addEventListener("pointerup", stopEvent, opt);
          this.#onPinchStart?.();
        }
        stopEvent(evt);
        if (evt.touches.length !== 2 || this.#isPinchingStopped?.()) {
          this.#touchInfo = null;
          return;
        }
        let [touch0, touch1] = evt.touches;
        if (touch0.identifier > touch1.identifier) {
          [touch0, touch1] = [touch1, touch0];
        }
        this.#touchInfo = {
          touch0X: touch0.screenX,
          touch0Y: touch0.screenY,
          touch1X: touch1.screenX,
          touch1Y: touch1.screenY
        };
      }
      #onTouchMove(evt) {
        if (!this.#touchInfo || evt.touches.length !== 2) {
          return;
        }
        stopEvent(evt);
        let [touch0, touch1] = evt.touches;
        if (touch0.identifier > touch1.identifier) {
          [touch0, touch1] = [touch1, touch0];
        }
        const {
          screenX: screen0X,
          screenY: screen0Y
        } = touch0;
        const {
          screenX: screen1X,
          screenY: screen1Y
        } = touch1;
        const touchInfo = this.#touchInfo;
        const {
          touch0X: pTouch0X,
          touch0Y: pTouch0Y,
          touch1X: pTouch1X,
          touch1Y: pTouch1Y
        } = touchInfo;
        const prevGapX = pTouch1X - pTouch0X;
        const prevGapY = pTouch1Y - pTouch0Y;
        const currGapX = screen1X - screen0X;
        const currGapY = screen1Y - screen0Y;
        const distance2 = Math.hypot(currGapX, currGapY) || 1;
        const pDistance = Math.hypot(prevGapX, prevGapY) || 1;
        if (!this.#isPinching && Math.abs(pDistance - distance2) <= _TouchManager.MIN_TOUCH_DISTANCE_TO_PINCH) {
          return;
        }
        touchInfo.touch0X = screen0X;
        touchInfo.touch0Y = screen0Y;
        touchInfo.touch1X = screen1X;
        touchInfo.touch1Y = screen1Y;
        if (!this.#isPinching) {
          this.#isPinching = true;
          return;
        }
        const origin = [(screen0X + screen1X) / 2, (screen0Y + screen1Y) / 2];
        this.#onPinching?.(origin, pDistance, distance2);
      }
      #onTouchEnd(evt) {
        if (evt.touches.length >= 2) {
          return;
        }
        if (this.#touchMoveAC) {
          this.#touchMoveAC.abort();
          this.#touchMoveAC = null;
          this.#onPinchEnd?.();
        }
        if (!this.#touchInfo) {
          return;
        }
        stopEvent(evt);
        this.#touchInfo = null;
        this.#isPinching = false;
      }
      destroy() {
        this.#touchManagerAC?.abort();
        this.#touchManagerAC = null;
        this.#pointerDownAC?.abort();
        this.#pointerDownAC = null;
      }
    };