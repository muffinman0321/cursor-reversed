function Ga(e) {
        return new Fa.oQ({
          severity: za(e.severity),
          range: new rt.Q6({
            start: new rt.yX({
              line: e.range.start.line + 1,
              column: e.range.start.character + 1
            }),
            end: new rt.yX({
              line: e.range.end.line + 1,
              column: e.range.end.character + 1
            })
          }),
          message: e.message,
          source: "ts",
          code: e.code ?? ""
        });
      }
      function za(e) {
        switch (e) {
          case 1:
            return Fa.h_.ERROR;
          case 2:
            return Fa.h_.WARNING;
          case 3:
            return Fa.h_.INFORMATION;
          case 4:
            return Fa.h_.HINT;
          default:
            return Fa.h_.UNSPECIFIED;
        }
      }
      var Ha = r(81001),
        Wa = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        Ka = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      class Va {
        constructor(e, t) {
          this.workspacePath = e, this.diagnosticsProvider = t;
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Wa(r, (0, E.VI)(e.withName("LocalDiagnosticsExecutor.execute")), !1);
            let s;
            [e, s] = e.withTimeoutAndCancel(1e4);
            try {
              const r = (0, R.o1)(t.path, this.workspacePath);
              try {
                const e = await (0, n.stat)(r);
                if (!e.isFile() && !e.isDirectory()) return new Fa.Ek({
                  result: {
                    case: "fileNotFound",
                    value: new Fa.Mu({
                      path: t.path
                    })
                  }
                });
              } catch (e) {
                if ("ENOENT" === e.code) return new Fa.Ek({
                  result: {
                    case: "fileNotFound",
                    value: new Fa.Mu({
                      path: t.path
                    })
                  }
                });
                if ("EACCES" === e.code) return new Fa.Ek({
                  result: {
                    case: "permissionDenied",
                    value: new Fa.RP({
                      path: t.path
                    })
                  }
                });
                throw e;
              }
              const s = (0, R.o1)(r, this.workspacePath),
                o = new Ha.q(s);
              await this.diagnosticsProvider.open(e, o);
              const i = (await this.diagnosticsProvider.getDiagnostics(e, o)).map(e => this.convertDiagnostic(e));
              return new Fa.Ek({
                result: {
                  case: "success",
                  value: new Fa.a1({
                    path: t.path,
                    diagnostics: i,
                    totalDiagnostics: i.length
                  })
                }
              });
            } catch (r) {
              return e.canceled ? new Fa.Ek({
                result: {
                  case: "error",
                  value: new Fa.Ho({
                    path: t.path,
                    error: "Request timed out after 10 seconds"
                  })
                }
              }) : new Fa.Ek({
                result: {
                  case: "error",
                  value: new Fa.Ho({
                    path: t.path,
                    error: r instanceof Error ? r.message : String(r)
                  })
                }
              });
            } finally {
              s();
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Ka(r);
          }
        }
        convertDiagnostic(e) {
          const t = e.message,
            r = "string" == typeof t ? t : t && "object" == typeof t && "value" in t && "string" == typeof t.value ? t.value : "";
          return new Fa.oQ({
            severity: this.convertSeverity(e.severity),
            range: e.range ? new rt.Q6({
              start: new rt.yX({
                line: e.range.start.line,
                column: e.range.start.character
              }),
              end: new rt.yX({
                line: e.range.end.line,
                column: e.range.end.character
              })
            }) : void 0,
            message: r,
            source: e.source,
            code: e.code ? String(e.code) : void 0
          });
        }
        convertSeverity(e) {
          switch (e) {
            case 1:
              return Fa.h_.ERROR;
            case 2:
              return Fa.h_.WARNING;
            case 3:
              return Fa.h_.INFORMATION;
            case 4:
              return Fa.h_.HINT;
            default:
              return Fa.h_.UNSPECIFIED;
          }
        }
      }
      var Ya = r(66058);
      async function Za(e) {
        const {
            repoRoot: t,
            filePaths: r,
            getContent: n
          } = e,
          s = new Map();
        if (0 === r.length) return s;
        const o = await async function (e, t) {
          const r = new Map();
          if (0 === t.length) return r;
          try {
            const n = await new Promise((r, n) => {
              const s = (0, Bn.spawn)("git", ["check-attr", "linguist-generated", "--stdin"], {
                cwd: e
              });
              let o = "";
              s.stdout.on("data", e => {
                o += e.toString();
              }), s.stdin.write(`${t.join("\n")}\n`), s.stdin.end(), s.on("close", e => {
                r(o);
              }), s.on("error", e => {
                n(e);
              });
            });
            for (const e of n.trim().split("\n")) {
              const t = e.match(/^(.+): linguist-generated: (.+)$/);
              if (t) {
                const e = t[1],
                  n = t[2];
                "true" === n || "set" === n ? r.set(e, !0) : "false" !== n && "unset" !== n || r.set(e, !1);
              }
            }
          } catch {}
          return r;
        }(t, r);
        return await Promise.all(r.map(async e => {
          const t = o.get(e);
          if (!0 !== t) {
            if (!1 !== t) {
              if (Qa(e)) s.set(e, {
                isGenerated: !0,
                source: "path-heuristic"
              });else {
                if (n) {
                  const t = await n(e);
                  if (void 0 !== t && Xa(e, t)) return void s.set(e, {
                    isGenerated: !0,
                    source: "content-heuristic"
                  });
                }
                s.set(e, {
                  isGenerated: !1,
                  source: "none"
                });
              }
            } else s.set(e, {
              isGenerated: !1,
              source: "gitattributes"
            });
          } else s.set(e, {
            isGenerated: !0,
            source: "gitattributes"
          });
        })), s;
      }
      function Qa(e) {
        return new ec(e).isGeneratedByPath();
      }
      function Xa(e, t) {
        return new ec(e, () => t).isGeneratedByContent();
      }
      class ec {
        constructor(e, t) {
          this.name = e, this.extname = s.extname(e).toLowerCase(), this.getContent = t;
        }
        get lines() {
          if (void 0 === this.cachedLines) {
            const e = this.getContent?.();
            this.cachedLines = e ? e.split("\n") : [];
          }
          return this.cachedLines;
        }
        get data() {
          return this.getContent?.();
        }
        isGeneratedByPath() {
          return this.xcodeFile() || this.intellijFile() || this.cocoapods() || this.carthageBuild() || this.generatedGraphqlRelay() || this.generatedNetDesignerFile() || this.generatedNetSpecflowFeatureFile() || this.composerLock() || this.cargoLock() || this.cargoOrig() || this.denoLock() || this.flakeLock() || this.bazelLock() || this.nodeModules() || this.goVendor() || this.goLock() || this.packageResolved() || this.poetryLock() || this.pdmLock() || this.uvLock() || this.pixiLock() || this.esyLock() || this.npmShrinkwrapOrPackageLock() || this.pnpmLock() || this.bunLock() || this.terraformLock() || this.generatedYarnPlugnplay() || this.godeps() || this.generatedByZephir() || this.htmlcov() || this.gradleWrapper() || this.mavenWrapper() || this.pipenvLock() || this.generatedPascalTlb() || this.generatedSqlxQuery() || this.sourceMapByName();
        }
        isGeneratedByContent() {
          return !!this.getContent && (this.minifiedFiles() || this.hasSourceMap() || this.sourceMap() || this.compiledCoffeescript() || this.generatedParser() || this.generatedNetDocfile() || this.generatedPostscript() || this.compiledCythonFile() || this.generatedGo() || this.generatedProtocolBufferFromGo() || this.generatedProtocolBuffer() || this.generatedJavascriptProtocolBuffer() || this.generatedTypescriptProtocolBuffer() || this.generatedApacheThrift() || this.generatedJniHeader() || this.vcrCassette() || this.generatedAntlr() || this.generatedModule() || this.generatedUnity3dMeta() || this.generatedRacc() || this.generatedJflex() || this.generatedGrammarkit() || this.generatedRoxygen2() || this.generatedHtml() || this.generatedJison() || this.generatedGrpcCpp() || this.generatedDart() || this.generatedPerlPpportHeader() || this.generatedGamemakerstudio() || this.generatedGimp() || this.generatedVisualstudio6() || this.generatedHaxe() || this.generatedJooq() || this.generatedSorbetRbi() || this.generatedMysqlViewDefinitionFormat());
        }
        xcodeFile() {
          return [".nib", ".xcworkspacedata", ".xcuserstate"].includes(this.extname);
        }
        intellijFile() {
          return /(?:^|\/)\.idea\//.test(this.name);
        }
        cocoapods() {
          return /(^Pods|\/Pods)\//.test(this.name);
        }
        carthageBuild() {
          return /(^|\/)Carthage\/Build\//.test(this.name);
        }
        generatedGraphqlRelay() {
          return /__generated__\//.test(this.name);
        }
        generatedNetDesignerFile() {
          return /\.designer\.(cs|vb)$/i.test(this.name);
        }
        generatedNetSpecflowFeatureFile() {
          return /\.feature\.cs$/i.test(this.name);
        }
        composerLock() {
          return /composer\.lock/.test(this.name);
        }
        cargoLock() {
          return /Cargo\.lock/.test(this.name);
        }
        cargoOrig() {
          return /Cargo\.toml\.orig/.test(this.name);
        }
        denoLock() {
          return /deno\.lock/.test(this.name);
        }
        flakeLock() {
          return /(^|\/)flake\.lock$/.test(this.name);
        }
        bazelLock() {
          return /(^|\/)MODULE\.bazel\.lock$/.test(this.name);
        }
        nodeModules() {
          return /node_modules\//.test(this.name);
        }
        goVendor() {
          return /vendor\/((?!-)[-0-9A-Za-z]+(?<!-)\.)+(com|edu|gov|in|me|net|org|fm|io)/.test(this.name);
        }
        goLock() {
          return /(Gopkg|glide)\.lock/.test(this.name);
        }
        packageResolved() {
          return /Package\.resolved/.test(this.name);
        }
        poetryLock() {
          return /poetry\.lock/.test(this.name);
        }
        pdmLock() {
          return /pdm\.lock/.test(this.name);
        }
        uvLock() {
          return /uv\.lock/.test(this.name);
        }
        pixiLock() {
          return /pixi\.lock/.test(this.name);
        }
        esyLock() {
          return /(^|\/)(\w+\.)?esy\.lock$/.test(this.name);
        }
        npmShrinkwrapOrPackageLock() {
          return /npm-shrinkwrap\.json/.test(this.name) || /package-lock\.json/.test(this.name);
        }
        pnpmLock() {
          return /pnpm-lock\.yaml/.test(this.name);
        }
        bunLock() {
          return /(?:^|\/)bun\.lockb?$/.test(this.name);
        }
        terraformLock() {
          return /(?:^|\/)\.terraform\.lock\.hcl$/.test(this.name);
        }
        generatedYarnPlugnplay() {
          return /(^|\/)\.pnp\..*$/.test(this.name);
        }
        godeps() {
          return /Godeps\//.test(this.name);
        }
        generatedByZephir() {
          return /\.zep\.(c|h|php)$/.test(this.name);
        }
        htmlcov() {
          return /(?:^|\/)htmlcov\//.test(this.name);
        }
        gradleWrapper() {
          return /(?:^|\/)gradlew(?:\.bat)?$/i.test(this.name);
        }
        mavenWrapper() {
          return /(?:^|\/)mvnw(?:\.cmd)?$/i.test(this.name);
        }
        pipenvLock() {
          return /Pipfile\.lock/.test(this.name);
        }
        generatedPascalTlb() {
          return /_tlb\.pas$/i.test(this.name);
        }
        generatedSqlxQuery() {
          return /(?:^|\/)\.sqlx\/query-[a-f\d]{64}\.json$/.test(this.name);
        }
        sourceMapByName() {
          return /\.(css|js)\.map$/i.test(this.name);
        }
        maybeMinified() {
          return [".js", ".css"].includes(this.extname);
        }
        minifiedFiles() {
          if (!this.maybeMinified() || 0 === this.lines.length) return !1;
          return this.lines.reduce((e, t) => e + t.length, 0) / this.lines.length > 110;
        }
        hasSourceMap() {
          if (!this.maybeMinified()) return !1;
          return this.lines.slice(-2).some(e => /^\/[*/][#@] source(?:Mapping)?URL|sourceURL=/.test(e));
        }
        sourceMap() {
          if (".map" !== this.extname) return !1;
          if (/\.(css|js)\.map$/i.test(this.name)) return !0;
          const e = this.lines[0] || "";
          return /^{"version":\d+,/.test(e) || /^\/\*\* Begin line maps\. \*\*\/{/.test(e);
        }
        compiledCoffeescript() {
          if (".js" !== this.extname) return !1;
          const e = this.lines[0] || "";
          if (/^\/\/ Generated by /.test(e)) return !0;
          if ("(function() {" === e && "}).call(this);" === (this.lines[this.lines.length - 2] || "") && "" === (this.lines[this.lines.length - 1] || "")) {
            let e = 0;
            for (const t of this.lines) if (/var /.test(t)) {
              const r = t.match(/_fn|_i|_len|_ref|_results/g);
              e += 1 * (r?.length || 0);
              const n = t.match(/__bind|__extends|__hasProp|__indexOf|__slice/g);
              e += 3 * (n?.length || 0);
            }
            return e >= 3;
          }
          return !1;
        }
        generatedNetDocfile() {
          return ".xml" === this.extname && !(this.lines.length <= 3) && (this.lines[1] || "").includes("<doc>") && (this.lines[2] || "").includes("<assembly>") && (this.lines[this.lines.length - 2] || "").includes("</doc>");
        }
        generatedParser() {
          if (".js" !== this.extname) return !1;
          const e = this.lines.slice(0, 5).join("");
          return /^(?:[^/]|\/[^*])*\/\*(?:[^*]|\*[^/])*Generated by PEG\.js/.test(e);
        }
        generatedPostscript() {
          if (![".ps", ".eps", ".pfa"].includes(this.extname)) return !1;
          const e = this.data;
          if (!e) return !1;
          if (/^\s*(?:currentfile eexec\s+|\/sfnts\s+\[\s<)/.test(e)) return !0;
          const t = this.lines.slice(0, 10).find(e => /^%%Creator: /.test(e));
          return !!t && (!(!/[0-9]|draw|mpage|ImageMagick|inkscape|MATLAB/.test(t) && !/PCBNEW|pnmtops|\(Unknown\)|Serif Affinity|Filterimage -tops/.test(t)) || !!t.includes("EAGLE") && this.lines.slice(0, 5).some(e => /^%%Title: EAGLE Drawing /.test(e)));
        }
        generatedGo() {
          return ".go" === this.extname && !(this.lines.length <= 1) && this.lines.slice(0, 40).some(e => /^\/\/ Code generated .*/.test(e));
        }
        generatedProtocolBufferFromGo() {
          return ".proto" === this.extname && !(this.lines.length <= 1) && this.lines.slice(0, 20).some(e => e.includes("This file was autogenerated by go-to-protobuf"));
        }
        generatedProtocolBuffer() {
          return !![".py", ".java", ".h", ".cc", ".cpp", ".m", ".rb", ".php"].includes(this.extname) && !(this.lines.length <= 1) && this.lines.slice(0, 3).some(e => e.includes("Generated by the protocol buffer compiler.  DO NOT EDIT!"));
        }
        generatedJavascriptProtocolBuffer() {
          return ".js" === this.extname && !(this.lines.length <= 6) && (this.lines[5] || "").includes("GENERATED CODE -- DO NOT EDIT!");
        }
        generatedTypescriptProtocolBuffer() {
          return ".ts" === this.extname && !(this.lines.length <= 4) && (this.lines[0] || "").includes("Code generated by protoc-gen-ts_proto. DO NOT EDIT.");
        }
        generatedApacheThrift() {
          return !![".rb", ".py", ".go", ".js", ".m", ".java", ".h", ".cc", ".cpp", ".php"].includes(this.extname) && this.lines.slice(0, 6).some(e => e.includes("Autogenerated by Thrift Compiler"));
        }
        generatedJniHeader() {
          return ".h" === this.extname && !(this.lines.length <= 2) && (this.lines[0] || "").includes("/* DO NOT EDIT THIS FILE - it is machine generated */") && (this.lines[1] || "").includes("#include <jni.h>");
        }
        vcrCassette() {
          return ".yml" === this.extname && !(this.lines.length <= 2) && (this.lines[this.lines.length - 2] || "").includes("recorded_with: VCR");
        }
        generatedAntlr() {
          return ".g" === this.extname && !(this.lines.length <= 2) && (this.lines[1] || "").includes("generated by Xtest");
        }
        compiledCythonFile() {
          return !![".c", ".cpp"].includes(this.extname) && !(this.lines.length <= 1) && (this.lines[0] || "").includes("Generated by Cython");
        }
        generatedModule() {
          if (".mod" !== this.extname) return !1;
          if (this.lines.length <= 1) return !1;
          const e = this.lines[0] || "";
          return e.includes("PCBNEW-LibModule-V") || e.includes("GFORTRAN module version '");
        }
        generatedUnity3dMeta() {
          return ".meta" === this.extname && !(this.lines.length <= 1) && (this.lines[0] || "").includes("fileFormatVersion: ");
        }
        generatedRacc() {
          return ".rb" === this.extname && !(this.lines.length <= 2) && (this.lines[2] || "").startsWith("# This file is automatically generated by Racc");
        }
        generatedJflex() {
          return ".java" === this.extname && !(this.lines.length <= 1) && (this.lines[0] || "").startsWith("/* The following code was generated by JFlex ");
        }
        generatedGrammarkit() {
          return ".java" === this.extname && !(this.lines.length <= 1) && (this.lines[0] || "").startsWith("// This is a generated file. Not intended for manual editing.");
        }
        generatedRoxygen2() {
          return ".rd" === this.extname && !(this.lines.length <= 1) && (this.lines[0] || "").includes("% Generated by roxygen2: do not edit by hand");
        }
        generatedHtml() {
          if (![".html", ".htm", ".xhtml"].includes(this.extname)) return !1;
          if (this.lines.length <= 1) return !1;
          if (this.lines.slice(0, 2).some(e => /<!-- Generated by pkgdown: do not edit by hand -->/.test(e))) return !0;
          if (this.lines.length > 2 && (this.lines[2] || "").startsWith("\x3c!-- This is an automatically generated file.")) return !0;
          if (this.lines.slice(0, 31).some(e => /<!--\s+Generated by Doxygen\s+[.0-9]+\s*-->/i.test(e))) return !0;
          const e = this.lines.slice(0, 31).join(" ").match(/<meta(\s+[^>]+)>/gi);
          if (!e) return !1;
          for (const t of e) {
            const e = this.extractHtmlMeta(t);
            if ("generator" === e.name?.toLowerCase() && (e.content || e.value)) {
              const t = e.content || e.value || "";
              if (/^(org\s+mode|j?latex2html|groff|makeinfo|texi2html|ronn)\b/i.test(t)) return !0;
            }
          }
          return !1;
        }
        extractHtmlMeta(e) {
          const t = {},
            r = e.matchAll(/(?<=^|\s)(name|content|value)\s*=\s*("[^"]+"|'[^']+'|[^\s"']+)/gi);
          for (const e of r) {
            const r = e[1].toLowerCase();
            let n = e[2];
            (n.startsWith('"') && n.endsWith('"') || n.startsWith("'") && n.endsWith("'")) && (n = n.slice(1, -1)), t[r] = n;
          }
          return t;
        }
        generatedJison() {
          if (".js" !== this.extname) return !1;
          if (this.lines.length <= 1) return !1;
          const e = this.lines[0] || "";
          return e.startsWith("/* parser generated by jison ") || e.startsWith("/* generated by jison-lex ");
        }
        generatedGrpcCpp() {
          return !![".cpp", ".hpp", ".h", ".cc"].includes(this.extname) && !(this.lines.length <= 1) && (this.lines[0] || "").startsWith("// Generated by the gRPC");
        }
        generatedDart() {
          return ".dart" === this.extname && !(this.lines.length <= 1) && this.lines.slice(0, 3).some(e => /generated code\W{2,3}do not modify/i.test(e));
        }
        generatedPerlPpportHeader() {
          return !!/ppport\.h$/.test(this.name) && !(this.lines.length <= 10) && (this.lines[8] || "").includes("Automatically created by Devel::PPPort");
        }
        generatedGamemakerstudio() {
          if (![".yy", ".yyp"].includes(this.extname)) return !1;
          if (this.lines.length <= 3) return !1;
          const e = this.lines.slice(0, 3).join("");
          return /^\s*[{[]/.test(e) || /^\d\.\d\.\d.+\|\{/.test(this.lines[0] || "");
        }
        generatedGimp() {
          if (![".c", ".h"].includes(this.extname)) return !1;
          if (0 === this.lines.length) return !1;
          const e = this.lines[0] || "";
          return /^\/\* GIMP [a-zA-Z0-9- ]+ C-Source image dump \(.+?\.c\) \*\//.test(e) || /^\/\* {2}GIMP header image file format \([a-zA-Z0-9- ]+\): .+?\.h {2}\*\//.test(e);
        }
        generatedVisualstudio6() {
          return ".dsp" === this.extname && this.lines.slice(0, 3).some(e => e.includes("# Microsoft Developer Studio Generated Build File"));
        }
        generatedHaxe() {
          return !![".js", ".py", ".lua", ".cpp", ".h", ".java", ".cs", ".php"].includes(this.extname) && this.lines.slice(0, 3).some(e => e.includes("Generated by Haxe"));
        }
        generatedJooq() {
          return ".java" === this.extname && this.lines.slice(0, 2).some(e => e.includes("This file is generated by jOOQ."));
        }
        generatedSorbetRbi() {
          return ".rbi" === this.extname && !(this.lines.length < 5) && /^# typed:/.test(this.lines[0] || "") && (this.lines[2] || "").includes("DO NOT EDIT MANUALLY") && /^# Please (run|instead update this file by running) `bin\/tapioca/.test(this.lines[4] || "");
        }
        generatedMysqlViewDefinitionFormat() {
          return ".frm" === this.extname && (this.lines[0] || "").includes("TYPE=VIEW");
        }
      }
      var tc = r(67918);
      const rc = e => {
          if (!e) return [];
          if ("string" != typeof e || e.match(/^\s+$/)) return [];
          const t = e.split("\n");
          if (0 === t.length) return [];
          const r = [];
          let n = null,
            s = null,
            o = 0,
            i = 0,
            a = null;
          const c = e => {
              const [t, s] = oc(e) ?? [];
              n = {
                chunks: [],
                deletions: 0,
                additions: 0,
                from: t,
                to: s
              }, r.push(n);
            },
            l = () => {
              n && !n.chunks.length || c();
            },
            u = e => +(e || 1),
            d = e => {
              if (!s) return;
              const [t] = s.changes.slice(-1);
              s.changes.push({
                type: t.type,
                [t.type]: !0,
                ln1: t.ln1,
                ln2: t.ln2,
                ln: t.ln,
                content: e
              });
            },
            p = [[/^diff\s/, c], [/^new file mode (\d+)$/, (e, t) => {
              l(), n.new = !0, n.newMode = t[1], n.from = "/dev/null";
            }], [/^deleted file mode (\d+)$/, (e, t) => {
              l(), n.deleted = !0, n.oldMode = t[1], n.to = "/dev/null";
            }], [/^old mode (\d+)$/, (e, t) => {
              l(), n.oldMode = t[1];
            }], [/^new mode (\d+)$/, (e, t) => {
              l(), n.newMode = t[1];
            }], [/^index\s[\da-zA-Z]+\.\.[\da-zA-Z]+(\s(\d+))?$/, (e, t) => {
              l(), n.index = e.split(" ").slice(1), t[1] && (n.oldMode = n.newMode = t[1].trim());
            }], [/^---\s/, e => {
              l(), n.from = ac(e);
            }], [/^\+\+\+\s/, e => {
              l(), n.to = ac(e);
            }], [/^@@\s+-(\d+),?(\d+)?\s+\+(\d+),?(\d+)?\s@@/, (e, t) => {
              n || c(e);
              const [r, l, d, p] = t.slice(1);
              o = +r, i = +d, s = {
                content: e,
                changes: [],
                oldStart: +r,
                oldLines: u(l),
                newStart: +d,
                newLines: u(p)
              }, a = {
                oldLines: u(l),
                newLines: u(p)
              }, n.chunks.push(s);
            }], [/^\\ No newline at end of file$/, d]],
            m = [[/^\\ No newline at end of file$/, d], [/^-/, e => {
              s && (s.changes.push({
                type: "del",
                del: !0,
                ln: o++,
                content: e
              }), n.deletions++, a.oldLines--);
            }], [/^\+/, e => {
              s && (s.changes.push({
                type: "add",
                add: !0,
                ln: i++,
                content: e
              }), n.additions++, a.newLines--);
            }], [/^\s+/, e => {
              s?.changes.push({
                type: "normal",
                normal: !0,
                ln1: o++,
                ln2: i++,
                content: e
              }), a.oldLines--, a.newLines--;
            }]],
            h = e => {
              a ? (e => {
                for (const [t, r] of m) {
                  const n = e.match(t);
                  if (n) {
                    r(e, n);
                    break;
                  }
                }
                0 === a.oldLines && 0 === a.newLines && (a = null);
              })(e) : (e => {
                for (const [t, r] of p) {
                  const n = e.match(t);
                  if (n) {
                    r(e, n);
                    break;
                  }
                }
              })(e);
            };
          for (const e of t) h(e);
          return r;
        },
        nc = /(a|i|w|c|o|1|2)\/.*(?=["']? ["']?(b|i|w|c|o|1|2)\/)|(b|i|w|c|o|1|2)\/.*$/g,
        sc = /^(a|b|i|w|c|o|1|2)\//,
        oc = e => {
          const t = e?.match(nc);
          return t?.map(e => e.replace(sc, "").replace(/("|')$/, ""));
        },
        ic = /^\\?['"]|\\?['"]$/g,
        ac = e => {
          let t = cc(e, "-+").trim();
          return t = uc(t), t.replace(ic, "").replace(sc, "");
        },
        cc = (e, t) => {
          if (e = pc(e), !t && String.prototype.trimLeft) return e.trimLeft();
          const r = dc(t);
          return e.replace(new RegExp(`^${r}+`), "");
        },
        lc = /\t.*|\d{4}-\d\d-\d\d\s\d\d:\d\d:\d\d(.\d+)?\s(\+|-)\d\d\d\d/,
        uc = e => {
          const t = lc.exec(e);
          return t && (e = e.substring(0, t.index).trim()), e;
        },
        dc = e => null == e ? "\\s" : e instanceof RegExp ? e.source : `[${pc(e).replace(/([.*+?^=!:${}()|[\]/\\])/g, "\\$1")}]`,
        pc = e => `${e ?? ""}`,
        mc = (0, x.h)("local-git-diff");
      async function hc(e, t, r = {}) {
        const n = await new Promise((n, s) => {
          const o = (0, Ya.mv)("git", t, {
            cwd: e
          });
          let i = "",
            a = "";
          o.stdout.on("data", e => {
            i += e.toString();
          }), o.stderr.on("data", e => {
            a += e.toString();
          }), o.on("close", e => {
            0 === e || !0 === r.ignoreErrors ? n(i) : s(new Error(`Git command failed with code ${e}: ${a}`));
          }), o.on("error", e => {
            !0 === r.ignoreErrors ? n(i) : s(e);
          });
        });
        return !0 === r.shouldNotTrimOutput ? n : n.trim();
      }
      function fc(e) {
        const t = rc(e);
        return new tc.o$({
          diffs: t.map(e => function (e) {
            const t = new tc.QP({
              from: e.from,
              to: e.to,
              chunks: e.chunks.map(e => new tc.Ei({
                content: e.content,
                lines: e.changes.map(e => e.content),
                oldStart: e.oldStart,
                oldLines: e.oldLines,
                newStart: e.newStart,
                newLines: e.newLines
              }))
            });
            return t.added = e.additions, t.removed = e.deletions, t;
          }(e)),
          diffType: tc.Wf.UNSPECIFIED
        });
      }
      const gc = ["main", "master", "develop"];