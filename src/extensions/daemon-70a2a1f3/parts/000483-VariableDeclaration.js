var require_Mime = __commonJS({
  "../../node_modules/.pnpm/mime@3.0.0/node_modules/mime/Mime.js"(exports2, module2) {
    "use strict";

    function Mime() {
      this._types = Object.create(null);
      this._extensions = Object.create(null);
      for (let i = 0; i < arguments.length; i++) {
        this.define(arguments[i]);
      }
      this.define = this.define.bind(this);
      this.getType = this.getType.bind(this);
      this.getExtension = this.getExtension.bind(this);
    }
    Mime.prototype.define = function (typeMap, force) {
      for (let type2 in typeMap) {
        let extensions = typeMap[type2].map(function (t) {
          return t.toLowerCase();
        });
        type2 = type2.toLowerCase();
        for (let i = 0; i < extensions.length; i++) {
          const ext2 = extensions[i];
          if (ext2[0] === "*") {
            continue;
          }
          if (!force && ext2 in this._types) {
            throw new Error('Attempt to change mapping for "' + ext2 + '" extension from "' + this._types[ext2] + '" to "' + type2 + '". Pass `force=true` to allow this, otherwise remove "' + ext2 + '" from the list of extensions for "' + type2 + '".');
          }
          this._types[ext2] = type2;
        }
        if (force || !this._extensions[type2]) {
          const ext2 = extensions[0];
          this._extensions[type2] = ext2[0] !== "*" ? ext2 : ext2.substr(1);
        }
      }
    };
    Mime.prototype.getType = function (path57) {
      path57 = String(path57);
      let last = path57.replace(/^.*[/\\]/, "").toLowerCase();
      let ext2 = last.replace(/^.*\./, "").toLowerCase();
      let hasPath = last.length < path57.length;
      let hasDot = ext2.length < last.length - 1;
      return (hasDot || !hasPath) && this._types[ext2] || null;
    };
    Mime.prototype.getExtension = function (type2) {
      type2 = /^\s*([^;\s]*)/.test(type2) && RegExp.$1;
      return type2 && this._extensions[type2.toLowerCase()] || null;
    };
    module2.exports = Mime;
  }
});
var require_standard = __commonJS({
  "../../node_modules/.pnpm/mime@3.0.0/node_modules/mime/types/standard.js"(exports2, module2) {
    module2.exports = {
      "application/andrew-inset": ["ez"],
      "application/applixware": ["aw"],
      "application/atom+xml": ["atom"],
      "application/atomcat+xml": ["atomcat"],
      "application/atomdeleted+xml": ["atomdeleted"],
      "application/atomsvc+xml": ["atomsvc"],
      "application/atsc-dwd+xml": ["dwd"],
      "application/atsc-held+xml": ["held"],
      "application/atsc-rsat+xml": ["rsat"],
      "application/bdoc": ["bdoc"],
      "application/calendar+xml": ["xcs"],
      "application/ccxml+xml": ["ccxml"],
      "application/cdfx+xml": ["cdfx"],
      "application/cdmi-capability": ["cdmia"],
      "application/cdmi-container": ["cdmic"],
      "application/cdmi-domain": ["cdmid"],
      "application/cdmi-object": ["cdmio"],
      "application/cdmi-queue": ["cdmiq"],
      "application/cu-seeme": ["cu"],
      "application/dash+xml": ["mpd"],
      "application/davmount+xml": ["davmount"],
      "application/docbook+xml": ["dbk"],
      "application/dssc+der": ["dssc"],
      "application/dssc+xml": ["xdssc"],
      "application/ecmascript": ["es", "ecma"],
      "application/emma+xml": ["emma"],
      "application/emotionml+xml": ["emotionml"],
      "application/epub+zip": ["epub"],
      "application/exi": ["exi"],
      "application/express": ["exp"],
      "application/fdt+xml": ["fdt"],
      "application/font-tdpfr": ["pfr"],
      "application/geo+json": ["geojson"],
      "application/gml+xml": ["gml"],
      "application/gpx+xml": ["gpx"],
      "application/gxf": ["gxf"],
      "application/gzip": ["gz"],
      "application/hjson": ["hjson"],
      "application/hyperstudio": ["stk"],
      "application/inkml+xml": ["ink", "inkml"],
      "application/ipfix": ["ipfix"],
      "application/its+xml": ["its"],
      "application/java-archive": ["jar", "war", "ear"],
      "application/java-serialized-object": ["ser"],
      "application/java-vm": ["class"],
      "application/javascript": ["js", "mjs"],
      "application/json": ["json", "map"],
      "application/json5": ["json5"],
      "application/jsonml+json": ["jsonml"],
      "application/ld+json": ["jsonld"],
      "application/lgr+xml": ["lgr"],
      "application/lost+xml": ["lostxml"],
      "application/mac-binhex40": ["hqx"],
      "application/mac-compactpro": ["cpt"],
      "application/mads+xml": ["mads"],
      "application/manifest+json": ["webmanifest"],
      "application/marc": ["mrc"],
      "application/marcxml+xml": ["mrcx"],
      "application/mathematica": ["ma", "nb", "mb"],
      "application/mathml+xml": ["mathml"],
      "application/mbox": ["mbox"],
      "application/mediaservercontrol+xml": ["mscml"],
      "application/metalink+xml": ["metalink"],
      "application/metalink4+xml": ["meta4"],
      "application/mets+xml": ["mets"],
      "application/mmt-aei+xml": ["maei"],
      "application/mmt-usd+xml": ["musd"],
      "application/mods+xml": ["mods"],
      "application/mp21": ["m21", "mp21"],
      "application/mp4": ["mp4s", "m4p"],
      "application/msword": ["doc", "dot"],
      "application/mxf": ["mxf"],
      "application/n-quads": ["nq"],
      "application/n-triples": ["nt"],
      "application/node": ["cjs"],
      "application/octet-stream": ["bin", "dms", "lrf", "mar", "so", "dist", "distz", "pkg", "bpk", "dump", "elc", "deploy", "exe", "dll", "deb", "dmg", "iso", "img", "msi", "msp", "msm", "buffer"],
      "application/oda": ["oda"],
      "application/oebps-package+xml": ["opf"],
      "application/ogg": ["ogx"],
      "application/omdoc+xml": ["omdoc"],
      "application/onenote": ["onetoc", "onetoc2", "onetmp", "onepkg"],
      "application/oxps": ["oxps"],
      "application/p2p-overlay+xml": ["relo"],
      "application/patch-ops-error+xml": ["xer"],
      "application/pdf": ["pdf"],
      "application/pgp-encrypted": ["pgp"],
      "application/pgp-signature": ["asc", "sig"],
      "application/pics-rules": ["prf"],
      "application/pkcs10": ["p10"],
      "application/pkcs7-mime": ["p7m", "p7c"],
      "application/pkcs7-signature": ["p7s"],
      "application/pkcs8": ["p8"],
      "application/pkix-attr-cert": ["ac"],
      "application/pkix-cert": ["cer"],
      "application/pkix-crl": ["crl"],
      "application/pkix-pkipath": ["pkipath"],
      "application/pkixcmp": ["pki"],
      "application/pls+xml": ["pls"],
      "application/postscript": ["ai", "eps", "ps"],
      "application/provenance+xml": ["provx"],
      "application/pskc+xml": ["pskcxml"],
      "application/raml+yaml": ["raml"],
      "application/rdf+xml": ["rdf", "owl"],
      "application/reginfo+xml": ["rif"],
      "application/relax-ng-compact-syntax": ["rnc"],
      "application/resource-lists+xml": ["rl"],
      "application/resource-lists-diff+xml": ["rld"],
      "application/rls-services+xml": ["rs"],
      "application/route-apd+xml": ["rapd"],
      "application/route-s-tsid+xml": ["sls"],
      "application/route-usd+xml": ["rusd"],
      "application/rpki-ghostbusters": ["gbr"],
      "application/rpki-manifest": ["mft"],
      "application/rpki-roa": ["roa"],
      "application/rsd+xml": ["rsd"],
      "application/rss+xml": ["rss"],
      "application/rtf": ["rtf"],
      "application/sbml+xml": ["sbml"],
      "application/scvp-cv-request": ["scq"],
      "application/scvp-cv-response": ["scs"],
      "application/scvp-vp-request": ["spq"],
      "application/scvp-vp-response": ["spp"],
      "application/sdp": ["sdp"],
      "application/senml+xml": ["senmlx"],
      "application/sensml+xml": ["sensmlx"],
      "application/set-payment-initiation": ["setpay"],
      "application/set-registration-initiation": ["setreg"],
      "application/shf+xml": ["shf"],
      "application/sieve": ["siv", "sieve"],
      "application/smil+xml": ["smi", "smil"],
      "application/sparql-query": ["rq"],
      "application/sparql-results+xml": ["srx"],
      "application/srgs": ["gram"],
      "application/srgs+xml": ["grxml"],
      "application/sru+xml": ["sru"],
      "application/ssdl+xml": ["ssdl"],
      "application/ssml+xml": ["ssml"],
      "application/swid+xml": ["swidtag"],
      "application/tei+xml": ["tei", "teicorpus"],
      "application/thraud+xml": ["tfi"],
      "application/timestamped-data": ["tsd"],
      "application/toml": ["toml"],
      "application/trig": ["trig"],
      "application/ttml+xml": ["ttml"],
      "application/ubjson": ["ubj"],
      "application/urc-ressheet+xml": ["rsheet"],
      "application/urc-targetdesc+xml": ["td"],
      "application/voicexml+xml": ["vxml"],
      "application/wasm": ["wasm"],
      "application/widget": ["wgt"],
      "application/winhlp": ["hlp"],
      "application/wsdl+xml": ["wsdl"],
      "application/wspolicy+xml": ["wspolicy"],
      "application/xaml+xml": ["xaml"],
      "application/xcap-att+xml": ["xav"],
      "application/xcap-caps+xml": ["xca"],
      "application/xcap-diff+xml": ["xdf"],
      "application/xcap-el+xml": ["xel"],
      "application/xcap-ns+xml": ["xns"],
      "application/xenc+xml": ["xenc"],
      "application/xhtml+xml": ["xhtml", "xht"],
      "application/xliff+xml": ["xlf"],
      "application/xml": ["xml", "xsl", "xsd", "rng"],
      "application/xml-dtd": ["dtd"],
      "application/xop+xml": ["xop"],
      "application/xproc+xml": ["xpl"],
      "application/xslt+xml": ["*xsl", "xslt"],
      "application/xspf+xml": ["xspf"],
      "application/xv+xml": ["mxml", "xhvml", "xvml", "xvm"],
      "application/yang": ["yang"],
      "application/yin+xml": ["yin"],
      "application/zip": ["zip"],
      "audio/3gpp": ["*3gpp"],
      "audio/adpcm": ["adp"],
      "audio/amr": ["amr"],
      "audio/basic": ["au", "snd"],
      "audio/midi": ["mid", "midi", "kar", "rmi"],
      "audio/mobile-xmf": ["mxmf"],
      "audio/mp3": ["*mp3"],
      "audio/mp4": ["m4a", "mp4a"],
      "audio/mpeg": ["mpga", "mp2", "mp2a", "mp3", "m2a", "m3a"],
      "audio/ogg": ["oga", "ogg", "spx", "opus"],
      "audio/s3m": ["s3m"],
      "audio/silk": ["sil"],
      "audio/wav": ["wav"],
      "audio/wave": ["*wav"],
      "audio/webm": ["weba"],
      "audio/xm": ["xm"],
      "font/collection": ["ttc"],
      "font/otf": ["otf"],
      "font/ttf": ["ttf"],
      "font/woff": ["woff"],
      "font/woff2": ["woff2"],
      "image/aces": ["exr"],
      "image/apng": ["apng"],
      "image/avif": ["avif"],
      "image/bmp": ["bmp"],
      "image/cgm": ["cgm"],
      "image/dicom-rle": ["drle"],
      "image/emf": ["emf"],
      "image/fits": ["fits"],
      "image/g3fax": ["g3"],
      "image/gif": ["gif"],
      "image/heic": ["heic"],
      "image/heic-sequence": ["heics"],
      "image/heif": ["heif"],
      "image/heif-sequence": ["heifs"],
      "image/hej2k": ["hej2"],
      "image/hsj2": ["hsj2"],
      "image/ief": ["ief"],
      "image/jls": ["jls"],
      "image/jp2": ["jp2", "jpg2"],
      "image/jpeg": ["jpeg", "jpg", "jpe"],
      "image/jph": ["jph"],
      "image/jphc": ["jhc"],
      "image/jpm": ["jpm"],
      "image/jpx": ["jpx", "jpf"],
      "image/jxr": ["jxr"],
      "image/jxra": ["jxra"],
      "image/jxrs": ["jxrs"],
      "image/jxs": ["jxs"],
      "image/jxsc": ["jxsc"],
      "image/jxsi": ["jxsi"],
      "image/jxss": ["jxss"],
      "image/ktx": ["ktx"],
      "image/ktx2": ["ktx2"],
      "image/png": ["png"],
      "image/sgi": ["sgi"],
      "image/svg+xml": ["svg", "svgz"],
      "image/t38": ["t38"],
      "image/tiff": ["tif", "tiff"],
      "image/tiff-fx": ["tfx"],
      "image/webp": ["webp"],
      "image/wmf": ["wmf"],
      "message/disposition-notification": ["disposition-notification"],
      "message/global": ["u8msg"],
      "message/global-delivery-status": ["u8dsn"],
      "message/global-disposition-notification": ["u8mdn"],
      "message/global-headers": ["u8hdr"],
      "message/rfc822": ["eml", "mime"],
      "model/3mf": ["3mf"],
      "model/gltf+json": ["gltf"],
      "model/gltf-binary": ["glb"],
      "model/iges": ["igs", "iges"],
      "model/mesh": ["msh", "mesh", "silo"],
      "model/mtl": ["mtl"],
      "model/obj": ["obj"],
      "model/step+xml": ["stpx"],
      "model/step+zip": ["stpz"],
      "model/step-xml+zip": ["stpxz"],
      "model/stl": ["stl"],
      "model/vrml": ["wrl", "vrml"],
      "model/x3d+binary": ["*x3db", "x3dbz"],
      "model/x3d+fastinfoset": ["x3db"],
      "model/x3d+vrml": ["*x3dv", "x3dvz"],
      "model/x3d+xml": ["x3d", "x3dz"],
      "model/x3d-vrml": ["x3dv"],
      "text/cache-manifest": ["appcache", "manifest"],
      "text/calendar": ["ics", "ifb"],
      "text/coffeescript": ["coffee", "litcoffee"],
      "text/css": ["css"],
      "text/csv": ["csv"],
      "text/html": ["html", "htm", "shtml"],
      "text/jade": ["jade"],
      "text/jsx": ["jsx"],
      "text/less": ["less"],
      "text/markdown": ["markdown", "md"],
      "text/mathml": ["mml"],
      "text/mdx": ["mdx"],
      "text/n3": ["n3"],
      "text/plain": ["txt", "text", "conf", "def", "list", "log", "in", "ini"],
      "text/richtext": ["rtx"],
      "text/rtf": ["*rtf"],
      "text/sgml": ["sgml", "sgm"],
      "text/shex": ["shex"],
      "text/slim": ["slim", "slm"],
      "text/spdx": ["spdx"],
      "text/stylus": ["stylus", "styl"],
      "text/tab-separated-values": ["tsv"],
      "text/troff": ["t", "tr", "roff", "man", "me", "ms"],
      "text/turtle": ["ttl"],
      "text/uri-list": ["uri", "uris", "urls"],
      "text/vcard": ["vcard"],
      "text/vtt": ["vtt"],
      "text/xml": ["*xml"],
      "text/yaml": ["yaml", "yml"],
      "video/3gpp": ["3gp", "3gpp"],
      "video/3gpp2": ["3g2"],
      "video/h261": ["h261"],
      "video/h263": ["h263"],
      "video/h264": ["h264"],
      "video/iso.segment": ["m4s"],
      "video/jpeg": ["jpgv"],
      "video/jpm": ["*jpm", "jpgm"],
      "video/mj2": ["mj2", "mjp2"],
      "video/mp2t": ["ts"],
      "video/mp4": ["mp4", "mp4v", "mpg4"],
      "video/mpeg": ["mpeg", "mpg", "mpe", "m1v", "m2v"],
      "video/ogg": ["ogv"],
      "video/quicktime": ["qt", "mov"],
      "video/webm": ["webm"]
    };
  }
});
var require_lite = __commonJS({
  "../../node_modules/.pnpm/mime@3.0.0/node_modules/mime/lite.js"(exports2, module2) {
    "use strict";

    var Mime = require_Mime();
    module2.exports = new Mime(require_standard());
  }
});
var HorizontalAlign, VerticalAlign, BlendMode;
var init_constants = __esm({
  "../../node_modules/.pnpm/@jimp+core@1.6.0/node_modules/@jimp/core/dist/esm/utils/constants.js"() {
    (function (HorizontalAlign2) {
      HorizontalAlign2[HorizontalAlign2["LEFT"] = 1] = "LEFT";
      HorizontalAlign2[HorizontalAlign2["CENTER"] = 2] = "CENTER";
      HorizontalAlign2[HorizontalAlign2["RIGHT"] = 4] = "RIGHT";
    })(HorizontalAlign || (HorizontalAlign = {}));
    (function (VerticalAlign2) {
      VerticalAlign2[VerticalAlign2["TOP"] = 8] = "TOP";
      VerticalAlign2[VerticalAlign2["MIDDLE"] = 16] = "MIDDLE";
      VerticalAlign2[VerticalAlign2["BOTTOM"] = 32] = "BOTTOM";
    })(VerticalAlign || (VerticalAlign = {}));
    (function (BlendMode2) {
      BlendMode2["SRC_OVER"] = "srcOver";
      BlendMode2["DST_OVER"] = "dstOver";
      BlendMode2["MULTIPLY"] = "multiply";
      BlendMode2["ADD"] = "add";
      BlendMode2["SCREEN"] = "screen";
      BlendMode2["OVERLAY"] = "overlay";
      BlendMode2["DARKEN"] = "darken";
      BlendMode2["LIGHTEN"] = "lighten";
      BlendMode2["HARD_LIGHT"] = "hardLight";
      BlendMode2["DIFFERENCE"] = "difference";
      BlendMode2["EXCLUSION"] = "exclusion";
    })(BlendMode || (BlendMode = {}));
  }
});
var composite_modes_exports = {};
__export(composite_modes_exports, {
  add: () => add,
  darken: () => darken2,
  difference: () => difference,
  dstOver: () => dstOver,
  exclusion: () => exclusion,
  hardLight: () => hardLight,
  lighten: () => lighten2,
  multiply: () => multiply,
  names: () => names2,
  overlay: () => overlay,
  screen: () => screen,
  srcOver: () => srcOver
});
function srcOver(src, dst, ops = 1) {
  src.a *= ops;
  const a = dst.a + src.a - dst.a * src.a;
  const r = (src.r * src.a + dst.r * dst.a * (1 - src.a)) / a;
  const g2 = (src.g * src.a + dst.g * dst.a * (1 - src.a)) / a;
  const b2 = (src.b * src.a + dst.b * dst.a * (1 - src.a)) / a;
  return {
    r,
    g: g2,
    b: b2,
    a
  };
}
function dstOver(src, dst, ops = 1) {
  src.a *= ops;
  const a = dst.a + src.a - dst.a * src.a;
  const r = (dst.r * dst.a + src.r * src.a * (1 - dst.a)) / a;
  const g2 = (dst.g * dst.a + src.g * src.a * (1 - dst.a)) / a;
  const b2 = (dst.b * dst.a + src.b * src.a * (1 - dst.a)) / a;
  return {
    r,
    g: g2,
    b: b2,
    a
  };
}
function multiply(src, dst, ops = 1) {
  src.a *= ops;
  const a = dst.a + src.a - dst.a * src.a;
  const sra = src.r * src.a;
  const sga = src.g * src.a;
  const sba = src.b * src.a;
  const dra = dst.r * dst.a;
  const dga = dst.g * dst.a;
  const dba = dst.b * dst.a;
  const r = (sra * dra + sra * (1 - dst.a) + dra * (1 - src.a)) / a;
  const g2 = (sga * dga + sga * (1 - dst.a) + dga * (1 - src.a)) / a;
  const b2 = (sba * dba + sba * (1 - dst.a) + dba * (1 - src.a)) / a;
  return {
    r,
    g: g2,
    b: b2,
    a
  };
}
function add(src, dst, ops = 1) {
  src.a *= ops;
  const a = dst.a + src.a - dst.a * src.a;
  const sra = src.r * src.a;
  const sga = src.g * src.a;
  const sba = src.b * src.a;
  const dra = dst.r * dst.a;
  const dga = dst.g * dst.a;
  const dba = dst.b * dst.a;
  const r = (sra + dra) / a;
  const g2 = (sga + dga) / a;
  const b2 = (sba + dba) / a;
  return {
    r,
    g: g2,
    b: b2,
    a
  };
}
function screen(src, dst, ops = 1) {
  src.a *= ops;
  const a = dst.a + src.a - dst.a * src.a;
  const sra = src.r * src.a;
  const sga = src.g * src.a;
  const sba = src.b * src.a;
  const dra = dst.r * dst.a;
  const dga = dst.g * dst.a;
  const dba = dst.b * dst.a;
  const r = (sra * dst.a + dra * src.a - sra * dra + sra * (1 - dst.a) + dra * (1 - src.a)) / a;
  const g2 = (sga * dst.a + dga * src.a - sga * dga + sga * (1 - dst.a) + dga * (1 - src.a)) / a;
  const b2 = (sba * dst.a + dba * src.a - sba * dba + sba * (1 - dst.a) + dba * (1 - src.a)) / a;
  return {
    r,
    g: g2,
    b: b2,
    a
  };
}
function overlay(src, dst, ops = 1) {
  src.a *= ops;
  const a = dst.a + src.a - dst.a * src.a;
  const sra = src.r * src.a;
  const sga = src.g * src.a;
  const sba = src.b * src.a;
  const dra = dst.r * dst.a;
  const dga = dst.g * dst.a;
  const dba = dst.b * dst.a;
  const r = (2 * dra <= dst.a ? 2 * sra * dra + sra * (1 - dst.a) + dra * (1 - src.a) : sra * (1 + dst.a) + dra * (1 + src.a) - 2 * dra * sra - dst.a * src.a) / a;
  const g2 = (2 * dga <= dst.a ? 2 * sga * dga + sga * (1 - dst.a) + dga * (1 - src.a) : sga * (1 + dst.a) + dga * (1 + src.a) - 2 * dga * sga - dst.a * src.a) / a;
  const b2 = (2 * dba <= dst.a ? 2 * sba * dba + sba * (1 - dst.a) + dba * (1 - src.a) : sba * (1 + dst.a) + dba * (1 + src.a) - 2 * dba * sba - dst.a * src.a) / a;
  return {
    r,
    g: g2,
    b: b2,
    a
  };
}
function darken2(src, dst, ops = 1) {
  src.a *= ops;
  const a = dst.a + src.a - dst.a * src.a;
  const sra = src.r * src.a;
  const sga = src.g * src.a;
  const sba = src.b * src.a;
  const dra = dst.r * dst.a;
  const dga = dst.g * dst.a;
  const dba = dst.b * dst.a;
  const r = (Math.min(sra * dst.a, dra * src.a) + sra * (1 - dst.a) + dra * (1 - src.a)) / a;
  const g2 = (Math.min(sga * dst.a, dga * src.a) + sga * (1 - dst.a) + dga * (1 - src.a)) / a;
  const b2 = (Math.min(sba * dst.a, dba * src.a) + sba * (1 - dst.a) + dba * (1 - src.a)) / a;
  return {
    r,
    g: g2,
    b: b2,
    a
  };
}
function lighten2(src, dst, ops = 1) {
  src.a *= ops;
  const a = dst.a + src.a - dst.a * src.a;
  const sra = src.r * src.a;
  const sga = src.g * src.a;
  const sba = src.b * src.a;
  const dra = dst.r * dst.a;
  const dga = dst.g * dst.a;
  const dba = dst.b * dst.a;
  const r = (Math.max(sra * dst.a, dra * src.a) + sra * (1 - dst.a) + dra * (1 - src.a)) / a;
  const g2 = (Math.max(sga * dst.a, dga * src.a) + sga * (1 - dst.a) + dga * (1 - src.a)) / a;
  const b2 = (Math.max(sba * dst.a, dba * src.a) + sba * (1 - dst.a) + dba * (1 - src.a)) / a;
  return {
    r,
    g: g2,
    b: b2,
    a
  };
}
function hardLight(src, dst, ops = 1) {
  src.a *= ops;
  const a = dst.a + src.a - dst.a * src.a;
  const sra = src.r * src.a;
  const sga = src.g * src.a;
  const sba = src.b * src.a;
  const dra = dst.r * dst.a;
  const dga = dst.g * dst.a;
  const dba = dst.b * dst.a;
  const r = (2 * sra <= src.a ? 2 * sra * dra + sra * (1 - dst.a) + dra * (1 - src.a) : sra * (1 + dst.a) + dra * (1 + src.a) - 2 * dra * sra - dst.a * src.a) / a;
  const g2 = (2 * sga <= src.a ? 2 * sga * dga + sga * (1 - dst.a) + dga * (1 - src.a) : sga * (1 + dst.a) + dga * (1 + src.a) - 2 * dga * sga - dst.a * src.a) / a;
  const b2 = (2 * sba <= src.a ? 2 * sba * dba + sba * (1 - dst.a) + dba * (1 - src.a) : sba * (1 + dst.a) + dba * (1 + src.a) - 2 * dba * sba - dst.a * src.a) / a;
  return {
    r,
    g: g2,
    b: b2,
    a
  };
}
function difference(src, dst, ops = 1) {
  src.a *= ops;
  const a = dst.a + src.a - dst.a * src.a;
  const sra = src.r * src.a;
  const sga = src.g * src.a;
  const sba = src.b * src.a;
  const dra = dst.r * dst.a;
  const dga = dst.g * dst.a;
  const dba = dst.b * dst.a;
  const r = (sra + dra - 2 * Math.min(sra * dst.a, dra * src.a)) / a;
  const g2 = (sga + dga - 2 * Math.min(sga * dst.a, dga * src.a)) / a;
  const b2 = (sba + dba - 2 * Math.min(sba * dst.a, dba * src.a)) / a;
  return {
    r,
    g: g2,
    b: b2,
    a
  };
}
function exclusion(src, dst, ops = 1) {
  src.a *= ops;
  const a = dst.a + src.a - dst.a * src.a;
  const sra = src.r * src.a;
  const sga = src.g * src.a;
  const sba = src.b * src.a;
  const dra = dst.r * dst.a;
  const dga = dst.g * dst.a;
  const dba = dst.b * dst.a;
  const r = (sra * dst.a + dra * src.a - 2 * sra * dra + sra * (1 - dst.a) + dra * (1 - src.a)) / a;
  const g2 = (sga * dst.a + dga * src.a - 2 * sga * dga + sga * (1 - dst.a) + dga * (1 - src.a)) / a;
  const b2 = (sba * dst.a + dba * src.a - 2 * sba * dba + sba * (1 - dst.a) + dba * (1 - src.a)) / a;
  return {
    r,
    g: g2,
    b: b2,
    a
  };
}
var names2;
var init_composite_modes = __esm({
  "../../node_modules/.pnpm/@jimp+core@1.6.0/node_modules/@jimp/core/dist/esm/utils/composite-modes.js"() {
    names2 = [srcOver, dstOver, multiply, add, screen, overlay, darken2, lighten2, hardLight, difference, exclusion];
  }
});
function composite(baseImage, src, x = 0, y = 0, options2 = {}) {
  if (!(src instanceof baseImage.constructor)) {
    throw new Error("The source must be a Jimp image");
  }
  if (typeof x !== "number" || typeof y !== "number") {
    throw new Error("x and y must be numbers");
  }
  const {
    mode = BlendMode.SRC_OVER
  } = options2;
  let {
    opacitySource = 1,
    opacityDest = 1
  } = options2;
  if (typeof opacitySource !== "number" || opacitySource < 0 || opacitySource > 1) {
    opacitySource = 1;
  }
  if (typeof opacityDest !== "number" || opacityDest < 0 || opacityDest > 1) {
    opacityDest = 1;
  }
  const blendmode = composite_modes_exports[mode];
  x = Math.round(x);
  y = Math.round(y);
  if (opacityDest !== 1) {
    baseImage.scan((_2, __, idx) => {
      const v2 = baseImage.bitmap.data[idx + 3] * opacityDest;
      baseImage.bitmap.data[idx + 3] = v2;
    });
  }
  src.scan((sx, sy, idx) => {
    const dstIdx = baseImage.getPixelIndex(x + sx, y + sy, Edge.CROP);
    if (dstIdx === -1) {
      return;
    }
    const blended = blendmode({
      r: src.bitmap.data[idx + 0] / 255,
      g: src.bitmap.data[idx + 1] / 255,
      b: src.bitmap.data[idx + 2] / 255,
      a: src.bitmap.data[idx + 3] / 255
    }, {
      r: baseImage.bitmap.data[dstIdx + 0] / 255,
      g: baseImage.bitmap.data[dstIdx + 1] / 255,
      b: baseImage.bitmap.data[dstIdx + 2] / 255,
      a: baseImage.bitmap.data[dstIdx + 3] / 255
    }, opacitySource);
    baseImage.bitmap.data[dstIdx + 0] = limit255(blended.r * 255);
    baseImage.bitmap.data[dstIdx + 1] = limit255(blended.g * 255);
    baseImage.bitmap.data[dstIdx + 2] = limit255(blended.b * 255);
    baseImage.bitmap.data[dstIdx + 3] = limit255(blended.a * 255);
  });
  return baseImage;
}
var init_composite = __esm({
  "../../node_modules/.pnpm/@jimp+core@1.6.0/node_modules/@jimp/core/dist/esm/utils/composite.js"() {
    init_esm6();
    init_constants();
    init_composite_modes();
    init_esm7();
  }
});
var require_jpeg = __commonJS({
  "../../node_modules/.pnpm/exif-parser@0.1.12/node_modules/exif-parser/lib/jpeg.js"(exports2, module2) {
    module2.exports = {
      parseSections: function (stream3, iterator) {
        var len, markerType;
        stream3.setBigEndian(true);
        while (stream3.remainingLength() > 0 && markerType !== 218) {
          if (stream3.nextUInt8() !== 255) {
            throw new Error("Invalid JPEG section offset");
          }
          markerType = stream3.nextUInt8();
          if (markerType >= 208 && markerType <= 217 || markerType === 218) {
            len = 0;
          } else {
            len = stream3.nextUInt16() - 2;
          }
          iterator(markerType, stream3.branch(0, len));
          stream3.skip(len);
        }
      },
      getSizeFromSOFSection: function (stream3) {
        stream3.skip(1);
        return {
          height: stream3.nextUInt16(),
          width: stream3.nextUInt16()
        };
      },
      getSectionName: function (markerType) {
        var name17, index;
        switch (markerType) {
          case 216:
            name17 = "SOI";
            break;
          case 196:
            name17 = "DHT";
            break;
          case 219:
            name17 = "DQT";
            break;
          case 221:
            name17 = "DRI";
            break;
          case 218:
            name17 = "SOS";
            break;
          case 254:
            name17 = "COM";
            break;
          case 217:
            name17 = "EOI";
            break;
          default:
            if (markerType >= 224 && markerType <= 239) {
              name17 = "APP";
              index = markerType - 224;
            } else if (markerType >= 192 && markerType <= 207 && markerType !== 196 && markerType !== 200 && markerType !== 204) {
              name17 = "SOF";
              index = markerType - 192;
            } else if (markerType >= 208 && markerType <= 215) {
              name17 = "RST";
              index = markerType - 208;
            }
            break;
        }
        var nameStruct = {
          name: name17
        };
        if (typeof index === "number") {
          nameStruct.index = index;
        }
        return nameStruct;
      }
    };
  }
});
var require_exif = __commonJS({
  "../../node_modules/.pnpm/exif-parser@0.1.12/node_modules/exif-parser/lib/exif.js"(exports2, module2) {
    function readExifValue(format2, stream3) {
      switch (format2) {
        case 1:
          return stream3.nextUInt8();
        case 3:
          return stream3.nextUInt16();
        case 4:
          return stream3.nextUInt32();
        case 5:
          return [stream3.nextUInt32(), stream3.nextUInt32()];
        case 6:
          return stream3.nextInt8();
        case 8:
          return stream3.nextUInt16();
        case 9:
          return stream3.nextUInt32();
        case 10:
          return [stream3.nextInt32(), stream3.nextInt32()];
        case 11:
          return stream3.nextFloat();
        case 12:
          return stream3.nextDouble();
        default:
          throw new Error("Invalid format while decoding: " + format2);
      }
    }
    function getBytesPerComponent(format2) {
      switch (format2) {
        case 1:
        case 2:
        case 6:
        case 7:
          return 1;
        case 3:
        case 8:
          return 2;
        case 4:
        case 9:
        case 11:
          return 4;
        case 5:
        case 10:
        case 12:
          return 8;
        default:
          return 0;
      }
    }
    function readExifTag(tiffMarker, stream3) {
      var tagType = stream3.nextUInt16(),
        format2 = stream3.nextUInt16(),
        bytesPerComponent = getBytesPerComponent(format2),
        components = stream3.nextUInt32(),
        valueBytes = bytesPerComponent * components,
        values,
        value,
        c;
      if (valueBytes > 4) {
        stream3 = tiffMarker.openWithOffset(stream3.nextUInt32());
      }
      if (format2 === 2) {
        values = stream3.nextString(components);
        var lastNull = values.indexOf("\0");
        if (lastNull !== -1) {
          values = values.substr(0, lastNull);
        }
      } else if (format2 === 7) {
        values = stream3.nextBuffer(components);
      } else if (format2 !== 0) {
        values = [];
        for (c = 0; c < components; ++c) {
          values.push(readExifValue(format2, stream3));
        }
      }
      if (valueBytes < 4) {
        stream3.skip(4 - valueBytes);
      }
      return [tagType, values, format2];
    }
    function readIFDSection(tiffMarker, stream3, iterator) {
      var numberOfEntries = stream3.nextUInt16(),
        tag,
        i;
      for (i = 0; i < numberOfEntries; ++i) {
        tag = readExifTag(tiffMarker, stream3);
        iterator(tag[0], tag[1], tag[2]);
      }
    }
    function readHeader(stream3) {
      var exifHeader = stream3.nextString(6);
      if (exifHeader !== "Exif\0\0") {
        throw new Error("Invalid EXIF header");
      }
      var tiffMarker = stream3.mark();
      var tiffHeader = stream3.nextUInt16();
      if (tiffHeader === 18761) {
        stream3.setBigEndian(false);
      } else if (tiffHeader === 19789) {
        stream3.setBigEndian(true);
      } else {
        throw new Error("Invalid TIFF header");
      }
      if (stream3.nextUInt16() !== 42) {
        throw new Error("Invalid TIFF data");
      }
      return tiffMarker;
    }
    module2.exports = {
      IFD0: 1,
      IFD1: 2,
      GPSIFD: 3,
      SubIFD: 4,
      InteropIFD: 5,
      parseTags: function (stream3, iterator) {
        var tiffMarker;
        try {
          tiffMarker = readHeader(stream3);
        } catch (e) {
          return false;
        }
        var subIfdOffset, gpsOffset, interopOffset;
        var ifd0Stream = tiffMarker.openWithOffset(stream3.nextUInt32()),
          IFD0 = this.IFD0;
        readIFDSection(tiffMarker, ifd0Stream, function (tagType, value, format2) {
          switch (tagType) {
            case 34853:
              gpsOffset = value[0];
              break;
            case 34665:
              subIfdOffset = value[0];
              break;
            default:
              iterator(IFD0, tagType, value, format2);
              break;
          }
        });
        var ifd1Offset = ifd0Stream.nextUInt32();
        if (ifd1Offset !== 0) {
          var ifd1Stream = tiffMarker.openWithOffset(ifd1Offset);
          readIFDSection(tiffMarker, ifd1Stream, iterator.bind(null, this.IFD1));
        }
        if (gpsOffset) {
          var gpsStream = tiffMarker.openWithOffset(gpsOffset);
          readIFDSection(tiffMarker, gpsStream, iterator.bind(null, this.GPSIFD));
        }
        if (subIfdOffset) {
          var subIfdStream = tiffMarker.openWithOffset(subIfdOffset),
            InteropIFD = this.InteropIFD;
          readIFDSection(tiffMarker, subIfdStream, function (tagType, value, format2) {
            if (tagType === 40965) {
              interopOffset = value[0];
            } else {
              iterator(InteropIFD, tagType, value, format2);
            }
          });
        }
        if (interopOffset) {
          var interopStream = tiffMarker.openWithOffset(interopOffset);
          readIFDSection(tiffMarker, interopStream, iterator.bind(null, this.InteropIFD));
        }
        return true;
      }
    };
  }
});
var require_date = __commonJS({
  "../../node_modules/.pnpm/exif-parser@0.1.12/node_modules/exif-parser/lib/date.js"(exports2, module2) {
    function parseNumber2(s3) {
      return parseInt(s3, 10);
    }
    var hours = 3600;
    var minutes = 60;
    function parseDateTimeParts(dateParts, timeParts) {
      dateParts = dateParts.map(parseNumber2);
      timeParts = timeParts.map(parseNumber2);
      var year = dateParts[0];
      var month = dateParts[1] - 1;
      var day = dateParts[2];
      var hours2 = timeParts[0];
      var minutes2 = timeParts[1];
      var seconds = timeParts[2];
      var date4 = Date.UTC(year, month, day, hours2, minutes2, seconds, 0);
      var timestamp2 = date4 / 1e3;
      return timestamp2;
    }
    function parseDateWithTimezoneFormat(dateTimeStr) {
      var dateParts = dateTimeStr.substr(0, 10).split("-");
      var timeParts = dateTimeStr.substr(11, 8).split(":");
      var timezoneStr = dateTimeStr.substr(19, 6);
      var timezoneParts = timezoneStr.split(":").map(parseNumber2);
      var timezoneOffset = timezoneParts[0] * hours + timezoneParts[1] * minutes;
      var timestamp2 = parseDateTimeParts(dateParts, timeParts);
      timestamp2 -= timezoneOffset;
      if (typeof timestamp2 === "number" && !isNaN(timestamp2)) {
        return timestamp2;
      }
    }
    function parseDateWithSpecFormat(dateTimeStr) {
      var parts = dateTimeStr.split(" "),
        dateParts = parts[0].split(":"),
        timeParts = parts[1].split(":");
      var timestamp2 = parseDateTimeParts(dateParts, timeParts);
      if (typeof timestamp2 === "number" && !isNaN(timestamp2)) {
        return timestamp2;
      }
    }
    function parseExifDate(dateTimeStr) {
      var isSpecFormat = dateTimeStr.length === 19 && dateTimeStr.charAt(4) === ":";
      var isTimezoneFormat = dateTimeStr.length === 25 && dateTimeStr.charAt(10) === "T";
      var timestamp2;
      if (isTimezoneFormat) {
        return parseDateWithTimezoneFormat(dateTimeStr);
      } else if (isSpecFormat) {
        return parseDateWithSpecFormat(dateTimeStr);
      }
    }
    module2.exports = {
      parseDateWithSpecFormat,
      parseDateWithTimezoneFormat,
      parseExifDate
    };
  }
});
var require_simplify = __commonJS({
  "../../node_modules/.pnpm/exif-parser@0.1.12/node_modules/exif-parser/lib/simplify.js"(exports2, module2) {
    var exif = require_exif();
    var date4 = require_date();
    var degreeTags = [{
      section: exif.GPSIFD,
      type: 2,
      name: "GPSLatitude",
      refType: 1,
      refName: "GPSLatitudeRef",
      posVal: "N"
    }, {
      section: exif.GPSIFD,
      type: 4,
      name: "GPSLongitude",
      refType: 3,
      refName: "GPSLongitudeRef",
      posVal: "E"
    }];
    var dateTags = [{
      section: exif.SubIFD,
      type: 306,
      name: "ModifyDate"
    }, {
      section: exif.SubIFD,
      type: 36867,
      name: "DateTimeOriginal"
    }, {
      section: exif.SubIFD,
      type: 36868,
      name: "CreateDate"
    }, {
      section: exif.SubIFD,
      type: 306,
      name: "ModifyDate"
    }];
    module2.exports = {
      castDegreeValues: function (getTagValue, setTagValue) {
        degreeTags.forEach(function (t) {
          var degreeVal = getTagValue(t);
          if (degreeVal) {
            var degreeRef = getTagValue({
              section: t.section,
              type: t.refType,
              name: t.refName
            });
            var degreeNumRef = degreeRef === t.posVal ? 1 : -1;
            var degree = (degreeVal[0] + degreeVal[1] / 60 + degreeVal[2] / 3600) * degreeNumRef;
            setTagValue(t, degree);
          }
        });
      },
      castDateValues: function (getTagValue, setTagValue) {
        dateTags.forEach(function (t) {
          var dateStrVal = getTagValue(t);
          if (dateStrVal) {
            var timestamp2 = date4.parseExifDate(dateStrVal);
            if (typeof timestamp2 !== "undefined") {
              setTagValue(t, timestamp2);
            }
          }
        });
      },
      simplifyValue: function (values, format2) {
        if (Array.isArray(values)) {
          values = values.map(function (value) {
            if (format2 === 10 || format2 === 5) {
              return value[0] / value[1];
            }
            return value;
          });
          if (values.length === 1) {
            values = values[0];
          }
        }
        return values;
      }
    };
  }
});