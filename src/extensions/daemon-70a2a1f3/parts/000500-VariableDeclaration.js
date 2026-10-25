var __defProp3 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __defNormalProp = (obj, key, value) => key in obj ? __defProp3(obj, key, {
      enumerable: true,
      configurable: true,
      writable: true,
      value
    }) : obj[key] = value;
    var __markAsModule = target => __defProp3(target, "__esModule", {
      value: true
    });
    var __export3 = (target, all) => {
      for (var name17 in all) __defProp3(target, name17, {
        get: all[name17],
        enumerable: true
      });
    };
    var __reExport = (target, module22, copyDefault, desc) => {
      if (module22 && typeof module22 === "object" || typeof module22 === "function") {
        for (let key of __getOwnPropNames2(module22)) if (!__hasOwnProp2.call(target, key) && (copyDefault || key !== "default")) __defProp3(target, key, {
          get: () => module22[key],
          enumerable: !(desc = __getOwnPropDesc2(module22, key)) || desc.enumerable
        });
      }
      return target;
    };
    var __toCommonJS = (cache2 => {
      return (module22, temp) => {
        return cache2 && cache2.get(module22) || (temp = __reExport(__markAsModule({}), module22, 1), cache2 && cache2.set(module22, temp), temp);
      };
    })(typeof WeakMap !== "undefined" ? new WeakMap() : 0);
    var __publicField = (obj, key, value) => {
      __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
      return value;
    };
    var src_exports = {};
    __export3(src_exports, {
      applyPalette: () => applyPalette,
      applyPaletteSync: () => applyPaletteSync,
      buildPalette: () => buildPalette,
      buildPaletteSync: () => buildPaletteSync,
      constants: () => constants_exports,
      conversion: () => conversion_exports,
      distance: () => distance_exports,
      image: () => image_exports,
      palette: () => palette_exports,
      quality: () => quality_exports,
      utils: () => utils_exports
    });
    var constants_exports = {};
    __export3(constants_exports, {
      bt709: () => bt709_exports
    });
    var bt709_exports = {};
    __export3(bt709_exports, {
      Y: () => Y2,
      x: () => x,
      y: () => y
    });
    var Y2 = (Y22 => {
      Y22[Y22["RED"] = .2126] = "RED";
      Y22[Y22["GREEN"] = .7152] = "GREEN";
      Y22[Y22["BLUE"] = .0722] = "BLUE";
      Y22[Y22["WHITE"] = 1] = "WHITE";
      return Y22;
    })(Y2 || {});
    var x = (x2 => {
      x2[x2["RED"] = .64] = "RED";
      x2[x2["GREEN"] = .3] = "GREEN";
      x2[x2["BLUE"] = .15] = "BLUE";
      x2[x2["WHITE"] = .3127] = "WHITE";
      return x2;
    })(x || {});
    var y = (y2 => {
      y2[y2["RED"] = .33] = "RED";
      y2[y2["GREEN"] = .6] = "GREEN";
      y2[y2["BLUE"] = .06] = "BLUE";
      y2[y2["WHITE"] = .329] = "WHITE";
      return y2;
    })(y || {});
    var conversion_exports = {};
    __export3(conversion_exports, {
      lab2rgb: () => lab2rgb,
      lab2xyz: () => lab2xyz,
      rgb2hsl: () => rgb2hsl,
      rgb2lab: () => rgb2lab,
      rgb2xyz: () => rgb2xyz,
      xyz2lab: () => xyz2lab,
      xyz2rgb: () => xyz2rgb
    });
    function correctGamma(n) {
      return n > .04045 ? ((n + .055) / 1.055) ** 2.4 : n / 12.92;
    }
    function rgb2xyz(r, g2, b2) {
      r = correctGamma(r / 255);
      g2 = correctGamma(g2 / 255);
      b2 = correctGamma(b2 / 255);
      return {
        x: r * .4124 + g2 * .3576 + b2 * .1805,
        y: r * .2126 + g2 * .7152 + b2 * .0722,
        z: r * .0193 + g2 * .1192 + b2 * .9505
      };
    }
    var arithmetic_exports = {};
    __export3(arithmetic_exports, {
      degrees2radians: () => degrees2radians,
      inRange0to255: () => inRange0to255,
      inRange0to255Rounded: () => inRange0to255Rounded,
      intInRange: () => intInRange,
      max3: () => max3,
      min3: () => min3,
      stableSort: () => stableSort
    });
    function degrees2radians(n) {
      return n * (Math.PI / 180);
    }
    function max3(a, b2, c) {
      let m2 = a;
      if (m2 < b2) m2 = b2;
      if (m2 < c) m2 = c;
      return m2;
    }
    function min3(a, b2, c) {
      let m2 = a;
      if (m2 > b2) m2 = b2;
      if (m2 > c) m2 = c;
      return m2;
    }
    function intInRange(value, low, high) {
      if (value > high) value = high;
      if (value < low) value = low;
      return value | 0;
    }
    function inRange0to255Rounded(n) {
      n = Math.round(n);
      if (n > 255) n = 255;else if (n < 0) n = 0;
      return n;
    }
    function inRange0to255(n) {
      if (n > 255) n = 255;else if (n < 0) n = 0;
      return n;
    }
    function stableSort(arrayToSort, callback) {
      const type2 = typeof arrayToSort[0];
      let sorted;
      if (type2 === "number" || type2 === "string") {
        const ord = Object.create(null);
        for (let i = 0, l = arrayToSort.length; i < l; i++) {
          const val = arrayToSort[i];
          if (ord[val] || ord[val] === 0) continue;
          ord[val] = i;
        }
        sorted = arrayToSort.sort((a, b2) => callback(a, b2) || ord[a] - ord[b2]);
      } else {
        const ord2 = arrayToSort.slice(0);
        sorted = arrayToSort.sort((a, b2) => callback(a, b2) || ord2.indexOf(a) - ord2.indexOf(b2));
      }
      return sorted;
    }
    function rgb2hsl(r, g2, b2) {
      const min = min3(r, g2, b2);
      const max = max3(r, g2, b2);
      const delta = max - min;
      const l = (min + max) / 510;
      let s3 = 0;
      if (l > 0 && l < 1) s3 = delta / (l < .5 ? max + min : 510 - max - min);
      let h = 0;
      if (delta > 0) {
        if (max === r) {
          h = (g2 - b2) / delta;
        } else if (max === g2) {
          h = 2 + (b2 - r) / delta;
        } else {
          h = 4 + (r - g2) / delta;
        }
        h *= 60;
        if (h < 0) h += 360;
      }
      return {
        h,
        s: s3,
        l
      };
    }
    var refX = .95047;
    var refY = 1;
    var refZ = 1.08883;
    function pivot(n) {
      return n > .008856 ? n ** (1 / 3) : 7.787 * n + 16 / 116;
    }
    function xyz2lab(x2, y2, z2) {
      x2 = pivot(x2 / refX);
      y2 = pivot(y2 / refY);
      z2 = pivot(z2 / refZ);
      if (116 * y2 - 16 < 0) throw new Error("xxx");
      return {
        L: Math.max(0, 116 * y2 - 16),
        a: 500 * (x2 - y2),
        b: 200 * (y2 - z2)
      };
    }
    function rgb2lab(r, g2, b2) {
      const xyz = rgb2xyz(r, g2, b2);
      return xyz2lab(xyz.x, xyz.y, xyz.z);
    }
    var refX2 = .95047;
    var refY2 = 1;
    var refZ2 = 1.08883;
    function pivot2(n) {
      return n > .206893034 ? n ** 3 : (n - 16 / 116) / 7.787;
    }
    function lab2xyz(L2, a, b2) {
      const y2 = (L2 + 16) / 116;
      const x2 = a / 500 + y2;
      const z2 = y2 - b2 / 200;
      return {
        x: refX2 * pivot2(x2),
        y: refY2 * pivot2(y2),
        z: refZ2 * pivot2(z2)
      };
    }
    function correctGamma2(n) {
      return n > .0031308 ? 1.055 * n ** (1 / 2.4) - .055 : 12.92 * n;
    }
    function xyz2rgb(x2, y2, z2) {
      const r = correctGamma2(x2 * 3.2406 + y2 * -1.5372 + z2 * -.4986);
      const g2 = correctGamma2(x2 * -.9689 + y2 * 1.8758 + z2 * .0415);
      const b2 = correctGamma2(x2 * .0557 + y2 * -.204 + z2 * 1.057);
      return {
        r: inRange0to255Rounded(r * 255),
        g: inRange0to255Rounded(g2 * 255),
        b: inRange0to255Rounded(b2 * 255)
      };
    }
    function lab2rgb(L2, a, b2) {
      const xyz = lab2xyz(L2, a, b2);
      return xyz2rgb(xyz.x, xyz.y, xyz.z);
    }
    var distance_exports = {};
    __export3(distance_exports, {
      AbstractDistanceCalculator: () => AbstractDistanceCalculator,
      AbstractEuclidean: () => AbstractEuclidean,
      AbstractManhattan: () => AbstractManhattan,
      CIE94GraphicArts: () => CIE94GraphicArts,
      CIE94Textiles: () => CIE94Textiles,
      CIEDE2000: () => CIEDE2000,
      CMetric: () => CMetric,
      Euclidean: () => Euclidean,
      EuclideanBT709: () => EuclideanBT709,
      EuclideanBT709NoAlpha: () => EuclideanBT709NoAlpha,
      Manhattan: () => Manhattan,
      ManhattanBT709: () => ManhattanBT709,
      ManhattanNommyde: () => ManhattanNommyde,
      PNGQuant: () => PNGQuant
    });
    var AbstractDistanceCalculator = class {
      constructor() {
        __publicField(this, "_maxDistance");
        __publicField(this, "_whitePoint");
        this._setDefaults();
        this.setWhitePoint(255, 255, 255, 255);
      }
      setWhitePoint(r, g2, b2, a) {
        this._whitePoint = {
          r: r > 0 ? 255 / r : 0,
          g: g2 > 0 ? 255 / g2 : 0,
          b: b2 > 0 ? 255 / b2 : 0,
          a: a > 0 ? 255 / a : 0
        };
        this._maxDistance = this.calculateRaw(r, g2, b2, a, 0, 0, 0, 0);
      }
      calculateNormalized(colorA, colorB) {
        return this.calculateRaw(colorA.r, colorA.g, colorA.b, colorA.a, colorB.r, colorB.g, colorB.b, colorB.a) / this._maxDistance;
      }
    };
    var AbstractCIE94 = class extends AbstractDistanceCalculator {
      calculateRaw(r1, g1, b1, a1, r2, g2, b2, a2) {
        const lab1 = rgb2lab(inRange0to255(r1 * this._whitePoint.r), inRange0to255(g1 * this._whitePoint.g), inRange0to255(b1 * this._whitePoint.b));
        const lab2 = rgb2lab(inRange0to255(r2 * this._whitePoint.r), inRange0to255(g2 * this._whitePoint.g), inRange0to255(b2 * this._whitePoint.b));
        const dL = lab1.L - lab2.L;
        const dA = lab1.a - lab2.a;
        const dB = lab1.b - lab2.b;
        const c1 = Math.sqrt(lab1.a * lab1.a + lab1.b * lab1.b);
        const c2 = Math.sqrt(lab2.a * lab2.a + lab2.b * lab2.b);
        const dC = c1 - c2;
        let deltaH = dA * dA + dB * dB - dC * dC;
        deltaH = deltaH < 0 ? 0 : Math.sqrt(deltaH);
        const dAlpha = (a2 - a1) * this._whitePoint.a * this._kA;
        return Math.sqrt((dL / this._Kl) ** 2 + (dC / (1 + this._K1 * c1)) ** 2 + (deltaH / (1 + this._K2 * c1)) ** 2 + dAlpha ** 2);
      }
    };
    var CIE94Textiles = class extends AbstractCIE94 {
      _setDefaults() {
        this._Kl = 2;
        this._K1 = .048;
        this._K2 = .014;
        this._kA = .25 * 50 / 255;
      }
    };
    var CIE94GraphicArts = class extends AbstractCIE94 {
      _setDefaults() {
        this._Kl = 1;
        this._K1 = .045;
        this._K2 = .015;
        this._kA = .25 * 100 / 255;
      }
    };
    var _CIEDE2000 = class extends AbstractDistanceCalculator {
      _setDefaults() {}
      static _calculatehp(b2, ap) {
        const hp = Math.atan2(b2, ap);
        if (hp >= 0) return hp;
        return hp + _CIEDE2000._deg360InRad;
      }
      static _calculateRT(ahp, aCp) {
        const aCp_to_7 = aCp ** 7;
        const R_C = 2 * Math.sqrt(aCp_to_7 / (aCp_to_7 + _CIEDE2000._pow25to7));
        const delta_theta = _CIEDE2000._deg30InRad * Math.exp(-(((ahp - _CIEDE2000._deg275InRad) / _CIEDE2000._deg25InRad) ** 2));
        return -Math.sin(2 * delta_theta) * R_C;
      }
      static _calculateT(ahp) {
        return 1 - .17 * Math.cos(ahp - _CIEDE2000._deg30InRad) + .24 * Math.cos(ahp * 2) + .32 * Math.cos(ahp * 3 + _CIEDE2000._deg6InRad) - .2 * Math.cos(ahp * 4 - _CIEDE2000._deg63InRad);
      }
      static _calculate_ahp(C1pC2p, h_bar, h1p, h2p) {
        const hpSum = h1p + h2p;
        if (C1pC2p === 0) return hpSum;
        if (h_bar <= _CIEDE2000._deg180InRad) return hpSum / 2;
        if (hpSum < _CIEDE2000._deg360InRad) {
          return (hpSum + _CIEDE2000._deg360InRad) / 2;
        }
        return (hpSum - _CIEDE2000._deg360InRad) / 2;
      }
      static _calculate_dHp(C1pC2p, h_bar, h2p, h1p) {
        let dhp;
        if (C1pC2p === 0) {
          dhp = 0;
        } else if (h_bar <= _CIEDE2000._deg180InRad) {
          dhp = h2p - h1p;
        } else if (h2p <= h1p) {
          dhp = h2p - h1p + _CIEDE2000._deg360InRad;
        } else {
          dhp = h2p - h1p - _CIEDE2000._deg360InRad;
        }
        return 2 * Math.sqrt(C1pC2p) * Math.sin(dhp / 2);
      }
      calculateRaw(r1, g1, b1, a1, r2, g2, b2, a2) {
        const lab1 = rgb2lab(inRange0to255(r1 * this._whitePoint.r), inRange0to255(g1 * this._whitePoint.g), inRange0to255(b1 * this._whitePoint.b));
        const lab2 = rgb2lab(inRange0to255(r2 * this._whitePoint.r), inRange0to255(g2 * this._whitePoint.g), inRange0to255(b2 * this._whitePoint.b));
        const dA = (a2 - a1) * this._whitePoint.a * _CIEDE2000._kA;
        const dE2 = this.calculateRawInLab(lab1, lab2);
        return Math.sqrt(dE2 + dA * dA);
      }
      calculateRawInLab(Lab1, Lab2) {
        const L1 = Lab1.L;
        const a1 = Lab1.a;
        const b1 = Lab1.b;
        const L2 = Lab2.L;
        const a2 = Lab2.a;
        const b2 = Lab2.b;
        const C1 = Math.sqrt(a1 * a1 + b1 * b1);
        const C2 = Math.sqrt(a2 * a2 + b2 * b2);
        const pow_a_C1_C2_to_7 = ((C1 + C2) / 2) ** 7;
        const G2 = .5 * (1 - Math.sqrt(pow_a_C1_C2_to_7 / (pow_a_C1_C2_to_7 + _CIEDE2000._pow25to7)));
        const a1p = (1 + G2) * a1;
        const a2p = (1 + G2) * a2;
        const C1p = Math.sqrt(a1p * a1p + b1 * b1);
        const C2p = Math.sqrt(a2p * a2p + b2 * b2);
        const C1pC2p = C1p * C2p;
        const h1p = _CIEDE2000._calculatehp(b1, a1p);
        const h2p = _CIEDE2000._calculatehp(b2, a2p);
        const h_bar = Math.abs(h1p - h2p);
        const dLp = L2 - L1;
        const dCp = C2p - C1p;
        const dHp = _CIEDE2000._calculate_dHp(C1pC2p, h_bar, h2p, h1p);
        const ahp = _CIEDE2000._calculate_ahp(C1pC2p, h_bar, h1p, h2p);
        const T = _CIEDE2000._calculateT(ahp);
        const aCp = (C1p + C2p) / 2;
        const aLp_minus_50_square = ((L1 + L2) / 2 - 50) ** 2;
        const S_L = 1 + .015 * aLp_minus_50_square / Math.sqrt(20 + aLp_minus_50_square);
        const S_C = 1 + .045 * aCp;
        const S_H = 1 + .015 * T * aCp;
        const R_T = _CIEDE2000._calculateRT(ahp, aCp);
        const dLpSL = dLp / S_L;
        const dCpSC = dCp / S_C;
        const dHpSH = dHp / S_H;
        return dLpSL ** 2 + dCpSC ** 2 + dHpSH ** 2 + R_T * dCpSC * dHpSH;
      }
    };
    var CIEDE2000 = _CIEDE2000;
    __publicField(CIEDE2000, "_kA", .25 * 100 / 255);
    __publicField(CIEDE2000, "_pow25to7", 25 ** 7);
    __publicField(CIEDE2000, "_deg360InRad", degrees2radians(360));
    __publicField(CIEDE2000, "_deg180InRad", degrees2radians(180));
    __publicField(CIEDE2000, "_deg30InRad", degrees2radians(30));
    __publicField(CIEDE2000, "_deg6InRad", degrees2radians(6));
    __publicField(CIEDE2000, "_deg63InRad", degrees2radians(63));
    __publicField(CIEDE2000, "_deg275InRad", degrees2radians(275));
    __publicField(CIEDE2000, "_deg25InRad", degrees2radians(25));
    var CMetric = class extends AbstractDistanceCalculator {
      calculateRaw(r1, g1, b1, a1, r2, g2, b2, a2) {
        const rmean = (r1 + r2) / 2 * this._whitePoint.r;
        const r = (r1 - r2) * this._whitePoint.r;
        const g3 = (g1 - g2) * this._whitePoint.g;
        const b3 = (b1 - b2) * this._whitePoint.b;
        const dE = ((512 + rmean) * r * r >> 8) + 4 * g3 * g3 + ((767 - rmean) * b3 * b3 >> 8);
        const dA = (a2 - a1) * this._whitePoint.a;
        return Math.sqrt(dE + dA * dA);
      }
      _setDefaults() {}
    };
    var AbstractEuclidean = class extends AbstractDistanceCalculator {
      calculateRaw(r1, g1, b1, a1, r2, g2, b2, a2) {
        const dR = r2 - r1;
        const dG = g2 - g1;
        const dB = b2 - b1;
        const dA = a2 - a1;
        return Math.sqrt(this._kR * dR * dR + this._kG * dG * dG + this._kB * dB * dB + this._kA * dA * dA);
      }
    };
    var Euclidean = class extends AbstractEuclidean {
      _setDefaults() {
        this._kR = 1;
        this._kG = 1;
        this._kB = 1;
        this._kA = 1;
      }
    };
    var EuclideanBT709 = class extends AbstractEuclidean {
      _setDefaults() {
        this._kR = .2126;
        this._kG = .7152;
        this._kB = .0722;
        this._kA = 1;
      }
    };
    var EuclideanBT709NoAlpha = class extends AbstractEuclidean {
      _setDefaults() {
        this._kR = .2126;
        this._kG = .7152;
        this._kB = .0722;
        this._kA = 0;
      }
    };
    var AbstractManhattan = class extends AbstractDistanceCalculator {
      calculateRaw(r1, g1, b1, a1, r2, g2, b2, a2) {
        let dR = r2 - r1;
        let dG = g2 - g1;
        let dB = b2 - b1;
        let dA = a2 - a1;
        if (dR < 0) dR = 0 - dR;
        if (dG < 0) dG = 0 - dG;
        if (dB < 0) dB = 0 - dB;
        if (dA < 0) dA = 0 - dA;
        return this._kR * dR + this._kG * dG + this._kB * dB + this._kA * dA;
      }
    };
    var Manhattan = class extends AbstractManhattan {
      _setDefaults() {
        this._kR = 1;
        this._kG = 1;
        this._kB = 1;
        this._kA = 1;
      }
    };
    var ManhattanNommyde = class extends AbstractManhattan {
      _setDefaults() {
        this._kR = .4984;
        this._kG = .8625;
        this._kB = .2979;
        this._kA = 1;
      }
    };
    var ManhattanBT709 = class extends AbstractManhattan {
      _setDefaults() {
        this._kR = .2126;
        this._kG = .7152;
        this._kB = .0722;
        this._kA = 1;
      }
    };
    var PNGQuant = class extends AbstractDistanceCalculator {
      calculateRaw(r1, g1, b1, a1, r2, g2, b2, a2) {
        const alphas = (a2 - a1) * this._whitePoint.a;
        return this._colordifferenceCh(r1 * this._whitePoint.r, r2 * this._whitePoint.r, alphas) + this._colordifferenceCh(g1 * this._whitePoint.g, g2 * this._whitePoint.g, alphas) + this._colordifferenceCh(b1 * this._whitePoint.b, b2 * this._whitePoint.b, alphas);
      }
      _colordifferenceCh(x2, y2, alphas) {
        const black = x2 - y2;
        const white = black + alphas;
        return black * black + white * white;
      }
      _setDefaults() {}
    };
    var palette_exports = {};
    __export3(palette_exports, {
      AbstractPaletteQuantizer: () => AbstractPaletteQuantizer,
      ColorHistogram: () => ColorHistogram,
      NeuQuant: () => NeuQuant,
      NeuQuantFloat: () => NeuQuantFloat,
      RGBQuant: () => RGBQuant,
      WuColorCube: () => WuColorCube,
      WuQuant: () => WuQuant
    });
    var AbstractPaletteQuantizer = class {
      quantizeSync() {
        for (const value of this.quantize()) {
          if (value.palette) {
            return value.palette;
          }
        }
        throw new Error("unreachable");
      }
    };
    var Point2 = class {
      constructor() {
        __publicField(this, "r");
        __publicField(this, "g");
        __publicField(this, "b");
        __publicField(this, "a");
        __publicField(this, "uint32");
        __publicField(this, "rgba");
        this.uint32 = -1 >>> 0;
        this.r = this.g = this.b = this.a = 0;
        this.rgba = new Array(4);
        this.rgba[0] = 0;
        this.rgba[1] = 0;
        this.rgba[2] = 0;
        this.rgba[3] = 0;
      }
      static createByQuadruplet(quadruplet) {
        const point = new Point2();
        point.r = quadruplet[0] | 0;
        point.g = quadruplet[1] | 0;
        point.b = quadruplet[2] | 0;
        point.a = quadruplet[3] | 0;
        point._loadUINT32();
        point._loadQuadruplet();
        return point;
      }
      static createByRGBA(red, green, blue, alpha) {
        const point = new Point2();
        point.r = red | 0;
        point.g = green | 0;
        point.b = blue | 0;
        point.a = alpha | 0;
        point._loadUINT32();
        point._loadQuadruplet();
        return point;
      }
      static createByUint32(uint32) {
        const point = new Point2();
        point.uint32 = uint32 >>> 0;
        point._loadRGBA();
        point._loadQuadruplet();
        return point;
      }
      from(point) {
        this.r = point.r;
        this.g = point.g;
        this.b = point.b;
        this.a = point.a;
        this.uint32 = point.uint32;
        this.rgba[0] = point.r;
        this.rgba[1] = point.g;
        this.rgba[2] = point.b;
        this.rgba[3] = point.a;
      }
      getLuminosity(useAlphaChannel) {
        let r = this.r;
        let g2 = this.g;
        let b2 = this.b;
        if (useAlphaChannel) {
          r = Math.min(255, 255 - this.a + this.a * r / 255);
          g2 = Math.min(255, 255 - this.a + this.a * g2 / 255);
          b2 = Math.min(255, 255 - this.a + this.a * b2 / 255);
        }
        return r * .2126 + g2 * .7152 + b2 * .0722;
      }
      _loadUINT32() {
        this.uint32 = (this.a << 24 | this.b << 16 | this.g << 8 | this.r) >>> 0;
      }
      _loadRGBA() {
        this.r = this.uint32 & 255;
        this.g = this.uint32 >>> 8 & 255;
        this.b = this.uint32 >>> 16 & 255;
        this.a = this.uint32 >>> 24 & 255;
      }
      _loadQuadruplet() {
        this.rgba[0] = this.r;
        this.rgba[1] = this.g;
        this.rgba[2] = this.b;
        this.rgba[3] = this.a;
      }
    };
    var PointContainer = class {
      constructor() {
        __publicField(this, "_pointArray");
        __publicField(this, "_width");
        __publicField(this, "_height");
        this._width = 0;
        this._height = 0;
        this._pointArray = [];
      }
      getWidth() {
        return this._width;
      }
      getHeight() {
        return this._height;
      }
      setWidth(width) {
        this._width = width;
      }
      setHeight(height) {
        this._height = height;
      }
      getPointArray() {
        return this._pointArray;
      }
      clone() {
        const clone3 = new PointContainer();
        clone3._width = this._width;
        clone3._height = this._height;
        for (let i = 0, l = this._pointArray.length; i < l; i++) {
          clone3._pointArray[i] = Point2.createByUint32(this._pointArray[i].uint32 | 0);
        }
        return clone3;
      }
      toUint32Array() {
        const l = this._pointArray.length;
        const uint32Array = new Uint32Array(l);
        for (let i = 0; i < l; i++) {
          uint32Array[i] = this._pointArray[i].uint32;
        }
        return uint32Array;
      }
      toUint8Array() {
        return new Uint8Array(this.toUint32Array().buffer);
      }
      static fromHTMLImageElement(img) {
        const width = img.naturalWidth;
        const height = img.naturalHeight;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height, 0, 0, width, height);
        return PointContainer.fromHTMLCanvasElement(canvas);
      }
      static fromHTMLCanvasElement(canvas) {
        const width = canvas.width;
        const height = canvas.height;
        const ctx = canvas.getContext("2d");
        const imgData = ctx.getImageData(0, 0, width, height);
        return PointContainer.fromImageData(imgData);
      }
      static fromImageData(imageData) {
        const width = imageData.width;
        const height = imageData.height;
        return PointContainer.fromUint8Array(imageData.data, width, height);
      }
      static fromUint8Array(uint8Array, width, height) {
        switch (Object.prototype.toString.call(uint8Array)) {
          case "[object Uint8ClampedArray]":
          case "[object Uint8Array]":
            break;
          default:
            uint8Array = new Uint8Array(uint8Array);
        }
        const uint32Array = new Uint32Array(uint8Array.buffer);
        return PointContainer.fromUint32Array(uint32Array, width, height);
      }
      static fromUint32Array(uint32Array, width, height) {
        const container = new PointContainer();
        container._width = width;
        container._height = height;
        for (let i = 0, l = uint32Array.length; i < l; i++) {
          container._pointArray[i] = Point2.createByUint32(uint32Array[i] | 0);
        }
        return container;
      }
      static fromBuffer(buffer, width, height) {
        const uint32Array = new Uint32Array(buffer.buffer, buffer.byteOffset, buffer.byteLength / Uint32Array.BYTES_PER_ELEMENT);
        return PointContainer.fromUint32Array(uint32Array, width, height);
      }
    };
    var hueGroups = 10;
    function hueGroup(hue, segmentsNumber) {
      const maxHue = 360;
      const seg = maxHue / segmentsNumber;
      const half = seg / 2;
      for (let i = 1, mid = seg - half; i < segmentsNumber; i++, mid += seg) {
        if (hue >= mid && hue < mid + seg) return i;
      }
      return 0;
    }
    var Palette = class {
      constructor() {
        __publicField(this, "_pointContainer");
        __publicField(this, "_pointArray", []);
        __publicField(this, "_i32idx", {});
        this._pointContainer = new PointContainer();
        this._pointContainer.setHeight(1);
        this._pointArray = this._pointContainer.getPointArray();
      }
      add(color) {
        this._pointArray.push(color);
        this._pointContainer.setWidth(this._pointArray.length);
      }
      has(color) {
        for (let i = this._pointArray.length - 1; i >= 0; i--) {
          if (color.uint32 === this._pointArray[i].uint32) return true;
        }
        return false;
      }
      getNearestColor(colorDistanceCalculator, color) {
        return this._pointArray[this._getNearestIndex(colorDistanceCalculator, color) | 0];
      }
      getPointContainer() {
        return this._pointContainer;
      }
      _nearestPointFromCache(key) {
        return typeof this._i32idx[key] === "number" ? this._i32idx[key] : -1;
      }
      _getNearestIndex(colorDistanceCalculator, point) {
        let idx = this._nearestPointFromCache("" + point.uint32);
        if (idx >= 0) return idx;
        let minimalDistance = Number.MAX_VALUE;
        idx = 0;
        for (let i = 0, l = this._pointArray.length; i < l; i++) {
          const p2 = this._pointArray[i];
          const distance2 = colorDistanceCalculator.calculateRaw(point.r, point.g, point.b, point.a, p2.r, p2.g, p2.b, p2.a);
          if (distance2 < minimalDistance) {
            minimalDistance = distance2;
            idx = i;
          }
        }
        this._i32idx[point.uint32] = idx;
        return idx;
      }
      sort() {
        this._i32idx = {};
        this._pointArray.sort((a, b2) => {
          const hslA = rgb2hsl(a.r, a.g, a.b);
          const hslB = rgb2hsl(b2.r, b2.g, b2.b);
          const hueA = a.r === a.g && a.g === a.b ? 0 : 1 + hueGroup(hslA.h, hueGroups);
          const hueB = b2.r === b2.g && b2.g === b2.b ? 0 : 1 + hueGroup(hslB.h, hueGroups);
          const hueDiff = hueB - hueA;
          if (hueDiff) return -hueDiff;
          const lA = a.getLuminosity(true);
          const lB = b2.getLuminosity(true);
          if (lB - lA !== 0) return lB - lA;
          const satDiff = (hslB.s * 100 | 0) - (hslA.s * 100 | 0);
          if (satDiff) return -satDiff;
          return 0;
        });
      }
    };
    var utils_exports = {};
    __export3(utils_exports, {
      HueStatistics: () => HueStatistics,
      Palette: () => Palette,
      Point: () => Point2,
      PointContainer: () => PointContainer,
      ProgressTracker: () => ProgressTracker,
      arithmetic: () => arithmetic_exports
    });
    var HueGroup = class {
      constructor() {
        __publicField(this, "num", 0);
        __publicField(this, "cols", []);
      }
    };
    var HueStatistics = class {
      constructor(numGroups, minCols) {
        __publicField(this, "_numGroups");
        __publicField(this, "_minCols");
        __publicField(this, "_stats");
        __publicField(this, "_groupsFull");
        this._numGroups = numGroups;
        this._minCols = minCols;
        this._stats = [];
        for (let i = 0; i <= numGroups; i++) {
          this._stats[i] = new HueGroup();
        }
        this._groupsFull = 0;
      }
      check(i32) {
        if (this._groupsFull === this._numGroups + 1) {
          this.check = () => {};
        }
        const r = i32 & 255;
        const g2 = i32 >>> 8 & 255;
        const b2 = i32 >>> 16 & 255;
        const hg = r === g2 && g2 === b2 ? 0 : 1 + hueGroup(rgb2hsl(r, g2, b2).h, this._numGroups);
        const gr2 = this._stats[hg];
        const min = this._minCols;
        gr2.num++;
        if (gr2.num > min) {
          return;
        }
        if (gr2.num === min) {
          this._groupsFull++;
        }
        if (gr2.num <= min) {
          this._stats[hg].cols.push(i32);
        }
      }
      injectIntoDictionary(histG) {
        for (let i = 0; i <= this._numGroups; i++) {
          if (this._stats[i].num <= this._minCols) {
            this._stats[i].cols.forEach(col => {
              if (!histG[col]) {
                histG[col] = 1;
              } else {
                histG[col]++;
              }
            });
          }
        }
      }
      injectIntoArray(histG) {
        for (let i = 0; i <= this._numGroups; i++) {
          if (this._stats[i].num <= this._minCols) {
            this._stats[i].cols.forEach(col => {
              if (histG.indexOf(col) === -1) {
                histG.push(col);
              }
            });
          }
        }
      }
    };
    var _ProgressTracker = class {
      constructor(valueRange, progressRange) {
        __publicField(this, "progress");
        __publicField(this, "_step");
        __publicField(this, "_range");
        __publicField(this, "_last");
        __publicField(this, "_progressRange");
        this._range = valueRange;
        this._progressRange = progressRange;
        this._step = Math.max(1, this._range / (_ProgressTracker.steps + 1) | 0);
        this._last = -this._step;
        this.progress = 0;
      }
      shouldNotify(current) {
        if (current - this._last >= this._step) {
          this._last = current;
          this.progress = Math.min(this._progressRange * this._last / this._range, this._progressRange);
          return true;
        }
        return false;
      }
    };
    var ProgressTracker = _ProgressTracker;
    __publicField(ProgressTracker, "steps", 100);
    var networkBiasShift = 3;
    var Neuron = class {
      constructor(defaultValue) {
        __publicField(this, "r");
        __publicField(this, "g");
        __publicField(this, "b");
        __publicField(this, "a");
        this.r = this.g = this.b = this.a = defaultValue;
      }
      toPoint() {
        return Point2.createByRGBA(this.r >> networkBiasShift, this.g >> networkBiasShift, this.b >> networkBiasShift, this.a >> networkBiasShift);
      }
      subtract(r, g2, b2, a) {
        this.r -= r | 0;
        this.g -= g2 | 0;
        this.b -= b2 | 0;
        this.a -= a | 0;
      }
    };