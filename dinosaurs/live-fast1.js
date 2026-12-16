var e1=Object.defineProperty;var Yu=(i,e)=>()=>(i&&(e=i(i=0)),e);var t1=(i,e)=>{for(var t in e)e1(i,t,{get:e[t],enumerable:!0})};function i1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function s1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sm(){let i=Qr("canvas");return i.style.display="block",i}function Xa(...i){let e="THREE."+i.shift();ea?ea("log",e,...i):console.log(e,...i)}function wm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=wm(i);let e="THREE."+i.shift();if(ea)ea("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=wm(i);let e="THREE."+i.shift();if(ea)ea("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Js(...i){let e=i.join(" ");e in Kf||(Kf[e]=!0,je(...i))}function Tm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function rd(i,e){return(i%e+e)%e}function r1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function a1(i,e,t){return i!==e?(t-i)/(e-i):0}function ka(i,e,t){return(1-t)*i+t*e}function o1(i,e,t,n){return ka(i,e,1-Math.exp(-t*n))}function c1(i,e=1){return e-Math.abs(rd(i,e*2)-e)}function l1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function u1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function h1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function d1(i,e){return i+Math.random()*(e-i)}function f1(i){return i*(.5-Math.random())}function p1(i){i!==void 0&&(Zf=i);let e=Zf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m1(i){return i*jr}function g1(i){return i*er}function x1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function y1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function v1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _1(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*x,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*x,o*l);break;case"ZYZ":i.set(c*x,c*f,o*u,o*l);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function b1(){let i={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Js("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Js("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sn]:{primaries:e,whitePoint:n,transfer:Wa,toXYZ:$f,fromXYZ:Qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:$f,fromXYZ:Qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Zu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}function Qu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function oh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xs.fromArray(i,r);let o=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),c=e.dot(Xs),l=t.dot(Xs),u=n.dot(Xs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}function I1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function L1(i){Math.abs(i)>65504&&je("DataUtils.toHalfFloat(): Value out of range."),i=lt(i,-65504,65504),Qi.floatView[0]=i;let e=Qi.uint32View[0],t=e>>23&511;return Qi.baseTable[t]+((e&8388607)>>Qi.shiftTable[t])}function D1(i){let e=i>>10;return Qi.uint32View[0]=Qi.mantissaTable[Qi.offsetTable[e]+(i&1023)]+Qi.exponentTable[e],Qi.floatView[0]}function hc(i,e,t,n,s,r){Gr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Da.x=r*Gr.x-s*Gr.y,Da.y=s*Gr.x+r*Gr.y):Da.copy(Gr),i.copy(e),i.x+=Da.x,i.y+=Da.y,i.applyMatrix4(Rm)}function k1(i,e,t,n,s,r,a,o){let c;if(e.side===en?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Oi,o),c===null)return null;vc.copy(o),vc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(vc);return l<t.near||l>t.far?null:{distance:l,point:vc.clone(),object:i}}function _c(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,mc),i.getVertexPosition(c,gc),i.getVertexPosition(l,xc);let u=k1(i,e,t,n,mc,gc,xc,dp);if(u){let h=new I;Ri.getBarycoord(dp,mc,gc,xc,h),s&&(u.uv=Ri.getInterpolatedAttribute(s,o,c,l,h,new me)),r&&(u.uv1=Ri.getInterpolatedAttribute(r,o,c,l,h,new me)),a&&(u.normal=Ri.getInterpolatedAttribute(a,o,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};Ri.getNormal(mc,gc,xc,d.normal),u.face=d,u.barycoord=h}return u}function Tc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Kc.fromBufferAttribute(o,s),Zc.fromBufferAttribute(o,r),t.distanceSqToSegment(Kc,Zc,gh,bp)>n)return;gh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(gh);if(!(l<e.near||l>e.far))return{distance:l,point:bp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Tp(i,e,t,n,s,r,a){let o=Eh.distanceSqToPoint(i);if(o<t){let c=new I;Eh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function ad(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function Rp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function X1(i,e){let t=1-i;return t*t*e}function q1(i,e){return 2*(1-i)*i*e}function Y1(i,e){return i*i*e}function Ha(i,e,t,n){return X1(i,e)+q1(i,t)+Y1(i,n)}function j1(i,e){let t=1-i;return t*t*t*e}function K1(i,e){let t=1-i;return 3*t*t*i*e}function Z1(i,e){return 3*(1-i)*i*i*e}function J1(i,e){return i*i*i*e}function Va(i,e,t,n,s){return j1(i,e)+K1(i,t)+Z1(i,n)+J1(i,s)}function $1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Cm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=ix(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,h=c;for(let d=t;d<s;d+=t){let f=i[d],x=i[d+1];f<o&&(o=f),x<c&&(c=x),f>u&&(u=f),x>h&&(h=x)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return lo(r,a,t,o,c,l,0),a}function Cm(i,e,t,n,s){let r;if(s===px(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Cp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Cp(a/n|0,i[a],i[a+1],r);return r&&ua(r,r.next)&&(ho(r),r=r.next),r}function sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ua(t,t.next)||Vt(t.prev,t,t.next)===0)){if(ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&cx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?ex(i,n,s,r):Q1(i)){e.push(c.i,i.i,l.i),ho(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=tx(sr(i),e),lo(i,e,t,n,s,r,2)):a===2&&nx(i,e,t,n,s,r):lo(sr(i),e,t,n,s,r,1);break}}}function Q1(i){let e=i.prev,t=i,n=i.next;if(Vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),h=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=d&&x.y>=h&&x.y<=f&&Ba(s,o,r,c,a,l,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function ex(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Vt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,c,l),x=Math.min(u,h,d),y=Math.max(o,c,l),m=Math.max(u,h,d),p=Ah(f,x,e,t,n),b=Ah(y,m,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=b;){if(M.x>=f&&M.x<=y&&M.y>=x&&M.y<=m&&M!==s&&M!==a&&Ba(o,u,c,h,l,d,M.x,M.y)&&Vt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=y&&v.y>=x&&v.y<=m&&v!==s&&v!==a&&Ba(o,u,c,h,l,d,v.x,v.y)&&Vt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=y&&M.y>=x&&M.y<=m&&M!==s&&M!==a&&Ba(o,u,c,h,l,d,M.x,M.y)&&Vt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=y&&v.y>=x&&v.y<=m&&v!==s&&v!==a&&Ba(o,u,c,h,l,d,v.x,v.y)&&Vt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function tx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ua(n,s)&&Im(n,t,t.next,s)&&uo(n,s)&&uo(s,n)&&(e.push(n.i,t.i,s.i),ho(t),ho(t.next),t=i=s),t=t.next}while(t!==i);return sr(t)}function nx(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hx(a,o)){let c=Lm(a,o);a=sr(a,a.next),c=sr(c,c.next),lo(a,e,t,n,s,r,0),lo(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ix(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Cm(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ux(l))}s.sort(sx);for(let r=0;r<s.length;r++)t=rx(s[r],t);return t}function sx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function rx(i,e){let t=ax(i,e);if(!t)return e;let n=Lm(t,i);return sr(n,n.next),sr(t,t.next)}function ax(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ua(i,t))return t;do{if(ua(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Pm(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);uo(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&ox(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function ox(i,e){return Vt(i.prev,i,e.prev)<0&&Vt(e.next,i,i.next)<0}function cx(i,e,t,n){let s=i;do s.z===0&&(s.z=Ah(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ah(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ux(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ba(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Pm(i,e,t,n,s,r,a,o)}function hx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dx(i,e)&&(uo(i,e)&&uo(e,i)&&fx(i,e)&&(Vt(i.prev,i,e.prev)||Vt(i,e.prev,e))||ua(i,e)&&Vt(i.prev,i,i.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ua(i,e){return i.x===e.x&&i.y===e.y}function Im(i,e,t,n){let s=Lc(Vt(i,e,t)),r=Lc(Vt(i,e,n)),a=Lc(Vt(t,n,i)),o=Lc(Vt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ic(i,t,e)||r===0&&Ic(i,n,e)||a===0&&Ic(t,i,n)||o===0&&Ic(t,e,n))}function Ic(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Lc(i){return i>0?1:i<0?-1:0}function dx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Im(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function uo(i,e){return Vt(i.prev,i,i.next)<0?Vt(i,e,i.next)>=0&&Vt(i,i.prev,e)>=0:Vt(i,e,i.prev)<0||Vt(i,i.next,e)<0}function fx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Lm(i,e){let t=Rh(i.i,i.x,i.y),n=Rh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cp(i,e,t,n){let s=Rh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function px(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Pp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ip(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function gx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lp(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=mr(i[t]);for(let s in n)e[s]=n[s]}return e}function Lp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function od(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}function As(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function _x(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Dp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function bx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function Dm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Mx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Sx(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Dm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Mx(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function Np(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function wx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return os;case"vector":case"vector2":case"vector3":case"vector4":return zi;case"color":return mo;case"quaternion":return bi;case"bool":case"boolean":return as;case"string":return cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Tx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wx(i.type);if(i.times===void 0){let n=[],s=[];bx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Oc(i.settings)&&(t.settings={inTangents:As(i.settings.inTangents,Float32Array),outTangents:As(i.settings.outTangents,Float32Array)}),t}function zp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Hp(i,e){return i.distance-e.distance}function zh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)zh(r[a],e,t,!0)}}function zm(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...zm(i.children[t]));return e}function hd(i,e,t,n){let s=zx(n);switch(t){case ed:return i*e;case ya:return i*e/s.components*s.byteLength;case wl:return i*e/s.components*s.byteLength;case ai:return i*e*2/s.components*s.byteLength;case Tl:return i*e*2/s.components*s.byteLength;case td:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case El:return i*e*4/s.components*s.byteLength;case To:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Pl:return Math.max(i,16)*Math.max(e,8)/4;case Al:case Cl:return Math.max(i,8)*Math.max(e,8)/2;case Il:case Ll:case Nl:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Co:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jl:case $l:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case eu:case tu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Po:case nu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zx(i){switch(i){case kn:case Zh:return{byteLength:1,components:1};case ga:case Jh:case tn:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case jn:case bl:case Sn:return{byteLength:4,components:1};case $h:case Qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Vp,Fh,Gp,ur,Wp,fa,Oi,en,St,Bi,pa,Oh,Bh,kh,xl,hr,Xp,qp,Yp,jp,Kp,Mo,Zp,Jp,Hh,Vh,$p,Qp,em,tm,nm,im,sm,rm,am,Bc,kc,Hc,Zr,Vc,Gc,Wc,Xc,yl,om,cm,Mi,Gh,Wh,Xh,So,qh,Yh,jh,wh,lm,Kh,Ds,dr,fr,vl,wo,vi,zn,Jr,kt,_l,pr,vt,ma,ri,kn,Zh,Jh,ga,bl,jn,Sn,tn,Ml,Sl,xa,$h,Qh,ed,td,Kn,Ci,Ns,ya,wl,ai,Tl,El,To,Eo,Ao,Ro,Al,Rl,Cl,Pl,Il,Ll,Dl,Nl,zl,Co,Ul,Fl,Ol,Bl,kl,Hl,Vl,Gl,Wl,Xl,ql,Yl,jl,Kl,Zl,Jl,$l,Ql,eu,tu,Po,nu,um,hm,dm,$s,Qs,Uc,Th,js,Ks,Ga,iu,fm,nd,Io,va,pm,Lo,mm,Si,Pt,sn,Wa,Mt,Fc,gm,xm,ym,vm,su,_m,bm,ru,Mm,id,au,sd,yi,$r,Kf,ea,Em,_i,_n,Zf,jr,er,Ae,me,Et,I,ju,Jf,st,Ku,$f,Qf,ot,Pr,qc,M1,ta,S1,Ju,rn,At,Yc,an,qa,jc,He,Ir,pi,w1,T1,bs,nc,Gn,ep,tp,Pi,na,E1,np,Lr,Yi,ic,Ra,A1,R1,ip,sp,rp,ap,C1,Dr,$u,ut,Ke,P1,ia,Am,Ms,sc,_e,bn,sa,Ya,mi,ji,eh,Ki,Nr,zr,op,th,nh,ih,sh,rh,ah,Ri,qt,Zi,gi,rc,Ur,Fr,Or,Ss,ws,Ws,Ca,ac,oc,Xs,Qi,Cn,$t,cc,N1,It,ja,Ka,Fe,z1,Pa,ch,mn,U1,ei,lh,Br,Wn,Ia,pn,et,ts,Rn,Ii,uh,F1,O1,ti,B1,Mn,tr,kr,La,Hr,Vr,Gr,Da,Rm,lc,Na,uc,cp,hh,lp,ra,Ji,dh,dc,fc,Rs,Yt,up,qs,pc,hp,mc,gc,xc,fh,yc,dp,vc,Ue,za,fp,pp,H1,mp,bc,ph,gp,mh,Za,aa,si,xp,V1,Ja,ns,Wr,yp,Mc,vp,G1,Ua,Fa,Lt,Ys,W1,Sc,Cs,is,Kc,Zc,_p,Oa,wc,gh,bp,nr,Mp,Sp,Li,$a,oa,wp,Eh,Ec,Ac,Ps,Qa,ss,Di,Jc,eo,Un,ir,Gt,to,$c,Rc,Cc,xh,Pc,no,Xn,ca,Qc,Ep,Ap,yh,vh,_h,Qt,io,el,so,tl,ro,ao,oo,nl,il,co,la,Ch,Zs,fo,mx,Is,gn,Fn,rs,ha,cd,yx,vx,Dt,sl,rt,on,On,rl,al,Ni,ol,po,cl,ll,Bn,as,mo,os,ul,bi,cs,zi,ls,ni,hl,Nm,qn,$i,Ph,Ui,Xr,dl,go,rr,ar,xo,bh,Up,Fp,da,Dc,Nc,Ai,or,Ts,Op,Bp,Bt,Ih,yo,Lh,cr,Ls,Dh,lr,Yn,Mh,vo,qr,Yr,fl,pl,ml,ld,Ex,ud,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nh,Ct,gl,Nx,Fi,kp,_o,Uh,Es,zc,Sh,bo,dd=Yu(()=>{"use strict";Vp=0,Fh=1,Gp=2,ur=1,Wp=2,fa=3,Oi=0,en=1,St=2,Bi=0,pa=1,Oh=2,Bh=3,kh=4,xl=5,hr=100,Xp=101,qp=102,Yp=103,jp=104,Kp=200,Mo=201,Zp=202,Jp=203,Hh=204,Vh=205,$p=206,Qp=207,em=208,tm=209,nm=210,im=211,sm=212,rm=213,am=214,Bc=0,kc=1,Hc=2,Zr=3,Vc=4,Gc=5,Wc=6,Xc=7,yl=0,om=1,cm=2,Mi=0,Gh=1,Wh=2,Xh=3,So=4,qh=5,Yh=6,jh=7,wh="attached",lm="detached",Kh=300,Ds=301,dr=302,fr=303,vl=304,wo=306,vi=1e3,zn=1001,Jr=1002,kt=1003,_l=1004,pr=1005,vt=1006,ma=1007,ri=1008,kn=1009,Zh=1010,Jh=1011,ga=1012,bl=1013,jn=1014,Sn=1015,tn=1016,Ml=1017,Sl=1018,xa=1020,$h=35902,Qh=35899,ed=1021,td=1022,Kn=1023,Ci=1026,Ns=1027,ya=1028,wl=1029,ai=1030,Tl=1031,El=1033,To=33776,Eo=33777,Ao=33778,Ro=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,Il=36196,Ll=37492,Dl=37496,Nl=37488,zl=37489,Co=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,kl=37811,Hl=37812,Vl=37813,Gl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,jl=37819,Kl=37820,Zl=37821,Jl=36492,$l=36494,Ql=36495,eu=36283,tu=36284,Po=36285,nu=36286,um=2200,hm=2201,dm=2202,$s=2300,Qs=2301,Uc=2302,Th=2303,js=2400,Ks=2401,Ga=2402,iu=2500,fm=2501,nd=0,Io=1,va=2,pm=3200,Lo=0,mm=1,Si="",Pt="srgb",sn="srgb-linear",Wa="linear",Mt="srgb",Fc=7680,gm=519,xm=512,ym=513,vm=514,su=515,_m=516,bm=517,ru=518,Mm=519,id=35044,au=35048,sd="300 es",yi=2e3,$r=2001;Kf={},ea=null;Em={[Bc]:kc,[Hc]:Wc,[Vc]:Xc,[Zr]:Gc,[kc]:Bc,[Wc]:Hc,[Xc]:Vc,[Gc]:Zr},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zf=1234567,jr=Math.PI/180,er=180/Math.PI;Ae={DEG2RAD:jr,RAD2DEG:er,generateUUID:ii,clamp:lt,euclideanModulo:rd,mapLinear:r1,inverseLerp:a1,lerp:ka,damp:o1,pingpong:c1,smoothstep:l1,smootherstep:u1,randInt:h1,randFloat:d1,randFloatSpread:f1,seededRandom:p1,degToRad:m1,radToDeg:g1,isPowerOfTwo:x1,ceilPowerOfTwo:y1,floorPowerOfTwo:v1,setQuaternionFromProperEuler:_1,normalize:Tt,denormalize:xi},me=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],x=r[a+2],y=r[a+3];if(h!==y||c!==d||l!==f||u!==x){let m=c*d+l*f+u*x+h*y;m<0&&(d=-d,f=-f,x=-x,y=-y,m=-m);let p=1-o;if(m<.9995){let b=Math.acos(m),M=Math.sin(b);p=Math.sin(p*b)/M,o=Math.sin(o*b)/M,c=c*p+d*o,l=l*p+f*o,u=u*p+x*o,h=h*p+y*o}else{c=c*p+d*o,l=l*p+f*o,u=u*p+x*o,h=h*p+y*o;let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+u*h+c*f-l*d,e[t+1]=c*x+u*d+l*h-o*f,e[t+2]=l*x+u*f+o*d-c*h,e[t+3]=u*x-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),f=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*x,this._y=l*f*h-d*u*x,this._z=l*u*x+d*f*h,this._w=l*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+l*f*x,this._y=l*f*h-d*u*x,this._z=l*u*x-d*f*h,this._w=l*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-l*f*x,this._y=l*f*h+d*u*x,this._z=l*u*x+d*f*h,this._w=l*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-l*f*x,this._y=l*f*h+d*u*x,this._z=l*u*x-d*f*h,this._w=l*u*h+d*f*x;break;case"YZX":this._x=d*u*h+l*f*x,this._y=l*f*h+d*u*x,this._z=l*u*x-d*f*h,this._w=l*u*h-d*f*x;break;case"XZY":this._x=d*u*h-l*f*x,this._y=l*f*h-d*u*x,this._z=l*u*x+d*f*h,this._w=l*u*h+d*f*x;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ju.copy(this).projectOnVector(e),this.sub(ju)}reflect(e){return this.sub(ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ju=new I,Jf=new Et,st=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],x=n[8],y=s[0],m=s[3],p=s[6],b=s[1],M=s[4],v=s[7],w=s[2],S=s[5],A=s[8];return r[0]=a*y+o*b+c*w,r[3]=a*m+o*M+c*S,r[6]=a*p+o*v+c*A,r[1]=l*y+u*b+h*w,r[4]=l*m+u*M+h*S,r[7]=l*p+u*v+h*A,r[2]=d*y+f*b+x*w,r[5]=d*m+f*M+x*S,r[8]=d*p+f*v+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,x=t*h+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ku.makeScale(e,t)),this}rotate(e){return Js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ku.makeRotation(-e)),this}translate(e,t){return Js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ku=new st,$f=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot=b1();qc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=Qr("canvas")),Pr.width=e.width,Pr.height=e.height;let s=Pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(es(t[n]/255)*255):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},M1=0,ta=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zu(s[a].image)):r.push(Zu(s[a]))}else r=Zu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};S1=0,Ju=new I,rn=class i extends _i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=vt,a=ri,o=Kn,c=kn,l=i.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=ii(),this.name="",this.source=new ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ju).x}get height(){return this.source.getSize(Ju).y}get depth(){return this.source.getSize(Ju).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vi:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vi:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Kh;rn.DEFAULT_ANISOTROPY=1;At=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],x=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(f+1)/2,w=(p+1)/2,S=(u+d)/4,A=(h+y)/4,g=(x+m)/4;return M>v&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=A/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=g/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=g/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-x)*(m-x)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(h-y)/b,this.z=(d-u)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yc=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new rn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ta(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Yc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qa=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},jc=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},He=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,h,d,f,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,f,x,y,m)}set(e,t,n,s,r,a,o,c,l,u,h,d,f,x,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=x,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ir.setFromMatrixColumn(e,0).length(),r=1/Ir.setFromMatrixColumn(e,1).length(),a=1/Ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,x=o*u,y=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+x*l,t[5]=d-y*l,t[9]=-o*c,t[2]=y-d*l,t[6]=x+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,x=l*u,y=l*h;t[0]=d+y*o,t[4]=x*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-x,t[6]=y+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,x=l*u,y=l*h;t[0]=d-y*o,t[4]=-a*h,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,x=o*u,y=o*h;t[0]=c*u,t[4]=x*l-f,t[8]=d*l+y,t[1]=c*h,t[5]=y*l+d,t[9]=f*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,x=o*c,y=o*l;t[0]=c*u,t[4]=y-d*h,t[8]=x*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+x,t[10]=d-y*h}else if(e.order==="XZY"){let d=a*c,f=a*l,x=o*c,y=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=a*u,t[9]=f*h-x,t[2]=x*h-f,t[6]=o*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(w1,e,T1)}lookAt(e,t,n){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),bs.crossVectors(n,Gn),bs.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),bs.crossVectors(n,Gn)),bs.normalize(),nc.crossVectors(Gn,bs),s[0]=bs.x,s[4]=nc.x,s[8]=Gn.x,s[1]=bs.y,s[5]=nc.y,s[9]=Gn.y,s[2]=bs.z,s[6]=nc.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],x=n[2],y=n[6],m=n[10],p=n[14],b=n[3],M=n[7],v=n[11],w=n[15],S=s[0],A=s[4],g=s[8],_=s[12],E=s[1],P=s[5],D=s[9],C=s[13],R=s[2],N=s[6],U=s[10],F=s[14],H=s[3],O=s[7],G=s[11],W=s[15];return r[0]=a*S+o*E+c*R+l*H,r[4]=a*A+o*P+c*N+l*O,r[8]=a*g+o*D+c*U+l*G,r[12]=a*_+o*C+c*F+l*W,r[1]=u*S+h*E+d*R+f*H,r[5]=u*A+h*P+d*N+f*O,r[9]=u*g+h*D+d*U+f*G,r[13]=u*_+h*C+d*F+f*W,r[2]=x*S+y*E+m*R+p*H,r[6]=x*A+y*P+m*N+p*O,r[10]=x*g+y*D+m*U+p*G,r[14]=x*_+y*C+m*F+p*W,r[3]=b*S+M*E+v*R+w*H,r[7]=b*A+M*P+v*N+w*O,r[11]=b*g+M*D+v*U+w*G,r[15]=b*_+M*C+v*F+w*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],x=e[3],y=e[7],m=e[11],p=e[15],b=c*f-l*d,M=o*f-l*h,v=o*d-c*h,w=a*f-l*u,S=a*d-c*u,A=a*h-o*u;return t*(y*b-m*M+p*v)-n*(x*b-m*w+p*S)+s*(x*M-y*w+p*A)-r*(x*v-y*S+m*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],x=e[12],y=e[13],m=e[14],p=e[15],b=t*o-n*a,M=t*c-s*a,v=t*l-r*a,w=n*c-s*o,S=n*l-r*o,A=s*l-r*c,g=u*y-h*x,_=u*m-d*x,E=u*p-f*x,P=h*m-d*y,D=h*p-f*y,C=d*p-f*m,R=b*C-M*D+v*P+w*E-S*_+A*g;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/R;return e[0]=(o*C-c*D+l*P)*N,e[1]=(s*D-n*C-r*P)*N,e[2]=(y*A-m*S+p*w)*N,e[3]=(d*S-h*A-f*w)*N,e[4]=(c*E-a*C-l*_)*N,e[5]=(t*C-s*E+r*_)*N,e[6]=(m*v-x*A-p*M)*N,e[7]=(u*A-d*v+f*M)*N,e[8]=(a*D-o*E+l*g)*N,e[9]=(n*E-t*D-r*g)*N,e[10]=(x*S-y*v+p*b)*N,e[11]=(h*v-u*S-f*b)*N,e[12]=(o*_-a*P-c*g)*N,e[13]=(t*P-n*_+s*g)*N,e[14]=(y*M-x*w-m*b)*N,e[15]=(u*w-h*M+d*b)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,x=r*h,y=a*u,m=a*h,p=o*h,b=c*l,M=c*u,v=c*h,w=n.x,S=n.y,A=n.z;return s[0]=(1-(y+p))*w,s[1]=(f+v)*w,s[2]=(x-M)*w,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(x+M)*A,s[9]=(m-b)*A,s[10]=(1-(d+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ir.set(s[0],s[1],s[2]).length(),o=Ir.set(s[4],s[5],s[6]).length(),c=Ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let l=1/a,u=1/o,h=1/c;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=yi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),x,y;if(c)x=r/(a-r),y=a*r/(a-r);else if(o===yi)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===$r)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=yi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),x,y;if(c)x=1/(a-r),y=a/(a-r);else if(o===yi)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===$r)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ir=new I,pi=new He,w1=new I(0,0,0),T1=new I(1,1,1),bs=new I,nc=new I,Gn=new I,ep=new He,tp=new Et,Pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ep,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tp.setFromEuler(this),this.setFromQuaternion(tp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},E1=0,np=new I,Lr=new Et,Yi=new He,ic=new I,Ra=new I,A1=new I,R1=new Et,ip=new I(1,0,0),sp=new I(0,1,0),rp=new I(0,0,1),ap={type:"added"},C1={type:"removed"},Dr={type:"childadded",child:null},$u={type:"childremoved",child:null},ut=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Pi,n=new Et,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new st}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(ip,e)}rotateY(e){return this.rotateOnAxis(sp,e)}rotateZ(e){return this.rotateOnAxis(rp,e)}translateOnAxis(e,t){return np.copy(e).applyQuaternion(this.quaternion),this.position.add(np.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ip,e)}translateY(e){return this.translateOnAxis(sp,e)}translateZ(e){return this.translateOnAxis(rp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ic.copy(e):ic.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Ra,ic,this.up):Yi.lookAt(ic,Ra,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(Yi),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ap),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C1),$u.child=e,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ap),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,A1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,R1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ut.DEFAULT_UP=new I(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ke=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},P1={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(P1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},sc={h:0,s:0,l:0};_e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=rd(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Qu(a,r,e+1/3),this.g=Qu(a,r,e),this.b=Qu(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=Am[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Kr(e.r),this.g=Kr(e.g),this.b=Kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return ot.workingToColorSpace(bn.copy(this),e),Math.round(lt(bn.r*255,0,255))*65536+Math.round(lt(bn.g*255,0,255))*256+Math.round(lt(bn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Pt){ot.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(sc);let n=ka(Ms.h,sc.h,t),s=ka(Ms.s,sc.s,t),r=ka(Ms.l,sc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new _e;_e.NAMES=Am;sa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ya=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new I,ji=new I,eh=new I,Ki=new I,Nr=new I,zr=new I,op=new I,th=new I,nh=new I,ih=new I,sh=new At,rh=new At,ah=new At,Ri=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),ji.subVectors(n,t),eh.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(ji),c=mi.dot(eh),l=ji.dot(ji),u=ji.dot(eh),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,x=(a*u-o*c)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(a,Ki.y),c.addScaledVector(o,Ki.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return sh.setScalar(0),rh.setScalar(0),ah.setScalar(0),sh.fromBufferAttribute(e,t),rh.fromBufferAttribute(e,n),ah.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sh,r.x),a.addScaledVector(rh,r.y),a.addScaledVector(ah,r.z),a}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),ji.subVectors(e,t),mi.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),mi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Nr.subVectors(s,n),zr.subVectors(r,n),th.subVectors(e,n);let c=Nr.dot(th),l=zr.dot(th);if(c<=0&&l<=0)return t.copy(n);nh.subVectors(e,s);let u=Nr.dot(nh),h=zr.dot(nh);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Nr,a);ih.subVectors(e,r);let f=Nr.dot(ih),x=zr.dot(ih);if(x>=0&&f<=x)return t.copy(r);let y=f*l-c*x;if(y<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(zr,o);let m=u*x-f*h;if(m<=0&&h-u>=0&&f-x>=0)return op.subVectors(r,s),o=(h-u)/(h-u+(f-x)),t.copy(s).addScaledVector(op,o);let p=1/(m+y+d);return a=y*p,o=d*p,t.copy(n).addScaledVector(Nr,a).addScaledVector(zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rc.copy(n.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ca),ac.subVectors(this.max,Ca),Ur.subVectors(e.a,Ca),Fr.subVectors(e.b,Ca),Or.subVectors(e.c,Ca),Ss.subVectors(Fr,Ur),ws.subVectors(Or,Fr),Ws.subVectors(Ur,Or);let t=[0,-Ss.z,Ss.y,0,-ws.z,ws.y,0,-Ws.z,Ws.y,Ss.z,0,-Ss.x,ws.z,0,-ws.x,Ws.z,0,-Ws.x,-Ss.y,Ss.x,0,-ws.y,ws.x,0,-Ws.y,Ws.x,0];return!oh(t,Ur,Fr,Or,ac)||(t=[1,0,0,0,1,0,0,0,1],!oh(t,Ur,Fr,Or,ac))?!1:(oc.crossVectors(Ss,ws),t=[oc.x,oc.y,oc.z],oh(t,Ur,Fr,Or,ac))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new I,new I,new I,new I,new I,new I,new I,new I],gi=new I,rc=new qt,Ur=new I,Fr=new I,Or=new I,Ss=new I,ws=new I,Ws=new I,Ca=new I,ac=new I,oc=new I,Xs=new I;Qi=I1();Cn=class{static toHalfFloat(e){return L1(e)}static fromHalfFloat(e){return D1(e)}},$t=new I,cc=new me,N1=0,It=class extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=id,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}},ja=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ka=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Fe=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},z1=new qt,Pa=new I,ch=new I,mn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):z1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);let t=Pa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ch.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(ch)),this.expandByPoint(Pa.copy(e.center).sub(ch))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},U1=0,ei=new He,lh=new ut,Br=new I,Wn=new qt,Ia=new qt,pn=new I,et=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(i1(e)?Ka:ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(Wn.min,Ia.min),Wn.expandByPoint(pn),pn.addVectors(Wn.max,Ia.max),Wn.expandByPoint(pn)):(Wn.expandByPoint(Ia.min),Wn.expandByPoint(Ia.max))}Wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)pn.fromBufferAttribute(o,l),c&&(Br.fromBufferAttribute(e,l),pn.add(Br)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let g=0;g<n.count;g++)o[g]=new I,c[g]=new I;let l=new I,u=new I,h=new I,d=new me,f=new me,x=new me,y=new I,m=new I;function p(g,_,E){l.fromBufferAttribute(n,g),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,E),d.fromBufferAttribute(r,g),f.fromBufferAttribute(r,_),x.fromBufferAttribute(r,E),u.sub(l),h.sub(l),f.sub(d),x.sub(d);let P=1/(f.x*x.y-x.x*f.y);isFinite(P)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(P),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(P),o[g].add(y),o[_].add(y),o[E].add(y),c[g].add(m),c[_].add(m),c[E].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let g=0,_=b.length;g<_;++g){let E=b[g],P=E.start,D=E.count;for(let C=P,R=P+D;C<R;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let M=new I,v=new I,w=new I,S=new I;function A(g){w.fromBufferAttribute(s,g),S.copy(w);let _=o[g];M.copy(_),M.sub(w.multiplyScalar(w.dot(_))).normalize(),v.crossVectors(S,_);let P=v.dot(c[g])<0?-1:1;a.setXYZW(g,M.x,M.y,M.z,P)}for(let g=0,_=b.length;g<_;++g){let E=b[g],P=E.start,D=E.count;for(let C=P,R=P+D;C<R;C+=3)A(e.getX(C+0)),A(e.getX(C+1)),A(e.getX(C+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,x=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*u;for(let p=0;p<u;p++)d[x++]=l[f++]}return new It(d,u,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=id,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Rn=new I,Ii=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},uh=new I,F1=new I,O1=new st,ti=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uh.subVectors(n,t).cross(F1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||O1.getNormalMatrix(e),s=this.coplanarPoint(uh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},B1=0,Mn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=pa,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Vh,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fc,this.stencilZFail=Fc,this.stencilZPass=Fc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tr=class extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},La=new I,Hr=new I,Vr=new I,Gr=new me,Da=new me,Rm=new He,lc=new I,Na=new I,uc=new I,cp=new me,hh=new me,lp=new me,ra=class extends ut{constructor(e=new tr){if(super(),this.isSprite=!0,this.type="Sprite",kr===void 0){kr=new et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ts(t,5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute("position",new Ii(n,3,0,!1)),kr.setAttribute("uv",new Ii(n,2,3,!1))}this.geometry=kr,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&it('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),Rm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Vr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;hc(lc.set(-.5,-.5,0),Vr,a,Hr,s,r),hc(Na.set(.5,-.5,0),Vr,a,Hr,s,r),hc(uc.set(.5,.5,0),Vr,a,Hr,s,r),cp.set(0,0),hh.set(1,0),lp.set(1,1);let o=e.ray.intersectTriangle(lc,Na,uc,!1,La);if(o===null&&(hc(Na.set(-.5,.5,0),Vr,a,Hr,s,r),hh.set(0,1),o=e.ray.intersectTriangle(lc,uc,Na,!1,La),o===null))return;let c=e.ray.origin.distanceTo(La);c<e.near||c>e.far||t.push({distance:c,point:La.clone(),uv:Ri.getInterpolation(La,lc,Na,uc,cp,hh,lp,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Ji=new I,dh=new I,dc=new I,fc=new I,Rs=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dh.copy(e).add(t).multiplyScalar(.5),dc.copy(t).sub(e).normalize(),fc.copy(this.origin).sub(dh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(dc),o=fc.dot(this.direction),c=-fc.dot(dc),l=fc.lengthSq(),u=Math.abs(1-a*a),h,d,f,x;if(u>0)if(h=a*c-o,d=a*o-c,x=r*u,h>=0)if(d>=-x)if(d<=x){let y=1/u;h*=y,d*=y,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-x?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=x?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dh).addScaledVector(dc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,x=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=n.x-a.x,b=n.y-a.y,M=n.z-a.z,v=Math.abs(c),w=Math.abs(l),S=Math.abs(u),A,g,_,E,P,D,C,R,N,U,F,H;if(v>=w&&v>=S?(_=c,D=h,N=x,H=p,c>=0?(A=l,g=u,E=d,P=f,C=y,R=m,U=b,F=M):(A=u,g=l,E=f,P=d,C=m,R=y,U=M,F=b)):w>=S?(_=l,D=d,N=y,H=b,l>=0?(A=u,g=c,E=f,P=h,C=m,R=x,U=M,F=p):(A=c,g=u,E=h,P=f,C=x,R=m,U=p,F=M)):(_=u,D=f,N=m,H=M,u>=0?(A=c,g=l,E=h,P=d,C=x,R=y,U=p,F=b):(A=l,g=c,E=d,P=h,C=y,R=x,U=b,F=p)),_===0)return null;let O=A/_,G=g/_,W=1/_,Y=E-O*D,Z=P-G*D,Te=C-O*N,xe=R-G*N,Ne=U-O*H,Q=F-G*H,te=Ne*xe-Q*Te,ye=Y*Q-Z*Ne,ce=Te*Z-xe*Y;if(s){if(te<0||ye<0||ce<0)return null}else if((te<0||ye<0||ce<0)&&(te>0||ye>0||ce>0))return null;let se=te+ye+ce;if(se===0)return null;let be=W*(te*D+ye*N+ce*H);return(se>0?be<0:be>0)?null:this.at(be/se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},up=new He,qs=new Rs,pc=new mn,hp=new I,mc=new I,gc=new I,xc=new I,fh=new I,yc=new I,dp=new I,vc=new I,Ue=class extends ut{constructor(e=new et,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){yc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(fh.fromBufferAttribute(h,e),a?yc.addScaledVector(fh,u):yc.addScaledVector(fh.sub(t),u))}t.add(yc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),qs.copy(e.ray).recast(e.near),!(pc.containsPoint(qs.origin)===!1&&(qs.intersectSphere(pc,hp)===null||qs.origin.distanceToSquared(hp)>(e.far-e.near)**2))&&(up.copy(r).invert(),qs.copy(e.ray).applyMatrix4(up),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let m=d[x],p=a[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,w=M;v<w;v+=3){let S=o.getX(v),A=o.getX(v+1),g=o.getX(v+2);s=_c(this,p,e,n,l,u,h,S,A,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=x,p=y;m<p;m+=3){let b=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=_c(this,a,e,n,l,u,h,b,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let m=d[x],p=a[m.materialIndex],b=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=b,w=M;v<w;v+=3){let S=v,A=v+1,g=v+2;s=_c(this,p,e,n,l,u,h,S,A,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=x,p=y;m<p;m+=3){let b=m,M=m+1,v=m+2;s=_c(this,a,e,n,l,u,h,b,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};za=new At,fp=new At,pp=new At,H1=new At,mp=new He,bc=new I,ph=new mn,gp=new He,mh=new Rs,Za=class extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bc),this.boundingBox.expandByPoint(bc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bc),this.boundingSphere.expandByPoint(bc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ph.copy(this.boundingSphere),ph.applyMatrix4(s),e.ray.intersectsSphere(ph)!==!1&&(gp.copy(s).invert(),mh.copy(e.ray).applyMatrix4(gp),!(this.boundingBox!==null&&mh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lm?this.bindMatrixInverse.copy(this.bindMatrix).invert():je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;fp.fromBufferAttribute(s.attributes.skinIndex,e),pp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(za.copy(t),t.set(0,0,0,0)):(za.set(...t,1),t.set(0,0,0)),za.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=pp.getComponent(r);if(a!==0){let o=fp.getComponent(r);mp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(H1.copy(za).applyMatrix4(mp),a)}}return t.isVector4&&(t.w=za.w),t.applyMatrix4(this.bindMatrixInverse)}},aa=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},si=class extends rn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=kt,u=kt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xp=new He,V1=new He,Ja=class i{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:V1;xp.multiplyMatrices(o,t[r]),xp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new si(t,e,e,Kn,Sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(je("Skeleton: No bone found with UUID:",r),a=new aa),this.bones.push(a),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ns=class extends It{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wr=new He,yp=new He,Mc=[],vp=new qt,G1=new He,Ua=new Ue,Fa=new mn,Lt=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,G1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),vp.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(vp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wr),Fa.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(n),e.ray.intersectsSphere(Fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),yp.multiplyMatrices(n,Wr),Ua.matrixWorld=yp,Ua.raycast(e,Mc);for(let a=0,o=Mc.length;a<o;a++){let c=Mc[a];c.instanceId=r,c.object=this,t.push(c)}Mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(s*this.count),s,this.count,ya,Sn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ys=new mn,W1=new me(.5,.5),Sc=new I,Cs=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],x=r[8],y=r[9],m=r[10],p=r[11],b=r[12],M=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-a,f-u,p-x,w-b).normalize(),s[1].setComponents(l+a,f+u,p+x,w+b).normalize(),s[2].setComponents(l+o,f+h,p+y,w+M).normalize(),s[3].setComponents(l-o,f-h,p-y,w-M).normalize(),n)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(l-c,f-d,p-m,w-v).normalize();else if(s[4].setComponents(l-c,f-d,p-m,w-v).normalize(),t===yi)s[5].setComponents(l+c,f+d,p+m,w+v).normalize();else if(t===$r)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=W1.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sc.x=s.normal.x>0?e.max.x:e.min.x,Sc.y=s.normal.y>0?e.max.y:e.min.y,Sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},is=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kc=new I,Zc=new I,_p=new He,Oa=new Rs,wc=new mn,gh=new I,bp=new I,nr=class extends ut{constructor(e=new et,t=new is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Kc.fromBufferAttribute(t,s-1),Zc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Kc.distanceTo(Zc);e.setAttribute("lineDistance",new Fe(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(s),wc.radius+=r,e.ray.intersectsSphere(wc)===!1)return;_p.copy(s).invert(),Oa.copy(e.ray).applyMatrix4(_p);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let y=f,m=x-1;y<m;y+=l){let p=u.getX(y),b=u.getX(y+1),M=Tc(this,e,Oa,c,p,b,y);M&&t.push(M)}if(this.isLineLoop){let y=u.getX(x-1),m=u.getX(f),p=Tc(this,e,Oa,c,y,m,x-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let y=f,m=x-1;y<m;y+=l){let p=Tc(this,e,Oa,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Tc(this,e,Oa,c,x-1,f,x-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Mp=new I,Sp=new I,Li=class extends nr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mp.fromBufferAttribute(t,s),Sp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mp.distanceTo(Sp);e.setAttribute("lineDistance",new Fe(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$a=class extends nr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},oa=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wp=new He,Eh=new Rs,Ec=new mn,Ac=new I,Ps=class extends ut{constructor(e=new et,t=new oa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(s),Ec.radius+=r,e.ray.intersectsSphere(Ec)===!1)return;wp.copy(s).invert(),Eh.copy(e.ray).applyMatrix4(wp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let x=d,y=f;x<y;x++){let m=l.getX(x);Ac.fromBufferAttribute(h,m),Tp(Ac,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=d,y=f;x<y;x++)Ac.fromBufferAttribute(h,x),Tp(Ac,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Qa=class extends rn{constructor(e=[],t=Ds,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ss=class extends rn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Di=class extends rn{constructor(e,t,n=jn,s,r,a,o=kt,c=kt,l,u=Ci,h=1){if(u!==Ci&&u!==Ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jc=class extends Di{constructor(e,t=jn,n=Ds,s,r,a=kt,o=kt,c,l=Ci){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eo=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Un=class i extends et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(h,2));function x(y,m,p,b,M,v,w,S,A,g,_){let E=v/A,P=w/g,D=v/2,C=w/2,R=S/2,N=A+1,U=g+1,F=0,H=0,O=new I;for(let G=0;G<U;G++){let W=G*P-C;for(let Y=0;Y<N;Y++){let Z=Y*E-D;O[y]=Z*b,O[m]=W*M,O[p]=R,l.push(O.x,O.y,O.z),O[y]=0,O[m]=0,O[p]=S>0?1:-1,u.push(O.x,O.y,O.z),h.push(Y/A),h.push(1-G/g),F+=1}}for(let G=0;G<g;G++)for(let W=0;W<A;W++){let Y=d+W+N*G,Z=d+W+N*(G+1),Te=d+(W+1)+N*(G+1),xe=d+(W+1)+N*G;c.push(Y,Z,xe),c.push(Z,Te,xe),H+=6}o.addGroup(f,H,_),f+=H,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ir=class i extends et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,u=new me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gt=class i extends et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],x=0,y=[],m=n/2,p=0;b(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Fe(h,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function b(){let v=new I,w=new I,S=0,A=(t-e)/n;for(let g=0;g<=r;g++){let _=[],E=g/r,P=E*(t-e)+e;for(let D=0;D<=s;D++){let C=D/s,R=C*c+o,N=Math.sin(R),U=Math.cos(R);w.x=P*N,w.y=-E*n+m,w.z=P*U,h.push(w.x,w.y,w.z),v.set(N,A,U).normalize(),d.push(v.x,v.y,v.z),f.push(C,1-E),_.push(x++)}y.push(_)}for(let g=0;g<s;g++)for(let _=0;_<r;_++){let E=y[_][g],P=y[_+1][g],D=y[_+1][g+1],C=y[_][g+1];(e>0||_!==0)&&(u.push(E,P,C),S+=3),(t>0||_!==r-1)&&(u.push(P,D,C),S+=3)}l.addGroup(p,S,0),p+=S}function M(v){let w=x,S=new me,A=new I,g=0,_=v===!0?e:t,E=v===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),x++;let P=x;for(let D=0;D<=s;D++){let R=D/s*c+o,N=Math.cos(R),U=Math.sin(R);A.x=_*U,A.y=m*E,A.z=_*N,h.push(A.x,A.y,A.z),d.push(0,E,0),S.x=N*.5+.5,S.y=U*.5*E+.5,f.push(S.x,S.y),x++}for(let D=0;D<s;D++){let C=w+D,R=P+D;v===!0?u.push(R,R+1,C):u.push(R+1,R,C),g+=3}l.addGroup(p,g,v===!0?1:2),p+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},to=class i extends Gt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$c=class i extends et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new I,v=new I,w=new I;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],v),f(t[S+2],w),c(M,v,w,b)}function c(b,M,v,w){let S=w+1,A=[];for(let g=0;g<=S;g++){A[g]=[];let _=b.clone().lerp(v,g/S),E=M.clone().lerp(v,g/S),P=S-g;for(let D=0;D<=P;D++)D===0&&g===S?A[g][D]=_:A[g][D]=_.clone().lerp(E,D/P)}for(let g=0;g<S;g++)for(let _=0;_<2*(S-g)-1;_++){let E=Math.floor(_/2);_%2===0?(d(A[g][E+1]),d(A[g+1][E]),d(A[g][E])):(d(A[g][E+1]),d(A[g+1][E+1]),d(A[g+1][E]))}}function l(b){let M=new I;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(b),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){let b=new I;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let v=m(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;a.push(v,1-w)}x(),h()}function h(){for(let b=0;b<a.length;b+=6){let M=a[b+0],v=a[b+2],w=a[b+4],S=Math.max(M,v,w),A=Math.min(M,v,w);S>.9&&A<.1&&(M<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,M){let v=b*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function x(){let b=new I,M=new I,v=new I,w=new I,S=new me,A=new me,g=new me;for(let _=0,E=0;_<r.length;_+=9,E+=6){b.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),S.set(a[E+0],a[E+1]),A.set(a[E+2],a[E+3]),g.set(a[E+4],a[E+5]),w.copy(b).add(M).add(v).divideScalar(3);let P=m(w);y(S,E+0,b,P),y(A,E+2,M,P),y(g,E+4,v,P)}}function y(b,M,v,w){w<0&&b.x===1&&(a[M]=b.x-1),v.x===0&&v.z===0&&(a[M]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Rc=new I,Cc=new I,xh=new I,Pc=new Ri,no=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(jr*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let x=0;x<c;x+=3){a?(l[0]=a.getX(x),l[1]=a.getX(x+1),l[2]=a.getX(x+2)):(l[0]=x,l[1]=x+1,l[2]=x+2);let{a:y,b:m,c:p}=Pc;if(y.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),Pc.getNormal(xh),h[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let b=0;b<3;b++){let M=(b+1)%3,v=h[b],w=h[M],S=Pc[u[b]],A=Pc[u[M]],g=`${v}_${w}`,_=`${w}_${v}`;_ in d&&d[_]?(xh.dot(d[_].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(A.x,A.y,A.z)),d[_]=null):g in d||(d[g]={index0:l[b],index1:l[M],normal:xh.clone()})}}for(let x in d)if(d[x]){let{index0:y,index1:m}=d[x];Rc.fromBufferAttribute(o,y),Cc.fromBufferAttribute(o,m),f.push(Rc.x,Rc.y,Rc.z),f.push(Cc.x,Cc.y,Cc.z)}this.setAttribute("position",new Fe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new me:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,c=new He;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ca=class extends Xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qc=class extends ca{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ep=new I,Ap=new I,yh=new ad,vh=new ad,_h=new ad,Qt=class extends Xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Ap.subVectors(s[0],s[1]).add(s[0]),l=Ap);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ep),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),yh.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,x,y,m),vh.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,x,y,m),_h.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,x,y,m)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),vh.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),_h.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(yh.calc(c),vh.calc(c),_h.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};io=class extends Xn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Va(e,s.x,r.x,a.x,o.x),Va(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends Xn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Va(e,s.x,r.x,a.x,o.x),Va(e,s.y,r.y,a.y,o.y),Va(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},so=class extends Xn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends Xn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends Xn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ha(e,s.x,r.x,a.x),Ha(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends Xn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ha(e,s.x,r.x,a.x),Ha(e,s.y,r.y,a.y),Ha(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Rp(o,c.x,l.x,u.x,h.x),Rp(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:Qt,CubicBezierCurve:io,CubicBezierCurve3:el,EllipseCurve:ca,LineCurve:so,LineCurve3:tl,QuadraticBezierCurve:ro,QuadraticBezierCurve3:ao,SplineCurve:oo}),il=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new nl[s.type]().fromJSON(s))}return this}},co=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new so(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ro(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new io(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new oo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ca(e,t,n,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},la=class extends co{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new co().fromJSON(s))}return this}};Ch=class{static triangulate(e,t,n=2){return $1(e,t,n)}},Zs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Pp(e),Ip(n,e);let a=e.length;t.forEach(Pp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Ip(n,t[c]);let o=Ch.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};fo=class i extends et{constructor(e=new la([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:mx,M,v=!1,w,S,A,g;if(p){M=p.getSpacedPoints(u),v=!0,d=!1;let X=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(u,X),S=new I,A=new I,g=new I}d||(m=0,f=0,x=0,y=0);let _=o.extractPoints(l),E=_.shape,P=_.holes;if(!Zs.isClockWise(E)){E=E.reverse();for(let X=0,ne=P.length;X<ne;X++){let pe=P[X];Zs.isClockWise(pe)&&(P[X]=pe.reverse())}}function C(X){let pe=10000000000000001e-36,ge=X[0];for(let ve=1;ve<=X.length;ve++){let Ye=ve%X.length,Ze=X[Ye],tt=Ze.x-ge.x,nt=Ze.y-ge.y,B=tt*tt+nt*nt,gt=Math.max(Math.abs(Ze.x),Math.abs(Ze.y),Math.abs(ge.x),Math.abs(ge.y)),at=pe*gt*gt;if(B<=at){X.splice(Ye,1),ve--;continue}ge=Ze}}C(E),P.forEach(C);let R=P.length,N=E;for(let X=0;X<R;X++){let ne=P[X];E=E.concat(ne)}function U(X,ne,pe){return ne||it("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ne,pe)}let F=E.length;function H(X,ne,pe){let ge,ve,Ye,Ze=X.x-ne.x,tt=X.y-ne.y,nt=pe.x-X.x,B=pe.y-X.y,gt=Ze*Ze+tt*tt,at=Ze*B-tt*nt;if(Math.abs(at)>Number.EPSILON){let z=Math.sqrt(gt),T=Math.sqrt(nt*nt+B*B),q=ne.x-tt/z,J=ne.y+Ze/z,ae=pe.x-B/T,Me=pe.y+nt/T,Ee=((ae-q)*B-(Me-J)*nt)/(Ze*B-tt*nt);ge=q+Ze*Ee-X.x,ve=J+tt*Ee-X.y;let oe=ge*ge+ve*ve;if(oe<=2)return new me(ge,ve);Ye=Math.sqrt(oe/2)}else{let z=!1;Ze>Number.EPSILON?nt>Number.EPSILON&&(z=!0):Ze<-Number.EPSILON?nt<-Number.EPSILON&&(z=!0):Math.sign(tt)===Math.sign(B)&&(z=!0),z?(ge=-tt,ve=Ze,Ye=Math.sqrt(gt)):(ge=Ze,ve=tt,Ye=Math.sqrt(gt/2))}return new me(ge/Ye,ve/Ye)}let O=[];for(let X=0,ne=N.length,pe=ne-1,ge=X+1;X<ne;X++,pe++,ge++)pe===ne&&(pe=0),ge===ne&&(ge=0),O[X]=H(N[X],N[pe],N[ge]);let G=[],W,Y=O.concat();for(let X=0,ne=R;X<ne;X++){let pe=P[X];W=[];for(let ge=0,ve=pe.length,Ye=ve-1,Ze=ge+1;ge<ve;ge++,Ye++,Ze++)Ye===ve&&(Ye=0),Ze===ve&&(Ze=0),W[ge]=H(pe[ge],pe[Ye],pe[Ze]);G.push(W),Y=Y.concat(W)}let Z;if(m===0)Z=Zs.triangulateShape(N,P);else{let X=[],ne=[];for(let pe=0;pe<m;pe++){let ge=pe/m,ve=f*Math.cos(ge*Math.PI/2),Ye=x*Math.sin(ge*Math.PI/2)+y;for(let Ze=0,tt=N.length;Ze<tt;Ze++){let nt=U(N[Ze],O[Ze],Ye);ye(nt.x,nt.y,-ve),ge===0&&X.push(nt)}for(let Ze=0,tt=R;Ze<tt;Ze++){let nt=P[Ze];W=G[Ze];let B=[];for(let gt=0,at=nt.length;gt<at;gt++){let z=U(nt[gt],W[gt],Ye);ye(z.x,z.y,-ve),ge===0&&B.push(z)}ge===0&&ne.push(B)}}Z=Zs.triangulateShape(X,ne)}let Te=Z.length,xe=x+y;for(let X=0;X<F;X++){let ne=d?U(E[X],Y[X],xe):E[X];v?(A.copy(w.normals[0]).multiplyScalar(ne.x),S.copy(w.binormals[0]).multiplyScalar(ne.y),g.copy(M[0]).add(A).add(S),ye(g.x,g.y,g.z)):ye(ne.x,ne.y,0)}for(let X=1;X<=u;X++)for(let ne=0;ne<F;ne++){let pe=d?U(E[ne],Y[ne],xe):E[ne];v?(A.copy(w.normals[X]).multiplyScalar(pe.x),S.copy(w.binormals[X]).multiplyScalar(pe.y),g.copy(M[X]).add(A).add(S),ye(g.x,g.y,g.z)):ye(pe.x,pe.y,h/u*X)}for(let X=m-1;X>=0;X--){let ne=X/m,pe=f*Math.cos(ne*Math.PI/2),ge=x*Math.sin(ne*Math.PI/2)+y;for(let ve=0,Ye=N.length;ve<Ye;ve++){let Ze=U(N[ve],O[ve],ge);ye(Ze.x,Ze.y,h+pe)}for(let ve=0,Ye=P.length;ve<Ye;ve++){let Ze=P[ve];W=G[ve];for(let tt=0,nt=Ze.length;tt<nt;tt++){let B=U(Ze[tt],W[tt],ge);v?ye(B.x,B.y+M[u-1].y,M[u-1].x+pe):ye(B.x,B.y,h+pe)}}}Ne(),Q();function Ne(){let X=s.length/3;if(d){let ne=0,pe=F*ne;for(let ge=0;ge<Te;ge++){let ve=Z[ge];ce(ve[2]+pe,ve[1]+pe,ve[0]+pe)}ne=u+m*2,pe=F*ne;for(let ge=0;ge<Te;ge++){let ve=Z[ge];ce(ve[0]+pe,ve[1]+pe,ve[2]+pe)}}else{for(let ne=0;ne<Te;ne++){let pe=Z[ne];ce(pe[2],pe[1],pe[0])}for(let ne=0;ne<Te;ne++){let pe=Z[ne];ce(pe[0]+F*u,pe[1]+F*u,pe[2]+F*u)}}n.addGroup(X,s.length/3-X,0)}function Q(){let X=s.length/3,ne=0;te(N,ne),ne+=N.length;for(let pe=0,ge=P.length;pe<ge;pe++){let ve=P[pe];te(ve,ne),ne+=ve.length}n.addGroup(X,s.length/3-X,1)}function te(X,ne){let pe=X.length;for(;--pe>=0;){let ge=pe,ve=pe-1;ve<0&&(ve=X.length-1);for(let Ye=0,Ze=u+m*2;Ye<Ze;Ye++){let tt=F*Ye,nt=F*(Ye+1),B=ne+ge+tt,gt=ne+ve+tt,at=ne+ve+nt,z=ne+ge+nt;se(B,gt,at,z)}}}function ye(X,ne,pe){c.push(X),c.push(ne),c.push(pe)}function ce(X,ne,pe){be(X),be(ne),be(pe);let ge=s.length/3,ve=b.generateTopUV(n,s,ge-3,ge-2,ge-1);Ve(ve[0]),Ve(ve[1]),Ve(ve[2])}function se(X,ne,pe,ge){be(X),be(ne),be(ge),be(ne),be(pe),be(ge);let ve=s.length/3,Ye=b.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);Ve(Ye[0]),Ve(Ye[1]),Ve(Ye[3]),Ve(Ye[1]),Ve(Ye[2]),Ve(Ye[3])}function be(X){s.push(c[X*3+0]),s.push(c[X*3+1]),s.push(c[X*3+2])}function Ve(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new nl[s.type]().fromJSON(s)),new i(n,e.options)}},mx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new me(r,a),new me(o,c),new me(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],x=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new me(a,1-c),new me(l,1-h),new me(d,1-x),new me(y,1-p)]:[new me(o,1-c),new me(u,1-h),new me(f,1-x),new me(m,1-p)]}};Is=class i extends $c{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gn=class i extends et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],x=[],y=[],m=[];for(let p=0;p<u;p++){let b=p*d-a;for(let M=0;M<l;M++){let v=M*h-r;x.push(v,-b,0),y.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let M=b+l*p,v=b+l*(p+1),w=b+1+l*(p+1),S=b+1+l*p;f.push(M,v,S),f.push(v,w,S)}this.setIndex(f),this.setAttribute("position",new Fe(x,3)),this.setAttribute("normal",new Fe(y,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fn=class i extends et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new I,d=new I,f=[],x=[],y=[],m=[];for(let p=0;p<=n;p++){let b=[],M=p/n,v=a+M*o,w=e*Math.cos(v),S=Math.sqrt(e*e-w*w),A=0;p===0&&a===0?A=.5/t:p===n&&c===Math.PI&&(A=-.5/t);for(let g=0;g<=t;g++){let _=g/t,E=s+_*r;h.x=-S*Math.cos(E),h.y=w,h.z=S*Math.sin(E),x.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),m.push(_+A,1-M),b.push(l++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let M=u[p][b+1],v=u[p][b],w=u[p+1][b],S=u[p+1][b+1];(p!==0||a>0)&&f.push(M,v,S),(p!==n-1||c<Math.PI)&&f.push(v,w,S)}this.setIndex(f),this.setAttribute("position",new Fe(x,3)),this.setAttribute("normal",new Fe(y,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},rs=class i extends et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new I,f=new I,x=new I;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let p=0;p<=s;p++){let b=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),x.subVectors(f,d).normalize(),u.push(x.x,x.y,x.z),h.push(p/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,M=(s+1)*(y-1)+m,v=(s+1)*y+m;c.push(p,b,v),c.push(b,M,v)}this.setIndex(c),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},ha=class i extends et{constructor(e=new ao(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new me,u=new I,h=[],d=[],f=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new Fe(h,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function y(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),b(),p()}function m(M){u=e.getPointAt(M/t,u);let v=a.normals[M],w=a.binormals[M];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,g=Math.sin(A),_=-Math.cos(A);c.x=_*v.x+g*w.x,c.y=_*v.y+g*w.y,c.z=_*v.z+g*w.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let w=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),A=(s+1)*M+v,g=(s+1)*(M-1)+v;x.push(w,S,g),x.push(S,A,g)}}function b(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)l.x=M/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};cd={clone:mr,merge:wn},yx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yx,this.fragmentShader=vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=xx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new He().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sl=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rt=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},on=class extends rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},On=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rl=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:js,endingEnd:js}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ks:r=e,o=2*t-n;break;case Ga:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ks:a=e,c=2*n-t;break;case Ga:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),y=x*x,m=y*x,p=-d*m+2*d*y-d*x,b=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*x+1,M=(-1-f)*m+(1.5+f)*y+.5*x,v=f*m-f*y;for(let w=0;w!==o;++w)r[w]=p*a[u+w]+b*a[l+w]+M*a[c+w]+v*a[h+w];return r}},po=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},cl=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ll=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-t)/(s-t),y=1-x;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*x;return r}let d=o*2,f=e-1;for(let x=0;x!==o;++x){let y=a[l+x],m=a[c+x],p=f*d+x*2,b=h[p],M=h[p+1],v=e*d+x*2,w=u[v],S=u[v+1],A=Sx(n,t,b,w,s);r[x]=Dm(A,y,M,S,m)}return r}};Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oc(e.settings)&&(n.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case Qs:t=this.InterpolantFactoryMethodLinear;break;case Uc:t=this.InterpolantFactoryMethodSmooth;break;case Th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return Uc;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oc(this.settings)&&(Np(this.settings.inTangents,e),Np(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){it("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){it("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&s1(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,f=h+n;for(let x=0;x!==n;++x){let y=t[h+x];if(y!==t[d+x]||y!==t[f+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Qs;as=class extends Bn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=$s;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;mo=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="color";os=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};os.prototype.ValueTypeName="number";ul=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Et.slerpFlat(r,0,a,l-o,a,l,c);return r}},bi=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}};bi.prototype.ValueTypeName="quaternion";bi.prototype.InterpolantFactoryMethodSmooth=void 0;cs=class extends Bn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=$s;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;zi=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};zi.prototype.ValueTypeName="vector";ls=class{constructor(e="",t=-1,n=[],s=iu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Tx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=_x(c);c=Dp(c,1,u),l=Dp(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new os(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};hl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nm=new hl,qn=class{constructor(e){this.manager=e!==void 0?e:Nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};qn.DEFAULT_MATERIAL_NAME="__DEFAULT";$i={},Ph=class extends Error{constructor(e,t){super(e),this.response=t}},Ui=class extends qn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if($i[e]!==void 0){$i[e].push({onLoad:t,onProgress:n,onError:s});return}$i[e]=[],$i[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=$i[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,x=f!==0,y=0,m=new ReadableStream({start(p){b();function b(){h.read().then(({done:M,value:v})=>{if(M)p.close();else{y+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:x,loaded:y,total:f});for(let S=0,A=u.length;S<A;S++){let g=u[S];g.onProgress&&g.onProgress(w)}p.enqueue(v),b()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Ph(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(x=>f.decode(x))}}}).then(l=>{ni.add(`file:${e}`,l);let u=$i[e];delete $i[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=$i[e];if(u===void 0)throw this.manager.itemError(e),l;delete $i[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Xr=new WeakMap,dl=class extends qn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ni.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Xr.get(a);h===void 0&&(h=[],Xr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Qr("img");function c(){u(),t&&t(this);let h=Xr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Xr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),ni.remove(`image:${e}`);let d=Xr.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(h)}Xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ni.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}},go=class extends qn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new si,o=new Ui(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(u){s!==void 0?s(u):it(u);return}r._applyTexData(a,l),t&&t(a,l)},n,s),a}createDataTexture(e){let t=new si;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:zn,e.wrapT=t.wrapT!==void 0?t.wrapT:zn,e.magFilter=t.magFilter!==void 0?t.magFilter:vt,e.minFilter=t.minFilter!==void 0?t.minFilter:vt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ri),t.mipmapCount===1&&(e.minFilter=vt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},rr=class extends qn{constructor(e){super(e)}load(e,t,n,s){let r=new rn,a=new dl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ar=class extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xo=class extends ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bh=new He,Up=new I,Fp=new I,da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Up.setFromMatrixPosition(e.matrixWorld),t.position.copy(Up),Fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===$r||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dc=new I,Nc=new Et,Ai=new I,or=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dc,Nc,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Nc,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Dc,Nc,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Nc,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ts=new I,Op=new me,Bp=new me,Bt=class extends or{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Op,Bp),t.subVectors(Bp,Op)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ih=class extends da{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=er*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},yo=class extends ar{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Lh=class extends da{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}},cr=class extends ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ls=class extends or{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dh=class extends da{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Yn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Mh=new WeakMap,vo=class extends qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ni.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Mh.has(a)===!0?(s&&s(Mh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ni.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Mh.set(c,l),ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ni.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},qr=-90,Yr=1,fl=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(qr,Yr,e,t);s.layers=this.layers,this.add(s);let r=new Bt(qr,Yr,e,t);r.layers=this.layers,this.add(r);let a=new Bt(qr,Yr,e,t);a.layers=this.layers,this.add(a);let o=new Bt(qr,Yr,e,t);o.layers=this.layers,this.add(o);let c=new Bt(qr,Yr,e,t);c.layers=this.layers,this.add(c);let l=new Bt(qr,Yr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},pl=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ml=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Et.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Et.multiplyQuaternionsFlat(e,a,e,t,e,n),Et.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},ld="\\[\\]\\.:\\/",Ex=new RegExp("["+ld+"]","g"),ud="[^"+ld+"]",Ax="[^"+ld.replace("\\.","")+"]",Rx=/((?:WC+[\/:])*)/.source.replace("WC",ud),Cx=/(WCOD+)?/.source.replace("WCOD",Ax),Px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),Lx=new RegExp("^"+Rx+Cx+Px+Ix+"$"),Dx=["material","materials","bones","map"],Nh=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ex,"")}static parseTrackName(e){let t=Lx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Nh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];gl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:js,endingEnd:js};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=hm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case fm:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case iu:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===dm;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===um){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Ks,s.endingEnd=Ks):(e?s.endingStart=this.zeroSlopeAtStart?Ks:js:s.endingStart=Ga,t?s.endingEnd=this.zeroSlopeAtEnd?Ks:js:s.endingEnd=Ga)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},Nx=new Float32Array(1),Fi=class extends _i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,x=u[f];if(x!==void 0)++x.referenceCount,a[h]=x;else{if(x=a[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,f));continue}let y=t&&t._propertyBindings[h].binding.parsedPath;x=new ml(Ct.create(n,f,y),d.ValueTypeName,d.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,f),a[h]=x}o[h].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new po(new Float32Array(2),new Float32Array(2),1,Nx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?ls.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=iu),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new gl(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?ls.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},kp=new He,_o=class{constructor(e,t,n=0,s=1/0){this.ray=new Rs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kp),this}intersectObject(e,t=!0,n=[]){return zh(e,this,n,t),n.sort(Hp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zh(e[s],this,n,t);return n.sort(Hp),n}};Uh=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},Es=new I,zc=new He,Sh=new He,bo=class extends Li{constructor(e){let t=zm(e),n=new et,s=[],r=[];for(let l=0;l<t.length;l++){let u=t[l];u.parent&&u.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Fe(s,3)),n.setAttribute("color",new Fe(r,3));let a=new is({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new _e(255),c=new _e(65280);this.setColors(o,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");Sh.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(zc.multiplyMatrices(Sh,o.matrixWorld),Es.setFromMatrixPosition(zc),s.setXYZ(a,Es.x,Es.y,Es.z),zc.multiplyMatrices(Sh,o.parent.matrixWorld),Es.setFromMatrixPosition(zc),s.setXYZ(a+1,Es.x,Es.y,Es.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});function i0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fx(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<h.length;f++){let x=h[d],y=h[f];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,x=h.length;f<x;f++){let y=h[f];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function vy(i,e,t,n,s,r){let a=new _e(0),o=s===!0?0:1,c,l,u=null,h=0,d=null;function f(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let v=b.backgroundBlurriness>0;M=e.get(M,v)}return M}function x(b){let M=!1,v=f(b);v===null?m(a,o):v&&v.isColor&&(m(v,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,M){let v=f(M);v&&(v.isCubeTexture||v.mapping===wo)?(l===void 0&&(l=new Ue(new Un(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:mr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yy.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(s0),l.material.toneMapped=ot.getTransfer(v.colorSpace)!==Mt,(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ue(new gn(2,2),new Dt({name:"BackgroundMaterial",uniforms:mr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ot.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(ou,od(i)),t.buffers.color.setClear(ou.r,ou.g,ou.b,M,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:x,addToRenderList:y,dispose:p}}function _y(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,D,C,R,N){let U=!1,F=h(P,R,C,D);r!==F&&(r=F,l(r.object)),U=f(P,R,C,N),U&&x(P,R,C,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,v(P,D,C,R),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,D,C,R){let N=R.wireframe===!0,U=n[D.id];U===void 0&&(U={},n[D.id]=U);let F=P.isInstancedMesh===!0?P.id:0,H=U[F];H===void 0&&(H={},U[F]=H);let O=H[C.id];O===void 0&&(O={},H[C.id]=O);let G=O[N];return G===void 0&&(G=d(c()),O[N]=G),G}function d(P){let D=[],C=[],R=[];for(let N=0;N<t;N++)D[N]=0,C[N]=0,R[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:R,object:P,attributes:{},index:null}}function f(P,D,C,R){let N=r.attributes,U=D.attributes,F=0,H=C.getAttributes();for(let O in H)if(H[O].location>=0){let W=N[O],Y=U[O];if(Y===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),W===void 0||W.attribute!==Y||Y&&W.data!==Y.data)return!0;F++}return r.attributesNum!==F||r.index!==R}function x(P,D,C,R){let N={},U=D.attributes,F=0,H=C.getAttributes();for(let O in H)if(H[O].location>=0){let W=U[O];W===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let Y={};Y.attribute=W,W&&W.data&&(Y.data=W.data),N[O]=Y,F++}r.attributes=N,r.attributesNum=F,r.index=R}function y(){let P=r.newAttributes;for(let D=0,C=P.length;D<C;D++)P[D]=0}function m(P){p(P,0)}function p(P,D){let C=r.newAttributes,R=r.enabledAttributes,N=r.attributeDivisors;C[P]=1,R[P]===0&&(i.enableVertexAttribArray(P),R[P]=1),N[P]!==D&&(i.vertexAttribDivisor(P,D),N[P]=D)}function b(){let P=r.newAttributes,D=r.enabledAttributes;for(let C=0,R=D.length;C<R;C++)D[C]!==P[C]&&(i.disableVertexAttribArray(C),D[C]=0)}function M(P,D,C,R,N,U,F){F===!0?i.vertexAttribIPointer(P,D,C,N,U):i.vertexAttribPointer(P,D,C,R,N,U)}function v(P,D,C,R){y();let N=R.attributes,U=C.getAttributes(),F=D.defaultAttributeValues;for(let H in U){let O=U[H];if(O.location>=0){let G=N[H];if(G===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let W=G.normalized,Y=G.itemSize,Z=e.get(G);if(Z===void 0)continue;let Te=Z.buffer,xe=Z.type,Ne=Z.bytesPerElement,Q=xe===i.INT||xe===i.UNSIGNED_INT||G.gpuType===bl;if(G.isInterleavedBufferAttribute){let te=G.data,ye=te.stride,ce=G.offset;if(te.isInstancedInterleavedBuffer){for(let se=0;se<O.locationSize;se++)p(O.location+se,te.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let se=0;se<O.locationSize;se++)m(O.location+se);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let se=0;se<O.locationSize;se++)M(O.location+se,Y/O.locationSize,xe,W,ye*Ne,(ce+Y/O.locationSize*se)*Ne,Q)}else{if(G.isInstancedBufferAttribute){for(let te=0;te<O.locationSize;te++)p(O.location+te,G.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let te=0;te<O.locationSize;te++)m(O.location+te);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let te=0;te<O.locationSize;te++)M(O.location+te,Y/O.locationSize,xe,W,Y*Ne,Y/O.locationSize*te*Ne,Q)}}else if(F!==void 0){let W=F[H];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(O.location,W);break;case 3:i.vertexAttrib3fv(O.location,W);break;case 4:i.vertexAttrib4fv(O.location,W);break;default:i.vertexAttrib1fv(O.location,W)}}}}b()}function w(){_();for(let P in n){let D=n[P];for(let C in D){let R=D[C];for(let N in R){let U=R[N];for(let F in U)u(U[F].object),delete U[F];delete R[N]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let D=n[P.id];for(let C in D){let R=D[C];for(let N in R){let U=R[N];for(let F in U)u(U[F].object),delete U[F];delete R[N]}}delete n[P.id]}function A(P){for(let D in n){let C=n[D];for(let R in C){let N=C[R];if(N[P.id]===void 0)continue;let U=N[P.id];for(let F in U)u(U[F].object),delete U[F];delete N[P.id]}}}function g(P){for(let D in n){let C=n[D],R=P.isInstancedMesh===!0?P.id:0,N=C[R];if(N!==void 0){for(let U in N){let F=N[U];for(let H in F)u(F[H].object),delete F[H];delete N[U]}delete C[R],Object.keys(C).length===0&&delete n[D]}}}function _(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:_,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:g,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function by(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function My(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let g=A===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==kn&&A!==Sn&&!g&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,maxSamples:w,samples:S}}function Sy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ti,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let b=r?0:n,M=b*4,v=p.clippingState||null;c.value=v,v=u(x,d,M,f);for(let w=0;w!==M;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,x){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,x!==!0||m===null){let p=f+y*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==y;++M,v+=4)a.copy(h[M]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Ry(i){let e=[],t=[],n=i,s=i-ba+1+wy;for(let r=0;r<s;r++){let a=Math.pow(2,n);e.push(a);let o=1/(a-2),c=-o,l=1+o,u=[c,c,l,c,l,l,c,c,l,l,c,l],h=6,d=6,f=3,x=new Float32Array(f*d*h),y=new Float32Array(f*d*h);for(let p=0;p<h;p++){let b=p%3*2/3-1,M=p>2?0:-1,v=[b,M,0,b+2/3,M,0,b+2/3,M+1,0,b,M,0,b+2/3,M+1,0,b,M+1,0];x.set(v,f*d*p);for(let w=0;w<d;w++){let S=u[w*2]*2-1,A=u[w*2+1]*2-1;p===0?gr.set(1,A,S):p===1?gr.set(-S,1,-A):p===2?gr.set(-S,A,1):p===3?gr.set(-1,A,-S):p===4?gr.set(-S,-1,A):gr.set(S,A,-1),gr.toArray(y,(p*d+w)*f)}}let m=new et;m.setAttribute("position",new It(x,f)),m.setAttribute("outputDirection",new It(y,f)),t.push(new Ue(m,null)),n>ba&&n--}return{lodMeshes:t,sizeLods:e}}function Fm(i,e,t){let n=new an(i,e,t);return n.texture.mapping=wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _a(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cy(i,e,t){return new Dt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ey,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:du(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Py(i,e,t){return new Dt({name:"SphericalGaussianBlur",defines:{SAMPLES:Ty,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:du(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Om(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Bm(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function du(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}function Iy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===fr||f===vl)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new uu(x.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",l),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){let f=d.mapping,x=f===fr||f===vl,y=f===Ds||f===dr;if(x||y){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new lu(i)),m=x?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return x&&b&&b.height>0||y&&b&&c(b)?(n===null&&(n=new lu(i)),m=x?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===fr?d.mapping=Ds:f===vl&&(d.mapping=dr),d}function c(d){let f=0,x=6;for(let y=0;y<x;y++)d[y]!==void 0&&f++;return f===x}function l(d){let f=d.target;f.removeEventListener("dispose",l);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Ly(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Js("WebGLRenderer: "+n+" extension not supported."),s}}}function Dy(i,e,t,n){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,x=h.attributes.position,y=0;if(x===void 0)return;if(f!==null){let b=f.array;y=f.version;for(let M=0,v=b.length;M<v;M+=3){let w=b[M+0],S=b[M+1],A=b[M+2];d.push(w,S,S,A,A,w)}}else{let b=x.array;y=x.version;for(let M=0,v=b.length/3-1;M<v;M+=3){let w=M+0,S=M+1,A=M+2;d.push(w,S,S,A,A,w)}}let m=new(x.count>=65535?Ka:ja)(d,1);m.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Ny(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function zy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Uy(i,e,t){let n=new WeakMap,s=new At;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let E=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",E)};var f=E;d!==void 0&&d.texture.dispose();let x=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;x===!0&&(v=1),y===!0&&(v=2),m===!0&&(v=3);let w=o.attributes.position.count*v,S=1;w>e.maxTextureSize&&(S=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let A=new Float32Array(w*S*4*h),g=new qa(A,w,S,h);g.type=Sn,g.needsUpdate=!0;let _=v*4;for(let P=0;P<h;P++){let D=p[P],C=b[P],R=M[P],N=w*S*4*P;for(let U=0;U<D.count;U++){let F=U*_;x===!0&&(s.fromBufferAttribute(D,U),A[N+F+0]=s.x,A[N+F+1]=s.y,A[N+F+2]=s.z,A[N+F+3]=0),y===!0&&(s.fromBufferAttribute(C,U),A[N+F+4]=s.x,A[N+F+5]=s.y,A[N+F+6]=s.z,A[N+F+7]=0),m===!0&&(s.fromBufferAttribute(R,U),A[N+F+8]=s.x,A[N+F+9]=s.y,A[N+F+10]=s.z,A[N+F+11]=R.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new me(w,S)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let m=0;m<l.length;m++)x+=l[m];let y=o.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Fy(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function By(i,e,t,n,s,r){let a=new an(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new et;l.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let u=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Ue(l,u),d=new Ls(-1,1,1,-1,0,1),f=null,x=null,y=!1,m,p=null,b=[],M=!1;this.setSize=function(v,w){a.setSize(v,w),o!==null&&o.setSize(v,w),c!==null&&c.setSize(v,w);for(let S=0;S<b.length;S++){let A=b[S];A.setSize&&A.setSize(v,w)}},this.setEffects=function(v){b=v,M=b.length>0&&b[0].isRenderPass===!0;let w=a.width,S=a.height;b.length>0&&o===null&&(o=new an(w,S,{type:tn,depthBuffer:!1,stencilBuffer:!1}),c=new an(w,S,{type:tn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<b.length;A++){let g=b[A];g.setSize&&g.setSize(w,S)}},this.begin=function(v,w){if(y||v.toneMapping===Mi&&b.length===0)return!1;if(p=w,w!==null){let S=w.width,A=w.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return M===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Mi,!0},this.hasRenderPass=function(){return M},this.end=function(v,w){v.toneMapping=m,y=!0;let S=a,A=o;for(let g=0;g<b.length;g++){let _=b[g];_.enabled!==!1&&(_.render(v,A,S,w),_.needsSwap!==!1&&(S=A,A=A===o?c:o))}if(f!==v.outputColorSpace||x!==v.toneMapping){f=v.outputColorSpace,x=v.toneMapping,u.defines={},ot.getTransfer(f)===Mt&&(u.defines.SRGB_TRANSFER="");let g=Oy[x];g&&(u.defines[g]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,v.setRenderTarget(p),v.render(h,d),p=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}function Sa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=km[s];if(r===void 0&&(r=new Float32Array(s),km[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fu(i,e){let t=Hm[e];t===void 0&&(t=new Int32Array(e),Hm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Wm.set(n),i.uniformMatrix2fv(this.addr,!1,Wm),ln(t,n)}}function Xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Gm.set(n),i.uniformMatrix3fv(this.addr,!1,Gm),ln(t,n)}}function qy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,n))return;Vm.set(n),i.uniformMatrix4fv(this.addr,!1,Vm),ln(t,n)}}function Yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function Jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vd.compareFunction=t.isReversedDepthBuffer()?ru:su,r=vd):r=r0,t.setTexture2D(e||r,s)}function nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||o0,s)}function iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||c0,s)}function sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||a0,s)}function rv(i){switch(i){case 5126:return ky;case 35664:return Hy;case 35665:return Vy;case 35666:return Gy;case 35674:return Wy;case 35675:return Xy;case 35676:return qy;case 5124:case 35670:return Yy;case 35667:case 35671:return jy;case 35668:case 35672:return Ky;case 35669:case 35673:return Zy;case 5125:return Jy;case 36294:return $y;case 36295:return Qy;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return sv}}function av(i,e){i.uniform1fv(this.addr,e)}function ov(i,e){let t=Sa(e,this.size,2);i.uniform2fv(this.addr,t)}function cv(i,e){let t=Sa(e,this.size,3);i.uniform3fv(this.addr,t)}function lv(i,e){let t=Sa(e,this.size,4);i.uniform4fv(this.addr,t)}function uv(i,e){let t=Sa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hv(i,e){let t=Sa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dv(i,e){let t=Sa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fv(i,e){i.uniform1iv(this.addr,e)}function pv(i,e){i.uniform2iv(this.addr,e)}function mv(i,e){i.uniform3iv(this.addr,e)}function gv(i,e){i.uniform4iv(this.addr,e)}function xv(i,e){i.uniform1uiv(this.addr,e)}function yv(i,e){i.uniform2uiv(this.addr,e)}function vv(i,e){i.uniform3uiv(this.addr,e)}function _v(i,e){i.uniform4uiv(this.addr,e)}function bv(i,e,t){let n=this.cache,s=e.length,r=fu(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vd:a=r0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Mv(i,e,t){let n=this.cache,s=e.length,r=fu(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||o0,r[a])}function Sv(i,e,t){let n=this.cache,s=e.length,r=fu(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||c0,r[a])}function wv(i,e,t){let n=this.cache,s=e.length,r=fu(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||a0,r[a])}function Tv(i){switch(i){case 5126:return av;case 35664:return ov;case 35665:return cv;case 35666:return lv;case 35674:return uv;case 35675:return hv;case 35676:return dv;case 5124:case 35670:return fv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return yv;case 36295:return vv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return wv}}function Xm(i,e){i.seq.push(e),i.map[e.id]=e}function Ev(i,e,t){let n=i.name,s=n.length;for(xd.lastIndex=0;;){let r=xd.exec(n),a=xd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Xm(t,l===void 0?new _d(o,i,e):new bd(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Md(o),Xm(t,h)),t=h}}}function qm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Cv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Pv(i){ot._getMatrix(Ym,ot.workingColorSpace,i);let e=`mat3( ${Ym.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Wa:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cv(i.getShaderSource(e),o)}else return r}function Iv(i,e){let t=Pv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dv(i,e){let t=Lv[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Nv(){ot.getLuminanceCoefficients(cu);let i=cu.x.toFixed(4),e=cu.y.toFixed(4),t=cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function Uv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function zo(i){return i!==""}function Km(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Sd(i){return i.replace(Ov,kv)}function kv(i,e){let t=ht[e];if(t===void 0){let n=Bv.get(e);if(n!==void 0)t=ht[n],je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Sd(t)}function Jm(i){return i.replace(Hv,Vv)}function Vv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $m(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wv(i){return Gv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function qv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Xv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}function jv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Yv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kv[i.combine]||"ENVMAP_BLENDING_NONE"}function Jv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $v(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Wv(t),l=qv(t),u=jv(t),h=Zv(t),d=Jv(t),f=zv(t),x=Uv(r),y=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(zo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(zo).join(`
`),p.length>0&&(p+=`
`)):(m=[$m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),p=[$m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?ht.tonemapping_pars_fragment:"",t.toneMapping!==Mi?Dv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Iv("linearToOutputTexel",t.outputColorSpace),Nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zo).join(`
`)),a=Sd(a),a=Km(a,t),a=Zm(a,t),o=Sd(o),o=Km(o,t),o=Zm(o,t),a=Jm(a),o=Jm(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+a,v=b+p+o,w=qm(s,s.VERTEX_SHADER,M),S=qm(s,s.FRAGMENT_SHADER,v);s.attachShader(y,w),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(y)||"",C=s.getShaderInfoLog(w)||"",R=s.getShaderInfoLog(S)||"",N=D.trim(),U=C.trim(),F=R.trim(),H=!0,O=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,w,S);else{let G=jm(s,w,"vertex"),W=jm(s,S,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+G+`
`+W)}else N!==""?je("WebGLProgram: Program Info Log:",N):(U===""||F==="")&&(O=!1);O&&(P.diagnostics={runnable:H,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(w),s.deleteShader(S),g=new Ma(s,y),_=Fv(s,y)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(y,Av)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=S,this}function e_(i){return i===ai||i===Co||i===Po}function t_(i,e,t,n,s,r){let a=new na,o=new wd,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(g){return c.add(g),g===0?"uv":`uv${g}`}function y(g,_,E,P,D,C){let R=P.fog,N=D.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||U,F),O=H&&H.mapping===wo?H.image.height:null,G=f[g.type];g.precision!==null&&(d=n.getMaxPrecision(g.precision),d!==g.precision&&je("WebGLProgram.getParameters:",g.precision,"not supported, using",d,"instead."));let W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Y=W!==void 0?W.length:0,Z=0;N.morphAttributes.position!==void 0&&(Z=1),N.morphAttributes.normal!==void 0&&(Z=2),N.morphAttributes.color!==void 0&&(Z=3);let Te,xe,Ne,Q;if(G){let _t=Hi[G];Te=_t.vertexShader,xe=_t.fragmentShader}else{Te=g.vertexShader,xe=g.fragmentShader;let _t=o.getVertexShaderStage(g),xt=o.getFragmentShaderStage(g);o.update(g,_t,xt),Ne=_t.id,Q=xt.id}let te=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),ce=D.isInstancedMesh===!0,se=D.isBatchedMesh===!0,be=!!g.map,Ve=!!g.matcap,X=!!H,ne=!!g.aoMap,pe=!!g.lightMap,ge=!!g.bumpMap&&g.wireframe===!1,ve=!!g.normalMap,Ye=!!g.displacementMap,Ze=!!g.emissiveMap,tt=!!g.metalnessMap,nt=!!g.roughnessMap,B=g.anisotropy>0,gt=g.clearcoat>0,at=g.dispersion>0,z=g.retroreflectivity>0,T=g.iridescence>0,q=g.sheen>0,J=g.transmission>0,ae=B&&!!g.anisotropyMap,Me=gt&&!!g.clearcoatMap,Ee=gt&&!!g.clearcoatNormalMap,oe=gt&&!!g.clearcoatRoughnessMap,he=T&&!!g.iridescenceMap,$=T&&!!g.iridescenceThicknessMap,ue=q&&!!g.sheenColorMap,fe=q&&!!g.sheenRoughnessMap,le=!!g.specularMap,Pe=!!g.specularColorMap,Ie=!!g.specularIntensityMap,Qe=J&&!!g.transmissionMap,k=J&&!!g.thicknessMap,we=!!g.gradientMap,ie=!!g.alphaMap,Se=g.alphaTest>0,Ce=!!g.alphaHash,de=!!g.extensions,Be=Mi;g.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Be=i.toneMapping);let Ge={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:Te,fragmentShader:xe,defines:g.defines,customVertexShaderID:Ne,customFragmentShaderID:Q,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:d,batching:se,batchingColor:se&&D._colorsTexture!==null,instancing:ce,instancingColor:ce&&D.instanceColor!==null,instancingMorph:ce&&D.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:be,matcap:Ve,envMap:X,envMapMode:X&&H.mapping,envMapCubeUVHeight:O,aoMap:ne,lightMap:pe,bumpMap:ge,normalMap:ve,displacementMap:Ye,emissiveMap:Ze,normalMapObjectSpace:ve&&g.normalMapType===mm,normalMapTangentSpace:ve&&g.normalMapType===Lo,packedNormalMap:ve&&g.normalMapType===Lo&&e_(g.normalMap.format),metalnessMap:tt,roughnessMap:nt,anisotropy:B,anisotropyMap:ae,clearcoat:gt,clearcoatMap:Me,clearcoatNormalMap:Ee,clearcoatRoughnessMap:oe,dispersion:at,retroreflection:z,iridescence:T,iridescenceMap:he,iridescenceThicknessMap:$,sheen:q,sheenColorMap:ue,sheenRoughnessMap:fe,specularMap:le,specularColorMap:Pe,specularIntensityMap:Ie,transmission:J,transmissionMap:Qe,thicknessMap:k,gradientMap:we,opaque:g.transparent===!1&&g.blending===pa&&g.alphaToCoverage===!1,alphaMap:ie,alphaTest:Se,alphaHash:Ce,combine:g.combine,mapUv:be&&x(g.map.channel),aoMapUv:ne&&x(g.aoMap.channel),lightMapUv:pe&&x(g.lightMap.channel),bumpMapUv:ge&&x(g.bumpMap.channel),normalMapUv:ve&&x(g.normalMap.channel),displacementMapUv:Ye&&x(g.displacementMap.channel),emissiveMapUv:Ze&&x(g.emissiveMap.channel),metalnessMapUv:tt&&x(g.metalnessMap.channel),roughnessMapUv:nt&&x(g.roughnessMap.channel),anisotropyMapUv:ae&&x(g.anisotropyMap.channel),clearcoatMapUv:Me&&x(g.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&x(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(g.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&x(g.iridescenceMap.channel),iridescenceThicknessMapUv:$&&x(g.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(g.sheenColorMap.channel),sheenRoughnessMapUv:fe&&x(g.sheenRoughnessMap.channel),specularMapUv:le&&x(g.specularMap.channel),specularColorMapUv:Pe&&x(g.specularColorMap.channel),specularIntensityMapUv:Ie&&x(g.specularIntensityMap.channel),transmissionMapUv:Qe&&x(g.transmissionMap.channel),thicknessMapUv:k&&x(g.thicknessMap.channel),alphaMapUv:ie&&x(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ve||B),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(be||ie),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:Z,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:C.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,decodeVideoTexture:be&&g.map.isVideoTexture===!0&&ot.getTransfer(g.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ze&&g.emissiveMap.isVideoTexture===!0&&ot.getTransfer(g.emissiveMap.colorSpace)===Mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===St,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:de&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&g.extensions.multiDraw===!0||se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function m(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)_.push(E),_.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(p(_,g),b(_,g),_.push(i.outputColorSpace)),_.push(g.customProgramCacheKey),_.join()}function p(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapCubeUVHeight),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.morphAttributeCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbes),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function b(g,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let _=f[g.type],E;if(_){let P=Hi[_];E=cd.clone(P.uniforms)}else E=g.uniforms;return E}function v(g,_){let E=u.get(_);return E!==void 0?++E.usedTimes:(E=new $v(i,_,g,s),l.push(E),u.set(_,E)),E}function w(g){if(--g.usedTimes===0){let _=l.indexOf(g);l[_]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function S(g){o.remove(g)}function A(){o.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:M,acquireProgram:v,releaseProgram:w,releaseShaderCache:S,programs:l,dispose:A}}function n_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Qm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function e0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,y,m,p){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=x,b.materialVariant=a(d),b.groupOrder=y,b.renderOrder=d.renderOrder,b.z=m,b.group=p),e++,b}function c(d,f,x,y,m,p,b){b.reversedDepth===!0&&(m=-m);let M=o(d,f,x,y,m,p);x.transmission>0?n.push(M):x.transparent===!0?s.push(M):t.push(M)}function l(d,f,x,y,m,p){let b=o(d,f,x,y,m,p);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function u(d,f){t.length>1&&t.sort(d||i_),n.length>1&&n.sort(f||Qm),s.length>1&&s.sort(f||Qm)}function h(){for(let d=e,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function s_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new e0,i.set(n,[a])):s>=r.length?(a=new e0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function r_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new _e};break;case"SpotLight":t={position:new I,direction:new I,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function a_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function c_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function l_(i){let e=new r_,t=a_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new He,a=new He;function o(l){let u=0,h=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,x=0,y=0,m=0,p=0,b=0,M=0,v=0,w=0,S=0,A=0,g=0,_=0,E=0;l.sort(c_);for(let D=0,C=l.length;D<C;D++){let R=l[D],N=R.color,U=R.intensity,F=R.distance,H=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ai?H=R.shadow.map.texture:H=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=N.r*U,h+=N.g*U,d+=N.b*U;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],U);E++}else if(R.isSunLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,W=t.get(R);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[x]=W,n.sunShadowMap[x]=H;let Y=G.getViewportCount();for(let Z=0;Z<Y;Z++)n.sunShadowMatrix[y+Z]=G.getMatrix(Z),n.sunShadowCascade[y+Z]=G._cascadeData[Z];y+=Y,x++}n.sun[f]=O,f++}else if(R.isDirectionalLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,W=t.get(R);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=O,m++}else if(R.isSpotLight){let O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(N).multiplyScalar(U),O.distance=F,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[b]=O;let G=R.shadow;if(R.map&&(n.spotLightMap[g]=R.map,g++,G.updateMatrices(R),R.castShadow&&_++),n.spotLightMatrix[b]=G.matrix,R.castShadow){let W=t.get(R);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.spotShadow[b]=W,n.spotShadowMap[b]=H,A++}b++}else if(R.isRectAreaLight){let O=e.get(R);O.color.copy(N).multiplyScalar(U),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[M]=O,M++}else if(R.isPointLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let G=R.shadow,W=t.get(R);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=R.shadow.matrix,S++}n.point[p]=O,p++}else if(R.isHemisphereLight){let O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(U),O.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[v]=O,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==b||P.rectAreaLength!==M||P.hemiLength!==v||P.numSunShadows!==x||P.numDirectionalShadows!==w||P.numPointShadows!==S||P.numSpotShadows!==A||P.numSpotMaps!==g||P.numLightProbes!==E)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=M,n.point.length=p,n.hemi.length=v,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+g-_,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=E,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=b,P.rectAreaLength=M,P.hemiLength=v,P.numSunShadows=x,P.numDirectionalShadows=w,P.numPointShadows=S,P.numSpotShadows=A,P.numSpotMaps=g,P.numLightProbes=E,n.version=o_++)}function c(l,u){let h=0,d=0,f=0,x=0,y=0,m=0,p=u.matrixWorldInverse;for(let b=0,M=l.length;b<M;b++){let v=l[b];if(v.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),h++}else if(v.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(v.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),x++}else if(v.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function t0(i){let e=new l_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function c(d){s.push(d)}function l(){e.setup(t)}function u(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function u_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new t0(i),e.set(s,[o])):r>=a.length?(o=new t0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function m_(i,e,t){let n=new Cs,s=new me,r=new me,a=new At,o=new rl,c=new al,l={},u=t.maxTextureSize,h={[Oi]:en,[en]:Oi,[St]:St},d=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:h_,fragmentShader:d_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new et;x.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ue(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let p=this.type;this.render=function(S,A,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Wp&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let _=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Bi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=p!==this.type;C&&A.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(N=>N.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,N=S.length;R<N;R++){let U=S[R],F=U.shadow;if(F===void 0){je("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let H=F.getFrameExtents();s.multiply(H),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,F.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=O,F.map===null||C===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===fa){if(U.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new an(s.x,s.y,{format:ai,type:tn,minFilter:vt,magFilter:vt,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new Di(s.x,s.y,Sn),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=Ci,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=kt,F.map.depthTexture.magFilter=kt}else U.isPointLight?(F.map=new uu(s.x),F.map.depthTexture=new Jc(s.x,jn)):(F.map=new an(s.x,s.y),F.map.depthTexture=new Di(s.x,s.y,jn)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=Ci,this.type===ur?(F.map.depthTexture.compareFunction=O?ru:su,F.map.depthTexture.minFilter=vt,F.map.depthTexture.magFilter=vt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=kt,F.map.depthTexture.magFilter=kt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let G=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,g);for(let W=0;W<G;W++){let Y=F.getCamera(W);if(U.isPointLight){let Z=F.camera,Te=F.matrix,xe=U.distance||Z.far;xe!==Z.far&&(Z.far=xe,Z.updateProjectionMatrix()),No.setFromMatrixPosition(U.matrixWorld),Z.position.copy(No),yd.copy(Z.position),yd.add(f_[W]),Z.up.copy(p_[W]),Z.lookAt(yd),Z.updateMatrixWorld(),Te.makeTranslation(-No.x,-No.y,-No.z),n0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(n0,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,W),i.clear();else{W===0&&(i.setRenderTarget(F.map),i.clear());let Z=F.getViewport(W);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}n=F.getFrustum(W),v(A,g,Y,U,this.type)}F.isPointLightShadow!==!0&&this.type===fa&&b(F,g),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,E,P)};function b(S,A){let g=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new an(s.x,s.y,{format:ai,type:tn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,g,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,g,f,y,null)}function M(S,A,g,_){let E=null,P=g.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)E=P;else if(E=g.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=E.uuid,C=A.uuid,R=l[D];R===void 0&&(R={},l[D]=R);let N=R[C];N===void 0&&(N=E.clone(),R[C]=N,A.addEventListener("dispose",w)),E=N}if(E.visible=A.visible,E.wireframe=A.wireframe,_===fa?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:h[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,g.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=g}return E}function v(S,A,g,_,E){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===fa)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,S.matrixWorld);let C=e.update(S),R=S.material;if(Array.isArray(R)){let N=C.groups;for(let U=0,F=N.length;U<F;U++){let H=N[U],O=R[H.materialIndex];if(O&&O.visible){let G=M(S,O,_,E);S.onBeforeShadow(i,S,A,g,C,G,H),i.renderBufferDirect(g,null,C,G,S,H),S.onAfterShadow(i,S,A,g,C,G,H)}}}else if(R.visible){let N=M(S,R,_,E);S.onBeforeShadow(i,S,A,g,C,N,null),i.renderBufferDirect(g,null,C,N,S,null),S.onAfterShadow(i,S,A,g,C,N,null)}}let D=S.children;for(let C=0,R=D.length;C<R;C++)v(D[C],A,g,_,E)}function w(S){S.target.removeEventListener("dispose",w);for(let g in l){let _=l[g],E=S.target.uuid;E in _&&(_[E].dispose(),delete _[E])}}}function g_(i,e){function t(){let k=!1,we=new At,ie=null,Se=new At(0,0,0,0);return{setMask:function(Ce){ie!==Ce&&!k&&(i.colorMask(Ce,Ce,Ce,Ce),ie=Ce)},setLocked:function(Ce){k=Ce},setClear:function(Ce,de,Be,Ge,_t){_t===!0&&(Ce*=Ge,de*=Ge,Be*=Ge),we.set(Ce,de,Be,Ge),Se.equals(we)===!1&&(i.clearColor(Ce,de,Be,Ge),Se.copy(we))},reset:function(){k=!1,ie=null,Se.set(-1,0,0,0)}}}function n(){let k=!1,we=!1,ie=null,Se=null,Ce=null;return{setReversed:function(de){if(we!==de){let Be=e.get("EXT_clip_control");de?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),we=de;let Ge=Ce;Ce=null,this.setClear(Ge)}},getReversed:function(){return we},setTest:function(de){de?te(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(de){ie!==de&&!k&&(i.depthMask(de),ie=de)},setFunc:function(de){if(we&&(de=Em[de]),Se!==de){switch(de){case Bc:i.depthFunc(i.NEVER);break;case kc:i.depthFunc(i.ALWAYS);break;case Hc:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case Vc:i.depthFunc(i.EQUAL);break;case Gc:i.depthFunc(i.GEQUAL);break;case Wc:i.depthFunc(i.GREATER);break;case Xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=de}},setLocked:function(de){k=de},setClear:function(de){Ce!==de&&(Ce=de,we&&(de=1-de),i.clearDepth(de))},reset:function(){k=!1,ie=null,Se=null,Ce=null,we=!1}}}function s(){let k=!1,we=null,ie=null,Se=null,Ce=null,de=null,Be=null,Ge=null,_t=null;return{setTest:function(xt){k||(xt?te(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(xt){we!==xt&&!k&&(i.stencilMask(xt),we=xt)},setFunc:function(xt,fi,Ti){(ie!==xt||Se!==fi||Ce!==Ti)&&(i.stencilFunc(xt,fi,Ti),ie=xt,Se=fi,Ce=Ti)},setOp:function(xt,fi,Ti){(de!==xt||Be!==fi||Ge!==Ti)&&(i.stencilOp(xt,fi,Ti),de=xt,Be=fi,Ge=Ti)},setLocked:function(xt){k=xt},setClear:function(xt){_t!==xt&&(i.clearStencil(xt),_t=xt)},reset:function(){k=!1,we=null,ie=null,Se=null,Ce=null,de=null,Be=null,Ge=null,_t=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],y=null,m=!1,p=null,b=null,M=null,v=null,w=null,S=null,A=null,g=new _e(0,0,0),_=0,E=!1,P=null,D=null,C=null,R=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=H>=2);let G=null,W={},Y=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),Te=new At().fromArray(Y),xe=new At().fromArray(Z);function Ne(k,we,ie,Se){let Ce=new Uint8Array(4),de=i.createTexture();i.bindTexture(k,de),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ie;Be++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(we+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return de}let Q={};Q[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(Zr),ge(!1),ve(Fh),te(i.CULL_FACE),ne(Bi);function te(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function ye(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function ce(k,we){return d[k]!==we?(i.bindFramebuffer(k,we),d[k]=we,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=we),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=we),!0):!1}function se(k,we){let ie=x,Se=!1;if(k){ie=f.get(we),ie===void 0&&(ie=[],f.set(we,ie));let Ce=k.textures;if(ie.length!==Ce.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Be=Ce.length;de<Be;de++)ie[de]=i.COLOR_ATTACHMENT0+de;ie.length=Ce.length,Se=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ie)}function be(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let Ve={[hr]:i.FUNC_ADD,[Xp]:i.FUNC_SUBTRACT,[qp]:i.FUNC_REVERSE_SUBTRACT};Ve[Yp]=i.MIN,Ve[jp]=i.MAX;let X={[Kp]:i.ZERO,[Mo]:i.ONE,[Zp]:i.SRC_COLOR,[Hh]:i.SRC_ALPHA,[nm]:i.SRC_ALPHA_SATURATE,[em]:i.DST_COLOR,[$p]:i.DST_ALPHA,[Jp]:i.ONE_MINUS_SRC_COLOR,[Vh]:i.ONE_MINUS_SRC_ALPHA,[tm]:i.ONE_MINUS_DST_COLOR,[Qp]:i.ONE_MINUS_DST_ALPHA,[im]:i.CONSTANT_COLOR,[sm]:i.ONE_MINUS_CONSTANT_COLOR,[rm]:i.CONSTANT_ALPHA,[am]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(k,we,ie,Se,Ce,de,Be,Ge,_t,xt){if(k===Bi){m===!0&&(ye(i.BLEND),m=!1);return}if(m===!1&&(te(i.BLEND),m=!0),k!==xl){if(k!==p||xt!==E){if((b!==hr||w!==hr)&&(i.blendEquation(i.FUNC_ADD),b=hr,w=hr),xt)switch(k){case pa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFunc(i.ONE,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",k);break}else switch(k){case pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bh:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",k);break}M=null,v=null,S=null,A=null,g.set(0,0,0),_=0,p=k,E=xt}return}Ce=Ce||we,de=de||ie,Be=Be||Se,(we!==b||Ce!==w)&&(i.blendEquationSeparate(Ve[we],Ve[Ce]),b=we,w=Ce),(ie!==M||Se!==v||de!==S||Be!==A)&&(i.blendFuncSeparate(X[ie],X[Se],X[de],X[Be]),M=ie,v=Se,S=de,A=Be),(Ge.equals(g)===!1||_t!==_)&&(i.blendColor(Ge.r,Ge.g,Ge.b,_t),g.copy(Ge),_=_t),p=k,E=!1}function pe(k,we){k.side===St?ye(i.CULL_FACE):te(i.CULL_FACE);let ie=k.side===en;we&&(ie=!ie),ge(ie),k.blending===pa&&k.transparent===!1?ne(Bi):ne(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Se=k.stencilWrite;o.setTest(Se),Se&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ze(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(k){P!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),P=k)}function ve(k){k!==Vp?(te(i.CULL_FACE),k!==D&&(k===Fh?i.cullFace(i.BACK):k===Gp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),D=k}function Ye(k){k!==C&&(F&&i.lineWidth(k),C=k)}function Ze(k,we,ie){k?(te(i.POLYGON_OFFSET_FILL),(R!==we||N!==ie)&&(R=we,N=ie,a.getReversed()&&(we=-we),i.polygonOffset(we,ie))):ye(i.POLYGON_OFFSET_FILL)}function tt(k){k?te(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function nt(k){k===void 0&&(k=i.TEXTURE0+U-1),G!==k&&(i.activeTexture(k),G=k)}function B(k,we,ie){ie===void 0&&(G===null?ie=i.TEXTURE0+U-1:ie=G);let Se=W[ie];Se===void 0&&(Se={type:void 0,texture:void 0},W[ie]=Se),(Se.type!==k||Se.texture!==we)&&(G!==ie&&(i.activeTexture(ie),G=ie),i.bindTexture(k,we||Q[k]),Se.type=k,Se.texture=we)}function gt(){let k=W[G];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function T(){try{i.texSubImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function q(){try{i.texSubImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function Me(){try{i.texStorage2D(...arguments)}catch(k){it("WebGLState:",k)}}function Ee(){try{i.texStorage3D(...arguments)}catch(k){it("WebGLState:",k)}}function oe(){try{i.texImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function he(){try{i.texImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function $(k){return h[k]!==void 0?h[k]:i.getParameter(k)}function ue(k,we){h[k]!==we&&(i.pixelStorei(k,we),h[k]=we)}function fe(k){Te.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Te.copy(k))}function le(k){xe.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),xe.copy(k))}function Pe(k,we){let ie=l.get(we);ie===void 0&&(ie=new WeakMap,l.set(we,ie));let Se=ie.get(k);Se===void 0&&(Se=i.getUniformBlockIndex(we,k.name),ie.set(k,Se))}function Ie(k,we){let Se=l.get(we).get(k);c.get(we)!==Se&&(i.uniformBlockBinding(we,Se,k.__bindingPointIndex),c.set(we,Se))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},G=null,W={},d={},f=new WeakMap,x=[],y=null,m=!1,p=null,b=null,M=null,v=null,w=null,S=null,A=null,g=new _e(0,0,0),_=0,E=!1,P=null,D=null,C=null,R=null,N=null,Te.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:ye,bindFramebuffer:ce,drawBuffers:se,useProgram:be,setBlending:ne,setMaterial:pe,setFlipSided:ge,setCullFace:ve,setLineWidth:Ye,setPolygonOffset:Ze,setScissorTest:tt,activeTexture:nt,bindTexture:B,unbindTexture:gt,compressedTexImage2D:at,compressedTexImage3D:z,texImage2D:oe,texImage3D:he,pixelStorei:ue,getParameter:$,updateUBOMapping:Pe,uniformBlockBinding:Ie,texStorage2D:Me,texStorage3D:Ee,texSubImage2D:T,texSubImage3D:q,compressedTexSubImage2D:J,compressedTexSubImage3D:ae,scissor:fe,viewport:le,reset:Qe}}function x_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,u=new WeakMap,h=new Set,d,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(z,T){return x?new OffscreenCanvas(z,T):Qr("canvas")}function m(z,T,q){let J=1,ae=at(z);if((ae.width>q||ae.height>q)&&(J=q/Math.max(ae.width,ae.height)),J<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Me=Math.floor(J*ae.width),Ee=Math.floor(J*ae.height);d===void 0&&(d=y(Me,Ee));let oe=T?y(Me,Ee):d;return oe.width=Me,oe.height=Ee,oe.getContext("2d").drawImage(z,0,0,Me,Ee),je("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Me+"x"+Ee+")."),oe}else return"data"in z&&je("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),z;return z}function p(z){return z.generateMipmaps}function b(z){i.generateMipmap(z)}function M(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(z,T,q,J,ae,Me=!1){if(z!==null){if(i[z]!==void 0)return i[z];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Ee;J&&(Ee=e.get("EXT_texture_norm16"),Ee||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=T;if(T===i.RED&&(q===i.FLOAT&&(oe=i.R32F),q===i.HALF_FLOAT&&(oe=i.R16F),q===i.UNSIGNED_BYTE&&(oe=i.R8),q===i.UNSIGNED_SHORT&&Ee&&(oe=Ee.R16_EXT),q===i.SHORT&&Ee&&(oe=Ee.R16_SNORM_EXT)),T===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.R8UI),q===i.UNSIGNED_SHORT&&(oe=i.R16UI),q===i.UNSIGNED_INT&&(oe=i.R32UI),q===i.BYTE&&(oe=i.R8I),q===i.SHORT&&(oe=i.R16I),q===i.INT&&(oe=i.R32I)),T===i.RG&&(q===i.FLOAT&&(oe=i.RG32F),q===i.HALF_FLOAT&&(oe=i.RG16F),q===i.UNSIGNED_BYTE&&(oe=i.RG8),q===i.UNSIGNED_SHORT&&Ee&&(oe=Ee.RG16_EXT),q===i.SHORT&&Ee&&(oe=Ee.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.RG8UI),q===i.UNSIGNED_SHORT&&(oe=i.RG16UI),q===i.UNSIGNED_INT&&(oe=i.RG32UI),q===i.BYTE&&(oe=i.RG8I),q===i.SHORT&&(oe=i.RG16I),q===i.INT&&(oe=i.RG32I)),T===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),q===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),q===i.UNSIGNED_INT&&(oe=i.RGB32UI),q===i.BYTE&&(oe=i.RGB8I),q===i.SHORT&&(oe=i.RGB16I),q===i.INT&&(oe=i.RGB32I)),T===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),q===i.UNSIGNED_INT&&(oe=i.RGBA32UI),q===i.BYTE&&(oe=i.RGBA8I),q===i.SHORT&&(oe=i.RGBA16I),q===i.INT&&(oe=i.RGBA32I)),T===i.RGB&&(q===i.UNSIGNED_SHORT&&Ee&&(oe=Ee.RGB16_EXT),q===i.SHORT&&Ee&&(oe=Ee.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),T===i.RGBA){let he=Me?Wa:ot.getTransfer(ae);q===i.FLOAT&&(oe=i.RGBA32F),q===i.HALF_FLOAT&&(oe=i.RGBA16F),q===i.UNSIGNED_BYTE&&(oe=he===Mt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Ee&&(oe=Ee.RGBA16_EXT),q===i.SHORT&&Ee&&(oe=Ee.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function w(z,T){let q;return z?T===null||T===jn||T===xa?q=i.DEPTH24_STENCIL8:T===Sn?q=i.DEPTH32F_STENCIL8:T===ga&&(q=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===jn||T===xa?q=i.DEPTH_COMPONENT24:T===Sn?q=i.DEPTH_COMPONENT32F:T===ga&&(q=i.DEPTH_COMPONENT16),q}function S(z,T){return p(z)===!0||z.isFramebufferTexture&&z.minFilter!==kt&&z.minFilter!==vt?Math.log2(Math.max(T.width,T.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?T.mipmaps.length:1}function A(z){let T=z.target;T.removeEventListener("dispose",A),_(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&h.delete(T)}function g(z){let T=z.target;T.removeEventListener("dispose",g),P(T)}function _(z){let T=n.get(z);if(T.__webglInit===void 0)return;let q=z.source,J=f.get(q);if(J){let ae=J[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&E(z),Object.keys(J).length===0&&f.delete(q)}n.remove(z)}function E(z){let T=n.get(z);i.deleteTexture(T.__webglTexture);let q=z.source,J=f.get(q);delete J[T.__cacheKey],a.memory.textures--}function P(z){let T=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ae=0;ae<T.__webglFramebuffer[J].length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[J][ae]);else i.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)i.deleteFramebuffer(T.__webglFramebuffer[J]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=z.textures;for(let J=0,ae=q.length;J<ae;J++){let Me=n.get(q[J]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(q[J])}n.remove(z)}let D=0;function C(){D=0}function R(){return D}function N(z){D=z}function U(){let z=D;return z>=s.maxTextures&&je("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,z}function F(z){let T=[];return T.push(z.wrapS),T.push(z.wrapT),T.push(z.wrapR||0),T.push(z.magFilter),T.push(z.minFilter),T.push(z.anisotropy),T.push(z.internalFormat),T.push(z.format),T.push(z.type),T.push(z.generateMipmaps),T.push(z.premultiplyAlpha),T.push(z.flipY),T.push(z.unpackAlignment),T.push(z.colorSpace),T.join()}function H(z,T){let q=n.get(z);if(z.isVideoTexture&&B(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&q.__version!==z.version){let J=z.image;if(J===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(q,z,T);return}}else z.isExternalTexture&&(q.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+T)}function O(z,T){let q=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&q.__version!==z.version){ye(q,z,T);return}else z.isExternalTexture&&(q.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+T)}function G(z,T){let q=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&q.__version!==z.version){ye(q,z,T);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+T)}function W(z,T){let q=n.get(z);if(z.isCubeDepthTexture!==!0&&z.version>0&&q.__version!==z.version){ce(q,z,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+T)}let Y={[vi]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Jr]:i.MIRRORED_REPEAT},Z={[kt]:i.NEAREST,[_l]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[vt]:i.LINEAR,[ma]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},Te={[xm]:i.NEVER,[Mm]:i.ALWAYS,[ym]:i.LESS,[su]:i.LEQUAL,[vm]:i.EQUAL,[ru]:i.GEQUAL,[_m]:i.GREATER,[bm]:i.NOTEQUAL};function xe(z,T){if(T.type===Sn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===vt||T.magFilter===ma||T.magFilter===pr||T.magFilter===ri||T.minFilter===vt||T.minFilter===ma||T.minFilter===pr||T.minFilter===ri)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,Y[T.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Y[T.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Y[T.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Z[T.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===kt||T.minFilter!==pr&&T.minFilter!==ri||T.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ne(z,T){let q=!1;z.__webglInit===void 0&&(z.__webglInit=!0,T.addEventListener("dispose",A));let J=T.source,ae=f.get(J);ae===void 0&&(ae={},f.set(J,ae));let Me=F(T);if(Me!==z.__cacheKey){ae[Me]===void 0&&(ae[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ae[Me].usedTimes++;let Ee=ae[z.__cacheKey];Ee!==void 0&&(ae[z.__cacheKey].usedTimes--,Ee.usedTimes===0&&E(T)),z.__cacheKey=Me,z.__webglTexture=ae[Me].texture}return q}function Q(z,T,q){return Math.floor(Math.floor(z/q)/T)}function te(z,T,q,J){let Me=z.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,q,J,T.data);else{Me.sort((ue,fe)=>ue.start-fe.start);let Ee=0;for(let ue=1;ue<Me.length;ue++){let fe=Me[Ee],le=Me[ue],Pe=fe.start+fe.count,Ie=Q(le.start,T.width,4),Qe=Q(fe.start,T.width,4);le.start<=Pe+1&&Ie===Qe&&Q(le.start+le.count-1,T.width,4)===Ie?fe.count=Math.max(fe.count,le.start+le.count-fe.start):(++Ee,Me[Ee]=le)}Me.length=Ee+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),$=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ue=0,fe=Me.length;ue<fe;ue++){let le=Me[ue],Pe=Math.floor(le.start/4),Ie=Math.ceil(le.count/4),Qe=Pe%T.width,k=Math.floor(Pe/T.width),we=Ie,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),t.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Qe,k,we,ie,q,J,T.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,$)}}function ye(z,T,q){let J=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=i.TEXTURE_3D);let ae=Ne(z,T),Me=T.source;t.bindTexture(J,z.__webglTexture,i.TEXTURE0+q);let Ee=n.get(Me);if(Me.version!==Ee.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ie=ot.getPrimaries(ot.workingColorSpace),Se=T.colorSpace===Si?null:ot.getPrimaries(T.colorSpace),Ce=T.colorSpace===Si||ie===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let he=m(T.image,!1,s.maxTextureSize);he=gt(T,he);let $=r.convert(T.format,T.colorSpace),ue=r.convert(T.type),fe=v(T.internalFormat,$,ue,T.normalized,T.colorSpace,T.isVideoTexture);xe(J,T);let le,Pe=T.mipmaps,Ie=T.isVideoTexture!==!0,Qe=Ee.__version===void 0||ae===!0,k=Me.dataReady,we=S(T,he);if(T.isDepthTexture)fe=w(T.format===Ns,T.type),Qe&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,fe,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,fe,he.width,he.height,0,$,ue,null));else if(T.isDataTexture)if(Pe.length>0){Ie&&Qe&&t.texStorage2D(i.TEXTURE_2D,we,fe,Pe[0].width,Pe[0].height);for(let ie=0,Se=Pe.length;ie<Se;ie++)le=Pe[ie],Ie?k&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,le.width,le.height,$,ue,le.data):t.texImage2D(i.TEXTURE_2D,ie,fe,le.width,le.height,0,$,ue,le.data);T.generateMipmaps=!1}else Ie?(Qe&&t.texStorage2D(i.TEXTURE_2D,we,fe,he.width,he.height),k&&te(T,he,$,ue)):t.texImage2D(i.TEXTURE_2D,0,fe,he.width,he.height,0,$,ue,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ie&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,fe,Pe[0].width,Pe[0].height,he.depth);for(let ie=0,Se=Pe.length;ie<Se;ie++)if(le=Pe[ie],T.format!==Kn)if($!==null)if(Ie){if(k)if(T.layerUpdates.size>0){let Ce=hd(le.width,le.height,T.format,T.type);for(let de of T.layerUpdates){let Be=le.data.subarray(de*Ce/le.data.BYTES_PER_ELEMENT,(de+1)*Ce/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,de,le.width,le.height,1,$,Be)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,le.width,le.height,he.depth,$,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,fe,le.width,le.height,he.depth,0,le.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,le.width,le.height,he.depth,$,ue,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,fe,le.width,le.height,he.depth,0,$,ue,le.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ie&&Qe&&t.texStorage2D(i.TEXTURE_2D,we,fe,Pe[0].width,Pe[0].height);for(let ie=0,Se=Pe.length;ie<Se;ie++)le=Pe[ie],T.format!==Kn?$!==null?Ie?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,le.width,le.height,$,le.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,fe,le.width,le.height,0,le.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?k&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,le.width,le.height,$,ue,le.data):t.texImage2D(i.TEXTURE_2D,ie,fe,le.width,le.height,0,$,ue,le.data)}else if(T.isDataArrayTexture)if(Ie){if(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,fe,he.width,he.height,he.depth),k)if(T.layerUpdates.size>0){let ie=hd(he.width,he.height,T.format,T.type);for(let Se of T.layerUpdates){let Ce=he.data.subarray(Se*ie/he.data.BYTES_PER_ELEMENT,(Se+1)*ie/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,he.width,he.height,1,$,ue,Ce)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,$,ue,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,he.width,he.height,he.depth,0,$,ue,he.data);else if(T.isData3DTexture)Ie?(Qe&&t.texStorage3D(i.TEXTURE_3D,we,fe,he.width,he.height,he.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,$,ue,he.data)):t.texImage3D(i.TEXTURE_3D,0,fe,he.width,he.height,he.depth,0,$,ue,he.data);else if(T.isFramebufferTexture){if(Qe)if(Ie)t.texStorage2D(i.TEXTURE_2D,we,fe,he.width,he.height);else{let ie=he.width,Se=he.height;for(let Ce=0;Ce<we;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,fe,ie,Se,0,$,ue,null),ie>>=1,Se>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ie=i.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),he.parentNode!==ie){ie.appendChild(he),h.add(T),ie.onpaint=Se=>{let Ce=Se.changedElements;for(let de of h)Ce.includes(de.image)&&(de.needsUpdate=!0)},ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let Ce=i.RGBA,de=i.RGBA,Be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ce,de,Be,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pe.length>0){if(Ie&&Qe){let ie=at(Pe[0]);t.texStorage2D(i.TEXTURE_2D,we,fe,ie.width,ie.height)}for(let ie=0,Se=Pe.length;ie<Se;ie++)le=Pe[ie],Ie?k&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,$,ue,le):t.texImage2D(i.TEXTURE_2D,ie,fe,$,ue,le);T.generateMipmaps=!1}else if(Ie){if(Qe){let ie=at(he);t.texStorage2D(i.TEXTURE_2D,we,fe,ie.width,ie.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,$,ue,he)}else t.texImage2D(i.TEXTURE_2D,0,fe,$,ue,he);p(T)&&b(J),Ee.__version=Me.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function ce(z,T,q){if(T.image.length!==6)return;let J=Ne(z,T),ae=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+q);let Me=n.get(ae);if(ae.version!==Me.__version||J===!0){t.activeTexture(i.TEXTURE0+q);let Ee=ot.getPrimaries(ot.workingColorSpace),oe=T.colorSpace===Si?null:ot.getPrimaries(T.colorSpace),he=T.colorSpace===Si||Ee===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let $=T.isCompressedTexture||T.image[0].isCompressedTexture,ue=T.image[0]&&T.image[0].isDataTexture,fe=[];for(let de=0;de<6;de++)!$&&!ue?fe[de]=m(T.image[de],!0,s.maxCubemapSize):fe[de]=ue?T.image[de].image:T.image[de],fe[de]=gt(T,fe[de]);let le=fe[0],Pe=r.convert(T.format,T.colorSpace),Ie=r.convert(T.type),Qe=v(T.internalFormat,Pe,Ie,T.normalized,T.colorSpace),k=T.isVideoTexture!==!0,we=Me.__version===void 0||J===!0,ie=ae.dataReady,Se=S(T,le);xe(i.TEXTURE_CUBE_MAP,T);let Ce;if($){k&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Qe,le.width,le.height);for(let de=0;de<6;de++){Ce=fe[de].mipmaps;for(let Be=0;Be<Ce.length;Be++){let Ge=Ce[Be];T.format!==Kn?Pe!==null?k?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be,0,0,Ge.width,Ge.height,Pe,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be,Qe,Ge.width,Ge.height,0,Ge.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be,0,0,Ge.width,Ge.height,Pe,Ie,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be,Qe,Ge.width,Ge.height,0,Pe,Ie,Ge.data)}}}else{if(Ce=T.mipmaps,k&&we){Ce.length>0&&Se++;let de=at(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Qe,de.width,de.height)}for(let de=0;de<6;de++)if(ue){k?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,fe[de].width,fe[de].height,Pe,Ie,fe[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Qe,fe[de].width,fe[de].height,0,Pe,Ie,fe[de].data);for(let Be=0;Be<Ce.length;Be++){let _t=Ce[Be].image[de].image;k?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be+1,0,0,_t.width,_t.height,Pe,Ie,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be+1,Qe,_t.width,_t.height,0,Pe,Ie,_t.data)}}else{k?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Pe,Ie,fe[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Qe,Pe,Ie,fe[de]);for(let Be=0;Be<Ce.length;Be++){let Ge=Ce[Be];k?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be+1,0,0,Pe,Ie,Ge.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Be+1,Qe,Pe,Ie,Ge.image[de])}}}p(T)&&b(i.TEXTURE_CUBE_MAP),Me.__version=ae.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function se(z,T,q,J,ae,Me){let Ee=r.convert(q.format,q.colorSpace),oe=r.convert(q.type),he=v(q.internalFormat,Ee,oe,q.normalized,q.colorSpace),$=n.get(T),ue=n.get(q);if(ue.__renderTarget=T,!$.__hasExternalTextures){let fe=Math.max(1,T.width>>Me),le=Math.max(1,T.height>>Me);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Me,he,fe,le,T.depth,0,Ee,oe,null):t.texImage2D(ae,Me,he,fe,le,0,Ee,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),nt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ae,ue.__webglTexture,0,tt(T)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ae,ue.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(z,T,q){if(i.bindRenderbuffer(i.RENDERBUFFER,z),T.depthBuffer){let J=T.depthTexture,ae=J&&J.isDepthTexture?J.type:null,Me=w(T.stencilBuffer,ae),Ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;nt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(T),Me,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(T),Me,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,z)}else{let J=T.textures;for(let ae=0;ae<J.length;ae++){let Me=J[ae],Ee=r.convert(Me.format,Me.colorSpace),oe=r.convert(Me.type),he=v(Me.internalFormat,Ee,oe,Me.normalized,Me.colorSpace);nt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(T),he,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(T),he,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,he,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(z,T,q){let J=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(T.depthTexture);if(ae.__renderTarget=T,(!ae.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),J){if(ae.__webglInit===void 0&&(ae.__webglInit=!0,T.depthTexture.addEventListener("dispose",A)),ae.__webglTexture===void 0){ae.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),xe(i.TEXTURE_CUBE_MAP,T.depthTexture);let $=r.convert(T.depthTexture.format),ue=r.convert(T.depthTexture.type),fe;T.depthTexture.format===Ci?fe=i.DEPTH_COMPONENT24:T.depthTexture.format===Ns&&(fe=i.DEPTH24_STENCIL8);for(let le=0;le<6;le++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,fe,T.width,T.height,0,$,ue,null)}}else H(T.depthTexture,0);let Me=ae.__webglTexture,Ee=tt(T),oe=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,he=T.depthTexture.format===Ns?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ci)nt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,oe,Me,0,Ee):i.framebufferTexture2D(i.FRAMEBUFFER,he,oe,Me,0);else if(T.depthTexture.format===Ns)nt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,oe,Me,0,Ee):i.framebufferTexture2D(i.FRAMEBUFFER,he,oe,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function X(z){let T=n.get(z),q=z.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==z.depthTexture){let J=z.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",ae)};J.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=J}if(z.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let J=0;J<6;J++)Ve(T.__webglFramebuffer[J],z,J);else{let J=z.texture.mipmaps;J&&J.length>0?Ve(T.__webglFramebuffer[0],z,0):Ve(T.__webglFramebuffer,z,0)}else if(q){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=i.createRenderbuffer(),be(T.__webglDepthbuffer[J],z,!1);else{let ae=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Me)}}else{let J=z.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),be(T.__webglDepthbuffer,z,!1);else{let ae=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Me)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(z,T,q){let J=n.get(z);T!==void 0&&se(J.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&X(z)}function pe(z){let T=z.texture,q=n.get(z),J=n.get(T);z.addEventListener("dispose",g);let ae=z.textures,Me=z.isWebGLCubeRenderTarget===!0,Ee=ae.length>1;if(Ee||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=T.version,a.memory.textures++),Me){q.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[oe]=[];for(let he=0;he<T.mipmaps.length;he++)q.__webglFramebuffer[oe][he]=i.createFramebuffer()}else q.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)q.__webglFramebuffer[oe]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let oe=0,he=ae.length;oe<he;oe++){let $=n.get(ae[oe]);$.__webglTexture===void 0&&($.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&nt(z)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let oe=0;oe<ae.length;oe++){let he=ae[oe];q.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[oe]);let $=r.convert(he.format,he.colorSpace),ue=r.convert(he.type),fe=v(he.internalFormat,$,ue,he.normalized,he.colorSpace,z.isXRRenderTarget===!0),le=tt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,fe,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,q.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),be(q.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),xe(i.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)se(q.__webglFramebuffer[oe][he],z,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,he);else se(q.__webglFramebuffer[oe],z,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);p(T)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let oe=0,he=ae.length;oe<he;oe++){let $=ae[oe],ue=n.get($),fe=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(fe=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,ue.__webglTexture),xe(fe,$),se(q.__webglFramebuffer,z,$,i.COLOR_ATTACHMENT0+oe,fe,0),p($)&&b(fe)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(oe=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,J.__webglTexture),xe(oe,T),T.mipmaps&&T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)se(q.__webglFramebuffer[he],z,T,i.COLOR_ATTACHMENT0,oe,he);else se(q.__webglFramebuffer,z,T,i.COLOR_ATTACHMENT0,oe,0);p(T)&&b(oe),t.unbindTexture()}z.depthBuffer&&X(z)}function ge(z){let T=z.textures;for(let q=0,J=T.length;q<J;q++){let ae=T[q];if(p(ae)){let Me=M(z),Ee=n.get(ae).__webglTexture;t.bindTexture(Me,Ee),b(Me),t.unbindTexture()}}}let ve=[],Ye=[];function Ze(z){if(z.samples>0){if(nt(z)===!1){let T=z.textures,q=z.width,J=z.height,ae=i.COLOR_BUFFER_BIT,Me=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(z),oe=T.length>1;if(oe)for(let $=0;$<T.length;$++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let he=z.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let $=0;$<T.length;$++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[$]);let ue=n.get(T[$]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,q,J,0,0,q,J,ae,i.NEAREST),c===!0&&(ve.length=0,Ye.length=0,ve.push(i.COLOR_ATTACHMENT0+$),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&(ve.push(Me),Ye.push(Me),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ye)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let $=0;$<T.length;$++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[$]);let ue=n.get(T[$]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&c){let T=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function tt(z){return Math.min(s.maxSamples,z.samples)}function nt(z){let T=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function B(z){let T=a.render.frame;u.get(z)!==T&&(u.set(z,T),z.update())}function gt(z,T){let q=z.colorSpace,J=z.format,ae=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||q!==sn&&q!==Si&&(ot.getTransfer(q)===Mt?(J!==Kn||ae!==kn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",q)),T}function at(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=C,this.getTextureUnits=R,this.setTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=W,this.rebindTextures=ne,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=se,this.useMultisampledRTT=nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function y_(i,e){function t(n,s=Si){let r,a=ot.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zh)return i.BYTE;if(n===Jh)return i.SHORT;if(n===ga)return i.UNSIGNED_SHORT;if(n===bl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===td)return i.RGB;if(n===Kn)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===ya)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===ai)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===To||n===Eo||n===Ao||n===Ro)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Dl||n===Nl||n===zl||n===Co||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Ll)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Co)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===jl||n===Kl||n===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===$l||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eu||n===tu||n===Po||n===nu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===eu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function M_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,od(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),M=b.envMap,v=b.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(l0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let S=w.program;n.uniformBlockBinding(v,S)}function l(v,w){let S=s[v.id];S===void 0&&(m(v),S=u(v),s[v.id]=S,v.addEventListener("dispose",b));let A=w.program;n.updateUBOMapping(v,A);let g=e.render.frame;r[v.id]!==g&&(d(v),r[v.id]=g)}function u(v){let w=h();v.__bindingPointIndex=w;let S=i.createBuffer(),A=v.__size,g=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,A,g),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=s[v.id],S=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let g=0,_=S.length;g<_;g++){let E=S[g];if(Array.isArray(E))for(let P=0,D=E.length;P<D;P++)f(E[P],g,P,A);else f(E,g,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,w,S,A){if(y(v,w,S,A)===!0){let g=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let P=0;P<_.length;P++){let D=_[P],C=p(D);x(D,v.__data,E),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(E+=C.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,g,v.__data)}}function x(v,w,S){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,S)}function y(v,w,S,A){let g=v.value,_=w+"_"+S;if(A[_]===void 0)return typeof g=="number"||typeof g=="boolean"?A[_]=g:ArrayBuffer.isView(g)?A[_]=g.slice():A[_]=g.clone(),!0;{let E=A[_];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return A[_]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function m(v){let w=v.uniforms,S=0,A=16;for(let _=0,E=w.length;_<E;_++){let P=Array.isArray(w[_])?w[_]:[w[_]];for(let D=0,C=P.length;D<C;D++){let R=P[D],N=Array.isArray(R.value)?R.value:[R.value];for(let U=0,F=N.length;U<F;U++){let H=N[U],O=p(H),G=S%A,W=G%O.boundary,Y=G+W;S+=W,Y!==0&&A-Y<O.storage&&(S+=A-Y),R.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=S,S+=O.storage}}}let g=S%A;return g>0&&(S+=A-g),v.__size=S,v.__cache={},this}function p(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),w}function b(v){let w=v.target;w.removeEventListener("dispose",b);let S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function M(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:M}}function T_(){return ki===null&&(ki=new si(w_,16,16,ai,tn),ki.name="DFG_LUT",ki.minFilter=vt,ki.magFilter=vt,ki.wrapS=zn,ki.wrapT=zn,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Ox,Bx,kx,Hx,Vx,Gx,Wx,Xx,qx,Yx,jx,Kx,Zx,Jx,$x,Qx,e3,t3,n3,i3,s3,r3,a3,o3,c3,l3,u3,h3,d3,f3,p3,m3,g3,x3,y3,v3,_3,b3,M3,S3,w3,T3,E3,A3,R3,C3,P3,I3,L3,D3,N3,z3,U3,F3,O3,B3,k3,H3,V3,G3,W3,X3,q3,Y3,j3,K3,Z3,J3,$3,Q3,e2,t2,n2,i2,s2,r2,a2,o2,c2,l2,u2,h2,d2,f2,p2,m2,g2,x2,y2,v2,_2,b2,M2,S2,w2,T2,E2,A2,R2,C2,P2,I2,L2,D2,N2,z2,U2,F2,O2,B2,k2,H2,V2,G2,W2,X2,q2,Y2,j2,K2,Z2,J2,$2,Q2,ey,ty,ny,iy,sy,ry,ay,oy,cy,ly,uy,hy,dy,fy,py,my,gy,xy,ht,Le,Hi,ou,yy,s0,ba,wy,Ty,Ey,Do,Um,fd,pd,md,gd,Ay,gr,lu,uu,Oy,r0,vd,a0,o0,c0,km,Hm,Vm,Gm,Wm,_d,bd,Md,xd,Ma,Av,Rv,Ym,Lv,cu,Ov,Bv,Hv,Gv,Xv,Yv,Kv,Qv,wd,Td,o_,h_,d_,f_,p_,n0,No,yd,v_,__,Ed,Ad,b_,l0,w_,ki,hu,Ht=Yu(()=>{"use strict";dd();dd();Ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Jx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$x=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,e3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,o3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,c3=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,l3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,u3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p3="gl_FragColor = linearToOutputTexel( gl_FragColor );",m3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,x3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,y3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,v3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,b3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,E3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,P3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,I3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,U3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,F3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,O3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,B3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k3=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,H3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,j3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,t2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,i2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,s2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,c2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,p2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,b2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,M2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,S2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,w2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,E2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,R2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,L2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,D2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,N2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,U2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,F2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,X2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,q2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Y2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,j2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,J2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Q2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ey=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ty=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ny=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,iy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ry=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ay=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ly=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,fy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,py=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,my=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ht={alphahash_fragment:Ox,alphahash_pars_fragment:Bx,alphamap_fragment:kx,alphamap_pars_fragment:Hx,alphatest_fragment:Vx,alphatest_pars_fragment:Gx,aomap_fragment:Wx,aomap_pars_fragment:Xx,batching_pars_vertex:qx,batching_vertex:Yx,begin_vertex:jx,beginnormal_vertex:Kx,bsdfs:Zx,iridescence_fragment:Jx,bumpmap_pars_fragment:$x,clipping_planes_fragment:Qx,clipping_planes_pars_fragment:e3,clipping_planes_pars_vertex:t3,clipping_planes_vertex:n3,color_fragment:i3,color_pars_fragment:s3,color_pars_vertex:r3,color_vertex:a3,common:o3,cube_uv_reflection_fragment:c3,defaultnormal_vertex:l3,displacementmap_pars_vertex:u3,displacementmap_vertex:h3,emissivemap_fragment:d3,emissivemap_pars_fragment:f3,colorspace_fragment:p3,colorspace_pars_fragment:m3,envmap_fragment:g3,envmap_common_pars_fragment:x3,envmap_pars_fragment:y3,envmap_pars_vertex:v3,envmap_physical_pars_fragment:P3,envmap_vertex:_3,fog_vertex:b3,fog_pars_vertex:M3,fog_fragment:S3,fog_pars_fragment:w3,gradientmap_pars_fragment:T3,lightmap_pars_fragment:E3,lights_lambert_fragment:A3,lights_lambert_pars_fragment:R3,lights_pars_begin:C3,lights_toon_fragment:I3,lights_toon_pars_fragment:L3,lights_phong_fragment:D3,lights_phong_pars_fragment:N3,lights_physical_fragment:z3,lights_physical_pars_fragment:U3,lights_fragment_begin:F3,lights_fragment_maps:O3,lights_fragment_end:B3,lightprobes_pars_fragment:k3,logdepthbuf_fragment:H3,logdepthbuf_pars_fragment:V3,logdepthbuf_pars_vertex:G3,logdepthbuf_vertex:W3,map_fragment:X3,map_pars_fragment:q3,map_particle_fragment:Y3,map_particle_pars_fragment:j3,metalnessmap_fragment:K3,metalnessmap_pars_fragment:Z3,morphinstance_vertex:J3,morphcolor_vertex:$3,morphnormal_vertex:Q3,morphtarget_pars_vertex:e2,morphtarget_vertex:t2,normal_fragment_begin:n2,normal_fragment_maps:i2,normal_pars_fragment:s2,normal_pars_vertex:r2,normal_vertex:a2,normalmap_pars_fragment:o2,clearcoat_normal_fragment_begin:c2,clearcoat_normal_fragment_maps:l2,clearcoat_pars_fragment:u2,iridescence_pars_fragment:h2,opaque_fragment:d2,packing:f2,premultiplied_alpha_fragment:p2,project_vertex:m2,dithering_fragment:g2,dithering_pars_fragment:x2,roughnessmap_fragment:y2,roughnessmap_pars_fragment:v2,shadowmap_pars_fragment:_2,shadowmap_pars_vertex:b2,shadowmap_vertex:M2,shadowmask_pars_fragment:S2,skinbase_vertex:w2,skinning_pars_vertex:T2,skinning_vertex:E2,skinnormal_vertex:A2,specularmap_fragment:R2,specularmap_pars_fragment:C2,tonemapping_fragment:P2,tonemapping_pars_fragment:I2,transmission_fragment:L2,transmission_pars_fragment:D2,uv_pars_fragment:N2,uv_pars_vertex:z2,uv_vertex:U2,worldpos_vertex:F2,background_vert:O2,background_frag:B2,backgroundCube_vert:k2,backgroundCube_frag:H2,cube_vert:V2,cube_frag:G2,depth_vert:W2,depth_frag:X2,distance_vert:q2,distance_frag:Y2,equirect_vert:j2,equirect_frag:K2,linedashed_vert:Z2,linedashed_frag:J2,meshbasic_vert:$2,meshbasic_frag:Q2,meshlambert_vert:ey,meshlambert_frag:ty,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:ay,meshphong_frag:oy,meshphysical_vert:cy,meshphysical_frag:ly,meshtoon_vert:uy,meshtoon_frag:hy,points_vert:dy,points_frag:fy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:xy},Le={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Hi={basic:{uniforms:wn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:wn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:wn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:wn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:wn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new _e(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:wn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:wn([Le.points,Le.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:wn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:wn([Le.common,Le.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:wn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:wn([Le.sprite,Le.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:wn([Le.common,Le.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:wn([Le.lights,Le.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Hi.physical={uniforms:wn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};ou={r:0,b:0,g:0},yy=new He,s0=new st;s0.set(-1,0,0,0,1,0,0,0,1);ba=4,wy=6,Ty=20,Ey=256,Do=new Ls,Um=new _e,fd=null,pd=0,md=0,gd=!1,Ay=new I,gr=new I,lu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ay}=r;fd=this._renderer.getRenderTarget(),pd=this._renderer.getActiveCubeFace(),md=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(fd,pd,md),this._renderer.xr.enabled=gd,e.scissorTest=!1,_a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fd=this._renderer.getRenderTarget(),pd=this._renderer.getActiveCubeFace(),md=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vt,minFilter:vt,generateMipmaps:!1,type:tn,format:Kn,colorSpace:sn,depthBuffer:!1},s=Fm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fm(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ry(r)),this._blurMaterial=Py(r,e,t),this._ggxMaterial=Cy(r,e,t)}return s}_compileMaterial(e){let t=new Ue(new et,e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,n,s,r){let c=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Um),h.toneMapping=Mi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ue(new Un,new Yt({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,p=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(Um),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let w=this._cubeSize;_a(s,v*w,M>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(y,c),h.render(e,c)}h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ds||e.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Om());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;_a(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Do)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=l*1.25,f=h*d,{_lodMax:x}=this,y=this._sizeLods[n],m=3*y*(n>x-ba?n-x+ba:0),p=4*(this._cubeSize-y);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=x-t,_a(r,m,p,3*y,2*y),s.setRenderTarget(r),s.render(o,Do),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,_a(e,m,p,3*y,2*y),s.setRenderTarget(e),s.render(o,Do)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let u=this._sizeLods[s],h=3*u*(s>this._lodMax-ba?s-this._lodMax+ba:0),d=4*(this._cubeSize-u);_a(t,h,d,3*u,2*u),a.setRenderTarget(t),a.render(c,Do)}};uu=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Un(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Bi});r.uniforms.tEquirect.value=t;let a=new Ue(s,r),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=vt),new fl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};Oy={[Gh]:"LINEAR_TONE_MAPPING",[Wh]:"REINHARD_TONE_MAPPING",[Xh]:"CINEON_TONE_MAPPING",[So]:"ACES_FILMIC_TONE_MAPPING",[Yh]:"AGX_TONE_MAPPING",[jh]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};r0=new rn,vd=new Di(1,1),a0=new qa,o0=new jc,c0=new Qa,km=[],Hm=[],Vm=new Float32Array(16),Gm=new Float32Array(9),Wm=new Float32Array(4);_d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rv(t.type)}},bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tv(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xd=/(\w+)(\])?(\[|\.)?/g;Ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ev(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};Av=37297,Rv=0;Ym=new st;Lv={[Gh]:"Linear",[Wh]:"Reinhard",[Xh]:"Cineon",[So]:"ACESFilmic",[Yh]:"AgX",[jh]:"Neutral",[qh]:"Custom"};cu=new I;Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;Bv=new Map;Hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Gv={[ur]:"SHADOWMAP_TYPE_PCF",[fa]:"SHADOWMAP_TYPE_VSM"};Xv={[Ds]:"ENVMAP_TYPE_CUBE",[dr]:"ENVMAP_TYPE_CUBE",[wo]:"ENVMAP_TYPE_CUBE_UV"};Yv={[dr]:"ENVMAP_MODE_REFRACTION"};Kv={[yl]:"ENVMAP_BLENDING_MULTIPLY",[om]:"ENVMAP_BLENDING_MIX",[cm]:"ENVMAP_BLENDING_ADD"};Qv=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Td(e),t.set(e,n)),n}},Td=class{constructor(e){this.id=Qv++,this.code=e,this.usedTimes=0}};o_=0;h_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],p_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],n0=new He,No=new I,yd=new I;v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:v_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ad=class extends _i{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,x=null,y=typeof XRWebGLBinding<"u",m=new Ed,p={},b=t.getContextAttributes(),M=null,v=null,w=[],S=[],A=new me,g=null,_=null,E=new Bt;E.viewport=new At;let P=new Bt;P.viewport=new At;let D=[E,P],C=new pl,R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let te=w[Q];return te===void 0&&(te=new ia,w[Q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Q){let te=w[Q];return te===void 0&&(te=new ia,w[Q]=te),te.getGripSpace()},this.getHand=function(Q){let te=w[Q];return te===void 0&&(te=new ia,w[Q]=te),te.getHandSpace()};function U(Q){let te=S.indexOf(Q.inputSource);if(te===-1)return;let ye=w[te];ye!==void 0&&(ye.update(Q.inputSource,Q.frame,l||a),ye.dispatchEvent({type:Q.type,data:Q.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let Q=0;Q<w.length;Q++){let te=S[Q];te!==null&&(S[Q]=null,w[Q].disconnect(te))}R=null,N=null,m.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(M),f=null,d=null,h=null,s=null,v=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(A.width,A.height,!1),_!==null){let Q=_.camera;Q.fov=_.fov,Q.zoom=_.zoom,Q.updateProjectionMatrix(),_=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,ce=null,se=null;b.depth&&(se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=b.stencil?Ns:Ci,ce=b.stencil?xa:jn);let be={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new an(d.textureWidth,d.textureHeight,{format:Kn,type:kn,depthTexture:new Di(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new an(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Q){for(let te=0;te<Q.removed.length;te++){let ye=Q.removed[te],ce=S.indexOf(ye);ce>=0&&(S[ce]=null,w[ce].disconnect(ye))}for(let te=0;te<Q.added.length;te++){let ye=Q.added[te],ce=S.indexOf(ye);if(ce===-1){for(let be=0;be<w.length;be++)if(be>=S.length){S.push(ye),ce=be;break}else if(S[be]===null){S[be]=ye,ce=be;break}if(ce===-1)break}let se=w[ce];se&&se.connect(ye)}}let O=new I,G=new I;function W(Q,te,ye){O.setFromMatrixPosition(te.matrixWorld),G.setFromMatrixPosition(ye.matrixWorld);let ce=O.distanceTo(G),se=te.projectionMatrix.elements,be=ye.projectionMatrix.elements,Ve=se[14]/(se[10]-1),X=se[14]/(se[10]+1),ne=(se[9]+1)/se[5],pe=(se[9]-1)/se[5],ge=(se[8]-1)/se[0],ve=(be[8]+1)/be[0],Ye=Ve*ge,Ze=Ve*ve,tt=ce/(-ge+ve),nt=tt*-ge;if(te.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(nt),Q.translateZ(tt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),se[10]===-1)Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let B=Ve+tt,gt=X+tt,at=Ye-nt,z=Ze+(ce-nt),T=ne*X/gt*B,q=pe*X/gt*B;Q.projectionMatrix.makePerspective(at,z,T,q,B,gt),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Y(Q,te){te===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(te.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let te=Q.near,ye=Q.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),C.near=P.near=E.near=te,C.far=P.far=E.far=ye,(R!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,N=C.far),C.layers.mask=Q.layers.mask|6,E.layers.mask=C.layers.mask&-5,P.layers.mask=C.layers.mask&-3;let ce=Q.parent,se=C.cameras;Y(C,ce);for(let be=0;be<se.length;be++)Y(se[be],ce);se.length===2?W(C,E,P):C.projectionMatrix.copy(E.projectionMatrix),_===null&&Q.isPerspectiveCamera&&(_={camera:Q,fov:Q.fov,zoom:Q.zoom}),Z(Q,C,ce)};function Z(Q,te,ye){ye===null?Q.matrix.copy(te.matrixWorld):(Q.matrix.copy(ye.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(te.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=er*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Q){return p[Q]};let Te=null;function xe(Q,te){if(u=te.getViewerPose(l||a),x=te,u!==null){let ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let ce=!1;ye.length!==C.cameras.length&&(C.cameras.length=0,ce=!0);for(let X=0;X<ye.length;X++){let ne=ye[X],pe=null;if(f!==null)pe=f.getViewport(ne);else{let ve=h.getViewSubImage(d,ne);pe=ve.viewport,X===0&&(e.setRenderTargetTextures(v,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(v))}let ge=D[X];ge===void 0&&(ge=new Bt,ge.layers.enable(X),ge.viewport=new At,D[X]=ge),ge.matrix.fromArray(ne.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(ne.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(pe.x,pe.y,pe.width,pe.height),X===0&&(C.matrix.copy(ge.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ce===!0&&C.cameras.push(ge)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let X=h.getDepthInformation(ye[0]);X&&X.isValid&&X.texture&&m.init(X,s.renderState)}if(se&&se.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let X=0;X<ye.length;X++){let ne=ye[X].camera;if(ne){let pe=p[ne];pe||(pe=new eo,p[ne]=pe);let ge=h.getCameraImage(ne);pe.sourceTexture=ge}}}}for(let ye=0;ye<w.length;ye++){let ce=S[ye],se=w[ye];ce!==null&&se!==void 0&&se.update(ce,te,l||a)}Te&&Te(Q,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),x=null}let Ne=new i0;Ne.setAnimationLoop(xe),this.setAnimationLoop=function(Q){Te=Q},this.dispose=function(){}}},b_=new He,l0=new st;l0.set(-1,0,0,0,1,0,0,0,1);w_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;hu=class{constructor(e={}){let{canvas:t=Sm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=f,m=new Set([El,Tl,wl]),p=new Set([kn,jn,ga,xa,Ml,Sl]),b=new Uint32Array(4),M=new Int32Array(4),v=new I,w=null,S=null,A=[],g=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,D=null,C=null,R=null,N=null;this._outputColorSpace=Pt;let U=0,F=0,H=null,O=-1,G=null,W=new At,Y=new At,Z=null,Te=new _e(0),xe=0,Ne=t.width,Q=t.height,te=1,ye=null,ce=null,se=new At(0,0,Ne,Q),be=new At(0,0,Ne,Q),Ve=!1,X=new Cs,ne=!1,pe=!1,ge=new He,ve=new I,Ye=new At,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function nt(){return H===null?te:1}let B=n;function gt(L,V){return t.getContext(L,V)}let at,z,T,q,J,ae,Me,Ee,oe,he,$,ue,fe,le,Pe,Ie,Qe,k,we,ie,Se,Ce,de;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",_t,!1),t.addEventListener("webglcontextrestored",xt,!1),t.addEventListener("webglcontextcreationerror",fi,!1),B===null){let V="webgl2";if(B=gt(V,L),B===null)throw gt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(L){throw t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",fi,!1),it("WebGLRenderer: "+L.message),L}function Be(){at=new Ly(B),at.init(),Se=new y_(B,at),z=new My(B,at,e,Se),T=new g_(B,at),z.reversedDepthBuffer&&d&&T.buffers.depth.setReversed(!0),C=B.createFramebuffer(),R=B.createFramebuffer(),N=B.createFramebuffer(),q=new zy(B),J=new n_,ae=new x_(B,at,T,J,z,Se,q),Me=new Iy(E),Ee=new Fx(B),Ce=new _y(B,Ee),oe=new Dy(B,Ee,q,Ce),he=new Fy(B,oe,Ee,Ce,q),k=new Uy(B,z,ae),Pe=new Sy(J),$=new t_(E,Me,at,z,Ce,Pe),ue=new M_(E,J),fe=new s_,le=new u_(at),Qe=new vy(E,Me,T,he,x,c),Ie=new m_(E,he,z),de=new S_(B,q,z,T),we=new by(B,at,q),ie=new Ny(B,at,q),q.programs=$.programs,E.capabilities=z,E.extensions=at,E.properties=J,E.renderLists=fe,E.shadowMap=Ie,E.state=T,E.info=q}y!==kn&&(_=new By(y,t.width,t.height,o,s,r));let Ge=new Ad(E,B);this.xr=Ge,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let L=at.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=at.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(L){L!==void 0&&(te=L,this.setSize(Ne,Q,!1))},this.getSize=function(L){return L.set(Ne,Q)},this.setSize=function(L,V,ee=!0){if(Ge.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=L,Q=V,t.width=Math.floor(L*te),t.height=Math.floor(V*te),ee===!0&&(t.style.width=L+"px",t.style.height=V+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,L,V)},this.getDrawingBufferSize=function(L){return L.set(Ne*te,Q*te).floor()},this.setDrawingBufferSize=function(L,V,ee){Ne=L,Q=V,te=ee,t.width=Math.floor(L*ee),t.height=Math.floor(V*ee),this.setViewport(0,0,L,V)},this.setEffects=function(L){if(y===kn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let V=0;V<L.length;V++)if(L[V].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(W)},this.getViewport=function(L){return L.copy(se)},this.setViewport=function(L,V,ee,j){L.isVector4?se.set(L.x,L.y,L.z,L.w):se.set(L,V,ee,j),T.viewport(W.copy(se).multiplyScalar(te).round())},this.getScissor=function(L){return L.copy(be)},this.setScissor=function(L,V,ee,j){L.isVector4?be.set(L.x,L.y,L.z,L.w):be.set(L,V,ee,j),T.scissor(Y.copy(be).multiplyScalar(te).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(L){T.setScissorTest(Ve=L)},this.setOpaqueSort=function(L){ye=L},this.setTransparentSort=function(L){ce=L},this.getClearColor=function(L){return L.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(L=!0,V=!0,ee=!0){let j=0;if(L){let K=!1;if(H!==null){let ze=H.texture.format;K=m.has(ze)}if(K){let ze=H.texture.type,ke=p.has(ze),De=Qe.getClearColor(),We=Qe.getClearAlpha(),Je=De.r,ct=De.g,ft=De.b;ke?(b[0]=Je,b[1]=ct,b[2]=ft,b[3]=We,B.clearBufferuiv(B.COLOR,0,b)):(M[0]=Je,M[1]=ct,M[2]=ft,M[3]=We,B.clearBufferiv(B.COLOR,0,M))}else j|=B.COLOR_BUFFER_BIT}V&&(j|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),D=L},this.dispose=function(){t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",fi,!1),Qe.dispose(),fe.dispose(),le.dispose(),J.dispose(),Me.dispose(),he.dispose(),Ce.dispose(),de.dispose(),$.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",Bf),Ge.removeEventListener("sessionend",kf),Gs.stop()};function _t(L){L.preventDefault(),Xa("WebGLRenderer: Context Lost."),P=!0}function xt(){Xa("WebGLRenderer: Context Restored."),P=!1;let L=q.autoReset,V=Ie.enabled,ee=Ie.autoUpdate,j=Ie.needsUpdate,K=Ie.type;Be(),q.autoReset=L,Ie.enabled=V,Ie.autoUpdate=ee,Ie.needsUpdate=j,Ie.type=K}function fi(L){it("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ti(L){let V=L.target;V.removeEventListener("dispose",Ti),Yg(V)}function Yg(L){jg(L),J.remove(L)}function jg(L){let V=J.get(L).programs;V!==void 0&&(V.forEach(function(ee){$.releaseProgram(ee)}),L.isShaderMaterial&&$.releaseShaderCache(L))}this.renderBufferDirect=function(L,V,ee,j,K,ze){V===null&&(V=Ze);let ke=K.isMesh&&K.matrixWorld.determinantAffine()<0,De=Jg(L,V,ee,j,K);T.setMaterial(j,ke);let We=ee.index,Je=1;if(j.wireframe===!0){if(We=oe.getWireframeAttribute(ee),We===void 0)return;Je=2}let ct=ee.drawRange,ft=ee.attributes.position,Xe=ct.start*Je,bt=(ct.start+ct.count)*Je;ze!==null&&(Xe=Math.max(Xe,ze.start*Je),bt=Math.min(bt,(ze.start+ze.count)*Je)),We!==null?(Xe=Math.max(Xe,0),bt=Math.min(bt,We.count)):ft!=null&&(Xe=Math.max(Xe,0),bt=Math.min(bt,ft.count));let Jt=bt-Xe;if(Jt<0||Jt===1/0)return;Ce.setup(K,j,De,ee,We);let Ot,Nt=we;if(We!==null&&(Ot=Ee.get(We),Nt=ie,Nt.setIndex(Ot)),K.isMesh)j.wireframe===!0?(T.setLineWidth(j.wireframeLinewidth*nt()),Nt.setMode(B.LINES)):Nt.setMode(B.TRIANGLES);else if(K.isLine){let vn=j.linewidth;vn===void 0&&(vn=1),T.setLineWidth(vn*nt()),K.isLineSegments?Nt.setMode(B.LINES):K.isLineLoop?Nt.setMode(B.LINE_LOOP):Nt.setMode(B.LINE_STRIP)}else K.isPoints?Nt.setMode(B.POINTS):K.isSprite&&Nt.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Nt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let vn=K._multiDrawStarts,Oe=K._multiDrawCounts,An=K._multiDrawCount,yt=We?Ee.get(We).bytesPerElement:1,Qn=J.get(j).currentProgram.getUniforms();for(let Ei=0;Ei<An;Ei++)Qn.setValue(B,"_gl_DrawID",Ei),Nt.render(vn[Ei]/yt,Oe[Ei])}else if(K.isInstancedMesh)Nt.renderInstances(Xe,Jt,K.count);else if(ee.isInstancedBufferGeometry){let vn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Oe=Math.min(ee.instanceCount,vn);Nt.renderInstances(Xe,Jt,Oe)}else Nt.render(Xe,Jt)};function Of(L,V,ee,j){D!==null&&L.isNodeMaterial&&D.setObject(j,L),ne===!0&&Pe.setState(L,ee,!1),L.transparent===!0&&L.side===St&&L.forceSinglePass===!1?(L.side=en,L.needsUpdate=!0,tc(L,V,j),L.side=Oi,L.needsUpdate=!0,tc(L,V,j),L.side=St):tc(L,V,j)}this.compile=function(L,V,ee=null){ee===null&&(ee=L),D!==null&&D.renderStart(L,V,ee),S=le.get(ee),S.init(V),g.push(S),ee.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),L!==ee&&L.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),pe=this.localClippingEnabled,ne=Pe.init(this.clippingPlanes,pe),ne===!0&&Pe.setGlobalState(this.clippingPlanes,V),D!==null&&Ie.render(S.state.shadowsArray,ee,V);let j=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let ze=K.material;if(ze)if(Array.isArray(ze))for(let ke=0;ke<ze.length;ke++){let De=ze[ke];Of(De,ee,V,K),j.add(De)}else Of(ze,ee,V,K),j.add(ze)}),S=g.pop(),D!==null&&D.renderEnd(),j},this.compileAsync=function(L,V,ee=null){let j=this.compile(L,V,ee);return new Promise(K=>{function ze(){if(j.forEach(function(ke){let We=J.get(ke).currentProgram;(We===void 0||We.isReady())&&j.delete(ke)}),j.size===0){K(L);return}setTimeout(ze,10)}at.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Xu=null;function Kg(L){Xu&&Xu(L)}function Bf(){Gs.stop()}function kf(){Gs.start()}let Gs=new i0;Gs.setAnimationLoop(Kg),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(L){Xu=L,Ge.setAnimationLoop(L),L===null?Gs.stop():Gs.start()},Ge.addEventListener("sessionstart",Bf),Ge.addEventListener("sessionend",kf),this.render=function(L,V){if(V!==void 0&&V.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(L,V);let ee=Ge.enabled===!0&&Ge.isPresenting===!0,j=_!==null&&(H===null||ee)&&_.begin(E,H);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(V),V=Ge.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,V,H),S=le.get(L,g.length),S.init(V),S.state.textureUnits=ae.getTextureUnits(),g.push(S),ge.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),X.setFromProjectionMatrix(ge,yi,V.reversedDepth),pe=this.localClippingEnabled,ne=Pe.init(this.clippingPlanes,pe),w=fe.get(L,A.length),w.init(),A.push(w),Ge.enabled===!0&&Ge.isPresenting===!0){let ke=E.xr.getDepthSensingMesh();ke!==null&&qu(ke,V,-1/0,E.sortObjects)}qu(L,V,0,E.sortObjects),w.finish(),D!==null&&D.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(ye,ce),tt=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,tt&&Qe.addToRenderList(w,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ne===!0&&Pe.beginShadows();let K=S.state.shadowsArray;if(Ie.render(K,L,V),ne===!0&&Pe.endShadows(),(j&&_.hasRenderPass())===!1){let ke=w.opaque,De=w.transmissive;if(S.setupLights(),V.isArrayCamera){let We=V.cameras;if(De.length>0)for(let Je=0,ct=We.length;Je<ct;Je++){let ft=We[Je];Vf(ke,De,L,ft)}tt&&Qe.render(L);for(let Je=0,ct=We.length;Je<ct;Je++){let ft=We[Je];Hf(w,L,ft,ft.viewport)}}else De.length>0&&Vf(ke,De,L,V),tt&&Qe.render(L),Hf(w,L,V)}H!==null&&F===0&&(ae.updateMultisampleRenderTarget(H),ae.updateRenderTargetMipmap(H)),j&&_.end(E),L.isScene===!0&&L.onAfterRender(E,L,V),Ce.resetDefaultState(),O=-1,G=null,g.pop(),g.length>0?(S=g[g.length-1],ae.setTextureUnits(S.state.textureUnits),ne===!0&&Pe.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?w=A[A.length-1]:w=null,D!==null&&D.renderEnd()};function qu(L,V,ee,j){if(L.visible===!1)return;if(L.layers.test(V.layers)){if(L.isGroup)ee=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(V);else if(L.isLightProbeGrid)S.pushLightProbeGrid(L);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(X)){j&&Ye.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ge);let ke=he.update(L),De=L.material;De.visible&&w.push(L,ke,De,ee,Ye.z,null,V)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(X))){let ke=he.update(L),De=L.material;if(j&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ye.copy(L.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Ye.copy(ke.boundingSphere.center)),Ye.applyMatrix4(L.matrixWorld).applyMatrix4(ge)),Array.isArray(De)){let We=ke.groups;for(let Je=0,ct=We.length;Je<ct;Je++){let ft=We[Je],Xe=De[ft.materialIndex];Xe&&Xe.visible&&w.push(L,ke,Xe,ee,Ye.z,ft,V)}}else De.visible&&w.push(L,ke,De,ee,Ye.z,null,V)}}let ze=L.children;for(let ke=0,De=ze.length;ke<De;ke++)qu(ze[ke],V,ee,j)}function Hf(L,V,ee,j){let{opaque:K,transmissive:ze,transparent:ke}=L;S.setupLightsView(ee),ne===!0&&Pe.setGlobalState(E.clippingPlanes,ee),j&&T.viewport(W.copy(j)),K.length>0&&ec(K,V,ee),ze.length>0&&ec(ze,V,ee),ke.length>0&&ec(ke,V,ee),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Vf(L,V,ee,j){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let Xe=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new an(1,1,{generateMipmaps:!0,type:Xe?tn:kn,minFilter:ri,samples:Math.max(4,z.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let ze=S.state.transmissionRenderTarget[j.id],ke=j.viewport||W;ze.setSize(ke.z*E.transmissionResolutionScale,ke.w*E.transmissionResolutionScale);let De=E.getRenderTarget(),We=E.getActiveCubeFace(),Je=E.getActiveMipmapLevel();E.setRenderTarget(ze),E.getClearColor(Te),xe=E.getClearAlpha(),xe<1&&E.setClearColor(16777215,.5),E.clear(),tt&&Qe.render(ee);let ct=E.toneMapping;E.toneMapping=Mi;let ft=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),ne===!0&&Pe.setGlobalState(E.clippingPlanes,j),ec(L,ee,j),ae.updateMultisampleRenderTarget(ze),ae.updateRenderTargetMipmap(ze),at.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let bt=0,Jt=V.length;bt<Jt;bt++){let Ot=V[bt],{object:Nt,geometry:vn,material:Oe,group:An}=Ot;if(Oe.side===St&&Nt.layers.test(j.layers)){let yt=Oe.side;Oe.side=en,Oe.needsUpdate=!0,Gf(Nt,ee,j,vn,Oe,An),Oe.side=yt,Oe.needsUpdate=!0,Xe=!0}}Xe===!0&&(ae.updateMultisampleRenderTarget(ze),ae.updateRenderTargetMipmap(ze))}E.setRenderTarget(De,We,Je),E.setClearColor(Te,xe),ft!==void 0&&(j.viewport=ft),E.toneMapping=ct}function ec(L,V,ee){let j=V.isScene===!0?V.overrideMaterial:null;for(let K=0,ze=L.length;K<ze;K++){let ke=L[K],{object:De,geometry:We,group:Je}=ke,ct=ke.material;ct.allowOverride===!0&&j!==null&&(ct=j),De.layers.test(ee.layers)&&Gf(De,V,ee,We,ct,Je)}}function Gf(L,V,ee,j,K,ze){D!==null&&K.isNodeMaterial&&D.setObject(L,K),L.onBeforeRender(E,V,ee,j,K,ze),L.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(E,V,ee,j,L,ze),K.transparent===!0&&K.side===St&&K.forceSinglePass===!1?(K.side=en,K.needsUpdate=!0,E.renderBufferDirect(ee,V,j,K,L,ze),K.side=Oi,K.needsUpdate=!0,E.renderBufferDirect(ee,V,j,K,L,ze),K.side=St):E.renderBufferDirect(ee,V,j,K,L,ze),L.onAfterRender(E,V,ee,j,K,ze)}function tc(L,V,ee){V.isScene!==!0&&(V=Ze);let j=J.get(L),K=S.state.lights,ze=S.state.shadowsArray,ke=K.state.version,De=$.getParameters(L,K.state,ze,V,ee,S.state.lightProbeGridArray),We=$.getProgramCacheKey(De),Je=j.programs;j.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?V.environment:null,j.fog=V.fog;let ct=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;j.envMap=Me.get(L.envMap||j.environment,ct),j.envMapRotation=j.environment!==null&&L.envMap===null?V.environmentRotation:L.envMapRotation,Je===void 0&&(L.addEventListener("dispose",Ti),Je=new Map,j.programs=Je);let ft=Je.get(We);if(ft!==void 0){if(j.currentProgram===ft&&j.lightsStateVersion===ke)return Xf(L,De),ft}else De.uniforms=$.getUniforms(L),D!==null&&L.isNodeMaterial&&D.build(L,ee,De),L.onBeforeCompile(De,E),ft=$.acquireProgram(De,We),Je.set(We,ft),j.uniforms=De.uniforms;let Xe=j.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Xe.clippingPlanes=Pe.uniform),Xf(L,De),j.needsLights=Qg(L),j.lightsStateVersion=ke,j.needsLights&&(Xe.ambientLightColor.value=K.state.ambient,Xe.lightProbe.value=K.state.probe,Xe.sunLights.value=K.state.sun,Xe.sunLightShadows.value=K.state.sunShadow,Xe.directionalLights.value=K.state.directional,Xe.directionalLightShadows.value=K.state.directionalShadow,Xe.spotLights.value=K.state.spot,Xe.spotLightShadows.value=K.state.spotShadow,Xe.rectAreaLights.value=K.state.rectArea,Xe.ltc_1.value=K.state.rectAreaLTC1,Xe.ltc_2.value=K.state.rectAreaLTC2,Xe.pointLights.value=K.state.point,Xe.pointLightShadows.value=K.state.pointShadow,Xe.hemisphereLights.value=K.state.hemi,Xe.sunShadowMatrix.value=K.state.sunShadowMatrix,Xe.sunShadowCascade.value=K.state.sunShadowCascade,Xe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Xe.spotLightMatrix.value=K.state.spotLightMatrix,Xe.spotLightMap.value=K.state.spotLightMap,Xe.pointShadowMatrix.value=K.state.pointShadowMatrix),j.lightProbeGrid=S.state.lightProbeGridArray.length>0,j.currentProgram=ft,j.uniformsList=null,ft}function Wf(L){if(L.uniformsList===null){let V=L.currentProgram.getUniforms();L.uniformsList=Ma.seqWithValue(V.seq,L.uniforms)}return L.uniformsList}function Xf(L,V){let ee=J.get(L);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function Zg(L,V){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;v.setFromMatrixPosition(V.matrixWorld);for(let ee=0,j=L.length;ee<j;ee++){let K=L[ee];if(K.texture!==null&&K.boundingBox.containsPoint(v))return K}return null}function Jg(L,V,ee,j,K){V.isScene!==!0&&(V=Ze),ae.resetTextureUnits();let ze=V.fog,ke=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?V.environment:null,De=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ot.workingColorSpace,We=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Je=Me.get(j.envMap||ke,We),ct=j.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ft=!!ee.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Xe=!!ee.morphAttributes.position,bt=!!ee.morphAttributes.normal,Jt=!!ee.morphAttributes.color,Ot=Mi;j.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ot=E.toneMapping);let Nt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,vn=Nt!==void 0?Nt.length:0,Oe=J.get(j),An=S.state.lights;if(ne===!0&&(pe===!0||L!==G)){let zt=L===G&&j.id===O;Pe.setState(j,L,zt)}let yt=!1;j.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==An.state.version||Oe.outputColorSpace!==De||K.isBatchedMesh&&Oe.batching===!1||!K.isBatchedMesh&&Oe.batching===!0||K.isBatchedMesh&&Oe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Oe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Oe.instancing===!1||!K.isInstancedMesh&&Oe.instancing===!0||K.isSkinnedMesh&&Oe.skinning===!1||!K.isSkinnedMesh&&Oe.skinning===!0||K.isInstancedMesh&&Oe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Oe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Oe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Oe.instancingMorph===!1&&K.morphTexture!==null||Oe.envMap!==Je||j.fog===!0&&Oe.fog!==ze||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Pe.numPlanes||Oe.numIntersection!==Pe.numIntersection)||Oe.vertexAlphas!==ct||Oe.vertexTangents!==ft||Oe.morphTargets!==Xe||Oe.morphNormals!==bt||Oe.morphColors!==Jt||Oe.toneMapping!==Ot||Oe.morphTargetsCount!==vn||!!Oe.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(yt=!0):(yt=!0,Oe.__version=j.version);let Qn=Oe.currentProgram;yt===!0&&(Qn=tc(j,V,K),D&&j.isNodeMaterial&&D.onUpdateProgram(j,Qn,Oe));let Ei=!1,ys=!1,Rr=!1,Rt=Qn.getUniforms(),Xt=Oe.uniforms;if(T.useProgram(Qn.program)&&(Ei=!0,ys=!0,Rr=!0),j.id!==O&&(O=j.id,ys=!0),Oe.needsLights){let zt=Zg(S.state.lightProbeGridArray,K);Oe.lightProbeGrid!==zt&&(Oe.lightProbeGrid=zt,ys=!0)}if(Ei||G!==L){T.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Rt.setValue(B,"projectionMatrix",L.projectionMatrix),Rt.setValue(B,"viewMatrix",L.matrixWorldInverse);let _s=Rt.map.cameraPosition;_s!==void 0&&_s.setValue(B,ve.setFromMatrixPosition(L.matrixWorld)),z.logarithmicDepthBuffer&&Rt.setValue(B,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Rt.setValue(B,"isOrthographic",L.isOrthographicCamera===!0),G!==L&&(G=L,ys=!0,Rr=!0)}if(Oe.needsLights&&(An.state.sunShadowMap.length>0&&Rt.setValue(B,"sunShadowMap",An.state.sunShadowMap,ae),An.state.directionalShadowMap.length>0&&Rt.setValue(B,"directionalShadowMap",An.state.directionalShadowMap,ae),An.state.spotShadowMap.length>0&&Rt.setValue(B,"spotShadowMap",An.state.spotShadowMap,ae),An.state.pointShadowMap.length>0&&Rt.setValue(B,"pointShadowMap",An.state.pointShadowMap,ae)),K.isSkinnedMesh){Rt.setOptional(B,K,"bindMatrix"),Rt.setOptional(B,K,"bindMatrixInverse");let zt=K.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Rt.setValue(B,"boneTexture",zt.boneTexture,ae))}K.isBatchedMesh&&(Rt.setOptional(B,K,"batchingTexture"),Rt.setValue(B,"batchingTexture",K._matricesTexture,ae),Rt.setOptional(B,K,"batchingIdTexture"),Rt.setValue(B,"batchingIdTexture",K._indirectTexture,ae),Rt.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&Rt.setValue(B,"batchingColorTexture",K._colorsTexture,ae));let vs=ee.morphAttributes;if((vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0)&&k.update(K,ee,Qn),(ys||Oe.receiveShadow!==K.receiveShadow)&&(Oe.receiveShadow=K.receiveShadow,Rt.setValue(B,"receiveShadow",K.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&V.environment!==null&&(Xt.envMapIntensity.value=V.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=T_()),ys){if(Rt.setValue(B,"toneMappingExposure",E.toneMappingExposure),Oe.needsLights&&$g(Xt,Rr),ze&&j.fog===!0&&ue.refreshFogUniforms(Xt,ze),ue.refreshMaterialUniforms(Xt,j,te,Q,S.state.transmissionRenderTarget[L.id]),Oe.needsLights&&Oe.lightProbeGrid){let zt=Oe.lightProbeGrid;Xt.probesSH.value=zt.texture,Xt.probesMin.value.copy(zt.boundingBox.min),Xt.probesMax.value.copy(zt.boundingBox.max),Xt.probesResolution.value.copy(zt.resolution)}Ma.upload(B,Wf(Oe),Xt,ae)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ma.upload(B,Wf(Oe),Xt,ae),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Rt.setValue(B,"center",K.center),Rt.setValue(B,"modelViewMatrix",K.modelViewMatrix),Rt.setValue(B,"normalMatrix",K.normalMatrix),Rt.setValue(B,"modelMatrix",K.matrixWorld),j.uniformsGroups!==void 0){let zt=j.uniformsGroups;for(let _s=0,Cr=zt.length;_s<Cr;_s++){let Yf=zt[_s];de.update(Yf,Qn),de.bind(Yf,Qn)}}return Qn}function $g(L,V){L.ambientLightColor.needsUpdate=V,L.lightProbe.needsUpdate=V,L.sunLights.needsUpdate=V,L.sunLightShadows.needsUpdate=V,L.directionalLights.needsUpdate=V,L.directionalLightShadows.needsUpdate=V,L.pointLights.needsUpdate=V,L.pointLightShadows.needsUpdate=V,L.spotLights.needsUpdate=V,L.spotLightShadows.needsUpdate=V,L.rectAreaLights.needsUpdate=V,L.hemisphereLights.needsUpdate=V}function Qg(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(L,V,ee){let j=J.get(L);j.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),J.get(L.texture).__webglTexture=V,J.get(L.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ee,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,V){let ee=J.get(L);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(L,V=0,ee=0){H=L,U=V,F=ee;let j=null,K=!1,ze=!1;if(L){let De=J.get(L);if(De.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(B.FRAMEBUFFER,De.__webglFramebuffer),W.copy(L.viewport),Y.copy(L.scissor),Z=L.scissorTest,T.viewport(W),T.scissor(Y),T.setScissorTest(Z),O=-1;return}else if(De.__webglFramebuffer===void 0)ae.setupRenderTarget(L);else if(De.__hasExternalTextures)ae.rebindTextures(L,J.get(L.texture).__webglTexture,J.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ct=L.depthTexture;if(De.__boundDepthTexture!==ct){if(ct!==null&&J.has(ct)&&(L.width!==ct.image.width||L.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(L)}}let We=L.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ze=!0);let Je=J.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Je[V])?j=Je[V][ee]:j=Je[V],K=!0):L.samples>0&&ae.useMultisampledRTT(L)===!1?j=J.get(L).__webglMultisampledFramebuffer:Array.isArray(Je)?j=Je[ee]:j=Je,W.copy(L.viewport),Y.copy(L.scissor),Z=L.scissorTest}else W.copy(se).multiplyScalar(te).floor(),Y.copy(be).multiplyScalar(te).floor(),Z=Ve;if(ee!==0&&(j=C),T.bindFramebuffer(B.FRAMEBUFFER,j)&&T.drawBuffers(L,j),T.viewport(W),T.scissor(Y),T.setScissorTest(Z),K){let De=J.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,De.__webglTexture,ee)}else if(ze){let De=V;for(let We=0;We<L.textures.length;We++){let Je=J.get(L.textures[We]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+We,Je.__webglTexture,ee,De)}}else if(L!==null&&ee!==0){let De=J.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,De.__webglTexture,ee)}O=-1};function qf(L){let V=J.get(L);return(V.__readFormat!==L.format||V.__readType!==L.type)&&(V.__readFormat=L.format,V.__readType=L.type,V.__formatReadable=z.textureFormatReadable(L.format),V.__typeReadable=z.textureTypeReadable(L.type)),V}this.readRenderTargetPixels=function(L,V,ee,j,K,ze,ke,De=0){if(!(L&&L.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=J.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&(We=We[ke]),We){T.bindFramebuffer(B.FRAMEBUFFER,We);try{let Je=L.textures[De],ct=Je.format,ft=Je.type;L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+De);let Xe=qf(Je);if(Xe.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=L.width-j&&ee>=0&&ee<=L.height-K&&B.readPixels(V,ee,j,K,Se.convert(ct),Se.convert(ft),ze)}finally{let Je=H!==null?J.get(H).__webglFramebuffer:null;T.bindFramebuffer(B.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(L,V,ee,j,K,ze,ke,De=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=J.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&(We=We[ke]),We)if(V>=0&&V<=L.width-j&&ee>=0&&ee<=L.height-K){T.bindFramebuffer(B.FRAMEBUFFER,We);let Je=L.textures[De],ct=Je.format,ft=Je.type;L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+De);let Xe=qf(Je);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,bt),B.bufferData(B.PIXEL_PACK_BUFFER,ze.byteLength,B.STREAM_READ),B.readPixels(V,ee,j,K,Se.convert(ct),Se.convert(ft),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Jt=H!==null?J.get(H).__webglFramebuffer:null;T.bindFramebuffer(B.FRAMEBUFFER,Jt);let Ot=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Tm(B,Ot,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,bt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ze),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(bt),B.deleteSync(Ot),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,V=null,ee=0){let j=Math.pow(2,-ee),K=Math.floor(L.image.width*j),ze=Math.floor(L.image.height*j),ke=V!==null?V.x:0,De=V!==null?V.y:0;ae.setTexture2D(L,0),B.copyTexSubImage2D(B.TEXTURE_2D,ee,0,0,ke,De,K,ze),T.unbindTexture()},this.copyTextureToTexture=function(L,V,ee=null,j=null,K=0,ze=0){let ke,De,We,Je,ct,ft,Xe,bt,Jt,Ot=L.isCompressedTexture?L.mipmaps[ze]:L.image;if(ee!==null)ke=ee.max.x-ee.min.x,De=ee.max.y-ee.min.y,We=ee.isBox3?ee.max.z-ee.min.z:1,Je=ee.min.x,ct=ee.min.y,ft=ee.isBox3?ee.min.z:0;else{let Xt=Math.pow(2,-K);ke=Math.floor(Ot.width*Xt),De=Math.floor(Ot.height*Xt),L.isDataArrayTexture?We=Ot.depth:L.isData3DTexture?We=Math.floor(Ot.depth*Xt):We=1,Je=0,ct=0,ft=0}j!==null?(Xe=j.x,bt=j.y,Jt=j.z):(Xe=0,bt=0,Jt=0);let Nt=Se.convert(V.format),vn=Se.convert(V.type),Oe;V.isData3DTexture?(ae.setTexture3D(V,0),Oe=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ae.setTexture2DArray(V,0),Oe=B.TEXTURE_2D_ARRAY):(ae.setTexture2D(V,0),Oe=B.TEXTURE_2D),T.activeTexture(B.TEXTURE0),T.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),T.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),T.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);let An=T.getParameter(B.UNPACK_ROW_LENGTH),yt=T.getParameter(B.UNPACK_IMAGE_HEIGHT),Qn=T.getParameter(B.UNPACK_SKIP_PIXELS),Ei=T.getParameter(B.UNPACK_SKIP_ROWS),ys=T.getParameter(B.UNPACK_SKIP_IMAGES);T.pixelStorei(B.UNPACK_ROW_LENGTH,Ot.width),T.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ot.height),T.pixelStorei(B.UNPACK_SKIP_PIXELS,Je),T.pixelStorei(B.UNPACK_SKIP_ROWS,ct),T.pixelStorei(B.UNPACK_SKIP_IMAGES,ft);let Rr=L.isDataArrayTexture||L.isData3DTexture,Rt=V.isDataArrayTexture||V.isData3DTexture;if(L.isDepthTexture){let Xt=J.get(L),vs=J.get(V),zt=J.get(Xt.__renderTarget),_s=J.get(vs.__renderTarget);T.bindFramebuffer(B.READ_FRAMEBUFFER,zt.__webglFramebuffer),T.bindFramebuffer(B.DRAW_FRAMEBUFFER,_s.__webglFramebuffer);for(let Cr=0;Cr<We;Cr++)Rr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,J.get(L).__webglTexture,K,ft+Cr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,J.get(V).__webglTexture,ze,Jt+Cr)),B.blitFramebuffer(Je,ct,ke,De,Xe,bt,ke,De,B.DEPTH_BUFFER_BIT,B.NEAREST);T.bindFramebuffer(B.READ_FRAMEBUFFER,null),T.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||L.isRenderTargetTexture||J.has(L)){let Xt=J.get(L),vs=J.get(V);T.bindFramebuffer(B.READ_FRAMEBUFFER,R),T.bindFramebuffer(B.DRAW_FRAMEBUFFER,N);for(let zt=0;zt<We;zt++)Rr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.__webglTexture,K,ft+zt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xt.__webglTexture,K),Rt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vs.__webglTexture,ze,Jt+zt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vs.__webglTexture,ze),K!==0?B.blitFramebuffer(Je,ct,ke,De,Xe,bt,ke,De,B.COLOR_BUFFER_BIT,B.NEAREST):Rt?B.copyTexSubImage3D(Oe,ze,Xe,bt,Jt+zt,Je,ct,ke,De):B.copyTexSubImage2D(Oe,ze,Xe,bt,Je,ct,ke,De);T.bindFramebuffer(B.READ_FRAMEBUFFER,null),T.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Rt?L.isDataTexture||L.isData3DTexture?B.texSubImage3D(Oe,ze,Xe,bt,Jt,ke,De,We,Nt,vn,Ot.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D(Oe,ze,Xe,bt,Jt,ke,De,We,Nt,Ot.data):B.texSubImage3D(Oe,ze,Xe,bt,Jt,ke,De,We,Nt,vn,Ot):L.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ze,Xe,bt,ke,De,Nt,vn,Ot.data):L.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ze,Xe,bt,Ot.width,Ot.height,Nt,Ot.data):B.texSubImage2D(B.TEXTURE_2D,ze,Xe,bt,ke,De,Nt,vn,Ot);T.pixelStorei(B.UNPACK_ROW_LENGTH,An),T.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt),T.pixelStorei(B.UNPACK_SKIP_PIXELS,Qn),T.pixelStorei(B.UNPACK_SKIP_ROWS,Ei),T.pixelStorei(B.UNPACK_SKIP_IMAGES,ys),ze===0&&V.generateMipmaps&&B.generateMipmap(Oe),T.unbindTexture()},this.initRenderTarget=function(L){J.get(L).__webglFramebuffer===void 0&&ae.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ae.setTextureCube(L,0):L.isData3DTexture?ae.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ae.setTexture2DArray(L,0):ae.setTexture2D(L,0),T.unbindTexture()},this.resetState=function(){U=0,F=0,H=null,T.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}});var S0={};t1(S0,{clone:()=>Ud,retarget:()=>_0,retargetClip:()=>L_});function zd(i,e){return e.getBoneName!==void 0?e.getBoneName(i):e.names[i.name]}function _0(i,e,t={}){let n=new Et,s=new I,r=new He,a=new He;t.preserveBoneMatrix=t.preserveBoneMatrix!==void 0?t.preserveBoneMatrix:!0,t.preserveBonePositions=t.preserveBonePositions!==void 0?t.preserveBonePositions:!0,t.useTargetMatrix=t.useTargetMatrix!==void 0?t.useTargetMatrix:!1,t.hip=t.hip!==void 0?t.hip:"hip",t.hipInfluence=t.hipInfluence!==void 0?t.hipInfluence:new I(1,1,1),t.scale=t.scale!==void 0?t.scale:1,t.names=t.names||{};let o=e.isObject3D?e.skeleton.bones:_u(e),c=i.isObject3D?i.skeleton.bones:_u(i),l,u,h,d;if(i.isObject3D?i.skeleton.pose():(t.useTargetMatrix=!0,t.preserveBoneMatrix=!1),t.preserveBonePositions){d=[];for(let f=0;f<c.length;f++)d.push(c[f].position.clone())}if(t.preserveBoneMatrix){i.updateMatrixWorld(),i.matrixWorld.identity();for(let f=0;f<i.children.length;++f)i.children[f].updateMatrixWorld(!0)}for(let f=0;f<c.length;++f)l=c[f],u=zd(l,t),h=b0(u,o),a.copy(l.matrixWorld),h&&(h.updateMatrixWorld(),t.useTargetMatrix?r.copy(h.matrixWorld):(r.copy(i.matrixWorld).invert(),r.multiply(h.matrixWorld)),s.setFromMatrixScale(r),r.scale(s.set(1/s.x,1/s.y,1/s.z)),a.makeRotationFromQuaternion(n.setFromRotationMatrix(r)),i.isObject3D&&t.localOffsets&&t.localOffsets[l.name]&&a.multiply(t.localOffsets[l.name]),a.copyPosition(r)),u===t.hip&&(a.elements[12]*=t.scale*t.hipInfluence.x,a.elements[13]*=t.scale*t.hipInfluence.y,a.elements[14]*=t.scale*t.hipInfluence.z,t.hipPosition!==void 0&&(a.elements[12]+=t.hipPosition.x*t.scale,a.elements[13]+=t.hipPosition.y*t.scale,a.elements[14]+=t.hipPosition.z*t.scale)),l.parent?(l.matrix.copy(l.parent.matrixWorld).invert(),l.matrix.multiply(a)):l.matrix.copy(a),l.matrix.decompose(l.position,l.quaternion,l.scale),l.updateMatrixWorld();if(t.preserveBonePositions)for(let f=0;f<c.length;++f)l=c[f],u=zd(l,t)||l.name,u!==t.hip&&l.position.copy(d[f]);t.preserveBoneMatrix&&i.updateMatrixWorld(!0)}function L_(i,e,t,n={}){n.useFirstFramePosition=n.useFirstFramePosition!==void 0?n.useFirstFramePosition:!1,n.fps=n.fps!==void 0?n.fps:Math.max(...t.tracks.map(p=>p.times.length))/t.duration,n.names=n.names||[],e.isObject3D||(e=D_(e));let s=Math.round(t.duration*(n.fps/1e3)*1e3),r=t.duration/(s-1),a=[],o=new Fi(e),c=_u(i.skeleton),l=[],u,h,d,f,x;o.clipAction(t).play();let y=0,m=s;n.trim!==void 0?(y=Math.round(n.trim[0]*n.fps),m=Math.min(Math.round(n.trim[1]*n.fps),s)-y,o.update(n.trim[0])):o.update(0),e.updateMatrixWorld();for(let p=0;p<m;++p){let b=p*r;_0(i,e,n);for(let M=0;M<c.length;++M)h=c[M],x=zd(h,n)||h.name,d=b0(x,e.skeleton),d&&(f=l[M]=l[M]||{bone:h},n.hip===x&&(f.pos||(f.pos={times:new Float32Array(m),values:new Float32Array(m*3)}),n.useFirstFramePosition&&(p===0&&(u=h.position.clone()),h.position.sub(u)),f.pos.times[p]=b,h.position.toArray(f.pos.values,p*3)),f.quat||(f.quat={times:new Float32Array(m),values:new Float32Array(m*4)}),f.quat.times[p]=b,h.quaternion.toArray(f.quat.values,p*4));p===m-2?o.update(r-1e-7):o.update(r),e.updateMatrixWorld()}for(let p=0;p<l.length;++p)f=l[p],f&&(f.pos&&a.push(new zi(".bones["+f.bone.name+"].position",f.pos.times,f.pos.values)),a.push(new bi(".bones["+f.bone.name+"].quaternion",f.quat.times,f.quat.values)));return o.uncacheAction(t),new ls(t.name,-1,a)}function Ud(i){let e=new Map,t=new Map,n=i.clone();return M0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function b0(i,e){for(let t=0,n=_u(e);t<n.length;t++)if(i===n[t].name)return n[t]}function _u(i){return Array.isArray(i)?i:i.bones}function D_(i){let e=new bo(i.bones[0]);return e.skeleton=i,e}function M0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)M0(i.children[n],e.children[n],t)}var Fd=Yu(()=>{"use strict";Ht()});var n1={approach:[["This island is fictional. Could all these animals have lived together?","The park mixes places and times. Compare fossil locations and rock ages to test that idea."],["What could survive after an animal walks across a muddy shore?","A buried footprint can become a trace fossil. It records an action. A bone records part of a body."]],canopy:[["Look at the long necks. Which leaves might be within reach?","Long front legs raised the shoulders of Brachiosaurus. Open Science to explore its reach in the Field Lab."]],plains:[["Choose one animal. Which feature could a fossil bone help you check?","Compare the shape of a leg or skull. The colors in this park are artistic choices."]],ridge:[["How could you tell whether two animals moved in the same direction?","Compare the directions of their trackways. Parallel tracks alone cannot prove they traveled together."]],bluff:[["What can a rock layer tell us about a fossil found inside it?","The layer helps estimate when the animal lived. A single find cannot tell us how long its entire group survived."]],river:[["Would a skeleton found in river sediment prove the animal could swim?","Water can carry bones. Scientists also look at limb shape and the surrounding rock."]],lagoon:[["Look for flippers. Were all these swimmers dinosaurs?","Plesiosaurs and mosasaurs belonged to other groups of marine reptiles. Living at the same time does not make animals close relatives."]],volcano:[["Can you spot as many animals from up here? What changed?","Distance and trees can hide animals. A low count might tell you more about your view than the size of a population."]],gate:[["Think back to one animal. What did you see, and what did you infer?","A long neck is a feature. Using it to reach high leaves is an inference about behavior."],["Where could you check a fossil find from this tour?","Open Science and select a nearby animal. Look for a real collection name and location beside the park zone."],["What evidence would help you test one claim from the flight?","At the gate, share a claim, the evidence behind it and one thing you still want to find out."]]};function jf(i,e,t,n){let s=i[e],r=n1[s.id??"approach"];if(!r)return null;let a=(i[e+1]?.start??n)-s.start,o=Math.min(2*r.length-1,Math.floor((t-s.start)/a*2*r.length));return{title:s.name,action:o%2?"Compare":"Observe",text:r[Math.floor(o/2)][o%2]}}Ht();Ht();Ht();var u0=0,jt=1240,nn=160,Re={x:-20,z:123,rx:99,rz:70,y:13},E_=[[131,-204],[163,-147],[143,-99],[174,-45],[152,11],[174,56],[136,108],[185,171],[214,231],[264,274]],mu=new Qt(E_.map(([i,e])=>new I(i,0,e))),Rd=mu.getPoints(52).map(({x:i,z:e})=>[i,e]),A_=Rd.slice(1).map(([i,e],t)=>{let[n,s]=Rd[t],r=i-n,a=e-s;return{x:n,z:s,dx:r,dz:a,inverseLength:1/(r*r+a*a)}}),R_=Rd.reduce(([i,e,t,n],[s,r])=>[Math.min(i,s),Math.max(e,s),Math.min(t,r),Math.max(n,r)],[1/0,-1/0,1/0,-1/0]),wa=i=>7.3+(270-i)*.025,C_=i=>i-Math.floor(i),re=(i,e)=>C_(Math.sin(i*117.7+e*317.1)*43758.5453),zs=Ae.lerp,un=Ae.clamp,mt=Ae.smoothstep;function Ut(i,e){let t=Math.floor(i),n=Math.floor(e),s=mt(i-t,0,1),r=mt(e-n,0,1);return zs(zs(re(t,n),re(t+1,n),s),zs(re(t,n+1),re(t+1,n+1),s),r)}function Wt(i,e,t,n,s,r){return Math.hypot((i-t)/s,(e-n)/r)}function oi(i,e,t=1/0){let[n,s,r,a]=R_;if(i<n-t||i>s+t||e<r-t||e>a+t)return t;let o=t*t;for(let{x:c,z:l,dx:u,dz:h,inverseLength:d}of A_){let f=i-c,x=e-l,y=un((f*u+x*h)*d,0,1),m=f-y*u,p=x-y*h;o=Math.min(o,m*m+p*p)}return Math.sqrt(o)}function hn(i,e){let t=1-Math.min(Wt(i,e,-73,-151,365,304),Wt(i,e,87,22,303,280),Wt(i,e,-16,199,228,291),Wt(i,e,-81,363,128,145))+.071*(Ut(i*.017,e*.019)-.46)+.036*(Ut(i*.05,e*.05)-.5);if(t<0)return-4+t*52;let n=mt(t,0,.12),s=37*Math.exp(-(Wt(i,e,-216,-61,114,141)**2)),r=46*Math.exp(-(Wt(i,e,260,-63,83,184)**2)),a=Math.hypot((i+63)*.97,e+286),o=221*Math.exp(-((a/108)**1.07))-31*Math.exp(-((a/15)**2)),c=Math.atan2(e+286,i+63),l=Math.sin(c*9+a*.028)*Math.sin(c*15-a*.011),u=1+.54*(Ut(i*.033,e*.033)-.5)+.16*l*mt(a,15,75),h=n*(18+s+r+o*u+17*(Ut(i*.028,e*.028)-.45))-3;if(a<163){let y=mt(h,66,119)*(1-mt(a,94,163)),m=c+.13*Math.sin(a*.045)+.08*Math.sin(c*5),p=Math.pow(.5+.5*Math.sin(m*12+.24*Math.sin(a*.13)),6),b=1-Math.abs(Ut(i*.18+e*.058,e*.175-i*.047)*2-1),M=Ut(i*.26-26,e*.25+31),v=Math.pow(Math.max(0,Math.cos(c+1.42)),11)*(1-mt(a,16,61));h+=y*((b-.5)*7.8+(M-.5)*3.2-p*11.6-v*17)}let d=Math.exp(-(Wt(i,e,-242,-32,88,53)**4));h=zs(h,23+3*Ut(i*.023,e*.023),d*.87);let f=Wt(i,e,Re.x,Re.z,Re.rx,Re.rz)+.13*(Ut(i*.032,e*.032)-.5);f<1.23&&(h=zs(Re.y-7+f**2*3,h,mt(f,.87,1.23)));let x=oi(i,e,27);if(x<27){let y=6.7+1.8*Ut(e*.034,6.1),m=wa(e)+(x-y)*.36;h=zs(Math.min(h,m),h,mt(x,10,27))}return h}var h0={pier:{name:"Southwest Landing",x:-250,z:213,reelTime:11},station:{name:"Lagoon Station",x:-64,z:54,reelTime:74},bridge:{name:"River Crossing",x:156,z:82,reelTime:63}},Cd=[[-230,210],[-204,220],[-144,220],[-138,172],[-138,114],[-115,67],[-92,54],[-68,48],[-42,31],[-6,25],[39,43],[70,58],[107,83]],xr=[[107,83],[196,78]],Us={x:200,z:-240},gu=[[193.125,-240],[186.72,-240],[178.91,-235.31],[175,-225.16],[175,-215.78]],Pd=[xr[1],[214,45],[220,-10],[221,-61],[224,-108],[222,-150],[207,-177],[193,-190],[182,-204],gu.at(-1)],xu=[[207,-177],[187,-181],[175,-192],[166,-207],[154,-221]],Id=i=>new Qt(i.map(([e,t])=>new I(e,0,t))),pu=new Map,Uo=12;for(let i of[Cd,Pd,xu,gu]){let e=Id(i);for(let t of e.getSpacedPoints(Math.ceil(e.getLength()/2))){let n=Math.floor(t.x/Uo)+256*Math.floor(t.z/Uo);pu.has(n)||pu.set(n,[]),pu.get(n).push(t)}}function yr(i,e,t){let n=Math.floor(i/Uo),s=Math.floor(e/Uo),r=Math.ceil(t/Uo);for(let a=s-r;a<=s+r;a++)for(let o=n-r;o<=n+r;o++)if(pu.get(o+256*a)?.some(l=>(i-l.x)**2+(e-l.z)**2<t**2))return!0;return!1}var f0={quadruped:{duty:.65,stride:.047,lift:.032,legs:[["hind_right","upper","lower",0],["fore_right","upper","lower",.6],["hind_left","upper","lower",.5],["fore_left","upper","lower",.1]]},biped:{duty:.64,stride:.072,lift:.052,legs:[["right","thigh","shin",0],["left","thigh","shin",.5]]}};function wt(i,e,t=hn){let n=jt/nn,s=Math.floor((i+jt/2)/n)*n-jt/2,r=Math.floor((e+jt/2)/n)*n-jt/2,a=(i-s)/n,o=(e-r)/n,c=s+n,l=r+n,u=t(s,l),h=t(c,r);return a+o<=1?t(s,r)*(1-a-o)+u*o+h*a:t(c,l)*(a+o-1)+u*(1-a)+h*(1-o)}var Tn=i=>i.getWorldPosition(new I),yu=i=>i.getWorldQuaternion(new Et);function p0(i,e){i.quaternion.copy(yu(i.parent).invert().multiply(e)),i.updateWorldMatrix(!1,!0)}function d0(i,e,t){let n=new Et().setFromUnitVectors(e.normalize(),t.normalize());p0(i,n.multiply(yu(i)))}function Ld(i,e){return Tn(i.foot).add(e.clone().sub(i.foot.localToWorld(i.sole.clone())))}function m0(i,e){let{upper:t,lower:n,foot:s,upperLength:r,lowerLength:a}=i,o=yu(s),c=Tn(t),l=Tn(n),h=Ld(i,e).clone().sub(c),d=un(h.length(),Math.abs(r-a)+.001,r+a-.002);h.normalize();let f=l.clone().sub(c);f.addScaledVector(h,-f.dot(h)),f.lengthSq()<1e-9&&(f.set(0,0,1).applyQuaternion(yu(t)),f.addScaledVector(h,-f.dot(h))),f.normalize();let x=(r**2-a**2+d**2)/(2*d),y=c.clone().addScaledVector(h,x).addScaledVector(f,Math.sqrt(Math.max(0,r**2-x**2))),m=c.clone().addScaledVector(h,d);d0(t,l.sub(c),y.clone().sub(c));let p=Tn(n);d0(n,Tn(s).sub(p),m.sub(p)),p0(s,o)}function g0(i,{mode:e,scale:t,x:n,z:s,yaw:r,offset:a,speed:o,mixer:c,duration:l,soleY:u}){let h=f0[e],d=l/o,f=h.stride*t,x=2*f/(h.duty*d),y=new I(Math.sin(r),0,Math.cos(r)),m=new I(n,0,s);i.updateMatrixWorld(!0);let p=h.legs.map(([v,w,S,A])=>{let g=i.getObjectByName(v+"_"+w),_=i.getObjectByName(v+"_"+S),E=i.getObjectByName(v+"_foot"),P=i.getObjectByName(v+"_toes"),D=Tn(g),C=Tn(_),R=Tn(E),N=P?Tn(P).lerp(R,.15):R.clone().addScaledVector(y,.028*t),U=N.clone().sub(m);return U.y=0,N.y=u,{upper:g,lower:_,foot:E,phase:A,resting:U,upperLength:D.distanceTo(C),lowerLength:C.distanceTo(R),sole:E.worldToLocal(N)}});function b(v,w){let S=(w-v.phase)*d-a/o;return m.clone().add(v.resting).addScaledVector(y,x*(S-9)+f)}function M(v){c.setTime(v*o+a),i.position.copy(m).addScaledVector(y,x*(v-9));let w=p.map(_=>{let E=(v*o+a)/l+_.phase,P=Math.floor(E),D=E-P,C=b(_,P),R=un((D-h.duty)/(1-h.duty),0,1);return R&&C.lerp(b(_,P+1),R*R*(3-2*R)),C.y=wt(C.x,C.z)+h.lift*t*Math.sin(Math.PI*R)**2,{leg:_,target:C,planted:R===0}}),S=w.filter(_=>_.planted),A=S.reduce((_,{target:E})=>_+E.y,0)/Math.max(S.length,1);i.position.y=zs(wt(i.position.x,i.position.z),A,.55)-u,i.position.y-=.026*t,i.updateMatrixWorld(!0);let g=0;for(let{leg:_,target:E}of S){let P=Tn(_.upper).sub(Ld(_,E)),D=_.upperLength+_.lowerLength-.01,C=Math.sqrt(Math.max(0,D**2-P.x**2-P.z**2));g=Math.max(g,P.y-C)}i.position.y-=Math.min(g,.105*t),i.updateMatrixWorld(!0);for(let{leg:_,target:E}of w)m0(_,E);return w}return M}function x0(i,e,{mixer:t,clip:n,size:s,pace:r,phase:a,steer:o,sampleGround:c}){let l=i.getObjectByName("fore_left_upper")?"quadruped":"biped",u=f0[l];if(!n||!/^walk$/i.test(n.name))return null;i.updateWorldMatrix(!0,!0);let h=i.position.y,d=[],f=new Map;for(let[v,w,S,A]of u.legs){let g=i.getObjectByName(v+"_"+w),_=i.getObjectByName(v+"_"+S),E=i.getObjectByName(v+"_foot"),P=i.getObjectByName(v+"_toes");if(!g||!_||!E)return null;let D=Tn(E),C=P?Tn(P).lerp(D,.23):D.clone().add(new I(0,0,s*.024));C.y=0;let R=e.worldToLocal(C.clone()),N=E.worldToLocal(C),U=Tn(g).distanceTo(Tn(_)),F=Tn(_).distanceTo(D);if(Math.min(U,F)<.015)return null;for(let H of[g,_,E])f.set(H,H.quaternion.clone());d.push({upper:g,lower:_,foot:E,offset:A,resting:R,sole:N,upperLength:U,lowerLength:F,target:new I,planted:!1})}let x=n.duration/r;if(!Number.isFinite(x)||x<=0)return null;let y=a/r,m=new I,p=new I;function b(v,w,S){let A=(w-v.offset+u.duty*.5)*x-y,g=o(A,S),{x:_,z:E}=v.resting,P=S.x+_*Math.cos(g)+E*Math.sin(g),D=S.z-_*Math.sin(g)+E*Math.cos(g);return S.set(P,c(P,D)+.032,D)}function M(v){for(let[_,E]of f)_.quaternion.copy(E);t.setTime(v*r+a),i.position.y=h;let w=o(v,m);e.position.copy(m),e.position.y=c(m.x,m.z),e.rotation.y=w;let S=0,A=0;for(let _ of d){let E=(v+y)/x+_.offset,P=Math.floor(E),D=un((E-P-u.duty)/(1-u.duty),0,1);b(_,P,_.target),_.planted=D===0,_.planted?(A++,S+=_.target.y):(b(_,P+1,p),_.target.lerp(p,D*D*(3-2*D)),_.target.y=c(_.target.x,_.target.z)+.032+u.lift*s*.65*Math.sin(Math.PI*D)**2)}A&&(i.position.y+=un((S/A-e.position.y)*.52,-s*.053,s*.03)),i.position.y-=.018*s,e.updateMatrixWorld(!0);let g=0;for(let _ of d){if(!_.planted)continue;let E=Tn(_.upper).sub(Ld(_,_.target)),P=_.upperLength+_.lowerLength-.012,D=Math.sqrt(Math.max(0,P**2-E.x**2-E.z**2));g=Math.max(g,E.y-D)}g>0&&(i.position.y-=Math.min(g,s*.085),e.updateMatrixWorld(!0));for(let _ of d)m0(_,_.target);return d}return M}var us={x:-658,z:-4,length:22,height:12};function Dd(i){let{x:e,z:t}=us,n=wt(e/i,t/i);return{watch:!0,position:new I(e+21,n+1.9,t+3),eye:new I(e+21,n+1.9,t+3),target:new I(e,n+5.9,t+2),heading:Math.PI,bank:0,gear:0,gateOpen:!1}}function y0(i){let{x:e,z:t}=us,n=new Ke;n.position.set(e,wt(e/i,t/i),t);let s=new On({color:6572081}),r=new I(0,1,0);function a(u,h,d){let f=h.clone().sub(u),x=new Ue(new Gt(d*.55,d,f.length(),8),s);x.position.lerpVectors(u,h,.5),x.quaternion.setFromUnitVectors(r,f.normalize()),n.add(x)}let o=new I(-.35,8,16.6);a(new I(-.7,-3,16.9),o,.74);let c=new Is(1,0),l=[4288041,6918962,8628024,3498797,5668131].map(u=>new On({color:u}));for(let u=0;u<11;u++){let h=u===0?new I(-.15,10.85,13.9):new I(Math.cos(u*2.4)*2,12.4+2*re(u,52),16.3+Math.sin(u*2.4)*2.7);a(o,h,u===0?.21:.29);for(let d=0;d<17;d++){let f=u*17+d,x=new Ue(c,l[f%l.length]);x.position.copy(h).add(new I(re(f,33)-.5,re(f,36)-.4,re(f,88)-.5).multiplyScalar(u?2:1.2)),x.rotation.set(.2*re(f,18),f*2.4,re(f,37)-.5),x.scale.set(.76,.29,1.1).multiplyScalar(u?1.25:.63),n.add(x)}}return P_(n,i),n}function P_(i,e){let t=new et,n=[];for(let o=0;o<10;o++){let c=f=>[0,1.65*f-1.32*f*f,1.5*f],l=o/10,u=c(l),h=c(l+.1),d=.23*Math.sin(Math.PI*(l+.07));for(let f of[-1,1])n.push(...u,...h,f*d,u[1]-.05,u[2]+.28)}t.setAttribute("position",new Fe(n,3)),t.computeVertexNormals();let r=[2314020,4484389,6324009,3104563].map(o=>new On({color:o,side:St})).map(o=>new Lt(t,o,152));for(let o of r)o.count=0;let a=new ut;for(let o=0;o<55;o++){let c=re(o,219)*29-16,l=(o%2?1:-1)*(8+re(o,143)*12),u=wt((us.x+c)/e,(us.z+l)/e)-i.position.y;for(let h=0;h<11;h++){let d=r[(o+h)%4];a.position.set(c,u-.05,l),a.rotation.set(-.12-h*.05,o+h*2.4,0,"YXZ"),a.scale.setScalar(.58+re(o,63)*.87),a.updateMatrix(),d.setMatrixAt(d.count++,a.matrix)}}i.add(...r)}Ht();Ht();var Vi=Ae.smoothstep;function vu(i){let e=Vi(i,.26,.39)*(1-Vi(i,.405,.46)),t=Vi(i,.48,.56)*(1-Vi(i,.91,.99));return .19*e+.11*t*(.5+.5*Math.cos(2*Math.PI*(i-.55)*8))}var I_=new Qt([[11.4,10.8],[11.3,11.32],[11.1,12.1],[10.75,12.95],[10.3,13.6],[10,13.92],[10,13.89],[10.3,13.52],[10.75,12.86],[11,12],[11.3,11.27],[11.4,10.81]].map(([i,e])=>new I(.11,i,e)),!0);function v0(){let i=new Ke,e=[5143074,7576872,9812289,9741602,6458405].map(f=>new On({color:f,side:St})),t=new et;t.setAttribute("position",new Fe([0,0,0,.06,.03,.23,.02,.1,.35,.06,.03,.23,0,-.08,.65,.02,.1,.35,0,0,0,.02,.1,.35,-.12,0,.28,-.12,0,.28,.02,.1,.35,0,-.08,.65],3)),t.computeVertexNormals();function n(f){let x=new Ke;for(let y=0;y<f;y++){let m=new Ue(t,e[y%e.length]);m.rotation.set(re(y,4)-.16,y*2.4,re(y,14)-.45),m.scale.setScalar(.6+re(y,75)*.72),x.add(m)}return i.add(x),x}let s=new On({color:7361067}),r=new Ue(new Gt(.035,.083,1,6),s);i.add(r);let a=new I(-.1,11.05,15.15),o=new I(0,1,0),c=new I,l=new I,u=n(16),h=n(7),d=[n(1),n(1),n(1)];return i.userData.pose=f=>{I_.getPoint(f,l);let x=Vi(f,.42,.57)*(1-Vi(f,.57,.625)),y=f<.6?0:Math.sin((f-.6)*62)*Math.exp(-23*(f-.6));c.set(-.18,10.22-.23*x+.29*y,14.12-.92*x+.24*y),u.position.copy(c),u.rotation.x=.38*x-.36*y,r.position.lerpVectors(a,c,.5),r.scale.y=a.distanceTo(c),r.quaternion.setFromUnitVectors(o,c.clone().sub(a).normalize()),h.position.copy(l),h.position.y-=.03+vu(f)*.5,h.rotation.set(.65+vu(f)*3,1.5,-.6),h.scale.setScalar(Vi(f,.4,.46)*(1-Vi(f,.58,.94))),d.forEach((m,p)=>{let b=Ae.clamp((f-.56-p*.022)*3,0,1);m.position.set(.3+Math.sin(b*8+p),10.1-b*b*10.6,13.5-1.5*b+Math.sin(b*9+p)*.5),m.rotation.set(b*12,p+b*6,b*10),m.scale.setScalar(.65*Vi(b,0,.09)*(1-Vi(b,.89,1)))})},i}function Fo(i,e,t,n){if(!i.isMeshStandardMaterial)return;let s=i.onBeforeCompile.bind(i),r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"-lagoon-light-extinction",i.onBeforeCompile=a=>{s(a),a.uniforms.lagoonClock=e,a.vertexShader=`varying vec3 lagoonPoint;
`+a.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 lagoonVertex=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          lagoonVertex=instanceMatrix*lagoonVertex;
        #endif
        lagoonPoint=(modelMatrix*lagoonVertex).xyz;`),a.fragmentShader=`varying vec3 lagoonPoint;
      uniform float lagoonClock;
      vec2 causticSeed(vec2 p) {
        return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);
      }
    `+a.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      vec2 lakeUv=(lagoonPoint.xz-vec2(${(n.x*t).toFixed(3)},${(n.z*t).toFixed(3)}))
        /vec2(${(n.rx*t).toFixed(3)},${(n.rz*t).toFixed(3)});
      float waterDepth=${n.y.toFixed(3)}-lagoonPoint.y;
      float wet=(1.-smoothstep(.81,1.08,dot(lakeUv,lakeUv)))*smoothstep(0.,.36,waterDepth);
      if(wet>.001){
      vec2 beamPoint=lagoonPoint.xz+vec2(-.68,.54)*waterDepth;
      float warp=sin(beamPoint.x*.38+beamPoint.y*.29+lagoonClock*.54);
      vec2 cells=beamPoint*.74+vec2(warp,sin(beamPoint.y*.64-lagoonClock*.55))*.67;
      vec2 id=floor(cells), uv=fract(cells);
      float nearest=10.,second=10.;
      for(int y=-1;y<=1;y++){
        for(int x=-1;x<=1;x++){
          vec2 neighbor=vec2(float(x),float(y));
          vec2 seed=causticSeed(id+neighbor);
          vec2 wobble=.5+.37*sin(seed*6.283+vec2(lagoonClock*.86,-lagoonClock*.66));
          vec2 delta=neighbor+wobble-uv;
          float distance=dot(delta,delta);
          if(distance<nearest){second=nearest;nearest=distance;}
          else second=min(distance,second);
        }
      }
      float band=second-nearest;
      float modulation=.39+.61*sin(beamPoint.x*.61+beamPoint.y*.31+warp*1.83+lagoonClock*.41)*.5+.30;
      float spread=smoothstep(1.,7.,waterDepth);
      float caustic=(1.-smoothstep(.018,.165+.12*spread,band))*modulation;
      vec3 worldNormal=inverseTransformDirection(normal,viewMatrix);
      float incidence=max(0.,dot(worldNormal,normalize(vec3(-.48,1.,.38))));
      vec3 causticTransmission=exp(-waterDepth*vec3(.30,.13,.16));
      totalEmissiveRadiance+=vec3(.18,.31,.23)*mix(vec3(1.),sqrt(max(diffuseColor.rgb,vec3(0.))),.57)*caustic*
        wet*incidence*causticTransmission;
      }
    `).replace("#include <aomap_fragment>",`#include <aomap_fragment>
      if(wet>.001){
        // These paths run from the water surface to the object. Camera-to-object
        // scattering remains in the scene fog so above-water objects stay dry.
        vec3 extinction=vec3(.23,.085,.115);
        vec3 directWater=mix(vec3(1.),exp(-waterDepth*extinction*1.23),wet);
        vec3 diffuseWater=mix(vec3(1.),exp(-waterDepth*extinction*.85),wet);
        reflectedLight.directDiffuse*=directWater;
        reflectedLight.directSpecular*=directWater;
        reflectedLight.indirectDiffuse*=diffuseWater;
        reflectedLight.indirectSpecular*=diffuseWater;
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.024,.071,.056)*
          wet*(1.-exp(-waterDepth*.45));
      }
    `)}}Ht();Ht();Ht();Ht();function Nd(i,e){if(e===nd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===va||e===Io){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===va)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}Fd();var hs=class extends qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Wd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new bu(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new bu(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new sf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Yn.extractUrlBase(e);a=Yn.resolveURL(l,this.path)}else a=Yn.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ui(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===R0){try{a[dt.KHR_BINARY_GLTF]=new rf(e)}catch(h){s&&s(h);return}r=JSON.parse(a[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new df(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:a[h]=new Vd;break;case dt.KHR_DRACO_MESH_COMPRESSION:a[h]=new af(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:a[h]=new of;break;case dt.KHR_MESH_QUANTIZATION:a[h]=new cf;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function N_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Kt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hd=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new _e(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],sn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new lr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new cr(u),l.distance=h;break;case"spot":l=new yo(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Vd=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,n){let s=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],sn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Wd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(r,r)}return Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},qd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],sn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Pt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Kd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(r[0],r[1],r[2],sn),Promise.all(s)}},Zd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Jd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(r[0],r[1],r[2],sn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Pt)),Promise.all(s)}},$d=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Qd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?on:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},ef=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},tf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},nf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},bu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},sf=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ci.TRIANGLES&&l.mode!==ci.TRIANGLE_STRIP&&l.mode!==ci.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let x of h){let y=new He,m=new I,p=new Et,b=new I(1,1,1),M=new Lt(x.geometry,x.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,w),c.SCALE&&b.fromBufferAttribute(c.SCALE,w),M.setMatrixAt(w,y.compose(m,p,b));let v=null;for(let w in c)if(w==="_COLOR_0"){let S=c[w];M.instanceColor=new ns(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(v===null){let A=M.geometry;v=new et,v.name=A.name;for(let g in A.attributes)v.setAttribute(g,A.attributes[g]);for(let g in A.morphAttributes)v.morphAttributes[g]=A.morphAttributes[g];A.index!==null&&v.setIndex(A.index),v.morphTargetsRelative=A.morphTargetsRelative;for(let g of A.groups)v.addGroup(g.start,g.count,g.materialIndex);A.boundingBox!==null&&(v.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(v.boundingSphere=A.boundingSphere.clone()),v.drawRange.start=A.drawRange.start,v.drawRange.count=A.drawRange.count,v.userData=Object.assign({},A.userData),M.geometry=v}let S=c[w];v.setAttribute(w,new ns(S.array,S.itemSize,S.normalized))}ut.prototype.copy.call(M,x),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},R0="glTF",Oo=12,w0={JSON:1313821514,BIN:5130562},rf=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==R0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Oo,r=new DataView(e,Oo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===w0.JSON){let l=new Uint8Array(e,Oo+a,o);this.content=n.decode(l)}else if(c===w0.BIN){let l=Oo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},af=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=uf[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=uf[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Ta[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let x in f.attributes){let y=f.attributes[x],m=c[x];m!==void 0&&(y.normalized=m)}h(f)},o,l,sn,d)})})}},of=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},cf=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Mu=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,x=e*l,y=x-l,m=-2*f+3*d,p=f-d,b=1-m,M=p-d+h;for(let v=0;v!==o;v++){let w=a[y+v+o],S=a[y+v+c]*u,A=a[x+v+o],g=a[x+v]*u;r[v]=b*w+M*S+m*A+p*g}return r}},z_=new Et,lf=class extends Mu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return z_.fromArray(r).normalize().toArray(r),r}},ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ta={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},T0={9728:kt,9729:vt,9984:_l,9985:ma,9986:pr,9987:ri},E0={33071:zn,33648:Jr,10497:vi},Od={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},U_={CUBICSPLINE:void 0,LINEAR:Qs,STEP:$s},Bd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function F_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Oi})),i.DefaultMaterial}function vr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function O_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function B_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function k_(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kd(t.attributes):e=i.indices+":"+kd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+kd(i.targets[n]);return e}function kd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function hf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function H_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var V_=new He,df=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new N_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new rr(this.options.manager):this.textureLoader=new vo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ui(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return vr(r,o,s),Gi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Yn.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Od[s.type],o=Ta[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new It(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Od[s.type],l=Ta[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,y,m;if(f&&f!==h){let p=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(b);M||(y=new l(o,p*f,s.count*f/u),M=new ts(y,f/u),t.cache.add(b,M)),m=new Ii(M,c,d%f/u,x)}else o===null?y=new l(s.count*c):y=new l(o,d,s.count*c),m=new It(y,c,x);if(s.sparse!==void 0){let p=Od.SCALAR,b=Ta[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,w=new b(a[1],M,s.sparse.count*p),S=new l(a[2],v,s.sparse.count*c);o!==null&&(m=new It(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,g=w.length;A<g;A++){let _=w[A];if(m.setX(_,S[A*c]),c>=2&&m.setY(_,S[A*c+1]),c>=3&&m.setZ(_,S[A*c+2]),c>=4&&m.setW(_,S[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=T0[d.magFilter]||vt,u.minFilter=T0[d.minFilter]||ri,u.wrapS=E0[d.wrapS]||vi,u.wrapT=E0[d.wrapT]||vi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==kt&&u.minFilter!==vt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let x=d;t.isImageBitmapLoader===!0&&(x=function(y){let m=new rn(y);m.needsUpdate=!0,d(m)}),t.load(Yn.resolveURL(h,r.path),x,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Gi(h,a),h.userData.mimeType=a.mimeType||H_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new oa,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new is,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return rt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){let h=s[dt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new _e(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],sn),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Pt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=St);let u=r.alphaMode||Bd.OPAQUE;if(u===Bd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Bd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Yt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new me(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Yt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Yt){let h=r.emissiveFactor;o.emissive=new _e().setRGB(h[0],h[1],h[2],sn)}return r.emissiveTexture!==void 0&&a!==Yt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Gi(h,r),t.associations.set(h,{materials:e}),r.extensions&&vr(s,h,r),h})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return A0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=k_(l),h=s[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=A0(new et,l,t),l.mode===ci.TRIANGLE_STRIP?d=d.then(f=>Nd(f,Io)):l.mode===ci.TRIANGLE_FAN&&(d=d.then(f=>Nd(f,va))),s[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?F_(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,x=u.length;f<x;f++){let y=u[f],m=a[f],p,b=l[f];if(m.mode===ci.TRIANGLES||m.mode===ci.TRIANGLE_STRIP||m.mode===ci.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,v=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");M&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&v?new Za(y,b):new Ue(y,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===ci.LINES)p=new Li(y,b);else if(m.mode===ci.LINE_STRIP)p=new nr(y,b);else if(m.mode===ci.LINE_LOOP)p=new $a(y,b);else if(m.mode===ci.POINTS)p=new Ps(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&B_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Gi(p,r),m.extensions&&vr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,x=h.length;f<x;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&vr(s,h[0],r),h[0];let d=new Ke;r.extensions&&vr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,x=h.length;f<x;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Ae.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ls(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new He;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ja(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],x=s.samplers[f.sampler],y=f.target,m=y.node,p=s.parameters!==void 0?s.parameters[x.input]:x.input,b=s.parameters!==void 0?s.parameters[x.output]:x.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(x),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],x=h[2],y=h[3],m=h[4],p=[];for(let M=0,v=d.length;M<v;M++){let w=d[M],S=f[M],A=x[M],g=y[M],_=m[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let E=n._createAnimationTracks(w,S,A,g,_);if(E)for(let P=0;P<E.length;P++)p.push(E[P])}let b=new ls(r,void 0,p);return Gi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,V_)});for(let f=0,x=h.length;f<x;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,x=h[0];u.pivot=new I().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new aa:l.length>1?u=new Ke:l.length===1?u=l[0]:u=new ut,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Gi(u,r),r.extensions&&vr(n,u,r),r.matrix!==void 0){let h=new He;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ke;n.name&&(r.name=s.createUniqueName(n.name)),Gi(r,n),n.extensions&&vr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(Ud(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Mn||d instanceof rn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Fs[r.path]===Fs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Fs[r.path]){case Fs.weights:u=os;break;case Fs.rotation:u=bi;break;case Fs.translation:case Fs.scale:u=zi;break;default:switch(n.itemSize){case 1:u=os;break;case 2:case 3:default:u=zi;break}break}let h=s.interpolation!==void 0?U_[s.interpolation]:Qs,d=this._getArrayFromAccessor(n);for(let f=0,x=c.length;f<x;f++){let y=new u(c[f]+"."+Fs[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof bi?lf:Mu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function G_(i,e,t){let n=e.attributes,s=new qt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let u=hf(Ta[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,x=d.max;if(f!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),d.normalized){let y=hf(Ta[d.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new mn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function A0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=uf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Gi(i,e),G_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?O_(i,e.targets,t):i})}Ht();var ff=new WeakMap,W_=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),X_=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),q_=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),sT={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},Su=class extends qn{constructor(e){super(e),this.decoderPaths={js:X_,wasm:W_,dep_js:q_},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Yn.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Yn.resolveURL("draco_decoder.wasm",e),t.dep_js=Yn.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new Ui(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,a=>{this.parse(a,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Pt,n).catch(n)}decodeDracoFile(e,t,n,s,r=sn,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(ff.has(e)){let c=ff.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(r,a).then(c=>(s=c,new Promise((l,u)=>{s._callbacks[r]={resolve:l,reject:u},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return o.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),ff.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new et;e.index&&t.setIndex(new It(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:s,array:r,itemSize:a,stride:o,vertexColorSpace:c}=e.attributes[n],l;if(a===o)l=new It(r,a);else{let u=new ts(r,o);l=new Ii(u,a,0)}s==="color"&&(this._assignVertexColorSpace(l,c),l.normalized=!(r instanceof Float32Array)),t.setAttribute(s,l)}return t}_assignVertexColorSpace(e,t){if(t!==Pt)return;let n=new _e;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),ot.colorSpaceToWorking(n,Pt),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Ui(this.manager);return n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(s=>{let r=s[0];e||(this.decoderConfig.wasmBinary=s[1]);let a=Y_.toString(),o=["/* draco decoder */",r,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let a=r.data;switch(a.type){case"decode":s._callbacks[a.id].resolve(a);break;case"error":s._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function Y_(){let i,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(i)});break;case"decode":let c=o.buffer,l=o.taskConfig;e.then(u=>{let h=u.draco,d=new h.Decoder;try{let f=t(h,d,new Int8Array(c),l),x=f.attributes.map(y=>y.array.buffer);f.index&&x.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},x)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{h.destroy(d)}});break}};function t(a,o,c,l){let u=l.attributeIDs,h=l.attributeTypes,d,f,x=o.GetEncodedGeometryType(c);if(x===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(c,c.byteLength,d);else if(x===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(c,c.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let y={index:null,attributes:[]};for(let m in u){let p=self[h[m]],b,M;if(l.useUniqueIDs)M=u[m],b=o.GetAttributeByUniqueId(d,M);else{if(M=o.GetAttributeId(d,a[u[m]]),M===-1)continue;b=o.GetAttribute(d,M)}let v=s(a,o,d,m,p,b);m==="color"&&(v.vertexColorSpace=l.vertexColorSpace),y.attributes.push(v)}return x===a.TRIANGULAR_MESH&&(y.index=n(a,o,d)),a.destroy(d),y}function n(a,o,c){let u=c.num_faces()*3,h=u*4,d=a._malloc(h);o.GetTrianglesUInt32Array(c,h,d);let f=new Uint32Array(a.HEAPF32.buffer,d,u).slice();return a._free(d),{array:f,itemSize:1}}function s(a,o,c,l,u,h){let d=c.num_points(),f=h.num_components(),x=r(a,u),y=f*u.BYTES_PER_ELEMENT,m=Math.ceil(y/4)*4,p=m/u.BYTES_PER_ELEMENT,b=d*y,M=d*m,v=a._malloc(b);o.GetAttributeDataArrayForAllPoints(c,h,x,b,v);let w=new u(a.HEAPF32.buffer,v,b/u.BYTES_PER_ELEMENT),S;if(y===m)S=w.slice();else{S=new u(M/u.BYTES_PER_ELEMENT);let A=0;for(let g=0,_=w.length;g<_;g++){for(let E=0;E<f;E++)S[A+E]=w[g*f+E];A+=p}}return a._free(v),{name:l,count:d,itemSize:f,array:S,stride:p}}function r(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}Ht();var j_={Archaeopteryx:[["upper",.236,.342,.084,.108,.168,.154,7],["outer",.331,.545,.108,-.29,.154,.196,9],["feathers",.508,.704,-.23,-.612,.188,.219,8]],Microraptor:[["upper",.203,.448,.085,.109,.094,.101,8],["outer",.424,.697,.117,.139,.102,.125,10],["feathers",.663,.913,.139,.145,.119,.201,9]]};function K_(i,e,t,n){let s=i==="Microraptor",r=new on({side:St,vertexColors:!0,roughness:.61,alphaHash:!0,sheen:.25,sheenColor:new _e(s?"#58768c":"#ad8667"),sheenRoughness:.69,iridescence:s?.28:.03,iridescenceIOR:1.27,iridescenceThicknessRange:[145,279]});return r.customProgramCacheKey=()=>`reel-feather-vane-${s}`,r.onBeforeCompile=a=>{a.uniforms.plumeTime=e,a.uniforms.plumePhase={value:t},a.uniforms.plumeVisibility=n,a.vertexShader=`attribute vec3 plumeCoord;
      varying vec3 vPlume;
      uniform float plumeTime,plumePhase;
    `+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlume=plumeCoord;
      float bend=sin(plumeTime*17.+plumePhase+plumeCoord.z*6.283);
      transformed.z+=.009*bend*plumeCoord.x*plumeCoord.x;
      transformed.x+=.004*bend*plumeCoord.x*plumeCoord.x;
    `),a.fragmentShader=`varying vec3 vPlume;
      uniform float plumeVisibility;
    `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float s=vPlume.x, edge=abs(vPlume.y), id=vPlume.z;
      float barbPhase=s*144.-edge*18.+id*33.;
      float barbVisibility=1.-smoothstep(.28,1.15,fwidth(barbPhase));
      float barb=sin(barbPhase*6.283)*.5+.5;
      float rachis=(1.-smoothstep(.035,.115,edge))*(1.-smoothstep(.72,.99,s));
      float pigment=sin(6.283*(s*${s?"2.3":"3.14"}+id*.31))*.5+.5;
      float wear=smoothstep(.55,1.,s)*(.45+.55*sin(id*24.+4.*vPlume.y));
      diffuseColor.rgb*=.88+.19*pigment+.16*barb*barbVisibility+.24*rachis+.10*wear;
      diffuseColor.a*=plumeVisibility;
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.15*wear-.15*rachis,.29,.86);
    `)},r}function C0(i,e,t,n,s,r,a,o,c,l){let u=s.clone().sub(n),h=new I(-u.z,0,u.x).normalize(),d=new I,f=8,x=4;function y(m,p){let b=m/f,M=2*p/x-1,v=Math.pow(Math.sin(Math.PI*(.11+.89*b)),.72);d.copy(n).addScaledVector(u,b).addScaledVector(h,M*r*v*(M<0?.77:1.17)),d.y+=.023*Math.sin(Math.PI*b)*(1-M*M)-.012*b*b,c.worldToLocal(l.localToWorld(d)),i.push(d.x,d.y,d.z),e.push(b,M,a);let w=.9+.16*b+.1*(1-Math.abs(M));t.push(o.r*w,o.g*w,o.b*w)}for(let m=0;m<f;m++)for(let p=0;p<x;p++)y(m,p),y(m+1,p),y(m,p+1),y(m,p+1),y(m+1,p),y(m+1,p+1)}function P0(i,e,t,n,s){let r=new et;r.setAttribute("position",new Fe(t,3)),r.setAttribute("plumeCoord",new Fe(n,3)),r.setAttribute("color",new Fe(s,3)),r.computeVertexNormals();let a=new Ue(r,e);a.name="Layered flight feathers",a.castShadow=!0,a.receiveShadow=!0,i.add(a)}function I0(i,e,t,n,s){let r=j_[e];if(!r)return;let a=K_(e,t,n,s),o=e==="Microraptor",c=new _e(o?"#172633":"#39291d"),l=new _e(o?"#303c48":"#886442"),u=new _e;i.updateWorldMatrix(!0,!0);for(let[h,d]of[["left",-1],["right",1]]){for(let[x,y,m,p,b,M,v,w]of r){let S=i.getObjectByName(h+"_wing_"+x);if(!S)continue;let A=[],g=[],_=[];for(let E=0;E<2;E++)for(let P=0;P<w;P++){let D=(P+.48)/w,C=(P+E*13+x.length*4)*.382962%1,R=Ae.lerp(y,m,D),N=Ae.lerp(p,b,D),U=Ae.lerp(M,v,D),F=E===0?0:.051,H=new I(R*d,N+.021+E*.015,U+.1),O=new I((R+.026+D*.017)*d,N-.013+E*.012,U-.049+F);u.copy(c).lerp(l,.17+C*.62),C0(A,g,_,H,O,.018+(1-D)*.008,C,u,S,i)}P0(S,a,A,g,_)}let f=i.getObjectByName(h+"_leg_foot");if(o&&f){let x=[],y=[],m=[];for(let p=0;p<7;p++){let b=(p+.5)/7,M=p*.61287%1,v=new I(d*(.134+.051*b),-.266-.216*b,.096-.1*b),w=new I(d*(.288+.069*b),-.337-.158*b,-.098-.204*b);u.copy(c).lerp(l,.23+M*.43),C0(x,y,m,v,w,.019,M,u,f,i)}P0(f,a,x,y,m)}}}Ht();async function D0(i,e,t){let n=new I,s=new I,r=new I,a=new I,o=new I,c=new I,l=[["neck_base","neck_lower",.071,.04,.0052],["neck_lower","neck_middle",.044,.017,.0022],["fore_left_lower","fore_left_foot",.043,.026,.0037],["fore_right_lower","fore_right_foot",.043,.026,.0037],["hind_left_lower","hind_left_foot",.046,.025,.0037],["hind_right_lower","hind_right_foot",.046,.025,.0037]];i.updateWorldMatrix(!0,!0);let u=[];i.traverse(h=>{h.isSkinnedMesh&&u.push(h)});for(let[h,d]of u.entries()){let f=l.map(([S,A,g,_,E])=>{let P=d.skeleton.getBoneByName(S),D=d.skeleton.getBoneByName(A);if(!P||!D)return null;let C=d.worldToLocal(P.getWorldPosition(new I)),R=d.worldToLocal(D.getWorldPosition(new I)).sub(C).normalize();return{origin:C,direction:R,width:g*e,period:_*e,amplitude:E*e}}).filter(Boolean);if(f.length!==l.length)continue;let{position:x,normal:y}=d.geometry.attributes,m=t&&JSON.stringify([t,h,e,x.count]),p=m&&Os.get(m);if(p){Os.delete(m),Os.set(m,p),x.array.set(p.positions),y.array.set(p.normals),x.needsUpdate=y.needsUpdate=!0;continue}let b=S=>{let A=0;for(let{origin:g,direction:_,width:E,period:P,amplitude:D}of f){a.subVectors(S,g);let C=a.dot(_);if(Math.abs(C)>E*2.4)continue;o.copy(a).addScaledVector(_,-C);let R=o.length()/E,N=Math.exp(-1.7*(C/E)**2-.26*R**2),U=C/P+o.z/E*.29+o.y/E*.19,F=.5+.5*Math.cos(U*2*Math.PI);A+=D*N*(F**3-.32)}return A},M=e*7e-4,v=performance.now();for(let S=0;S<x.count;S++){t&&S%128===0&&performance.now()-v>=3&&(globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(g=>setTimeout(g,0)),v=performance.now()),s.fromBufferAttribute(x,S),r.fromBufferAttribute(y,S);let A=b(s);for(let g=0;g<3;g++){let _=s.getComponent(g),E=b(n.copy(s).setComponent(g,_+M)),P=b(n.copy(s).setComponent(g,_-M));c.setComponent(g,(E-P)/(2*M))}n.copy(s).addScaledVector(r,A),x.setXYZ(S,n.x,n.y,n.z),c.addScaledVector(r,-c.dot(r)),r.sub(c).normalize(),y.setXYZ(S,r.x,r.y,r.z)}x.needsUpdate=!0,y.needsUpdate=!0;let w=x.array.byteLength+y.array.byteLength;if(m&&w<=L0&&!Os.has(m)){for(;pf+w>L0;){let S=Os.keys().next().value;pf-=Os.get(S).bytes,Os.delete(S)}Os.set(m,{positions:x.array.slice(),normals:y.array.slice(),bytes:w}),pf+=w}}}var Os=new Map,L0=8*1024*1024,pf=0;var Z_=[{name:"Idle",start:0,end:30},{name:"Attack",start:30,end:60},{name:"Fall",start:60,end:90,once:!0},{name:"Locomotion",start:90,end:120}],J_=[{id:"quaternius",credit:"Quaternius",source:"https://quaternius.itch.io/animated-lowpoly-dinosaurs",taxa:["Apatosaurus","Parasaurolophus","Stegosaurus","Triceratops","Tyrannosaurus rex","Velociraptor"]},{id:"gobkit",credit:"Gobkit",source:"https://gobkit.itch.io/gobkit-free-dinosaur-pack",ranges:Z_,taxa:["Ankylosaurus","Carnotaurus","Oviraptor","Pachycephalosaurus","Plesiosaurus","Spinosaurus"]}],$_=[["Alamosaurus","alamosaurus"],["Apatosaurus","apatosaurus",1.36],["Amargasaurus","amargasaurus-dinosaur"],["Argentinosaurus","argentinosaurus"],["Brachiosaurus","brachiosaurus"],["Brontosaurus","brontosaurus-dinosaur"],["Camarasaurus","camarasaurus"],["Diplodocus","diplodocus"],["Dreadnoughtus","dreadnoughtus"],["Mamenchisaurus","mamenchisaurus"],["Nigersaurus","nigersaurus"],["Patagotitan","patagotitan"],["Saltasaurus","saltasaurus",1.36],["Supersaurus","supersaurus",1.36],["Plateosaurus","plateosaurus",1.36],["Albertosaurus","albertosaurus"],["Baryonyx","baryonyx"],["Carcharodontosaurus","carcharodontosaurus"],["Ceratosaurus","ceratosaurus-dinosaur"],["Coelophysis","coelophysis"],["Dilophosaurus","dilophosaurus"],["Giganotosaurus","giganotosaurus"],["Gorgosaurus","gorgosaurus"],["Guanlong","guanlong"],["Herrerasaurus","herrerasaurus"],["Majungasaurus","majungasaurus"],["Yutyrannus","yutyrannus"],["Allosaurus","allosaurus",1.68],["Carnotaurus","carnotaurus",1.46],["Cryolophosaurus","cryolophosaurus"],["Daspletosaurus","daspletosaurus"],["Deinonychus","deinonychus",1.85],["Eoraptor","eoraptor"],["Mapusaurus","mapusaurus",1.7],["Ornitholestes","ornitholestes"],["Spinosaurus","spinosaurus",1.55],["Suchomimus","suchomimus-dinosaur"],["Tarbosaurus","tarbosaurus"],["Tyrannosaurus rex","tyrannosaurus-rex",1.3],["Utahraptor","utahraptor-dinosaur"],["Archaeopteryx","archaeopteryx",1.22],["Microraptor","microraptor",1.22],["Nanotyrannus","nanotyrannus",1.36],["Velociraptor","feathered-velociraptor",1.36],["Deinocheirus","deinocheirus",1.36],["Gigantoraptor","gigantoraptor",1.36],["Heterodontosaurus","heterodontosaurus",1.36],["Hypsilophodon","hypsilophodon",1.36],["Ornithomimus","ornithomimus",1.36],["Oviraptor","oviraptor-dinosaur",1.36],["Pachycephalosaurus","pachycephalosaurus",1.36],["Sinosauropteryx","sinosauropteryx",1.36],["Struthiomimus","struthiomimus",1.36],["Therizinosaurus","therizinosaurus",1.36]].map(([i,e,t])=>({...mf(i,e),cameraAzimuth:t})),Q_=[["Ankylosaurus","ankylosaurus"],["Centrosaurus","centrosaurus"],["Chasmosaurus","chasmosaurus"],["Euoplocephalus","euoplocephalus"],["Kentrosaurus","kentrosaurus-dinosaur"],["Kosmoceratops","kosmoceratops"],["Nodosaurus","nodosaurus"],["Pachyrhinosaurus","pachyrhinosaurus"],["Pentaceratops","pentaceratops"],["Polacanthus","polacanthus"],["Protoceratops","protoceratops-dinosaur"],["Scelidosaurus","scelidosaurus"],["Stegosaurus","stegosaurus"],["Styracosaurus","styracosaurus"],["Torosaurus","torosaurus"],["Triceratops","triceratops"],["Tuojiangosaurus","tuojiangosaurus"],["Camptosaurus","camptosaurus"],["Corythosaurus","corythosaurus-dinosaur"],["Einiosaurus","einiosaurus"],["Olorotitan","olorotitan"],["Psittacosaurus","psittacosaurus"],["Edmontosaurus","edmontosaurus"],["Hadrosaurus","hadrosaurus"],["Iguanodon","iguanodon"],["Lambeosaurus","lambeosaurus"],["Maiasaura","maiasaura-dinosaur"],["Parasaurolophus","parasaurolophus"],["Saurolophus","saurolophus"],["Shantungosaurus","shantungosaurus"],["Tsintaosaurus","tsintaosaurus"]].map(([i,e])=>({...mf(i,e),cameraAzimuth:1.38,cameraDistance:4.15})),eb=[["Elasmosaurus","elasmosaurus",4.75],["Ichthyosaurus","ichthyosaurus"],["Kronosaurus","kronosaurus"],["Liopleurodon","liopleurodon-marine-reptile"],["Mosasaurus","mosasaurus"],["Plesiosaurus","plesiosaurus"],["Pliosaurus","pliosaurus"],["Shonisaurus","shonisaurus"],["Tylosaurus","tylosaurus"]].map(([i,e,t=4.05])=>({...mf(i,e," \xB7 marine reptile"),marine:!0,cameraAzimuth:1.33,cameraDistance:t})),dn=i=>"https://www.nhm.ac.uk/discover/dino-directory/"+i+".html",tb=[["Anzu","https://doi.org/10.1371/journal.pone.0092022",1.34],["Bambiraptor","https://www.amnh.org/exhibitions/dinosaurs-ancient-fossils/bambiraptor",1.34],["Dromaeosaurus","https://open-paleo.org/genus/dromaeosaurus/",1.34],["Acristavus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4641681/",1.32],["Altirhinus","https://doi.org/10.1371/journal.pone.0045712",1.32],["Amurosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC3724916/",1.32],["Arenysaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC3724916/",1.32],["Augustynolophus","https://open-paleo.org/genus/augustynolophus/",1.32],["Bactrosaurus","https://doi.org/10.1371/journal.pone.0045712",1.32],["Brachylophosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4641681/",1.32],["Eolambia","https://doi.org/10.1371/journal.pone.0045712",1.32],["Fukuisaurus","https://doi.org/10.1371/journal.pone.0176896",1.32],["Gryposaurus","https://doi.org/10.1111/j.1096-3642.2007.00349.x",1.32],["Hypacrosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC3724916/",1.32],["Kerberosaurus","https://open-paleo.org/genus/kerberosaurus/",1.32],["Kritosaurus","https://open-paleo.org/genus/kritosaurus/",1.32],["Lurdusaurus","https://www.nhm.ac.uk/discover/dino-directory/lurdusaurus.html",1.32],["Mantellisaurus","https://doi.org/10.1371/journal.pone.0045712",1.32],["Muttaburrasaurus","https://open-paleo.org/genus/muttaburrasaurus/",1.32],["Ouranosaurus","https://open-paleo.org/reference/bertozzo2017a/",1.32],["Probactrosaurus","https://doi.org/10.1371/journal.pone.0045712",1.32],["Prosaurolophus","https://open-paleo.org/genus/prosaurolophus/",1.32],["Telmatosaurus","https://open-paleo.org/genus/telmatosaurus/",1.32],["Tethyshadros","https://doi.org/10.13130/2039-4942/14075",1.32],["Wulagasaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC3724916/",1.32],["Anabisetia","https://open-paleo.org/genus/anabisetia/",1.32],["Changchunsaurus","https://open-paleo.org/genus/changchunsaurus/",1.32],["Dryosaurus","https://open-paleo.org/genus/dryosaurus/",1.32],["Dysalotosaurus","https://open-paleo.org/genus/dysalotosaurus/",1.32],["Gasparinisaura","https://open-paleo.org/genus/gasparinisaura/",1.32],["Gideonmantellia","https://open-paleo.org/genus/gideonmantellia/",1.32],["Haya","https://open-paleo.org/genus/haya/",1.32],["Homalocephale","https://pmc.ncbi.nlm.nih.gov/articles/PMC3260247/",1.32],["Jeholosaurus","https://open-paleo.org/genus/jeholosaurus/",1.32],["Kulindadromeus","https://doi.org/10.7717/peerj.6239",1.32],["Lesothosaurus","https://open-paleo.org/genus/lesothosaurus/",1.32],["Orodromeus","https://pmc.ncbi.nlm.nih.gov/articles/PMC2176205/",1.32],["Oryctodromeus","https://pmc.ncbi.nlm.nih.gov/articles/PMC2176205/",1.32],["Parksosaurus","https://open-paleo.org/genus/parksosaurus/",1.32],["Prenocephale","https://pmc.ncbi.nlm.nih.gov/articles/PMC3260247/",1.32],["Rhabdodon","https://open-paleo.org/genus/rhabdodon/",1.32],["Stegoceras","https://pmc.ncbi.nlm.nih.gov/articles/PMC3126802/",1.32],["Talenkauen","https://open-paleo.org/genus/talenkauen/",1.32],["Thescelosaurus","https://open-paleo.org/genus/thescelosaurus/",1.32],["Zalmoxes","https://open-paleo.org/genus/zalmoxes/",1.32],["Acrocanthosaurus",dn("acrocanthosaurus"),1.34],["Afrovenator",dn("afrovenator"),1.34],["Alioramus","https://www.biodiversitylibrary.org/page/62194637",1.34],["Aucasaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC6021374/",1.34],["Australovenator","https://museum.wa.gov.au/explore/dinosaur-discovery/australovenator/index.html",1.34],["Concavenator","https://pubmed.ncbi.nlm.nih.gov/20829793/",1.34],["Deltadromeus","https://repository.si.edu/bitstream/handle/10088/7641/paleo_Carrano_Sampson_08a.pdf",1.34],["Eocarcharia","https://doi.org/10.4202/app.2008.0102",1.34],["Eotyrannus","https://doi.org/10.7717/peerj.12727",1.34],["Elaphrosaurus",dn("elaphrosaurus"),1.34],["Limusaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC6021374/",1.34],["Lythronax","https://doi.org/10.1371/journal.pone.0079420",1.34],["Maip","https://doi.org/10.1038/s41598-022-09272-z",1.34],["Masiakasaurus","https://www.nature.com/articles/35054046",1.34],["Megalosaurus",dn("megalosaurus"),1.34],["Megaraptor","https://doi.org/10.1098/rspb.2008.0504",1.34],["Monolophosaurus","https://doi.org/10.1111/j.1096-3642.2009.00563.x",1.34],["Neovenator",dn("neovenator"),1.34],["Pelecanimimus","https://academic.oup.com/zoolinnean/article-abstract/194/2/553/6271061",1.34],["Proceratosaurus","https://doi.org/10.1111/j.1096-3642.2009.00591.x",1.34],["Rajasaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC6021374/",1.34],["Rugops","https://pmc.ncbi.nlm.nih.gov/articles/PMC8930818/",1.34],["Sinraptor",dn("sinraptor"),1.34],["Skorpiovenator","https://pmc.ncbi.nlm.nih.gov/articles/PMC8930818/",1.34],["Teratophoneus","https://doi.org/10.1371/journal.pone.0079420",1.34],["Torvosaurus","https://doi.org/10.1371/journal.pone.0088905",1.34],["Yangchuanosaurus",dn("yangchuanosaurus"),1.34],["Borealopelta","https://doi.org/10.1016/j.cub.2017.06.071",1.28],["Dacentrurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",1.28],["Edmontonia",dn("edmontonia"),1.28],["Gargoyleosaurus",dn("gargoyleosaurus"),1.28],["Gastonia",dn("gastonia"),1.28],["Gigantspinosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",1.28],["Hesperosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",1.28],["Huayangosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",1.28],["Hungarosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC7936564/",1.28],["Kunbarrasaurus","https://doi.org/10.7717/peerj.1475",1.28],["Minmi","https://australian.museum/learn/dinosaurs/fact-sheets/minmi-paravertebra/",1.28],["Pinacosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4580109/",1.28],["Saichania","https://doi.org/10.1002/ar.25205",1.28],["Sauropelta",dn("sauropelta"),1.28],["Scolosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4580109/",1.28],["Tarchia","https://doi.org/10.1002/ar.25205",1.28],["Wuerhosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",1.28],["Zuul","https://www.rom.on.ca/collections-research/rom-research/zuul-destroyer-shins",1.28],["Ampelosaurus",dn("ampelosaurus"),1.35],["Bajadasaurus","https://doi.org/10.1038/s41598-018-37943-3",1.35],["Cetiosaurus",dn("cetiosaurus"),1.35],["Diamantinasaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC10090887/",1.35],["Dicraeosaurus",dn("dicraeosaurus"),1.35],["Europasaurus","https://www.nature.com/articles/nature04633",1.35],["Giraffatitan","https://www.museumfuernaturkunde.berlin/forschung/projekte/forschung-und-verantwortung/",1.35],["Isisaurus",dn("isisaurus"),1.35],["Jobaria",dn("jobaria"),1.35],["Malawisaurus",dn("malawisaurus"),1.35],["Omeisaurus",dn("omeisaurus"),1.35],["Rapetosaurus","https://www.nature.com/articles/ncomms1578",1.35],["Shunosaurus",dn("shunosaurus"),1.35],["Agujaceratops","https://doi.org/10.1371/journal.pone.0012292"],["Anchiceratops","https://pmc.ncbi.nlm.nih.gov/articles/PMC7278894/"],["Arrhinoceratops","https://academic.oup.com/zoolinnean/article-abstract/175/4/910/2449802"],["Coahuilaceratops","https://www.eurekalert.org/news-releases/645354"],["Eotriceratops","https://doi.org/10.1139/e07-011"],["Regaliceratops","https://nhmu.utah.edu/sites/default/files/trail-resource/New%20Horned%20Dinosaur%20.pdf"],["Spiclypeus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4871577/"],["Utahceratops","https://pmc.ncbi.nlm.nih.gov/articles/PMC2929175/"],["Vagaceratops","https://pmc.ncbi.nlm.nih.gov/articles/PMC2929175/"],["Albertaceratops","https://www.nhm.ac.uk/discover/dino-directory/albertaceratops.html"],["Diabloceratops","https://nhmu.utah.edu/diabloceratops-eatoni"],["Medusaceratops","https://doi.org/10.1017/jpa.2017.62"],["Nasutoceratops","https://pmc.ncbi.nlm.nih.gov/articles/PMC3730592/"],["Sinoceratops","https://peerj.com/articles/17224/"],["Wendiceratops","https://doi.org/10.1371/journal.pone.0130007"]].map(([i,e,t=1.01])=>({taxon:i,source:e,label:i+" \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/"+i.toLowerCase()+"-atlas.glb",cameraAzimuth:t,cameraDistance:4.38,animated:!0}));function mf(i,e,t=""){return{taxon:i,label:i+t+" \xB7 textured animation",file:"./animated/"+e+"-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/"+e,animated:!0}}var Bo=J_.flatMap(i=>i.taxa.map(e=>({taxon:e,label:e+(e==="Plesiosaurus"?" \xB7 marine reptile":"")+" \xB7 animated",file:"./animated/"+e.toLowerCase().replaceAll(" ","-")+"-"+i.id+".glb",credit:i.credit,source:i.source,ranges:i.ranges,animated:!0}))).concat($_,Q_,tb,eb);var wu=[{id:"canopy",name:"Canopy Basin",marker:"C",x:-248,z:-36,color:"#d8e39e",description:"A broad forest basin with high canopy, wooded cover, and browsing clearings.",taxa:["Alamosaurus","Amargasaurus","Apatosaurus","Argentinosaurus","Brachiosaurus","Brontosaurus","Camarasaurus","Diplodocus","Dreadnoughtus","Mamenchisaurus","Nigersaurus","Patagotitan","Therizinosaurus","Heterodontosaurus","Hypsilophodon","Saltasaurus","Supersaurus","Plateosaurus","Ampelosaurus","Bajadasaurus","Cetiosaurus","Diamantinasaurus","Dicraeosaurus","Europasaurus","Giraffatitan","Isisaurus","Jobaria","Malawisaurus","Omeisaurus","Rapetosaurus","Shunosaurus","Anabisetia","Changchunsaurus","Dryosaurus","Dysalotosaurus","Gasparinisaura","Gideonmantellia","Haya","Jeholosaurus","Kulindadromeus","Lesothosaurus","Orodromeus","Oryctodromeus","Parksosaurus","Rhabdodon","Talenkauen","Thescelosaurus","Zalmoxes"]},{id:"ridge",name:"Raptor Ridge",marker:"R",x:136,z:-264,color:"#e9ac7d",description:"Raised scrubland with rocky perches and shaded cover for feathered dinosaurs and smaller hunters.",taxa:["Coelophysis","Dilophosaurus","Guanlong","Herrerasaurus","Oviraptor","Velociraptor","Deinonychus","Eoraptor","Ornitholestes","Utahraptor","Sinosauropteryx","Archaeopteryx","Microraptor","Deltadromeus","Eotyrannus","Elaphrosaurus","Limusaurus","Masiakasaurus","Pelecanimimus","Proceratosaurus","Anzu","Bambiraptor","Dromaeosaurus"]},{id:"plains",name:"Fern Plains",marker:"F",x:-63,z:-62,color:"#d5de90",description:"Open fern meadow with room for horned, armored, and herd-forming dinosaurs.",taxa:["Ankylosaurus","Centrosaurus","Chasmosaurus","Euoplocephalus","Kentrosaurus","Kosmoceratops","Nodosaurus","Pachycephalosaurus","Pachyrhinosaurus","Parasaurolophus","Pentaceratops","Polacanthus","Protoceratops","Scelidosaurus","Stegosaurus","Styracosaurus","Torosaurus","Triceratops","Tuojiangosaurus","Corythosaurus","Edmontosaurus","Hadrosaurus","Iguanodon","Lambeosaurus","Maiasaura","Saurolophus","Shantungosaurus","Tsintaosaurus","Gigantoraptor","Ornithomimus","Struthiomimus","Camptosaurus","Einiosaurus","Olorotitan","Psittacosaurus","Albertaceratops","Diabloceratops","Medusaceratops","Nasutoceratops","Sinoceratops","Wendiceratops","Agujaceratops","Anchiceratops","Arrhinoceratops","Coahuilaceratops","Eotriceratops","Regaliceratops","Spiclypeus","Utahceratops","Vagaceratops","Borealopelta","Dacentrurus","Edmontonia","Gargoyleosaurus","Gastonia","Gigantspinosaurus","Hesperosaurus","Huayangosaurus","Hungarosaurus","Kunbarrasaurus","Minmi","Pinacosaurus","Saichania","Sauropelta","Scolosaurus","Tarchia","Wuerhosaurus","Zuul","Acristavus","Altirhinus","Amurosaurus","Arenysaurus","Augustynolophus","Bactrosaurus","Brachylophosaurus","Eolambia","Fukuisaurus","Gryposaurus","Hypacrosaurus","Kerberosaurus","Kritosaurus","Mantellisaurus","Muttaburrasaurus","Probactrosaurus","Prosaurolophus","Telmatosaurus","Tethyshadros","Wulagasaurus","Homalocephale","Prenocephale","Stegoceras"]},{id:"river",name:"Delta Marsh",marker:"D",x:159,z:121,color:"#9bdabc",description:"A winding river, muddy banks, and quiet shallows for fish-eaters and wetland foragers.",taxa:["Baryonyx","Spinosaurus","Suchomimus","Deinocheirus","Australovenator","Lurdusaurus","Ouranosaurus"]},{id:"bluff",name:"Basalt Bluff",marker:"B",x:93,z:11,color:"#e8af8e",description:"Rocky slopes and wooded valleys for the park\u2019s large land predators.",taxa:["Albertosaurus","Carnotaurus","Carcharodontosaurus","Ceratosaurus","Giganotosaurus","Gorgosaurus","Majungasaurus","Tyrannosaurus rex","Yutyrannus","Allosaurus","Cryolophosaurus","Daspletosaurus","Mapusaurus","Tarbosaurus","Nanotyrannus","Acrocanthosaurus","Afrovenator","Alioramus","Aucasaurus","Concavenator","Eocarcharia","Lythronax","Maip","Megalosaurus","Megaraptor","Monolophosaurus","Neovenator","Rajasaurus","Rugops","Sinraptor","Skorpiovenator","Teratophoneus","Torvosaurus","Yangchuanosaurus"]},{id:"lagoon",name:"Kelp Lagoon",marker:"K",x:306,z:246,color:"#9ad8df",description:"A protected coastal habitat for the park\u2019s marine reptiles.",taxa:Bo.filter(i=>i.marine).map(i=>i.taxon),marine:!0},{id:"reserve",name:"South Reserve",marker:"S",x:-57,z:328,color:"#f4d492",description:"New arrivals can be explored here as the island roster grows.",taxa:[]}];var Ft=2,xn=Math.round(102*Ft/1.28),wT=xn*4+1,V0=(i,e)=>hn(i/Ft,e/Ft),Ho=nn+1,gf=new Float64Array(Ho*Ho).fill(NaN);function nb(i,e){let t=Math.round((i+jt*.5)*nn/jt),n=Math.round((e+jt*.5)*nn/jt);if(t<0||t>=Ho||n<0||n>=Ho)return hn(i,e);let s=n*Ho+t;return Number.isNaN(gf[s])&&(gf[s]=hn(i,e)),gf[s]}var _r=(i,e)=>wt(i/Ft,e/Ft,nb),G0=(i,e)=>((i/Ft-Re.x)/Re.rx)**2+((e/Ft-Re.z)/Re.rz)**2,W0=[[-438,84,344],[-370,62,280],[-282,34,194],[-280,24,96],[-298,18,23],[-269,13,-41],[-208,14,-67],[-139,16,-57],[-66,14,-60],[0,15,-94],[49,18,-169],[113,16,-218],[174,15,-205],[182,18,-142],[129,17,-73],[111,15,-18],[96,14,43],[132,15,97],[154,17,140],[103,17,157],[63,12,142],[33,10.6,127],[0,10.4,116],[-37,10.3,112],[-72,13,99],[-120,21,65],[-160,39,-4],[-161,55,-90],[-144,75,-152],[-109,101,-207],[-62,123,-248]],Bs=new Qt(W0.map(([i,e,t],n)=>new I(i*Ft,n>=21&&n<=24?e:Math.max(n<2?e:0,hn(i,t)+e),t*Ft)));Bs.arcLengthDivisions=(W0.length-1)*64;var Sf=Bs.getLengths(),ib=Sf[Sf.length-1],wf=i=>Sf[i*64]/ib,X0=[["canopy",4,7],["plains",7,10],["ridge",10,14],["bluff",14,17],["river",17,20],["lagoon",21,24]];function q0(){let i=X0.map(([e,t])=>({id:e,name:wu.find(n=>n.id===e).name,start:Math.floor(wf(t)*xn)}));return[{name:"Pacific approach",start:0},...i,{id:"volcano",name:"Northern volcano",start:Math.floor(wf(26)*xn)}]}var Y0=new me(...xr[0]).multiplyScalar(Ft),xf=new me(...xr[1]).multiplyScalar(Ft).sub(Y0),sb=Math.max(...xr.map(i=>wt(...i)))+2.5,yf=new me;function vf(i,e){yf.set(i.x,i.z).sub(Y0);let t=un(yf.dot(xf)/xf.lengthSq(),0,1),n=yf.addScaledVector(xf,-t).length(),s=1-Ae.smoothstep(n,13,58);i.y+=Math.max(0,sb+e-i.y)*s}var _f=new I,N0=24,Tu=(()=>{let i=xn*N0+1,e=new Float32Array(i);for(let n=0;n<i;n++){let s=Bs.getPointAt(n/(i-1)),r=-1/0;for(let a=-7;a<=7;a+=1.4)for(let o=-7;o<=7;o+=1.4)Math.hypot(o,a)>7.25||(r=Math.max(r,_r(s.x+o,s.z+a)));e[n]=Math.max(0,r+4.25-s.y)}let t=Math.round(N0*1.25);return e.map((n,s)=>{for(let r=-t;r<=t;r++){let a=e[s+r]??0,o=1-Ae.smoothstep(Math.abs(r),0,t);n=Math.max(n,a*o)}return n})})();function z0(i){let e=Bs.getPointAt(i),t=i*(Tu.length-1),n=Math.floor(t);return e.y+=Ae.lerp(Tu[n],Tu[n+1]??Tu[n],t-n),e}function rb(i,e,t){let n=un(i/xn,0,1),s=z0(n),r=Bs.getTangentAt(n),a=z0(un(n-.013*102/xn,0,1)),o=new I(r.x,0,r.z).normalize(),c=new I(o.z,0,-o.x);vf(s,10),vf(a,10),t.position.copy(s);let l=G0(s.x,s.z)<.96,u=l?1-Ae.smoothstep(s.y,14,22):0;e.position.copy(a).addScaledVector(o,-5-5*(1-u)).addScaledVector(c,4),e.position.y=Ae.lerp(a.y+6.5,s.y+.25,u);let h=_r(e.position.x,e.position.z);e.position.y=Math.max(e.position.y,h+Ae.lerp(4,1.2,u)),vf(e.position,6),_f.copy(s).addScaledVector(o,13),_f.y=s.y-Ae.lerp(8,3.2,u),e.lookAt(_f);let d=Bs.getTangentAt(un(n+.007*102/xn,0,1)),f=un(o.x*d.z-o.z*d.x,-.23,.23);return t.rotation.set(.065*r.y,Math.atan2(-r.z,r.x),f,"YXZ"),l&&e.position.y<Re.y}var ab=["Archaeopteryx","Microraptor"],U0=new I,bf=new I,ko=new I;function ob(i,e,t){let n=i.phase+(e-i.encounter)*i.rate;return t.x=i.x+i.rx*Math.cos(n),t.z=i.z+i.rz*Math.sin(n),n}function cb(i,e,t,n){let s=i.altitude+2.8*Math.sin(e*2+i.phase),r=V0(t,n)+11,a=s-r;return r+.5*(a+Math.sqrt(a*a+9))}function Mf(i,e,t){let n=ob(i,e,t);return t.y=cb(i,n,t.x,t.z),t}var Wi=new I,F0=new I,lb=new I(1,0,0),O0=new Et,B0=new Et,k0=new Et;function ub(i,e,t,n){if(e.length){i.updateWorldMatrix(!0,!0),i.getWorldQuaternion(O0);for(let[s,r]of e)s.parent.getWorldQuaternion(B0).invert(),F0.copy(lb).applyQuaternion(O0).applyQuaternion(B0),k0.setFromAxisAngle(F0,r*(1+.08*Math.sin(t*1.22+n))),s.quaternion.premultiply(k0),s.updateWorldMatrix(!1,!0)}}function H0(i,e,t){let{orbit:n}=i,r=(e-n.encounter)*n.rate,a=n.phase+r+.14*Math.sin(r),o=n.rx*Math.cos(a),c=n.rz*Math.sin(a),l=i.x+o*n.cos-c*n.sin,u=i.z+o*n.sin+c*n.cos,h=_r(l,u),d=n.depth+.28*Math.sin(a*2+n.phase);return t.set(l,Math.max(h+n.keel,Re.y-d),u)}function hb(){let i=new gn(2,2,4,4);i.rotateX(-Math.PI/2);let e=new Dt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{opacity:{value:0}},vertexShader:`varying vec2 patchUv;
      void main(){patchUv=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float opacity;varying vec2 patchUv;
      void main(){
        float r=length(patchUv);
        float shade=(1.-smoothstep(.09,.99,r))*exp(-r*r*2.4);
        gl_FragColor=vec4(.045,.061,.029,shade*opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new Ue(i,e);return t.frustumCulled=!1,t.visible=!1,{mesh:t,displacement:i.attributes.position.array.slice()}}function db(i,e,t,n,s){let{mesh:r,displacement:a}=i,o=r.geometry.attributes.position,{x:c,z:l}=e.position,u=e.rotation.y,h=Math.cos(u),d=Math.sin(u);r.position.set(c,0,l);for(let f=0;f<o.count;f++){let x=a[f*3]*t,y=a[f*3+2]*n,m=x*h+y*d,p=-x*d+y*h;o.setXYZ(f,m,_r(c+m,l+p)+.072,p)}o.needsUpdate=!0,r.material.uniforms.opacity.value=s,r.visible=s>.01}function fb(i){i.traverse(e=>{if(e.isMesh){e.geometry.dispose();for(let t of[e.material].flat()){for(let n of Object.values(t))n?.isTexture&&(n.dispose(),ni.enabled||n.image?.close?.());t.dispose()}e.skeleton?.dispose()}})}function pb(i,e,t){let{x:n,z:s,phase:r,pace:a,heading:o}=i;if(i.browsing)return t.set(n,0,s),o;let c=e*.21*a+r,l=3.3*Math.sin(c);t.set(n+Math.sin(o)*l,0,s+Math.cos(o)*l);let u=.5*Math.PI*(1-Math.tanh(5*Math.cos(c)));return o+.14*Math.sin(e*.27+r)+u}function j0(i,e={value:0},t){let n=[{x:-618.5838979342716,z:36.680484038332466,viewTime:30.25,score:63.376401281012676,heading:-1.701875306991183,model:{taxon:"Alamosaurus",label:"Alamosaurus \xB7 textured animation",file:"./animated/alamosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/alamosaurus",animated:!0},size:13.650857410153549,pace:.6503912192067219,phase:5.584072591768817},{x:-557.9252499516169,z:22.272051086006023,viewTime:31,score:55.03725276947162,heading:1.3120704543367976,model:{taxon:"Amargasaurus",label:"Amargasaurus \xB7 textured animation",file:"./animated/amargasaurus-dinosaur-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/amargasaurus-dinosaur",animated:!0},size:10.407818953390688,pace:.9774640535211803,phase:.4826930381939537},{x:-633.7290927700863,z:-12.749997177792228,viewTime:31,score:31.615681384842674,heading:-1.8799529931092285,model:{taxon:"Apatosaurus",label:"Apatosaurus \xB7 textured animation",file:"./animated/apatosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/apatosaurus",animated:!0,cameraAzimuth:1.36},size:14.240994463907555,pace:.9769320006689214,phase:5.542764523647687},{x:-604.8862222477067,z:-29.909544271965274,viewTime:32.25,score:29.097159971846835,heading:-1.9710552524965952,model:{taxon:"Argentinosaurus",label:"Argentinosaurus \xB7 textured animation",file:"./animated/argentinosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/argentinosaurus",animated:!0},size:14.397002927263202,pace:1.02317773001123,phase:4.1847192310387555},{x:-658,z:-4,heading:0,model:{taxon:"Brachiosaurus",label:"Brachiosaurus \xB7 textured animation",file:"./animated/brachiosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/brachiosaurus",animated:!0},marine:!1,browsing:!0,size:22,phase:0,pace:.24},{x:-546.6676985096532,z:-9.551089018449938,viewTime:32.5,score:26.843508179429058,heading:1.1521531183509859,model:{taxon:"Brontosaurus",label:"Brontosaurus \xB7 textured animation",file:"./animated/brontosaurus-dinosaur-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/brontosaurus-dinosaur",animated:!0},size:11.012220990065543,pace:1.0356551762888557,phase:3.377673024130545},{x:-595.5224051473092,z:-55.99862484682875,viewTime:33.25,score:21.205963914873635,heading:-2.073499448666462,model:{taxon:"Camarasaurus",label:"Camarasaurus \xB7 textured animation",file:"./animated/camarasaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/camarasaurus",animated:!0},size:15.014446815919655,pace:.9995919781360499,phase:3.6990334207552604},{x:-617.8585704853875,z:-47.47881287499854,viewTime:32.5,score:5.013632397321263,heading:-2.008998623225848,model:{taxon:"Diplodocus",label:"Diplodocus \xB7 textured animation",file:"./animated/diplodocus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/diplodocus",animated:!0},size:9.761152322444104,pace:1.0461180285677985,phase:4.937202642193228},{x:-529.1942266295055,z:-29.30643720024118,viewTime:33.5,score:12.969748582378191,heading:1.0202034482226623,model:{taxon:"Dreadnoughtus",label:"Dreadnoughtus \xB7 textured animation",file:"./animated/dreadnoughtus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/dreadnoughtus",animated:!0},size:15.336742221668828,pace:.680358603046625,phase:6.047112711659838},{x:-583.6146798943071,z:-76.93786216801874,viewTime:34,score:18.16511734110516,heading:-2.1735524639130976,model:{taxon:"Mamenchisaurus",label:"Mamenchisaurus \xB7 textured animation",file:"./animated/mamenchisaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/mamenchisaurus",animated:!0},size:13.59116964245186,pace:.7372479836811181,phase:2.364230481106479},{x:-579.3088051130668,z:-92.99448631625475,viewTime:34.75,score:6.670141815477718,heading:-2.2464550506443044,model:{taxon:"Nigersaurus",label:"Nigersaurus \xB7 textured animation",file:"./animated/nigersaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/nigersaurus",animated:!0},size:14.597334905214666,pace:.9118497664156167,phase:2.50338003670686},{x:-519.1218055243212,z:-52.64964779113146,viewTime:34.75,score:16.365493212926076,heading:.8441925953358689,model:{taxon:"Patagotitan",label:"Patagotitan \xB7 textured animation",file:"./animated/patagotitan-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/patagotitan",animated:!0},size:13.668564194289502,pace:.8313254128202971,phase:3.2732547823716507},{x:-516.5935335500534,z:-62.69274014727098,viewTime:35.25,score:6.474101110778772,heading:.7554120880360523,model:{taxon:"Therizinosaurus",label:"Therizinosaurus \xB7 textured animation",file:"./animated/therizinosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/therizinosaurus",animated:!0,cameraAzimuth:1.36},size:13.66610495490022,pace:.8082380775682396,phase:3.2995840581388123},{x:-601.3889251192347,z:-46.906431062602735,viewTime:32.75,score:5.351663865500644,heading:-2.0327126050800466,model:{taxon:"Heterodontosaurus",label:"Heterodontosaurus \xB7 textured animation",file:"./animated/heterodontosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/heterodontosaurus",animated:!0,cameraAzimuth:1.36},size:8.581046318096924,pace:.78890495997166,phase:2.0586777731754484},{x:-563.0606845375214,z:-134.69794657698037,viewTime:35.25,score:17.872542448645,heading:-2.469615189496141,model:{taxon:"Hypsilophodon",label:"Hypsilophodon \xB7 textured animation",file:"./animated/hypsilophodon-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/hypsilophodon",animated:!0,cameraAzimuth:1.36},size:10.50652367505063,pace:.7248476867789577,phase:4.034537415546182},{x:-535.7594444482628,z:-118.70874968853587,viewTime:36.5,score:33.5943248084561,heading:-2.5347969563211246,model:{taxon:"Saltasaurus",label:"Saltasaurus \xB7 textured animation",file:"./animated/saltasaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/saltasaurus",animated:!0,cameraAzimuth:1.36},size:11.918789249495603,pace:1.097068996196731,phase:3.4025166271720457},{x:-563.9887107691458,z:-102.73907822576425,viewTime:35.25,score:12.706464167956671,heading:-2.3416276387196997,model:{taxon:"Supersaurus",label:"Supersaurus \xB7 textured animation",file:"./animated/supersaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/supersaurus",animated:!0,cameraAzimuth:1.36},size:12.786567445597598,pace:.9425079576292774,phase:6.2510826383174285},{x:-490.2478428762555,z:-62.43651769084483,viewTime:35.25,score:6.8488103689868955,heading:.5622344454719137,model:{taxon:"Plateosaurus",label:"Plateosaurus \xB7 textured animation",file:"./animated/plateosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/plateosaurus",animated:!0,cameraAzimuth:1.36},size:8.480404666581308,pace:.7339124485234607,phase:4.6305190020343305},{x:-509.40085786733437,z:-135.52465181479155,viewTime:37.75,score:31.06165364253249,heading:-2.6840737389636042,model:{taxon:"Ampelosaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/ampelosaurus.html",label:"Ampelosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/ampelosaurus-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:10.042488665329074,pace:.9514566086039851,phase:2.672948512748805},{x:-554.805384707655,z:-118.48320428785482,viewTime:36,score:7.582427865248171,heading:-2.448919217359601,model:{taxon:"Bajadasaurus",source:"https://doi.org/10.1038/s41598-018-37943-3",label:"Bajadasaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/bajadasaurus-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:14.980000938434387,pace:.6707254370430746,phase:5.3834074107900065},{x:-499.48113341296863,z:-147.07097922421815,viewTime:37.75,score:6.970447097691942,heading:-2.7390560530739814,model:{taxon:"Cetiosaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/cetiosaurus.html",label:"Cetiosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/cetiosaurus-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:11.293562560720602,pace:.6429212864168221,phase:3.321747872566361},{x:-461.68991175946724,z:-96.62616708130305,viewTime:38.25,score:45.605087571217176,heading:.3337810634082844,model:{taxon:"Diamantinasaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10090887/",label:"Diamantinasaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/diamantinasaurus-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:9.503770736555452,pace:.8875893523763807,phase:5.951810704851579},{x:-468.72808071167503,z:-79.62778685641965,viewTime:37.5,score:6.39437170042175,heading:.39285911594313205,model:{taxon:"Dicraeosaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/dicraeosaurus.html",label:"Dicraeosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/dicraeosaurus-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:15.80877300886641,pace:.5597057538330774,phase:1.8885883982131157},{x:-440.0006165143461,z:-84.1682696200063,viewTime:38.5,score:8.184746114086147,heading:.2603356414741925,model:{taxon:"Europasaurus",source:"https://www.nature.com/articles/nature04633",label:"Europasaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/europasaurus-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:15.63910159945226,pace:.6285500396144926,phase:1.8987868336474585},{x:-449.907811528267,z:-154.46684414165088,viewTime:40,score:47.918551329855624,heading:-2.9092527636866605,model:{taxon:"Giraffatitan",source:"https://www.museumfuernaturkunde.berlin/forschung/projekte/forschung-und-verantwortung/",label:"Giraffatitan \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/giraffatitan-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:12.69761353947979,pace:1.1661621825500332,phase:3.816129419005028},{x:-480.48460899096466,z:-151.8018221235078,viewTime:38.5,score:10.19018496063487,heading:-2.808913253011471,model:{taxon:"Isisaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/isisaurus.html",label:"Isisaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/isisaurus-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:15.545068712173816,pace:.6510022505754023,phase:4.070511205827514},{x:-456.03760096210794,z:-165.77758310906157,viewTime:39.25,score:-21.64275345358253,heading:-2.8986761176257487,model:{taxon:"Jobaria",source:"https://www.nhm.ac.uk/discover/dino-directory/jobaria.html",label:"Jobaria \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/jobaria-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:11.697527155469288,pace:1.1329760784004974,phase:5.7238943695528075},{x:-416.93437251851157,z:-110.69136135836925,viewTime:40.5,score:33.244076985924956,heading:.14529052414277377,model:{taxon:"Malawisaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/malawisaurus.html",label:"Malawisaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/malawisaurus-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:10.946376142779627,pace:.8163247031639913,phase:3.689633339484144},{x:-406.20429931133486,z:-95.29349015748971,viewTime:40.25,score:6.9867460398283034,heading:.05738835159063196,model:{taxon:"Omeisaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/omeisaurus.html",label:"Omeisaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/omeisaurus-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:7.0010432905110065,pace:.6766331670643013,phase:4.389772292596119},{x:-456.3868988184761,z:-91.0498380786928,viewTime:38.25,score:1.394410499905379,heading:.31972839320990726,model:{taxon:"Rapetosaurus",source:"https://www.nature.com/articles/ncomms1578",label:"Rapetosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/rapetosaurus-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:13.094193617207566,pace:1.1750558590771107,phase:4.953086786723033},{x:-400.05483397709304,z:-157.70733133975088,viewTime:41.5,score:38.8456505557962,heading:3.1309019037719703,model:{taxon:"Shunosaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/shunosaurus.html",label:"Shunosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/shunosaurus-atlas.glb",cameraAzimuth:1.35,cameraDistance:4.38,animated:!0},size:14.660221030360844,pace:1.1804392297261075,phase:3.3244550588858233},{x:-389.9795409655852,z:-85.46757312954367,viewTime:40.5,score:-3.2347931733548965,heading:-.11479279818791023,model:{taxon:"Anabisetia",source:"https://open-paleo.org/genus/anabisetia/",label:"Anabisetia \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/anabisetia-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:14.543736677473134,pace:.6205299685901992,phase:1.6062127346018684},{x:-389.7081068656283,z:-101.38888948894325,viewTime:41,score:3.634724927667819,heading:-.10433037052728365,model:{taxon:"Changchunsaurus",source:"https://open-paleo.org/genus/changchunsaurus/",label:"Changchunsaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/changchunsaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:15.52704388291022,pace:.9975308703939846,phase:5.427640337817535},{x:-359.9898535685293,z:-157.6820303231853,viewTime:42.75,score:20.282910594003788,heading:2.947075306442909,model:{taxon:"Dryosaurus",source:"https://open-paleo.org/genus/dryosaurus/",label:"Dryosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/dryosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:10.532098206562296,pace:.8812339570806217,phase:4.086962841972766},{x:-404.3594827329052,z:-83.51760651506412,viewTime:39.5,score:-10.419689219978082,heading:.03874554800329735,model:{taxon:"Dysalotosaurus",source:"https://open-paleo.org/genus/dysalotosaurus/",label:"Dysalotosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/dysalotosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:9.182884136404027,pace:.8527269034268102,phase:.41901268519450147},{x:-359.4098558095033,z:-81.39370386993471,viewTime:42.25,score:7.705609818701558,heading:-.2285096868198845,model:{taxon:"Gasparinisaura",source:"https://open-paleo.org/genus/gasparinisaura/",label:"Gasparinisaura \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/gasparinisaura-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:13.271212526571617,pace:1.007643157730854,phase:1.4013716303076618},{x:-348.2374440399929,z:-105.2369288607122,viewTime:43.75,score:27.750645166981364,heading:-.2332444263615588,model:{taxon:"Gideonmantellia",source:"https://open-paleo.org/genus/gideonmantellia/",label:"Gideonmantellia \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/gideonmantellia-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:10.348202274799405,pace:1.1836150036922846,phase:.11169098547500499},{x:-395.26587013897193,z:-93.96105903139613,viewTime:40.75,score:-9.70987681705156,heading:-.06573892924007621,model:{taxon:"Haya",source:"https://open-paleo.org/genus/haya/",label:"Haya \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/haya-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:15.754599608790159,pace:.6527803470953586,phase:.34842542874622556},{x:-356.97537016937963,z:-1.1745310490214678,viewTime:135,score:36.61446629474813,heading:-.23077739246839044,model:{taxon:"Jeholosaurus",source:"https://open-paleo.org/genus/jeholosaurus/",label:"Jeholosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/jeholosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:8.469095842243405,pace:.6005583090332949,phase:3.590768619034561},{x:-316.6320542657736,z:-144.56219753903153,viewTime:45,score:48.35279463008251,heading:2.9188938987197255,model:{taxon:"Kulindadromeus",source:"https://doi.org/10.7717/peerj.6239",label:"Kulindadromeus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/kulindadromeus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:9.53929008889827,pace:1.1821922469538548,phase:.16934294917355971},{x:-351.04399910879874,z:-39.10724409528393,viewTime:136.25,score:10.257588342258606,heading:-.23285040863263265,model:{taxon:"Lesothosaurus",source:"https://open-paleo.org/genus/lesothosaurus/",label:"Lesothosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/lesothosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:13.042638976596209,pace:1.1845936252437241,phase:5.224951616881592},{x:-315.43015468765054,z:-67.49824499581464,viewTime:44.25,score:23.81846196240826,heading:-.18474206040976338,model:{taxon:"Orodromeus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2176205/",label:"Orodromeus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/orodromeus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:13.56425042077899,pace:.8570888324728914,phase:2.043662320887304},{x:-292.5499108858029,z:-97.9935496604239,viewTime:46.25,score:39.806018687213175,heading:-.12146903863986418,model:{taxon:"Oryctodromeus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2176205/",label:"Oryctodromeus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/oryctodromeus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:7.41617465085983,pace:.9031931765690389,phase:5.236874333093436},{x:-295.269052734149,z:-2.139193785013731,viewTime:135.25,score:50.96223412225014,heading:-.09226004226165865,model:{taxon:"Parksosaurus",source:"https://open-paleo.org/genus/parksosaurus/",label:"Parksosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/parksosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:12.360461078278604,pace:1.1863177402102565,phase:3.9784471347037007},{x:-281.1494750834521,z:-149.5699349060812,viewTime:45.5,score:27.789744878306298,heading:3.05262685348649,model:{taxon:"Rhabdodon",source:"https://open-paleo.org/genus/rhabdodon/",label:"Rhabdodon \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/rhabdodon-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:11.884305378169302,pace:.9160356682699786,phase:.408978557518522},{x:-323.78810076470575,z:-93.71451087591196,viewTime:44.25,score:24.6689759244392,heading:-.21567585577967166,model:{taxon:"Talenkauen",source:"https://open-paleo.org/genus/talenkauen/",label:"Talenkauen \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/talenkauen-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:13.190436268887424,pace:.5743545691603231,phase:4.328909470146694},{x:-325.909125849155,z:21.37322048016,viewTime:135,score:21.468289642109347,heading:-.17095557139682532,model:{taxon:"Thescelosaurus",source:"https://open-paleo.org/genus/thescelosaurus/",label:"Thescelosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/thescelosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:10.906556866718347,pace:1.11579575179494,phase:1.225291623137166},{x:-290.9782640688801,z:-39.38327955906951,viewTime:135.75,score:15.9037471965638,heading:-.08896580010330335,model:{taxon:"Zalmoxes",source:"https://open-paleo.org/genus/zalmoxes/",label:"Zalmoxes \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/zalmoxes-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:7.660378646192839,pace:1.1215138120248414,phase:.4701421840405003},{x:-269.7978912949895,z:-132.8096770614866,viewTime:46.75,score:67.87529591796475,heading:3.0887548620432423,model:{taxon:"Ankylosaurus",label:"Ankylosaurus \xB7 textured animation",file:"./animated/ankylosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/ankylosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:5.674236303602811,pace:.6503912192067219,phase:1.745380807579287},{x:-249.15989226496794,z:-79.20864942925482,viewTime:46.75,score:54.84935123956659,heading:-.045900286003044966,model:{taxon:"Centrosaurus",label:"Centrosaurus \xB7 textured animation",file:"./animated/centrosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/centrosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:5.397328183622449,pace:.9774640535211803,phase:3.3201537717885223},{x:-278.99906168930266,z:41.1681865686605,viewTime:133.5,score:50.79563478309443,heading:-.052837791546550994,model:{taxon:"Chasmosaurus",label:"Chasmosaurus \xB7 textured animation",file:"./animated/chasmosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/chasmosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:10.274448222931824,pace:.9769320006689214,phase:5.905337347495419},{x:-217.17200907811093,z:-136.95403478682468,viewTime:48.5,score:56.04927162010336,heading:3.1293993302441923,model:{taxon:"Euoplocephalus",label:"Euoplocephalus \xB7 textured animation",file:"./animated/euoplocephalus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/euoplocephalus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:8.789179736748338,pace:1.02317773001123,phase:2.7012218323660537},{x:-276.70148626900345,z:-2.2749023018427863,viewTime:134.25,score:26.353764690259776,heading:-.052837791546550994,model:{taxon:"Kentrosaurus",label:"Kentrosaurus \xB7 textured animation",file:"./animated/kentrosaurus-dinosaur-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/kentrosaurus-dinosaur",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:5.3704361200361745,pace:.9353738091505875,phase:3.319066731126058},{x:-206.9847385855155,z:-61.39376874084523,viewTime:48.25,score:31.26960978398668,heading:.005618509965756798,model:{taxon:"Kosmoceratops",label:"Kosmoceratops \xB7 textured animation",file:"./animated/kosmoceratops-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/kosmoceratops",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:7.33787741749984,pace:1.0356551762888557,phase:.1639653997827569},{x:-206.27820290495822,z:-91.14062908761643,viewTime:49.25,score:35.24604702885529,heading:.0072345732394802475,model:{taxon:"Nodosaurus",label:"Nodosaurus \xB7 textured animation",file:"./animated/nodosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/nodosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:8.136038401651604,pace:.9995919781360499,phase:3.9914258865436674},{x:-274.6459382858961,z:-41.141680262101715,viewTime:135.5,score:11.419053871472464,heading:-.052837791546550994,model:{taxon:"Pachycephalosaurus",label:"Pachycephalosaurus \xB7 textured animation",file:"./animated/pachycephalosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/pachycephalosaurus",animated:!0,cameraAzimuth:1.36},size:6.425489795874455,pace:1.0461180285677985,phase:3.4625538508891114},{x:-253.4129774562769,z:-152.6787588789584,viewTime:46.5,score:18.252851736242327,heading:3.0914855180940344,model:{taxon:"Pachyrhinosaurus",label:"Pachyrhinosaurus \xB7 textured animation",file:"./animated/pachyrhinosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/pachyrhinosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:7.723769458578317,pace:.680358603046625,phase:2.632131814889505},{x:-190.0804173051228,z:-135.06458759473733,viewTime:49.5,score:28.243991881273814,heading:-3.0955075893026995,model:{taxon:"Parasaurolophus",label:"Parasaurolophus \xB7 textured animation",file:"./animated/parasaurolophus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/parasaurolophus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:10.535922871902585,pace:.7372479836811181,phase:6.1677345439976055},{x:-231.84376056257767,z:-147.66659839384556,viewTime:47.5,score:12.908870138773876,heading:3.1085653493453704,model:{taxon:"Pentaceratops",label:"Pentaceratops \xB7 textured animation",file:"./animated/pentaceratops-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/pentaceratops",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:10.826346357098373,pace:.9118497664156167,phase:3.523028442755745},{x:-177.1213614590019,z:-78.6349395382195,viewTime:49.5,score:27.2213484192547,heading:.07174069971881233,model:{taxon:"Polacanthus",label:"Polacanthus \xB7 textured animation",file:"./animated/polacanthus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/polacanthus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:9.064511505464907,pace:.8313254128202971,phase:5.739438162659896},{x:-246.02113234092417,z:-134.8007254697319,viewTime:47.25,score:24.056254887554758,heading:3.096088982893217,model:{taxon:"Protoceratops",label:"Protoceratops \xB7 textured animation",file:"./animated/protoceratops-dinosaur-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/protoceratops-dinosaur",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:8.470499238055481,pace:.8082380775682396,phase:3.4980301194980976},{x:-194.2956012562566,z:-75.15938672010392,viewTime:49,score:11.052749230498813,heading:.03058577236089812,model:{taxon:"Scelidosaurus",label:"Scelidosaurus \xB7 textured animation",file:"./animated/scelidosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/scelidosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:9.321122507666587,pace:.78890495997166,phase:4.820853685620744},{x:-218.78644882961237,z:-74.25832558050891,viewTime:48,score:10.733347504493402,heading:-.013452509130468977,model:{taxon:"Stegosaurus",label:"Stegosaurus \xB7 textured animation",file:"./animated/stegosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/stegosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:10.529033331775281,pace:.7248476867789577,phase:3.1286597248013974},{x:-155.18495526795766,z:-92.79219037442816,viewTime:51,score:27.811036976578624,heading:.14232374563900446,model:{taxon:"Styracosaurus",label:"Styracosaurus \xB7 textured animation",file:"./animated/styracosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/styracosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:10.936333950332482,pace:1.097068996196731,phase:2.756810142699448},{x:-170.9950204148741,z:-146.03553282248492,viewTime:50.25,score:16.073578377434178,heading:-3.0318197832400164,model:{taxon:"Torosaurus",label:"Torosaurus \xB7 textured animation",file:"./animated/torosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/torosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:6.4063546381294145,pace:.9425079576292774,phase:3.7894158102302824},{x:-157.10718924736284,z:-69.47121763053968,viewTime:50,score:8.077095365915643,heading:.12598649927187697,model:{taxon:"Triceratops",label:"Triceratops \xB7 textured animation",file:"./animated/triceratops-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/triceratops",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:10.084747105516726,pace:.7339124485234607,phase:2.2065217861920225},{x:-155.3347646750592,z:-136.91491540846658,viewTime:51.25,score:23.784582474137288,heading:-2.9733434719523117,model:{taxon:"Tuojiangosaurus",label:"Tuojiangosaurus \xB7 textured animation",file:"./animated/tuojiangosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/tuojiangosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:7.84015732195985,pace:.9514566086039851,phase:2.410052842911775},{x:-146.33800085219664,z:-154.661743019368,viewTime:51.25,score:12.103684392292624,heading:-2.911928180058571,model:{taxon:"Corythosaurus",label:"Corythosaurus \xB7 textured animation",file:"./animated/corythosaurus-dinosaur-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/corythosaurus-dinosaur",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:10.566896033240482,pace:.6707254370430746,phase:1.1781141615950983},{x:-121.14589583939434,z:-69.99831903581261,viewTime:51.25,score:19.110849845270465,heading:.2497939828446625,model:{taxon:"Edmontosaurus",label:"Edmontosaurus \xB7 textured animation",file:"./animated/edmontosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/edmontosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:6.364188867955818,pace:.6429212864168221,phase:2.5707256236237312},{x:-119.29863250074892,z:-96.45832698818951,viewTime:52,score:29.204079382525023,heading:.2743032591246041,model:{taxon:"Hadrosaurus",label:"Hadrosaurus \xB7 textured animation",file:"./animated/hadrosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/hadrosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:9.434638782906404,pace:.8875893523763807,phase:.5757403189238219},{x:-139.9192975974643,z:-77.78738478638425,viewTime:50.75,score:9.992298179825944,heading:.18707329164319916,model:{taxon:"Iguanodon",label:"Iguanodon \xB7 textured animation",file:"./animated/iguanodon-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/iguanodon",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:8.641228782376857,pace:.5597057538330774,phase:3.6606150422813033},{x:-100.15364892022691,z:-83.14221930337449,viewTime:52,score:10.749629908481538,heading:.3094521300344337,model:{taxon:"Lambeosaurus",label:"Lambeosaurus \xB7 textured animation",file:"./animated/lambeosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/lambeosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:9.181101827867678,pace:.6285500396144926,phase:5.6103546488648455},{x:-117.88723689549298,z:-151.61604051502567,viewTime:52.75,score:31.08185515050978,heading:-2.8207910122462048,model:{taxon:"Maiasaura",label:"Maiasaura \xB7 textured animation",file:"./animated/maiasaura-dinosaur-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/maiasaura-dinosaur",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:9.476036633233889,pace:1.1661621825500332,phase:4.240581630526206},{x:-167.2237888202157,z:-80.38907393963547,viewTime:50,score:6.345005737570508,heading:.0995254745475264,model:{taxon:"Saurolophus",label:"Saurolophus \xB7 textured animation",file:"./animated/saurolophus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/saurolophus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:7.026687320178098,pace:.6510022505754023,phase:4.343778978364254},{x:-132.8067067896488,z:-159.97069537312586,viewTime:51.75,score:5.732938183688505,heading:-2.854909376240462,model:{taxon:"Shantungosaurus",label:"Shantungosaurus \xB7 textured animation",file:"./animated/shantungosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/shantungosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:9.703785001431243,pace:1.1329760784004974,phase:6.070812299802812},{x:-88.82853975222967,z:-109.65810879961674,viewTime:53.25,score:31.490525473938433,heading:.35721585504740505,model:{taxon:"Tsintaosaurus",label:"Tsintaosaurus \xB7 textured animation",file:"./animated/tsintaosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/tsintaosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:5.11243058889886,pace:.8163247031639913,phase:2.164743867185432},{x:-73.83965775961066,z:-97.7610990314042,viewTime:53,score:10.539413847987753,heading:.3817262383711858,model:{taxon:"Gigantoraptor",label:"Gigantoraptor \xB7 textured animation",file:"./animated/gigantoraptor-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/gigantoraptor",animated:!0,cameraAzimuth:1.36},size:9.4554485589033,pace:.6766331670643013,phase:6.275087735597513},{x:-156.79535116550113,z:-148.30366217198326,viewTime:50.75,score:7.289386889344063,heading:-2.971163363215094,model:{taxon:"Ornithomimus",label:"Ornithomimus \xB7 textured animation",file:"./animated/ornithomimus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/ornithomimus",animated:!0,cameraAzimuth:1.36},size:6.070825710230565,pace:1.1750558590771107,phase:4.814094077678798},{x:-97.08722373573224,z:-155.5569997478404,viewTime:53.5,score:28.474293549543344,heading:-2.75999670854098,model:{taxon:"Struthiomimus",label:"Struthiomimus \xB7 textured animation",file:"./animated/struthiomimus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/struthiomimus",animated:!0,cameraAzimuth:1.36},size:6.633179050608305,pace:1.1804392297261075,phase:3.9325102093606596},{x:-115.59357371083502,z:-166.68287804467067,viewTime:52.5,score:6.576630621122644,heading:-2.7999810746392275,model:{taxon:"Camptosaurus",label:"Camptosaurus \xB7 textured animation",file:"./animated/camptosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/camptosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:6.803300714251236,pace:.6205299685901992,phase:2.6326014310337595},{x:-99.60318517140303,z:-169.85112064678918,viewTime:53.25,score:8.619077034499545,heading:-2.750713656008524,model:{taxon:"Einiosaurus",label:"Einiosaurus \xB7 textured animation",file:"./animated/einiosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/einiosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:6.87493036397791,pace:.9975308703939846,phase:4.359015170067081},{x:-54.37531889894139,z:-122.44513147151332,viewTime:54.5,score:31.273213776428346,heading:.45489471247483027,model:{taxon:"Olorotitan",label:"Olorotitan \xB7 textured animation",file:"./animated/olorotitan-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/olorotitan",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:10.271218785521341,pace:.8812339570806217,phase:.5933097760422331},{x:-75.48110002751538,z:-176.5292256605719,viewTime:54.75,score:9.370403343822748,heading:-2.6706217847928153,model:{taxon:"Psittacosaurus",label:"Psittacosaurus \xB7 textured animation",file:"./animated/psittacosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/psittacosaurus",animated:!0,cameraAzimuth:1.38,cameraDistance:4.15},size:8.52314397925511,pace:.8527269034268102,phase:5.204351595413725},{x:-33.49215025097898,z:-108.16231752760473,viewTime:54.25,score:10.530338190437543,heading:.488146267824654,model:{taxon:"Albertaceratops",source:"https://www.nhm.ac.uk/discover/dino-directory/albertaceratops.html",label:"Albertaceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/albertaceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:10.811692090443103,pace:1.007643157730854,phase:4.99723084587743},{x:-79.08232681692742,z:-162.09703630238835,viewTime:54.5,score:24.535827540484906,heading:-2.7017974882841056,model:{taxon:"Diabloceratops",source:"https://nhmu.utah.edu/diabloceratops-eatoni",label:"Diabloceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/diabloceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:6.372181590828404,pace:1.1836150036922846,phase:4.384833541837326},{x:-86.2507810196796,z:-94.96919949131242,viewTime:52.5,score:4.60996499076894,heading:.3505053874278624,model:{taxon:"Medusaceratops",source:"https://doi.org/10.1017/jpa.2017.62",label:"Medusaceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/medusaceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:8.423374760706793,pace:.6527803470953586,phase:.7243757689983549},{x:-27.942115332005304,z:-119.98965876350434,viewTime:54.75,score:6.449926267361155,heading:.5175311495948529,model:{taxon:"Nasutoceratops",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3730592/",label:"Nasutoceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/nasutoceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:6.682113722064969,pace:.6005583090332949,phase:4.9851239576397965},{x:-31.99842378137817,z:-139.30871150910858,viewTime:55.75,score:28.058753480466578,heading:.5359489542093617,model:{taxon:"Sinoceratops",source:"https://peerj.com/articles/17224/",label:"Sinoceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/sinoceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:5.295095480338205,pace:1.1821922469538548,phase:.4212727999087798},{x:-57.64666844030231,z:-109.2634186875247,viewTime:53.75,score:6.862178395039294,heading:.4315848526666512,model:{taxon:"Wendiceratops",source:"https://doi.org/10.1371/journal.pone.0130007",label:"Wendiceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/wendiceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:7.122117445162985,pace:1.1845936252437241,phase:3.6770558088937957},{x:-9.63935972682259,z:-117.41747437027165,viewTime:55.5,score:4.059936033639868,heading:.5589426957839441,model:{taxon:"Agujaceratops",source:"https://doi.org/10.1371/journal.pone.0012292",label:"Agujaceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/agujaceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:9.362961363862269,pace:.8570888324728914,phase:5.686258177991504},{x:-12.62519451380668,z:-141.98321501608555,viewTime:56.25,score:23.27353305330635,heading:.5920476643996873,model:{taxon:"Anchiceratops",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7278894/",label:"Anchiceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/anchiceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:9.331122297668117,pace:.9031931765690389,phase:5.2289047668147255},{x:-55.5465303075776,z:-93.36351688616227,viewTime:53.5,score:-2.446728758911215,heading:.4196173786373891,model:{taxon:"Arrhinoceratops",source:"https://academic.oup.com/zoolinnean/article-abstract/175/4/910/2449802",label:"Arrhinoceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/arrhinoceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:9.827795993318432,pace:1.1863177402102565,phase:.31596723993237735},{x:-46.100887440173814,z:-118.47666148510068,viewTime:54.25,score:4.681140315960114,heading:.47052772301276174,model:{taxon:"Coahuilaceratops",source:"https://www.eurekalert.org/news-releases/645354",label:"Coahuilaceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/coahuilaceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:10.668690995429642,pace:.9160356682699786,phase:4.919008096363077},{x:-27.854413610583556,z:-195.30011539697077,viewTime:57.5,score:50.71795934599283,heading:-2.480102003669642,model:{taxon:"Eotriceratops",source:"https://doi.org/10.1139/e07-011",label:"Eotriceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/eotriceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:6.778344127757009,pace:.5743545691603231,phase:2.249083464336756},{x:13.689948772333143,z:-156.00526245425857,viewTime:57,score:28.261223794310162,heading:.6916158031729553,model:{taxon:"Regaliceratops",source:"https://nhmu.utah.edu/sites/default/files/trail-resource/New%20Horned%20Dinosaur%20.pdf",label:"Regaliceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/regaliceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:10.088239475393493,pace:1.11579575179494,phase:4.410339664098269},{x:12.841854846520015,z:-130.94341807594895,viewTime:56.25,score:8.924707439074737,heading:.6379088199989845,model:{taxon:"Spiclypeus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4871577/",label:"Spiclypeus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/spiclypeus-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:6.840019525101525,pace:1.1215138120248414,phase:1.4055490188726631},{x:-42.76626420877953,z:-134.58178405692829,viewTime:55.5,score:18.734851099269093,heading:.5005349997800739,model:{taxon:"Utahceratops",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2929175/",label:"Utahceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/utahceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:7.680116244468081,pace:.9698325922880031,phase:3.9437295560514825},{x:30.590618969206325,z:-163.9921105930402,viewTime:57.5,score:14.341630315116785,heading:.7755033326629996,model:{taxon:"Vagaceratops",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2929175/",label:"Vagaceratops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/vagaceratops-atlas.glb",cameraAzimuth:1.01,cameraDistance:4.38,animated:!0},size:5.967023307552154,pace:.5890616824366589,phase:5.079125450807871},{x:-18.08496565048001,z:-217.97214577148415,viewTime:57.5,score:8.122048077546966,heading:-2.332837184031409,model:{taxon:"Borealopelta",source:"https://doi.org/10.1016/j.cub.2017.06.071",label:"Borealopelta \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/borealopelta-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:5.840533170194249,pace:.9055186431531184,phase:4.750108680430172},{x:20.398284025352712,z:-183.49616666621762,viewTime:58.5,score:29.216914808597224,heading:.819674056838675,model:{taxon:"Dacentrurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",label:"Dacentrurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/dacentrurus-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:7.0741330638338695,pace:.9369650785323758,phase:1.3761972249726317},{x:-1.6027511617041235,z:-139.34261870527416,viewTime:56.25,score:8.706421966821008,heading:.6164039309974825,model:{taxon:"Edmontonia",source:"https://www.nhm.ac.uk/discover/dino-directory/edmontonia.html",label:"Edmontonia \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/edmontonia-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:5.171144152365741,pace:.7084821666347125,phase:2.2141939567401496},{x:-17.257356573588254,z:-127.93497446664183,viewTime:55.5,score:8.090682978692167,heading:.5562965971934402,model:{taxon:"Gargoyleosaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/gargoyleosaurus.html",label:"Gargoyleosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/gargoyleosaurus-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:8.745345172512316,pace:.9892036645858753,phase:2.550048778388704},{x:43.043969381348504,z:-192.1347646965079,viewTime:58.5,score:28.701453854412893,heading:.9360365760485846,model:{taxon:"Gastonia",source:"https://www.nhm.ac.uk/discover/dino-directory/gastonia.html",label:"Gastonia \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/gastonia-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:5.7033883419353515,pace:1.050252730295142,phase:5.96960298638295},{x:48.912063632421656,z:-174.15776120933776,viewTime:58.25,score:10.56847205264275,heading:.8859767916940806,model:{taxon:"Gigantspinosaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",label:"Gigantspinosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/gigantspinosaurus-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:8.96331364083835,pace:1.0894779845548328,phase:4.922513191981522},{x:69.53719459048817,z:-191.64689559500954,viewTime:58.75,score:11.900190845921767,heading:.9925622419248987,model:{taxon:"Hesperosaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",label:"Hesperosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/hesperosaurus-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:6.455438555276487,pace:.9045656781279832,phase:6.160457207175888},{x:5.7427383929131,z:-234.54634979061558,viewTime:59.75,score:34.6515418388465,heading:-2.1444903239555657,model:{taxon:"Huayangosaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",label:"Huayangosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/huayangosaurus-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:5.623377129879373,pace:.666990804894158,phase:4.817767938275553},{x:65.68465291811157,z:-210.32043015972732,viewTime:59.75,score:15.382702473329635,heading:1.0330280511366334,model:{taxon:"Hungarosaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7936564/",label:"Hungarosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/hungarosaurus-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:5.824978803371778,pace:.7932869460684515,phase:4.9299078288035405},{x:26.92548281837672,z:-166.53883875835467,viewTime:57.5,score:4.048008978060302,heading:.7701025919402528,model:{taxon:"Kunbarrasaurus",source:"https://doi.org/10.7717/peerj.1475",label:"Kunbarrasaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/kunbarrasaurus-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:8.778315669114818,pace:1.0112495550787572,phase:2.288142576448412},{x:-4.481326110721659,z:-220.77251183766413,viewTime:59,score:19.087312067107703,heading:-2.238803965044903,model:{taxon:"Minmi",source:"https://australian.museum/learn/dinosaurs/fact-sheets/minmi-paravertebra/",label:"Minmi \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/minmi-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:9.100163645358407,pace:.8552905885851033,phase:1.9903067046060074},{x:62.02712597901278,z:-214.5349272119396,viewTime:60,score:4.302971777714781,heading:1.0374889418922715,model:{taxon:"Pinacosaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4580109/",label:"Pinacosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/pinacosaurus-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:9.79057002555055,pace:.6918876141913644,phase:1.8621518873577534},{x:58.18803460324297,z:-191.82300025369372,viewTime:59,score:3.745677301875661,heading:.9710402859961363,model:{taxon:"Saichania",source:"https://doi.org/10.1002/ar.25205",label:"Saichania \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/saichania-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:9.32988772236422,pace:.7020325150098871,phase:1.4272762580708154},{x:66.4917502672455,z:-239.1844360479696,viewTime:60.75,score:29.274394137601618,heading:1.0797079738556816,model:{taxon:"Sauropelta",source:"https://www.nhm.ac.uk/discover/dino-directory/sauropelta.html",label:"Sauropelta \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/sauropelta-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:9.134424470874364,pace:.9121611330170709,phase:.8939407639924428},{x:91.30718520805169,z:-224.38404504782486,viewTime:60,score:11.226961025286782,heading:1.078266804488081,model:{taxon:"Scolosaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4580109/",label:"Scolosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/scolosaurus-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:9.273586048031575,pace:1.1615297714890405,phase:1.3561192147572008},{x:77.58568679436584,z:-241.65131026023974,viewTime:60.5,score:10.824529423178994,heading:1.0858713554679482,model:{taxon:"Tarchia",source:"https://doi.org/10.1002/ar.25205",label:"Tarchia \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/tarchia-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:5.904246403253637,pace:.9679320836001353,phase:3.8246591953787377},{x:29.4754587213501,z:-272.66873188482106,viewTime:61.5,score:27.038695989146913,heading:-2.0533780245012947,model:{taxon:"Wuerhosaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",label:"Wuerhosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/wuerhosaurus-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:9.487558660577633,pace:1.0858305153455148,phase:6.059384157071939},{x:72.61720188989946,z:-216.00453120397788,viewTime:59.75,score:2.85911251091954,heading:1.0524728153634786,model:{taxon:"Zuul",source:"https://www.rom.on.ca/collections-research/rom-research/zuul-destroyer-shins",label:"Zuul \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/zuul-atlas.glb",cameraAzimuth:1.28,cameraDistance:4.38,animated:!0},size:5.905472067082883,pace:.7252918570058683,phase:5.345781906873886},{x:101.3042738877705,z:-243.60962370430485,viewTime:60.5,score:1.9323608837940203,heading:1.0887044995977972,model:{taxon:"Acristavus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4641681/",label:"Acristavus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/acristavus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:8.398512368627053,pace:.8136465420593595,phase:1.099952153435152},{x:78.98006094174943,z:-260.1756273002064,viewTime:61.25,score:22.6738493805352,heading:1.0873605591472213,model:{taxon:"Altirhinus",source:"https://doi.org/10.1371/journal.pone.0045712",label:"Altirhinus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/altirhinus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:10.239953038093518,pace:.5784058711516992,phase:4.5716263735599645},{x:70.47455319600746,z:-222.24434062934014,viewTime:60.25,score:2.8929870541384113,heading:1.060973028556107,model:{taxon:"Amurosaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3724916/",label:"Amurosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/amurosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:9.681353589574428,pace:1.066223982514566,phase:6.106078695155449},{x:83.39028768990619,z:-249.3351274833351,viewTime:60.75,score:8.12136811218133,heading:1.088933183774071,model:{taxon:"Arenysaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3724916/",label:"Arenysaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/arenysaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:7.723464206166682,pace:1.1527602827201462,phase:5.026726019521232},{x:43.402424361493836,z:-303.74296025036455,viewTime:62.75,score:34.90915188261986,heading:-2.078453405101452,model:{taxon:"Augustynolophus",source:"https://open-paleo.org/genus/augustynolophus/",label:"Augustynolophus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/augustynolophus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:7.381504658329504,pace:.7716049934191688,phase:2.848446204486383},{x:34.4004718519163,z:-315.37785683604807,viewTime:62.25,score:4.217771251949675,heading:-2.0893414239071975,model:{taxon:"Bactrosaurus",source:"https://doi.org/10.1371/journal.pone.0045712",label:"Bactrosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/bactrosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:8.746855255914852,pace:1.1400784174348928,phase:5.053659936855571},{x:93.08234785658762,z:-270.5166264853371,viewTime:61.5,score:12.26819823449879,heading:1.0717533348628627,model:{taxon:"Brachylophosaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4641681/",label:"Brachylophosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/brachylophosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:5.7309955187447486,pace:.8265517512547377,phase:.27662991031184514},{x:87.23986878705819,z:-294.9159444692905,viewTime:63.5,score:32.42358263743925,heading:1.0298494542182455,model:{taxon:"Eolambia",source:"https://doi.org/10.1371/journal.pone.0045712",label:"Eolambia \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/eolambia-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:6.78414369028178,pace:.884881623936326,phase:1.802695761285737},{x:114.70959547383018,z:-281.42687937122594,viewTime:62.25,score:8.538401947148007,heading:1.0208083367547787,model:{taxon:"Fukuisaurus",source:"https://doi.org/10.1371/journal.pone.0176896",label:"Fukuisaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/fukuisaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:6.930895124394738,pace:.6351472516584181,phase:.5491899023866881},{x:41.41925164675846,z:-328.10969740578946,viewTime:62.75,score:7.606911346528598,heading:-2.1249951691386784,model:{taxon:"Gryposaurus",source:"https://doi.org/10.1111/j.1096-3642.2007.00349.x",label:"Gryposaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/gryposaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:7.224703115374723,pace:.9422229806588803,phase:.6132261545307682},{x:65.91072222848814,z:-330.96457618230846,viewTime:63.75,score:31.864457683414106,heading:-2.179644253032569,model:{taxon:"Hypacrosaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3724916/",label:"Hypacrosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/hypacrosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:5.627437811301206,pace:.5631407034819859,phase:5.982462281201338},{x:45.18400231739621,z:-353.7409881146964,viewTime:63,score:10.134370477379898,heading:-2.2058777480785006,model:{taxon:"Kerberosaurus",source:"https://open-paleo.org/genus/kerberosaurus/",label:"Kerberosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/kerberosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:5.989803555305116,pace:.767566425926998,phase:4.891936019708134},{x:36.059587459154535,z:-326.22206657944804,viewTime:62.5,score:-4.474837895823107,heading:-2.1129834236345504,model:{taxon:"Kritosaurus",source:"https://open-paleo.org/genus/kritosaurus/",label:"Kritosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/kritosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:6.3979499284760095,pace:1.1223355245723723,phase:2.3626756398382422},{x:101.47745769976054,z:-308.62115762723715,viewTime:63.75,score:25.488820288999,heading:.9516613415778732,model:{taxon:"Mantellisaurus",source:"https://doi.org/10.1371/journal.pone.0045712",label:"Mantellisaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/mantellisaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:7.933460774311243,pace:.6069343396546174,phase:5.573476112474349},{x:62.665475194927765,z:-346.106337540066,viewTime:63.5,score:15.169653901129792,heading:-2.2248033533128053,model:{taxon:"Muttaburrasaurus",source:"https://open-paleo.org/genus/muttaburrasaurus/",label:"Muttaburrasaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/muttaburrasaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:7.499850212538149,pace:.6157780940564408,phase:3.395256265823139},{x:68.28447243208296,z:-353.638213679869,viewTime:63.75,score:8.475271547349843,heading:-2.271023059337357,model:{taxon:"Probactrosaurus",source:"https://doi.org/10.1371/journal.pone.0045712",label:"Probactrosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/probactrosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:6.575614491969645,pace:.930974844179582,phase:3.778044059939809},{x:109.61037746656743,z:-318.81386357749625,viewTime:64.25,score:17.077078053908735,heading:.8705695942524364,model:{taxon:"Prosaurolophus",source:"https://open-paleo.org/genus/prosaurolophus/",label:"Prosaurolophus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/prosaurolophus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:10.173777971183881,pace:1.1275265765239055,phase:2.6262481487940526},{x:117.88186260269518,z:-311.8436812183508,viewTime:63.5,score:6.8282842839411835,heading:.8705695942524364,model:{taxon:"Telmatosaurus",source:"https://open-paleo.org/genus/telmatosaurus/",label:"Telmatosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/telmatosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:6.312246760331618,pace:.7144603837608884,phase:.5281647079743762},{x:53.21827007642813,z:-340.50881598385195,viewTime:63.25,score:5.594319016955895,heading:-2.181857651874055,model:{taxon:"Tethyshadros",source:"https://doi.org/10.13130/2039-4942/14075",label:"Tethyshadros \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/tethyshadros-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:10.200156153339776,pace:1.040261277220725,phase:1.8971263469958102},{x:79.96136088317658,z:-343.79837953254867,viewTime:64.75,score:21.637118752112798,heading:-2.271023059337357,model:{taxon:"Wulagasaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3724916/",label:"Wulagasaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/wulagasaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:8.27710910017413,pace:.985600556979989,phase:4.13223544256973},{x:116.00099422344555,z:-302.86588632576047,viewTime:63.25,score:2.5757394377297813,heading:.9290782458227677,model:{taxon:"Homalocephale",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3260247/",label:"Homalocephale \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/homalocephale-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:9.979263523346162,pace:.6040778664677874,phase:3.1370046204683693},{x:55.463618048981424,z:-364.44204051139525,viewTime:63.75,score:.32435776918750303,heading:-2.271023059337357,model:{taxon:"Prenocephale",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3260247/",label:"Prenocephale \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/prenocephale-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:10.311974009062396,pace:.6264374851169123,phase:1.0141994839936952},{x:73.30301884782727,z:-336.0133915658781,viewTime:64.5,score:16.501304890467047,heading:-2.2172805332678815,model:{taxon:"Stegoceras",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3126802/",label:"Stegoceras \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/stegoceras-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:6.17336501495447,pace:.6431035173037345,phase:.5615869603510557},{x:124.01764948546693,z:-400.2182404186477,viewTime:67,score:63.611578601069965,heading:-2.386970773549554,model:{taxon:"Coelophysis",label:"Coelophysis \xB7 textured animation",file:"./animated/coelophysis-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/coelophysis",animated:!0},size:5.674236303602811,pace:.6503912192067219,phase:2.68656501542794},{x:167.68226205975083,z:-361.36845444336154,viewTime:66.75,score:47.72173006691403,heading:.7433310536846142,model:{taxon:"Dilophosaurus",label:"Dilophosaurus \xB7 textured animation",file:"./animated/dilophosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/dilophosaurus",animated:!0},size:5.397328183622449,pace:.9774640535211803,phase:5.881124622435376},{x:72.84517587656431,z:-381.6793064205057,viewTime:64.25,score:40.09993276326343,heading:-2.326408184577202,model:{taxon:"Guanlong",label:"Guanlong \xB7 textured animation",file:"./animated/guanlong-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/guanlong",animated:!0},size:10.274448222931824,pace:.9769320006689214,phase:4.260177749800374},{x:196.68915250221744,z:-452.85837060817624,viewTime:70.25,score:59.07690226069731,heading:-2.724426161562696,model:{taxon:"Herrerasaurus",label:"Herrerasaurus \xB7 textured animation",file:"./animated/herrerasaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/herrerasaurus",animated:!0},size:8.789179736748338,pace:1.02317773001123,phase:5.005783710710009},{x:140.51139654433902,z:-442.1187923774115,viewTime:68,score:34.29846113104606,heading:-2.4826342793973835,model:{taxon:"Oviraptor",label:"Oviraptor \xB7 textured animation",file:"./animated/oviraptor-dinosaur-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/oviraptor-dinosaur",animated:!0,cameraAzimuth:1.36},size:5.3704361200361745,pace:.9353738091505875,phase:2.221619345625973},{x:218.29149879453715,z:-379.3690065659324,viewTime:68.5,score:35.9226889469541,heading:.5222690714281393,model:{taxon:"Velociraptor",label:"Velociraptor \xB7 textured animation",file:"./animated/feathered-velociraptor-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/feathered-velociraptor",animated:!0,cameraAzimuth:1.36},size:7.33787741749984,pace:1.0356551762888557,phase:4.1002504717987405},{x:274.0958028698189,z:-459.0308922968736,viewTime:73,score:52.07159328139472,heading:3.060294084132459,model:{taxon:"Deinonychus",label:"Deinonychus \xB7 textured animation",file:"./animated/deinonychus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/deinonychus",animated:!0,cameraAzimuth:1.85},size:8.136038401651604,pace:.9995919781360499,phase:2.991359801068465},{x:229.70446147140447,z:-483.8790194148853,viewTime:71,score:22.888118144765663,heading:-3.004894042144424,model:{taxon:"Eoraptor",label:"Eoraptor \xB7 textured animation",file:"./animated/eoraptor-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/eoraptor",animated:!0},size:6.425489795874455,pace:1.0461180285677985,phase:2.4102888992358973},{x:306.4212319798537,z:-390.6984441391593,viewTime:74.25,score:41.51971986505721,heading:-.398546652434936,model:{taxon:"Ornitholestes",label:"Ornitholestes \xB7 textured animation",file:"./animated/ornitholestes-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/ornitholestes",animated:!0},size:7.723769458578317,pace:.680358603046625,phase:1.8052033007805364},{x:373.1325269363236,z:-421.11532310140285,viewTime:76.25,score:63.40066295699827,heading:2.1993853419668072,model:{taxon:"Utahraptor",label:"Utahraptor \xB7 textured animation",file:"./animated/utahraptor-dinosaur-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/utahraptor-dinosaur",animated:!0},size:10.535922871902585,pace:.7372479836811181,phase:2.554834777797647},{x:334.1113671947755,z:-460.8762678044651,viewTime:74.75,score:50.7683938998645,heading:2.7542576454746426,model:{taxon:"Sinosauropteryx",label:"Sinosauropteryx \xB7 textured animation",file:"./animated/sinosauropteryx-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/sinosauropteryx",animated:!0,cameraAzimuth:1.36},size:10.826346357098373,pace:.9118497664156167,phase:.5386599913450557},{x:334.28179819819223,z:-355.4678680490026,viewTime:77.5,score:34.50468383314113,heading:-1.4200485023472955,model:{taxon:"Archaeopteryx",label:"Archaeopteryx \xB7 textured animation",file:"./animated/archaeopteryx-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/archaeopteryx",animated:!0,cameraAzimuth:1.22},size:9.064511505464907,pace:.8313254128202971,phase:3.2237766170874655},{x:389.87791570392534,z:-335.37933557791473,viewTime:79.5,score:52.33843432661287,heading:1.5865271358583446,model:{taxon:"Microraptor",label:"Microraptor \xB7 textured animation",file:"./animated/microraptor-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/microraptor",animated:!0,cameraAzimuth:1.22},size:8.470499238055481,pace:.8082380775682396,phase:1.29795349819592},{x:415.23440091670716,z:-400.58043461062744,viewTime:76.75,score:25.658339057739994,heading:1.8883878337796807,model:{taxon:"Deltadromeus",source:"https://repository.si.edu/bitstream/handle/10088/7641/paleo_Carrano_Sampson_08a.pdf",label:"Deltadromeus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/deltadromeus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:9.321122507666587,pace:.78890495997166,phase:5.588875622737192},{x:419.5788454562254,z:-274.5946871453038,viewTime:80,score:21.52978342948272,heading:1.3338241780308482,model:{taxon:"Eotyrannus",source:"https://doi.org/10.7717/peerj.12727",label:"Eotyrannus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/eotyrannus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:10.529033331775281,pace:.7248476867789577,phase:2.9990401173730388},{x:340.63859812034235,z:-270.8255559859863,viewTime:81.75,score:51.076921041039775,heading:-2.101701542394278,model:{taxon:"Elaphrosaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/elaphrosaurus.html",label:"Elaphrosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/elaphrosaurus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:10.936333950332482,pace:1.097068996196731,phase:1.206369838214588},{x:374.5261056464336,z:-233.26255255513004,viewTime:82.25,score:38.26419060665837,heading:.9536224783966514,model:{taxon:"Limusaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6021374/",label:"Limusaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/limusaurus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:6.4063546381294145,pace:.9425079576292774,phase:.3580374577200998},{x:298.19496036936584,z:-262.0579299293396,viewTime:82.75,score:13.685840431600594,heading:-2.2922543301596963,model:{taxon:"Masiakasaurus",source:"https://www.nature.com/articles/35054046",label:"Masiakasaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/masiakasaurus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:10.084747105516726,pace:.7339124485234607,phase:3.331048827668474},{x:324.52494239780555,z:-192.91113053645876,viewTime:84.75,score:62.67033383696289,heading:.8027013614409668,model:{taxon:"Pelecanimimus",source:"https://academic.oup.com/zoolinnean/article-abstract/194/2/553/6271061",label:"Pelecanimimus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/pelecanimimus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:7.84015732195985,pace:.9514566086039851,phase:4.070555760243384},{x:276.4177469881606,z:-228.78959800434097,viewTime:84.5,score:21.361031823115322,heading:-2.3386746387034467,model:{taxon:"Proceratosaurus",source:"https://doi.org/10.1111/j.1096-3642.2009.00591.x",label:"Proceratosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/proceratosaurus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:10.566896033240482,pace:.6707254370430746,phase:5.673944592806969},{x:226.47761188839138,z:-191.59817787370116,viewTime:86.5,score:42.662445400044156,heading:-2.1996165585591565,model:{taxon:"Anzu",source:"https://doi.org/10.1371/journal.pone.0092022",label:"Anzu \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/anzu-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:6.364188867955818,pace:.6429212864168221,phase:.6839124639278542},{x:279.5133707814309,z:-142.9842476957936,viewTime:87.75,score:58.90155701819723,heading:1.004900426359919,model:{taxon:"Bambiraptor",source:"https://www.amnh.org/exhibitions/dinosaurs-ancient-fossils/bambiraptor",label:"Bambiraptor \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/bambiraptor-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:9.434638782906404,pace:.8875893523763807,phase:1.7622877958803556},{x:258.48589664414624,z:-211.48598634373306,viewTime:85.25,score:12.119067723098288,heading:-2.3120127857048733,model:{taxon:"Dromaeosaurus",source:"https://open-paleo.org/genus/dromaeosaurus/",label:"Dromaeosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/dromaeosaurus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:8.641228782376857,pace:.5597057538330774,phase:3.2274197408610514},{x:240.3870212037668,z:-148.49543824868226,viewTime:88.5,score:65.91387162094131,heading:-2.0325219630632247,model:{taxon:"Albertosaurus",label:"Albertosaurus \xB7 textured animation",file:"./animated/albertosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/albertosaurus",animated:!0},size:5.674236303602811,pace:.6503912192067219,phase:5.186529244081256},{x:213.02808962843986,z:-126.2600799258004,viewTime:88.75,score:36.388641872897125,heading:-1.9194238427858492,model:{taxon:"Carnotaurus",label:"Carnotaurus \xB7 textured animation",file:"./animated/carnotaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/carnotaurus",animated:!0,cameraAzimuth:1.46},size:5.397328183622449,pace:.9774640535211803,phase:5.893521305366979},{x:284.8941558493185,z:-123.46354496252707,viewTime:87.75,score:42.56151710149251,heading:1.122023735369097,model:{taxon:"Carcharodontosaurus",label:"Carcharodontosaurus \xB7 textured animation",file:"./animated/carcharodontosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/carcharodontosaurus",animated:!0},size:10.274448222931824,pace:.9769320006689214,phase:2.293150039315054},{x:258.0124334439651,z:-72.73357759847825,viewTime:90.5,score:57.76935207015885,heading:1.3113646223989461,model:{taxon:"Ceratosaurus",label:"Ceratosaurus \xB7 textured animation",file:"./animated/ceratosaurus-dinosaur-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/ceratosaurus-dinosaur",animated:!0},size:8.789179736748338,pace:1.02317773001123,phase:4.939427788548076},{x:192.23327033231158,z:-127.67211874820518,viewTime:88.75,score:7.011726266654184,heading:-1.9029219384111602,model:{taxon:"Giganotosaurus",label:"Giganotosaurus \xB7 textured animation",file:"./animated/giganotosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/giganotosaurus",animated:!0},size:5.3704361200361745,pace:.9353738091505875,phase:1.880605026393635},{x:198.54713091895005,z:-77.4696325036461,viewTime:90.5,score:50.269004719206,heading:-1.8223683144943934,model:{taxon:"Gorgosaurus",label:"Gorgosaurus \xB7 textured animation",file:"./animated/gorgosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/gorgosaurus",animated:!0},size:7.33787741749984,pace:1.0356551762888557,phase:4.277597429708535},{x:260.498146962229,z:-101.09206283697316,viewTime:89.75,score:33.48400465269751,heading:1.2483596232176155,model:{taxon:"Majungasaurus",label:"Majungasaurus \xB7 textured animation",file:"./animated/majungasaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/majungasaurus",animated:!0},size:8.136038401651604,pace:.9995919781360499,phase:6.193199804513635},{x:265.2197125791051,z:-45.69528041698776,viewTime:91,score:19.67785585635902,heading:1.31745521240036,model:{taxon:"Tyrannosaurus rex",label:"Tyrannosaurus rex \xB7 textured animation",file:"./animated/tyrannosaurus-rex-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/tyrannosaurus-rex",animated:!0,cameraAzimuth:1.3},size:6.425489795874455,pace:1.0461180285677985,phase:4.974618161339783},{x:183.31670651290688,z:-44.83519016604956,viewTime:92,score:30.266676557705487,heading:-1.8614244036808938,model:{taxon:"Yutyrannus",label:"Yutyrannus \xB7 textured animation",file:"./animated/yutyrannus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/yutyrannus",animated:!0},size:7.723769458578317,pace:.680358603046625,phase:5.980052392128356},{x:240.5190460250522,z:-7.312922316817717,viewTime:92.75,score:47.710286690277144,heading:1.2259061884669071,model:{taxon:"Allosaurus",label:"Allosaurus \xB7 textured animation",file:"./animated/allosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/allosaurus",animated:!0,cameraAzimuth:1.68},size:10.535922871902585,pace:.7372479836811181,phase:5.372766889100997},{x:253.85684280439665,z:-17.28781553793371,viewTime:92.25,score:9.496086824917,heading:1.2589963386866,model:{taxon:"Cryolophosaurus",label:"Cryolophosaurus \xB7 textured animation",file:"./animated/cryolophosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/cryolophosaurus",animated:!0},size:10.826346357098373,pace:.9118497664156167,phase:2.3969561353699085},{x:176.98432308426882,z:-9.919864104468726,viewTime:93.75,score:33.472937347774696,heading:-1.9299646170809632,model:{taxon:"Daspletosaurus",label:"Daspletosaurus \xB7 textured animation",file:"./animated/daspletosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/daspletosaurus",animated:!0},size:9.064511505464907,pace:.8313254128202971,phase:6.006498150688922},{x:227.53151422754868,z:24.248763242166103,viewTime:94,score:35.659335364760075,heading:1.2261872054033187,model:{taxon:"Mapusaurus",label:"Mapusaurus \xB7 textured animation",file:"./animated/mapusaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/mapusaurus",animated:!0,cameraAzimuth:1.7},size:8.470499238055481,pace:.8082380775682396,phase:5.130326926160552},{x:162.05020319076112,z:9.252076403239764,viewTime:94.5,score:14.321142728309225,heading:-1.899777981633126,model:{taxon:"Tarbosaurus",label:"Tarbosaurus \xB7 textured animation",file:"./animated/tarbosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/tarbosaurus",animated:!0},size:9.321122507666587,pace:.78890495997166,phase:3.538570717776742},{x:181.0544199557964,z:-29.607461921144143,viewTime:92.75,score:10.225385540829976,heading:-1.9139436153552298,model:{taxon:"Nanotyrannus",label:"Nanotyrannus \xB7 textured animation",file:"./animated/nanotyrannus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/nanotyrannus",animated:!0,cameraAzimuth:1.36},size:10.529033331775281,pace:.7248476867789577,phase:4.650471215089804},{x:169.21271867535717,z:38.83327658170552,viewTime:95.5,score:33.81399370241322,heading:-1.8072062653596006,model:{taxon:"Acrocanthosaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/acrocanthosaurus.html",label:"Acrocanthosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/acrocanthosaurus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:10.936333950332482,pace:1.097068996196731,phase:4.708653894151928},{x:226.60154753368178,z:51.69844780522059,viewTime:95,score:25.424769421658773,heading:1.3280787675840258,model:{taxon:"Afrovenator",source:"https://www.nhm.ac.uk/discover/dino-directory/afrovenator.html",label:"Afrovenator \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/afrovenator-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:6.4063546381294145,pace:.9425079576292774,phase:5.497218097633367},{x:148.36755477555226,z:46.33812781775991,viewTime:95.75,score:8.793733009737048,heading:-1.7463647411783336,model:{taxon:"Alioramus",source:"https://www.biodiversitylibrary.org/page/62194637",label:"Alioramus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/alioramus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:10.084747105516726,pace:.7339124485234607,phase:6.24091629971719},{x:168.67633967414687,z:80.043425588616,viewTime:97,score:45.55191029830935,heading:-1.5023022291002164,model:{taxon:"Aucasaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6021374/",label:"Aucasaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/aucasaurus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:7.84015732195985,pace:.9514566086039851,phase:1.7066127600944978},{x:228.6739264347037,z:80.27464725671531,viewTime:96,score:19.262357931034916,heading:1.7704080894970833,model:{taxon:"Concavenator",source:"https://pubmed.ncbi.nlm.nih.gov/20829793/",label:"Concavenator \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/concavenator-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:10.566896033240482,pace:.6707254370430746,phase:3.36110293783994},{x:141.62694669692416,z:119.58886415916423,viewTime:97.5,score:30.473449019609212,heading:-1.2045240725490955,model:{taxon:"Eocarcharia",source:"https://doi.org/10.4202/app.2008.0102",label:"Eocarcharia \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/eocarcharia-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:6.364188867955818,pace:.6429212864168221,phase:2.526234619674834},{x:177.31470248420248,z:121.37607370636255,viewTime:98.25,score:41.20870577634925,heading:-1.0841853530910952,model:{taxon:"Lythronax",source:"https://doi.org/10.1371/journal.pone.0079420",label:"Lythronax \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/lythronax-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:9.434638782906404,pace:.8875893523763807,phase:5.332098650955997},{x:159.57782481860878,z:115.0275438201139,viewTime:97.5,score:13.992981060066949,heading:-1.186771186003919,model:{taxon:"Maip",source:"https://doi.org/10.1038/s41598-022-09272-z",label:"Maip \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/maip-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:8.641228782376857,pace:.5597057538330774,phase:3.3435789099624107},{x:177.81410557589658,z:155.85019020854133,viewTime:98.75,score:23.73821101959093,heading:-.9313722333502577,model:{taxon:"Megalosaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/megalosaurus.html",label:"Megalosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/megalosaurus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:9.181101827867678,pace:.6285500396144926,phase:2.2402219115832285},{x:240.13472531956305,z:121.05439908537744,viewTime:99.25,score:43.89132467775419,heading:2.244873274197986,model:{taxon:"Megaraptor",source:"https://doi.org/10.1098/rspb.2008.0504",label:"Megaraptor \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/megaraptor-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:9.476036633233889,pace:1.1661621825500332,phase:3.267053922389514},{x:233.9356574903767,z:102.63473623547746,viewTime:98.5,score:16.06157825535189,heading:2.154639010966613,model:{taxon:"Monolophosaurus",source:"https://doi.org/10.1111/j.1096-3642.2009.00563.x",label:"Monolophosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/monolophosaurus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:7.026687320178098,pace:.6510022505754023,phase:3.530334324686481},{x:136.07454115182347,z:235.26468250307556,viewTime:113.75,score:12.281487268117884,heading:-.866406089693739,model:{taxon:"Neovenator",source:"https://www.nhm.ac.uk/discover/dino-directory/neovenator.html",label:"Neovenator \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/neovenator-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:9.703785001431243,pace:1.1329760784004974,phase:6.267288636425156},{x:222.02872760070161,z:176.1274966610694,viewTime:100.5,score:51.94245357463933,heading:-.8696147494511361,model:{taxon:"Rajasaurus",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6021374/",label:"Rajasaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/rajasaurus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:5.11243058889886,pace:.8163247031639913,phase:3.375384376547758},{x:278.45028287307775,z:141.25382523511342,viewTime:100.25,score:27.412265070947498,heading:2.2582460574734378,model:{taxon:"Rugops",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8930818/",label:"Rugops \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/rugops-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:9.4554485589033,pace:.6766331670643013,phase:5.283315652560803},{x:193.65024856851048,z:189.6982169225231,viewTime:99.75,score:14.728330036087211,heading:-.865984615975734,model:{taxon:"Sinraptor",source:"https://www.nhm.ac.uk/discover/dino-directory/sinraptor.html",label:"Sinraptor \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/sinraptor-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:6.070825710230565,pace:1.1750558590771107,phase:1.704090113621861},{x:208.199843470415,z:152.8120837938169,viewTime:100,score:35.8767763974181,heading:-.88543497043205,model:{taxon:"Skorpiovenator",source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8930818/",label:"Skorpiovenator \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/skorpiovenator-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:6.633179050608305,pace:1.1804392297261075,phase:2.1717745708081724},{x:159.98782977264472,z:254.711454770118,viewTime:112.75,score:16.66090415244037,heading:-.9958066531098115,model:{taxon:"Teratophoneus",source:"https://doi.org/10.1371/journal.pone.0079420",label:"Teratophoneus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/teratophoneus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:6.803300714251236,pace:.6205299685901992,phase:.7540993125203929},{x:233.49512488811624,z:207.07646117970506,viewTime:101.5,score:29.77392866044013,heading:-.9958066531098115,model:{taxon:"Torvosaurus",source:"https://doi.org/10.1371/journal.pone.0088905",label:"Torvosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/torvosaurus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:6.87493036397791,pace:.9975308703939846,phase:.6843396991867747},{x:254.3583755387726,z:154.034911923883,viewTime:101.5,score:28.7836933024406,heading:2.2674388979450644,model:{taxon:"Yangchuanosaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/yangchuanosaurus.html",label:"Yangchuanosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/yangchuanosaurus-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:10.271218785521341,pace:.8812339570806217,phase:.7994442266895069},{x:310.17960256861755,z:217.72740058186278,viewTime:104,score:64.41582807653428,heading:2.173150524357831,model:{taxon:"Baryonyx",label:"Baryonyx \xB7 textured animation",file:"./animated/baryonyx-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/baryonyx",animated:!0},size:5.674236303602811,pace:.6503912192067219,phase:5.745630548140464},{x:260.02676259378,z:257.0748348022003,viewTime:104,score:53.9046186423433,heading:-.9787958673997923,model:{taxon:"Spinosaurus",label:"Spinosaurus \xB7 textured animation",file:"./animated/spinosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/spinosaurus",animated:!0,cameraAzimuth:1.55},size:5.397328183622449,pace:.9774640535211803,phase:.3893394024174538},{x:343.3508411596255,z:272.68394128158883,viewTime:105.75,score:59.41270811332796,heading:1.5845937787150803,model:{taxon:"Suchomimus",label:"Suchomimus \xB7 textured animation",file:"./animated/suchomimus-dinosaur-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/suchomimus-dinosaur",animated:!0},size:10.274448222931824,pace:.9769320006689214,phase:3.8917843033060597},{x:258.89364127282136,z:329.3236768445564,viewTime:108.5,score:67.64238990015875,heading:.22646247046102821,model:{taxon:"Deinocheirus",label:"Deinocheirus \xB7 textured animation",file:"./animated/deinocheirus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/deinocheirus",animated:!0,cameraAzimuth:1.36},size:8.789179736748338,pace:1.02317773001123,phase:5.16443800556107},{x:202.64747866835708,z:346.4850709283792,viewTime:110,score:57.08134884546435,heading:-.04398291457826629,model:{taxon:"Australovenator",source:"https://museum.wa.gov.au/explore/dinosaur-discovery/australovenator/index.html",label:"Australovenator \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/australovenator-atlas.glb",cameraAzimuth:1.34,cameraDistance:4.38,animated:!0},size:5.3704361200361745,pace:.9353738091505875,phase:5.882438957296984},{x:213.61730839635274,z:159.64557612514722,viewTime:100.25,score:55.69644683747423,heading:3.0654203439419736,model:{taxon:"Lurdusaurus",source:"https://www.nhm.ac.uk/discover/dino-directory/lurdusaurus.html",label:"Lurdusaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/lurdusaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:7.33787741749984,pace:1.0356551762888557,phase:.36860609435766584},{x:161.9705995459245,z:276.84577260119846,viewTime:112.75,score:65.51247607325143,heading:2.6738377648312555,model:{taxon:"Ouranosaurus",source:"https://open-paleo.org/reference/bertozzo2017a/",label:"Ouranosaurus \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/ouranosaurus-atlas.glb",cameraAzimuth:1.32,cameraDistance:4.38,animated:!0},size:8.136038401651604,pace:.9995919781360499,phase:5.50801843967668},{model:{taxon:"Elasmosaurus",label:"Elasmosaurus \xB7 marine reptile \xB7 textured animation",file:"./animated/elasmosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/elasmosaurus",animated:!0,marine:!0,cameraAzimuth:1.33,cameraDistance:4.75},marine:!0,size:8.049006118052603,orbit:{phase:5.971919281723091,rx:14.839633628136653,rz:12.78344542367995,rate:.18519858275994555,encounter:117.1775408925765,cos:-.7256380535542686,sin:-.6880766056435668,depth:2.6468025785342615,keel:3.98},x:64.38889251750167,z:273.6223808562851,phase:5.634283418748445,pace:.8485157009889371},{model:{taxon:"Ichthyosaurus",label:"Ichthyosaurus \xB7 marine reptile \xB7 textured animation",file:"./animated/ichthyosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/ichthyosaurus",animated:!0,marine:!0,cameraAzimuth:1.33,cameraDistance:4.05},marine:!0,size:8.612537843022437,orbit:{phase:5.025350110071938,rx:16.437048490279267,rz:9.019967848449596,rate:.14923291433756095,encounter:119.4566723159137,cos:-.39731652104188087,sin:-.9176816343957073,depth:3.4523331646096267,keel:1.45},x:7.72878148824701,z:250.4313743429174,phase:1.3121003082101983,pace:1.3039738397835754},{model:{taxon:"Kronosaurus",label:"Kronosaurus \xB7 marine reptile \xB7 textured animation",file:"./animated/kronosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/kronosaurus",animated:!0,marine:!0,cameraAzimuth:1.33,cameraDistance:4.05},marine:!0,size:7.596525635730359,orbit:{phase:3.6743235185057914,rx:13.502443056568154,rz:8.075680917332647,rate:.15961063017597915,encounter:120.63064331610227,cos:-.5972191288364327,sin:-.8020781209781578,depth:3.2478788444573,keel:1.45},x:-33.255137421659605,z:233.95618953646382,phase:1.6157183523090006,pace:.8592458620783873},{model:{taxon:"Liopleurodon",label:"Liopleurodon \xB7 marine reptile \xB7 textured animation",file:"./animated/liopleurodon-marine-reptile-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/liopleurodon-marine-reptile",animated:!0,marine:!0,cameraAzimuth:1.33,cameraDistance:4.05},marine:!0,size:4.262284008786082,orbit:{phase:3.0746513680508403,rx:14.300289648668695,rz:13.1216857242689,rate:.1608940325453368,encounter:121.33943805625697,cos:-.8475452751390242,sin:-.5307230978481299,depth:3.47045374918911,keel:1.45},x:-60.69041255865013,z:237.7475091374889,phase:4.73428226437356,pace:.9007222705334424},{model:{taxon:"Mosasaurus",label:"Mosasaurus \xB7 marine reptile \xB7 textured animation",file:"./animated/mosasaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/mosasaurus",animated:!0,marine:!0,cameraAzimuth:1.33,cameraDistance:4.05},marine:!0,size:5.937172435846151,orbit:{phase:.5697584101190237,rx:12.685165761366079,rz:11.802679294065456,rate:-.1662537986777088,encounter:122.55359852951547,cos:-.9660782958805629,sin:-.25824934894111073,depth:3.334323134805818,keel:1.45},x:-64.45145253760045,z:211.60414219584644,phase:3.1702699503314533,pace:1.1003145460272208},{model:{taxon:"Plesiosaurus",label:"Plesiosaurus \xB7 marine reptile \xB7 textured animation",file:"./animated/plesiosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/plesiosaurus",animated:!0,marine:!0,cameraAzimuth:1.33,cameraDistance:4.05},marine:!0,size:8.261548754293472,orbit:{phase:1.2706224664801735,rx:17.983554573349465,rz:11.370285035663983,rate:-.17249208882191305,encounter:123.19421291850543,cos:-.43212788755398396,sin:-.9018123356874929,depth:2.6014388033758586,keel:2.67},x:-96.59344074059679,z:211.28544433634548,phase:3.5368475385708398,pace:.7461074244929478},{model:{taxon:"Pliosaurus",label:"Pliosaurus \xB7 marine reptile \xB7 textured animation",file:"./animated/pliosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/pliosaurus",animated:!0,marine:!0,cameraAzimuth:1.33,cameraDistance:4.05},marine:!0,size:4.107985382019251,orbit:{phase:6.237876562799946,rx:20.27187527876049,rz:11.155021462025616,rate:.17621808807499473,encounter:123.9634637078292,cos:-.9399626753895917,sin:-.3412772609982111,depth:3.3940884866205305,keel:1.45},x:-100.46440392361878,z:235.48865568352258,phase:.23467364074480918,pace:.7846386118110967},{model:{taxon:"Shonisaurus",label:"Shonisaurus \xB7 marine reptile \xB7 textured animation",file:"./animated/shonisaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/shonisaurus",animated:!0,marine:!0,cameraAzimuth:1.33,cameraDistance:4.05},marine:!0,size:6.735295451457205,orbit:{phase:2.7663086935979337,rx:12.936630142241484,rz:12.747411090982496,rate:.16135954401313257,encounter:123.28786628232814,cos:-.9600210131468601,sin:.2799279448652391,depth:3.0765233614725003,keel:1.45},x:-112.2498851076606,z:243.0117920164997,phase:3.541391000555697,pace:1.1256438656756655},{model:{taxon:"Tylosaurus",label:"Tylosaurus \xB7 marine reptile \xB7 textured animation",file:"./animated/tylosaurus-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/tylosaurus",animated:!0,marine:!0,cameraAzimuth:1.33,cameraDistance:4.05},marine:!0,size:4.693633160772151,orbit:{phase:3.6394438097687756,rx:15.378729062817001,rz:9.122902550596336,rate:.144956976346788,encounter:124.30100795038271,cos:-.8215454172107652,sin:-.5701430763062809,depth:2.9419362634896973,keel:1.45},x:-138.02009169834074,z:216.8074128606673,phase:4.260734011050888,pace:1.3050280915452823}],s=n.filter(g=>!ab.includes(g.model.taxon)),r=[{model:{taxon:"Archaeopteryx",label:"Archaeopteryx \xB7 textured animation",file:"./animated/archaeopteryx-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/archaeopteryx",animated:!0,cameraAzimuth:1.22},encounter:33,rx:48.32277246523881,rz:28.839079749624943,phase:5.422588247689132,rate:-.18001543137779663,size:2.666706492281082,pace:1.168572345127177,x:-603.1604832852703,z:23.175317227891984,altitude:48.25055766984637,score:18.863106729699417},{model:{taxon:"Microraptor",label:"Microraptor \xB7 textured animation",file:"./animated/microraptor-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/microraptor",animated:!0,cameraAzimuth:1.22},encounter:33,rx:44.76301791979495,rz:37.188103500171565,phase:6.127280642404512,rate:-.1655814106154503,size:3.505559065934494,pace:1.1856267966300948,x:-611.3637258530778,z:1.2846692653113854,altitude:53.982751337331635,score:15.866063728662994},{model:{taxon:"Archaeopteryx",label:"Archaeopteryx \xB7 textured animation",file:"./animated/archaeopteryx-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/archaeopteryx",animated:!0,cameraAzimuth:1.22},encounter:33,rx:52.070851122261956,rz:29.810224633807593,phase:2.8720615687782383,rate:.179259737178254,size:2.794328734518058,pace:1.2123857111488179,x:-542.284530133319,z:-39.59579765665482,altitude:51.22455421477257,score:5.85501067553974},{model:{taxon:"Microraptor",label:"Microraptor \xB7 textured animation",file:"./animated/microraptor-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/microraptor",animated:!0,cameraAzimuth:1.22},encounter:67,rx:52.37242344745482,rz:26.652385751804104,phase:.3674375036468864,rate:-.16585945609302144,size:3.056688986585141,pace:1.0911497860083728,x:96.85377315755613,z:-373.13311034819753,altitude:84.21374191908752,score:15.817151223724105},{model:{taxon:"Archaeopteryx",label:"Archaeopteryx \xB7 textured animation",file:"./animated/archaeopteryx-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/archaeopteryx",animated:!0,cameraAzimuth:1.22},encounter:67,rx:37.555171855405206,rz:36.72626986946125,phase:.9738707486199911,rate:-.13396553917886195,size:2.8732192134906653,pace:1.2615378330865497,x:129.8355160395193,z:-401.79188628694743,altitude:87.70384272399646,score:16.226373031807693},{model:{taxon:"Microraptor",label:"Microraptor \xB7 textured animation",file:"./animated/microraptor-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/microraptor",animated:!0,cameraAzimuth:1.22},encounter:67,rx:44.093171122076456,rz:39.08348878592369,phase:5.878193089193821,rate:-.16773904179541205,size:2.7922801385491764,pace:1.2474572036472638,x:92.34766051364136,z:-335.1004695296826,altitude:94.17336242591036,score:10.018053463079102},{model:{taxon:"Archaeopteryx",label:"Archaeopteryx \xB7 textured animation",file:"./animated/archaeopteryx-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/archaeopteryx",animated:!0,cameraAzimuth:1.22},encounter:147,rx:44.91220804309705,rz:27.370102633634815,phase:6.262413781345018,rate:-.16011259466155936,size:3.3120309685335085,pace:1.368944811341862,x:-338.3908046012864,z:-252.24653838883873,altitude:141.73494424013862,score:16.947816779040085},{model:{taxon:"Microraptor",label:"Microraptor \xB7 textured animation",file:"./animated/microraptor-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/microraptor",animated:!0,cameraAzimuth:1.22},encounter:147,rx:52.294140785961645,rz:22.849790498803486,phase:4.951583310325778,rate:.1795450131013854,size:2.6795920038628536,pace:1.1927018110864083,x:-331.34707775619665,z:-257.8413226374393,altitude:151.4685594395336,score:19.179400438106953},{model:{taxon:"Archaeopteryx",label:"Archaeopteryx \xB7 textured animation",file:"./animated/archaeopteryx-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/archaeopteryx",animated:!0,cameraAzimuth:1.22},encounter:147,rx:49.67887003908618,rz:25.82246782812581,phase:4.597644408675562,rate:.15230491634063584,size:2.6008651834705234,pace:1.1318549999723473,x:-312.5765237795163,z:-268.2489685495699,altitude:150.7088824482411,score:17.95965813781165}],a,o=new Map,c=new Map,l=s.filter(g=>g.marine),u=Math.floor(wf(X0.find(([g])=>g==="lagoon")[1])*xn),h=new Map,d=new hs().setDRACOLoader(new Su().setDecoderPath("../vendor/draco/")),f=s.filter((g,_)=>!g.marine&&_%2===0).map(g=>[g.x,g.z,8,9]);for(let g=.13;g<.86;g+=.0065){let _=Bs.getPointAt(g);_.y-V0(_.x,_.z)<31&&f.push([_.x,_.z,17,17])}async function x(g){let{model:_}=g,{scene:E,animations:P}=await d.loadAsync(new URL(_.file.replace("./animated/","./live-models/"),import.meta.url).href),D=new qt().setFromObject(E),C=D.getSize(new I),R=new Ke;R.name=_.taxon;let N=Math.max(C.x,C.y,C.z);E.getObjectByName("neck_lower")&&E.getObjectByName("fore_right_lower")&&await D0(E,N,_.file);let U=g.size/N;E.scale.setScalar(U),g.browsing&&E.scale.set(g.size*.14/C.x,us.height/C.y,g.size/C.z),E.position.y=g.marine||g.encounter!==void 0?-D.getCenter(new I).y*U:-D.min.y*E.scale.y,_.taxon==="Elasmosaurus"&&(E.position.y+=.35),R.add(E);let F=E.updateMatrixWorld;E.updateMatrixWorld=function(ne){this.visible&&F.call(this,ne)},R.visible=!1;let H={value:1},O=g.encounter!==void 0,G=!g.marine&&!O?hb():null;G&&i.add(G.mesh),E.traverse(ne=>{if(!ne.isMesh)return;ne.castShadow=!0,ne.receiveShadow=!0;let pe=ge=>{let ve=new On({map:ge.map,color:ge.color,side:ge.side,vertexColors:ge.vertexColors,alphaTest:ge.alphaTest});return ve.onBeforeCompile=Ye=>{Ye.uniforms.fade=H,Ye.fragmentShader=`uniform float fade;
`+Ye.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if(fade<1. && fract(dot(gl_FragCoord.xy,vec2(.43,.71)))>fade)discard;`)},ve};ne.material=Array.isArray(ne.material)?ne.material.map(pe):pe(ne.material)}),O&&I0(E,g.model.taxon,e,g.phase,H),i.add(R);let W=new Fi(E),Y=g.browsing&&P.find(ne=>ne.name==="Browse")||P.find(ne=>/^(walk|swim|flap|locomotion)$/i.test(ne.name))||P[0],Z=Y?W.clipAction(Y).play():null,Te=(O||g.marine)&&P.find(ne=>/^glide$/i.test(ne.name)),xe=Te?W.clipAction(Te).play():null,Ne=(ne,pe)=>pb(g,ne,pe),Q=G&&!g.browsing?x0(E,R,{mixer:W,clip:Y,size:g.size,pace:g.pace,phase:g.phase,steer:Ne,sampleGround:_r}):null,ye=(g.model.taxon==="Elasmosaurus"?[["neck_0",.56],["neck_1",.27],["head",-.31]]:g.model.taxon==="Plesiosaurus"?[["neck_base",.23],["neck_middle",.11],["head",-.13]]:[]).map(([ne,pe])=>[E.getObjectByName(ne),pe]).filter(([ne])=>ne),ce=g.marine?E.getObjectByName("trunk"):null,se=g.marine?E.getObjectByName("head"):null,be=0;if(ce&&se){R.updateMatrixWorld(!0),se.getWorldPosition(Wi);let ne=ce.getWorldPosition(new I);Wi.sub(ne),be=Math.atan2(Wi.x,Wi.z)*.72}let Ve=Math.max(.65,C.x*U*.52),X=Math.max(.9,C.z*U*.34);o.set(g,{frame:R,mixer:W,visibility:H,flap:Z,glide:xe,shadow:G,contactWidth:Ve,contactLength:X,steer:Ne,walk:Q,headingCorrection:be,body:E,neck:ye})}async function y(g,_,E,P){P||await(a??=Promise.all(r.map(x)));let D=E?[E]:[g-1,g,g+1,g+2].map(Y=>Y>xn&&_?_(Y,new I):Bs.getPointAt(un(Y/xn,0,1))),C=new Map,R=Y=>{if(!C.has(Y)){let Z=1/0;for(let Te of D){let xe=Y.x-Te.x,Ne=Y.z-Te.z;Z=Math.min(Z,xe*xe+Ne*Ne)}C.set(Y,Math.sqrt(Z))}return C.get(Y)},N=s.filter(Y=>R(Y)<(Y.marine?181:234)),U=P&&(E?G0(E.x,E.z)<1.6:g>=u-9&&g<=u+10),F=E?.watch,H=F?s.filter(Y=>Y.browsing):U?l:[],O=Y=>{let Z=Y.viewTime-g;return!E&&Z>=-1.5&&Z<=5?-200+Math.abs(Z-1)*20+R(Y)*.25:R(Y)},G=F?H:P?[...H,...N.filter(Y=>!H.includes(Y)).sort((Y,Z)=>O(Y)-O(Z)).slice(0,5)]:N;for(let[Y,{frame:Z,mixer:Te,shadow:xe,body:Ne}]of o)!F&&Y.encounter!==void 0||G.includes(Y)||!F&&P&&Z.visible&&Ne.visible&&R(Y)<260||(Te.stopAllAction(),i.remove(Z),xe&&(i.remove(xe.mesh),xe.mesh.geometry.dispose(),xe.mesh.material.dispose()),fb(Z),o.delete(Y));let W=(F?H:P?[...G,...r.filter(Y=>Math.abs(Y.encounter-g)<17||R(Y)<210)]:G).filter(Y=>!o.has(Y)&&Date.now()>=(h.get(Y)??0));if(P){let Y=[];for(let Z of W){if(c.has(Z))continue;if(c.size>=(U&&Z.marine?12:6))break;let Te=x(Z).then(()=>{o.get(Z).arrival=0,h.delete(Z)}).catch(xe=>{h.set(Z,Date.now()+15e3),console.warn("Tour model will retry:",Z.model.taxon,xe)}).finally(()=>c.delete(Z));c.set(Z,Te),Y.push(Te)}await Promise.all(Y);return}for(let Y=0;Y<W.length;Y+=6)await Promise.all(W.slice(Y,Y+6).map(x))}let m,p=new Cs,b=new He,M=new mn;function v(g,_,E=!1){E&&(_.updateMatrixWorld(),p.setFromProjectionMatrix(b.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)));let P=m===void 0?0:Math.min(.1,Math.abs(g-m));m=g,e.value=g;for(let[D,C]of o){let{frame:R,mixer:N,visibility:U,flap:F,glide:H,shadow:O,contactWidth:G,contactLength:W,steer:Y,walk:Z,headingCorrection:Te,body:xe,neck:Ne}=C;C.arrival!==void 0&&(C.arrival=Math.min(1,C.arrival+P/1.35));let Q=Ae.smoothstep(C.arrival??1,0,1);if(D.encounter!==void 0){if(Mf(D,g,R.position),E&&(M.center.copy(R.position),M.radius=D.size*2+4,xe.visible=p.intersectsSphere(M),!xe.visible)){R.visible=R.position.distanceToSquared(_.position)<44100;continue}let be=.22;Mf(D,g-be,bf),Mf(D,g+be,ko),U0.copy(ko).sub(bf).multiplyScalar(.5/be),ko.add(bf).addScaledVector(R.position,-2).multiplyScalar(1/(be*be));let{x:Ve,y:X,z:ne}=U0,pe=Math.hypot(Ve,ne),ge=(Ve*ko.z-ne*ko.x)/Math.max(pe,.1),ve=un(Math.atan2(ge,9.81),-.47,.47),Ye=D.model.taxon==="Archaeopteryx",Ze=Math.sin(g*(Ye?1.16:.84)+D.phase)+.22*Math.sin(g*2.73+D.phase*.57),tt=un(X/4,-.09,.26),nt=un(Ae.smoothstep(Ze,Ye?-.28:.1,.61)+tt,0,1),B=.022*Math.sin(g*8.5+D.phase)*nt;R.rotation.set(-Math.atan2(X,pe)+B,Math.atan2(Ve,ne),ve,"YXZ"),H&&F&&(H.setEffectiveWeight(1-nt),F.setEffectiveWeight(nt));let gt=D.pace*(Ye?1.38:1.18);N.setTime(g*gt+D.phase+.057*Math.sin(g*2.7+D.phase)),U.value=Q*(1-Ae.smoothstep(R.position.distanceTo(_.position),140,210)),R.visible=U.value>0;continue}let{marine:te,phase:ye,pace:ce}=D;if(E&&!te){Y(g,R.position),R.position.y=_r(R.position.x,R.position.z),M.center.copy(R.position),M.radius=D.size*1.5+5;let be=R.position.distanceTo(_.position);if(xe.visible=be<192&&p.intersectsSphere(M),!xe.visible){U.value=Q*(1-Ae.smoothstep(be,140,192)),R.visible=U.value>0,O&&(O.mesh.visible=!1);continue}}if(te){if(H0(D,g,R.position),E&&(M.center.copy(R.position),M.radius=D.size*1.5+4,xe.visible=R.position.distanceToSquared(_.position)<8100&&p.intersectsSphere(M),!xe.visible)){R.visible=R.position.distanceToSquared(_.position)<8100;continue}H0(D,g+.075,Wi).sub(R.position);let{rate:be,encounter:Ve}=D.orbit,X=-Math.atan2(Wi.y,Math.hypot(Wi.x,Wi.z)),ne=Math.sign(be)*.125+.035*Math.sin(g*ce*2.1+ye);R.rotation.set(Ae.clamp(X,-.26,.26),Math.atan2(Wi.x,Wi.z)-Te,ne,"YXZ");let pe=Ae.smoothstep(Math.sin((g-Ve)*.92+ye),-.72,.48);if(H&&F){let ge=.37+.63*pe;H.setEffectiveWeight(1-ge),F.setEffectiveWeight(ge)}N.setTime(g*ce+ye),ub(xe,Ne,g,ye)}else Z&&(!E||R.position.distanceToSquared(_.position)<2025)?Z(g):(R.rotation.y=Y(g,R.position),R.position.y=_r(R.position.x,R.position.z),N.setTime(g*ce+ye));if(D.browsing&&!C.cycle){let be=xe.getObjectByName("head");be&&be.rotateX(vu(g*.12%1)*.35)}let se=R.position.distanceTo(_.position);if(U.value=Q*(1-Ae.smoothstep(se,te?55:140,te?90:192)),R.visible=U.value>0,O){let be=.53*U.value*(1-Ae.smoothstep(se,92,133));be>.01?db(O,R,G,W,be):O.mesh.visible=!1}}}function w(g){let _=[];for(let{frame:P}of o.values())P.visible&&_.push(P);let E=g.intersectObjects(_,!0)[0];if(!E)return null;for(let P=E.object;P;P=P.parent)if(_.includes(P))return{name:P.name,distance:E.distance};return null}function S(g){return[...o.values()].filter(({frame:_})=>_.visible).sort((_,E)=>_.frame.position.distanceToSquared(g)-E.frame.position.distanceToSquared(g)).map(({frame:_})=>_.name)}return{gaps:f.map(g=>g.map(_=>_/Ft)),prepare:y,pose:v,pick:w,nearby:S,follow:rb,residentCount:n.length,flierCount:r.length}}Ht();var Eu=class extends go{constructor(e){super(e),this.type=tn}parse(e){let a=function(g,_){switch(g){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(_||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(_||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(_||""))}},h=function(g,_,E){_=_||1024;let D=g.pos,C=-1,R=0,N="",U=String.fromCharCode.apply(null,new Uint16Array(g.subarray(D,D+128)));for(;0>(C=U.indexOf(`
`))&&R<_&&D<g.byteLength;)N+=U,R+=U.length,D+=128,U=String.fromCharCode.apply(null,new Uint16Array(g.subarray(D,D+128)));return-1<C?(E!==!1&&(g.pos+=R+C+1),N+U.slice(0,C)):!1},d=function(g){let _=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,C=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,R={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},N,U;for((g.pos>=g.byteLength||!(N=h(g)))&&a(1,"no header found"),(U=N.match(_))||a(3,"bad initial token"),R.valid|=1,R.programtype=U[1],R.string+=N+`
`;N=h(g),N!==!1;){if(R.string+=N+`
`,N.charAt(0)==="#"){R.comments+=N+`
`;continue}if((U=N.match(E))&&(R.gamma=parseFloat(U[1])),(U=N.match(P))&&(R.exposure=parseFloat(U[1])),(U=N.match(D))&&(R.valid|=2,R.format=U[1]),(U=N.match(C))&&(R.valid|=4,R.height=parseInt(U[1],10),R.width=parseInt(U[2],10)),R.valid&2&&R.valid&4)break}return R.valid&2||a(3,"missing format specifier"),R.valid&4||a(3,"missing image size specifier"),R},f=function(g,_,E){let P=_;if(P<8||P>32767||g[0]!==2||g[1]!==2||g[2]&128)return new Uint8Array(g);P!==(g[2]<<8|g[3])&&a(3,"wrong scanline width");let D=new Uint8Array(4*_*E);D.length||a(4,"unable to allocate buffer space");let C=0,R=0,N=4*P,U=new Uint8Array(4),F=new Uint8Array(N),H=E;for(;H>0&&R<g.byteLength;){R+4>g.byteLength&&a(1),U[0]=g[R++],U[1]=g[R++],U[2]=g[R++],U[3]=g[R++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=P)&&a(3,"bad rgbe scanline format");let O=0,G;for(;O<N&&R<g.byteLength;){G=g[R++];let Y=G>128;if(Y&&(G-=128),(G===0||O+G>N)&&a(3,"bad scanline data"),Y){let Z=g[R++];for(let Te=0;Te<G;Te++)F[O++]=Z}else F.set(g.subarray(R,R+G),O),O+=G,R+=G}let W=P;for(let Y=0;Y<W;Y++){let Z=0;D[C]=F[Y+Z],Z+=P,D[C+1]=F[Y+Z],Z+=P,D[C+2]=F[Y+Z],Z+=P,D[C+3]=F[Y+Z],C+=4}H--}return D},x=function(g,_,E,P){let D=g[_+3],C=Math.pow(2,D-128)/255;E[P+0]=g[_+0]*C,E[P+1]=g[_+1]*C,E[P+2]=g[_+2]*C,E[P+3]=1},y=function(g,_,E,P){let D=g[_+3],C=Math.pow(2,D-128)/255;E[P+0]=Cn.toHalfFloat(Math.min(g[_+0]*C,65504)),E[P+1]=Cn.toHalfFloat(Math.min(g[_+1]*C,65504)),E[P+2]=Cn.toHalfFloat(Math.min(g[_+2]*C,65504)),E[P+3]=Cn.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),b=p.width,M=p.height,v=f(m.subarray(m.pos),b,M),w,S,A;switch(this.type){case Sn:A=v.length/4;let g=new Float32Array(A*4);for(let E=0;E<A;E++)x(v,E*4,g,E*4);w=g,S=Sn;break;case tn:A=v.length/4;let _=new Uint16Array(A*4);for(let E=0;E<A;E++)y(v,E*4,_,E*4);w=_,S=tn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:b,height:M,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:S,colorSpace:sn,minFilter:vt,magFilter:vt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};Ht();var Pn=(i,e=.8,t=0)=>new rt({color:i,roughness:e,metalness:t}),Z0=Pn(11248523),Af=Pn(6380104),qi=Pn(3426889,.59,.32),Ef=Pn(8021841),mb=Pn(4220266,.51,.36),Xi=Pn(14272932,.69,.08),K0=Pn(2840932,.28,.32),J0=Pn(6515286),gb=Pn(12093783,.55,.25),$0=new rt({color:16764805,emissive:15963975,emissiveIntensity:.64}),Q0=new Un(1,1,1),xb=new Gt(1,1,1,9),yb=new I(0,1,0);function pt(i,e,t,n,s,r,a,o){let c=new Ue(Q0,o);return c.position.set(e,t,n),c.scale.set(s,r,a),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function li(i,[e,t,n],[s,r,a],o,c,l=!1){let u=new I(s-e,r-t,a-n),h=new Ue(l?xb:Q0,c);return h.position.set((e+s)*.5,(t+r)*.5,(n+a)*.5),h.quaternion.setFromUnitVectors(yb,u.clone().normalize()),h.scale.set(o,u.length(),o),h.castShadow=!0,h.receiveShadow=!0,i.add(h),h}function vb(i,e){let t=[],n=[],s=[];for(let u of[Cd,Pd,xu]){let h=Id(u),d=Math.ceil(h.getLength()/1.1),f=t.length/3,x=5;for(let y=0;y<=d;y++){let m=h.getPointAt(y/d),p=h.getTangentAt(y/d);for(let b=0;b<x;b++){let M=b/(x-1),v=(M-.5)*(u===xu?4.7:6),w=m.x+p.z*v,S=m.z-p.x*v;t.push(w,wt(w,S)+.17,S),s.push(M,y/d);let A=f+y*x+b;y&&b&&n.push(A-x-1,A-x,A-1,A-x,A,A-1)}}}let r=new et;r.setAttribute("position",new Fe(t,3)),r.setAttribute("uv",new Fe(s,2)),r.setIndex(n),r.computeVertexNormals();let a=e(new rt({color:8552294,roughness:.98,side:St}),8.2,.66),o=a.onBeforeCompile.bind(a),c=a.customProgramCacheKey();a.customProgramCacheKey=()=>c+":road-tracks",a.onBeforeCompile=u=>{o(u),u.vertexShader=`varying float roadAcross;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
roadAcross=uv.x;`),u.fragmentShader=`varying float roadAcross;
`+u.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      float patches=grain(texturePoint*.61);
      float lateral=abs(roadAcross-.5+(patches-.5)*.10);
      float ruts=1.-smoothstep(.028,.087,abs(lateral-.178));
      float verge=smoothstep(.32,.50,lateral+(patches-.5)*.13);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.65,.62,.54),ruts*(.30+patches*.44));
      diffuseColor.rgb*=mix(vec3(1.),vec3(.68,.80,.56),verge*.77);
      roughnessFactor-=ruts*.15;
    `)};let l=new Ue(r,a);l.receiveShadow=!0,i.add(l)}function _b(i){let e=i(Z0.clone(),7.8,.37),t=e.onBeforeCompile.bind(e),n=e.customProgramCacheKey();return e.customProgramCacheKey=()=>n+":bridge-pier",e.onBeforeCompile=s=>{t(s),s.vertexShader=`varying float pierHeight;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pierHeight=position.y+.5;`),s.fragmentShader=`varying float pierHeight;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      vec3 p=texturePoint;
      float runoff=grain(p*vec3(5.5,.20,5.5));
      float spots=grain(p*2.3);
      float staining=smoothstep(.43,.79,runoff)*(.34+.66*spots);
      float base=1.-smoothstep(.08,.35+spots*.24,pierHeight);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.48,.49,.42),staining*.62);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.062,.077,.042),base*(.34+.58*spots)*.76);
      roughnessFactor=mix(roughnessFactor,.56,base*.47);
    `)},e}function bb(i,e){let[t,n]=xr,s=new I(n[0]-t[0],0,n[1]-t[1]),r=s.length(),a=new Ke;a.name="Eastern River Crossing",a.position.set(t[0],0,t[1]),a.rotation.y=Math.atan2(-s.z,s.x),i.add(a);let o=wt(...t)+.25,c=wt(...n)+.35,l=d=>Ae.lerp(o,c,d/r)+1.2*Math.sin(Math.PI*d/r),u=_b(e),h=e(J0.clone(),5.4,.52);for(let d=0;d<16;d++){let f=d/16*r,x=(d+1)/16*r,y=(f+x)*.5,m=pt(a,y,l(y)-.4,0,x-f+.07,.79,6.25,h);m.rotation.z=Math.atan2(l(x)-l(f),x-f);for(let p of[-1,1])li(a,[f,l(f)+1.03,p*3],[x,l(x)+1.03,p*3],.16,qi),li(a,[f,l(f)+.23,p*3],[x,l(x)+.23,p*3],.11,qi),pt(a,f,l(f)+.54,p*3,.19,1.09,.19,qi);if(d%2===0){let p=l(f),b=t[0]+s.x*f/r,M=t[1]+s.z*f/r;for(let v of[-1,1]){let w=v*2,S=wt(b-s.z/r*w,M+s.x/r*w)-.6,A=p-S-.35;A>.25&&pt(a,f,S+A*.5,w,.9,A,1,u)}pt(a,f,p-.87,0,1.23,.48,5.45,u)}d%4===0&&pt(a,f+.4,l(f)+.01,0,1.85,.022,.1,Xi)}}function eg(i,e,t,n,s){let r=e*.5,a=t*.5,o=[-r,n,-a,0,n+s,-a,-r,n,a,0,n+s,a,r,n,-a,r,n,a],c=new et;c.setAttribute("position",new Fe(o,3)),c.setIndex([0,2,1,1,2,3,1,3,4,4,3,5]),c.computeVertexNormals();let l=new Ue(c,mb);l.castShadow=!0,l.receiveShadow=!0,i.add(l),li(i,[-r,n,-a],[-r,n,a],.24,Xi),li(i,[r,n,-a],[r,n,a],.24,Xi),li(i,[0,n+s,-a],[0,n+s,a],.15,qi,!0);for(let u of[-a,a])li(i,[-r,n,u],[0,n+s,u],.23,Xi),li(i,[0,n+s,u],[r,n,u],.23,Xi)}function Tf(i,e,t,n,s,r,a){let o=new Ke;o.position.set(e,0,t),o.rotation.y=n,i.add(o),pt(o,0,.17,0,s+.4,.33,r+.4,Xi),pt(o,0,a*.5,0,s*.89,a,r*.79,Af);for(let c of[-1,1]){pt(o,0,a*.58,c*r*.405,s*.89,a*.53,.12,K0);for(let l=-s*.43;l<=s*.45;l+=2.25)pt(o,l,a*.56,c*r*.423,.17,a*.91,.2,Xi);pt(o,c*s*.45,a*.56,0,.12,a*.5,r*.72,K0),pt(o,0,a*.94,c*r*.42,s*.95,.22,.32,Xi)}eg(o,s+2.4,r+2,a+.28,1.35)}function Mb(i){let{x:e,z:t}=h0.station,n=Math.max(...[[e-18,t],[e+15,t],[e,t-14],[e,t+13]].map(r=>wt(...r)))+.4,s=new Ke;s.name="Central Lagoon Visitor Station",s.position.set(e,n,t),s.rotation.y=Math.PI-.12,i.add(s),pt(s,0,-.55,0,42,1.1,25,Z0),pt(s,0,-.14,-15,28,.34,7,Ef);for(let r of[-17,-8,8,17])for(let a of[-10,10]){let o=s.rotation.y,c=e+r*Math.cos(o)+a*Math.sin(o),l=t-r*Math.sin(o)+a*Math.cos(o),u=wt(c,l)-.55-n,h=-u;h>.1&&pt(s,r,u*.5,a,1.33,h,1.33,Af)}Tf(s,-10,0,-.13,15.5,14.5,4.35),Tf(s,11,1.8,.18,15,12.3,4.04),Tf(s,0,1,0,9.5,9.3,5.2);for(let r of[-1,1]){for(let a of[-13,-7,0,7,13])pt(s,a,.61,r*12.25,.18,1.23,.18,qi),a!==13&&li(s,[a,.97,r*12.25],[a+6,.97,r*12.25],.1,qi);pt(s,r*12.5,.38,-10.6,2.6,.78,.79,gb)}for(let r of[-12,0,12])pt(s,r,1.82,-17.7,.19,3.63,.19,qi),pt(s,r,3.63,-17.7,.94,.22,.38,$0)}function Sb(i){let e=new Ke;e.name="Southwest Arrival Pier",e.position.set(-234,4.1,210),e.rotation.y=.17,i.add(e),pt(e,-22.5,-.18,0,49,.45,7.5,Ef),pt(e,-45,-.12,0,10.4,.46,16.4,Ef);for(let s=-46;s<=0;s+=6.55)for(let r of[-1,1]){let a=e.position.x+s*Math.cos(.17),o=e.position.z-s*Math.sin(.17)+3.2*r,c=wt(a,o)-.5-e.position.y;li(e,[s,c,3.2*r],[s,.17,3.2*r],.3,Af,!0),pt(e,s,.48,r*3.46,.21,.97,.21,qi),s<-7&&li(e,[s,.9,r*3.46],[s+6.55,.9,r*3.46],.12,qi)}let t=pt(e,7,2.35,0,18,.44,7.2,J0);t.rotation.z=.28;let n=new Ke;n.position.set(-43,0,0),e.add(n);for(let s of[-3,3])for(let r of[-3,3])pt(n,s,1.6,r,.26,3.2,.26,qi);eg(n,7.8,8.2,3.21,1.1);for(let s of[-6.6,6.6])pt(e,-47.6,.38,s,.7,.77,.68,$0)}function tg(i,e){vb(i,e),bb(i,e),Mb(i),Sb(i)}function ng(i,e,t,n=wb){let s=new Ke;s.name="Saurian Safari front gate",s.rotation.y=Math.PI/2;let r=Us.x*e,a=Us.z*e,o=-1/0;for(let g=-9;g<=38;g+=2)for(let _=-10;_<=10;_+=2)o=Math.max(o,wt((r+g)/e,(a+_)/e));o+=.24,s.position.set(r,o,a),i.add(s);let c=t(Pn(5326911,.98),5.4,.72),l=t(Pn(7629400,.93),3.6,.51),u=t(Pn(5855047,.94),4.7,.96),h=Pn(3354153,.84),d=[4797736,5651242,6440243,4732712,5850937].map(g=>t(Pn(g,.88),8.2,.46)),f=Pn(3354667,.55,.55);pt(s,0,-3,14.5,19,5.6,47,l),pt(s,0,-.095,14.5,18.85,.19,46.8,u);let x=new Qt([new I(0,0,-8.5),...gu.map(([g,_])=>new I((Us.z-_)*e,0,(g-Us.x)*e))]),y=[],m=[],p=7;for(let g=0;g<=60;g++){let _=g/60,E=x.getPoint(_),P=x.getTangent(_),D=Ae.lerp(4.6,2.9,_);for(let C=0;C<p;C++){let R=D*(2*C/(p-1)-1),N=E.x+P.z*R,U=E.z-P.x*R,F=wt((r+U)/e,(a-N)/e)-o;y.push(N,Ae.lerp(.012,F+.2,Ae.smoothstep(_,0,.49)),U);let H=g*p+C;g&&C&&m.push(H-p-1,H-p,H-1,H-p,H,H-1)}}let b=new et;b.setAttribute("position",new Fe(y,3)),b.setIndex(m),b.computeVertexNormals();let M=new Ue(b,u);M.receiveShadow=!0,s.add(M);for(let g of[-1,1]){pt(s,g*8.85,.045,14,.105,.09,44,Xi);for(let D=0;D<7;D++){let C=3.45-D*.2,R=pt(s,g*(8.55-D*.1),D*1.82+.9,-.1,C,1.82,3.4-D*.17,D===0?h:c);R.rotation.y=g*.024}pt(s,g*7.95,12.77,-.1,2.24,.46,2.32,l);let _=[g*8.9,0,-.43],E=8,P=[.65,1.5,2.35,3.2,4.05,4.9,5.75,6.6,7.55];for(let D=0;D<14;D++){let C=g*(11+D*3.15),R=-.43+Math.max(0,D-5)*(g<0?3.65:-1.2),U=wt((r+R)/e,(a-C)/e)-o;pt(s,C,U+E*.5,R,.32,E,.41,f);for(let F of P)li(s,[_[0],_[1]+F,_[2]],[C,U+F,R],.038,f,!0),pt(s,C,U+F,R+.2,.4,.14,.18,Xi);_=[C,U,R]}}pt(s,0,9.83,-.11,14.5,1.28,1.45,c),n(s);let v=[-1,1].map(g=>{let _=new Ke;_.name=g<0?"Left gate leaf":"Right gate leaf",_.position.set(g*7.06,0,.02),s.add(_);for(let E=0;E<13;E++){let P=8.34+E%3*.035;pt(_,-g*(E+.5)*.54,P*.5+.2,0,.526,P,.36,d[(E*7+g+6)%d.length])}for(let E of[.52,4.1,8.32])pt(_,-g*3.49,E,.24,7,.25,.22,d[0]);li(_,[-g*.26,.7,.24],[-g*6.74,7.99,.24],.28,d[2]);for(let E of[1.25,4.6,7.45])pt(_,-g*.36,E,.33,.77,.17,.13,f),pt(_,-g*.07,E,.27,.22,.68,.28,f);return _}),w=[],S=new rt({color:16749649,emissive:16730389,emissiveIntensity:2.1,roughness:.83}),A=new to(.15,1,7);for(let g of[-1,1])for(let _ of[3.5,6.1,11.55]){let E=g*(8.62-_*.048);pt(s,E,_,1.7,.32,.48,.39,f);let P=new Ue(A,S);P.position.set(E,_+.35,1.89),P.rotation.z=g*.12,s.add(P),w.push(P)}return{x:r,y:o,z:a,pose(g,_){v.forEach((E,P)=>{E.rotation.y=(P===0?1:-1)*_*1.49}),w.forEach((E,P)=>{E.scale.y=.43+.08*Math.sin(g*13.2+P*2.4)})}}}function wb(i){let e=document.createElement("canvas");e.width=1024,e.height=256;let t=e.getContext("2d");t.fillStyle="#241d19",t.fillRect(0,0,1024,256),t.strokeStyle="#ad7857",t.lineWidth=8,t.strokeRect(14,14,996,228),t.textAlign="center",t.textBaseline="middle";for(let[r,a,o]of[["SAURIAN",104,112],["SAFARI",186,88]])t.font="900 "+o+"px Georgia, serif",t.strokeStyle="#ffe2a2",t.lineWidth=5,t.strokeText(r,512,a),t.fillStyle="#c84d28",t.fillText(r,512,a);let n=new ss(e);n.colorSpace=Pt;let s=new Ue(new gn(9.8,2.45),new rt({map:n,roughness:.81,emissive:10708289,emissiveMap:n,emissiveIntensity:.11}));s.position.set(0,10.05,.68),i.add(s)}Ht();var Zn=Math.round(36*Ft/1.28),Tb=Zn+6.05,sg=Zn+10,ig=Zn+5.4,Au=1.16*2.05,Eb=Au/2.05;function Ab(i,e,t,n,s,r,a){let o=Ae.clamp(r/a,0,1),c=o*o,l=c*o;return i.copy(e).multiplyScalar(2*l-3*c+1).addScaledVector(n,(l-2*c+o)*a).addScaledVector(t,3*c-2*l).addScaledVector(s,(l-c)*a)}function rg(i,e,t,n){let s=new Bt,r=new ut;e(t-.08,s,r);let a=r.position.clone(),o=s.position.clone();e(t,s,r);let c=r.position.clone(),l=r.rotation.clone(),u=s.position.clone().sub(c),h=c.clone().sub(a).multiplyScalar(1/.08),d=s.position.clone().sub(o).multiplyScalar(1/.08).sub(h),f=s.getWorldDirection(new I).multiplyScalar(u.length()+12).add(u),x=new I(i.x+19,i.y+Au,i.z),y=new I(i.x+63,i.y+23,i.z),m=(U,F,H)=>new I(U*n/1.28,F,H*n/1.28),p=new Qt([c,c.clone().addScaledVector(h,2.2),m(65,c.y-7,-441),m(201,c.y-40,-506),m(358,i.y+151,-485),m(466,i.y+104,-413),m(476,i.y+78,-337),new I(417*n/1.28,i.y+56,i.z+4),new I(i.x+91,i.y+34,i.z),y]);p.arcLengthDivisions=1200;let b=p.getLength(),M=p.getTangentAt(1).multiplyScalar(14.8),v=h.length()*Zn/b,w=M.length()*Zn/b,S=new I,A=new I,g=new I,_=new I,E=new I,P=new I,D=new I,C=(U,F)=>wt(U/n,F/n);function R(U,F){if(F<=Zn){let H=Ae.clamp(F/Zn,0,1),O=H*H*(3-2*H)+H*(1-H)*((1-H)*v-H*w);return p.getPointAt(O,U)}return Ab(U,y,x,M,S,F-Zn,ig-Zn)}let N=(U,F,H)=>{let O=U-t;R(H.position,O),R(_,O+.08),E.subVectors(_,H.position);let G=Ae.smoothstep(O,Zn-2,ig),W=E.lengthSq()>1e-5?Math.atan2(-E.z,E.x):Math.PI,Y=l.y+Math.atan2(Math.sin(W-l.y),Math.cos(W-l.y))*Ae.smoothstep(O,0,2),Z=Ae.clamp(E.y*.16,-.09,.09);H.rotation.set(Ae.lerp(l.x,Z,Ae.smoothstep(O,0,2))*(1-G),Y,l.z*(1-Ae.smoothstep(O,0,4)),"YXZ");let Te=Math.cos(Y),xe=-Math.sin(Y);P.set(-Te*27+xe*4.1,8.4,-xe*27-Te*4.1);let Ne=Ae.smoothstep(O,0,5);return A.copy(u).addScaledVector(d,O*(1-Ne)).lerp(P,Ne),F.position.copy(H.position).add(A),F.position.y=Math.max(F.position.y,C(F.position.x,F.position.z)+3.4),D.set(Te*10,3.5,xe*10),g.copy(f).lerp(D,Ae.smoothstep(O,0,8)).add(H.position),F.lookAt(g),i.pose(U,Ae.smoothstep(O,Tb,Zn+9.2)),Ae.smoothstep(O,Zn-2.6,Zn)};return N.position=(U,F)=>R(F,U-t),N}function Rf(i,e){i.updateLandingGear(!1),e>0&&i.updateLandingGear(!0,.85*e,()=>-Eb)}Ht();function ag(i){let e={value:0},t={value:0},n=3400,s=new Float32Array(n*6),r=new Float32Array(n*4);for(let l=0;l<n;l++){let u=[re(l,12)*96,re(l,47)*54,re(l,65)*96];s.set(u,l*6),s.set(u,l*6+3);let h=.44+re(l,71)*.75;r.set([0,h,1,h],l*4)}let a=new et;a.setAttribute("position",new It(s,3)),a.setAttribute("drop",new It(r,2));let o=new Dt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{strength:e,time:t},vertexShader:`
      uniform float time, strength;
      attribute vec2 drop;
      varying float opacity;
      void main(){
        const vec3 span=vec3(96.,54.,96.);
        vec3 velocity=vec3(-3.5,-20.*drop.y,1.7);
        vec3 origin=mod(position+velocity*time-cameraPosition+span*.5,span)-span*.5;
        float distanceToLens=length(origin);
        float nearFade=smoothstep(2.8,8.,distanceToLens);
        float farFade=1.-smoothstep(22.,49.,distanceToLens);
        float taper=mix(.11,1.,drop.x);
        opacity=strength*(.23+.18*drop.y)*nearFade*farFade*taper;
        vec3 streak=velocity*(drop.x*.052);
        gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+origin+streak,1.);
      }`,fragmentShader:`
      varying float opacity;
      void main(){
        gl_FragColor=vec4(.43,.55,.59,opacity);
        #include <colorspace_fragment>
      }`}),c=new Li(a,o);return c.frustumCulled=!1,c.visible=!1,i.add(c),{strength:e,pose(l){let u=mt(l,64.15,66.2)*(1-mt(l,70.2,73.15));return e.value=u*(.88+.12*Math.sin(l*2.2)),t.value=l,c.visible=u>0,e.value}}}Ht();var Vo=Math.PI*2,Ru=new _e;function lg(i){let t=new Uint8Array(204800),n=new si(t,320,320,ai);n.magFilter=n.minFilter=vt,n.unpackAlignment=1;let s={value:n},r={value:jt*i};return{add(a,o,c,l){let u=320/jt,h=(a+jt*.5)*u-.5,d=(o+jt*.5)*u-.5,f=c*u,x=Math.min(255,Math.round(l*255/160));for(let y=Math.max(0,Math.ceil(d-f));y<=Math.min(319,d+f);y++)for(let m=Math.max(0,Math.ceil(h-f));m<=Math.min(319,h+f);m++){let p=1-mt(Math.hypot(m-h,y-d)/f,.2,1);if(p<=0)continue;let b=2*(y*320+m);t[b]=Math.round(t[b]+(255-t[b])*p*.69),t[b+1]=Math.max(t[b+1],x)}},finish(){n.needsUpdate=!0},apply(a){let o=a.onBeforeCompile.bind(a),c=a.customProgramCacheKey();a.customProgramCacheKey=()=>c+":canopy-shade",a.onBeforeCompile=l=>{o(l),l.uniforms.canopyAtlas=s,l.uniforms.canopyWorldSize=r,l.vertexShader=`varying vec3 canopyPoint;
`+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          vec4 canopyVertex=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            canopyVertex=instanceMatrix*canopyVertex;
          #endif
          canopyPoint=(modelMatrix*canopyVertex).xyz;
        `),l.fragmentShader=`varying vec3 canopyPoint;
          uniform sampler2D canopyAtlas;
          uniform float canopyWorldSize;
        `+l.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
          vec2 crown=texture2D(canopyAtlas,canopyPoint.xz/canopyWorldSize+.5).rg;
          float below=1.-smoothstep(-1.,3.,canopyPoint.y-crown.g*160.);
          float canopyCover=crown.r*below;
          reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.64,.71,.57),canopyCover);
          reflectedLight.indirectSpecular*=1.-canopyCover*.45;
        `)}}}}function Cu(i,e){let t=new et;return t.setAttribute("position",new Fe(i,3)),e&&t.setAttribute("color",new Fe(e,3)),t.computeVertexNormals(),t}function og(i,e,t=!1){let n=[],s=[],r=i%3,a=[1.04,.8,1.29][r],o=[.8,1.18,.7][r],c=new me(Math.cos(i*2.4),Math.sin(i*2.4)).multiplyScalar(.17),l=new I,u=new I,h=new I,d=new I,f=new I,x=new I,y=new I,m=new I,p=[];function b(g,_,E,P){n.push(g.x,g.y,g.z,_.x,_.y,_.z,E.x,E.y,E.z),s.push(P,P,P,P*.92,P*.98,P*.91,P,P,P)}for(let g=0;g<14;g++){let _=g*2.399963+i*.73+(re(g,101+i)-.5)*.93,E=(g+.24+.53*re(g,117+i))/14,P=1+.22*Math.cos(_-i*1.3)+.12*Math.cos(_*3+i),D=a*Math.sin(E*Math.PI)**.62*P*(.64+.42*re(g,37+i));f.set(c.x*E,-.84+E*.81,c.y*E),x.set(f.x+Math.cos(_)*D,o*(E*1.4-.34)+(re(g,125+i)-.5)*.36,f.z+Math.sin(_)*D),p.push(f.clone(),x.clone());for(let C=0;C<4;C++){let R=g*4+C,N=.47+C*.16,U=C%2===0?1:-1;m.copy(f).lerp(x,N);let F=(.18+.25*re(R,141+i))*Math.sqrt(a);y.copy(m),y.x+=Math.cos(_+U*1.19)*F,y.z+=Math.sin(_+U*1.19)*F,y.y+=.07+.17*re(R,162+i),C<3&&p.push(m.clone(),y.clone());for(let H=0;H<(t?3:e?6:11);H++){let O=R*11+H,G=.35+.78*re(O,i+51),W=H*2.399963+g,Y=.042+.21*re(O,99),Z=(re(O,344)-.46)*Y*2.1;d.copy(m).lerp(y,G),d.x+=Math.cos(W)*Y,d.y+=Z,d.z+=Math.sin(W)*Y;let Te=W*.76+_*.24;l.set(Math.cos(Te),.62*(re(O,162)-.3),Math.sin(Te)).normalize(),u.set(-l.z,.43*(2*re(O,133)-1),l.x).normalize();let xe=(.109+.154*re(O,81))*(t?1.72:e?1.22:1),Ne=xe*(.19+.16*re(O,46));h.copy(d).addScaledVector(l,xe*.32);let Q=h.clone().addScaledVector(u,Ne),te=h.clone().addScaledVector(u,-Ne),ye=d.clone().addScaledVector(l,xe*.69);ye.y-=xe*.024;let ce=ye.clone().addScaledVector(u,Ne*.75),se=ye.clone().addScaledVector(u,-Ne*.78),be=h.clone().lerp(ye,.5);be.y+=xe*.078;let Ve=d.clone().addScaledVector(l,xe);Ve.y-=xe*.12;let X=.52+.35*re(O,238)+E*.18;if(t){b(d,Q,Ve,X),b(d,Ve,te,X*.89);continue}b(d,Q,be,X*.91),b(Q,ce,be,X),b(ce,Ve,be,X*.96),b(d,be,te,X*.86),b(te,be,se,X*.91),b(be,Ve,se,X*.95)}}}let M=[],v=new He,w=new Et,S=new Gt(.011,.032,1,5,1,!0).toNonIndexed(),A=new Gt(.0025,.008,1,3,1,!0).toNonIndexed();for(let g=0;g<p.length;g+=2){let _=p[g],E=p[g+1];l.subVectors(E,_);let P=l.length();w.setFromUnitVectors(ut.DEFAULT_UP,l.normalize()),v.compose(h.copy(_).lerp(E,.5),w,u.set(1,P,1));let D=(g%8===0?S:A).attributes.position;for(let C=0;C<D.count;C++)d.fromBufferAttribute(D,C).applyMatrix4(v),M.push(d.x,d.y,d.z)}return S.dispose(),A.dispose(),{foliage:Cu(n,s),branches:Cu(M)}}function Rb(){let i=[],e=(t,n)=>{let s=.063*(1-.48*t)*(.94+.06*Math.cos(t*64));return[t*t*.24+s*Math.cos(n),t,s*Math.sin(n)]};for(let t=0;t<13;t++)for(let n=0;n<7;n++){let s=n/7*Vo,r=(n+1)/7*Vo,a=t/13,o=(t+1)/13;i.push(...e(a,s),...e(o,r),...e(a,r),...e(a,s),...e(o,s),...e(o,r))}return Cu(i)}function cg(i){let e=[],t=[],n=(s,r,a,o)=>{e.push(...s,...r,...a),t.push(o,o,o,o,o,o,o,o,o)};for(let s=0;s<10;s++){let r=s*2.399+i*.7,a=Math.cos(r),o=Math.sin(r),c=.38+re(s,i+9)*.22,l=.2+re(s,i+12)*.19,u=(h,d=0,f=0)=>[.24+a*(h*c+f)-o*d,1+l*Math.sin(h*Math.PI*.93)-.34*h*h,o*(h*c+f)+a*d];for(let h=0;h<10;h++){let d=.13+.081*h,f=.145*Math.sin(Math.PI*d)**.68*(1-.25*d);for(let x of[-1,1]){let y=u(d),m=u(d+.043),p=u(d+.071,f*x,.033);p[1]-=.042+.032*d;let b=u(d+.055,f*x*.64,.011);b[1]-=.011;let M=.7+.27*re(h,s+i);n(y,m,b,M),n(m,p,b,M*.84)}}}return Cu(e,t)}function Go(i,e,t){let n=i.onBeforeCompile.bind(i),s=i.customProgramCacheKey();return i.customProgramCacheKey=()=>s+":leaf-transmission:"+e+":"+!!t,i.onBeforeCompile=r=>{n(r),r.fragmentShader=r.fragmentShader.replace("#include <lights_physical_pars_fragment>",`
      #include <lights_physical_pars_fragment>
      void RE_Direct_Leaf(IncidentLight light, vec3 point, vec3 normal, vec3 eye,
          vec3 clearcoatNormal, PhysicalMaterial leaf, inout ReflectedLight reflected) {
        RE_Direct_Physical(light,point,normal,eye,clearcoatNormal,leaf,reflected);
        float back=max(0.,-dot(normal,light.direction));
        float forward=pow(max(0.,dot(eye,-light.direction)),3.);
        float transmitted=back*(.38+.62*forward)*${e.toFixed(3)};
        vec3 pigment=sqrt(max(leaf.diffuseContribution,vec3(0.)))*vec3(.44,.62,.27);
        reflected.directDiffuse+=light.color*transmitted*BRDF_Lambert(pigment);
      }
      #undef RE_Direct
      #define RE_Direct RE_Direct_Leaf
    `),t&&(r.uniforms.leafWetness=t,r.fragmentShader=`uniform float leafWetness;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float wet=leafWetness*(gl_FrontFacing?1.:.55);
        roughnessFactor=mix(roughnessFactor,min(roughnessFactor,.35),wet);
        diffuseColor.rgb*=mix(1.,.81,wet);
      `))},i}function Cf(i,e,t,n=!1,s){let r=i.onBeforeCompile.bind(i),a=i.customProgramCacheKey();return i.customProgramCacheKey=()=>a+":wind:"+t+":"+n,i.onBeforeCompile=o=>{r(o),o.uniforms.windTime=e,o.uniforms.forestRain=s??{value:0},o.vertexShader=`uniform float windTime, forestRain;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec2 root = instanceMatrix[3].xz;
        float gust = sin(windTime*.93+dot(root,vec2(.037,.047))) * .62
                   + sin(windTime*1.71+dot(root,vec2(.094,-.063))) * .38;
        float compliance = ${n?"smoothstep(.86,1.31,transformed.y)":"smoothstep(-.75,1.25,transformed.y)"};
        float stormGust=forestRain*(.52+.48*sin(windTime*2.25+dot(root,vec2(.065,.038))));
        transformed.x += (gust*(1.+2.1*stormGust)-stormGust*.87) * ${t.toFixed(3)} * compliance;
        transformed.z += sin(windTime*1.30+root.x*.077)*${(t*.54).toFixed(3)}*compliance*(1.+stormGust);
      `)},i}function ug(i,e,t=[],n=!1,s,r){let a={value:0},o=1500,c=Go(Cf(e(new rt({color:16777215,vertexColors:!0,side:St,roughness:.76}),2.2,.46),a,.075,!1,s),.54,s),l=6,u=o*3/l,h=Array.from({length:l},(C,R)=>og(R,n,!0)),d=h.map(C=>new Lt(C.foliage,c,u)),f=e(new rt({color:5326649,roughness:.96}),3,.72),x=h.map(C=>new Lt(C.branches,f,u)),y=new Lt(new Gt(.075,.13,1,6),e(new rt({color:5850680,roughness:.98}),2.9,1),o*3),m=[[-264,-13,123,79],[166,93,86,99],[-312,52,40,23],[-221,-54,25,22],[-64,53,33,24],[-219,215,26,13],[147,84,56,13],...t],p=new Array(l).fill(0),b=new ut,M=0;for(let C=0;C<19500&&M<o*3;C++){let R=-455+re(C,13)*905,N=-470+re(C,26)*984,U=hn(R,N),F=Ut(R*.019+32,N*.019);if(U<8.8||U>107||oi(R,N)<17||Wt(R,N,Re.x,Re.z,121,91)<1||m.some(Y=>Wt(R,N,...Y)<1)||F<.18||yr(R,N,6.5))continue;let H=Math.floor(re(C,719)*l),O=p[H];if(O>=u)continue;let G=1.8+re(C,41)**1.4*5.15,W=1+re(C,17)*.58;r?.add(R,N,G*1.45,U+G*1.65*W),b.position.set(R,U+G*.99*W,N),b.rotation.set((re(C,72)-.5)*.24,re(C,7)*Vo,(re(C,81)-.5)*.26),b.scale.set(G,G*W,G*(.82+re(C,2)*.29)),b.updateMatrix(),d[H].setMatrixAt(O,b.matrix),x[H].setMatrixAt(O,b.matrix),Ru.setHSL(.196+.081*re(C,35),.39+.2*re(C,14),.139+.134*re(C,82)),d[H].setColorAt(O,Ru),p[H]++,b.position.set(R,U+G*.57*W,N),b.scale.set(G*.62,G*1.38*W,G*.62),b.updateMatrix(),y.setMatrixAt(M++,b.matrix)}d.forEach((C,R)=>{C.count=p[R],C.castShadow=!0,C.receiveShadow=!0,x[R].count=p[R],x[R].receiveShadow=!0}),y.count=M,y.castShadow=!0,y.receiveShadow=!0;let v=[...x,...d,y],w=[],S=new I;if(n){let C=new He,R=new _e,N=h.map((U,F)=>og(F,!0,!0).foliage);for(let U of v){let F=N[d.indexOf(U)],H=new Map;for(let O=0;O<U.count;O++){U.getMatrixAt(O,C);let G=F?100:165,W=Math.floor(C.elements[12]/G)+","+Math.floor(C.elements[14]/G);H.has(W)||H.set(W,[]),H.get(W).push(O)}for(let O of H.values()){let G=new Lt(U.geometry,U.material,O.length);O.forEach((W,Y)=>{U.getMatrixAt(W,C),G.setMatrixAt(Y,C),U.instanceColor&&(U.getColorAt(W,R),G.setColorAt(Y,R))}),G.castShadow=U.castShadow,G.receiveShadow=U.receiveShadow,G.computeBoundingSphere(),F&&(G.boundingSphere.radius+=3,w.push({grove:G,near:U.geometry,distant:F})),i.add(G)}U.dispose()}}else i.add(...v);let A=180,g=new Lt(Rb(),e(new rt({color:8676170,roughness:.89}),2.4,.84),A),_=Go(Cf(new rt({vertexColors:!0,color:16777215,side:St,roughness:.8}),a,.047,!0,s),.74,s),E=[new Lt(cg(6),_,A),new Lt(cg(17),_,A)],P=[0,0],D=0;for(let C=0;C<2200&&D<A;C++){let R=re(C,84)*Vo,N=1.2+re(C,173)*.29,U=C%3===0,F=U?108+re(C,3)*148:Re.x+Math.cos(R)*Re.rx*N,H=U?-100+re(C,5)*305:Re.z+Math.sin(R)*Re.rz*N,O=hn(F,H),G=oi(F,H);if(O<13.6||O>29||G<15||U&&G>24||m.some(xe=>Wt(F,H,...xe)<.63)||yr(F,H,4.8))continue;let W=C%2,Y=5.2+re(C,148)*6.4;r?.add(F,H,Y*.65,O+Y*1.25),b.position.set(F,O-.16,H),b.rotation.set(0,re(C,148)*Vo,0),b.scale.set(Y*.81,Y,Y*.81),b.updateMatrix(),g.setMatrixAt(D++,b.matrix);let Z=E[W],Te=P[W]++;Z.setMatrixAt(Te,b.matrix),Ru.setHSL(.211+.046*re(C,26),.49+.19*re(C,53),.13+.12*re(C,48)),Z.setColorAt(Te,Ru)}return g.count=D,E.forEach((C,R)=>{C.count=P[R],C.castShadow=!0,C.receiveShadow=!0}),i.add(g,...E),r?.finish(),(C,R)=>{if(a.value=C,!R)return;let N=i.matrixWorld.getMaxScaleOnAxis();for(let{grove:U,near:F,distant:H}of w){let{center:O,radius:G}=U.boundingSphere,W=R.position.distanceTo(S.copy(O).applyMatrix4(i.matrixWorld))-G*N,Y=U.geometry===F?145:125;U.geometry=W>Y?H:F}}}async function hg(i,e,t){let n=new hs,s=await Promise.all(["anthurium_botany_01","calathea_orbifolia_01"].map(h=>n.loadAsync(new URL("./reel-materials/"+h+"/"+h+".gltf",import.meta.url).href))),r=[],a=80,o=new Set;for(let{scene:h}of s)h.traverse(d=>{if(!d.isMesh)return;let f=d.material;o.has(f)||(Cf(f,e,.037,!1,t),Go(f,.66,t),o.add(f));let x=new qt().setFromBufferAttribute(d.geometry.attributes.position),y=new Lt(d.geometry,f,a);y.count=0,y.castShadow=!0,y.receiveShadow=!0;let m=x.getCenter(new I);m.y=x.min.y,r.push({mesh:y,center:m,height:x.max.y-x.min.y})});let c=new ut,l=new I,u=[];for(let h=0;h<5200&&u.length<590;h++){let d=h%3,f=d===0?-346+re(h,13)*263:d===1?-90+re(h,28)*301:78+re(h,59)*139,x=d===0?-95+re(h,83)*196:d===1?-203+re(h,47)*208:7+re(h,112)*171,y=wt(f,x);if(y<14||y>53||oi(f,x)<14||yr(f,x,4.6)||Wt(f,x,Re.x,Re.z,Re.rx*1.15,Re.rz*1.16)<1||Ut(f*.062,x*.063)<.53||u.some(([v,w])=>(f-v)**2+(x-w)**2<1.2**2))continue;let{mesh:m,center:p,height:b}=r[Math.floor(re(h,134)*r.length)];if(m.count>=a)continue;u.push([f,x]);let M=(.42+1.28*re(h,18)**1.32)/b;c.rotation.set(0,re(h,66)*Math.PI*2,0),c.scale.setScalar(M),l.copy(p).multiplyScalar(M).applyQuaternion(c.quaternion),c.position.set(f,y-.055,x).sub(l),c.updateMatrix(),m.setMatrixAt(m.count++,c.matrix)}i.add(...r.filter(({mesh:h})=>h.count>0).map(({mesh:h})=>h))}Ht();Ht();var Cb=`
  varying vec2 texcoord;
  void main() {
    texcoord=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`;function dg(i,e,t){let n=Math.ceil(i/2),s=Math.ceil(e/2),r=new an(n,s,{type:tn,format:ai,depthBuffer:!1,minFilter:kt,magFilter:kt}),a={sceneDepth:{value:t},inverseProjection:{value:new He},projectionScale:{value:1},frameSize:{value:new me(i,e)},strength:{value:1}},o=new Dt({uniforms:a,vertexShader:Cb,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:`
      varying vec2 texcoord;
      uniform sampler2D sceneDepth;
      uniform mat4 inverseProjection;
      uniform float projectionScale,strength;
      uniform vec2 frameSize;
      vec3 positionAt(vec2 coord){
        coord=(clamp(floor(coord*frameSize),vec2(0.),frameSize-1.)+.5)/frameSize;
        float z=texture2D(sceneDepth,coord).r;
        vec4 pos=inverseProjection*vec4(coord*2.-1.,z*2.-1.,1.);
        return pos.xyz/pos.w;
      }
      void main(){
        vec2 pixel=1.99/frameSize;
        vec3 p=positionAt(texcoord);
        float distance=-p.z;
        if(strength<.015||distance>183.){
          gl_FragColor=vec4(0.,distance,0.,1.);
          return;
        }
        vec3 a=positionAt(texcoord+vec2(pixel.x,0.))-p;
        vec3 b=p-positionAt(texcoord-vec2(pixel.x,0.));
        vec3 c=positionAt(texcoord+vec2(0.,pixel.y))-p;
        vec3 d=p-positionAt(texcoord-vec2(0.,pixel.y));
        vec3 dx=abs(a.z)<abs(b.z)?a:b;
        vec3 dy=abs(c.z)<abs(d.z)?c:d;
        vec3 n=normalize(cross(dx,dy));
        if(dot(n,-p)<0.)n=-n;
        float reach=mix(1.65,2.75,smoothstep(15.,107.,distance));
        float screenRadius=reach*projectionScale/max(distance,2.);
        vec2 search=screenRadius*vec2(frameSize.y/frameSize.x,1.)*.5;
        float obscured=0.;
        for(int direction=0;direction<8;direction++){
          float angle=float(direction)*.785398163+.23;
          vec2 stepDirection=vec2(cos(angle),sin(angle))*search;
          float maximum=0.;
          for(int ring=0;ring<3;ring++){
            float radius=.22+float(ring)*.34;
            vec2 tap=texcoord+stepDirection*radius;
            vec3 delta=positionAt(clamp(tap,pixel,1.-pixel))-p;
            float lengthSquared=dot(delta,delta);
            float vertical=dot(delta,n);
            float distanceWeight=1.-smoothstep(.16,1.,lengthSquared/(reach*reach));
            float angleWeight=smoothstep(.18,.82,(vertical-.091)*inversesqrt(max(lengthSquared,.002)));
            maximum=max(maximum,distanceWeight*angleWeight);
          }
          obscured+=maximum;
        }
        float farFade=1.-smoothstep(102.,178.,distance);
        gl_FragColor=vec4(clamp(obscured*.145,0.,.88)*farFade*strength,distance,0.,1.);
      }
    `});return{target:r,material:o,values:{occlusionFrame:{value:r.texture},inverseProjection:a.inverseProjection,occlusionSize:{value:new me(n,s)},depthInput:a.sceneDepth},resize(c,l){r.setSize(Math.ceil(c/2),Math.ceil(l/2)),a.frameSize.value.set(c,l),this.values.occlusionSize.value.set(r.width,r.height)},focus(c,l){a.inverseProjection.value.copy(c.projectionMatrixInverse),a.projectionScale.value=c.projectionMatrix.elements[5],a.strength.value=1-.77*l}}}var fg=`
  uniform sampler2D occlusionFrame;
  uniform sampler2D depthInput;
  uniform mat4 inverseProjection;
  uniform vec2 occlusionSize;
  float sampleOcclusion(vec2 coord){
    float depth=texture2D(depthInput,coord).r;
    vec4 view=inverseProjection*vec4(coord*2.-1.,depth*2.-1.,1.);
    float distance=-view.z/view.w;
    vec2 receiving=coord*occlusionSize-.5;
    vec2 base=floor(receiving);
    vec2 blend=fract(receiving);
    float total=0.,proportion=0.;
    for(int row=0;row<2;row++){
      for(int col=0;col<2;col++){
        vec2 ij=vec2(float(col),float(row));
        vec2 tapUV=(base+ij+.5)/occlusionSize;
        vec2 tap=texture2D(occlusionFrame,tapUV).rg;
        vec2 feather=mix(1.-blend,blend,ij);
        float edge=1.-smoothstep(.16,.92,abs(tap.y-distance));
        float weight=feather.x*feather.y*edge;
        total+=tap.x*weight;
        proportion+=weight;
      }
    }
    return total/max(.20,proportion);
  }
`;function pg(i,e,t,n,s,r=!1,a=null){let o=a!==null,c=r||o?new Di(e,t,jn):null,l=new an(e,t,{type:tn,depthTexture:c}),u=r?dg(e,t,c):null,h={sceneDepth:{value:c},waterLevel:{value:a??0},dive:{value:0},sampleTime:{value:0},projectionInverse:{value:new He},cameraWorld:{value:new He}},d=new an(e,t,{type:tn,depthBuffer:!1}),f=new gn(2,2),x=new or,y=`
    varying vec2 texcoord;
    void main() {
      texcoord = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,m=new Dt({vertexShader:y,fragmentShader:`
      uniform sampler2D inputFrame;
      uniform float weight;
      varying vec2 texcoord;
      ${u?fg:""}
      ${o?`
      uniform sampler2D sceneDepth;
      uniform mat4 projectionInverse, cameraWorld;
      uniform float waterLevel, dive, sampleTime;
      float waveLens(vec2 p) {
        vec2 warped=p+vec2(sin(p.y*.29+sampleTime*.71),sin(p.x*.27-sampleTime*.63))*.85;
        float crests=sin(dot(warped,vec2(.49,.29))+sampleTime*.54);
        float crossflow=sin(dot(warped,vec2(-.24,.66))-sampleTime*.39);
        return smoothstep(.41,.92,.54*crests+.46*crossflow);
      }
      vec3 scatterWater(vec2 uv) {
        float depth=texture2D(sceneDepth,uv).r;
        vec4 point=projectionInverse*vec4(uv*2.-1.,depth*2.-1.,1.);
        vec3 view=point.xyz/point.w;
        vec3 direction=mat3(cameraWorld)*normalize(view);
        vec3 origin=cameraWorld[3].xyz;
        float lengthInWater=min(length(view),32.);
        if(direction.y>.001)lengthInWater=min(lengthInWater,max(0.,waterLevel-origin.y)/direction.y);
        float stepLength=lengthInWater/8.;
        float rays=0.;
        for(int i=0;i<8;i++){
          float distance=(float(i)+.5)*stepLength;
          vec3 world=origin+direction*distance;
          float immersion=max(0.,waterLevel-world.y);
          vec2 entry=world.xz+vec2(-.48,.38)*immersion;
          rays+=waveLens(entry)*exp(-distance*.092-immersion*.20);
        }
        return vec3(.012,.036,.029)*rays*stepLength*dive;
      }
      `:""}
      void main() {
        vec3 color=texture2D(inputFrame,texcoord).rgb;
        ${u?`float shadow=sampleOcclusion(texcoord);
          float luminance=dot(color,vec3(.2126,.7152,.0722));
          float protectedLight=1.-.68*smoothstep(.78,2.6,luminance);
          color*=1.-shadow*.44*protectedLight;`:""}
        ${o?"if(dive>.001)color+=scatterWater(texcoord);":""}
        gl_FragColor = vec4(color * weight, 0.0);
      }
    `,uniforms:{inputFrame:{value:l.texture},weight:{value:1/n},...u?.values,...h},blending:xl,blendSrc:Mo,blendDst:Mo,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1}),p=new Dt({vertexShader:y,fragmentShader:`
      uniform sampler2D exposedFrame;
      varying vec2 texcoord;
      void main() {
        gl_FragColor = vec4(texture2D(exposedFrame, texcoord).rgb, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,uniforms:{exposedFrame:{value:d.texture}},depthTest:!1,depthWrite:!1}),b=new Ue(f,p);b.frustumCulled=!1;let M=new _e(0),v=new _e,w=(S,A,g,_)=>{let E=i.getClearColor(v),P=i.getClearAlpha(),D=i.autoClear;i.setRenderTarget(d),i.setClearColor(M,0),i.clearColor(),i.setClearColor(E,P);for(let C=0;C<n;C++){let R=((C+.5)/n-.5)*s,N=Ae.clamp(S+R,A,g-1e-7);i.setRenderTarget(l),i.autoClear=!0,_(N,C,(U,F)=>{u?.focus(U,F),o&&(h.dive.value=F,F>.001&&(U.updateMatrixWorld(),h.sampleTime.value=N,h.projectionInverse.value.copy(U.projectionMatrixInverse),h.cameraWorld.value.copy(U.matrixWorld)))}),u&&(i.setRenderTarget(u.target),i.autoClear=!1,b.material=u.material,i.render(b,x)),i.setRenderTarget(d),i.autoClear=!1,b.material=m,i.render(b,x)}i.setRenderTarget(null),i.autoClear=D,b.material=p,i.render(b,x)};return w.resize=(S,A)=>{l.setSize(S,A),d.setSize(S,A),u?.resize(S,A)},w}Ht();Ht();Ht();var{clamp:mg,lerp:Pb,smoothstep:gg}=Ae,In={left:-.88,right:-.2,port:-.86,inboard:-.44,top:-.04},xg=-.511,_g=[i=>i.x-In.left,i=>In.right-i.x,i=>i.z-In.port,i=>In.inboard-i.z],Ib=[..._g,i=>In.top-i.y];function yg(i,e,t){for(let n=1;n+1<i.length;n++)for(let s of[i[0],i[n],i[n+1]])e.push(s.point.x,s.point.y,s.point.z),t.push(s.normal.x,s.normal.y,s.normal.z)}function vg(i,e){let t=new et;return t.setAttribute("position",new Fe(i,3)),t.setAttribute("normal",new Fe(e,3)),t}function Wo(i,{deck:e=!1}={}){i.updateMatrix();let t=new st().getNormalMatrix(i.matrix),{position:n,normal:s}=i.geometry.attributes,r=i.geometry.index,a={points:[],normals:[]},o={points:[],normals:[]};for(let c=0;c<(r?.count??n.count);c+=3){let l=[0,1,2].map(u=>{let h=r?r.getX(c+u):c+u;return{point:new I().fromBufferAttribute(n,h).applyMatrix4(i.matrix),normal:new I().fromBufferAttribute(s,h).applyNormalMatrix(t)}});for(let u of e?_g:Ib){if(!l.length)break;let h=[],d=[],f=l.at(-1),x=u(f.point);for(let y of l){let m=u(y.point);if(x>=0!=m>=0){let p=x/(x-m),b={point:f.point.clone().lerp(y.point,p),normal:f.normal.clone().lerp(y.normal,p).normalize()};h.push(b),d.push(b)}(m>=0?h:d).push(y),f=y,x=m}yg(d,a.points,a.normals),l=h}yg(l,o.points,o.normals)}return o.points.length?(i.geometry=vg(a.points,a.normals),i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1),i.updateMatrix(),vg(o.points,o.normals)):null}function bg(i,e,t,n,s,r){let a=new Ke,o=new Ke;o.name="Underside port airstair hinge";let c=new I((In.right+In.left)/2,xg,In.port);o.position.copy(c),a.add(o);let l=new Ke;l.name="Rear-left boarding stairs",o.add(l);let u=new Ke;l.add(u);let h=new I(c.x,-s,-2.34),d=new I(0,-.13,In.inboard-In.port),f=d.length(),x=Math.atan2(d.z,d.y),y=1.1,m=.62,p=new Ke;p.name="Folding ventral hatch panel",o.add(p);let b=new rt({color:8886951,metalness:.28,roughness:.55,emissive:4413802,emissiveIntensity:.3}),M=new Yt({color:16766113});function v(W,Y,Z,Te){let xe=new Ue(new Un(...Z),Y);return xe.position.set(...Te),W.add(xe),xe}v(l,b,[m,.045,f],[0,d.y/2+.058,d.z/2]).rotation.x=x-Math.PI/2,u.position.copy(d);let w=d.clone().normalize().multiplyScalar(y);v(u,i,[m,.077,y],[0,w.y/2,w.z/2+.04]).rotation.x=x-Math.PI/2;function S(W,Y,Z){let Te=d.clone().normalize();return Array.from({length:Z},(xe,Ne)=>{let Q=(Ne+.56)/Z,te=Te.y*Q*Y,ye=Te.z*Q*Y,ce=new Ke;ce.position.set(0,te,ye+.055),W.add(ce),v(ce,e,[m-.032,.052,.19],[0,0,0]),v(ce,n,[m-.075,.008,.075],[0,.03,0]);for(let se of[-1,1])v(ce,M,[.018,.016,.075],[se*(m/2-.034),.028,0]);return ce})}let A=S(l,f,3),g=S(u,y,4),_=new Ke;_.name="Illuminated ventral hatch and access ladder",a.add(_);for(let W of[In.left+.008,In.right-.008]){let Y=[[W,xg+.012,In.port],[W,-.595,In.inboard]];for(let Z=1;Z<Y.length;Z++){let Te=new I(...Y[Z-1]),xe=new I(...Y[Z]),Ne=new Ue(new Gt(.018,.018,Te.distanceTo(xe),10),M);Ne.position.addVectors(Te,xe).multiplyScalar(.5),Ne.quaternion.setFromUnitVectors(new I(0,1,0),xe.sub(Te).normalize()),_.add(Ne)}}v(_,t,[.66,.043,.052],[c.x,c.y+.017,c.z+.035]);let E=In.inboard-.024,P=-.51,D=.305;for(let W of[-1,1])v(_,e,[.025,D-P,.036],[c.x+W*.225,(D+P)/2,E]);for(let W=0;W<6;W++)v(_,b,[.47,.026,.078],[c.x,Pb(P,D,W/5),E-.028]);let C=new cr(16768428,17,13,2);C.position.set(c.x,-.46,-.44),_.add(C);let R,N=r?0:1,U=!0;function F(W,Y=()=>-s){N=mg(N+(U?W:-W)/1.3,0,1);let Z=gg(N,0,.48),Te=gg(N,.48,1),xe=f+y,Ne=mg(Y(h.x,h.z)+.065,c.y-xe+.08,c.y-.15),Q=Ne-c.y,te=-Math.sqrt(xe**2-Q**2),ye=Ae.euclideanModulo(Math.atan2(te,Q)-x,Math.PI*2);o.rotation.x=ye*Z,l.scale.set(1,Te,Te),h.set(c.x,Ne,c.z+te),l.visible=Te>.001,_.visible=N>.06,R&&(R.visible=N>.04);for(let ce of A)ce.rotation.x=-o.rotation.x;for(let ce of g)ce.rotation.x=-o.rotation.x}function H(W){let Y=Wo(W);if(!Y)return;let Z=new no(Y,180);Z.translate(0,-.006,0),R=new Li(Z,new is({color:n.color})),R.visible=N>.04,R.name="Ventral hatch perimeter seal",R.raycast=()=>{},a.add(R),Y.translate(-c.x,-c.y,-c.z);let Te=new Ue(Y,i);Te.name="Curved underside boarding hatch",p.add(Te)}function O(W){U=W,r||F(1/0)}function G(W){for(let Y=W;Y;Y=Y.parent)if(Y===o||Y===_)return!0;return!1}return F(0),{assembly:a,stairs:l,sill:c,toe:h,update:F,setDeployed:O,fitDoor:H,contains:G}}var Pf={red:{label:"Red",hull:14228773,underside:5708580,trim:11384766,fittings:9050405,metalness:.12,roughness:.28},yellow:{label:"Yellow Submarine",hull:16765466,underside:14187289,trim:16772530,fittings:15750190,metalness:.08,roughness:.34},nautilus:{label:"Nautilus",hull:15117366,underside:5322535,trim:12751951,fittings:9852986,metalness:.38,roughness:.39},"sand-beige":{label:"Sand Beige Metallic",hull:12758665,underside:5721668,trim:9205346,fittings:10305846,metalness:.48,roughness:.36,stripe:11672357}},Mg="red";var ui=[-.04,.22,0],Jn=[1.68,1.28,1.16],Sg=1.3,Lf=14.35,KT=Lf*.3048,If=.33,wg=.95;function Lb(i,e,t){let n=new Ke;n.name="Retractable landing gear";let s=.145,r=new Gt(s,s,.092,24),a=new Gt(.074,.074,.104,20),o=new Gt(.032,.046,1,12),c=new Gt(.026,.026,.245,12),l=[[1.2,-.44,0],[-1.16,-.36,-.65],[-1.16,-.36,.65]].map(([d,f,x],y)=>{let m=new Ke;m.name=["Nose gear","Port main gear","Starboard main gear"][y],m.position.set(d,f,x),n.add(m);let p=new Ue(o,e),b=new Ke;b.scale.x=1/Sg;let M=new Ke;b.add(M),m.add(p,b);let v=new Ue(c,i);v.rotation.x=Math.PI/2,M.add(v);for(let w of[-1,1]){let S=new Ue(r,t),A=new Ue(a,i);S.rotation.x=A.rotation.x=Math.PI/2,S.position.z=A.position.z=w*.075,M.add(S,A)}return{x:d,y:f,z:x,piston:p,wheelCarrier:b,wheels:M}}),u=1;function h(d,f=1/0,x=()=>-wg,y=0){if(u=d?Math.min(1,u+f/.85):Math.max(0,u-f/.85),n.visible=u>0,!n.visible)return;let m=Ae.smoothstep(u,0,1);for(let{x:p,y:b,z:M,piston:v,wheelCarrier:w,wheels:S}of l){let A=Math.min(-.1,x(p,M)+s-b);w.position.y=Ae.lerp(0,A,m),y&&(S.rotation.z=(S.rotation.z-y*f/s)%(2*Math.PI)),v.scale.y=Math.max(.001,-w.position.y),v.position.y=w.position.y/2}}return h(!0),{gear:n,update:h}}function Db(i,e,t,n,s){let r=new Ke;r.name=e<0?"Port propeller assembly":"Starboard propeller assembly",r.position.x=-.58,r.visible=!1,i.add(r);let a=new Ue(new Gt(.088,.109,.74,18),t);a.rotation.z=Math.PI/2,a.position.x=.36,r.add(a);let o=new Ue(new rs(.277,.026,9,44),n);o.rotation.y=Math.PI/2,r.add(o);let c=new Un(.033,.213,.026);for(let d=0;d<3;d++){let f=new Ke;f.rotation.x=Math.PI/3+d*Math.PI*2/3;let x=new Ue(c,t);x.position.set(.043,.15,0),f.add(x),r.add(f)}let l=new Ke;l.name="Propeller rotor",r.add(l);let u=new Ue(new Fn(.084,16,12),t);u.scale.x=1.37,l.add(u);let h=new Fn(1,14,10);for(let d=0;d<3;d++){let f=new Ke;f.rotation.x=d/3*Math.PI*2;let x=new Ue(h,s);x.position.y=.146,x.scale.set(.023,.118,.058),x.rotation.set(.27*e,-.43*e,.17*e),f.add(x),l.add(f)}return{assembly:r,rotor:l,side:e}}var Nb=35,zb=20,Ub=Nb/(Lf*Sg),Fb=zb/Lf,Xo=[{name:"Starboard window",from:.75,to:1.81,top:.69,bottom:1.39},{name:"Windshield",from:1.92,to:4.36,top:.59,bottom:1.41},{name:"Port window",from:4.47,to:5.53,top:.69,bottom:1.39}];function Tg(i,e,t=i){let n=new Ke;n.name="Canopy";let s=Math.acos((.02-ui[1])/Jn[1]);function r(o,c,l,u,h,d){if(u=Math.min(u,s),l>=u)return;let f=new Fn(1,Math.ceil((c-o)*16),28,o,c-o,l,u-l),x=new Ue(f,h);x.name=d,x.position.set(...ui),x.scale.set(...Jn),n.add(x)}r(0,Xo[0].from,0,Math.PI,i,"Starboard aft cabin wall");let a=Xo[0].from;for(let{name:o,from:c,to:l,top:u,bottom:h}of Xo)c>a&&r(a,c,0,Math.PI,t,"Canopy pillar"),r(c,l,0,u,i,"Canopy roof"),r(c,l,h,h+.045,t,"Window sill"),r(c,l,h+.045,Math.PI,i,"Lower cabin shell"),r(c,l,u,h,e,o),a=l;return r(a,Math.PI*2,0,Math.PI,i,"Aft cabin wall"),n}function Ob(i){let e=new Ke;e.name="Four-seat cockpit furniture";let t=new rt({color:2699578,roughness:.64}),n=new rt({name:"White seat upholstery",color:15988214,roughness:.85}),s=new rt({color:12963541,metalness:.28,roughness:.47}),r=new Yt({color:1057843});function a(C,R,N,U,F){let H=new Ue(new Un(...U),N);return H.name=R,H.position.set(...F),C.add(H),H}for(let[C,R]of[["Front",.42],["Rear",-.43]])for(let[N,U]of[["left",-.31],["right",.31]]){let F=new Ke;F.name=`${C} ${N} seat`,F.position.set(R,0,U),e.add(F),a(F,"Seat pedestal",s,[.23,.105,.19],[0,.38,0]),a(F,"Seat cushion",n,[.29,.085,.25],[.02,.465,0]),a(F,"Seat back",n,[.065,.245,.25],[-.136,.57,0]).rotation.z=.11,a(F,"Headrest",n,[.075,.065,.155],[-.15,.715,0]);for(let H of[-1,1])a(F,"Armrest",n,[.18,.045,.038],[-.03,.54,H*.142])}let o=new Ke;o.name="Flight dashboard",e.add(o);let c=.89,l=C=>i?Ae.smoothstep(C,.456,.88):0,u=C=>1.015-.55*C*C-l(C)*.069,h=C=>Math.atan(-1.1*C),d=(C,R)=>ui[0]+Jn[0]*Math.sqrt(Math.max(0,1-((C-ui[1])/Jn[1])**2-(R/Jn[2])**2))-.045;function f(C,R,N,U,F,H=0){let O=new et,G=[],W=[],Y=[],Z=36;for(let xe=0;xe<=Z;xe++){let Ne=xe/Z,Q=H+(2*Ne-1)*N;if(G.push(...U(Q),...F(Q)),W.push(Ne,0,Ne,1),xe<Z){let te=xe*2;Y.push(te,te+2,te+1,te+2,te+3,te+1)}}O.setAttribute("position",new Fe(G,3)),O.setAttribute("uv",new Fe(W,2)),O.setIndex(Y),O.computeVertexNormals();let Te=new Ue(O,R);return Te.name=C,o.add(Te),Te}let x=C=>{let R=.642+.185*(1-Ae.smoothstep(Math.abs(C),.44,.85)),N=i?Ae.smoothstep(C,.435,.57):0;return Ae.lerp(R,.815,N)},y=C=>[u(C)+.035,.37,C],m=C=>[u(C),x(C),C],p=(C,R)=>N=>{let U=x(N);return[u(N)+.035*(U-C)/(U-.37)-R,C,N]},b=ui[1]+Jn[1]*Math.cos(Xo[1].bottom)-.02,M=C=>[d(b,C),b,C],v=C=>[d(.37,C),.37,C];f("Curved dashboard fascia",s,c,y,m),f("Dashboard below the windshield",t,c,m,M),f("Dashboard underside",t,c,v,y);for(let C of[-1,1]){let R=C*c,N=new et;N.setAttribute("position",new Fe([...y(R),...m(R),...M(R),...v(R)],3)),N.setIndex(C<0?[0,1,2,0,2,3]:[0,2,1,0,3,2]),N.computeVertexNormals(),o.add(new Ue(N,t))}f("Curved instrument bezel",t,.322,p(.519,.005),p(.617,.005));let w=f("Flight readout",r.clone(),.302,p(.529,.009),p(.607,.009)),S={};for(let[C,R]of[["flight",-.225],["navigation",.225]]){f(`${C} monitor bezel`,t,.207,p(.63,.005),p(.813,.005),R);let N=f(`${C} monitor`,new Yt({color:1189947,toneMapped:!1}),.194,p(.642,.009),p(.801,.009),R);N.userData.dashboardAction="openHelm",S[C]=N}let A;if(i){f("Starboard science console surround",t,.188,p(.583,.004),p(.805,.004),.682),f("Starboard science display bezel",r,.174,p(.601,.01),p(.793,.01),.682);let H=f("Starboard science display",r.clone(),.162,p(.615,.015),p(.782,.015),.682),O=new I(...p(.6985,.015)(.682));H.geometry.translate(-O.x,-O.y,-O.z),H.position.copy(O);let G=p(.6985,.015)(.682-.01),W=p(.6985,.015)(.682+.01),Y=new I(-1,.2,(W[0]-G[0])/.02).normalize(),Z=O.clone().addScaledVector(Y,.68).add(new I(0,.1,0)),Te=[-.162,.162].flatMap(xe=>[.615,.782].map(Ne=>new I(...p(Ne,.015)(.682+xe))));A={panel:H,eye:Z,corners:Te}}let g={},_=new Yt({color:16762474}),E=new Yt({color:15266804});for(let[C,R]of[["speed",-1],["throttle",1]]){let N=new Ke;N.name=`${C} instrument pod`;let U=R*.448;N.position.set(u(U),.514,U),N.rotation.y=h(U),o.add(N);let F=new Ke;F.name=`${C} analog gauge`,F.position.x=-.031,F.rotation.y=-Math.PI/2,N.add(F);let H=new Ue(new ir(.084,32),r);F.add(H);let O=new Ue(new rs(.085,.005,6,36),t);O.position.z=.004,F.add(O);for(let W=0;W<=8;W++){let Y=-Math.PI*.75+W*Math.PI*1.5/8;a(F,"Gauge tick",E,[.003,.011,.002],[.068*Math.sin(Y),.068*Math.cos(Y),.004]).rotation.z=-Y}let G=new Ke;G.position.z=.009,F.add(G),a(G,"Gauge needle",_,[.004,.064,.003],[0,.025,0]),g[C]=G}let P=new Ke;P.name="Dashboard controls",o.add(P);for(let[C,R,N,U]of[[0,"blastoff","BLASTOFF",6610093],[1,"lowerThrust","\u2212",7650047],[2,"raiseThrust","+",7650047],[3,"brake","BRAKE",16760678],[4,"return","HOME",12888052]]){let F=(C-2)*.114,H=u(F),O=a(P,"Control housing",t,[.034,.067,.1],[H+.008,.477,F]),G=a(P,N,new rt({color:U,roughness:.54}),[.018,.05,.084],[H-.016,.477,F]);O.rotation.y=G.rotation.y=h(F),G.userData.dashboardAction=R}let D=[-.31,.31].map(C=>{let R=new Ue(new rs(.052,.012,8,24),t);return R.name="Steering yoke",R.position.set(.88,.421,C),R.rotation.y=Math.PI/2,o.add(R),R});return{furniture:e,display:w,controls:P,needles:g,helmDisplays:S,yokes:D,scienceStation:A}}function Bb({science:i=!1,boardingAccess:e=!1}={}){let t=new Ke;t.name="Cockpit";let n=new rt({name:"White cabin wall panels",color:15856884,roughness:.66,side:en}),s=new Yt({visible:!1}),r=new rt({color:14739179,metalness:.08,roughness:.49,side:en}),a=Tg(n,s,r);t.add(a);let o=new Ue(new Gt(1,1,.05,80),new rt({color:3421749,roughness:.92})),c=Math.sqrt(1-((If-ui[1])/Jn[1])**2);o.position.set(ui[0],If-.025,0),o.scale.set(Jn[0]*c,1,Jn[2]*c),t.add(o);let l=new Ue(new gn(Ub,Fb),new rt({color:5785401,roughness:.85}));if(l.name="35 \xD7 20 ft cockpit floor",l.rotation.x=-Math.PI/2,l.position.set(ui[0],If+.0015,0),t.add(l),e){let p=new Ke;p.name="Interior boarding hatch cover";for(let b of[o,l]){let M=Wo(b,{deck:!0});M&&p.add(new Ue(M,b.material))}t.add(p)}let{furniture:u,display:h,controls:d,needles:f,helmDisplays:x,yokes:y,scienceStation:m}=Ob(i);return t.add(u),{cockpit:t,display:h,controls:d,needles:f,helmDisplays:x,yokes:y,scienceStation:m}}function kb(i,e){let t=new Fn(1,112,56),n=t.attributes.position,s=t.index.array,r=[];for(let a=0;a<s.length;a+=3){let o=[0,0,0];for(let l=0;l<3;l++){let u=s[a+l];o[0]+=n.getX(u)/3,o[1]+=n.getY(u)/3,o[2]+=n.getZ(u)/3}o.reduce((l,u,h)=>l+((i[h]+u*e[h]-ui[h])/Jn[h])**2,0)>=1.002&&r.push(s[a],s[a+1],s[a+2])}return t.setIndex(r),t}function Eg({animateBoarding:i=!1,reelDetail:e=null}={}){let t=new Ke;t.name="Nautilus saucer";let n=Pf[Mg],s=new rt({color:13555164,metalness:.83,roughness:.31}),r=new on({name:"Golden yellow brass",color:n.hull,metalness:n.metalness,roughness:n.roughness,clearcoat:.32}),a=r.clone(),o={value:new _e},c={value:0};a.onBeforeCompile=ce=>{ce.uniforms.stripeColor=o,ce.uniforms.stripeEnabled=c,ce.vertexShader=`varying vec3 hullPosition;
`+ce.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
hullPosition = position;`),ce.fragmentShader=`varying vec3 hullPosition;
uniform vec3 stripeColor;
uniform float stripeEnabled;
`+ce.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float stripeDistance = abs(hullPosition.y - .32 * hullPosition.x - .13);
        float stripe = 1.0 - smoothstep(.125, .14, stripeDistance);
        diffuseColor.rgb = mix(diffuseColor.rgb, stripeColor, stripe * stripeEnabled);
      `)};let l=new rt({name:"Dark bronze",color:n.underside,metalness:.54,roughness:.48}),u=new rt({name:"Brass trim",color:n.trim,metalness:.55,roughness:.35}),h=new rt({name:"Copper fittings",color:n.fittings,metalness:.57,roughness:.39}),d=new rt({color:3226704,metalness:.63,roughness:.45}),f=new rt({color:2702407,roughness:.72}),x=new on({color:1216406,metalness:.19,roughness:.22,clearcoat:.9,emissive:1066057,emissiveIntensity:.38}),y=new rt({color:16764277,emissive:16753460,emissiveIntensity:1.25}),m=new rt({color:3306633,emissive:4640767,emissiveIntensity:.2}),p=new Fn(1,48,24);function b(ce,se,be,Ve){let X=new Ue(ce,se);return X.position.set(...be),Ve&&X.scale.set(...Ve),t.add(X),X}let M=new Fn(1,48,24,0,Math.PI*2,.61,Math.PI-.61),v=b(M,l,[.16,-.17,0],[2.03,.56,1.2]);v.name="Ventral hull";let w=bg(l,s,u,f,wg,i);t.add(w.assembly);let S=[.18,.03,0],A=[2.23,.54,1.33],g=b(p,a,S,A),_=b(kb(S,A),a,S,A);w.fitDoor(v),Wo(g),Wo(_),g.name="Upper hull",_.name="Exposed cockpit hull",_.visible=!1;let E=b(new rs(1,.013,8,96),u,[.18,-.09,0],[2.17,1.29,1]);E.rotation.x=Math.PI/2;let P=Tg(r,x,u);t.add(P);let D=new Lt(new Fn(.022,8,6),h,56);D.name="Hull seam rivets";let C=new He;for(let ce=0;ce<D.count;ce++){let se=ce*2*Math.PI/D.count;C.makeTranslation(.18+2.19*Math.cos(se),-.1,1.31*Math.sin(se)),D.setMatrixAt(ce,C)}t.add(D);let R=new Qt([-1.3,-.95,-.45,.15,.7,.86].map(ce=>{let se=ui[1]+Jn[1]*Math.sqrt(1-((ce-ui[0])/Jn[0])**2);return new I(ce,se+.016,0)})),N=new Ue(new ha(R,40,.034,8,!1),h);N.name="Copper canopy ridge",t.add(N);let U=new la,F=ce=>{let se=(ce-.74)/1.65;return 1.415-2.2*se**2+.925*se**3+1.1*se*(1-se)**2};U.moveTo(.74,1.26),U.lineTo(.74,F(.74));for(let ce=.78;ce<1.1;ce+=.04)U.lineTo(ce,F(ce));for(let ce=0;ce<10;ce++){let se=1.12+ce*.12;U.lineTo(se,F(se)),U.lineTo(se+.075,F(se+.075)+.074-ce*.003),U.lineTo(se+.083,F(se+.083))}U.lineTo(2.39,.14),U.lineTo(2.39,.04),U.lineTo(2.26,.12);for(let ce=0;ce<=32;ce++){let se=2.22-ce*.045;U.lineTo(se,F(se)-.105)}U.closePath();let H=new fo(U,{depth:.056,bevelThickness:.009,bevelSize:.006,bevelSegments:1});H.translate(0,0,-.028);let O=new Ue(H,h);O.name="Copper bow ridge",t.add(O);let G=[];for(let ce of[-1,1]){let se=ce*.65,be=b(p,d,[1.97,.25,se],[.12,.214,.238]),Ve=b(p,y,[2.045,.284,se+ce*.028],[.085,.165,.18]);be.rotation.set(0,-ce*.38,.5),Ve.rotation.copy(be.rotation),Ve.name=ce<0?"Port headlight":"Starboard headlight",G.push(Ve)}let W=new rs(.277,.03,10,40),Y=new Un(.024,.102,.025),Z=[],Te=0,xe=0;function Ne(ce,se,be=0){Te=Ae.clamp(Te+(ce?se:-se)/.68,0,1);let Ve=Ae.smoothstep(Te,0,1);xe=Ae.damp(xe,ce?29*Ae.clamp(be,0,1):0,5.5,se);for(let{assembly:X,rotor:ne,side:pe}of Z)X.visible=Ve>0,X.position.x=-.25-.83*Ve,ne.rotation.x=(ne.rotation.x+pe*xe*Ve*se)%(Math.PI*2)}for(let ce of[-1,1]){let Ve=function(X,ne,pe,ge){let ve=new Ue(X,ne);return ve.position.set(...pe),ge&&ve.scale.set(...ge),be.add(ve),ve};var ye=Ve;let se=ce*1.26,be=new Ke;be.name=ce===-1?"Port engine":"Starboard engine",be.position.set(-2.3,.19,se),t.add(be),Z.push(Db(be,ce,d,s,u)),b(p,r,[-1.82,.09,ce*.73],[.54,.21,.7]).rotation.y=ce*.28,Ve(p,r,[0,0,0],[.65,.39,.4]),Ve(p,h,[-.22,.54,0],[.17,.57,.12]).rotation.z=.4,Ve(p,d,[.505,0,0],[.135,.301,.301]),Ve(W,u,[.596,0,0]).rotation.y=Math.PI/2,Ve(p,m,[.585,0,0],[.058,.247,.247]).name="Turbine",Ve(p,h,[.639,0,0],[.046,.081,.081]);for(let X=0;X<12;X++){let ne=X*Math.PI/6;Ve(Y,s,[.632,.169*Math.cos(ne),.169*Math.sin(ne)]).rotation.x=ne+.44}}b(p,r,[-.4,1.44,0],[.29,.19,.21]),b(p,u,[-.52,1.67,0],[.07,.29,.065]).rotation.z=.34,b(p,h,[-.61,1.93,0],[.105,.105,.105]);let Q=Lb(u,s,f);t.add(Q.gear);let te=e?.(t,{canopyCenter:ui,canopyRadii:Jn,windows:Xo,propellers:Z})??null;if(e){let se=Bb().cockpit.getObjectByName("Four-seat cockpit furniture");se&&(se.userData.interiorOnly=!0,t.add(se))}return{ship:t,boarding:w,updateLandingGear:Q.update,updatePropellers:Ne,setRotorExposure:te,headlights:G,setCockpitHull(ce){g.visible=P.visible=N.visible=O.visible=!ce,_.visible=ce},setPaint(ce){let se=typeof ce=="string"?Pf[ce]:ce;!se||!Number.isInteger(se.hull)||(r.color.setHex(se.hull),r.metalness=se.metalness,r.roughness=se.roughness,a.color.copy(r.color),a.metalness=se.metalness,a.roughness=se.roughness,c.value=se.stripe===void 0?0:1,se.stripe!==void 0&&o.value.setHex(se.stripe),l.color.setHex(se.underside),u.color.setHex(se.trim),h.color.setHex(se.fittings),x.color.setHex(se.glass??1216406),x.emissive.setHex(se.glassGlow??1066057),y.color.setHex(se.lamp??16764277),y.emissive.setHex(se.lampGlow??16753460))},setUnderway(ce){m.emissiveIntensity=ce?1.7:.2,w.setDeployed(!ce)}}}var Nf=25,Hb=[{end:5,label:"PACIFIC OCEAN  /  APPROACH",title:"ISLA NUBLAR",sub:"A NAUTILUS EXPEDITION",camera:[[-525,137,365],[-472,118,300],[-392,98,249]],ship:[[-474,104,326],[-405,90,257],[-300,74,198]],aim:[[-288,76,197],[-231,68,148],[-205,72,58]]},{end:10.4,label:"01  /  CANOPY BASIN",title:"Land of giants",sub:"BRACHIOSAURUS  \xB7  DIPLODOCUS",camera:[[-331,56,63],[-301,52,43],[-263,52,16]],ship:[[-309,48,18],[-264,47,-8],[-215,48,-38]],aim:[[-250,34,-10],[-239,33,-34],[-188,30,-61]]},{end:15.4,label:"02  /  EASTERN RIVER",title:"Along the river",sub:"BARYONYX  \xB7  DEINOCHEIRUS",camera:[[224,53,162],[198,49,114],[183,52,75]],ship:[[206,43,118],[163,44,72],[148,53,25]],aim:[[149,26,94],[143,24,66],[125,27,34]]},{end:17,label:"03  /  CENTRAL LAGOON",title:"The lagoon pass",sub:"LAGOON STATION",camera:[[66,53,245],[38,37,213],[15,27,185]],ship:[[69,51,185],[32,35,140],[0,23,98]],aim:[[-26,23,119],[-30,24,111],[-25,20,101]]},{end:20,label:"03  /  CENTRAL LAGOON",title:"Below the surface",sub:"PLESIOSAURUS  \xB7  MOSASAURUS  \xB7  ICHTHYOSAURUS",submerged:!0,camera:[[4,10.45,119],[7,10.7,112],[14,10.4,110]],ship:[[-3,19,102],[8,19.8,97],[20,23,90]],aim:[[-2,11.3,105],[3,11.3,105],[9,11.2,105]]},{end:25,label:"04  /  NORTHERN HIGHLANDS",title:"Into the highlands",sub:"NAUTILUS EXPEDITION",camera:[[274,103,-43],[216,129,-116],[143,184,-190]],ship:[[220,91,-66],[152,132,-151],[73,193,-256]],aim:[[12,166,-257],[-18,183,-273],[-52,201,-290]]}];function qo(i,e,t){return i.customProgramCacheKey=()=>e+":"+t,i.onBeforeCompile=n=>{n.vertexShader=`varying vec3 texturePoint;
`+n.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
      vec4 surfacePoint = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        surfacePoint = instanceMatrix * surfacePoint;
      #endif
      texturePoint = (modelMatrix * surfacePoint).xyz;`),n.fragmentShader=`varying vec3 texturePoint;
      float grainHash(vec3 p) {
        p = fract(p * .3183099 + vec3(.1,.27,.53));
        p *= 17.;
        return fract(p.x*p.y*p.z*(p.x+p.y+p.z));
      }
      float grain(vec3 p) {
        vec3 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(mix(grainHash(i),grainHash(i+vec3(1,0,0)),f.x),
                       mix(grainHash(i+vec3(0,1,0)),grainHash(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(grainHash(i+vec3(0,0,1)),grainHash(i+vec3(1,0,1)),f.x),
                       mix(grainHash(i+vec3(0,1,1)),grainHash(i+vec3(1,1,1)),f.x),f.y),f.z);
      }
    `+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 detailPoint=texturePoint*${e.toFixed(2)};
        float detail=.61*grain(detailPoint)+.28*grain(detailPoint*3.2)+.11*grain(detailPoint*9.);
        diffuseColor.rgb *= 1.+${t.toFixed(2)}*(detail-.50);
    `)},i}async function Vb(i){let e=new rr,t=async(u,h=!0)=>{let d=i?u.replace(".jpg","-live.jpg"):u,f=await e.loadAsync(new URL("./reel-materials/"+d,import.meta.url).href);return f.wrapS=f.wrapT=vi,f.colorSpace=h?Pt:Si,f.anisotropy=8,{value:f}},[n,s,r,a,o,c,l]=await Promise.all([t("leafy-grass-color.jpg"),t("forest-floor-color.jpg"),t("rock-color.jpg"),t("leafy-grass-normal.jpg",!1),t("lagoon-sand-color.jpg"),t("volcanic-rock-color.jpg"),t("volcanic-rock-normal.jpg",!1)]);return{grass:n,leafLitter:s,stone:r,grassNormal:a,lagoonSand:o,cliff:c,cliffNormal:l}}function Gb(i,e,t,n){let s=i.onBeforeCompile.bind(i),r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"-terrain-photographs",i.onBeforeCompile=a=>{s(a),Object.assign(a.uniforms,e),a.uniforms.rainStrength=n,a.fragmentShader=`uniform float rainStrength;
      uniform sampler2D grass, leafLitter, stone, grassNormal, lagoonSand, cliff, cliffNormal;
`+a.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      vec2 groundUv=texturePoint.xz*.54;
      float scaleNoise=grain(texturePoint*.081);
      vec2 offset=vec2(.47,.11)+vec2(scaleNoise*.32,-scaleNoise*.29);
      float groundBlend=smoothstep(.24,.70,grain(texturePoint*.42));
      vec3 grassDetail=mix(texture2D(grass,groundUv).rgb,texture2D(grass,groundUv*.58+offset).rgb,groundBlend);
      vec3 leafDetail=texture2D(leafLitter,groundUv*.86).rgb;
      vec3 stoneDetail=texture2D(stone,groundUv*.34).rgb;
      float litterCoverage=smoothstep(.47,.73,scaleNoise)*smoothstep(9.,18.,texturePoint.y);
      vec3 photographedGrain=mix(grassDetail/vec3(.310,.230,.115),leafDetail/vec3(.185,.117,.046),litterCoverage);
      vec3 cliffAxis=inverseTransformDirection(normalize(vNormal),viewMatrix);
      float incline=1.-abs(cliffAxis.y);
      float erosion=grain(vec3(texturePoint.xz*vec2(.14,.067),texturePoint.y*.19));
      float scree=smoothstep(.18,.48,incline+(erosion-.50)*.17)*smoothstep(12.,28.,texturePoint.y);
      float stoneCoverage=max(smoothstep(48.,113.,texturePoint.y),scree*.88);
      vec3 weights=pow(abs(cliffAxis),vec3(4.));
      weights/=max(dot(weights,vec3(1.)),.0001);
      vec3 cliffSigns=sign(cliffAxis);
      vec3 cliffPoint=texturePoint*.216;
      cliffPoint+=vec3(scaleNoise*.28,scaleNoise*.72,-scaleNoise*.53);
      vec2 uvX=vec2(cliffPoint.z*-cliffSigns.x,cliffPoint.y);
      vec2 uvY=vec2(cliffPoint.x,cliffPoint.z*-cliffSigns.y);
      vec2 uvZ=vec2(cliffPoint.x*cliffSigns.z,cliffPoint.y);
      vec3 cliffDetail=texture2D(cliff,uvX).rgb*weights.x+
        texture2D(cliff,uvY).rgb*weights.y+texture2D(cliff,uvZ).rgb*weights.z;
      float exposed=stoneCoverage*smoothstep(.11,.54,1.-abs(cliffAxis.y));
      vec3 weatheredRock=mix(stoneDetail/vec3(.165,.108,.042),
        cliffDetail/vec3(.115,.118,.117),.37+.63*exposed);
      float ashNoise=grain(texturePoint*.052+vec3(9.7,.2,3.1));
      float ashBed=sin(texturePoint.y*.27+(texturePoint.x-texturePoint.z)*.017+ashNoise*2.8);
      float outcrop=smoothstep(.08,.67,ashBed)*smoothstep(.24,.67,ashNoise);
      weatheredRock*=mix(vec3(.92,.96,1.),vec3(1.26,1.17,1.09),outcrop);
      photographedGrain=mix(photographedGrain,weatheredRock,stoneCoverage);
      // Exposed soil and rock shift the base color as well as its texture.
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.148,.112,.075),scree*.62);
      float photographAmount=smoothstep(8.,17.,texturePoint.y)*.68;
      diffuseColor.rgb*=mix(vec3(1.),clamp(photographedGrain,.34,2.2),photographAmount);
      vec2 bedUv=(texturePoint.xz-vec2(${Re.x*t},${Re.z*t}))
        /vec2(${Re.rx*t},${Re.rz*t});
      float bedCoverage=(1.-smoothstep(.79,1.04,dot(bedUv,bedUv)))*
        (1.-smoothstep(11.5,13.5,texturePoint.y));
      vec3 sandDetail=texture2D(lagoonSand,groundUv*.55).rgb;
      diffuseColor.rgb*=mix(vec3(1.),clamp(sandDetail/vec3(.162,.117,.094),.39,1.78),bedCoverage*.75);
      float damp=rainStrength*(.42+.58*smoothstep(.24,.69,scaleNoise))*(1.-bedCoverage);
      // Damp sand extends slightly above the current waterline.
      float shoreVariation=grain(texturePoint*.43);
      float lagoonEdge=1.-smoothstep(.94,1.40,dot(bedUv,bedUv));
      float lagoonMargin=texturePoint.y-${Re.y.toFixed(2)};
      float dampReach=.88+shoreVariation*.59;
      float oceanBand=smoothstep(-.40,-.06,texturePoint.y)*(1.-smoothstep(.13,dampReach,texturePoint.y));
      float lagoonBand=smoothstep(-.40,-.06,lagoonMargin)*(1.-smoothstep(.13,dampReach,lagoonMargin));
      float wetBand=max(oceanBand,lagoonBand*lagoonEdge);
      float beachDamp=wetBand*(1.-smoothstep(.24,.54,incline));
      diffuseColor.rgb*=1.-damp*.21;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.68,.71),beachDamp);
      `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec3 tangent=(viewMatrix*vec4(1,0,0,0)).xyz;
      tangent=normalize(tangent-normal*dot(tangent,normal));
      vec3 bitangent=cross(normal,tangent);
      vec3 groundNormal=mix(texture2D(grassNormal,groundUv).xyz,
        texture2D(grassNormal,groundUv*.58+offset).xyz,groundBlend)*2.-1.;
      normal=normalize(normal+(.31*photographAmount)*(1.-stoneCoverage)*(groundNormal.x*tangent-groundNormal.y*bitangent));
      if(stoneCoverage>.006){
        vec3 nx=texture2D(cliffNormal,uvX).xyz*2.-1.;
        vec3 ny=texture2D(cliffNormal,uvY).xyz*2.-1.;
        vec3 nz=texture2D(cliffNormal,uvZ).xyz*2.-1.;
        vec3 fracture=weights.x*vec3(0.,nx.y,-nx.x*cliffSigns.x)+
          weights.y*vec3(ny.x,0.,-ny.y*cliffSigns.y)+weights.z*vec3(nz.x*cliffSigns.z,nz.y,0.);
        vec3 relief=(viewMatrix*vec4(fracture,0.)).xyz;
        relief-=normal*dot(relief,normal);
        normal=normalize(normal+relief*stoneCoverage*.68);
        roughnessFactor=mix(roughnessFactor,.82+.07*scaleNoise,stoneCoverage);
      }
      roughnessFactor=mix(roughnessFactor,.38,damp*.68);
      roughnessFactor=mix(roughnessFactor,.27,beachDamp*.75);
      `)}}function Wb(i,e,t,n,s,r){let a=new gn(jt,jt,nn,nn);a.rotateX(-Math.PI/2);let o=a.attributes.position,c=new Float32Array(o.count*3),l=new Uint8Array(o.count),u=new _e("#344c2b"),h=new _e("#bca989"),d=new _e("#62774a"),f=new _e("#48443a"),x=new _e("#7e7365"),y=new _e("#554432"),m=new _e,p=nn+1,b=jt/nn;for(let S=0;S<o.count;S++)o.setY(S,hn(o.getX(S),o.getZ(S)));for(let S=0;S<o.count;S++){let A=o.getX(S),g=o.getZ(S),_=o.getY(S),E=Ut(A*.11,g*.11),P=Ut(A*.047,g*.064),D=Ut(A*.18+E*3,g*.23+P*2),C=S%p,R=C>0?S-1:S,N=C<nn?S+1:S,U=S>=p?S-p:S,F=S+p<o.count?S+p:S,H=Math.hypot((o.getY(N)-o.getY(R))/((N-R)*b),(o.getY(F)-o.getY(U))/((F-U)/p*b));m.copy(u).lerp(d,E*.55+P*.45),m.lerp(y,mt(D,.46,.77)*mt(H,.11,.37)*.62),m.lerp(h,(1-mt(_,-.7,10))*.94),m.lerp(f,mt(_,49,113));let O=mt(_,68,130),G=Ut(A*.115+_*.073,g*.13-_*.022),W=Ut(A*.16+_*.14,g*.124-_*.084);m.lerp(x,O*(.18+.48*G)*(.73+.28*W)),m.multiplyScalar(1-O*mt(H,.39,.92)*(.12+.24*(1-G))),_>8&&Math.abs(_-Re.y)<5&&Wt(A,g,Re.x,Re.z,Re.rx,Re.rz)<1.16&&m.lerp(h,(1-mt(Math.abs(_-Re.y),1,5))*.56);let Y=_-wa(g);if(A>105&&A<287&&g>-229&&g<298&&Math.abs(Y)<2.1){let Z=1-mt(oi(A,g),8,14);m.lerp(y,Z*(1-mt(Y,.32,2.1))*(.59+.35*E))}m.multiplyScalar(.8+.32*E),c.set([m.r,m.g,m.b],S*3),l[S]=Math.round(255*un((_+38)/82,0,1))}a.setAttribute("color",new Fe(c,3)),a.computeVertexNormals();let M=new Ue(a,qo(new rt({vertexColors:!0,roughness:.91}),2.4,.81));M.name="Island terrain";let v=S=>{Gb(M.material,S,n,s),M.material.needsUpdate=!0};e&&v(e),t&&Fo(M.material,t,n,Re),r?.apply(M.material),M.receiveShadow=!0,i.add(M);let w=new si(l,nn+1,nn+1,ya);return w.minFilter=w.magFilter=vt,w.needsUpdate=!0,{texture:w,setPhotographs:v}}function Xb(i,e,t,n){let s=new Is(1,4),r=s.attributes.position,a=new I;for(let M=0;M<r.count;M++){a.fromBufferAttribute(r,M);let v=a.clone(),w=Ut(v.x*2.4+v.y*1.8,v.z*2.7-v.y*.67),S=Ut(v.x*7.1+v.z*3.8,v.y*6.4-v.z*2.7),A=.76+.42*w+.13*S;a.multiplyScalar(A),a.y=Math.max(-.46,a.y*.78+(Ut(v.x*4,v.z*4)-.5)*.15),r.setXYZ(M,a.x,a.y,a.z)}s.computeVertexNormals();let o=s.attributes.normal,c=new Map,l=M=>[r.getX(M),r.getY(M),r.getZ(M)].map(v=>Math.round(v*1e5)).join(",");for(let M=0;M<r.count;M++){let v=l(M);c.has(v)||c.set(v,new I),c.get(v).add(a.fromBufferAttribute(o,M))}for(let M of c.values())M.normalize();for(let M=0;M<r.count;M++)a.fromBufferAttribute(o,M).lerp(c.get(l(M)),.78).normalize(),o.setXYZ(M,a.x,a.y,a.z);let u=new rt({map:n.cliff.value,normalMap:n.cliffNormal.value,normalScale:new me(.47,.47),roughness:.89}),h=215,d=new Lt(s,u,h),f=new Bt,x=new Ke,y=[];for(let M=79;M<=xn;M+=.25)e.follow(M,f,x),y.push([f.position.clone(),x.position.clone()]);let m=new ut,p=new _e,b=new I;d.count=0;for(let M=0;M<3500&&d.count<h;M++){let v=re(M,601)*Math.PI*2,w=35+re(M,619)*104,S=-63+w*Math.cos(v),A=-286+w*Math.sin(v),g=wt(S,A),_=Ut(S*.073+13,A*.055-4),E=Math.hypot(hn(S+1,A)-hn(S-1,A),hn(S,A+1)-hn(S,A-1))*.5;if(g<68||_<.5||E>.94)continue;let P=.49+re(M,651)**2.7*3.6,D=1.04*P,C=.97*P,R=P*(.35+re(M,714)*.53);b.set(S*t,g,A*t);let N=Math.max(D,C)*t;y.some(([U,F])=>b.distanceToSquared(U)<(N+4.5)**2||b.distanceToSquared(F)<(N+10)**2)||(m.position.set(S,g-R*.35,A),m.rotation.set((re(M,735)-.5)*.42,re(M,652)*Math.PI*2,(re(M,980)-.5)*.63),m.scale.set(D,R,C*.78),m.updateMatrix(),d.setMatrixAt(d.count,m.matrix),d.setColorAt(d.count++,p.setScalar(.83+.31*re(M,612))))}d.castShadow=!0,d.receiveShadow=!0,i.add(d)}function qb(i){let e=new et,t=[],n=[];for(let l=0;l<9;l++){let u=l*2.399963,h=Math.cos(u),d=Math.sin(u),f=.34+re(l,7)*.62,x=.12+.1*re(l,21),y=.15+.22*re(l,44),m=(p,b)=>[h*(x+y*p*p)+d*b,p*f*(1-.18*p*p),d*(x+y*p*p)-h*b];for(let p=0;p<4;p++){let b=p/4,M=(p+1)/4,v=.041*(1-b)**.74,w=.041*(1-M)**.74,S=.57+.43*b,A=.57+.43*M;t.push(...m(b,-v),...m(b,v),...m(M,-w),...m(b,v),...m(M,w),...m(M,-w));for(let g of[S,S,A,S,A,A])n.push(g,g,g)}}e.setAttribute("position",new Fe(t,3)),e.setAttribute("color",new Fe(n,3)),e.computeVertexNormals();let s=new Lt(e,new rt({color:10725223,vertexColors:!0,side:St,roughness:.91}),9600),r=new ut,a=new _e,o=0;for(let l=0;l<13500&&o<9600;l++){let u=l%3===0,h=u?74+re(l,19)*166:-350+re(l,19)*465,d=u?2+re(l,29)*175:-185+re(l,29)*285,f=hn(h,d);f<12||oi(h,d)<14||Ut(h*.14,d*.14)<.36||yr(h,d,3.3)||(r.position.set(h,f-.12,d),r.rotation.y=re(l,72)*Math.PI*2,r.scale.setScalar(.45+re(l,49)*1.65),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.setHSL(.16+re(l,12)*.13,.24+re(l,17)*.38,.42+re(l,22)*.27),s.setColorAt(o++,a))}s.count=o,s.receiveShadow=!0;let c=new Map;for(let l=0;l<o;l++){s.getMatrixAt(l,r.matrix);let u=r.matrix.elements,h=Math.floor(u[12]/55)+","+Math.floor(u[14]/55);c.has(h)||c.set(h,[]),c.get(h).push(l)}for(let l of c.values()){let u=new Lt(e,s.material,l.length);l.forEach((h,d)=>{s.getMatrixAt(h,r.matrix),s.getColorAt(h,a),u.setMatrixAt(d,r.matrix),u.setColorAt(d,a)}),u.computeBoundingSphere(),i.add(u)}}function Yb(i,e,t,n,s){let r=[],a=[];for(let M=0;M<7;M++){let v=M*2.399963,w=new me(Math.cos(v),Math.sin(v)),S=new me(w.y,-w.x),A=.21+re(M,20)*.26,g=.03+re(M,29)*.19,_=.09+re(M,38)*.24,E=.016+re(M,47)*.017,P=(D,C)=>{let R=g+_*D*D;r.push(w.x*R+S.x*E*C,A*D,w.y*R+S.y*E*C);let N=.49+.51*D;a.push(N,N,N*.94)};P(0,-1),P(0,1),P(.58,-.62),P(0,1),P(.58,.62),P(.58,-.62),P(.58,-.62),P(.58,.62),P(1,0)}let o=new et;o.setAttribute("position",new Fe(r,3)),o.setAttribute("color",new Fe(a,3)),o.computeVertexNormals();let c=new rt({vertexColors:!0,side:St,roughness:1,envMapIntensity:.68});c.onBeforeCompile=M=>{M.uniforms.meadowTime=t,M.vertexShader=`uniform float meadowTime;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec2 root=instanceMatrix[3].xz;
        float gust=sin(dot(root,vec2(.21,.32))-meadowTime*2.2)+.35*sin(root.x*.52+meadowTime*3.1);
        vec2 wind=vec2(.95,.32)*gust;
        mat2 heading=mat2(normalize(instanceMatrix[0].xz),normalize(instanceMatrix[2].xz));
        transformed.xz+=transpose(heading)*wind*position.y*position.y*.44;
      `)};let l=1.55,u=new Set;for(let[M,v,w,S]of e)for(let A=Math.floor((v-S*1.6)/l);A<=(v+S*1.6)/l;A++)for(let g=Math.floor((M-w*1.6)/l);g<=(M+w*1.6)/l;g++)Wt(g*l,A*l,M,v,w*1.6,S*1.6)<1&&u.add(g+4096*A);let h=new Lt(o,Go(c,.43),u.size),d=new ut,f=new _e,x=0;for(let M of u){let v=Math.round(M/4096),w=M-v*4096,S=w+2048+(v+2048)*4096,A=(w+re(S,67)-.5)*l,g=(v+re(S,71)-.5)*l,_=Ut(A*.32,g*.32)*.63+Ut(A*.09,g*.09)*.37;if(re(S,78)>mt(_,.28,.68)*.94||oi(A,g)<8||yr(A,g,3.8))continue;let E=wt(A,g);E<8||E>71||E<Re.y+.38&&Wt(A,g,Re.x,Re.z,Re.rx,Re.rz)<1.12||(d.position.set(A,E-.026,g),d.rotation.y=re(S,87)*Math.PI*2,d.scale.set(.63+_*.48,.6+re(S,91)*.85,.63+_*.48),d.updateMatrix(),h.setMatrixAt(x,d.matrix),f.setHSL(.143+_*.133,.34+re(S,97)*.23,.2+re(S,101)*.13),h.setColorAt(x++,f))}if(h.count=x,n.apply(c),h.receiveShadow=!0,!s)return i.add(h),null;let y=new Map,m=new He;for(let M=0;M<x;M++){h.getMatrixAt(M,m);let v=Math.floor(m.elements[12]/44)+","+Math.floor(m.elements[14]/44);y.has(v)||y.set(v,[]),y.get(v).push(M)}let p=[];for(let M of y.values()){let v=new Lt(o,c,M.length);M.forEach((w,S)=>{h.getMatrixAt(w,m),v.setMatrixAt(S,m),h.getColorAt(w,f),v.setColorAt(S,f)}),v.receiveShadow=!0,v.computeBoundingSphere(),p.push(v),i.add(v)}h.dispose();let b=new I;return M=>{let v=i.matrixWorld.getMaxScaleOnAxis();for(let w of p){let S=w.boundingSphere,A=148+S.radius*v;w.visible=M.position.distanceToSquared(b.copy(S.center).applyMatrix4(i.matrixWorld))<A*A}}}function jb(i,e,t=1,n=!1,s=null,r={value:0},a={value:null}){let o={time:{value:0},terrainDepth:{value:e},terrainSize:{value:jt*t},terrainGrid:{value:nn+1},submerged:{value:0},lagoonWaves:{value:0},riverWater:{value:0},rainStrength:r,sand:a,ocean:{value:new _e("#287884")},sky:{value:new _e("#b4d8d8")},mist:{value:new _e("#a8c8cc")},skyPhoto:{value:s?.lighting??null},skyRotation:{value:s?.rotation??0},usePhoto:{value:s?1:0},useSand:{value:a.value?1:0},sunDirection:{value:s?.direction??new I(-.55,.65,.5).normalize()}},c=`
    float lagoonHeight(vec2 p,float t) {
      return .072*sin(dot(p,vec2(.34,.53))-t*1.77)
        +.031*sin(dot(p,vec2(-1.02,.43))+t*2.19)
        +.014*sin(dot(p,vec2(1.46,-1.25))-t*3.1);
    }`,l=new Dt({uniforms:o,side:St,vertexShader:`
      uniform float time, lagoonWaves;
      varying vec3 world;
      ${c}
      void main() {
        world=(modelMatrix*vec4(position,1.)).xyz;
        world.y+=lagoonWaves*lagoonHeight(world.xz,time);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }
    `,fragmentShader:`
      uniform float time, terrainSize, terrainGrid, submerged, lagoonWaves, riverWater, rainStrength;
      ${c}
      uniform sampler2D terrainDepth, skyPhoto, sand;
      uniform float skyRotation, usePhoto, useSand;
      uniform vec3 ocean, sky, mist, sunDirection;
      varying vec3 world;
      float rippleHash(vec2 p) {
        p=fract(p*vec2(.1031,.1077));
        p+=dot(p,p.yx+19.19);
        return fract((p.x+p.y)*p.x);
      }
      float rippleNoise(vec2 p) {
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(rippleHash(i),rippleHash(i+vec2(1,0)),f.x),
          mix(rippleHash(i+vec2(0,1)),rippleHash(i+vec2(1,1)),f.x),f.y);
      }
      vec3 skyReflection(vec3 direction) {
        float c=cos(skyRotation),s=sin(skyRotation);
        vec3 ray=vec3(direction.x*c-direction.z*s,direction.y,direction.x*s+direction.z*c);
        vec2 uv=vec2(atan(ray.z,ray.x)*.15915494+.5,asin(clamp(ray.y,-1.,1.))*.31830989+.5);
        return min(texture2D(skyPhoto,uv).rgb,vec3(2.4));
      }
      void main() {
        vec2 p = world.xz;
        vec2 lagoonShape=(p-vec2(${Re.x*t},${Re.z*t}))
          /vec2(${Re.rx*t*1.25},${Re.rz*t*1.25});
        if(lagoonWaves>.5 && dot(lagoonShape,lagoonShape)>1.)discard;
        vec3 v = normalize(cameraPosition - world);
        vec2 uv = p / terrainSize + .5;
        float onChart = step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.);
        uv = (uv * (terrainGrid - 1.) + .5) / terrainGrid;
        float ground = texture2D(terrainDepth, uv).r * 82. - 38.;
        float depth = mix(32., max(0., world.y - ground), onChart);
        float shallow = exp(-depth * .27);
        float openSea = 1. - step(.5, world.y);
        float current=rippleNoise(p*.044+vec2(time*.043,-time*.018));
        float a=sin(dot(p,vec2(.17,.33))+time*1.26+current*4.3);
        float b=sin(dot(p,vec2(.64,-.23))-time*1.65+current*3.8);
        float c=sin(dot(p,vec2(-.17,.08))+time*.58+current*2.6);
        float chop=rippleNoise(p*1.19+vec2(.24,-.15)*time)-.5;
        float wind=mix(.62,1.28,current)*mix(.59,1.,openSea);
        vec2 corrugation=p*vec2(.87,1.11)+vec2(time*.52,-time*.63);
        float ripples=1.-smoothstep(.58,1.35,length(fwidth(corrugation)));
        vec2 micro=vec2(sin(dot(corrugation,vec2(1.16,.78))+b),
                       sin(dot(corrugation,vec2(-.93,1.57))+a))*.026*ripples*openSea;
        vec2 tilt=vec2(.053*a+.031*b+.019*chop,.053*b+.031*c-.028*chop);
        if(rainStrength>.001){
          vec2 rainCell=floor(p*.78);
          vec2 dropOffset=vec2(rippleHash(rainCell),rippleHash(rainCell+19.))*.50+.25;
          vec2 dropDelta=fract(p*.78)-dropOffset;
          float dropAge=fract(time*1.7+rippleHash(rainCell-17.));
          float distanceToDrop=length(dropDelta);
          float ring=sin((distanceToDrop-dropAge*.51)*51.)*
            (1.-smoothstep(.035,.16,abs(distanceToDrop-dropAge*.51)));
          tilt+=normalize(dropDelta+vec2(.0001))*.075*ring*
            (1.-dropAge)*rainStrength*ripples;
        }
        vec3 n=normalize(vec3(wind*(tilt.x+micro.x),1.,wind*(tilt.y+micro.y)));
        float f=.02+.98*pow(1.-max(dot(v,n),0.),5.);
        vec3 light=sunDirection;
        float sun=pow(max(dot(n,normalize(light+v)),0.),112.);
        vec3 bottom=mix(vec3(.022,.119,.145),vec3(.081,.30,.237),shallow*.9);
        bottom=mix(bottom,vec3(.048,.21,.15),(1.-openSea)*.33);
        if(riverWater>.5){
          vec3 mud=vec3(.127,.097,.049)*(.72+.46*rippleNoise(p*.44));
          vec3 silt=vec3(.048,.080,.059);
          bottom=mix(mud,silt,1.-exp(-depth*1.65));
        }else if(useSand>.5&&onChart>.5&&submerged<.99&&depth<9.){
          // Trace the first underwater segment to the estimated bed.
          vec3 transmitted=refract(-v,n,1./1.333);
          float travel=depth/max(.43,-transmitted.y);
          vec2 bedPoint=p+transmitted.xz*travel;
          vec2 bedChart=bedPoint/terrainSize+.5;
          bedChart=(bedChart*(terrainGrid-1.)+.5)/terrainGrid;
          float bedHeight=texture2D(terrainDepth,bedChart).r*82.-38.;
          float revisedDepth=clamp(world.y-bedHeight,0.,depth*1.6+.12);
          travel=revisedDepth/max(.43,-transmitted.y);
          bedPoint=p+transmitted.xz*travel;
          vec3 grains=texture2D(sand,bedPoint*.297).rgb;
          vec3 absorption=exp(-travel*vec3(.62,.31,.22));
          vec3 suspendedColor=mix(vec3(.034,.143,.105),vec3(.023,.131,.140),openSea);
          vec3 bedRadiance=grains*vec3(1.12,1.16,1.09);
          vec3 transmittedColor=mix(suspendedColor,bedRadiance,absorption);
          bottom=mix(bottom,transmittedColor,.77*(1.-smoothstep(5.,9.,depth)));
        }
        vec3 reflectedSky=sky;
        if(usePhoto>.5){
          vec3 reflection=reflect(-v,n);
          reflectedSky=mix(sky,skyReflection(reflection),.78);
        }
        reflectedSky=mix(reflectedSky,vec3(.20,.26,.30),rainStrength*.82);
        vec3 color=mix(bottom*(.92+.09*current+.051*a+.016*b),reflectedSky,.88*f);
        float shelf=1.-smoothstep(.55,6.,depth);
        float broken=rippleNoise(p*.81+vec2(.1,-.07)*time);
        float swash=sin(depth*3.25-time*2.4+a*.7+current*3.4);
        float foam=smoothstep(.51,.96,swash+broken*.38)*shelf;
        foam*=mix(.10,.74,openSea)*smoothstep(.056,.37,depth)*(1.-riverWater);
        float lace=smoothstep(.48,.77,broken)*exp(-depth*.47)*openSea;
        if(openSea>.5&&onChart>.5&&depth<8.){
          vec2 texel=vec2(1./terrainGrid,0.);
          vec2 gradient=vec2(
            texture2D(terrainDepth,uv+texel.xy).r-texture2D(terrainDepth,uv-texel.xy).r,
            texture2D(terrainDepth,uv+texel.yx).r-texture2D(terrainDepth,uv-texel.yx).r);
          gradient*=41.*terrainGrid/terrainSize;
          float slope=max(length(gradient),.075);
          float shore=depth/slope;
          vec2 along=vec2(-gradient.y,gradient.x)/slope;
          float swell=rippleNoise(p*.062+vec2(.022,-.016)*time);
          float phase=shore*.71+time*1.43+swell*2.4;
          float crest=sin(phase);
          float antialias=min(fwidth(phase)*.35,.22);
          float breaker=smoothstep(.78-antialias,.97+antialias,crest);
          float foamTail=smoothstep(.05,.84,sin(phase-.67))*.21;
          float grains=rippleNoise(p*.63-along*time*.22);
          float channels=rippleNoise(p*.21+along*swell*5.);
          float coverage=smoothstep(.17,.74,grains*.58+channels*.42);
          float offshore=1.-smoothstep(11.,26.,shore);
          float wetEdge=(1.-smoothstep(.18,1.5,shore))*(.4+.6*swell);
          foam=(breaker*.76+foamTail)*coverage*offshore*
            (1.-smoothstep(2.5,7.8,depth))*smoothstep(.025,.27,depth);
          lace=wetEdge*coverage;
          vec3 shoal=mix(vec3(.065,.211,.176),vec3(.135,.284,.222),swell);
          color=mix(color,shoal,(1.-smoothstep(.12,2.7,depth))*(1.-f)*.67);
        }
        color=mix(color,vec3(.79,.86,.79),min(.87,foam+lace*.25));
        float caustic = pow(max(0., a*b),5.) * shallow * (1.-f);
        color += vec3(.045,.088,.056) * caustic*(1.-rainStrength*.85)*(1.-riverWater*.88);
        color += vec3(1., .82, .53)*sun*.53*(1.-rainStrength*.91);
        float hazeDistance=length(cameraPosition-world);
        vec3 horizon=mist;
        float haze=clamp(hazeDistance/4300.,0.,.74);
        if(usePhoto>.5){
          horizon=skyReflection(normalize(vec3(-v.x,.009,-v.z)))*1.14;
          haze=1.-exp(-hazeDistance*.00093);
        }
        horizon=mix(horizon,vec3(.20,.26,.30),rainStrength*.82);
        color=mix(color,horizon,haze);
        // Beneath the surface the steep rays carry transmitted skylight.
        // Grazing rays mostly reflect the water column back toward the camera.
        const float sampleStep=.085;
        vec3 waveNormal=normalize(vec3(
          lagoonHeight(p-vec2(sampleStep,0),time)-lagoonHeight(p+vec2(sampleStep,0),time),
          sampleStep*2.,
          lagoonHeight(p-vec2(0,sampleStep),time)-lagoonHeight(p+vec2(0,sampleStep),time)));
        float incidence=abs(dot(v,normalize(mix(n,waveNormal,lagoonWaves*.72))));
        float refraction=smoothstep(.61,.73,incidence);
        float travelled=length(cameraPosition-world);
        float transmission=exp(-travelled*.022);
        vec3 reflected=mix(vec3(.024,.113,.108),vec3(.092,.265,.211),.52+.22*a+.14*b);
        vec3 underside=mix(reflected,vec3(.46,.63,.59),refraction*.83);
        underside=mix(vec3(.040,.158,.142),underside,transmission);
        underside+=vec3(.21,.36,.30)*sun*transmission*.45;
        color=mix(color,underside,submerged);
        float underwaterOpacity=mix(.91,.26,refraction)*mix(.57,1.,transmission);
        gl_FragColor=vec4(color,mix(1.,underwaterOpacity,submerged));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),u=new Ue(new gn(12500,12500),l);u.rotation.x=-Math.PI/2,u.position.y=u0,i.add(u);let h=l.clone();h.uniforms={...o,submerged:{value:0},lagoonWaves:{value:n?1:0}};let d=n?new gn(2,2,168,112):new ir(1,120),f=new Ue(d,h);f.rotation.x=-Math.PI/2,f.position.set(Re.x,Re.y,Re.z),f.scale.set(Re.rx*1.25,Re.rz*1.25,1),i.add(f);let x=[],y=[];for(let M=0;M<=125;M++){let v=mu.getPoint(M/125),w=mu.getTangent(M/125),S=11.5;for(let A of[-1,1]){let g=v.x+S*w.z*A,_=v.z-S*w.x*A;x.push(g,wa(_),_)}M>0&&y.push(M*2-2,M*2-1,M*2,M*2-1,M*2+1,M*2)}let m=new et;m.setAttribute("position",new Fe(x,3)),m.setIndex(y);let p=l.clone();p.uniforms={...o,riverWater:{value:1}};let b=new Ue(m,p);return i.add(b),{time:o.time,submerged:h.uniforms.submerged,lagoonMaterial:h,setDaylight({lighting:M,rotation:v,direction:w}){o.skyPhoto.value=M,o.skyRotation.value=v,o.sunDirection.value=w,o.usePhoto.value=1},setSand(M){o.sand.value=M,o.useSand.value=1}}}async function Kb(i){let e=o=>new Eu().loadAsync(new URL("./reel-materials/"+o,import.meta.url).href),[t,n]=await Promise.all([e(i?"partly-cloudy-live.hdr":"partly-cloudy-sky.hdr"),e("partly-cloudy-lighting.hdr")]),s=-1.8,r=new I(.55456,.74198,.37673).applyAxisAngle(ut.DEFAULT_UP,s).normalize(),a=n.image.data;for(let o=0;o<a.length;o+=4){let c=Cn.fromHalfFloat(a[o]),l=Cn.fromHalfFloat(a[o+1]),u=Cn.fromHalfFloat(a[o+2]),h=Math.max(c,l,u);if(h<=8)continue;let d=8/h;a[o]=Cn.toHalfFloat(c*d),a[o+1]=Cn.toHalfFloat(l*d),a[o+2]=Cn.toHalfFloat(u*d)}for(let o of[t,n])o.mapping=fr,o.wrapS=vi,o.needsUpdate=!0;return{sky:t,lighting:n,rotation:s,direction:r}}function Zb(i,{sky:e,lighting:t,rotation:n},s=i.fog){i.environment=t,i.environmentRotation.y=n,i.environmentIntensity=.74,i.background=e,i.backgroundRotation.y=n,i.backgroundIntensity=1.14,s.color.set("#a2b8c0")}function Jb(i){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,"#527d9c"),n.addColorStop(.42,"#8fc1d2"),n.addColorStop(.51,"#e9dbb6"),n.addColorStop(.57,"#718e94"),n.addColorStop(1,"#334536"),t.fillStyle=n,t.fillRect(0,0,256,128);let s=t.createRadialGradient(82,37,0,82,37,29);s.addColorStop(0,"#fff8d7"),s.addColorStop(1,"#fff0c400"),t.fillStyle=s,t.fillRect(0,0,256,128);let r=new ss(e);r.mapping=fr,r.colorSpace=Pt,i.environment=null,i.environmentIntensity=.56,i.background=new _e("#afc9cb");let a=new Ue(new Fn(3300,32,18),new Dt({side:en,depthWrite:!1,vertexShader:"varying vec3 point; void main(){point=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 point;
        void main() {
          vec3 dir=normalize(point);
          float h=clamp(dir.y*1.8,0.,1.);
          vec3 c=mix(vec3(.69,.79,.76),vec3(.20,.42,.59),pow(h,.65));
          float solar=pow(max(dot(dir,normalize(vec3(-.55,.65,.50))),0.),84.);
          c+=vec3(.73,.46,.23)*solar*.65;
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));return a.renderOrder=-20,i.add(a),()=>{i.remove(a),a.geometry.dispose(),a.material.dispose(),r.dispose()}}function $b(i,e=!1){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");for(let o=0;o<22;o++){let c=re(o,61)*Math.PI*2,l=Math.sqrt(re(o,64))*38,u=64+l*Math.cos(c),h=64+l*Math.sin(c),d=9+re(o,27)*19,f=n.createRadialGradient(u,h,0,u,h,d);f.addColorStop(0,e?"#e9edef63":"#f3ddc44a"),f.addColorStop(1,"#f3ddc400"),n.fillStyle=f,n.fillRect(0,0,128,128)}let s=new ss(t),r=new I(-61,hn(-61,-286)+.8,-286),a=Array.from({length:e?22:14},()=>{let o=new ra(new tr({map:s,transparent:!0,depthWrite:!1,opacity:0,fog:!0}));return i.add(o),o});return o=>{for(let c=0;c<a.length;c++){let l=(c*(e?.93:1.41)+o*.57)%20,u=a[c],h=e?4+l*1.92:7+l*2.5,d=e?l*.69+l*l*.13:l*4.6,f=e?3.5+l*3.3:6+l*2.8;u.position.set(r.x+d,r.y+f,r.z-l*1.26+Math.sin(c*2.7+l*.25)*l*.64),u.scale.set(h*1.35,h,1),u.material.opacity=mt(l,0,3)*(1-mt(l,11.5,20))*(e?.32:.26),u.material.rotation=c*1.37+l*.11}}}function Qb(i){let e=document.createElement("canvas");e.width=128,e.height=64;let t=e.getContext("2d");for(let a=0;a<18;a++){let o=22+re(a,26)*85,c=18+re(a,33)*27,l=10+re(a,49)*21,u=t.createRadialGradient(o,c,0,o,c,l);u.addColorStop(0,"#fff3dc57"),u.addColorStop(1,"#fff3dc00"),t.fillStyle=u,t.fillRect(0,0,128,64)}let n=new ss(e),s=new tr({map:n,depthWrite:!1,transparent:!0,opacity:.69,fog:!0}),r=[];for(let a=0;a<22;a++){let o=new ra(s),c=(re(a,91)-.5)*2100,l=(re(a,51)-.5)*1650;o.position.set(c,128+re(a,19)*225,l),o.scale.set(185+re(a,34)*270,42+re(a,22)*71,1),r.push({sprite:o,x:c}),i.add(o)}return r}async function eM(i){let e=new hs,t=[["brachiosaurus",30,-258,-33,.64,.2,"quadruped",.36],["brachiosaurus",22,-230,-62,1.09,1.1,"quadruped",.36],["diplodocus",29,-220,-9,-.74,.15,"quadruped",.36],["diplodocus",22,-201,-44,.45,.73,"quadruped",.36],["baryonyx",10,133,103,2.8,.42,"biped",.62],["deinocheirus",11,128,65,1.38,.71,"biped",.48],["baryonyx",8,121,123,-.91,1.13,"biped",.62]],n=new Map(await Promise.all([...new Set(t.map(r=>r[0]))].map(async r=>[r,await e.loadAsync(new URL("./animated/"+r+"-atlas.glb",import.meta.url).href)]))),{clone:s}=await Promise.resolve().then(()=>(Fd(),S0));return t.map(([r,a,o,c,l,u,h,d])=>{let f=n.get(r),x=s(f.scene),y=new qt().setFromObject(x),m=y.getSize(new I),p=a/Math.max(m.x,m.y,m.z);x.scale.setScalar(p),x.position.set(o,0,c),x.rotation.y=l,x.traverse(w=>{w.isMesh&&(w.castShadow=!0,w.receiveShadow=!0)}),i.add(x);let b=new Fi(x),M=f.animations.find(w=>/walk/i.test(w.name))||f.animations[0],v=g0(x,{mode:h,scale:p,x:o,z:c,yaw:l,offset:u,mixer:b,duration:M.duration,speed:d,soleY:y.min.y*p});return b.clipAction(M).play(),v})}function tM(i,e){i.traverse(t=>{t.isMesh&&(t.material=t.material.clone(),t.material.onBeforeCompile=n=>{n.uniforms.waterClock=e,n.vertexShader=`varying vec3 swimPoint;
`+n.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        swimPoint=(modelMatrix * vec4(transformed,1.)).xyz;`),n.fragmentShader=`varying vec3 swimPoint;
uniform float waterClock;
`+n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec2 p=swimPoint.xz;
        float a=sin(dot(p,vec2(2.13,.92))+waterClock*1.9+sin(p.y*1.1));
        float b=sin(dot(p,vec2(-.88,2.34))-waterClock*1.7+cos(p.x*.74));
        float ripple=pow(max(0.,1.-abs(a+b)),13.);
        float topLight=smoothstep(.1,.68,normal.y+.36);
        totalEmissiveRadiance+=vec3(.08,.19,.13)*ripple*topLight;
      `)})})}async function nM(i){let e=new hs,t={value:0},n=[{name:"plesiosaurus",length:4.7,origin:[-2.5,10.7,105.5],velocity:[3.55,0,-.21],yaw:1.3,tempo:1.05,phase:1.5,heave:.17},{name:"mosasaurus",length:10.8,origin:[8.5,10.85,95.7],velocity:[-5.1,0,.53],yaw:-1.55,tempo:.85,phase:.35,heave:.08},{name:"ichthyosaurus",length:2.7,origin:[7.6,9.25,105.9],velocity:[-3.8,.1,-1.3],yaw:-1.89,tempo:1.35,phase:.65,heave:.07}],s=await Promise.all(n.map(async r=>{let a=await e.loadAsync(new URL("./animated/"+r.name+"-atlas.glb",import.meta.url).href),o=a.scene,c=new qt().setFromObject(o).getSize(new I);o.scale.setScalar(r.length/Math.max(c.x,c.y,c.z)),tM(o,t);let l=new Fi(o);return l.clipAction(a.animations.find(u=>u.name==="Swim")).play(),o.visible=!1,i.add(o),{animal:o,mixer:l,path:r,origin:new I(...r.origin),velocity:new I(...r.velocity)}}));return(r,a)=>{t.value=r;let o=r-17;for(let{animal:c,mixer:l,path:u,origin:h,velocity:d}of s){if(c.visible=a,!a)continue;l.setTime(o*u.tempo+u.phase);let f=o*2.8+u.phase;c.position.copy(h).addScaledVector(d,o),c.position.y+=u.heave*Math.sin(f),c.rotation.set(.043*Math.sin(f),u.yaw+.071*Math.sin(f*.55),.055*Math.sin(f))}}}function iM(i,e,t){let n=[];for(let y=0;y<8;y++){let w=function(S,A){let g=.18+v*S*S,_=(.045+.022*re(y,98))*Math.sin(Math.PI*(.09+.91*S))**.6;return[b*g-p*A*_,M*S*(1-.14*S*S),p*g+b*A*_]};var x=w;let m=y*2.399963,p=Math.sin(m),b=Math.cos(m),M=.43+.53*re(y,32),v=.19+.43*re(y,72);for(let S=0;S<6;S++){let A=S/6,g=(S+1)/6;n.push(...w(A,-1),...w(g,-1),...w(A,1),...w(A,1),...w(g,-1),...w(g,1))}}let s=new et;s.setAttribute("position",new Fe(n,3)),s.computeVertexNormals();let r=new rt({color:16777215,side:St,roughness:.68});r.onBeforeCompile=y=>{y.uniforms.lagoonCurrent=e,y.vertexShader=`uniform float lagoonCurrent;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float sway=sin(lagoonCurrent*1.13+instanceMatrix[3].x*.31+instanceMatrix[3].z*.23);
        transformed.x+=transformed.y*transformed.y*sway*.27;
        transformed.z+=transformed.y*.13*sway;`)},Fo(r,e,t,Re);let a=new Lt(s,r,1450),o=new Is(1,1),c=qo(new rt({color:16777215,roughness:.82}),7.5,.83);Fo(c,e,t,Re);let l=new Lt(o,c,310),u=new ut,h=new _e,d=0,f=0;for(let y=0;y<9200&&(d<a.count||f<l.count);y++){let m=Re.x+(re(y,27)*2-1)*Re.rx,p=Re.z+(re(y,78)*2-1)*Re.rz,b=Re.y-wt(m,p);if(Wt(m,p,Re.x,Re.z,Re.rx,Re.rz)>.91||b<1.15)continue;let M=Ut(m*.078+15,p*.085),v=.28+re(y,61)*.64;u.rotation.set(0,re(y,16)*Math.PI*2,0),M>.54&&d<a.count?(u.position.set(m,Re.y-b-.014,p),u.scale.set(v,v*Math.min(1.18,b*.35),v),u.updateMatrix(),a.setMatrixAt(d,u.matrix),a.setColorAt(d++,h.setHSL(.2+.078*re(y,115),.39+.22*re(y,63),.16+.14*re(y,164)))):M<.46&&f<l.count&&y%3===0&&(u.position.set(m,Re.y-b-.1,p),u.scale.set(v*.9,v*.31,v*.51),u.updateMatrix(),l.setMatrixAt(f,u.matrix),l.setColorAt(f++,h.setHSL(.082+.052*re(y,133),.11,.24+.2*re(y,31))))}a.count=d,l.count=f,a.receiveShadow=l.receiveShadow=!0,i.add(a,l)}function sM(i){let e=[];for(let r=0;r<360;r++)e.push(-25+re(r,83)*52,8+re(r,81)*5,90+re(r,79)*42);let t=new et;t.setAttribute("position",new Fe(e,3));let n=new Dt({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`
      uniform float time;
      void main(){
        vec3 p=position;
        p.y += .12*sin(time*.8+position.x*.39+position.z*.21);
        p.z += cos(time*.25+position.x*.72)*.16;
        vec4 view=modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(64./max(-view.z,1.),1.,6.);
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      void main(){
        float fade=1.-smoothstep(.08,.50,length(gl_PointCoord-.5));
        gl_FragColor=vec4(.74,.94,.80,fade*.26);
      }`}),s=new Ps(t,n);return s.visible=!1,i.add(s),{particles:s,time:n.uniforms.time}}function rM(i,e){let n=new et,s=new It(new Float32Array(432),3),r=new It(new Float32Array(288),2);s.setUsage(au),r.setUsage(au),n.setAttribute("position",s),n.setAttribute("bubble",r);let a=new Dt({transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 bubble;
      varying float opacity;
      void main(){
        opacity=bubble.x;
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(bubble.y/max(-p.z,.5),1.,12.);
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      varying float opacity;
      void main(){
        vec2 d=gl_PointCoord*2.-1.;
        float r=length(d);
        float rim=smoothstep(.38,.71,r)*(1.-smoothstep(.79,1.,r));
        float glint=pow(max(0.,dot(normalize(vec3(d,.25)),normalize(vec3(-.45,.55,1.)))),6.);
        gl_FragColor=vec4(mix(vec3(.39,.70,.61),vec3(.88,.97,.90),glint),opacity*(rim*.77+glint*.32)*(1.-smoothstep(.90,1.,r)));
      }
    `}),o=new Ps(n,a);o.name="Submerged propeller bubbles",o.frustumCulled=!1,o.visible=!1,i.add(o);let c=new Bt,l=new Ke,u=new I,h=Array.from({length:12},(d,f)=>({age:.035+f*.102,craft:new I,rotation:new Et}));return(d,f)=>{if(o.visible=f>.02,!o.visible)return;for(let y of h)e.follow(d-y.age,c,l),y.craft.copy(l.position),y.rotation.copy(l.quaternion);let x=0;for(let y=0;y<144;y++){let m=h[y%h.length],p=m.age,b=Math.floor(y/h.length)%2===0?-1:1,M=6.283*re(y,422)+p*3.5*b+d*.78,v=.073+(.11+re(y,843)*.23)*p;u.set(-7.11-p*1.51,.38+Math.sin(M)*v,b*2.58+Math.cos(M)*v),u.applyQuaternion(m.rotation).add(m.craft),u.y+=p*(.31+.33*re(y,603));let w=mt(Re.y-u.y,.05,.75),S=1-mt(p,.39,1.23);w*S<.025||(s.setXYZ(x,u.x,u.y,u.z),r.setXY(x,f*w*S*(.13+.22*re(y,200)),18+54*re(y,91)),x++)}n.setDrawRange(0,x),s.needsUpdate=!0,r.needsUpdate=!0}}var Df=i=>new Qt(i.map(e=>new I(...e))),Ea=Hb.map(i=>({...i,camera:Df(i.camera),ship:Df(i.ship),aim:Df(i.aim)}));function aM(i,e,t,n,s,r){let a=n-r,o=1-mt(n,s.end-.75,s.end),c=mt(a,0,.45)*o,l=s===Ea[0]||s===Ea.at(-1),u=i.createLinearGradient(0,t*.63,0,t);u.addColorStop(0,"#071a1800"),u.addColorStop(1,"#071614c9"),i.fillStyle=u,i.fillRect(0,t*.63,e,t*.37),i.save(),i.globalAlpha=c,i.fillStyle="#e8bb7b",i.font="600 "+Math.round(e*.012)+"px sans-serif";let h=e*.061;i.fillText(s.label,h,t*.8),i.fillStyle="#fff5db",i.font=Math.round(e*(l?.046:.04))+"px Georgia, serif",i.fillText(s.title,h,t*.875),i.fillStyle="#e0e5ce",i.font="500 "+Math.round(e*.012)+"px sans-serif",i.fillText(s.sub,h,t*.925),i.restore();let d=Math.max(1-mt(n,0,.7),mt(n,Nf-1.05,Nf));d>0&&(i.fillStyle="rgba(8,20,17,"+d+")",i.fillRect(0,0,e,t))}async function Ag(i,e,{samples:t=1,shutterSeconds:n=1/48,continuous:s=!1,contactShadows:r=s,interactive:a=!1}={}){let o=new hu({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!a});o.setSize(i,e,!a),o.setPixelRatio(1),o.toneMapping=So,o.toneMappingExposure=1.05,o.shadowMap.enabled=!1,o.shadowMap.type=ur;let c=document.createElement("canvas");c.width=i,c.height=e;let l=c.getContext("2d",{alpha:!1}),u=new Ya;u.fog=new sa("#adcac9",.00123);let h=$=>a?$.catch(ue=>(console.warn("Optional tour scenery could not load:",ue),null)):$,[d,f]=s&&!a?await Promise.all([Kb(!1),Vb(!1)]):[null,null],x=d?null:Jb(u);d&&Zb(u,d);let y=new xo("#d6e5ff","#8a7957",s?.65:1.52);u.add(y);let m=new lr(s?"#fff0da":"#ffe0ae",s?3.1:2.15);m.position.set(-320,500,270),m.castShadow=!0;let p=s?Ft:1,b=s&&!a?4096:2048;m.shadow.mapSize.set(b,b),Object.assign(m.shadow.camera,{left:-510*p,right:510*p,bottom:-550*p,top:520*p,near:10,far:1100}),m.shadow.normalBias=.32,m.shadow.bias=-15e-5,u.add(m);let M=d?d.direction.clone().multiplyScalar(495):new I(-290,320,230),v=new I,w=a?165:235,S=new I().crossVectors(ut.DEFAULT_UP,M).normalize(),A=new I().crossVectors(M,S).normalize(),g=2*w/m.shadow.mapSize.x;s&&(u.add(m.target),Object.assign(m.shadow.camera,{left:-w,right:w,bottom:-w,top:w,near:40,far:900}),m.shadow.camera.updateProjectionMatrix(),m.shadow.normalBias=a?.078:.125,m.shadow.bias=-13e-5,m.shadow.radius=2);let _={value:0},E=s?lg(p):null,P=s?j0(u,_,E):null,D=P?ag(u):null,C=new Ke;C.scale.set(p,1,p),u.add(C);let R=Wb(C,f,s?_:null,p,D?.strength,E);P&&f&&Xb(C,P,p,f);let N=jb(C,R.texture,p,s,d,D?.strength,f?.lagoonSand),U=P?ng(u,p,qo):null,F;if(P&&!window.NautilusGL){let $=y0(p);F=v0(),$.add(F),u.add($)}let H=P?[...P.gaps,[us.x/p,us.z/p,17,15],[Us.x+8,Us.z,38,17]]:[],O=ug(C,qo,H,a,D?.strength,E);tg(C,qo),qb(C);let G;s&&(G=Yb(C,P.gaps,_,E,a),iM(C,_,p),a||await hg(C,_,D.strength));let W=d||a?[]:Qb(u),Y=$b(C,s),Z=Eg({reelDetail:null});if(Z.setPaint("sand-beige"),s){let $=new Set;Z.ship.traverse(ue=>{if(ue.isMesh)for(let fe of[ue.material].flat())$.has(fe)||(Fo(fe,_,p,Re),$.add(fe))})}Z.setUnderway(!0),Z.updateLandingGear(!1),Z.updatePropellers(!1,0),Z.ship.scale.setScalar(2.05),Z.ship.traverse($=>{$.isMesh&&!$.userData.exposureSurface&&($.castShadow=!0,$.receiveShadow=!0)}),u.add(Z.ship);let[Te,xe]=P?[[],()=>{}]:await Promise.all([eM(u),nM(u)]),Ne=sM(C),Q=P?rM(u,P):null,te=u.fog,ye=new sa(s?"#2a6a60":"#3a7973",s?.029:.048),ce=te.clone(),se=new _e("#7e9197"),be=new _e("#fff0da"),Ve=new _e("#d5dff0"),X=new Bt(46,i/e,1,5600),ne=P?rg(U,P.follow,xn,p):null,pe=xn+sg,ge=new I,ve=t>1?pg(o,i,e,t,n,r&&s,s?Re.y:null):null;function Ye($,ue,fe){let le=un(($-fe)/(ue.end-fe),0,1),Pe=ue.ship.getPoint(le),Ie=ue.ship.getTangent(le);Z.ship.position.copy(Pe),Z.ship.rotation.set(.035*Math.sin($*1.7),Math.atan2(-Ie.z,Ie.x),-.1-.1*Math.sin(le*Math.PI),"YXZ"),ue.camera.getPoint(le,X.position),X.position.y=Math.max(X.position.y,hn(X.position.x,X.position.z)+(ue.submerged?.45:5)),ue.aim.getPoint(le,ge),X.lookAt(ge),N.time.value=$,N.submerged.value=ue.submerged?1:0,N.lagoonMaterial.transparent!==!!ue.submerged&&(N.lagoonMaterial.transparent=!!ue.submerged,N.lagoonMaterial.depthWrite=!ue.submerged,N.lagoonMaterial.needsUpdate=!0),u.fog=ue.submerged?ye:te,Ne.particles.visible=!!ue.submerged,Ne.time.value=$,xe($,!!ue.submerged),Y($),O($,X);for(let{sprite:Qe,x:k}of W)Qe.position.x=k+$*2.1;for(let Qe of Te)Qe($);o.render(u,X)}let Ze=[...q0(),{id:"gate",name:"Saurian Safari front gate",start:xn}],tt=[[-.28,.19],[0,-.32],[.28,.13]];function nt($,ue,fe,le,Pe=$,Ie){let Qe=$>=xn;Z.ship.visible=!le?.watch;let k;le?(Z.ship.position.copy(le.position),Z.ship.rotation.set(0,le.heading,le.bank,"YXZ"),X.position.copy(le.eye),X.lookAt(le.target),k=X.position.y<Re.y&&Wt(X.position.x/p,X.position.z/p,Re.x,Re.z,Re.rx,Re.rz)<1,Rf(Z,le.gear),U.pose($,le.gateOpen?1:0)):(k=!Qe&&P.follow($,X,Z.ship),Rf(Z,Qe?ne($,X,Z.ship):0)),v.copy(Z.ship.position).lerp(X.position,.25);for(let Ce of[S,A]){let de=v.dot(Ce);v.addScaledVector(Ce,Math.round(de/g)*g-de)}m.target.position.copy(v),m.position.copy(m.target.position).add(M);let ie=Wt(X.position.x/p,X.position.z/p,Re.x,Re.z,Re.rx,Re.rz)<1.12?1-mt(X.position.y,Re.y-.3,Re.y+.12):0,Se=D.pose($);m.intensity=Ae.lerp(3.1,1.9,ie)*(1-.87*Se),m.color.copy(be).lerp(Ve,Se),y.intensity=1.75+.24*Se,u.backgroundIntensity=1.14-.58*Se,u.environmentIntensity=.74-.17*Se,N.time.value=$,N.submerged.value=ie,N.lagoonMaterial.transparent=ie>0,N.lagoonMaterial.depthWrite=ie===0,ce.color.copy(te.color).lerp(se,Se).lerp(ye.color,ie),ce.density=Ae.lerp(te.density+.0046*Se,ye.density,ie),u.fog=ce,Ne.particles.visible=k,Ne.time.value=$,O($,X),Y($);for(let{sprite:Ce,x:de}of W)Ce.position.x=de+$*2.1;if(F?.userData.pose(Pe*.12%1),P.pose(Pe,X,!0),G?.(X),Q($,ie),Ie){Ie($,ie);return}if(ve&&t===tt.length){let[Ce,de]=tt[ue],Be=X.projectionMatrix;Be.elements[8]+=Ce*2/i,Be.elements[9]+=de*2/e,X.projectionMatrixInverse.copy(Be).invert();try{fe?.(X,ie),o.render(u,X)}finally{Be.elements[8]-=Ce*2/i,Be.elements[9]-=de*2/e,X.projectionMatrixInverse.copy(Be).invert()}}else fe?.(X,ie),o.render(u,X)}function B($){ve?ve($,0,pe,nt):nt($,0),l.drawImage(o.domElement,0,0);let ue=Ze.findLast(le=>le.start<=$),fe=1-mt($-ue.start,3.1,4.1);if(fe>0){l.save(),l.globalAlpha=fe;let le=l.createLinearGradient(0,e*.74,0,e);le.addColorStop(0,"transparent"),le.addColorStop(1,"#071614d9"),l.fillStyle=le,l.fillRect(0,e*.74,i,e*.26),l.fillStyle="#efbd71",l.font="600 "+Math.round(i*.015)+"px sans-serif",l.fillText("ISLA NUBLAR  /  NAUTILUS",i*.06,e*.84),l.fillStyle="#fff5db",l.font=Math.round(i*.034)+"px Georgia",l.fillText(ue.name,i*.06,e*.915),l.restore()}return c}function gt($){if(P)return B($);let ue=Ea.findIndex(Ie=>$<Ie.end);ue<0&&(ue=Ea.length-1);let fe=Ea[ue],le=ue?Ea[ue-1].end:0,Pe=Ie=>Ye(Ie,fe,le);return ve?ve($,le,fe.end,Pe):Pe($),l.drawImage(o.domElement,0,0),aM(l,i,e,$,fe,le),c}let at=new _o,z=null,T=!0,q=-1/0,J=new I;a&&(o.shadowMap.autoUpdate=!1);function ae($,ue){if(o.shadowMap.enabled){let fe=performance.now();(fe-q>=110||v.distanceToSquared(J)>100)&&(o.shadowMap.needsUpdate=!0,q=fe,J.copy(v))}z&&T&&ue>.001?z($,0,1/0,(fe,le,Pe)=>{Pe(X,ue),o.render(u,X)}):o.render(u,X)}let Me=new WeakMap;u.traverse($=>{if(!$.isMesh||!$.material?.isMeshStandardMaterial)return;let ue=$.material;Me.has(ue)||Me.set(ue,new On({color:ue.color,map:ue.map,vertexColors:ue.vertexColors,emissive:ue.emissive,side:ue.side,alphaTest:ue.alphaTest,transparent:ue.transparent,opacity:ue.opacity})),$.material=Me.get(ue)});function Ee($){$.updateWorldMatrix(!0,!0);let ue=$.matrixWorld.clone().invert(),fe=new Map;$.traverseVisible(le=>{if(!le.isMesh||le.isInstancedMesh||le.isSkinnedMesh||le.material.transparent||!le.material.isMeshLambertMaterial)return;for(let Ie=le.parent;Ie!==$;Ie=Ie.parent)if(Ie.name.endsWith("gate leaf")||Ie.name==="Retractable landing gear")return;let Pe=le.geometry.id+":"+le.material.id;fe.has(Pe)||fe.set(Pe,[]),fe.get(Pe).push(le)});for(let le of fe.values()){if(le.length<3)continue;let{geometry:Pe,material:Ie}=le[0],Qe=new Lt(Pe,Ie,le.length);le.forEach((k,we)=>{Qe.setMatrixAt(we,new He().multiplyMatrices(ue,k.matrixWorld)),k.removeFromParent()}),Qe.computeBoundingSphere(),$.add(Qe)}}Ee(C),Ee(Z.ship),Ee(u.getObjectByName("Saurian Safari front gate"));let oe=C.getObjectByName("Island terrain");if(oe.visible=!1,!window.NautilusGL){let $=oe.geometry,ue=20,fe=new I,le=M.clone().normalize(),Pe=new _e,Ie=$.attributes;for(let k=0;k<Ie.position.count;k++){fe.fromBufferAttribute(Ie.normal,k);let we=.48+.95*Math.max(0,fe.dot(le));Pe.fromBufferAttribute(Ie.color,k).multiplyScalar(we),Ie.color.setXYZ(k,Pe.r,Pe.g,Pe.b)}let Qe=new Yt({vertexColors:!0});for(let k=0;k<nn;k+=ue)for(let we=0;we<nn;we+=ue){let ie=new et;ie.setAttribute("position",Ie.position),ie.setAttribute("color",Ie.color);let Se=[],Ce=new qt;for(let de=k;de<Math.min(k+ue,nn);de++){let Be=(de*nn+we)*6,Ge=Be+Math.min(ue,nn-we)*6;for(let _t=Be;_t<Ge;_t++){let xt=$.index.getX(_t);Se.push(xt),Ce.expandByPoint(fe.fromBufferAttribute(Ie.position,xt))}}ie.setIndex(Se),ie.boundingSphere=Ce.getBoundingSphere(new mn),C.add(new Ue(ie,Qe))}}let he=a&&P?{canvas:o.domElement,draw($,ue,fe){nt($,0,void 0,ue,fe,ae)},setEffects($){T=$,o.shadowMap.enabled=!1,$&&(q=-1/0)},nearby:()=>P.nearby(X.position),gate:U,pose:()=>({position:Z.ship.position.clone(),eye:X.position.clone(),heading:Z.ship.rotation.y}),resize($,ue){o.setSize($,ue,!1),z?.resize($,ue),X.aspect=$/ue,X.updateProjectionMatrix()},pick($,ue){at.setFromCamera(new me($,ue),X);let fe=P.pick(at);if(!fe)return null;let le=at.intersectObject(C.children.find(Pe=>Pe.name==="Island terrain"))[0];return!le||fe.distance<le.distance?fe.name:null}}:void 0;return{render:gt,live:he,prepare:P?($,ue)=>P.prepare($,ne.position,ue,a):void 0,residentCount:P?.residentCount,flierCount:P?.flierCount,chapters:P?Ze:void 0,duration:P?pe:Nf}}var qe=i=>document.getElementById(i),Nu=qe("view"),zu=qe("drawer"),ms=qe("nearby"),Vn=qe("tour"),Yo=qe("projector"),br=qe("animal-tip"),Tr=qe("chapter"),wi=qe("pause"),Ng=qe("pilot"),Uu=qe("navigation-screen"),ks=qe("navigation-map"),Fu=[...Vn.querySelectorAll(".handles button")];function hi(i){i!=="science-panel"&&Vs&&Vg();let e=Fu.find(t=>t.getAttribute("aria-expanded")==="true");i?Vn.dataset.panel=i:delete Vn.dataset.panel;for(let t of Fu){let n=qe(t.getAttribute("aria-controls")),s=n.id===i;n.hidden===s&&(n.hidden=!s,n.inert=!s,t.setAttribute("aria-expanded",String(s)),s&&(n.scrollTop=0))}!i&&e&&e.focus({preventScroll:!0}),Vn.scrollLeft=0,Ln.clear(),Hs(),Uu.hidden||(ks.hasAttribute("src")?Ff():ks.src=ks.dataset.src)}var ds=qe("tour-music"),Pu=qe("music-toggle"),Iu=!1,oM=new Map(Bo.map(i=>[i.taxon,i])),cM=new Set(["Archaeopteryx","Microraptor"]),lM=fetch(new URL("./collections-edge3.json",import.meta.url)).then(i=>i.ok?i.json():{}).catch(()=>({})),Ln=new Set,uM=new Set(["w","a","s","d","q","e","arrowleft","arrowright","arrowup","arrowdown"]),Lu=new I,Rg=new I,yn=new I,$e={position:new I,eye:new I,target:new I,heading:0,bank:0,ground:!1,gateOpen:!1,gear:0},zg=i=>wu.find(e=>e.taxa.includes(i)),Zt,fn,Dn=!1,di=!1,Nn=0,gs=0,Er=0,Ug=Dd(Ft);Ug.position.watch=!0;var Ar=Dd(Ft);Ar.eye.x+=14;Ar.eye.y+=1.7;Ar.target.z-=6;Ar.position.copy(Ar.eye);Ar.position.watch=!0;var Fg=()=>Vs?Ar:Ug,$n=!1,xs=!1,Wu=0,Og=3.28,Mr=0,wr=.21,$o=22,Ou=0,Bu=0,Cg="",En,fs,ku,Pg=0,Ig,Aa=1,Ko=20,Hu=0,Vu=()=>Vn.classList.contains("projector-active");function Gu(){let i=Nu.getBoundingClientRect();if(!i.width||!i.height)return;if(window.NautilusGL){Zt.resize(1920,1080);return}if(Vu()){let t=Math.min(1920/i.width,1080/i.height);Zt.resize(Math.round(i.width*t),Math.round(i.height*t));return}let e=Aa*Math.min(1,1024/i.width,640/i.height);Zt.resize(Math.max(1,Math.round(i.width*e)),Math.max(1,Math.round(i.height*e)))}function Uf(){fs=void 0,zu.classList.remove("open"),zu.inert=!0,ms.value=""}function Bg(i,e){return e?.marine?"Marine reptile":cM.has(i)?"Flying dinosaur":"Dinosaur"}function kg(i,e){let t=Zt.canvas.getBoundingClientRect();return Zt.pick((i-t.left)/t.width*2-1,1-(e-t.top)/t.height*2)}function Hs(){br.hidden=!0,ku=void 0}function hM(i){if(!ku||i-Pg<200)return;Pg=i;let{x:e,y:t}=ku;if(En||document.elementFromPoint(e,t)!==Zt.canvas){Hs();return}let n=kg(e,t);if(br.hidden=!n,!n)return;if(n!==Ig){Ig=n;let a=zg(n);qe("tip-name").textContent=n,qe("tip-detail").textContent=[Bg(n,a),a?.name].filter(Boolean).join(" \xB7 ")}let s=Nu.getBoundingClientRect();br.style.left=Math.max(6,Math.min(e-s.left+14,s.width-br.offsetWidth-6))+"px";let r=t-s.top+16;br.style.top=Math.max(6,r+br.offsetHeight>s.height?t-s.top-br.offsetHeight-10:r)+"px"}function Lg(i){Vs&&Vg();let e=oM.get(i);if(!e)return;let t=zg(i),n=Bg(i,t);Hs(),hi("science-panel"),fs=i,qe("animal-kind").textContent=n,qe("animal-name").textContent=i,qe("animal-habitat").textContent=t?.description??"A resident of Saurian Safari.";let s=qe("animal-source");s.href=e.source,s.textContent=e.credit?"Model by "+e.credit+" \u2197":"Model source \u2197",zu.inert=!1,zu.classList.add("open"),[...ms.options].some(u=>u.value===i)&&(ms.value=i);let r=[["Park zone",t?.name??"South Reserve"]],a=qe("fossil-source");a.hidden=!0;let o=qe("collection-note");o.textContent="Checking the fossil atlas\u2026";let c=qe("animal-facts"),l=()=>c.replaceChildren(...r.flatMap(([u,h])=>{let d=document.createElement("dt"),f=document.createElement("dd");return d.textContent=u,f.textContent=h,[d,f]}));l(),lM.then(u=>{if(fs!==i)return;let h=u[i];if(!h?.example){o.textContent="No matching collection is available in this atlas snapshot. This does not mean no fossils exist.";return}let d=h.example,f=d.country;try{f&&Intl.DisplayNames&&(f=new Intl.DisplayNames(["en"],{type:"region"}).of(f))}catch{}r.push(["Collections",h.sites.toLocaleString()],["Example",d.name],["Location",[d.region,f].filter(Boolean).join(", ")||"Unspecified"]),d.formation&&r.push(["Rock unit",d.formation]),l(),o.textContent="These are matching fossil collections in our atlas. Several collections can come from one site.",a.href="https://paleobiodb.org/classic/basicCollectionSearch?collection_no="+d.id,a.textContent="Paleobiology Database #"+d.id+" \xB7 CC BY 4.0 \u2197",a.hidden=!1})}var Vs=null,Hg=qe("field-lab"),dM=[{title:"How high could it reach?",clue:"Watch Brachiosaurus feed. Follow the slope of its back from its hips to its shoulders. Its front legs were longer than its back legs.",question:"Which claim does its skeleton support?",choices:["It could reach high branches.","It ate only one kind of tree."],answer:0,hint:"Leg length tells us about reach. What evidence would identify the plant?",why:"Long forelimbs raised the shoulders. Together with a long neck, they put high leaves within reach. The exact feeding motion is our reconstruction.",credit:"Natural History Museum, London \xB7 Brachiosaurus"},{title:"What did the fossil tell us?",clue:"A collection from Bone Cabin Quarry in Wyoming lists Brachiosaurus. Compare that record with the animal on screen.",question:"Which detail can you check in the collection record?",choices:["The exact color of its skin","Where researchers found the fossil"],answer:1,hint:"The record names a quarry and a state. Which claim does that help you test?",why:"The quarry links the animal to a real place. Our artists chose the colors. Finding a fossil in Wyoming does not tell us that it lived only there.",credit:"Paleobiology Database \xB7 Collection 22648 \xB7 Occurrence 632806 \xB7 CC BY 4.0"},{title:"Who swims here?",clue:"Look at the limbs of a swimmer. Compare them with a plesiosaur\u2019s four flippers. Plesiosaurs lived alongside some dinosaurs.",question:"How do scientists classify plesiosaurs?",choices:["As a separate group of marine reptiles","As dinosaurs because they lived at the same time"],answer:0,hint:"Sharing a time period does not establish a family relationship. Think about ancestry.",why:"Plesiosaurs belonged to a different branch of the reptile family tree. Flippers help explain how they moved. Classification depends on ancestry.",credit:"Natural History Museum, London \xB7 What is a plesiosaur?"}];function Vg(){if(!Vs)return;let i=Vs;Vs=null,Hg.hidden=!0,qe("science-home").hidden=qe("tray").hidden=!1,{tourTime:Nn,renderTime:gs,wildlifeTime:Er,watching:$n,stopped:di,waitingForHerd:xs}=i,Wu=performance.now()+8e3,Tr.value=i.chapter,Dn=i.piloting,ps(i.piloting),wi.textContent=i.pause,qe("mode").textContent=i.mode,Qo()}function Gg(i){let e=dM[i],t=qe("lab-next"),n=qe("lab-feedback"),s=qe("lab-options");if(qe("science-panel").scrollTop=0,s.replaceChildren(),n.textContent="",qe("lab-clue").hidden=!1,t.hidden=!0,qe("lab-step").textContent=e?"Field lab \xB7 "+(i+1)+" of 3":"Field lab \xB7 3 of 3 complete",qe("lab-title").textContent=e?.title??"Make a case",qe("lab-clue").textContent=e?.clue??"Tell a partner one claim you can support with evidence and one detail the model maker had to imagine.",qe("lab-question").textContent=e?.question??"What new fossil would help you test your idea?",qe("lab-credit").textContent=e?.credit??"Use a bone, a fossil location or a feature of the swimming reptiles as your example.",!e){qe("lab-exit").focus();return}i===0&&Jo(-1),i===2&&(Jo(fn.chapters.find(r=>r.name==="Kelp Lagoon").start),di=!0,wi.textContent="Play",qe("mode").textContent="Kelp Lagoon \xB7 Observation");for(let[r,a]of e.choices.entries()){let o=document.createElement("button");o.textContent=a,o.onclick=()=>{if(r!==e.answer)n.textContent=e.hint,o.disabled=!0,s.children[e.answer].focus();else{qe("lab-clue").hidden=!0,n.textContent=e.why;for(let c of s.children)c.disabled=!0;o.classList.add("supported"),t.textContent=i===2?"Discuss your evidence":"Next question",t.hidden=!1,t.focus()}n.scrollIntoView({block:"nearest"})},s.append(o)}t.onclick=()=>Gg(i+1),s.firstChild.focus({preventScroll:!0})}function fM(){Vs={tourTime:Nn,renderTime:gs,wildlifeTime:Er,watching:$n,stopped:di,piloting:Dn,waitingForHerd:xs,pause:wi.textContent,chapter:Tr.value,mode:qe("mode").textContent},qe("science-home").hidden=qe("tray").hidden=!0,Hg.hidden=!1,Gg(0)}var Zo=qe("notes-toggle"),Du=qe("field-note");function pM(i){if(Dn||$n||Vs||Zo.getAttribute("aria-pressed")!=="true"){Du.hidden=!0;return}let e=jf(fn.chapters,fn.chapters.indexOf(i),Nn,fn.duration);if(!e){Du.hidden=!0;return}let t=e.title+" \xB7 "+e.action;qe("note-text").textContent!==e.text&&(qe("note-label").textContent=t,qe("note-text").textContent=e.text),Du.hidden&&(Du.hidden=!1)}Zo.onclick=()=>{let i=Zo.getAttribute("aria-pressed")!=="true";Zo.setAttribute("aria-pressed",String(i)),Zo.textContent=i?"Field notes on":"Field notes off",Ou=0};var Sr=()=>Nn>=fn.duration;function ps(i){if(i&&$n&&($n=!1,wi.textContent="Pause"),i&&(xs=!1),i&&!Dn){let e=Zt.pose();$e.position.copy(e.position),$e.eye.copy(e.eye),$e.heading=e.heading,yn.subVectors(e.eye,e.position),$e.gateOpen=Sr(),$e.ground=$e.gateOpen,$e.gear=$e.ground?1:0,Mr=$e.ground?e.heading-Math.PI/2:Math.atan2(yn.x,yn.z),wr=Ae.clamp(Math.atan2(yn.y,Math.hypot(yn.x,yn.z)),.04,1.04),$o=Ae.clamp(yn.length(),9,66)}Dn=i,Ng.textContent=i?Sr()?"Return to landing":"Resume guided flight":Sr()?"Drive in":"Take controls",wi.hidden=i||Sr(),qe("touch").hidden=!i,qe("mode").textContent=i?$e.ground?"Ground driving":"Manual flight":Sr()?"Landed at the front gate":"Guided flight",Ou=0}function Wg(i,e){return wt(i/Ft,e/Ft)}function Dg(i,e){let t=Zt.gate,n=i-t.x,s=(1-Ae.smoothstep(Math.abs(e-t.z),8.2,10))*Ae.smoothstep(n,-20,-8.8)*(1-Ae.smoothstep(n,37,44));return Ae.lerp(Wg(i,e),t.y,s)}function zf(i){$e.ground=i,qe("mode").textContent=i?"Ground driving":"Manual flight"}function jo(i,e){e?Ln.add(i):Ln.delete(i)}function mM(i){let e=Ln.has("e"),t=Ln.has("q")&&!e;if($e.ground&&e&&zf(!1),Mr+=((Ln.has("arrowleft")?1:0)-(Ln.has("arrowright")?1:0))*i*1.5,wr=Ae.clamp(wr+((Ln.has("arrowup")?1:0)-(Ln.has("arrowdown")?1:0))*i,.04,1.12),Lu.set(-Math.sin(Mr),0,-Math.cos(Mr)),Rg.set(Math.cos(Mr),0,-Math.sin(Mr)),yn.set(0,0,0),yn.addScaledVector(Lu,(Ln.has("w")?1:0)-(Ln.has("s")?1:0)),yn.addScaledVector(Rg,(Ln.has("d")?1:0)-(Ln.has("a")?1:0)),yn.lengthSq()>0){yn.normalize();let x=Math.atan2(-yn.z,yn.x),y=Math.atan2(Math.sin(x-$e.heading),Math.cos(x-$e.heading));$e.heading+=y*Math.min(1,i*5.5),$e.bank=Ae.lerp($e.bank,$e.ground?0:-y*.22,i*4);let m=i*($e.ground?8:Ln.has("shift")?76:39),p=$e.position.x+yn.x*m,b=$e.position.z+yn.z*m;$e.ground&&$e.position.x>=Zt.gate.x+4&&p<Zt.gate.x+4&&(!$e.gateOpen||Math.abs(b-Zt.gate.z)>3.8)&&Math.abs(b-Zt.gate.z)<60?$e.position.z=b:$e.position.addScaledVector(yn,m)}else $e.bank=Ae.lerp($e.bank,0,i*4);$e.position.y+=(Number(e)-Number(t))*i*20;let s=555*Ft;$e.position.x=Ae.clamp($e.position.x,-s,s),$e.position.z=Ae.clamp($e.position.z,-s,s);let{x:r,z:a}=$e.position,o=Dg(r,a),c=Math.max(o,...[[3,0],[-3,0],[0,3],[0,-3]].map(([x,y])=>Dg(r+x,a+y))),l=r/Ft,u=a/Ft,h=o<.45||o<Re.y+.22&&Wt(l,u,Re.x,Re.z,Re.rx,Re.rz)<1.2||o<wa(u)+.22&&oi(l,u,11)<11,d=!h&&c-o<.85,f=o+Au;if($e.ground&&h&&zf(!1),!$e.ground&&t&&d&&$e.position.y<=f&&zf(!0),$e.ground)$e.position.y=f,$e.bank=0,$e.gear=1;else{let x=d&&(t||$e.gear>0)?f:Math.max(c+4.3,3);$e.position.y=Ae.clamp($e.position.y,x,430),$e.gear=d&&(t||$e.gear>0)?1-Ae.smoothstep($e.position.y-f,1.9,5.4):0}$e.eye.copy($e.position).addScaledVector(Lu,-$o*Math.cos(wr)),$e.eye.y=Math.max($e.eye.y+$o*Math.sin(wr),Wg($e.eye.x,$e.eye.z)+2),$e.target.copy($e.position).addScaledVector(Lu,4.5)}function Xg(){let i=[...new Set(Zt.nearby())];fs&&!i.includes(fs)&&i.push(fs);let e=i.slice().sort().join("|");e!==Cg&&(Cg=e,ms.replaceChildren(new Option("Select an animal",""),...i.map(t=>new Option(t,t))),fs&&i.includes(fs)&&(ms.value=fs))}function Ff(){if(Uu.hidden||!ks.contentWindow)return;let{position:i,heading:e}=Zt.pose();ks.contentWindow.postMessage({type:"saurian-position",x:i.x/Ft,z:i.z/Ft,heading:e},location.origin)}function Jo(i){if(i===-1){$n=!0,di=!1,xs=!1,Nn=gs=33.28,ps(!1),qe("mode").textContent="Brachiosaurus \xB7 Feeding",wi.textContent="Resume flight",Tr.value="-1",Uf(),Hs(),Qo();return}if(!Number.isFinite(i)||i<0||i>=fn.duration)return;$n&&($n=!1,wi.textContent="Pause");let e=Sr(),t=fn.chapters.find(r=>r.name==="Kelp Lagoon"),n=i===fn.chapters[1].start,s=i+(n?Og:i===t?.start?3.5:.08);xs=n,Wu=performance.now()+8e3,Nn=gs=Er=s,e&&(di=!1,wi.textContent="Pause"),ps(!1),Hs(),Uf(),Qo()}async function Qo(){try{await fn.prepare(Nn,$n?Fg().position:Dn?$e.position.clone():void 0),qe("status").textContent=""}catch(i){console.error(i)}}function qg(i){let e=Math.max(0,i-Bu),t=Math.min(.1,e/1e3);if(Bu=i,Er+=Math.min(.25,e/1e3),e>0&&(Ko+=.045*(Math.min(e,150)-Ko)),i-Hu>2500){Hu=i;let n=Ko>34?Math.max(.58,Aa-.12):Ko<22?Math.min(1,Aa+.06):Aa;n!==Aa&&(Aa=n,n<=.76?Zt.setEffects(!1):n>=.9&&Zt.setEffects(!0),Vu()||Gu())}if(Dn?(mM(t),gs+=t):!$n&&!di&&!xs&&(Nn=Math.min(Nn+t,fn.duration),gs=Nn,Sr()&&(di=!0,ps(!1),Vn.dataset.panel||Fu.find(n=>n.getAttribute("aria-controls")==="control-panel").focus({preventScroll:!0}))),Zt.draw(gs,$n?Fg():Dn?$e:null,Er),hM(i),i-Ou>500){Ou=i,Xg(),xs&&(ms.options.length>1||i>=Wu)&&(xs=!1);let n=fn.chapters.findLast(s=>Nn>=s.start);pM(n),!$n&&!Dn&&qe("warp-panel").hidden&&(Tr.value=String(n.start)),Qo(),Ff()}requestAnimationFrame(qg)}function gM(){let i=!!(document.fullscreenEnabled&&Vn.requestFullscreen);i||(Yo.textContent="High resolution");let e=r=>{Vn.classList.toggle("projector-active",r),document.body.classList.toggle("projector-active",r),Yo.setAttribute("aria-pressed",String(r)),Yo.textContent=i?r?"Exit full screen":"Full screen":r?"Exit high resolution":"High resolution",Ko=20,Hu=performance.now(),Gu()};Yo.onclick=async()=>{Vu()?(document.fullscreenElement===Vn&&await document.exitFullscreen(),e(!1)):(e(!0),i&&await Vn.requestFullscreen().catch(()=>{}),document.fullscreenElement||(Yo.textContent="Exit high resolution"),hi(null))},Vn.addEventListener("fullscreenchange",()=>{document.fullscreenElement||e(!1)});let t=Zt.canvas;ks.addEventListener("load",()=>{ks.contentWindow.addEventListener("keydown",r=>{r.key==="Escape"&&(r.preventDefault(),hi(null))})}),t.tabIndex=0,t.setAttribute("aria-label","Live park view. Click an animal, or take controls and fly with the keyboard."),ds.volume=.6;let n=()=>{Pu.setAttribute("aria-pressed",String(!ds.paused)),Pu.textContent=ds.paused?"Music":"Mute music"};ds.addEventListener("play",n),ds.addEventListener("pause",n);let s=()=>{Iu||(Iu=!0,ds.play().catch(()=>{Iu=!1}))};Pu.onclick=()=>{Iu=!0,ds.paused?ds.play().catch(()=>{Pu.textContent="Retry music"}):ds.pause()},Ng.onclick=()=>{s(),ps(!Dn),hi(null),t.focus()},wi.onclick=()=>{if($n){Jo(fn.chapters[1].start),hi(null);return}di=!di,di||s(),wi.textContent=di?"Play":"Pause"};for(let r of Fu)r.onclick=()=>{let a=r.getAttribute("aria-controls");hi(qe(a).hidden?a:null)};qe("warp-go").onclick=()=>{Jo(Number(Tr.value)),hi(null),t.focus()};for(let r of Vn.querySelectorAll(".panel-close"))r.onclick=()=>hi(null);window.addEventListener("message",r=>{if(!(r.origin!==location.origin||r.source!==ks.contentWindow||Uu.hidden)&&(r.data?.type==="saurian-map-ready"&&Ff(),r.data?.type==="saurian-destination")){let a=r.data.id==="station"?"lagoon":r.data.id,o=a&&fn.chapters.find(l=>l.id===a),c=r.data.time;if(!Number.isFinite(c))return;Jo(o?.start??c*xn/102),hi(null)}}),qe("start-lab").onclick=fM,qe("lab-exit").onclick=()=>hi(null),ms.onchange=()=>ms.value?Lg(ms.value):Uf(),window.addEventListener("keydown",r=>{let a=r.key.toLowerCase();if(a==="escape"){Vn.dataset.panel?(r.preventDefault(),hi(null)):Vu()&&!document.fullscreenElement?e(!1):Dn&&ps(!1);return}Uu.hidden&&(r.target.matches?.("input,select,button,textarea")||r.metaKey||r.ctrlKey||r.altKey||(uM.has(a)||a==="shift")&&(!Dn&&a!=="shift"&&ps(!0),Dn&&(r.preventDefault(),jo(a,!0))))}),window.addEventListener("keyup",r=>jo(r.key.toLowerCase(),!1)),window.addEventListener("blur",()=>Ln.clear());for(let r of qe("touch").querySelectorAll("[data-key]"))r.onpointerdown=a=>{a.preventDefault(),r.setPointerCapture(a.pointerId),jo(r.dataset.key,!0)},r.onlostpointercapture=()=>jo(r.dataset.key,!1),r.onpointerup=()=>jo(r.dataset.key,!1);t.onpointerdown=r=>{if(r.button===0){if(Vn.dataset.panel){r.preventDefault(),hi(null);return}Hs(),t.focus({preventScroll:!0}),t.setPointerCapture(r.pointerId),En={id:r.pointerId,x:r.clientX,y:r.clientY,dx:0,dy:0,moved:!1}}},t.onpointermove=r=>{if(!En){r.pointerType==="mouse"&&(ku={x:r.clientX,y:r.clientY});return}if(En.id!==r.pointerId)return;let a=r.clientX-En.x,o=r.clientY-En.y;!En.moved&&Math.hypot(a,o)<5||(Dn||ps(!0),En.moved=!0,Mr-=(a-En.dx)*.008,wr=Ae.clamp(wr+(o-En.dy)*.006,.04,1.12),En.dx=a,En.dy=o)},t.onpointerup=r=>{if(En?.id===r.pointerId){if(!En.moved){let a=kg(r.clientX,r.clientY);a&&Lg(a)}En=void 0}},t.onpointerleave=Hs,t.onpointercancel=()=>{En=void 0,Hs()},t.addEventListener("wheel",r=>{r.preventDefault(),Dn||ps(!0),$o=Ae.clamp($o+r.deltaY*.026,9,66)},{passive:!1})}try{fn=await Ag(960,540,{continuous:!0,interactive:!0}),Zt=fn.live,Nu.append(Zt.canvas),Gu(),new ResizeObserver(Gu).observe(Nu),Nn=gs=Er=fn.chapters[1].start+Og;let i=Number(new URLSearchParams(location.search).get("start"));i>0&&i<fn.duration&&(Nn=gs=Er=i),xs=!(i>0),Wu=performance.now()+8e3,Tr.replaceChildren(new Option("Brachiosaurus \xB7 Feeding","-1"),...fn.chapters.map(e=>new Option(e.name,e.start))),Qo(),Tr.value=String(fn.chapters.findLast(e=>Nn>=e.start).start),Zt.draw(Nn),Xg(),gM(),matchMedia("(prefers-reduced-motion: reduce)").matches&&(di=!0,wi.textContent="Play"),qe("loading").hidden=!0,qe("controls").hidden=!1,Bu=performance.now(),Hu=Bu,requestAnimationFrame(qg)}catch(i){let e=/webgl|context/i.test(i?.message??"")?"This browser could not start WebGL. Try a browser with graphics acceleration enabled, or ":"The 3D tour could not start. Reload the page to retry, or ",t=document.querySelector("header nav a:last-child").cloneNode();qe("status").replaceChildren(e,t,"."),console.error(i)}
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
