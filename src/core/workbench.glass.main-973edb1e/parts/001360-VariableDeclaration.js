var ulp,
  dlp,
  NTa,
  LTa,
  hlp,
  plp,
  tdS = L({
    "ResponseComparison.js"() {
      "use strict";

      E(), Goe(), KuS(), L$t(), tL(), ulp = 6, dlp = 'a, button, input, select, textarea, [role="button"]', NTa = "The alternate response is not billed", LTa = .5, hlp = .25, plp = [0, .25, .5, .75, 1];
    }
  });
import { c as ndS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as mlp, useLayoutEffect as idS } from "./react-runtime/react/esm-index-production.js";
function kHt(t) {
  const e = ndS(7),
    n = t?.enabled ?? !0,
    [i, r] = mlp(null),
    [s, o] = mlp(0);
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = h => {
    r(h);
  }, e[0] = a) : a = e[0];
  const l = a;
  let c, u;
  e[1] !== n || e[2] !== i ? (c = () => {
    if (!n || !i) return;
    const h = f => {
      o(g => g === f ? g : f);
    };
    o(f => {
      const g = i.offsetWidth;
      return f === g ? f : g;
    });
    const p = new ResizeObserver(() => {
      h(i.offsetWidth);
    });
    return p.observe(i), () => {
      p.disconnect();
    };
  }, u = [n, i], e[1] = n, e[2] = i, e[3] = c, e[4] = u) : (c = e[3], u = e[4]), idS(c, u);
  let d;
  return e[5] !== s ? (d = {
    ref: l,
    width: s
  }, e[5] = s, e[6] = d) : d = e[6], d;
}
var OTa,
  U8r = L({
    "useElementWidth.js"() {
      "use strict";

      E(), OTa = 420;
    }
  }),
  flp,
  FTa,
  rdS = L({
    "bidi-data.js"() {
      E(), flp = ["BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "S", "B", "S", "WS", "B", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "B", "B", "B", "S", "WS", "ON", "ON", "ET", "ET", "ET", "ON", "ON", "ON", "ON", "ON", "ES", "CS", "ES", "CS", "CS", "EN", "EN", "EN", "EN", "EN", "EN", "EN", "EN", "EN", "EN", "CS", "ON", "ON", "ON", "ON", "ON", "ON", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "ON", "ON", "ON", "ON", "ON", "ON", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "ON", "ON", "ON", "ON", "BN", "BN", "BN", "BN", "BN", "BN", "B", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "BN", "CS", "ON", "ET", "ET", "ET", "ET", "ON", "ON", "ON", "ON", "L", "ON", "ON", "BN", "ON", "ON", "ET", "ET", "EN", "EN", "ON", "L", "ON", "ON", "ON", "EN", "L", "ON", "ON", "ON", "ON", "ON", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "ON", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "L", "ON", "L", "L", "L", "L", "L", "L", "L", "L"], FTa = [[697, 698, "ON"], [706, 719, "ON"], [722, 735, "ON"], [741, 749, "ON"], [751, 767, "ON"], [768, 879, "NSM"], [884, 885, "ON"], [894, 894, "ON"], [900, 901, "ON"], [903, 903, "ON"], [1014, 1014, "ON"], [1155, 1161, "NSM"], [1418, 1418, "ON"], [1421, 1422, "ON"], [1423, 1423, "ET"], [1424, 1424, "R"], [1425, 1469, "NSM"], [1470, 1470, "R"], [1471, 1471, "NSM"], [1472, 1472, "R"], [1473, 1474, "NSM"], [1475, 1475, "R"], [1476, 1477, "NSM"], [1478, 1478, "R"], [1479, 1479, "NSM"], [1480, 1535, "R"], [1536, 1541, "AN"], [1542, 1543, "ON"], [1544, 1544, "AL"], [1545, 1546, "ET"], [1547, 1547, "AL"], [1548, 1548, "CS"], [1549, 1549, "AL"], [1550, 1551, "ON"], [1552, 1562, "NSM"], [1563, 1610, "AL"], [1611, 1631, "NSM"], [1632, 1641, "AN"], [1642, 1642, "ET"], [1643, 1644, "AN"], [1645, 1647, "AL"], [1648, 1648, "NSM"], [1649, 1749, "AL"], [1750, 1756, "NSM"], [1757, 1757, "AN"], [1758, 1758, "ON"], [1759, 1764, "NSM"], [1765, 1766, "AL"], [1767, 1768, "NSM"], [1769, 1769, "ON"], [1770, 1773, "NSM"], [1774, 1775, "AL"], [1776, 1785, "EN"], [1786, 1808, "AL"], [1809, 1809, "NSM"], [1810, 1839, "AL"], [1840, 1866, "NSM"], [1867, 1957, "AL"], [1958, 1968, "NSM"], [1969, 1983, "AL"], [1984, 2026, "R"], [2027, 2035, "NSM"], [2036, 2037, "R"], [2038, 2041, "ON"], [2042, 2044, "R"], [2045, 2045, "NSM"], [2046, 2069, "R"], [2070, 2073, "NSM"], [2074, 2074, "R"], [2075, 2083, "NSM"], [2084, 2084, "R"], [2085, 2087, "NSM"], [2088, 2088, "R"], [2089, 2093, "NSM"], [2094, 2136, "R"], [2137, 2139, "NSM"], [2140, 2143, "R"], [2144, 2191, "AL"], [2192, 2193, "AN"], [2194, 2198, "AL"], [2199, 2207, "NSM"], [2208, 2249, "AL"], [2250, 2273, "NSM"], [2274, 2274, "AN"], [2275, 2306, "NSM"], [2362, 2362, "NSM"], [2364, 2364, "NSM"], [2369, 2376, "NSM"], [2381, 2381, "NSM"], [2385, 2391, "NSM"], [2402, 2403, "NSM"], [2433, 2433, "NSM"], [2492, 2492, "NSM"], [2497, 2500, "NSM"], [2509, 2509, "NSM"], [2530, 2531, "NSM"], [2546, 2547, "ET"], [2555, 2555, "ET"], [2558, 2558, "NSM"], [2561, 2562, "NSM"], [2620, 2620, "NSM"], [2625, 2626, "NSM"], [2631, 2632, "NSM"], [2635, 2637, "NSM"], [2641, 2641, "NSM"], [2672, 2673, "NSM"], [2677, 2677, "NSM"], [2689, 2690, "NSM"], [2748, 2748, "NSM"], [2753, 2757, "NSM"], [2759, 2760, "NSM"], [2765, 2765, "NSM"], [2786, 2787, "NSM"], [2801, 2801, "ET"], [2810, 2815, "NSM"], [2817, 2817, "NSM"], [2876, 2876, "NSM"], [2879, 2879, "NSM"], [2881, 2884, "NSM"], [2893, 2893, "NSM"], [2901, 2902, "NSM"], [2914, 2915, "NSM"], [2946, 2946, "NSM"], [3008, 3008, "NSM"], [3021, 3021, "NSM"], [3059, 3064, "ON"], [3065, 3065, "ET"], [3066, 3066, "ON"], [3072, 3072, "NSM"], [3076, 3076, "NSM"], [3132, 3132, "NSM"], [3134, 3136, "NSM"], [3142, 3144, "NSM"], [3146, 3149, "NSM"], [3157, 3158, "NSM"], [3170, 3171, "NSM"], [3192, 3198, "ON"], [3201, 3201, "NSM"], [3260, 3260, "NSM"], [3276, 3277, "NSM"], [3298, 3299, "NSM"], [3328, 3329, "NSM"], [3387, 3388, "NSM"], [3393, 3396, "NSM"], [3405, 3405, "NSM"], [3426, 3427, "NSM"], [3457, 3457, "NSM"], [3530, 3530, "NSM"], [3538, 3540, "NSM"], [3542, 3542, "NSM"], [3633, 3633, "NSM"], [3636, 3642, "NSM"], [3647, 3647, "ET"], [3655, 3662, "NSM"], [3761, 3761, "NSM"], [3764, 3772, "NSM"], [3784, 3790, "NSM"], [3864, 3865, "NSM"], [3893, 3893, "NSM"], [3895, 3895, "NSM"], [3897, 3897, "NSM"], [3898, 3901, "ON"], [3953, 3966, "NSM"], [3968, 3972, "NSM"], [3974, 3975, "NSM"], [3981, 3991, "NSM"], [3993, 4028, "NSM"], [4038, 4038, "NSM"], [4141, 4144, "NSM"], [4146, 4151, "NSM"], [4153, 4154, "NSM"], [4157, 4158, "NSM"], [4184, 4185, "NSM"], [4190, 4192, "NSM"], [4209, 4212, "NSM"], [4226, 4226, "NSM"], [4229, 4230, "NSM"], [4237, 4237, "NSM"], [4253, 4253, "NSM"], [4957, 4959, "NSM"], [5008, 5017, "ON"], [5120, 5120, "ON"], [5760, 5760, "WS"], [5787, 5788, "ON"], [5906, 5908, "NSM"], [5938, 5939, "NSM"], [5970, 5971, "NSM"], [6002, 6003, "NSM"], [6068, 6069, "NSM"], [6071, 6077, "NSM"], [6086, 6086, "NSM"], [6089, 6099, "NSM"], [6107, 6107, "ET"], [6109, 6109, "NSM"], [6128, 6137, "ON"], [6144, 6154, "ON"], [6155, 6157, "NSM"], [6158, 6158, "BN"], [6159, 6159, "NSM"], [6277, 6278, "NSM"], [6313, 6313, "NSM"], [6432, 6434, "NSM"], [6439, 6440, "NSM"], [6450, 6450, "NSM"], [6457, 6459, "NSM"], [6464, 6464, "ON"], [6468, 6469, "ON"], [6622, 6655, "ON"], [6679, 6680, "NSM"], [6683, 6683, "NSM"], [6742, 6742, "NSM"], [6744, 6750, "NSM"], [6752, 6752, "NSM"], [6754, 6754, "NSM"], [6757, 6764, "NSM"], [6771, 6780, "NSM"], [6783, 6783, "NSM"], [6832, 6877, "NSM"], [6880, 6891, "NSM"], [6912, 6915, "NSM"], [6964, 6964, "NSM"], [6966, 6970, "NSM"], [6972, 6972, "NSM"], [6978, 6978, "NSM"], [7019, 7027, "NSM"], [7040, 7041, "NSM"], [7074, 7077, "NSM"], [7080, 7081, "NSM"], [7083, 7085, "NSM"], [7142, 7142, "NSM"], [7144, 7145, "NSM"], [7149, 7149, "NSM"], [7151, 7153, "NSM"], [7212, 7219, "NSM"], [7222, 7223, "NSM"], [7376, 7378, "NSM"], [7380, 7392, "NSM"], [7394, 7400, "NSM"], [7405, 7405, "NSM"], [7412, 7412, "NSM"], [7416, 7417, "NSM"], [7616, 7679, "NSM"], [8125, 8125, "ON"], [8127, 8129, "ON"], [8141, 8143, "ON"], [8157, 8159, "ON"], [8173, 8175, "ON"], [8189, 8190, "ON"], [8192, 8202, "WS"], [8203, 8205, "BN"], [8207, 8207, "R"], [8208, 8231, "ON"], [8232, 8232, "WS"], [8233, 8233, "B"], [8234, 8238, "BN"], [8239, 8239, "CS"], [8240, 8244, "ET"], [8245, 8259, "ON"], [8260, 8260, "CS"], [8261, 8286, "ON"], [8287, 8287, "WS"], [8288, 8303, "BN"], [8304, 8304, "EN"], [8308, 8313, "EN"], [8314, 8315, "ES"], [8316, 8318, "ON"], [8320, 8329, "EN"], [8330, 8331, "ES"], [8332, 8334, "ON"], [8352, 8399, "ET"], [8400, 8432, "NSM"], [8448, 8449, "ON"], [8451, 8454, "ON"], [8456, 8457, "ON"], [8468, 8468, "ON"], [8470, 8472, "ON"], [8478, 8483, "ON"], [8485, 8485, "ON"], [8487, 8487, "ON"], [8489, 8489, "ON"], [8494, 8494, "ET"], [8506, 8507, "ON"], [8512, 8516, "ON"], [8522, 8525, "ON"], [8528, 8543, "ON"], [8585, 8587, "ON"], [8592, 8721, "ON"], [8722, 8722, "ES"], [8723, 8723, "ET"], [8724, 9013, "ON"], [9083, 9108, "ON"], [9110, 9257, "ON"], [9280, 9290, "ON"], [9312, 9351, "ON"], [9352, 9371, "EN"], [9450, 9899, "ON"], [9901, 10239, "ON"], [10496, 11123, "ON"], [11126, 11263, "ON"], [11493, 11498, "ON"], [11503, 11505, "NSM"], [11513, 11519, "ON"], [11647, 11647, "NSM"], [11744, 11775, "NSM"], [11776, 11869, "ON"], [11904, 11929, "ON"], [11931, 12019, "ON"], [12032, 12245, "ON"], [12272, 12287, "ON"], [12288, 12288, "WS"], [12289, 12292, "ON"], [12296, 12320, "ON"], [12330, 12333, "NSM"], [12336, 12336, "ON"], [12342, 12343, "ON"], [12349, 12351, "ON"], [12441, 12442, "NSM"], [12443, 12444, "ON"], [12448, 12448, "ON"], [12539, 12539, "ON"], [12736, 12773, "ON"], [12783, 12783, "ON"], [12829, 12830, "ON"], [12880, 12895, "ON"], [12924, 12926, "ON"], [12977, 12991, "ON"], [13004, 13007, "ON"], [13175, 13178, "ON"], [13278, 13279, "ON"], [13311, 13311, "ON"], [19904, 19967, "ON"], [42128, 42182, "ON"], [42509, 42511, "ON"], [42607, 42610, "NSM"], [42611, 42611, "ON"], [42612, 42621, "NSM"], [42622, 42623, "ON"], [42654, 42655, "NSM"], [42736, 42737, "NSM"], [42752, 42785, "ON"], [42888, 42888, "ON"], [43010, 43010, "NSM"], [43014, 43014, "NSM"], [43019, 43019, "NSM"], [43045, 43046, "NSM"], [43048, 43051, "ON"], [43052, 43052, "NSM"], [43064, 43065, "ET"], [43124, 43127, "ON"], [43204, 43205, "NSM"], [43232, 43249, "NSM"], [43263, 43263, "NSM"], [43302, 43309, "NSM"], [43335, 43345, "NSM"], [43392, 43394, "NSM"], [43443, 43443, "NSM"], [43446, 43449, "NSM"], [43452, 43453, "NSM"], [43493, 43493, "NSM"], [43561, 43566, "NSM"], [43569, 43570, "NSM"], [43573, 43574, "NSM"], [43587, 43587, "NSM"], [43596, 43596, "NSM"], [43644, 43644, "NSM"], [43696, 43696, "NSM"], [43698, 43700, "NSM"], [43703, 43704, "NSM"], [43710, 43711, "NSM"], [43713, 43713, "NSM"], [43756, 43757, "NSM"], [43766, 43766, "NSM"], [43882, 43883, "ON"], [44005, 44005, "NSM"], [44008, 44008, "NSM"], [44013, 44013, "NSM"], [64285, 64285, "R"], [64286, 64286, "NSM"], [64287, 64296, "R"], [64297, 64297, "ES"], [64298, 64335, "R"], [64336, 64450, "AL"], [64451, 64466, "ON"], [64467, 64829, "AL"], [64830, 64847, "ON"], [64848, 64911, "AL"], [64912, 64913, "ON"], [64914, 64967, "AL"], [64968, 64975, "ON"], [64976, 65007, "BN"], [65008, 65020, "AL"], [65021, 65023, "ON"], [65024, 65039, "NSM"], [65040, 65049, "ON"], [65056, 65071, "NSM"], [65072, 65103, "ON"], [65104, 65104, "CS"], [65105, 65105, "ON"], [65106, 65106, "CS"], [65108, 65108, "ON"], [65109, 65109, "CS"], [65110, 65118, "ON"], [65119, 65119, "ET"], [65120, 65121, "ON"], [65122, 65123, "ES"], [65124, 65126, "ON"], [65128, 65128, "ON"], [65129, 65130, "ET"], [65131, 65131, "ON"], [65136, 65278, "AL"], [65279, 65279, "BN"], [65281, 65282, "ON"], [65283, 65285, "ET"], [65286, 65290, "ON"], [65291, 65291, "ES"], [65292, 65292, "CS"], [65293, 65293, "ES"], [65294, 65295, "CS"], [65296, 65305, "EN"], [65306, 65306, "CS"], [65307, 65312, "ON"], [65339, 65344, "ON"], [65371, 65381, "ON"], [65504, 65505, "ET"], [65506, 65508, "ON"], [65509, 65510, "ET"], [65512, 65518, "ON"], [65520, 65528, "BN"], [65529, 65533, "ON"], [65534, 65535, "BN"], [65793, 65793, "ON"], [65856, 65932, "ON"], [65936, 65948, "ON"], [65952, 65952, "ON"], [66045, 66045, "NSM"], [66272, 66272, "NSM"], [66273, 66299, "EN"], [66422, 66426, "NSM"], [67584, 67870, "R"], [67871, 67871, "ON"], [67872, 68096, "R"], [68097, 68099, "NSM"], [68100, 68100, "R"], [68101, 68102, "NSM"], [68103, 68107, "R"], [68108, 68111, "NSM"], [68112, 68151, "R"], [68152, 68154, "NSM"], [68155, 68158, "R"], [68159, 68159, "NSM"], [68160, 68324, "R"], [68325, 68326, "NSM"], [68327, 68408, "R"], [68409, 68415, "ON"], [68416, 68863, "R"], [68864, 68899, "AL"], [68900, 68903, "NSM"], [68904, 68911, "AL"], [68912, 68921, "AN"], [68922, 68927, "AL"], [68928, 68937, "AN"], [68938, 68968, "R"], [68969, 68973, "NSM"], [68974, 68974, "ON"], [68975, 69215, "R"], [69216, 69246, "AN"], [69247, 69290, "R"], [69291, 69292, "NSM"], [69293, 69311, "R"], [69312, 69327, "AL"], [69328, 69336, "ON"], [69337, 69369, "AL"], [69370, 69375, "NSM"], [69376, 69423, "R"], [69424, 69445, "AL"], [69446, 69456, "NSM"], [69457, 69487, "AL"], [69488, 69505, "R"], [69506, 69509, "NSM"], [69510, 69631, "R"], [69633, 69633, "NSM"], [69688, 69702, "NSM"], [69714, 69733, "ON"], [69744, 69744, "NSM"], [69747, 69748, "NSM"], [69759, 69761, "NSM"], [69811, 69814, "NSM"], [69817, 69818, "NSM"], [69826, 69826, "NSM"], [69888, 69890, "NSM"], [69927, 69931, "NSM"], [69933, 69940, "NSM"], [70003, 70003, "NSM"], [70016, 70017, "NSM"], [70070, 70078, "NSM"], [70089, 70092, "NSM"], [70095, 70095, "NSM"], [70191, 70193, "NSM"], [70196, 70196, "NSM"], [70198, 70199, "NSM"], [70206, 70206, "NSM"], [70209, 70209, "NSM"], [70367, 70367, "NSM"], [70371, 70378, "NSM"], [70400, 70401, "NSM"], [70459, 70460, "NSM"], [70464, 70464, "NSM"], [70502, 70508, "NSM"], [70512, 70516, "NSM"], [70587, 70592, "NSM"], [70606, 70606, "NSM"], [70608, 70608, "NSM"], [70610, 70610, "NSM"], [70625, 70626, "NSM"], [70712, 70719, "NSM"], [70722, 70724, "NSM"], [70726, 70726, "NSM"], [70750, 70750, "NSM"], [70835, 70840, "NSM"], [70842, 70842, "NSM"], [70847, 70848, "NSM"], [70850, 70851, "NSM"], [71090, 71093, "NSM"], [71100, 71101, "NSM"], [71103, 71104, "NSM"], [71132, 71133, "NSM"], [71219, 71226, "NSM"], [71229, 71229, "NSM"], [71231, 71232, "NSM"], [71264, 71276, "ON"], [71339, 71339, "NSM"], [71341, 71341, "NSM"], [71344, 71349, "NSM"], [71351, 71351, "NSM"], [71453, 71453, "NSM"], [71455, 71455, "NSM"], [71458, 71461, "NSM"], [71463, 71467, "NSM"], [71727, 71735, "NSM"], [71737, 71738, "NSM"], [71995, 71996, "NSM"], [71998, 71998, "NSM"], [72003, 72003, "NSM"], [72148, 72151, "NSM"], [72154, 72155, "NSM"], [72160, 72160, "NSM"], [72193, 72198, "NSM"], [72201, 72202, "NSM"], [72243, 72248, "NSM"], [72251, 72254, "NSM"], [72263, 72263, "NSM"], [72273, 72278, "NSM"], [72281, 72283, "NSM"], [72330, 72342, "NSM"], [72344, 72345, "NSM"], [72544, 72544, "NSM"], [72546, 72548, "NSM"], [72550, 72550, "NSM"], [72752, 72758, "NSM"], [72760, 72765, "NSM"], [72850, 72871, "NSM"], [72874, 72880, "NSM"], [72882, 72883, "NSM"], [72885, 72886, "NSM"], [73009, 73014, "NSM"], [73018, 73018, "NSM"], [73020, 73021, "NSM"], [73023, 73029, "NSM"], [73031, 73031, "NSM"], [73104, 73105, "NSM"], [73109, 73109, "NSM"], [73111, 73111, "NSM"], [73459, 73460, "NSM"], [73472, 73473, "NSM"], [73526, 73530, "NSM"], [73536, 73536, "NSM"], [73538, 73538, "NSM"], [73562, 73562, "NSM"], [73685, 73692, "ON"], [73693, 73696, "ET"], [73697, 73713, "ON"], [78912, 78912, "NSM"], [78919, 78933, "NSM"], [90398, 90409, "NSM"], [90413, 90415, "NSM"], [92912, 92916, "NSM"], [92976, 92982, "NSM"], [94031, 94031, "NSM"], [94095, 94098, "NSM"], [94178, 94178, "ON"], [94180, 94180, "NSM"], [113821, 113822, "NSM"], [113824, 113827, "BN"], [117760, 117973, "ON"], [118e3, 118009, "EN"], [118010, 118012, "ON"], [118016, 118451, "ON"], [118458, 118480, "ON"], [118496, 118512, "ON"], [118528, 118573, "NSM"], [118576, 118598, "NSM"], [119143, 119145, "NSM"], [119155, 119162, "BN"], [119163, 119170, "NSM"], [119173, 119179, "NSM"], [119210, 119213, "NSM"], [119273, 119274, "ON"], [119296, 119361, "ON"], [119362, 119364, "NSM"], [119365, 119365, "ON"], [119552, 119638, "ON"], [120513, 120513, "ON"], [120539, 120539, "ON"], [120571, 120571, "ON"], [120597, 120597, "ON"], [120629, 120629, "ON"], [120655, 120655, "ON"], [120687, 120687, "ON"], [120713, 120713, "ON"], [120745, 120745, "ON"], [120771, 120771, "ON"], [120782, 120831, "EN"], [121344, 121398, "NSM"], [121403, 121452, "NSM"], [121461, 121461, "NSM"], [121476, 121476, "NSM"], [121499, 121503, "NSM"], [121505, 121519, "NSM"], [122880, 122886, "NSM"], [122888, 122904, "NSM"], [122907, 122913, "NSM"], [122915, 122916, "NSM"], [122918, 122922, "NSM"], [123023, 123023, "NSM"], [123184, 123190, "NSM"], [123566, 123566, "NSM"], [123628, 123631, "NSM"], [123647, 123647, "ET"], [124140, 124143, "NSM"], [124398, 124399, "NSM"], [124643, 124643, "NSM"], [124646, 124646, "NSM"], [124654, 124655, "NSM"], [124661, 124661, "NSM"], [124928, 125135, "R"], [125136, 125142, "NSM"], [125143, 125251, "R"], [125252, 125258, "NSM"], [125259, 126063, "R"], [126064, 126143, "AL"], [126144, 126207, "R"], [126208, 126287, "AL"], [126288, 126463, "R"], [126464, 126703, "AL"], [126704, 126705, "ON"], [126706, 126719, "AL"], [126720, 126975, "R"], [126976, 127019, "ON"], [127024, 127123, "ON"], [127136, 127150, "ON"], [127153, 127167, "ON"], [127169, 127183, "ON"], [127185, 127221, "ON"], [127232, 127242, "EN"], [127243, 127247, "ON"], [127279, 127279, "ON"], [127338, 127343, "ON"], [127405, 127405, "ON"], [127584, 127589, "ON"], [127744, 128728, "ON"], [128732, 128748, "ON"], [128752, 128764, "ON"], [128768, 128985, "ON"], [128992, 129003, "ON"], [129008, 129008, "ON"], [129024, 129035, "ON"], [129040, 129095, "ON"], [129104, 129113, "ON"], [129120, 129159, "ON"], [129168, 129197, "ON"], [129200, 129211, "ON"], [129216, 129217, "ON"], [129232, 129240, "ON"], [129280, 129623, "ON"], [129632, 129645, "ON"], [129648, 129660, "ON"], [129664, 129674, "ON"], [129678, 129734, "ON"], [129736, 129736, "ON"], [129741, 129756, "ON"], [129759, 129770, "ON"], [129775, 129784, "ON"], [129792, 129938, "ON"], [129940, 130031, "ON"], [130032, 130041, "EN"], [130042, 130042, "ON"], [131070, 131071, "BN"], [196606, 196607, "BN"], [262142, 262143, "BN"], [327678, 327679, "BN"], [393214, 393215, "BN"], [458750, 458751, "BN"], [524286, 524287, "BN"], [589822, 589823, "BN"], [655358, 655359, "BN"], [720894, 720895, "BN"], [786430, 786431, "BN"], [851966, 851967, "BN"], [917502, 917759, "BN"], [917760, 917999, "NSM"], [918e3, 921599, "BN"], [983038, 983039, "BN"], [1048574, 1048575, "BN"], [1114110, 1114111, "BN"]];
    }
  });
function sdS(t) {
  if (t <= 255) return flp[t];
  let e = 0,
    n = FTa.length - 1;
  for (; e <= n;) {
    const i = e + n >> 1,
      r = FTa[i];
    if (t < r[0]) {
      n = i - 1;
      continue;
    }
    if (t > r[1]) {
      e = i + 1;
      continue;
    }
    return r[2];
  }
  return "L";
}
function odS(t) {
  const e = t.length;
  if (e === 0) return null;
  const n = new Array(e);
  let i = !1,
    r = 0,
    s = null;
  for (let o = 0; o < e;) {
    const a = t.charCodeAt(o);
    let l = a,
      c = 1;
    if (a >= 55296 && a <= 56319 && o + 1 < e) {
      const d = t.charCodeAt(o + 1);
      d >= 56320 && d <= 57343 && (l = (a - 55296 << 10) + (d - 56320) + 65536, c = 2);
    }
    const u = sdS(l);
    (u === "R" || u === "AL" || u === "AN") && (i = !0);
    for (let d = 0; d < c; d++) n[o + d] = u;
    u === "B" && (i && (s ?? (s = new Int8Array(e)), s[o] = glp(n, s, r, o)), r = o + c, i = !1), o += c;
  }
  return i && (s ?? (s = new Int8Array(e)), glp(n, s, r, e)), s;
}
function glp(t, e, n, i) {
  let r = 0;
  for (let l = n; l < i; l++) {
    const c = t[l];
    if (c === "L") {
      r = 0;
      break;
    }
    if (c === "R" || c === "AL") {
      r = 1;
      break;
    }
  }
  const s = r & 1 ? "R" : "L",
    o = s;
  let a = o;
  for (let l = n; l < i; l++) t[l] === "NSM" ? t[l] = a : a = t[l];
  a = o;
  for (let l = n; l < i; l++) {
    const c = t[l];
    c === "EN" ? t[l] = a === "AL" ? "AN" : "EN" : (c === "R" || c === "L" || c === "AL") && (a = c);
  }
  for (let l = n; l < i; l++) t[l] === "AL" && (t[l] = "R");
  for (let l = n + 1; l < i - 1; l++) t[l] === "ES" && t[l - 1] === "EN" && t[l + 1] === "EN" && (t[l] = "EN"), t[l] === "CS" && (t[l - 1] === "EN" || t[l - 1] === "AN") && t[l + 1] === t[l - 1] && (t[l] = t[l - 1]);
  for (let l = n; l < i; l++) {
    if (t[l] !== "EN") continue;
    let c;
    for (c = l - 1; c >= n && t[c] === "ET"; c--) t[c] = "EN";
    for (c = l + 1; c < i && t[c] === "ET"; c++) t[c] = "EN";
  }
  for (let l = n; l < i; l++) {
    const c = t[l];
    (c === "WS" || c === "ES" || c === "ET" || c === "CS") && (t[l] = "ON");
  }
  a = o;
  for (let l = n; l < i; l++) {
    const c = t[l];
    c === "EN" ? t[l] = a === "L" ? "L" : "EN" : (c === "R" || c === "L") && (a = c);
  }
  for (let l = n; l < i; l++) {
    if (t[l] !== "ON") continue;
    let c = l + 1;
    for (; c < i && t[c] === "ON";) c++;
    const u = l > n ? t[l - 1] : o,
      d = c < i ? t[c] : o,
      h = u !== "L" ? "R" : "L";
    if (h === (d !== "L" ? "R" : "L")) for (let f = l; f < c; f++) t[f] = h;
    l = c - 1;
  }
  for (let l = n; l < i; l++) t[l] === "ON" && (t[l] = s);
  for (let l = n; l < i; l++) {
    const c = t[l];
    let u = r;
    (r & 1) === 0 ? c === "R" ? u++ : (c === "AN" || c === "EN") && (u += 2) : (c === "L" || c === "AN" || c === "EN") && u++, e[l] = u;
  }
  return r;
}
function adS(t, e) {
  const n = odS(t);
  if (n === null) return null;
  const i = new Int8Array(e.length);
  for (let r = 0; r < e.length; r++) i[r] = n[e[r]];
  return i;
}
var ldS = L({
  "bidi.js"() {
    E(), rdS();
  }
});
function cdS(t) {
  if (!xlp.test(t)) return t;
  let e = t.replace(Ilp, " ");
  return e.charCodeAt(0) === 32 && (e = e.slice(1)), e.length > 0 && e.charCodeAt(e.length - 1) === 32 && (e = e.slice(0, -1)), e;
}
function udS(t) {
  return /[\r\f]/.test(t) ? t.replace(/\r\n/g, `
`).replace(/[\r\f]/g, `
`) : t;
}
function p0n() {
  return H8r === null && (H8r = new Intl.Segmenter(void 0, {
    granularity: "grapheme"
  })), H8r;
}
function ddS() {
  return W8r === null && (W8r = new Intl.Segmenter(zdS, {
    granularity: "word"
  })), W8r;
}
function vlp(t) {
  return Alp.test(t);
}
function gwe(t) {
  return Rlp.test(t);
}
function hdS(t) {
  const e = qvi(t);
  return e !== null && (G8r.has(e) || A0t.has(e));
}
function pdS(t) {
  const e = qvi(t);
  return e !== null && Plp.has(e);
}
function mdS(t) {
  const e = qvi(t);
  return e !== null && Mlp.has(e);
}
function _lp(t, e) {
  return pdS(t) ? !1 : e ? !(hdS(t) || mdS(t)) : !0;
}
function fdS(t) {
  if (BTa(t)) return !0;
  let e = !1;
  for (const n of t) {
    if (A0t.has(n) || wHt(n)) {
      e = !0;
      continue;
    }
    if (!(e && iGe.test(n))) return !1;
  }
  return e;
}
function gdS(t) {
  for (const e of t) if (!G8r.has(e) && !A0t.has(e)) return !1;
  return t.length > 0;
}
function vdS(t) {
  if (BTa(t)) return !0;
  for (const e of t) if (!zvi.has(e) && !q8r.has(e) && !iGe.test(e) && !wHt(e)) return !1;
  return t.length > 0;
}
function BTa(t) {
  let e = !1;
  for (const n of t) if (!(n === "\\" || iGe.test(n))) {
    if (zvi.has(n) || A0t.has(n) || q8r.has(n)) {
      e = !0;
      continue;
    }
    return !1;
  }
  return e;
}
function m0n(t, e) {
  const n = e - 1;
  if (n <= 0) return Math.max(n, 0);
  const i = t.charCodeAt(n);
  if (i < 56320 || i > 57343) return n;
  const r = n - 1;
  if (r < 0) return n;
  const s = t.charCodeAt(r);
  return s >= 55296 && s <= 56319 ? r : n;
}
function qvi(t) {
  if (t.length === 0) return null;
  const e = m0n(t, t.length);
  return t.slice(e);
}
function _dS(t) {
  for (const e of t) if (!iGe.test(e)) return e;
  return null;
}
function UTa(t, e = t.length) {
  for (; e > 0;) {
    const n = m0n(t, e),
      i = t.slice(n, e);
    if (!iGe.test(i)) return i;
    e = n;
  }
  return null;
}
function bdS(t, e) {
  for (let n = 0; n < e.length; n += 2) if (t >= e[n] && t <= e[n + 1]) return !0;
  return !1;
}
function wHt(t) {
  const e = t.codePointAt(0);
  return e !== void 0 && bdS(e, Olp);
}
function ydS(t) {
  const e = UTa(t);
  return e !== null && wHt(e);
}
function SdS(t) {
  const e = _dS(t);
  return e !== null && f0n.test(e);
}
function kdS(t) {
  let e = t.length;
  for (; e > 0;) {
    const n = m0n(t, e),
      i = t.slice(n, e);
    if (iGe.test(i) || zvi.has(i) || q8r.has(i)) {
      e = n;
      continue;
    }
    break;
  }
  return e <= 0 || e === t.length ? null : {
    head: t.slice(0, e),
    tail: t.slice(e)
  };
}
function wdS(t, e, n) {
  return n === "text" && !e && t.length === 1 && t !== "-" && t !== "\u2014" ? t : null;
}
function blp(t, e) {
  return t && e !== null && Dlp.has(e);
}
function CdS(t) {
  const e = qvi(t);
  return e !== null && Nlp.has(e);
}
function TdS(t) {
  if (t.length < 2 || t[0] !== " ") return null;
  const e = t.slice(1);
  return /^\p{M}+$/u.test(e) ? {
    space: " ",
    marks: e
  } : null;
}
function jTa(t) {
  let e = t.length;
  for (; e > 0;) {
    const n = m0n(t, e),
      i = t.slice(n, e);
    if (Llp.has(i)) return !0;
    if (!A0t.has(i)) return !1;
    e = n;
  }
  return !1;
}
function EdS(t, e) {
  if (e === "pre-wrap") {
    if (t === " ") return "preserved-space";
    if (t === "	") return "tab";
    if (t === `
`) return "hard-break";
  }
  return t === " " ? "space" : t === "\xA0" || t === "\u202F" || t === "\u2060" || t === "\uFEFF" ? "glue" : t === "\u200B" ? "zero-width-break" : t === "\xAD" ? "soft-hyphen" : "text";
}
function x0t(t) {
  return t.length === 1 ? t[0] : t.join("");
}
function ylp(t, e) {
  const n = [];
  for (let i = t.length - 1; i >= 0; i--) n.push(t[i]);
  return n.push(e), x0t(n);
}
function IdS(t, e, n, i) {
  if (!Flp.test(t)) return [{
    text: t,
    isWordLike: e,
    kind: "text",
    start: n
  }];
  const r = [];
  let s = null,
    o = 0,
    a = !1,
    l = 0;
  for (const c of t) {
    const u = EdS(c, i),
      d = u === "text" && e;
    if (s !== null && u === s && d === a) {
      l += c.length;
      continue;
    }
    s !== null && r.push({
      text: t.slice(o, l),
      isWordLike: a,
      kind: s,
      start: n + o
    }), s = u, o = l, a = d, l += c.length;
  }
  return s !== null && r.push({
    text: t.slice(o),
    isWordLike: a,
    kind: s,
    start: n + o
  }), r;
}
function $Ta(t) {
  return t === "space" || t === "preserved-space" || t === "zero-width-break" || t === "hard-break";
}
function Slp(t, e) {
  const n = t.texts[e];
  return n.startsWith("www.") ? !0 : Blp.test(n) && e + 1 < t.len && t.kinds[e + 1] === "text" && t.texts[e + 1] === "//";
}
function xdS(t) {
  return t.includes("?") && (t.includes("://") || t.startsWith("www."));
}
function AdS(t, e, n) {
  const i = [],
    r = [],
    s = [],
    o = [];
  for (let a = 0; a < t.len; a++) {
    const l = t.starts[a];
    let c = t.texts[a],
      u = t.isWordLike[a];
    const d = t.kinds[a];
    let h = -1;
    if (d === "text" && Slp(t, a)) {
      const b = [c];
      let y = a + 1;
      for (; y < t.len && !$Ta(t.kinds[y]) && Krt(e, t.starts[y], n) !== !1;) {
        h < 0 && Slp(t, y) && (h = t.starts[y]);
        const S = t.texts[y];
        if (b.push(S), u = !0, y++, S.includes("?")) break;
      }
      c = x0t(b), a = y - 1;
    }
    if (i.push(c), r.push(u), s.push(d), o.push(l), !xdS(c)) continue;
    const p = a + 1;
    if (p >= t.len || $Ta(t.kinds[p])) continue;
    const f = [],
      g = h < 0 ? t.starts[p] : h;
    let _ = p;
    for (; _ < t.len && !$Ta(t.kinds[_]) && Krt(e, t.starts[_], n) !== !1;) f.push(t.texts[_]), _++;
    f.length > 0 && (i.push(x0t(f)), r.push(!0), s.push("text"), o.push(g), a = _ - 1);
  }
  return {
    len: i.length,
    texts: i,
    isWordLike: r,
    kinds: s,
    starts: o
  };
}
function RdS(t) {
  return t >= 33 && t <= 47 && t !== 45 || t >= 58 && t <= 64 && t !== 63 || t >= 91 && t <= 96 || t >= 123 && t <= 126;
}
function klp(t) {
  const e = t.charCodeAt(0);
  return e < 128 ? RdS(e) : !$lp.has(t) && !HTa.test(t) && jlp.test(t);
}
function wlp(t) {
  let e = !1;
  for (const n of t) if (!iGe.test(n)) {
    if (!klp(n)) return !1;
    e = !0;
  }
  return e;
}
function PdS(t) {
  for (let e = t.length; e > 0;) {
    const n = m0n(t, e),
      i = t.slice(n, e);
    if (iGe.test(i)) {
      e = n;
      continue;
    }
    return klp(i) || wHt(i);
  }
  return !1;
}
function Clp(t, e) {
  return t.charCodeAt(0) < 128 && e.charCodeAt(0) < 128;
}
function Krt(t, e, n) {
  if (!n.geckoAsciiLineBreaks || e <= 0 || e >= t.length) return null;
  const i = UTa(t, e),
    r = String.fromCodePoint(t.codePointAt(e));
  if (i === null || !Clp(i, r)) return null;
  const s = wHt(i),
    o = wHt(r);
  return !s && !o ? null : !!(r === ")" || r === "]" || r === "}" || "!,.:;?/".includes(r) || "([{".includes(i) || i === '"' || i === "'" || r === '"' || r === "'" || r === "|" || r === "-" || s && z8r.test(r) || z8r.test(i) && o || o && (")]}".includes(i) || /[0-9]/.test(i)) || s && ("([{".includes(r) || /[0-9]/.test(r)));
}
function j8r(t, e, n, i = t.length) {
  const r = e[0];
  if (r === void 0 || !"([{".includes(r)) return null;
  const s = UTa(t, i);
  return s === null ? null : n.geckoAsciiLineBreaks && Clp(s, r) ? z8r.test(s) || f0n.test(s) || `"'([{`.includes(s) || wHt(s) : s.charCodeAt(0) >= 128 ? !gwe(s) && /[\p{L}\p{N}]/u.test(s) ? !0 : null : /[A-Za-z0-9]/.test(s) || "$'(/<@[^_`{".includes(s);
}
function MdS(t, e, n, i, r) {
  if (n[0] === "-" && gwe(t)) return !0;
  if (gwe(t) || gwe(n)) return !1;
  const s = j8r(t, n, r);
  if (s !== null) return s;
  const o = !e && wlp(t),
    a = !i && wlp(n),
    l = ydS(t),
    c = (e || l) && PdS(t);
  return !o && !a && !c ? !1 : (e || o || l) && (i || a);
}
function Tlp(t) {
  for (const e of t) if (f0n.test(e)) return !0;
  return !1;
}
function $8r(t) {
  if (t.length === 0) return !1;
  for (const e of t) if (!(f0n.test(e) || Ulp.has(e))) return !1;
  return !0;
}
function DdS(t, e, n) {
  const i = [],
    r = [],
    s = [],
    o = [];
  function a(l, c) {
    if (l.includes("-")) {
      const u = l.split("-");
      let d = u.length > 1;
      for (let h = 0; h < u.length; h++) {
        const p = u[h];
        if (!d) break;
        (p.length === 0 || !Tlp(p) || !$8r(p)) && (d = !1);
      }
      if (d) {
        let h = 0;
        for (let p = 0; p < u.length; p++) {
          const f = u[p],
            g = p < u.length - 1 ? `${f}-` : f;
          i.push(g), r.push(!0), s.push("text"), o.push(c + h), h += g.length;
        }
        return;
      }
    }
    i.push(l), r.push(!0), s.push("text"), o.push(c);
  }
  for (let l = 0; l < t.len; l++) {
    const c = t.texts[l],
      u = t.kinds[l];
    if (u === "text" && $8r(c) && Tlp(c)) {
      const d = [c];
      let h = l + 1;
      for (; h < t.len && t.kinds[h] === "text" && $8r(t.texts[h]) && Krt(e, t.starts[h], n) !== !1;) d.push(t.texts[h]), h++;
      a(x0t(d), t.starts[l]), l = h - 1;
      continue;
    }
    i.push(c), r.push(t.isWordLike[l]), s.push(u), o.push(t.starts[l]);
  }
  return {
    len: i.length,
    texts: i,
    isWordLike: r,
    kinds: s,
    starts: o
  };
}
function NdS(t, e, n) {
  const i = [],
    r = [],
    s = [],
    o = [];
  let a = 0;
  for (; a < t.len;) {
    const l = t.texts[a],
      c = t.kinds[a],
      u = t.isWordLike[a];
    if (c === "text") {
      const d = [l];
      let h = a + 1,
        p = u;
      for (; h < t.len && t.kinds[h] === "text" && (Krt(e, t.starts[h], n) ?? MdS(t.texts[h - 1], t.isWordLike[h - 1], t.texts[h], t.isWordLike[h], n));) {
        const f = t.texts[h];
        d.push(f), p = p || t.isWordLike[h], h++;
      }
      if (h > a + 1) {
        i.push(x0t(d)), r.push(p), s.push("text"), o.push(t.starts[a]), a = h;
        continue;
      }
    }
    i.push(l), r.push(u), s.push(c), o.push(t.starts[a]), a++;
  }
  return {
    len: i.length,
    texts: i,
    isWordLike: r,
    kinds: s,
    starts: o
  };
}
function LdS(t) {
  const e = [],
    n = [],
    i = [],
    r = [];
  let s = 0;
  for (; s < t.len;) {
    const o = [t.texts[s]];
    let a = t.isWordLike[s],
      l = t.kinds[s],
      c = t.starts[s];
    if (l === "glue") {
      const u = [o[0]],
        d = c;
      for (s++; s < t.len && t.kinds[s] === "glue";) u.push(t.texts[s]), s++;
      const h = x0t(u);
      if (s < t.len && t.kinds[s] === "text") o[0] = h, o.push(t.texts[s]), a = t.isWordLike[s], l = "text", c = d, s++;else {
        e.push(h), n.push(!1), i.push("glue"), r.push(d);
        continue;
      }
    } else s++;
    if (l === "text") for (; s < t.len && t.kinds[s] === "glue";) {
      const u = [];
      for (; s < t.len && t.kinds[s] === "glue";) u.push(t.texts[s]), s++;
      const d = x0t(u);
      if (s < t.len && t.kinds[s] === "text") {
        o.push(d, t.texts[s]), a = a || t.isWordLike[s], s++;
        continue;
      }
      o.push(d);
    }
    e.push(x0t(o)), n.push(a), i.push(l), r.push(c);
  }
  return {
    len: e.length,
    texts: e,
    isWordLike: n,
    kinds: i,
    starts: r
  };
}
function OdS(t) {
  const {
    texts: e,
    kinds: n,
    starts: i
  } = t;
  for (let r = 0; r < e.length - 1; r++) {
    if (n[r] !== "text" || n[r + 1] !== "text" || !gwe(e[r]) || !gwe(e[r + 1])) continue;
    const s = kdS(e[r]);
    s !== null && (e[r] = s.head, e[r + 1] = s.tail + e[r + 1], i[r + 1] = i[r] + s.head.length);
  }
}
function FdS(t, e, n) {
  const i = ddS();
  let r = 0;
  const s = [],
    o = [],
    a = [],
    l = [];
  let c = !1,
    u = 0,
    d = 0,
    h = !1,
    p = "text",
    f = null,
    g = !1,
    _ = !1,
    b = !1,
    y = !1,
    S = !1;
  for (const P of i.segment(t)) for (const M of IdS(P.segment, P.isWordLike ?? !1, P.index, n)) {
    const N = M.kind === "text",
      O = wdS(M.text, M.isWordLike, M.kind),
      U = gwe(M.text),
      j = vlp(M.text),
      $ = qvi(M.text),
      H = jTa(M.text),
      W = CdS(M.text),
      z = M.start + M.text.length,
      K = Krt(t, M.start, e) ?? (g || U ? null : j8r(t, M.text, e, M.start));
    let G = !1;
    if (e.carryCJKAfterClosingQuote && N && c && p === "text" && U && g && b) G = !0;else if (N && c && p === "text" && gdS(M.text) && g) G = !0;else if (N && c && p === "text" && y) G = !0;else if (N && c && p === "text" && M.isWordLike && j && S) G = !0;else if (O !== null && c && p === "text" && f === O && K !== !1) {
      d = z;
      continue;
    } else N && !M.isWordLike && c && p === "text" && !g && (fdS(M.text) || M.text === "-" && h) && (G = !0);
    N && c && p === "text" && K !== null && (G = K), G ? (d = z, h = h || M.isWordLike, f = null, g = g || U, _ = _ || j, b = H, y = W, S = blp(_, $)) : (c && (s[r] = t.slice(u, d), o[r] = h, a[r] = p, l[r] = u, r++), c = !0, u = M.start, d = z, h = M.isWordLike, p = M.kind, f = O, g = U, _ = j, b = H, y = W, S = blp(j, $));
  }
  c && (s[r] = t.slice(u, d), o[r] = h, a[r] = p, l[r] = u, r++);
  for (let P = 1; P < r; P++) a[P] === "text" && !o[P] && BTa(s[P]) && a[P - 1] === "text" && !gwe(s[P - 1]) && (Krt(t, l[P], e) ?? j8r(t, s[P], e, l[P])) !== !1 && (s[P - 1] += s[P], o[P - 1] = o[P - 1] || o[P], s[P] = "");
  let k = -1,
    w = null;
  for (let P = r - 1; P >= 0; P--) {
    const M = s[P];
    if (M.length === 0) continue;
    const N = w?.at(-1) ?? (k >= 0 ? s[k] : null);
    if (a[P] === "text" && !o[P] && N !== null && a[k] === "text" && ((Krt(t, l[P] + M.length, e) ?? (vdS(M) && j8r(M, N, e) !== !1)) || M === "-" && SdS(N))) {
      w === null && (w = []), w.push(M), l[k] = l[P], s[P] = "";
      continue;
    }
    w !== null && (s[k] = ylp(w, s[k]), w = null), k = P;
  }
  w !== null && (s[k] = ylp(w, s[k]));
  let T = 0;
  for (let P = 0; P < r; P++) {
    const M = s[P];
    M.length !== 0 && (T !== P && (s[T] = M, o[T] = o[P], a[T] = a[P], l[T] = l[P]), T++);
  }
  s.length = T, o.length = T, a.length = T, l.length = T;
  const I = LdS({
      len: T,
      texts: s,
      isWordLike: o,
      kinds: a,
      starts: l
    }),
    A = NdS(DdS(AdS(I, t, e), t, e), t, e);
  OdS(A);
  for (let P = 0; P < A.len - 1; P++) {
    const M = TdS(A.texts[P]);
    M !== null && (A.kinds[P] !== "space" && A.kinds[P] !== "preserved-space" || A.kinds[P + 1] !== "text" || !vlp(A.texts[P + 1]) || (A.texts[P] = M.space, A.isWordLike[P] = !1, A.kinds[P] = A.kinds[P] === "preserved-space" ? "preserved-space" : "space", A.texts[P + 1] = M.marks + A.texts[P + 1], A.starts[P + 1] = A.starts[P] + M.space.length));
  }
  return A;
}