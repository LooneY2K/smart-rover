(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[695],{287:(e,t,r)=>{"use strict";e.exports=r(7671)},362:(e,t,r)=>{"use strict";r.d(t,{Hl:()=>d});var n=r(7982),a=r(2616),i=r(2304);function o(e,t){let r;return(...n)=>{window.clearTimeout(r),r=window.setTimeout(()=>e(...n),t)}}let s=["x","y","top","bottom","left","right","width","height"];var l=r(8620),c=r(692);function u({ref:e,children:t,fallback:r,resize:l,style:u,gl:d,events:f=n.f,eventSource:p,eventPrefix:h,shadows:m,linear:v,flat:g,legacy:y,orthographic:w,frameloop:b,dpr:E,performance:x,raycaster:S,camera:_,scene:M,onPointerMissed:A,onCreated:T,...C}){a.useMemo(()=>(0,n.e)(i),[]);let O=(0,n.u)(),[L,P]=function({debounce:e,scroll:t,polyfill:r,offsetSize:n}={debounce:0,scroll:!1,offsetSize:!1}){var i,l,c;let u=r||("undefined"==typeof window?class{}:window.ResizeObserver);if(!u)throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");let[d,f]=(0,a.useState)({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),p=(0,a.useRef)({element:null,scrollContainers:null,resizeObserver:null,lastBounds:d,orientationHandler:null}),h=e?"number"==typeof e?e:e.scroll:null,m=e?"number"==typeof e?e:e.resize:null,v=(0,a.useRef)(!1);(0,a.useEffect)(()=>(v.current=!0,()=>void(v.current=!1)));let[g,y,w]=(0,a.useMemo)(()=>{let e=()=>{let e,t;if(!p.current.element)return;let{left:r,top:a,width:i,height:o,bottom:l,right:c,x:u,y:d}=p.current.element.getBoundingClientRect(),h={left:r,top:a,width:i,height:o,bottom:l,right:c,x:u,y:d};p.current.element instanceof HTMLElement&&n&&(h.height=p.current.element.offsetHeight,h.width=p.current.element.offsetWidth),Object.freeze(h),v.current&&(e=p.current.lastBounds,t=h,!s.every(r=>e[r]===t[r]))&&f(p.current.lastBounds=h)};return[e,m?o(e,m):e,h?o(e,h):e]},[f,n,h,m]);function b(){p.current.scrollContainers&&(p.current.scrollContainers.forEach(e=>e.removeEventListener("scroll",w,!0)),p.current.scrollContainers=null),p.current.resizeObserver&&(p.current.resizeObserver.disconnect(),p.current.resizeObserver=null),p.current.orientationHandler&&("orientation"in screen&&"removeEventListener"in screen.orientation?screen.orientation.removeEventListener("change",p.current.orientationHandler):"onorientationchange"in window&&window.removeEventListener("orientationchange",p.current.orientationHandler))}function E(){p.current.element&&(p.current.resizeObserver=new u(w),p.current.resizeObserver.observe(p.current.element),t&&p.current.scrollContainers&&p.current.scrollContainers.forEach(e=>e.addEventListener("scroll",w,{capture:!0,passive:!0})),p.current.orientationHandler=()=>{w()},"orientation"in screen&&"addEventListener"in screen.orientation?screen.orientation.addEventListener("change",p.current.orientationHandler):"onorientationchange"in window&&window.addEventListener("orientationchange",p.current.orientationHandler))}return i=w,l=!!t,(0,a.useEffect)(()=>{if(l)return window.addEventListener("scroll",i,{capture:!0,passive:!0}),()=>void window.removeEventListener("scroll",i,!0)},[i,l]),c=y,(0,a.useEffect)(()=>(window.addEventListener("resize",c),()=>void window.removeEventListener("resize",c)),[c]),(0,a.useEffect)(()=>{b(),E()},[t,w,y]),(0,a.useEffect)(()=>b,[]),[e=>{e&&e!==p.current.element&&(b(),p.current.element=e,p.current.scrollContainers=function e(t){let r=[];if(!t||t===document.body)return r;let{overflow:n,overflowX:a,overflowY:i}=window.getComputedStyle(t);return[n,a,i].some(e=>"auto"===e||"scroll"===e)&&r.push(t),[...r,...e(t.parentElement)]}(e),E())},d,g]}({scroll:!0,debounce:{scroll:50,resize:0},...l}),U=a.useRef(null),R=a.useRef(null);a.useImperativeHandle(e,()=>U.current);let I=(0,n.a)(A),[F,z]=a.useState(!1),[D,k]=a.useState(!1);if(F)throw F;if(D)throw D;let j=a.useRef(null);(0,n.b)(()=>{let e=U.current;P.width>0&&P.height>0&&e&&(j.current||(j.current=(0,n.c)(e)),async function(){await j.current.configure({gl:d,scene:M,events:f,shadows:m,linear:v,flat:g,legacy:y,orthographic:w,frameloop:b,dpr:E,performance:x,raycaster:S,camera:_,size:P,onPointerMissed:(...e)=>null==I.current?void 0:I.current(...e),onCreated:e=>{null==e.events.connect||e.events.connect(p?(0,n.i)(p)?p.current:p:R.current),h&&e.setEvents({compute:(e,t)=>{let r=e[h+"X"],n=e[h+"Y"];t.pointer.set(r/t.size.width*2-1,-(2*(n/t.size.height))+1),t.raycaster.setFromCamera(t.pointer,t.camera)}}),null==T||T(e)}}),j.current.render((0,c.jsx)(O,{children:(0,c.jsx)(n.E,{set:k,children:(0,c.jsx)(a.Suspense,{fallback:(0,c.jsx)(n.B,{set:z}),children:null!=t?t:null})})}))}())}),a.useEffect(()=>{let e=U.current;if(e)return()=>(0,n.d)(e)},[]);let B=p?"none":"auto";return(0,c.jsx)("div",{ref:R,style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",pointerEvents:B,...u},...C,children:(0,c.jsx)("div",{ref:L,style:{width:"100%",height:"100%"},children:(0,c.jsx)("canvas",{ref:U,style:{display:"block"},children:r})})})}function d(e){return(0,c.jsx)(l.Af,{children:(0,c.jsx)(u,{...e})})}r(8724)},366:(e,t,r)=>{"use strict";r.d(t,{DY:()=>o,IU:()=>l,uv:()=>s});let n=[];function a(e,t,r=(e,t)=>e===t){if(e===t)return!0;if(!e||!t)return!1;let n=e.length;if(t.length!==n)return!1;for(let a=0;a<n;a++)if(!r(e[a],t[a]))return!1;return!0}function i(e,t=null,r=!1,o={}){for(let i of(null===t&&(t=[e]),n))if(a(t,i.keys,i.equal)){if(r)return;if(Object.prototype.hasOwnProperty.call(i,"error"))throw i.error;if(Object.prototype.hasOwnProperty.call(i,"response"))return o.lifespan&&o.lifespan>0&&(i.timeout&&clearTimeout(i.timeout),i.timeout=setTimeout(i.remove,o.lifespan)),i.response;if(!r)throw i.promise}let s={keys:t,equal:o.equal,remove:()=>{let e=n.indexOf(s);-1!==e&&n.splice(e,1)},promise:("object"==typeof e&&"function"==typeof e.then?e:e(...t)).then(e=>{s.response=e,o.lifespan&&o.lifespan>0&&(s.timeout=setTimeout(s.remove,o.lifespan))}).catch(e=>s.error=e)};if(n.push(s),!r)throw s.promise}let o=(e,t,r)=>i(e,t,!1,r),s=(e,t,r)=>void i(e,t,!0,r),l=e=>{if(void 0===e||0===e.length)n.splice(0,n.length);else{let t=n.find(t=>a(e,t.keys,t.equal));t&&t.remove()}}},3719:(e,t,r)=>{"use strict";let n;r.d(t,{OH:()=>ey});var a=r(8462),i=r(2616),o=r(7982),s=r(2304),l=r(8384);class c extends s.Mesh{constructor(e,t){var r,n;let a=(e=>e&&e.isCubeTexture)(e),i=Math.floor(Math.log2((null!=(n=a?null==(r=e.image[0])?void 0:r.width:e.image.width)?n:1024)/4)),o=Math.pow(2,i),c=3*Math.max(o,112),u=`
        varying vec3 vWorldPosition;
        void main() 
        {
            vec4 worldPosition = ( modelMatrix * vec4( position, 1.0 ) );
            vWorldPosition = worldPosition.xyz;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        }
        `,d=[a?"#define ENVMAP_TYPE_CUBE":"",`#define CUBEUV_TEXEL_WIDTH ${1/c}`,`#define CUBEUV_TEXEL_HEIGHT ${1/(4*o)}`,`#define CUBEUV_MAX_MIP ${i}.0`].join("\n")+`
        #define ENVMAP_TYPE_CUBE_UV
        varying vec3 vWorldPosition;
        uniform float radius;
        uniform float height;
        uniform float angle;
        #ifdef ENVMAP_TYPE_CUBE
            uniform samplerCube map;
        #else
            uniform sampler2D map;
        #endif
        // From: https://www.shadertoy.com/view/4tsBD7
        float diskIntersectWithBackFaceCulling( vec3 ro, vec3 rd, vec3 c, vec3 n, float r ) 
        {
            float d = dot ( rd, n );
            
            if( d > 0.0 ) { return 1e6; }
            
            vec3  o = ro - c;
            float t = - dot( n, o ) / d;
            vec3  q = o + rd * t;
            
            return ( dot( q, q ) < r * r ) ? t : 1e6;
        }
        // From: https://www.iquilezles.org/www/articles/intersectors/intersectors.htm
        float sphereIntersect( vec3 ro, vec3 rd, vec3 ce, float ra ) 
        {
            vec3 oc = ro - ce;
            float b = dot( oc, rd );
            float c = dot( oc, oc ) - ra * ra;
            float h = b * b - c;
            
            if( h < 0.0 ) { return -1.0; }
            
            h = sqrt( h );
            
            return - b + h;
        }
        vec3 project() 
        {
            vec3 p = normalize( vWorldPosition );
            vec3 camPos = cameraPosition;
            camPos.y -= height;
            float intersection = sphereIntersect( camPos, p, vec3( 0.0 ), radius );
            if( intersection > 0.0 ) {
                
                vec3 h = vec3( 0.0, - height, 0.0 );
                float intersection2 = diskIntersectWithBackFaceCulling( camPos, p, h, vec3( 0.0, 1.0, 0.0 ), radius );
                p = ( camPos + min( intersection, intersection2 ) * p ) / radius;
            } else {
                p = vec3( 0.0, 1.0, 0.0 );
            }
            return p;
        }
        #include <common>
        #include <cube_uv_reflection_fragment>
        void main() 
        {
            vec3 projectedWorldPosition = project();
            
            #ifdef ENVMAP_TYPE_CUBE
                vec3 outcolor = textureCube( map, projectedWorldPosition ).rgb;
            #else
                vec3 direction = normalize( projectedWorldPosition );
                vec2 uv = equirectUv( direction );
                vec3 outcolor = texture2D( map, uv ).rgb;
            #endif
            gl_FragColor = vec4( outcolor, 1.0 );
            #include <tonemapping_fragment>
            #include <${l.r>=154?"colorspace_fragment":"encodings_fragment"}>
        }
        `,f={map:{value:e},height:{value:(null==t?void 0:t.height)||15},radius:{value:(null==t?void 0:t.radius)||100}};super(new s.IcosahedronGeometry(1,16),new s.ShaderMaterial({uniforms:f,fragmentShader:d,vertexShader:u,side:s.DoubleSide}))}set radius(e){this.material.uniforms.radius.value=e}get radius(){return this.material.uniforms.radius.value}set height(e){this.material.uniforms.height.value=e}get height(){return this.material.uniforms.height.value}}class u extends s.DataTextureLoader{constructor(e){super(e),this.type=s.HalfFloatType}parse(e){let t,r,n,a=function(e,t){switch(e){case 1:throw Error("THREE.RGBELoader: Read Error: "+(t||""));case 2:throw Error("THREE.RGBELoader: Write Error: "+(t||""));case 3:throw Error("THREE.RGBELoader: Bad File Format: "+(t||""));default:throw Error("THREE.RGBELoader: Memory Error: "+(t||""))}},i=function(e,t,r){t=t||1024;let n=e.pos,a=-1,i=0,o="",s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(n,n+128)));for(;0>(a=s.indexOf("\n"))&&i<t&&n<e.byteLength;)o+=s,i+=s.length,n+=128,s+=String.fromCharCode.apply(null,new Uint16Array(e.subarray(n,n+128)));return -1<a&&(!1!==r&&(e.pos+=i+a+1),o+s.slice(0,a))},o=new Uint8Array(e);o.pos=0;let l=function(e){let t,r,n=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,s=/^\s*FORMAT=(\S+)\s*$/,l=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};for(!(e.pos>=e.byteLength)&&(t=i(e))||a(1,"no header found"),(r=t.match(/^#\?(\S+)/))||a(3,"bad initial token"),c.valid|=1,c.programtype=r[1],c.string+=t+"\n";!1!==(t=i(e));){if(c.string+=t+"\n","#"===t.charAt(0)){c.comments+=t+"\n";continue}if((r=t.match(n))&&(c.gamma=parseFloat(r[1])),(r=t.match(o))&&(c.exposure=parseFloat(r[1])),(r=t.match(s))&&(c.valid|=2,c.format=r[1]),(r=t.match(l))&&(c.valid|=4,c.height=parseInt(r[1],10),c.width=parseInt(r[2],10)),2&c.valid&&4&c.valid)break}return 2&c.valid||a(3,"missing format specifier"),4&c.valid||a(3,"missing image size specifier"),c}(o),c=l.width,u=l.height,d=function(e,t,r){if(t<8||t>32767||2!==e[0]||2!==e[1]||128&e[2])return new Uint8Array(e);t!==(e[2]<<8|e[3])&&a(3,"wrong scanline width");let n=new Uint8Array(4*t*r);n.length||a(4,"unable to allocate buffer space");let i=0,o=0,s=4*t,l=new Uint8Array(4),c=new Uint8Array(s),u=r;for(;u>0&&o<e.byteLength;){o+4>e.byteLength&&a(1),l[0]=e[o++],l[1]=e[o++],l[2]=e[o++],l[3]=e[o++],(2!=l[0]||2!=l[1]||(l[2]<<8|l[3])!=t)&&a(3,"bad rgbe scanline format");let r=0,d;for(;r<s&&o<e.byteLength;){let t=(d=e[o++])>128;if(t&&(d-=128),(0===d||r+d>s)&&a(3,"bad scanline data"),t){let t=e[o++];for(let e=0;e<d;e++)c[r++]=t}else c.set(e.subarray(o,o+d),r),r+=d,o+=d}for(let e=0;e<t;e++){let r=0;n[i]=c[e+r],r+=t,n[i+1]=c[e+r],r+=t,n[i+2]=c[e+r],r+=t,n[i+3]=c[e+r],i+=4}u--}return n}(o.subarray(o.pos),c,u);switch(this.type){case s.FloatType:let f=new Float32Array(4*(n=d.length/4));for(let e=0;e<n;e++)!function(e,t,r,n){let a=Math.pow(2,e[t+3]-128)/255;r[n+0]=e[t+0]*a,r[n+1]=e[t+1]*a,r[n+2]=e[t+2]*a,r[n+3]=1}(d,4*e,f,4*e);t=f,r=s.FloatType;break;case s.HalfFloatType:let p=new Uint16Array(4*(n=d.length/4));for(let e=0;e<n;e++)!function(e,t,r,n){let a=Math.pow(2,e[t+3]-128)/255;r[n+0]=s.DataUtils.toHalfFloat(Math.min(e[t+0]*a,65504)),r[n+1]=s.DataUtils.toHalfFloat(Math.min(e[t+1]*a,65504)),r[n+2]=s.DataUtils.toHalfFloat(Math.min(e[t+2]*a,65504)),r[n+3]=s.DataUtils.toHalfFloat(1)}(d,4*e,p,4*e);t=p,r=s.HalfFloatType;break;default:throw Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:c,height:u,data:t,header:l.string,gamma:l.gamma,exposure:l.exposure,type:r}}setDataType(e){return this.type=e,this}load(e,t,r,n){return super.load(e,function(e,r){switch(e.type){case s.FloatType:case s.HalfFloatType:"colorSpace"in e?e.colorSpace="srgb-linear":e.encoding=3e3,e.minFilter=s.LinearFilter,e.magFilter=s.LinearFilter,e.generateMipmaps=!1,e.flipY=!0}t&&t(e,r)},r,n)}}var d=Uint8Array,f=Uint16Array,p=Uint32Array,h=new d([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),m=new d([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),v=new d([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),g=function(e,t){for(var r=new f(31),n=0;n<31;++n)r[n]=t+=1<<e[n-1];for(var a=new p(r[30]),n=1;n<30;++n)for(var i=r[n];i<r[n+1];++i)a[i]=i-r[n]<<5|n;return[r,a]},y=g(h,2),w=y[0],b=y[1];w[28]=258,b[258]=28;var E=g(m,0),x=E[0];E[1];for(var S=new f(32768),_=0;_<32768;++_){var M=(43690&_)>>>1|(21845&_)<<1;M=(61680&(M=(52428&M)>>>2|(13107&M)<<2))>>>4|(3855&M)<<4,S[_]=((65280&M)>>>8|(255&M)<<8)>>>1}for(var A=function(e,t,r){for(var n,a=e.length,i=0,o=new f(t);i<a;++i)++o[e[i]-1];var s=new f(t);for(i=0;i<t;++i)s[i]=s[i-1]+o[i-1]<<1;if(r){n=new f(1<<t);var l=15-t;for(i=0;i<a;++i)if(e[i])for(var c=i<<4|e[i],u=t-e[i],d=s[e[i]-1]++<<u,p=d|(1<<u)-1;d<=p;++d)n[S[d]>>>l]=c}else for(i=0,n=new f(a);i<a;++i)e[i]&&(n[i]=S[s[e[i]-1]++]>>>15-e[i]);return n},T=new d(288),_=0;_<144;++_)T[_]=8;for(var _=144;_<256;++_)T[_]=9;for(var _=256;_<280;++_)T[_]=7;for(var _=280;_<288;++_)T[_]=8;for(var C=new d(32),_=0;_<32;++_)C[_]=5;var O=A(T,9,1),L=A(C,5,1),P=function(e){for(var t=e[0],r=1;r<e.length;++r)e[r]>t&&(t=e[r]);return t},U=function(e,t,r){var n=t/8|0;return(e[n]|e[n+1]<<8)>>(7&t)&r},R=function(e,t){var r=t/8|0;return(e[r]|e[r+1]<<8|e[r+2]<<16)>>(7&t)},I=function(e,t,r){(null==t||t<0)&&(t=0),(null==r||r>e.length)&&(r=e.length);var n=new(e instanceof f?f:e instanceof p?p:d)(r-t);return n.set(e.subarray(t,r)),n},F=function(e,t,r){var n=e.length;if(!n||r&&!r.l&&n<5)return t||new d(0);var a=!t||r,i=!r||r.i;r||(r={}),t||(t=new d(3*n));var o=function(e){var r=t.length;if(e>r){var n=new d(Math.max(2*r,e));n.set(t),t=n}},s=r.f||0,l=r.p||0,c=r.b||0,u=r.l,f=r.d,p=r.m,g=r.n,y=8*n;do{if(!u){r.f=s=U(e,l,1);var b=U(e,l+1,3);if(l+=3,b)if(1==b)u=O,f=L,p=9,g=5;else if(2==b){var E=U(e,l,31)+257,S=U(e,l+10,15)+4,_=E+U(e,l+5,31)+1;l+=14;for(var M=new d(_),T=new d(19),C=0;C<S;++C)T[v[C]]=U(e,l+3*C,7);l+=3*S;for(var F=P(T),z=(1<<F)-1,D=A(T,F,1),C=0;C<_;){var k=D[U(e,l,z)];l+=15&k;var j=k>>>4;if(j<16)M[C++]=j;else{var B=0,H=0;for(16==j?(H=3+U(e,l,3),l+=2,B=M[C-1]):17==j?(H=3+U(e,l,7),l+=3):18==j&&(H=11+U(e,l,127),l+=7);H--;)M[C++]=B}}var N=M.subarray(0,E),V=M.subarray(E);p=P(N),g=P(V),u=A(N,p,1),f=A(V,g,1)}else throw"invalid block type";else{var W,j=((W=l)/8|0)+(7&W&&1)+4,G=e[j-4]|e[j-3]<<8,Y=j+G;if(Y>n){if(i)throw"unexpected EOF";break}a&&o(c+G),t.set(e.subarray(j,Y),c),r.b=c+=G,r.p=l=8*Y;continue}if(l>y){if(i)throw"unexpected EOF";break}}a&&o(c+131072);for(var X=(1<<p)-1,q=(1<<g)-1,Z=l;;Z=l){var B=u[R(e,l)&X],$=B>>>4;if((l+=15&B)>y){if(i)throw"unexpected EOF";break}if(!B)throw"invalid length/literal";if($<256)t[c++]=$;else if(256==$){Z=l,u=null;break}else{var K=$-254;if($>264){var C=$-257,Q=h[C];K=U(e,l,(1<<Q)-1)+w[C],l+=Q}var J=f[R(e,l)&q],ee=J>>>4;if(!J)throw"invalid distance";l+=15&J;var V=x[ee];if(ee>3){var Q=m[ee];V+=R(e,l)&(1<<Q)-1,l+=Q}if(l>y){if(i)throw"unexpected EOF";break}a&&o(c+131072);for(var et=c+K;c<et;c+=4)t[c]=t[c-V],t[c+1]=t[c+1-V],t[c+2]=t[c+2-V],t[c+3]=t[c+3-V];c=et}}r.l=u,r.p=Z,r.b=c,u&&(s=1,r.m=p,r.d=f,r.n=g)}while(!s);return c==t.length?t:I(t,0,c)},z=new d(0),D=function(e){if((15&e[0])!=8||e[0]>>>4>7||(e[0]<<8|e[1])%31)throw"invalid zlib data";if(32&e[1])throw"invalid zlib data: preset dictionaries not supported"};function k(e,t){return F((D(e),e.subarray(2,-4)),t)}var j="undefined"!=typeof TextDecoder&&new TextDecoder;try{j.decode(z,{stream:!0})}catch(e){}let B=l.r>=152;class H extends s.DataTextureLoader{constructor(e){super(e),this.type=s.HalfFloatType}parse(e){let t={l:0,c:0,lc:0};function r(e,r,n,a,i){for(;n<e;)r=r<<8|A(a,i),n+=8;t.l=r>>(n-=e)&(1<<e)-1,t.c=r,t.lc=n}let n=Array(59),a={c:0,lc:0};function i(e,t,r,n){e=e<<8|A(r,n),t+=8,a.c=e,a.lc=t}let o={c:0,lc:0};function l(e,t,r,n,s,l,c,u,d,f){if(e==t){n<8&&(i(r,n,s,c),r=a.c,n=a.lc);var p=r>>(n-=8),p=new Uint8Array([p])[0];if(d.value+p>f)return!1;for(var h=u[d.value-1];p-- >0;)u[d.value++]=h}else{if(!(d.value<f))return!1;u[d.value++]=e}o.c=r,o.lc=n}function c(e){var t=65535&e;return t>32767?t-65536:t}let u={a:0,b:0};function d(e,t){var r=c(e),n=c(t),a=r+(1&n)+(n>>1),i=a-n;u.a=a,u.b=i}function f(e,t){var r=65535&t,n=(65535&e)-(r>>1)&65535;u.a=r+n-32768&65535,u.b=n}function p(e,s,c,u,d,f){var p=c.value,h=M(s,c),m=M(s,c);c.value+=4;var v=M(s,c);if(c.value+=4,h<0||h>=65537||m<0||m>=65537)throw"Something wrong with HUF_ENCSIZE";for(var g=Array(65537),y=Array(16384),w=0;w<16384;w++)y[w]={},y[w].len=0,y[w].lit=0,y[w].p=null;var b=u-(c.value-p);if(!function(e,a,i,o,s,l,c){for(var u=0,d=0;s<=l;s++){if(i.value-i.value>o)return!1;r(6,u,d,e,i);var f=t.l;if(u=t.c,d=t.lc,c[s]=f,63==f){if(i.value-i.value>o)throw"Something wrong with hufUnpackEncTable";r(8,u,d,e,i);var p=t.l+6;if(u=t.c,d=t.lc,s+p>l+1)throw"Something wrong with hufUnpackEncTable";for(;p--;)c[s++]=0;s--}else if(f>=59){var p=f-59+2;if(s+p>l+1)throw"Something wrong with hufUnpackEncTable";for(;p--;)c[s++]=0;s--}}!function(e){for(var t=0;t<=58;++t)n[t]=0;for(var t=0;t<65537;++t)n[e[t]]+=1;for(var r=0,t=58;t>0;--t){var a=r+n[t]>>1;n[t]=r,r=a}for(var t=0;t<65537;++t){var i=e[t];i>0&&(e[t]=i|n[i]++<<6)}}(c)}(e,0,c,b,h,m,g),v>8*(u-(c.value-p)))throw"Something wrong with hufUncompress";!function(e,t,r,n){for(;t<=r;t++){var a=e[t]>>6,i=63&e[t];if(a>>i)throw"Invalid table entry";if(i>14){var o=n[a>>i-14];if(o.len)throw"Invalid table entry";if(o.lit++,o.p){var s=o.p;o.p=Array(o.lit);for(var l=0;l<o.lit-1;++l)o.p[l]=s[l]}else o.p=[,];o.p[o.lit-1]=t}else if(i)for(var c=0,l=1<<14-i;l>0;l--){var o=n[(a<<14-i)+c];if(o.len||o.p)throw"Invalid table entry";o.len=i,o.lit=t,c++}}}(g,h,m,y),function(e,t,r,n,s,c,u,d,f,p){for(var h=0,m=0,v=Math.trunc(s.value+(c+7)/8);s.value<v;)for(i(h,m,r,s),h=a.c,m=a.lc;m>=14;){var g=t[h>>m-14&16383];if(g.len)m-=g.len,l(g.lit,u,h,m,r,n,s,f,p,d),h=o.c,m=o.lc;else{if(!g.p)throw"hufDecode issues";for(y=0;y<g.lit;y++){for(var y,w=63&e[g.p[y]];m<w&&s.value<v;)i(h,m,r,s),h=a.c,m=a.lc;if(m>=w&&e[g.p[y]]>>6==(h>>m-w&(1<<w)-1)){m-=w,l(g.p[y],u,h,m,r,n,s,f,p,d),h=o.c,m=o.lc;break}}if(y==g.lit)throw"hufDecode issues"}}var b=8-c&7;for(h>>=b,m-=b;m>0;){var g=t[h<<14-m&16383];if(g.len)m-=g.len,l(g.lit,u,h,m,r,n,s,f,p,d),h=o.c,m=o.lc;else throw"hufDecode issues"}}(g,y,e,s,c,v,m,f,d,{value:0})}function h(e){for(var t=1;t<e.length;t++){var r=e[t-1]+e[t]-128;e[t]=r}}function m(e,t){for(var r=0,n=Math.floor((e.length+1)/2),a=0,i=e.length-1;!(a>i)&&(t[a++]=e[r++],!(a>i));){;t[a++]=e[n++]}}function v(e){for(var t=e.byteLength,r=[],n=0,a=new DataView(e);t>0;){var i=a.getInt8(n++);if(i<0){var o=-i;t-=o+1;for(var s=0;s<o;s++)r.push(a.getUint8(n++))}else{var o=i;t-=2;for(var l=a.getUint8(n++),s=0;s<o+1;s++)r.push(l)}}return r}function g(e){return new DataView(e.array.buffer,e.offset.value,e.size)}function y(e){var t=new Uint8Array(v(e.viewer.buffer.slice(e.offset.value,e.offset.value+e.size))),r=new Uint8Array(t.length);return h(t),m(t,r),new DataView(r.buffer)}function w(e){var t=k(e.array.slice(e.offset.value,e.offset.value+e.size)),r=new Uint8Array(t.length);return h(t),m(t,r),new DataView(r.buffer)}function b(e){for(var t=e.viewer,r={value:e.offset.value},n=new Uint16Array(e.width*e.scanlineBlockSize*(e.channels*e.type)),a=new Uint8Array(8192),i=0,o=Array(e.channels),s=0;s<e.channels;s++)o[s]={},o[s].start=i,o[s].end=o[s].start,o[s].nx=e.width,o[s].ny=e.lines,o[s].size=e.type,i+=o[s].nx*o[s].ny*o[s].size;var l=U(t,r),c=U(t,r);if(c>=8192)throw"Something is wrong with PIZ_COMPRESSION BITMAP_SIZE";if(l<=c)for(var s=0;s<c-l+1;s++)a[s+l]=T(t,r);var h=new Uint16Array(65536),m=function(e,t){for(var r=0,n=0;n<65536;++n)(0==n||e[n>>3]&1<<(7&n))&&(t[r++]=n);for(var a=r-1;r<65536;)t[r++]=0;return a}(a,h),v=M(t,r);p(e.array,t,r,v,n,i);for(var s=0;s<e.channels;++s)for(var g=o[s],y=0;y<o[s].size;++y)!function(e,t,r,n,a,i,o){for(var s=o<16384,l=r>a?a:r,c=1;c<=l;)c<<=1;for(c>>=1,p=c,c>>=1;c>=1;){for(var p,h,m,v,g,y=0,w=0+i*(a-p),b=i*c,E=i*p,x=n*c,S=n*p;y<=w;y+=E){for(var _=y,M=y+n*(r-p);_<=M;_+=S){var A=_+x,T=_+b,C=T+x;s?(d(e[_+t],e[T+t]),h=u.a,v=u.b,d(e[A+t],e[C+t]),m=u.a,g=u.b,d(h,m),e[_+t]=u.a,e[A+t]=u.b,d(v,g)):(f(e[_+t],e[T+t]),h=u.a,v=u.b,f(e[A+t],e[C+t]),m=u.a,g=u.b,f(h,m),e[_+t]=u.a,e[A+t]=u.b,f(v,g)),e[T+t]=u.a,e[C+t]=u.b}if(r&c){var T=_+b;s?d(e[_+t],e[T+t]):f(e[_+t],e[T+t]),h=u.a,e[T+t]=u.b,e[_+t]=h}}if(a&c)for(var _=y,M=y+n*(r-p);_<=M;_+=S){var A=_+x;s?d(e[_+t],e[A+t]):f(e[_+t],e[A+t]),h=u.a,e[A+t]=u.b,e[_+t]=h}p=c,c>>=1}}(n,g.start+y,g.nx,g.size,g.ny,g.nx*g.size,m);for(var w=i,b=0;b<w;++b)n[b]=h[n[b]];for(var E=0,x=new Uint8Array(n.buffer.byteLength),S=0;S<e.lines;S++)for(var _=0;_<e.channels;_++){var g=o[_],A=g.nx*g.size,C=new Uint8Array(n.buffer,2*g.end,2*A);x.set(C,E),E+=2*A,g.end+=A}return new DataView(x.buffer)}function E(e){var t=k(e.array.slice(e.offset.value,e.offset.value+e.size));let r=e.lines*e.channels*e.width,n=1==e.type?new Uint16Array(r):new Uint32Array(r),a=0,i=0,o=[,,,,];for(let r=0;r<e.lines;r++)for(let r=0;r<e.channels;r++){let r=0;switch(e.type){case 1:o[0]=a,o[1]=o[0]+e.width,a=o[1]+e.width;for(let a=0;a<e.width;++a)r+=t[o[0]++]<<8|t[o[1]++],n[i]=r,i++;break;case 2:o[0]=a,o[1]=o[0]+e.width,o[2]=o[1]+e.width,a=o[2]+e.width;for(let a=0;a<e.width;++a)r+=t[o[0]++]<<24|t[o[1]++]<<16|t[o[2]++]<<8,n[i]=r,i++}}return new DataView(n.buffer)}function x(e){var t=e.viewer,r={value:e.offset.value},n=new Uint8Array(e.width*e.lines*(e.channels*e.type*2)),a={version:C(t,r),unknownUncompressedSize:C(t,r),unknownCompressedSize:C(t,r),acCompressedSize:C(t,r),dcCompressedSize:C(t,r),rleCompressedSize:C(t,r),rleUncompressedSize:C(t,r),rleRawSize:C(t,r),totalAcUncompressedCount:C(t,r),totalDcUncompressedCount:C(t,r),acCompression:C(t,r)};if(a.version<2)throw"EXRLoader.parse: "+D.compression+" version "+a.version+" is unsupported";for(var i=[],o=U(t,r)-2;o>0;){var l=S(t.buffer,r),c=T(t,r),u=c>>2&3,d=new Int8Array([(c>>4)-1])[0],f=T(t,r);i.push({name:l,index:d,type:f,compression:u}),o-=l.length+3}for(var h=D.channels,m=Array(e.channels),g=0;g<e.channels;++g){var y=m[g]={},b=h[g];y.name=b.name,y.compression=0,y.decoded=!1,y.type=b.pixelType,y.pLinear=b.pLinear,y.width=e.width,y.height=e.lines}for(var E={idx:[,,,]},x=0;x<e.channels;++x)for(var y=m[x],g=0;g<i.length;++g){var _=i[g];y.name==_.name&&(y.compression=_.compression,_.index>=0&&(E.idx[_.index]=x),y.offset=x)}if(a.acCompressedSize>0)switch(a.acCompression){case 0:var M=new Uint16Array(a.totalAcUncompressedCount);p(e.array,t,r,a.acCompressedSize,M,a.totalAcUncompressedCount);break;case 1:var A=e.array.slice(r.value,r.value+a.totalAcUncompressedCount),O=k(A),M=new Uint16Array(O.buffer);r.value+=a.totalAcUncompressedCount}if(a.dcCompressedSize>0){var L=new Uint16Array(w({array:e.array,offset:r,size:a.dcCompressedSize}).buffer);r.value+=a.dcCompressedSize}if(a.rleRawSize>0){var A=e.array.slice(r.value,r.value+a.rleCompressedSize),O=k(A),R=v(O.buffer);r.value+=a.rleCompressedSize}for(var I=0,F=Array(m.length),g=0;g<F.length;++g)F[g]=[];for(var z=0;z<e.lines;++z)for(var j=0;j<m.length;++j)F[j].push(I),I+=m[j].width*e.type*2;!function(e,t,r,n,a,i){var o=new DataView(i.buffer),l=r[e.idx[0]].width,c=r[e.idx[0]].height,u=Math.floor(l/8),d=Math.ceil(l/8),f=Math.ceil(c/8),p=l-(d-1)*8,h=c-(f-1)*8,m={value:0},v=[,,,],g=[,,,],y=[,,,],w=[,,,],b=[,,,];for(let r=0;r<3;++r)b[r]=t[e.idx[r]],v[r]=r<1?0:v[r-1]+d*f,g[r]=new Float32Array(64),y[r]=new Uint16Array(64),w[r]=new Uint16Array(64*d);for(let t=0;t<f;++t){var E,x,S=8;t==f-1&&(S=h);var _=8;for(let e=0;e<d;++e){e==d-1&&(_=p);for(let e=0;e<3;++e){y[e].fill(0),y[e][0]=a[v[e]++],function(e,t,r){for(var n,a=1;a<64;)65280==(n=t[e.value])?a=64:n>>8==255?a+=255&n:(r[a]=n,a++),e.value++}(m,n,y[e]),E=y[e],(x=g[e])[0]=P(E[0]),x[1]=P(E[1]),x[2]=P(E[5]),x[3]=P(E[6]),x[4]=P(E[14]),x[5]=P(E[15]),x[6]=P(E[27]),x[7]=P(E[28]),x[8]=P(E[2]),x[9]=P(E[4]),x[10]=P(E[7]),x[11]=P(E[13]),x[12]=P(E[16]),x[13]=P(E[26]),x[14]=P(E[29]),x[15]=P(E[42]),x[16]=P(E[3]),x[17]=P(E[8]),x[18]=P(E[12]),x[19]=P(E[17]),x[20]=P(E[25]),x[21]=P(E[30]),x[22]=P(E[41]),x[23]=P(E[43]),x[24]=P(E[9]),x[25]=P(E[11]),x[26]=P(E[18]),x[27]=P(E[24]),x[28]=P(E[31]),x[29]=P(E[40]),x[30]=P(E[44]),x[31]=P(E[53]),x[32]=P(E[10]),x[33]=P(E[19]),x[34]=P(E[23]),x[35]=P(E[32]),x[36]=P(E[39]),x[37]=P(E[45]),x[38]=P(E[52]),x[39]=P(E[54]),x[40]=P(E[20]),x[41]=P(E[22]),x[42]=P(E[33]),x[43]=P(E[38]),x[44]=P(E[46]),x[45]=P(E[51]),x[46]=P(E[55]),x[47]=P(E[60]),x[48]=P(E[21]),x[49]=P(E[34]),x[50]=P(E[37]),x[51]=P(E[47]),x[52]=P(E[50]),x[53]=P(E[56]),x[54]=P(E[59]),x[55]=P(E[61]),x[56]=P(E[35]),x[57]=P(E[36]),x[58]=P(E[48]),x[59]=P(E[49]),x[60]=P(E[57]),x[61]=P(E[58]),x[62]=P(E[62]),x[63]=P(E[63]),function(e){let t=.5*Math.cos(3.14159/16),r=.5*Math.cos(3.14159/8),n=.5*Math.cos(3*3.14159/16),a=.5*Math.cos(3*3.14159/8);for(var i=[,,,,],o=[,,,,],s=[,,,,],l=[,,,,],c=0;c<8;++c){var u=8*c;i[0]=r*e[u+2],i[1]=a*e[u+2],i[2]=r*e[u+6],i[3]=a*e[u+6],o[0]=t*e[u+1]+n*e[u+3]+.2777854612564676*e[u+5]+.09754573032714427*e[u+7],o[1]=n*e[u+1]-.09754573032714427*e[u+3]-t*e[u+5]-.2777854612564676*e[u+7],o[2]=.2777854612564676*e[u+1]-t*e[u+3]+.09754573032714427*e[u+5]+n*e[u+7],o[3]=.09754573032714427*e[u+1]-.2777854612564676*e[u+3]+n*e[u+5]-t*e[u+7],s[0]=.35355362513961314*(e[u+0]+e[u+4]),s[3]=.35355362513961314*(e[u+0]-e[u+4]),s[1]=i[0]+i[3],s[2]=i[1]-i[2],l[0]=s[0]+s[1],l[1]=s[3]+s[2],l[2]=s[3]-s[2],l[3]=s[0]-s[1],e[u+0]=l[0]+o[0],e[u+1]=l[1]+o[1],e[u+2]=l[2]+o[2],e[u+3]=l[3]+o[3],e[u+4]=l[3]-o[3],e[u+5]=l[2]-o[2],e[u+6]=l[1]-o[1],e[u+7]=l[0]-o[0]}for(var d=0;d<8;++d)i[0]=r*e[16+d],i[1]=a*e[16+d],i[2]=r*e[48+d],i[3]=a*e[48+d],o[0]=t*e[8+d]+n*e[24+d]+.2777854612564676*e[40+d]+.09754573032714427*e[56+d],o[1]=n*e[8+d]-.09754573032714427*e[24+d]-t*e[40+d]-.2777854612564676*e[56+d],o[2]=.2777854612564676*e[8+d]-t*e[24+d]+.09754573032714427*e[40+d]+n*e[56+d],o[3]=.09754573032714427*e[8+d]-.2777854612564676*e[24+d]+n*e[40+d]-t*e[56+d],s[0]=.35355362513961314*(e[d]+e[32+d]),s[3]=.35355362513961314*(e[d]-e[32+d]),s[1]=i[0]+i[3],s[2]=i[1]-i[2],l[0]=s[0]+s[1],l[1]=s[3]+s[2],l[2]=s[3]-s[2],l[3]=s[0]-s[1],e[0+d]=l[0]+o[0],e[8+d]=l[1]+o[1],e[16+d]=l[2]+o[2],e[24+d]=l[3]+o[3],e[32+d]=l[3]-o[3],e[40+d]=l[2]-o[2],e[48+d]=l[1]-o[1],e[56+d]=l[0]-o[0]}(g[e])}for(var M=g,A=0;A<64;++A){var T=M[0][A],C=M[1][A],O=M[2][A];M[0][A]=T+1.5747*O,M[1][A]=T-.1873*C-.4682*O,M[2][A]=T+1.8556*C}for(let t=0;t<3;++t)!function(e,t,r){for(var n,a=0;a<64;++a){t[r+a]=s.DataUtils.toHalfFloat((n=e[a])<=1?Math.sign(n)*Math.pow(Math.abs(n),2.2):Math.sign(n)*Math.pow(9.025013291561939,Math.abs(n)-1))}}(g[t],w[t],64*e)}let i=0;for(let n=0;n<3;++n){let a=r[e.idx[n]].type;for(let e=8*t;e<8*t+S;++e){i=b[n][e];for(let t=0;t<u;++t){let r=64*t+(7&e)*8;o.setUint16(i+0*a,w[n][r+0],!0),o.setUint16(i+2*a,w[n][r+1],!0),o.setUint16(i+4*a,w[n][r+2],!0),o.setUint16(i+6*a,w[n][r+3],!0),o.setUint16(i+8*a,w[n][r+4],!0),o.setUint16(i+10*a,w[n][r+5],!0),o.setUint16(i+12*a,w[n][r+6],!0),o.setUint16(i+14*a,w[n][r+7],!0),i+=16*a}}if(u!=d)for(let e=8*t;e<8*t+S;++e){let t=b[n][e]+8*u*2*a,r=64*u+(7&e)*8;for(let e=0;e<_;++e)o.setUint16(t+2*e*a,w[n][r+e],!0)}}}for(var L=new Uint16Array(l),o=new DataView(i.buffer),U=0;U<3;++U){r[e.idx[U]].decoded=!0;var R=r[e.idx[U]].type;if(2==r[U].type)for(var I=0;I<c;++I){let e=b[U][I];for(var F=0;F<l;++F)L[F]=o.getUint16(e+2*F*R,!0);for(var F=0;F<l;++F)o.setFloat32(e+2*F*R,P(L[F]),!0)}}}(E,F,m,M,L,n);for(var g=0;g<m.length;++g){var y=m[g];if(!y.decoded)if(2===y.compression)for(var B=0,H=0,z=0;z<e.lines;++z){for(var N=F[g][B],V=0;V<y.width;++V){for(var W=0;W<2*y.type;++W)n[N++]=R[H+W*y.width*y.height];H++}B++}else throw"EXRLoader.parse: unsupported channel compression"}return new DataView(n.buffer)}function S(e,t){for(var r=new Uint8Array(e),n=0;0!=r[t.value+n];)n+=1;var a=new TextDecoder().decode(r.slice(t.value,t.value+n));return t.value=t.value+n+1,a}function _(e,t){var r=e.getInt32(t.value,!0);return t.value=t.value+4,r}function M(e,t){var r=e.getUint32(t.value,!0);return t.value=t.value+4,r}function A(e,t){var r=e[t.value];return t.value=t.value+1,r}function T(e,t){var r=e.getUint8(t.value);return t.value=t.value+1,r}let C=function(e,t){let r;return r="getBigInt64"in DataView.prototype?Number(e.getBigInt64(t.value,!0)):e.getUint32(t.value+4,!0)+Number(e.getUint32(t.value,!0)<<32),t.value+=8,r};function O(e,t){var r=e.getFloat32(t.value,!0);return t.value+=4,r}function L(e,t){return s.DataUtils.toHalfFloat(O(e,t))}function P(e){var t=(31744&e)>>10,r=1023&e;return(e>>15?-1:1)*(t?31===t?r?NaN:1/0:Math.pow(2,t-15)*(1+r/1024):r/1024*6103515625e-14)}function U(e,t){var r=e.getUint16(t.value,!0);return t.value+=2,r}function R(e,t){return P(U(e,t))}let I=new DataView(e),F=new Uint8Array(e),z={value:0},D=function(e,t,r){let n={};if(0x1312f76!=e.getUint32(0,!0))throw"THREE.EXRLoader: provided file doesn't appear to be in OpenEXR format.";n.version=e.getUint8(4);let a=e.getUint8(5);n.spec={singleTile:!!(2&a),longName:!!(4&a),deepFormat:!!(8&a),multiPart:!!(16&a)},r.value=8;for(var i=!0;i;){var o=S(t,r);if(0==o)i=!1;else{var s=S(t,r),l=M(e,r),c=function(e,t,r,n,a){var i,o,s,l,c,u,d;if("string"===n||"stringvector"===n||"iccProfile"===n)return i=new TextDecoder().decode(new Uint8Array(t).slice(r.value,r.value+a)),r.value=r.value+a,i;if("chlist"===n)return function(e,t,r,n){for(var a=r.value,i=[];r.value<a+n-1;){var o=S(t,r),s=_(e,r),l=T(e,r);r.value+=3;var c=_(e,r),u=_(e,r);i.push({name:o,pixelType:s,pLinear:l,xSampling:c,ySampling:u})}return r.value+=1,i}(e,t,r,a);if("chromaticities"===n)return o=O(e,r),s=O(e,r),l=O(e,r),c=O(e,r),u=O(e,r),{redX:o,redY:s,greenX:l,greenY:c,blueX:u,blueY:O(e,r),whiteX:O(e,r),whiteY:O(e,r)};if("compression"===n)return["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"][T(e,r)];if("box2i"===n)return d=M(e,r),{xMin:d,yMin:M(e,r),xMax:M(e,r),yMax:M(e,r)};else if("lineOrder"===n)return["INCREASING_Y"][T(e,r)];else if("float"===n)return O(e,r);else if("v2f"===n)return[O(e,r),O(e,r)];else if("v3f"===n)return[O(e,r),O(e,r),O(e,r)];else if("int"===n)return _(e,r);else if("rational"===n)return[_(e,r),M(e,r)];else if("timecode"===n)return[M(e,r),M(e,r)];else return"preview"===n?(r.value+=a,"skipped"):(r.value+=a,void 0)}(e,t,r,s,l);void 0===c?console.warn(`EXRLoader.parse: skipped unknown header attribute type '${s}'.`):n[o]=c}}if((-5&a)!=0)throw console.error("EXRHeader:",n),"THREE.EXRLoader: provided file is currently unsupported.";return n}(I,e,z),j=function(e,t,r,n,a){let i={size:0,viewer:t,array:r,offset:n,width:e.dataWindow.xMax-e.dataWindow.xMin+1,height:e.dataWindow.yMax-e.dataWindow.yMin+1,channels:e.channels.length,bytesPerLine:null,lines:null,inputSize:null,type:e.channels[0].pixelType,uncompress:null,getter:null,format:null,[B?"colorSpace":"encoding"]:null};switch(e.compression){case"NO_COMPRESSION":i.lines=1,i.uncompress=g;break;case"RLE_COMPRESSION":i.lines=1,i.uncompress=y;break;case"ZIPS_COMPRESSION":i.lines=1,i.uncompress=w;break;case"ZIP_COMPRESSION":i.lines=16,i.uncompress=w;break;case"PIZ_COMPRESSION":i.lines=32,i.uncompress=b;break;case"PXR24_COMPRESSION":i.lines=16,i.uncompress=E;break;case"DWAA_COMPRESSION":i.lines=32,i.uncompress=x;break;case"DWAB_COMPRESSION":i.lines=256,i.uncompress=x;break;default:throw"EXRLoader.parse: "+e.compression+" is unsupported"}if(i.scanlineBlockSize=i.lines,1==i.type)switch(a){case s.FloatType:i.getter=R,i.inputSize=2;break;case s.HalfFloatType:i.getter=U,i.inputSize=2}else if(2==i.type)switch(a){case s.FloatType:i.getter=O,i.inputSize=4;break;case s.HalfFloatType:i.getter=L,i.inputSize=4}else throw"EXRLoader.parse: unsupported pixelType "+i.type+" for "+e.compression+".";i.blockCount=(e.dataWindow.yMax+1)/i.scanlineBlockSize;for(var o=0;o<i.blockCount;o++)C(t,n);i.outputChannels=3==i.channels?4:i.channels;let l=i.width*i.height*i.outputChannels;switch(a){case s.FloatType:i.byteArray=new Float32Array(l),i.channels<i.outputChannels&&i.byteArray.fill(1,0,l);break;case s.HalfFloatType:i.byteArray=new Uint16Array(l),i.channels<i.outputChannels&&i.byteArray.fill(15360,0,l);break;default:console.error("THREE.EXRLoader: unsupported type: ",a)}return i.bytesPerLine=i.width*i.inputSize*i.channels,4==i.outputChannels?i.format=s.RGBAFormat:i.format=s.RedFormat,B?i.colorSpace="srgb-linear":i.encoding=3e3,i}(D,I,F,z,this.type),H={value:0},N={R:0,G:1,B:2,A:3,Y:0};for(let e=0;e<j.height/j.scanlineBlockSize;e++){let t=M(I,z);j.size=M(I,z),j.lines=t+j.scanlineBlockSize>j.height?j.height-t:j.scanlineBlockSize;let r=j.size<j.lines*j.bytesPerLine?j.uncompress(j):g(j);z.value+=j.size;for(let t=0;t<j.scanlineBlockSize;t++){let n=t+e*j.scanlineBlockSize;if(n>=j.height)break;for(let e=0;e<j.channels;e++){let a=N[D.channels[e].name];for(let i=0;i<j.width;i++){H.value=(t*(j.channels*j.width)+e*j.width+i)*j.inputSize;let o=(j.height-1-n)*(j.width*j.outputChannels)+i*j.outputChannels+a;j.byteArray[o]=j.getter(r,H)}}}}return{header:D,width:j.width,height:j.height,data:j.byteArray,format:j.format,[B?"colorSpace":"encoding"]:j[B?"colorSpace":"encoding"],type:this.type}}setDataType(e){return this.type=e,this}load(e,t,r,n){return super.load(e,function(e,r){B?e.colorSpace=r.colorSpace:e.encoding=r.encoding,e.minFilter=s.LinearFilter,e.magFilter=s.LinearFilter,e.generateMipmaps=!1,e.flipY=!1,t&&t(e,r)},r,n)}}let N=(e,t,r)=>{let n;switch(e){case s.UnsignedByteType:n=new Uint8ClampedArray(t*r*4);break;case s.HalfFloatType:n=new Uint16Array(t*r*4);break;case s.UnsignedIntType:n=new Uint32Array(t*r*4);break;case s.ByteType:n=new Int8Array(t*r*4);break;case s.ShortType:n=new Int16Array(t*r*4);break;case s.IntType:n=new Int32Array(t*r*4);break;case s.FloatType:n=new Float32Array(t*r*4);break;default:throw Error("Unsupported data type")}return n};class V{_renderer;_rendererIsDisposable=!1;_material;_scene;_camera;_quad;_renderTarget;_width;_height;_type;_colorSpace;_supportsReadPixels=!0;constructor(e){this._width=e.width,this._height=e.height,this._type=e.type,this._colorSpace=e.colorSpace;let t={format:s.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,type:this._type,colorSpace:this._colorSpace,anisotropy:e.renderTargetOptions?.anisotropy!==void 0?e.renderTargetOptions?.anisotropy:1,generateMipmaps:e.renderTargetOptions?.generateMipmaps!==void 0&&e.renderTargetOptions?.generateMipmaps,magFilter:e.renderTargetOptions?.magFilter!==void 0?e.renderTargetOptions?.magFilter:s.LinearFilter,minFilter:e.renderTargetOptions?.minFilter!==void 0?e.renderTargetOptions?.minFilter:s.LinearFilter,samples:e.renderTargetOptions?.samples!==void 0?e.renderTargetOptions?.samples:void 0,wrapS:e.renderTargetOptions?.wrapS!==void 0?e.renderTargetOptions?.wrapS:s.ClampToEdgeWrapping,wrapT:e.renderTargetOptions?.wrapT!==void 0?e.renderTargetOptions?.wrapT:s.ClampToEdgeWrapping};if(this._material=e.material,e.renderer?this._renderer=e.renderer:(this._renderer=V.instantiateRenderer(),this._rendererIsDisposable=!0),this._scene=new s.Scene,this._camera=new s.OrthographicCamera,this._camera.position.set(0,0,10),this._camera.left=-.5,this._camera.right=.5,this._camera.top=.5,this._camera.bottom=-.5,this._camera.updateProjectionMatrix(),!((e,t,r,a)=>{if(void 0!==n)return n;let i=new s.WebGLRenderTarget(1,1,a);t.setRenderTarget(i);let o=new s.Mesh(new s.PlaneGeometry,new s.MeshBasicMaterial({color:0xffffff}));t.render(o,r),t.setRenderTarget(null);let l=N(e,i.width,i.height);return t.readRenderTargetPixels(i,0,0,i.width,i.height,l),i.dispose(),o.geometry.dispose(),o.material.dispose(),n=0!==l[0]})(this._type,this._renderer,this._camera,t)){let e;this._type===s.HalfFloatType&&(e=this._renderer.extensions.has("EXT_color_buffer_float")?s.FloatType:void 0),void 0!==e?(console.warn(`This browser does not support reading pixels from ${this._type} RenderTargets, switching to ${s.FloatType}`),this._type=e):(this._supportsReadPixels=!1,console.warn("This browser dos not support toArray or toDataTexture, calls to those methods will result in an error thrown"))}this._quad=new s.Mesh(new s.PlaneGeometry,this._material),this._quad.geometry.computeBoundingBox(),this._scene.add(this._quad),this._renderTarget=new s.WebGLRenderTarget(this.width,this.height,t),this._renderTarget.texture.mapping=e.renderTargetOptions?.mapping!==void 0?e.renderTargetOptions?.mapping:s.UVMapping}static instantiateRenderer(){let e=new s.WebGLRenderer;return e.setSize(128,128),e}render=()=>{this._renderer.setRenderTarget(this._renderTarget);try{this._renderer.render(this._scene,this._camera)}catch(e){throw this._renderer.setRenderTarget(null),e}this._renderer.setRenderTarget(null)};toArray(){if(!this._supportsReadPixels)throw Error("Can't read pixels in this browser");let e=N(this._type,this._width,this._height);return this._renderer.readRenderTargetPixels(this._renderTarget,0,0,this._width,this._height,e),e}toDataTexture(e){let t=new s.DataTexture(this.toArray(),this.width,this.height,s.RGBAFormat,this._type,e?.mapping||s.UVMapping,e?.wrapS||s.ClampToEdgeWrapping,e?.wrapT||s.ClampToEdgeWrapping,e?.magFilter||s.LinearFilter,e?.minFilter||s.LinearFilter,e?.anisotropy||1,s.LinearSRGBColorSpace);return t.generateMipmaps=e?.generateMipmaps!==void 0&&e?.generateMipmaps,t}disposeOnDemandRenderer(){this._renderer.setRenderTarget(null),this._rendererIsDisposable&&(this._renderer.dispose(),this._renderer.forceContextLoss())}dispose(e){this.disposeOnDemandRenderer(),e&&this.renderTarget.dispose(),this.material instanceof s.ShaderMaterial&&Object.values(this.material.uniforms).forEach(e=>{e.value instanceof s.Texture&&e.value.dispose()}),Object.values(this.material).forEach(e=>{e instanceof s.Texture&&e.dispose()}),this.material.dispose(),this._quad.geometry.dispose()}get width(){return this._width}set width(e){this._width=e,this._renderTarget.setSize(this._width,this._height)}get height(){return this._height}set height(e){this._height=e,this._renderTarget.setSize(this._width,this._height)}get renderer(){return this._renderer}get renderTarget(){return this._renderTarget}set renderTarget(e){this._renderTarget=e,this._width=e.width,this._height=e.height}get material(){return this._material}get type(){return this._type}get colorSpace(){return this._colorSpace}}class W extends Error{}class G extends Error{}let Y=(e,t,r)=>{let n=RegExp(`${t}="([^"]*)"`,"i").exec(e);if(n)return n[1];let a=RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`,"i").exec(e);if(a){let e=a[1].match(/<rdf:li>([^<]*)<\/rdf:li>/g);return e&&3===e.length?e.map(e=>e.replace(/<\/?rdf:li>/g,"")):a[1].trim()}if(void 0!==r)return r;throw Error(`Can't find ${t} in gainmap metadata`)};class X{options;constructor(e){this.options={debug:!!e&&void 0!==e.debug&&e.debug,extractFII:!e||void 0===e.extractFII||e.extractFII,extractNonFII:!e||void 0===e.extractNonFII||e.extractNonFII}}extract(e){return new Promise((t,r)=>{let n,a=this.options.debug,i=new DataView(e.buffer);if(65496!==i.getUint16(0))return void r(Error("Not a valid jpeg"));let o=i.byteLength,s=2,l=0;for(;s<o;){if(++l>250)return void r(Error(`Found no marker after ${l} loops 😵`));if(255!==i.getUint8(s))return void r(Error(`Not a valid marker at offset 0x${s.toString(16)}, found: 0x${i.getUint8(s).toString(16)}`));if(n=i.getUint8(s+1),a&&console.log(`Marker: ${n.toString(16)}`),226===n){a&&console.log("Found APP2 marker (0xffe2)");let e=s+4;if(0x4d504600===i.getUint32(e)){let n,a=e+4;if(18761===i.getUint16(a))n=!1;else{if(19789!==i.getUint16(a))return void r(Error("No valid endianness marker found in TIFF header"));n=!0}if(42!==i.getUint16(a+2,!n))return void r(Error("Not valid TIFF data! (no 0x002A marker)"));let o=i.getUint32(a+4,!n);if(o<8)return void r(Error("Not valid TIFF data! (First offset less than 8)"));let s=a+o,l=i.getUint16(s,!n),c=s+2,u=0;for(let e=c;e<c+12*l;e+=12)45057===i.getUint16(e,!n)&&(u=i.getUint32(e+8,!n));let d=s+2+12*l+4,f=[];for(let e=d;e<d+16*u;e+=16){let t={MPType:i.getUint32(e,!n),size:i.getUint32(e+4,!n),dataOffset:i.getUint32(e+8,!n),dependantImages:i.getUint32(e+12,!n),start:-1,end:-1,isFII:!1};t.dataOffset?(t.start=a+t.dataOffset,t.isFII=!1):(t.start=0,t.isFII=!0),t.end=t.start+t.size,f.push(t)}if(this.options.extractNonFII&&f.length){let e=new Blob([i]),r=[];for(let t of f){if(t.isFII&&!this.options.extractFII)continue;let n=e.slice(t.start,t.end+1,"image/jpeg");r.push(n)}t(r)}}}s+=2+i.getUint16(s+2)}})}}let q=async e=>{let t=(e=>{let t,r=(t="undefined"!=typeof TextDecoder?new TextDecoder().decode(e):e.toString()).indexOf("<x:xmpmeta");for(;-1!==r;){let e=t.indexOf("x:xmpmeta>",r),n=t.slice(r,e+10);try{let e=Y(n,"hdrgm:GainMapMin","0"),t=Y(n,"hdrgm:GainMapMax"),r=Y(n,"hdrgm:Gamma","1"),a=Y(n,"hdrgm:OffsetSDR","0.015625"),i=Y(n,"hdrgm:OffsetHDR","0.015625"),o=/hdrgm:HDRCapacityMin="([^"]*)"/.exec(n),s=o?o[1]:"0",l=/hdrgm:HDRCapacityMax="([^"]*)"/.exec(n);if(!l)throw Error("Incomplete gainmap metadata");let c=l[1];return{gainMapMin:Array.isArray(e)?e.map(e=>parseFloat(e)):[parseFloat(e),parseFloat(e),parseFloat(e)],gainMapMax:Array.isArray(t)?t.map(e=>parseFloat(e)):[parseFloat(t),parseFloat(t),parseFloat(t)],gamma:Array.isArray(r)?r.map(e=>parseFloat(e)):[parseFloat(r),parseFloat(r),parseFloat(r)],offsetSdr:Array.isArray(a)?a.map(e=>parseFloat(e)):[parseFloat(a),parseFloat(a),parseFloat(a)],offsetHdr:Array.isArray(i)?i.map(e=>parseFloat(e)):[parseFloat(i),parseFloat(i),parseFloat(i)],hdrCapacityMin:parseFloat(s),hdrCapacityMax:parseFloat(c)}}catch(e){}r=t.indexOf("<x:xmpmeta",e)}})(e);if(!t)throw new G("Gain map XMP metadata not found");let r=new X({extractFII:!0,extractNonFII:!0}),n=await r.extract(e);if(2!==n.length)throw new W("Gain map recovery image not found");return{sdr:new Uint8Array(await n[0].arrayBuffer()),gainMap:new Uint8Array(await n[1].arrayBuffer()),metadata:t}},Z=e=>new Promise((t,r)=>{let n=document.createElement("img");n.onload=()=>{t(n)},n.onerror=e=>{r(e)},n.src=URL.createObjectURL(e)});class $ extends s.Loader{_renderer;_renderTargetOptions;_internalLoadingManager;_config;constructor(e,t){super(t),this._config=e,e.renderer&&(this._renderer=e.renderer),this._internalLoadingManager=new s.LoadingManager}setRenderer(e){return this._renderer=e,this}setRenderTargetOptions(e){return this._renderTargetOptions=e,this}prepareQuadRenderer(){this._renderer||console.warn("WARNING: A Renderer was not passed to this Loader constructor or in setRenderer, the result of this Loader will need to be converted to a Data Texture with toDataTexture() before you can use it in your renderer.");let e=this._config.createMaterial({gainMapMax:[1,1,1],gainMapMin:[0,0,0],gamma:[1,1,1],offsetHdr:[1,1,1],offsetSdr:[1,1,1],hdrCapacityMax:1,hdrCapacityMin:0,maxDisplayBoost:1,gainMap:new s.Texture,sdr:new s.Texture});return this._config.createQuadRenderer({width:16,height:16,type:s.HalfFloatType,colorSpace:s.LinearSRGBColorSpace,material:e,renderer:this._renderer,renderTargetOptions:this._renderTargetOptions})}async processImages(e,t,r){let n,a,i=t?new Blob([t],{type:"image/jpeg"}):void 0,o=new Blob([e],{type:"image/jpeg"}),s=!1;if("undefined"==typeof createImageBitmap){let e=await Promise.all([i?Z(i):Promise.resolve(void 0),Z(o)]);a=e[0],n=e[1],s="flipY"===r}else{let e=await Promise.all([i?createImageBitmap(i,{imageOrientation:r||"flipY"}):Promise.resolve(void 0),createImageBitmap(o,{imageOrientation:r||"flipY"})]);a=e[0],n=e[1]}return{sdrImage:n,gainMapImage:a,needsFlip:s}}createTextures(e,t,r){let n=new s.Texture(t||new ImageData(2,2),s.UVMapping,s.ClampToEdgeWrapping,s.ClampToEdgeWrapping,s.LinearFilter,s.LinearMipMapLinearFilter,s.RGBAFormat,s.UnsignedByteType,1,s.LinearSRGBColorSpace);n.flipY=r,n.needsUpdate=!0;let a=new s.Texture(e,s.UVMapping,s.ClampToEdgeWrapping,s.ClampToEdgeWrapping,s.LinearFilter,s.LinearMipMapLinearFilter,s.RGBAFormat,s.UnsignedByteType,1,s.SRGBColorSpace);return a.flipY=r,a.needsUpdate=!0,{gainMap:n,sdr:a}}updateQuadRenderer(e,t,r,n,a){e.width=t.width,e.height=t.height,e.material.gainMap=r,e.material.sdr=n,e.material.gainMapMin=a.gainMapMin,e.material.gainMapMax=a.gainMapMax,e.material.offsetHdr=a.offsetHdr,e.material.offsetSdr=a.offsetSdr,e.material.gamma=a.gamma,e.material.hdrCapacityMin=a.hdrCapacityMin,e.material.hdrCapacityMax=a.hdrCapacityMax,e.material.maxDisplayBoost=Math.pow(2,a.hdrCapacityMax),e.material.needsUpdate=!0}}let K=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Q=`
// min half float value
#define HALF_FLOAT_MIN vec3( -65504, -65504, -65504 )
// max half float value
#define HALF_FLOAT_MAX vec3( 65504, 65504, 65504 )

uniform sampler2D sdr;
uniform sampler2D gainMap;
uniform vec3 gamma;
uniform vec3 offsetHdr;
uniform vec3 offsetSdr;
uniform vec3 gainMapMin;
uniform vec3 gainMapMax;
uniform float weightFactor;

varying vec2 vUv;

void main() {
  vec3 rgb = texture2D( sdr, vUv ).rgb;
  vec3 recovery = texture2D( gainMap, vUv ).rgb;
  vec3 logRecovery = pow( recovery, gamma );
  vec3 logBoost = gainMapMin * ( 1.0 - logRecovery ) + gainMapMax * logRecovery;
  vec3 hdrColor = (rgb + offsetSdr) * exp2( logBoost * weightFactor ) - offsetHdr;
  vec3 clampedHdrColor = max( HALF_FLOAT_MIN, min( HALF_FLOAT_MAX, hdrColor ));
  gl_FragColor = vec4( clampedHdrColor , 1.0 );
}
`;class J extends s.ShaderMaterial{_maxDisplayBoost;_hdrCapacityMin;_hdrCapacityMax;constructor({gamma:e,offsetHdr:t,offsetSdr:r,gainMapMin:n,gainMapMax:a,maxDisplayBoost:i,hdrCapacityMin:o,hdrCapacityMax:l,sdr:c,gainMap:u}){super({name:"GainMapDecoderMaterial",vertexShader:K,fragmentShader:Q,uniforms:{sdr:{value:c},gainMap:{value:u},gamma:{value:new s.Vector3(1/e[0],1/e[1],1/e[2])},offsetHdr:{value:new s.Vector3().fromArray(t)},offsetSdr:{value:new s.Vector3().fromArray(r)},gainMapMin:{value:new s.Vector3().fromArray(n)},gainMapMax:{value:new s.Vector3().fromArray(a)},weightFactor:{value:(Math.log2(i)-o)/(l-o)}},blending:s.NoBlending,depthTest:!1,depthWrite:!1}),this._maxDisplayBoost=i,this._hdrCapacityMin=o,this._hdrCapacityMax=l,this.needsUpdate=!0,this.uniformsNeedUpdate=!0}get sdr(){return this.uniforms.sdr.value}set sdr(e){this.uniforms.sdr.value=e}get gainMap(){return this.uniforms.gainMap.value}set gainMap(e){this.uniforms.gainMap.value=e}get offsetHdr(){return this.uniforms.offsetHdr.value.toArray()}set offsetHdr(e){this.uniforms.offsetHdr.value.fromArray(e)}get offsetSdr(){return this.uniforms.offsetSdr.value.toArray()}set offsetSdr(e){this.uniforms.offsetSdr.value.fromArray(e)}get gainMapMin(){return this.uniforms.gainMapMin.value.toArray()}set gainMapMin(e){this.uniforms.gainMapMin.value.fromArray(e)}get gainMapMax(){return this.uniforms.gainMapMax.value.toArray()}set gainMapMax(e){this.uniforms.gainMapMax.value.fromArray(e)}get gamma(){let e=this.uniforms.gamma.value;return[1/e.x,1/e.y,1/e.z]}set gamma(e){let t=this.uniforms.gamma.value;t.x=1/e[0],t.y=1/e[1],t.z=1/e[2]}get hdrCapacityMin(){return this._hdrCapacityMin}set hdrCapacityMin(e){this._hdrCapacityMin=e,this.calculateWeight()}get hdrCapacityMax(){return this._hdrCapacityMax}set hdrCapacityMax(e){this._hdrCapacityMax=e,this.calculateWeight()}get maxDisplayBoost(){return this._maxDisplayBoost}set maxDisplayBoost(e){this._maxDisplayBoost=Math.max(1,Math.min(65504,e)),this.calculateWeight()}calculateWeight(){let e=(Math.log2(this._maxDisplayBoost)-this._hdrCapacityMin)/(this._hdrCapacityMax-this._hdrCapacityMin);this.uniforms.weightFactor.value=Math.max(0,Math.min(1,e))}}!s.WebGLRenderer;class ee extends ${constructor(e,t){super({renderer:e,createMaterial:e=>new J(e),createQuadRenderer:e=>new V(e)},t)}async render(e,t,r,n){let{sdrImage:a,gainMapImage:i,needsFlip:o}=await this.processImages(r,n,"flipY"),{gainMap:s,sdr:l}=this.createTextures(a,i,o);this.updateQuadRenderer(e,a,s,l,t),e.render()}}class et extends ee{load([e,t,r],n,a,i){let o,l,c,u=this.prepareQuadRenderer(),d=async()=>{if(o&&l&&c){try{await this.render(u,c,o,l)}catch(n){this.manager.itemError(e),this.manager.itemError(t),this.manager.itemError(r),"function"==typeof i&&i(n),u.disposeOnDemandRenderer();return}"function"==typeof n&&n(u),this.manager.itemEnd(e),this.manager.itemEnd(t),this.manager.itemEnd(r),u.disposeOnDemandRenderer()}},f=!0,p=0,h=0,m=!0,v=0,g=0,y=!0,w=0,b=0,E=()=>{"function"==typeof a&&a(new ProgressEvent("progress",{lengthComputable:f&&m&&y,loaded:h+g+b,total:p+v+w}))};this.manager.itemStart(e),this.manager.itemStart(t),this.manager.itemStart(r);let x=new s.FileLoader(this._internalLoadingManager);x.setResponseType("arraybuffer"),x.setRequestHeader(this.requestHeader),x.setPath(this.path),x.setWithCredentials(this.withCredentials),x.load(e,async e=>{if("string"==typeof e)throw Error("Invalid sdr buffer");o=e,await d()},e=>{f=e.lengthComputable,h=e.loaded,p=e.total,E()},t=>{this.manager.itemError(e),"function"==typeof i&&i(t)});let S=new s.FileLoader(this._internalLoadingManager);S.setResponseType("arraybuffer"),S.setRequestHeader(this.requestHeader),S.setPath(this.path),S.setWithCredentials(this.withCredentials),S.load(t,async e=>{if("string"==typeof e)throw Error("Invalid gainmap buffer");l=e,await d()},e=>{m=e.lengthComputable,g=e.loaded,v=e.total,E()},e=>{this.manager.itemError(t),"function"==typeof i&&i(e)});let _=new s.FileLoader(this._internalLoadingManager);return _.setRequestHeader(this.requestHeader),_.setPath(this.path),_.setWithCredentials(this.withCredentials),_.load(r,async e=>{if("string"!=typeof e)throw Error("Invalid metadata string");c=JSON.parse(e),await d()},e=>{y=e.lengthComputable,b=e.loaded,w=e.total,E()},e=>{this.manager.itemError(r),"function"==typeof i&&i(e)}),u}}class er extends ee{load(e,t,r,n){let a=this.prepareQuadRenderer(),i=new s.FileLoader(this._internalLoadingManager);return i.setResponseType("arraybuffer"),i.setRequestHeader(this.requestHeader),i.setPath(this.path),i.setWithCredentials(this.withCredentials),this.manager.itemStart(e),i.load(e,async r=>{let i,o,s;if("string"==typeof r)throw Error("Invalid buffer, received [string], was expecting [ArrayBuffer]");let l=new Uint8Array(r);try{let e=await q(l);i=e.sdr,o=e.gainMap,s=e.metadata}catch(t){if(t instanceof G||t instanceof W)console.warn(`Failure to reconstruct an HDR image from ${e}: Gain map metadata not found in the file, HDRJPGLoader will render the SDR jpeg`),s={gainMapMin:[0,0,0],gainMapMax:[1,1,1],gamma:[1,1,1],hdrCapacityMin:0,hdrCapacityMax:1,offsetHdr:[0,0,0],offsetSdr:[0,0,0]},i=l;else throw t}try{await this.render(a,s,i.buffer,o?.buffer)}catch(t){this.manager.itemError(e),"function"==typeof n&&n(t),a.disposeOnDemandRenderer();return}"function"==typeof t&&t(a),this.manager.itemEnd(e),a.disposeOnDemandRenderer()},r,t=>{this.manager.itemError(e),"function"==typeof n&&n(t)}),a}}let en={apartment:"lebombo_1k.hdr",city:"potsdamer_platz_1k.hdr",dawn:"kiara_1_dawn_1k.hdr",forest:"forest_slope_1k.hdr",lobby:"st_fagans_interior_1k.hdr",night:"dikhololo_night_1k.hdr",park:"rooitou_park_1k.hdr",studio:"studio_small_03_1k.hdr",sunset:"venice_sunset_1k.hdr",warehouse:"empty_warehouse_01_1k.hdr"},ea="https://raw.githack.com/pmndrs/drei-assets/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/",ei=e=>Array.isArray(e),eo=["/px.png","/nx.png","/py.png","/ny.png","/pz.png","/nz.png"];function es({files:e=eo,path:t="",preset:r,colorSpace:n,extensions:a}={}){r&&(eu(r),e=en[r],t=ea);let l=ei(e),{extension:c,isCubemap:u}=ed(e),d=ef(c);if(!d)throw Error("useEnvironment: Unrecognized file extension: "+e);let f=(0,o.C)(e=>e.gl);(0,i.useLayoutEffect)(()=>{("webp"===c||"jpg"===c||"jpeg"===c)&&f.domElement.addEventListener("webglcontextlost",function(){o.G.clear(d,l?[e]:e)},{once:!0})},[e,f.domElement]);let p=(0,o.G)(d,l?[e]:e,e=>{("webp"===c||"jpg"===c||"jpeg"===c)&&e.setRenderer(f),null==e.setPath||e.setPath(t),a&&a(e)}),h=l?p[0]:p;if("jpg"===c||"jpeg"===c||"webp"===c){var m;h=null==(m=h.renderTarget)?void 0:m.texture}return h.mapping=u?s.CubeReflectionMapping:s.EquirectangularReflectionMapping,h.colorSpace=null!=n?n:u?"srgb":"srgb-linear",h}let el={files:eo,path:"",preset:void 0,extensions:void 0};es.preload=e=>{let t={...el,...e},{files:r,path:n=""}=t,{preset:a,extensions:i}=t;a&&(eu(a),r=en[a],n=ea);let{extension:s}=ed(r);if("webp"===s||"jpg"===s||"jpeg"===s)throw Error("useEnvironment: Preloading gainmaps is not supported");let l=ef(s);if(!l)throw Error("useEnvironment: Unrecognized file extension: "+r);o.G.preload(l,ei(r)?[r]:r,e=>{null==e.setPath||e.setPath(n),i&&i(e)})};let ec={files:eo,preset:void 0};function eu(e){if(!(e in en))throw Error("Preset must be one of: "+Object.keys(en).join(", "))}function ed(e){var t;let r=ei(e)&&6===e.length,n=ei(e)&&3===e.length&&e.some(e=>e.endsWith("json")),a=ei(e)?e[0]:e;return{extension:r?"cube":n?"webp":a.startsWith("data:application/exr")?"exr":a.startsWith("data:application/hdr")?"hdr":a.startsWith("data:image/jpeg")?"jpg":null==(t=a.split(".").pop())||null==(t=t.split("?"))||null==(t=t.shift())?void 0:t.toLowerCase(),isCubemap:r,isGainmap:n}}function ef(e){return"cube"===e?s.CubeTextureLoader:"hdr"===e?u:"exr"===e?H:"jpg"===e||"jpeg"===e?er:"webp"===e?et:null}function ep(e,t,r,n,a={}){var i,s,l,c;let u,d;a={backgroundBlurriness:0,backgroundIntensity:1,backgroundRotation:[0,0,0],environmentIntensity:1,environmentRotation:[0,0,0],...a};let f=(d=u=t||r).current&&d.current.isScene?u.current:u,p=f.background,h=f.environment,m={backgroundBlurriness:f.backgroundBlurriness,backgroundIntensity:f.backgroundIntensity,backgroundRotation:null!=(i=null==(s=f.backgroundRotation)||null==s.clone?void 0:s.clone())?i:[0,0,0],environmentIntensity:f.environmentIntensity,environmentRotation:null!=(l=null==(c=f.environmentRotation)||null==c.clone?void 0:c.clone())?l:[0,0,0]};return"only"!==e&&(f.environment=n),e&&(f.background=n),(0,o.s)(f,a),()=>{"only"!==e&&(f.environment=h),e&&(f.background=p),(0,o.s)(f,m)}}function eh({scene:e,background:t=!1,map:r,...n}){let a=(0,o.C)(e=>e.scene);return i.useLayoutEffect(()=>{if(r)return ep(t,e,a,r,n)}),null}function em({background:e=!1,scene:t,blur:r,backgroundBlurriness:n,backgroundIntensity:a,backgroundRotation:s,environmentIntensity:l,environmentRotation:c,...u}){let d=es(u),f=(0,o.C)(e=>e.scene);return i.useLayoutEffect(()=>ep(e,t,f,d,{backgroundBlurriness:null!=r?r:n,backgroundIntensity:a,backgroundRotation:s,environmentIntensity:l,environmentRotation:c})),i.useEffect(()=>()=>{d.dispose()},[d]),null}function ev({children:e,near:t=.1,far:r=1e3,resolution:n=256,frames:a=1,map:l,background:c=!1,blur:u,backgroundBlurriness:d,backgroundIntensity:f,backgroundRotation:p,environmentIntensity:h,environmentRotation:m,scene:v,files:g,path:y,preset:w,extensions:b}){let E=(0,o.C)(e=>e.gl),x=(0,o.C)(e=>e.scene),S=i.useRef(null),[_]=i.useState(()=>new s.Scene),M=i.useMemo(()=>{let e=new s.WebGLCubeRenderTarget(n);return e.texture.type=s.HalfFloatType,e},[n]);i.useEffect(()=>()=>{M.dispose()},[M]),i.useLayoutEffect(()=>{if(1===a){let e=E.autoClear;E.autoClear=!0,S.current.update(E,_),E.autoClear=e}return ep(c,v,x,M.texture,{backgroundBlurriness:null!=u?u:d,backgroundIntensity:f,backgroundRotation:p,environmentIntensity:h,environmentRotation:m})},[e,_,M.texture,v,x,c,a,E]);let A=1;return(0,o.D)(()=>{if(a===1/0||A<a){let e=E.autoClear;E.autoClear=!0,S.current.update(E,_),E.autoClear=e,A++}}),i.createElement(i.Fragment,null,(0,o.o)(i.createElement(i.Fragment,null,e,i.createElement("cubeCamera",{ref:S,args:[t,r,M]}),g||w?i.createElement(em,{background:!0,files:g,preset:w,path:y,extensions:b}):l?i.createElement(eh,{background:!0,map:l,extensions:b}):null),_))}function eg(e){var t,r,n,s;let l=es(e),u=e.map||l;i.useMemo(()=>(0,o.e)({GroundProjectedEnvImpl:c}),[]),i.useEffect(()=>()=>{l.dispose()},[l]);let d=i.useMemo(()=>[u],[u]),f=null==(t=e.ground)?void 0:t.height,p=null==(r=e.ground)?void 0:r.radius,h=null!=(n=null==(s=e.ground)?void 0:s.scale)?n:1e3;return i.createElement(i.Fragment,null,i.createElement(eh,(0,a.A)({},e,{map:u})),i.createElement("groundProjectedEnvImpl",{args:d,scale:h,height:f,radius:p}))}function ey(e){return e.ground?i.createElement(eg,e):e.map?i.createElement(eh,e):e.children?i.createElement(ev,e):i.createElement(em,e)}es.clear=e=>{let t={...ec,...e},{files:r}=t,{preset:n}=t;n&&(eu(n),r=en[n]);let{extension:a}=ed(r),i=ef(a);if(!i)throw Error("useEnvironment: Unrecognized file extension: "+r);o.G.clear(i,ei(r)?[r]:r)}},4519:function(e){var t;(t=function(){function e(e){return a.appendChild(e.dom),e}function r(e){for(var t=0;t<a.children.length;t++)a.children[t].style.display=t===e?"block":"none";n=e}var n=0,a=document.createElement("div");a.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",a.addEventListener("click",function(e){e.preventDefault(),r(++n%a.children.length)},!1);var i=(performance||Date).now(),o=i,s=0,l=e(new t.Panel("FPS","#0ff","#002")),c=e(new t.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var u=e(new t.Panel("MB","#f08","#201"));return r(0),{REVISION:16,dom:a,addPanel:e,showPanel:r,begin:function(){i=(performance||Date).now()},end:function(){s++;var e=(performance||Date).now();if(c.update(e-i,200),e>o+1e3&&(l.update(1e3*s/(e-o),100),o=e,s=0,u)){var t=performance.memory;u.update(t.usedJSHeapSize/1048576,t.jsHeapSizeLimit/1048576)}return e},update:function(){i=this.end()},domElement:a,setMode:r}}).Panel=function(e,t,r){var n=1/0,a=0,i=Math.round,o=i(window.devicePixelRatio||1),s=80*o,l=48*o,c=3*o,u=2*o,d=3*o,f=15*o,p=74*o,h=30*o,m=document.createElement("canvas");m.width=s,m.height=l,m.style.cssText="width:80px;height:48px";var v=m.getContext("2d");return v.font="bold "+9*o+"px Helvetica,Arial,sans-serif",v.textBaseline="top",v.fillStyle=r,v.fillRect(0,0,s,l),v.fillStyle=t,v.fillText(e,c,u),v.fillRect(d,f,p,h),v.fillStyle=r,v.globalAlpha=.9,v.fillRect(d,f,p,h),{dom:m,update:function(l,g){n=Math.min(n,l),a=Math.max(a,l),v.fillStyle=r,v.globalAlpha=1,v.fillRect(0,0,s,f),v.fillStyle=t,v.fillText(i(l)+" "+e+" ("+i(n)+"-"+i(a)+")",c,u),v.drawImage(m,d+o,f,p-o,h,d,f,p-o,h),v.fillRect(d+p-o,f,o,h),v.fillStyle=r,v.globalAlpha=.9,v.fillRect(d+p-o,f,o,i((1-l/g)*h))}}},e.exports=t},4561:(e,t)=>{"use strict";function r(e,t){var r=e.length;for(e.push(t);0<r;){var n=r-1>>>1,a=e[n];if(0<i(a,t))e[n]=t,e[r]=a,r=n;else break}}function n(e){return 0===e.length?null:e[0]}function a(e){if(0===e.length)return null;var t=e[0],r=e.pop();if(r!==t){e[0]=r;for(var n=0,a=e.length,o=a>>>1;n<o;){var s=2*(n+1)-1,l=e[s],c=s+1,u=e[c];if(0>i(l,r))c<a&&0>i(u,l)?(e[n]=u,e[c]=r,n=c):(e[n]=l,e[s]=r,n=s);else if(c<a&&0>i(u,r))e[n]=u,e[c]=r,n=c;else break}}return t}function i(e,t){var r=e.sortIndex-t.sortIndex;return 0!==r?r:e.id-t.id}if(t.unstable_now=void 0,"object"==typeof performance&&"function"==typeof performance.now){var o,s=performance;t.unstable_now=function(){return s.now()}}else{var l=Date,c=l.now();t.unstable_now=function(){return l.now()-c}}var u=[],d=[],f=1,p=null,h=3,m=!1,v=!1,g=!1,y=!1,w="function"==typeof setTimeout?setTimeout:null,b="function"==typeof clearTimeout?clearTimeout:null,E="undefined"!=typeof setImmediate?setImmediate:null;function x(e){for(var t=n(d);null!==t;){if(null===t.callback)a(d);else if(t.startTime<=e)a(d),t.sortIndex=t.expirationTime,r(u,t);else break;t=n(d)}}function S(e){if(g=!1,x(e),!v)if(null!==n(u))v=!0,_||(_=!0,o());else{var t=n(d);null!==t&&U(S,t.startTime-e)}}var _=!1,M=-1,A=5,T=-1;function C(){return!!y||!(t.unstable_now()-T<A)}function O(){if(y=!1,_){var e=t.unstable_now();T=e;var r=!0;try{e:{v=!1,g&&(g=!1,b(M),M=-1),m=!0;var i=h;try{t:{for(x(e),p=n(u);null!==p&&!(p.expirationTime>e&&C());){var s=p.callback;if("function"==typeof s){p.callback=null,h=p.priorityLevel;var l=s(p.expirationTime<=e);if(e=t.unstable_now(),"function"==typeof l){p.callback=l,x(e),r=!0;break t}p===n(u)&&a(u),x(e)}else a(u);p=n(u)}if(null!==p)r=!0;else{var c=n(d);null!==c&&U(S,c.startTime-e),r=!1}}break e}finally{p=null,h=i,m=!1}}}finally{r?o():_=!1}}}if("function"==typeof E)o=function(){E(O)};else if("undefined"!=typeof MessageChannel){var L=new MessageChannel,P=L.port2;L.port1.onmessage=O,o=function(){P.postMessage(null)}}else o=function(){w(O,0)};function U(e,r){M=w(function(){e(t.unstable_now())},r)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(e){e.callback=null},t.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<e?Math.floor(1e3/e):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_next=function(e){switch(h){case 1:case 2:case 3:var t=3;break;default:t=h}var r=h;h=t;try{return e()}finally{h=r}},t.unstable_requestPaint=function(){y=!0},t.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var r=h;h=e;try{return t()}finally{h=r}},t.unstable_scheduleCallback=function(e,a,i){var s=t.unstable_now();switch(i="object"==typeof i&&null!==i&&"number"==typeof(i=i.delay)&&0<i?s+i:s,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=0x3fffffff;break;case 4:l=1e4;break;default:l=5e3}return l=i+l,e={id:f++,callback:a,priorityLevel:e,startTime:i,expirationTime:l,sortIndex:-1},i>s?(e.sortIndex=i,r(d,e),null===n(u)&&e===n(d)&&(g?(b(M),M=-1):g=!0,U(S,i-s))):(e.sortIndex=l,r(u,e),v||m||(v=!0,_||(_=!0,o()))),e},t.unstable_shouldYield=C,t.unstable_wrapCallback=function(e){var t=h;return function(){var r=h;h=t;try{return e.apply(this,arguments)}finally{h=r}}}},5285:(e,t,r)=>{"use strict";let n,a;r.d(t,{N:()=>U});var i=r(8462),o=r(2616),s=r(2304),l=r(7982);let c=new s.Box3,u=new s.Vector3;class d extends s.InstancedBufferGeometry{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new s.Float32BufferAttribute([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new s.Float32BufferAttribute([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,r=this.attributes.instanceEnd;return void 0!==t&&(t.applyMatrix4(e),r.applyMatrix4(e),t.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let r=new s.InstancedInterleavedBuffer(t,6,1);return this.setAttribute("instanceStart",new s.InterleavedBufferAttribute(r,3,0)),this.setAttribute("instanceEnd",new s.InterleavedBufferAttribute(r,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let r;e instanceof Float32Array?r=e:Array.isArray(e)&&(r=new Float32Array(e));let n=new s.InstancedInterleavedBuffer(r,2*t,1);return this.setAttribute("instanceColorStart",new s.InterleavedBufferAttribute(n,t,0)),this.setAttribute("instanceColorEnd",new s.InterleavedBufferAttribute(n,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new s.WireframeGeometry(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new s.Box3);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;void 0!==e&&void 0!==t&&(this.boundingBox.setFromBufferAttribute(e),c.setFromBufferAttribute(t),this.boundingBox.union(c))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new s.Sphere),null===this.boundingBox&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(void 0!==e&&void 0!==t){let r=this.boundingSphere.center;this.boundingBox.getCenter(r);let n=0;for(let a=0,i=e.count;a<i;a++)u.fromBufferAttribute(e,a),n=Math.max(n,r.distanceToSquared(u)),u.fromBufferAttribute(t,a),n=Math.max(n,r.distanceToSquared(u));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}}var f=r(8384);class p extends s.ShaderMaterial{constructor(e){super({type:"LineMaterial",uniforms:s.UniformsUtils.clone(s.UniformsUtils.merge([s.UniformsLib.common,s.UniformsLib.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new s.Vector2(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${f.r>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(e){!0===e?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(e){!!e!="USE_DASH"in this.defines&&(this.needsUpdate=!0),!0===e?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(e){!!e!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),!0===e?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}}let h=f.r>=125?"uv1":"uv2",m=new s.Vector4,v=new s.Vector3,g=new s.Vector3,y=new s.Vector4,w=new s.Vector4,b=new s.Vector4,E=new s.Vector3,x=new s.Matrix4,S=new s.Line3,_=new s.Vector3,M=new s.Box3,A=new s.Sphere,T=new s.Vector4;function C(e,t,r){return T.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),T.multiplyScalar(1/T.w),T.x=a/r.width,T.y=a/r.height,T.applyMatrix4(e.projectionMatrixInverse),T.multiplyScalar(1/T.w),Math.abs(Math.max(T.x,T.y))}class O extends s.Mesh{constructor(e=new d,t=new p({color:0xffffff*Math.random()})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,r=e.attributes.instanceEnd,n=new Float32Array(2*t.count);for(let e=0,a=0,i=t.count;e<i;e++,a+=2)v.fromBufferAttribute(t,e),g.fromBufferAttribute(r,e),n[a]=0===a?0:n[a-1],n[a+1]=n[a]+v.distanceTo(g);let a=new s.InstancedInterleavedBuffer(n,2,1);return e.setAttribute("instanceDistanceStart",new s.InterleavedBufferAttribute(a,1,0)),e.setAttribute("instanceDistanceEnd",new s.InterleavedBufferAttribute(a,1,1)),this}raycast(e,t){let r,i,o=this.material.worldUnits,l=e.camera;null!==l||o||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let c=void 0!==e.params.Line2&&e.params.Line2.threshold||0;n=e.ray;let u=this.matrixWorld,d=this.geometry,f=this.material;if(a=f.linewidth+c,null===d.boundingSphere&&d.computeBoundingSphere(),A.copy(d.boundingSphere).applyMatrix4(u),o)r=.5*a;else{let e=Math.max(l.near,A.distanceToPoint(n.origin));r=C(l,e,f.resolution)}if(A.radius+=r,!1!==n.intersectsSphere(A)){if(null===d.boundingBox&&d.computeBoundingBox(),M.copy(d.boundingBox).applyMatrix4(u),o)i=.5*a;else{let e=Math.max(l.near,M.distanceToPoint(n.origin));i=C(l,e,f.resolution)}M.expandByScalar(i),!1!==n.intersectsBox(M)&&(o?function(e,t){let r=e.matrixWorld,i=e.geometry,o=i.attributes.instanceStart,l=i.attributes.instanceEnd,c=Math.min(i.instanceCount,o.count);for(let i=0;i<c;i++){S.start.fromBufferAttribute(o,i),S.end.fromBufferAttribute(l,i),S.applyMatrix4(r);let c=new s.Vector3,u=new s.Vector3;n.distanceSqToSegment(S.start,S.end,u,c),u.distanceTo(c)<.5*a&&t.push({point:u,pointOnLine:c,distance:n.origin.distanceTo(u),object:e,face:null,faceIndex:i,uv:null,[h]:null})}}(this,t):function(e,t,r){let i=t.projectionMatrix,o=e.material.resolution,l=e.matrixWorld,c=e.geometry,u=c.attributes.instanceStart,d=c.attributes.instanceEnd,f=Math.min(c.instanceCount,u.count),p=-t.near;n.at(1,b),b.w=1,b.applyMatrix4(t.matrixWorldInverse),b.applyMatrix4(i),b.multiplyScalar(1/b.w),b.x*=o.x/2,b.y*=o.y/2,b.z=0,E.copy(b),x.multiplyMatrices(t.matrixWorldInverse,l);for(let t=0;t<f;t++){if(y.fromBufferAttribute(u,t),w.fromBufferAttribute(d,t),y.w=1,w.w=1,y.applyMatrix4(x),w.applyMatrix4(x),y.z>p&&w.z>p)continue;if(y.z>p){let e=y.z-w.z,t=(y.z-p)/e;y.lerp(w,t)}else if(w.z>p){let e=w.z-y.z,t=(w.z-p)/e;w.lerp(y,t)}y.applyMatrix4(i),w.applyMatrix4(i),y.multiplyScalar(1/y.w),w.multiplyScalar(1/w.w),y.x*=o.x/2,y.y*=o.y/2,w.x*=o.x/2,w.y*=o.y/2,S.start.copy(y),S.start.z=0,S.end.copy(w),S.end.z=0;let c=S.closestPointToPointParameter(E,!0);S.at(c,_);let f=s.MathUtils.lerp(y.z,w.z,c),m=f>=-1&&f<=1,v=E.distanceTo(_)<.5*a;if(m&&v){S.start.fromBufferAttribute(u,t),S.end.fromBufferAttribute(d,t),S.start.applyMatrix4(l),S.end.applyMatrix4(l);let a=new s.Vector3,i=new s.Vector3;n.distanceSqToSegment(S.start,S.end,i,a),r.push({point:i,pointOnLine:a,distance:n.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[h]:null})}}}(this,l,t))}}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(m),this.material.uniforms.resolution.value.set(m.z,m.w))}}class L extends d{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,r=new Float32Array(2*t);for(let n=0;n<t;n+=3)r[2*n]=e[n],r[2*n+1]=e[n+1],r[2*n+2]=e[n+2],r[2*n+3]=e[n+3],r[2*n+4]=e[n+4],r[2*n+5]=e[n+5];return super.setPositions(r),this}setColors(e,t=3){let r=e.length-t,n=new Float32Array(2*r);if(3===t)for(let a=0;a<r;a+=t)n[2*a]=e[a],n[2*a+1]=e[a+1],n[2*a+2]=e[a+2],n[2*a+3]=e[a+3],n[2*a+4]=e[a+4],n[2*a+5]=e[a+5];else for(let a=0;a<r;a+=t)n[2*a]=e[a],n[2*a+1]=e[a+1],n[2*a+2]=e[a+2],n[2*a+3]=e[a+3],n[2*a+4]=e[a+4],n[2*a+5]=e[a+5],n[2*a+6]=e[a+6],n[2*a+7]=e[a+7];return super.setColors(n,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}}class P extends O{constructor(e=new L,t=new p({color:0xffffff*Math.random()})){super(e,t),this.isLine2=!0,this.type="Line2"}}let U=o.forwardRef(function({points:e,color:t=0xffffff,vertexColors:r,linewidth:n,lineWidth:a,segments:c,dashed:u,...f},h){var m,v;let g=(0,l.C)(e=>e.size),y=o.useMemo(()=>c?new O:new P,[c]),[w]=o.useState(()=>new p),b=(null==r||null==(m=r[0])?void 0:m.length)===4?4:3,E=o.useMemo(()=>{let n=c?new d:new L,a=e.map(e=>{let t=Array.isArray(e);return e instanceof s.Vector3||e instanceof s.Vector4?[e.x,e.y,e.z]:e instanceof s.Vector2?[e.x,e.y,0]:t&&3===e.length?[e[0],e[1],e[2]]:t&&2===e.length?[e[0],e[1],0]:e});if(n.setPositions(a.flat()),r){t=0xffffff;let e=r.map(e=>e instanceof s.Color?e.toArray():e);n.setColors(e.flat(),b)}return n},[e,c,r,b]);return o.useLayoutEffect(()=>{y.computeLineDistances()},[e,y]),o.useLayoutEffect(()=>{u?w.defines.USE_DASH="":delete w.defines.USE_DASH,w.needsUpdate=!0},[u,w]),o.useEffect(()=>()=>{E.dispose(),w.dispose()},[E]),o.createElement("primitive",(0,i.A)({object:y,ref:h},f),o.createElement("primitive",{object:E,attach:"geometry"}),o.createElement("primitive",(0,i.A)({object:w,attach:"material",color:t,vertexColors:!!r,resolution:[g.width,g.height],linewidth:null!=(v=null!=n?n:a)?v:1,dashed:u,transparent:4===b},f)))})},5317:(e,t,r)=>{"use strict";e.exports=r(8448)},6402:(e,t,r)=>{"use strict";r.d(t,{U:()=>l});var n=r(2616),a=r(7982),i=r(4519),o=r.n(i);function s(e,t){"function"==typeof e?e(t):null!=e&&(e.current=t)}function l({showPanel:e=0,className:t,parent:r}){let i=function(e,t=[],r){let[a,i]=n.useState();return n.useLayoutEffect(()=>{let t=e();return i(t),s(void 0,t),()=>s(void 0,null)},t),a}(()=>new(o()),[]);return n.useEffect(()=>{if(i){let n=r&&r.current||document.body;i.showPanel(e),null==n||n.appendChild(i.dom);let o=(null!=t?t:"").split(" ").filter(e=>e);o.length&&i.dom.classList.add(...o);let s=(0,a.j)(()=>i.begin()),l=(0,a.k)(()=>i.end());return()=>{o.length&&i.dom.classList.remove(...o),null==n||n.removeChild(i.dom),s(),l()}}},[r,i,t,e]),null}},7671:(e,t,r)=>{"use strict";var n=r(2616),a=r(5317),i="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},o=a.useSyncExternalStore,s=n.useRef,l=n.useEffect,c=n.useMemo,u=n.useDebugValue;t.useSyncExternalStoreWithSelector=function(e,t,r,n,a){var d=s(null);if(null===d.current){var f={hasValue:!1,value:null};d.current=f}else f=d.current;var p=o(e,(d=c(function(){function e(e){if(!l){if(l=!0,o=e,e=n(e),void 0!==a&&f.hasValue){var t=f.value;if(a(t,e))return s=t}return s=e}if(t=s,i(o,e))return t;var r=n(e);return void 0!==a&&a(t,r)?(o=e,t):(o=e,s=r)}var o,s,l=!1,c=void 0===r?null:r;return[function(){return e(t())},null===c?void 0:function(){return e(c())}]},[t,r,n,a]))[0],d[1]);return l(function(){f.hasValue=!0,f.value=p},[p]),u(p),p}},7756:(e,t,r)=>{"use strict";r.d(t,{h:()=>l});var n=r(2616),a=r(287),i=r(4010);let{useSyncExternalStoreWithSelector:o}=a,s=(e,t)=>{let r=(0,i.y)(e),a=(e,a=t)=>(function(e,t=e=>e,r){let a=o(e.subscribe,e.getState,e.getInitialState,t,r);return n.useDebugValue(a),a})(r,e,a);return Object.assign(a,r),a},l=(e,t)=>e?s(e,t):s},8384:(e,t,r)=>{"use strict";r.d(t,{r:()=>n});let n=parseInt(r(2304).REVISION.replace(/\D+/g,""))},8448:(e,t,r)=>{"use strict";var n=r(2616),a="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},i=n.useState,o=n.useEffect,s=n.useLayoutEffect,l=n.useDebugValue;function c(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!a(e,r)}catch(e){return!0}}var u="undefined"==typeof window||void 0===window.document||void 0===window.document.createElement?function(e,t){return t()}:function(e,t){var r=t(),n=i({inst:{value:r,getSnapshot:t}}),a=n[0].inst,u=n[1];return s(function(){a.value=r,a.getSnapshot=t,c(a)&&u({inst:a})},[e,r,t]),o(function(){return c(a)&&u({inst:a}),e(function(){c(a)&&u({inst:a})})},[e]),l(r),r};t.useSyncExternalStore=void 0!==n.useSyncExternalStore?n.useSyncExternalStore:u},8462:(e,t,r)=>{"use strict";function n(){return(n=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e}).apply(null,arguments)}r.d(t,{A:()=>n})},8586:(e,t,r)=>{"use strict";r.d(t,{N:()=>v});var n=r(8462),a=r(7982),i=r(2616),o=r(2304),s=Object.defineProperty;class l{constructor(){((e,t,r)=>((e,t,r)=>t in e?s(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r)(e,"symbol"!=typeof t?t+"":t,r))(this,"_listeners")}addEventListener(e,t){void 0===this._listeners&&(this._listeners={});let r=this._listeners;void 0===r[e]&&(r[e]=[]),-1===r[e].indexOf(t)&&r[e].push(t)}hasEventListener(e,t){if(void 0===this._listeners)return!1;let r=this._listeners;return void 0!==r[e]&&-1!==r[e].indexOf(t)}removeEventListener(e,t){if(void 0===this._listeners)return;let r=this._listeners[e];if(void 0!==r){let e=r.indexOf(t);-1!==e&&r.splice(e,1)}}dispatchEvent(e){if(void 0===this._listeners)return;let t=this._listeners[e.type];if(void 0!==t){e.target=this;let r=t.slice(0);for(let t=0,n=r.length;t<n;t++)r[t].call(this,e);e.target=null}}}var c=Object.defineProperty,u=(e,t,r)=>(((e,t,r)=>t in e?c(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r)(e,"symbol"!=typeof t?t+"":t,r),r);let d=new o.Ray,f=new o.Plane,p=Math.cos(Math.PI/180*70),h=(e,t)=>(e%t+t)%t;class m extends l{constructor(e,t){super(),u(this,"object"),u(this,"domElement"),u(this,"enabled",!0),u(this,"target",new o.Vector3),u(this,"minDistance",0),u(this,"maxDistance",1/0),u(this,"minZoom",0),u(this,"maxZoom",1/0),u(this,"minPolarAngle",0),u(this,"maxPolarAngle",Math.PI),u(this,"minAzimuthAngle",-1/0),u(this,"maxAzimuthAngle",1/0),u(this,"enableDamping",!1),u(this,"dampingFactor",.05),u(this,"enableZoom",!0),u(this,"zoomSpeed",1),u(this,"enableRotate",!0),u(this,"rotateSpeed",1),u(this,"enablePan",!0),u(this,"panSpeed",1),u(this,"screenSpacePanning",!0),u(this,"keyPanSpeed",7),u(this,"zoomToCursor",!1),u(this,"autoRotate",!1),u(this,"autoRotateSpeed",2),u(this,"reverseOrbit",!1),u(this,"reverseHorizontalOrbit",!1),u(this,"reverseVerticalOrbit",!1),u(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),u(this,"mouseButtons",{LEFT:o.MOUSE.ROTATE,MIDDLE:o.MOUSE.DOLLY,RIGHT:o.MOUSE.PAN}),u(this,"touches",{ONE:o.TOUCH.ROTATE,TWO:o.TOUCH.DOLLY_PAN}),u(this,"target0"),u(this,"position0"),u(this,"zoom0"),u(this,"_domElementKeyEvents",null),u(this,"getPolarAngle"),u(this,"getAzimuthalAngle"),u(this,"setPolarAngle"),u(this,"setAzimuthalAngle"),u(this,"getDistance"),u(this,"getZoomScale"),u(this,"listenToKeyEvents"),u(this,"stopListenToKeyEvents"),u(this,"saveState"),u(this,"reset"),u(this,"update"),u(this,"connect"),u(this,"dispose"),u(this,"dollyIn"),u(this,"dollyOut"),u(this,"getScale"),u(this,"setScale"),this.object=e,this.domElement=t,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>m.phi,this.getAzimuthalAngle=()=>m.theta,this.setPolarAngle=e=>{let t=h(e,2*Math.PI),n=m.phi;n<0&&(n+=2*Math.PI),t<0&&(t+=2*Math.PI);let a=Math.abs(t-n);2*Math.PI-a<a&&(t<n?t+=2*Math.PI:n+=2*Math.PI),v.phi=t-n,r.update()},this.setAzimuthalAngle=e=>{let t=h(e,2*Math.PI),n=m.theta;n<0&&(n+=2*Math.PI),t<0&&(t+=2*Math.PI);let a=Math.abs(t-n);2*Math.PI-a<a&&(t<n?t+=2*Math.PI:n+=2*Math.PI),v.theta=t-n,r.update()},this.getDistance=()=>r.object.position.distanceTo(r.target),this.listenToKeyEvents=e=>{e.addEventListener("keydown",ee),this._domElementKeyEvents=e},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",ee),this._domElementKeyEvents=null},this.saveState=()=>{r.target0.copy(r.target),r.position0.copy(r.object.position),r.zoom0=r.object.zoom},this.reset=()=>{r.target.copy(r.target0),r.object.position.copy(r.position0),r.object.zoom=r.zoom0,r.object.updateProjectionMatrix(),r.dispatchEvent(n),r.update(),l=s.NONE},this.update=(()=>{let t=new o.Vector3,a=new o.Vector3(0,1,0),i=new o.Quaternion().setFromUnitVectors(e.up,a),u=i.clone().invert(),h=new o.Vector3,w=new o.Quaternion,b=2*Math.PI;return function(){let E=r.object.position;i.setFromUnitVectors(e.up,a),u.copy(i).invert(),t.copy(E).sub(r.target),t.applyQuaternion(i),m.setFromVector3(t),r.autoRotate&&l===s.NONE&&I(2*Math.PI/60/60*r.autoRotateSpeed),r.enableDamping?(m.theta+=v.theta*r.dampingFactor,m.phi+=v.phi*r.dampingFactor):(m.theta+=v.theta,m.phi+=v.phi);let x=r.minAzimuthAngle,S=r.maxAzimuthAngle;isFinite(x)&&isFinite(S)&&(x<-Math.PI?x+=b:x>Math.PI&&(x-=b),S<-Math.PI?S+=b:S>Math.PI&&(S-=b),x<=S?m.theta=Math.max(x,Math.min(S,m.theta)):m.theta=m.theta>(x+S)/2?Math.max(x,m.theta):Math.min(S,m.theta)),m.phi=Math.max(r.minPolarAngle,Math.min(r.maxPolarAngle,m.phi)),m.makeSafe(),!0===r.enableDamping?r.target.addScaledVector(y,r.dampingFactor):r.target.add(y),r.zoomToCursor&&L||r.object.isOrthographicCamera?m.radius=H(m.radius):m.radius=H(m.radius*g),t.setFromSpherical(m),t.applyQuaternion(u),E.copy(r.target).add(t),r.object.matrixAutoUpdate||r.object.updateMatrix(),r.object.lookAt(r.target),!0===r.enableDamping?(v.theta*=1-r.dampingFactor,v.phi*=1-r.dampingFactor,y.multiplyScalar(1-r.dampingFactor)):(v.set(0,0,0),y.set(0,0,0));let _=!1;if(r.zoomToCursor&&L){let n=null;if(r.object instanceof o.PerspectiveCamera&&r.object.isPerspectiveCamera){let e=t.length();n=H(e*g);let a=e-n;r.object.position.addScaledVector(C,a),r.object.updateMatrixWorld()}else if(r.object.isOrthographicCamera){let e=new o.Vector3(O.x,O.y,0);e.unproject(r.object),r.object.zoom=Math.max(r.minZoom,Math.min(r.maxZoom,r.object.zoom/g)),r.object.updateProjectionMatrix(),_=!0;let a=new o.Vector3(O.x,O.y,0);a.unproject(r.object),r.object.position.sub(a).add(e),r.object.updateMatrixWorld(),n=t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),r.zoomToCursor=!1;null!==n&&(r.screenSpacePanning?r.target.set(0,0,-1).transformDirection(r.object.matrix).multiplyScalar(n).add(r.object.position):(d.origin.copy(r.object.position),d.direction.set(0,0,-1).transformDirection(r.object.matrix),Math.abs(r.object.up.dot(d.direction))<p?e.lookAt(r.target):(f.setFromNormalAndCoplanarPoint(r.object.up,r.target),d.intersectPlane(f,r.target))))}else r.object instanceof o.OrthographicCamera&&r.object.isOrthographicCamera&&(_=1!==g)&&(r.object.zoom=Math.max(r.minZoom,Math.min(r.maxZoom,r.object.zoom/g)),r.object.updateProjectionMatrix());return g=1,L=!1,!!(_||h.distanceToSquared(r.object.position)>c||8*(1-w.dot(r.object.quaternion))>c)&&(r.dispatchEvent(n),h.copy(r.object.position),w.copy(r.object.quaternion),_=!1,!0)}})(),this.connect=e=>{r.domElement=e,r.domElement.style.touchAction="none",r.domElement.addEventListener("contextmenu",et),r.domElement.addEventListener("pointerdown",$),r.domElement.addEventListener("pointercancel",Q),r.domElement.addEventListener("wheel",J)},this.dispose=()=>{var e,t,n,a,i,o;r.domElement&&(r.domElement.style.touchAction="auto"),null==(e=r.domElement)||e.removeEventListener("contextmenu",et),null==(t=r.domElement)||t.removeEventListener("pointerdown",$),null==(n=r.domElement)||n.removeEventListener("pointercancel",Q),null==(a=r.domElement)||a.removeEventListener("wheel",J),null==(i=r.domElement)||i.ownerDocument.removeEventListener("pointermove",K),null==(o=r.domElement)||o.ownerDocument.removeEventListener("pointerup",Q),null!==r._domElementKeyEvents&&r._domElementKeyEvents.removeEventListener("keydown",ee)};let r=this,n={type:"change"},a={type:"start"},i={type:"end"},s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},l=s.NONE,c=1e-6,m=new o.Spherical,v=new o.Spherical,g=1,y=new o.Vector3,w=new o.Vector2,b=new o.Vector2,E=new o.Vector2,x=new o.Vector2,S=new o.Vector2,_=new o.Vector2,M=new o.Vector2,A=new o.Vector2,T=new o.Vector2,C=new o.Vector3,O=new o.Vector2,L=!1,P=[],U={};function R(){return Math.pow(.95,r.zoomSpeed)}function I(e){r.reverseOrbit||r.reverseHorizontalOrbit?v.theta+=e:v.theta-=e}function F(e){r.reverseOrbit||r.reverseVerticalOrbit?v.phi+=e:v.phi-=e}let z=(()=>{let e=new o.Vector3;return function(t,r){e.setFromMatrixColumn(r,0),e.multiplyScalar(-t),y.add(e)}})(),D=(()=>{let e=new o.Vector3;return function(t,n){!0===r.screenSpacePanning?e.setFromMatrixColumn(n,1):(e.setFromMatrixColumn(n,0),e.crossVectors(r.object.up,e)),e.multiplyScalar(t),y.add(e)}})(),k=(()=>{let e=new o.Vector3;return function(t,n){let a=r.domElement;if(a&&r.object instanceof o.PerspectiveCamera&&r.object.isPerspectiveCamera){let i=r.object.position;e.copy(i).sub(r.target);let o=e.length();z(2*t*(o*=Math.tan(r.object.fov/2*Math.PI/180))/a.clientHeight,r.object.matrix),D(2*n*o/a.clientHeight,r.object.matrix)}else a&&r.object instanceof o.OrthographicCamera&&r.object.isOrthographicCamera?(z(t*(r.object.right-r.object.left)/r.object.zoom/a.clientWidth,r.object.matrix),D(n*(r.object.top-r.object.bottom)/r.object.zoom/a.clientHeight,r.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),r.enablePan=!1)}})();function j(e){r.object instanceof o.PerspectiveCamera&&r.object.isPerspectiveCamera||r.object instanceof o.OrthographicCamera&&r.object.isOrthographicCamera?g=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),r.enableZoom=!1)}function B(e){if(!r.zoomToCursor||!r.domElement)return;L=!0;let t=r.domElement.getBoundingClientRect(),n=e.clientX-t.left,a=e.clientY-t.top,i=t.width,o=t.height;O.x=n/i*2-1,O.y=-(a/o*2)+1,C.set(O.x,O.y,1).unproject(r.object).sub(r.object.position).normalize()}function H(e){return Math.max(r.minDistance,Math.min(r.maxDistance,e))}function N(e){w.set(e.clientX,e.clientY)}function V(e){x.set(e.clientX,e.clientY)}function W(){if(1==P.length)w.set(P[0].pageX,P[0].pageY);else{let e=.5*(P[0].pageX+P[1].pageX),t=.5*(P[0].pageY+P[1].pageY);w.set(e,t)}}function G(){if(1==P.length)x.set(P[0].pageX,P[0].pageY);else{let e=.5*(P[0].pageX+P[1].pageX),t=.5*(P[0].pageY+P[1].pageY);x.set(e,t)}}function Y(){let e=P[0].pageX-P[1].pageX,t=P[0].pageY-P[1].pageY,r=Math.sqrt(e*e+t*t);M.set(0,r)}function X(e){if(1==P.length)b.set(e.pageX,e.pageY);else{let t=en(e),r=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);b.set(r,n)}E.subVectors(b,w).multiplyScalar(r.rotateSpeed);let t=r.domElement;t&&(I(2*Math.PI*E.x/t.clientHeight),F(2*Math.PI*E.y/t.clientHeight)),w.copy(b)}function q(e){if(1==P.length)S.set(e.pageX,e.pageY);else{let t=en(e),r=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);S.set(r,n)}_.subVectors(S,x).multiplyScalar(r.panSpeed),k(_.x,_.y),x.copy(S)}function Z(e){var t;let n=en(e),a=e.pageX-n.x,i=e.pageY-n.y,o=Math.sqrt(a*a+i*i);A.set(0,o),T.set(0,Math.pow(A.y/M.y,r.zoomSpeed)),t=T.y,j(g/t),M.copy(A)}function $(e){var t,n,i;!1!==r.enabled&&(0===P.length&&(null==(t=r.domElement)||t.ownerDocument.addEventListener("pointermove",K),null==(n=r.domElement)||n.ownerDocument.addEventListener("pointerup",Q)),i=e,P.push(i),"touch"===e.pointerType?function(e){switch(er(e),P.length){case 1:switch(r.touches.ONE){case o.TOUCH.ROTATE:if(!1===r.enableRotate)return;W(),l=s.TOUCH_ROTATE;break;case o.TOUCH.PAN:if(!1===r.enablePan)return;G(),l=s.TOUCH_PAN;break;default:l=s.NONE}break;case 2:switch(r.touches.TWO){case o.TOUCH.DOLLY_PAN:if(!1===r.enableZoom&&!1===r.enablePan)return;r.enableZoom&&Y(),r.enablePan&&G(),l=s.TOUCH_DOLLY_PAN;break;case o.TOUCH.DOLLY_ROTATE:if(!1===r.enableZoom&&!1===r.enableRotate)return;r.enableZoom&&Y(),r.enableRotate&&W(),l=s.TOUCH_DOLLY_ROTATE;break;default:l=s.NONE}break;default:l=s.NONE}l!==s.NONE&&r.dispatchEvent(a)}(e):function(e){let t;switch(e.button){case 0:t=r.mouseButtons.LEFT;break;case 1:t=r.mouseButtons.MIDDLE;break;case 2:t=r.mouseButtons.RIGHT;break;default:t=-1}switch(t){case o.MOUSE.DOLLY:if(!1===r.enableZoom)return;B(e),M.set(e.clientX,e.clientY),l=s.DOLLY;break;case o.MOUSE.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(!1===r.enablePan)return;V(e),l=s.PAN}else{if(!1===r.enableRotate)return;N(e),l=s.ROTATE}break;case o.MOUSE.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(!1===r.enableRotate)return;N(e),l=s.ROTATE}else{if(!1===r.enablePan)return;V(e),l=s.PAN}break;default:l=s.NONE}l!==s.NONE&&r.dispatchEvent(a)}(e))}function K(e){!1!==r.enabled&&("touch"===e.pointerType?function(e){switch(er(e),l){case s.TOUCH_ROTATE:if(!1===r.enableRotate)return;X(e),r.update();break;case s.TOUCH_PAN:if(!1===r.enablePan)return;q(e),r.update();break;case s.TOUCH_DOLLY_PAN:if(!1===r.enableZoom&&!1===r.enablePan)return;r.enableZoom&&Z(e),r.enablePan&&q(e),r.update();break;case s.TOUCH_DOLLY_ROTATE:if(!1===r.enableZoom&&!1===r.enableRotate)return;r.enableZoom&&Z(e),r.enableRotate&&X(e),r.update();break;default:l=s.NONE}}(e):function(e){if(!1!==r.enabled)switch(l){case s.ROTATE:if(!1===r.enableRotate)return;b.set(e.clientX,e.clientY),E.subVectors(b,w).multiplyScalar(r.rotateSpeed);let t=r.domElement;t&&(I(2*Math.PI*E.x/t.clientHeight),F(2*Math.PI*E.y/t.clientHeight)),w.copy(b),r.update();break;case s.DOLLY:var n,a;if(!1===r.enableZoom)return;(A.set(e.clientX,e.clientY),T.subVectors(A,M),T.y>0)?(n=R(),j(g/n)):T.y<0&&(a=R(),j(g*a)),M.copy(A),r.update();break;case s.PAN:if(!1===r.enablePan)return;S.set(e.clientX,e.clientY),_.subVectors(S,x).multiplyScalar(r.panSpeed),k(_.x,_.y),x.copy(S),r.update()}}(e))}function Q(e){var t,n,a;(function(e){delete U[e.pointerId];for(let t=0;t<P.length;t++)if(P[t].pointerId==e.pointerId)return void P.splice(t,1)})(e),0===P.length&&(null==(t=r.domElement)||t.releasePointerCapture(e.pointerId),null==(n=r.domElement)||n.ownerDocument.removeEventListener("pointermove",K),null==(a=r.domElement)||a.ownerDocument.removeEventListener("pointerup",Q)),r.dispatchEvent(i),l=s.NONE}function J(e){if(!1!==r.enabled&&!1!==r.enableZoom&&(l===s.NONE||l===s.ROTATE)){var t,n;e.preventDefault(),r.dispatchEvent(a),(B(e),e.deltaY<0)?(t=R(),j(g*t)):e.deltaY>0&&(n=R(),j(g/n)),r.update(),r.dispatchEvent(i)}}function ee(e){if(!1!==r.enabled&&!1!==r.enablePan){let t=!1;switch(e.code){case r.keys.UP:k(0,r.keyPanSpeed),t=!0;break;case r.keys.BOTTOM:k(0,-r.keyPanSpeed),t=!0;break;case r.keys.LEFT:k(r.keyPanSpeed,0),t=!0;break;case r.keys.RIGHT:k(-r.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),r.update())}}function et(e){!1!==r.enabled&&e.preventDefault()}function er(e){let t=U[e.pointerId];void 0===t&&(t=new o.Vector2,U[e.pointerId]=t),t.set(e.pageX,e.pageY)}function en(e){return U[(e.pointerId===P[0].pointerId?P[1]:P[0]).pointerId]}this.dollyIn=(e=R())=>{j(g*e),r.update()},this.dollyOut=(e=R())=>{j(g/e),r.update()},this.getScale=()=>g,this.setScale=e=>{j(e),r.update()},this.getZoomScale=()=>R(),void 0!==t&&this.connect(t),this.update()}}let v=i.forwardRef(({makeDefault:e,camera:t,regress:r,domElement:o,enableDamping:s=!0,keyEvents:l=!1,onChange:c,onStart:u,onEnd:d,...f},p)=>{let h=(0,a.C)(e=>e.invalidate),v=(0,a.C)(e=>e.camera),g=(0,a.C)(e=>e.gl),y=(0,a.C)(e=>e.events),w=(0,a.C)(e=>e.setEvents),b=(0,a.C)(e=>e.set),E=(0,a.C)(e=>e.get),x=(0,a.C)(e=>e.performance),S=t||v,_=o||y.connected||g.domElement,M=i.useMemo(()=>new m(S),[S]);return(0,a.D)(()=>{M.enabled&&M.update()},-1),i.useEffect(()=>(l&&M.connect(!0===l?_:l),M.connect(_),()=>void M.dispose()),[l,_,r,M,h]),i.useEffect(()=>{let e=e=>{h(),r&&x.regress(),c&&c(e)},t=e=>{u&&u(e)},n=e=>{d&&d(e)};return M.addEventListener("change",e),M.addEventListener("start",t),M.addEventListener("end",n),()=>{M.removeEventListener("start",t),M.removeEventListener("end",n),M.removeEventListener("change",e)}},[c,u,d,M,h,w]),i.useEffect(()=>{if(e){let e=E().controls;return b({controls:M}),()=>b({controls:e})}},[e,M]),i.createElement("primitive",(0,n.A)({ref:p,object:M,enableDamping:s},f))})},8620:(e,t,r)=>{"use strict";r.d(t,{Af:()=>s,Nz:()=>a,u5:()=>l,y3:()=>d});var n=r(2616);function a(e,t,r){if(!e)return;if(!0===r(e))return e;let n=t?e.return:e.child;for(;n;){let e=a(n,t,r);if(e)return e;n=t?null:n.sibling}}function i(e){try{return Object.defineProperties(e,{_currentRenderer:{get:()=>null,set(){}},_currentRenderer2:{get:()=>null,set(){}}})}catch(t){return e}}(()=>{var e,t;return"undefined"!=typeof window&&((null==(e=window.document)?void 0:e.createElement)||(null==(t=window.navigator)?void 0:t.product)==="ReactNative")})()?n.useLayoutEffect:n.useEffect;let o=i(n.createContext(null));class s extends n.Component{render(){return n.createElement(o.Provider,{value:this._reactInternals},this.props.children)}}function l(){let e=n.useContext(o);if(null===e)throw Error("its-fine: useFiber must be called within a <FiberProvider />!");let t=n.useId();return n.useMemo(()=>{for(let r of[e,null==e?void 0:e.alternate]){if(!r)continue;let e=a(r,!1,e=>{let r=e.memoizedState;for(;r;){if(r.memoizedState===t)return!0;r=r.next}});if(e)return e}},[e,t])}let c=Symbol.for("react.context"),u=e=>null!==e&&"object"==typeof e&&"$$typeof"in e&&e.$$typeof===c;function d(){let e=function(){let e=l(),[t]=n.useState(()=>new Map);t.clear();let r=e;for(;r;){let e=r.type;u(e)&&e!==o&&!t.has(e)&&t.set(e,n.use(i(e))),r=r.return}return t}();return n.useMemo(()=>Array.from(e.keys()).reduce((t,r)=>a=>n.createElement(t,null,n.createElement(r.Provider,{...a,value:e.get(r)})),e=>n.createElement(s,{...e})),[e])}},8724:(e,t,r)=>{"use strict";e.exports=r(4561)}}]);