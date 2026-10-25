class Copies extends IntegerObject {
  constructor(e) {
    super(Po, "copies", 1, e => e >= 1);
  }
}
class Creator extends StringObject {
  constructor(e) {
    super(Po, "creator");
  }
}
class CurrentPage extends IntegerObject {
  constructor(e) {
    super(Po, "currentPage", 0, e => e >= 0);
  }
}
class Data extends XFAObject {
  constructor(e) {
    super(Po, "data", !0);
    this.adjustData = null;
    this.attributes = null;
    this.incrementalLoad = null;
    this.outputXSL = null;
    this.range = null;
    this.record = null;
    this.startNode = null;
    this.uri = null;
    this.window = null;
    this.xsl = null;
    this.excludeNS = new XFAObjectArray();
    this.transform = new XFAObjectArray();
  }
}
class Debug extends XFAObject {
  constructor(e) {
    super(Po, "debug", !0);
    this.uri = null;
  }
}
class DefaultTypeface extends ContentObject {
  constructor(e) {
    super(Po, "defaultTypeface");
    this.writingScript = getStringOption(e.writingScript, ["*", "Arabic", "Cyrillic", "EastEuropeanRoman", "Greek", "Hebrew", "Japanese", "Korean", "Roman", "SimplifiedChinese", "Thai", "TraditionalChinese", "Vietnamese"]);
  }
}
class Destination extends OptionObject {
  constructor(e) {
    super(Po, "destination", ["pdf", "pcl", "ps", "webClient", "zpl"]);
  }
}
class DocumentAssembly extends Option01 {
  constructor(e) {
    super(Po, "documentAssembly");
  }
}
class Driver extends XFAObject {
  constructor(e) {
    super(Po, "driver", !0);
    this.name = e.name ? e.name.trim() : "";
    this.fontInfo = null;
    this.xdc = null;
  }
}
class DuplexOption extends OptionObject {
  constructor(e) {
    super(Po, "duplexOption", ["simplex", "duplexFlipLongEdge", "duplexFlipShortEdge"]);
  }
}
class DynamicRender extends OptionObject {
  constructor(e) {
    super(Po, "dynamicRender", ["forbidden", "required"]);
  }
}
class Embed extends Option01 {
  constructor(e) {
    super(Po, "embed");
  }
}
class config_Encrypt extends Option01 {
  constructor(e) {
    super(Po, "encrypt");
  }
}
class config_Encryption extends XFAObject {
  constructor(e) {
    super(Po, "encryption", !0);
    this.encrypt = null;
    this.encryptionLevel = null;
    this.permissions = null;
  }
}
class EncryptionLevel extends OptionObject {
  constructor(e) {
    super(Po, "encryptionLevel", ["40bit", "128bit"]);
  }
}
class Enforce extends StringObject {
  constructor(e) {
    super(Po, "enforce");
  }
}
class Equate extends XFAObject {
  constructor(e) {
    super(Po, "equate");
    this.force = getInteger({
      data: e.force,
      defaultValue: 1,
      validate: e => 0 === e
    });
    this.from = e.from || "";
    this.to = e.to || "";
  }
}
class EquateRange extends XFAObject {
  constructor(e) {
    super(Po, "equateRange");
    this.from = e.from || "";
    this.to = e.to || "";
    this._unicodeRange = e.unicodeRange || "";
  }
  get unicodeRange() {
    const e = [],
      t = /U\+([0-9a-fA-F]+)/,
      a = this._unicodeRange;
    for (let r of a.split(",").map(e => e.trim()).filter(e => !!e)) {
      r = r.split("-", 2).map(e => {
        const a = e.match(t);
        return a ? parseInt(a[1], 16) : 0;
      });
      1 === r.length && r.push(r[0]);
      e.push(r);
    }
    return shadow(this, "unicodeRange", e);
  }
}
class Exclude extends ContentObject {
  constructor(e) {
    super(Po, "exclude");
  }
  [Gn]() {
    this[Hn] = this[Hn].trim().split(/\s+/).filter(e => e && ["calculate", "close", "enter", "exit", "initialize", "ready", "validate"].includes(e));
  }
}
class ExcludeNS extends StringObject {
  constructor(e) {
    super(Po, "excludeNS");
  }
}
class FlipLabel extends OptionObject {
  constructor(e) {
    super(Po, "flipLabel", ["usePrinterSetting", "on", "off"]);
  }
}
class config_FontInfo extends XFAObject {
  constructor(e) {
    super(Po, "fontInfo", !0);
    this.embed = null;
    this.map = null;
    this.subsetBelow = null;
    this.alwaysEmbed = new XFAObjectArray();
    this.defaultTypeface = new XFAObjectArray();
    this.neverEmbed = new XFAObjectArray();
  }
}
class FormFieldFilling extends Option01 {
  constructor(e) {
    super(Po, "formFieldFilling");
  }
}
class GroupParent extends StringObject {
  constructor(e) {
    super(Po, "groupParent");
  }
}
class IfEmpty extends OptionObject {
  constructor(e) {
    super(Po, "ifEmpty", ["dataValue", "dataGroup", "ignore", "remove"]);
  }
}
class IncludeXDPContent extends StringObject {
  constructor(e) {
    super(Po, "includeXDPContent");
  }
}
class IncrementalLoad extends OptionObject {
  constructor(e) {
    super(Po, "incrementalLoad", ["none", "forwardOnly"]);
  }
}
class IncrementalMerge extends Option01 {
  constructor(e) {
    super(Po, "incrementalMerge");
  }
}
class Interactive extends Option01 {
  constructor(e) {
    super(Po, "interactive");
  }
}
class Jog extends OptionObject {
  constructor(e) {
    super(Po, "jog", ["usePrinterSetting", "none", "pageSet"]);
  }
}
class LabelPrinter extends XFAObject {
  constructor(e) {
    super(Po, "labelPrinter", !0);
    this.name = getStringOption(e.name, ["zpl", "dpl", "ipl", "tcpl"]);
    this.batchOutput = null;
    this.flipLabel = null;
    this.fontInfo = null;
    this.xdc = null;
  }
}
class Layout extends OptionObject {
  constructor(e) {
    super(Po, "layout", ["paginate", "panel"]);
  }
}
class Level extends IntegerObject {
  constructor(e) {
    super(Po, "level", 0, e => e > 0);
  }
}
class Linearized extends Option01 {
  constructor(e) {
    super(Po, "linearized");
  }
}
class Locale extends StringObject {
  constructor(e) {
    super(Po, "locale");
  }
}
class LocaleSet extends StringObject {
  constructor(e) {
    super(Po, "localeSet");
  }
}
class Log extends XFAObject {
  constructor(e) {
    super(Po, "log", !0);
    this.mode = null;
    this.threshold = null;
    this.to = null;
    this.uri = null;
  }
}
class MapElement extends XFAObject {
  constructor(e) {
    super(Po, "map", !0);
    this.equate = new XFAObjectArray();
    this.equateRange = new XFAObjectArray();
  }
}
class MediumInfo extends XFAObject {
  constructor(e) {
    super(Po, "mediumInfo", !0);
    this.map = null;
  }
}
class config_Message extends XFAObject {
  constructor(e) {
    super(Po, "message", !0);
    this.msgId = null;
    this.severity = null;
  }
}
class Messaging extends XFAObject {
  constructor(e) {
    super(Po, "messaging", !0);
    this.message = new XFAObjectArray();
  }
}
class Mode extends OptionObject {
  constructor(e) {
    super(Po, "mode", ["append", "overwrite"]);
  }
}
class ModifyAnnots extends Option01 {
  constructor(e) {
    super(Po, "modifyAnnots");
  }
}
class MsgId extends IntegerObject {
  constructor(e) {
    super(Po, "msgId", 1, e => e >= 1);
  }
}
class NameAttr extends StringObject {
  constructor(e) {
    super(Po, "nameAttr");
  }
}
class NeverEmbed extends ContentObject {
  constructor(e) {
    super(Po, "neverEmbed");
  }
}
class NumberOfCopies extends IntegerObject {
  constructor(e) {
    super(Po, "numberOfCopies", null, e => e >= 2 && e <= 5);
  }
}
class OpenAction extends XFAObject {
  constructor(e) {
    super(Po, "openAction", !0);
    this.destination = null;
  }
}
class Output extends XFAObject {
  constructor(e) {
    super(Po, "output", !0);
    this.to = null;
    this.type = null;
    this.uri = null;
  }
}
class OutputBin extends StringObject {
  constructor(e) {
    super(Po, "outputBin");
  }
}
class OutputXSL extends XFAObject {
  constructor(e) {
    super(Po, "outputXSL", !0);
    this.uri = null;
  }
}
class Overprint extends OptionObject {
  constructor(e) {
    super(Po, "overprint", ["none", "both", "draw", "field"]);
  }
}
class Packets extends StringObject {
  constructor(e) {
    super(Po, "packets");
  }
  [Gn]() {
    "*" !== this[Hn] && (this[Hn] = this[Hn].trim().split(/\s+/).filter(e => ["config", "datasets", "template", "xfdf", "xslt"].includes(e)));
  }
}
class PageOffset extends XFAObject {
  constructor(e) {
    super(Po, "pageOffset");
    this.x = getInteger({
      data: e.x,
      defaultValue: "useXDCSetting",
      validate: e => !0
    });
    this.y = getInteger({
      data: e.y,
      defaultValue: "useXDCSetting",
      validate: e => !0
    });
  }
}
class PageRange extends StringObject {
  constructor(e) {
    super(Po, "pageRange");
  }
  [Gn]() {
    const e = this[Hn].trim().split(/\s+/).map(e => parseInt(e, 10)),
      t = [];
    for (let a = 0, r = e.length; a < r; a += 2) t.push(e.slice(a, a + 2));
    this[Hn] = t;
  }
}
class Pagination extends OptionObject {
  constructor(e) {
    super(Po, "pagination", ["simplex", "duplexShortEdge", "duplexLongEdge"]);
  }
}
class PaginationOverride extends OptionObject {
  constructor(e) {
    super(Po, "paginationOverride", ["none", "forceDuplex", "forceDuplexLongEdge", "forceDuplexShortEdge", "forceSimplex"]);
  }
}
class Part extends IntegerObject {
  constructor(e) {
    super(Po, "part", 1, e => !1);
  }
}
class Pcl extends XFAObject {
  constructor(e) {
    super(Po, "pcl", !0);
    this.name = e.name || "";
    this.batchOutput = null;
    this.fontInfo = null;
    this.jog = null;
    this.mediumInfo = null;
    this.outputBin = null;
    this.pageOffset = null;
    this.staple = null;
    this.xdc = null;
  }
}
class Pdf extends XFAObject {
  constructor(e) {
    super(Po, "pdf", !0);
    this.name = e.name || "";
    this.adobeExtensionLevel = null;
    this.batchOutput = null;
    this.compression = null;
    this.creator = null;
    this.encryption = null;
    this.fontInfo = null;
    this.interactive = null;
    this.linearized = null;
    this.openAction = null;
    this.pdfa = null;
    this.producer = null;
    this.renderPolicy = null;
    this.scriptModel = null;
    this.silentPrint = null;
    this.submitFormat = null;
    this.tagged = null;
    this.version = null;
    this.viewerPreferences = null;
    this.xdc = null;
  }
}
class Pdfa extends XFAObject {
  constructor(e) {
    super(Po, "pdfa", !0);
    this.amd = null;
    this.conformance = null;
    this.includeXDPContent = null;
    this.part = null;
  }
}
class Permissions extends XFAObject {
  constructor(e) {
    super(Po, "permissions", !0);
    this.accessibleContent = null;
    this.change = null;
    this.contentCopy = null;
    this.documentAssembly = null;
    this.formFieldFilling = null;
    this.modifyAnnots = null;
    this.plaintextMetadata = null;
    this.print = null;
    this.printHighQuality = null;
  }
}
class PickTrayByPDFSize extends Option01 {
  constructor(e) {
    super(Po, "pickTrayByPDFSize");
  }
}
class config_Picture extends StringObject {
  constructor(e) {
    super(Po, "picture");
  }
}
class PlaintextMetadata extends Option01 {
  constructor(e) {
    super(Po, "plaintextMetadata");
  }
}
class Presence extends OptionObject {
  constructor(e) {
    super(Po, "presence", ["preserve", "dissolve", "dissolveStructure", "ignore", "remove"]);
  }
}
class Present extends XFAObject {
  constructor(e) {
    super(Po, "present", !0);
    this.behaviorOverride = null;
    this.cache = null;
    this.common = null;
    this.copies = null;
    this.destination = null;
    this.incrementalMerge = null;
    this.layout = null;
    this.output = null;
    this.overprint = null;
    this.pagination = null;
    this.paginationOverride = null;
    this.script = null;
    this.validate = null;
    this.xdp = null;
    this.driver = new XFAObjectArray();
    this.labelPrinter = new XFAObjectArray();
    this.pcl = new XFAObjectArray();
    this.pdf = new XFAObjectArray();
    this.ps = new XFAObjectArray();
    this.submitUrl = new XFAObjectArray();
    this.webClient = new XFAObjectArray();
    this.zpl = new XFAObjectArray();
  }
}
class Print extends Option01 {
  constructor(e) {
    super(Po, "print");
  }
}
class PrintHighQuality extends Option01 {
  constructor(e) {
    super(Po, "printHighQuality");
  }
}
class PrintScaling extends OptionObject {
  constructor(e) {
    super(Po, "printScaling", ["appdefault", "noScaling"]);
  }
}
class PrinterName extends StringObject {
  constructor(e) {
    super(Po, "printerName");
  }
}
class Producer extends StringObject {
  constructor(e) {
    super(Po, "producer");
  }
}
class Ps extends XFAObject {
  constructor(e) {
    super(Po, "ps", !0);
    this.name = e.name || "";
    this.batchOutput = null;
    this.fontInfo = null;
    this.jog = null;
    this.mediumInfo = null;
    this.outputBin = null;
    this.staple = null;
    this.xdc = null;
  }
}
class Range extends ContentObject {
  constructor(e) {
    super(Po, "range");
  }
  [Gn]() {
    this[Hn] = this[Hn].split(",", 2).map(e => e.split("-").map(e => parseInt(e.trim(), 10))).filter(e => e.every(e => !isNaN(e))).map(e => {
      1 === e.length && e.push(e[0]);
      return e;
    });
  }
}
class Record extends ContentObject {
  constructor(e) {
    super(Po, "record");
  }
  [Gn]() {
    this[Hn] = this[Hn].trim();
    const e = parseInt(this[Hn], 10);
    !isNaN(e) && e >= 0 && (this[Hn] = e);
  }
}
class Relevant extends ContentObject {
  constructor(e) {
    super(Po, "relevant");
  }
  [Gn]() {
    this[Hn] = this[Hn].trim().split(/\s+/);
  }
}
class Rename extends ContentObject {
  constructor(e) {
    super(Po, "rename");
  }
  [Gn]() {
    this[Hn] = this[Hn].trim();
    (this[Hn].toLowerCase().startsWith("xml") || new RegExp("[\\p{L}_][\\p{L}\\d._\\p{M}-]*", "u").test(this[Hn])) && warn("XFA - Rename: invalid XFA name");
  }
}
class RenderPolicy extends OptionObject {
  constructor(e) {
    super(Po, "renderPolicy", ["server", "client"]);
  }
}
class RunScripts extends OptionObject {
  constructor(e) {
    super(Po, "runScripts", ["both", "client", "none", "server"]);
  }
}
class config_Script extends XFAObject {
  constructor(e) {
    super(Po, "script", !0);
    this.currentPage = null;
    this.exclude = null;
    this.runScripts = null;
  }
}
class ScriptModel extends OptionObject {
  constructor(e) {
    super(Po, "scriptModel", ["XFA", "none"]);
  }
}
class Severity extends OptionObject {
  constructor(e) {
    super(Po, "severity", ["ignore", "error", "information", "trace", "warning"]);
  }
}
class SilentPrint extends XFAObject {
  constructor(e) {
    super(Po, "silentPrint", !0);
    this.addSilentPrint = null;
    this.printerName = null;
  }
}
class Staple extends XFAObject {
  constructor(e) {
    super(Po, "staple");
    this.mode = getStringOption(e.mode, ["usePrinterSetting", "on", "off"]);
  }
}
class StartNode extends StringObject {
  constructor(e) {
    super(Po, "startNode");
  }
}
class StartPage extends IntegerObject {
  constructor(e) {
    super(Po, "startPage", 0, e => !0);
  }
}
class SubmitFormat extends OptionObject {
  constructor(e) {
    super(Po, "submitFormat", ["html", "delegate", "fdf", "xml", "pdf"]);
  }
}
class SubmitUrl extends StringObject {
  constructor(e) {
    super(Po, "submitUrl");
  }
}
class SubsetBelow extends IntegerObject {
  constructor(e) {
    super(Po, "subsetBelow", 100, e => e >= 0 && e <= 100);
  }
}
class SuppressBanner extends Option01 {
  constructor(e) {
    super(Po, "suppressBanner");
  }
}
class Tagged extends Option01 {
  constructor(e) {
    super(Po, "tagged");
  }
}
class config_Template extends XFAObject {
  constructor(e) {
    super(Po, "template", !0);
    this.base = null;
    this.relevant = null;
    this.startPage = null;
    this.uri = null;
    this.xsl = null;
  }
}
class Threshold extends OptionObject {
  constructor(e) {
    super(Po, "threshold", ["trace", "error", "information", "warning"]);
  }
}
class To extends OptionObject {
  constructor(e) {
    super(Po, "to", ["null", "memory", "stderr", "stdout", "system", "uri"]);
  }
}
class TemplateCache extends XFAObject {
  constructor(e) {
    super(Po, "templateCache");
    this.maxEntries = getInteger({
      data: e.maxEntries,
      defaultValue: 5,
      validate: e => e >= 0
    });
  }
}
class Trace extends XFAObject {
  constructor(e) {
    super(Po, "trace", !0);
    this.area = new XFAObjectArray();
  }
}
class Transform extends XFAObject {
  constructor(e) {
    super(Po, "transform", !0);
    this.groupParent = null;
    this.ifEmpty = null;
    this.nameAttr = null;
    this.picture = null;
    this.presence = null;
    this.rename = null;
    this.whitespace = null;
  }
}
class Type extends OptionObject {
  constructor(e) {
    super(Po, "type", ["none", "ascii85", "asciiHex", "ccittfax", "flate", "lzw", "runLength", "native", "xdp", "mergedXDP"]);
  }
}
class Uri extends StringObject {
  constructor(e) {
    super(Po, "uri");
  }
}
class config_Validate extends OptionObject {
  constructor(e) {
    super(Po, "validate", ["preSubmit", "prePrint", "preExecute", "preSave"]);
  }
}
class ValidateApprovalSignatures extends ContentObject {
  constructor(e) {
    super(Po, "validateApprovalSignatures");
  }
  [Gn]() {
    this[Hn] = this[Hn].trim().split(/\s+/).filter(e => ["docReady", "postSign"].includes(e));
  }
}
class ValidationMessaging extends OptionObject {
  constructor(e) {
    super(Po, "validationMessaging", ["allMessagesIndividually", "allMessagesTogether", "firstMessageOnly", "noMessages"]);
  }
}
class Version extends OptionObject {
  constructor(e) {
    super(Po, "version", ["1.7", "1.6", "1.5", "1.4", "1.3", "1.2"]);
  }
}
class VersionControl extends XFAObject {
  constructor(e) {
    super(Po, "VersionControl");
    this.outputBelow = getStringOption(e.outputBelow, ["warn", "error", "update"]);
    this.sourceAbove = getStringOption(e.sourceAbove, ["warn", "error"]);
    this.sourceBelow = getStringOption(e.sourceBelow, ["update", "maintain"]);
  }
}
class ViewerPreferences extends XFAObject {
  constructor(e) {
    super(Po, "viewerPreferences", !0);
    this.ADBE_JSConsole = null;
    this.ADBE_JSDebugger = null;
    this.addViewerPreferences = null;
    this.duplexOption = null;
    this.enforce = null;
    this.numberOfCopies = null;
    this.pageRange = null;
    this.pickTrayByPDFSize = null;
    this.printScaling = null;
  }
}
class WebClient extends XFAObject {
  constructor(e) {
    super(Po, "webClient", !0);
    this.name = e.name ? e.name.trim() : "";
    this.fontInfo = null;
    this.xdc = null;
  }
}
class Whitespace extends OptionObject {
  constructor(e) {
    super(Po, "whitespace", ["preserve", "ltrim", "normalize", "rtrim", "trim"]);
  }
}
class Window extends ContentObject {
  constructor(e) {
    super(Po, "window");
  }
  [Gn]() {
    const e = this[Hn].split(",", 2).map(e => parseInt(e.trim(), 10));
    if (e.some(e => isNaN(e))) this[Hn] = [0, 0];else {
      1 === e.length && e.push(e[0]);
      this[Hn] = e;
    }
  }
}
class Xdc extends XFAObject {
  constructor(e) {
    super(Po, "xdc", !0);
    this.uri = new XFAObjectArray();
    this.xsl = new XFAObjectArray();
  }
}
class Xdp extends XFAObject {
  constructor(e) {
    super(Po, "xdp", !0);
    this.packets = null;
  }
}
class Xsl extends XFAObject {
  constructor(e) {
    super(Po, "xsl", !0);
    this.debug = null;
    this.uri = null;
  }
}
class Zpl extends XFAObject {
  constructor(e) {
    super(Po, "zpl", !0);
    this.name = e.name ? e.name.trim() : "";
    this.batchOutput = null;
    this.flipLabel = null;
    this.fontInfo = null;
    this.xdc = null;
  }
}
class ConfigNamespace {
  static [Ks](e, t) {
    if (ConfigNamespace.hasOwnProperty(e)) return ConfigNamespace[e](t);
  }
  static acrobat(e) {
    return new Acrobat(e);
  }
  static acrobat7(e) {
    return new Acrobat7(e);
  }
  static ADBE_JSConsole(e) {
    return new ADBE_JSConsole(e);
  }
  static ADBE_JSDebugger(e) {
    return new ADBE_JSDebugger(e);
  }
  static addSilentPrint(e) {
    return new AddSilentPrint(e);
  }
  static addViewerPreferences(e) {
    return new AddViewerPreferences(e);
  }
  static adjustData(e) {
    return new AdjustData(e);
  }
  static adobeExtensionLevel(e) {
    return new AdobeExtensionLevel(e);
  }
  static agent(e) {
    return new Agent(e);
  }
  static alwaysEmbed(e) {
    return new AlwaysEmbed(e);
  }
  static amd(e) {
    return new Amd(e);
  }
  static area(e) {
    return new config_Area(e);
  }
  static attributes(e) {
    return new Attributes(e);
  }
  static autoSave(e) {
    return new AutoSave(e);
  }
  static base(e) {
    return new Base(e);
  }
  static batchOutput(e) {
    return new BatchOutput(e);
  }
  static behaviorOverride(e) {
    return new BehaviorOverride(e);
  }
  static cache(e) {
    return new Cache(e);
  }
  static change(e) {
    return new Change(e);
  }
  static common(e) {
    return new Common(e);
  }
  static compress(e) {
    return new Compress(e);
  }
  static compressLogicalStructure(e) {
    return new CompressLogicalStructure(e);
  }
  static compressObjectStream(e) {
    return new CompressObjectStream(e);
  }
  static compression(e) {
    return new Compression(e);
  }
  static config(e) {
    return new Config(e);
  }
  static conformance(e) {
    return new Conformance(e);
  }
  static contentCopy(e) {
    return new ContentCopy(e);
  }
  static copies(e) {
    return new Copies(e);
  }
  static creator(e) {
    return new Creator(e);
  }
  static currentPage(e) {
    return new CurrentPage(e);
  }
  static data(e) {
    return new Data(e);
  }
  static debug(e) {
    return new Debug(e);
  }
  static defaultTypeface(e) {
    return new DefaultTypeface(e);
  }
  static destination(e) {
    return new Destination(e);
  }
  static documentAssembly(e) {
    return new DocumentAssembly(e);
  }
  static driver(e) {
    return new Driver(e);
  }
  static duplexOption(e) {
    return new DuplexOption(e);
  }
  static dynamicRender(e) {
    return new DynamicRender(e);
  }
  static embed(e) {
    return new Embed(e);
  }
  static encrypt(e) {
    return new config_Encrypt(e);
  }
  static encryption(e) {
    return new config_Encryption(e);
  }
  static encryptionLevel(e) {
    return new EncryptionLevel(e);
  }
  static enforce(e) {
    return new Enforce(e);
  }
  static equate(e) {
    return new Equate(e);
  }
  static equateRange(e) {
    return new EquateRange(e);
  }
  static exclude(e) {
    return new Exclude(e);
  }
  static excludeNS(e) {
    return new ExcludeNS(e);
  }
  static flipLabel(e) {
    return new FlipLabel(e);
  }
  static fontInfo(e) {
    return new config_FontInfo(e);
  }
  static formFieldFilling(e) {
    return new FormFieldFilling(e);
  }
  static groupParent(e) {
    return new GroupParent(e);
  }
  static ifEmpty(e) {
    return new IfEmpty(e);
  }
  static includeXDPContent(e) {
    return new IncludeXDPContent(e);
  }
  static incrementalLoad(e) {
    return new IncrementalLoad(e);
  }
  static incrementalMerge(e) {
    return new IncrementalMerge(e);
  }
  static interactive(e) {
    return new Interactive(e);
  }
  static jog(e) {
    return new Jog(e);
  }
  static labelPrinter(e) {
    return new LabelPrinter(e);
  }
  static layout(e) {
    return new Layout(e);
  }
  static level(e) {
    return new Level(e);
  }
  static linearized(e) {
    return new Linearized(e);
  }
  static locale(e) {
    return new Locale(e);
  }
  static localeSet(e) {
    return new LocaleSet(e);
  }
  static log(e) {
    return new Log(e);
  }
  static map(e) {
    return new MapElement(e);
  }
  static mediumInfo(e) {
    return new MediumInfo(e);
  }
  static message(e) {
    return new config_Message(e);
  }
  static messaging(e) {
    return new Messaging(e);
  }
  static mode(e) {
    return new Mode(e);
  }
  static modifyAnnots(e) {
    return new ModifyAnnots(e);
  }
  static msgId(e) {
    return new MsgId(e);
  }
  static nameAttr(e) {
    return new NameAttr(e);
  }
  static neverEmbed(e) {
    return new NeverEmbed(e);
  }
  static numberOfCopies(e) {
    return new NumberOfCopies(e);
  }
  static openAction(e) {
    return new OpenAction(e);
  }
  static output(e) {
    return new Output(e);
  }
  static outputBin(e) {
    return new OutputBin(e);
  }
  static outputXSL(e) {
    return new OutputXSL(e);
  }
  static overprint(e) {
    return new Overprint(e);
  }
  static packets(e) {
    return new Packets(e);
  }
  static pageOffset(e) {
    return new PageOffset(e);
  }
  static pageRange(e) {
    return new PageRange(e);
  }
  static pagination(e) {
    return new Pagination(e);
  }
  static paginationOverride(e) {
    return new PaginationOverride(e);
  }
  static part(e) {
    return new Part(e);
  }
  static pcl(e) {
    return new Pcl(e);
  }
  static pdf(e) {
    return new Pdf(e);
  }
  static pdfa(e) {
    return new Pdfa(e);
  }
  static permissions(e) {
    return new Permissions(e);
  }
  static pickTrayByPDFSize(e) {
    return new PickTrayByPDFSize(e);
  }
  static picture(e) {
    return new config_Picture(e);
  }
  static plaintextMetadata(e) {
    return new PlaintextMetadata(e);
  }
  static presence(e) {
    return new Presence(e);
  }
  static present(e) {
    return new Present(e);
  }
  static print(e) {
    return new Print(e);
  }
  static printHighQuality(e) {
    return new PrintHighQuality(e);
  }
  static printScaling(e) {
    return new PrintScaling(e);
  }
  static printerName(e) {
    return new PrinterName(e);
  }
  static producer(e) {
    return new Producer(e);
  }
  static ps(e) {
    return new Ps(e);
  }
  static range(e) {
    return new Range(e);
  }
  static record(e) {
    return new Record(e);
  }
  static relevant(e) {
    return new Relevant(e);
  }
  static rename(e) {
    return new Rename(e);
  }
  static renderPolicy(e) {
    return new RenderPolicy(e);
  }
  static runScripts(e) {
    return new RunScripts(e);
  }
  static script(e) {
    return new config_Script(e);
  }
  static scriptModel(e) {
    return new ScriptModel(e);
  }
  static severity(e) {
    return new Severity(e);
  }
  static silentPrint(e) {
    return new SilentPrint(e);
  }
  static staple(e) {
    return new Staple(e);
  }
  static startNode(e) {
    return new StartNode(e);
  }
  static startPage(e) {
    return new StartPage(e);
  }
  static submitFormat(e) {
    return new SubmitFormat(e);
  }
  static submitUrl(e) {
    return new SubmitUrl(e);
  }
  static subsetBelow(e) {
    return new SubsetBelow(e);
  }
  static suppressBanner(e) {
    return new SuppressBanner(e);
  }
  static tagged(e) {
    return new Tagged(e);
  }
  static template(e) {
    return new config_Template(e);
  }
  static templateCache(e) {
    return new TemplateCache(e);
  }
  static threshold(e) {
    return new Threshold(e);
  }
  static to(e) {
    return new To(e);
  }
  static trace(e) {
    return new Trace(e);
  }
  static transform(e) {
    return new Transform(e);
  }
  static type(e) {
    return new Type(e);
  }
  static uri(e) {
    return new Uri(e);
  }
  static validate(e) {
    return new config_Validate(e);
  }
  static validateApprovalSignatures(e) {
    return new ValidateApprovalSignatures(e);
  }
  static validationMessaging(e) {
    return new ValidationMessaging(e);
  }
  static version(e) {
    return new Version(e);
  }
  static versionControl(e) {
    return new VersionControl(e);
  }
  static viewerPreferences(e) {
    return new ViewerPreferences(e);
  }
  static webClient(e) {
    return new WebClient(e);
  }
  static whitespace(e) {
    return new Whitespace(e);
  }
  static window(e) {
    return new Window(e);
  }
  static xdc(e) {
    return new Xdc(e);
  }
  static xdp(e) {
    return new Xdp(e);
  }
  static xsl(e) {
    return new Xsl(e);
  }
  static zpl(e) {
    return new Zpl(e);
  }
}
const Lo = Js.connectionSet.id;
class ConnectionSet extends XFAObject {
  constructor(e) {
    super(Lo, "connectionSet", !0);
    this.wsdlConnection = new XFAObjectArray();
    this.xmlConnection = new XFAObjectArray();
    this.xsdConnection = new XFAObjectArray();
  }
}
class EffectiveInputPolicy extends XFAObject {
  constructor(e) {
    super(Lo, "effectiveInputPolicy");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class EffectiveOutputPolicy extends XFAObject {
  constructor(e) {
    super(Lo, "effectiveOutputPolicy");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class Operation extends StringObject {
  constructor(e) {
    super(Lo, "operation");
    this.id = e.id || "";
    this.input = e.input || "";
    this.name = e.name || "";
    this.output = e.output || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class RootElement extends StringObject {
  constructor(e) {
    super(Lo, "rootElement");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class SoapAction extends StringObject {
  constructor(e) {
    super(Lo, "soapAction");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class SoapAddress extends StringObject {
  constructor(e) {
    super(Lo, "soapAddress");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class connection_set_Uri extends StringObject {
  constructor(e) {
    super(Lo, "uri");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class WsdlAddress extends StringObject {
  constructor(e) {
    super(Lo, "wsdlAddress");
    this.id = e.id || "";
    this.name = e.name || "";
    this.use = e.use || "";
    this.usehref = e.usehref || "";
  }
}
class WsdlConnection extends XFAObject {
  constructor(e) {
    super(Lo, "wsdlConnection", !0);
    this.dataDescription = e.dataDescription || "";
    this.name = e.name || "";
    this.effectiveInputPolicy = null;
    this.effectiveOutputPolicy = null;
    this.operation = null;
    this.soapAction = null;
    this.soapAddress = null;
    this.wsdlAddress = null;
  }
}
class XmlConnection extends XFAObject {
  constructor(e) {
    super(Lo, "xmlConnection", !0);
    this.dataDescription = e.dataDescription || "";
    this.name = e.name || "";
    this.uri = null;
  }
}
class XsdConnection extends XFAObject {
  constructor(e) {
    super(Lo, "xsdConnection", !0);
    this.dataDescription = e.dataDescription || "";
    this.name = e.name || "";
    this.rootElement = null;
    this.uri = null;
  }
}
class ConnectionSetNamespace {
  static [Ks](e, t) {
    if (ConnectionSetNamespace.hasOwnProperty(e)) return ConnectionSetNamespace[e](t);
  }
  static connectionSet(e) {
    return new ConnectionSet(e);
  }
  static effectiveInputPolicy(e) {
    return new EffectiveInputPolicy(e);
  }
  static effectiveOutputPolicy(e) {
    return new EffectiveOutputPolicy(e);
  }
  static operation(e) {
    return new Operation(e);
  }
  static rootElement(e) {
    return new RootElement(e);
  }
  static soapAction(e) {
    return new SoapAction(e);
  }
  static soapAddress(e) {
    return new SoapAddress(e);
  }
  static uri(e) {
    return new connection_set_Uri(e);
  }
  static wsdlAddress(e) {
    return new WsdlAddress(e);
  }
  static wsdlConnection(e) {
    return new WsdlConnection(e);
  }
  static xmlConnection(e) {
    return new XmlConnection(e);
  }
  static xsdConnection(e) {
    return new XsdConnection(e);
  }
}
const _o = Js.datasets.id;
class datasets_Data extends XmlObject {
  constructor(e) {
    super(_o, "data", e);
  }
  [ws]() {
    return !0;
  }
}
class Datasets extends XFAObject {
  constructor(e) {
    super(_o, "datasets", !0);
    this.data = null;
    this.Signature = null;
  }
  [Ts](e) {
    const t = e[Fs];
    ("data" === t && e[vs] === _o || "Signature" === t && e[vs] === Js.signature.id) && (this[t] = e);
    this[Pn](e);
  }
}
class DatasetsNamespace {
  static [Ks](e, t) {
    if (DatasetsNamespace.hasOwnProperty(e)) return DatasetsNamespace[e](t);
  }
  static datasets(e) {
    return new Datasets(e);
  }
  static data(e) {
    return new datasets_Data(e);
  }
}
const jo = Js.localeSet.id;
class CalendarSymbols extends XFAObject {
  constructor(e) {
    super(jo, "calendarSymbols", !0);
    this.name = "gregorian";
    this.dayNames = new XFAObjectArray(2);
    this.eraNames = null;
    this.meridiemNames = null;
    this.monthNames = new XFAObjectArray(2);
  }
}
class CurrencySymbol extends StringObject {
  constructor(e) {
    super(jo, "currencySymbol");
    this.name = getStringOption(e.name, ["symbol", "isoname", "decimal"]);
  }
}
class CurrencySymbols extends XFAObject {
  constructor(e) {
    super(jo, "currencySymbols", !0);
    this.currencySymbol = new XFAObjectArray(3);
  }
}
class DatePattern extends StringObject {
  constructor(e) {
    super(jo, "datePattern");
    this.name = getStringOption(e.name, ["full", "long", "med", "short"]);
  }
}
class DatePatterns extends XFAObject {
  constructor(e) {
    super(jo, "datePatterns", !0);
    this.datePattern = new XFAObjectArray(4);
  }
}
class DateTimeSymbols extends ContentObject {
  constructor(e) {
    super(jo, "dateTimeSymbols");
  }
}
class Day extends StringObject {
  constructor(e) {
    super(jo, "day");
  }
}
class DayNames extends XFAObject {
  constructor(e) {
    super(jo, "dayNames", !0);
    this.abbr = getInteger({
      data: e.abbr,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.day = new XFAObjectArray(7);
  }
}
class Era extends StringObject {
  constructor(e) {
    super(jo, "era");
  }
}
class EraNames extends XFAObject {
  constructor(e) {
    super(jo, "eraNames", !0);
    this.era = new XFAObjectArray(2);
  }
}
class locale_set_Locale extends XFAObject {
  constructor(e) {
    super(jo, "locale", !0);
    this.desc = e.desc || "";
    this.name = "isoname";
    this.calendarSymbols = null;
    this.currencySymbols = null;
    this.datePatterns = null;
    this.dateTimeSymbols = null;
    this.numberPatterns = null;
    this.numberSymbols = null;
    this.timePatterns = null;
    this.typeFaces = null;
  }
}
class locale_set_LocaleSet extends XFAObject {
  constructor(e) {
    super(jo, "localeSet", !0);
    this.locale = new XFAObjectArray();
  }
}
class Meridiem extends StringObject {
  constructor(e) {
    super(jo, "meridiem");
  }
}
class MeridiemNames extends XFAObject {
  constructor(e) {
    super(jo, "meridiemNames", !0);
    this.meridiem = new XFAObjectArray(2);
  }
}
class Month extends StringObject {
  constructor(e) {
    super(jo, "month");
  }
}
class MonthNames extends XFAObject {
  constructor(e) {
    super(jo, "monthNames", !0);
    this.abbr = getInteger({
      data: e.abbr,
      defaultValue: 0,
      validate: e => 1 === e
    });
    this.month = new XFAObjectArray(12);
  }
}
class NumberPattern extends StringObject {
  constructor(e) {
    super(jo, "numberPattern");
    this.name = getStringOption(e.name, ["full", "long", "med", "short"]);
  }
}
class NumberPatterns extends XFAObject {
  constructor(e) {
    super(jo, "numberPatterns", !0);
    this.numberPattern = new XFAObjectArray(4);
  }
}
class NumberSymbol extends StringObject {
  constructor(e) {
    super(jo, "numberSymbol");
    this.name = getStringOption(e.name, ["decimal", "grouping", "percent", "minus", "zero"]);
  }
}
class NumberSymbols extends XFAObject {
  constructor(e) {
    super(jo, "numberSymbols", !0);
    this.numberSymbol = new XFAObjectArray(5);
  }
}
class TimePattern extends StringObject {
  constructor(e) {
    super(jo, "timePattern");
    this.name = getStringOption(e.name, ["full", "long", "med", "short"]);
  }
}
class TimePatterns extends XFAObject {
  constructor(e) {
    super(jo, "timePatterns", !0);
    this.timePattern = new XFAObjectArray(4);
  }
}
class TypeFace extends XFAObject {
  constructor(e) {
    super(jo, "typeFace", !0);
    this.name = "" | e.name;
  }
}
class TypeFaces extends XFAObject {
  constructor(e) {
    super(jo, "typeFaces", !0);
    this.typeFace = new XFAObjectArray();
  }
}