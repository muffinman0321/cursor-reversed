var Mn = class n {
  constructor(e) {
    this.logger = e;
    this.repositories = new Map();
    this.providerRegistration = P.workspace.registerControlProvider(n.id, this);
  }
  static {
    this.id = "git";
  }
  dispose() {
    this.providerRegistration.dispose();
  }
  getRegistrationSource() {
    return n.id;
  }
  addRepository(e, t) {
    this.repositories.set(e, t);
  }
  async getFullDiff(e, t) {
    this.logger.info(`Getting full diff for ${e} and ref ${t}`);
    let i = this.repositories.get(e);
    if (!i) return;
    let r = await i.fullDiff(t);
    return {
      changes: r.changes.map(o => ({
        diffText: o.diffText,
        change: {
          ...o.change,
          status: o.change.status
        }
      })),
      fullDiffText: r.fullDiffText
    };
  }
  async getDataframeSummary(e) {}
  appendCppTelem() {}
  appendCppTelemChunk() {}
  redact(e) {
    return e;
  }
  streamCpp() {}
  flushCpp() {
    return {
      type: "success",
      buffer: [],
      rangeToReplaceOneIndexed: void 0,
      cursorPredictionTarget: void 0,
      doneEdit: void 0
    };
  }
  cancelCpp() {}
  async tokenizeBPE(e, t) {}
  async getCppReport() {}
};
var Mi = ie(require("os")),
  X = ie(require("path")),
  c = require("vscode");
var pl = n => {
    n = 1831565813 + (n |= 0) | 0;
    let e = Math.imul(n ^ n >>> 15, 1 | n);
    return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
  },
  Ln = class {
    constructor(e) {
      this.dictionaries = void 0, this.length = void 0, this.separator = void 0, this.style = void 0, this.seed = void 0;
      let {
        length: t,
        separator: i,
        dictionaries: r,
        style: o,
        seed: s
      } = e;
      this.dictionaries = r, this.separator = i, this.length = t, this.style = o, this.seed = s;
    }
    generate() {
      if (!this.dictionaries) throw new Error('Cannot find any dictionary. Please provide at least one, or leave the "dictionary" field empty in the config object');
      if (this.length <= 0) throw new Error("Invalid length provided");
      if (this.length > this.dictionaries.length) throw new Error(`The length cannot be bigger than the number of dictionaries.
Length provided: ${this.length}. Number of dictionaries provided: ${this.dictionaries.length}`);
      let e = this.seed;
      return this.dictionaries.slice(0, this.length).reduce((t, i) => {
        let r;
        e ? (r = (s => {
          if (typeof s == "string") {
            let a = s.split("").map(u => u.charCodeAt(0)).reduce((u, d) => u + d, 1),
              l = Math.floor(Number(a));
            return pl(l);
          }
          return pl(s);
        })(e), e = 4294967296 * r) : r = Math.random();
        let o = i[Math.floor(r * i.length)] || "";
        if (this.style === "lowerCase") o = o.toLowerCase();else if (this.style === "capital") {
          let [s, ...a] = o.split("");
          o = s.toUpperCase() + a.join("");
        } else this.style === "upperCase" && (o = o.toUpperCase());
        return t ? `${t}${this.separator}${o}` : `${o}`;
      }, "");
    }
  },
  gl = {
    separator: "_",
    dictionaries: []
  },
  fl = n => {
    let e = [...(n && n.dictionaries || gl.dictionaries)],
      t = {
        ...gl,
        ...n,
        length: n && n.length || e.length,
        dictionaries: e
      };
    if (!n || !n.dictionaries || !n.dictionaries.length) throw new Error('A "dictionaries" array must be provided. This is a breaking change introduced starting from Unique Name Generator v4. Read more about the breaking change here: https://github.com/andreasonny83/unique-names-generator#migration-guide');
    return new Ln(t).generate();
  },
  yl = ["able", "above", "absent", "absolute", "abstract", "abundant", "academic", "acceptable", "accepted", "accessible", "accurate", "accused", "active", "actual", "acute", "added", "additional", "adequate", "adjacent", "administrative", "adorable", "advanced", "adverse", "advisory", "aesthetic", "afraid", "aggregate", "aggressive", "agreeable", "agreed", "agricultural", "alert", "alive", "alleged", "allied", "alone", "alright", "alternative", "amateur", "amazing", "ambitious", "amused", "ancient", "angry", "annoyed", "annual", "anonymous", "anxious", "appalling", "apparent", "applicable", "appropriate", "arbitrary", "architectural", "armed", "arrogant", "artificial", "artistic", "ashamed", "asleep", "assistant", "associated", "atomic", "attractive", "automatic", "autonomous", "available", "average", "awake", "aware", "awful", "awkward", "back", "bad", "balanced", "bare", "basic", "beautiful", "beneficial", "better", "bewildered", "big", "binding", "biological", "bitter", "bizarre", "blank", "blonde", "blushing", "boiling", "bold", "bored", "boring", "bottom", "brainy", "brave", "breakable", "breezy", "brief", "bright", "brilliant", "broad", "broken", "bumpy", "burning", "busy", "calm", "capable", "careful", "casual", "causal", "cautious", "central", "certain", "changing", "characteristic", "charming", "cheap", "cheerful", "chemical", "chief", "chilly", "chosen", "chronic", "chubby", "circular", "civic", "civil", "classic", "classical", "clean", "clear", "clever", "clinical", "close", "closed", "cloudy", "clumsy", "coastal", "cognitive", "coherent", "cold", "collective", "colorful", "colossal", "coloured", "colourful", "combined", "comfortable", "commercial", "common", "compact", "comparable", "comparative", "compatible", "competent", "competitive", "complete", "complex", "complicated", "comprehensive", "compulsory", "conceptual", "concerned", "concrete", "condemned", "confident", "confidential", "confused", "conscious", "conservation", "considerable", "consistent", "constant", "constitutional", "contemporary", "content", "continental", "continued", "continuing", "continuous", "controlled", "controversial", "convenient", "conventional", "convinced", "convincing", "cooing", "cool", "cooperative", "corporate", "correct", "corresponding", "costly", "courageous", "creative", "creepy", "criminal", "critical", "crooked", "crowded", "crucial", "crude", "cruel", "cuddly", "cultural", "curious", "curly", "current", "curved", "cute", "daily", "damaged", "damp", "dangerous", "dark", "dead", "deafening", "dear", "decent", "decisive", "deep", "defeated", "defensive", "defiant", "definite", "deliberate", "delicate", "delicious", "delighted", "delightful", "democratic", "dependent", "depressed", "desirable", "desperate", "detailed", "determined", "developed", "developing", "devoted", "different", "difficult", "digital", "diplomatic", "direct", "dirty", "disappointed", "disastrous", "disciplinary", "disgusted", "distant", "distinct", "distinctive", "distinguished", "disturbed", "disturbing", "diverse", "divine", "dizzy", "domestic", "dominant", "double", "doubtful", "drab", "dramatic", "dreadful", "driving", "dry", "dual", "due", "dull", "dusty", "dutch", "dying", "dynamic", "eager", "early", "eastern", "easy", "economic", "educational", "eerie", "effective", "efficient", "elaborate", "elated", "elderly", "eldest", "electoral", "electric", "electrical", "electronic", "elegant", "eligible", "embarrassed", "embarrassing", "emotional", "empirical", "empty", "enchanting", "encouraging", "endless", "energetic", "enormous", "enthusiastic", "entire", "entitled", "envious", "environmental", "equal", "equivalent", "essential", "established", "estimated", "ethical", "eventual", "everyday", "evident", "evil", "evolutionary", "exact", "excellent", "exceptional", "excess", "excessive", "excited", "exciting", "exclusive", "existing", "exotic", "expected", "expensive", "experienced", "experimental", "explicit", "extended", "extensive", "external", "extra", "extraordinary", "extreme", "exuberant", "faint", "fair", "faithful", "familiar", "famous", "fancy", "fantastic", "far", "fascinating", "fashionable", "fast", "fatal", "favourable", "favourite", "federal", "fellow", "few", "fierce", "final", "financial", "fine", "firm", "fiscal", "fit", "fixed", "flaky", "flat", "flexible", "fluffy", "fluttering", "flying", "following", "fond", "foolish", "foreign", "formal", "formidable", "forthcoming", "fortunate", "forward", "fragile", "frail", "frantic", "free", "frequent", "fresh", "friendly", "frightened", "front", "frozen", "full", "fun", "functional", "fundamental", "funny", "furious", "future", "fuzzy", "gastric", "general", "generous", "genetic", "gentle", "genuine", "geographical", "giant", "gigantic", "given", "glad", "glamorous", "gleaming", "global", "glorious", "golden", "good", "gorgeous", "gothic", "governing", "graceful", "gradual", "grand", "grateful", "greasy", "great", "grieving", "grim", "gross", "grotesque", "growing", "grubby", "grumpy", "guilty", "handsome", "happy", "hard", "harsh", "head", "healthy", "heavy", "helpful", "helpless", "hidden", "high", "hilarious", "hissing", "historic", "historical", "hollow", "holy", "homely", "hon", "honest", "horizontal", "horrible", "hostile", "hot", "huge", "human", "hungry", "hurt", "hushed", "husky", "icy", "ideal", "identical", "ideological", "ill", "illegal", "imaginative", "immediate", "immense", "implicit", "important", "impossible", "impressed", "impressive", "improved", "inadequate", "inc", "inclined", "increased", "increasing", "incredible", "independent", "indirect", "individual", "industrial", "inevitable", "influential", "informal", "inherent", "initial", "injured", "inland", "inner", "innocent", "innovative", "inquisitive", "instant", "institutional", "insufficient", "intact", "integral", "integrated", "intellectual", "intelligent", "intense", "intensive", "interested", "interesting", "interim", "interior", "intermediate", "internal", "international", "invisible", "involved", "irrelevant", "isolated", "itchy", "jealous", "jittery", "joint", "jolly", "joyous", "judicial", "juicy", "junior", "just", "keen", "key", "kind", "known", "labour", "large", "late", "latin", "lazy", "leading", "left", "legal", "legislative", "legitimate", "lengthy", "lesser", "level", "lexical", "liable", "light", "like", "likely", "limited", "linear", "linguistic", "liquid", "literary", "little", "live", "lively", "living", "local", "logical", "lonely", "long", "loose", "lost", "loud", "lovely", "low", "loyal", "ltd", "lucky", "mad", "magic", "magnetic", "magnificent", "main", "major", "mammoth", "managerial", "managing", "manual", "many", "marginal", "marine", "marked", "married", "marvellous", "mass", "massive", "mathematical", "mature", "maximum", "mean", "meaningful", "mechanical", "medical", "medieval", "melodic", "melted", "mental", "mere", "metropolitan", "mid", "middle", "mighty", "mild", "military", "miniature", "minimal", "minimum", "ministerial", "minor", "miserable", "misleading", "missing", "misty", "mixed", "moaning", "mobile", "moderate", "modern", "modest", "molecular", "monetary", "monthly", "moral", "motionless", "muddy", "multiple", "mushy", "musical", "mutual", "mysterious", "naked", "narrow", "nasty", "national", "natural", "naughty", "naval", "near", "nearby", "neat", "necessary", "negative", "neighbouring", "nervous", "net", "neutral", "new", "nice", "noble", "noisy", "normal", "northern", "nosy", "notable", "novel", "nuclear", "numerous", "nursing", "nutritious", "nutty", "obedient", "objective", "obliged", "obnoxious", "obvious", "occasional", "occupational", "odd", "official", "ok", "okay", "old", "only", "open", "operational", "opposite", "optimistic", "ordinary", "organic", "organisational", "original", "orthodox", "other", "outdoor", "outer", "outrageous", "outside", "outstanding", "overall", "overseas", "overwhelming", "painful", "pale", "panicky", "parallel", "parental", "parliamentary", "partial", "particular", "passing", "passive", "past", "patient", "payable", "peaceful", "peculiar", "perfect", "permanent", "persistent", "personal", "petite", "philosophical", "physical", "plain", "planned", "plastic", "pleasant", "pleased", "poised", "polite", "poor", "popular", "positive", "possible", "potential", "powerful", "practical", "precious", "precise", "preferred", "pregnant", "preliminary", "premier", "prepared", "present", "presidential", "pretty", "previous", "prickly", "primary", "prime", "principal", "printed", "prior", "private", "probable", "productive", "professional", "profitable", "profound", "progressive", "prominent", "promising", "proper", "proposed", "prospective", "protective", "proud", "provincial", "psychiatric", "psychological", "public", "puny", "pure", "purring", "puzzled", "quaint", "qualified", "quarrelsome", "querulous", "quick", "quickest", "quiet", "quintessential", "quixotic", "racial", "radical", "rainy", "random", "rapid", "rare", "raspy", "rational", "ratty", "raw", "ready", "real", "realistic", "rear", "reasonable", "recent", "reduced", "redundant", "regional", "registered", "regular", "regulatory", "related", "relative", "relaxed", "relevant", "reliable", "relieved", "religious", "reluctant", "remaining", "remarkable", "remote", "renewed", "representative", "repulsive", "required", "resident", "residential", "resonant", "respectable", "respective", "responsible", "resulting", "retail", "retired", "revolutionary", "rich", "ridiculous", "right", "rigid", "ripe", "rising", "rival", "roasted", "robust", "rolling", "romantic", "rotten", "rough", "round", "royal", "rubber", "rude", "ruling", "running", "rural", "sacred", "sad", "safe", "salty", "satisfactory", "satisfied", "scared", "scary", "scattered", "scientific", "scornful", "scrawny", "screeching", "secondary", "secret", "secure", "select", "selected", "selective", "selfish", "semantic", "senior", "sensible", "sensitive", "separate", "serious", "severe", "shaggy", "shaky", "shallow", "shared", "sharp", "sheer", "shiny", "shivering", "shocked", "short", "shrill", "shy", "sick", "significant", "silent", "silky", "silly", "similar", "simple", "single", "skilled", "skinny", "sleepy", "slight", "slim", "slimy", "slippery", "slow", "small", "smart", "smiling", "smoggy", "smooth", "social", "soft", "solar", "sole", "solid", "sophisticated", "sore", "sorry", "sound", "sour", "southern", "spare", "sparkling", "spatial", "special", "specific", "specified", "spectacular", "spicy", "spiritual", "splendid", "spontaneous", "sporting", "spotless", "spotty", "square", "squealing", "stable", "stale", "standard", "static", "statistical", "statutory", "steady", "steep", "sticky", "stiff", "still", "stingy", "stormy", "straight", "straightforward", "strange", "strategic", "strict", "striking", "striped", "strong", "structural", "stuck", "subjective", "subsequent", "substantial", "subtle", "successful", "successive", "sudden", "sufficient", "suitable", "sunny", "super", "superb", "superior", "supporting", "supposed", "supreme", "sure", "surprised", "surprising", "surrounding", "surviving", "suspicious", "sweet", "swift", "symbolic", "sympathetic", "systematic", "tall", "tame", "tart", "tasteless", "tasty", "technical", "technological", "teenage", "temporary", "tender", "tense", "terrible", "territorial", "testy", "then", "theoretical", "thick", "thin", "thorough", "thoughtful", "thoughtless", "thundering", "tight", "tiny", "tired", "top", "total", "tough", "toxic", "traditional", "tragic", "tremendous", "tricky", "tropical", "troubled", "typical", "ugliest", "ugly", "ultimate", "unable", "unacceptable", "unaware", "uncertain", "unchanged", "uncomfortable", "unconscious", "underground", "underlying", "unemployed", "uneven", "unexpected", "unfair", "unfortunate", "unhappy", "uniform", "uninterested", "unique", "united", "universal", "unknown", "unlikely", "unnecessary", "unpleasant", "unsightly", "unusual", "unwilling", "upper", "upset", "uptight", "urban", "urgent", "used", "useful", "useless", "usual", "vague", "valid", "valuable", "variable", "varied", "various", "varying", "vast", "verbal", "vertical", "very", "vicarious", "vicious", "victorious", "violent", "visible", "visiting", "visual", "vital", "vitreous", "vivacious", "vivid", "vocal", "vocational", "voiceless", "voluminous", "voluntary", "vulnerable", "wandering", "warm", "wasteful", "watery", "weak", "wealthy", "weary", "wee", "weekly", "weird", "welcome", "well", "western", "wet", "whispering", "whole", "wicked", "wide", "widespread", "wild", "wilful", "willing", "willowy", "wily", "wise", "wispy", "wittering", "witty", "wonderful", "wooden", "working", "worldwide", "worried", "worrying", "worthwhile", "worthy", "written", "wrong", "xenacious", "xenial", "xenogeneic", "xeric", "xerothermic", "yabbering", "yammering", "yappiest", "yappy", "yawning", "yearling", "yearning", "yeasty", "yelling", "yelping", "yielding", "yodelling", "young", "youngest", "youthful", "ytterbic", "yucky", "yummy", "zany", "zealous", "zeroth", "zestful", "zesty", "zippy", "zonal", "zoophagous", "zygomorphic", "zygotic"],
  bl = ["aardvark", "aardwolf", "albatross", "alligator", "alpaca", "amphibian", "anaconda", "angelfish", "anglerfish", "ant", "anteater", "antelope", "antlion", "ape", "aphid", "armadillo", "asp", "baboon", "badger", "bandicoot", "barnacle", "barracuda", "basilisk", "bass", "bat", "bear", "beaver", "bedbug", "bee", "beetle", "bird", "bison", "blackbird", "boa", "boar", "bobcat", "bobolink", "bonobo", "bovid", "bug", "butterfly", "buzzard", "camel", "canid", "canidae", "capybara", "cardinal", "caribou", "carp", "cat", "caterpillar", "catfish", "catshark", "cattle", "centipede", "cephalopod", "chameleon", "cheetah", "chickadee", "chicken", "chimpanzee", "chinchilla", "chipmunk", "cicada", "clam", "clownfish", "cobra", "cockroach", "cod", "condor", "constrictor", "coral", "cougar", "cow", "coyote", "crab", "crane", "crawdad", "crayfish", "cricket", "crocodile", "crow", "cuckoo", "damselfly", "deer", "dingo", "dinosaur", "dog", "dolphin", "donkey", "dormouse", "dove", "dragon", "dragonfly", "duck", "eagle", "earthworm", "earwig", "echidna", "eel", "egret", "elephant", "elk", "emu", "ermine", "falcon", "felidae", "ferret", "finch", "firefly", "fish", "flamingo", "flea", "fly", "flyingfish", "fowl", "fox", "frog", "galliform", "gamefowl", "gayal", "gazelle", "gecko", "gerbil", "gibbon", "giraffe", "goat", "goldfish", "goose", "gopher", "gorilla", "grasshopper", "grouse", "guan", "guanaco", "guineafowl", "gull", "guppy", "haddock", "halibut", "hamster", "hare", "harrier", "hawk", "hedgehog", "heron", "herring", "hippopotamus", "hookworm", "hornet", "horse", "hoverfly", "hummingbird", "hyena", "iguana", "impala", "jackal", "jaguar", "jay", "jellyfish", "junglefowl", "kangaroo", "kingfisher", "kite", "kiwi", "koala", "koi", "krill", "ladybug", "lamprey", "landfowl", "lark", "leech", "lemming", "lemur", "leopard", "leopon", "limpet", "lion", "lizard", "llama", "lobster", "locust", "loon", "louse", "lungfish", "lynx", "macaw", "mackerel", "magpie", "mammal", "manatee", "mandrill", "marlin", "marmoset", "marmot", "marsupial", "marten", "mastodon", "meadowlark", "meerkat", "mink", "minnow", "mite", "mockingbird", "mole", "mollusk", "mongoose", "monkey", "moose", "mosquito", "moth", "mouse", "mule", "muskox", "narwhal", "newt", "nightingale", "ocelot", "octopus", "opossum", "orangutan", "orca", "ostrich", "otter", "owl", "ox", "panda", "panther", "parakeet", "parrot", "parrotfish", "partridge", "peacock", "peafowl", "pelican", "penguin", "perch", "pheasant", "pig", "pigeon", "pike", "pinniped", "piranha", "planarian", "platypus", "pony", "porcupine", "porpoise", "possum", "prawn", "primate", "ptarmigan", "puffin", "puma", "python", "quail", "quelea", "quokka", "rabbit", "raccoon", "rat", "rattlesnake", "raven", "reindeer", "reptile", "rhinoceros", "roadrunner", "rodent", "rook", "rooster", "roundworm", "sailfish", "salamander", "salmon", "sawfish", "scallop", "scorpion", "seahorse", "shark", "sheep", "shrew", "shrimp", "silkworm", "silverfish", "skink", "skunk", "sloth", "slug", "smelt", "snail", "snake", "snipe", "sole", "sparrow", "spider", "spoonbill", "squid", "squirrel", "starfish", "stingray", "stoat", "stork", "sturgeon", "swallow", "swan", "swift", "swordfish", "swordtail", "tahr", "takin", "tapir", "tarantula", "tarsier", "termite", "tern", "thrush", "tick", "tiger", "tiglon", "toad", "tortoise", "toucan", "trout", "tuna", "turkey", "turtle", "tyrannosaurus", "unicorn", "urial", "vicuna", "viper", "vole", "vulture", "wallaby", "walrus", "warbler", "wasp", "weasel", "whale", "whippet", "whitefish", "wildcat", "wildebeest", "wildfowl", "wolf", "wolverine", "wombat", "woodpecker", "worm", "wren", "xerinae", "yak", "zebra"],
  Cl = ["amaranth", "amber", "amethyst", "apricot", "aqua", "aquamarine", "azure", "beige", "black", "blue", "blush", "bronze", "brown", "chocolate", "coffee", "copper", "coral", "crimson", "cyan", "emerald", "fuchsia", "gold", "gray", "green", "harlequin", "indigo", "ivory", "jade", "lavender", "lime", "magenta", "maroon", "moccasin", "olive", "orange", "peach", "pink", "plum", "purple", "red", "rose", "salmon", "sapphire", "scarlet", "silver", "tan", "teal", "tomato", "turquoise", "violet", "white", "yellow"];
var Nr = class {
  static generate(e = {}) {
    let t = e.min || 1,
      i = e.max || 999;
    if (e.length) {
      let r = Math.pow(10, e.length);
      return t = r / 10, i = r - 1, [`${Math.floor(Math.random() * (i - t)) + t}`];
    }
    return [`${Math.floor(Math.random() * (i - t)) + t}`];
  }
};
var ft = require("vscode");
function Fr(n, e, t) {
  let i = [],
    r = 0;
  for (let o of t) {
    let s = o.originalEndLineNumber === 0,
      a = o.modifiedEndLineNumber === 0,
      l = s ? o.originalStartLineNumber : o.originalStartLineNumber - 1,
      u = 0;
    if (a && o.originalEndLineNumber === n.lineCount && (l -= 1, u = n.lineAt(l).range.end.character), i.push(n.getText(new ft.Range(r, 0, l, u))), !a) {
      let d = o.modifiedStartLineNumber - 1,
        h = 0;
      s && o.originalStartLineNumber === n.lineCount && (d -= 1, h = e.lineAt(d).range.end.character), i.push(e.getText(new ft.Range(d, h, o.modifiedEndLineNumber, 0)));
    }
    r = s ? o.originalStartLineNumber : o.originalEndLineNumber;
  }
  return i.push(n.getText(new ft.Range(r, 0, n.lineCount, 0))), i.join("");
}
function Hn(n, e) {
  let t = n.map(r => {
    let o = e.lineAt(r.start.line),
      s = e.lineAt(r.end.line);
    return new ft.Range(o.range.start, s.range.end);
  });
  t.sort((r, o) => r.start.line - o.start.line);
  let i = t.reduce((r, o) => {
    if (r.length === 0) return r.push(o), r;
    let [s, ...a] = r,
      l = o.intersection(s);
    return l ? [l, ...a] : o.start.line === s.end.line + 1 ? [new ft.Range(s.start, o.end), ...a] : [o, ...r];
  }, []);
  return i.reverse(), i;
}
function Ur(n, e) {
  return e.modifiedEndLineNumber === 0 ? e.modifiedStartLineNumber === 0 ? new ft.Range(n.lineAt(e.modifiedStartLineNumber).range.end, n.lineAt(e.modifiedStartLineNumber).range.start) : n.lineCount === e.modifiedStartLineNumber ? new ft.Range(n.lineAt(e.modifiedStartLineNumber - 1).range.end, n.lineAt(e.modifiedStartLineNumber - 1).range.end) : new ft.Range(n.lineAt(e.modifiedStartLineNumber - 1).range.end, n.lineAt(e.modifiedStartLineNumber).range.start) : new ft.Range(n.lineAt(e.modifiedStartLineNumber - 1).range.start, n.lineAt(e.modifiedEndLineNumber - 1).range.end);
}
function Nn(n, e, t) {
  let i = Ur(n, e),
    r = t.intersection(i);
  if (!r) return null;
  if (e.modifiedEndLineNumber === 0) return e;
  {
    let o = r.start.line + 1,
      s = r.end.line + 1;
    if (e.originalEndLineNumber - e.originalStartLineNumber === e.modifiedEndLineNumber - e.modifiedStartLineNumber) {
      let a = o - e.modifiedStartLineNumber,
        l = s - o;
      return {
        originalStartLineNumber: e.originalStartLineNumber + a,
        originalEndLineNumber: e.originalStartLineNumber + a + l,
        modifiedStartLineNumber: o,
        modifiedEndLineNumber: s
      };
    } else return {
      originalStartLineNumber: e.originalStartLineNumber,
      originalEndLineNumber: e.originalEndLineNumber,
      modifiedStartLineNumber: o,
      modifiedEndLineNumber: s
    };
  }
}
function wl(n) {
  return {
    modifiedStartLineNumber: n.originalStartLineNumber,
    modifiedEndLineNumber: n.originalEndLineNumber,
    originalStartLineNumber: n.modifiedStartLineNumber,
    originalEndLineNumber: n.modifiedEndLineNumber
  };
}
function _i(n) {
  return n.changes.map(e => {
    let t, i, r, o;
    return e.original.startLineNumber === e.original.endLineNumberExclusive ? (t = e.original.startLineNumber - 1, i = 0) : (t = e.original.startLineNumber, i = e.original.endLineNumberExclusive - 1), e.modified.startLineNumber === e.modified.endLineNumberExclusive ? (r = e.modified.startLineNumber - 1, o = 0) : (r = e.modified.startLineNumber, o = e.modified.endLineNumberExclusive - 1), {
      originalStartLineNumber: t,
      originalEndLineNumber: i,
      modifiedStartLineNumber: r,
      modifiedEndLineNumber: o
    };
  });
}
function vl(n) {
  return n.diffInformation?.find(e => e.original && et(e.original) && He(e.original).ref === "HEAD" && e.modified && et(e.modified) && He(e.modified).ref === "");
}
function li(n) {
  return Gn(n, "~") ?? Gn(n, "");
}
function Fn(n) {
  return Gn(n, "HEAD");
}
function Gn(n, e) {
  return n.diffInformation?.find(t => t.original && et(t.original) && He(t.original).ref === e);
}
var le = require("vscode");
var Rl = 20,
  Ye = class n extends le.TimelineItem {
    static is(e) {
      return e instanceof n;
    }
    constructor(e, t, i, r, o, s) {
      let a = i.indexOf(`
`),
        l = a !== -1 ? `${i.substring(0, a)} \u2026` : i;
      super(l, r), this.ref = e, this.previousRef = t, this.message = i, this.id = o, this.contextValue = s;
    }
    get shortRef() {
      return this.shortenRef(this.ref);
    }
    get shortPreviousRef() {
      return this.shortenRef(this.previousRef);
    }
    setItemDetails(e, t, i, r, o, s, a, l, u, d = []) {
      this.tooltip = new le.MarkdownString("", !0), this.tooltip.isTrusted = !0;
      let h = r ? `![${o}](${r}|width=${Rl},height=${Rl})` : "$(account)";
      if (s) {
        let p = le.l10n.t("Email");
        this.tooltip.appendMarkdown(`${h} [**${o}**](mailto:${s} "${p} ${o}")`);
      } else this.tooltip.appendMarkdown(`${h} **${o}**`);
      if (this.tooltip.appendMarkdown(`, $(history) ${a}

`), this.tooltip.appendMarkdown(`${l}

`), u) {
        this.tooltip.appendMarkdown(`---

`);
        let p = [];
        u.insertions && p.push(`<span style="color:var(--vscode-scmGraph-historyItemHoverAdditionsForeground);">${u.insertions === 1 ? le.l10n.t("{0} insertion{1}", u.insertions, "(+)") : le.l10n.t("{0} insertions{1}", u.insertions, "(+)")}</span>`), u.deletions && p.push(`<span style="color:var(--vscode-scmGraph-historyItemHoverDeletionsForeground);">${u.deletions === 1 ? le.l10n.t("{0} deletion{1}", u.deletions, "(-)") : le.l10n.t("{0} deletions{1}", u.deletions, "(-)")}</span>`), this.tooltip.appendMarkdown(`${p.join(", ")}

`);
      }
      if (t && i && (this.tooltip.appendMarkdown(`---

`), this.tooltip.appendMarkdown(`[\`$(git-commit) ${i} \`](command:git.viewCommit?${encodeURIComponent(JSON.stringify([e, t]))} "${le.l10n.t("Open Commit")}")`), this.tooltip.appendMarkdown("&nbsp;"), this.tooltip.appendMarkdown(`[$(copy)](command:git.copyContentToClipboard?${encodeURIComponent(JSON.stringify(t))} "${le.l10n.t("Copy Commit Hash")}")`), d.length > 0)) {
        this.tooltip.appendMarkdown("&nbsp;&nbsp;|&nbsp;&nbsp;");
        let p = d.map(f => `[${f.title}](command:${f.command}?${encodeURIComponent(JSON.stringify([...(f.arguments ?? []), t]))} "${f.tooltip}")`);
        this.tooltip.appendMarkdown(p.join("&nbsp;"));
      }
    }
    shortenRef(e) {
      return e === "" || e === "~" || e === "HEAD" ? e : e.endsWith("^") ? `${e.substr(0, 8)}^` : e.substr(0, 8);
    }
  },
  Oi = class {
    constructor(e, t) {
      this.model = e;
      this.commands = t;
      this._onDidChange = new le.EventEmitter();
      this.id = "git-history";
      this.label = le.l10n.t("Git History");
      this.disposable = le.Disposable.from(e.onDidOpenRepository(this.onRepositoriesChanged, this), le.workspace.onDidChangeConfiguration(this.onConfigurationChanged, this)), e.repositories.length && this.ensureProviderRegistration();
    }
    get onDidChange() {
      return this._onDidChange.event;
    }
    dispose() {
      this.providerDisposable?.dispose(), this.disposable.dispose();
    }
    async provideTimeline(e, t, i) {
      let r = this.model.getRepository(e);
      if (!r) return this.repoDisposable?.dispose(), this.repoOperationDate = void 0, this.repo = void 0, {
        items: []
      };
      this.repo?.root !== r.root && (this.repoDisposable?.dispose(), this.repo = r, this.repoOperationDate = new Date(), this.repoDisposable = le.Disposable.from(r.onDidChangeRepository(M => this.onRepositoryChanged(r, M)), r.onDidRunGitStatus(() => this.onRepositoryStatusChanged(r)), r.onDidRunOperation(M => this.onRepositoryOperationRun(r, M))));
      let o;
      if (t.limit !== void 0 && typeof t.limit != "number") try {
        let M = await this.model.git.exec(r.root, ["rev-list", "--count", `${t.limit.id}..`, "--", e.fsPath]);
        M.exitCode || (o = Number(M.stdout) + 2);
      } catch {
        o = void 0;
      } else o = t.limit === void 0 ? void 0 : t.limit + 1;
      await oi();
      let s = await r.logFile(e, {
          maxEntries: o,
          hash: t.cursor,
          follow: !0,
          shortStats: !0
        }),
        a = s.length ? {
          cursor: o === void 0 ? void 0 : s.length >= o ? s[s.length - 1]?.hash : void 0
        } : void 0;
      o !== void 0 && s.length >= o && s.splice(s.length - 1, 1);
      let l = new Intl.DateTimeFormat(le.env.language, {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "numeric",
          minute: "numeric"
        }),
        u = le.workspace.getConfiguration("git", le.Uri.file(r.root)),
        d = u.get("timeline.date"),
        h = u.get("timeline.showAuthor"),
        p = u.get("timeline.showUncommitted"),
        f = u.get("commitShortHashLength") ?? 7,
        y = le.l10n.t("Open Comparison"),
        C = await r.getEmptyTree(),
        S = await r.getUnpublishedCommits(),
        k = await Br(this.model, r),
        G = {
          commits: s.map(M => ({
            hash: M.hash,
            authorName: M.authorName,
            authorEmail: M.authorEmail
          })),
          size: 20
        },
        I = await ni(this.model, r, G),
        x = [];
      for (let M = 0; M < s.length; M++) {
        let H = s[M],
          W = d === "authored" ? H.authorDate : H.commitDate,
          _ = Gt(H.message),
          $ = s[M + 1]?.hash ?? C,
          q = new Ye(H.hash, $, _, W?.getTime() ?? 0, H.hash, "git:file:commit");
        q.iconPath = new le.ThemeIcon("git-commit"), h && (q.description = H.authorName);
        let E = S.has(H.hash) ? [] : k,
          oe = (await si(this.model, r, _)) ?? _;
        q.setItemDetails(e, H.hash, ht(H.hash, f, !1), I?.get(H.hash), H.authorName, H.authorEmail, l.format(W), oe, H.shortStat, E);
        let ne = this.commands.resolveTimelineOpenDiffCommand(q, e);
        ne && (q.command = {
          title: y,
          command: ne.command,
          arguments: ne.arguments
        }), x.push(q);
      }
      if (t.cursor === void 0) {
        let M = le.l10n.t("You"),
          H = r.indexGroup.resourceStates.find(W => W.resourceUri.fsPath === e.fsPath);
        if (H) {
          let W = this.repoOperationDate ?? new Date(),
            _ = new Ye("~", "HEAD", le.l10n.t("Staged Changes"), W.getTime(), "index", "git:file:index");
          _.iconPath = new le.ThemeIcon("git-commit"), _.description = "", _.setItemDetails(e, void 0, void 0, void 0, M, void 0, l.format(W), Q.getStatusText(H.type));
          let $ = this.commands.resolveTimelineOpenDiffCommand(_, e);
          $ && (_.command = {
            title: y,
            command: $.command,
            arguments: $.arguments
          }), x.splice(0, 0, _);
        }
        if (p) {
          let W = r.workingTreeGroup.resourceStates.find(_ => _.resourceUri.fsPath === e.fsPath);
          if (W) {
            let _ = new Date(),
              $ = new Ye("", H ? "~" : "HEAD", le.l10n.t("Uncommitted Changes"), _.getTime(), "working", "git:file:working");
            $.iconPath = new le.ThemeIcon("circle-outline"), $.description = "", $.setItemDetails(e, void 0, void 0, void 0, M, void 0, l.format(_), Q.getStatusText(W.type));
            let q = this.commands.resolveTimelineOpenDiffCommand($, e);
            q && ($.command = {
              title: y,
              command: q.command,
              arguments: q.arguments
            }), x.splice(0, 0, $);
          }
        }
      }
      return {
        items: x,
        paging: a
      };
    }
    ensureProviderRegistration() {
      this.providerDisposable === void 0 && (this.providerDisposable = le.workspace.registerTimelineProvider(["file", "git", "vscode-remote", "vscode-local-history"], this));
    }
    onConfigurationChanged(e) {
      (e.affectsConfiguration("git.timeline.date") || e.affectsConfiguration("git.timeline.showAuthor") || e.affectsConfiguration("git.timeline.showUncommitted")) && this.fireChanged();
    }
    onRepositoriesChanged(e) {
      this.ensureProviderRegistration(), this.fireChanged();
    }
    onRepositoryChanged(e, t) {
      this.fireChanged();
    }
    onRepositoryStatusChanged(e) {
      le.workspace.getConfiguration("git.timeline").get("showUncommitted") === !0 && this.fireChanged();
    }
    onRepositoryOperationRun(e, t) {
      !t.error && !t.operation.readOnly && t.operation.kind !== "Status" && (this.repoOperationDate = new Date(), this.fireChanged());
    }
    fireChanged() {
      this._onDidChange.fire(void 0);
    }
  };
b([ot(500)], Oi.prototype, "fireChanged", 1);
async function Un(n = {}) {
  return Lt.getAPI().pickRemoteSource(n);
}
async function El(n) {
  return Lt.getAPI().getRemoteSourceActions(n);
}
function qd(n) {
  let e = c.l10n.t('Use Git LFS (git lfs track "<path>"), and remove the file from every commit in the push, not only the latest (git rm --cached <path> && git commit --amend, or git filter-repo --strip-blobs-bigger-than 100M).');
  return n.length === 0 ? c.l10n.t("Can't push refs to remote. A file exceeds Origin's file size limit of 100 MB. {0}", e) : n.length === 1 ? c.l10n.t("Can't push refs to remote. {0} exceeds Origin's file size limit of 100 MB. {1}", n[0], e) : c.l10n.t("Can't push refs to remote. These files exceed Origin's file size limit of 100 MB: {0}. {1}", n.join(", "), e);
}