zye = sob(), MHe.mirror = zye, MHe.takeFullSnapshot = Gob, (function (e) {
        e[e.NotStarted = 0] = "NotStarted", e[e.Running = 1] = "Running", e[e.Stopped = 2] = "Stopped";
      })(F0p || (F0p = {})), B0p = 3, U0p = 5, $0p = "button,a", H0p = new Set([AS.Mutation, AS.StyleSheetRule, AS.StyleDeclaration, AS.AdoptedStyleSheet, AS.CanvasMutation, AS.Selection, AS.MediaInteraction]), W0p = class {
        constructor(e, t, n = v$n) {
          this._lastMutation = 0, this._lastScroll = 0, this._clicks = [], this._timeout = t.timeout / 1e3, this._threshold = t.threshold / 1e3, this._scrollTimeout = t.scrollTimeout / 1e3, this._replay = e, this._ignoreSelector = t.ignoreSelector, this._addBreadcrumbEvent = n;
        }
        addListeners() {
          const e = qob(() => {
            this._lastMutation = BCp();
          });
          this._teardown = () => {
            e(), this._clicks = [], this._lastMutation = 0, this._lastScroll = 0;
          };
        }
        removeListeners() {
          this._teardown && this._teardown(), this._checkClickTimeout && clearTimeout(this._checkClickTimeout);
        }
        handleClick(e, t) {
          if (Yob(t, this._ignoreSelector) || !Xob(e)) return;
          const n = {
            timestamp: cGo(e.timestamp),
            clickBreadcrumb: e,
            clickCount: 0,
            node: t
          };
          this._clicks.some(i => i.node === n.node && Math.abs(i.timestamp - n.timestamp) < 1) || (this._clicks.push(n), this._clicks.length === 1 && this._scheduleCheckClicks());
        }
        registerMutation(e = Date.now()) {
          this._lastMutation = cGo(e);
        }
        registerScroll(e = Date.now()) {
          this._lastScroll = cGo(e);
        }
        registerClick(e) {
          const t = NCp(e);
          this._handleMultiClick(t);
        }
        _handleMultiClick(e) {
          this._getClicks(e).forEach(t => {
            t.clickCount++;
          });
        }
        _getClicks(e) {
          return this._clicks.filter(t => t.node === e);
        }
        _checkClicks() {
          const e = [],
            t = BCp();
          this._clicks.forEach(n => {
            !n.mutationAfter && this._lastMutation && (n.mutationAfter = n.timestamp <= this._lastMutation ? this._lastMutation - n.timestamp : void 0), !n.scrollAfter && this._lastScroll && (n.scrollAfter = n.timestamp <= this._lastScroll ? this._lastScroll - n.timestamp : void 0), n.timestamp + this._timeout <= t && e.push(n);
          });
          for (const n of e) {
            const i = this._clicks.indexOf(n);
            i > -1 && (this._generateBreadcrumbs(n), this._clicks.splice(i, 1));
          }
          this._clicks.length && this._scheduleCheckClicks();
        }
        _generateBreadcrumbs(e) {
          const t = this._replay,
            n = e.scrollAfter && e.scrollAfter <= this._scrollTimeout,
            i = e.mutationAfter && e.mutationAfter <= this._threshold,
            r = !n && !i,
            {
              clickCount: s,
              clickBreadcrumb: o
            } = e;
          if (r) {
            const a = Math.min(e.mutationAfter || this._timeout, this._timeout) * 1e3,
              c = a < this._timeout * 1e3 ? "mutation" : "timeout",
              l = {
                type: "default",
                message: o.message,
                timestamp: o.timestamp,
                category: "ui.slowClickDetected",
                data: {
                  ...o.data,
                  url: kL.location.href,
                  route: t.getCurrentRoute(),
                  timeAfterClickMs: a,
                  endReason: c,
                  clickCount: s || 1
                }
              };
            this._addBreadcrumbEvent(t, l);
            return;
          }
          if (s > 1) {
            const a = {
              type: "default",
              message: o.message,
              timestamp: o.timestamp,
              category: "ui.multiClick",
              data: {
                ...o.data,
                url: kL.location.href,
                route: t.getCurrentRoute(),
                clickCount: s,
                metric: !0
              }
            };
            this._addBreadcrumbEvent(t, a);
          }
        }
        _scheduleCheckClicks() {
          this._checkClickTimeout && clearTimeout(this._checkClickTimeout), this._checkClickTimeout = xvn(() => this._checkClicks(), 1e3);
        }
      }, G0p = ["A", "BUTTON", "INPUT"], umr = (e => (e[e.Document = 0] = "Document", e[e.DocumentType = 1] = "DocumentType", e[e.Element = 2] = "Element", e[e.Text = 3] = "Text", e[e.CDATA = 4] = "CDATA", e[e.Comment = 5] = "Comment", e))(umr || {}), j0p = new Set(["id", "class", "aria-label", "role", "name", "alt", "title", "data-test-id", "data-testid", "disabled", "aria-disabled", "data-sentry-component"]), V0p = e => t => {
        if (!e.isEnabled()) return;
        const n = tab(t);
        if (!n) return;
        const i = t.name === "click",
          r = i ? t.event : void 0;
        i && e.clickDetector && r?.target && !r.altKey && !r.metaKey && !r.ctrlKey && !r.shiftKey && Kob(e.clickDetector, n, OCp(t.event)), v$n(e, n);
      }, q0p = {
        resource: dab,
        paint: lab,
        navigation: uab
      }, Py = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__, z0p = 'var t=Uint8Array,n=Uint16Array,r=Int32Array,e=new t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i=new t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(t,e){for(var i=new n(31),s=0;s<31;++s)i[s]=e+=1<<t[s-1];var a=new r(i[30]);for(s=1;s<30;++s)for(var o=i[s];o<i[s+1];++o)a[o]=o-i[s]<<5|s;return{b:i,r:a}},o=a(e,2),h=o.b,f=o.r;h[28]=258,f[258]=28;for(var l=a(i,0).r,u=new n(32768),c=0;c<32768;++c){var v=(43690&c)>>1|(21845&c)<<1;v=(61680&(v=(52428&v)>>2|(13107&v)<<2))>>4|(3855&v)<<4,u[c]=((65280&v)>>8|(255&v)<<8)>>1}var d=function(t,r,e){for(var i=t.length,s=0,a=new n(r);s<i;++s)t[s]&&++a[t[s]-1];var o,h=new n(r);for(s=1;s<r;++s)h[s]=h[s-1]+a[s-1]<<1;if(e){o=new n(1<<r);var f=15-r;for(s=0;s<i;++s)if(t[s])for(var l=s<<4|t[s],c=r-t[s],v=h[t[s]-1]++<<c,d=v|(1<<c)-1;v<=d;++v)o[u[v]>>f]=l}else for(o=new n(i),s=0;s<i;++s)t[s]&&(o[s]=u[h[t[s]-1]++]>>15-t[s]);return o},p=new t(288);for(c=0;c<144;++c)p[c]=8;for(c=144;c<256;++c)p[c]=9;for(c=256;c<280;++c)p[c]=7;for(c=280;c<288;++c)p[c]=8;var g=new t(32);for(c=0;c<32;++c)g[c]=5;var w=d(p,9,0),y=d(g,5,0),m=function(t){return(t+7)/8|0},b=function(n,r,e){return(null==e||e>n.length)&&(e=n.length),new t(n.subarray(r,e))},M=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],E=function(t,n,r){var e=new Error(n||M[t]);if(e.code=t,Error.captureStackTrace&&Error.captureStackTrace(e,E),!r)throw e;return e},z=function(t,n,r){r<<=7&n;var e=n/8|0;t[e]|=r,t[e+1]|=r>>8},_=function(t,n,r){r<<=7&n;var e=n/8|0;t[e]|=r,t[e+1]|=r>>8,t[e+2]|=r>>16},x=function(r,e){for(var i=[],s=0;s<r.length;++s)r[s]&&i.push({s:s,f:r[s]});var a=i.length,o=i.slice();if(!a)return{t:F,l:0};if(1==a){var h=new t(i[0].s+1);return h[i[0].s]=1,{t:h,l:1}}i.sort(function(t,n){return t.f-n.f}),i.push({s:-1,f:25001});var f=i[0],l=i[1],u=0,c=1,v=2;for(i[0]={s:-1,f:f.f+l.f,l:f,r:l};c!=a-1;)f=i[i[u].f<i[v].f?u++:v++],l=i[u!=c&&i[u].f<i[v].f?u++:v++],i[c++]={s:-1,f:f.f+l.f,l:f,r:l};var d=o[0].s;for(s=1;s<a;++s)o[s].s>d&&(d=o[s].s);var p=new n(d+1),g=A(i[c-1],p,0);if(g>e){s=0;var w=0,y=g-e,m=1<<y;for(o.sort(function(t,n){return p[n.s]-p[t.s]||t.f-n.f});s<a;++s){var b=o[s].s;if(!(p[b]>e))break;w+=m-(1<<g-p[b]),p[b]=e}for(w>>=y;w>0;){var M=o[s].s;p[M]<e?w-=1<<e-p[M]++-1:++s}for(;s>=0&&w;--s){var E=o[s].s;p[E]==e&&(--p[E],++w)}g=e}return{t:new t(p),l:g}},A=function(t,n,r){return-1==t.s?Math.max(A(t.l,n,r+1),A(t.r,n,r+1)):n[t.s]=r},D=function(t){for(var r=t.length;r&&!t[--r];);for(var e=new n(++r),i=0,s=t[0],a=1,o=function(t){e[i++]=t},h=1;h<=r;++h)if(t[h]==s&&h!=r)++a;else{if(!s&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(s),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(s);a=1,s=t[h]}return{c:e.subarray(0,i),n:r}},T=function(t,n){for(var r=0,e=0;e<n.length;++e)r+=t[e]*n[e];return r},k=function(t,n,r){var e=r.length,i=m(n+2);t[i]=255&e,t[i+1]=e>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var s=0;s<e;++s)t[i+s+4]=r[s];return 8*(i+4+e)},U=function(t,r,a,o,h,f,l,u,c,v,m){z(r,m++,a),++h[256];for(var b=x(h,15),M=b.t,E=b.l,A=x(f,15),U=A.t,C=A.l,F=D(M),I=F.c,S=F.n,L=D(U),O=L.c,j=L.n,q=new n(19),B=0;B<I.length;++B)++q[31&I[B]];for(B=0;B<O.length;++B)++q[31&O[B]];for(var G=x(q,7),H=G.t,J=G.l,K=19;K>4&&!H[s[K-1]];--K);var N,P,Q,R,V=v+5<<3,W=T(h,p)+T(f,g)+l,X=T(h,M)+T(f,U)+l+14+3*K+T(q,H)+2*q[16]+3*q[17]+7*q[18];if(c>=0&&V<=W&&V<=X)return k(r,m,t.subarray(c,c+v));if(z(r,m,1+(X<W)),m+=2,X<W){N=d(M,E,0),P=M,Q=d(U,C,0),R=U;var Y=d(H,J,0);z(r,m,S-257),z(r,m+5,j-1),z(r,m+10,K-4),m+=14;for(B=0;B<K;++B)z(r,m+3*B,H[s[B]]);m+=3*K;for(var Z=[I,O],$=0;$<2;++$){var tt=Z[$];for(B=0;B<tt.length;++B){var nt=31&tt[B];z(r,m,Y[nt]),m+=H[nt],nt>15&&(z(r,m,tt[B]>>5&127),m+=tt[B]>>12)}}}else N=w,P=p,Q=y,R=g;for(B=0;B<u;++B){var rt=o[B];if(rt>255){_(r,m,N[(nt=rt>>18&31)+257]),m+=P[nt+257],nt>7&&(z(r,m,rt>>23&31),m+=e[nt]);var et=31&rt;_(r,m,Q[et]),m+=R[et],et>3&&(_(r,m,rt>>5&8191),m+=i[et])}else _(r,m,N[rt]),m+=P[rt]}return _(r,m,N[256]),m+P[256]},C=new r([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),F=new t(0),I=function(){for(var t=new Int32Array(256),n=0;n<256;++n){for(var r=n,e=9;--e;)r=(1&r&&-306674912)^r>>>1;t[n]=r}return t}(),S=function(){var t=1,n=0;return{p:function(r){for(var e=t,i=n,s=0|r.length,a=0;a!=s;){for(var o=Math.min(a+2655,s);a<o;++a)i+=e+=r[a];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,n=i},d:function(){return(255&(t%=65521))<<24|(65280&t)<<8|(255&(n%=65521))<<8|n>>8}}},L=function(s,a,o,h,u){if(!u&&(u={l:1},a.dictionary)){var c=a.dictionary.subarray(-32768),v=new t(c.length+s.length);v.set(c),v.set(s,c.length),s=v,u.w=c.length}return function(s,a,o,h,u,c){var v=c.z||s.length,d=new t(h+v+5*(1+Math.ceil(v/7e3))+u),p=d.subarray(h,d.length-u),g=c.l,w=7&(c.r||0);if(a){w&&(p[0]=c.r>>3);for(var y=C[a-1],M=y>>13,E=8191&y,z=(1<<o)-1,_=c.p||new n(32768),x=c.h||new n(z+1),A=Math.ceil(o/3),D=2*A,T=function(t){return(s[t]^s[t+1]<<A^s[t+2]<<D)&z},F=new r(25e3),I=new n(288),S=new n(32),L=0,O=0,j=c.i||0,q=0,B=c.w||0,G=0;j+2<v;++j){var H=T(j),J=32767&j,K=x[H];if(_[J]=K,x[H]=J,B<=j){var N=v-j;if((L>7e3||q>24576)&&(N>423||!g)){w=U(s,p,0,F,I,S,O,q,G,j-G,w),q=L=O=0,G=j;for(var P=0;P<286;++P)I[P]=0;for(P=0;P<30;++P)S[P]=0}var Q=2,R=0,V=E,W=J-K&32767;if(N>2&&H==T(j-W))for(var X=Math.min(M,N)-1,Y=Math.min(32767,j),Z=Math.min(258,N);W<=Y&&--V&&J!=K;){if(s[j+Q]==s[j+Q-W]){for(var $=0;$<Z&&s[j+$]==s[j+$-W];++$);if($>Q){if(Q=$,R=W,$>X)break;var tt=Math.min(W,$-2),nt=0;for(P=0;P<tt;++P){var rt=j-W+P&32767,et=rt-_[rt]&32767;et>nt&&(nt=et,K=rt)}}}W+=(J=K)-(K=_[J])&32767}if(R){F[q++]=268435456|f[Q]<<18|l[R];var it=31&f[Q],st=31&l[R];O+=e[it]+i[st],++I[257+it],++S[st],B=j+Q,++L}else F[q++]=s[j],++I[s[j]]}}for(j=Math.max(j,B);j<v;++j)F[q++]=s[j],++I[s[j]];w=U(s,p,g,F,I,S,O,q,G,j-G,w),g||(c.r=7&w|p[w/8|0]<<3,w-=7,c.h=x,c.p=_,c.i=j,c.w=B)}else{for(j=c.w||0;j<v+g;j+=65535){var at=j+65535;at>=v&&(p[w/8|0]=g,at=v),w=k(p,w+1,s.subarray(j,at))}c.i=v}return b(d,0,h+m(w)+u)}(s,null==a.level?6:a.level,null==a.mem?u.l?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(s.length)))):20:12+a.mem,o,h,u)},O=function(t,n,r){for(;r;++n)t[n]=r,r>>>=8},j=function(){function n(n,r){if("function"==typeof n&&(r=n,n={}),this.ondata=r,this.o=n||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new t(98304),this.o.dictionary){var e=this.o.dictionary.subarray(-32768);this.b.set(e,32768-e.length),this.s.i=32768-e.length}}return n.prototype.p=function(t,n){this.ondata(L(t,this.o,0,0,this.s),n)},n.prototype.push=function(n,r){this.ondata||E(5),this.s.l&&E(4);var e=n.length+this.s.z;if(e>this.b.length){if(e>2*this.b.length-32768){var i=new t(-32768&e);i.set(this.b.subarray(0,this.s.z)),this.b=i}var s=this.b.length-this.s.z;this.b.set(n.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(n.subarray(s),32768),this.s.z=n.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(n,this.s.z),this.s.z+=n.length;this.s.l=1&r,(this.s.z>this.s.w+8191||r)&&(this.p(this.b,r||!1),this.s.w=this.s.i,this.s.i-=2)},n.prototype.flush=function(){this.ondata||E(5),this.s.l&&E(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},n}();function q(t,n){n||(n={});var r=function(){var t=-1;return{p:function(n){for(var r=t,e=0;e<n.length;++e)r=I[255&r^n[e]]^r>>>8;t=r},d:function(){return~t}}}(),e=t.length;r.p(t);var i,s=L(t,n,10+((i=n).filename?i.filename.length+1:0),8),a=s.length;return function(t,n){var r=n.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=n.level<2?4:9==n.level?2:0,t[9]=3,0!=n.mtime&&O(t,4,Math.floor(new Date(n.mtime||Date.now())/1e3)),r){t[3]=8;for(var e=0;e<=r.length;++e)t[e+10]=r.charCodeAt(e)}}(s,n),O(s,a-8,r.d()),O(s,a-4,e),s}var B=function(){function t(t,n){this.c=S(),this.v=1,j.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),j.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=L(t,this.o,this.v&&(this.o.dictionary?6:2),n&&4,this.s);this.v&&(function(t,n){var r=n.level,e=0==r?0:r<6?1:9==r?3:2;if(t[0]=120,t[1]=e<<6|(n.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,n.dictionary){var i=S();i.p(n.dictionary),O(t,2,i.d())}}(r,this.o),this.v=0),n&&O(r,r.length-4,this.c.d()),this.ondata(r,n)},t.prototype.flush=function(){j.prototype.flush.call(this)},t}(),G="undefined"!=typeof TextEncoder&&new TextEncoder,H="undefined"!=typeof TextDecoder&&new TextDecoder;try{H.decode(F,{stream:!0})}catch(t){}var J=function(){function t(t){this.ondata=t}return t.prototype.push=function(t,n){this.ondata||E(5),this.d&&E(4),this.ondata(K(t),this.d=n||!1)},t}();function K(n,r){if(G)return G.encode(n);for(var e=n.length,i=new t(n.length+(n.length>>1)),s=0,a=function(t){i[s++]=t},o=0;o<e;++o){if(s+5>i.length){var h=new t(s+8+(e-o<<1));h.set(i),i=h}var f=n.charCodeAt(o);f<128||r?a(f):f<2048?(a(192|f>>6),a(128|63&f)):f>55295&&f<57344?(a(240|(f=65536+(1047552&f)|1023&n.charCodeAt(++o))>>18),a(128|f>>12&63),a(128|f>>6&63),a(128|63&f)):(a(224|f>>12),a(128|f>>6&63),a(128|63&f))}return b(i,0,s)}const N=new class{constructor(){this._init()}clear(){this._init()}addEvent(t){if(!t)throw new Error("Adding invalid event");const n=this._hasEvents?",":"";this.stream.push(n+t),this._hasEvents=!0}finish(){this.stream.push("]",!0);const t=function(t){let n=0;for(const r of t)n+=r.length;const r=new Uint8Array(n);for(let n=0,e=0,i=t.length;n<i;n++){const i=t[n];r.set(i,e),e+=i.length}return r}(this._deflatedData);return this._init(),t}_init(){this._hasEvents=!1,this._deflatedData=[],this.deflate=new B,this.deflate.ondata=(t,n)=>{this._deflatedData.push(t)},this.stream=new J((t,n)=>{this.deflate.push(t,n)}),this.stream.push("[")}},P={clear:()=>{N.clear()},addEvent:t=>N.addEvent(t),finish:()=>N.finish(),compress:t=>function(t){return q(K(t))}(t)};addEventListener("message",function(t){const n=t.data.method,r=t.data.id,e=t.data.arg;if(n in P&&"function"==typeof P[n])try{const t=P[n](e);postMessage({id:r,method:n,success:!0,response:t})}catch(t){postMessage({id:r,method:n,success:!1,response:t.message}),console.error(t)}}),postMessage({id:void 0,method:"init",success:!0,response:void 0});', DGo = ["log", "warn", "error"], w$n = "[Replay] ", Ly = _ab(), dmr = class extends Error {
        constructor() {
          super(`Event buffer exceeded maximum size of ${amr}.`);
        }
      }, PGo = class {
        constructor() {
          this.events = [], this._totalSize = 0, this.hasCheckout = !1, this.waitForCheckout = !1;
        }
        get hasEvents() {
          return this.events.length > 0;
        }
        get type() {
          return "sync";
        }
        destroy() {
          this.events = [];
        }
        async addEvent(e) {
          const t = JSON.stringify(e).length;
          if (this._totalSize += t, this._totalSize > amr) throw new dmr();
          this.events.push(e);
        }
        finish() {
          return new Promise(e => {
            const t = this.events;
            this.clear(), e(JSON.stringify(t));
          });
        }
        clear() {
          this.events = [], this._totalSize = 0, this.hasCheckout = !1;
        }
        getEarliestTimestamp() {
          const e = this.events.map(t => t.timestamp).sort()[0];
          return e ? aGo(e) : null;
        }
      }, K0p = class {
        constructor(e) {
          this._worker = e, this._id = 0, this._pending = new Map(), this._onMessage = ({
            data: t
          }) => {
            const n = t;
            if (typeof n.id != "number") return;
            const i = this._pending.get(n.id);
            if (!(!i || i.method !== n.method)) {
              if (this._pending.delete(n.id), !n.success) {
                Py && Ly.error("Error in compression worker: ", n.response), i.reject(new Error("Error in compression worker"));
                return;
              }
              i.resolve(n.response);
            }
          }, this._worker.addEventListener("message", this._onMessage);
        }
        ensureReady() {
          return this._ensureReadyPromise ? this._ensureReadyPromise : (this._ensureReadyPromise = new Promise((e, t) => {
            this._worker.addEventListener("message", ({
              data: n
            }) => {
              n.success ? e() : t();
            }, {
              once: !0
            }), this._worker.addEventListener("error", n => {
              t(n);
            }, {
              once: !0
            });
          }), this._ensureReadyPromise);
        }
        destroy() {
          Py && Ly.log("Destroying compression worker"), this._worker.removeEventListener("message", this._onMessage), this._pending.forEach(e => e.reject(new Error("Worker destroyed"))), this._pending.clear(), this._worker.terminate();
        }
        postMessage(e, t) {
          const n = this._getAndIncrementId();
          return new Promise((i, r) => {
            this._pending.set(n, {
              method: e,
              resolve: i,
              reject: r
            });
            try {
              this._worker.postMessage({
                id: n,
                method: e,
                arg: t
              });
            } catch (s) {
              this._pending.delete(n), r(s);
            }
          });
        }
        _getAndIncrementId() {
          return this._id++;
        }
      }, Y0p = class {
        constructor(e) {
          this._worker = new K0p(e), this._earliestTimestamp = null, this._totalSize = 0, this.hasCheckout = !1, this.waitForCheckout = !1;
        }
        get hasEvents() {
          return !!this._earliestTimestamp;
        }
        get type() {
          return "worker";
        }
        ensureReady() {
          return this._worker.ensureReady();
        }
        destroy() {
          this._worker.destroy();
        }
        addEvent(e) {
          const t = aGo(e.timestamp);
          (!this._earliestTimestamp || t < this._earliestTimestamp) && (this._earliestTimestamp = t);
          const n = JSON.stringify(e);
          return this._totalSize += n.length, this._totalSize > amr ? Promise.reject(new dmr()) : this._sendEventToWorker(n);
        }
        finish() {
          return this._finishRequest();
        }
        clear() {
          this._earliestTimestamp = null, this._totalSize = 0, this.hasCheckout = !1, this._worker.postMessage("clear").then(null, e => {
            Py && Ly.exception(e, 'Sending "clear" message to worker failed', e);
          });
        }
        getEarliestTimestamp() {
          return this._earliestTimestamp;
        }
        _sendEventToWorker(e) {
          return this._worker.postMessage("addEvent", e);
        }
        async _finishRequest() {
          const e = await this._worker.postMessage("finish");
          return this._earliestTimestamp = null, this._totalSize = 0, e;
        }
      }, X0p = class {
        constructor(e) {
          this._fallback = new PGo(), this._compression = new Y0p(e), this._used = this._fallback, this._ensureWorkerIsLoadedPromise = this._ensureWorkerIsLoaded();
        }
        get waitForCheckout() {
          return this._used.waitForCheckout;
        }
        get type() {
          return this._used.type;
        }
        get hasEvents() {
          return this._used.hasEvents;
        }
        get hasCheckout() {
          return this._used.hasCheckout;
        }
        set hasCheckout(e) {
          this._used.hasCheckout = e;
        }
        set waitForCheckout(e) {
          this._used.waitForCheckout = e;
        }
        destroy() {
          this._fallback.destroy(), this._compression.destroy();
        }
        clear() {
          return this._used.clear();
        }
        getEarliestTimestamp() {
          return this._used.getEarliestTimestamp();
        }
        addEvent(e) {
          return this._used.addEvent(e);
        }
        async finish() {
          return await this.ensureWorkerIsLoaded(), this._used.finish();
        }
        ensureWorkerIsLoaded() {
          return this._ensureWorkerIsLoadedPromise;
        }
        async _ensureWorkerIsLoaded() {
          try {
            await this._compression.ensureReady();
          } catch (e) {
            Py && Ly.exception(e, "Failed to load the compression worker, falling back to simple buffer");
            return;
          }
          await this._switchToCompressionWorker();
        }
        async _switchToCompressionWorker() {
          const {
              events: e,
              hasCheckout: t,
              waitForCheckout: n
            } = this._fallback,
            i = [];
          for (const r of e) i.push(this._compression.addEvent(r));
          this._compression.hasCheckout = t, this._compression.waitForCheckout = n, this._used = this._compression;
          try {
            await Promise.all(i), this._fallback.clear();
          } catch (r) {
            Py && Ly.exception(r, "Failed to add events when switching buffers.");
          }
        }
      }, C$n = Og.navigator, LGo = class extends Error {
        constructor(e) {
          super(`Transport returned status code ${e}`);
        }
      }, hmr = class extends Error {
        constructor(e) {
          super("Rate limit hit"), this.rateLimits = e;
        }
      }, NGo = "__THROTTLED", Z0p = "__SKIPPED", Q0p = class {
        constructor({
          options: e,
          recordingOptions: t
        }) {
          this.eventBuffer = null, this.performanceEntries = [], this.replayPerformanceEntries = [], this.recordingMode = "session", this.timeouts = {
            sessionIdlePause: r0p,
            sessionIdleExpire: s0p
          }, this._lastActivity = Date.now(), this._isEnabled = !1, this._isPaused = !1, this._requiresManualStart = !1, this._hasInitializedCoreListeners = !1, this._context = {
            errorIds: new Set(),
            traceIds: new Set(),
            urls: [],
            initialTimestamp: Date.now(),
            initialUrl: ""
          }, this._recordingOptions = t, this._options = e, this._debouncedFlush = Scb(() => this._flush(), this._options.flushMinDelay, {
            maxWait: this._options.flushMaxDelay
          }), this._throttledAddEvent = Mcb((s, o) => Iab(this, s, o), 300, 5);
          const {
              slowClickTimeout: n,
              slowClickIgnoreSelectors: i
            } = this.getOptions(),
            r = n ? {
              threshold: Math.min(d0p, n),
              timeout: n,
              scrollTimeout: h0p,
              ignoreSelector: i ? i.join(",") : ""
            } : void 0;
          if (r && (this.clickDetector = new W0p(this, r)), Py) {
            const s = e._experiments;
            Ly.setConfig({
              captureExceptions: !!s.captureExceptions,
              traceInternals: !!s.traceInternals
            });
          }
          this._handleVisibilityChange = () => {
            kL.document.visibilityState === "visible" ? this._doChangeToForegroundTasks() : this._doChangeToBackgroundTasks();
          }, this._handleWindowBlur = () => {
            const s = U2e({
              category: "ui.blur"
            });
            this._doChangeToBackgroundTasks(s);
          }, this._handleWindowFocus = () => {
            const s = U2e({
              category: "ui.focus"
            });
            this._doChangeToForegroundTasks(s);
          }, this._handleKeyboardEvent = s => {
            rab(this, s);
          };
        }
        getContext() {
          return this._context;
        }
        isEnabled() {
          return this._isEnabled;
        }
        isPaused() {
          return this._isPaused;
        }
        isRecordingCanvas() {
          return !!this._canvas;
        }
        getOptions() {
          return this._options;
        }
        handleException(e) {
          Py && Ly.exception(e), this._options.onError && this._options.onError(e);
        }
        initializeSampling(e) {
          const {
              errorSampleRate: t,
              sessionSampleRate: n
            } = this._options,
            i = t <= 0 && n <= 0;
          if (this._requiresManualStart = i, !i) {
            if (this._initializeSessionForSampling(e), !this.session) {
              Py && Ly.exception(new Error("Unable to initialize and create session"));
              return;
            }
            this.session.sampled !== !1 && (this.recordingMode = this.session.sampled === "buffer" && this.session.segmentId === 0 ? "buffer" : "session", Py && Ly.infoTick(`Starting replay in ${this.recordingMode} mode`), this._initializeRecording());
          }
        }
        start() {
          if (this._isEnabled && this.recordingMode === "session") {
            Py && Ly.log("Recording is already in progress");
            return;
          }
          if (this._isEnabled && this.recordingMode === "buffer") {
            Py && Ly.log("Buffering is in progress, call `flush()` to save the replay");
            return;
          }
          Py && Ly.infoTick("Starting replay in session mode"), this._updateUserActivity();
          const e = mGo({
            maxReplayDuration: this._options.maxReplayDuration,
            sessionIdleExpire: this.timeouts.sessionIdleExpire
          }, {
            stickySession: this._options.stickySession,
            sessionSampleRate: 1,
            allowBuffering: !1
          });
          this.session = e, this.recordingMode = "session", this._initializeRecording();
        }
        startBuffering() {
          if (this._isEnabled) {
            Py && Ly.log("Buffering is in progress, call `flush()` to save the replay");
            return;
          }
          Py && Ly.infoTick("Starting replay in buffer mode");
          const e = mGo({
            sessionIdleExpire: this.timeouts.sessionIdleExpire,
            maxReplayDuration: this._options.maxReplayDuration
          }, {
            stickySession: this._options.stickySession,
            sessionSampleRate: 0,
            allowBuffering: !0
          });
          this.session = e, this.recordingMode = "buffer", this._initializeRecording();
        }
        startRecording() {
          try {
            const e = this._canvas;
            this._stopRecording = MHe({
              ...this._recordingOptions,
              ...(this.recordingMode === "buffer" ? {
                checkoutEveryNms: c0p
              } : this._options._experiments.continuousCheckout && {
                checkoutEveryNms: Math.max(36e4, this._options._experiments.continuousCheckout)
              }),
              emit: wcb(this),
              ...kcb(),
              onMutation: this._onMutationHandler.bind(this),
              ...(e ? {
                recordCanvas: e.recordCanvas,
                getCanvasManager: e.getCanvasManager,
                sampling: e.sampling,
                dataURLOptions: e.dataURLOptions
              } : {})
            });
          } catch (e) {
            this.handleException(e);
          }
        }
        stopRecording() {
          try {
            return this._stopRecording && (this._stopRecording(), this._stopRecording = void 0), !0;
          } catch (e) {
            return this.handleException(e), !1;
          }
        }
        async stop({
          forceFlush: e = !1,
          reason: t
        } = {}) {
          if (this._isEnabled) {
            this._isEnabled = !1, this.recordingMode = "buffer";
            try {
              Py && Ly.log(`Stopping Replay${t ? ` triggered by ${t}` : ""}`), YCp(), this._removeListeners(), this.stopRecording(), this._debouncedFlush.cancel(), e && (await this._flush({
                force: !0
              })), this.eventBuffer?.destroy(), this.eventBuffer = null, kab(this);
            } catch (n) {
              this.handleException(n);
            }
          }
        }
        pause() {
          this._isPaused || (this._isPaused = !0, this.stopRecording(), Py && Ly.log("Pausing replay"));
        }
        resume() {
          !this._isPaused || !this._checkSession() || (this._isPaused = !1, this.startRecording(), Py && Ly.log("Resuming replay"));
        }
        async sendBufferedReplayOrFlush({
          continueRecording: e = !0
        } = {}) {
          if (this.recordingMode === "session") return this.flushImmediate();
          const t = Date.now();
          Py && Ly.log("Converting buffer to session"), await this.flushImmediate();
          const n = this.stopRecording();
          !e || !n || this.recordingMode !== "session" && (this.recordingMode = "session", this.session && (this.session.dirty = !1, this._updateUserActivity(t), this._updateSessionActivity(t), this._maybeSaveSession()), this.startRecording());
        }
        addUpdate(e) {
          const t = e();
          this.recordingMode === "buffer" || !this._isEnabled || t !== !0 && this._debouncedFlush();
        }
        triggerUserActivity() {
          if (this._updateUserActivity(), !this._stopRecording) {
            if (!this._checkSession()) return;
            this.resume();
            return;
          }
          this.checkAndHandleExpiredSession(), this._updateSessionActivity();
        }
        updateUserActivity() {
          this._updateUserActivity(), this._updateSessionActivity();
        }
        conditionalFlush() {
          return this.recordingMode === "buffer" ? Promise.resolve() : this.flushImmediate();
        }
        flush() {
          return this._debouncedFlush();
        }
        flushImmediate() {
          return this._debouncedFlush(), this._debouncedFlush.flush();
        }
        cancelFlush() {
          this._debouncedFlush.cancel();
        }
        getSessionId(e) {
          if (!(e && this.session?.sampled === !1)) return this.session?.id;
        }
        checkAndHandleExpiredSession() {
          if (this._lastActivity && pGo(this._lastActivity, this.timeouts.sessionIdlePause) && this.session && this.session.sampled === "session") {
            this.pause();
            return;
          }
          return !!this._checkSession();
        }
        setInitialState() {
          const e = `${kL.location.pathname}${kL.location.hash}${kL.location.search}`,
            t = `${kL.location.origin}${e}`;
          this.performanceEntries = [], this.replayPerformanceEntries = [], this._clearContext(), this._context.initialUrl = t, this._context.initialTimestamp = Date.now(), this._context.urls.push(t);
        }
        throttledAddEvent(e, t) {
          const n = this._throttledAddEvent(e, t);
          if (n === NGo) {
            const i = U2e({
              category: "replay.throttled"
            });
            this.addUpdate(() => !gGo(this, {
              type: U0p,
              timestamp: i.timestamp || 0,
              data: {
                tag: "breadcrumb",
                payload: i,
                metric: !0
              }
            }));
          }
          return n;
        }
        getCurrentRoute() {
          const e = this.lastActiveSpan || bM(),
            t = e && _M(e),
            i = (t && nv(t).data || {})[JL];
          if (!(!t || !i || !["route", "custom"].includes(i))) return nv(t).description;
        }
        _initializeRecording() {
          this.setInitialState(), this._updateSessionActivity(), this.eventBuffer = bab({
            useCompression: this._options.useCompression,
            workerUrl: this._options.workerUrl
          }), this._removeListeners(), this._addListeners(), this._isEnabled = !0, this._isPaused = !1, this.startRecording();
        }
        _initializeSessionForSampling(e) {
          const t = this._options.errorSampleRate > 0,
            n = mGo({
              sessionIdleExpire: this.timeouts.sessionIdleExpire,
              maxReplayDuration: this._options.maxReplayDuration,
              previousSessionId: e
            }, {
              stickySession: this._options.stickySession,
              sessionSampleRate: this._options.sessionSampleRate,
              allowBuffering: t
            });
          this.session = n;
        }
        _checkSession() {
          if (!this.session) return !1;
          const e = this.session;
          return jCp(e, {
            sessionIdleExpire: this.timeouts.sessionIdleExpire,
            maxReplayDuration: this._options.maxReplayDuration
          }) ? (this._refreshSession(e), !1) : !0;
        }
        async _refreshSession(e) {
          this._isEnabled && (await this.stop({
            reason: "refresh session"
          }), this.initializeSampling(e.id));
        }
        _addListeners() {
          try {
            kL.document.addEventListener("visibilitychange", this._handleVisibilityChange), kL.addEventListener("blur", this._handleWindowBlur), kL.addEventListener("focus", this._handleWindowFocus), kL.addEventListener("keydown", this._handleKeyboardEvent), this.clickDetector && this.clickDetector.addListeners(), this._hasInitializedCoreListeners || (_cb(this), this._hasInitializedCoreListeners = !0);
          } catch (e) {
            this.handleException(e);
          }
          this._performanceCleanupCallback = fab(this);
        }
        _removeListeners() {
          try {
            kL.document.removeEventListener("visibilitychange", this._handleVisibilityChange), kL.removeEventListener("blur", this._handleWindowBlur), kL.removeEventListener("focus", this._handleWindowFocus), kL.removeEventListener("keydown", this._handleKeyboardEvent), this.clickDetector && this.clickDetector.removeListeners(), this._performanceCleanupCallback && this._performanceCleanupCallback();
          } catch (e) {
            this.handleException(e);
          }
        }
        _doChangeToBackgroundTasks(e) {
          !this.session || GCp(this.session, {
            maxReplayDuration: this._options.maxReplayDuration,
            sessionIdleExpire: this.timeouts.sessionIdleExpire
          }) || (e && this._createCustomBreadcrumb(e), this.conditionalFlush());
        }
        _doChangeToForegroundTasks(e) {
          if (!this.session) return;
          if (!this.checkAndHandleExpiredSession()) {
            Py && Ly.log("Document has become active, but session has expired");
            return;
          }
          e && this._createCustomBreadcrumb(e);
        }
        _updateUserActivity(e = Date.now()) {
          this._lastActivity = e;
        }
        _updateSessionActivity(e = Date.now()) {
          this.session && (this.session.lastActivity = e, this._maybeSaveSession());
        }
        _createCustomBreadcrumb(e) {
          this.addUpdate(() => {
            this.throttledAddEvent({
              type: $C.Custom,
              timestamp: e.timestamp || 0,
              data: {
                tag: "breadcrumb",
                payload: e
              }
            });
          });
        }
        _addPerformanceEntries() {
          let e = aab(this.performanceEntries).concat(this.replayPerformanceEntries);
          if (this.performanceEntries = [], this.replayPerformanceEntries = [], this._requiresManualStart) {
            const t = this._context.initialTimestamp / 1e3;
            e = e.filter(n => n.start >= t);
          }
          return Promise.all(tmr(this, e));
        }
        _clearContext() {
          this._context.errorIds.clear(), this._context.traceIds.clear(), this._context.urls = [];
        }
        _updateInitialTimestampFromEventBuffer() {
          const {
            session: e,
            eventBuffer: t
          } = this;
          if (!e || !t || this._requiresManualStart || e.segmentId) return;
          const n = t.getEarliestTimestamp();
          n && n < this._context.initialTimestamp && (this._context.initialTimestamp = n);
        }
        _popEventContext() {
          const e = {
            initialTimestamp: this._context.initialTimestamp,
            initialUrl: this._context.initialUrl,
            errorIds: Array.from(this._context.errorIds),
            traceIds: Array.from(this._context.traceIds),
            urls: this._context.urls
          };
          return this._clearContext(), e;
        }
        async _runFlush() {
          const e = this.getSessionId();
          if (!this.session || !this.eventBuffer || !e) {
            Py && Ly.error("No session or eventBuffer found to flush.");
            return;
          }
          if (await this._addPerformanceEntries(), !!this.eventBuffer?.hasEvents && (await bcb(this), !!this.eventBuffer && e === this.getSessionId())) try {
            this._updateInitialTimestampFromEventBuffer();
            const t = Date.now();
            if (t - this._context.initialTimestamp > this._options.maxReplayDuration + 3e4) throw new Error("Session is too long, not sending replay");
            const n = this._popEventContext(),
              i = this.session.segmentId++;
            this._maybeSaveSession();
            const r = await this.eventBuffer.finish();
            await t0p({
              replayId: e,
              recordingData: r,
              segmentId: i,
              eventContext: n,
              session: this.session,
              timestamp: t,
              onError: s => this.handleException(s)
            });
          } catch (t) {
            this.handleException(t), this.stop({
              reason: "sendReplay"
            });
            const n = Gu();
            if (n) {
              const i = t instanceof hmr ? "ratelimit_backoff" : "send_error";
              n.recordDroppedEvent(i, "replay");
            }
          }
        }
        async _flush({
          force: e = !1
        } = {}) {
          if (!this._isEnabled && !e) return;
          if (!this.checkAndHandleExpiredSession()) {
            Py && Ly.error("Attempting to finish replay event after session expired.");
            return;
          }
          if (!this.session) return;
          const t = this.session.started,
            i = Date.now() - t;
          this._debouncedFlush.cancel();
          const r = i < this._options.minReplayDuration,
            s = i > this._options.maxReplayDuration + 5e3;
          if (r || s) {
            Py && Ly.log(`Session duration (${Math.floor(i / 1e3)}s) is too ${r ? "short" : "long"}, not sending replay.`), r && this._debouncedFlush();
            return;
          }
          const o = this.eventBuffer;
          o && this.session.segmentId === 0 && !o.hasCheckout && Py && Ly.log("Flushing initial segment without checkout.");
          const a = !!this._flushLock;
          this._flushLock || (this._flushLock = this._runFlush());
          try {
            await this._flushLock;
          } catch (c) {
            this.handleException(c);
          } finally {
            this._flushLock = void 0, a && this._debouncedFlush();
          }
        }
        _maybeSaveSession() {
          this.session && this._options.stickySession && emr(this.session);
        }
        _onMutationHandler(e) {
          const {
            ignoreMutations: t
          } = this._options._experiments;
          if (t?.length && e.some(o => {
            const a = Ecb(o.target),
              c = t.join(",");
            return a?.matches(c);
          })) return !1;
          const n = e.length,
            i = this._options.mutationLimit,
            r = this._options.mutationBreadcrumbLimit,
            s = i && n > i;
          if (n > r || s) {
            const o = U2e({
              category: "replay.mutations",
              data: {
                count: n,
                limit: s
              }
            });
            this._createCustomBreadcrumb(o);
          }
          return s ? (this.stop({
            reason: "mutationLimit",
            forceFlush: this.recordingMode === "session"
          }), !1) : !0;
        }
      }, OGo = 'img,image,svg,video,object,picture,embed,map,audio,link[rel="icon"],link[rel="apple-touch-icon"]', J0p = ["content-length", "content-type", "accept"], FGo = !1, e1p = e => new t1p(e), t1p = class {
        constructor({
          flushMinDelay: e = o0p,
          flushMaxDelay: t = a0p,
          minReplayDuration: n = p0p,
          maxReplayDuration: i = yGo,
          stickySession: r = !0,
          useCompression: s = !0,
          workerUrl: o,
          _experiments: a = {},
          maskAllText: c = !0,
          maskAllInputs: l = !0,
          blockAllMedia: u = !0,
          mutationBreadcrumbLimit: h = 750,
          mutationLimit: p = 1e4,
          slowClickTimeout: g = 7e3,
          slowClickIgnoreSelectors: f = [],
          networkDetailAllowUrls: v = [],
          networkDetailDenyUrls: b = [],
          networkCaptureBodies: y = !0,
          networkRequestHeaders: w = [],
          networkResponseHeaders: E = [],
          mask: x = [],
          maskAttributes: A = ["title", "placeholder", "aria-label"],
          unmask: M = [],
          block: D = [],
          unblock: L = [],
          ignore: O = [],
          maskFn: F,
          beforeAddRecordingEvent: H,
          beforeErrorSampling: B,
          onError: G
        } = {}) {
          this.name = "Replay";
          const j = Dcb({
            mask: x,
            unmask: M,
            block: D,
            unblock: L,
            ignore: O
          });
          if (this._recordingOptions = {
            maskAllInputs: l,
            maskAllText: c,
            maskInputOptions: {
              password: !0
            },
            maskTextFn: F,
            maskInputFn: F,
            maskAttributeFn: (q, z, Y) => Pcb({
              maskAttributes: A,
              maskAllText: c,
              privacyOptions: j,
              key: q,
              value: z,
              el: Y
            }),
            ...j,
            slimDOMOptions: "all",
            inlineStylesheet: !0,
            inlineImages: !1,
            collectFonts: !0,
            errorHandler: q => {
              try {
                q.__rrweb__ = !0;
              } catch {}
            },
            recordCrossOriginIframes: !!a.recordCrossOriginIframes
          }, this._initialOptions = {
            flushMinDelay: e,
            flushMaxDelay: t,
            minReplayDuration: Math.min(n, m0p),
            maxReplayDuration: Math.min(i, yGo),
            stickySession: r,
            useCompression: s,
            workerUrl: o,
            blockAllMedia: u,
            maskAllInputs: l,
            maskAllText: c,
            mutationBreadcrumbLimit: h,
            mutationLimit: p,
            slowClickTimeout: g,
            slowClickIgnoreSelectors: f,
            networkDetailAllowUrls: v,
            networkDetailDenyUrls: b,
            networkCaptureBodies: y,
            networkRequestHeaders: n0p(w),
            networkResponseHeaders: n0p(E),
            beforeAddRecordingEvent: H,
            beforeErrorSampling: B,
            onError: G,
            _experiments: a
          }, this._initialOptions.blockAllMedia && (this._recordingOptions.blockSelector = this._recordingOptions.blockSelector ? `${this._recordingOptions.blockSelector},${OGo}` : OGo, this._recordingOptions.ignoreCSSAttributes = new Set(["background-image"])), this._isInitialized && fvn()) throw new Error("Multiple Sentry Session Replay instances are not supported");
          this._isInitialized = !0;
        }
        get _isInitialized() {
          return FGo;
        }
        set _isInitialized(e) {
          FGo = e;
        }
        afterAllSetup(e) {
          !fvn() || this._replay || (this._setup(e), this._initialize(e));
        }
        start() {
          this._replay && this._replay.start();
        }
        startBuffering() {
          this._replay && this._replay.startBuffering();
        }
        stop() {
          return this._replay ? this._replay.stop({
            forceFlush: this._replay.recordingMode === "session"
          }) : Promise.resolve();
        }
        flush(e) {
          return this._replay ? this._replay.isEnabled() ? this._replay.sendBufferedReplayOrFlush(e) : (this._replay.start(), Promise.resolve()) : Promise.resolve();
        }
        getReplayId(e) {
          if (this._replay?.isEnabled()) return this._replay.getSessionId(e);
        }
        getRecordingMode() {
          if (this._replay?.isEnabled()) return this._replay.recordingMode;
        }
        _initialize(e) {
          this._replay && (this._maybeLoadFromReplayCanvasIntegration(e), this._replay.initializeSampling());
        }
        _setup(e) {
          const t = Lcb(this._initialOptions, e);
          this._replay = new Q0p({
            options: t,
            recordingOptions: this._recordingOptions
          });
        }
        _maybeLoadFromReplayCanvasIntegration(e) {
          try {
            const t = e.getIntegrationByName("ReplayCanvas");
            if (!t) return;
            this._replay._canvas = t.getOptions();
          } catch {}
        }
      };