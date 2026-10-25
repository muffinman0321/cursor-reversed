FakeEditor = class extends AnnotationEditor {
      constructor(params) {
        super(params);
        this.annotationElementId = params.annotationElementId;
        this.deleted = true;
      }
      serialize() {
        return this.serializeDeleted();
      }
    };
    SEED = 3285377520;
    MASK_HIGH = 4294901760;
    MASK_LOW = 65535;
    MurmurHash3_64 = class {
      constructor(seed) {
        this.h1 = seed ? seed & 4294967295 : SEED;
        this.h2 = seed ? seed & 4294967295 : SEED;
      }
      update(input) {
        let data, length;
        if (typeof input === "string") {
          data = new Uint8Array(input.length * 2);
          length = 0;
          for (let i = 0, ii2 = input.length; i < ii2; i++) {
            const code = input.charCodeAt(i);
            if (code <= 255) {
              data[length++] = code;
            } else {
              data[length++] = code >>> 8;
              data[length++] = code & 255;
            }
          }
        } else if (ArrayBuffer.isView(input)) {
          data = input.slice();
          length = data.byteLength;
        } else {
          throw new Error("Invalid data format, must be a string or TypedArray.");
        }
        const blockCounts = length >> 2;
        const tailLength = length - blockCounts * 4;
        const dataUint32 = new Uint32Array(data.buffer, 0, blockCounts);
        let k1 = 0,
          k2 = 0;
        let h1 = this.h1,
          h2 = this.h2;
        const C1 = 3432918353,
          C2 = 461845907;
        const C1_LOW = C1 & MASK_LOW,
          C2_LOW = C2 & MASK_LOW;
        for (let i = 0; i < blockCounts; i++) {
          if (i & 1) {
            k1 = dataUint32[i];
            k1 = k1 * C1 & MASK_HIGH | k1 * C1_LOW & MASK_LOW;
            k1 = k1 << 15 | k1 >>> 17;
            k1 = k1 * C2 & MASK_HIGH | k1 * C2_LOW & MASK_LOW;
            h1 ^= k1;
            h1 = h1 << 13 | h1 >>> 19;
            h1 = h1 * 5 + 3864292196;
          } else {
            k2 = dataUint32[i];
            k2 = k2 * C1 & MASK_HIGH | k2 * C1_LOW & MASK_LOW;
            k2 = k2 << 15 | k2 >>> 17;
            k2 = k2 * C2 & MASK_HIGH | k2 * C2_LOW & MASK_LOW;
            h2 ^= k2;
            h2 = h2 << 13 | h2 >>> 19;
            h2 = h2 * 5 + 3864292196;
          }
        }
        k1 = 0;
        switch (tailLength) {
          case 3:
            k1 ^= data[blockCounts * 4 + 2] << 16;
          case 2:
            k1 ^= data[blockCounts * 4 + 1] << 8;
          case 1:
            k1 ^= data[blockCounts * 4];
            k1 = k1 * C1 & MASK_HIGH | k1 * C1_LOW & MASK_LOW;
            k1 = k1 << 15 | k1 >>> 17;
            k1 = k1 * C2 & MASK_HIGH | k1 * C2_LOW & MASK_LOW;
            if (blockCounts & 1) {
              h1 ^= k1;
            } else {
              h2 ^= k1;
            }
        }
        this.h1 = h1;
        this.h2 = h2;
      }
      hexdigest() {
        let h1 = this.h1,
          h2 = this.h2;
        h1 ^= h2 >>> 1;
        h1 = h1 * 3981806797 & MASK_HIGH | h1 * 36045 & MASK_LOW;
        h2 = h2 * 4283543511 & MASK_HIGH | ((h2 << 16 | h1 >>> 16) * 2950163797 & MASK_HIGH) >>> 16;
        h1 ^= h2 >>> 1;
        h1 = h1 * 444984403 & MASK_HIGH | h1 * 60499 & MASK_LOW;
        h2 = h2 * 3301882366 & MASK_HIGH | ((h2 << 16 | h1 >>> 16) * 3120437893 & MASK_HIGH) >>> 16;
        h1 ^= h2 >>> 1;
        return (h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
      }
    };
    SerializableEmpty = Object.freeze({
      map: null,
      hash: "",
      transfer: void 0
    });
    AnnotationStorage = class {
      #modified = false;
      #modifiedIds = null;
      #editorsMap = null;
      #storage = new Map();
      constructor() {
        this.onSetModified = null;
        this.onResetModified = null;
        this.onAnnotationEditor = null;
      }
      getValue(key, defaultValue) {
        const value = this.#storage.get(key);
        if (value === void 0) {
          return defaultValue;
        }
        return Object.assign(defaultValue, value);
      }
      getRawValue(key) {
        return this.#storage.get(key);
      }
      remove(key) {
        const storedValue = this.#storage.get(key);
        if (storedValue === void 0) {
          return;
        }
        if (storedValue instanceof AnnotationEditor) {
          this.#editorsMap.delete(storedValue.annotationElementId);
        }
        this.#storage.delete(key);
        if (this.#storage.size === 0) {
          this.resetModified();
        }
        if (typeof this.onAnnotationEditor === "function") {
          for (const value of this.#storage.values()) {
            if (value instanceof AnnotationEditor) {
              return;
            }
          }
          this.onAnnotationEditor(null);
        }
      }
      setValue(key, value) {
        const obj = this.#storage.get(key);
        let modified = false;
        if (obj !== void 0) {
          for (const [entry, val] of Object.entries(value)) {
            if (obj[entry] !== val) {
              modified = true;
              obj[entry] = val;
            }
          }
        } else {
          modified = true;
          this.#storage.set(key, value);
        }
        if (modified) {
          this.#setModified();
        }
        if (value instanceof AnnotationEditor) {
          (this.#editorsMap ||= new Map()).set(value.annotationElementId, value);
          if (typeof this.onAnnotationEditor === "function") {
            this.onAnnotationEditor(value.constructor._type);
          }
        }
      }
      has(key) {
        return this.#storage.has(key);
      }
      get size() {
        return this.#storage.size;
      }
      #setModified() {
        if (!this.#modified) {
          this.#modified = true;
          if (typeof this.onSetModified === "function") {
            this.onSetModified();
          }
        }
      }
      resetModified() {
        if (this.#modified) {
          this.#modified = false;
          if (typeof this.onResetModified === "function") {
            this.onResetModified();
          }
        }
      }
      get print() {
        return new PrintAnnotationStorage(this);
      }
      get serializable() {
        if (this.#storage.size === 0) {
          return SerializableEmpty;
        }
        const map4 = new Map(),
          hash = new MurmurHash3_64(),
          transfer = [];
        const context2 = Object.create(null);
        let hasBitmap = false;
        for (const [key, val] of this.#storage) {
          const serialized = val instanceof AnnotationEditor ? val.serialize(false, context2) : val;
          if (serialized) {
            map4.set(key, serialized);
            hash.update(`${key}:${JSON.stringify(serialized)}`);
            hasBitmap ||= !!serialized.bitmap;
          }
        }
        if (hasBitmap) {
          for (const value of map4.values()) {
            if (value.bitmap) {
              transfer.push(value.bitmap);
            }
          }
        }
        return map4.size > 0 ? {
          map: map4,
          hash: hash.hexdigest(),
          transfer
        } : SerializableEmpty;
      }
      get editorStats() {
        let stats = null;
        const typeToEditor = new Map();
        let numberOfEditedComments = 0;
        let numberOfDeletedComments = 0;
        for (const value of this.#storage.values()) {
          if (!(value instanceof AnnotationEditor)) {
            if (value.popup) {
              if (value.popup.deleted) {
                numberOfDeletedComments += 1;
              } else {
                numberOfEditedComments += 1;
              }
            }
            continue;
          }
          if (value.isCommentDeleted) {
            numberOfDeletedComments += 1;
          } else if (value.hasEditedComment) {
            numberOfEditedComments += 1;
          }
          const editorStats = value.telemetryFinalData;
          if (!editorStats) {
            continue;
          }
          const {
            type: type2
          } = editorStats;
          if (!typeToEditor.has(type2)) {
            typeToEditor.set(type2, Object.getPrototypeOf(value).constructor);
          }
          stats ||= Object.create(null);
          const map4 = stats[type2] ||= new Map();
          for (const [key, val] of Object.entries(editorStats)) {
            if (key === "type") {
              continue;
            }
            let counters = map4.get(key);
            if (!counters) {
              counters = new Map();
              map4.set(key, counters);
            }
            const count2 = counters.get(val) ?? 0;
            counters.set(val, count2 + 1);
          }
        }
        if (numberOfDeletedComments > 0 || numberOfEditedComments > 0) {
          stats ||= Object.create(null);
          stats.comments = {
            deleted: numberOfDeletedComments,
            edited: numberOfEditedComments
          };
        }
        if (!stats) {
          return null;
        }
        for (const [type2, editor] of typeToEditor) {
          stats[type2] = editor.computeTelemetryFinalData(stats[type2]);
        }
        return stats;
      }
      resetModifiedIds() {
        this.#modifiedIds = null;
      }
      updateEditor(annotationId, data) {
        const value = this.#editorsMap?.get(annotationId);
        if (value) {
          value.updateFromAnnotationLayer(data);
          return true;
        }
        return false;
      }
      getEditor(annotationId) {
        return this.#editorsMap?.get(annotationId) || null;
      }
      get modifiedIds() {
        if (this.#modifiedIds) {
          return this.#modifiedIds;
        }
        const ids = [];
        if (this.#editorsMap) {
          for (const value of this.#editorsMap.values()) {
            if (!value.serialize()) {
              continue;
            }
            ids.push(value.annotationElementId);
          }
        }
        return this.#modifiedIds = {
          ids: new Set(ids),
          hash: ids.join(",")
        };
      }
      [Symbol.iterator]() {
        return this.#storage.entries();
      }
    };
    PrintAnnotationStorage = class extends AnnotationStorage {
      #serializable;
      constructor(parent) {
        super();
        const {
          map: map4,
          hash,
          transfer
        } = parent.serializable;
        const clone3 = structuredClone(map4, transfer ? {
          transfer
        } : null);
        this.#serializable = {
          map: clone3,
          hash,
          transfer
        };
      }
      get print() {
        unreachable("Should not call PrintAnnotationStorage.print");
      }
      get serializable() {
        return this.#serializable;
      }
      get modifiedIds() {
        return shadow(this, "modifiedIds", {
          ids: new Set(),
          hash: ""
        });
      }
    };
    FontLoader = class {
      #systemFonts = new Set();
      constructor({
        ownerDocument = globalThis.document,
        styleElement = null
      }) {
        this._document = ownerDocument;
        this.nativeFontFaces = new Set();
        this.styleElement = null;
        this.loadingRequests = [];
        this.loadTestFontId = 0;
      }
      addNativeFontFace(nativeFontFace) {
        this.nativeFontFaces.add(nativeFontFace);
        this._document.fonts.add(nativeFontFace);
      }
      removeNativeFontFace(nativeFontFace) {
        this.nativeFontFaces.delete(nativeFontFace);
        this._document.fonts.delete(nativeFontFace);
      }
      insertRule(rule) {
        if (!this.styleElement) {
          this.styleElement = this._document.createElement("style");
          this._document.documentElement.getElementsByTagName("head")[0].append(this.styleElement);
        }
        const styleSheet = this.styleElement.sheet;
        styleSheet.insertRule(rule, styleSheet.cssRules.length);
      }
      clear() {
        for (const nativeFontFace of this.nativeFontFaces) {
          this._document.fonts.delete(nativeFontFace);
        }
        this.nativeFontFaces.clear();
        this.#systemFonts.clear();
        if (this.styleElement) {
          this.styleElement.remove();
          this.styleElement = null;
        }
      }
      async loadSystemFont({
        systemFontInfo: info2,
        disableFontFace,
        _inspectFont
      }) {
        if (!info2 || this.#systemFonts.has(info2.loadedName)) {
          return;
        }
        assert3(!disableFontFace, "loadSystemFont shouldn't be called when `disableFontFace` is set.");
        if (this.isFontLoadingAPISupported) {
          const {
            loadedName,
            src,
            style
          } = info2;
          const fontFace = new FontFace(loadedName, src, style);
          this.addNativeFontFace(fontFace);
          try {
            await fontFace.load();
            this.#systemFonts.add(loadedName);
            _inspectFont?.(info2);
          } catch {
            warn(`Cannot load system font: ${info2.baseFontName}, installing it could help to improve PDF rendering.`);
            this.removeNativeFontFace(fontFace);
          }
          return;
        }
        unreachable("Not implemented: loadSystemFont without the Font Loading API.");
      }
      async bind(font) {
        if (font.attached || font.missingFile && !font.systemFontInfo) {
          return;
        }
        font.attached = true;
        if (font.systemFontInfo) {
          await this.loadSystemFont(font);
          return;
        }
        if (this.isFontLoadingAPISupported) {
          const nativeFontFace = font.createNativeFontFace();
          if (nativeFontFace) {
            this.addNativeFontFace(nativeFontFace);
            try {
              await nativeFontFace.loaded;
            } catch (ex) {
              warn(`Failed to load font '${nativeFontFace.family}': '${ex}'.`);
              font.disableFontFace = true;
              throw ex;
            }
          }
          return;
        }
        const rule = font.createFontFaceRule();
        if (rule) {
          this.insertRule(rule);
          if (this.isSyncFontLoadingSupported) {
            return;
          }
          await new Promise(resolve31 => {
            const request3 = this._queueLoadingCallback(resolve31);
            this._prepareFontLoadEvent(font, request3);
          });
        }
      }
      get isFontLoadingAPISupported() {
        const hasFonts = !!this._document?.fonts;
        return shadow(this, "isFontLoadingAPISupported", hasFonts);
      }
      get isSyncFontLoadingSupported() {
        return shadow(this, "isSyncFontLoadingSupported", isNodeJS || util_FeatureTest.platform.isFirefox);
      }
      _queueLoadingCallback(callback) {
        function completeRequest() {
          assert3(!request3.done, "completeRequest() cannot be called twice.");
          request3.done = true;
          while (loadingRequests.length > 0 && loadingRequests[0].done) {
            const otherRequest = loadingRequests.shift();
            setTimeout(otherRequest.callback, 0);
          }
        }
        const {
          loadingRequests
        } = this;
        const request3 = {
          done: false,
          complete: completeRequest,
          callback
        };
        loadingRequests.push(request3);
        return request3;
      }
      get _loadTestFont() {
        const testFont = atob("T1RUTwALAIAAAwAwQ0ZGIDHtZg4AAAOYAAAAgUZGVE1lkzZwAAAEHAAAABxHREVGABQAFQAABDgAAAAeT1MvMlYNYwkAAAEgAAAAYGNtYXABDQLUAAACNAAAAUJoZWFk/xVFDQAAALwAAAA2aGhlYQdkA+oAAAD0AAAAJGhtdHgD6AAAAAAEWAAAAAZtYXhwAAJQAAAAARgAAAAGbmFtZVjmdH4AAAGAAAAAsXBvc3T/hgAzAAADeAAAACAAAQAAAAEAALZRFsRfDzz1AAsD6AAAAADOBOTLAAAAAM4KHDwAAAAAA+gDIQAAAAgAAgAAAAAAAAABAAADIQAAAFoD6AAAAAAD6AABAAAAAAAAAAAAAAAAAAAAAQAAUAAAAgAAAAQD6AH0AAUAAAKKArwAAACMAooCvAAAAeAAMQECAAACAAYJAAAAAAAAAAAAAQAAAAAAAAAAAAAAAFBmRWQAwAAuAC4DIP84AFoDIQAAAAAAAQAAAAAAAAAAACAAIAABAAAADgCuAAEAAAAAAAAAAQAAAAEAAAAAAAEAAQAAAAEAAAAAAAIAAQAAAAEAAAAAAAMAAQAAAAEAAAAAAAQAAQAAAAEAAAAAAAUAAQAAAAEAAAAAAAYAAQAAAAMAAQQJAAAAAgABAAMAAQQJAAEAAgABAAMAAQQJAAIAAgABAAMAAQQJAAMAAgABAAMAAQQJAAQAAgABAAMAAQQJAAUAAgABAAMAAQQJAAYAAgABWABYAAAAAAAAAwAAAAMAAAAcAAEAAAAAADwAAwABAAAAHAAEACAAAAAEAAQAAQAAAC7//wAAAC7////TAAEAAAAAAAABBgAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAD/gwAyAAAAAQAAAAAAAAAAAAAAAAAAAAABAAQEAAEBAQJYAAEBASH4DwD4GwHEAvgcA/gXBIwMAYuL+nz5tQXkD5j3CBLnEQACAQEBIVhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYAAABAQAADwACAQEEE/t3Dov6fAH6fAT+fPp8+nwHDosMCvm1Cvm1DAz6fBQAAAAAAAABAAAAAMmJbzEAAAAAzgTjFQAAAADOBOQpAAEAAAAAAAAADAAUAAQAAAABAAAAAgABAAAAAAAAAAAD6AAAAAAAAA==");
        return shadow(this, "_loadTestFont", testFont);
      }
      _prepareFontLoadEvent(font, request3) {
        function int32(data2, offset) {
          return data2.charCodeAt(offset) << 24 | data2.charCodeAt(offset + 1) << 16 | data2.charCodeAt(offset + 2) << 8 | data2.charCodeAt(offset + 3) & 255;
        }
        function spliceString(s3, offset, remove, insert) {
          const chunk1 = s3.substring(0, offset);
          const chunk2 = s3.substring(offset + remove);
          return chunk1 + insert + chunk2;
        }
        let i, ii2;
        const canvas = this._document.createElement("canvas");
        canvas.width = 1;
        canvas.height = 1;
        const ctx = canvas.getContext("2d");
        let called = 0;
        function isFontReady(name17, callback) {
          if (++called > 30) {
            warn("Load test font never loaded.");
            callback();
            return;
          }
          ctx.font = "30px " + name17;
          ctx.fillText(".", 0, 20);
          const imageData = ctx.getImageData(0, 0, 1, 1);
          if (imageData.data[3] > 0) {
            callback();
            return;
          }
          setTimeout(isFontReady.bind(null, name17, callback));
        }
        const loadTestFontId = `lt${Date.now()}${this.loadTestFontId++}`;
        let data = this._loadTestFont;
        const COMMENT_OFFSET = 976;
        data = spliceString(data, COMMENT_OFFSET, loadTestFontId.length, loadTestFontId);
        const CFF_CHECKSUM_OFFSET = 16;
        const XXXX_VALUE = 1482184792;
        let checksum = int32(data, CFF_CHECKSUM_OFFSET);
        for (i = 0, ii2 = loadTestFontId.length - 3; i < ii2; i += 4) {
          checksum = checksum - XXXX_VALUE + int32(loadTestFontId, i) | 0;
        }
        if (i < loadTestFontId.length) {
          checksum = checksum - XXXX_VALUE + int32(loadTestFontId + "XXX", i) | 0;
        }
        data = spliceString(data, CFF_CHECKSUM_OFFSET, 4, string32(checksum));
        const url2 = `url(data:font/opentype;base64,${btoa(data)});`;
        const rule = `@font-face {font-family:"${loadTestFontId}";src:${url2}}`;
        this.insertRule(rule);
        const div = this._document.createElement("div");
        div.style.visibility = "hidden";
        div.style.width = div.style.height = "10px";
        div.style.position = "absolute";
        div.style.top = div.style.left = "0px";
        for (const name17 of [font.loadedName, loadTestFontId]) {
          const span = this._document.createElement("span");
          span.textContent = "Hi";
          span.style.fontFamily = name17;
          div.append(span);
        }
        this._document.body.append(div);
        isFontReady(loadTestFontId, () => {
          div.remove();
          request3.complete();
        });
      }
    };
    FontFaceObject = class {
      #fontData;
      constructor(translatedData, inspectFont = null, extra, charProcOperatorList) {
        this.compiledGlyphs = Object.create(null);
        this.#fontData = translatedData;
        this._inspectFont = inspectFont;
        if (extra) {
          Object.assign(this, extra);
        }
        if (charProcOperatorList) {
          this.charProcOperatorList = charProcOperatorList;
        }
      }
      createNativeFontFace() {
        if (!this.data || this.disableFontFace) {
          return null;
        }
        let nativeFontFace;
        if (!this.cssFontInfo) {
          nativeFontFace = new FontFace(this.loadedName, this.data, {});
        } else {
          const css = {
            weight: this.cssFontInfo.fontWeight
          };
          if (this.cssFontInfo.italicAngle) {
            css.style = `oblique ${this.cssFontInfo.italicAngle}deg`;
          }
          nativeFontFace = new FontFace(this.cssFontInfo.fontFamily, this.data, css);
        }
        this._inspectFont?.(this);
        return nativeFontFace;
      }
      createFontFaceRule() {
        if (!this.data || this.disableFontFace) {
          return null;
        }
        const url2 = `url(data:${this.mimetype};base64,${toBase64Util(this.data)});`;
        let rule;
        if (!this.cssFontInfo) {
          rule = `@font-face {font-family:"${this.loadedName}";src:${url2}}`;
        } else {
          let css = `font-weight: ${this.cssFontInfo.fontWeight};`;
          if (this.cssFontInfo.italicAngle) {
            css += `font-style: oblique ${this.cssFontInfo.italicAngle}deg;`;
          }
          rule = `@font-face {font-family:"${this.cssFontInfo.fontFamily}";${css}src:${url2}}`;
        }
        this._inspectFont?.(this, url2);
        return rule;
      }
      getPathGenerator(objs, character) {
        if (this.compiledGlyphs[character] !== void 0) {
          return this.compiledGlyphs[character];
        }
        const objId = this.loadedName + "_path_" + character;
        let cmds;
        try {
          cmds = objs.get(objId);
        } catch (ex) {
          warn(`getPathGenerator - ignoring character: "${ex}".`);
        }
        const path57 = new Path2D(cmds || "");
        if (!this.fontExtraProperties) {
          objs.delete(objId);
        }
        return this.compiledGlyphs[character] = path57;
      }
      get black() {
        return this.#fontData.black;
      }
      get bold() {
        return this.#fontData.bold;
      }
      get disableFontFace() {
        return this.#fontData.disableFontFace ?? false;
      }
      get fontExtraProperties() {
        return this.#fontData.fontExtraProperties ?? false;
      }
      get isInvalidPDFjsFont() {
        return this.#fontData.isInvalidPDFjsFont;
      }
      get isType3Font() {
        return this.#fontData.isType3Font;
      }
      get italic() {
        return this.#fontData.italic;
      }
      get missingFile() {
        return this.#fontData.missingFile;
      }
      get remeasure() {
        return this.#fontData.remeasure;
      }
      get vertical() {
        return this.#fontData.vertical;
      }
      get ascent() {
        return this.#fontData.ascent;
      }
      get defaultWidth() {
        return this.#fontData.defaultWidth;
      }
      get descent() {
        return this.#fontData.descent;
      }
      get bbox() {
        return this.#fontData.bbox;
      }
      get fontMatrix() {
        return this.#fontData.fontMatrix;
      }
      get fallbackName() {
        return this.#fontData.fallbackName;
      }
      get loadedName() {
        return this.#fontData.loadedName;
      }
      get mimetype() {
        return this.#fontData.mimetype;
      }
      get name() {
        return this.#fontData.name;
      }
      get data() {
        return this.#fontData.data;
      }
      clearData() {
        this.#fontData.clearData();
      }
      get cssFontInfo() {
        return this.#fontData.cssFontInfo;
      }
      get systemFontInfo() {
        return this.#fontData.systemFontInfo;
      }
      get defaultVMetrics() {
        return this.#fontData.defaultVMetrics;
      }
    };
    isRefProxy = v2 => typeof v2 === "object" && Number.isInteger(v2?.num) && v2.num >= 0 && Number.isInteger(v2?.gen) && v2.gen >= 0;
    isNameProxy = v2 => typeof v2 === "object" && typeof v2?.name === "string";
    isValidExplicitDest = _isValidExplicitDest.bind(null, isRefProxy, isNameProxy);
    LoopbackPort = class {
      #listeners = new Map();
      #deferred = Promise.resolve();
      postMessage(obj, transfer) {
        const event = {
          data: structuredClone(obj, transfer ? {
            transfer
          } : null)
        };
        this.#deferred.then(() => {
          for (const [listener] of this.#listeners) {
            listener.call(this, event);
          }
        });
      }
      addEventListener(name17, listener, options2 = null) {
        let rmAbort = null;
        if (options2?.signal instanceof AbortSignal) {
          const {
            signal
          } = options2;
          if (signal.aborted) {
            warn("LoopbackPort - cannot use an `aborted` signal.");
            return;
          }
          const onAbort = () => this.removeEventListener(name17, listener);
          rmAbort = () => signal.removeEventListener("abort", onAbort);
          signal.addEventListener("abort", onAbort);
        }
        this.#listeners.set(listener, rmAbort);
      }
      removeEventListener(name17, listener) {
        const rmAbort = this.#listeners.get(listener);
        rmAbort?.();
        this.#listeners.delete(listener);
      }
      terminate() {
        for (const [, rmAbort] of this.#listeners) {
          rmAbort?.();
        }
        this.#listeners.clear();
      }
    };
    CallbackKind = {
      DATA: 1,
      ERROR: 2
    };
    StreamKind = {
      CANCEL: 1,
      CANCEL_COMPLETE: 2,
      CLOSE: 3,
      ENQUEUE: 4,
      ERROR: 5,
      PULL: 6,
      PULL_COMPLETE: 7,
      START_COMPLETE: 8
    };