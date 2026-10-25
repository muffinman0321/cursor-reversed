function sef() {
  if (Mdl) return o6t;
  Mdl = 1, Object.defineProperty(o6t, "__esModule", {
    value: !0
  }), o6t.styleq = void 0;
  var e = new WeakMap(),
    t = "$$css";
  function n(r) {
    var s, o, a;
    return r != null && (s = r.disableCache === !0, o = r.disableMix === !0, a = r.transform), function () {
      for (var l = [], u = "", h = null, p = "", g = s ? null : e, f = new Array(arguments.length), v = 0; v < arguments.length; v++) f[v] = arguments[v];
      for (; f.length > 0;) {
        var b = f.pop();
        if (!(b == null || b === !1)) {
          if (Array.isArray(b)) {
            for (var y = 0; y < b.length; y++) f.push(b[y]);
            continue;
          }
          var w = a != null ? a(b) : b;
          if (w.$$css != null) {
            var E = "";
            if (g != null && g.has(w)) {
              var x = g.get(w);
              x != null && (E = x[0], p = x[2], l.push.apply(l, x[1]), g = x[3]);
            } else {
              var A = [];
              for (var M in w) {
                var D = w[M];
                if (M === t) {
                  var L = w[M];
                  L !== !0 && (p = p ? L + "; " + p : L);
                  continue;
                }
                typeof D == "string" || D === null ? l.includes(M) || (l.push(M), g != null && A.push(M), typeof D == "string" && (E += E ? " " + D : D)) : console.error("styleq: ".concat(M, " typeof ").concat(String(D), ' is not "string" or "null".'));
              }
              if (g != null) {
                var O = new WeakMap();
                g.set(w, [E, A, p, O]), g = O;
              }
            }
            E && (u = u ? E + " " + u : E);
          } else if (o) h == null && (h = {}), h = Object.assign({}, w, h);else {
            var F = null;
            for (var H in w) {
              var B = w[H];
              B !== void 0 && (l.includes(H) || (B != null && (h == null && (h = {}), F == null && (F = {}), F[H] = B), l.push(H), g = null));
            }
            F != null && (h = Object.assign(F, h));
          }
        }
      }
      var G = [u, h, p];
      return G;
    };
  }
  var i = o6t.styleq = n();
  return i.factory = n, o6t;
}
function Pn(...e) {
  const [t, n, i] = Ddl.styleq(e),
    r = {};
  return t != null && t !== "" && (r.className = t), n != null && Object.keys(n).length > 0 && (r.style = n), i != null && i !== "" && (r["data-style-src"] = i), r;
}
var o6t,
  Mdl,
  Ddl,
  oef,
  Ac = W({
    "stylex.js"() {
      I(), o6t = {}, Ddl = sef(), oef = Object.freeze({});
    }
  });
function Pdl(e) {
  var t,
    n,
    i = "";
  if (typeof e == "string" || typeof e == "number") i += e;else if (typeof e == "object") if (Array.isArray(e)) {
    var r = e.length;
    for (t = 0; t < r; t++) e[t] && (n = Pdl(e[t])) && (i && (i += " "), i += n);
  } else for (n in e) e[n] && (i && (i += " "), i += n);
  return i;
}
function tfs() {
  for (var e, t, n = 0, i = "", r = arguments.length; n < r; n++) (e = arguments[n]) && (t = Pdl(e)) && (i && (i += " "), i += t);
  return i;
}
var Ldl = W({
  "clsx.js"() {
    I();
  }
});
function ri(...e) {
  return tfs(e);
}
var Tf = W({
  "cn.js"() {
    "use strict";

    I(), Ldl();
  }
});
function qr({
  rootClass: e,
  stylexStyles: t,
  className: n,
  style: i
}) {
  const r = Pn(t);
  return {
    className: ri(e, r.className, n),
    style: {
      ...r.style,
      ...i
    }
  };
}
var yh = W({
  "attach.js"() {
    "use strict";

    I(), Ac(), Tf();
  }
});
import * as Ndl from "./react-runtime/react/esm-index-production.js";
function IM() {
  return Ndl.useContext(nfs)?.direction ?? "ltr";
}
var nfs,
  JU = W({
    "DirectionContext.js"() {
      I(), nfs = Ndl.createContext(void 0), process.env.NODE_ENV !== "production" && (nfs.displayName = "DirectionContext");
    }
  }),
  zEi,
  ifs = W({
    "inline-mirror.stylex.js"() {
      "use strict";

      I(), zEi = {
        root: {
          km0Bbg: "ui-ngwomw",
          $$css: !0
        }
      };
    }
  });
function aef(e) {
  if (!(!e || typeof CSSAnimation > "u")) for (const t of e.getAnimations({
    subtree: !0
  })) t instanceof CSSAnimation && Odl.has(t.animationName) && (t.startTime = 0);
}
var Odl,
  cef = W({
    "spinnerSync.js"() {
      "use strict";

      I(), Odl = new Set(["ui-progress-spin", "cursor-icon-spin"]);
    }
  }),
  Fdl,
  lef = W({
    "icon.types.js"() {
      "use strict";

      I(), Fdl = "sm";
    }
  });
function uef(e) {
  const t = [];
  let n = "";
  for (const i of e.split(" ")) n = n.slice(0, Number.parseInt(i[0], 36)) + i.slice(1), t.push(n);
  return t;
}
function Bdl(e) {
  const t = [];
  let n = 0;
  for (const i of e.split(" ")) n += Number.parseInt(i, 36), t.push(String.fromCharCode(n));
  return t;
}
function def() {
  const e = Bdl($dl),
    t = {};
  for (let n = 0; n < D6e.length; n++) t[D6e[n]] = e[n];
  return t;
}
function hef() {
  const e = Bdl(Wdl),
    t = {};
  for (let n = 0; n < e.length; n++) {
    const i = Number.parseInt(Hdl.slice(n * rfs, (n + 1) * rfs), 36);
    t[D6e[i]] = e[n];
  }
  return t;
}
function M6e(e) {
  return Object.hasOwn(Nvt, e);
}
function Aee(e, t = "outline") {
  return t === "filled" ? jdl[e] : Nvt[e];
}
var Udl,
  $dl,
  Hdl,
  Wdl,
  rfs,
  D6e,
  Nvt,
  Gdl,
  jdl,
  lDe = W({
    "cursor-icons.js"() {
      "use strict";

      I(), Udl = "0account 1dd 1gent 5-circle 6square 5s 6-swarm 1larm-clock 2ert 1rchive 2my-base 2row-bend-up-left eright 7lock-bend-up-left cdown cleft dine-down hleft hright hup cright cup 7racket-from-down jleft jright jup l-dashed eto-down hleft hright hup 6ccw 7ircle-down dleft dright dup 7w 6down 6elbow-down-left hright cup-left fright 6left a-down bup 6right b-down cup 6square-down dfrom-down ileft iright iup dleft h-down itop iup dright i-down jtop jup dto-down gleft gright gup dup 7wap 6u-up-left bright 7p 5s-both-horizontal cvertical 7ccw a-angular 8ontract f-simple 8w 7down-up 7elbow-up-left 8xpand d-simple 7left-right 7out-cardinal 1sterisk 1t 2om 0bandaid 3knote 8s-stack 2rbell 2sketball 1each-umbrella 3ker 6-stop 2ehouse 2ll 4-dot 5slash 1inary 3oculars 1luetooth 1oard-kanban 2ok 4-open 4mark 4s 2wtie 1racket 7-dot 8error 7s-curly e-dot fx 9square 3in 5-hourglass 6simple cst 7lash 2iefcase 2owser 7s 2ush 1ug 3bot 2ilding 8s 2llseye 0calculator 3endar 8-hourglass 2mera 2r 3dholder 2stle 1d 1hart-bars 6line 6pie 7yramid 6scatter 3t-bubble b-chevrons-left-right cellipsis dxclamation cpencil dlus g-center cquestion bs c-grid 4Bubble a-ellipsis cxclamation bquestion as 2eck 5-circle 6square 5s 3f-hat 3ss-king 6tower 3vron-circle-down fleft fright fup 8down c-small 8left c-small 8right d-small 8up a-small 7s-down d-up 9left d-right 9right e-dotted-left 9up b-down 2ip 4-simple 1ircle 6-circle 7dashed 6s 7-check 1lipboard 2ock 3ne 3se 3ud 5-arrow-down cup 6download 6laptop 6upload 1ode 4-brackets 5simple 2g 2llection a-plus 3or-mode 2mmand 4ent 7-dashed 9iscussion 9ot 7s 3pass 7-check 8dot 2nversation 2okie 2pilot 3y 2rners-in 8out b-check csparkle 2st-high 5low 5medium 1redit-card 2oss-medical 5hair 3wn 2ystal-ball 1ube 4-coordinates 5nodes 5transparent 2rrency-btc 9dollar 9eth 3sor-logo 7text 2tlery 1ylinder 0dashboard 2tabase 8-network 1ebug-pause 6restart 6start 8op 2ckchair-umbrella 2sktop-download 2vice-camera d-video 7desktop 7mobile 1iagram 2ff 4-added 5ignored 5modified 6ultiple 5removed 7named 5single b-arrow-right-up cdot 2scard 3play 7-check 9ircle 9onnect 8play 8waves 7s 1ots-3-horizontal 7vertical 1rop 0easel 1dit 1lephant 2lipsis 1nvelope 8-open 1raser 2ror 1xclamation-circle ctriangle 2ecution-parallel asequential 2tensions 1ye 3-closed 4slash 0fast-backward 5forward 1eedback 1ile 4-add 6rrow-right-up 5binary 5chevrons-left-right 6ode 5directory e-create 5image 5list 6ock 5media 5pdf 6lus 5text 6ype-adobe-illustrator gphotoshop ababel czel bevy bicep comejs bower bun ac-plus-plus csharp blojure brystal buda adart bocker aejs blixir bslint af-sharp birebase ageckodriver bit-meta bo cdot brails dphql coovy cunt bulp ahaml cndlebars cskell aionic ajava escript bulia cpyter akarma botlin alatex biquid amaven bustache anpm bunjucks aocaml bdata apdf berl blatformio bowershell brettier cisma colog buppet bython areason cscript bollup bust asass bbt bcala blim btylus bublime bvelte bwift aterraform bypescript avala bite bsc bue aweb-assembly dpack bindows ayarn azig 5zip 4s 3m-reel 5strip 3ter 1lag 4-hill 3me 3sk 5-slash-circle 2oppy-disc 1ocus-window 2ld-dashed 4er 6-active 8rrow-right-up 7check 7dashed 7library 7open bed 7plus 6s 2rk 1unnel 6-simple 0game-controller f-retro 2uge 1ear 2m 1ift 2t-branch 4commit a-horizontal 7pare 4fetch 5ork 4merge 4pull 8-request g-closed ireate hdone iraft 6sh 3hub 6-actions 1lobe 1raduation-cap 3ph 5-line 6scatter 2id 4-plus 5sparkle 3pper 0hamburger 3mer 2sh 2t 1eadphones 4set 3rt 2xagon 1istory 1ome 2urglass 3se 0i-circle 1mage 5-square 1nbox 2finity 3o 2spect 1ssue 5-closed 6draft 5s 0joystick 1son 0kebab-horizontal 6vertical 2y 3board 8-tab 0laptop 2yers 3out-dialog 7empty 7floating-window 7panel-bottom j-dock kon kundock doff 7sidebar-left j-dock koff ln kundock fright k-dock loff mn lundock 8plit-horizontal n-dashed oright-dock uundock dvertical 1eaf 2go 1ibrary 2ghtbulb 9-sparkle 5ning 2nk 4-external 2st-bullets 5checks 5filter 5ordered 5todo 9-subtask 5x 1oading 2cation 3k 4-locked 5unlocked 2go-azure a-devops 5figma 5git 8hub 8lab 5jira 5linear 5markdown 6cp 6icrosoft-teams 5notion 5python 5sentry 6lack 5vscode b-insiders 5x 0mac-mini 2gic-wand 3net 4ifying-glass g-fuzzy hminus hplus hslash-circle iparkle aGlass f-minus gplus gslash-circle 2il 2p 3-pin 2rk-github 4down 2sk-happy 4s-happy 1cp 1egaphone 2ntion 3u 2rge 1ic 3roscope 2nus 5-circle 6small 1obile 2on 4-sparkle 5z 2re 1usic 2te 0new-file 5older 3spaper 1ote 0one-circle 1rganization c-filled 1wl 0package 7-zipper 2int-roller 2lette 2perclip 5plane 2ragraph 2ss 2use 5-circle 2w 1en-nib 3cil 6-square 3tagon 2ople 6-3 2rcent 3son 6-add 7chat-bubble 8ircle 7follow 7plus 1iano 2e-chart 2lcrow 2n 3-slash 2pe 1lan 4e 3y 4-bug 5circle 5slow 6uper-fast 4back-loop 4s-bug 2ug 4-slash 3s 4-circle 5minus 1ointer-arrow 1ug 2lse 2zzle-piece 0question 8-circle 2ote 0radar 3io-tower 1ect-magnifying-glass fGlass 2do 2fresh 2gex 2mote-control 4ve 6-close 2place 7-all 3ort 2turn 2view 1obot 2cket 4ing-chair 1ss 1uler 4s 2n 0satellite 1cales 1eal 4-check 5question 3rch 6-stop 2nd 2rver 6s 2ttings 8-gear 1hapes-square-circle 3re 2ield 6-check 7question 7x 2oe-fast 3pping-bag bsket 1ignal 1kills 6-capability 1lash-circle 2iders 1martwatch 2iley-happy c-square 7neutral 7plus 7sad 1nowflake 1occer-ball 2rt-ascending 5descending 2urce-control 1parkle 7s 2eaker-hifi 8waves 8x 2inner 2lit 5-horizontal 6vertical 2rint 1quare 6-dashed 8ot 6s 7-minus 8plus 8x 1tack 3r 4-empty 5full 3tus-done 8raft 7needs-attention 2op 4-circle 4watch 3refront 1un 1watches 1ymbol-folder 2nc 0t-shirt 1able 3s 2g 3s-chevron-down dleft dright dup 2rget 1erminal 8-rectangle 2xt-aa 6b 5b 5c 5d 5italic 5j 5r 5s 6trikethrough 5t 6-square 6t 5y 1hinking-high 9low 9medium 2reads-parallel 8single 4e-bars 2umbs-down 7up 9-down 6down 6up 1raffic-cone 7Cone 3sh 5can 3y 2easure-chest 3nding-down 9up 2iangle-small-down fleft fright fup 1wig 0unfold-dashed 2lock 2mute 2verified 0vault 1erified 3sions 1ideo-camera 1m 1r 2-headset a-head 0wallet 2nd 2rning 2tch 2veform 1hole-word 1indow 6-pointer-arrow 6s 1rench 0x 1-circle 0yarn 0zap 1ipper 1oom-in 5out 1zz", $dl = "1ajd -8p 1wz t 1 1 -w ah -273 18 1wb a9 3 -6 -ke 1 iy 2 2 2 -j3 1 3s 1 a -1f5 -1 -1 1f6 -1 -1 -1ok 8a 1 1 1 -5k -4d 9c 1ww 1 1 -269 1m4 1 -1m4 1m5 -zs 10y 2q -1 -1ra 8u 1ft 7 -1 0 -7 6 -114 0 -k 145 -1r8 1r7 -2k -1ez c9 13u -1od -8 1m9 1x -1v 1w -1v -1na 1nb k4 -i9 -1u -1dw -4p il -a2 1jz 1 5n -5m 1 1 1 -1xc a0 1nd -1w8 6w 32 -80 3k 1qr -1sb 1r8 -1v4 1 6v 1ue -1yb 5y 1 -5z 5y 1 -9o l9 1bp 1 1 1 -1w3 2 39 i8 -lg bu 1k7 1 -1mx 1my -1w2 1ut -1tn 1ux 1 1 1 -1tv 67 2 1md -1me c2 -9q 1ed -1l6 ht 1k2 1 -oa 7o 5w -1an 14n -1l6 1dm 7o -1pa lk 108 -1ep 1p2 1 1 8d 2 2 2 -24o 1lr -1lq 1lr -1lq 1lr -1lq 1lr -1k3 2 kf zn 1y -11z -k2 k7 -c2 1kx -1np -e es -mc bb bf -9 -dw c6 -d4 -6g 1 -1 25i -25h 1vr -1xc 1xd -1ub 1lz c -1np 1le -1nx bn 1fm -1fq -8z 7i 2 -1 1h6 70 -1mk -1w -3j -1 1hq ab -1e 1 1 -1uc 1vp 1 6n -6m -1ac 1ad -1ah 103 af 1 1 -1a3 10r 9d 1 1 -1vt 1vu -70 -1oq 1oo -1it 1pw -1w7 o -1 -2n 2p 1tv -1tp -5 1 1 91 -90 1 8y -n 1 ae -lk 73 1 1b -1a 1zf 1 -26j 44 1yc -4a -1yf 21u -21l 4g -1 hx -m1 mt -nk 1wk 1 -1t7 -3a 1qg -1n5 1tb 1 -5n -1qp lu -in -37 32 -32 8 -3 2y a1 -9l -g 1 iq 1ce 41 -2 28 -p 5 -16 46 -18 1a -5x 1 j 4 2x 2e -7a 58 -2m 1y -2j x r -3o 1 3v -s -32 4j 1e -y o -b -2z -2c 1 1 1 3e -3d 1 34 1f k -1x c r 1k -2t u 21 -1u -1m 4o -2y m -2m -24 4u -s -41 1 2q 24 -3m 3q -12 -x -2y 1 1 1 3f -3e 3c -3b 14 -13 1 3f p -24d 39 1v0 1 -1v0 9a -7z -1a -3d a0 -46 ij 3 -o6 37 -9 9 23b -1wu -6g -38 -3 30 1tf -1ta 42 1qz 1 -1w2 17 28 -27 jf -jc 1l3 -1l2 80 -ca 4b 1u -64 ae -u 3u -2z -4a -59 3f 2 w -u 67 1 1od 1 1 -1um 1un -1bs 1dm -1t 1 1 -1up 1xy -21l 3o jt -jt -42 de 1ae -1jn hx -m2 9p -5h j2 -dd df 1bf -1ug -43 44 1 ij -a8 ba -e8 1x9 1 1 -1w0 20 -2f 1d7 -1cs 1 20 -20 -f 18n -18a 23 -23 -c 18n -15r -1 1be 1 -1in 1sh 1 -1ql -8r bz be -id k1 -1t -ky 5s -31 je 191 -1uu ln -j4 -4l 0 73 2s g 1mq ad -26z 1wn 54 -53 -7n -1ci 1p9 -53 -1kk 1po -53 -1l1 1 -54 1rs -1p7 -x -8x bk -3v -1 -1f 76 -df 7p -1 -1f -1e 6h -6j -46 49 1u6 1 -1lx -89 8n -5d n 2v -bd 5e 1ib b3 -1w2 1l0 b3 1 -1yr bj -6v h5 -lp 1yo -1u2 1ru -1wi 0 24k -1zt 1us -s 1 -1lq -1x 1ci -10n 142 -3e b5 -b4 -1o0 oa 1ds -21r 1yu -1mp -cs 9y -1j 3 1g 0 25 -1i -2v -2a 1r4 85 -gc b5 -7v -1jd l 1ob 1 -l -1m9 -4v -2l -34 1jm 5s -1bf 1sd -20j 1tx -b5 -1ir 1 1tw -1tv 1lp 0 -1lm 0 1 21d -21a g7 15b 0 -1lb 4o 1dp -1c7 -64 1tg -1td -4x 1vi -56 7z -1uv 1jq -1gx -1 -7d 69 5d 1og -1tr 2 -2i 1vm -1n9 -5u 32 2 -1 1q1 1 1 1 -1ny 0 -9f 45 1hz -51 gb -ga -1ds 1dq gd 1 -bb 1 -113 -bo 0 1o2 -1sd -29 iu 19h -1jn -79 1qn -1x0 270 -a3 -1uw a 5s -5w 7l -a0 0 6n gx 1 1 13z -1iu 1o3 2z -ba bb -1z5 -c 1zi -1qm 1dz -1nc 26w 2 2 2 -1vw 1sm -22x 18 3h -3v 20b -2 -1xb 1yi -12 2b 1 -fr -19 -1g8 1va -54 1 1 -r 1 -1ph fg 1 1l8 -1l9 1 14m 0 -1qk 0 3s 1vh 1 1 -1sq 1 1 1 1w2 -1ej -hg 1 1 1sj -1si 1 -4f -2n 1zk 60 1 -60 -1ob -bo 7k 1sg -1se 1 2a 1da -1g2 et -l7 230 -1s3 1od -1sc 1 1sc", Hdl = "01070e0f0g0h0i0j0k0l0r0w0x0y0z11161718191a1b1c1h1i1j1k1l1m1n1o1t1x2c2d2q2t2v2w2y2z323c3d3f3n3r3u3x3y3z444547484a4b4c4d4e4j4k4l4m4n4o4p4q4r4s4t4u5556585b5c5d5e5m5n5o5p5q5r5u5x606162636b6e6g6i6j6l6m6n6s6u6w6x7071727375767778797a7b7c7f7g7m7p7s7u7x7y828388898c8e8f8n8o8p8q8r8s8t8u8v8w8x8y8z909192939495969798999a9b9c9d9e9f9g9h9i9j9k9l9m9n9o9p9q9r9s9t9u9v9w9x9y9za0a1a2a3a4a5a6a7a8a9aaabacadaeafagahaiajakalamanaoapaqarasatauavawaxazb1b6b7b9bgbpbqbsbtbubvbxbybzc0c1c2c3c4c5c8cdcecjcncoctcucvcyd0d1d3d5dadbdcdgdkdldndqdsdvdze3e4e5e7ecegeheiejf5f7f8fbfcfdfffhfjfofrftfufwfxg1g2gagbgcgeggghgigjgkgpgth0h2h4h5h7h9hehghhhjhkhohxhyhzi5ibieifihijiminioiqirisitiyizj0j1j3j5j7jcjdjejgjhjkjljnjqjrjsjtjujvjwjyk0k1k2k5k7kakbkckdkekfkgkjkkknkokqkrkukvkxl4l5l7l8lblclllnlolrlsltlulzm2m4m6m8m9mambmcmdme", Wdl = "1c6d br -fj 1 ep 2 2 2 -eu 1 ap -ao 1 1 1 1 3 -2 1 4 -2 1 2 3 -2 1 0 4 -2 1 0 2 1 1 93 4a -dc 1 1 aj 2q 0 -d8 1 1 1 8p -8o 4 -3 1 1 2 -1 -2 1 2 3 -2 1 dv 2 2 2 -dy -1 3 -1 3 -1 3 -1 3 -1 2 1 8 34 -3b 8f -8e 2 -1 2 1 -l m -m ac -76 -2j 1 bp -bm -2 1 8a -g -7s 1 -1qm 2j 1qq -3m 3t -2l 1e -1f -7 1 1 1 1 1 1 2r -2p dc -43 -v -8d 2n -2m 1 1 -19 1a 0 0 5 7f 1c -2 28 -p 5 -16 46 -18 1a -3q 1 -1o 4 2x 2e -6p 4n -2m 1y -2j x r -33 50 -1p -s -2i 3z 1e -y o -b -2z -1s 28 2m -4t 2w -28 -n 2n 1f k -1x c r 1k -2t 2e h -1u -1m 4o -2y m -2m -1n 4d -s -3k 1 29 24 -3m 3q -12 -x 29 -4q 1 4o -1o -2z 2x -2w p -o 1 30 p -b0 1 7d -7c 1 1 1 0 -v w 1 2 -1 2 1 1 6 -1 -4 1 1 1 3 1 d8 1 -61 -77 7u -7t 2 -1 -1 3 -1v 13 bv -b2 2 1f -1e 0 1 0 1 0 1 1 8v -7t -11 -u v 6 -5 0 1 3 -2 1 1 -2 1 -17 19 av -dk 2q 2 -1 2 1 1 q 99 -2p 34 -4a -63 6e -8w -1pu 1sd 74 -73 -2q 2r 9d -9c -1px 1py 1 2 -1 2 an -am bn -c1 1c -x -1q4 1q6 -1 -k 8 j -2l 86 -5n -3 1 1 7 0 -5 1 1 1 1 -1r 1s 0 1 1 -15 1 15 4 -3 1 1 2 1 0 -3e 13 -17o 1a0 1 -25 7d 6d -bk an 2 2 2 -as 9l -3v -2 17 -12 -2 -5q 66 3k 1 -1 1 -9q 0 75 -8i z -c r 1 -2l 24 5s -5a 1 2 -1 7g -80 9q -am -1", rfs = 2, D6e = uef(Udl), Nvt = def(), Gdl = hef(), jdl = {
        ...Nvt,
        ...Gdl
      };
    }
  }),
  Vdl,
  qdl,
  zdl,
  pef = W({
    "mirrored-icons.js"() {
      "use strict";

      I(), lDe(), Vdl = /(^|-)(left|right)(-|$)/, qdl = new Set(["history", "link-external", "list-bullets", "list-ordered", "quote", "redo", "return"]), zdl = new Set(D6e.filter(e => Vdl.test(e) || qdl.has(e)));
    }
  });
import { jsx as mef } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gef } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as fef, useContext as Kdl } from "./react-runtime/react/esm-index-production.js";
function LI(e) {
  const t = gef(22),
    {
      iconSize: n,
      iconButtonSize: i,
      iconButtonFrame: r,
      iconButtonVariant: s,
      iconButtonTone: o,
      iconButtonRootStyle: a,
      iconButtonIconStyle: c,
      iconButtonIconSize: l,
      buttonSize: u,
      buttonRootStyle: h,
      buttonVariant: p,
      buttonTone: g,
      buttonPrimaryTone: f,
      buttonIconSize: v,
      buttonRounded: b,
      buttonFullWidth: y,
      menuSize: w,
      disabled: E,
      children: x
    } = e,
    A = Kdl(KEi),
    M = n ?? A?.iconSize,
    D = i ?? A?.iconButtonSize,
    L = r ?? A?.iconButtonFrame,
    O = s ?? A?.iconButtonVariant,
    F = o ?? A?.iconButtonTone,
    H = a ?? A?.iconButtonRootStyle,
    B = c ?? A?.iconButtonIconStyle,
    G = l ?? A?.iconButtonIconSize,
    j = u ?? A?.buttonSize,
    q = h ?? A?.buttonRootStyle,
    z = p ?? A?.buttonVariant,
    Y = g ?? A?.buttonTone,
    Z = f ?? A?.buttonPrimaryTone,
    X = v ?? A?.buttonIconSize,
    K = b ?? A?.buttonRounded,
    Q = y ?? A?.buttonFullWidth,
    te = w ?? A?.menuSize,
    ee = E ?? A?.disabled;
  let ne;
  t[0] !== M || t[1] !== q || t[2] !== z || t[3] !== Y || t[4] !== Z || t[5] !== X || t[6] !== K || t[7] !== Q || t[8] !== te || t[9] !== ee || t[10] !== D || t[11] !== L || t[12] !== O || t[13] !== F || t[14] !== H || t[15] !== B || t[16] !== G || t[17] !== j ? (ne = {
    iconSize: M,
    iconButtonSize: D,
    iconButtonFrame: L,
    iconButtonVariant: O,
    iconButtonTone: F,
    iconButtonRootStyle: H,
    iconButtonIconStyle: B,
    iconButtonIconSize: G,
    buttonSize: j,
    buttonRootStyle: q,
    buttonVariant: z,
    buttonTone: Y,
    buttonPrimaryTone: Z,
    buttonIconSize: X,
    buttonRounded: K,
    buttonFullWidth: Q,
    menuSize: te,
    disabled: ee
  }, t[0] = M, t[1] = q, t[2] = z, t[3] = Y, t[4] = Z, t[5] = X, t[6] = K, t[7] = Q, t[8] = te, t[9] = ee, t[10] = D, t[11] = L, t[12] = O, t[13] = F, t[14] = H, t[15] = B, t[16] = G, t[17] = j, t[18] = ne) : ne = t[18];
  const oe = ne;
  let ce;
  return t[19] !== x || t[20] !== oe ? (ce = mef(KEi.Provider, {
    value: oe,
    children: x
  }), t[19] = x, t[20] = oe, t[21] = ce) : ce = t[21], ce;
}
function uDe() {
  return Kdl(KEi);
}
var KEi,
  xM = W({
    "variant-enforcer.js"() {
      "use strict";

      I(), KEi = fef(void 0);
    }
  });
import { jsx as vef } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _ef } from "./react-runtime/react/esm-compiler-runtime-production.js";
function sfs(e, t, n) {
  return [eE.base, Ydl(e), bef(t), yef(n)];
}
function YEi(e) {
  return typeof e == "string" && !e.startsWith("var(");
}
function Ydl(e) {
  if (!YEi(e)) return eE.noPresetSize;
  switch (e) {
    case "xs":
      return eE.sizeXs;
    case "sm":
      return eE.sizeSm;
    case "base":
      return eE.sizeBase;
    case "lg":
      return eE.sizeLg;
    case "xl":
      return eE.sizeXl;
    case "2xl":
      return eE.size2xl;
  }
}
function bef(e) {
  switch (e) {
    case "primary":
      return eE.colorPrimary;
    case "secondary":
      return eE.colorSecondary;
    case "tertiary":
      return eE.colorTertiary;
    case "quaternary":
      return eE.colorQuaternary;
    case "git-added":
      return eE.colorGitAdded;
    case "git-modified":
      return eE.colorGitModified;
    case "git-removed":
      return eE.colorGitRemoved;
    case "git-untracked":
      return eE.colorGitUntracked;
    case "cyan":
      return eE.colorCyan;
    case "blue":
      return eE.colorBlue;
    case "red":
      return eE.colorRed;
    case "green":
      return eE.colorGreen;
    case "success":
      return eE.colorSuccess;
    case "danger":
      return eE.colorDanger;
    case "yellow":
      return eE.colorYellow;
    case "magenta":
      return eE.colorMagenta;
    case "orange":
      return eE.colorOrange;
    case "purple":
      return eE.colorPurple;
    case "accent":
      return eE.colorAccent;
    case "brand":
      return eE.colorBrand;
    case void 0:
      return eE.noColor;
  }
}
function yef(e) {
  switch (e) {
    case "spin":
      return eE.modifierSpin;
    case "disabled":
      return eE.modifierDisabled;
    case "hidden":
      return eE.modifierHidden;
    case void 0:
      return eE.noModifier;
  }
}
function Sef(e) {
  if (!(typeof e != "string" || e.length === 0)) return `"${e}"`;
}
function ki(e) {
  const t = _ef(13),
    {
      name: n,
      modifier: i,
      syncSpin: r,
      variant: s,
      size: o,
      color: a,
      capTrim: c,
      className: l,
      rootStyle: u,
      style: h,
      title: p,
      "aria-label": g,
      "aria-hidden": f,
      ref: v
    } = e,
    b = r === void 0 ? !0 : r,
    y = s === void 0 ? "outline" : s,
    w = c === void 0 ? !1 : c,
    E = uDe();
  let x;
  t[0] !== v || t[1] !== i || t[2] !== b ? (x = z => {
    typeof v == "function" ? v(z) : v && (v.current = z), z && i === "spin" && b && aef(z);
  }, t[0] = v, t[1] = i, t[2] = b, t[3] = x) : x = t[3];
  const A = x,
    M = o ?? E?.iconSize ?? Fdl,
    D = YEi(M),
    L = IM() === "rtl" && zdl.has(n);
  process.env.NODE_ENV === "development" && !M6e(n) && console.warn(`[Icon] "${n}" is not a valid CursorIconName. For VSCode legacy icons, use the Codicon component instead.`);
  const O = Sef(Aee(n, y)),
    F = {
      ...(O ? {
        "--cursor-icon-content": O
      } : {}),
      ...(D ? {} : {
        "--icon-size": typeof M == "number" ? `${M}px` : M
      }),
      ...h
    },
    H = qr({
      rootClass: "ui-icon",
      stylexStyles: [sfs(M, a, i), L && zEi.root, w && eE.capTrim, u],
      className: ri("cursor-icon", l),
      style: F
    }),
    B = D ? M : void 0,
    G = p ?? g,
    j = f ?? (g ? void 0 : !0);
  let q;
  return t[4] !== H.className || t[5] !== H.style || t[6] !== a || t[7] !== n || t[8] !== A || t[9] !== B || t[10] !== G || t[11] !== j ? (q = vef("i", {
    ref: A,
    className: H.className,
    "data-icon-name": n,
    "data-size": B,
    "data-color": a,
    style: H.style,
    title: G,
    "aria-hidden": j
  }), t[4] = H.className, t[5] = H.style, t[6] = a, t[7] = n, t[8] = A, t[9] = B, t[10] = G, t[11] = j, t[12] = q) : q = t[12], q;
}
var eE,
  ip = W({
    "icon.js"() {
      "use strict";

      I(), ifs(), Tf(), cef(), lef(), pef(), xM(), JU(), lDe(), yh(), eE = {
        base: {
          kKX8nH: "ui-1j61x8r",
          k63SB2: "ui-etm3q0",
          kGuDYH: "ui-1tachi3",
          kMv6JI: "ui-1qt6sjn",
          kLWn49: "ui-o5v014",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kMwMTN: "ui-1heor9g",
          kzqmXN: "ui-1oai4fc",
          kZKoxP: "ui-higkf7",
          kXLuUW: "ui-xymvpz",
          kMnn75: "ui-krqix3",
          kJwUce: "ui-1403hyl",
          k9WMMc: "ui-2b8uid",
          kP9fke: "ui-6mezaz",
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          kfSwDN: "ui-87ps6o",
          kO7zv1: "ui-1winvzj",
          "--icon-size": "ui-1u4itkb",
          "--icon-weight": "ui-1q5xvfy",
          keTefX: "ui-jb5y04",
          k71WvV: "ui-1bxnb1t",
          kQmYQc: "ui-1ehclkv",
          kgeoSG: "ui-1yj7g93",
          $$css: !0
        },
        noPresetSize: {
          $$css: !0
        },
        sizeXs: {
          "--icon-size": "ui-aiyo0p",
          $$css: !0
        },
        sizeSm: {
          "--icon-size": "ui-1u4itkb",
          $$css: !0
        },
        sizeBase: {
          "--icon-size": "ui-xfpx3u",
          $$css: !0
        },
        sizeLg: {
          "--icon-size": "ui-1qxde8p",
          $$css: !0
        },
        sizeXl: {
          "--icon-size": "ui-dyy2ci",
          $$css: !0
        },
        size2xl: {
          "--icon-size": "ui-7lg4th",
          $$css: !0
        },
        noColor: {
          $$css: !0
        },
        colorPrimary: {
          kMwMTN: "ui-1nqczng",
          $$css: !0
        },
        colorSecondary: {
          kMwMTN: "ui-1mh7f6w",
          $$css: !0
        },
        colorTertiary: {
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        },
        colorQuaternary: {
          kMwMTN: "ui-1qh17o",
          $$css: !0
        },
        colorGitAdded: {
          kMwMTN: "ui-15wwr8d",
          $$css: !0
        },
        colorGitModified: {
          kMwMTN: "ui-eedwss",
          $$css: !0
        },
        colorGitRemoved: {
          kMwMTN: "ui-fowoju",
          $$css: !0
        },
        colorGitUntracked: {
          kMwMTN: "ui-1p7vtww",
          $$css: !0
        },
        colorCyan: {
          kMwMTN: "ui-1rbygr4",
          $$css: !0
        },
        colorBlue: {
          kMwMTN: "ui-101qeuz",
          $$css: !0
        },
        colorRed: {
          kMwMTN: "ui-ku4wcm",
          $$css: !0
        },
        colorGreen: {
          kMwMTN: "ui-p6nzhx",
          $$css: !0
        },
        colorSuccess: {
          kMwMTN: "ui-i75md2",
          $$css: !0
        },
        colorDanger: {
          kMwMTN: "ui-3pdtkl",
          $$css: !0
        },
        colorYellow: {
          kMwMTN: "ui-1hn9r2r",
          $$css: !0
        },
        colorMagenta: {
          kMwMTN: "ui-pwp9en",
          $$css: !0
        },
        colorOrange: {
          kMwMTN: "ui-4qtrdv",
          $$css: !0
        },
        colorPurple: {
          kMwMTN: "ui-1b0hn6l",
          $$css: !0
        },
        colorAccent: {
          kMwMTN: "ui-scuw3h",
          $$css: !0
        },
        colorBrand: {
          kMwMTN: "ui-v3vxec",
          $$css: !0
        },
        noModifier: {
          $$css: !0
        },
        modifierSpin: {
          kKVMdj: "ui-138fvbv",
          k44tkh: "ui-lmf4m6",
          kyAemX: "ui-1esw782",
          ko0y90: "ui-a4qsjk",
          $$css: !0
        },
        modifierDisabled: {
          kSiTet: "ui-ti2d7y",
          $$css: !0
        },
        modifierHidden: {
          k33iCy: "ui-lshs6z",
          $$css: !0
        },
        capTrim: {
          kQypYc: "ui-13zi6q3",
          $$css: !0
        }
      };
    }
  });
import { jsx as XEi, jsxs as kef } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wef } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Xdl(e) {
  const t = wef(16),
    {
      accentColor: n,
      backgroundAccentColor: i,
      backgroundColor: r,
      backgroundMix: s,
      icon: o,
      size: a
    } = e,
    c = n === void 0 ? Wve["--cursor-text-secondary"] : n,
    l = s === void 0 ? 9 : s,
    u = a === void 0 ? "md" : a,
    h = i ?? "var(--cursor-base)",
    p = u === "sm" ? rCn.sizeSm : u === "lg" ? rCn.sizeLg : rCn.sizeMd;
  let g;
  t[0] !== c || t[1] !== r || t[2] !== l || t[3] !== h || t[4] !== p ? (g = qr({
    rootClass: "ui-glass-icon",
    stylexStyles: [rCn.root, p],
    style: {
      "--glass-icon-accent": c,
      background: r ?? `color-mix(in oklab, ${h} ${l}%, transparent)`
    }
  }), t[0] = c, t[1] = r, t[2] = l, t[3] = h, t[4] = p, t[5] = g) : g = t[5];
  const f = g;
  let v, b, y;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (v = XEi("span", {
    className: "ui-10l6tqk ui-10a8y8t ui-1pjcqnp ui-47corl ui-l7bsva",
    "aria-hidden": !0
  }), b = XEi("span", {
    className: "ui-10l6tqk ui-10a8y8t ui-1pjcqnp ui-47corl ui-1w4n3y8",
    "aria-hidden": !0
  }), y = XEi("span", {
    className: "ui-10l6tqk ui-rcmars ui-1pjcqnp ui-47corl ui-mkeg23 ui-1y0btm7 ui-9r1u3d ui-pd0tk5",
    "aria-hidden": !0
  }), t[6] = v, t[7] = b, t[8] = y) : (v = t[6], b = t[7], y = t[8]);
  const w = Zdl[u];
  let E;
  t[9] !== o || t[10] !== w ? (E = XEi(ki, {
    name: o,
    variant: "filled",
    size: w,
    className: "ui-1n2onr6 ui-1vjfegm",
    "aria-hidden": !0
  }), t[9] = o, t[10] = w, t[11] = E) : E = t[11];
  let x;
  return t[12] !== f.className || t[13] !== f.style || t[14] !== E ? (x = kef("span", {
    className: f.className,
    style: f.style,
    children: [v, b, y, E]
  }), t[12] = f.className, t[13] = f.style, t[14] = E, t[15] = x) : x = t[15], x;
}
var rCn,
  Zdl,
  Qdl = W({
    "GlassIcon.js"() {
      "use strict";

      I(), R6e(), yh(), ip(), rCn = {
        root: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kmuXW: "ui-2lah0s",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kVQacm: "ui-b3r6kr",
          kaIpWk: "ui-1i4c3av",
          kMzoRj: "ui-mkeg23",
          ksu8eU: "ui-1y0btm7",
          kVAM5u: "ui-qz0629",
          kMwMTN: "ui-1182x09",
          kmkexE: "ui-12g6omo",
          $$css: !0
        },
        sizeSm: {
          kzqmXN: "ui-gd8bvy",
          kZKoxP: "ui-1fgtraw",
          $$css: !0
        },
        sizeMd: {
          kzqmXN: "ui-14qfxbe",
          kZKoxP: "ui-c9qbxq",
          $$css: !0
        },
        sizeLg: {
          kzqmXN: "ui-1td3qas",
          kZKoxP: "ui-10w6t97",
          $$css: !0
        }
      }, Zdl = {
        sm: 14,
        md: 16,
        lg: 16
      };
    }
  }),
  ofs,
  zV,
  qY,
  ZEi,
  afs,
  cfs,
  Jdl,
  Ovt,
  a6t,
  cG = W({
    "typography.stylex.js"() {
      "use strict";

      I(), ofs = {
        root: {
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-19ji09o",
          kb6lSQ: "ui-t1j8c4",
          $$css: !0
        }
      }, zV = {
        root: {
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          kb6lSQ: "ui-14s4slr",
          $$css: !0
        }
      }, qY = {
        root: {
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          kb6lSQ: "ui-vu1jfw",
          $$css: !0
        }
      }, ZEi = {
        root: {
          kGuDYH: "ui-fc7y3v",
          kLWn49: "ui-1yxxptd",
          kb6lSQ: "ui-1bignsj",
          $$css: !0
        }
      }, afs = {
        root: {
          kGuDYH: "ui-19d36u7",
          kLWn49: "ui-dod15v",
          kb6lSQ: "ui-k22nv0",
          $$css: !0
        }
      }, cfs = {
        root: {
          kGuDYH: "ui-wsyq91",
          kLWn49: "ui-19v9tvf",
          kb6lSQ: "ui-1h56xvc",
          $$css: !0
        }
      }, Jdl = {
        root: {
          kGuDYH: "ui-1i1m3gp",
          kLWn49: "ui-eqr9p9",
          kb6lSQ: "ui-qhv51x",
          $$css: !0
        }
      }, Ovt = {
        root: {
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          $$css: !0
        }
      }, a6t = {
        root: {
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          $$css: !0
        }
      };
    }
  });
function QEi() {
  return typeof window < "u";
}
function M$(e) {
  return JEi(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function kA(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function P6e(e) {
  var t;
  return (t = (JEi(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function JEi(e) {
  return QEi() ? e instanceof Node || e instanceof kA(e).Node : !1;
}
function R_(e) {
  return QEi() ? e instanceof Element || e instanceof kA(e).Element : !1;
}
function Uk(e) {
  return QEi() ? e instanceof HTMLElement || e instanceof kA(e).HTMLElement : !1;
}
function JXe(e) {
  return !QEi() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof kA(e).ShadowRoot;
}
function sCn(e) {
  const {
    overflow: t,
    overflowX: n,
    overflowY: i,
    display: r
  } = zY(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + i + n) && r !== "inline" && r !== "contents";
}
function Cef(e) {
  return /^(table|td|th)$/.test(M$(e));
}
function eIi(e) {
  try {
    if (e.matches(":popover-open")) return !0;
  } catch {}
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
function lfs(e) {
  const t = R_(e) ? zY(e) : e;
  return eZe(t.transform) || eZe(t.translate) || eZe(t.scale) || eZe(t.rotate) || eZe(t.perspective) || !tIi() && (eZe(t.backdropFilter) || eZe(t.filter)) || thl.test(t.willChange || "") || nhl.test(t.contain || "");
}
function Tef(e) {
  let t = Gve(e);
  for (; Uk(t) && !que(t);) {
    if (lfs(t)) return t;
    if (eIi(t)) return null;
    t = Gve(t);
  }
  return null;
}
function tIi() {
  return dfs == null && (dfs = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), dfs;
}
function que(e) {
  return /^(html|body|#document)$/.test(M$(e));
}
function zY(e) {
  return kA(e).getComputedStyle(e);
}
function nIi(e) {
  return R_(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Gve(e) {
  if (M$(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || JXe(e) && e.host || P6e(e);
  return JXe(t) ? t.host : t;
}
function ehl(e) {
  const t = Gve(e);
  return que(t) ? (e.ownerDocument || e).body : Uk(t) && sCn(t) ? t : ehl(t);
}
function dDe(e, t, n) {
  var i;
  t === void 0 && (t = []), n === void 0 && (n = !0);
  const r = ehl(e),
    s = r === ((i = e.ownerDocument) == null ? void 0 : i.body),
    o = kA(r);
  if (s) {
    const a = ufs(o);
    return t.concat(o, o.visualViewport || [], sCn(r) ? r : [], a && n ? dDe(a) : []);
  } else return t.concat(r, dDe(r, [], n));
}
function ufs(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
var thl,
  nhl,
  eZe,
  dfs,
  Uw = W({
    "floating-ui.utils.dom.js"() {
      I(), thl = /transform|translate|scale|rotate|perspective|filter/, nhl = /paint|layout|strict|content/, eZe = e => !!e && e !== "none";
    }
  });
import * as Eef from "./react-runtime/react/esm-index-production.js";
var hDe,
  c6t = W({
    "safeReact.js"() {
      I(), hDe = {
        ...Eef
      };
    }
  });
function Dl(e) {
  const t = oF(Ief).current;
  return t.next = e, ihl(t.effect), t.trampoline;
}
function Ief() {
  const e = {
    next: void 0,
    callback: xef,
    trampoline: (...t) => e.callback?.(...t),
    effect: () => {
      e.callback = e.next;
    }
  };
  return e;
}
function xef() {
  if (process.env.NODE_ENV !== "production") throw new Error("Base UI: Cannot call an event handler while rendering.");
}
var iIi,
  ihl,
  ay = W({
    "useStableCallback.js"() {
      I(), c6t(), R$(), iIi = hDe.useInsertionEffect, ihl = iIi && iIi !== hDe.useLayoutEffect ? iIi : e => e();
    }
  }),
  tZe,
  rIi = W({
    "error.js"() {
      I(), _dl(), tZe = vdl("error", "Base UI");
    }
  });
import * as Aef from "./react-runtime/react/esm-index-production.js";
var rhl,
  Bl,
  of = W({
    "useIsoLayoutEffect.js"() {
      I(), rhl = () => {}, Bl = typeof document < "u" ? Aef.useLayoutEffect : rhl;
    }
  });
import * as shl from "./react-runtime/react/esm-index-production.js";
function sIi(e = !1) {
  const t = shl.useContext(oIi);
  if (t === void 0 && !e) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: CompositeRootContext is missing. Composite parts must be placed within <Composite.Root>." : G_(16));
  return t;
}
var oIi,
  oCn = W({
    "CompositeRootContext.js"() {
      I(), Ey(), oIi = shl.createContext(void 0), process.env.NODE_ENV !== "production" && (oIi.displayName = "CompositeRootContext");
    }
  });
import * as Ref from "./react-runtime/react/esm-index-production.js";