let Te = {
          slant: [.25, .25, .25],
          space: [0, 0, 0],
          stretch: [0, 0, 0],
          shrink: [0, 0, 0],
          xHeight: [.431, .431, .431],
          quad: [1, 1.171, 1.472],
          extraSpace: [0, 0, 0],
          num1: [.677, .732, .925],
          num2: [.394, .384, .387],
          num3: [.444, .471, .504],
          denom1: [.686, .752, 1.025],
          denom2: [.345, .344, .532],
          sup1: [.413, .503, .504],
          sup2: [.363, .431, .404],
          sup3: [.289, .286, .294],
          sub1: [.15, .143, .2],
          sub2: [.247, .286, .4],
          supDrop: [.386, .353, .494],
          subDrop: [.05, .071, .1],
          delim1: [2.39, 1.7, 1.98],
          delim2: [1.01, 1.157, 1.42],
          axisHeight: [.25, .25, .25],
          defaultRuleThickness: [.04, .049, .049],
          bigOpSpacing1: [.111, .111, .111],
          bigOpSpacing2: [.166, .166, .166],
          bigOpSpacing3: [.2, .2, .2],
          bigOpSpacing4: [.6, .611, .611],
          bigOpSpacing5: [.1, .143, .143],
          sqrtRuleThickness: [.04, .04, .04],
          ptPerEm: [10, 10, 10],
          doubleRuleSep: [.2, .2, .2],
          arrayRuleWidth: [.04, .04, .04],
          fboxsep: [.3, .3, .3],
          fboxrule: [.04, .04, .04]
        },
        jt = {
          Å: "A",
          Ð: "D",
          Þ: "o",
          å: "a",
          ð: "d",
          þ: "o",
          А: "A",
          Б: "B",
          В: "B",
          Г: "F",
          Д: "A",
          Е: "E",
          Ж: "K",
          З: "3",
          И: "N",
          Й: "N",
          К: "K",
          Л: "N",
          М: "M",
          Н: "H",
          О: "O",
          П: "N",
          Р: "P",
          С: "C",
          Т: "T",
          У: "y",
          Ф: "O",
          Х: "X",
          Ц: "U",
          Ч: "h",
          Ш: "W",
          Щ: "W",
          Ъ: "B",
          Ы: "X",
          Ь: "B",
          Э: "3",
          Ю: "X",
          Я: "R",
          а: "a",
          б: "b",
          в: "a",
          г: "r",
          д: "y",
          е: "e",
          ж: "m",
          з: "e",
          и: "n",
          й: "n",
          к: "n",
          л: "n",
          м: "m",
          н: "n",
          о: "o",
          п: "n",
          р: "p",
          с: "c",
          т: "o",
          у: "y",
          ф: "b",
          х: "x",
          ц: "n",
          ч: "n",
          ш: "w",
          щ: "w",
          ъ: "a",
          ы: "m",
          ь: "a",
          э: "e",
          ю: "m",
          я: "r"
        };
      function jn(t, e) {
        H0[t] = e;
      }
      function lt(t, e, r) {
        if (!H0[e]) throw new Error("Font metrics not found for font: " + e + ".");
        let n = t.charCodeAt(0),
          s = H0[e][n];
        if (!s && t[0] in jt && (n = jt[t[0]].charCodeAt(0), s = H0[e][n]), !s && r === "text" && Pt(n) && (s = H0[e][77]), s) return {
          depth: s[0],
          height: s[1],
          italic: s[2],
          skew: s[3],
          width: s[4]
        };
      }
      let it = {};
      function Xn(t) {
        let e;
        if (t >= 5 ? e = 0 : t >= 3 ? e = 1 : e = 2, !it[e]) {
          let r = it[e] = {
            cssEmPerMu: Te.quad[e] / 18
          };
          for (let n in Te) Te.hasOwnProperty(n) && (r[n] = Te[n][e]);
        }
        return it[e];
      }
      let Yn = {
          bin: 1,
          close: 1,
          inner: 1,
          open: 1,
          punct: 1,
          rel: 1
        },
        Zn = {
          "accent-token": 1,
          mathord: 1,
          "op-token": 1,
          spacing: 1,
          textord: 1
        },
        Be = {
          math: {},
          text: {}
        };
      var i0 = Be;
      function l(t, e, r, n, s, o) {
        Be[t][s] = {
          font: e,
          group: r,
          replace: n
        }, o && n && (Be[t][n] = Be[t][s]);
      }
      let i = "math",
        S = "text",
        c = "main",
        d = "ams",
        e0 = "accent-token",
        D = "bin",
        k0 = "close",
        ae = "inner",
        I = "mathord",
        a0 = "op-token",
        A0 = "open",
        be = "punct",
        f = "rel",
        G0 = "spacing",
        g = "textord";
      l(i, c, f, "\u2261", "\\equiv", !0), l(i, c, f, "\u227A", "\\prec", !0), l(i, c, f, "\u227B", "\\succ", !0), l(i, c, f, "\u223C", "\\sim", !0), l(i, c, f, "\u22A5", "\\perp"), l(i, c, f, "\u2AAF", "\\preceq", !0), l(i, c, f, "\u2AB0", "\\succeq", !0), l(i, c, f, "\u2243", "\\simeq", !0), l(i, c, f, "\u2223", "\\mid", !0), l(i, c, f, "\u226A", "\\ll", !0), l(i, c, f, "\u226B", "\\gg", !0), l(i, c, f, "\u224D", "\\asymp", !0), l(i, c, f, "\u2225", "\\parallel"), l(i, c, f, "\u22C8", "\\bowtie", !0), l(i, c, f, "\u2323", "\\smile", !0), l(i, c, f, "\u2291", "\\sqsubseteq", !0), l(i, c, f, "\u2292", "\\sqsupseteq", !0), l(i, c, f, "\u2250", "\\doteq", !0), l(i, c, f, "\u2322", "\\frown", !0), l(i, c, f, "\u220B", "\\ni", !0), l(i, c, f, "\u221D", "\\propto", !0), l(i, c, f, "\u22A2", "\\vdash", !0), l(i, c, f, "\u22A3", "\\dashv", !0), l(i, c, f, "\u220B", "\\owns"), l(i, c, be, ".", "\\ldotp"), l(i, c, be, "\u22C5", "\\cdotp"), l(i, c, be, "\u22C5", "\xB7"), l(S, c, g, "\u22C5", "\xB7"), l(i, c, g, "#", "\\#"), l(S, c, g, "#", "\\#"), l(i, c, g, "&", "\\&"), l(S, c, g, "&", "\\&"), l(i, c, g, "\u2135", "\\aleph", !0), l(i, c, g, "\u2200", "\\forall", !0), l(i, c, g, "\u210F", "\\hbar", !0), l(i, c, g, "\u2203", "\\exists", !0), l(i, c, g, "\u2207", "\\nabla", !0), l(i, c, g, "\u266D", "\\flat", !0), l(i, c, g, "\u2113", "\\ell", !0), l(i, c, g, "\u266E", "\\natural", !0), l(i, c, g, "\u2663", "\\clubsuit", !0), l(i, c, g, "\u2118", "\\wp", !0), l(i, c, g, "\u266F", "\\sharp", !0), l(i, c, g, "\u2662", "\\diamondsuit", !0), l(i, c, g, "\u211C", "\\Re", !0), l(i, c, g, "\u2661", "\\heartsuit", !0), l(i, c, g, "\u2111", "\\Im", !0), l(i, c, g, "\u2660", "\\spadesuit", !0), l(i, c, g, "\xA7", "\\S", !0), l(S, c, g, "\xA7", "\\S"), l(i, c, g, "\xB6", "\\P", !0), l(S, c, g, "\xB6", "\\P"), l(i, c, g, "\u2020", "\\dag"), l(S, c, g, "\u2020", "\\dag"), l(S, c, g, "\u2020", "\\textdagger"), l(i, c, g, "\u2021", "\\ddag"), l(S, c, g, "\u2021", "\\ddag"), l(S, c, g, "\u2021", "\\textdaggerdbl"), l(i, c, k0, "\u23B1", "\\rmoustache", !0), l(i, c, A0, "\u23B0", "\\lmoustache", !0), l(i, c, k0, "\u27EF", "\\rgroup", !0), l(i, c, A0, "\u27EE", "\\lgroup", !0), l(i, c, D, "\u2213", "\\mp", !0), l(i, c, D, "\u2296", "\\ominus", !0), l(i, c, D, "\u228E", "\\uplus", !0), l(i, c, D, "\u2293", "\\sqcap", !0), l(i, c, D, "\u2217", "\\ast"), l(i, c, D, "\u2294", "\\sqcup", !0), l(i, c, D, "\u25EF", "\\bigcirc", !0), l(i, c, D, "\u2219", "\\bullet", !0), l(i, c, D, "\u2021", "\\ddagger"), l(i, c, D, "\u2240", "\\wr", !0), l(i, c, D, "\u2A3F", "\\amalg"), l(i, c, D, "&", "\\And"), l(i, c, f, "\u27F5", "\\longleftarrow", !0), l(i, c, f, "\u21D0", "\\Leftarrow", !0), l(i, c, f, "\u27F8", "\\Longleftarrow", !0), l(i, c, f, "\u27F6", "\\longrightarrow", !0), l(i, c, f, "\u21D2", "\\Rightarrow", !0), l(i, c, f, "\u27F9", "\\Longrightarrow", !0), l(i, c, f, "\u2194", "\\leftrightarrow", !0), l(i, c, f, "\u27F7", "\\longleftrightarrow", !0), l(i, c, f, "\u21D4", "\\Leftrightarrow", !0), l(i, c, f, "\u27FA", "\\Longleftrightarrow", !0), l(i, c, f, "\u21A6", "\\mapsto", !0), l(i, c, f, "\u27FC", "\\longmapsto", !0), l(i, c, f, "\u2197", "\\nearrow", !0), l(i, c, f, "\u21A9", "\\hookleftarrow", !0), l(i, c, f, "\u21AA", "\\hookrightarrow", !0), l(i, c, f, "\u2198", "\\searrow", !0), l(i, c, f, "\u21BC", "\\leftharpoonup", !0), l(i, c, f, "\u21C0", "\\rightharpoonup", !0), l(i, c, f, "\u2199", "\\swarrow", !0), l(i, c, f, "\u21BD", "\\leftharpoondown", !0), l(i, c, f, "\u21C1", "\\rightharpoondown", !0), l(i, c, f, "\u2196", "\\nwarrow", !0), l(i, c, f, "\u21CC", "\\rightleftharpoons", !0), l(i, d, f, "\u226E", "\\nless", !0), l(i, d, f, "\uE010", "\\@nleqslant"), l(i, d, f, "\uE011", "\\@nleqq"), l(i, d, f, "\u2A87", "\\lneq", !0), l(i, d, f, "\u2268", "\\lneqq", !0), l(i, d, f, "\uE00C", "\\@lvertneqq"), l(i, d, f, "\u22E6", "\\lnsim", !0), l(i, d, f, "\u2A89", "\\lnapprox", !0), l(i, d, f, "\u2280", "\\nprec", !0), l(i, d, f, "\u22E0", "\\npreceq", !0), l(i, d, f, "\u22E8", "\\precnsim", !0), l(i, d, f, "\u2AB9", "\\precnapprox", !0), l(i, d, f, "\u2241", "\\nsim", !0), l(i, d, f, "\uE006", "\\@nshortmid"), l(i, d, f, "\u2224", "\\nmid", !0), l(i, d, f, "\u22AC", "\\nvdash", !0), l(i, d, f, "\u22AD", "\\nvDash", !0), l(i, d, f, "\u22EA", "\\ntriangleleft"), l(i, d, f, "\u22EC", "\\ntrianglelefteq", !0), l(i, d, f, "\u228A", "\\subsetneq", !0), l(i, d, f, "\uE01A", "\\@varsubsetneq"), l(i, d, f, "\u2ACB", "\\subsetneqq", !0), l(i, d, f, "\uE017", "\\@varsubsetneqq"), l(i, d, f, "\u226F", "\\ngtr", !0), l(i, d, f, "\uE00F", "\\@ngeqslant"), l(i, d, f, "\uE00E", "\\@ngeqq"), l(i, d, f, "\u2A88", "\\gneq", !0), l(i, d, f, "\u2269", "\\gneqq", !0), l(i, d, f, "\uE00D", "\\@gvertneqq"), l(i, d, f, "\u22E7", "\\gnsim", !0), l(i, d, f, "\u2A8A", "\\gnapprox", !0), l(i, d, f, "\u2281", "\\nsucc", !0), l(i, d, f, "\u22E1", "\\nsucceq", !0), l(i, d, f, "\u22E9", "\\succnsim", !0), l(i, d, f, "\u2ABA", "\\succnapprox", !0), l(i, d, f, "\u2246", "\\ncong", !0), l(i, d, f, "\uE007", "\\@nshortparallel"), l(i, d, f, "\u2226", "\\nparallel", !0), l(i, d, f, "\u22AF", "\\nVDash", !0), l(i, d, f, "\u22EB", "\\ntriangleright"), l(i, d, f, "\u22ED", "\\ntrianglerighteq", !0), l(i, d, f, "\uE018", "\\@nsupseteqq"), l(i, d, f, "\u228B", "\\supsetneq", !0), l(i, d, f, "\uE01B", "\\@varsupsetneq"), l(i, d, f, "\u2ACC", "\\supsetneqq", !0), l(i, d, f, "\uE019", "\\@varsupsetneqq"), l(i, d, f, "\u22AE", "\\nVdash", !0), l(i, d, f, "\u2AB5", "\\precneqq", !0), l(i, d, f, "\u2AB6", "\\succneqq", !0), l(i, d, f, "\uE016", "\\@nsubseteqq"), l(i, d, D, "\u22B4", "\\unlhd"), l(i, d, D, "\u22B5", "\\unrhd"), l(i, d, f, "\u219A", "\\nleftarrow", !0), l(i, d, f, "\u219B", "\\nrightarrow", !0), l(i, d, f, "\u21CD", "\\nLeftarrow", !0), l(i, d, f, "\u21CF", "\\nRightarrow", !0), l(i, d, f, "\u21AE", "\\nleftrightarrow", !0), l(i, d, f, "\u21CE", "\\nLeftrightarrow", !0), l(i, d, f, "\u25B3", "\\vartriangle"), l(i, d, g, "\u210F", "\\hslash"), l(i, d, g, "\u25BD", "\\triangledown"), l(i, d, g, "\u25CA", "\\lozenge"), l(i, d, g, "\u24C8", "\\circledS"), l(i, d, g, "\xAE", "\\circledR"), l(S, d, g, "\xAE", "\\circledR"), l(i, d, g, "\u2221", "\\measuredangle", !0), l(i, d, g, "\u2204", "\\nexists"), l(i, d, g, "\u2127", "\\mho"), l(i, d, g, "\u2132", "\\Finv", !0), l(i, d, g, "\u2141", "\\Game", !0), l(i, d, g, "\u2035", "\\backprime"), l(i, d, g, "\u25B2", "\\blacktriangle"), l(i, d, g, "\u25BC", "\\blacktriangledown"), l(i, d, g, "\u25A0", "\\blacksquare"), l(i, d, g, "\u29EB", "\\blacklozenge"), l(i, d, g, "\u2605", "\\bigstar"), l(i, d, g, "\u2222", "\\sphericalangle", !0), l(i, d, g, "\u2201", "\\complement", !0), l(i, d, g, "\xF0", "\\eth", !0), l(S, c, g, "\xF0", "\xF0"), l(i, d, g, "\u2571", "\\diagup"), l(i, d, g, "\u2572", "\\diagdown"), l(i, d, g, "\u25A1", "\\square"), l(i, d, g, "\u25A1", "\\Box"), l(i, d, g, "\u25CA", "\\Diamond"), l(i, d, g, "\xA5", "\\yen", !0), l(S, d, g, "\xA5", "\\yen", !0), l(i, d, g, "\u2713", "\\checkmark", !0), l(S, d, g, "\u2713", "\\checkmark"), l(i, d, g, "\u2136", "\\beth", !0), l(i, d, g, "\u2138", "\\daleth", !0), l(i, d, g, "\u2137", "\\gimel", !0), l(i, d, g, "\u03DD", "\\digamma", !0), l(i, d, g, "\u03F0", "\\varkappa"), l(i, d, A0, "\u250C", "\\@ulcorner", !0), l(i, d, k0, "\u2510", "\\@urcorner", !0), l(i, d, A0, "\u2514", "\\@llcorner", !0), l(i, d, k0, "\u2518", "\\@lrcorner", !0), l(i, d, f, "\u2266", "\\leqq", !0), l(i, d, f, "\u2A7D", "\\leqslant", !0), l(i, d, f, "\u2A95", "\\eqslantless", !0), l(i, d, f, "\u2272", "\\lesssim", !0), l(i, d, f, "\u2A85", "\\lessapprox", !0), l(i, d, f, "\u224A", "\\approxeq", !0), l(i, d, D, "\u22D6", "\\lessdot"), l(i, d, f, "\u22D8", "\\lll", !0), l(i, d, f, "\u2276", "\\lessgtr", !0), l(i, d, f, "\u22DA", "\\lesseqgtr", !0), l(i, d, f, "\u2A8B", "\\lesseqqgtr", !0), l(i, d, f, "\u2251", "\\doteqdot"), l(i, d, f, "\u2253", "\\risingdotseq", !0), l(i, d, f, "\u2252", "\\fallingdotseq", !0), l(i, d, f, "\u223D", "\\backsim", !0), l(i, d, f, "\u22CD", "\\backsimeq", !0), l(i, d, f, "\u2AC5", "\\subseteqq", !0), l(i, d, f, "\u22D0", "\\Subset", !0), l(i, d, f, "\u228F", "\\sqsubset", !0), l(i, d, f, "\u227C", "\\preccurlyeq", !0), l(i, d, f, "\u22DE", "\\curlyeqprec", !0), l(i, d, f, "\u227E", "\\precsim", !0), l(i, d, f, "\u2AB7", "\\precapprox", !0), l(i, d, f, "\u22B2", "\\vartriangleleft"), l(i, d, f, "\u22B4", "\\trianglelefteq"), l(i, d, f, "\u22A8", "\\vDash", !0), l(i, d, f, "\u22AA", "\\Vvdash", !0), l(i, d, f, "\u2323", "\\smallsmile"), l(i, d, f, "\u2322", "\\smallfrown"), l(i, d, f, "\u224F", "\\bumpeq", !0), l(i, d, f, "\u224E", "\\Bumpeq", !0), l(i, d, f, "\u2267", "\\geqq", !0), l(i, d, f, "\u2A7E", "\\geqslant", !0), l(i, d, f, "\u2A96", "\\eqslantgtr", !0), l(i, d, f, "\u2273", "\\gtrsim", !0), l(i, d, f, "\u2A86", "\\gtrapprox", !0), l(i, d, D, "\u22D7", "\\gtrdot"), l(i, d, f, "\u22D9", "\\ggg", !0), l(i, d, f, "\u2277", "\\gtrless", !0), l(i, d, f, "\u22DB", "\\gtreqless", !0), l(i, d, f, "\u2A8C", "\\gtreqqless", !0), l(i, d, f, "\u2256", "\\eqcirc", !0), l(i, d, f, "\u2257", "\\circeq", !0), l(i, d, f, "\u225C", "\\triangleq", !0), l(i, d, f, "\u223C", "\\thicksim"), l(i, d, f, "\u2248", "\\thickapprox"), l(i, d, f, "\u2AC6", "\\supseteqq", !0), l(i, d, f, "\u22D1", "\\Supset", !0), l(i, d, f, "\u2290", "\\sqsupset", !0), l(i, d, f, "\u227D", "\\succcurlyeq", !0), l(i, d, f, "\u22DF", "\\curlyeqsucc", !0), l(i, d, f, "\u227F", "\\succsim", !0), l(i, d, f, "\u2AB8", "\\succapprox", !0), l(i, d, f, "\u22B3", "\\vartriangleright"), l(i, d, f, "\u22B5", "\\trianglerighteq"), l(i, d, f, "\u22A9", "\\Vdash", !0), l(i, d, f, "\u2223", "\\shortmid"), l(i, d, f, "\u2225", "\\shortparallel"), l(i, d, f, "\u226C", "\\between", !0), l(i, d, f, "\u22D4", "\\pitchfork", !0), l(i, d, f, "\u221D", "\\varpropto"), l(i, d, f, "\u25C0", "\\blacktriangleleft"), l(i, d, f, "\u2234", "\\therefore", !0), l(i, d, f, "\u220D", "\\backepsilon"), l(i, d, f, "\u25B6", "\\blacktriangleright"), l(i, d, f, "\u2235", "\\because", !0), l(i, d, f, "\u22D8", "\\llless"), l(i, d, f, "\u22D9", "\\gggtr"), l(i, d, D, "\u22B2", "\\lhd"), l(i, d, D, "\u22B3", "\\rhd"), l(i, d, f, "\u2242", "\\eqsim", !0), l(i, c, f, "\u22C8", "\\Join"), l(i, d, f, "\u2251", "\\Doteq", !0), l(i, d, D, "\u2214", "\\dotplus", !0), l(i, d, D, "\u2216", "\\smallsetminus"), l(i, d, D, "\u22D2", "\\Cap", !0), l(i, d, D, "\u22D3", "\\Cup", !0), l(i, d, D, "\u2A5E", "\\doublebarwedge", !0), l(i, d, D, "\u229F", "\\boxminus", !0), l(i, d, D, "\u229E", "\\boxplus", !0), l(i, d, D, "\u22C7", "\\divideontimes", !0), l(i, d, D, "\u22C9", "\\ltimes", !0), l(i, d, D, "\u22CA", "\\rtimes", !0), l(i, d, D, "\u22CB", "\\leftthreetimes", !0), l(i, d, D, "\u22CC", "\\rightthreetimes", !0), l(i, d, D, "\u22CF", "\\curlywedge", !0), l(i, d, D, "\u22CE", "\\curlyvee", !0), l(i, d, D, "\u229D", "\\circleddash", !0), l(i, d, D, "\u229B", "\\circledast", !0), l(i, d, D, "\u22C5", "\\centerdot"), l(i, d, D, "\u22BA", "\\intercal", !0), l(i, d, D, "\u22D2", "\\doublecap"), l(i, d, D, "\u22D3", "\\doublecup"), l(i, d, D, "\u22A0", "\\boxtimes", !0), l(i, d, f, "\u21E2", "\\dashrightarrow", !0), l(i, d, f, "\u21E0", "\\dashleftarrow", !0), l(i, d, f, "\u21C7", "\\leftleftarrows", !0), l(i, d, f, "\u21C6", "\\leftrightarrows", !0), l(i, d, f, "\u21DA", "\\Lleftarrow", !0), l(i, d, f, "\u219E", "\\twoheadleftarrow", !0), l(i, d, f, "\u21A2", "\\leftarrowtail", !0), l(i, d, f, "\u21AB", "\\looparrowleft", !0), l(i, d, f, "\u21CB", "\\leftrightharpoons", !0), l(i, d, f, "\u21B6", "\\curvearrowleft", !0), l(i, d, f, "\u21BA", "\\circlearrowleft", !0), l(i, d, f, "\u21B0", "\\Lsh", !0), l(i, d, f, "\u21C8", "\\upuparrows", !0), l(i, d, f, "\u21BF", "\\upharpoonleft", !0), l(i, d, f, "\u21C3", "\\downharpoonleft", !0), l(i, c, f, "\u22B6", "\\origof", !0), l(i, c, f, "\u22B7", "\\imageof", !0), l(i, d, f, "\u22B8", "\\multimap", !0), l(i, d, f, "\u21AD", "\\leftrightsquigarrow", !0), l(i, d, f, "\u21C9", "\\rightrightarrows", !0), l(i, d, f, "\u21C4", "\\rightleftarrows", !0), l(i, d, f, "\u21A0", "\\twoheadrightarrow", !0), l(i, d, f, "\u21A3", "\\rightarrowtail", !0), l(i, d, f, "\u21AC", "\\looparrowright", !0), l(i, d, f, "\u21B7", "\\curvearrowright", !0), l(i, d, f, "\u21BB", "\\circlearrowright", !0), l(i, d, f, "\u21B1", "\\Rsh", !0), l(i, d, f, "\u21CA", "\\downdownarrows", !0), l(i, d, f, "\u21BE", "\\upharpoonright", !0), l(i, d, f, "\u21C2", "\\downharpoonright", !0), l(i, d, f, "\u21DD", "\\rightsquigarrow", !0), l(i, d, f, "\u21DD", "\\leadsto"), l(i, d, f, "\u21DB", "\\Rrightarrow", !0), l(i, d, f, "\u21BE", "\\restriction"), l(i, c, g, "\u2018", "`"), l(i, c, g, "$", "\\$"), l(S, c, g, "$", "\\$"), l(S, c, g, "$", "\\textdollar"), l(i, c, g, "%", "\\%"), l(S, c, g, "%", "\\%"), l(i, c, g, "_", "\\_"), l(S, c, g, "_", "\\_"), l(S, c, g, "_", "\\textunderscore"), l(i, c, g, "\u2220", "\\angle", !0), l(i, c, g, "\u221E", "\\infty", !0), l(i, c, g, "\u2032", "\\prime"), l(i, c, g, "\u25B3", "\\triangle"), l(i, c, g, "\u0393", "\\Gamma", !0), l(i, c, g, "\u0394", "\\Delta", !0), l(i, c, g, "\u0398", "\\Theta", !0), l(i, c, g, "\u039B", "\\Lambda", !0), l(i, c, g, "\u039E", "\\Xi", !0), l(i, c, g, "\u03A0", "\\Pi", !0), l(i, c, g, "\u03A3", "\\Sigma", !0), l(i, c, g, "\u03A5", "\\Upsilon", !0), l(i, c, g, "\u03A6", "\\Phi", !0), l(i, c, g, "\u03A8", "\\Psi", !0), l(i, c, g, "\u03A9", "\\Omega", !0), l(i, c, g, "A", "\u0391"), l(i, c, g, "B", "\u0392"), l(i, c, g, "E", "\u0395"), l(i, c, g, "Z", "\u0396"), l(i, c, g, "H", "\u0397"), l(i, c, g, "I", "\u0399"), l(i, c, g, "K", "\u039A"), l(i, c, g, "M", "\u039C"), l(i, c, g, "N", "\u039D"), l(i, c, g, "O", "\u039F"), l(i, c, g, "P", "\u03A1"), l(i, c, g, "T", "\u03A4"), l(i, c, g, "X", "\u03A7"), l(i, c, g, "\xAC", "\\neg", !0), l(i, c, g, "\xAC", "\\lnot"), l(i, c, g, "\u22A4", "\\top"), l(i, c, g, "\u22A5", "\\bot"), l(i, c, g, "\u2205", "\\emptyset"), l(i, d, g, "\u2205", "\\varnothing"), l(i, c, I, "\u03B1", "\\alpha", !0), l(i, c, I, "\u03B2", "\\beta", !0), l(i, c, I, "\u03B3", "\\gamma", !0), l(i, c, I, "\u03B4", "\\delta", !0), l(i, c, I, "\u03F5", "\\epsilon", !0), l(i, c, I, "\u03B6", "\\zeta", !0), l(i, c, I, "\u03B7", "\\eta", !0), l(i, c, I, "\u03B8", "\\theta", !0), l(i, c, I, "\u03B9", "\\iota", !0), l(i, c, I, "\u03BA", "\\kappa", !0), l(i, c, I, "\u03BB", "\\lambda", !0), l(i, c, I, "\u03BC", "\\mu", !0), l(i, c, I, "\u03BD", "\\nu", !0), l(i, c, I, "\u03BE", "\\xi", !0), l(i, c, I, "\u03BF", "\\omicron", !0), l(i, c, I, "\u03C0", "\\pi", !0), l(i, c, I, "\u03C1", "\\rho", !0), l(i, c, I, "\u03C3", "\\sigma", !0), l(i, c, I, "\u03C4", "\\tau", !0), l(i, c, I, "\u03C5", "\\upsilon", !0), l(i, c, I, "\u03D5", "\\phi", !0), l(i, c, I, "\u03C7", "\\chi", !0), l(i, c, I, "\u03C8", "\\psi", !0), l(i, c, I, "\u03C9", "\\omega", !0), l(i, c, I, "\u03B5", "\\varepsilon", !0), l(i, c, I, "\u03D1", "\\vartheta", !0), l(i, c, I, "\u03D6", "\\varpi", !0), l(i, c, I, "\u03F1", "\\varrho", !0), l(i, c, I, "\u03C2", "\\varsigma", !0), l(i, c, I, "\u03C6", "\\varphi", !0), l(i, c, D, "\u2217", "*", !0), l(i, c, D, "+", "+"), l(i, c, D, "\u2212", "-", !0), l(i, c, D, "\u22C5", "\\cdot", !0), l(i, c, D, "\u2218", "\\circ", !0), l(i, c, D, "\xF7", "\\div", !0), l(i, c, D, "\xB1", "\\pm", !0), l(i, c, D, "\xD7", "\\times", !0), l(i, c, D, "\u2229", "\\cap", !0), l(i, c, D, "\u222A", "\\cup", !0), l(i, c, D, "\u2216", "\\setminus", !0), l(i, c, D, "\u2227", "\\land"), l(i, c, D, "\u2228", "\\lor"), l(i, c, D, "\u2227", "\\wedge", !0), l(i, c, D, "\u2228", "\\vee", !0), l(i, c, g, "\u221A", "\\surd"), l(i, c, A0, "\u27E8", "\\langle", !0), l(i, c, A0, "\u2223", "\\lvert"), l(i, c, A0, "\u2225", "\\lVert"), l(i, c, k0, "?", "?"), l(i, c, k0, "!", "!"), l(i, c, k0, "\u27E9", "\\rangle", !0), l(i, c, k0, "\u2223", "\\rvert"), l(i, c, k0, "\u2225", "\\rVert"), l(i, c, f, "=", "="), l(i, c, f, ":", ":"), l(i, c, f, "\u2248", "\\approx", !0), l(i, c, f, "\u2245", "\\cong", !0), l(i, c, f, "\u2265", "\\ge"), l(i, c, f, "\u2265", "\\geq", !0), l(i, c, f, "\u2190", "\\gets"), l(i, c, f, ">", "\\gt", !0), l(i, c, f, "\u2208", "\\in", !0), l(i, c, f, "\uE020", "\\@not"), l(i, c, f, "\u2282", "\\subset", !0), l(i, c, f, "\u2283", "\\supset", !0), l(i, c, f, "\u2286", "\\subseteq", !0), l(i, c, f, "\u2287", "\\supseteq", !0), l(i, d, f, "\u2288", "\\nsubseteq", !0), l(i, d, f, "\u2289", "\\nsupseteq", !0), l(i, c, f, "\u22A8", "\\models"), l(i, c, f, "\u2190", "\\leftarrow", !0), l(i, c, f, "\u2264", "\\le"), l(i, c, f, "\u2264", "\\leq", !0), l(i, c, f, "<", "\\lt", !0), l(i, c, f, "\u2192", "\\rightarrow", !0), l(i, c, f, "\u2192", "\\to"), l(i, d, f, "\u2271", "\\ngeq", !0), l(i, d, f, "\u2270", "\\nleq", !0), l(i, c, G0, "\xA0", "\\ "), l(i, c, G0, "\xA0", "\\space"), l(i, c, G0, "\xA0", "\\nobreakspace"), l(S, c, G0, "\xA0", "\\ "), l(S, c, G0, "\xA0", " "), l(S, c, G0, "\xA0", "\\space"), l(S, c, G0, "\xA0", "\\nobreakspace"), l(i, c, G0, null, "\\nobreak"), l(i, c, G0, null, "\\allowbreak"), l(i, c, be, ",", ","), l(i, c, be, ";", ";"), l(i, d, D, "\u22BC", "\\barwedge", !0), l(i, d, D, "\u22BB", "\\veebar", !0), l(i, c, D, "\u2299", "\\odot", !0), l(i, c, D, "\u2295", "\\oplus", !0), l(i, c, D, "\u2297", "\\otimes", !0), l(i, c, g, "\u2202", "\\partial", !0), l(i, c, D, "\u2298", "\\oslash", !0), l(i, d, D, "\u229A", "\\circledcirc", !0), l(i, d, D, "\u22A1", "\\boxdot", !0), l(i, c, D, "\u25B3", "\\bigtriangleup"), l(i, c, D, "\u25BD", "\\bigtriangledown"), l(i, c, D, "\u2020", "\\dagger"), l(i, c, D, "\u22C4", "\\diamond"), l(i, c, D, "\u22C6", "\\star"), l(i, c, D, "\u25C3", "\\triangleleft"), l(i, c, D, "\u25B9", "\\triangleright"), l(i, c, A0, "{", "\\{"), l(S, c, g, "{", "\\{"), l(S, c, g, "{", "\\textbraceleft"), l(i, c, k0, "}", "\\}"), l(S, c, g, "}", "\\}"), l(S, c, g, "}", "\\textbraceright"), l(i, c, A0, "{", "\\lbrace"), l(i, c, k0, "}", "\\rbrace"), l(i, c, A0, "[", "\\lbrack", !0), l(S, c, g, "[", "\\lbrack", !0), l(i, c, k0, "]", "\\rbrack", !0), l(S, c, g, "]", "\\rbrack", !0), l(i, c, A0, "(", "\\lparen", !0), l(i, c, k0, ")", "\\rparen", !0), l(S, c, g, "<", "\\textless", !0), l(S, c, g, ">", "\\textgreater", !0), l(i, c, A0, "\u230A", "\\lfloor", !0), l(i, c, k0, "\u230B", "\\rfloor", !0), l(i, c, A0, "\u2308", "\\lceil", !0), l(i, c, k0, "\u2309", "\\rceil", !0), l(i, c, g, "\\", "\\backslash"), l(i, c, g, "\u2223", "|"), l(i, c, g, "\u2223", "\\vert"), l(S, c, g, "|", "\\textbar", !0), l(i, c, g, "\u2225", "\\|"), l(i, c, g, "\u2225", "\\Vert"), l(S, c, g, "\u2225", "\\textbardbl"), l(S, c, g, "~", "\\textasciitilde"), l(S, c, g, "\\", "\\textbackslash"), l(S, c, g, "^", "\\textasciicircum"), l(i, c, f, "\u2191", "\\uparrow", !0), l(i, c, f, "\u21D1", "\\Uparrow", !0), l(i, c, f, "\u2193", "\\downarrow", !0), l(i, c, f, "\u21D3", "\\Downarrow", !0), l(i, c, f, "\u2195", "\\updownarrow", !0), l(i, c, f, "\u21D5", "\\Updownarrow", !0), l(i, c, a0, "\u2210", "\\coprod"), l(i, c, a0, "\u22C1", "\\bigvee"), l(i, c, a0, "\u22C0", "\\bigwedge"), l(i, c, a0, "\u2A04", "\\biguplus"), l(i, c, a0, "\u22C2", "\\bigcap"), l(i, c, a0, "\u22C3", "\\bigcup"), l(i, c, a0, "\u222B", "\\int"), l(i, c, a0, "\u222B", "\\intop"), l(i, c, a0, "\u222C", "\\iint"), l(i, c, a0, "\u222D", "\\iiint"), l(i, c, a0, "\u220F", "\\prod"), l(i, c, a0, "\u2211", "\\sum"), l(i, c, a0, "\u2A02", "\\bigotimes"), l(i, c, a0, "\u2A01", "\\bigoplus"), l(i, c, a0, "\u2A00", "\\bigodot"), l(i, c, a0, "\u222E", "\\oint"), l(i, c, a0, "\u222F", "\\oiint"), l(i, c, a0, "\u2230", "\\oiiint"), l(i, c, a0, "\u2A06", "\\bigsqcup"), l(i, c, a0, "\u222B", "\\smallint"), l(S, c, ae, "\u2026", "\\textellipsis"), l(i, c, ae, "\u2026", "\\mathellipsis"), l(S, c, ae, "\u2026", "\\ldots", !0), l(i, c, ae, "\u2026", "\\ldots", !0), l(i, c, ae, "\u22EF", "\\@cdots", !0), l(i, c, ae, "\u22F1", "\\ddots", !0), l(i, c, g, "\u22EE", "\\varvdots"), l(S, c, g, "\u22EE", "\\varvdots"), l(i, c, e0, "\u02CA", "\\acute"), l(i, c, e0, "\u02CB", "\\grave"), l(i, c, e0, "\xA8", "\\ddot"), l(i, c, e0, "~", "\\tilde"), l(i, c, e0, "\u02C9", "\\bar"), l(i, c, e0, "\u02D8", "\\breve"), l(i, c, e0, "\u02C7", "\\check"), l(i, c, e0, "^", "\\hat"), l(i, c, e0, "\u20D7", "\\vec"), l(i, c, e0, "\u02D9", "\\dot"), l(i, c, e0, "\u02DA", "\\mathring"), l(i, c, I, "\uE131", "\\@imath"), l(i, c, I, "\uE237", "\\@jmath"), l(i, c, g, "\u0131", "\u0131"), l(i, c, g, "\u0237", "\u0237"), l(S, c, g, "\u0131", "\\i", !0), l(S, c, g, "\u0237", "\\j", !0), l(S, c, g, "\xDF", "\\ss", !0), l(S, c, g, "\xE6", "\\ae", !0), l(S, c, g, "\u0153", "\\oe", !0), l(S, c, g, "\xF8", "\\o", !0), l(S, c, g, "\xC6", "\\AE", !0), l(S, c, g, "\u0152", "\\OE", !0), l(S, c, g, "\xD8", "\\O", !0), l(S, c, e0, "\u02CA", "\\'"), l(S, c, e0, "\u02CB", "\\`"), l(S, c, e0, "\u02C6", "\\^"), l(S, c, e0, "\u02DC", "\\~"), l(S, c, e0, "\u02C9", "\\="), l(S, c, e0, "\u02D8", "\\u"), l(S, c, e0, "\u02D9", "\\."), l(S, c, e0, "\xB8", "\\c"), l(S, c, e0, "\u02DA", "\\r"), l(S, c, e0, "\u02C7", "\\v"), l(S, c, e0, "\xA8", '\\"'), l(S, c, e0, "\u02DD", "\\H"), l(S, c, e0, "\u25EF", "\\textcircled");
      let Xt = {
        "--": !0,
        "---": !0,
        "``": !0,
        "''": !0
      };
      l(S, c, g, "\u2013", "--", !0), l(S, c, g, "\u2013", "\\textendash"), l(S, c, g, "\u2014", "---", !0), l(S, c, g, "\u2014", "\\textemdash"), l(S, c, g, "\u2018", "`", !0), l(S, c, g, "\u2018", "\\textquoteleft"), l(S, c, g, "\u2019", "'", !0), l(S, c, g, "\u2019", "\\textquoteright"), l(S, c, g, "\u201C", "``", !0), l(S, c, g, "\u201C", "\\textquotedblleft"), l(S, c, g, "\u201D", "''", !0), l(S, c, g, "\u201D", "\\textquotedblright"), l(i, c, g, "\xB0", "\\degree", !0), l(S, c, g, "\xB0", "\\degree"), l(S, c, g, "\xB0", "\\textdegree", !0), l(i, c, g, "\xA3", "\\pounds"), l(i, c, g, "\xA3", "\\mathsterling", !0), l(S, c, g, "\xA3", "\\pounds"), l(S, c, g, "\xA3", "\\textsterling", !0), l(i, d, g, "\u2720", "\\maltese"), l(S, d, g, "\u2720", "\\maltese");
      let Yt = '0123456789/@."';
      for (let t = 0; t < Yt.length; t++) {
        let e = Yt.charAt(t);
        l(i, c, g, e, e);
      }
      let Zt = '0123456789!@*()-=+";:?/.,';
      for (let t = 0; t < Zt.length; t++) {
        let e = Zt.charAt(t);
        l(S, c, g, e, e);
      }
      let Ce = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
      for (let t = 0; t < Ce.length; t++) {
        let e = Ce.charAt(t);
        l(i, c, I, e, e), l(S, c, g, e, e);
      }
      l(i, d, g, "C", "\u2102"), l(S, d, g, "C", "\u2102"), l(i, d, g, "H", "\u210D"), l(S, d, g, "H", "\u210D"), l(i, d, g, "N", "\u2115"), l(S, d, g, "N", "\u2115"), l(i, d, g, "P", "\u2119"), l(S, d, g, "P", "\u2119"), l(i, d, g, "Q", "\u211A"), l(S, d, g, "Q", "\u211A"), l(i, d, g, "R", "\u211D"), l(S, d, g, "R", "\u211D"), l(i, d, g, "Z", "\u2124"), l(S, d, g, "Z", "\u2124"), l(i, c, I, "h", "\u210E"), l(S, c, I, "h", "\u210E");
      let R = "";
      for (let t = 0; t < Ce.length; t++) {
        let e = Ce.charAt(t);
        R = String.fromCharCode(55349, 56320 + t), l(i, c, I, e, R), l(S, c, g, e, R), R = String.fromCharCode(55349, 56372 + t), l(i, c, I, e, R), l(S, c, g, e, R), R = String.fromCharCode(55349, 56424 + t), l(i, c, I, e, R), l(S, c, g, e, R), R = String.fromCharCode(55349, 56580 + t), l(i, c, I, e, R), l(S, c, g, e, R), R = String.fromCharCode(55349, 56684 + t), l(i, c, I, e, R), l(S, c, g, e, R), R = String.fromCharCode(55349, 56736 + t), l(i, c, I, e, R), l(S, c, g, e, R), R = String.fromCharCode(55349, 56788 + t), l(i, c, I, e, R), l(S, c, g, e, R), R = String.fromCharCode(55349, 56840 + t), l(i, c, I, e, R), l(S, c, g, e, R), R = String.fromCharCode(55349, 56944 + t), l(i, c, I, e, R), l(S, c, g, e, R), t < 26 && (R = String.fromCharCode(55349, 56632 + t), l(i, c, I, e, R), l(S, c, g, e, R), R = String.fromCharCode(55349, 56476 + t), l(i, c, I, e, R), l(S, c, g, e, R));
      }
      R = "\u{1D55C}", l(i, c, I, "k", R), l(S, c, g, "k", R);
      for (let t = 0; t < 10; t++) {
        let e = t.toString();
        R = String.fromCharCode(55349, 57294 + t), l(i, c, I, e, R), l(S, c, g, e, R), R = String.fromCharCode(55349, 57314 + t), l(i, c, I, e, R), l(S, c, g, e, R), R = String.fromCharCode(55349, 57324 + t), l(i, c, I, e, R), l(S, c, g, e, R), R = String.fromCharCode(55349, 57334 + t), l(i, c, I, e, R), l(S, c, g, e, R);
      }
      let ot = "\xD0\xDE\xFE";
      for (let t = 0; t < ot.length; t++) {
        let e = ot.charAt(t);
        l(i, c, I, e, e), l(S, c, g, e, e);
      }