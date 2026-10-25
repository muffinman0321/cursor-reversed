var _NeuQuant = class extends AbstractPaletteQuantizer {
      constructor(colorDistanceCalculator, colors = 256) {
        super();
        __publicField(this, "_pointArray");
        __publicField(this, "_networkSize");
        __publicField(this, "_network");
        __publicField(this, "_sampleFactor");
        __publicField(this, "_radPower");
        __publicField(this, "_freq");
        __publicField(this, "_bias");
        __publicField(this, "_distance");
        this._distance = colorDistanceCalculator;
        this._pointArray = [];
        this._sampleFactor = 1;
        this._networkSize = colors;
        this._distance.setWhitePoint(255 << networkBiasShift, 255 << networkBiasShift, 255 << networkBiasShift, 255 << networkBiasShift);
      }
      sample(pointContainer) {
        this._pointArray = this._pointArray.concat(pointContainer.getPointArray());
      }
      *quantize() {
        this._init();
        yield* this._learn();
        yield {
          palette: this._buildPalette(),
          progress: 100
        };
      }
      _init() {
        this._freq = [];
        this._bias = [];
        this._radPower = [];
        this._network = [];
        for (let i = 0; i < this._networkSize; i++) {
          this._network[i] = new Neuron((i << networkBiasShift + 8) / this._networkSize | 0);
          this._freq[i] = _NeuQuant._initialBias / this._networkSize | 0;
          this._bias[i] = 0;
        }
      }
      *_learn() {
        let sampleFactor = this._sampleFactor;
        const pointsNumber = this._pointArray.length;
        if (pointsNumber < _NeuQuant._minpicturebytes) sampleFactor = 1;
        const alphadec = 30 + (sampleFactor - 1) / 3 | 0;
        const pointsToSample = pointsNumber / sampleFactor | 0;
        let delta = pointsToSample / _NeuQuant._nCycles | 0;
        let alpha = _NeuQuant._initAlpha;
        let radius = (this._networkSize >> 3) * _NeuQuant._radiusBias;
        let rad = radius >> _NeuQuant._radiusBiasShift;
        if (rad <= 1) rad = 0;
        for (let i = 0; i < rad; i++) {
          this._radPower[i] = alpha * ((rad * rad - i * i) * _NeuQuant._radBias / (rad * rad)) >>> 0;
        }
        let step;
        if (pointsNumber < _NeuQuant._minpicturebytes) {
          step = 1;
        } else if (pointsNumber % _NeuQuant._prime1 !== 0) {
          step = _NeuQuant._prime1;
        } else if (pointsNumber % _NeuQuant._prime2 !== 0) {
          step = _NeuQuant._prime2;
        } else if (pointsNumber % _NeuQuant._prime3 !== 0) {
          step = _NeuQuant._prime3;
        } else {
          step = _NeuQuant._prime4;
        }
        const tracker = new ProgressTracker(pointsToSample, 99);
        for (let i = 0, pointIndex = 0; i < pointsToSample;) {
          if (tracker.shouldNotify(i)) {
            yield {
              progress: tracker.progress
            };
          }
          const point = this._pointArray[pointIndex];
          const b2 = point.b << networkBiasShift;
          const g2 = point.g << networkBiasShift;
          const r = point.r << networkBiasShift;
          const a = point.a << networkBiasShift;
          const neuronIndex = this._contest(b2, g2, r, a);
          this._alterSingle(alpha, neuronIndex, b2, g2, r, a);
          if (rad !== 0) this._alterNeighbour(rad, neuronIndex, b2, g2, r, a);
          pointIndex += step;
          if (pointIndex >= pointsNumber) pointIndex -= pointsNumber;
          i++;
          if (delta === 0) delta = 1;
          if (i % delta === 0) {
            alpha -= alpha / alphadec | 0;
            radius -= radius / _NeuQuant._radiusDecrease | 0;
            rad = radius >> _NeuQuant._radiusBiasShift;
            if (rad <= 1) rad = 0;
            for (let j2 = 0; j2 < rad; j2++) {
              this._radPower[j2] = alpha * ((rad * rad - j2 * j2) * _NeuQuant._radBias / (rad * rad)) >>> 0;
            }
          }
        }
      }
      _buildPalette() {
        const palette2 = new Palette();
        this._network.forEach(neuron => {
          palette2.add(neuron.toPoint());
        });
        palette2.sort();
        return palette2;
      }
      _alterNeighbour(rad, i, b2, g2, r, al) {
        let lo2 = i - rad;
        if (lo2 < -1) lo2 = -1;
        let hi2 = i + rad;
        if (hi2 > this._networkSize) hi2 = this._networkSize;
        let j2 = i + 1;
        let k2 = i - 1;
        let m2 = 1;
        while (j2 < hi2 || k2 > lo2) {
          const a = this._radPower[m2++] / _NeuQuant._alphaRadBias;
          if (j2 < hi2) {
            const p2 = this._network[j2++];
            p2.subtract(a * (p2.r - r), a * (p2.g - g2), a * (p2.b - b2), a * (p2.a - al));
          }
          if (k2 > lo2) {
            const p2 = this._network[k2--];
            p2.subtract(a * (p2.r - r), a * (p2.g - g2), a * (p2.b - b2), a * (p2.a - al));
          }
        }
      }
      _alterSingle(alpha, i, b2, g2, r, a) {
        alpha /= _NeuQuant._initAlpha;
        const n = this._network[i];
        n.subtract(alpha * (n.r - r), alpha * (n.g - g2), alpha * (n.b - b2), alpha * (n.a - a));
      }
      _contest(b2, g2, r, a) {
        const multiplier = 255 * 4 << networkBiasShift;
        let bestd = ~(1 << 31);
        let bestbiasd = bestd;
        let bestpos = -1;
        let bestbiaspos = bestpos;
        for (let i = 0; i < this._networkSize; i++) {
          const n = this._network[i];
          const dist = this._distance.calculateNormalized(n, {
            r,
            g: g2,
            b: b2,
            a
          }) * multiplier | 0;
          if (dist < bestd) {
            bestd = dist;
            bestpos = i;
          }
          const biasdist = dist - (this._bias[i] >> _NeuQuant._initialBiasShift - networkBiasShift);
          if (biasdist < bestbiasd) {
            bestbiasd = biasdist;
            bestbiaspos = i;
          }
          const betafreq = this._freq[i] >> _NeuQuant._betaShift;
          this._freq[i] -= betafreq;
          this._bias[i] += betafreq << _NeuQuant._gammaShift;
        }
        this._freq[bestpos] += _NeuQuant._beta;
        this._bias[bestpos] -= _NeuQuant._betaGamma;
        return bestbiaspos;
      }
    };
    var NeuQuant = _NeuQuant;
    __publicField(NeuQuant, "_prime1", 499);
    __publicField(NeuQuant, "_prime2", 491);
    __publicField(NeuQuant, "_prime3", 487);
    __publicField(NeuQuant, "_prime4", 503);
    __publicField(NeuQuant, "_minpicturebytes", _NeuQuant._prime4);
    __publicField(NeuQuant, "_nCycles", 100);
    __publicField(NeuQuant, "_initialBiasShift", 16);
    __publicField(NeuQuant, "_initialBias", 1 << _NeuQuant._initialBiasShift);
    __publicField(NeuQuant, "_gammaShift", 10);
    __publicField(NeuQuant, "_betaShift", 10);
    __publicField(NeuQuant, "_beta", _NeuQuant._initialBias >> _NeuQuant._betaShift);
    __publicField(NeuQuant, "_betaGamma", _NeuQuant._initialBias << _NeuQuant._gammaShift - _NeuQuant._betaShift);
    __publicField(NeuQuant, "_radiusBiasShift", 6);
    __publicField(NeuQuant, "_radiusBias", 1 << _NeuQuant._radiusBiasShift);
    __publicField(NeuQuant, "_radiusDecrease", 30);
    __publicField(NeuQuant, "_alphaBiasShift", 10);
    __publicField(NeuQuant, "_initAlpha", 1 << _NeuQuant._alphaBiasShift);
    __publicField(NeuQuant, "_radBiasShift", 8);
    __publicField(NeuQuant, "_radBias", 1 << _NeuQuant._radBiasShift);
    __publicField(NeuQuant, "_alphaRadBiasShift", _NeuQuant._alphaBiasShift + _NeuQuant._radBiasShift);
    __publicField(NeuQuant, "_alphaRadBias", 1 << _NeuQuant._alphaRadBiasShift);
    var networkBiasShift2 = 3;
    var NeuronFloat = class {
      constructor(defaultValue) {
        __publicField(this, "r");
        __publicField(this, "g");
        __publicField(this, "b");
        __publicField(this, "a");
        this.r = this.g = this.b = this.a = defaultValue;
      }
      toPoint() {
        return Point2.createByRGBA(this.r >> networkBiasShift2, this.g >> networkBiasShift2, this.b >> networkBiasShift2, this.a >> networkBiasShift2);
      }
      subtract(r, g2, b2, a) {
        this.r -= r;
        this.g -= g2;
        this.b -= b2;
        this.a -= a;
      }
    };
    var _NeuQuantFloat = class extends AbstractPaletteQuantizer {
      constructor(colorDistanceCalculator, colors = 256) {
        super();
        __publicField(this, "_pointArray");
        __publicField(this, "_networkSize");
        __publicField(this, "_network");
        __publicField(this, "_sampleFactor");
        __publicField(this, "_radPower");
        __publicField(this, "_freq");
        __publicField(this, "_bias");
        __publicField(this, "_distance");
        this._distance = colorDistanceCalculator;
        this._pointArray = [];
        this._sampleFactor = 1;
        this._networkSize = colors;
        this._distance.setWhitePoint(255 << networkBiasShift2, 255 << networkBiasShift2, 255 << networkBiasShift2, 255 << networkBiasShift2);
      }
      sample(pointContainer) {
        this._pointArray = this._pointArray.concat(pointContainer.getPointArray());
      }
      *quantize() {
        this._init();
        yield* this._learn();
        yield {
          palette: this._buildPalette(),
          progress: 100
        };
      }
      _init() {
        this._freq = [];
        this._bias = [];
        this._radPower = [];
        this._network = [];
        for (let i = 0; i < this._networkSize; i++) {
          this._network[i] = new NeuronFloat((i << networkBiasShift2 + 8) / this._networkSize);
          this._freq[i] = _NeuQuantFloat._initialBias / this._networkSize;
          this._bias[i] = 0;
        }
      }
      *_learn() {
        let sampleFactor = this._sampleFactor;
        const pointsNumber = this._pointArray.length;
        if (pointsNumber < _NeuQuantFloat._minpicturebytes) sampleFactor = 1;
        const alphadec = 30 + (sampleFactor - 1) / 3;
        const pointsToSample = pointsNumber / sampleFactor;
        let delta = pointsToSample / _NeuQuantFloat._nCycles | 0;
        let alpha = _NeuQuantFloat._initAlpha;
        let radius = (this._networkSize >> 3) * _NeuQuantFloat._radiusBias;
        let rad = radius >> _NeuQuantFloat._radiusBiasShift;
        if (rad <= 1) rad = 0;
        for (let i = 0; i < rad; i++) {
          this._radPower[i] = alpha * ((rad * rad - i * i) * _NeuQuantFloat._radBias / (rad * rad));
        }
        let step;
        if (pointsNumber < _NeuQuantFloat._minpicturebytes) {
          step = 1;
        } else if (pointsNumber % _NeuQuantFloat._prime1 !== 0) {
          step = _NeuQuantFloat._prime1;
        } else if (pointsNumber % _NeuQuantFloat._prime2 !== 0) {
          step = _NeuQuantFloat._prime2;
        } else if (pointsNumber % _NeuQuantFloat._prime3 !== 0) {
          step = _NeuQuantFloat._prime3;
        } else {
          step = _NeuQuantFloat._prime4;
        }
        const tracker = new ProgressTracker(pointsToSample, 99);
        for (let i = 0, pointIndex = 0; i < pointsToSample;) {
          if (tracker.shouldNotify(i)) {
            yield {
              progress: tracker.progress
            };
          }
          const point = this._pointArray[pointIndex];
          const b2 = point.b << networkBiasShift2;
          const g2 = point.g << networkBiasShift2;
          const r = point.r << networkBiasShift2;
          const a = point.a << networkBiasShift2;
          const neuronIndex = this._contest(b2, g2, r, a);
          this._alterSingle(alpha, neuronIndex, b2, g2, r, a);
          if (rad !== 0) this._alterNeighbour(rad, neuronIndex, b2, g2, r, a);
          pointIndex += step;
          if (pointIndex >= pointsNumber) pointIndex -= pointsNumber;
          i++;
          if (delta === 0) delta = 1;
          if (i % delta === 0) {
            alpha -= alpha / alphadec;
            radius -= radius / _NeuQuantFloat._radiusDecrease;
            rad = radius >> _NeuQuantFloat._radiusBiasShift;
            if (rad <= 1) rad = 0;
            for (let j2 = 0; j2 < rad; j2++) {
              this._radPower[j2] = alpha * ((rad * rad - j2 * j2) * _NeuQuantFloat._radBias / (rad * rad));
            }
          }
        }
      }
      _buildPalette() {
        const palette2 = new Palette();
        this._network.forEach(neuron => {
          palette2.add(neuron.toPoint());
        });
        palette2.sort();
        return palette2;
      }
      _alterNeighbour(rad, i, b2, g2, r, al) {
        let lo2 = i - rad;
        if (lo2 < -1) lo2 = -1;
        let hi2 = i + rad;
        if (hi2 > this._networkSize) hi2 = this._networkSize;
        let j2 = i + 1;
        let k2 = i - 1;
        let m2 = 1;
        while (j2 < hi2 || k2 > lo2) {
          const a = this._radPower[m2++] / _NeuQuantFloat._alphaRadBias;
          if (j2 < hi2) {
            const p2 = this._network[j2++];
            p2.subtract(a * (p2.r - r), a * (p2.g - g2), a * (p2.b - b2), a * (p2.a - al));
          }
          if (k2 > lo2) {
            const p2 = this._network[k2--];
            p2.subtract(a * (p2.r - r), a * (p2.g - g2), a * (p2.b - b2), a * (p2.a - al));
          }
        }
      }
      _alterSingle(alpha, i, b2, g2, r, a) {
        alpha /= _NeuQuantFloat._initAlpha;
        const n = this._network[i];
        n.subtract(alpha * (n.r - r), alpha * (n.g - g2), alpha * (n.b - b2), alpha * (n.a - a));
      }
      _contest(b2, g2, r, al) {
        const multiplier = 255 * 4 << networkBiasShift2;
        let bestd = ~(1 << 31);
        let bestbiasd = bestd;
        let bestpos = -1;
        let bestbiaspos = bestpos;
        for (let i = 0; i < this._networkSize; i++) {
          const n = this._network[i];
          const dist = this._distance.calculateNormalized(n, {
            r,
            g: g2,
            b: b2,
            a: al
          }) * multiplier;
          if (dist < bestd) {
            bestd = dist;
            bestpos = i;
          }
          const biasdist = dist - (this._bias[i] >> _NeuQuantFloat._initialBiasShift - networkBiasShift2);
          if (biasdist < bestbiasd) {
            bestbiasd = biasdist;
            bestbiaspos = i;
          }
          const betafreq = this._freq[i] >> _NeuQuantFloat._betaShift;
          this._freq[i] -= betafreq;
          this._bias[i] += betafreq << _NeuQuantFloat._gammaShift;
        }
        this._freq[bestpos] += _NeuQuantFloat._beta;
        this._bias[bestpos] -= _NeuQuantFloat._betaGamma;
        return bestbiaspos;
      }
    };
    var NeuQuantFloat = _NeuQuantFloat;
    __publicField(NeuQuantFloat, "_prime1", 499);
    __publicField(NeuQuantFloat, "_prime2", 491);
    __publicField(NeuQuantFloat, "_prime3", 487);
    __publicField(NeuQuantFloat, "_prime4", 503);
    __publicField(NeuQuantFloat, "_minpicturebytes", _NeuQuantFloat._prime4);
    __publicField(NeuQuantFloat, "_nCycles", 100);
    __publicField(NeuQuantFloat, "_initialBiasShift", 16);
    __publicField(NeuQuantFloat, "_initialBias", 1 << _NeuQuantFloat._initialBiasShift);
    __publicField(NeuQuantFloat, "_gammaShift", 10);
    __publicField(NeuQuantFloat, "_betaShift", 10);
    __publicField(NeuQuantFloat, "_beta", _NeuQuantFloat._initialBias >> _NeuQuantFloat._betaShift);
    __publicField(NeuQuantFloat, "_betaGamma", _NeuQuantFloat._initialBias << _NeuQuantFloat._gammaShift - _NeuQuantFloat._betaShift);
    __publicField(NeuQuantFloat, "_radiusBiasShift", 6);
    __publicField(NeuQuantFloat, "_radiusBias", 1 << _NeuQuantFloat._radiusBiasShift);
    __publicField(NeuQuantFloat, "_radiusDecrease", 30);
    __publicField(NeuQuantFloat, "_alphaBiasShift", 10);
    __publicField(NeuQuantFloat, "_initAlpha", 1 << _NeuQuantFloat._alphaBiasShift);
    __publicField(NeuQuantFloat, "_radBiasShift", 8);
    __publicField(NeuQuantFloat, "_radBias", 1 << _NeuQuantFloat._radBiasShift);
    __publicField(NeuQuantFloat, "_alphaRadBiasShift", _NeuQuantFloat._alphaBiasShift + _NeuQuantFloat._radBiasShift);
    __publicField(NeuQuantFloat, "_alphaRadBias", 1 << _NeuQuantFloat._alphaRadBiasShift);
    var _ColorHistogram = class {
      constructor(method, colors) {
        __publicField(this, "_method");
        __publicField(this, "_hueStats");
        __publicField(this, "_histogram");
        __publicField(this, "_initColors");
        __publicField(this, "_minHueCols");
        this._method = method;
        this._minHueCols = colors << 2;
        this._initColors = colors << 2;
        this._hueStats = new HueStatistics(_ColorHistogram._hueGroups, this._minHueCols);
        this._histogram = Object.create(null);
      }
      sample(pointContainer) {
        switch (this._method) {
          case 1:
            this._colorStats1D(pointContainer);
            break;
          case 2:
            this._colorStats2D(pointContainer);
            break;
        }
      }
      getImportanceSortedColorsIDXI32() {
        const sorted = stableSort(Object.keys(this._histogram), (a, b2) => this._histogram[b2] - this._histogram[a]);
        if (sorted.length === 0) {
          return [];
        }
        let idxi32;
        switch (this._method) {
          case 1:
            const initialColorsLimit = Math.min(sorted.length, this._initColors);
            const last = sorted[initialColorsLimit - 1];
            const freq = this._histogram[last];
            idxi32 = sorted.slice(0, initialColorsLimit);
            let pos = initialColorsLimit;
            const len = sorted.length;
            while (pos < len && this._histogram[sorted[pos]] === freq) {
              idxi32.push(sorted[pos++]);
            }
            this._hueStats.injectIntoArray(idxi32);
            break;
          case 2:
            idxi32 = sorted;
            break;
          default:
            throw new Error("Incorrect method");
        }
        return idxi32.map(v2 => +v2);
      }
      _colorStats1D(pointContainer) {
        const histG = this._histogram;
        const pointArray = pointContainer.getPointArray();
        const len = pointArray.length;
        for (let i = 0; i < len; i++) {
          const col = pointArray[i].uint32;
          this._hueStats.check(col);
          if (col in histG) {
            histG[col]++;
          } else {
            histG[col] = 1;
          }
        }
      }
      _colorStats2D(pointContainer) {
        const width = pointContainer.getWidth();
        const height = pointContainer.getHeight();
        const pointArray = pointContainer.getPointArray();
        const boxW = _ColorHistogram._boxSize[0];
        const boxH = _ColorHistogram._boxSize[1];
        const area = boxW * boxH;
        const boxes = this._makeBoxes(width, height, boxW, boxH);
        const histG = this._histogram;
        boxes.forEach(box => {
          let effc = Math.round(box.w * box.h / area) * _ColorHistogram._boxPixels;
          if (effc < 2) effc = 2;
          const histL = {};
          this._iterateBox(box, width, i => {
            const col = pointArray[i].uint32;
            this._hueStats.check(col);
            if (col in histG) {
              histG[col]++;
            } else if (col in histL) {
              if (++histL[col] >= effc) {
                histG[col] = histL[col];
              }
            } else {
              histL[col] = 1;
            }
          });
        });
        this._hueStats.injectIntoDictionary(histG);
      }
      _iterateBox(bbox, wid, fn) {
        const b2 = bbox;
        const i0 = b2.y * wid + b2.x;
        const i1 = (b2.y + b2.h - 1) * wid + (b2.x + b2.w - 1);
        const incr = wid - b2.w + 1;
        let cnt = 0;
        let i = i0;
        do {
          fn.call(this, i);
          i += ++cnt % b2.w === 0 ? incr : 1;
        } while (i <= i1);
      }
      _makeBoxes(width, height, stepX, stepY) {
        const wrem = width % stepX;
        const hrem = height % stepY;
        const xend = width - wrem;
        const yend = height - hrem;
        const boxesArray = [];
        for (let y2 = 0; y2 < height; y2 += stepY) {
          for (let x2 = 0; x2 < width; x2 += stepX) {
            boxesArray.push({
              x: x2,
              y: y2,
              w: x2 === xend ? wrem : stepX,
              h: y2 === yend ? hrem : stepY
            });
          }
        }
        return boxesArray;
      }
    };
    var ColorHistogram = _ColorHistogram;
    __publicField(ColorHistogram, "_boxSize", [64, 64]);
    __publicField(ColorHistogram, "_boxPixels", 2);
    __publicField(ColorHistogram, "_hueGroups", 10);
    var RemovedColor = class {
      constructor(index, color, distance2) {
        __publicField(this, "index");
        __publicField(this, "color");
        __publicField(this, "distance");
        this.index = index;
        this.color = color;
        this.distance = distance2;
      }
    };
    var RGBQuant = class extends AbstractPaletteQuantizer {
      constructor(colorDistanceCalculator, colors = 256, method = 2) {
        super();
        __publicField(this, "_colors");
        __publicField(this, "_initialDistance");
        __publicField(this, "_distanceIncrement");
        __publicField(this, "_histogram");
        __publicField(this, "_distance");
        this._distance = colorDistanceCalculator;
        this._colors = colors;
        this._histogram = new ColorHistogram(method, colors);
        this._initialDistance = .01;
        this._distanceIncrement = .005;
      }
      sample(image2) {
        this._histogram.sample(image2);
      }
      *quantize() {
        const idxi32 = this._histogram.getImportanceSortedColorsIDXI32();
        if (idxi32.length === 0) {
          throw new Error("No colors in image");
        }
        yield* this._buildPalette(idxi32);
      }
      *_buildPalette(idxi32) {
        const palette2 = new Palette();
        const colorArray = palette2.getPointContainer().getPointArray();
        const usageArray = new Array(idxi32.length);
        for (let i = 0; i < idxi32.length; i++) {
          colorArray.push(Point2.createByUint32(idxi32[i]));
          usageArray[i] = 1;
        }
        const len = colorArray.length;
        const memDist = [];
        let palLen = len;
        let thold = this._initialDistance;
        const tracker = new ProgressTracker(palLen - this._colors, 99);
        while (palLen > this._colors) {
          memDist.length = 0;
          for (let i = 0; i < len; i++) {
            if (tracker.shouldNotify(len - palLen)) {
              yield {
                progress: tracker.progress
              };
            }
            if (usageArray[i] === 0) continue;
            const pxi = colorArray[i];
            for (let j2 = i + 1; j2 < len; j2++) {
              if (usageArray[j2] === 0) continue;
              const pxj = colorArray[j2];
              const dist = this._distance.calculateNormalized(pxi, pxj);
              if (dist < thold) {
                memDist.push(new RemovedColor(j2, pxj, dist));
                usageArray[j2] = 0;
                palLen--;
              }
            }
          }
          thold += palLen > this._colors * 3 ? this._initialDistance : this._distanceIncrement;
        }
        if (palLen < this._colors) {
          stableSort(memDist, (a, b2) => b2.distance - a.distance);
          let k2 = 0;
          while (palLen < this._colors && k2 < memDist.length) {
            const removedColor = memDist[k2];
            usageArray[removedColor.index] = 1;
            palLen++;
            k2++;
          }
        }
        let colors = colorArray.length;
        for (let colorIndex = colors - 1; colorIndex >= 0; colorIndex--) {
          if (usageArray[colorIndex] === 0) {
            if (colorIndex !== colors - 1) {
              colorArray[colorIndex] = colorArray[colors - 1];
            }
            --colors;
          }
        }
        colorArray.length = colors;
        palette2.sort();
        yield {
          palette: palette2,
          progress: 100
        };
      }
    };
    function createArray1D(dimension1) {
      const a = [];
      for (let k2 = 0; k2 < dimension1; k2++) {
        a[k2] = 0;
      }
      return a;
    }
    function createArray4D(dimension1, dimension2, dimension3, dimension4) {
      const a = new Array(dimension1);
      for (let i = 0; i < dimension1; i++) {
        a[i] = new Array(dimension2);
        for (let j2 = 0; j2 < dimension2; j2++) {
          a[i][j2] = new Array(dimension3);
          for (let k2 = 0; k2 < dimension3; k2++) {
            a[i][j2][k2] = new Array(dimension4);
            for (let l = 0; l < dimension4; l++) {
              a[i][j2][k2][l] = 0;
            }
          }
        }
      }
      return a;
    }
    function createArray3D(dimension1, dimension2, dimension3) {
      const a = new Array(dimension1);
      for (let i = 0; i < dimension1; i++) {
        a[i] = new Array(dimension2);
        for (let j2 = 0; j2 < dimension2; j2++) {
          a[i][j2] = new Array(dimension3);
          for (let k2 = 0; k2 < dimension3; k2++) {
            a[i][j2][k2] = 0;
          }
        }
      }
      return a;
    }
    function fillArray3D(a, dimension1, dimension2, dimension3, value) {
      for (let i = 0; i < dimension1; i++) {
        a[i] = [];
        for (let j2 = 0; j2 < dimension2; j2++) {
          a[i][j2] = [];
          for (let k2 = 0; k2 < dimension3; k2++) {
            a[i][j2][k2] = value;
          }
        }
      }
    }
    function fillArray1D(a, dimension1, value) {
      for (let i = 0; i < dimension1; i++) {
        a[i] = value;
      }
    }
    var WuColorCube = class {
      constructor() {
        __publicField(this, "redMinimum");
        __publicField(this, "redMaximum");
        __publicField(this, "greenMinimum");
        __publicField(this, "greenMaximum");
        __publicField(this, "blueMinimum");
        __publicField(this, "blueMaximum");
        __publicField(this, "volume");
        __publicField(this, "alphaMinimum");
        __publicField(this, "alphaMaximum");
      }
    };