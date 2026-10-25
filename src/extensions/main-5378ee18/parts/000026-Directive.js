"use strict";

      r.r(t), r.d(t, {
        default: () => g
      });
      const n = {
          AmazonBot: "amazonbot",
          "Amazon Silk": "amazon_silk",
          "Android Browser": "android",
          BaiduSpider: "baiduspider",
          Bada: "bada",
          BingCrawler: "bingcrawler",
          Brave: "brave",
          BlackBerry: "blackberry",
          "ChatGPT-User": "chatgpt_user",
          Chrome: "chrome",
          ClaudeBot: "claudebot",
          Chromium: "chromium",
          Diffbot: "diffbot",
          DuckDuckBot: "duckduckbot",
          DuckDuckGo: "duckduckgo",
          Electron: "electron",
          Epiphany: "epiphany",
          FacebookExternalHit: "facebookexternalhit",
          Firefox: "firefox",
          Focus: "focus",
          Generic: "generic",
          "Google Search": "google_search",
          Googlebot: "googlebot",
          GPTBot: "gptbot",
          "Internet Explorer": "ie",
          InternetArchiveCrawler: "internetarchivecrawler",
          "K-Meleon": "k_meleon",
          LibreWolf: "librewolf",
          Linespider: "linespider",
          Maxthon: "maxthon",
          "Meta-ExternalAds": "meta_externalads",
          "Meta-ExternalAgent": "meta_externalagent",
          "Meta-ExternalFetcher": "meta_externalfetcher",
          "Meta-WebIndexer": "meta_webindexer",
          "Microsoft Edge": "edge",
          "MZ Browser": "mz",
          "NAVER Whale Browser": "naver",
          "OAI-SearchBot": "oai_searchbot",
          Omgilibot: "omgilibot",
          Opera: "opera",
          "Opera Coast": "opera_coast",
          "Pale Moon": "pale_moon",
          PerplexityBot: "perplexitybot",
          "Perplexity-User": "perplexity_user",
          PhantomJS: "phantomjs",
          PingdomBot: "pingdombot",
          Puffin: "puffin",
          QQ: "qq",
          QQLite: "qqlite",
          QupZilla: "qupzilla",
          Roku: "roku",
          Safari: "safari",
          Sailfish: "sailfish",
          "Samsung Internet for Android": "samsung_internet",
          SlackBot: "slackbot",
          SeaMonkey: "seamonkey",
          Sleipnir: "sleipnir",
          "Sogou Browser": "sogou",
          Swing: "swing",
          Tizen: "tizen",
          "UC Browser": "uc",
          Vivaldi: "vivaldi",
          "WebOS Browser": "webos",
          WeChat: "wechat",
          YahooSlurp: "yahooslurp",
          "Yandex Browser": "yandex",
          YandexBot: "yandexbot",
          YouBot: "youbot"
        },
        o = {
          amazonbot: "AmazonBot",
          amazon_silk: "Amazon Silk",
          android: "Android Browser",
          baiduspider: "BaiduSpider",
          bada: "Bada",
          bingcrawler: "BingCrawler",
          blackberry: "BlackBerry",
          brave: "Brave",
          chatgpt_user: "ChatGPT-User",
          chrome: "Chrome",
          claudebot: "ClaudeBot",
          chromium: "Chromium",
          diffbot: "Diffbot",
          duckduckbot: "DuckDuckBot",
          duckduckgo: "DuckDuckGo",
          edge: "Microsoft Edge",
          electron: "Electron",
          epiphany: "Epiphany",
          facebookexternalhit: "FacebookExternalHit",
          firefox: "Firefox",
          focus: "Focus",
          generic: "Generic",
          google_search: "Google Search",
          googlebot: "Googlebot",
          gptbot: "GPTBot",
          ie: "Internet Explorer",
          internetarchivecrawler: "InternetArchiveCrawler",
          k_meleon: "K-Meleon",
          librewolf: "LibreWolf",
          linespider: "Linespider",
          maxthon: "Maxthon",
          meta_externalads: "Meta-ExternalAds",
          meta_externalagent: "Meta-ExternalAgent",
          meta_externalfetcher: "Meta-ExternalFetcher",
          meta_webindexer: "Meta-WebIndexer",
          mz: "MZ Browser",
          naver: "NAVER Whale Browser",
          oai_searchbot: "OAI-SearchBot",
          omgilibot: "Omgilibot",
          opera: "Opera",
          opera_coast: "Opera Coast",
          pale_moon: "Pale Moon",
          perplexitybot: "PerplexityBot",
          perplexity_user: "Perplexity-User",
          phantomjs: "PhantomJS",
          pingdombot: "PingdomBot",
          puffin: "Puffin",
          qq: "QQ Browser",
          qqlite: "QQ Browser Lite",
          qupzilla: "QupZilla",
          roku: "Roku",
          safari: "Safari",
          sailfish: "Sailfish",
          samsung_internet: "Samsung Internet for Android",
          seamonkey: "SeaMonkey",
          slackbot: "SlackBot",
          sleipnir: "Sleipnir",
          sogou: "Sogou Browser",
          swing: "Swing",
          tizen: "Tizen",
          uc: "UC Browser",
          vivaldi: "Vivaldi",
          webos: "WebOS Browser",
          wechat: "WeChat",
          yahooslurp: "YahooSlurp",
          yandex: "Yandex Browser",
          yandexbot: "YandexBot",
          youbot: "YouBot"
        },
        s = {
          bot: "bot",
          desktop: "desktop",
          mobile: "mobile",
          tablet: "tablet",
          tv: "tv"
        },
        i = {
          Android: "Android",
          Bada: "Bada",
          BlackBerry: "BlackBerry",
          ChromeOS: "Chrome OS",
          HarmonyOS: "HarmonyOS",
          iOS: "iOS",
          Linux: "Linux",
          MacOS: "macOS",
          PlayStation4: "PlayStation 4",
          Roku: "Roku",
          Tizen: "Tizen",
          WebOS: "WebOS",
          Windows: "Windows",
          WindowsPhone: "Windows Phone"
        },
        a = {
          Blink: "Blink",
          EdgeHTML: "EdgeHTML",
          Gecko: "Gecko",
          Presto: "Presto",
          Trident: "Trident",
          WebKit: "WebKit"
        };
      class l {
        static getFirstMatch(e, t) {
          const r = t.match(e);
          return r && r.length > 0 && r[1] || "";
        }
        static getSecondMatch(e, t) {
          const r = t.match(e);
          return r && r.length > 1 && r[2] || "";
        }
        static matchAndReturnConst(e, t, r) {
          if (e.test(t)) return r;
        }
        static getWindowsVersionName(e) {
          switch (e) {
            case "NT":
              return "NT";
            case "XP":
            case "NT 5.1":
              return "XP";
            case "NT 5.0":
              return "2000";
            case "NT 5.2":
              return "2003";
            case "NT 6.0":
              return "Vista";
            case "NT 6.1":
              return "7";
            case "NT 6.2":
              return "8";
            case "NT 6.3":
              return "8.1";
            case "NT 10.0":
              return "10";
            default:
              return;
          }
        }
        static getMacOSVersionName(e) {
          const t = e.split(".").splice(0, 2).map(e => parseInt(e, 10) || 0);
          t.push(0);
          const r = t[0],
            n = t[1];
          if (10 === r) switch (n) {
            case 5:
              return "Leopard";
            case 6:
              return "Snow Leopard";
            case 7:
              return "Lion";
            case 8:
              return "Mountain Lion";
            case 9:
              return "Mavericks";
            case 10:
              return "Yosemite";
            case 11:
              return "El Capitan";
            case 12:
              return "Sierra";
            case 13:
              return "High Sierra";
            case 14:
              return "Mojave";
            case 15:
              return "Catalina";
            default:
              return;
          }
          switch (r) {
            case 11:
              return "Big Sur";
            case 12:
              return "Monterey";
            case 13:
              return "Ventura";
            case 14:
              return "Sonoma";
            case 15:
              return "Sequoia";
            default:
              return;
          }
        }
        static getAndroidVersionName(e) {
          const t = e.split(".").splice(0, 2).map(e => parseInt(e, 10) || 0);
          if (t.push(0), !(1 === t[0] && t[1] < 5)) return 1 === t[0] && t[1] < 6 ? "Cupcake" : 1 === t[0] && t[1] >= 6 ? "Donut" : 2 === t[0] && t[1] < 2 ? "Eclair" : 2 === t[0] && 2 === t[1] ? "Froyo" : 2 === t[0] && t[1] > 2 ? "Gingerbread" : 3 === t[0] ? "Honeycomb" : 4 === t[0] && t[1] < 1 ? "Ice Cream Sandwich" : 4 === t[0] && t[1] < 4 ? "Jelly Bean" : 4 === t[0] && t[1] >= 4 ? "KitKat" : 5 === t[0] ? "Lollipop" : 6 === t[0] ? "Marshmallow" : 7 === t[0] ? "Nougat" : 8 === t[0] ? "Oreo" : 9 === t[0] ? "Pie" : void 0;
        }
        static getVersionPrecision(e) {
          return e.split(".").length;
        }
        static compareVersions(e, t, r = !1) {
          const n = l.getVersionPrecision(e),
            o = l.getVersionPrecision(t);
          let s = Math.max(n, o),
            i = 0;
          const a = l.map([e, t], e => {
            const t = s - l.getVersionPrecision(e),
              r = e + new Array(t + 1).join(".0");
            return l.map(r.split("."), e => new Array(20 - e.length).join("0") + e).reverse();
          });
          for (r && (i = s - Math.min(n, o)), s -= 1; s >= i;) {
            if (a[0][s] > a[1][s]) return 1;
            if (a[0][s] === a[1][s]) {
              if (s === i) return 0;
              s -= 1;
            } else if (a[0][s] < a[1][s]) return -1;
          }
        }
        static map(e, t) {
          const r = [];
          let n;
          if (Array.prototype.map) return Array.prototype.map.call(e, t);
          for (n = 0; n < e.length; n += 1) r.push(t(e[n]));
          return r;
        }
        static find(e, t) {
          let r, n;
          if (Array.prototype.find) return Array.prototype.find.call(e, t);
          for (r = 0, n = e.length; r < n; r += 1) {
            const n = e[r];
            if (t(n, r)) return n;
          }
        }
        static assign(e, ...t) {
          const r = e;
          let n, o;
          if (Object.assign) return Object.assign(e, ...t);
          for (n = 0, o = t.length; n < o; n += 1) {
            const e = t[n];
            if ("object" == typeof e && null !== e) {
              Object.keys(e).forEach(t => {
                r[t] = e[t];
              });
            }
          }
          return e;
        }
        static getBrowserAlias(e) {
          return n[e];
        }
        static getBrowserTypeByAlias(e) {
          return o[e] || "";
        }
      }