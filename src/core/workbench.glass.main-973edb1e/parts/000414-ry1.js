function ry1() {
  if (Zfh) return myn;
  Zfh = 1, Object.defineProperty(myn, "__esModule", {
    value: !0
  }), myn.styleq = void 0;
  var t = new WeakMap(),
    e = "$$css";
  function n(r) {
    var s, o, a;
    return r != null && (s = r.disableCache === !0, o = r.disableMix === !0, a = r.transform), function () {
      for (var c = [], u = "", d = null, h = "", p = s ? null : t, f = new Array(arguments.length), g = 0; g < arguments.length; g++) f[g] = arguments[g];
      for (; f.length > 0;) {
        var _ = f.pop();
        if (!(_ == null || _ === !1)) {
          if (Array.isArray(_)) {
            for (var b = 0; b < _.length; b++) f.push(_[b]);
            continue;
          }
          var y = a != null ? a(_) : _;
          if (y.$$css != null) {
            var S = "";
            if (p != null && p.has(y)) {
              var k = p.get(y);
              k != null && (S = k[0], h = k[2], c.push.apply(c, k[1]), p = k[3]);
            } else {
              var w = [];
              for (var T in y) {
                var I = y[T];
                if (T === e) {
                  var A = y[T];
                  A !== !0 && (h = h ? A + "; " + h : A);
                  continue;
                }
                typeof I == "string" || I === null ? c.includes(T) || (c.push(T), p != null && w.push(T), typeof I == "string" && (S += S ? " " + I : I)) : console.error("styleq: ".concat(T, " typeof ").concat(String(I), ' is not "string" or "null".'));
              }
              if (p != null) {
                var P = new WeakMap();
                p.set(y, [S, w, h, P]), p = P;
              }
            }
            S && (u = u ? S + " " + u : S);
          } else if (o) d == null && (d = {}), d = Object.assign({}, y, d);else {
            var M = null;
            for (var N in y) {
              var O = y[N];
              O !== void 0 && (c.includes(N) || (O != null && (d == null && (d = {}), M == null && (M = {}), M[N] = O), c.push(N), p = null));
            }
            M != null && (d = Object.assign(M, d));
          }
        }
      }
      var U = [u, d, h];
      return U;
    };
  }
  var i = myn.styleq = n();
  return i.factory = n, myn;
}
function yn(...t) {
  const [e, n, i] = Jfh.styleq(t),
    r = {};
  return e != null && e !== "" && (r.className = e), n != null && Object.keys(n).length > 0 && (r.style = n), i != null && i !== "" && (r["data-style-src"] = i), r;
}
var myn,
  Zfh,
  Jfh,
  sy1,
  Za = L({
    "stylex.js"() {
      E(), myn = {}, Jfh = ry1(), sy1 = Object.freeze({});
    }
  });
function egh(t) {
  var e,
    n,
    i = "";
  if (typeof t == "string" || typeof t == "number") i += t;else if (typeof t == "object") if (Array.isArray(t)) {
    var r = t.length;
    for (e = 0; e < r; e++) t[e] && (n = egh(t[e])) && (i && (i += " "), i += n);
  } else for (n in t) t[n] && (i && (i += " "), i += n);
  return i;
}
function uia() {
  for (var t, e, n = 0, i = "", r = arguments.length; n < r; n++) (t = arguments[n]) && (e = egh(t)) && (i && (i += " "), i += e);
  return i;
}
var tgh = L({
  "clsx.js"() {
    E();
  }
});
function pi(...t) {
  return uia(t);
}
var rv = L({
  "cn.js"() {
    "use strict";

    E(), tgh();
  }
});
function yr({
  rootClass: t,
  stylexStyles: e,
  className: n,
  style: i
}) {
  const r = yn(e);
  return {
    className: pi(t, r.className, n),
    style: {
      ...r.style,
      ...i
    }
  };
}
var Zu = L({
  "attach.js"() {
    "use strict";

    E(), Za(), rv();
  }
});
import * as ngh from "./react-runtime/react/esm-index-production.js";
function xD() {
  return ngh.useContext(dia)?.direction ?? "ltr";
}
var dia,
  Vj = L({
    "DirectionContext.js"() {
      E(), dia = ngh.createContext(void 0), process.env.NODE_ENV !== "production" && (dia.displayName = "DirectionContext");
    }
  }),
  TMr,
  hia = L({
    "inline-mirror.stylex.js"() {
      "use strict";

      E(), TMr = {
        root: {
          km0Bbg: "ui-ngwomw",
          $$css: !0
        }
      };
    }
  });
function oy1(t) {
  if (!(!t || typeof CSSAnimation > "u")) for (const e of t.getAnimations({
    subtree: !0
  })) e instanceof CSSAnimation && igh.has(e.animationName) && (e.startTime = 0);
}
var igh,
  ay1 = L({
    "spinnerSync.js"() {
      "use strict";

      E(), igh = new Set(["ui-progress-spin", "cursor-icon-spin"]);
    }
  }),
  EMr,
  rgh = L({
    "icon.types.js"() {
      "use strict";

      E(), EMr = "sm";
    }
  });
function ly1(t) {
  const e = [];
  let n = "";
  for (const i of t.split(" ")) n = n.slice(0, Number.parseInt(i[0], 36)) + i.slice(1), e.push(n);
  return e;
}
function sgh(t) {
  const e = [];
  let n = 0;
  for (const i of t.split(" ")) n += Number.parseInt(i, 36), e.push(String.fromCharCode(n));
  return e;
}
function cy1() {
  const t = sgh(agh),
    e = {};
  for (let n = 0; n < UHe.length; n++) e[UHe[n]] = t[n];
  return e;
}
function uy1() {
  const t = sgh(cgh),
    e = {};
  for (let n = 0; n < t.length; n++) {
    const i = Number.parseInt(lgh.slice(n * pia, (n + 1) * pia), 36);
    e[UHe[i]] = t[n];
  }
  return e;
}
function t_e(t) {
  return Object.hasOwn(lit, t);
}
function ane(t, e = "outline") {
  return e === "filled" ? mia[t] : lit[t];
}
var ogh,
  agh,
  lgh,
  cgh,
  pia,
  UHe,
  lit,
  ugh,
  mia,
  dgh,
  jHe = L({
    "cursor-icons.js"() {
      "use strict";

      E(), ogh = "0account 1dd 1gent 5-circle 6square 5s 6-swarm 1larm-clock 2ert 1rchive 2my-base 2row-bend-up-left eright 7lock-bend-up-left cdown cleft dine-down hleft hright hup cright cup 7racket-from-down jleft jright jup l-dashed eto-down hleft hright hup 6ccw 7ircle-down dleft dright dup 7w 6down 6elbow-down-left hright cup-left fright 6left a-down bup 6right b-down cup 6square-down dfrom-down ileft iright iup dleft h-down itop iup dright i-down jtop jup dto-down gleft gright gup dup 7wap 6u-up-left bright 7p 5s-both-horizontal cvertical 7ccw a-angular 8ontract f-simple 8w 7down-up 7elbow-up-left 8xpand d-simple 7left-right 7out-cardinal 1sterisk 1t 2om 0bandaid 3knote 8s-stack 2rbell 2sketball 1each-umbrella 3ker 6-stop 2ehouse 2ll 4-dot 5slash 1inary 3oculars 1luetooth 1oard-kanban 2ok 4-open 4mark 4s 2wtie 1racket 7-dot 8error 7s-curly e-dot fx 9square 3in 5-hourglass 6simple cst 7lash 2iefcase 2owser 7s 2ush 1ug 3bot 2ilding 8s 2llseye 0calculator 3endar 8-hourglass 2mera 2r 3dholder 2stle 1d 1hart-bars 6line 6pie 7yramid 6scatter 3t-bubble b-chevrons-left-right cellipsis dxclamation cpencil dlus g-center cquestion bs c-grid 4Bubble a-ellipsis cxclamation bquestion as 2eck 5-circle 6square 5s 3f-hat 3ss-king 6tower 3vron-circle-down fleft fright fup 8down c-small 8left c-small 8right d-small 8up a-small 7s-down d-up 9left d-right 9right e-dotted-left 9up b-down 2ip 4-simple 1ircle 6-circle 7dashed 6s 7-check 1lipboard 2ock 3ne 3se 3ud 5-arrow-down cup 6download 6laptop 6upload 1ode 4-brackets 5simple 2g 2llection a-plus 3or-mode 2mmand 4ent 7-dashed 9iscussion 9ot 7s 3pass 7-check 8dot 2nversation 2okie 2pilot 3y 2rners-in 8out b-check csparkle 2st-high 5low 5medium 1redit-card 2oss-medical 5hair 3wn 2ystal-ball 1ube 4-coordinates 5nodes 5transparent 2rrency-btc 9dollar 9eth 3sor-logo 7text 2tlery 1ylinder 0dashboard 2tabase 8-network 1ebug-pause 6restart 6start 8op 2ckchair-umbrella 2sktop-download 2vice-camera d-video 7desktop 7mobile 1iagram 2ff 4-added 5ignored 5modified 6ultiple 5removed 7named 5single b-arrow-right-up cdot 2scard 3play 7-check 9ircle 9onnect 8play 8waves 7s 1ots-3-horizontal 7vertical 1rop 0easel 1dit 1lephant 2lipsis 1nvelope 8-open 1raser 2ror 1xclamation-circle ctriangle 2ecution-parallel asequential 2tensions 1ye 3-closed 4slash 0fast-backward 5forward 1eedback 1ile 4-add 6rrow-right-up 5binary 5chevrons-left-right 6ode 5directory e-create 5image 5list 6ock 5media 5pdf 6lus 5text 6ype-adobe-illustrator gphotoshop ababel czel bevy bicep comejs bower bun ac-plus-plus csharp blojure brystal buda adart bocker aejs blixir bslint af-sharp birebase ageckodriver bit-meta bo cdot brails dphql coovy cunt bulp ahaml cndlebars cskell aionic ajava escript bulia cpyter akarma botlin alatex biquid amaven bustache anpm bunjucks aocaml bdata apdf berl blatformio bowershell brettier cisma colog buppet bython areason cscript bollup bust asass bbt bcala blim btylus bublime bvelte bwift aterraform bypescript avala bite bsc bue aweb-assembly dpack bindows ayarn azig 5zip 4s 3m-reel 5strip 3ter 1lag 4-hill 3me 3sk 5-slash-circle 2oppy-disc 1ocus-window 2ld-dashed 4er 6-active 8rrow-right-up 7check 7dashed 7library 7open bed 7plus 6s 2rk 1unnel 6-simple 0game-controller f-retro 2uge 1ear 2m 1ift 2t-branch 4commit a-horizontal 7pare 4fetch 5ork 4merge 4pull 8-request g-closed ireate hdone iraft 6sh 3hub 6-actions 1lobe 1raduation-cap 3ph 5-line 6scatter 2id 4-plus 5sparkle 3pper 0hamburger 3mer 2sh 2t 1eadphones 4set 3rt 2xagon 1istory 1ome 2urglass 3se 0i-circle 1mage 5-square 1nbox 2finity 3o 2spect 1ssue 5-closed 6draft 5s 0joystick 1son 0kebab-horizontal 6vertical 2y 3board 8-tab 0laptop 2yers 3out-dialog 7empty 7floating-window 7panel-bottom j-dock kon kundock doff 7sidebar-left j-dock koff ln kundock fright k-dock loff mn lundock 8plit-horizontal n-dashed oright-dock uundock dvertical 1eaf 2go 1ibrary 2ghtbulb 9-sparkle 5ning 2nk 4-external 2st-bullets 5checks 5filter 5ordered 5todo 9-subtask 5x 1oading 2cation 3k 4-locked 5unlocked 2go-azure a-devops 5figma 5git 8hub 8lab 5jira 5linear 5markdown 6cp 6icrosoft-teams 5notion 5python 5sentry 6lack 5vscode b-insiders 5x 0mac-mini 2gic-wand 3net 4ifying-glass g-fuzzy hminus hplus hslash-circle iparkle aGlass f-minus gplus gslash-circle 2il 2p 3-pin 2rk-github 4down 2sk-happy 4s-happy 1cp 1egaphone 2ntion 3u 2rge 1ic 3roscope 2nus 5-circle 6small 1obile 2on 4-sparkle 5z 2re 1usic 2te 0new-file 5older 3spaper 1ote 0one-circle 1rganization c-filled 1wl 0package 7-zipper 2int-roller 2lette 2perclip 5plane 2ragraph 2ss 2use 5-circle 2w 1en-nib 3cil 6-square 3tagon 2ople 6-3 2rcent 3son 6-add 7chat-bubble 8ircle 7follow 7plus 1iano 2e-chart 2lcrow 2n 3-slash 2pe 1lan 4e 3y 4-bug 5circle 5slow 6uper-fast 4back-loop 4s-bug 2ug 4-slash 3s 4-circle 5minus 1ointer-arrow 1ug 2lse 2zzle-piece 0question 8-circle 2ote 0radar 3io-tower 1ect-magnifying-glass fGlass 2do 2fresh 2gex 2mote-control 4ve 6-close 2place 7-all 3ort 2turn 2view 1obot 2cket 4ing-chair 1ss 1uler 4s 2n 0satellite 1cales 1eal 4-check 5question 3rch 6-stop 2nd 2rver 6s 2ttings 8-gear 1hapes-square-circle 3re 2ield 6-check 7question 7x 2oe-fast 3pping-bag bsket 1ignal 1kills 6-capability 1lash-circle 2iders 1martwatch 2iley-happy c-square 7neutral 7plus 7sad 1nowflake 1occer-ball 2rt-ascending 5descending 2urce-control 1parkle 7s 2eaker-hifi 8waves 8x 2inner 2lit 5-horizontal 6vertical 2rint 1quare 6-dashed 8ot 6s 7-minus 8plus 8x 1tack 3r 4-empty 5full 3tus-done 8raft 7needs-attention 2op 4-circle 4watch 3refront 1un 1watches 1ymbol-folder 2nc 0t-shirt 1able 3s 2g 3s-chevron-down dleft dright dup 2rget 1erminal 8-rectangle 2xt-aa 6b 5b 5c 5d 5italic 5j 5r 5s 6trikethrough 5t 6-square 6t 5y 1hinking-high 9low 9medium 2reads-parallel 8single 4e-bars 2umbs-down 7up 9-down 6down 6up 1raffic-cone 7Cone 3sh 5can 3y 2easure-chest 3nding-down 9up 2iangle-small-down fleft fright fup 1wig 0unfold-dashed 2lock 2mute 2verified 0vault 1erified 3sions 1ideo-camera 1m 1r 2-headset a-head 0wallet 2nd 2rning 2tch 2veform 1hole-word 1indow 6-pointer-arrow 6s 1rench 0x 1-circle 0yarn 0zap 1ipper 1oom-in 5out 1zz", agh = "1ajd -8p 1wz t 1 1 -w ah -273 18 1wb a9 3 -6 -ke 1 iy 2 2 2 -j3 1 3s 1 a -1f5 -1 -1 1f6 -1 -1 -1ok 8a 1 1 1 -5k -4d 9c 1ww 1 1 -269 1m4 1 -1m4 1m5 -zs 10y 2q -1 -1ra 8u 1ft 7 -1 0 -7 6 -114 0 -k 145 -1r8 1r7 -2k -1ez c9 13u -1od -8 1m9 1x -1v 1w -1v -1na 1nb k4 -i9 -1u -1dw -4p il -a2 1jz 1 5n -5m 1 1 1 -1xc a0 1nd -1w8 6w 32 -80 3k 1qr -1sb 1r8 -1v4 1 6v 1ue -1yb 5y 1 -5z 5y 1 -9o l9 1bp 1 1 1 -1w3 2 39 i8 -lg bu 1k7 1 -1mx 1my -1w2 1ut -1tn 1ux 1 1 1 -1tv 67 2 1md -1me c2 -9q 1ed -1l6 ht 1k2 1 -oa 7o 5w -1an 14n -1l6 1dm 7o -1pa lk 108 -1ep 1p2 1 1 8d 2 2 2 -24o 1lr -1lq 1lr -1lq 1lr -1lq 1lr -1k3 2 kf zn 1y -11z -k2 k7 -c2 1kx -1np -e es -mc bb bf -9 -dw c6 -d4 -6g 1 -1 25i -25h 1vr -1xc 1xd -1ub 1lz c -1np 1le -1nx bn 1fm -1fq -8z 7i 2 -1 1h6 70 -1mk -1w -3j -1 1hq ab -1e 1 1 -1uc 1vp 1 6n -6m -1ac 1ad -1ah 103 af 1 1 -1a3 10r 9d 1 1 -1vt 1vu -70 -1oq 1oo -1it 1pw -1w7 o -1 -2n 2p 1tv -1tp -5 1 1 91 -90 1 8y -n 1 ae -lk 73 1 1b -1a 1zf 1 -26j 44 1yc -4a -1yf 21u -21l 4g -1 hx -m1 mt -nk 1wk 1 -1t7 -3a 1qg -1n5 1tb 1 -5n -1qp lu -in -37 32 -32 8 -3 2y a1 -9l -g 1 iq 1ce 41 -2 28 -p 5 -16 46 -18 1a -5x 1 j 4 2x 2e -7a 58 -2m 1y -2j x r -3o 1 3v -s -32 4j 1e -y o -b -2z -2c 1 1 1 3e -3d 1 34 1f k -1x c r 1k -2t u 21 -1u -1m 4o -2y m -2m -24 4u -s -41 1 2q 24 -3m 3q -12 -x -2y 1 1 1 3f -3e 3c -3b 14 -13 1 3f p -24d 39 1v0 1 -1v0 9a -7z -1a -3d a0 -46 ij 3 -o6 37 -9 9 23b -1wu -6g -38 -3 30 1tf -1ta 42 1qz 1 -1w2 17 28 -27 jf -jc 1l3 -1l2 80 -ca 4b 1u -64 ae -u 3u -2z -4a -59 3f 2 w -u 67 1 1od 1 1 -1um 1un -1bs 1dm -1t 1 1 -1up 1xy -21l 3o jt -jt -42 de 1ae -1jn hx -m2 9p -5h j2 -dd df 1bf -1ug -43 44 1 ij -a8 ba -e8 1x9 1 1 -1w0 20 -2f 1d7 -1cs 1 20 -20 -f 18n -18a 23 -23 -c 18n -15r -1 1be 1 -1in 1sh 1 -1ql -8r bz be -id k1 -1t -ky 5s -31 je 191 -1uu ln -j4 -4l 0 73 2s g 1mq ad -26z 1wn 54 -53 -7n -1ci 1p9 -53 -1kk 1po -53 -1l1 1 -54 1rs -1p7 -x -8x bk -3v -1 -1f 76 -df 7p -1 -1f -1e 6h -6j -46 49 1u6 1 -1lx -89 8n -5d n 2v -bd 5e 1ib b3 -1w2 1l0 b3 1 -1yr bj -6v h5 -lp 1yo -1u2 1ru -1wi 0 24k -1zt 1us -s 1 -1lq -1x 1ci -10n 142 -3e b5 -b4 -1o0 oa 1ds -21r 1yu -1mp -cs 9y -1j 3 1g 0 25 -1i -2v -2a 1r4 85 -gc b5 -7v -1jd l 1ob 1 -l -1m9 -4v -2l -34 1jm 5s -1bf 1sd -20j 1tx -b5 -1ir 1 1tw -1tv 1lp 0 -1lm 0 1 21d -21a g7 15b 0 -1lb 4o 1dp -1c7 -64 1tg -1td -4x 1vi -56 7z -1uv 1jq -1gx -1 -7d 69 5d 1og -1tr 2 -2i 1vm -1n9 -5u 32 2 -1 1q1 1 1 1 -1ny 0 -9f 45 1hz -51 gb -ga -1ds 1dq gd 1 -bb 1 -113 -bo 0 1o2 -1sd -29 iu 19h -1jn -79 1qn -1x0 270 -a3 -1uw a 5s -5w 7l -a0 0 6n gx 1 1 13z -1iu 1o3 2z -ba bb -1z5 -c 1zi -1qm 1dz -1nc 26w 2 2 2 -1vw 1sm -22x 18 3h -3v 20b -2 -1xb 1yi -12 2b 1 -fr -19 -1g8 1va -54 1 1 -r 1 -1ph fg 1 1l8 -1l9 1 14m 0 -1qk 0 3s 1vh 1 1 -1sq 1 1 1 1w2 -1ej -hg 1 1 1sj -1si 1 -4f -2n 1zk 60 1 -60 -1ob -bo 7k 1sg -1se 1 2a 1da -1g2 et -l7 230 -1s3 1od -1sc 1 1sc", lgh = "01070e0f0g0h0i0j0k0l0r0w0x0y0z11161718191a1b1c1h1i1j1k1l1m1n1o1t1x2c2d2q2t2v2w2y2z323c3d3f3n3r3u3x3y3z444547484a4b4c4d4e4j4k4l4m4n4o4p4q4r4s4t4u5556585b5c5d5e5m5n5o5p5q5r5u5x606162636b6e6g6i6j6l6m6n6s6u6w6x7071727375767778797a7b7c7f7g7m7p7s7u7x7y828388898c8e8f8n8o8p8q8r8s8t8u8v8w8x8y8z909192939495969798999a9b9c9d9e9f9g9h9i9j9k9l9m9n9o9p9q9r9s9t9u9v9w9x9y9za0a1a2a3a4a5a6a7a8a9aaabacadaeafagahaiajakalamanaoapaqarasatauavawaxazb1b6b7b9bgbpbqbsbtbubvbxbybzc0c1c2c3c4c5c8cdcecjcncoctcucvcyd0d1d3d5dadbdcdgdkdldndqdsdvdze3e4e5e7ecegeheiejf5f7f8fbfcfdfffhfjfofrftfufwfxg1g2gagbgcgeggghgigjgkgpgth0h2h4h5h7h9hehghhhjhkhohxhyhzi5ibieifihijiminioiqirisitiyizj0j1j3j5j7jcjdjejgjhjkjljnjqjrjsjtjujvjwjyk0k1k2k5k7kakbkckdkekfkgkjkkknkokqkrkukvkxl4l5l7l8lblclllnlolrlsltlulzm2m4m6m8m9mambmcmdme", cgh = "1c6d br -fj 1 ep 2 2 2 -eu 1 ap -ao 1 1 1 1 3 -2 1 4 -2 1 2 3 -2 1 0 4 -2 1 0 2 1 1 93 4a -dc 1 1 aj 2q 0 -d8 1 1 1 8p -8o 4 -3 1 1 2 -1 -2 1 2 3 -2 1 dv 2 2 2 -dy -1 3 -1 3 -1 3 -1 3 -1 2 1 8 34 -3b 8f -8e 2 -1 2 1 -l m -m ac -76 -2j 1 bp -bm -2 1 8a -g -7s 1 -1qm 2j 1qq -3m 3t -2l 1e -1f -7 1 1 1 1 1 1 2r -2p dc -43 -v -8d 2n -2m 1 1 -19 1a 0 0 5 7f 1c -2 28 -p 5 -16 46 -18 1a -3q 1 -1o 4 2x 2e -6p 4n -2m 1y -2j x r -33 50 -1p -s -2i 3z 1e -y o -b -2z -1s 28 2m -4t 2w -28 -n 2n 1f k -1x c r 1k -2t 2e h -1u -1m 4o -2y m -2m -1n 4d -s -3k 1 29 24 -3m 3q -12 -x 29 -4q 1 4o -1o -2z 2x -2w p -o 1 30 p -b0 1 7d -7c 1 1 1 0 -v w 1 2 -1 2 1 1 6 -1 -4 1 1 1 3 1 d8 1 -61 -77 7u -7t 2 -1 -1 3 -1v 13 bv -b2 2 1f -1e 0 1 0 1 0 1 1 8v -7t -11 -u v 6 -5 0 1 3 -2 1 1 -2 1 -17 19 av -dk 2q 2 -1 2 1 1 q 99 -2p 34 -4a -63 6e -8w -1pu 1sd 74 -73 -2q 2r 9d -9c -1px 1py 1 2 -1 2 an -am bn -c1 1c -x -1q4 1q6 -1 -k 8 j -2l 86 -5n -3 1 1 7 0 -5 1 1 1 1 -1r 1s 0 1 1 -15 1 15 4 -3 1 1 2 1 0 -3e 13 -17o 1a0 1 -25 7d 6d -bk an 2 2 2 -as 9l -3v -2 17 -12 -2 -5q 66 3k 1 -1 1 -9q 0 75 -8i z -c r 1 -2l 24 5s -5a 1 2 -1 7g -80 9q -am -1", pia = 2, UHe = ly1(ogh), lit = cy1(), ugh = uy1(), mia = {
        ...lit,
        ...ugh
      }, dgh = lit;
    }
  }),
  hgh,
  pgh,
  mgh,
  dy1 = L({
    "mirrored-icons.js"() {
      "use strict";

      E(), jHe(), hgh = /(^|-)(left|right)(-|$)/, pgh = new Set(["history", "link-external", "list-bullets", "list-ordered", "quote", "redo", "return"]), mgh = new Set(UHe.filter(t => hgh.test(t) || pgh.has(t)));
    }
  });
import { jsx as hy1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as py1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as my1, useContext as fgh } from "./react-runtime/react/esm-index-production.js";
function yw(t) {
  const e = py1(22),
    {
      iconSize: n,
      iconButtonSize: i,
      iconButtonFrame: r,
      iconButtonVariant: s,
      iconButtonTone: o,
      iconButtonRootStyle: a,
      iconButtonIconStyle: l,
      iconButtonIconSize: c,
      buttonSize: u,
      buttonRootStyle: d,
      buttonVariant: h,
      buttonTone: p,
      buttonPrimaryTone: f,
      buttonIconSize: g,
      buttonRounded: _,
      buttonFullWidth: b,
      menuSize: y,
      disabled: S,
      children: k
    } = t,
    w = fgh(IMr),
    T = n ?? w?.iconSize,
    I = i ?? w?.iconButtonSize,
    A = r ?? w?.iconButtonFrame,
    P = s ?? w?.iconButtonVariant,
    M = o ?? w?.iconButtonTone,
    N = a ?? w?.iconButtonRootStyle,
    O = l ?? w?.iconButtonIconStyle,
    U = c ?? w?.iconButtonIconSize,
    j = u ?? w?.buttonSize,
    $ = d ?? w?.buttonRootStyle,
    H = h ?? w?.buttonVariant,
    W = p ?? w?.buttonTone,
    z = f ?? w?.buttonPrimaryTone,
    K = g ?? w?.buttonIconSize,
    G = _ ?? w?.buttonRounded,
    Y = b ?? w?.buttonFullWidth,
    Q = y ?? w?.menuSize,
    X = S ?? w?.disabled;
  let ee;
  e[0] !== T || e[1] !== $ || e[2] !== H || e[3] !== W || e[4] !== z || e[5] !== K || e[6] !== G || e[7] !== Y || e[8] !== Q || e[9] !== X || e[10] !== I || e[11] !== A || e[12] !== P || e[13] !== M || e[14] !== N || e[15] !== O || e[16] !== U || e[17] !== j ? (ee = {
    iconSize: T,
    iconButtonSize: I,
    iconButtonFrame: A,
    iconButtonVariant: P,
    iconButtonTone: M,
    iconButtonRootStyle: N,
    iconButtonIconStyle: O,
    iconButtonIconSize: U,
    buttonSize: j,
    buttonRootStyle: $,
    buttonVariant: H,
    buttonTone: W,
    buttonPrimaryTone: z,
    buttonIconSize: K,
    buttonRounded: G,
    buttonFullWidth: Y,
    menuSize: Q,
    disabled: X
  }, e[0] = T, e[1] = $, e[2] = H, e[3] = W, e[4] = z, e[5] = K, e[6] = G, e[7] = Y, e[8] = Q, e[9] = X, e[10] = I, e[11] = A, e[12] = P, e[13] = M, e[14] = N, e[15] = O, e[16] = U, e[17] = j, e[18] = ee) : ee = e[18];
  const te = ee;
  let ie;
  return e[19] !== k || e[20] !== te ? (ie = hy1(IMr.Provider, {
    value: te,
    children: k
  }), e[19] = k, e[20] = te, e[21] = ie) : ie = e[21], ie;
}
function $6e() {
  return fgh(IMr);
}
var IMr,
  uR = L({
    "variant-enforcer.js"() {
      "use strict";

      E(), IMr = my1(void 0);
    }
  });
import { jsx as fy1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gy1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function fia(t, e, n) {
  return [dR.base, ggh(t), vy1(e), _y1(n)];
}
function xMr(t) {
  return typeof t == "string" && !t.startsWith("var(");
}
function ggh(t) {
  if (!xMr(t)) return dR.noPresetSize;
  switch (t) {
    case "xs":
      return dR.sizeXs;
    case "sm":
      return dR.sizeSm;
    case "base":
      return dR.sizeBase;
    case "lg":
      return dR.sizeLg;
    case "xl":
      return dR.sizeXl;
    case "2xl":
      return dR.size2xl;
  }
}
function vy1(t) {
  switch (t) {
    case "primary":
      return dR.colorPrimary;
    case "secondary":
      return dR.colorSecondary;
    case "tertiary":
      return dR.colorTertiary;
    case "quaternary":
      return dR.colorQuaternary;
    case "git-added":
      return dR.colorGitAdded;
    case "git-modified":
      return dR.colorGitModified;
    case "git-removed":
      return dR.colorGitRemoved;
    case "git-untracked":
      return dR.colorGitUntracked;
    case "cyan":
      return dR.colorCyan;
    case "blue":
      return dR.colorBlue;
    case "red":
      return dR.colorRed;
    case "green":
      return dR.colorGreen;
    case "success":
      return dR.colorSuccess;
    case "danger":
      return dR.colorDanger;
    case "yellow":
      return dR.colorYellow;
    case "magenta":
      return dR.colorMagenta;
    case "orange":
      return dR.colorOrange;
    case "purple":
      return dR.colorPurple;
    case "accent":
      return dR.colorAccent;
    case "brand":
      return dR.colorBrand;
    case void 0:
      return dR.noColor;
  }
}
function _y1(t) {
  switch (t) {
    case "spin":
      return dR.modifierSpin;
    case "disabled":
      return dR.modifierDisabled;
    case "hidden":
      return dR.modifierHidden;
    case void 0:
      return dR.noModifier;
  }
}
function by1(t) {
  if (!(typeof t != "string" || t.length === 0)) return `"${t}"`;
}
function $t(t) {
  const e = gy1(13),
    {
      name: n,
      modifier: i,
      syncSpin: r,
      variant: s,
      size: o,
      color: a,
      capTrim: l,
      className: c,
      rootStyle: u,
      style: d,
      title: h,
      "aria-label": p,
      "aria-hidden": f,
      ref: g
    } = t,
    _ = r === void 0 ? !0 : r,
    b = s === void 0 ? "outline" : s,
    y = l === void 0 ? !1 : l,
    S = $6e();
  let k;
  e[0] !== g || e[1] !== i || e[2] !== _ ? (k = H => {
    typeof g == "function" ? g(H) : g && (g.current = H), H && i === "spin" && _ && oy1(H);
  }, e[0] = g, e[1] = i, e[2] = _, e[3] = k) : k = e[3];
  const w = k,
    T = o ?? S?.iconSize ?? EMr,
    I = xMr(T),
    A = xD() === "rtl" && mgh.has(n);
  process.env.NODE_ENV === "development" && !t_e(n) && console.warn(`[Icon] "${n}" is not a valid CursorIconName. For VSCode legacy icons, use the Codicon component instead.`);
  const P = by1(ane(n, b)),
    M = {
      ...(P ? {
        "--cursor-icon-content": P
      } : {}),
      ...(I ? {} : {
        "--icon-size": typeof T == "number" ? `${T}px` : T
      }),
      ...d
    },
    N = yr({
      rootClass: "ui-icon",
      stylexStyles: [fia(T, a, i), A && TMr.root, y && dR.capTrim, u],
      className: pi("cursor-icon", c),
      style: M
    }),
    O = I ? T : void 0,
    U = h ?? p,
    j = f ?? (p ? void 0 : !0);
  let $;
  return e[4] !== N.className || e[5] !== N.style || e[6] !== a || e[7] !== n || e[8] !== w || e[9] !== O || e[10] !== U || e[11] !== j ? ($ = fy1("i", {
    ref: w,
    className: N.className,
    "data-icon-name": n,
    "data-size": O,
    "data-color": a,
    style: N.style,
    title: U,
    "aria-hidden": j
  }), e[4] = N.className, e[5] = N.style, e[6] = a, e[7] = n, e[8] = w, e[9] = O, e[10] = U, e[11] = j, e[12] = $) : $ = e[12], $;
}
var dR,
  xd = L({
    "icon.js"() {
      "use strict";

      E(), hia(), rv(), ay1(), rgh(), dy1(), uR(), Vj(), jHe(), Zu(), dR = {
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
import { jsx as AMr, jsxs as yy1 } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Sy1 } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vgh(t) {
  const e = Sy1(16),
    {
      accentColor: n,
      backgroundAccentColor: i,
      backgroundColor: r,
      backgroundMix: s,
      icon: o,
      size: a
    } = t,
    l = n === void 0 ? Aoe["--cursor-text-secondary"] : n,
    c = s === void 0 ? 9 : s,
    u = a === void 0 ? "md" : a,
    d = i ?? "var(--cursor-base)",
    h = u === "sm" ? Fui.sizeSm : u === "lg" ? Fui.sizeLg : Fui.sizeMd;
  let p;
  e[0] !== l || e[1] !== r || e[2] !== c || e[3] !== d || e[4] !== h ? (p = yr({
    rootClass: "ui-glass-icon",
    stylexStyles: [Fui.root, h],
    style: {
      "--glass-icon-accent": l,
      background: r ?? `color-mix(in oklab, ${d} ${c}%, transparent)`
    }
  }), e[0] = l, e[1] = r, e[2] = c, e[3] = d, e[4] = h, e[5] = p) : p = e[5];
  const f = p;
  let g, _, b;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (g = AMr("span", {
    className: "ui-10l6tqk ui-10a8y8t ui-1pjcqnp ui-47corl ui-l7bsva",
    "aria-hidden": !0
  }), _ = AMr("span", {
    className: "ui-10l6tqk ui-10a8y8t ui-1pjcqnp ui-47corl ui-1w4n3y8",
    "aria-hidden": !0
  }), b = AMr("span", {
    className: "ui-10l6tqk ui-rcmars ui-1pjcqnp ui-47corl ui-mkeg23 ui-1y0btm7 ui-9r1u3d ui-pd0tk5",
    "aria-hidden": !0
  }), e[6] = g, e[7] = _, e[8] = b) : (g = e[6], _ = e[7], b = e[8]);
  const y = _gh[u];
  let S;
  e[9] !== o || e[10] !== y ? (S = AMr($t, {
    name: o,
    variant: "filled",
    size: y,
    className: "ui-1n2onr6 ui-1vjfegm",
    "aria-hidden": !0
  }), e[9] = o, e[10] = y, e[11] = S) : S = e[11];
  let k;
  return e[12] !== f.className || e[13] !== f.style || e[14] !== S ? (k = yy1("span", {
    className: f.className,
    style: f.style,
    children: [g, _, b, S]
  }), e[12] = f.className, e[13] = f.style, e[14] = S, e[15] = k) : k = e[15], k;
}
var Fui,
  _gh,
  bgh = L({
    "GlassIcon.js"() {
      "use strict";

      E(), j6e(), Zu(), xd(), Fui = {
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
      }, _gh = {
        sm: 14,
        md: 16,
        lg: 16
      };
    }
  }),
  gia,
  j8,
  LW,
  RMr,
  PMr,
  via,
  ygh,
  eUt,
  cit,
  $8 = L({
    "typography.stylex.js"() {
      "use strict";

      E(), gia = {
        root: {
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-19ji09o",
          kb6lSQ: "ui-t1j8c4",
          $$css: !0
        }
      }, j8 = {
        root: {
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          kb6lSQ: "ui-14s4slr",
          $$css: !0
        }
      }, LW = {
        root: {
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          kb6lSQ: "ui-vu1jfw",
          $$css: !0
        }
      }, RMr = {
        root: {
          kGuDYH: "ui-fc7y3v",
          kLWn49: "ui-1yxxptd",
          kb6lSQ: "ui-1bignsj",
          $$css: !0
        }
      }, PMr = {
        root: {
          kGuDYH: "ui-19d36u7",
          kLWn49: "ui-dod15v",
          kb6lSQ: "ui-k22nv0",
          $$css: !0
        }
      }, via = {
        root: {
          kGuDYH: "ui-wsyq91",
          kLWn49: "ui-19v9tvf",
          kb6lSQ: "ui-1h56xvc",
          $$css: !0
        }
      }, ygh = {
        root: {
          kGuDYH: "ui-1i1m3gp",
          kLWn49: "ui-eqr9p9",
          kb6lSQ: "ui-qhv51x",
          $$css: !0
        }
      }, eUt = {
        root: {
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          $$css: !0
        }
      }, cit = {
        root: {
          khiITx: "ui-vmahel",
          kTUp5R: "ui-lh3980",
          $$css: !0
        }
      };
    }
  });
function MMr() {
  return typeof window < "u";
}
function HY(t) {
  return DMr(t) ? (t.nodeName || "").toLowerCase() : "#document";
}
function _P(t) {
  var e;
  return (t == null || (e = t.ownerDocument) == null ? void 0 : e.defaultView) || window;
}
function uit(t) {
  var e;
  return (e = (DMr(t) ? t.ownerDocument : t.document) || window.document) == null ? void 0 : e.documentElement;
}
function DMr(t) {
  return MMr() ? t instanceof Node || t instanceof _P(t).Node : !1;
}
function Vb(t) {
  return MMr() ? t instanceof Element || t instanceof _P(t).Element : !1;
}
function MC(t) {
  return MMr() ? t instanceof HTMLElement || t instanceof _P(t).HTMLElement : !1;
}
function mSt(t) {
  return !MMr() || typeof ShadowRoot > "u" ? !1 : t instanceof ShadowRoot || t instanceof _P(t).ShadowRoot;
}
function Bui(t) {
  const {
    overflow: e,
    overflowX: n,
    overflowY: i,
    display: r
  } = Roe(t);
  return /auto|scroll|overlay|hidden|clip/.test(e + i + n) && r !== "inline" && r !== "contents";
}
function ky1(t) {
  return /^(table|td|th)$/.test(HY(t));
}
function NMr(t) {
  try {
    if (t.matches(":popover-open")) return !0;
  } catch {}
  try {
    return t.matches(":modal");
  } catch {
    return !1;
  }
}
function _ia(t) {
  const e = Vb(t) ? Roe(t) : t;
  return fSt(e.transform) || fSt(e.translate) || fSt(e.scale) || fSt(e.rotate) || fSt(e.perspective) || !LMr() && (fSt(e.backdropFilter) || fSt(e.filter)) || kgh.test(e.willChange || "") || wgh.test(e.contain || "");
}
function wy1(t) {
  let e = PRe(t);
  for (; MC(e) && !D0e(e);) {
    if (_ia(e)) return e;
    if (NMr(e)) return null;
    e = PRe(e);
  }
  return null;
}
function LMr() {
  return yia == null && (yia = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), yia;
}
function D0e(t) {
  return /^(html|body|#document)$/.test(HY(t));
}
function Roe(t) {
  return _P(t).getComputedStyle(t);
}
function OMr(t) {
  return Vb(t) ? {
    scrollLeft: t.scrollLeft,
    scrollTop: t.scrollTop
  } : {
    scrollLeft: t.scrollX,
    scrollTop: t.scrollY
  };
}
function PRe(t) {
  if (HY(t) === "html") return t;
  const e = t.assignedSlot || t.parentNode || mSt(t) && t.host || uit(t);
  return mSt(e) ? e.host : e;
}
function Sgh(t) {
  const e = PRe(t);
  return D0e(e) ? (t.ownerDocument || t).body : MC(e) && Bui(e) ? e : Sgh(e);
}
function $He(t, e, n) {
  var i;
  e === void 0 && (e = []), n === void 0 && (n = !0);
  const r = Sgh(t),
    s = r === ((i = t.ownerDocument) == null ? void 0 : i.body),
    o = _P(r);
  if (s) {
    const a = bia(o);
    return e.concat(o, o.visualViewport || [], Bui(r) ? r : [], a && n ? $He(a) : []);
  } else return e.concat(r, $He(r, [], n));
}
function bia(t) {
  return t.parent && Object.getPrototypeOf(t.parent) ? t.frameElement : null;
}
var kgh,
  wgh,
  fSt,
  yia,
  tC = L({
    "floating-ui.utils.dom.js"() {
      E(), kgh = /transform|translate|scale|rotate|perspective|filter/, wgh = /paint|layout|strict|content/, fSt = t => !!t && t !== "none";
    }
  });
import * as Cy1 from "./react-runtime/react/esm-index-production.js";
var HHe,
  fyn = L({
    "safeReact.js"() {
      E(), HHe = {
        ...Cy1
      };
    }
  });
function Uc(t) {
  const e = pB(Ty1).current;
  return e.next = t, Cgh(e.effect), e.trampoline;
}
function Ty1() {
  const t = {
    next: void 0,
    callback: Ey1,
    trampoline: (...e) => t.callback?.(...e),
    effect: () => {
      t.callback = t.next;
    }
  };
  return t;
}
function Ey1() {
  if (process.env.NODE_ENV !== "production") throw new Error("Base UI: Cannot call an event handler while rendering.");
}
var FMr,
  Cgh,
  L1 = L({
    "useStableCallback.js"() {
      E(), fyn(), $Y(), FMr = HHe.useInsertionEffect, Cgh = FMr && FMr !== HHe.useLayoutEffect ? FMr : t => t();
    }
  }),
  gSt,
  BMr = L({
    "error.js"() {
      E(), Ufh(), gSt = Bfh("error", "Base UI");
    }
  });
import * as Iy1 from "./react-runtime/react/esm-index-production.js";
var Tgh,
  Ru,
  Kv = L({
    "useIsoLayoutEffect.js"() {
      E(), Tgh = () => {}, Ru = typeof document < "u" ? Iy1.useLayoutEffect : Tgh;
    }
  });
import * as Egh from "./react-runtime/react/esm-index-production.js";
function UMr(t = !1) {
  const e = Egh.useContext(jMr);
  if (e === void 0 && !t) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: CompositeRootContext is missing. Composite parts must be placed within <Composite.Root>." : N1(16));
  return e;
}
var jMr,
  Uui = L({
    "CompositeRootContext.js"() {
      E(), Mk(), jMr = Egh.createContext(void 0), process.env.NODE_ENV !== "production" && (jMr.displayName = "CompositeRootContext");
    }
  });
import * as xy1 from "./react-runtime/react/esm-index-production.js";