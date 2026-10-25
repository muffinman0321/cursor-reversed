getOperatorList({
    stream: e,
    task: t,
    resources: a,
    operatorList: r,
    initialState: i = null,
    fallbackFontDict: n = null,
    prevRefs: s = null
  }) {
    const o = e.dict?.objId,
      c = new RefSet(s);
    if (o) {
      if (s?.has(o)) throw new Error(`getOperatorList - ignoring circular reference: ${o}`);
      c.put(o);
    }
    a ||= Dict.empty;
    i ||= new EvalState();
    if (!r) throw new Error('getOperatorList: missing "operatorList" parameter');
    const l = this,
      h = this.xref,
      u = new LocalImageCache(),
      d = new LocalColorSpaceCache(),
      f = new LocalGStateCache(),
      g = new LocalTilingPatternCache(),
      p = new Map(),
      m = a.get("XObject") || Dict.empty,
      b = a.get("Pattern") || Dict.empty,
      y = new StateManager(i),
      w = new EvaluatorPreprocessor(e, h, y),
      x = new TimeSlotManager();
    function closePendingRestoreOPS(e) {
      for (let e = 0, t = w.savedStatesDepth; e < t; e++) r.addOp(me, []);
    }
    return new Promise(function promiseBody(e, i) {
      const next = function (t) {
        Promise.all([t, r.ready]).then(function () {
          try {
            promiseBody(e, i);
          } catch (e) {
            i(e);
          }
        }, i);
      };
      t.ensureNotTerminated();
      x.reset();
      const s = {};
      let o, S, k, C, v, F;
      for (; !(o = x.check());) {
        s.args = null;
        if (!w.read(s)) break;
        let e = s.args,
          i = s.fn;
        switch (0 | i) {
          case bt:
            F = e[0] instanceof Name;
            v = e[0].name;
            if (F) {
              const t = u.getByName(v);
              if (t) {
                addCachedImageOps(r, t);
                e = null;
                continue;
              }
            }
            next(new Promise(function (e, i) {
              if (!F) throw new FormatError("XObject must be referred to by name.");
              let n = m.getRaw(v);
              if (n instanceof Ref) {
                const t = u.getByRef(n) || l._regionalImageCache.getByRef(n) || l.globalImageCache.getData(n, l.pageIndex);
                if (t) {
                  addCachedImageOps(r, t);
                  e();
                  return;
                }
                n = h.fetch(n);
              }
              if (!(n instanceof BaseStream)) throw new FormatError("XObject should be a stream");
              const s = n.dict.get("Subtype");
              if (!(s instanceof Name)) throw new FormatError("XObject should have a Name subtype");
              if ("Form" !== s.name) {
                if ("Image" !== s.name) {
                  if ("PS" !== s.name) throw new FormatError(`Unhandled XObject subtype ${s.name}`);
                  info("Ignored XObject subtype PS");
                  e();
                } else l.buildPaintImageXObject({
                  resources: a,
                  image: n,
                  operatorList: r,
                  cacheKey: v,
                  localImageCache: u,
                  localColorSpaceCache: d
                }).then(e, i);
              } else {
                y.save();
                l.buildFormXObject(a, n, null, r, t, y.state.clone({
                  newPath: !0
                }), d, c).then(function () {
                  y.restore();
                  e();
                }, i);
              }
            }).catch(function (e) {
              if (!(e instanceof AbortException)) {
                if (!l.options.ignoreErrors) throw e;
                warn(`getOperatorList - ignoring XObject: "${e}".`);
              }
            }));
            return;
          case qe:
            const s = e[1];
            next(l.handleSetFont(a, e, null, r, t, y.state, n).then(function (e) {
              r.addDependency(e);
              r.addOp(qe, [e, s]);
            }));
            return;
          case mt:
            const o = e[0].cacheKey;
            if (o) {
              const t = u.getByName(o);
              if (t) {
                addCachedImageOps(r, t);
                e = null;
                continue;
              }
            }
            next(l.buildPaintImageXObject({
              resources: a,
              image: e[0],
              isInline: !0,
              operatorList: r,
              cacheKey: o,
              localImageCache: u,
              localColorSpaceCache: d
            }));
            return;
          case Ke:
            if (!y.state.font) {
              l.ensureStateFont(y.state);
              continue;
            }
            e[0] = l.handleText(e[0], y.state);
            break;
          case Je:
            if (!y.state.font) {
              l.ensureStateFont(y.state);
              continue;
            }
            const w = [],
              x = y.state;
            for (const t of e[0]) "string" == typeof t ? w.push(...l.handleText(t, x)) : "number" == typeof t && w.push(t);
            e[0] = w;
            i = Ke;
            break;
          case Ye:
            if (!y.state.font) {
              l.ensureStateFont(y.state);
              continue;
            }
            r.addOp(Ve);
            e[0] = l.handleText(e[0], y.state);
            i = Ke;
            break;
          case Ze:
            if (!y.state.font) {
              l.ensureStateFont(y.state);
              continue;
            }
            r.addOp(Ve);
            r.addOp(je, [e.shift()]);
            r.addOp(_e, [e.shift()]);
            e[0] = l.handleText(e[0], y.state);
            i = Ke;
            break;
          case He:
            y.state.textRenderingMode = e[0];
            break;
          case at:
            {
              const t = l._getColorSpace(e[0], a, d);
              if (t instanceof ColorSpace) {
                y.state.fillColorSpace = t;
                continue;
              }
              next(l._handleColorSpace(t).then(e => {
                y.state.fillColorSpace = e || ColorSpaceUtils.gray;
              }));
              return;
            }
          case tt:
            {
              const t = l._getColorSpace(e[0], a, d);
              if (t instanceof ColorSpace) {
                y.state.strokeColorSpace = t;
                continue;
              }
              next(l._handleColorSpace(t).then(e => {
                y.state.strokeColorSpace = e || ColorSpaceUtils.gray;
              }));
              return;
            }
          case nt:
            C = y.state.fillColorSpace;
            e = [C.getRgbHex(e, 0)];
            i = ht;
            break;
          case rt:
            C = y.state.strokeColorSpace;
            e = [C.getRgbHex(e, 0)];
            i = lt;
            break;
          case ct:
            y.state.fillColorSpace = ColorSpaceUtils.gray;
            e = [ColorSpaceUtils.gray.getRgbHex(e, 0)];
            i = ht;
            break;
          case ot:
            y.state.strokeColorSpace = ColorSpaceUtils.gray;
            e = [ColorSpaceUtils.gray.getRgbHex(e, 0)];
            i = lt;
            break;
          case dt:
            y.state.fillColorSpace = ColorSpaceUtils.cmyk;
            e = [ColorSpaceUtils.cmyk.getRgbHex(e, 0)];
            i = ht;
            break;
          case ut:
            y.state.strokeColorSpace = ColorSpaceUtils.cmyk;
            e = [ColorSpaceUtils.cmyk.getRgbHex(e, 0)];
            i = lt;
            break;
          case ht:
            y.state.fillColorSpace = ColorSpaceUtils.rgb;
            e = [ColorSpaceUtils.rgb.getRgbHex(e, 0)];
            break;
          case lt:
            y.state.strokeColorSpace = ColorSpaceUtils.rgb;
            e = [ColorSpaceUtils.rgb.getRgbHex(e, 0)];
            break;
          case st:
            C = y.state.patternFillColorSpace;
            if (!C) {
              if (isNumberArray(e, null)) {
                e = [ColorSpaceUtils.gray.getRgbHex(e, 0)];
                i = ht;
                break;
              }
              e = [];
              i = Xt;
              break;
            }
            if ("Pattern" === C.name) {
              next(l.handleColorN(r, st, e, C, b, a, t, d, g, p));
              return;
            }
            e = [C.getRgbHex(e, 0)];
            i = ht;
            break;
          case it:
            C = y.state.patternStrokeColorSpace;
            if (!C) {
              if (isNumberArray(e, null)) {
                e = [ColorSpaceUtils.gray.getRgbHex(e, 0)];
                i = lt;
                break;
              }
              e = [];
              i = Ut;
              break;
            }
            if ("Pattern" === C.name) {
              next(l.handleColorN(r, it, e, C, b, a, t, d, g, p));
              return;
            }
            e = [C.getRgbHex(e, 0)];
            i = lt;
            break;
          case ft:
            let T;
            try {
              const t = a.get("Shading");
              if (!t) throw new FormatError("No shading resource found");
              T = t.get(e[0].name);
              if (!T) throw new FormatError("No shading object found");
            } catch (e) {
              if (e instanceof AbortException) continue;
              if (l.options.ignoreErrors) {
                warn(`getOperatorList - ignoring Shading: "${e}".`);
                continue;
              }
              throw e;
            }
            const O = l.parseShading({
              shading: T,
              resources: a,
              localColorSpaceCache: d,
              localShadingPatternCache: p
            });
            if (!O) continue;
            e = [O];
            i = ft;
            break;
          case ge:
            F = e[0] instanceof Name;
            v = e[0].name;
            if (F) {
              const t = f.getByName(v);
              if (t) {
                t.length > 0 && r.addOp(ge, [t]);
                e = null;
                continue;
              }
            }
            next(new Promise(function (e, i) {
              if (!F) throw new FormatError("GState must be referred to by name.");
              const n = a.get("ExtGState");
              if (!(n instanceof Dict)) throw new FormatError("ExtGState should be a dictionary.");
              const s = n.get(v);
              if (!(s instanceof Dict)) throw new FormatError("GState should be a dictionary.");
              l.setGState({
                resources: a,
                gState: s,
                operatorList: r,
                cacheKey: v,
                task: t,
                stateManager: y,
                localGStateCache: f,
                localColorSpaceCache: d,
                seenRefs: c
              }).then(e, i);
            }).catch(function (e) {
              if (!(e instanceof AbortException)) {
                if (!l.options.ignoreErrors) throw e;
                warn(`getOperatorList - ignoring ExtGState: "${e}".`);
              }
            }));
            return;
          case oe:
            {
              const [t] = e;
              if ("number" != typeof t) {
                warn(`Invalid setLineWidth: ${t}`);
                continue;
              }
              e[0] = Math.abs(t);
              break;
            }
          case ue:
            {
              const t = e[1];
              if ("number" != typeof t) {
                warn(`Invalid setDash: ${t}`);
                continue;
              }
              const a = e[0];
              if (!Array.isArray(a)) {
                warn(`Invalid setDash: ${a}`);
                continue;
              }
              a.some(e => "number" != typeof e) && (e[0] = a.filter(e => "number" == typeof e));
              break;
            }
          case ye:
          case we:
          case xe:
          case Se:
          case Ae:
          case ke:
          case Ce:
            l.buildPath(i, e, y.state);
            continue;
          case ve:
          case Fe:
          case Ie:
          case Te:
          case Oe:
          case Me:
          case De:
          case Be:
          case Re:
            {
              const {
                state: {
                  pathBuffer: e,
                  pathMinMax: t
                }
              } = y;
              i !== Fe && i !== De && i !== Be || e.push($t);
              if (0 === e.length) r.addOp(jt, [i, [null], null]);else {
                r.addOp(jt, [i, [new Float32Array(e)], t.slice()]);
                e.length = 0;
                t.set([1 / 0, 1 / 0, -1 / 0, -1 / 0], 0);
              }
              continue;
            }
          case Ge:
            r.addOp(i, [new Float32Array(e)]);
            continue;
          case yt:
          case wt:
          case kt:
          case Ct:
            continue;
          case St:
            if (!(e[0] instanceof Name)) {
              warn(`Expected name for beginMarkedContentProps arg0=${e[0]}`);
              r.addOp(St, ["OC", null]);
              continue;
            }
            if ("OC" === e[0].name) {
              next(l.parseMarkedContentProps(e[1], a).then(e => {
                r.addOp(St, ["OC", e]);
              }).catch(e => {
                if (!(e instanceof AbortException)) {
                  if (!l.options.ignoreErrors) throw e;
                  warn(`getOperatorList - ignoring beginMarkedContentProps: "${e}".`);
                  r.addOp(St, ["OC", null]);
                }
              }));
              return;
            }
            e = [e[0].name, e[1] instanceof Dict ? e[1].get("MCID") : null];
            break;
          default:
            if (null !== e) {
              for (S = 0, k = e.length; S < k && !(e[S] instanceof Dict); S++);
              if (S < k) {
                warn("getOperatorList - ignoring operator: " + i);
                continue;
              }
            }
        }
        r.addOp(i, e);
      }
      if (o) next(yn);else {
        closePendingRestoreOPS();
        e();
      }
    }).catch(e => {
      if (!(e instanceof AbortException)) {
        if (!this.options.ignoreErrors) throw e;
        warn(`getOperatorList - ignoring errors during "${t.name}" task: "${e}".`);
        closePendingRestoreOPS();
      }
    });
  }
  getTextContent({
    stream: e,
    task: a,
    resources: r,
    stateManager: i = null,
    includeMarkedContent: n = !1,
    sink: s,
    seenStyles: o = new Set(),
    viewBox: c,
    lang: l = null,
    markedContentData: h = null,
    disableNormalization: u = !1,
    keepWhiteSpace: d = !1,
    prevRefs: f = null,
    intersector: g = null
  }) {
    const p = e.dict?.objId,
      m = new RefSet(f);
    if (p) {
      if (f?.has(p)) throw new Error(`getTextContent - ignoring circular reference: ${p}`);
      m.put(p);
    }
    r ||= Dict.empty;
    i ||= new StateManager(new TextState());
    n && (h ||= {
      level: 0
    });
    const b = {
        items: [],
        styles: Object.create(null),
        lang: l
      },
      y = {
        initialized: !1,
        str: [],
        totalWidth: 0,
        totalHeight: 0,
        width: 0,
        height: 0,
        vertical: !1,
        prevTransform: null,
        textAdvanceScale: 0,
        spaceInFlowMin: 0,
        spaceInFlowMax: 0,
        trackingSpaceMin: 1 / 0,
        negativeSpaceMax: -1 / 0,
        notASpace: -1 / 0,
        transform: null,
        fontName: null,
        hasEOL: !1
      },
      w = [" ", " "];
    let x = 0;
    function saveLastChar(e) {
      const t = (x + 1) % 2,
        a = " " !== w[x] && " " === w[t];
      w[x] = e;
      x = t;
      return !d && a;
    }
    function shouldAddWhitepsace() {
      return !d && " " !== w[x] && " " === w[(x + 1) % 2];
    }
    function resetLastChars() {
      w[0] = w[1] = " ";
      x = 0;
    }
    const S = this,
      k = this.xref,
      C = [];
    let v = null;
    const F = new LocalImageCache(),
      T = new LocalGStateCache(),
      O = new EvaluatorPreprocessor(e, k, i);
    let M;
    function pushWhitespace({
      width: e = 0,
      height: t = 0,
      transform: a = y.prevTransform,
      fontName: r = y.fontName
    }) {
      g?.addExtraChar(" ");
      b.items.push({
        str: " ",
        dir: "ltr",
        width: e,
        height: t,
        transform: a,
        fontName: r,
        hasEOL: !1
      });
    }
    function getCurrentTextTransform() {
      const e = M.font,
        a = [M.fontSize * M.textHScale, 0, 0, M.fontSize, 0, M.textRise];
      if (e.isType3Font && (M.fontSize <= 1 || e.isCharBBox) && !isArrayEqual(M.fontMatrix, t)) {
        const t = e.bbox[3] - e.bbox[1];
        t > 0 && (a[3] *= t * M.fontMatrix[3]);
      }
      return Util.transform(M.ctm, Util.transform(M.textMatrix, a));
    }
    function ensureTextContentItem() {
      if (y.initialized) return y;
      const {
        font: e,
        loadedName: t
      } = M;
      if (!o.has(t)) {
        o.add(t);
        b.styles[t] = {
          fontFamily: e.fallbackName,
          ascent: e.ascent,
          descent: e.descent,
          vertical: e.vertical
        };
        if (S.options.fontExtraProperties && e.systemFontInfo) {
          const a = b.styles[t];
          a.fontSubstitution = e.systemFontInfo.css;
          a.fontSubstitutionLoadedName = e.systemFontInfo.loadedName;
        }
      }
      y.fontName = t;
      const a = y.transform = getCurrentTextTransform();
      if (e.vertical) {
        y.width = y.totalWidth = Math.hypot(a[0], a[1]);
        y.height = y.totalHeight = 0;
        y.vertical = !0;
      } else {
        y.width = y.totalWidth = 0;
        y.height = y.totalHeight = Math.hypot(a[2], a[3]);
        y.vertical = !1;
      }
      const r = Math.hypot(M.textLineMatrix[0], M.textLineMatrix[1]),
        i = Math.hypot(M.ctm[0], M.ctm[1]);
      y.textAdvanceScale = i * r;
      const {
        fontSize: n
      } = M;
      y.trackingSpaceMin = .102 * n;
      y.notASpace = .03 * n;
      y.negativeSpaceMax = -.2 * n;
      y.spaceInFlowMin = .102 * n;
      y.spaceInFlowMax = .6 * n;
      y.hasEOL = !1;
      y.initialized = !0;
      return y;
    }
    function updateAdvanceScale() {
      if (!y.initialized) return;
      const e = Math.hypot(M.textLineMatrix[0], M.textLineMatrix[1]),
        t = Math.hypot(M.ctm[0], M.ctm[1]) * e;
      if (t !== y.textAdvanceScale) {
        if (y.vertical) {
          y.totalHeight += y.height * y.textAdvanceScale;
          y.height = 0;
        } else {
          y.totalWidth += y.width * y.textAdvanceScale;
          y.width = 0;
        }
        y.textAdvanceScale = t;
      }
    }
    function runBidiTransform(e) {
      let t = e.str.join("");
      u || (t = function normalizeUnicode(e) {
        if (!Qt) {
          Qt = /([\u00a0\u00b5\u037e\u0eb3\u2000-\u200a\u202f\u2126\ufb00-\ufb04\ufb06\ufb20-\ufb36\ufb38-\ufb3c\ufb3e\ufb40-\ufb41\ufb43-\ufb44\ufb46-\ufba1\ufba4-\ufba9\ufbae-\ufbb1\ufbd3-\ufbdc\ufbde-\ufbe7\ufbea-\ufbf8\ufbfc-\ufbfd\ufc00-\ufc5d\ufc64-\ufcf1\ufcf5-\ufd3d\ufd88\ufdf4\ufdfa-\ufdfb\ufe71\ufe77\ufe79\ufe7b\ufe7d]+)|(\ufb05+)/gu;
          ea = new Map([["ﬅ", "ſt"]]);
        }
        return e.replaceAll(Qt, (e, t, a) => t ? t.normalize("NFKC") : ea.get(a));
      }(t));
      const a = bidi(t, -1, e.vertical);
      return {
        str: a.str,
        dir: a.dir,
        width: Math.abs(e.totalWidth),
        height: Math.abs(e.totalHeight),
        transform: e.transform,
        fontName: e.fontName,
        hasEOL: e.hasEOL
      };
    }
    async function handleSetFont(e, i) {
      const n = await S.loadFont(e, i, r, a);
      M.loadedName = n.loadedName;
      M.font = n.font;
      M.fontMatrix = n.font.fontMatrix || t;
    }
    function applyInverseRotation(e, t, a) {
      const r = Math.hypot(a[0], a[1]);
      return [(a[0] * e + a[1] * t) / r, (a[2] * e + a[3] * t) / r];
    }
    function compareWithLastPosition(e) {
      const t = getCurrentTextTransform();
      let a = t[4],
        r = t[5];
      if (M.font?.vertical) {
        if (a < c[0] || a > c[2] || r + e < c[1] || r > c[3]) return !1;
      } else if (a + e < c[0] || a > c[2] || r < c[1] || r > c[3]) return !1;
      if (!M.font || !y.prevTransform) return !0;
      let i = y.prevTransform[4],
        n = y.prevTransform[5];
      if (i === a && n === r) return !0;
      let s = -1;
      t[0] && 0 === t[1] && 0 === t[2] ? s = t[0] > 0 ? 0 : 180 : t[1] && 0 === t[0] && 0 === t[3] && (s = t[1] > 0 ? 90 : 270);
      switch (s) {
        case 0:
          break;
        case 90:
          [a, r] = [r, a];
          [i, n] = [n, i];
          break;
        case 180:
          [a, r, i, n] = [-a, -r, -i, -n];
          break;
        case 270:
          [a, r] = [-r, -a];
          [i, n] = [-n, -i];
          break;
        default:
          [a, r] = applyInverseRotation(a, r, t);
          [i, n] = applyInverseRotation(i, n, y.prevTransform);
      }
      if (M.font.vertical) {
        const e = (n - r) / y.textAdvanceScale,
          t = a - i,
          s = Math.sign(y.height);
        if (e < s * y.negativeSpaceMax) {
          if (Math.abs(t) > .5 * y.width) {
            appendEOL();
            return !0;
          }
          resetLastChars();
          flushTextContentItem();
          return !0;
        }
        if (Math.abs(t) > y.width) {
          appendEOL();
          return !0;
        }
        e <= s * y.notASpace && resetLastChars();
        if (e <= s * y.trackingSpaceMin) {
          if (shouldAddWhitepsace()) {
            resetLastChars();
            flushTextContentItem();
            pushWhitespace({
              height: Math.abs(e)
            });
          } else y.height += e;
        } else if (!addFakeSpaces(e, y.prevTransform, s)) if (0 === y.str.length) {
          resetLastChars();
          pushWhitespace({
            height: Math.abs(e)
          });
        } else y.height += e;
        Math.abs(t) > .25 * y.width && flushTextContentItem();
        return !0;
      }
      const o = (a - i) / y.textAdvanceScale,
        l = r - n,
        h = Math.sign(y.width);
      if (o < h * y.negativeSpaceMax) {
        if (Math.abs(l) > .5 * y.height) {
          appendEOL();
          return !0;
        }
        resetLastChars();
        flushTextContentItem();
        return !0;
      }
      if (Math.abs(l) > y.height) {
        appendEOL();
        return !0;
      }
      o <= h * y.notASpace && resetLastChars();
      if (o <= h * y.trackingSpaceMin) {
        if (shouldAddWhitepsace()) {
          resetLastChars();
          flushTextContentItem();
          pushWhitespace({
            width: Math.abs(o)
          });
        } else y.width += o;
      } else if (!addFakeSpaces(o, y.prevTransform, h)) if (0 === y.str.length) {
        resetLastChars();
        pushWhitespace({
          width: Math.abs(o)
        });
      } else y.width += o;
      Math.abs(l) > .25 * y.height && flushTextContentItem();
      return !0;
    }
    function buildTextContentItem({
      chars: e,
      extraSpacing: t
    }) {
      const a = M.font;
      if (!e) {
        const e = M.charSpacing + t;
        e && (a.vertical ? M.translateTextMatrix(0, -e) : M.translateTextMatrix(e * M.textHScale, 0));
        d && compareWithLastPosition(0);
        return;
      }
      const r = a.charsToGlyphs(e),
        i = M.fontMatrix[0] * M.fontSize;
      for (let e = 0, n = r.length; e < n; e++) {
        const s = r[e],
          {
            category: o,
            originalCharCode: c
          } = s;
        if (o.isInvisibleFormatMark) continue;
        let l = M.charSpacing + (e + 1 === n ? t : 0),
          h = s.width;
        a.vertical && (h = s.vmetric ? s.vmetric[0] : -h);
        let u = h * i;
        32 === c && (l += M.wordSpacing);
        if (!d && o.isWhitespace) {
          if (a.vertical) {
            l += -u;
            M.translateTextMatrix(0, -l);
          } else {
            l += u;
            M.translateTextMatrix(l * M.textHScale, 0);
          }
          saveLastChar(" ");
          continue;
        }
        if (!o.isZeroWidthDiacritic && !compareWithLastPosition(u)) {
          a.vertical ? M.translateTextMatrix(0, u) : M.translateTextMatrix(u * M.textHScale, 0);
          continue;
        }
        const f = ensureTextContentItem();
        o.isZeroWidthDiacritic && (u = 0);
        if (a.vertical) {
          g?.addGlyph(getCurrentTextTransform(), 0, u, s.unicode);
          M.translateTextMatrix(0, u);
          u = Math.abs(u);
          f.height += u;
        } else {
          u *= M.textHScale;
          g?.addGlyph(getCurrentTextTransform(), u, 0, s.unicode);
          M.translateTextMatrix(u, 0);
          f.width += u;
        }
        u && (f.prevTransform = getCurrentTextTransform());
        const p = s.unicode;
        if (saveLastChar(p)) {
          f.str.push(" ");
          g?.addExtraChar(" ");
        }
        g || f.str.push(p);
        l && (a.vertical ? M.translateTextMatrix(0, -l) : M.translateTextMatrix(l * M.textHScale, 0));
      }
    }
    function appendEOL() {
      g?.addExtraChar("\n");
      resetLastChars();
      if (y.initialized) {
        y.hasEOL = !0;
        flushTextContentItem();
      } else b.items.push({
        str: "",
        dir: "ltr",
        width: 0,
        height: 0,
        transform: getCurrentTextTransform(),
        fontName: M.loadedName,
        hasEOL: !0
      });
    }
    function addFakeSpaces(e, t, a) {
      if (a * y.spaceInFlowMin <= e && e <= a * y.spaceInFlowMax) {
        if (y.initialized) {
          resetLastChars();
          y.str.push(" ");
          g?.addExtraChar(" ");
        }
        return !1;
      }
      const r = y.fontName;
      let i = 0;
      if (y.vertical) {
        i = e;
        e = 0;
      }
      flushTextContentItem();
      resetLastChars();
      pushWhitespace({
        width: Math.abs(e),
        height: Math.abs(i),
        transform: t || getCurrentTextTransform(),
        fontName: r
      });
      return !0;
    }
    function flushTextContentItem() {
      if (y.initialized && y.str) {
        y.vertical ? y.totalHeight += y.height * y.textAdvanceScale : y.totalWidth += y.width * y.textAdvanceScale;
        b.items.push(runBidiTransform(y));
        y.initialized = !1;
        y.str.length = 0;
      }
    }
    function enqueueChunk(e = !1) {
      const t = b.items.length;
      if (0 !== t && !(e && t < 10)) {
        s?.enqueue(b, t);
        b.items = [];
        b.styles = Object.create(null);
      }
    }
    const D = new TimeSlotManager();
    return new Promise(function promiseBody(e, t) {
      const next = function (a) {
        enqueueChunk(!0);
        Promise.all([a, s?.ready]).then(function () {
          try {
            promiseBody(e, t);
          } catch (e) {
            t(e);
          }
        }, t);
      };
      a.ensureNotTerminated();
      D.reset();
      const f = {};
      let g,
        p,
        y,
        w = [];
      for (; !(g = D.check());) {
        w.length = 0;
        f.args = w;
        if (!O.read(f)) break;
        const e = M;
        M = i.state;
        const t = f.fn;
        w = f.args;
        switch (0 | t) {
          case qe:
            const t = w[0].name,
              f = w[1];
            if (M.font && t === M.fontName && f === M.fontSize) break;
            flushTextContentItem();
            M.fontName = t;
            M.fontSize = f;
            next(handleSetFont(t, null));
            return;
          case We:
            M.textRise = w[0];
            break;
          case Ue:
            M.textHScale = w[0] / 100;
            break;
          case Xe:
            M.leading = w[0];
            break;
          case ze:
            M.translateTextLineMatrix(w[0], w[1]);
            M.textMatrix = M.textLineMatrix.slice();
            break;
          case $e:
            M.leading = -w[1];
            M.translateTextLineMatrix(w[0], w[1]);
            M.textMatrix = M.textLineMatrix.slice();
            break;
          case Ve:
            M.carriageReturn();
            break;
          case Ge:
            M.setTextMatrix(w[0], w[1], w[2], w[3], w[4], w[5]);
            M.setTextLineMatrix(w[0], w[1], w[2], w[3], w[4], w[5]);
            updateAdvanceScale();
            break;
          case _e:
            M.charSpacing = w[0];
            break;
          case je:
            M.wordSpacing = w[0];
            break;
          case Pe:
            M.textMatrix = la.slice();
            M.textLineMatrix = la.slice();
            break;
          case Je:
            if (!i.state.font) {
              S.ensureStateFont(i.state);
              continue;
            }
            const g = (M.font.vertical ? 1 : -1) * M.fontSize / 1e3,
              x = w[0];
            for (let e = 0, t = x.length; e < t; e++) {
              const t = x[e];
              if ("string" == typeof t) C.push(t);else if ("number" == typeof t && 0 !== t) {
                const e = C.join("");
                C.length = 0;
                buildTextContentItem({
                  chars: e,
                  extraSpacing: t * g
                });
              }
            }
            if (C.length > 0) {
              const e = C.join("");
              C.length = 0;
              buildTextContentItem({
                chars: e,
                extraSpacing: 0
              });
            }
            break;
          case Ke:
            if (!i.state.font) {
              S.ensureStateFont(i.state);
              continue;
            }
            buildTextContentItem({
              chars: w[0],
              extraSpacing: 0
            });
            break;
          case Ye:
            if (!i.state.font) {
              S.ensureStateFont(i.state);
              continue;
            }
            M.carriageReturn();
            buildTextContentItem({
              chars: w[0],
              extraSpacing: 0
            });
            break;
          case Ze:
            if (!i.state.font) {
              S.ensureStateFont(i.state);
              continue;
            }
            M.wordSpacing = w[0];
            M.charSpacing = w[1];
            M.carriageReturn();
            buildTextContentItem({
              chars: w[2],
              extraSpacing: 0
            });
            break;
          case bt:
            flushTextContentItem();
            v ??= r.get("XObject") || Dict.empty;
            y = w[0] instanceof Name;
            p = w[0].name;
            if (y && F.getByName(p)) break;
            next(new Promise(function (e, t) {
              if (!y) throw new FormatError("XObject must be referred to by name.");
              let f = v.getRaw(p);
              if (f instanceof Ref) {
                if (F.getByRef(f)) {
                  e();
                  return;
                }
                if (S.globalImageCache.getData(f, S.pageIndex)) {
                  e();
                  return;
                }
                f = k.fetch(f);
              }
              if (!(f instanceof BaseStream)) throw new FormatError("XObject should be a stream");
              const {
                  dict: g
                } = f,
                b = g.get("Subtype");
              if (!(b instanceof Name)) throw new FormatError("XObject should have a Name subtype");
              if ("Form" !== b.name) {
                F.set(p, g.objId, !0);
                e();
                return;
              }
              const w = i.state.clone(),
                x = new StateManager(w),
                C = lookupMatrix(g.getArray("Matrix"), null);
              C && x.transform(C);
              const T = g.get("Resources");
              enqueueChunk();
              const O = {
                enqueueInvoked: !1,
                enqueue(e, t) {
                  this.enqueueInvoked = !0;
                  s.enqueue(e, t);
                },
                get desiredSize() {
                  return s.desiredSize ?? 0;
                },
                get ready() {
                  return s.ready;
                }
              };
              S.getTextContent({
                stream: f,
                task: a,
                resources: T instanceof Dict ? T : r,
                stateManager: x,
                includeMarkedContent: n,
                sink: s && O,
                seenStyles: o,
                viewBox: c,
                lang: l,
                markedContentData: h,
                disableNormalization: u,
                keepWhiteSpace: d,
                prevRefs: m
              }).then(function () {
                O.enqueueInvoked || F.set(p, g.objId, !0);
                e();
              }, t);
            }).catch(function (e) {
              if (!(e instanceof AbortException)) {
                if (!S.options.ignoreErrors) throw e;
                warn(`getTextContent - ignoring XObject: "${e}".`);
              }
            }));
            return;
          case ge:
            y = w[0] instanceof Name;
            p = w[0].name;
            if (y && T.getByName(p)) break;
            next(new Promise(function (e, t) {
              if (!y) throw new FormatError("GState must be referred to by name.");
              const a = r.get("ExtGState");
              if (!(a instanceof Dict)) throw new FormatError("ExtGState should be a dictionary.");
              const i = a.get(p);
              if (!(i instanceof Dict)) throw new FormatError("GState should be a dictionary.");
              const n = i.get("Font");
              if (n) {
                flushTextContentItem();
                M.fontName = null;
                M.fontSize = n[1];
                handleSetFont(null, n[0]).then(e, t);
              } else {
                T.set(p, i.objId, !0);
                e();
              }
            }).catch(function (e) {
              if (!(e instanceof AbortException)) {
                if (!S.options.ignoreErrors) throw e;
                warn(`getTextContent - ignoring ExtGState: "${e}".`);
              }
            }));
            return;
          case xt:
            flushTextContentItem();
            if (n) {
              h.level++;
              b.items.push({
                type: "beginMarkedContent",
                tag: w[0] instanceof Name ? w[0].name : null
              });
            }
            break;
          case St:
            flushTextContentItem();
            if (n) {
              h.level++;
              let e = null;
              w[1] instanceof Dict && (e = w[1].get("MCID"));
              b.items.push({
                type: "beginMarkedContentProps",
                id: Number.isInteger(e) ? `${S.idFactory.getPageObjId()}_mc${e}` : null,
                tag: w[0] instanceof Name ? w[0].name : null
              });
            }
            break;
          case At:
            flushTextContentItem();
            if (n) {
              if (0 === h.level) break;
              h.level--;
              b.items.push({
                type: "endMarkedContent"
              });
            }
            break;
          case me:
            !e || e.font === M.font && e.fontSize === M.fontSize && e.fontName === M.fontName || flushTextContentItem();
        }
        if (b.items.length >= (s?.desiredSize ?? 1)) {
          g = !0;
          break;
        }
      }
      if (g) next(yn);else {
        flushTextContentItem();
        enqueueChunk();
        e();
      }
    }).catch(e => {
      if (!(e instanceof AbortException)) {
        if (!this.options.ignoreErrors) throw e;
        warn(`getTextContent - ignoring errors during "${a.name}" task: "${e}".`);
        flushTextContentItem();
        enqueueChunk();
      }
    });
  }