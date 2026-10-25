function* walkHilbert(data, direction) {
      if (data.level < 1) return;
      if (data.tracker.shouldNotify(data.index)) {
        yield {
          progress: data.tracker.progress
        };
      }
      data.level--;
      switch (direction) {
        case 2:
          yield* walkHilbert(data, 1);
          visit2(data, 3);
          yield* walkHilbert(data, 2);
          visit2(data, 4);
          yield* walkHilbert(data, 2);
          visit2(data, 2);
          yield* walkHilbert(data, 4);
          break;
        case 3:
          yield* walkHilbert(data, 4);
          visit2(data, 2);
          yield* walkHilbert(data, 3);
          visit2(data, 1);
          yield* walkHilbert(data, 3);
          visit2(data, 3);
          yield* walkHilbert(data, 1);
          break;
        case 1:
          yield* walkHilbert(data, 2);
          visit2(data, 4);
          yield* walkHilbert(data, 1);
          visit2(data, 3);
          yield* walkHilbert(data, 1);
          visit2(data, 1);
          yield* walkHilbert(data, 3);
          break;
        case 4:
          yield* walkHilbert(data, 3);
          visit2(data, 1);
          yield* walkHilbert(data, 4);
          visit2(data, 2);
          yield* walkHilbert(data, 4);
          visit2(data, 4);
          yield* walkHilbert(data, 2);
          break;
        default:
          break;
      }
      data.level++;
    }
    function visit2(data, direction) {
      if (data.x >= 0 && data.x < data.width && data.y >= 0 && data.y < data.height) {
        data.callback(data.x, data.y);
        data.index++;
      }
      switch (direction) {
        case 2:
          data.x--;
          break;
        case 3:
          data.x++;
          break;
        case 1:
          data.y--;
          break;
        case 4:
          data.y++;
          break;
      }
    }
    var ErrorDiffusionRiemersma = class extends AbstractImageQuantizer {
      constructor(colorDistanceCalculator, errorQueueSize = 16, errorPropagation = 1) {
        super();
        __publicField(this, "_distance");
        __publicField(this, "_weights");
        __publicField(this, "_errorQueueSize");
        this._distance = colorDistanceCalculator;
        this._errorQueueSize = errorQueueSize;
        this._weights = ErrorDiffusionRiemersma._createWeights(errorPropagation, errorQueueSize);
      }
      *quantize(pointContainer, palette2) {
        const pointArray = pointContainer.getPointArray();
        const width = pointContainer.getWidth();
        const height = pointContainer.getHeight();
        const errorQueue = [];
        let head = 0;
        for (let i = 0; i < this._errorQueueSize; i++) {
          errorQueue[i] = {
            r: 0,
            g: 0,
            b: 0,
            a: 0
          };
        }
        yield* hilbertCurve(width, height, (x2, y2) => {
          const p2 = pointArray[x2 + y2 * width];
          let {
            r,
            g: g2,
            b: b2,
            a
          } = p2;
          for (let i = 0; i < this._errorQueueSize; i++) {
            const weight = this._weights[i];
            const e = errorQueue[(i + head) % this._errorQueueSize];
            r += e.r * weight;
            g2 += e.g * weight;
            b2 += e.b * weight;
            a += e.a * weight;
          }
          const correctedPoint = Point2.createByRGBA(inRange0to255Rounded(r), inRange0to255Rounded(g2), inRange0to255Rounded(b2), inRange0to255Rounded(a));
          const quantizedPoint = palette2.getNearestColor(this._distance, correctedPoint);
          head = (head + 1) % this._errorQueueSize;
          const tail = (head + this._errorQueueSize - 1) % this._errorQueueSize;
          errorQueue[tail].r = p2.r - quantizedPoint.r;
          errorQueue[tail].g = p2.g - quantizedPoint.g;
          errorQueue[tail].b = p2.b - quantizedPoint.b;
          errorQueue[tail].a = p2.a - quantizedPoint.a;
          p2.from(quantizedPoint);
        });
        yield {
          pointContainer,
          progress: 100
        };
      }
      static _createWeights(errorPropagation, errorQueueSize) {
        const weights = [];
        const multiplier = Math.exp(Math.log(errorQueueSize) / (errorQueueSize - 1));
        for (let i = 0, next = 1; i < errorQueueSize; i++) {
          weights[i] = (next + .5 | 0) / errorQueueSize * errorPropagation;
          next *= multiplier;
        }
        return weights;
      }
    };
    var quality_exports = {};
    __export3(quality_exports, {
      ssim: () => ssim
    });
    var K1 = .01;
    var K2 = .03;
    function ssim(image1, image2) {
      if (image1.getHeight() !== image2.getHeight() || image1.getWidth() !== image2.getWidth()) {
        throw new Error("Images have different sizes!");
      }
      const bitsPerComponent = 8;
      const L2 = (1 << bitsPerComponent) - 1;
      const c1 = (K1 * L2) ** 2;
      const c2 = (K2 * L2) ** 2;
      let numWindows = 0;
      let mssim = 0;
      iterate(image1, image2, (lumaValues1, lumaValues2, averageLumaValue1, averageLumaValue2) => {
        let sigxy = 0;
        let sigsqx = 0;
        let sigsqy = 0;
        for (let i = 0; i < lumaValues1.length; i++) {
          sigsqx += (lumaValues1[i] - averageLumaValue1) ** 2;
          sigsqy += (lumaValues2[i] - averageLumaValue2) ** 2;
          sigxy += (lumaValues1[i] - averageLumaValue1) * (lumaValues2[i] - averageLumaValue2);
        }
        const numPixelsInWin = lumaValues1.length - 1;
        sigsqx /= numPixelsInWin;
        sigsqy /= numPixelsInWin;
        sigxy /= numPixelsInWin;
        const numerator = (2 * averageLumaValue1 * averageLumaValue2 + c1) * (2 * sigxy + c2);
        const denominator = (averageLumaValue1 ** 2 + averageLumaValue2 ** 2 + c1) * (sigsqx + sigsqy + c2);
        const ssim2 = numerator / denominator;
        mssim += ssim2;
        numWindows++;
      });
      return mssim / numWindows;
    }
    function iterate(image1, image2, callback) {
      const windowSize = 8;
      const width = image1.getWidth();
      const height = image1.getHeight();
      for (let y2 = 0; y2 < height; y2 += windowSize) {
        for (let x2 = 0; x2 < width; x2 += windowSize) {
          const windowWidth = Math.min(windowSize, width - x2);
          const windowHeight = Math.min(windowSize, height - y2);
          const lumaValues1 = calculateLumaValuesForWindow(image1, x2, y2, windowWidth, windowHeight);
          const lumaValues2 = calculateLumaValuesForWindow(image2, x2, y2, windowWidth, windowHeight);
          const averageLuma1 = calculateAverageLuma(lumaValues1);
          const averageLuma2 = calculateAverageLuma(lumaValues2);
          callback(lumaValues1, lumaValues2, averageLuma1, averageLuma2);
        }
      }
    }
    function calculateLumaValuesForWindow(image2, x2, y2, width, height) {
      const pointArray = image2.getPointArray();
      const lumaValues = [];
      let counter = 0;
      for (let j2 = y2; j2 < y2 + height; j2++) {
        const offset = j2 * image2.getWidth();
        for (let i = x2; i < x2 + width; i++) {
          const point = pointArray[offset + i];
          lumaValues[counter] = point.r * .2126 + point.g * .7152 + point.b * .0722;
          counter++;
        }
      }
      return lumaValues;
    }
    function calculateAverageLuma(lumaValues) {
      let sumLuma = 0;
      for (const luma of lumaValues) {
        sumLuma += luma;
      }
      return sumLuma / lumaValues.length;
    }
    var setImmediateImpl = typeof setImmediate === "function" ? setImmediate : typeof process !== "undefined" && typeof (process == null ? void 0 : process.nextTick) === "function" ? callback => process.nextTick(callback) : callback => setTimeout(callback, 0);
    function buildPaletteSync(images, {
      colorDistanceFormula,
      paletteQuantization,
      colors
    } = {}) {
      const distanceCalculator = colorDistanceFormulaToColorDistance(colorDistanceFormula);
      const paletteQuantizer = paletteQuantizationToPaletteQuantizer(distanceCalculator, paletteQuantization, colors);
      images.forEach(image2 => paletteQuantizer.sample(image2));
      return paletteQuantizer.quantizeSync();
    }
    async function buildPalette(images, {
      colorDistanceFormula,
      paletteQuantization,
      colors,
      onProgress
    } = {}) {
      return new Promise((resolve31, reject2) => {
        const distanceCalculator = colorDistanceFormulaToColorDistance(colorDistanceFormula);
        const paletteQuantizer = paletteQuantizationToPaletteQuantizer(distanceCalculator, paletteQuantization, colors);
        images.forEach(image2 => paletteQuantizer.sample(image2));
        let palette2;
        const iterator = paletteQuantizer.quantize();
        const next = () => {
          try {
            const result = iterator.next();
            if (result.done) {
              resolve31(palette2);
            } else {
              if (result.value.palette) palette2 = result.value.palette;
              if (onProgress) onProgress(result.value.progress);
              setImmediateImpl(next);
            }
          } catch (error3) {
            reject2(error3);
          }
        };
        setImmediateImpl(next);
      });
    }
    function applyPaletteSync(image2, palette2, {
      colorDistanceFormula,
      imageQuantization
    } = {}) {
      const distanceCalculator = colorDistanceFormulaToColorDistance(colorDistanceFormula);
      const imageQuantizer = imageQuantizationToImageQuantizer(distanceCalculator, imageQuantization);
      return imageQuantizer.quantizeSync(image2, palette2);
    }
    async function applyPalette(image2, palette2, {
      colorDistanceFormula,
      imageQuantization,
      onProgress
    } = {}) {
      return new Promise((resolve31, reject2) => {
        const distanceCalculator = colorDistanceFormulaToColorDistance(colorDistanceFormula);
        const imageQuantizer = imageQuantizationToImageQuantizer(distanceCalculator, imageQuantization);
        let outPointContainer;
        const iterator = imageQuantizer.quantize(image2, palette2);
        const next = () => {
          try {
            const result = iterator.next();
            if (result.done) {
              resolve31(outPointContainer);
            } else {
              if (result.value.pointContainer) {
                outPointContainer = result.value.pointContainer;
              }
              if (onProgress) onProgress(result.value.progress);
              setImmediateImpl(next);
            }
          } catch (error3) {
            reject2(error3);
          }
        };
        setImmediateImpl(next);
      });
    }
    function colorDistanceFormulaToColorDistance(colorDistanceFormula = "euclidean-bt709") {
      switch (colorDistanceFormula) {
        case "cie94-graphic-arts":
          return new CIE94GraphicArts();
        case "cie94-textiles":
          return new CIE94Textiles();
        case "ciede2000":
          return new CIEDE2000();
        case "color-metric":
          return new CMetric();
        case "euclidean":
          return new Euclidean();
        case "euclidean-bt709":
          return new EuclideanBT709();
        case "euclidean-bt709-noalpha":
          return new EuclideanBT709NoAlpha();
        case "manhattan":
          return new Manhattan();
        case "manhattan-bt709":
          return new ManhattanBT709();
        case "manhattan-nommyde":
          return new ManhattanNommyde();
        case "pngquant":
          return new PNGQuant();
        default:
          throw new Error(`Unknown colorDistanceFormula ${colorDistanceFormula}`);
      }
    }
    function imageQuantizationToImageQuantizer(distanceCalculator, imageQuantization = "floyd-steinberg") {
      switch (imageQuantization) {
        case "nearest":
          return new NearestColor(distanceCalculator);
        case "riemersma":
          return new ErrorDiffusionRiemersma(distanceCalculator);
        case "floyd-steinberg":
          return new ErrorDiffusionArray(distanceCalculator, 0);
        case "false-floyd-steinberg":
          return new ErrorDiffusionArray(distanceCalculator, 1);
        case "stucki":
          return new ErrorDiffusionArray(distanceCalculator, 2);
        case "atkinson":
          return new ErrorDiffusionArray(distanceCalculator, 3);
        case "jarvis":
          return new ErrorDiffusionArray(distanceCalculator, 4);
        case "burkes":
          return new ErrorDiffusionArray(distanceCalculator, 5);
        case "sierra":
          return new ErrorDiffusionArray(distanceCalculator, 6);
        case "two-sierra":
          return new ErrorDiffusionArray(distanceCalculator, 7);
        case "sierra-lite":
          return new ErrorDiffusionArray(distanceCalculator, 8);
        default:
          throw new Error(`Unknown imageQuantization ${imageQuantization}`);
      }
    }
    function paletteQuantizationToPaletteQuantizer(distanceCalculator, paletteQuantization = "wuquant", colors = 256) {
      switch (paletteQuantization) {
        case "neuquant":
          return new NeuQuant(distanceCalculator, colors);
        case "rgbquant":
          return new RGBQuant(distanceCalculator, colors);
        case "wuquant":
          return new WuQuant(distanceCalculator, colors);
        case "neuquant-float":
          return new NeuQuantFloat(distanceCalculator, colors);
        default:
          throw new Error(`Unknown paletteQuantization ${paletteQuantization}`);
      }
    }
    module2.exports = __toCommonJS(src_exports);