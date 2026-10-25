Fq = N({
    "cn-tables.gen.js"() {
      Zg = 48, ln = a((e, t = 0) => {
        const r = new Int32Array(e.length);
        for (let o = 0; o < e.length; o++) r[o] = e.charCodeAt(o) - Zg - t;
        return r;
      }, "U"), Pm = a(e => {
        const t = new Int32Array(e.length + 1);
        for (let r = 0; r < e.length; r++) t[r + 1] = t[r] + e[r];
        return t;
      }, "PS"), ha = a(e => {
        const t = new Int32Array(e.length);
        let r = 0;
        for (let o = 0; o < e.length; o++) {
          const n = e.charCodeAt(o) - Zg;
          r += n >>> 1 ^ -(n & 1), t[o] = r;
        }
        return t;
      }, "DZ"), KA = 386, WA = [], Ya = Pm(ln("E0500002005282000000002000150000020021820000011200000003022202000300004200120000200420001200021200301200010400162000010000220021010:2192001200220012000220012000200200200400010200040000000000400200108200110100000022010313000162002000020020012020080213000228200000000082000000000120002000120020020040101020300130001001010")), $A = Pm(ln(":11111111211111119311546544411119731869:671397415686432441111111111161114151214313433415:78311132233313187211117221449443411141111151152226611131111112212518142224214215421421542142424242516171151615616347111111111197911327451111111111111111111113134714133513411111311111111111111111111112444411111342312715245411117:3")), YA = "@containerabcdefghinlmoprstunderlineviawzccentlignnimatespectuto-colsrowsaglorightnessckdrop-sisbcontrastfiltergrayscalehue-rotateinvertopacityslurrightnessaturateepia-coniclinearpositionradialsizeockurrderttom-belrstxyespacing-xyaretoursorlnt-umnsendspantartainentrasteividerop-shadowurationcorationlay-xyasendillexontromlter-featuresstretchapr-xyayscaleidow-colsrowsue-rotatedentlinesetvert-beringsxyeshadoweiadingftnest-clamp-imageabein-lrstxyskx--b-coniclpositionrsizet-x-y-fromto-fromto-inearfromto-fromto-adialfromto-fromtofromtofromtofromtoblockhinlinew-screenesblockhinlinewbjectpacityrutlinederigin-offsetbelrstxyesrspective-originaceholderioghtng-offsettateundedw-xyz-belrstlreseslr-endspantartaturatecepiahizekewpace-taleroll-xyz-barmpbelrstxyesbelrstxyes-thumbrackadowrink-xyxyartrokeabextora-shadowpckingnsformitionlate-xyz-offsetill-changeoom", XA = (() => {
        const e = Ya.length - 1,
          t = new Int32Array(e);
        for (let n = e - 1; n >= 0; n--) {
          let i = 1,
            c = n + 1;
          for (let s = Ya[n]; s < Ya[n + 1]; s++) i += t[c], c += t[c];
          t[n] = i;
        }
        const r = new Int32Array(Ya[e]);
        let o = 0;
        for (let n = 0; n < e; n++) {
          let i = n + 1;
          for (let c = Ya[n]; c < Ya[n + 1]; c++) r[o++] = i, i += t[i];
        }
        return r;
      })(), qA = ln("02000000000000900<=0?000B000F00F00\u014FI0J0LNPRTVX0000]_a00000000000000000000000rst0000000z\u014F00000000000\x85\u014F000\x880000\u014F000000\x900000\x970000000000000000000000000000000000000000000000000000\xCB000000000000000000000\xDE000000000000000000\xF00000000\xF80\xF9\xFA\xFB\xFC\xFD\xFE\xFF\u0100\u0101\u0102\u0103\u0104\u0105\u0106000000000000000000000000000000000000000000\u01270\u0128\u012A00000000000000000000\u013C\u013D00000\u016C000000", 1), ZA = Pm(ln("123333359346463635126536711576")), QA = ln("93203242332583253248325D>E?F@03263243255B:032523853:0325B:8GA032542H<C=12727B:0328432553;D>E?3257D>032585:0325B:;0328B:032"), JA = ln("012113445661666666789111:5;;;;;;;;444;;;:62999<1161=62>>?61:21@ABCD4446996:64E:::;:?::64:F114GHHIHHHHIHH1HH1HH1HHHHHH::EEJ4444::EE4444441691;644444114244444:;K6666555555555555555999666664444444444444444444444226?6:66644L9M?D:111::::6DE199"), eP = ha("020200202020020020020020020020200200200200200200200002020202001003040106000200200200200200200200200200200200200200200200200200200200200200200200200200200200020020020020020020002020200202002002002002002002002002002020002002020020200220200200200200200200200200200200020020020000200020002000200200200020020020002000200200200020020202002020202000200200020022000200200020020002002000200220002002000200W0Z00020020002002020002002000200g0j0002002000200200020020002002000200200020020002000200002000002002002002002000200020000200002002002002002002002020020020200200200200200200200200202020020020020020020020020002002002020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020002002002002002002000200200200200200200200200200020202020002000200020002002002002000020200200"), tP = (() => {
        const e = new Int32Array(319).fill(-1),
          t = ha("02422242:222222242224222242442222222422222244442242226224222426222422442462222422622222222626222462242622422622422424242422222222422222222242422222222222222222622442224222222222222224424442262222222222222222222226224222424242422224422422422222"),
          r = ha("02222222222222222222202222222222222222222222221422222222222222222222222222222222222Y\\222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221422222222222222222222222222222222222222\u013F\u0142222222222222222222");
        for (let o = 0; o < t.length; o++) e[t[o]] = r[o];
        return e;
      })(), rP = "container |break-after- all auto avoid avoid-page column left page right|break-before- all auto avoid avoid-page column left page right|break-inside-a uto void void-column void-page|box-decoration- clone slice|box- border content| contents flow-root hidden table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row table-row-group| not-sr-only sr-only|float- end left none right start|clear- both end left none right start|isolat e ion-auto|overflow- auto clip hidden scroll visible|overflow-x- auto clip hidden scroll visible|overflow-y- auto clip hidden scroll visible|overscroll- auto contain none|overscroll-x- auto contain none|overscroll-y- auto contain none| absolute fixed relative static sticky| collapse invisible visible|justify- around baseline between center center-safe end end-safe evenly normal start stretch|justify-items- center center-safe end end-safe normal start stretch|justify-self- auto center center-safe end end-safe start stretch|items- baseline baseline-last center center-safe end end-safe start stretch|self- auto baseline baseline-last center center-safe end end-safe start stretch|place-content- around baseline between center center-safe end end-safe evenly start stretch|place-items- baseline center center-safe end end-safe start stretch|place-self- auto center center-safe end end-safe start stretch| antialiased subpixel-antialiased| italic not-italic|normal-nums |ordinal |slashed-zero | lining-nums oldstyle-nums| proportional-nums tabular-nums| diagonal-fractions stacked-fractions| no-underline overline| capitalize lowercase normal-case uppercase|truncate |whitespace- break-spaces normal nowrap pre pre-line pre-wrap|break- all keep normal words|wrap- anywhere break-word normal|hyphens- auto manual none|mix-blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay plus-darker plus-lighter saturation screen soft-light|table- auto fixed|caption- bottom top|backface- hidden visible|appearance- auto none|scheme- dark light light-dark normal only-dark only-light|field-sizing- content fixed|pointer-events- auto none|resize  -none -x -y|snap- align-none center end start|snap- always normal|snap- both none x y|snap- mandatory proximity|touch- auto manipulation none|touch-pan- left right x|touch-pan- down up y|touch-pinch-zoom |select- all auto none text|forced-color-adjust- auto none|x-button |x-engagement-button | normal size| baseline bottom middle sub super text-bottom text-top top| bounce none ping pulse spin| auto square video| auto fr max min px|none | auto full px| fixed local scroll|clip- border content padding text|origin- border content padding| bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| no-repeat repeat repeat-round repeat-space repeat-x repeat-y| auto contain cover| gradient-to-b gradient-to-bl gradient-to-br gradient-to-l gradient-to-r gradient-to-t gradient-to-tl gradient-to-tr none|blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay saturation screen soft-light|to- b bl br l r t tl tr| auto dvh fit full lh lvh max min px screen svh| dashed dotted double hidden none solid| collapse separate|px |auto |full | content none strict| inline-size size|layout |paint |style | around baseline between center center-safe end end-safe evenly normal start stretch| alias all-scroll auto cell col-resize context-menu copy crosshair default e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out| dashed dotted double solid wavy| auto from-font|reverse |initial | in in-out initial linear out| col col-reverse row row-reverse| nowrap wrap wrap-reverse| auto initial none| black bold extrabold extralight light medium normal semibold thin| condensed expanded extra-condensed extra-expanded normal semi-condensed semi-expanded ultra-condensed ultra-expanded|flow- col col-dense dense row row-dense| none subgrid| auto dvh dvw fit full lh lvh lvw max min px screen svh svw| block flex grid table| auto dvw fit full lvw max min px screen svw| loose none normal px relaxed snug tight|through |item | inside outside| decimal disc none| auto px| clip-border clip-content clip-fill clip-padding clip-stroke clip-view no-clip| add exclude intersect subtract| alpha luminance match|origin- border content fill padding stroke view|type- alpha luminance| circle ellipse| closest-corner closest-side farthest-corner farthest-side|at- bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| dvh fit full lh lvh max min none px screen svh| auto dvh dvw fit full lh lvh lvw max min none px screen svh svw| dvw fit full lvw max min none px screen svw| auto dvh dvw fit full lvh lvw max min none prose px svh svw| auto dvh dvw fit full lvh lvw max min none px screen svh svw| contain cover fill none scale-down| first last none| distant dramatic midrange near none normal|inset | chat full legacy none xxs|3d | auto smooth|gutter- auto both stable| auto none thin| inner none| auto dvh dvw fit full lvh lvw max min px svh svw| base body headline1 headline2 subtext1 subtext2 subtext3 title1 title2 title3 title4| center end justify left right start| clip ellipsis| balance nowrap pretty wrap| normal tight tighter wide wider widest| cpu gpu none| 3d flat| all colors none opacity shadow transform| discrete normal| full px| auto dvh dvw fit full lvh lvw max min px screen svh svw| auto contents scroll transform".split("|").map(e => {
        const t = e.split(" "),
          r = t.shift();
        for (let o = 0; o < t.length; o++) t[o] = r + t[o];
        return t;
      }), Qg = ha("000000000000000000000000000000000000000000000000000000000000000262242:6@200000006:240B428:4422400002046044222426220026642642462026224222824220022400000000\\00N222422242222222224062242222222422226264222422222222222222442804222422222222222222222222220<4<0204260002444020204224422"), oP = ha("\u026022222222222222222222222222222222222222222222222222222222222222\u02D94222226>\u02BA22\u02BB\u02BE\u02BB2\u02BC\u02BB42\u02B82\u029722>621422\u027A222\u027D\u0280\u027B\u027E\u027B\u027E22\u027542222\u026C2\u026B26622\u025C\u0257244\u01B8\u01B5222]d24242\u01D6\u01D3\u019A\xC8\u022F2263\u022C\u0229\u022C2222222\u01E7222222222222222222\u01C6\u01C12\u01C2\u01B92222222422222\u01A0\u019522222222222222222222144\u016A\u016722\u0166\u0163222222222222222222222\u013C2\u013568\u012A\u0127\u012A\u0265\u01704\u0124\xAF\xB2\u0121822\u0118\u0115\u01182\u01172222622"), nP = ha("0222222222222222222222222222222222222222222222222222222222222222222202022222222222EH2200IL021042222Y\\222IL0cf2e10j2222U00X202[^2y0000120|{~\x7F\x8222\x85\x88\x87:22|22222222222G000q\x86OVI00000}\x9A2\x9B>40000\x8C\x9DB00000I\xA8\xA9000\xAC00000000000000\x8D021M\xAE\xAD00\xB0\x93000000000000000000000\x96222\x9BHGHa1\xBA222\xBF2\xC02222\xC9\xCC000\xAD\xB02\xB1"), Jg = new Int32Array(1052), e0 = new Int32Array(1052), t0 = new Int32Array(1052), yd = "", Sd = new Int32Array(1068);
      {
        const e = new Map();
        let t = 0,
          r = 0;
        for (let o = 0; o < Qg.length; o++) for (const n of rP[nP[o]]) {
          let i = e.get(n);
          i === void 0 && (i = t++, e.set(n, i), Sd[i * 2] = yd.length, Sd[i * 2 + 1] = n.length, yd += n), Jg[r] = Qg[o], e0[r] = oP[o], t0[r] = i, r++;
        }
      }
      aP = ha("0b2N:222@R>F@286\xA62@H2D266226FB22B2>BD\\6N22222Z22262@222p"), iP = Pm(ln("1::24444432:442:44:44>222222:44:44213225111113111IA11114")), cP = ha("2\x8A4A;33N=C@H4A;33N=C@<27;83:;8393NQ:3NQ\u02B4222\u02CD\xBA\u0174\u017D2R2=18c\u01B4\xC5\u0147\x9C=c\u011E\xDBC1\u0188\u01DD\u0208:\u012725=11D3A@4=<1;1DEr25;11B3?<6;:371BCn9@7=<8192>2E121@9@EHE@9>2T25511<398454131<=V25511<398454131<=\x84\u01A7N\u017E2\u0114\xE9242L222290000f22500{E\u01F3\u02145\u01E322\u0118B9@7=<8192>2E1\u012B\u0240\x99P\xFDB9@7=<8192>2E1\u014F000\u01D8222"), sP = ln("\u0133"), mP = ln("\x97"), lP = ln("1"), uP = "* ** after backdrop before details-content file first-letter first-line marker placeholder selection", dP = {
        GROUP_COUNT: KA,
        customValidatorNames: WA,
        edgeStart: Ya,
        labelStart: $A,
        labelText: YA,
        edgeTarget: XA,
        nodeGroup: qA,
        nodeVlist: tP,
        vlistPat: ZA,
        vlistOps: QA,
        vlistRef: JA,
        vlistGroup: eP,
        litAnchor: Jg,
        litGroup: e0,
        litPool: t0,
        poolOffsets: Sd,
        poolText: yd,
        adjGid: aP,
        adjStart: iP,
        adjTgt: cP,
        patGid: sP,
        patTgt: mP,
        postfixLookupGroups: lP,
        orderSensitiveModifiers: uP
      };
    }
  }),
  _e,
  Tr = N({
    "cn.js"() {
      Lq(), Fq(), _e = GA(dP);
    }
  })