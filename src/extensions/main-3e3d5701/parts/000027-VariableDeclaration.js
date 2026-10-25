const l = /version\/(\d+(\.?_?\d+)+)/i,
        u = [{
          test: [/gptbot/i],
          describe(e) {
            const t = {
                name: "GPTBot"
              },
              r = c.getFirstMatch(/gptbot\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/chatgpt-user/i],
          describe(e) {
            const t = {
                name: "ChatGPT-User"
              },
              r = c.getFirstMatch(/chatgpt-user\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/oai-searchbot/i],
          describe(e) {
            const t = {
                name: "OAI-SearchBot"
              },
              r = c.getFirstMatch(/oai-searchbot\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/claudebot/i, /claude-web/i, /claude-user/i, /claude-searchbot/i],
          describe(e) {
            const t = {
                name: "ClaudeBot"
              },
              r = c.getFirstMatch(/(?:claudebot|claude-web|claude-user|claude-searchbot)\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/omgilibot/i, /webzio-extended/i],
          describe(e) {
            const t = {
                name: "Omgilibot"
              },
              r = c.getFirstMatch(/(?:omgilibot|webzio-extended)\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/diffbot/i],
          describe(e) {
            const t = {
                name: "Diffbot"
              },
              r = c.getFirstMatch(/diffbot\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/perplexitybot/i],
          describe(e) {
            const t = {
                name: "PerplexityBot"
              },
              r = c.getFirstMatch(/perplexitybot\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/perplexity-user/i],
          describe(e) {
            const t = {
                name: "Perplexity-User"
              },
              r = c.getFirstMatch(/perplexity-user\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/youbot/i],
          describe(e) {
            const t = {
                name: "YouBot"
              },
              r = c.getFirstMatch(/youbot\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/meta-webindexer/i],
          describe(e) {
            const t = {
                name: "Meta-WebIndexer"
              },
              r = c.getFirstMatch(/meta-webindexer\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/meta-externalads/i],
          describe(e) {
            const t = {
                name: "Meta-ExternalAds"
              },
              r = c.getFirstMatch(/meta-externalads\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/meta-externalagent/i],
          describe(e) {
            const t = {
                name: "Meta-ExternalAgent"
              },
              r = c.getFirstMatch(/meta-externalagent\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/meta-externalfetcher/i],
          describe(e) {
            const t = {
                name: "Meta-ExternalFetcher"
              },
              r = c.getFirstMatch(/meta-externalfetcher\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/googlebot/i],
          describe(e) {
            const t = {
                name: "Googlebot"
              },
              r = c.getFirstMatch(/googlebot\/(\d+(\.\d+))/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/linespider/i],
          describe(e) {
            const t = {
                name: "Linespider"
              },
              r = c.getFirstMatch(/(?:linespider)(?:-[-\w]+)?[\s/](\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/amazonbot/i],
          describe(e) {
            const t = {
                name: "AmazonBot"
              },
              r = c.getFirstMatch(/amazonbot\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/bingbot/i],
          describe(e) {
            const t = {
                name: "BingCrawler"
              },
              r = c.getFirstMatch(/bingbot\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/baiduspider/i],
          describe(e) {
            const t = {
                name: "BaiduSpider"
              },
              r = c.getFirstMatch(/baiduspider\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/duckduckbot/i],
          describe(e) {
            const t = {
                name: "DuckDuckBot"
              },
              r = c.getFirstMatch(/duckduckbot\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/ia_archiver/i],
          describe(e) {
            const t = {
                name: "InternetArchiveCrawler"
              },
              r = c.getFirstMatch(/ia_archiver\/(\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/facebookexternalhit/i, /facebookcatalog/i],
          describe: () => ({
            name: "FacebookExternalHit"
          })
        }, {
          test: [/slackbot/i, /slack-imgProxy/i],
          describe(e) {
            const t = {
                name: "SlackBot"
              },
              r = c.getFirstMatch(/(?:slackbot|slack-imgproxy)(?:-[-\w]+)?[\s/](\d+(\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/yahoo!?[\s/]*slurp/i],
          describe: () => ({
            name: "YahooSlurp"
          })
        }, {
          test: [/yandexbot/i, /yandexmobilebot/i],
          describe: () => ({
            name: "YandexBot"
          })
        }, {
          test: [/pingdom/i],
          describe: () => ({
            name: "PingdomBot"
          })
        }, {
          test: [/opera/i],
          describe(e) {
            const t = {
                name: "Opera"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/(?:opera)[\s/](\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/opr\/|opios/i],
          describe(e) {
            const t = {
                name: "Opera"
              },
              r = c.getFirstMatch(/(?:opr|opios)[\s/](\S+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/SamsungBrowser/i],
          describe(e) {
            const t = {
                name: "Samsung Internet for Android"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/(?:SamsungBrowser)[\s/](\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/Whale/i],
          describe(e) {
            const t = {
                name: "NAVER Whale Browser"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/(?:whale)[\s/](\d+(?:\.\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/PaleMoon/i],
          describe(e) {
            const t = {
                name: "Pale Moon"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/(?:PaleMoon)[\s/](\d+(?:\.\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/MZBrowser/i],
          describe(e) {
            const t = {
                name: "MZ Browser"
              },
              r = c.getFirstMatch(/(?:MZBrowser)[\s/](\d+(?:\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/focus/i],
          describe(e) {
            const t = {
                name: "Focus"
              },
              r = c.getFirstMatch(/(?:focus)[\s/](\d+(?:\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/swing/i],
          describe(e) {
            const t = {
                name: "Swing"
              },
              r = c.getFirstMatch(/(?:swing)[\s/](\d+(?:\.\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/coast/i],
          describe(e) {
            const t = {
                name: "Opera Coast"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/(?:coast)[\s/](\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/opt\/\d+(?:.?_?\d+)+/i],
          describe(e) {
            const t = {
                name: "Opera Touch"
              },
              r = c.getFirstMatch(/(?:opt)[\s/](\d+(\.?_?\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/yabrowser/i],
          describe(e) {
            const t = {
                name: "Yandex Browser"
              },
              r = c.getFirstMatch(/(?:yabrowser)[\s/](\d+(\.?_?\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/ucbrowser/i],
          describe(e) {
            const t = {
                name: "UC Browser"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/(?:ucbrowser)[\s/](\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/Maxthon|mxios/i],
          describe(e) {
            const t = {
                name: "Maxthon"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/(?:Maxthon|mxios)[\s/](\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/epiphany/i],
          describe(e) {
            const t = {
                name: "Epiphany"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/(?:epiphany)[\s/](\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/puffin/i],
          describe(e) {
            const t = {
                name: "Puffin"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/(?:puffin)[\s/](\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/sleipnir/i],
          describe(e) {
            const t = {
                name: "Sleipnir"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/(?:sleipnir)[\s/](\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/k-meleon/i],
          describe(e) {
            const t = {
                name: "K-Meleon"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/(?:k-meleon)[\s/](\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/micromessenger/i],
          describe(e) {
            const t = {
                name: "WeChat"
              },
              r = c.getFirstMatch(/(?:micromessenger)[\s/](\d+(\.?_?\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/qqbrowser/i],
          describe(e) {
            const t = {
                name: /qqbrowserlite/i.test(e) ? "QQ Browser Lite" : "QQ Browser"
              },
              r = c.getFirstMatch(/(?:qqbrowserlite|qqbrowser)[/](\d+(\.?_?\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/msie|trident/i],
          describe(e) {
            const t = {
                name: "Internet Explorer"
              },
              r = c.getFirstMatch(/(?:msie |rv:)(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/\sedg\//i],
          describe(e) {
            const t = {
                name: "Microsoft Edge"
              },
              r = c.getFirstMatch(/\sedg\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/edg([ea]|ios)/i],
          describe(e) {
            const t = {
                name: "Microsoft Edge"
              },
              r = c.getSecondMatch(/edg([ea]|ios)\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/vivaldi/i],
          describe(e) {
            const t = {
                name: "Vivaldi"
              },
              r = c.getFirstMatch(/vivaldi\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/seamonkey/i],
          describe(e) {
            const t = {
                name: "SeaMonkey"
              },
              r = c.getFirstMatch(/seamonkey\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/sailfish/i],
          describe(e) {
            const t = {
                name: "Sailfish"
              },
              r = c.getFirstMatch(/sailfish\s?browser\/(\d+(\.\d+)?)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/silk/i],
          describe(e) {
            const t = {
                name: "Amazon Silk"
              },
              r = c.getFirstMatch(/silk\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/phantom/i],
          describe(e) {
            const t = {
                name: "PhantomJS"
              },
              r = c.getFirstMatch(/phantomjs\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/slimerjs/i],
          describe(e) {
            const t = {
                name: "SlimerJS"
              },
              r = c.getFirstMatch(/slimerjs\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/blackberry|\bbb\d+/i, /rim\stablet/i],
          describe(e) {
            const t = {
                name: "BlackBerry"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/blackberry[\d]+\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/(web|hpw)[o0]s/i],
          describe(e) {
            const t = {
                name: "WebOS Browser"
              },
              r = c.getFirstMatch(l, e) || c.getFirstMatch(/w(?:eb)?[o0]sbrowser\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/bada/i],
          describe(e) {
            const t = {
                name: "Bada"
              },
              r = c.getFirstMatch(/dolfin\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/tizen/i],
          describe(e) {
            const t = {
                name: "Tizen"
              },
              r = c.getFirstMatch(/(?:tizen\s?)?browser\/(\d+(\.?_?\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/qupzilla/i],
          describe(e) {
            const t = {
                name: "QupZilla"
              },
              r = c.getFirstMatch(/(?:qupzilla)[\s/](\d+(\.?_?\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/librewolf/i],
          describe(e) {
            const t = {
                name: "LibreWolf"
              },
              r = c.getFirstMatch(/(?:librewolf)[\s/](\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/firefox|iceweasel|fxios/i],
          describe(e) {
            const t = {
                name: "Firefox"
              },
              r = c.getFirstMatch(/(?:firefox|iceweasel|fxios)[\s/](\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/electron/i],
          describe(e) {
            const t = {
                name: "Electron"
              },
              r = c.getFirstMatch(/(?:electron)\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/sogoumobilebrowser/i, /metasr/i, /se 2\.[x]/i],
          describe(e) {
            const t = {
                name: "Sogou Browser"
              },
              r = c.getFirstMatch(/(?:sogoumobilebrowser)[\s/](\d+(\.?_?\d+)+)/i, e),
              n = c.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i, e),
              s = c.getFirstMatch(/se ([\d.]+)x/i, e),
              o = r || n || s;
            return o && (t.version = o), t;
          }
        }, {
          test: [/MiuiBrowser/i],
          describe(e) {
            const t = {
                name: "Miui"
              },
              r = c.getFirstMatch(/(?:MiuiBrowser)[\s/](\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: e => !!e.hasBrand("DuckDuckGo") || e.test(/\sDdg\/[\d.]+$/i),
          describe(e, t) {
            const r = {
              name: "DuckDuckGo"
            };
            if (t) {
              const e = t.getBrandVersion("DuckDuckGo");
              if (e) return r.version = e, r;
            }
            const n = c.getFirstMatch(/\sDdg\/([\d.]+)$/i, e);
            return n && (r.version = n), r;
          }
        }, {
          test: e => e.hasBrand("Brave"),
          describe(e, t) {
            const r = {
              name: "Brave"
            };
            if (t) {
              const e = t.getBrandVersion("Brave");
              if (e) return r.version = e, r;
            }
            return r;
          }
        }, {
          test: [/chromium/i],
          describe(e) {
            const t = {
                name: "Chromium"
              },
              r = c.getFirstMatch(/(?:chromium)[\s/](\d+(\.?_?\d+)+)/i, e) || c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/chrome|crios|crmo/i],
          describe(e) {
            const t = {
                name: "Chrome"
              },
              r = c.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/GSA/i],
          describe(e) {
            const t = {
                name: "Google Search"
              },
              r = c.getFirstMatch(/(?:GSA)\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test(e) {
            const t = !e.test(/like android/i),
              r = e.test(/android/i);
            return t && r;
          },
          describe(e) {
            const t = {
                name: "Android Browser"
              },
              r = c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/playstation 4/i],
          describe(e) {
            const t = {
                name: "PlayStation 4"
              },
              r = c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/safari|applewebkit/i],
          describe(e) {
            const t = {
                name: "Safari"
              },
              r = c.getFirstMatch(l, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/.*/i],
          describe(e) {
            const t = -1 !== e.search("\\(") ? /^(.*)\/(.*)[ \t]\((.*)/ : /^(.*)\/(.*) /;
            return {
              name: c.getFirstMatch(t, e),
              version: c.getSecondMatch(t, e)
            };
          }
        }],
        d = u,
        p = [{
          test: [/Roku\/DVP/],
          describe(e) {
            const t = c.getFirstMatch(/Roku\/DVP-(\d+\.\d+)/i, e);
            return {
              name: i.Roku,
              version: t
            };
          }
        }, {
          test: [/windows phone/i],
          describe(e) {
            const t = c.getFirstMatch(/windows phone (?:os)?\s?(\d+(\.\d+)*)/i, e);
            return {
              name: i.WindowsPhone,
              version: t
            };
          }
        }, {
          test: [/windows /i],
          describe(e) {
            const t = c.getFirstMatch(/Windows ((NT|XP)( \d\d?.\d)?)/i, e),
              r = c.getWindowsVersionName(t);
            return {
              name: i.Windows,
              version: t,
              versionName: r
            };
          }
        }, {
          test: [/Macintosh(.*?) FxiOS(.*?)\//],
          describe(e) {
            const t = {
                name: i.iOS
              },
              r = c.getSecondMatch(/(Version\/)(\d[\d.]+)/, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/macintosh/i],
          describe(e) {
            const t = c.getFirstMatch(/mac os x (\d+(\.?_?\d+)+)/i, e).replace(/[_\s]/g, "."),
              r = c.getMacOSVersionName(t),
              n = {
                name: i.MacOS,
                version: t
              };
            return r && (n.versionName = r), n;
          }
        }, {
          test: [/(ipod|iphone|ipad)/i],
          describe(e) {
            const t = c.getFirstMatch(/os (\d+([_\s]\d+)*) like mac os x/i, e).replace(/[_\s]/g, ".");
            return {
              name: i.iOS,
              version: t
            };
          }
        }, {
          test: [/OpenHarmony/i],
          describe(e) {
            const t = c.getFirstMatch(/OpenHarmony\s+(\d+(\.\d+)*)/i, e);
            return {
              name: i.HarmonyOS,
              version: t
            };
          }
        }, {
          test(e) {
            const t = !e.test(/like android/i),
              r = e.test(/android/i);
            return t && r;
          },
          describe(e) {
            const t = c.getFirstMatch(/android[\s/-](\d+(\.\d+)*)/i, e),
              r = c.getAndroidVersionName(t),
              n = {
                name: i.Android,
                version: t
              };
            return r && (n.versionName = r), n;
          }
        }, {
          test: [/(web|hpw)[o0]s/i],
          describe(e) {
            const t = c.getFirstMatch(/(?:web|hpw)[o0]s\/(\d+(\.\d+)*)/i, e),
              r = {
                name: i.WebOS
              };
            return t && t.length && (r.version = t), r;
          }
        }, {
          test: [/blackberry|\bbb\d+/i, /rim\stablet/i],
          describe(e) {
            const t = c.getFirstMatch(/rim\stablet\sos\s(\d+(\.\d+)*)/i, e) || c.getFirstMatch(/blackberry\d+\/(\d+([_\s]\d+)*)/i, e) || c.getFirstMatch(/\bbb(\d+)/i, e);
            return {
              name: i.BlackBerry,
              version: t
            };
          }
        }, {
          test: [/bada/i],
          describe(e) {
            const t = c.getFirstMatch(/bada\/(\d+(\.\d+)*)/i, e);
            return {
              name: i.Bada,
              version: t
            };
          }
        }, {
          test: [/tizen/i],
          describe(e) {
            const t = c.getFirstMatch(/tizen[/\s](\d+(\.\d+)*)/i, e);
            return {
              name: i.Tizen,
              version: t
            };
          }
        }, {
          test: [/linux/i],
          describe: () => ({
            name: i.Linux
          })
        }, {
          test: [/CrOS/],
          describe: () => ({
            name: i.ChromeOS
          })
        }, {
          test: [/PlayStation 4/],
          describe(e) {
            const t = c.getFirstMatch(/PlayStation 4[/\s](\d+(\.\d+)*)/i, e);
            return {
              name: i.PlayStation4,
              version: t
            };
          }
        }],
        m = [{
          test: [/googlebot/i],
          describe: () => ({
            type: o.bot,
            vendor: "Google"
          })
        }, {
          test: [/linespider/i],
          describe: () => ({
            type: o.bot,
            vendor: "Line"
          })
        }, {
          test: [/amazonbot/i],
          describe: () => ({
            type: o.bot,
            vendor: "Amazon"
          })
        }, {
          test: [/gptbot/i],
          describe: () => ({
            type: o.bot,
            vendor: "OpenAI"
          })
        }, {
          test: [/chatgpt-user/i],
          describe: () => ({
            type: o.bot,
            vendor: "OpenAI"
          })
        }, {
          test: [/oai-searchbot/i],
          describe: () => ({
            type: o.bot,
            vendor: "OpenAI"
          })
        }, {
          test: [/baiduspider/i],
          describe: () => ({
            type: o.bot,
            vendor: "Baidu"
          })
        }, {
          test: [/bingbot/i],
          describe: () => ({
            type: o.bot,
            vendor: "Bing"
          })
        }, {
          test: [/duckduckbot/i],
          describe: () => ({
            type: o.bot,
            vendor: "DuckDuckGo"
          })
        }, {
          test: [/claudebot/i, /claude-web/i, /claude-user/i, /claude-searchbot/i],
          describe: () => ({
            type: o.bot,
            vendor: "Anthropic"
          })
        }, {
          test: [/omgilibot/i, /webzio-extended/i],
          describe: () => ({
            type: o.bot,
            vendor: "Webz.io"
          })
        }, {
          test: [/diffbot/i],
          describe: () => ({
            type: o.bot,
            vendor: "Diffbot"
          })
        }, {
          test: [/perplexitybot/i],
          describe: () => ({
            type: o.bot,
            vendor: "Perplexity AI"
          })
        }, {
          test: [/perplexity-user/i],
          describe: () => ({
            type: o.bot,
            vendor: "Perplexity AI"
          })
        }, {
          test: [/youbot/i],
          describe: () => ({
            type: o.bot,
            vendor: "You.com"
          })
        }, {
          test: [/ia_archiver/i],
          describe: () => ({
            type: o.bot,
            vendor: "Internet Archive"
          })
        }, {
          test: [/meta-webindexer/i],
          describe: () => ({
            type: o.bot,
            vendor: "Meta"
          })
        }, {
          test: [/meta-externalads/i],
          describe: () => ({
            type: o.bot,
            vendor: "Meta"
          })
        }, {
          test: [/meta-externalagent/i],
          describe: () => ({
            type: o.bot,
            vendor: "Meta"
          })
        }, {
          test: [/meta-externalfetcher/i],
          describe: () => ({
            type: o.bot,
            vendor: "Meta"
          })
        }, {
          test: [/facebookexternalhit/i, /facebookcatalog/i],
          describe: () => ({
            type: o.bot,
            vendor: "Meta"
          })
        }, {
          test: [/slackbot/i, /slack-imgProxy/i],
          describe: () => ({
            type: o.bot,
            vendor: "Slack"
          })
        }, {
          test: [/yahoo/i],
          describe: () => ({
            type: o.bot,
            vendor: "Yahoo"
          })
        }, {
          test: [/yandexbot/i, /yandexmobilebot/i],
          describe: () => ({
            type: o.bot,
            vendor: "Yandex"
          })
        }, {
          test: [/pingdom/i],
          describe: () => ({
            type: o.bot,
            vendor: "Pingdom"
          })
        }, {
          test: [/huawei/i],
          describe(e) {
            const t = c.getFirstMatch(/(can-l01)/i, e) && "Nova",
              r = {
                type: o.mobile,
                vendor: "Huawei"
              };
            return t && (r.model = t), r;
          }
        }, {
          test: [/nexus\s*(?:7|8|9|10).*/i],
          describe: () => ({
            type: o.tablet,
            vendor: "Nexus"
          })
        }, {
          test: [/ipad/i],
          describe: () => ({
            type: o.tablet,
            vendor: "Apple",
            model: "iPad"
          })
        }, {
          test: [/Macintosh(.*?) FxiOS(.*?)\//],
          describe: () => ({
            type: o.tablet,
            vendor: "Apple",
            model: "iPad"
          })
        }, {
          test: [/kftt build/i],
          describe: () => ({
            type: o.tablet,
            vendor: "Amazon",
            model: "Kindle Fire HD 7"
          })
        }, {
          test: [/silk/i],
          describe: () => ({
            type: o.tablet,
            vendor: "Amazon"
          })
        }, {
          test: [/tablet(?! pc)/i],
          describe: () => ({
            type: o.tablet
          })
        }, {
          test(e) {
            const t = e.test(/ipod|iphone/i),
              r = e.test(/like (ipod|iphone)/i);
            return t && !r;
          },
          describe(e) {
            const t = c.getFirstMatch(/(ipod|iphone)/i, e);
            return {
              type: o.mobile,
              vendor: "Apple",
              model: t
            };
          }
        }, {
          test: [/nexus\s*[0-6].*/i, /galaxy nexus/i],
          describe: () => ({
            type: o.mobile,
            vendor: "Nexus"
          })
        }, {
          test: [/Nokia/i],
          describe(e) {
            const t = c.getFirstMatch(/Nokia\s+([0-9]+(\.[0-9]+)?)/i, e),
              r = {
                type: o.mobile,
                vendor: "Nokia"
              };
            return t && (r.model = t), r;
          }
        }, {
          test: [/[^-]mobi/i],
          describe: () => ({
            type: o.mobile
          })
        }, {
          test: e => "blackberry" === e.getBrowserName(!0),
          describe: () => ({
            type: o.mobile,
            vendor: "BlackBerry"
          })
        }, {
          test: e => "bada" === e.getBrowserName(!0),
          describe: () => ({
            type: o.mobile
          })
        }, {
          test: e => "windows phone" === e.getBrowserName(),
          describe: () => ({
            type: o.mobile,
            vendor: "Microsoft"
          })
        }, {
          test(e) {
            const t = Number(String(e.getOSVersion()).split(".")[0]);
            return "android" === e.getOSName(!0) && t >= 3;
          },
          describe: () => ({
            type: o.tablet
          })
        }, {
          test: e => "android" === e.getOSName(!0),
          describe: () => ({
            type: o.mobile
          })
        }, {
          test: [/smart-?tv|smarttv/i],
          describe: () => ({
            type: o.tv
          })
        }, {
          test: [/netcast/i],
          describe: () => ({
            type: o.tv
          })
        }, {
          test: e => "macos" === e.getOSName(!0),
          describe: () => ({
            type: o.desktop,
            vendor: "Apple"
          })
        }, {
          test: e => "windows" === e.getOSName(!0),
          describe: () => ({
            type: o.desktop
          })
        }, {
          test: e => "linux" === e.getOSName(!0),
          describe: () => ({
            type: o.desktop
          })
        }, {
          test: e => "playstation 4" === e.getOSName(!0),
          describe: () => ({
            type: o.tv
          })
        }, {
          test: e => "roku" === e.getOSName(!0),
          describe: () => ({
            type: o.tv
          })
        }],
        h = [{
          test: e => "microsoft edge" === e.getBrowserName(!0),
          describe(e) {
            if (/\sedg\//i.test(e)) return {
              name: a.Blink
            };
            const t = c.getFirstMatch(/edge\/(\d+(\.?_?\d+)+)/i, e);
            return {
              name: a.EdgeHTML,
              version: t
            };
          }
        }, {
          test: [/trident/i],
          describe(e) {
            const t = {
                name: a.Trident
              },
              r = c.getFirstMatch(/trident\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: e => e.test(/presto/i),
          describe(e) {
            const t = {
                name: a.Presto
              },
              r = c.getFirstMatch(/presto\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test(e) {
            const t = e.test(/gecko/i),
              r = e.test(/like gecko/i);
            return t && !r;
          },
          describe(e) {
            const t = {
                name: a.Gecko
              },
              r = c.getFirstMatch(/gecko\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }, {
          test: [/(apple)?webkit\/537\.36/i],
          describe: () => ({
            name: a.Blink
          })
        }, {
          test: [/(apple)?webkit/i],
          describe(e) {
            const t = {
                name: a.WebKit
              },
              r = c.getFirstMatch(/webkit\/(\d+(\.?_?\d+)+)/i, e);
            return r && (t.version = r), t;
          }
        }];