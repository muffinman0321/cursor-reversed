var Line = class _Line extends Shape {
  from;
  to;
  direction = LineDirection.None;
  length = 0;
  intersections = [];
  gaps = [];
  constructor(from, to) {
    super();
    this.from = from;
    this.to = to;
    this.init();
  }
  init() {
    let from = this.from;
    let to = this.to;
    if (Math.abs(from.y - to.y) < Shape.tolerance) {
      this.direction = LineDirection.Horizontal;
      to.y = from.y;
      if (from.x > to.x) {
        const temp = from;
        from = to;
        to = temp;
      }
      this.length = to.x - from.x;
    } else if (Math.abs(from.x - to.x) < Shape.tolerance) {
      this.direction = LineDirection.Vertical;
      to.x = from.x;
      if (from.y > to.y) {
        const temp = from;
        from = to;
        to = temp;
      }
      this.length = to.y - from.y;
    }
    this.from = from;
    this.to = to;
  }
  _valid = void 0;
  get valid() {
    if (this._valid === void 0) {
      this._valid = this.direction !== LineDirection.None && this.length > Shape.tolerance;
    }
    return this._valid;
  }
  get normalized() {
    if (this.direction === LineDirection.Horizontal) {
      return new _Line(new Point(this.from.x - Shape.tolerance, this.from.y), new Point(this.to.x + Shape.tolerance, this.from.y));
    } else if (this.direction === LineDirection.Vertical) {
      return new _Line(new Point(this.from.x, this.from.y - Shape.tolerance), new Point(this.from.x, this.to.y + Shape.tolerance));
    }
    return this;
  }
  addGap(line) {
    this.gaps.push(line);
  }
  containsPoint(p) {
    if (this.direction === LineDirection.Vertical) {
      return this.from.x === p.x && p.y >= this.from.y && p.y <= this.to.y;
    } else if (this.direction === LineDirection.Horizontal) {
      return this.from.y === p.y && p.x >= this.from.x && p.x <= this.to.x;
    }
    return false;
  }
  // // todo implement
  // public containsLine(l:Line):boolean{
  //     if(this.direction === LineDirection.Vertical && l.direction === LineDirection.Vertical){
  //         return this.from.x === l.from.x
  //     }
  //     else if(this.direction === LineDirection.Horizontal && l.direction === LineDirection.Horizontal){
  //         return this.from.y === l.from.y
  //     }
  //     return false
  // }
  addIntersectionPoint(point) {
    for (const intPoint of this.intersections) {
      if (intPoint.equal(point)) return;
    }
    this.intersections.push(point);
  }
  intersection(line) {
    let result;
    if (!this.valid || !line.valid) {
      return result;
    }
    const thisNormalized = this.normalized;
    const lineNormalized = line.normalized;
    if (this.direction === LineDirection.Horizontal && line.direction === LineDirection.Vertical) {
      const x = lineNormalized.from.x;
      const y = thisNormalized.from.y;
      const isOk = x > thisNormalized.from.x && x < thisNormalized.to.x && y > lineNormalized.from.y && y < lineNormalized.to.y;
      if (isOk) {
        const intPoint = new Point(x, y);
        this.addIntersectionPoint(intPoint);
        line.addIntersectionPoint(intPoint);
        result = intPoint;
      }
    } else if (this.direction === LineDirection.Vertical && line.direction === LineDirection.Horizontal) {
      const x = thisNormalized.from.x;
      const y = lineNormalized.from.y;
      const isOk = x > lineNormalized.from.x && x < lineNormalized.to.x && y > thisNormalized.from.y && y < thisNormalized.to.y;
      if (isOk) {
        const intPoint = new Point(x, y);
        this.addIntersectionPoint(intPoint);
        line.addIntersectionPoint(intPoint);
        result = intPoint;
      }
    }
    return result;
  }
  transform(matrix) {
    const p1 = this.from.transform(matrix);
    const p2 = this.to.transform(matrix);
    const x = Math.min(p1.x, p2.x);
    const y = Math.min(p1.y, p2.y);
    const width = Math.abs(p1.x - p2.x);
    const height = Math.abs(p1.y - p2.y);
    this.from = new Point(x, y);
    this.to = new Point(x + width, y + height);
    this.init();
    return this;
  }
};

// ../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/geometry/TableData.js
var TableData = class {
  minXY;
  maxXY;
  rows;
  rowPivots;
  colPivots;
  constructor(minXY, maxXY, rowPivots, colPivots) {
    this.minXY = minXY;
    this.maxXY = maxXY;
    this.rows = [];
    this.rowPivots = rowPivots;
    this.colPivots = colPivots;
  }
  findCell(x, y) {
    if (x >= this.minXY.x && y >= this.minXY.y && x <= this.maxXY.x && y <= this.maxXY.y) {
      for (const row of this.rows) {
        for (const cell of row) {
          if (cell.minXY.x <= x && cell.minXY.y <= y && cell.maxXY.x >= x && cell.maxXY.y >= y) {
            return cell;
          }
        }
      }
    }
    return void 0;
  }
  get cellCount() {
    return this.rows.reduce((acc, row) => acc + row.length, 0);
  }
  get rowCount() {
    return this.rows.length;
  }
  check() {
    const virtualCellCount = (this.colPivots.length - 1) * (this.rowPivots.length - 1);
    let allCellCount = 0;
    for (const row of this.rows) {
      for (const cell of row) {
        const count = (cell.colspan || 1) * (cell.rowspan || 1);
        allCellCount += count;
      }
    }
    if (virtualCellCount !== allCellCount) {
      return false;
    }
    return true;
  }
  toArray() {
    const tableArr = [];
    for (const row of this.rows) {
      const rowArr = [];
      for (const cell of row) {
        let text = cell.text.join("");
        text = text.replace(/^[\s]+|[\s]+$/g, "");
        text = text.trim();
        rowArr.push(text);
      }
      tableArr.push(rowArr);
    }
    return tableArr;
  }
};

// ../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/geometry/Table.js
var Table = class {
  hLines = [];
  vLines = [];
  constructor(line) {
    if (line.direction === LineDirection.Horizontal) {
      this.hLines.push(line);
    } else if (line.direction === LineDirection.Vertical) {
      this.vLines.push(line);
    }
  }
  get isValid() {
    return this.hLines.length + this.vLines.length > 4;
  }
  get rowPivots() {
    const rowSet = /* @__PURE__ */new Set();
    for (const line of this.hLines) {
      rowSet.add(line.from.y);
    }
    return [...rowSet].sort((a, b) => a - b);
  }
  get colPivots() {
    const colSet = /* @__PURE__ */new Set();
    for (const line of this.vLines) {
      colSet.add(line.from.x);
    }
    return [...colSet].sort((a, b) => a - b);
  }
  add(line) {
    const hasIntersection = this.intersection(line);
    if (hasIntersection) {
      if (line.direction === LineDirection.Horizontal) {
        this.hLines.push(line);
        return true;
      } else if (line.direction === LineDirection.Vertical) {
        this.vLines.push(line);
        return true;
      }
    }
    return false;
  }
  intersection(line) {
    let flag = false;
    if (!line.valid) return flag;
    if (line.direction === LineDirection.Horizontal) {
      for (const vLine of this.vLines) {
        const p = line.intersection(vLine);
        if (p) {
          flag = true;
        }
      }
    } else if (line.direction === LineDirection.Vertical) {
      for (const hLine of this.hLines) {
        const p = line.intersection(hLine);
        if (p) {
          flag = true;
        }
      }
    }
    return flag;
  }
  getSameHorizontal(line) {
    const same = [line];
    const other = [];
    while (this.hLines.length > 0) {
      const hLine = this.hLines.shift();
      if (!hLine) continue;
      if (hLine.from.y === line.from.y) {
        same.push(hLine);
      } else {
        other.push(hLine);
      }
    }
    this.hLines = other;
    return same;
  }
  getSameVertical(line) {
    const same = [line];
    const other = [];
    while (this.vLines.length > 0) {
      const vLine = this.vLines.shift();
      if (!vLine) continue;
      if (vLine.from.x === line.from.x) {
        same.push(vLine);
      } else {
        other.push(vLine);
      }
    }
    this.vLines = other;
    return same;
  }
  mergeHorizontalLines(lines) {
    lines.sort((l1, l2) => l1.from.x - l2.from.x);
    const minX = lines[0].from.x;
    const maxX = lines[lines.length - 1].to.x;
    const resultLine = new Line(new Point(minX, lines[0].from.y), new Point(maxX, lines[0].from.y));
    for (let i = 1; i < lines.length; i++) {
      const prevLine = lines[i - 1];
      const currLine = lines[i];
      if (Math.abs(prevLine.to.x - currLine.from.x) > Shape.tolerance) {
        const gapLine = new Line(new Point(prevLine.to.x, prevLine.from.y), new Point(currLine.from.x, currLine.from.y));
        resultLine.addGap(gapLine);
      }
    }
    return resultLine;
  }
  mergeVerticalLines(lines) {
    lines.sort((l1, l2) => l1.from.y - l2.from.y);
    const minY = lines[0].from.y;
    const maxY = lines[lines.length - 1].to.y;
    const resultLine = new Line(new Point(lines[0].from.x, minY), new Point(lines[0].from.x, maxY));
    for (let i = 1; i < lines.length; i++) {
      const prevLine = lines[i - 1];
      const currLine = lines[i];
      if (Math.abs(prevLine.to.y - currLine.from.y) > Shape.tolerance) {
        const gapLine = new Line(new Point(prevLine.to.x, prevLine.to.y), new Point(prevLine.to.x, currLine.from.y));
        resultLine.addGap(gapLine);
      }
    }
    return resultLine;
  }
  normalize() {
    this.hLines = this.hLines.filter(l => l.intersections.length > 1);
    this.vLines = this.vLines.filter(l => l.intersections.length > 1);
    this.hLines.sort((l1, l2) => l1.from.y - l2.from.y);
    this.vLines.sort((l1, l2) => l1.from.x - l2.from.x);
    const newHLines = [];
    while (this.hLines.length > 0) {
      const line = this.hLines.shift();
      if (!line) continue;
      const lines = this.getSameHorizontal(line);
      const merged = this.mergeHorizontalLines(lines);
      newHLines.push(merged);
    }
    this.hLines = newHLines;
    const newVLines = [];
    while (this.vLines.length > 0) {
      const line = this.vLines.shift();
      if (!line) continue;
      const lines = this.getSameVertical(line);
      const merged = this.mergeVerticalLines(lines);
      newVLines.push(merged);
    }
    this.vLines = newVLines;
  }
  verticalExists(line, y1, y2) {
    if (line.direction !== LineDirection.Vertical) {
      throw new Error("Line is not vertical");
    }
    if (y1 >= y2) {
      throw new Error("y1 must be less than y2");
    }
    if (line.from.y <= y1 && line.to.y >= y2) {
      for (const gap of line.gaps) {
        if (gap.from.y <= y1 && gap.to.y >= y2) {
          return false;
        }
      }
      return true;
    }
    return false;
  }
  horizontalExists(line, x1, x2) {
    if (line.direction !== LineDirection.Horizontal) {
      throw new Error("Line is not horizontal");
    }
    if (x1 >= x2) {
      throw new Error("x1 must be less than x2");
    }
    if (line.from.x <= x1 && line.to.x >= x2) {
      for (const gap of line.gaps) {
        if (gap.from.x <= x1 && gap.to.x >= x2) {
          return false;
        }
      }
      return true;
    }
    return false;
  }
  findBottomLineIndex(h2Index, xMiddle) {
    for (let i = h2Index; i < this.hLines.length; i++) {
      const hLine = this.hLines[i];
      if (hLine.from.x <= xMiddle && hLine.to.x >= xMiddle) {
        return i;
      }
    }
    return -1;
  }
  findVerticalLineIndexs(topHLine, yMiddle) {
    const result = [];
    for (let i = 0; i < this.vLines.length; i++) {
      const vLine = this.vLines[i];
      if (vLine.from.y <= yMiddle && vLine.to.y >= yMiddle && topHLine.intersection(vLine)) {
        result.push(i);
      }
    }
    return result;
  }
  getRow(h1Index, h2Index, yMiddle) {
    const tableRow = [];
    const topHLine = this.hLines[h1Index];
    const vLineIndexes = this.findVerticalLineIndexs(topHLine, yMiddle);
    for (let i = 1; i < vLineIndexes.length; i++) {
      const leftVLine = this.vLines[vLineIndexes[i - 1]];
      const rightVLine = this.vLines[vLineIndexes[i]];
      const xMiddle = (leftVLine.from.x + rightVLine.from.x) / 2;
      const bottomHLineIndex = this.findBottomLineIndex(h2Index, xMiddle);
      const bottomHLine = this.hLines[bottomHLineIndex];
      const tableCell = {
        minXY: new Point(leftVLine.from.x, topHLine.from.y),
        maxXY: new Point(rightVLine.from.x, bottomHLine.from.y),
        width: rightVLine.from.x - leftVLine.from.x,
        height: bottomHLine.from.y - topHLine.from.y,
        text: []
      };
      const colSpan = vLineIndexes[i] - vLineIndexes[i - 1];
      const rowSpan = bottomHLineIndex - h1Index;
      if (colSpan > 1) {
        tableCell.colspan = colSpan;
      }
      if (rowSpan > 1) {
        tableCell.rowspan = rowSpan;
      }
      tableRow.push(tableCell);
    }
    return tableRow;
  }
  toData() {
    const rowPivots = this.rowPivots;
    const colPivots = this.colPivots;
    const minXY = new Point(colPivots[0], rowPivots[0]);
    const maxXY = new Point(colPivots[colPivots.length - 1], rowPivots[rowPivots.length - 1]);
    const result = new TableData(minXY, maxXY, rowPivots, colPivots);
    for (let h1 = 1; h1 < this.hLines.length; h1++) {
      const prevHLine = this.hLines[h1 - 1];
      const currHLine = this.hLines[h1];
      const YMiddle = (prevHLine.from.y + currHLine.from.y) / 2;
      const rowData = this.getRow(h1 - 1, h1, YMiddle);
      result.rows.push(rowData);
    }
    return result;
  }
};

// ../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/geometry/LineStore.js
var LineStore = class {
  hLines = [];
  vLines = [];
  add(line) {
    if (line.valid) {
      if (line.direction === LineDirection.Horizontal) {
        this.hLines.push(line);
      } else if (line.direction === LineDirection.Vertical) {
        this.vLines.push(line);
      }
    }
  }
  addRectangle(rect) {
    for (const line of rect.getLines()) {
      this.add(line);
    }
  }
  getTableData() {
    const result = [];
    const tables = this.getTables();
    for (const table of tables) {
      const data = table.toData();
      if (data) {
        result.push(data);
      }
    }
    return result;
  }
  getTables() {
    const result = [];
    while (this.hLines.length !== 0) {
      const hLine = this.hLines.shift();
      if (!hLine) continue;
      const filled = this.tryFill(result, hLine);
      if (filled) continue;
      const table = new Table(hLine);
      this.fillTable(table);
      result.push(table);
    }
    while (this.vLines.length !== 0) {
      const vLine = this.vLines.shift();
      if (!vLine) continue;
      const filled = this.tryFill(result, vLine);
      if (filled) continue;
      const table = new Table(vLine);
      this.fillTable(table);
      result.push(table);
    }
    const validTables = result.filter(t => t.isValid);
    for (const table of validTables) {
      table.normalize();
    }
    return validTables;
  }
  normalize() {
    this.normalizeHorizontal();
    this.normalizeVertical();
  }
  normalizeHorizontal() {
    this.hLines.sort((l1, l2) => l1.from.y - l2.from.y);
    const newLines = [];
    let sameY = [];
    for (const line of this.hLines) {
      if (sameY.length === 0) {
        sameY.push(line);
      } else if (Math.abs(sameY[0]?.from.y - line.from.y) < Shape.tolerance) {
        sameY.push(line);
      } else {
        const merged = this.margeHorizontalLines(sameY);
        newLines.push(...merged);
        sameY = [line];
      }
    }
    if (sameY.length > 0) {
      const merged = this.margeHorizontalLines(sameY);
      newLines.push(...merged);
    }
    this.hLines = newLines;
  }
  normalizeVertical() {
    this.vLines.sort((l1, l2) => l1.from.x - l2.from.x);
    const newLines = [];
    let sameX = [];
    for (const line of this.vLines) {
      if (sameX.length === 0) {
        sameX.push(line);
      } else if (Math.abs(sameX[0]?.from.x - line.from.x) < Shape.tolerance) {
        sameX.push(line);
      } else {
        const merged = this.margeVerticalLines(sameX);
        newLines.push(...merged);
        sameX = [line];
      }
    }
    if (sameX.length > 0) {
      const merged = this.margeVerticalLines(sameX);
      newLines.push(...merged);
    }
    this.vLines = newLines;
  }
  fillTable(table) {
    const newVLines = [];
    const newHLines = [];
    for (const vLine of this.vLines) {
      if (!table.add(vLine)) {
        newVLines.push(vLine);
      }
    }
    for (const hLine of this.hLines) {
      if (!table.add(hLine)) {
        newHLines.push(hLine);
      }
    }
    this.hLines = newHLines;
    this.vLines = newVLines;
  }
  tryFill(tables, line) {
    for (const table of tables) {
      if (table.add(line)) {
        this.fillTable(table);
        return true;
      }
    }
    return false;
  }
  margeHorizontalLines(sameYLines) {
    const result = [];
    sameYLines.sort((l1, l2) => l1.from.x - l2.from.x);
    const sameY = sameYLines[0]?.from.y;
    if (sameY === void 0) return result;
    let minX = Number.MAX_SAFE_INTEGER;
    let maxX = Number.MIN_SAFE_INTEGER;
    for (const line of sameYLines) {
      if (line.from.x - maxX < Shape.tolerance) {
        if (line.from.x < minX) {
          minX = line.from.x;
        }
        if (line.to.x > maxX) {
          maxX = line.to.x;
        }
      } else {
        if (maxX > minX) {
          result.push(new Line(new Point(minX, sameY), new Point(maxX, sameY)));
        }
        minX = line.from.x;
        maxX = line.to.x;
      }
    }
    const last = result[result.length - 1];
    if (last) {
      if (last.from.x !== minX && last.to.x !== maxX) {
        result.push(new Line(new Point(minX, sameY), new Point(maxX, sameY)));
      }
    } else {
      result.push(new Line(new Point(minX, sameY), new Point(maxX, sameY)));
    }
    return result;
  }
  margeVerticalLines(sameXLines) {
    const result = [];
    sameXLines.sort((l1, l2) => l1.from.y - l2.from.y);
    const sameX = sameXLines[0]?.from.x;
    if (sameX === void 0) return result;
    let minY = Number.MAX_SAFE_INTEGER;
    let maxY = Number.MIN_SAFE_INTEGER;
    for (const line of sameXLines) {
      if (line.from.y - maxY < Shape.tolerance) {
        if (line.from.y < minY) {
          minY = line.from.y;
        }
        if (line.to.y > maxY) {
          maxY = line.to.y;
        }
      } else {
        if (maxY > minY) {
          result.push(new Line(new Point(sameX, minY), new Point(sameX, maxY)));
        }
        minY = line.from.y;
        maxY = line.to.y;
      }
    }
    const last = result[result.length - 1];
    if (last) {
      if (last.from.y !== minY && last.to.y !== maxY) {
        result.push(new Line(new Point(sameX, minY), new Point(sameX, maxY)));
      }
    } else {
      result.push(new Line(new Point(sameX, minY), new Point(sameX, maxY)));
    }
    return result;
  }
};

// ../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/geometry/Rectangle.js
var Rectangle = class extends Shape {
  from;
  width;
  height;
  constructor(from, width, height) {
    super();
    this.from = from;
    this.width = width;
    this.height = height;
  }
  get to() {
    return new Point(this.from.x + this.width, this.from.y + this.height);
  }
  getLines() {
    const to = this.to;
    const lines = [new Line(this.from, new Point(to.x, this.from.y)), new Line(this.from, new Point(this.from.x, to.y)), new Line(new Point(to.x, this.from.y), to), new Line(new Point(this.from.x, to.y), to)];
    return lines.filter(l => l.valid);
  }
  transform(matrix) {
    const p1 = Shape.applyTransform([this.from.x, this.from.y], matrix);
    const p2 = Shape.applyTransform([this.from.x + this.width, this.from.y + this.height], matrix);
    const x = Math.min(p1[0], p2[0]);
    const y = Math.min(p1[1], p2[1]);
    const width = Math.abs(p1[0] - p2[0]);
    const height = Math.abs(p1[1] - p2[1]);
    this.from = new Point(x, y);
    this.width = width;
    this.height = height;
    return this;
  }
};

// ../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/ImageResult.js
var ImageResult = class {
  pages = [];
  total = 0;
  getPageImage(num, name) {
    for (const pageData of this.pages) {
      if (pageData.pageNumber === num) {
        for (const img of pageData.images) {
          if (img.name === name) {
            return img;
          }
        }
      }
    }
    return null;
  }
  constructor(total) {
    this.total = total;
  }
};

// ../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/InfoResult.js
var XMP_DATE_PROPERTIES = ["xmp:createdate", "xmp:modifydate", "xmp:metadatadate", "xap:createdate", "xap:modifydate", "xap:metadatadate"];
var InfoResult = class {
  // Total number of pages in the PDF document (count of physical pages).
  total;
  /**
   * The PDF 'Info' dictionary. Typical fields include title, author, subject,
   * Creator, Producer and Creation/Modification dates. The exact structure is
   * determined by the PDF and as returned by PDF.js.
   */
  // biome-ignore lint/suspicious/noExplicitAny: <unsupported underline type>
  info;
  // Low-level document metadata object (XMP). Use this to access extended
  // properties that are not present in the Info dictionary.
  metadata;
  /**
   * An array of document fingerprint strings provided by PDF.js. Useful
   * for caching, de-duplication or identifying a document across runs.
   */
  fingerprints;
  /**
   * Permission flags for the document as returned by PDF.js (or null).
   * These flags indicate capabilities such as printing, copying and
   * other restrictions imposed by the PDF security settings.
   */
  permission;
  /**
   * Optional document outline (bookmarks). When present this is the
   * hierarchical navigation structure which viewers use for quick access.
   */
  outline;
  // Results with per-page hyperlink extraction. Empty array by default.
  pages = [];
  /**
   * Collects dates from different sources (Info dictionary and XMP/XAP metadata)
   * and returns them as a DateNode where available. This helps callers compare
   * and choose the most relevant timestamp (for example a creation date vs XMP date).
   */
  getDateNode() {
    const result = {};
    const CreationDate = this.info?.CreationDate;
    if (CreationDate) {
      result.CreationDate = PDFDateString.toDateObject(CreationDate);
    }
    const ModDate = this.info?.ModDate;
    if (ModDate) {
      result.ModDate = PDFDateString.toDateObject(ModDate);
    }
    if (!this.metadata) {
      return result;
    }
    for (const prop of XMP_DATE_PROPERTIES) {
      const value = this.metadata?.get(prop);
      const date = this.parseISODateString(value);
      switch (prop) {
        case XMP_DATE_PROPERTIES[0]:
          result.XmpCreateDate = date;
          break;
        case XMP_DATE_PROPERTIES[1]:
          result.XmpModifyDate = date;
          break;
        case XMP_DATE_PROPERTIES[2]:
          result.XmpMetadataDate = date;
          break;
        case XMP_DATE_PROPERTIES[3]:
          result.XapCreateDate = date;
          break;
        case XMP_DATE_PROPERTIES[4]:
          result.XapModifyDate = date;
          break;
        case XMP_DATE_PROPERTIES[5]:
          result.XapMetadataDate = date;
          break;
      }
    }
    return result;
  }
  /**
   * Try to parse an ISO-8601 date string from XMP/XAP metadata. If the
   * value is falsy or cannot be parsed, undefined is returned to indicate
   * absence or unparsable input.
   */
  parseISODateString(isoDateString) {
    if (!isoDateString) return void 0;
    const parsedDate = Date.parse(isoDateString);
    if (!Number.isNaN(parsedDate)) {
      return new Date(parsedDate);
    }
    return void 0;
  }
  constructor(total) {
    this.total = total;
  }
};

// ../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/ParseParameters.js
function setDefaultParseParameters(params) {
  params.lineThreshold = params?.lineThreshold ?? 4.6;
  params.cellThreshold = params?.cellThreshold ?? 7;
  params.cellSeparator = params?.cellSeparator ?? "	";
  params.lineEnforce = params?.lineEnforce ?? true;
  params.pageJoiner = params?.pageJoiner ?? "\n-- page_number of total_number --";
  params.imageThreshold = params?.imageThreshold ?? 80;
  params.imageDataUrl = params?.imageDataUrl ?? true;
  params.imageBuffer = params?.imageBuffer ?? true;
  params.scale = params?.scale ?? 1;
  return params;
}

// ../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/PathGeometry.js
var PathGeometry;
(function (PathGeometry2) {
  PathGeometry2[PathGeometry2["undefined"] = 0] = "undefined";
  PathGeometry2[PathGeometry2["hline"] = 1] = "hline";
  PathGeometry2[PathGeometry2["vline"] = 2] = "vline";
  PathGeometry2[PathGeometry2["rectangle"] = 3] = "rectangle";
})(PathGeometry || (PathGeometry = {}));
var DrawOPS2;
(function (DrawOPS3) {
  DrawOPS3[DrawOPS3["moveTo"] = 0] = "moveTo";
  DrawOPS3[DrawOPS3["lineTo"] = 1] = "lineTo";
  DrawOPS3[DrawOPS3["curveTo"] = 2] = "curveTo";
  DrawOPS3[DrawOPS3["closePath"] = 3] = "closePath";
  DrawOPS3[DrawOPS3["rectangle"] = 4] = "rectangle";
})(DrawOPS2 || (DrawOPS2 = {}));

// ../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/ScreenshotResult.js
var ScreenshotResult = class {
  pages = [];
  total = 0;
  constructor(total) {
    this.total = total;
  }
};

// ../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/TableResult.js
var TableResult = class {
  pages = [];
  mergedTables = [];
  total = 0;
  constructor(total) {
    this.total = total;
  }
};

// ../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/TextResult.js
var TextResult = class {
  pages = [];
  text = "";
  total = 0;
  getPageText(num) {
    for (const pageData of this.pages) {
      if (pageData.num === num) return pageData.text;
    }
    return "";
  }
  constructor(total) {
    this.total = total;
  }
};