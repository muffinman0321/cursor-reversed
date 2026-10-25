"use strict";

  var Q = [509, 0, 227, 0, 150, 4, 294, 9, 1368, 2, 2, 1, 6, 3, 41, 2, 5, 0, 166, 1, 574, 3, 9, 9, 370, 1, 81, 2, 71, 10, 50, 3, 123, 2, 54, 14, 32, 10, 3, 1, 11, 3, 46, 10, 8, 0, 46, 9, 7, 2, 37, 13, 2, 9, 6, 1, 45, 0, 13, 2, 49, 13, 9, 3, 2, 11, 83, 11, 7, 0, 3, 0, 158, 11, 6, 9, 7, 3, 56, 1, 2, 6, 3, 1, 3, 2, 10, 0, 11, 1, 3, 6, 4, 4, 193, 17, 10, 9, 5, 0, 82, 19, 13, 9, 214, 6, 3, 8, 28, 1, 83, 16, 16, 9, 82, 12, 9, 9, 84, 14, 5, 9, 243, 14, 166, 9, 71, 5, 2, 1, 3, 3, 2, 0, 2, 1, 13, 9, 120, 6, 3, 6, 4, 0, 29, 9, 41, 6, 2, 3, 9, 0, 10, 10, 47, 15, 406, 7, 2, 7, 17, 9, 57, 21, 2, 13, 123, 5, 4, 0, 2, 1, 2, 6, 2, 0, 9, 9, 49, 4, 2, 1, 2, 4, 9, 9, 330, 3, 10, 1, 2, 0, 49, 6, 4, 4, 14, 9, 5351, 0, 7, 14, 13835, 9, 87, 9, 39, 4, 60, 6, 26, 9, 1014, 0, 2, 54, 8, 3, 82, 0, 12, 1, 19628, 1, 4706, 45, 3, 22, 543, 4, 4, 5, 9, 7, 3, 6, 31, 3, 149, 2, 1418, 49, 513, 54, 5, 49, 9, 0, 15, 0, 23, 4, 2, 14, 1361, 6, 2, 16, 3, 6, 2, 1, 2, 4, 101, 0, 161, 6, 10, 9, 357, 0, 62, 13, 499, 13, 983, 6, 110, 6, 6, 9, 4759, 9, 787719, 239],
    we = [0, 11, 2, 25, 2, 18, 2, 1, 2, 14, 3, 13, 35, 122, 70, 52, 268, 28, 4, 48, 48, 31, 14, 29, 6, 37, 11, 29, 3, 35, 5, 7, 2, 4, 43, 157, 19, 35, 5, 35, 5, 39, 9, 51, 13, 10, 2, 14, 2, 6, 2, 1, 2, 10, 2, 14, 2, 6, 2, 1, 68, 310, 10, 21, 11, 7, 25, 5, 2, 41, 2, 8, 70, 5, 3, 0, 2, 43, 2, 1, 4, 0, 3, 22, 11, 22, 10, 30, 66, 18, 2, 1, 11, 21, 11, 25, 71, 55, 7, 1, 65, 0, 16, 3, 2, 2, 2, 28, 43, 28, 4, 28, 36, 7, 2, 27, 28, 53, 11, 21, 11, 18, 14, 17, 111, 72, 56, 50, 14, 50, 14, 35, 349, 41, 7, 1, 79, 28, 11, 0, 9, 21, 43, 17, 47, 20, 28, 22, 13, 52, 58, 1, 3, 0, 14, 44, 33, 24, 27, 35, 30, 0, 3, 0, 9, 34, 4, 0, 13, 47, 15, 3, 22, 0, 2, 0, 36, 17, 2, 24, 20, 1, 64, 6, 2, 0, 2, 3, 2, 14, 2, 9, 8, 46, 39, 7, 3, 1, 3, 21, 2, 6, 2, 1, 2, 4, 4, 0, 19, 0, 13, 4, 159, 52, 19, 3, 21, 2, 31, 47, 21, 1, 2, 0, 185, 46, 42, 3, 37, 47, 21, 0, 60, 42, 14, 0, 72, 26, 38, 6, 186, 43, 117, 63, 32, 7, 3, 0, 3, 7, 2, 1, 2, 23, 16, 0, 2, 0, 95, 7, 3, 38, 17, 0, 2, 0, 29, 0, 11, 39, 8, 0, 22, 0, 12, 45, 20, 0, 19, 72, 264, 8, 2, 36, 18, 0, 50, 29, 113, 6, 2, 1, 2, 37, 22, 0, 26, 5, 2, 1, 2, 31, 15, 0, 328, 18, 16, 0, 2, 12, 2, 33, 125, 0, 80, 921, 103, 110, 18, 195, 2637, 96, 16, 1071, 18, 5, 4026, 582, 8634, 568, 8, 30, 18, 78, 18, 29, 19, 47, 17, 3, 32, 20, 6, 18, 689, 63, 129, 74, 6, 0, 67, 12, 65, 1, 2, 0, 29, 6135, 9, 1237, 43, 8, 8936, 3, 2, 6, 2, 1, 2, 290, 16, 0, 30, 2, 3, 0, 15, 3, 9, 395, 2309, 106, 6, 12, 4, 8, 8, 9, 5991, 84, 2, 70, 2, 1, 3, 0, 3, 1, 3, 3, 2, 11, 2, 0, 2, 6, 2, 64, 2, 3, 3, 7, 2, 6, 2, 27, 2, 3, 2, 4, 2, 0, 4, 6, 2, 339, 3, 24, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 30, 2, 24, 2, 7, 1845, 30, 7, 5, 262, 61, 147, 44, 11, 6, 17, 0, 322, 29, 19, 43, 485, 27, 757, 6, 2, 3, 2, 1, 2, 14, 2, 196, 60, 67, 8, 0, 1205, 3, 2, 26, 2, 1, 2, 0, 3, 0, 2, 9, 2, 3, 2, 0, 2, 0, 7, 0, 5, 0, 2, 0, 2, 0, 2, 2, 2, 1, 2, 0, 3, 0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 1, 2, 0, 3, 3, 2, 6, 2, 3, 2, 3, 2, 0, 2, 9, 2, 16, 6, 2, 2, 4, 2, 16, 4421, 42719, 33, 4153, 7, 221, 3, 5761, 15, 7472, 16, 621, 2467, 541, 1507, 4938, 6, 4191],
    pt = "\u200C\u200D\xB7\u0300-\u036F\u0387\u0483-\u0487\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u0669\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u06F0-\u06F9\u0711\u0730-\u074A\u07A6-\u07B0\u07C0-\u07C9\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0898-\u089F\u08CA-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0966-\u096F\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09E6-\u09EF\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A66-\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AE6-\u0AEF\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B66-\u0B6F\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0BE6-\u0BEF\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C66-\u0C6F\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CE6-\u0CEF\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D66-\u0D6F\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0E50-\u0E59\u0EB1\u0EB4-\u0EBC\u0EC8-\u0ECE\u0ED0-\u0ED9\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1040-\u1049\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F-\u109D\u135D-\u135F\u1369-\u1371\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u18A9\u1920-\u192B\u1930-\u193B\u1946-\u194F\u19D0-\u19DA\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AB0-\u1ABD\u1ABF-\u1ACE\u1B00-\u1B04\u1B34-\u1B44\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BB0-\u1BB9\u1BE6-\u1BF3\u1C24-\u1C37\u1C40-\u1C49\u1C50-\u1C59\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u200C\u200D\u203F\u2040\u2054\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\u30FB\uA620-\uA629\uA66F\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F1\uA8FF-\uA909\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9D0-\uA9D9\uA9E5\uA9F0-\uA9F9\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA50-\uAA59\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uABF0-\uABF9\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFF10-\uFF19\uFF3F\uFF65",
    Ee = "\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CA\uA7D0\uA7D1\uA7D3\uA7D5-\uA7D9\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC",
    pe = {
      3: "abstract boolean byte char class double enum export extends final float goto implements import int interface long native package private protected public short static super synchronized throws transient volatile",
      5: "class enum extends super const export import",
      6: "enum",
      strict: "implements interface let package private protected public static yield",
      strictBind: "eval arguments"
    },
    fe = "break case catch continue debugger default do else finally for function if return switch throw try var while with null true false instanceof typeof void delete new in this",
    ft = {
      5: fe,
      "5module": fe + " export import",
      6: fe + " const class extends export import super"
    },
    dt = /^in(stanceof)?$/,
    xt = new RegExp("[" + Ee + "]"),
    mt = new RegExp("[" + Ee + pt + "]");
  function de(e, t) {
    for (var i = 65536, s = 0; s < t.length; s += 2) {
      if (i += t[s], i > e) return !1;
      if (i += t[s + 1], i >= e) return !0;
    }
    return !1;
  }
  function V(e, t) {
    return e < 65 ? e === 36 : e < 91 ? !0 : e < 97 ? e === 95 : e < 123 ? !0 : e <= 65535 ? e >= 170 && xt.test(String.fromCharCode(e)) : t === !1 ? !1 : de(e, we);
  }
  function M(e, t) {
    return e < 48 ? e === 36 : e < 58 ? !0 : e < 65 ? !1 : e < 91 ? !0 : e < 97 ? e === 95 : e < 123 ? !0 : e <= 65535 ? e >= 170 && mt.test(String.fromCharCode(e)) : t === !1 ? !1 : de(e, we) || de(e, Q);
  }
  var v = function (t, i) {
    i === void 0 && (i = {}), this.label = t, this.keyword = i.keyword, this.beforeExpr = !!i.beforeExpr, this.startsExpr = !!i.startsExpr, this.isLoop = !!i.isLoop, this.isAssign = !!i.isAssign, this.prefix = !!i.prefix, this.postfix = !!i.postfix, this.binop = i.binop || null, this.updateContext = null;
  };
  function w(e, t) {
    return new v(e, {
      beforeExpr: !0,
      binop: t
    });
  }
  var E = {
      beforeExpr: !0
    },
    k = {
      startsExpr: !0
    },
    se = {};
  function m(e, t) {
    return t === void 0 && (t = {}), t.keyword = e, se[e] = new v(e, t);
  }
  var a = {
      num: new v("num", k),
      regexp: new v("regexp", k),
      string: new v("string", k),
      name: new v("name", k),
      privateId: new v("privateId", k),
      eof: new v("eof"),
      bracketL: new v("[", {
        beforeExpr: !0,
        startsExpr: !0
      }),
      bracketR: new v("]"),
      braceL: new v("{", {
        beforeExpr: !0,
        startsExpr: !0
      }),
      braceR: new v("}"),
      parenL: new v("(", {
        beforeExpr: !0,
        startsExpr: !0
      }),
      parenR: new v(")"),
      comma: new v(",", E),
      semi: new v(";", E),
      colon: new v(":", E),
      dot: new v("."),
      question: new v("?", E),
      questionDot: new v("?."),
      arrow: new v("=>", E),
      template: new v("template"),
      invalidTemplate: new v("invalidTemplate"),
      ellipsis: new v("...", E),
      backQuote: new v("`", k),
      dollarBraceL: new v("${", {
        beforeExpr: !0,
        startsExpr: !0
      }),
      eq: new v("=", {
        beforeExpr: !0,
        isAssign: !0
      }),
      assign: new v("_=", {
        beforeExpr: !0,
        isAssign: !0
      }),
      incDec: new v("++/--", {
        prefix: !0,
        postfix: !0,
        startsExpr: !0
      }),
      prefix: new v("!/~", {
        beforeExpr: !0,
        prefix: !0,
        startsExpr: !0
      }),
      logicalOR: w("||", 1),
      logicalAND: w("&&", 2),
      bitwiseOR: w("|", 3),
      bitwiseXOR: w("^", 4),
      bitwiseAND: w("&", 5),
      equality: w("==/!=/===/!==", 6),
      relational: w("</>/<=/>=", 7),
      bitShift: w("<</>>/>>>", 8),
      plusMin: new v("+/-", {
        beforeExpr: !0,
        binop: 9,
        prefix: !0,
        startsExpr: !0
      }),
      modulo: w("%", 10),
      star: w("*", 10),
      slash: w("/", 10),
      starstar: new v("**", {
        beforeExpr: !0
      }),
      coalesce: w("??", 1),
      _break: m("break"),
      _case: m("case", E),
      _catch: m("catch"),
      _continue: m("continue"),
      _debugger: m("debugger"),
      _default: m("default", E),
      _do: m("do", {
        isLoop: !0,
        beforeExpr: !0
      }),
      _else: m("else", E),
      _finally: m("finally"),
      _for: m("for", {
        isLoop: !0
      }),
      _function: m("function", k),
      _if: m("if"),
      _return: m("return", E),
      _switch: m("switch"),
      _throw: m("throw", E),
      _try: m("try"),
      _var: m("var"),
      _const: m("const"),
      _while: m("while", {
        isLoop: !0
      }),
      _with: m("with"),
      _new: m("new", {
        beforeExpr: !0,
        startsExpr: !0
      }),
      _this: m("this", k),
      _super: m("super", k),
      _class: m("class", k),
      _extends: m("extends", E),
      _export: m("export"),
      _import: m("import", k),
      _null: m("null", k),
      _true: m("true", k),
      _false: m("false", k),
      _in: m("in", {
        beforeExpr: !0,
        binop: 7
      }),
      _instanceof: m("instanceof", {
        beforeExpr: !0,
        binop: 7
      }),
      _typeof: m("typeof", {
        beforeExpr: !0,
        prefix: !0,
        startsExpr: !0
      }),
      _void: m("void", {
        beforeExpr: !0,
        prefix: !0,
        startsExpr: !0
      }),
      _delete: m("delete", {
        beforeExpr: !0,
        prefix: !0,
        startsExpr: !0
      })
    },
    S = /\r\n?|\n|\u2028|\u2029/,
    Ae = new RegExp(S.source, "g");
  function U(e) {
    return e === 10 || e === 13 || e === 8232 || e === 8233;
  }
  function Ie(e, t, i) {
    i === void 0 && (i = e.length);
    for (var s = t; s < i; s++) {
      var r = e.charCodeAt(s);
      if (U(r)) return s < i - 1 && r === 13 && e.charCodeAt(s + 1) === 10 ? s + 2 : s + 1;
    }
    return -1;
  }
  var xe = /[\u1680\u2000-\u200a\u202f\u205f\u3000\ufeff]/,
    A = /(?:\s|\/\/.*|\/\*[^]*?\*\/)*/g,
    Pe = Object.prototype,
    vt = Pe.hasOwnProperty,
    gt = Pe.toString,
    Y = Object.hasOwn || function (e, t) {
      return vt.call(e, t);
    },
    Ne = Array.isArray || function (e) {
      return gt.call(e) === "[object Array]";
    },
    Ve = Object.create(null);
  function B(e) {
    return Ve[e] || (Ve[e] = new RegExp("^(?:" + e.replace(/ /g, "|") + ")$"));
  }
  function F(e) {
    return e <= 65535 ? String.fromCharCode(e) : (e -= 65536, String.fromCharCode((e >> 10) + 55296, (e & 1023) + 56320));
  }
  var bt = /(?:[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/,
    j = function (t, i) {
      this.line = t, this.column = i;
    };
  j.prototype.offset = function (t) {
    return new j(this.line, this.column + t);
  };
  var X = function (t, i, s) {
    this.start = i, this.end = s, t.sourceFile !== null && (this.source = t.sourceFile);
  };
  function me(e, t) {
    for (var i = 1, s = 0;;) {
      var r = Ie(e, s, t);
      if (r < 0) return new j(i, t - s);
      ++i, s = r;
    }
  }
  var ae = {
      ecmaVersion: null,
      sourceType: "script",
      onInsertedSemicolon: null,
      onTrailingComma: null,
      allowReserved: null,
      allowReturnOutsideFunction: !1,
      allowImportExportEverywhere: !1,
      allowAwaitOutsideFunction: null,
      allowSuperOutsideMethod: null,
      allowHashBang: !1,
      checkPrivateFields: !0,
      locations: !1,
      onToken: null,
      onComment: null,
      ranges: !1,
      program: null,
      sourceFile: null,
      directSourceFile: null,
      preserveParens: !1
    },
    Te = !1;
  function yt(e) {
    var t = {};
    for (var i in ae) t[i] = e && Y(e, i) ? e[i] : ae[i];
    if (t.ecmaVersion === "latest" ? t.ecmaVersion = 1e8 : t.ecmaVersion == null ? (!Te && typeof console == "object" && console.warn && (Te = !0, console.warn(`Since Acorn 8.0.0, options.ecmaVersion is required.
Defaulting to 2020, but this will stop working in the future.`)), t.ecmaVersion = 11) : t.ecmaVersion >= 2015 && (t.ecmaVersion -= 2009), t.allowReserved == null && (t.allowReserved = t.ecmaVersion < 5), (!e || e.allowHashBang == null) && (t.allowHashBang = t.ecmaVersion >= 14), Ne(t.onToken)) {
      var s = t.onToken;
      t.onToken = function (r) {
        return s.push(r);
      };
    }
    return Ne(t.onComment) && (t.onComment = Ct(t, t.onComment)), t;
  }
  function Ct(e, t) {
    return function (i, s, r, n, u, o) {
      var h = {
        type: i ? "Block" : "Line",
        value: s,
        start: r,
        end: n
      };
      e.locations && (h.loc = new X(this, u, o)), e.ranges && (h.range = [r, n]), t.push(h);
    };
  }
  var Z = 1,
    G = 2,
    ve = 4,
    Le = 8,
    Re = 16,
    Oe = 32,
    ge = 64,
    Be = 128,
    J = 256,
    be = Z | G | J;
  function ye(e, t) {
    return G | (e ? ve : 0) | (t ? Le : 0);
  }
  var re = 0,
    Ce = 1,
    R = 2,
    Fe = 3,
    De = 4,
    Me = 5,
    y = function (t, i, s) {
      this.options = t = yt(t), this.sourceFile = t.sourceFile, this.keywords = B(ft[t.ecmaVersion >= 6 ? 6 : t.sourceType === "module" ? "5module" : 5]);
      var r = "";
      t.allowReserved !== !0 && (r = pe[t.ecmaVersion >= 6 ? 6 : t.ecmaVersion === 5 ? 5 : 3], t.sourceType === "module" && (r += " await")), this.reservedWords = B(r);
      var n = (r ? r + " " : "") + pe.strict;
      this.reservedWordsStrict = B(n), this.reservedWordsStrictBind = B(n + " " + pe.strictBind), this.input = String(i), this.containsEsc = !1, s ? (this.pos = s, this.lineStart = this.input.lastIndexOf(`
`, s - 1) + 1, this.curLine = this.input.slice(0, this.lineStart).split(S).length) : (this.pos = this.lineStart = 0, this.curLine = 1), this.type = a.eof, this.value = null, this.start = this.end = this.pos, this.startLoc = this.endLoc = this.curPosition(), this.lastTokEndLoc = this.lastTokStartLoc = null, this.lastTokStart = this.lastTokEnd = this.pos, this.context = this.initialContext(), this.exprAllowed = !0, this.inModule = t.sourceType === "module", this.strict = this.inModule || this.strictDirective(this.pos), this.potentialArrowAt = -1, this.potentialArrowInForAwait = !1, this.yieldPos = this.awaitPos = this.awaitIdentPos = 0, this.labels = [], this.undefinedExports = Object.create(null), this.pos === 0 && t.allowHashBang && this.input.slice(0, 2) === "#!" && this.skipLineComment(2), this.scopeStack = [], this.enterScope(Z), this.regexpState = null, this.privateNameStack = [];
    },
    T = {
      inFunction: {
        configurable: !0
      },
      inGenerator: {
        configurable: !0
      },
      inAsync: {
        configurable: !0
      },
      canAwait: {
        configurable: !0
      },
      allowSuper: {
        configurable: !0
      },
      allowDirectSuper: {
        configurable: !0
      },
      treatFunctionsAsVar: {
        configurable: !0
      },
      allowNewDotTarget: {
        configurable: !0
      },
      inClassStaticBlock: {
        configurable: !0
      }
    };
  y.prototype.parse = function () {
    var t = this.options.program || this.startNode();
    return this.nextToken(), this.parseTopLevel(t);
  }, T.inFunction.get = function () {
    return (this.currentVarScope().flags & G) > 0;
  }, T.inGenerator.get = function () {
    return (this.currentVarScope().flags & Le) > 0 && !this.currentVarScope().inClassFieldInit;
  }, T.inAsync.get = function () {
    return (this.currentVarScope().flags & ve) > 0 && !this.currentVarScope().inClassFieldInit;
  }, T.canAwait.get = function () {
    for (var e = this.scopeStack.length - 1; e >= 0; e--) {
      var t = this.scopeStack[e];
      if (t.inClassFieldInit || t.flags & J) return !1;
      if (t.flags & G) return (t.flags & ve) > 0;
    }
    return this.inModule && this.options.ecmaVersion >= 13 || this.options.allowAwaitOutsideFunction;
  }, T.allowSuper.get = function () {
    var e = this.currentThisScope(),
      t = e.flags,
      i = e.inClassFieldInit;
    return (t & ge) > 0 || i || this.options.allowSuperOutsideMethod;
  }, T.allowDirectSuper.get = function () {
    return (this.currentThisScope().flags & Be) > 0;
  }, T.treatFunctionsAsVar.get = function () {
    return this.treatFunctionsAsVarInScope(this.currentScope());
  }, T.allowNewDotTarget.get = function () {
    var e = this.currentThisScope(),
      t = e.flags,
      i = e.inClassFieldInit;
    return (t & (G | J)) > 0 || i;
  }, T.inClassStaticBlock.get = function () {
    return (this.currentVarScope().flags & J) > 0;
  }, y.extend = function () {
    for (var t = [], i = arguments.length; i--;) t[i] = arguments[i];
    for (var s = this, r = 0; r < t.length; r++) s = t[r](s);
    return s;
  }, y.parse = function (t, i) {
    return new this(i, t).parse();
  }, y.parseExpressionAt = function (t, i, s) {
    var r = new this(s, t, i);
    return r.nextToken(), r.parseExpression();
  }, y.tokenizer = function (t, i) {
    return new this(i, t);
  }, Object.defineProperties(y.prototype, T);
  var _ = y.prototype,
    _t = /^(?:'((?:\\.|[^'\\])*?)'|"((?:\\.|[^"\\])*?)")/;
  _.strictDirective = function (e) {
    if (this.options.ecmaVersion < 5) return !1;
    for (;;) {
      A.lastIndex = e, e += A.exec(this.input)[0].length;
      var t = _t.exec(this.input.slice(e));
      if (!t) return !1;
      if ((t[1] || t[2]) === "use strict") {
        A.lastIndex = e + t[0].length;
        var i = A.exec(this.input),
          s = i.index + i[0].length,
          r = this.input.charAt(s);
        return r === ";" || r === "}" || S.test(i[0]) && !(/[(`.[+\-/*%<>=,?^&]/.test(r) || r === "!" && this.input.charAt(s + 1) === "=");
      }
      e += t[0].length, A.lastIndex = e, e += A.exec(this.input)[0].length, this.input[e] === ";" && e++;
    }
  }, _.eat = function (e) {
    return this.type === e ? (this.next(), !0) : !1;
  }, _.isContextual = function (e) {
    return this.type === a.name && this.value === e && !this.containsEsc;
  }, _.eatContextual = function (e) {
    return this.isContextual(e) ? (this.next(), !0) : !1;
  }, _.expectContextual = function (e) {
    this.eatContextual(e) || this.unexpected();
  }, _.canInsertSemicolon = function () {
    return this.type === a.eof || this.type === a.braceR || S.test(this.input.slice(this.lastTokEnd, this.start));
  }, _.insertSemicolon = function () {
    if (this.canInsertSemicolon()) return this.options.onInsertedSemicolon && this.options.onInsertedSemicolon(this.lastTokEnd, this.lastTokEndLoc), !0;
  }, _.semicolon = function () {
    !this.eat(a.semi) && !this.insertSemicolon() && this.unexpected();
  }, _.afterTrailingComma = function (e, t) {
    if (this.type === e) return this.options.onTrailingComma && this.options.onTrailingComma(this.lastTokStart, this.lastTokStartLoc), t || this.next(), !0;
  }, _.expect = function (e) {
    this.eat(e) || this.unexpected();
  }, _.unexpected = function (e) {
    this.raise(e ?? this.start, "Unexpected token");
  };
  var ne = function () {
    this.shorthandAssign = this.trailingComma = this.parenthesizedAssign = this.parenthesizedBind = this.doubleProto = -1;
  };
  _.checkPatternErrors = function (e, t) {
    if (e) {
      e.trailingComma > -1 && this.raiseRecoverable(e.trailingComma, "Comma is not permitted after the rest element");
      var i = t ? e.parenthesizedAssign : e.parenthesizedBind;
      i > -1 && this.raiseRecoverable(i, t ? "Assigning to rvalue" : "Parenthesized pattern");
    }
  }, _.checkExpressionErrors = function (e, t) {
    if (!e) return !1;
    var i = e.shorthandAssign,
      s = e.doubleProto;
    if (!t) return i >= 0 || s >= 0;
    i >= 0 && this.raise(i, "Shorthand property assignments are valid only in destructuring patterns"), s >= 0 && this.raiseRecoverable(s, "Redefinition of __proto__ property");
  }, _.checkYieldAwaitInDefaultParams = function () {
    this.yieldPos && (!this.awaitPos || this.yieldPos < this.awaitPos) && this.raise(this.yieldPos, "Yield expression cannot be a default value"), this.awaitPos && this.raise(this.awaitPos, "Await expression cannot be a default value");
  }, _.isSimpleAssignTarget = function (e) {
    return e.type === "ParenthesizedExpression" ? this.isSimpleAssignTarget(e.expression) : e.type === "Identifier" || e.type === "MemberExpression";
  };
  var l = y.prototype;
  l.parseTopLevel = function (e) {
    var t = Object.create(null);
    for (e.body || (e.body = []); this.type !== a.eof;) {
      var i = this.parseStatement(null, !0, t);
      e.body.push(i);
    }
    if (this.inModule) for (var s = 0, r = Object.keys(this.undefinedExports); s < r.length; s += 1) {
      var n = r[s];
      this.raiseRecoverable(this.undefinedExports[n].start, "Export '" + n + "' is not defined");
    }
    return this.adaptDirectivePrologue(e.body), this.next(), e.sourceType = this.options.sourceType, this.finishNode(e, "Program");
  };
  var _e = {
      kind: "loop"
    },
    kt = {
      kind: "switch"
    };
  l.isLet = function (e) {
    if (this.options.ecmaVersion < 6 || !this.isContextual("let")) return !1;
    A.lastIndex = this.pos;
    var t = A.exec(this.input),
      i = this.pos + t[0].length,
      s = this.input.charCodeAt(i);
    if (s === 91 || s === 92) return !0;
    if (e) return !1;
    if (s === 123 || s > 55295 && s < 56320) return !0;
    if (V(s, !0)) {
      for (var r = i + 1; M(s = this.input.charCodeAt(r), !0);) ++r;
      if (s === 92 || s > 55295 && s < 56320) return !0;
      var n = this.input.slice(i, r);
      if (!dt.test(n)) return !0;
    }
    return !1;
  }, l.isAsyncFunction = function () {
    if (this.options.ecmaVersion < 8 || !this.isContextual("async")) return !1;
    A.lastIndex = this.pos;
    var e = A.exec(this.input),
      t = this.pos + e[0].length,
      i;
    return !S.test(this.input.slice(this.pos, t)) && this.input.slice(t, t + 8) === "function" && (t + 8 === this.input.length || !(M(i = this.input.charCodeAt(t + 8)) || i > 55295 && i < 56320));
  }, l.parseStatement = function (e, t, i) {
    var s = this.type,
      r = this.startNode(),
      n;
    switch (this.isLet(e) && (s = a._var, n = "let"), s) {
      case a._break:
      case a._continue:
        return this.parseBreakContinueStatement(r, s.keyword);
      case a._debugger:
        return this.parseDebuggerStatement(r);
      case a._do:
        return this.parseDoStatement(r);
      case a._for:
        return this.parseForStatement(r);
      case a._function:
        return e && (this.strict || e !== "if" && e !== "label") && this.options.ecmaVersion >= 6 && this.unexpected(), this.parseFunctionStatement(r, !1, !e);
      case a._class:
        return e && this.unexpected(), this.parseClass(r, !0);
      case a._if:
        return this.parseIfStatement(r);
      case a._return:
        return this.parseReturnStatement(r);
      case a._switch:
        return this.parseSwitchStatement(r);
      case a._throw:
        return this.parseThrowStatement(r);
      case a._try:
        return this.parseTryStatement(r);
      case a._const:
      case a._var:
        return n = n || this.value, e && n !== "var" && this.unexpected(), this.parseVarStatement(r, n);
      case a._while:
        return this.parseWhileStatement(r);
      case a._with:
        return this.parseWithStatement(r);
      case a.braceL:
        return this.parseBlock(!0, r);
      case a.semi:
        return this.parseEmptyStatement(r);
      case a._export:
      case a._import:
        if (this.options.ecmaVersion > 10 && s === a._import) {
          A.lastIndex = this.pos;
          var u = A.exec(this.input),
            o = this.pos + u[0].length,
            h = this.input.charCodeAt(o);
          if (h === 40 || h === 46) return this.parseExpressionStatement(r, this.parseExpression());
        }
        return this.options.allowImportExportEverywhere || (t || this.raise(this.start, "'import' and 'export' may only appear at the top level"), this.inModule || this.raise(this.start, "'import' and 'export' may appear only with 'sourceType: module'")), s === a._import ? this.parseImport(r) : this.parseExport(r, i);
      default:
        if (this.isAsyncFunction()) return e && this.unexpected(), this.next(), this.parseFunctionStatement(r, !0, !e);
        var f = this.value,
          d = this.parseExpression();
        return s === a.name && d.type === "Identifier" && this.eat(a.colon) ? this.parseLabeledStatement(r, f, d, e) : this.parseExpressionStatement(r, d);
    }
  }, l.parseBreakContinueStatement = function (e, t) {
    var i = t === "break";
    this.next(), this.eat(a.semi) || this.insertSemicolon() ? e.label = null : this.type !== a.name ? this.unexpected() : (e.label = this.parseIdent(), this.semicolon());
    for (var s = 0; s < this.labels.length; ++s) {
      var r = this.labels[s];
      if ((e.label == null || r.name === e.label.name) && (r.kind != null && (i || r.kind === "loop") || e.label && i)) break;
    }
    return s === this.labels.length && this.raise(e.start, "Unsyntactic " + t), this.finishNode(e, i ? "BreakStatement" : "ContinueStatement");
  }, l.parseDebuggerStatement = function (e) {
    return this.next(), this.semicolon(), this.finishNode(e, "DebuggerStatement");
  }, l.parseDoStatement = function (e) {
    return this.next(), this.labels.push(_e), e.body = this.parseStatement("do"), this.labels.pop(), this.expect(a._while), e.test = this.parseParenExpression(), this.options.ecmaVersion >= 6 ? this.eat(a.semi) : this.semicolon(), this.finishNode(e, "DoWhileStatement");
  }, l.parseForStatement = function (e) {
    this.next();
    var t = this.options.ecmaVersion >= 9 && this.canAwait && this.eatContextual("await") ? this.lastTokStart : -1;
    if (this.labels.push(_e), this.enterScope(0), this.expect(a.parenL), this.type === a.semi) return t > -1 && this.unexpected(t), this.parseFor(e, null);
    var i = this.isLet();
    if (this.type === a._var || this.type === a._const || i) {
      var s = this.startNode(),
        r = i ? "let" : this.value;
      return this.next(), this.parseVar(s, !0, r), this.finishNode(s, "VariableDeclaration"), (this.type === a._in || this.options.ecmaVersion >= 6 && this.isContextual("of")) && s.declarations.length === 1 ? (this.options.ecmaVersion >= 9 && (this.type === a._in ? t > -1 && this.unexpected(t) : e.await = t > -1), this.parseForIn(e, s)) : (t > -1 && this.unexpected(t), this.parseFor(e, s));
    }
    var n = this.isContextual("let"),
      u = !1,
      o = new ne(),
      h = this.parseExpression(t > -1 ? "await" : !0, o);
    return this.type === a._in || (u = this.options.ecmaVersion >= 6 && this.isContextual("of")) ? (this.options.ecmaVersion >= 9 && (this.type === a._in ? t > -1 && this.unexpected(t) : e.await = t > -1), n && u && this.raise(h.start, "The left-hand side of a for-of loop may not start with 'let'."), this.toAssignable(h, !1, o), this.checkLValPattern(h), this.parseForIn(e, h)) : (this.checkExpressionErrors(o, !0), t > -1 && this.unexpected(t), this.parseFor(e, h));
  }, l.parseFunctionStatement = function (e, t, i) {
    return this.next(), this.parseFunction(e, $ | (i ? 0 : ke), !1, t);
  }, l.parseIfStatement = function (e) {
    return this.next(), e.test = this.parseParenExpression(), e.consequent = this.parseStatement("if"), e.alternate = this.eat(a._else) ? this.parseStatement("if") : null, this.finishNode(e, "IfStatement");
  }, l.parseReturnStatement = function (e) {
    return !this.inFunction && !this.options.allowReturnOutsideFunction && this.raise(this.start, "'return' outside of function"), this.next(), this.eat(a.semi) || this.insertSemicolon() ? e.argument = null : (e.argument = this.parseExpression(), this.semicolon()), this.finishNode(e, "ReturnStatement");
  }, l.parseSwitchStatement = function (e) {
    this.next(), e.discriminant = this.parseParenExpression(), e.cases = [], this.expect(a.braceL), this.labels.push(kt), this.enterScope(0);
    for (var t, i = !1; this.type !== a.braceR;) if (this.type === a._case || this.type === a._default) {
      var s = this.type === a._case;
      t && this.finishNode(t, "SwitchCase"), e.cases.push(t = this.startNode()), t.consequent = [], this.next(), s ? t.test = this.parseExpression() : (i && this.raiseRecoverable(this.lastTokStart, "Multiple default clauses"), i = !0, t.test = null), this.expect(a.colon);
    } else t || this.unexpected(), t.consequent.push(this.parseStatement(null));
    return this.exitScope(), t && this.finishNode(t, "SwitchCase"), this.next(), this.labels.pop(), this.finishNode(e, "SwitchStatement");
  }, l.parseThrowStatement = function (e) {
    return this.next(), S.test(this.input.slice(this.lastTokEnd, this.start)) && this.raise(this.lastTokEnd, "Illegal newline after throw"), e.argument = this.parseExpression(), this.semicolon(), this.finishNode(e, "ThrowStatement");
  };
  var St = [];