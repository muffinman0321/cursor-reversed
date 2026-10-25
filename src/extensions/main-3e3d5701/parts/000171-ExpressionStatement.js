(0, pe.h)("@anysphere/agent-kv"), (0, te.v5)("agent_kv.cached.get_blob.duration_ms", {
        description: "Duration of CachedBlobStore getBlob operations in milliseconds"
      }), (0, te.v5)("agent_kv.cached.set_blob.duration_ms", {
        description: "Duration of CachedBlobStore setBlob operations in milliseconds"
      }), (0, te.v5)("agent_kv.cached.flush.duration_ms", {
        description: "Duration of CachedBlobStore flush operations in milliseconds"
      }), (0, te.v5)("agent_kv.cached.cache_bytes", {
        description: "Resident bytes held in the CachedBlobStore in-memory cache, sampled on flush"
      }), (0, te.Pu)("agent_kv.cached.get_blob.results", {
        description: "Number of CachedBlobStore getBlob operations by cache result type",
        labelNames: ["cache_type"]
      }), (0, te.Pu)("agent_kv.nearby.decrypt_errors", {
        description: "Number of nearby blob reads that found ciphertext but failed to decrypt it (wrong encryption key)"
      });
      const Ee = (0, te.Pu)("agent_kv.nearby.decrypt_fallback_success", {
          description: "Number of nearby blob reads where the primary encryption key failed but the fallback key decrypted the blob"
        }),
        Ie = (0, te.v5)("agent_kv.encrypted.get_blob.duration_ms", {
          description: "Duration of EncryptedBlobStore getBlob operations in milliseconds"
        }),
        Te = (0, te.v5)("agent_kv.encrypted.set_blob.duration_ms", {
          description: "Duration of EncryptedBlobStore setBlob operations in milliseconds"
        });
      class Ce extends Error {
        constructor(e) {
          super("Failed to decrypt nearby blob (encryption key mismatch)", {
            cause: e
          }), this.name = "NearbyBlobDecryptError";
        }
      }
      class Pe {
        constructor(e, t, r = null) {
          this.blobStore = e, this.encryptionKeyStr = t, this.fallbackDecryptKeyStr = r;
        }
        static async deriveKey(e) {
          const t = new TextEncoder().encode(e),
            r = await crypto.subtle.digest("SHA-256", t);
          return crypto.subtle.importKey("raw", r, {
            name: Pe.ALGORITHM,
            length: 256
          }, !0, ["encrypt", "decrypt"]);
        }
        async getEncryptionKey() {
          return void 0 === this.encryptionKey && (this.encryptionKey = await Pe.deriveKey(this.encryptionKeyStr)), this.encryptionKey;
        }
        async getFallbackDecryptKey() {
          return null === this.fallbackDecryptKeyStr ? null : (void 0 === this.fallbackDecryptKey && (this.fallbackDecryptKey = await Pe.deriveKey(this.fallbackDecryptKeyStr)), this.fallbackDecryptKey);
        }
        async getBlob(e, t) {
          const r = performance.now();
          try {
            const r = await this.blobStore.getBlob(e, t);
            if (void 0 === r) return;
            const n = r.slice(0, Pe.IV_LENGTH),
              s = r.slice(Pe.IV_LENGTH);
            let o;
            try {
              o = await crypto.subtle.decrypt({
                name: Pe.ALGORITHM,
                iv: n
              }, await this.getEncryptionKey(), s);
            } catch (t) {
              const r = await this.getFallbackDecryptKey();
              if (null === r) throw new Ce(t);
              try {
                o = await crypto.subtle.decrypt({
                  name: Pe.ALGORITHM,
                  iv: n
                }, r, s), Ee.increment(e, 1);
              } catch {
                throw new Ce(t);
              }
            }
            return new Uint8Array(o);
          } finally {
            const t = performance.now() - r;
            Ie.histogram(e, t);
          }
        }
        async encryptBlob(e) {
          const t = crypto.getRandomValues(new Uint8Array(Pe.IV_LENGTH)),
            r = await crypto.subtle.encrypt({
              name: Pe.ALGORITHM,
              iv: t
            }, await this.getEncryptionKey(), ue(e)),
            n = new Uint8Array(t.length + r.byteLength);
          return n.set(t, 0), n.set(new Uint8Array(r), t.length), n;
        }
        async setBlob(e, t, r) {
          const n = performance.now();
          try {
            const n = await this.encryptBlob(r);
            await this.blobStore.setBlob(e, t, n);
          } finally {
            const t = performance.now() - n;
            Te.histogram(e, t);
          }
        }
        async setBlobLocallyOnly(e, t, r) {
          const n = performance.now();
          try {
            const n = await this.encryptBlob(r);
            await this.blobStore.setBlobLocallyOnly(e, t, n);
          } finally {
            const t = performance.now() - n;
            Te.histogram(e, t);
          }
        }
        async flush(e) {
          return await this.blobStore.flush(e);
        }
      }
      Pe.ALGORITHM = "AES-GCM", Pe.IV_LENGTH = 12;
      "function" == typeof SuppressedError && SuppressedError;
      (0, pe.h)("ControlledKvManager");
      (0, te.v5)("agent_kv.controlled.get_blob.duration_ms", {
        description: "Duration of ControlledKvManager getBlob operations in milliseconds"
      }), (0, te.v5)("agent_kv.controlled.set_blob.duration_ms", {
        description: "Duration of ControlledKvManager setBlob operations in milliseconds"
      });
      "function" == typeof SuppressedError && SuppressedError;
      (0, pe.h)("@anysphere/agent-kv"), (0, te.v5)("agent_kv.writethrough.get_blob.duration_ms", {
        description: "Duration of WritethroughBlobStore getBlob operations in milliseconds"
      }), (0, te.v5)("agent_kv.writethrough.set_blob.duration_ms", {
        description: "Duration of WritethroughBlobStore setBlob operations in milliseconds"
      }), (0, te.v5)("agent_kv.writethrough.flush.duration_ms", {
        description: "Duration of WritethroughBlobStore flush operations in milliseconds"
      });
      const Ae = Symbol.for("anysphere.blobMetadataCallback");
      function Re(e) {
        if (Ae in e) return e[Ae];
      }
      const Me = (0, pe.h)("@anysphere/agent-kv:reference"),
        Je = (0, te.Pu)("agent_kv.lazy_reference.cache_miss", {
          description: "Number of large or slow LazyReference cache misses that require loading and deserializing a blob",
          labelNames: ["blob_type"]
        }),
        Oe = (0, te.v5)("agent_kv.lazy_reference.deserialize_bytes", {
          description: "Blob byte size loaded on a large or slow LazyReference deserialize cache miss",
          labelNames: ["blob_type"]
        }),
        Be = (0, te.v5)("agent_kv.lazy_reference.deserialize_ms", {
          description: "Time spent deserializing a blob on a large or slow LazyReference cache miss",
          labelNames: ["blob_type"]
        });
      class De {}
      class qe {
        constructor(e, t, r) {
          this.serde = e, this.blobStore = t, this.lastWrittenValue = void 0, this.value = r;
        }
        get(e) {
          return Promise.resolve(this.value);
        }
        set(e) {
          this.value = e;
        }
        async writeToBlobStore(e) {
          const t = this.value;
          if (t instanceof De) return t.writeToBlobStore(e);
          if (t === this.lastWrittenValue?.value) return le(this.blobStore, this.lastWrittenValue.blobId) || (await this.blobStore.setBlob(e, this.lastWrittenValue.blobId, this.lastWrittenValue.blobData)), this.lastWrittenValue.blobId;
          const r = void 0 !== this.serde.serializeAsync ? await this.serde.serializeAsync(t) : this.serde.serialize(t),
            n = await de(r),
            s = Re(this.blobStore),
            o = this.serde.getBlobType?.();
          return s && o && s({
            blobId: n,
            blobType: o
          }), await this.blobStore.setBlob(e, n, r), this.lastWrittenValue = {
            value: t,
            blobId: n,
            blobData: r
          }, n;
        }
      }
      class Ne {
        constructor(e, t, r) {
          this.serde = e, this.blobStore = t, this.blobId = r, this.valuePromise = void 0, this.lastWrittenValue = void 0, this.lastWrittenBlobData = void 0;
        }
        async get(e) {
          if (void 0 === this.valuePromise) {
            const t = function (e) {
                const t = e.getBlobType?.();
                if (void 0 === t) return "unknown";
                switch (t.kind) {
                  case "proto":
                    return t.typeName;
                  case "json":
                    return "json";
                  case "string":
                    return "string";
                  case "image":
                    return `image:${t.mimeType}`;
                  case "file":
                    return t.mimeType ? `file:${t.mimeType}` : "file";
                  default:
                    return t;
                }
              }(this.serde),
              r = function (e, t) {
                return void 0 === e.get(ve) ? e.with(ve, t) : e;
              }(e, "lazy_reference");
            this.valuePromise = this.blobStore.getBlob(r, this.blobId).then(r => {
              if (void 0 === r) throw new be([ae(this.blobId)]);
              const n = performance.now(),
                s = this.serde.deserialize(r);
              this.lastWrittenBlobData = r;
              const o = performance.now() - n;
              return (r.byteLength >= 524288 || o >= 100) && (Je.increment(e, 1, {
                blob_type: t
              }), Oe.histogram(e, r.byteLength, {
                blob_type: t
              }), Be.histogram(e, o, {
                blob_type: t
              }), Me.warn(e, "Large lazy reference deserialize", {
                blobType: t,
                blobBytes: r.byteLength,
                deserializeDurationMs: o
              })), s;
            }), this.valuePromise.then(e => {
              this.lastWrittenValue = e;
            }, () => {});
          }
          return this.valuePromise;
        }
        set(e) {
          this.valuePromise = Promise.resolve(e);
        }
        async writeToBlobStore(e) {
          if (void 0 === this.valuePromise) return this.blobId;
          const t = await this.get(e);
          if (t instanceof De) return t.writeToBlobStore(e);
          if (t === this.lastWrittenValue) return void 0 === this.lastWrittenBlobData || le(this.blobStore, this.blobId) || (await this.blobStore.setBlob(e, this.blobId, this.lastWrittenBlobData)), this.blobId;
          const r = void 0 !== this.serde.serializeAsync ? await this.serde.serializeAsync(t) : this.serde.serialize(t),
            n = await de(r),
            s = Re(this.blobStore),
            o = this.serde.getBlobType?.();
          return s && o && s({
            blobId: n,
            blobType: o
          }), await this.blobStore.setBlob(e, n, r), this.lastWrittenValue = t, this.lastWrittenBlobData = r, this.blobId = n, n;
        }
      }
      "function" == typeof SuppressedError && SuppressedError;
      (0, pe.h)("RetryBlobStore"), (0, te.Pu)("agent_kv.retry.retries", {
        description: "Number of RetryBlobStore retry attempts (one per re-issued operation, not counting the first try)",
        labelNames: ["operation", "outcome"]
      }), (0, te.v5)("agent_kv.retry.get_blob.duration_ms", {
        description: "Duration of RetryBlobStore getBlob operations in milliseconds"
      }), (0, te.v5)("agent_kv.retry.set_blob.duration_ms", {
        description: "Duration of RetryBlobStore setBlob operations in milliseconds"
      }), (0, te.v5)("agent_kv.retry.set_blob_locally_only.duration_ms", {
        description: "Duration of RetryBlobStore setBlobLocallyOnly operations in milliseconds"
      }), (0, te.v5)("agent_kv.retry.flush.duration_ms", {
        description: "Duration of RetryBlobStore flush operations in milliseconds"
      });
      var Fe;
      !function (e) {
        e.Background = "Background", e.BackgroundAndPersistIfCompleted = "BackgroundAndPersistIfCompleted", e.WaitForCompletion = "WaitForCompletion", e.WaitForCompletionIfStarted = "WaitForCompletionIfStarted";
      }(Fe || (Fe = {}));
      const Ue = {
        unusedTokensThresholdToStartBackgroundSummarization: void 0,
        unusedPercentTokensThresholdToStartBackgroundSummarization: void 0,
        unusedTokensThresholdToPersistBackgroundSummarization: void 0,
        unusedPercentTokensThresholdToPersistBackgroundSummarization: void 0
      };
      function Le(e, t) {
        return "number" == typeof e && Number.isSafeInteger(e) && Number.isFinite(t) && e > 0 && e < t;
      }
      function $e(e, t) {
        if (e <= 0) return;
        const r = [];
        return void 0 !== t.unusedTokensThresholdToStartBackgroundSummarization && r.push(e - t.unusedTokensThresholdToStartBackgroundSummarization), void 0 !== t.unusedPercentTokensThresholdToStartBackgroundSummarization && r.push(e * (1 - t.unusedPercentTokensThresholdToStartBackgroundSummarization)), Le(t.usedTokensThresholdToStartBackgroundSummarization, e) && r.push(t.usedTokensThresholdToStartBackgroundSummarization), 0 !== r.length ? Math.min(...r) : void 0;
      }
      function je(e, t, r) {
        const n = $e(t, r);
        return void 0 !== n && e >= n;
      }
      function Ge(e, t, r) {
        const n = t - e;
        return je(e, t, r) && (void 0 !== r.unusedTokensThresholdToPersistBackgroundSummarization && n <= r.unusedTokensThresholdToPersistBackgroundSummarization || void 0 !== r.unusedPercentTokensThresholdToPersistBackgroundSummarization && n / t <= r.unusedPercentTokensThresholdToPersistBackgroundSummarization || Le(r.usedTokensThresholdToPersistBackgroundSummarization, t) && e >= r.usedTokensThresholdToPersistBackgroundSummarization);
      }
      const ze = 0,
        We = 1,
        He = 2,
        Ke = 3,
        Ve = 4;
      var Ye;
      !function (e) {
        e.SAFE = "safe", e.CODE = "code", e.CREDENTIALS = "credentials", e.PATH = "path", e.PROVIDER_INFO = "provider_info", e.UNSPECIFIED = "unspecified";
      }(Ye || (Ye = {}));
      const Qe = [Ye.CODE, Ye.CREDENTIALS, Ye.PATH, Ye.PROVIDER_INFO, Ye.UNSPECIFIED];
      var Xe;
      function Ze(e, t, r) {
        if (r === Ye.SAFE) return !0;
        if (t === Xe.UNSAFE_ALWAYS_ALLOWED) return !0;
        if (r === Ye.CREDENTIALS || r === Ye.UNSPECIFIED) return !1;
        if (t !== Xe.STORAGE_FOR_TRAINING && t !== Xe.STORAGE_FOR_LOGGING && t !== Xe.STORAGE_FOR_USAGE) {
          throw new Error(`Unknown purpose: ${t}`);
        }
        switch (e) {
          case We:
          case ze:
            return !1;
          case He:
            if (t === Xe.STORAGE_FOR_LOGGING) return r === Ye.PATH || r === Ye.PROVIDER_INFO;
            if (t === Xe.STORAGE_FOR_TRAINING) return !1;
            if (t === Xe.STORAGE_FOR_USAGE) return !0;
            throw new Error(`Unknown purpose: ${t}`);
          case Ke:
          case Ve:
            return !0;
          default:
            throw new Error(`Unknown privacy mode: ${e}`);
        }
      }
      let et;
      function tt(e, t) {
        return !1 !== e.enforceRedaction && (!0 === e.enforceRedaction || t === Ye.CREDENTIALS || t === Ye.UNSPECIFIED || e.privacyMode !== ze && (et?.() ?? !1));
      }
      function rt(e) {
        return "object" == typeof e && null !== e && "privacyMode" in e ? e : (t = e, void 0 !== r ? {
          privacyMode: t,
          enforceRedaction: r
        } : {
          privacyMode: t
        });
        var t, r;
      }
      function nt(e, t) {
        if (t === Ye.CREDENTIALS || t === Ye.UNSPECIFIED) return !0;
        if (t === Ye.SAFE) return !1;
        if (!Qe.includes(t)) return !1;
        switch (e) {
          case Ke:
          case Ve:
            return !1;
          case We:
          case He:
          case ze:
            return !0;
          default:
            return !0;
        }
      }
      function st(e) {
        return `[redacted:${e}]`;
      }
      function ot(e) {
        const {
          privacyMode: t,
          classification: r,
          fieldName: n,
          unredactedValue: s
        } = e;
        return tt({
          privacyMode: t,
          enforceRedaction: e.enforceRedaction
        }, r) && nt(t, r) ? st(n) : s;
      }
      var it;
      !function (e) {
        e.STORAGE_FOR_TRAINING = "storage_for_training", e.STORAGE_FOR_LOGGING = "storage_for_logging", e.STORAGE_FOR_USAGE = "storage_for_usage", e.UNSAFE_ALWAYS_ALLOWED = "unsafe_always_allowed";
      }(Xe || (Xe = {}));
      const at = "undefined" != typeof process && !1;
      const ct = "[PRIVACY REDACTION] unwrapping UNSPECIFIED field — classify this field",
        lt = "[PRIVACY REDACTION] unwrapping with PrivacyMode.UNSPECIFIED — resolve privacy mode",
        ut = "[PRIVACY REDACTION] logger not initialized — call setRedactionLogger() at process startup",
        dt = "[PRIVACY REDACTION] would have been redacted but enforceRedaction is false",
        pt = "[PRIVACY REDACTION] error logging violation",
        mt = "[PRIVACY REDACTION] implicit serialization of would-be-redacted field",
        ht = "[PRIVACY REDACTION] ERROR: Redaction via implicit serialization caught in test, please call unwrap() explicitly";
      function ft(e) {
        if (e.classification === Ye.UNSPECIFIED) try {
          yt?.info({
            redaction_field_name: e.fieldName,
            redaction_classification: e.classification
          }, ct);
        } catch (e) {
          console.error(pt, e);
        }
        if (e.privacyMode === ze) try {
          yt?.info({
            redaction_field_name: e.fieldName,
            redaction_classification: e.classification,
            redaction_privacy_mode: e.privacyMode
          }, lt);
        } catch (e) {
          console.error(pt, e);
        }
      }
      function gt(e) {
        if (void 0 === yt) console.error(ut);else try {
          yt.info({
            redaction_field_name: e.fieldName,
            redaction_classification: e.classification,
            redaction_privacy_mode: e.privacyMode,
            redaction_enforcement_skipped: !0
          }, dt);
        } catch (e) {
          console.error(pt, e);
        }
      }
      let yt;
      class wt {
        #T;
        #C;
        __classification;
        __fieldName;
        __isRedacted;
        __privacyMode;
        constructor(e, t, r, n) {
          const s = rt(n);
          this.#T = e, this.#C = s, this.__classification = t, this.__fieldName = r, this.__privacyMode = s.privacyMode, this.__isRedacted = nt(s.privacyMode, t);
        }
        #P() {
          return ot({
            privacyMode: this.#C.privacyMode,
            classification: this.__classification,
            fieldName: this.__fieldName,
            unredactedValue: this.#T,
            enforceRedaction: this.#C.enforceRedaction
          });
        }
        #A(e) {
          return new it(e, this.__classification, this.__fieldName, this.#C);
        }
        #R(e) {
          if (this.__isRedacted && !tt(this.#C, this.__classification)) {
            if (at) throw new Error(`${ht} (field=${this.__fieldName}, classification=${this.__classification}, path=${e})`);
            try {
              yt?.info({
                redaction_field_name: this.__fieldName,
                redaction_classification: this.__classification,
                redaction_privacy_mode: this.__privacyMode,
                redaction_serialization_path: e
              }, mt);
            } catch {}
          }
        }
        get length() {
          return this.#T.length;
        }
        get empty() {
          return 0 === this.#T.length;
        }
        getPrivacyContext() {
          return void 0 !== this.#C.enforceRedaction ? {
            privacyMode: this.#C.privacyMode,
            enforceRedaction: this.#C.enforceRedaction
          } : {
            privacyMode: this.#C.privacyMode
          };
        }
        unwrap(e, t) {
          const r = {
            fieldName: this.__fieldName,
            classification: this.__classification,
            privacyMode: this.__privacyMode
          };
          if (ft(r), Ze(this.__privacyMode, e, this.__classification)) return this.#T;
          const n = t?.enforcing || tt(this.#C, this.__classification);
          if (n || at || gt(r), !n) return this.#T;
          if (t?.redactUnallowedFieldsInsteadOfThrowing) return st(this.__fieldName);
          throw new Error(`Unwrap not allowed for purpose ${e} with classification ${this.__classification} and privacy mode ${this.__privacyMode}`);
        }
        __clone(e) {
          return new it(e, this.__classification, `${this.__fieldName}.clone`, this.#C);
        }
        safeTransform(e) {
          return this.#A(e(this.#T));
        }
        toString() {
          return this.#R("toString"), this.#P();
        }
        toJSON() {
          return this.#R("toJSON"), this.#P();
        }
        valueOf() {
          return this.#R("valueOf"), this.#P();
        }
        [Symbol.toPrimitive](e) {
          return "string" === e || "default" === e ? (this.#R("toPrimitive"), this.#P()) : NaN;
        }
        get [Symbol.toStringTag]() {
          return "RedactedString";
        }
        startsWith(e, t) {
          return this.#T.startsWith(e, t);
        }
        endsWith(e, t) {
          return this.#T.endsWith(e, t);
        }
        includes(e, t) {
          return this.#T.includes(e, t);
        }
        trim() {
          return this.#A(this.#T.trim());
        }
        trimStart() {
          return this.#A(this.#T.trimStart());
        }
        trimLeft() {
          return this.#A(this.#T.trimStart());
        }
        trimEnd() {
          return this.#A(this.#T.trimEnd());
        }
        trimRight() {
          return this.#A(this.#T.trimEnd());
        }
        slice(e, t) {
          return this.#A(this.#T.slice(e, t));
        }
        substring(e, t) {
          return this.#A(this.#T.substring(e, t));
        }
        substr(e, t) {
          return this.#A(this.#T.substr(e, t));
        }
        toLowerCase() {
          return this.#A(this.#T.toLowerCase());
        }
        toUpperCase() {
          return this.#A(this.#T.toUpperCase());
        }
        toLocaleLowerCase(e) {
          return this.#A(this.#T.toLocaleLowerCase(e));
        }
        toLocaleUpperCase(e) {
          return this.#A(this.#T.toLocaleUpperCase(e));
        }
        replace(e, t) {
          return this.#A(this.#T.replace(e, t));
        }
        replaceAll(e, t) {
          return this.#A(this.#T.replaceAll(e, t));
        }
        padStart(e, t) {
          return this.#A(this.#T.padStart(e, t));
        }
        padEnd(e, t) {
          return this.#A(this.#T.padEnd(e, t));
        }
        repeat(e) {
          return this.#A(this.#T.repeat(e));
        }
        normalize(e) {
          return this.#A(this.#T.normalize(e));
        }
        concat(...e) {
          return this.#A(this.#T.concat(...e));
        }
        charAt(e) {
          return this.#A(this.#T.charAt(e));
        }
        at(e) {
          const t = function (e, t) {
            const r = t < 0 ? e.length + t : t;
            if (!(r < 0 || r >= e.length)) return e[r];
          }(this.#T, e);
          return void 0 !== t ? this.#A(t) : void 0;
        }
        split(e, t) {
          return this.#T.split(e, t).map(e => this.#A(e));
        }
        indexOf(e, t) {
          return this.#T.indexOf(e, t);
        }
        lastIndexOf(e, t) {
          return this.#T.lastIndexOf(e, t);
        }
        search(e) {
          return this.#T.search(e);
        }
        localeCompare(e, t, r) {
          return this.#T.localeCompare(e, t, r);
        }
      }
      it = wt;
      class vt {
        #T;
        #C;
        __classification;
        __fieldName;
        __isRedacted;
        __privacyMode;
        constructor(e, t, r, n) {
          const s = rt(n);
          this.#T = e, this.#C = s, this.__classification = t, this.__fieldName = r, this.__privacyMode = s.privacyMode, this.__isRedacted = nt(s.privacyMode, t);
        }
        getPrivacyContext() {
          return void 0 !== this.#C.enforceRedaction ? {
            privacyMode: this.#C.privacyMode,
            enforceRedaction: this.#C.enforceRedaction
          } : {
            privacyMode: this.#C.privacyMode
          };
        }
        unwrap(e, t) {
          const r = {
            fieldName: this.__fieldName,
            classification: this.__classification,
            privacyMode: this.__privacyMode
          };
          if (ft(r), Ze(this.__privacyMode, e, this.__classification)) return this.#T;
          const n = t?.enforcing || tt(this.#C, this.__classification);
          if (n || at || gt(r), !n) return this.#T;
          if (t?.redactUnallowedFieldsInsteadOfThrowing) return new Uint8Array(0);
          throw new Error(`Unwrap not allowed for purpose ${e} with classification ${this.__classification} and privacy mode ${this.__privacyMode}`);
        }
        __clone(e) {
          return new vt(e, this.__classification, this.__fieldName, this.#C);
        }
        get empty() {
          return 0 === this.#T.length;
        }
        get length() {
          return this.#T.length;
        }
        safeTransform(e) {
          return new vt(e(this.#T), this.__classification, this.__fieldName, this.#C);
        }
      }
      function _t(e) {
        return e instanceof wt;
      }
      function bt(e, t, r, n) {
        return new wt(e, t, r, n);
      }
      function St(e, t, r, n) {
        return new vt(e, t, r, n);
      }
      function kt(e) {
        return bt(e, Ye.SAFE, "safe", Ve);
      }
      Ye.CREDENTIALS, Ye.UNSPECIFIED, Ye.CODE, Ye.PATH, Ye.PROVIDER_INFO, Ye.SAFE;
      class xt {
        text;
        providerOptions;
        type = "text";
        constructor(e, t) {
          this.text = e, this.providerOptions = t;
        }
        toString() {
          return String(this.text);
        }
      }
      class Et {
        image;
        mimeType;
        providerOptions;
        type = "image";
        __privacyContext;
        constructor(e, t, r, n) {
          this.image = e, this.mimeType = t, this.providerOptions = r, this.__privacyContext = n ? rt(n) : {
            privacyMode: ze
          };
        }
        toString() {
          const e = "string" == typeof this.image ? this.image : this.image.toString();
          return ot({
            privacyMode: this.__privacyContext.privacyMode,
            classification: Ye.CODE,
            fieldName: "image",
            unredactedValue: e,
            enforceRedaction: this.__privacyContext.enforceRedaction
          });
        }
        toJSON() {
          return this.toString();
        }
      }
      class It {
        data;
        mimeType;
        providerOptions;
        type = "file";
        __privacyContext;
        constructor(e, t, r, n) {
          this.data = e, this.mimeType = t, this.providerOptions = r, this.__privacyContext = n ? rt(n) : {
            privacyMode: ze
          };
        }
        toString() {
          const e = "string" == typeof this.data ? this.data : this.data.toString();
          return ot({
            privacyMode: this.__privacyContext.privacyMode,
            classification: Ye.CODE,
            fieldName: "file",
            unredactedValue: e,
            enforceRedaction: this.__privacyContext.enforceRedaction
          });
        }
        toJSON() {
          return this.toString();
        }
      }
      class Tt {
        type = "tool-call";
        toolCallId;
        toolName;
        args;
        providerOptions;
        constructor(e) {
          this.toolCallId = e.toolCallId, this.toolName = e.toolName, this.args = e.args, this.providerOptions = e.providerOptions;
        }
        toString() {
          return String(this.args);
        }
      }
      class Ct {
        originalType;
        data;
        type = "unknown";
        constructor(e, t) {
          this.originalType = e, this.data = t;
        }
        toString() {
          return String(this.data);
        }
      }
      class Pt {
        type = "tool-result";
        toolCallId;
        toolName;
        result;
        resultIsJson;
        isError;
        providerOptions;
        experimental_content;
        constructor(e) {
          this.toolCallId = e.toolCallId, this.toolName = e.toolName, this.result = e.result, this.resultIsJson = e.resultIsJson, this.isError = e.isError, this.providerOptions = e.providerOptions, this.experimental_content = e.experimental_content;
        }
        toString() {
          return String(this.result);
        }
      }
      const At = {
        messageIdentity: !0,
        contentIdentity: !0
      };
      let Rt = {
        ...At
      };
      const Mt = new Map();
      function Jt(e, t, r, n) {
        if (!e) return n();
        const s = t.get(r);
        if (void 0 !== s) return s;
        const o = n();
        return t.set(r, o), o;
      }
      function Ot(e, t) {
        const r = rt(t),
          n = function (e) {
            const t = function (e) {
                return `${e.privacyMode}:${e.enforceRedaction ?? "gate"}`;
              }(e),
              r = Mt.get(t);
            if (void 0 !== r) return r;
            const n = {
              message: new WeakMap(),
              userContent: new WeakMap(),
              assistantContent: new WeakMap(),
              toolContent: new WeakMap()
            };
            return Mt.set(t, n), n;
          }(r);
        if (Rt.messageIdentity) {
          const t = n.message.get(e);
          if (void 0 !== t) return t;
        }
        const s = e.role;
        let o;
        switch (s) {
          case "user":
            o = function (e, t, r) {
              if ("string" == typeof e.content) return {
                _privacyMode: t.privacyMode,
                role: "user",
                content: bt(e.content, Ye.CODE, "user_content", t),
                providerOptions: e.providerOptions
              };
              const n = e.content,
                s = Jt(Rt.contentIdentity, r.userContent, n, () => n.map(e => function (e, t) {
                  const r = e.type;
                  switch (r) {
                    case "text":
                      return new xt(bt(e.text, Ye.CODE, "user_text", t), e.providerOptions);
                    case "image":
                      return new Et(e.image, e.mimeType, e.providerOptions, t);
                    case "file":
                      return new It(e.data, e.mimeType, e.providerOptions, t);
                    default:
                      throw new Error(`Unhandled user content part type: ${r}`);
                  }
                }(e, t)));
              return {
                _privacyMode: t.privacyMode,
                role: "user",
                content: s,
                providerOptions: e.providerOptions
              };
            }(e, r, n);
            break;
          case "assistant":
            o = function (e, t, r) {
              const n = e;
              if ("string" == typeof e.content) return {
                _privacyMode: t.privacyMode,
                role: "assistant",
                content: bt(e.content, Ye.CODE, "assistant_content", t),
                ...(void 0 !== n.id && {
                  id: n.id
                }),
                ...(void 0 !== e.providerOptions && {
                  providerOptions: e.providerOptions
                })
              };
              const s = e.content,
                o = Jt(Rt.contentIdentity, r.assistantContent, s, () => s.map(e => function (e, t) {
                  const r = e,
                    n = r.type;
                  switch (n) {
                    case "text":
                      {
                        const r = e;
                        return new xt(bt(r.text, Ye.CODE, "assistant_text", t), r.providerOptions);
                      }
                    case "tool-call":
                      {
                        const r = e;
                        return new Tt({
                          toolCallId: r.toolCallId,
                          toolName: r.toolName,
                          args: bt(JSON.stringify(r.args), Ye.CODE, "tool_call_args", t),
                          providerOptions: r.providerOptions
                        });
                      }
                    default:
                      return new Ct(n, bt(JSON.stringify(r), Ye.CODE, `assistant_${n}`, t));
                  }
                }(e, t)));
              return {
                _privacyMode: t.privacyMode,
                role: "assistant",
                content: o,
                ...(void 0 !== n.id && {
                  id: n.id
                }),
                ...(void 0 !== e.providerOptions && {
                  providerOptions: e.providerOptions
                })
              };
            }(e, r, n);
            break;
          case "tool":
            o = function (e, t, r) {
              const n = e.content,
                s = Jt(Rt.contentIdentity, r.toolContent, n, () => n.map(e => function (e, t) {
                  const r = "string" == typeof e.result ? e.result : JSON.stringify(e.result),
                    n = e.experimental_content,
                    s = n?.map(e => "text" === e.type && "string" == typeof e.text ? {
                      type: "text",
                      text: bt(e.text, Ye.CODE, "experimental_content_text", t)
                    } : e);
                  return new Pt({
                    toolCallId: e.toolCallId,
                    toolName: e.toolName,
                    result: bt(r, Ye.CODE, "tool_result", t),
                    resultIsJson: "string" != typeof e.result,
                    isError: e.isError,
                    providerOptions: e.providerOptions,
                    experimental_content: s
                  });
                }(e, t))),
                o = e;
              return {
                _privacyMode: t.privacyMode,
                role: "tool",
                content: s,
                ...(void 0 !== o.id && {
                  id: o.id
                }),
                ...(void 0 !== e.providerOptions && {
                  providerOptions: e.providerOptions
                })
              };
            }(e, r, n);
            break;
          case "system":
            o = function (e, t) {
              return {
                _privacyMode: t.privacyMode,
                role: "system",
                content: bt(e.content, Ye.CODE, "system_content", t),
                providerOptions: e.providerOptions
              };
            }(e, r);
            break;
          default:
            throw new Error(`Unhandled CoreMessage role: ${s}`);
        }
        return Rt.messageIdentity && n.message.set(e, o), o;
      }