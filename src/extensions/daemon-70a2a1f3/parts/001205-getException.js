function getException(error3) {
  if (error3 instanceof Error) {
    switch (error3.name) {
      case "InvalidPDFException":
        return new InvalidPDFException2(error3.message, error3);
      case "PasswordException":
        return new PasswordException2(error3.message, error3);
      case "FormatError":
        return new FormatError2(error3.message, error3);
      case "UnknownErrorException":
        return new UnknownErrorException2(error3.message, error3.details, error3);
      case "ResponseException":
        return new ResponseException2(error3.message, error3.status, error3.missing, error3);
      case "AbortException":
        return new AbortException2(error3.message, error3);
      default:
        return error3;
    }
  }
  return new Error(String(error3));
}
var InvalidPDFException2, PasswordException2, FormatError2, UnknownErrorException2, ResponseException2, AbortException2;
var init_Exception = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/Exception.js"() {
    InvalidPDFException2 = class _InvalidPDFException extends Error {
      constructor(message, cause) {
        if (cause !== void 0) {
          super(message ?? "Invalid PDF", {
            cause
          });
        } else {
          super(message ?? "Invalid PDF");
        }
        this.name = "InvalidPDFException";
        Object.setPrototypeOf(this, _InvalidPDFException.prototype);
        if (typeof Error.captureStackTrace === "function") {
          Error.captureStackTrace(this, _InvalidPDFException);
        }
      }
    };
    PasswordException2 = class _PasswordException extends Error {
      constructor(message, cause) {
        if (cause !== void 0) {
          super(message ?? "Password required or incorrect", {
            cause
          });
        } else {
          super(message ?? "Password required or incorrect");
        }
        this.name = "PasswordException";
        Object.setPrototypeOf(this, _PasswordException.prototype);
        if (typeof Error.captureStackTrace === "function") {
          Error.captureStackTrace(this, _PasswordException);
        }
      }
    };
    FormatError2 = class _FormatError extends Error {
      constructor(message, cause) {
        if (cause !== void 0) {
          super(message ?? "PDF format error", {
            cause
          });
        } else {
          super(message ?? "PDF format error");
        }
        this.name = "FormatError";
        Object.setPrototypeOf(this, _FormatError.prototype);
        if (typeof Error.captureStackTrace === "function") {
          Error.captureStackTrace(this, _FormatError);
        }
      }
    };
    UnknownErrorException2 = class _UnknownErrorException extends Error {
      constructor(message, details, cause) {
        if (cause !== void 0) {
          super(message ?? "Unknown error", {
            cause
          });
        } else {
          super(message ?? "Unknown error");
        }
        this.name = "UnknownErrorException";
        Object.setPrototypeOf(this, _UnknownErrorException.prototype);
        if (typeof Error.captureStackTrace === "function") {
          Error.captureStackTrace(this, _UnknownErrorException);
        }
        this.details = details;
      }
    };
    ResponseException2 = class _ResponseException extends Error {
      constructor(message, status, missing, cause) {
        if (cause !== void 0) {
          super(message ?? "Response error", {
            cause
          });
        } else {
          super(message ?? "Response error");
        }
        this.name = "ResponseException";
        Object.setPrototypeOf(this, _ResponseException.prototype);
        if (typeof Error.captureStackTrace === "function") {
          Error.captureStackTrace(this, _ResponseException);
        }
        this.status = status;
        this.missing = missing;
      }
    };
    AbortException2 = class _AbortException extends Error {
      constructor(message, cause) {
        if (cause !== void 0) {
          super(message ?? "Operation aborted", {
            cause
          });
        } else {
          super(message ?? "Operation aborted");
        }
        this.name = "AbortException";
        Object.setPrototypeOf(this, _AbortException.prototype);
        if (typeof Error.captureStackTrace === "function") {
          Error.captureStackTrace(this, _AbortException);
        }
      }
    };
  }
});
var Shape;
var init_Shape = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/geometry/Shape.js"() {
    Shape = class {
      static tolerance = 2;
      static applyTransform(p2, m2) {
        const xt2 = p2[0] * m2[0] + p2[1] * m2[2] + m2[4];
        const yt2 = p2[0] * m2[1] + p2[1] * m2[3] + m2[5];
        return [xt2, yt2];
      }
    };
  }
});
var Point;
var init_Point = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/geometry/Point.js"() {
    init_Shape();
    Point = class extends Shape {
      x;
      y;
      constructor(x, y) {
        super();
        this.x = x;
        this.y = y;
      }
      equal(point) {
        return point.x === this.x && point.y === this.y;
      }
      transform(matrix) {
        const p2 = Shape.applyTransform([this.x, this.y], matrix);
        this.x = p2[0];
        this.y = p2[1];
        return this;
      }
    };
  }
});
var LineDirection, Line;
var init_Line = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/geometry/Line.js"() {
    init_Point();
    init_Shape();
    (function (LineDirection2) {
      LineDirection2[LineDirection2["None"] = 0] = "None";
      LineDirection2[LineDirection2["Horizontal"] = 1] = "Horizontal";
      LineDirection2[LineDirection2["Vertical"] = 2] = "Vertical";
    })(LineDirection || (LineDirection = {}));
    Line = class _Line extends Shape {
      from;
      to;
      direction = LineDirection.None;
      length = 0;
      intersections = [];
      gaps = [];
      constructor(from2, to3) {
        super();
        this.from = from2;
        this.to = to3;
        this.init();
      }
      init() {
        let from2 = this.from;
        let to3 = this.to;
        if (Math.abs(from2.y - to3.y) < Shape.tolerance) {
          this.direction = LineDirection.Horizontal;
          to3.y = from2.y;
          if (from2.x > to3.x) {
            const temp = from2;
            from2 = to3;
            to3 = temp;
          }
          this.length = to3.x - from2.x;
        } else if (Math.abs(from2.x - to3.x) < Shape.tolerance) {
          this.direction = LineDirection.Vertical;
          to3.x = from2.x;
          if (from2.y > to3.y) {
            const temp = from2;
            from2 = to3;
            to3 = temp;
          }
          this.length = to3.y - from2.y;
        }
        this.from = from2;
        this.to = to3;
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
      containsPoint(p2) {
        if (this.direction === LineDirection.Vertical) {
          return this.from.x === p2.x && p2.y >= this.from.y && p2.y <= this.to.y;
        } else if (this.direction === LineDirection.Horizontal) {
          return this.from.y === p2.y && p2.x >= this.from.x && p2.x <= this.to.x;
        }
        return false;
      }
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
  }
});
var TableData;
var init_TableData = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/geometry/TableData.js"() {
    TableData = class {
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
            const count2 = (cell.colspan || 1) * (cell.rowspan || 1);
            allCellCount += count2;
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
            let text4 = cell.text.join("");
            text4 = text4.replace(/^[\s]+|[\s]+$/g, "");
            text4 = text4.trim();
            rowArr.push(text4);
          }
          tableArr.push(rowArr);
        }
        return tableArr;
      }
    };
  }
});
var Table;
var init_Table = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/geometry/Table.js"() {
    init_Line();
    init_Point();
    init_Shape();
    init_TableData();
    Table = class {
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
        const rowSet = new Set();
        for (const line of this.hLines) {
          rowSet.add(line.from.y);
        }
        return [...rowSet].sort((a, b2) => a - b2);
      }
      get colPivots() {
        const colSet = new Set();
        for (const line of this.vLines) {
          colSet.add(line.from.x);
        }
        return [...colSet].sort((a, b2) => a - b2);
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
            const p2 = line.intersection(vLine);
            if (p2) {
              flag = true;
            }
          }
        } else if (line.direction === LineDirection.Vertical) {
          for (const hLine of this.hLines) {
            const p2 = line.intersection(hLine);
            if (p2) {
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
      mergeHorizontalLines(lines2) {
        lines2.sort((l1, l2) => l1.from.x - l2.from.x);
        const minX = lines2[0].from.x;
        const maxX = lines2[lines2.length - 1].to.x;
        const resultLine = new Line(new Point(minX, lines2[0].from.y), new Point(maxX, lines2[0].from.y));
        for (let i = 1; i < lines2.length; i++) {
          const prevLine = lines2[i - 1];
          const currLine = lines2[i];
          if (Math.abs(prevLine.to.x - currLine.from.x) > Shape.tolerance) {
            const gapLine = new Line(new Point(prevLine.to.x, prevLine.from.y), new Point(currLine.from.x, currLine.from.y));
            resultLine.addGap(gapLine);
          }
        }
        return resultLine;
      }
      mergeVerticalLines(lines2) {
        lines2.sort((l1, l2) => l1.from.y - l2.from.y);
        const minY = lines2[0].from.y;
        const maxY = lines2[lines2.length - 1].to.y;
        const resultLine = new Line(new Point(lines2[0].from.x, minY), new Point(lines2[0].from.x, maxY));
        for (let i = 1; i < lines2.length; i++) {
          const prevLine = lines2[i - 1];
          const currLine = lines2[i];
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
          const lines2 = this.getSameHorizontal(line);
          const merged = this.mergeHorizontalLines(lines2);
          newHLines.push(merged);
        }
        this.hLines = newHLines;
        const newVLines = [];
        while (this.vLines.length > 0) {
          const line = this.vLines.shift();
          if (!line) continue;
          const lines2 = this.getSameVertical(line);
          const merged = this.mergeVerticalLines(lines2);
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
  }
});
var LineStore;
var init_LineStore = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/geometry/LineStore.js"() {
    init_Line();
    init_Point();
    init_Shape();
    init_Table();
    LineStore = class {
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
  }
});
var Rectangle;
var init_Rectangle = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/geometry/Rectangle.js"() {
    init_Line();
    init_Point();
    init_Shape();
    Rectangle = class extends Shape {
      from;
      width;
      height;
      constructor(from2, width, height) {
        super();
        this.from = from2;
        this.width = width;
        this.height = height;
      }
      get to() {
        return new Point(this.from.x + this.width, this.from.y + this.height);
      }
      getLines() {
        const to3 = this.to;
        const lines2 = [new Line(this.from, new Point(to3.x, this.from.y)), new Line(this.from, new Point(this.from.x, to3.y)), new Line(new Point(to3.x, this.from.y), to3), new Line(new Point(this.from.x, to3.y), to3)];
        return lines2.filter(l => l.valid);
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
  }
});
var init_geometry = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/geometry/index.js"() {
    init_Line();
    init_LineStore();
    init_Point();
    init_Rectangle();
    init_Shape();
    init_Table();
  }
});
var ImageResult;
var init_ImageResult = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/ImageResult.js"() {
    ImageResult = class {
      pages = [];
      total = 0;
      getPageImage(num, name17) {
        for (const pageData of this.pages) {
          if (pageData.pageNumber === num) {
            for (const img of pageData.images) {
              if (img.name === name17) {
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
  }
});
var XMP_DATE_PROPERTIES, InfoResult;
var init_InfoResult = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/InfoResult.js"() {
    init_pdf();
    XMP_DATE_PROPERTIES = ["xmp:createdate", "xmp:modifydate", "xmp:metadatadate", "xap:createdate", "xap:modifydate", "xap:metadatadate"];
    InfoResult = class {
      total;
      info;
      metadata;
      fingerprints;
      permission;
      outline;
      pages = [];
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
          const date4 = this.parseISODateString(value);
          switch (prop) {
            case XMP_DATE_PROPERTIES[0]:
              result.XmpCreateDate = date4;
              break;
            case XMP_DATE_PROPERTIES[1]:
              result.XmpModifyDate = date4;
              break;
            case XMP_DATE_PROPERTIES[2]:
              result.XmpMetadataDate = date4;
              break;
            case XMP_DATE_PROPERTIES[3]:
              result.XapCreateDate = date4;
              break;
            case XMP_DATE_PROPERTIES[4]:
              result.XapModifyDate = date4;
              break;
            case XMP_DATE_PROPERTIES[5]:
              result.XapMetadataDate = date4;
              break;
          }
        }
        return result;
      }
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
  }
});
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
var init_ParseParameters = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/ParseParameters.js"() {}
});
var PathGeometry, DrawOPS2;
var init_PathGeometry = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/PathGeometry.js"() {
    (function (PathGeometry2) {
      PathGeometry2[PathGeometry2["undefined"] = 0] = "undefined";
      PathGeometry2[PathGeometry2["hline"] = 1] = "hline";
      PathGeometry2[PathGeometry2["vline"] = 2] = "vline";
      PathGeometry2[PathGeometry2["rectangle"] = 3] = "rectangle";
    })(PathGeometry || (PathGeometry = {}));
    (function (DrawOPS3) {
      DrawOPS3[DrawOPS3["moveTo"] = 0] = "moveTo";
      DrawOPS3[DrawOPS3["lineTo"] = 1] = "lineTo";
      DrawOPS3[DrawOPS3["curveTo"] = 2] = "curveTo";
      DrawOPS3[DrawOPS3["closePath"] = 3] = "closePath";
      DrawOPS3[DrawOPS3["rectangle"] = 4] = "rectangle";
    })(DrawOPS2 || (DrawOPS2 = {}));
  }
});
var ScreenshotResult;
var init_ScreenshotResult = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/ScreenshotResult.js"() {
    ScreenshotResult = class {
      pages = [];
      total = 0;
      constructor(total) {
        this.total = total;
      }
    };
  }
});
var TableResult;
var init_TableResult = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/TableResult.js"() {
    TableResult = class {
      pages = [];
      mergedTables = [];
      total = 0;
      constructor(total) {
        this.total = total;
      }
    };
  }
});
var TextResult;
var init_TextResult = __esm({
  "../../node_modules/.pnpm/pdf-parse@2.4.5/node_modules/pdf-parse/dist/pdf-parse/esm/TextResult.js"() {
    TextResult = class {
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
  }
});
var PDFParse;