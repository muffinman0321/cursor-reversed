var _WuQuant = class extends AbstractPaletteQuantizer {
      constructor(colorDistanceCalculator, colors = 256, significantBitsPerChannel = 5) {
        super();
        __publicField(this, "_reds");
        __publicField(this, "_greens");
        __publicField(this, "_blues");
        __publicField(this, "_alphas");
        __publicField(this, "_sums");
        __publicField(this, "_weights");
        __publicField(this, "_momentsRed");
        __publicField(this, "_momentsGreen");
        __publicField(this, "_momentsBlue");
        __publicField(this, "_momentsAlpha");
        __publicField(this, "_moments");
        __publicField(this, "_table");
        __publicField(this, "_pixels");
        __publicField(this, "_cubes");
        __publicField(this, "_colors");
        __publicField(this, "_significantBitsPerChannel");
        __publicField(this, "_maxSideIndex");
        __publicField(this, "_alphaMaxSideIndex");
        __publicField(this, "_sideSize");
        __publicField(this, "_alphaSideSize");
        __publicField(this, "_distance");
        this._distance = colorDistanceCalculator;
        this._setQuality(significantBitsPerChannel);
        this._initialize(colors);
      }
      sample(image2) {
        const pointArray = image2.getPointArray();
        for (let i = 0, l = pointArray.length; i < l; i++) {
          this._addColor(pointArray[i]);
        }
        this._pixels = this._pixels.concat(pointArray);
      }
      *quantize() {
        yield* this._preparePalette();
        const palette2 = new Palette();
        for (let paletteIndex = 0; paletteIndex < this._colors; paletteIndex++) {
          if (this._sums[paletteIndex] > 0) {
            const sum = this._sums[paletteIndex];
            const r = this._reds[paletteIndex] / sum;
            const g2 = this._greens[paletteIndex] / sum;
            const b2 = this._blues[paletteIndex] / sum;
            const a = this._alphas[paletteIndex] / sum;
            const color = Point2.createByRGBA(r | 0, g2 | 0, b2 | 0, a | 0);
            palette2.add(color);
          }
        }
        palette2.sort();
        yield {
          palette: palette2,
          progress: 100
        };
      }
      *_preparePalette() {
        yield* this._calculateMoments();
        let next = 0;
        const volumeVariance = createArray1D(this._colors);
        for (let cubeIndex = 1; cubeIndex < this._colors; ++cubeIndex) {
          if (this._cut(this._cubes[next], this._cubes[cubeIndex])) {
            volumeVariance[next] = this._cubes[next].volume > 1 ? this._calculateVariance(this._cubes[next]) : 0;
            volumeVariance[cubeIndex] = this._cubes[cubeIndex].volume > 1 ? this._calculateVariance(this._cubes[cubeIndex]) : 0;
          } else {
            volumeVariance[next] = 0;
            cubeIndex--;
          }
          next = 0;
          let temp = volumeVariance[0];
          for (let index = 1; index <= cubeIndex; ++index) {
            if (volumeVariance[index] > temp) {
              temp = volumeVariance[index];
              next = index;
            }
          }
          if (temp <= 0) {
            this._colors = cubeIndex + 1;
            break;
          }
        }
        const lookupRed = [];
        const lookupGreen = [];
        const lookupBlue = [];
        const lookupAlpha = [];
        for (let k2 = 0; k2 < this._colors; ++k2) {
          const weight = _WuQuant._volume(this._cubes[k2], this._weights);
          if (weight > 0) {
            lookupRed[k2] = _WuQuant._volume(this._cubes[k2], this._momentsRed) / weight | 0;
            lookupGreen[k2] = _WuQuant._volume(this._cubes[k2], this._momentsGreen) / weight | 0;
            lookupBlue[k2] = _WuQuant._volume(this._cubes[k2], this._momentsBlue) / weight | 0;
            lookupAlpha[k2] = _WuQuant._volume(this._cubes[k2], this._momentsAlpha) / weight | 0;
          } else {
            lookupRed[k2] = 0;
            lookupGreen[k2] = 0;
            lookupBlue[k2] = 0;
            lookupAlpha[k2] = 0;
          }
        }
        this._reds = createArray1D(this._colors + 1);
        this._greens = createArray1D(this._colors + 1);
        this._blues = createArray1D(this._colors + 1);
        this._alphas = createArray1D(this._colors + 1);
        this._sums = createArray1D(this._colors + 1);
        for (let index = 0, l = this._pixels.length; index < l; index++) {
          const color = this._pixels[index];
          const match2 = -1;
          let bestMatch = match2;
          let bestDistance = Number.MAX_VALUE;
          for (let lookup4 = 0; lookup4 < this._colors; lookup4++) {
            const foundRed = lookupRed[lookup4];
            const foundGreen = lookupGreen[lookup4];
            const foundBlue = lookupBlue[lookup4];
            const foundAlpha = lookupAlpha[lookup4];
            const distance2 = this._distance.calculateRaw(foundRed, foundGreen, foundBlue, foundAlpha, color.r, color.g, color.b, color.a);
            if (distance2 < bestDistance) {
              bestDistance = distance2;
              bestMatch = lookup4;
            }
          }
          this._reds[bestMatch] += color.r;
          this._greens[bestMatch] += color.g;
          this._blues[bestMatch] += color.b;
          this._alphas[bestMatch] += color.a;
          this._sums[bestMatch]++;
        }
      }
      _addColor(color) {
        const bitsToRemove = 8 - this._significantBitsPerChannel;
        const indexRed = (color.r >> bitsToRemove) + 1;
        const indexGreen = (color.g >> bitsToRemove) + 1;
        const indexBlue = (color.b >> bitsToRemove) + 1;
        const indexAlpha = (color.a >> bitsToRemove) + 1;
        this._weights[indexAlpha][indexRed][indexGreen][indexBlue]++;
        this._momentsRed[indexAlpha][indexRed][indexGreen][indexBlue] += color.r;
        this._momentsGreen[indexAlpha][indexRed][indexGreen][indexBlue] += color.g;
        this._momentsBlue[indexAlpha][indexRed][indexGreen][indexBlue] += color.b;
        this._momentsAlpha[indexAlpha][indexRed][indexGreen][indexBlue] += color.a;
        this._moments[indexAlpha][indexRed][indexGreen][indexBlue] += this._table[color.r] + this._table[color.g] + this._table[color.b] + this._table[color.a];
      }
      *_calculateMoments() {
        const area = [];
        const areaRed = [];
        const areaGreen = [];
        const areaBlue = [];
        const areaAlpha = [];
        const area2 = [];
        const xarea = createArray3D(this._sideSize, this._sideSize, this._sideSize);
        const xareaRed = createArray3D(this._sideSize, this._sideSize, this._sideSize);
        const xareaGreen = createArray3D(this._sideSize, this._sideSize, this._sideSize);
        const xareaBlue = createArray3D(this._sideSize, this._sideSize, this._sideSize);
        const xareaAlpha = createArray3D(this._sideSize, this._sideSize, this._sideSize);
        const xarea2 = createArray3D(this._sideSize, this._sideSize, this._sideSize);
        let trackerProgress = 0;
        const tracker = new ProgressTracker(this._alphaMaxSideIndex * this._maxSideIndex, 99);
        for (let alphaIndex = 1; alphaIndex <= this._alphaMaxSideIndex; ++alphaIndex) {
          fillArray3D(xarea, this._sideSize, this._sideSize, this._sideSize, 0);
          fillArray3D(xareaRed, this._sideSize, this._sideSize, this._sideSize, 0);
          fillArray3D(xareaGreen, this._sideSize, this._sideSize, this._sideSize, 0);
          fillArray3D(xareaBlue, this._sideSize, this._sideSize, this._sideSize, 0);
          fillArray3D(xareaAlpha, this._sideSize, this._sideSize, this._sideSize, 0);
          fillArray3D(xarea2, this._sideSize, this._sideSize, this._sideSize, 0);
          for (let redIndex = 1; redIndex <= this._maxSideIndex; ++redIndex, ++trackerProgress) {
            if (tracker.shouldNotify(trackerProgress)) {
              yield {
                progress: tracker.progress
              };
            }
            fillArray1D(area, this._sideSize, 0);
            fillArray1D(areaRed, this._sideSize, 0);
            fillArray1D(areaGreen, this._sideSize, 0);
            fillArray1D(areaBlue, this._sideSize, 0);
            fillArray1D(areaAlpha, this._sideSize, 0);
            fillArray1D(area2, this._sideSize, 0);
            for (let greenIndex = 1; greenIndex <= this._maxSideIndex; ++greenIndex) {
              let line = 0;
              let lineRed = 0;
              let lineGreen = 0;
              let lineBlue = 0;
              let lineAlpha = 0;
              let line2 = 0;
              for (let blueIndex = 1; blueIndex <= this._maxSideIndex; ++blueIndex) {
                line += this._weights[alphaIndex][redIndex][greenIndex][blueIndex];
                lineRed += this._momentsRed[alphaIndex][redIndex][greenIndex][blueIndex];
                lineGreen += this._momentsGreen[alphaIndex][redIndex][greenIndex][blueIndex];
                lineBlue += this._momentsBlue[alphaIndex][redIndex][greenIndex][blueIndex];
                lineAlpha += this._momentsAlpha[alphaIndex][redIndex][greenIndex][blueIndex];
                line2 += this._moments[alphaIndex][redIndex][greenIndex][blueIndex];
                area[blueIndex] += line;
                areaRed[blueIndex] += lineRed;
                areaGreen[blueIndex] += lineGreen;
                areaBlue[blueIndex] += lineBlue;
                areaAlpha[blueIndex] += lineAlpha;
                area2[blueIndex] += line2;
                xarea[redIndex][greenIndex][blueIndex] = xarea[redIndex - 1][greenIndex][blueIndex] + area[blueIndex];
                xareaRed[redIndex][greenIndex][blueIndex] = xareaRed[redIndex - 1][greenIndex][blueIndex] + areaRed[blueIndex];
                xareaGreen[redIndex][greenIndex][blueIndex] = xareaGreen[redIndex - 1][greenIndex][blueIndex] + areaGreen[blueIndex];
                xareaBlue[redIndex][greenIndex][blueIndex] = xareaBlue[redIndex - 1][greenIndex][blueIndex] + areaBlue[blueIndex];
                xareaAlpha[redIndex][greenIndex][blueIndex] = xareaAlpha[redIndex - 1][greenIndex][blueIndex] + areaAlpha[blueIndex];
                xarea2[redIndex][greenIndex][blueIndex] = xarea2[redIndex - 1][greenIndex][blueIndex] + area2[blueIndex];
                this._weights[alphaIndex][redIndex][greenIndex][blueIndex] = this._weights[alphaIndex - 1][redIndex][greenIndex][blueIndex] + xarea[redIndex][greenIndex][blueIndex];
                this._momentsRed[alphaIndex][redIndex][greenIndex][blueIndex] = this._momentsRed[alphaIndex - 1][redIndex][greenIndex][blueIndex] + xareaRed[redIndex][greenIndex][blueIndex];
                this._momentsGreen[alphaIndex][redIndex][greenIndex][blueIndex] = this._momentsGreen[alphaIndex - 1][redIndex][greenIndex][blueIndex] + xareaGreen[redIndex][greenIndex][blueIndex];
                this._momentsBlue[alphaIndex][redIndex][greenIndex][blueIndex] = this._momentsBlue[alphaIndex - 1][redIndex][greenIndex][blueIndex] + xareaBlue[redIndex][greenIndex][blueIndex];
                this._momentsAlpha[alphaIndex][redIndex][greenIndex][blueIndex] = this._momentsAlpha[alphaIndex - 1][redIndex][greenIndex][blueIndex] + xareaAlpha[redIndex][greenIndex][blueIndex];
                this._moments[alphaIndex][redIndex][greenIndex][blueIndex] = this._moments[alphaIndex - 1][redIndex][greenIndex][blueIndex] + xarea2[redIndex][greenIndex][blueIndex];
              }
            }
          }
        }
      }
      static _volumeFloat(cube, moment) {
        return moment[cube.alphaMaximum][cube.redMaximum][cube.greenMaximum][cube.blueMaximum] - moment[cube.alphaMaximum][cube.redMaximum][cube.greenMinimum][cube.blueMaximum] - moment[cube.alphaMaximum][cube.redMinimum][cube.greenMaximum][cube.blueMaximum] + moment[cube.alphaMaximum][cube.redMinimum][cube.greenMinimum][cube.blueMaximum] - moment[cube.alphaMinimum][cube.redMaximum][cube.greenMaximum][cube.blueMaximum] + moment[cube.alphaMinimum][cube.redMaximum][cube.greenMinimum][cube.blueMaximum] + moment[cube.alphaMinimum][cube.redMinimum][cube.greenMaximum][cube.blueMaximum] - moment[cube.alphaMinimum][cube.redMinimum][cube.greenMinimum][cube.blueMaximum] - (moment[cube.alphaMaximum][cube.redMaximum][cube.greenMaximum][cube.blueMinimum] - moment[cube.alphaMinimum][cube.redMaximum][cube.greenMaximum][cube.blueMinimum] - moment[cube.alphaMaximum][cube.redMaximum][cube.greenMinimum][cube.blueMinimum] + moment[cube.alphaMinimum][cube.redMaximum][cube.greenMinimum][cube.blueMinimum] - moment[cube.alphaMaximum][cube.redMinimum][cube.greenMaximum][cube.blueMinimum] + moment[cube.alphaMinimum][cube.redMinimum][cube.greenMaximum][cube.blueMinimum] + moment[cube.alphaMaximum][cube.redMinimum][cube.greenMinimum][cube.blueMinimum] - moment[cube.alphaMinimum][cube.redMinimum][cube.greenMinimum][cube.blueMinimum]);
      }
      static _volume(cube, moment) {
        return _WuQuant._volumeFloat(cube, moment) | 0;
      }
      static _top(cube, direction, position, moment) {
        let result;
        switch (direction) {
          case _WuQuant._alpha:
            result = moment[position][cube.redMaximum][cube.greenMaximum][cube.blueMaximum] - moment[position][cube.redMaximum][cube.greenMinimum][cube.blueMaximum] - moment[position][cube.redMinimum][cube.greenMaximum][cube.blueMaximum] + moment[position][cube.redMinimum][cube.greenMinimum][cube.blueMaximum] - (moment[position][cube.redMaximum][cube.greenMaximum][cube.blueMinimum] - moment[position][cube.redMaximum][cube.greenMinimum][cube.blueMinimum] - moment[position][cube.redMinimum][cube.greenMaximum][cube.blueMinimum] + moment[position][cube.redMinimum][cube.greenMinimum][cube.blueMinimum]);
            break;
          case _WuQuant._red:
            result = moment[cube.alphaMaximum][position][cube.greenMaximum][cube.blueMaximum] - moment[cube.alphaMaximum][position][cube.greenMinimum][cube.blueMaximum] - moment[cube.alphaMinimum][position][cube.greenMaximum][cube.blueMaximum] + moment[cube.alphaMinimum][position][cube.greenMinimum][cube.blueMaximum] - (moment[cube.alphaMaximum][position][cube.greenMaximum][cube.blueMinimum] - moment[cube.alphaMaximum][position][cube.greenMinimum][cube.blueMinimum] - moment[cube.alphaMinimum][position][cube.greenMaximum][cube.blueMinimum] + moment[cube.alphaMinimum][position][cube.greenMinimum][cube.blueMinimum]);
            break;
          case _WuQuant._green:
            result = moment[cube.alphaMaximum][cube.redMaximum][position][cube.blueMaximum] - moment[cube.alphaMaximum][cube.redMinimum][position][cube.blueMaximum] - moment[cube.alphaMinimum][cube.redMaximum][position][cube.blueMaximum] + moment[cube.alphaMinimum][cube.redMinimum][position][cube.blueMaximum] - (moment[cube.alphaMaximum][cube.redMaximum][position][cube.blueMinimum] - moment[cube.alphaMaximum][cube.redMinimum][position][cube.blueMinimum] - moment[cube.alphaMinimum][cube.redMaximum][position][cube.blueMinimum] + moment[cube.alphaMinimum][cube.redMinimum][position][cube.blueMinimum]);
            break;
          case _WuQuant._blue:
            result = moment[cube.alphaMaximum][cube.redMaximum][cube.greenMaximum][position] - moment[cube.alphaMaximum][cube.redMaximum][cube.greenMinimum][position] - moment[cube.alphaMaximum][cube.redMinimum][cube.greenMaximum][position] + moment[cube.alphaMaximum][cube.redMinimum][cube.greenMinimum][position] - (moment[cube.alphaMinimum][cube.redMaximum][cube.greenMaximum][position] - moment[cube.alphaMinimum][cube.redMaximum][cube.greenMinimum][position] - moment[cube.alphaMinimum][cube.redMinimum][cube.greenMaximum][position] + moment[cube.alphaMinimum][cube.redMinimum][cube.greenMinimum][position]);
            break;
          default:
            throw new Error("impossible");
        }
        return result | 0;
      }
      static _bottom(cube, direction, moment) {
        switch (direction) {
          case _WuQuant._alpha:
            return -moment[cube.alphaMinimum][cube.redMaximum][cube.greenMaximum][cube.blueMaximum] + moment[cube.alphaMinimum][cube.redMaximum][cube.greenMinimum][cube.blueMaximum] + moment[cube.alphaMinimum][cube.redMinimum][cube.greenMaximum][cube.blueMaximum] - moment[cube.alphaMinimum][cube.redMinimum][cube.greenMinimum][cube.blueMaximum] - (-moment[cube.alphaMinimum][cube.redMaximum][cube.greenMaximum][cube.blueMinimum] + moment[cube.alphaMinimum][cube.redMaximum][cube.greenMinimum][cube.blueMinimum] + moment[cube.alphaMinimum][cube.redMinimum][cube.greenMaximum][cube.blueMinimum] - moment[cube.alphaMinimum][cube.redMinimum][cube.greenMinimum][cube.blueMinimum]);
          case _WuQuant._red:
            return -moment[cube.alphaMaximum][cube.redMinimum][cube.greenMaximum][cube.blueMaximum] + moment[cube.alphaMaximum][cube.redMinimum][cube.greenMinimum][cube.blueMaximum] + moment[cube.alphaMinimum][cube.redMinimum][cube.greenMaximum][cube.blueMaximum] - moment[cube.alphaMinimum][cube.redMinimum][cube.greenMinimum][cube.blueMaximum] - (-moment[cube.alphaMaximum][cube.redMinimum][cube.greenMaximum][cube.blueMinimum] + moment[cube.alphaMaximum][cube.redMinimum][cube.greenMinimum][cube.blueMinimum] + moment[cube.alphaMinimum][cube.redMinimum][cube.greenMaximum][cube.blueMinimum] - moment[cube.alphaMinimum][cube.redMinimum][cube.greenMinimum][cube.blueMinimum]);
          case _WuQuant._green:
            return -moment[cube.alphaMaximum][cube.redMaximum][cube.greenMinimum][cube.blueMaximum] + moment[cube.alphaMaximum][cube.redMinimum][cube.greenMinimum][cube.blueMaximum] + moment[cube.alphaMinimum][cube.redMaximum][cube.greenMinimum][cube.blueMaximum] - moment[cube.alphaMinimum][cube.redMinimum][cube.greenMinimum][cube.blueMaximum] - (-moment[cube.alphaMaximum][cube.redMaximum][cube.greenMinimum][cube.blueMinimum] + moment[cube.alphaMaximum][cube.redMinimum][cube.greenMinimum][cube.blueMinimum] + moment[cube.alphaMinimum][cube.redMaximum][cube.greenMinimum][cube.blueMinimum] - moment[cube.alphaMinimum][cube.redMinimum][cube.greenMinimum][cube.blueMinimum]);
          case _WuQuant._blue:
            return -moment[cube.alphaMaximum][cube.redMaximum][cube.greenMaximum][cube.blueMinimum] + moment[cube.alphaMaximum][cube.redMaximum][cube.greenMinimum][cube.blueMinimum] + moment[cube.alphaMaximum][cube.redMinimum][cube.greenMaximum][cube.blueMinimum] - moment[cube.alphaMaximum][cube.redMinimum][cube.greenMinimum][cube.blueMinimum] - (-moment[cube.alphaMinimum][cube.redMaximum][cube.greenMaximum][cube.blueMinimum] + moment[cube.alphaMinimum][cube.redMaximum][cube.greenMinimum][cube.blueMinimum] + moment[cube.alphaMinimum][cube.redMinimum][cube.greenMaximum][cube.blueMinimum] - moment[cube.alphaMinimum][cube.redMinimum][cube.greenMinimum][cube.blueMinimum]);
          default:
            return 0;
        }
      }
      _calculateVariance(cube) {
        const volumeRed = _WuQuant._volume(cube, this._momentsRed);
        const volumeGreen = _WuQuant._volume(cube, this._momentsGreen);
        const volumeBlue = _WuQuant._volume(cube, this._momentsBlue);
        const volumeAlpha = _WuQuant._volume(cube, this._momentsAlpha);
        const volumeMoment = _WuQuant._volumeFloat(cube, this._moments);
        const volumeWeight = _WuQuant._volume(cube, this._weights);
        const distance2 = volumeRed * volumeRed + volumeGreen * volumeGreen + volumeBlue * volumeBlue + volumeAlpha * volumeAlpha;
        return volumeMoment - distance2 / volumeWeight;
      }
      _maximize(cube, direction, first, last, wholeRed, wholeGreen, wholeBlue, wholeAlpha, wholeWeight) {
        const bottomRed = _WuQuant._bottom(cube, direction, this._momentsRed) | 0;
        const bottomGreen = _WuQuant._bottom(cube, direction, this._momentsGreen) | 0;
        const bottomBlue = _WuQuant._bottom(cube, direction, this._momentsBlue) | 0;
        const bottomAlpha = _WuQuant._bottom(cube, direction, this._momentsAlpha) | 0;
        const bottomWeight = _WuQuant._bottom(cube, direction, this._weights) | 0;
        let result = 0;
        let cutPosition = -1;
        for (let position = first; position < last; ++position) {
          let halfRed = bottomRed + _WuQuant._top(cube, direction, position, this._momentsRed);
          let halfGreen = bottomGreen + _WuQuant._top(cube, direction, position, this._momentsGreen);
          let halfBlue = bottomBlue + _WuQuant._top(cube, direction, position, this._momentsBlue);
          let halfAlpha = bottomAlpha + _WuQuant._top(cube, direction, position, this._momentsAlpha);
          let halfWeight = bottomWeight + _WuQuant._top(cube, direction, position, this._weights);
          if (halfWeight !== 0) {
            let halfDistance = halfRed * halfRed + halfGreen * halfGreen + halfBlue * halfBlue + halfAlpha * halfAlpha;
            let temp = halfDistance / halfWeight;
            halfRed = wholeRed - halfRed;
            halfGreen = wholeGreen - halfGreen;
            halfBlue = wholeBlue - halfBlue;
            halfAlpha = wholeAlpha - halfAlpha;
            halfWeight = wholeWeight - halfWeight;
            if (halfWeight !== 0) {
              halfDistance = halfRed * halfRed + halfGreen * halfGreen + halfBlue * halfBlue + halfAlpha * halfAlpha;
              temp += halfDistance / halfWeight;
              if (temp > result) {
                result = temp;
                cutPosition = position;
              }
            }
          }
        }
        return {
          max: result,
          position: cutPosition
        };
      }
      _cut(first, second) {
        let direction;
        const wholeRed = _WuQuant._volume(first, this._momentsRed);
        const wholeGreen = _WuQuant._volume(first, this._momentsGreen);
        const wholeBlue = _WuQuant._volume(first, this._momentsBlue);
        const wholeAlpha = _WuQuant._volume(first, this._momentsAlpha);
        const wholeWeight = _WuQuant._volume(first, this._weights);
        const red = this._maximize(first, _WuQuant._red, first.redMinimum + 1, first.redMaximum, wholeRed, wholeGreen, wholeBlue, wholeAlpha, wholeWeight);
        const green = this._maximize(first, _WuQuant._green, first.greenMinimum + 1, first.greenMaximum, wholeRed, wholeGreen, wholeBlue, wholeAlpha, wholeWeight);
        const blue = this._maximize(first, _WuQuant._blue, first.blueMinimum + 1, first.blueMaximum, wholeRed, wholeGreen, wholeBlue, wholeAlpha, wholeWeight);
        const alpha = this._maximize(first, _WuQuant._alpha, first.alphaMinimum + 1, first.alphaMaximum, wholeRed, wholeGreen, wholeBlue, wholeAlpha, wholeWeight);
        if (alpha.max >= red.max && alpha.max >= green.max && alpha.max >= blue.max) {
          direction = _WuQuant._alpha;
          if (alpha.position < 0) return false;
        } else if (red.max >= alpha.max && red.max >= green.max && red.max >= blue.max) {
          direction = _WuQuant._red;
        } else if (green.max >= alpha.max && green.max >= red.max && green.max >= blue.max) {
          direction = _WuQuant._green;
        } else {
          direction = _WuQuant._blue;
        }
        second.redMaximum = first.redMaximum;
        second.greenMaximum = first.greenMaximum;
        second.blueMaximum = first.blueMaximum;
        second.alphaMaximum = first.alphaMaximum;
        switch (direction) {
          case _WuQuant._red:
            second.redMinimum = first.redMaximum = red.position;
            second.greenMinimum = first.greenMinimum;
            second.blueMinimum = first.blueMinimum;
            second.alphaMinimum = first.alphaMinimum;
            break;
          case _WuQuant._green:
            second.greenMinimum = first.greenMaximum = green.position;
            second.redMinimum = first.redMinimum;
            second.blueMinimum = first.blueMinimum;
            second.alphaMinimum = first.alphaMinimum;
            break;
          case _WuQuant._blue:
            second.blueMinimum = first.blueMaximum = blue.position;
            second.redMinimum = first.redMinimum;
            second.greenMinimum = first.greenMinimum;
            second.alphaMinimum = first.alphaMinimum;
            break;
          case _WuQuant._alpha:
            second.alphaMinimum = first.alphaMaximum = alpha.position;
            second.blueMinimum = first.blueMinimum;
            second.redMinimum = first.redMinimum;
            second.greenMinimum = first.greenMinimum;
            break;
        }
        first.volume = (first.redMaximum - first.redMinimum) * (first.greenMaximum - first.greenMinimum) * (first.blueMaximum - first.blueMinimum) * (first.alphaMaximum - first.alphaMinimum);
        second.volume = (second.redMaximum - second.redMinimum) * (second.greenMaximum - second.greenMinimum) * (second.blueMaximum - second.blueMinimum) * (second.alphaMaximum - second.alphaMinimum);
        return true;
      }
      _initialize(colors) {
        this._colors = colors;
        this._cubes = [];
        for (let cubeIndex = 0; cubeIndex < colors; cubeIndex++) {
          this._cubes[cubeIndex] = new WuColorCube();
        }
        this._cubes[0].redMinimum = 0;
        this._cubes[0].greenMinimum = 0;
        this._cubes[0].blueMinimum = 0;
        this._cubes[0].alphaMinimum = 0;
        this._cubes[0].redMaximum = this._maxSideIndex;
        this._cubes[0].greenMaximum = this._maxSideIndex;
        this._cubes[0].blueMaximum = this._maxSideIndex;
        this._cubes[0].alphaMaximum = this._alphaMaxSideIndex;
        this._weights = createArray4D(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
        this._momentsRed = createArray4D(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
        this._momentsGreen = createArray4D(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
        this._momentsBlue = createArray4D(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
        this._momentsAlpha = createArray4D(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
        this._moments = createArray4D(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
        this._table = [];
        for (let tableIndex = 0; tableIndex < 256; ++tableIndex) {
          this._table[tableIndex] = tableIndex * tableIndex;
        }
        this._pixels = [];
      }
      _setQuality(significantBitsPerChannel = 5) {
        this._significantBitsPerChannel = significantBitsPerChannel;
        this._maxSideIndex = 1 << this._significantBitsPerChannel;
        this._alphaMaxSideIndex = this._maxSideIndex;
        this._sideSize = this._maxSideIndex + 1;
        this._alphaSideSize = this._alphaMaxSideIndex + 1;
      }
    };
    var WuQuant = _WuQuant;
    __publicField(WuQuant, "_alpha", 3);
    __publicField(WuQuant, "_red", 2);
    __publicField(WuQuant, "_green", 1);
    __publicField(WuQuant, "_blue", 0);
    var image_exports = {};
    __export3(image_exports, {
      AbstractImageQuantizer: () => AbstractImageQuantizer,
      ErrorDiffusionArray: () => ErrorDiffusionArray,
      ErrorDiffusionArrayKernel: () => ErrorDiffusionArrayKernel,
      ErrorDiffusionRiemersma: () => ErrorDiffusionRiemersma,
      NearestColor: () => NearestColor
    });
    var AbstractImageQuantizer = class {
      quantizeSync(pointContainer, palette2) {
        for (const value of this.quantize(pointContainer, palette2)) {
          if (value.pointContainer) {
            return value.pointContainer;
          }
        }
        throw new Error("unreachable");
      }
    };
    var NearestColor = class extends AbstractImageQuantizer {
      constructor(colorDistanceCalculator) {
        super();
        __publicField(this, "_distance");
        this._distance = colorDistanceCalculator;
      }
      *quantize(pointContainer, palette2) {
        const pointArray = pointContainer.getPointArray();
        const width = pointContainer.getWidth();
        const height = pointContainer.getHeight();
        const tracker = new ProgressTracker(height, 99);
        for (let y2 = 0; y2 < height; y2++) {
          if (tracker.shouldNotify(y2)) {
            yield {
              progress: tracker.progress
            };
          }
          for (let x2 = 0, idx = y2 * width; x2 < width; x2++, idx++) {
            const point = pointArray[idx];
            point.from(palette2.getNearestColor(this._distance, point));
          }
        }
        yield {
          pointContainer,
          progress: 100
        };
      }
    };
    var ErrorDiffusionArrayKernel = (ErrorDiffusionArrayKernel2 => {
      ErrorDiffusionArrayKernel2[ErrorDiffusionArrayKernel2["FloydSteinberg"] = 0] = "FloydSteinberg";
      ErrorDiffusionArrayKernel2[ErrorDiffusionArrayKernel2["FalseFloydSteinberg"] = 1] = "FalseFloydSteinberg";
      ErrorDiffusionArrayKernel2[ErrorDiffusionArrayKernel2["Stucki"] = 2] = "Stucki";
      ErrorDiffusionArrayKernel2[ErrorDiffusionArrayKernel2["Atkinson"] = 3] = "Atkinson";
      ErrorDiffusionArrayKernel2[ErrorDiffusionArrayKernel2["Jarvis"] = 4] = "Jarvis";
      ErrorDiffusionArrayKernel2[ErrorDiffusionArrayKernel2["Burkes"] = 5] = "Burkes";
      ErrorDiffusionArrayKernel2[ErrorDiffusionArrayKernel2["Sierra"] = 6] = "Sierra";
      ErrorDiffusionArrayKernel2[ErrorDiffusionArrayKernel2["TwoSierra"] = 7] = "TwoSierra";
      ErrorDiffusionArrayKernel2[ErrorDiffusionArrayKernel2["SierraLite"] = 8] = "SierraLite";
      return ErrorDiffusionArrayKernel2;
    })(ErrorDiffusionArrayKernel || {});
    var ErrorDiffusionArray = class extends AbstractImageQuantizer {
      constructor(colorDistanceCalculator, kernel, serpentine = true, minimumColorDistanceToDither = 0, calculateErrorLikeGIMP = false) {
        super();
        __publicField(this, "_minColorDistance");
        __publicField(this, "_serpentine");
        __publicField(this, "_kernel");
        __publicField(this, "_calculateErrorLikeGIMP");
        __publicField(this, "_distance");
        this._setKernel(kernel);
        this._distance = colorDistanceCalculator;
        this._minColorDistance = minimumColorDistanceToDither;
        this._serpentine = serpentine;
        this._calculateErrorLikeGIMP = calculateErrorLikeGIMP;
      }
      *quantize(pointContainer, palette2) {
        const pointArray = pointContainer.getPointArray();
        const originalPoint = new Point2();
        const width = pointContainer.getWidth();
        const height = pointContainer.getHeight();
        const errorLines = [];
        let dir = 1;
        let maxErrorLines = 1;
        for (const kernel of this._kernel) {
          const kernelErrorLines = kernel[2] + 1;
          if (maxErrorLines < kernelErrorLines) maxErrorLines = kernelErrorLines;
        }
        for (let i = 0; i < maxErrorLines; i++) {
          this._fillErrorLine(errorLines[i] = [], width);
        }
        const tracker = new ProgressTracker(height, 99);
        for (let y2 = 0; y2 < height; y2++) {
          if (tracker.shouldNotify(y2)) {
            yield {
              progress: tracker.progress
            };
          }
          if (this._serpentine) dir *= -1;
          const lni = y2 * width;
          const xStart = dir === 1 ? 0 : width - 1;
          const xEnd = dir === 1 ? width : -1;
          this._fillErrorLine(errorLines[0], width);
          errorLines.push(errorLines.shift());
          const errorLine = errorLines[0];
          for (let x2 = xStart, idx = lni + xStart; x2 !== xEnd; x2 += dir, idx += dir) {
            const point = pointArray[idx];
            const error3 = errorLine[x2];
            originalPoint.from(point);
            const correctedPoint = Point2.createByRGBA(inRange0to255Rounded(point.r + error3[0]), inRange0to255Rounded(point.g + error3[1]), inRange0to255Rounded(point.b + error3[2]), inRange0to255Rounded(point.a + error3[3]));
            const palettePoint = palette2.getNearestColor(this._distance, correctedPoint);
            point.from(palettePoint);
            if (this._minColorDistance) {
              const dist = this._distance.calculateNormalized(originalPoint, palettePoint);
              if (dist < this._minColorDistance) continue;
            }
            let er2;
            let eg;
            let eb;
            let ea;
            if (this._calculateErrorLikeGIMP) {
              er2 = correctedPoint.r - palettePoint.r;
              eg = correctedPoint.g - palettePoint.g;
              eb = correctedPoint.b - palettePoint.b;
              ea = correctedPoint.a - palettePoint.a;
            } else {
              er2 = originalPoint.r - palettePoint.r;
              eg = originalPoint.g - palettePoint.g;
              eb = originalPoint.b - palettePoint.b;
              ea = originalPoint.a - palettePoint.a;
            }
            const dStart = dir === 1 ? 0 : this._kernel.length - 1;
            const dEnd = dir === 1 ? this._kernel.length : -1;
            for (let i = dStart; i !== dEnd; i += dir) {
              const x1 = this._kernel[i][1] * dir;
              const y1 = this._kernel[i][2];
              if (x1 + x2 >= 0 && x1 + x2 < width && y1 + y2 >= 0 && y1 + y2 < height) {
                const d = this._kernel[i][0];
                const e = errorLines[y1][x1 + x2];
                e[0] += er2 * d;
                e[1] += eg * d;
                e[2] += eb * d;
                e[3] += ea * d;
              }
            }
          }
        }
        yield {
          pointContainer,
          progress: 100
        };
      }
      _fillErrorLine(errorLine, width) {
        if (errorLine.length > width) {
          errorLine.length = width;
        }
        const l = errorLine.length;
        for (let i = 0; i < l; i++) {
          const error3 = errorLine[i];
          error3[0] = error3[1] = error3[2] = error3[3] = 0;
        }
        for (let i = l; i < width; i++) {
          errorLine[i] = [0, 0, 0, 0];
        }
      }
      _setKernel(kernel) {
        switch (kernel) {
          case 0:
            this._kernel = [[7 / 16, 1, 0], [3 / 16, -1, 1], [5 / 16, 0, 1], [1 / 16, 1, 1]];
            break;
          case 1:
            this._kernel = [[3 / 8, 1, 0], [3 / 8, 0, 1], [2 / 8, 1, 1]];
            break;
          case 2:
            this._kernel = [[8 / 42, 1, 0], [4 / 42, 2, 0], [2 / 42, -2, 1], [4 / 42, -1, 1], [8 / 42, 0, 1], [4 / 42, 1, 1], [2 / 42, 2, 1], [1 / 42, -2, 2], [2 / 42, -1, 2], [4 / 42, 0, 2], [2 / 42, 1, 2], [1 / 42, 2, 2]];
            break;
          case 3:
            this._kernel = [[1 / 8, 1, 0], [1 / 8, 2, 0], [1 / 8, -1, 1], [1 / 8, 0, 1], [1 / 8, 1, 1], [1 / 8, 0, 2]];
            break;
          case 4:
            this._kernel = [[7 / 48, 1, 0], [5 / 48, 2, 0], [3 / 48, -2, 1], [5 / 48, -1, 1], [7 / 48, 0, 1], [5 / 48, 1, 1], [3 / 48, 2, 1], [1 / 48, -2, 2], [3 / 48, -1, 2], [5 / 48, 0, 2], [3 / 48, 1, 2], [1 / 48, 2, 2]];
            break;
          case 5:
            this._kernel = [[8 / 32, 1, 0], [4 / 32, 2, 0], [2 / 32, -2, 1], [4 / 32, -1, 1], [8 / 32, 0, 1], [4 / 32, 1, 1], [2 / 32, 2, 1]];
            break;
          case 6:
            this._kernel = [[5 / 32, 1, 0], [3 / 32, 2, 0], [2 / 32, -2, 1], [4 / 32, -1, 1], [5 / 32, 0, 1], [4 / 32, 1, 1], [2 / 32, 2, 1], [2 / 32, -1, 2], [3 / 32, 0, 2], [2 / 32, 1, 2]];
            break;
          case 7:
            this._kernel = [[4 / 16, 1, 0], [3 / 16, 2, 0], [1 / 16, -2, 1], [2 / 16, -1, 1], [3 / 16, 0, 1], [2 / 16, 1, 1], [1 / 16, 2, 1]];
            break;
          case 8:
            this._kernel = [[2 / 4, 1, 0], [1 / 4, -1, 1], [1 / 4, 0, 1]];
            break;
          default:
            throw new Error(`ErrorDiffusionArray: unknown kernel = ${kernel}`);
        }
      }
    };
    function* hilbertCurve(width, height, callback) {
      const maxBound = Math.max(width, height);
      const level = Math.floor(Math.log(maxBound) / Math.log(2) + 1);
      const tracker = new ProgressTracker(width * height, 99);
      const data = {
        width,
        height,
        level,
        callback,
        tracker,
        index: 0,
        x: 0,
        y: 0
      };
      yield* walkHilbert(data, 1);
      visit2(data, 0);
    }