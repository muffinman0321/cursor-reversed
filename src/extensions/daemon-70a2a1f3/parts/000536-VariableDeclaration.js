var init_png_downscale = __esm({
  "../utils/dist/png-downscale.js"() {
    "use strict";

    import_node_stream2 = require("node:stream");
    import_node_zlib = require("node:zlib");
    PNG_SIGNATURE_BYTES = 8;
    CHANNELS_BY_COLOR_TYPE = {
      0: 1,
      2: 3,
      4: 2,
      6: 4
    };
    decodePngDownscaled = async ({
      data,
      width,
      height
    }) => {
      const png2 = readPngLayout(data);
      if (png2 === void 0 || width > png2.width || height > png2.height) {
        return void 0;
      }
      const stride = png2.width * png2.channels;
      const columnOf = new Uint32Array(png2.width);
      for (let x = 0; x < png2.width; x++) {
        columnOf[x] = Math.floor(x * width / png2.width);
      }
      const sums = new Float64Array(width * 4);
      const counts = new Uint32Array(width);
      const out = Buffer.alloc(width * height * 4);
      let previous = new Uint8Array(stride);
      let current = new Uint8Array(stride);
      let filter3 = -1;
      let filled = 0;
      let y = 0;
      const pixels = import_node_stream2.Readable.from(png2.idat).pipe((0, import_node_zlib.createInflate)());
      for await (const chunk of pixels) {
        let at2 = 0;
        while (at2 < chunk.length && y < png2.height) {
          if (filter3 < 0) {
            filter3 = chunk[at2++];
            continue;
          }
          const take = Math.min(stride - filled, chunk.length - at2);
          current.set(chunk.subarray(at2, at2 + take), filled);
          filled += take;
          at2 += take;
          if (filled < stride) {
            continue;
          }
          unfilterRow({
            filter: filter3,
            row: current,
            previous,
            bytesPerPixel: png2.channels
          });
          addRow({
            row: current,
            channels: png2.channels,
            columnOf,
            sums,
            counts
          });
          const outY = Math.floor(y * height / png2.height);
          y++;
          if (y === png2.height || Math.floor(y * height / png2.height) !== outY) {
            flushRow({
              out,
              outY,
              width,
              sums,
              counts
            });
          }
          [previous, current] = [current, previous];
          filter3 = -1;
          filled = 0;
        }
        if (y === png2.height) {
          break;
        }
      }
      return y === png2.height ? {
        data: out,
        width,
        height
      } : void 0;
    };
    readPngLayout = data => {
      let layout;
      const idat = [];
      let at2 = PNG_SIGNATURE_BYTES;
      while (at2 + 12 <= data.length) {
        const length = data.readUInt32BE(at2);
        const type2 = data.toString("ascii", at2 + 4, at2 + 8);
        const body = data.subarray(at2 + 8, at2 + 8 + length);
        if (body.length !== length) {
          return void 0;
        }
        if (type2 === "IHDR") {
          const channels = CHANNELS_BY_COLOR_TYPE[body[9]];
          if (layout !== void 0 || length !== 13 || body[8] !== 8 || body[12] !== 0 || channels === void 0) {
            return void 0;
          }
          layout = {
            width: body.readUInt32BE(0),
            height: body.readUInt32BE(4),
            channels
          };
        } else if (type2 === "IDAT") {
          idat.push(body);
        } else if (type2 === "tRNS") {
          return void 0;
        } else if (type2 === "IEND") {
          break;
        }
        at2 += length + 12;
      }
      return layout === void 0 || idat.length === 0 ? void 0 : {
        ...layout,
        idat
      };
    };
    unfilterRow = ({
      filter: filter3,
      row,
      previous,
      bytesPerPixel
    }) => {
      if (filter3 === 0) {
        return;
      }
      for (let i = 0; i < row.length; i++) {
        const left = i >= bytesPerPixel ? row[i - bytesPerPixel] : 0;
        const up = previous[i];
        switch (filter3) {
          case 1:
            row[i] += left;
            break;
          case 2:
            row[i] += up;
            break;
          case 3:
            row[i] += left + up >> 1;
            break;
          case 4:
            {
              const upLeft = i >= bytesPerPixel ? previous[i - bytesPerPixel] : 0;
              const p2 = left + up - upLeft;
              const pa = Math.abs(p2 - left);
              const pb = Math.abs(p2 - up);
              const pc = Math.abs(p2 - upLeft);
              row[i] += pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft;
              break;
            }
          default:
            throw new Error(`unknown PNG filter type ${filter3}`);
        }
      }
    };
    addRow = ({
      row,
      channels,
      columnOf,
      sums,
      counts
    }) => {
      const gray = channels < 3;
      for (let x = 0, i = 0; x < columnOf.length; x++, i += channels) {
        const r = row[i];
        const g2 = gray ? r : row[i + 1];
        const b2 = gray ? r : row[i + 2];
        const a = channels === 2 ? row[i + 1] : channels === 4 ? row[i + 3] : 255;
        const o = columnOf[x] * 4;
        sums[o] += r * a;
        sums[o + 1] += g2 * a;
        sums[o + 2] += b2 * a;
        sums[o + 3] += a;
        counts[columnOf[x]]++;
      }
    };
    flushRow = ({
      out,
      outY,
      width,
      sums,
      counts
    }) => {
      for (let x = 0; x < width; x++) {
        const o = x * 4;
        const alpha = sums[o + 3];
        const p2 = (outY * width + x) * 4;
        if (alpha > 0) {
          out[p2] = Math.round(sums[o] / alpha);
          out[p2 + 1] = Math.round(sums[o + 1] / alpha);
          out[p2 + 2] = Math.round(sums[o + 2] / alpha);
          out[p2 + 3] = Math.round(alpha / counts[x]);
        }
      }
      sums.fill(0);
      counts.fill(0);
    };
  }
});
var import_node_stream3, import_node_zlib2, PNG_SIGNATURE_BYTES2, CHANNELS_BY_COLOR_TYPE2, BIT_DEPTHS, ADAM7_PASSES, throwIfPngPixelDataShort, readPngLayout2, expectedPixelDataBytes;
var init_png_pixel_data = __esm({
  "../utils/dist/png-pixel-data.js"() {
    "use strict";

    import_node_stream3 = require("node:stream");
    import_node_zlib2 = require("node:zlib");
    PNG_SIGNATURE_BYTES2 = 8;
    CHANNELS_BY_COLOR_TYPE2 = {
      0: 1,
      2: 3,
      3: 1,
      4: 2,
      6: 4
    };
    BIT_DEPTHS = [1, 2, 4, 8, 16];
    ADAM7_PASSES = [[0, 0, 8, 8], [4, 0, 8, 8], [0, 4, 4, 8], [2, 0, 4, 4], [0, 2, 2, 4], [1, 0, 2, 2], [0, 1, 1, 2]];
    throwIfPngPixelDataShort = async data => {
      const png2 = readPngLayout2(data);
      if (png2 === void 0) {
        return;
      }
      const expected = expectedPixelDataBytes(png2);
      let inflated = 0;
      const stream3 = import_node_stream3.Readable.from(png2.idat).pipe((0, import_node_zlib2.createInflate)());
      for await (const chunk of stream3) {
        inflated += chunk.length;
        if (inflated >= expected) {
          stream3.destroy();
          return;
        }
      }
      throw new Error(`PNG pixel data ends after ${inflated} of ${expected} bytes`);
    };
    readPngLayout2 = data => {
      let header;
      const idat = [];
      let at2 = PNG_SIGNATURE_BYTES2;
      while (at2 + 12 <= data.length) {
        const length = data.readUInt32BE(at2);
        const type2 = data.toString("ascii", at2 + 4, at2 + 8);
        const body = data.subarray(at2 + 8, at2 + 8 + length);
        if (type2 === "IHDR" && header === void 0 && body.length === 13) {
          const channels = CHANNELS_BY_COLOR_TYPE2[body[9]];
          if (channels === void 0 || !BIT_DEPTHS.includes(body[8]) || body[12] > 1) {
            return void 0;
          }
          header = {
            width: body.readUInt32BE(0),
            height: body.readUInt32BE(4),
            bitsPerPixel: channels * body[8],
            interlaced: body[12] === 1
          };
        } else if (type2 === "IDAT") {
          idat.push(body);
        } else if (type2 === "IEND") {
          break;
        }
        at2 += length + 12;
      }
      return header === void 0 || idat.length === 0 ? void 0 : {
        ...header,
        idat
      };
    };
    expectedPixelDataBytes = ({
      width,
      height,
      bitsPerPixel,
      interlaced
    }) => {
      const bytes = (w2, h) => w2 <= 0 || h <= 0 ? 0 : h * (1 + Math.ceil(w2 * bitsPerPixel / 8));
      if (!interlaced) {
        return bytes(width, height);
      }
      return ADAM7_PASSES.reduce((sum, [x, y, dx, dy]) => sum + bytes(Math.ceil((width - x) / dx), Math.ceil((height - y) / dy)), 0);
    };
  }
});
function targetFitImageSize(width, height, maxDimension = MAX_IMAGE_DIMENSION) {
  if (width < 1 || height < 1) {
    return {
      width,
      height,
      needsResize: false
    };
  }
  const long = Math.max(width, height);
  if (long <= maxDimension) {
    return {
      width,
      height,
      needsResize: false
    };
  }
  const short = Math.min(width, height);
  if (short < MIN_IMAGE_DIMENSION) {
    return {
      width,
      height,
      needsResize: false
    };
  }
  let scale = maxDimension / long;
  let newWidth = Math.max(1, Math.round(width * scale));
  let newHeight = Math.max(1, Math.round(height * scale));
  if (newWidth < MIN_IMAGE_DIMENSION || newHeight < MIN_IMAGE_DIMENSION) {
    scale = MIN_IMAGE_DIMENSION / short;
    newWidth = Math.max(MIN_IMAGE_DIMENSION, Math.round(width * scale));
    newHeight = Math.max(MIN_IMAGE_DIMENSION, Math.round(height * scale));
  }
  return {
    width: newWidth,
    height: newHeight,
    needsResize: newWidth !== width || newHeight !== height
  };
}
var MAX_IMAGE_DIMENSION, MAX_WEBP_IMAGE_DIMENSION, WEBP_PASSTHROUGH_DIMENSIONS, MAX_IMAGE_SIZE_BYTES, MIN_IMAGE_DIMENSION, toUint8Array2, getMimeType, targetDimensions, resizeJimp, MAX_DECODE_PIXELS, MAX_DECODE_SIDE, throwIfOverDecodeLimit, throwIfJimpCannotDecodeSafely, resizeWebp, registeredRasterResizeCodec, resizeWithCodec, resizeImageBufferIfNeeded, checkImageDecodes, UNDECODABLE_IMAGE_REASON_PREFIX, undecodableImageReason, isUndecodableImageReason, prepareImageForModel;
var init_image_resize = __esm({
  "../utils/dist/image-resize.js"() {
    "use strict";

    init_jimp_minimal();
    init_raster_dimensions();
    init_png_downscale();
    init_png_pixel_data();
    init_webp_codec();
    MAX_IMAGE_DIMENSION = 1024;
    MAX_WEBP_IMAGE_DIMENSION = 1280;
    WEBP_PASSTHROUGH_DIMENSIONS = [{
      width: 1280,
      height: 800
    }, {
      width: 1456,
      height: 840
    }];
    MAX_IMAGE_SIZE_BYTES = 1024 * 1024;
    MIN_IMAGE_DIMENSION = 8;
    toUint8Array2 = buffer => {
      return new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    };
    getMimeType = image2 => {
      switch (image2.mime) {
        case "image/png":
          return "image/png";
        case "image/bmp":
          return "image/bmp";
        case "image/tiff":
          return "image/tiff";
        case "image/x-ms-bmp":
          return "image/x-ms-bmp";
        case "image/gif":
          return "image/gif";
        case "image/jpeg":
          return "image/jpeg";
        default:
          return "image/png";
      }
    };
    targetDimensions = (width, height, maxDimension = MAX_IMAGE_DIMENSION) => targetFitImageSize(width, height, maxDimension);
    resizeJimp = (image2, width, height) => {
      image2.resize({
        w: width,
        h: height
      });
    };
    MAX_DECODE_PIXELS = 178956970;
    MAX_DECODE_SIDE = 1e6;
    throwIfOverDecodeLimit = size => {
      if (size === void 0) {
        throw new Error("image dimensions could not be read before decoding");
      }
      const {
        width,
        height
      } = size;
      if (!(width * height <= MAX_DECODE_PIXELS)) {
        throw new Error(`image dimensions ${width}x${height} exceed the ${MAX_DECODE_PIXELS} pixel decode limit`);
      }
      if (!(Math.max(width, height) <= MAX_DECODE_SIDE)) {
        throw new Error(`image dimensions ${width}x${height} exceed the ${MAX_DECODE_SIDE} pixel side limit`);
      }
    };
    throwIfJimpCannotDecodeSafely = (data, format2) => {
      switch (format2) {
        case "tiff":
          throw new Error("TIFF images are not supported; convert the image to PNG or JPEG");
        case "id3":
          throw new Error("images that start with an ID3 tag are not supported");
        case "jpeg":
          return;
        default:
          throwIfOverDecodeLimit(readDeclaredDimensions(data, format2));
      }
    };
    resizeWebp = async (imageData, options2) => {
      const dimensions = readWebpDimensions(imageData);
      if (options2?.preserveWebpDimensions === true && dimensions !== void 0) {
        return {
          data: toUint8Array2(imageData),
          mimeType: "image/webp"
        };
      }
      const isModelCanvas = dimensions !== void 0 && WEBP_PASSTHROUGH_DIMENSIONS.some(canvas => canvas.width === dimensions.width && canvas.height === dimensions.height);
      const withinDimensionCap = dimensions !== void 0 && (isModelCanvas || !targetDimensions(dimensions.width, dimensions.height, MAX_WEBP_IMAGE_DIMENSION).needsResize);
      if (withinDimensionCap && imageData.length <= MAX_IMAGE_SIZE_BYTES) {
        return {
          data: toUint8Array2(imageData),
          mimeType: "image/webp"
        };
      }
      if (options2?.webpWithoutCodec === "passthrough" && !hasWebpCodec()) {
        return {
          data: toUint8Array2(imageData),
          mimeType: "image/webp"
        };
      }
      throwIfOverDecodeLimit(dimensions);
      const decoded = await decodeWebp(imageData);
      const Jimp = await getMinimalJimp();
      const image2 = Jimp.fromBitmap({
        data: Buffer.from(decoded.data),
        width: decoded.width,
        height: decoded.height
      });
      let {
        width,
        height,
        needsResize
      } = isModelCanvas ? {
        width: image2.bitmap.width,
        height: image2.bitmap.height,
        needsResize: false
      } : targetDimensions(image2.bitmap.width, image2.bitmap.height, MAX_WEBP_IMAGE_DIMENSION);
      if (needsResize) {
        resizeJimp(image2, width, height);
      }
      let resultBuffer = await encodeWebp({
        data: image2.bitmap.data,
        width: image2.bitmap.width,
        height: image2.bitmap.height
      });
      while (resultBuffer.length > MAX_IMAGE_SIZE_BYTES && width > MIN_IMAGE_DIMENSION && height > MIN_IMAGE_DIMENSION) {
        width = Math.max(MIN_IMAGE_DIMENSION, Math.round(width * .8));
        height = Math.max(MIN_IMAGE_DIMENSION, Math.round(height * .8));
        resizeJimp(image2, width, height);
        resultBuffer = await encodeWebp({
          data: image2.bitmap.data,
          width: image2.bitmap.width,
          height: image2.bitmap.height
        });
      }
      return {
        data: toUint8Array2(resultBuffer),
        mimeType: "image/webp"
      };
    };
    resizeWithCodec = async ({
      codec,
      imageData,
      mimeType
    }) => {
      const dimensions = await codec.readOrientedDimensions(imageData);
      if (dimensions === void 0) {
        throw new Error(`Could not read ${mimeType} dimensions`);
      }
      let {
        width,
        height
      } = targetDimensions(dimensions.width, dimensions.height);
      let resultBuffer = await codec.resize({
        data: imageData,
        mimeType,
        width,
        height
      });
      while (resultBuffer.length > MAX_IMAGE_SIZE_BYTES && width > MIN_IMAGE_DIMENSION && height > MIN_IMAGE_DIMENSION) {
        width = Math.max(MIN_IMAGE_DIMENSION, Math.round(width * .8));
        height = Math.max(MIN_IMAGE_DIMENSION, Math.round(height * .8));
        resultBuffer = await codec.resize({
          data: imageData,
          mimeType,
          width,
          height
        });
      }
      return {
        data: toUint8Array2(resultBuffer),
        mimeType
      };
    };
    resizeImageBufferIfNeeded = async (imageData, options2) => {
      if (isWebp(imageData)) {
        return resizeWebp(imageData, options2);
      }
      const header = readRasterDimensions(imageData);
      if (header !== void 0 && imageData.length <= MAX_IMAGE_SIZE_BYTES && !targetDimensions(header.width, header.height).needsResize) {
        return {
          data: toUint8Array2(imageData),
          mimeType: header.mimeType
        };
      }
      if (header !== void 0 && registeredRasterResizeCodec !== void 0) {
        return resizeWithCodec({
          codec: registeredRasterResizeCodec,
          imageData,
          mimeType: header.mimeType
        });
      }
      const format2 = sniffJimpFormat(imageData);
      if (format2 !== void 0) {
        throwIfJimpCannotDecodeSafely(imageData, format2);
      }
      if (format2 === "png") {
        await throwIfPngPixelDataShort(imageData);
      }
      const Jimp = await getMinimalJimp();
      const fit = header === void 0 ? void 0 : targetDimensions(header.width, header.height);
      const downscaled = header?.mimeType === "image/png" && fit?.needsResize === true ? await decodePngDownscaled({
        data: imageData,
        width: fit.width,
        height: fit.height
      }).catch(() => void 0) : void 0;
      const image2 = downscaled === void 0 ? await Jimp.read(imageData) : Jimp.fromBitmap(downscaled);
      const sourceMimeType = getMimeType(image2);
      const outputMimeType = options2?.convertUnsupportedModelFormatsToPng === true && sourceMimeType !== "image/png" && sourceMimeType !== "image/jpeg" ? "image/png" : sourceMimeType;
      const {
        width,
        height,
        needsResize
      } = targetDimensions(image2.width, image2.height);
      if (downscaled === void 0 && !needsResize && imageData.length <= MAX_IMAGE_SIZE_BYTES && outputMimeType === sourceMimeType) {
        return {
          data: toUint8Array2(imageData),
          mimeType: sourceMimeType
        };
      }
      let newWidth = width;
      let newHeight = height;
      if (needsResize) {
        resizeJimp(image2, newWidth, newHeight);
      }
      let resultBuffer = await image2.getBuffer(outputMimeType);
      while (resultBuffer.length > MAX_IMAGE_SIZE_BYTES && newWidth > MIN_IMAGE_DIMENSION && newHeight > MIN_IMAGE_DIMENSION) {
        newWidth = Math.max(MIN_IMAGE_DIMENSION, Math.round(newWidth * .8));
        newHeight = Math.max(MIN_IMAGE_DIMENSION, Math.round(newHeight * .8));
        resizeJimp(image2, newWidth, newHeight);
        resultBuffer = await image2.getBuffer(outputMimeType);
      }
      return {
        data: toUint8Array2(resultBuffer),
        mimeType: outputMimeType
      };
    };
    checkImageDecodes = async data => {
      const buffer = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
      const format2 = sniffJimpFormat(buffer);
      let decode4;
      if (isWebp(buffer)) {
        if (!hasWebpCodec()) {
          return {
            kind: "unchecked"
          };
        }
        throwIfOverDecodeLimit(readWebpDimensions(buffer));
        decode4 = () => decodeWebp(buffer);
      } else if (format2 !== void 0) {
        throwIfJimpCannotDecodeSafely(buffer, format2);
        const Jimp = await getMinimalJimp();
        decode4 = async () => {
          if (format2 === "png") {
            await throwIfPngPixelDataShort(buffer);
          }
          return Jimp.read(buffer);
        };
      } else {
        return {
          kind: "unchecked"
        };
      }
      try {
        await decode4();
        return {
          kind: "decodes"
        };
      } catch (error3) {
        return {
          kind: "undecodable",
          reason: error3 instanceof Error ? error3.message : String(error3)
        };
      }
    };
    UNDECODABLE_IMAGE_REASON_PREFIX = "File is not a valid image:";
    undecodableImageReason = detail => `${UNDECODABLE_IMAGE_REASON_PREFIX} its data could not be decoded (${detail}). A truncated or hand-copied file does this; write it again from the original bytes with code.`;
    isUndecodableImageReason = reason => reason.startsWith(UNDECODABLE_IMAGE_REASON_PREFIX);
    prepareImageForModel = async data => {
      let image2;
      try {
        image2 = await resizeImageBufferIfNeeded(data);
      } catch (error3) {
        const original = await checkImageDecodes(data);
        if (original.kind === "undecodable") {
          return original;
        }
        throw error3;
      }
      const resized = await checkImageDecodes(image2.data);
      return resized.kind === "undecodable" ? resized : {
        kind: "image",
        image: image2
      };
    };
  }
});
function decodeImageDataUrl(value) {
  const parsed = new URL(value);
  if (parsed.protocol !== "data:") {
    throw new Error("Expected an image data URL");
  }
  const separatorIndex = parsed.pathname.indexOf(",");
  if (separatorIndex === -1) {
    throw new Error("Image data URL is missing its data separator");
  }
  const metadata = parsed.pathname.slice(0, separatorIndex);
  const [rawMimeType, ...parameters2] = metadata.split(";");
  const mimeType = rawMimeType.toLowerCase();
  if (!mimeType.startsWith("image/") || !parameters2.some(parameter => parameter.toLowerCase() === "base64")) {
    throw new Error("Image data URL must contain base64-encoded image data");
  }
  const encodedData = parsed.pathname.slice(separatorIndex + 1);
  const data = Buffer.from(encodedData, "base64");
  if (data.length === 0) {
    throw new Error("Image data URL contains no image data");
  }
  return {
    data,
    mimeType
  };
}
async function sha256Hex(bytes) {
  const digest = await crypto.subtle.digest("SHA-256", new Uint8Array(bytes));
  return Buffer.from(digest).toString("hex");
}
async function withImageContentSha256(part, originalBytes) {
  const cursor = part.providerOptions?.cursor;
  if (typeof cursor?.imageContentSha256 === "string" || typeof cursor?.imageDescription === "string" && cursor.imageDescription.length > 0) {
    return part;
  }
  return {
    ...part,
    providerOptions: {
      ...part.providerOptions,
      cursor: {
        ...cursor,
        imageContentSha256: await sha256Hex(originalBytes)
      }
    }
  };
}
async function resizeImagesInMessage({
  ctx,
  message,
  resizeOptions,
  checkedImageParts
}) {
  if (message.role === "user") {
    if (typeof message.content === "string" || !Array.isArray(message.content)) {
      return message;
    }
    let hasUpdates = false;
    const updatedContent = [];
    for (const part of message.content) {
      if (part.type === "image") {
        if (wasImagePartChecked({
          checkedImageParts,
          part,
          payload: part.image
        })) {
          updatedContent.push(part);
          continue;
        }
        let imageBuffer;
        let originalMimeType = part.mimeType;
        let originalSize = typeof part.image === "string" ? Buffer.byteLength(part.image) : part.image instanceof Uint8Array ? part.image.length : 0;
        let representation;
        try {
          if (part.image instanceof Uint8Array) {
            imageBuffer = Buffer.from(part.image);
            originalSize = part.image.length;
            representation = "bytes";
          } else if (typeof part.image === "string" && part.image.slice(0, "data:image/".length).toLowerCase() === "data:image/") {
            const decoded = decodeImageDataUrl(part.image);
            imageBuffer = decoded.data;
            originalMimeType = decoded.mimeType;
            originalSize = decoded.data.length;
            representation = "data-url";
          } else {
            updatedContent.push(part);
            continue;
          }
          const stampedPart = resizeOptions?.stampUserImageContentSha256 === true ? await withImageContentSha256(part, imageBuffer) : part;
          const resizedImage = await resizeImageBufferIfNeeded(imageBuffer, modelImageResizeOptions(resizeOptions));
          const wasResized = resizedImage.data.length !== imageBuffer.length || resizedImage.mimeType !== originalMimeType;
          if (wasResized) {
            hasUpdates = true;
            logger18.info(ctx, "Resized image in user message", {
              originalSize,
              newSize: resizedImage.data.length,
              newMimeType: resizedImage.mimeType
            });
            const resizedPart = {
              ...stampedPart,
              image: representation === "data-url" ? `data:${resizedImage.mimeType};base64,${Buffer.from(resizedImage.data).toString("base64")}` : resizedImage.data,
              mimeType: resizedImage.mimeType
            };
            checkedImageParts.set(resizedPart, resizedPart.image);
            updatedContent.push(resizedPart);
          } else {
            if (stampedPart !== part) {
              hasUpdates = true;
            }
            checkedImageParts.set(stampedPart, stampedPart.image);
            updatedContent.push(stampedPart);
          }
        } catch (error3) {
          hasUpdates = true;
          logger18.error(ctx, "Failed to resize image, dropping it", error3, {
            originalSize
          });
          updatedContent.push({
            type: "text",
            text: `[image omitted: failed to process ${originalSize} bytes (${part.mimeType ?? "unknown"})]`
          });
        }
      } else {
        updatedContent.push(part);
      }
    }
    if (hasUpdates) {
      return {
        ...message,
        content: updatedContent
      };
    }
    return message;
  }
  if (message.role === "tool") {
    if (!Array.isArray(message.content)) {
      return message;
    }
    let messageHasUpdates = false;
    const updatedContent = [...message.content];
    for (let partIndex = 0; partIndex < message.content.length; partIndex++) {
      const part = message.content[partIndex];
      if (part.type === "tool-result") {
        const expContent = part.experimental_content;
        if (!Array.isArray(expContent)) {
          continue;
        }
        let expContentHasUpdates = false;
        const updatedExpContent = [...expContent];
        for (let expContentIndex = 0; expContentIndex < expContent.length; expContentIndex++) {
          const expPart = expContent[expContentIndex];
          if (expPart.type === "image") {
            if (wasImagePartChecked({
              checkedImageParts,
              part: expPart,
              payload: expPart.data
            })) {
              continue;
            }
            let imageBuffer;
            if (typeof expPart.data === "string") {
              try {
                imageBuffer = Buffer.from(expPart.data, "base64");
              } catch (e) {
                logger18.error(ctx, "Failed to decode base64 image in tool result", e, {
                  partIndex,
                  expContentIndex
                });
                continue;
              }
            } else {
              continue;
            }
            try {
              const toolOverride = resizeOptions?.toolResultWebpOverrides?.[part.toolName];
              const resizedImage = await resizeImageBufferIfNeeded(imageBuffer, modelImageResizeOptions(toolOverride === void 0 ? resizeOptions : {
                ...resizeOptions,
                ...toolOverride
              }));
              const wasResized = resizedImage.data.length !== imageBuffer.length || resizedImage.mimeType !== expPart.mimeType;
              if (wasResized) {
                expContentHasUpdates = true;
                messageHasUpdates = true;
                logger18.info(ctx, "Resized image in tool result", {
                  partIndex,
                  expContentIndex,
                  originalSize: imageBuffer.length,
                  newSize: resizedImage.data.length,
                  newMimeType: resizedImage.mimeType
                });
                const resizedBase64 = Buffer.from(resizedImage.data).toString("base64");
                const resizedPart = {
                  ...expPart,
                  data: resizedBase64,
                  mimeType: resizedImage.mimeType
                };
                checkedImageParts.set(resizedPart, resizedPart.data);
                updatedExpContent[expContentIndex] = resizedPart;
              } else {
                checkedImageParts.set(expPart, expPart.data);
              }
            } catch (error3) {
              expContentHasUpdates = true;
              messageHasUpdates = true;
              logger18.error(ctx, "Failed to resize image in tool result, dropping it", error3, {
                partIndex,
                expContentIndex,
                originalSize: imageBuffer.length
              });
              updatedExpContent[expContentIndex] = {
                type: "text",
                text: `[image omitted: failed to process ${imageBuffer.length} bytes (${expPart.mimeType ?? "unknown"})]`
              };
            }
          }
        }
        if (expContentHasUpdates) {
          updatedContent[partIndex] = {
            ...part,
            experimental_content: updatedExpContent
          };
        }
      }
    }
    if (messageHasUpdates) {
      return {
        ...message,
        content: updatedContent
      };
    }
  }
  return message;
}
async function resizeImagesInMessages({
  ctx,
  messages,
  resizeOptions,
  checkedImageParts
}) {
  if (!messages.some(message => hasUncheckedImage(message, checkedImageParts))) {
    return [...messages];
  }
  return asyncMapValues(messages, message => resizeImagesInMessage({
    ctx,
    message,
    resizeOptions,
    checkedImageParts
  }), {
    max: IMAGE_RESIZE_CONCURRENCY
  });
}
function hasUncheckedImage(message, checkedImageParts) {
  if (message.role === "user" && Array.isArray(message.content)) {
    return message.content.some(part => part.type === "image" && !wasImagePartChecked({
      checkedImageParts,
      part,
      payload: part.image
    }));
  }
  if (message.role === "tool" && Array.isArray(message.content)) {
    return message.content.some(part => part.type === "tool-result" && Array.isArray(part.experimental_content) && part.experimental_content.some(expPart => expPart.type === "image" && !wasImagePartChecked({
      checkedImageParts,
      part: expPart,
      payload: expPart.data
    })));
  }
  return false;
}
function createImageResizingMiddleware(resizeOptions) {
  const checkedImageParts = new WeakMap();
  return executor => {
    return new ImageResizingPromptExecutor({
      innerExecutor: executor,
      resizeOptions,
      checkedImageParts
    });
  };
}
var logger18, IMAGE_RESIZE_CONCURRENCY, modelImageResizeOptions, wasImagePartChecked, ImageResizingPromptExecutor, imageResizingMiddleware, imageResizingWithContentHashMiddleware;
var init_image_resizing_middleware = __esm({
  "../chat-inference/dist/middleware/image-resizing-middleware.js"() {
    "use strict";

    init_dist();
    init_dist3();
    init_image_resize();
    init_base2();
    logger18 = createLogger("@anysphere/chat-inference/image-resizing-middleware");
    IMAGE_RESIZE_CONCURRENCY = 4;
    modelImageResizeOptions = options2 => ({
      ...options2,
      convertUnsupportedModelFormatsToPng: true
    });
    wasImagePartChecked = ({
      checkedImageParts,
      part,
      payload
    }) => checkedImageParts.has(part) && checkedImageParts.get(part) === payload;
    ImageResizingPromptExecutor = class extends BaseMiddleware {
      constructor({
        innerExecutor,
        resizeOptions,
        checkedImageParts
      }) {
        super(innerExecutor);
        this.resizeOptions = resizeOptions;
        this.checkedImageParts = checkedImageParts;
      }
      stream(ctx, invocationId, tools, options2) {
        const messages = this.innerExecutor.getMessages();
        const processAndStream = async () => {
          const processedMessages = await resizeImagesInMessages({
            ctx,
            messages,
            resizeOptions: this.resizeOptions,
            checkedImageParts: this.checkedImageParts
          });
          this.innerExecutor.clearMessages();
          this.innerExecutor.appendMessages(processedMessages);
          return this.innerExecutor.stream(ctx, invocationId, tools, options2);
        };
        const processingPromise = processAndStream();
        const forward = read => {
          const promise = processingPromise.then(read);
          void promise.catch(() => {});
          return promise;
        };
        return {
          fullStream: (async function* () {
            const result = await processingPromise;
            yield* result.fullStream;
          })(),
          response: forward(result => result.response),
          usage: forward(result => result.usage),
          providerMetadata: forward(result => result.providerMetadata),
          extendedUsage: forward(result => result.extendedUsage),
          invocationId: forward(result => result.invocationId)
        };
      }
    };
    imageResizingMiddleware = createImageResizingMiddleware();
    imageResizingWithContentHashMiddleware = createImageResizingMiddleware({
      stampUserImageContentSha256: true
    });
  }
});
var NoopMiddleware, createNoopMiddleware, noopMiddleware;
var init_noop_middleware = __esm({
  "../chat-inference/dist/middleware/noop-middleware.js"() {
    "use strict";

    init_base2();
    NoopMiddleware = class extends BaseMiddleware {};
    createNoopMiddleware = () => {
      return executor => new NoopMiddleware(executor);
    };
    noopMiddleware = createNoopMiddleware();
  }
});
function getMessageTextContent(message) {
  if (message.role === "user" || message.role === "assistant") {
    if (typeof message.content === "string") {
      return message.content;
    }
    if (Array.isArray(message.content)) {
      return message.content.map(part => {
        if (part.type === "text" && "text" in part) {
          return part.text;
        }
        return "";
      }).join("");
    }
  }
  if (message.role === "tool") {
    if (typeof message.content === "string") {
      return message.content;
    }
    if (Array.isArray(message.content)) {
      return message.content.map(part => {
        if (part.type === "tool-result" && "result" in part) {
          return typeof part.result === "string" ? part.result : JSON.stringify(part.result);
        }
        return "";
      }).join("");
    }
  }
  return "";
}
function analyzeMessages(messages) {
  const stats = {
    userCount: 0,
    assistantCount: 0,
    toolCount: 0,
    userChars: 0,
    assistantChars: 0,
    toolChars: 0
  };
  for (const message of messages) {
    const textContent = getMessageTextContent(message);
    const charCount = textContent.length;
    switch (message.role) {
      case "user":
        stats.userCount++;
        stats.userChars += charCount;
        break;
      case "assistant":
        stats.assistantCount++;
        stats.assistantChars += charCount;
        break;
      case "tool":
        stats.toolCount++;
        stats.toolChars += charCount;
        break;
    }
  }
  return stats;
}
var middlewareChainDuration, ttftHistogram, ttfToolCallHistogram, e2eLatencyHistogram, inputMessagesHistogram, inputCharactersHistogram, requestOutcomeCounter, TracingMiddleware, createTracingMiddleware, tracingMiddleware;