ODe = tRw(), tdt.mirror = ODe, tdt.takeFullSnapshot = URw, (function (t) {
        t[t.NotStarted = 0] = "NotStarted", t[t.Running = 1] = "Running", t[t.Stopped = 2] = "Stopped";
      })(TEv || (TEv = {})), EEv = 3, IEv = 5, xEv = "button,a", AEv = new Set([ow.Mutation, ow.StyleSheetRule, ow.StyleDeclaration, ow.AdoptedStyleSheet, ow.CanvasMutation, ow.Selection, ow.MediaInteraction]), REv = class {
        constructor(t, e, n = m4i) {
          this._lastMutation = 0, this._lastScroll = 0, this._clicks = [], this._timeout = e.timeout / 1e3, this._threshold = e.threshold / 1e3, this._scrollTimeout = e.scrollTimeout / 1e3, this._replay = t, this._ignoreSelector = e.ignoreSelector, this._addBreadcrumbEvent = n;
        }
        addListeners() {
          const t = HRw(() => {
            this._lastMutation = ETv();
          });
          this._teardown = () => {
            t(), this._clicks = [], this._lastMutation = 0, this._lastScroll = 0;
          };
        }
        removeListeners() {
          this._teardown && this._teardown(), this._checkClickTimeout && clearTimeout(this._checkClickTimeout);
        }
        handleClick(t, e) {
          if (qRw(e, this._ignoreSelector) || !zRw(t)) return;
          const n = {
            timestamp: jJl(t.timestamp),
            clickBreadcrumb: t,
            clickCount: 0,
            node: e
          };
          this._clicks.some(i => i.node === n.node && Math.abs(i.timestamp - n.timestamp) < 1) || (this._clicks.push(n), this._clicks.length === 1 && this._scheduleCheckClicks());
        }
        registerMutation(t = Date.now()) {
          this._lastMutation = jJl(t);
        }
        registerScroll(t = Date.now()) {
          this._lastScroll = jJl(t);
        }
        registerClick(t) {
          const e = wTv(t);
          this._handleMultiClick(e);
        }
        _handleMultiClick(t) {
          this._getClicks(t).forEach(e => {
            e.clickCount++;
          });
        }
        _getClicks(t) {
          return this._clicks.filter(e => e.node === t);
        }
        _checkClicks() {
          const t = [],
            e = ETv();
          this._clicks.forEach(n => {
            !n.mutationAfter && this._lastMutation && (n.mutationAfter = n.timestamp <= this._lastMutation ? this._lastMutation - n.timestamp : void 0), !n.scrollAfter && this._lastScroll && (n.scrollAfter = n.timestamp <= this._lastScroll ? this._lastScroll - n.timestamp : void 0), n.timestamp + this._timeout <= e && t.push(n);
          });
          for (const n of t) {
            const i = this._clicks.indexOf(n);
            i > -1 && (this._generateBreadcrumbs(n), this._clicks.splice(i, 1));
          }
          this._clicks.length && this._scheduleCheckClicks();
        }
        _generateBreadcrumbs(t) {
          const e = this._replay,
            n = t.scrollAfter && t.scrollAfter <= this._scrollTimeout,
            i = t.mutationAfter && t.mutationAfter <= this._threshold,
            r = !n && !i,
            {
              clickCount: s,
              clickBreadcrumb: o
            } = t;
          if (r) {
            const a = Math.min(t.mutationAfter || this._timeout, this._timeout) * 1e3,
              l = a < this._timeout * 1e3 ? "mutation" : "timeout",
              c = {
                type: "default",
                message: o.message,
                timestamp: o.timestamp,
                category: "ui.slowClickDetected",
                data: {
                  ...o.data,
                  url: y5.location.href,
                  route: e.getCurrentRoute(),
                  timeAfterClickMs: a,
                  endReason: l,
                  clickCount: s || 1
                }
              };
            this._addBreadcrumbEvent(e, c);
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
                url: y5.location.href,
                route: e.getCurrentRoute(),
                clickCount: s,
                metric: !0
              }
            };
            this._addBreadcrumbEvent(e, a);
          }
        }
        _scheduleCheckClicks() {
          this._checkClickTimeout && clearTimeout(this._checkClickTimeout), this._checkClickTimeout = rei(() => this._checkClicks(), 1e3);
        }
      }, PEv = ["A", "BUTTON", "INPUT"], vPs = (t => (t[t.Document = 0] = "Document", t[t.DocumentType = 1] = "DocumentType", t[t.Element = 2] = "Element", t[t.Text = 3] = "Text", t[t.CDATA = 4] = "CDATA", t[t.Comment = 5] = "Comment", t))(vPs || {}), MEv = new Set(["id", "class", "aria-label", "role", "name", "alt", "title", "data-test-id", "data-testid", "disabled", "aria-disabled", "data-sentry-component"]), DEv = t => e => {
        if (!t.isEnabled()) return;
        const n = QRw(e);
        if (!n) return;
        const i = e.name === "click",
          r = i ? e.event : void 0;
        i && t.clickDetector && r?.target && !r.altKey && !r.metaKey && !r.ctrlKey && !r.shiftKey && GRw(t.clickDetector, n, CTv(e.event)), m4i(t, n);
      }, NEv = {
        resource: a2w,
        paint: s2w,
        navigation: o2w
      }, a0 = typeof __SENTRY_DEBUG__ > "u" || __SENTRY_DEBUG__, LEv = 'var t=Uint8Array,n=Uint16Array,r=Int32Array,e=new t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),i=new t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(t,e){for(var i=new n(31),s=0;s<31;++s)i[s]=e+=1<<t[s-1];var a=new r(i[30]);for(s=1;s<30;++s)for(var o=i[s];o<i[s+1];++o)a[o]=o-i[s]<<5|s;return{b:i,r:a}},o=a(e,2),h=o.b,f=o.r;h[28]=258,f[258]=28;for(var l=a(i,0).r,u=new n(32768),c=0;c<32768;++c){var v=(43690&c)>>1|(21845&c)<<1;v=(61680&(v=(52428&v)>>2|(13107&v)<<2))>>4|(3855&v)<<4,u[c]=((65280&v)>>8|(255&v)<<8)>>1}var d=function(t,r,e){for(var i=t.length,s=0,a=new n(r);s<i;++s)t[s]&&++a[t[s]-1];var o,h=new n(r);for(s=1;s<r;++s)h[s]=h[s-1]+a[s-1]<<1;if(e){o=new n(1<<r);var f=15-r;for(s=0;s<i;++s)if(t[s])for(var l=s<<4|t[s],c=r-t[s],v=h[t[s]-1]++<<c,d=v|(1<<c)-1;v<=d;++v)o[u[v]>>f]=l}else for(o=new n(i),s=0;s<i;++s)t[s]&&(o[s]=u[h[t[s]-1]++]>>15-t[s]);return o},p=new t(288);for(c=0;c<144;++c)p[c]=8;for(c=144;c<256;++c)p[c]=9;for(c=256;c<280;++c)p[c]=7;for(c=280;c<288;++c)p[c]=8;var g=new t(32);for(c=0;c<32;++c)g[c]=5;var w=d(p,9,0),y=d(g,5,0),m=function(t){return(t+7)/8|0},b=function(n,r,e){return(null==e||e>n.length)&&(e=n.length),new t(n.subarray(r,e))},M=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],E=function(t,n,r){var e=new Error(n||M[t]);if(e.code=t,Error.captureStackTrace&&Error.captureStackTrace(e,E),!r)throw e;return e},z=function(t,n,r){r<<=7&n;var e=n/8|0;t[e]|=r,t[e+1]|=r>>8},_=function(t,n,r){r<<=7&n;var e=n/8|0;t[e]|=r,t[e+1]|=r>>8,t[e+2]|=r>>16},x=function(r,e){for(var i=[],s=0;s<r.length;++s)r[s]&&i.push({s:s,f:r[s]});var a=i.length,o=i.slice();if(!a)return{t:F,l:0};if(1==a){var h=new t(i[0].s+1);return h[i[0].s]=1,{t:h,l:1}}i.sort(function(t,n){return t.f-n.f}),i.push({s:-1,f:25001});var f=i[0],l=i[1],u=0,c=1,v=2;for(i[0]={s:-1,f:f.f+l.f,l:f,r:l};c!=a-1;)f=i[i[u].f<i[v].f?u++:v++],l=i[u!=c&&i[u].f<i[v].f?u++:v++],i[c++]={s:-1,f:f.f+l.f,l:f,r:l};var d=o[0].s;for(s=1;s<a;++s)o[s].s>d&&(d=o[s].s);var p=new n(d+1),g=A(i[c-1],p,0);if(g>e){s=0;var w=0,y=g-e,m=1<<y;for(o.sort(function(t,n){return p[n.s]-p[t.s]||t.f-n.f});s<a;++s){var b=o[s].s;if(!(p[b]>e))break;w+=m-(1<<g-p[b]),p[b]=e}for(w>>=y;w>0;){var M=o[s].s;p[M]<e?w-=1<<e-p[M]++-1:++s}for(;s>=0&&w;--s){var E=o[s].s;p[E]==e&&(--p[E],++w)}g=e}return{t:new t(p),l:g}},A=function(t,n,r){return-1==t.s?Math.max(A(t.l,n,r+1),A(t.r,n,r+1)):n[t.s]=r},D=function(t){for(var r=t.length;r&&!t[--r];);for(var e=new n(++r),i=0,s=t[0],a=1,o=function(t){e[i++]=t},h=1;h<=r;++h)if(t[h]==s&&h!=r)++a;else{if(!s&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(s),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(s);a=1,s=t[h]}return{c:e.subarray(0,i),n:r}},T=function(t,n){for(var r=0,e=0;e<n.length;++e)r+=t[e]*n[e];return r},k=function(t,n,r){var e=r.length,i=m(n+2);t[i]=255&e,t[i+1]=e>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var s=0;s<e;++s)t[i+s+4]=r[s];return 8*(i+4+e)},U=function(t,r,a,o,h,f,l,u,c,v,m){z(r,m++,a),++h[256];for(var b=x(h,15),M=b.t,E=b.l,A=x(f,15),U=A.t,C=A.l,F=D(M),I=F.c,S=F.n,L=D(U),O=L.c,j=L.n,q=new n(19),B=0;B<I.length;++B)++q[31&I[B]];for(B=0;B<O.length;++B)++q[31&O[B]];for(var G=x(q,7),H=G.t,J=G.l,K=19;K>4&&!H[s[K-1]];--K);var N,P,Q,R,V=v+5<<3,W=T(h,p)+T(f,g)+l,X=T(h,M)+T(f,U)+l+14+3*K+T(q,H)+2*q[16]+3*q[17]+7*q[18];if(c>=0&&V<=W&&V<=X)return k(r,m,t.subarray(c,c+v));if(z(r,m,1+(X<W)),m+=2,X<W){N=d(M,E,0),P=M,Q=d(U,C,0),R=U;var Y=d(H,J,0);z(r,m,S-257),z(r,m+5,j-1),z(r,m+10,K-4),m+=14;for(B=0;B<K;++B)z(r,m+3*B,H[s[B]]);m+=3*K;for(var Z=[I,O],$=0;$<2;++$){var tt=Z[$];for(B=0;B<tt.length;++B){var nt=31&tt[B];z(r,m,Y[nt]),m+=H[nt],nt>15&&(z(r,m,tt[B]>>5&127),m+=tt[B]>>12)}}}else N=w,P=p,Q=y,R=g;for(B=0;B<u;++B){var rt=o[B];if(rt>255){_(r,m,N[(nt=rt>>18&31)+257]),m+=P[nt+257],nt>7&&(z(r,m,rt>>23&31),m+=e[nt]);var et=31&rt;_(r,m,Q[et]),m+=R[et],et>3&&(_(r,m,rt>>5&8191),m+=i[et])}else _(r,m,N[rt]),m+=P[rt]}return _(r,m,N[256]),m+P[256]},C=new r([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),F=new t(0),I=function(){for(var t=new Int32Array(256),n=0;n<256;++n){for(var r=n,e=9;--e;)r=(1&r&&-306674912)^r>>>1;t[n]=r}return t}(),S=function(){var t=1,n=0;return{p:function(r){for(var e=t,i=n,s=0|r.length,a=0;a!=s;){for(var o=Math.min(a+2655,s);a<o;++a)i+=e+=r[a];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,n=i},d:function(){return(255&(t%=65521))<<24|(65280&t)<<8|(255&(n%=65521))<<8|n>>8}}},L=function(s,a,o,h,u){if(!u&&(u={l:1},a.dictionary)){var c=a.dictionary.subarray(-32768),v=new t(c.length+s.length);v.set(c),v.set(s,c.length),s=v,u.w=c.length}return function(s,a,o,h,u,c){var v=c.z||s.length,d=new t(h+v+5*(1+Math.ceil(v/7e3))+u),p=d.subarray(h,d.length-u),g=c.l,w=7&(c.r||0);if(a){w&&(p[0]=c.r>>3);for(var y=C[a-1],M=y>>13,E=8191&y,z=(1<<o)-1,_=c.p||new n(32768),x=c.h||new n(z+1),A=Math.ceil(o/3),D=2*A,T=function(t){return(s[t]^s[t+1]<<A^s[t+2]<<D)&z},F=new r(25e3),I=new n(288),S=new n(32),L=0,O=0,j=c.i||0,q=0,B=c.w||0,G=0;j+2<v;++j){var H=T(j),J=32767&j,K=x[H];if(_[J]=K,x[H]=J,B<=j){var N=v-j;if((L>7e3||q>24576)&&(N>423||!g)){w=U(s,p,0,F,I,S,O,q,G,j-G,w),q=L=O=0,G=j;for(var P=0;P<286;++P)I[P]=0;for(P=0;P<30;++P)S[P]=0}var Q=2,R=0,V=E,W=J-K&32767;if(N>2&&H==T(j-W))for(var X=Math.min(M,N)-1,Y=Math.min(32767,j),Z=Math.min(258,N);W<=Y&&--V&&J!=K;){if(s[j+Q]==s[j+Q-W]){for(var $=0;$<Z&&s[j+$]==s[j+$-W];++$);if($>Q){if(Q=$,R=W,$>X)break;var tt=Math.min(W,$-2),nt=0;for(P=0;P<tt;++P){var rt=j-W+P&32767,et=rt-_[rt]&32767;et>nt&&(nt=et,K=rt)}}}W+=(J=K)-(K=_[J])&32767}if(R){F[q++]=268435456|f[Q]<<18|l[R];var it=31&f[Q],st=31&l[R];O+=e[it]+i[st],++I[257+it],++S[st],B=j+Q,++L}else F[q++]=s[j],++I[s[j]]}}for(j=Math.max(j,B);j<v;++j)F[q++]=s[j],++I[s[j]];w=U(s,p,g,F,I,S,O,q,G,j-G,w),g||(c.r=7&w|p[w/8|0]<<3,w-=7,c.h=x,c.p=_,c.i=j,c.w=B)}else{for(j=c.w||0;j<v+g;j+=65535){var at=j+65535;at>=v&&(p[w/8|0]=g,at=v),w=k(p,w+1,s.subarray(j,at))}c.i=v}return b(d,0,h+m(w)+u)}(s,null==a.level?6:a.level,null==a.mem?u.l?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(s.length)))):20:12+a.mem,o,h,u)},O=function(t,n,r){for(;r;++n)t[n]=r,r>>>=8},j=function(){function n(n,r){if("function"==typeof n&&(r=n,n={}),this.ondata=r,this.o=n||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new t(98304),this.o.dictionary){var e=this.o.dictionary.subarray(-32768);this.b.set(e,32768-e.length),this.s.i=32768-e.length}}return n.prototype.p=function(t,n){this.ondata(L(t,this.o,0,0,this.s),n)},n.prototype.push=function(n,r){this.ondata||E(5),this.s.l&&E(4);var e=n.length+this.s.z;if(e>this.b.length){if(e>2*this.b.length-32768){var i=new t(-32768&e);i.set(this.b.subarray(0,this.s.z)),this.b=i}var s=this.b.length-this.s.z;this.b.set(n.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(n.subarray(s),32768),this.s.z=n.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(n,this.s.z),this.s.z+=n.length;this.s.l=1&r,(this.s.z>this.s.w+8191||r)&&(this.p(this.b,r||!1),this.s.w=this.s.i,this.s.i-=2)},n.prototype.flush=function(){this.ondata||E(5),this.s.l&&E(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},n}();function q(t,n){n||(n={});var r=function(){var t=-1;return{p:function(n){for(var r=t,e=0;e<n.length;++e)r=I[255&r^n[e]]^r>>>8;t=r},d:function(){return~t}}}(),e=t.length;r.p(t);var i,s=L(t,n,10+((i=n).filename?i.filename.length+1:0),8),a=s.length;return function(t,n){var r=n.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=n.level<2?4:9==n.level?2:0,t[9]=3,0!=n.mtime&&O(t,4,Math.floor(new Date(n.mtime||Date.now())/1e3)),r){t[3]=8;for(var e=0;e<=r.length;++e)t[e+10]=r.charCodeAt(e)}}(s,n),O(s,a-8,r.d()),O(s,a-4,e),s}var B=function(){function t(t,n){this.c=S(),this.v=1,j.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),j.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=L(t,this.o,this.v&&(this.o.dictionary?6:2),n&&4,this.s);this.v&&(function(t,n){var r=n.level,e=0==r?0:r<6?1:9==r?3:2;if(t[0]=120,t[1]=e<<6|(n.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,n.dictionary){var i=S();i.p(n.dictionary),O(t,2,i.d())}}(r,this.o),this.v=0),n&&O(r,r.length-4,this.c.d()),this.ondata(r,n)},t.prototype.flush=function(){j.prototype.flush.call(this)},t}(),G="undefined"!=typeof TextEncoder&&new TextEncoder,H="undefined"!=typeof TextDecoder&&new TextDecoder;try{H.decode(F,{stream:!0})}catch(t){}var J=function(){function t(t){this.ondata=t}return t.prototype.push=function(t,n){this.ondata||E(5),this.d&&E(4),this.ondata(K(t),this.d=n||!1)},t}();function K(n,r){if(G)return G.encode(n);for(var e=n.length,i=new t(n.length+(n.length>>1)),s=0,a=function(t){i[s++]=t},o=0;o<e;++o){if(s+5>i.length){var h=new t(s+8+(e-o<<1));h.set(i),i=h}var f=n.charCodeAt(o);f<128||r?a(f):f<2048?(a(192|f>>6),a(128|63&f)):f>55295&&f<57344?(a(240|(f=65536+(1047552&f)|1023&n.charCodeAt(++o))>>18),a(128|f>>12&63),a(128|f>>6&63),a(128|63&f)):(a(224|f>>12),a(128|f>>6&63),a(128|63&f))}return b(i,0,s)}const N=new class{constructor(){this._init()}clear(){this._init()}addEvent(t){if(!t)throw new Error("Adding invalid event");const n=this._hasEvents?",":"";this.stream.push(n+t),this._hasEvents=!0}finish(){this.stream.push("]",!0);const t=function(t){let n=0;for(const r of t)n+=r.length;const r=new Uint8Array(n);for(let n=0,e=0,i=t.length;n<i;n++){const i=t[n];r.set(i,e),e+=i.length}return r}(this._deflatedData);return this._init(),t}_init(){this._hasEvents=!1,this._deflatedData=[],this.deflate=new B,this.deflate.ondata=(t,n)=>{this._deflatedData.push(t)},this.stream=new J((t,n)=>{this.deflate.push(t,n)}),this.stream.push("[")}},P={clear:()=>{N.clear()},addEvent:t=>N.addEvent(t),finish:()=>N.finish(),compress:t=>function(t){return q(K(t))}(t)};addEventListener("message",function(t){const n=t.data.method,r=t.data.id,e=t.data.arg;if(n in P&&"function"==typeof P[n])try{const t=P[n](e);postMessage({id:r,method:n,success:!0,response:t})}catch(t){postMessage({id:r,method:n,success:!1,response:t.message}),console.error(t)}}),postMessage({id:void 0,method:"init",success:!0,response:void 0});', uec = ["log", "warn", "error"], y4i = "[Replay] ", l0 = m2w(), _Ps = class extends Error {
        constructor() {
          super(`Event buffer exceeded maximum size of ${mPs}.`);
        }
      }, dec = class {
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
        async addEvent(t) {
          const e = JSON.stringify(t).length;
          if (this._totalSize += e, this._totalSize > mPs) throw new _Ps();
          this.events.push(t);
        }
        finish() {
          return new Promise(t => {
            const e = this.events;
            this.clear(), t(JSON.stringify(e));
          });
        }
        clear() {
          this.events = [], this._totalSize = 0, this.hasCheckout = !1;
        }
        getEarliestTimestamp() {
          const t = this.events.map(e => e.timestamp).sort()[0];
          return t ? UJl(t) : null;
        }
      }, OEv = class {
        constructor(t) {
          this._worker = t, this._id = 0, this._pending = new Map(), this._onMessage = ({
            data: e
          }) => {
            const n = e;
            if (typeof n.id != "number") return;
            const i = this._pending.get(n.id);
            if (!(!i || i.method !== n.method)) {
              if (this._pending.delete(n.id), !n.success) {
                a0 && l0.error("Error in compression worker: ", n.response), i.reject(new Error("Error in compression worker"));
                return;
              }
              i.resolve(n.response);
            }
          }, this._worker.addEventListener("message", this._onMessage);
        }
        ensureReady() {
          return this._ensureReadyPromise ? this._ensureReadyPromise : (this._ensureReadyPromise = new Promise((t, e) => {
            this._worker.addEventListener("message", ({
              data: n
            }) => {
              n.success ? t() : e();
            }, {
              once: !0
            }), this._worker.addEventListener("error", n => {
              e(n);
            }, {
              once: !0
            });
          }), this._ensureReadyPromise);
        }
        destroy() {
          a0 && l0.log("Destroying compression worker"), this._worker.removeEventListener("message", this._onMessage), this._pending.forEach(t => t.reject(new Error("Worker destroyed"))), this._pending.clear(), this._worker.terminate();
        }
        postMessage(t, e) {
          const n = this._getAndIncrementId();
          return new Promise((i, r) => {
            this._pending.set(n, {
              method: t,
              resolve: i,
              reject: r
            });
            try {
              this._worker.postMessage({
                id: n,
                method: t,
                arg: e
              });
            } catch (s) {
              this._pending.delete(n), r(s);
            }
          });
        }
        _getAndIncrementId() {
          return this._id++;
        }
      }, FEv = class {
        constructor(t) {
          this._worker = new OEv(t), this._earliestTimestamp = null, this._totalSize = 0, this.hasCheckout = !1, this.waitForCheckout = !1;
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
        addEvent(t) {
          const e = UJl(t.timestamp);
          (!this._earliestTimestamp || e < this._earliestTimestamp) && (this._earliestTimestamp = e);
          const n = JSON.stringify(t);
          return this._totalSize += n.length, this._totalSize > mPs ? Promise.reject(new _Ps()) : this._sendEventToWorker(n);
        }
        finish() {
          return this._finishRequest();
        }
        clear() {
          this._earliestTimestamp = null, this._totalSize = 0, this.hasCheckout = !1, this._worker.postMessage("clear").then(null, t => {
            a0 && l0.exception(t, 'Sending "clear" message to worker failed', t);
          });
        }
        getEarliestTimestamp() {
          return this._earliestTimestamp;
        }
        _sendEventToWorker(t) {
          return this._worker.postMessage("addEvent", t);
        }
        async _finishRequest() {
          const t = await this._worker.postMessage("finish");
          return this._earliestTimestamp = null, this._totalSize = 0, t;
        }
      }, BEv = class {
        constructor(t) {
          this._fallback = new dec(), this._compression = new FEv(t), this._used = this._fallback, this._ensureWorkerIsLoadedPromise = this._ensureWorkerIsLoaded();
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
        set hasCheckout(t) {
          this._used.hasCheckout = t;
        }
        set waitForCheckout(t) {
          this._used.waitForCheckout = t;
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
        addEvent(t) {
          return this._used.addEvent(t);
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
          } catch (t) {
            a0 && l0.exception(t, "Failed to load the compression worker, falling back to simple buffer");
            return;
          }
          await this._switchToCompressionWorker();
        }
        async _switchToCompressionWorker() {
          const {
              events: t,
              hasCheckout: e,
              waitForCheckout: n
            } = this._fallback,
            i = [];
          for (const r of t) i.push(this._compression.addEvent(r));
          this._compression.hasCheckout = e, this._compression.waitForCheckout = n, this._used = this._compression;
          try {
            await Promise.all(i), this._fallback.clear();
          } catch (r) {
            a0 && l0.exception(r, "Failed to add events when switching buffers.");
          }
        }
      }, S4i = t_.navigator, hec = class extends Error {
        constructor(t) {
          super(`Transport returned status code ${t}`);
        }
      }, bPs = class extends Error {
        constructor(t) {
          super("Rate limit hit"), this.rateLimits = t;
        }
      }, pec = "__THROTTLED", UEv = "__SKIPPED", jEv = class {
        constructor({
          options: t,
          recordingOptions: e
        }) {
          this.eventBuffer = null, this.performanceEntries = [], this.replayPerformanceEntries = [], this.recordingMode = "session", this.timeouts = {
            sessionIdlePause: zTv,
            sessionIdleExpire: VTv
          }, this._lastActivity = Date.now(), this._isEnabled = !1, this._isPaused = !1, this._requiresManualStart = !1, this._hasInitializedCoreListeners = !1, this._context = {
            errorIds: new Set(),
            traceIds: new Set(),
            urls: [],
            initialTimestamp: Date.now(),
            initialUrl: ""
          }, this._recordingOptions = e, this._options = t, this._debouncedFlush = vPw(() => this._flush(), this._options.flushMinDelay, {
            maxWait: this._options.flushMaxDelay
          }), this._throttledAddEvent = IPw((s, o) => w2w(this, s, o), 300, 5);
          const {
              slowClickTimeout: n,
              slowClickIgnoreSelectors: i
            } = this.getOptions(),
            r = n ? {
              threshold: Math.min(JTv, n),
              timeout: n,
              scrollTimeout: eEv,
              ignoreSelector: i ? i.join(",") : ""
            } : void 0;
          if (r && (this.clickDetector = new REv(this, r)), a0) {
            const s = t._experiments;
            l0.setConfig({
              captureExceptions: !!s.captureExceptions,
              traceInternals: !!s.traceInternals
            });
          }
          this._handleVisibilityChange = () => {
            y5.document.visibilityState === "visible" ? this._doChangeToForegroundTasks() : this._doChangeToBackgroundTasks();
          }, this._handleWindowBlur = () => {
            const s = GKe({
              category: "ui.blur"
            });
            this._doChangeToBackgroundTasks(s);
          }, this._handleWindowFocus = () => {
            const s = GKe({
              category: "ui.focus"
            });
            this._doChangeToForegroundTasks(s);
          }, this._handleKeyboardEvent = s => {
            e2w(this, s);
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
        handleException(t) {
          a0 && l0.exception(t), this._options.onError && this._options.onError(t);
        }
        initializeSampling(t) {
          const {
              errorSampleRate: e,
              sessionSampleRate: n
            } = this._options,
            i = e <= 0 && n <= 0;
          if (this._requiresManualStart = i, !i) {
            if (this._initializeSessionForSampling(t), !this.session) {
              a0 && l0.exception(new Error("Unable to initialize and create session"));
              return;
            }
            this.session.sampled !== !1 && (this.recordingMode = this.session.sampled === "buffer" && this.session.segmentId === 0 ? "buffer" : "session", a0 && l0.infoTick(`Starting replay in ${this.recordingMode} mode`), this._initializeRecording());
          }
        }
        start() {
          if (this._isEnabled && this.recordingMode === "session") {
            a0 && l0.log("Recording is already in progress");
            return;
          }
          if (this._isEnabled && this.recordingMode === "buffer") {
            a0 && l0.log("Buffering is in progress, call `flush()` to save the replay");
            return;
          }
          a0 && l0.infoTick("Starting replay in session mode"), this._updateUserActivity();
          const t = zJl({
            maxReplayDuration: this._options.maxReplayDuration,
            sessionIdleExpire: this.timeouts.sessionIdleExpire
          }, {
            stickySession: this._options.stickySession,
            sessionSampleRate: 1,
            allowBuffering: !1
          });
          this.session = t, this.recordingMode = "session", this._initializeRecording();
        }
        startBuffering() {
          if (this._isEnabled) {
            a0 && l0.log("Buffering is in progress, call `flush()` to save the replay");
            return;
          }
          a0 && l0.infoTick("Starting replay in buffer mode");
          const t = zJl({
            sessionIdleExpire: this.timeouts.sessionIdleExpire,
            maxReplayDuration: this._options.maxReplayDuration
          }, {
            stickySession: this._options.stickySession,
            sessionSampleRate: 0,
            allowBuffering: !0
          });
          this.session = t, this.recordingMode = "buffer", this._initializeRecording();
        }
        startRecording() {
          try {
            const t = this._canvas;
            this._stopRecording = tdt({
              ...this._recordingOptions,
              ...(this.recordingMode === "buffer" ? {
                checkoutEveryNms: XTv
              } : this._options._experiments.continuousCheckout && {
                checkoutEveryNms: Math.max(36e4, this._options._experiments.continuousCheckout)
              }),
              emit: bPw(this),
              ..._Pw(),
              onMutation: this._onMutationHandler.bind(this),
              ...(t ? {
                recordCanvas: t.recordCanvas,
                getCanvasManager: t.getCanvasManager,
                sampling: t.sampling,
                dataURLOptions: t.dataURLOptions
              } : {})
            });
          } catch (t) {
            this.handleException(t);
          }
        }
        stopRecording() {
          try {
            return this._stopRecording && (this._stopRecording(), this._stopRecording = void 0), !0;
          } catch (t) {
            return this.handleException(t), !1;
          }
        }
        async stop({
          forceFlush: t = !1,
          reason: e
        } = {}) {
          if (this._isEnabled) {
            this._isEnabled = !1, this.recordingMode = "buffer";
            try {
              a0 && l0.log(`Stopping Replay${e ? ` triggered by ${e}` : ""}`), FTv(), this._removeListeners(), this.stopRecording(), this._debouncedFlush.cancel(), t && (await this._flush({
                force: !0
              })), this.eventBuffer?.destroy(), this.eventBuffer = null, _2w(this);
            } catch (n) {
              this.handleException(n);
            }
          }
        }
        pause() {
          this._isPaused || (this._isPaused = !0, this.stopRecording(), a0 && l0.log("Pausing replay"));
        }
        resume() {
          !this._isPaused || !this._checkSession() || (this._isPaused = !1, this.startRecording(), a0 && l0.log("Resuming replay"));
        }
        async sendBufferedReplayOrFlush({
          continueRecording: t = !0
        } = {}) {
          if (this.recordingMode === "session") return this.flushImmediate();
          const e = Date.now();
          a0 && l0.log("Converting buffer to session"), await this.flushImmediate();
          const n = this.stopRecording();
          !t || !n || this.recordingMode !== "session" && (this.recordingMode = "session", this.session && (this.session.dirty = !1, this._updateUserActivity(e), this._updateSessionActivity(e), this._maybeSaveSession()), this.startRecording());
        }
        addUpdate(t) {
          const e = t();
          this.recordingMode === "buffer" || !this._isEnabled || e !== !0 && this._debouncedFlush();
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
        getSessionId(t) {
          if (!(t && this.session?.sampled === !1)) return this.session?.id;
        }
        checkAndHandleExpiredSession() {
          if (this._lastActivity && qJl(this._lastActivity, this.timeouts.sessionIdlePause) && this.session && this.session.sampled === "session") {
            this.pause();
            return;
          }
          return !!this._checkSession();
        }
        setInitialState() {
          const t = `${y5.location.pathname}${y5.location.hash}${y5.location.search}`,
            e = `${y5.location.origin}${t}`;
          this.performanceEntries = [], this.replayPerformanceEntries = [], this._clearContext(), this._context.initialUrl = e, this._context.initialTimestamp = Date.now(), this._context.urls.push(e);
        }
        throttledAddEvent(t, e) {
          const n = this._throttledAddEvent(t, e);
          if (n === pec) {
            const i = GKe({
              category: "replay.throttled"
            });
            this.addUpdate(() => !VJl(this, {
              type: IEv,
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
          const t = this.lastActiveSpan || HN(),
            e = t && $N(t),
            i = (e && zb(e).data || {})[tF];
          if (!(!e || !i || !["route", "custom"].includes(i))) return zb(e).description;
        }
        _initializeRecording() {
          this.setInitialState(), this._updateSessionActivity(), this.eventBuffer = f2w({
            useCompression: this._options.useCompression,
            workerUrl: this._options.workerUrl
          }), this._removeListeners(), this._addListeners(), this._isEnabled = !0, this._isPaused = !1, this.startRecording();
        }
        _initializeSessionForSampling(t) {
          const e = this._options.errorSampleRate > 0,
            n = zJl({
              sessionIdleExpire: this.timeouts.sessionIdleExpire,
              maxReplayDuration: this._options.maxReplayDuration,
              previousSessionId: t
            }, {
              stickySession: this._options.stickySession,
              sessionSampleRate: this._options.sessionSampleRate,
              allowBuffering: e
            });
          this.session = n;
        }
        _checkSession() {
          if (!this.session) return !1;
          const t = this.session;
          return MTv(t, {
            sessionIdleExpire: this.timeouts.sessionIdleExpire,
            maxReplayDuration: this._options.maxReplayDuration
          }) ? (this._refreshSession(t), !1) : !0;
        }
        async _refreshSession(t) {
          this._isEnabled && (await this.stop({
            reason: "refresh session"
          }), this.initializeSampling(t.id));
        }
        _addListeners() {
          try {
            y5.document.addEventListener("visibilitychange", this._handleVisibilityChange), y5.addEventListener("blur", this._handleWindowBlur), y5.addEventListener("focus", this._handleWindowFocus), y5.addEventListener("keydown", this._handleKeyboardEvent), this.clickDetector && this.clickDetector.addListeners(), this._hasInitializedCoreListeners || (mPw(this), this._hasInitializedCoreListeners = !0);
          } catch (t) {
            this.handleException(t);
          }
          this._performanceCleanupCallback = h2w(this);
        }
        _removeListeners() {
          try {
            y5.document.removeEventListener("visibilitychange", this._handleVisibilityChange), y5.removeEventListener("blur", this._handleWindowBlur), y5.removeEventListener("focus", this._handleWindowFocus), y5.removeEventListener("keydown", this._handleKeyboardEvent), this.clickDetector && this.clickDetector.removeListeners(), this._performanceCleanupCallback && this._performanceCleanupCallback();
          } catch (t) {
            this.handleException(t);
          }
        }
        _doChangeToBackgroundTasks(t) {
          !this.session || PTv(this.session, {
            maxReplayDuration: this._options.maxReplayDuration,
            sessionIdleExpire: this.timeouts.sessionIdleExpire
          }) || (t && this._createCustomBreadcrumb(t), this.conditionalFlush());
        }
        _doChangeToForegroundTasks(t) {
          if (!this.session) return;
          if (!this.checkAndHandleExpiredSession()) {
            a0 && l0.log("Document has become active, but session has expired");
            return;
          }
          t && this._createCustomBreadcrumb(t);
        }
        _updateUserActivity(t = Date.now()) {
          this._lastActivity = t;
        }
        _updateSessionActivity(t = Date.now()) {
          this.session && (this.session.lastActivity = t, this._maybeSaveSession());
        }
        _createCustomBreadcrumb(t) {
          this.addUpdate(() => {
            this.throttledAddEvent({
              type: jE.Custom,
              timestamp: t.timestamp || 0,
              data: {
                tag: "breadcrumb",
                payload: t
              }
            });
          });
        }
        _addPerformanceEntries() {
          let t = i2w(this.performanceEntries).concat(this.replayPerformanceEntries);
          if (this.performanceEntries = [], this.replayPerformanceEntries = [], this._requiresManualStart) {
            const e = this._context.initialTimestamp / 1e3;
            t = t.filter(n => n.start >= e);
          }
          return Promise.all(lPs(this, t));
        }
        _clearContext() {
          this._context.errorIds.clear(), this._context.traceIds.clear(), this._context.urls = [];
        }
        _updateInitialTimestampFromEventBuffer() {
          const {
            session: t,
            eventBuffer: e
          } = this;
          if (!t || !e || this._requiresManualStart || t.segmentId) return;
          const n = e.getEarliestTimestamp();
          n && n < this._context.initialTimestamp && (this._context.initialTimestamp = n);
        }
        _popEventContext() {
          const t = {
            initialTimestamp: this._context.initialTimestamp,
            initialUrl: this._context.initialUrl,
            errorIds: Array.from(this._context.errorIds),
            traceIds: Array.from(this._context.traceIds),
            urls: this._context.urls
          };
          return this._clearContext(), t;
        }
        async _runFlush() {
          const t = this.getSessionId();
          if (!this.session || !this.eventBuffer || !t) {
            a0 && l0.error("No session or eventBuffer found to flush.");
            return;
          }
          if (await this._addPerformanceEntries(), !!this.eventBuffer?.hasEvents && (await fPw(this), !!this.eventBuffer && t === this.getSessionId())) try {
            this._updateInitialTimestampFromEventBuffer();
            const e = Date.now();
            if (e - this._context.initialTimestamp > this._options.maxReplayDuration + 3e4) throw new Error("Session is too long, not sending replay");
            const n = this._popEventContext(),
              i = this.session.segmentId++;
            this._maybeSaveSession();
            const r = await this.eventBuffer.finish();
            await WTv({
              replayId: t,
              recordingData: r,
              segmentId: i,
              eventContext: n,
              session: this.session,
              timestamp: e,
              onError: s => this.handleException(s)
            });
          } catch (e) {
            this.handleException(e), this.stop({
              reason: "sendReplay"
            });
            const n = lh();
            if (n) {
              const i = e instanceof bPs ? "ratelimit_backoff" : "send_error";
              n.recordDroppedEvent(i, "replay");
            }
          }
        }
        async _flush({
          force: t = !1
        } = {}) {
          if (!this._isEnabled && !t) return;
          if (!this.checkAndHandleExpiredSession()) {
            a0 && l0.error("Attempting to finish replay event after session expired.");
            return;
          }
          if (!this.session) return;
          const e = this.session.started,
            i = Date.now() - e;
          this._debouncedFlush.cancel();
          const r = i < this._options.minReplayDuration,
            s = i > this._options.maxReplayDuration + 5e3;
          if (r || s) {
            a0 && l0.log(`Session duration (${Math.floor(i / 1e3)}s) is too ${r ? "short" : "long"}, not sending replay.`), r && this._debouncedFlush();
            return;
          }
          const o = this.eventBuffer;
          o && this.session.segmentId === 0 && !o.hasCheckout && a0 && l0.log("Flushing initial segment without checkout.");
          const a = !!this._flushLock;
          this._flushLock || (this._flushLock = this._runFlush());
          try {
            await this._flushLock;
          } catch (l) {
            this.handleException(l);
          } finally {
            this._flushLock = void 0, a && this._debouncedFlush();
          }
        }
        _maybeSaveSession() {
          this.session && this._options.stickySession && aPs(this.session);
        }
        _onMutationHandler(t) {
          const {
            ignoreMutations: e
          } = this._options._experiments;
          if (e?.length && t.some(o => {
            const a = kPw(o.target),
              l = e.join(",");
            return a?.matches(l);
          })) return !1;
          const n = t.length,
            i = this._options.mutationLimit,
            r = this._options.mutationBreadcrumbLimit,
            s = i && n > i;
          if (n > r || s) {
            const o = GKe({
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
      }, mec = 'img,image,svg,video,object,picture,embed,map,audio,link[rel="icon"],link[rel="apple-touch-icon"]', $Ev = ["content-length", "content-type", "accept"], fec = !1, HEv = t => new WEv(t), WEv = class {
        constructor({
          flushMinDelay: t = KTv,
          flushMaxDelay: e = YTv,
          minReplayDuration: n = tEv,
          maxReplayDuration: i = ZJl,
          stickySession: r = !0,
          useCompression: s = !0,
          workerUrl: o,
          _experiments: a = {},
          maskAllText: l = !0,
          maskAllInputs: c = !0,
          blockAllMedia: u = !0,
          mutationBreadcrumbLimit: d = 750,
          mutationLimit: h = 1e4,
          slowClickTimeout: p = 7e3,
          slowClickIgnoreSelectors: f = [],
          networkDetailAllowUrls: g = [],
          networkDetailDenyUrls: _ = [],
          networkCaptureBodies: b = !0,
          networkRequestHeaders: y = [],
          networkResponseHeaders: S = [],
          mask: k = [],
          maskAttributes: w = ["title", "placeholder", "aria-label"],
          unmask: T = [],
          block: I = [],
          unblock: A = [],
          ignore: P = [],
          maskFn: M,
          beforeAddRecordingEvent: N,
          beforeErrorSampling: O,
          onError: U
        } = {}) {
          this.name = "Replay";
          const j = xPw({
            mask: k,
            unmask: T,
            block: I,
            unblock: A,
            ignore: P
          });
          if (this._recordingOptions = {
            maskAllInputs: c,
            maskAllText: l,
            maskInputOptions: {
              password: !0
            },
            maskTextFn: M,
            maskInputFn: M,
            maskAttributeFn: ($, H, W) => APw({
              maskAttributes: w,
              maskAllText: l,
              privacyOptions: j,
              key: $,
              value: H,
              el: W
            }),
            ...j,
            slimDOMOptions: "all",
            inlineStylesheet: !0,
            inlineImages: !1,
            collectFonts: !0,
            errorHandler: $ => {
              try {
                $.__rrweb__ = !0;
              } catch {}
            },
            recordCrossOriginIframes: !!a.recordCrossOriginIframes
          }, this._initialOptions = {
            flushMinDelay: t,
            flushMaxDelay: e,
            minReplayDuration: Math.min(n, nEv),
            maxReplayDuration: Math.min(i, ZJl),
            stickySession: r,
            useCompression: s,
            workerUrl: o,
            blockAllMedia: u,
            maskAllInputs: c,
            maskAllText: l,
            mutationBreadcrumbLimit: d,
            mutationLimit: h,
            slowClickTimeout: p,
            slowClickIgnoreSelectors: f,
            networkDetailAllowUrls: g,
            networkDetailDenyUrls: _,
            networkCaptureBodies: b,
            networkRequestHeaders: GTv(y),
            networkResponseHeaders: GTv(S),
            beforeAddRecordingEvent: N,
            beforeErrorSampling: O,
            onError: U,
            _experiments: a
          }, this._initialOptions.blockAllMedia && (this._recordingOptions.blockSelector = this._recordingOptions.blockSelector ? `${this._recordingOptions.blockSelector},${mec}` : mec, this._recordingOptions.ignoreCSSAttributes = new Set(["background-image"])), this._isInitialized && zJn()) throw new Error("Multiple Sentry Session Replay instances are not supported");
          this._isInitialized = !0;
        }
        get _isInitialized() {
          return fec;
        }
        set _isInitialized(t) {
          fec = t;
        }
        afterAllSetup(t) {
          !zJn() || this._replay || (this._setup(t), this._initialize(t));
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
        flush(t) {
          return this._replay ? this._replay.isEnabled() ? this._replay.sendBufferedReplayOrFlush(t) : (this._replay.start(), Promise.resolve()) : Promise.resolve();
        }
        getReplayId(t) {
          if (this._replay?.isEnabled()) return this._replay.getSessionId(t);
        }
        getRecordingMode() {
          if (this._replay?.isEnabled()) return this._replay.recordingMode;
        }
        _initialize(t) {
          this._replay && (this._maybeLoadFromReplayCanvasIntegration(t), this._replay.initializeSampling());
        }
        _setup(t) {
          const e = RPw(this._initialOptions, t);
          this._replay = new jEv({
            options: e,
            recordingOptions: this._recordingOptions
          });
        }
        _maybeLoadFromReplayCanvasIntegration(t) {
          try {
            const e = t.getIntegrationByName("ReplayCanvas");
            if (!e) return;
            this._replay._canvas = e.getOptions();
          } catch {}
        }
      };