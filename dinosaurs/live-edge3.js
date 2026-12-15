var dx=Object.defineProperty;var ju=(i,e)=>()=>(i&&(e=i(i=0)),e);var fx=(i,e)=>{for(var t in e)dx(i,t,{get:e[t],enumerable:!0})};function mx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dm(){let i=io("canvas");return i.style.display="block",i}function Zo(...i){let e="THREE."+i.shift();so?so("log",e,...i):console.log(e,...i)}function Nm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Nm(i);let e="THREE."+i.shift();if(so)so("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=Nm(i);let e="THREE."+i.shift();if(so)so("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $s(...i){let e=i.join(" ");e in rp||(rp[e]=!0,qe(...i))}function Um(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function cd(i,e){return(i%e+e)%e}function xx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _x(i,e,t){return i!==e?(t-i)/(e-i):0}function Wo(i,e,t){return(1-t)*i+t*e}function yx(i,e,t,n){return Wo(i,e,1-Math.exp(-t*n))}function vx(i,e=1){return e-Math.abs(cd(i,e*2)-e)}function Mx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wx(i,e){return i+Math.random()*(e-i)}function Ex(i){return i*(.5-Math.random())}function Tx(i){i!==void 0&&(op=i);let e=op+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ax(i){return i*$r}function Rx(i){return i*tr}function Cx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Px(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ix(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Dx(){let i={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $s("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $s("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sn]:{primaries:e,whitePoint:n,transfer:Ko,toXYZ:cp,fromXYZ:lp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:cp,fromXYZ:lp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}function nh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function uh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qs.fromArray(i,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),c=e.dot(qs),l=t.dot(qs),u=n.dot(qs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function Gx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Wx(i){Math.abs(i)>65504&&qe("DataUtils.toHalfFloat(): Value out of range."),i=ut(i,-65504,65504),ts.floatView[0]=i;let e=ts.uint32View[0],t=e>>23&511;return ts.baseTable[t]+((e&8388607)>>ts.shiftTable[t])}function Xx(i){let e=i>>10;return ts.uint32View[0]=ts.mantissaTable[ts.offsetTable[e]+(i&1023)]+ts.exponentTable[e],ts.floatView[0]}function fc(i,e,t,n,s,r){Yr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Oo.x=r*Yr.x-s*Yr.y,Oo.y=s*Yr.x+r*Yr.y):Oo.copy(Yr),i.copy(e),i.x+=Oo.x,i.y+=Oo.y,i.applyMatrix4(Bm)}function $x(i,e,t,n,s,r,o,a){let c;if(e.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Hi,a),c===null)return null;Mc.copy(a),Mc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Mc);return l<t.near||l>t.far?null:{distance:l,point:Mc.clone(),object:i}}function bc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,xc),i.getVertexPosition(c,_c),i.getVertexPosition(l,yc);let u=$x(i,e,t,n,xc,_c,yc,bp);if(u){let h=new I;Ri.getBarycoord(bp,xc,_c,yc,h),s&&(u.uv=Ri.getInterpolatedAttribute(s,a,c,l,h,new ue)),r&&(u.uv1=Ri.getInterpolatedAttribute(r,a,c,l,h,new ue)),o&&(u.normal=Ri.getInterpolatedAttribute(o,a,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};Ri.getNormal(xc,_c,yc,d.normal),u.face=d,u.barycoord=h}return u}function Ac(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Jc.fromBufferAttribute(a,s),$c.fromBufferAttribute(a,r),t.distanceSqToSegment(Jc,$c,yh,Ip)>n)return;yh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(yh);if(!(l<e.near||l>e.far))return{distance:l,point:Ip.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Up(i,e,t,n,s,r,o){let a=Ch.distanceSqToPoint(i);if(a<t){let c=new I;Ch.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function ld(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Bp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function i_(i,e){let t=1-i;return t*t*e}function s_(i,e){return 2*(1-i)*i*e}function r_(i,e){return i*i*e}function Xo(i,e,t,n){return i_(i,e)+s_(i,t)+r_(i,n)}function o_(i,e){let t=1-i;return t*t*t*e}function a_(i,e){let t=1-i;return 3*t*t*i*e}function c_(i,e){return 3*(1-i)*i*i*e}function l_(i,e){return i*i*i*e}function qo(i,e,t,n,s){return o_(i,e)+a_(i,t)+c_(i,n)+l_(i,s)}function u_(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=zm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=m_(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return fa(r,o,t,a,c,l,0),o}function zm(i,e,t,n,s){let r;if(s===T_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=zp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=zp(o/n|0,i[o],i[o+1],r);return r&&mo(r,r.next)&&(ma(r),r=r.next),r}function rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(mo(t,t.next)||Vt(t.prev,t,t.next)===0)){if(ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function fa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&v_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?d_(i,n,s,r):h_(i)){e.push(c.i,i.i,l.i),ma(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=f_(rr(i),e),fa(i,e,t,n,s,r,2)):o===2&&p_(i,e,t,n,s,r):fa(rr(i),e,t,n,s,r,1);break}}}function h_(i){let e=i.prev,t=i,n=i.next;if(Vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Go(s,a,r,c,o,l,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function d_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Vt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(u,h,d),y=Math.max(a,c,l),m=Math.max(u,h,d),p=Ph(f,g,e,t,n),b=Ph(y,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=b;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Go(a,u,c,h,l,d,v.x,v.y)&&Vt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Go(a,u,c,h,l,d,_.x,_.y)&&Vt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Go(a,u,c,h,l,d,v.x,v.y)&&Vt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Go(a,u,c,h,l,d,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function f_(i,e){let t=i;do{let n=t.prev,s=t.next.next;!mo(n,s)&&km(n,t,t.next,s)&&pa(n,s)&&pa(s,n)&&(e.push(n.i,t.i,s.i),ma(t),ma(t.next),t=i=s),t=t.next}while(t!==i);return rr(t)}function p_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S_(o,a)){let c=Vm(o,a);o=rr(o,o.next),c=rr(c,c.next),fa(o,e,t,n,s,r,0),fa(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function m_(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=zm(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(b_(l))}s.sort(g_);for(let r=0;r<s.length;r++)t=x_(s[r],t);return t}function g_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function x_(i,e){let t=__(i,e);if(!t)return e;let n=Vm(t,i);return rr(n,n.next),rr(t,t.next)}function __(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(mo(i,t))return t;do{if(mo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Hm(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);pa(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&y_(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function y_(i,e){return Vt(i.prev,i,e.prev)<0&&Vt(e.next,i,i.next)<0}function v_(i,e,t,n){let s=i;do s.z===0&&(s.z=Ph(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M_(s)}function M_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ph(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function b_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Go(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Hm(i,e,t,n,s,r,o,a)}function S_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!w_(i,e)&&(pa(i,e)&&pa(e,i)&&E_(i,e)&&(Vt(i.prev,i,e.prev)||Vt(i,e.prev,e))||mo(i,e)&&Vt(i.prev,i,i.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function mo(i,e){return i.x===e.x&&i.y===e.y}function km(i,e,t,n){let s=Nc(Vt(i,e,t)),r=Nc(Vt(i,e,n)),o=Nc(Vt(t,n,i)),a=Nc(Vt(t,n,e));return!!(s!==r&&o!==a||s===0&&Dc(i,t,e)||r===0&&Dc(i,n,e)||o===0&&Dc(t,i,n)||a===0&&Dc(t,e,n))}function Dc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Nc(i){return i>0?1:i<0?-1:0}function w_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&km(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pa(i,e){return Vt(i.prev,i,i.next)<0?Vt(i,e,i.next)>=0&&Vt(i,i.prev,e)>=0:Vt(i,e,i.prev)<0||Vt(i,i.next,e)<0}function E_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Vm(i,e){let t=Ih(i.i,i.x,i.y),n=Ih(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zp(i,e,t,n){let s=Ih(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ih(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Hp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function kp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function R_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function xr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vp(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=xr(i[t]);for(let s in n)e[s]=n[s]}return e}function Vp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function C_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ud(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}function Rs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function L_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Gp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function D_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function Gm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function N_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function U_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Gm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=N_(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}function Wp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function F_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ls;case"vector":case"vector2":case"vector3":case"vector4":return Oi;case"color":return _a;case"quaternion":return Mi;case"bool":case"boolean":return cs;case"string":return us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function O_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=F_(i.type);if(i.times===void 0){let n=[],s=[];D_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Hc(i.settings)&&(t.settings={inTangents:Rs(i.settings.inTangents,Float32Array),outTangents:Rs(i.settings.outTangents,Float32Array)}),t}function Xp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Jp(i,e){return i.distance-e.distance}function Bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Bh(r[o],e,t,!0)}}function Xm(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...Xm(i.children[t]));return e}function fd(i,e,t,n){let s=Y_(n);switch(t){case id:return i*e;case bo:return i*e/s.components*s.byteLength;case Tl:return i*e/s.components*s.byteLength;case oi:return i*e*2/s.components*s.byteLength;case Al:return i*e*2/s.components*s.byteLength;case sd:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case Rl:return i*e*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Ll:return Math.max(i,16)*Math.max(e,8)/4;case Cl:case Il:return Math.max(i,8)*Math.max(e,8)/2;case Dl:case Nl:case Fl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ul:case La:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ql:case eu:case tu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nu:case iu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Da:case su:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Y_(i){switch(i){case zn:case Qh:return{byteLength:1,components:1};case vo:case ed:case nn:return{byteLength:2,components:1};case wl:case El:return{byteLength:2,components:4};case Yn:case Sl:case bn:return{byteLength:4,components:1};case td:case nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var $p,Hh,Qp,dr,em,xo,Hi,tn,yt,ki,_o,kh,Vh,Gh,yl,fr,tm,nm,im,sm,rm,Ea,om,am,Wh,Xh,cm,lm,um,hm,dm,fm,pm,mm,gm,kc,Vc,Gc,eo,Wc,Xc,qc,Yc,vl,xm,_m,bi,qh,Yh,Kh,Ta,Zh,jh,Jh,Ah,ym,$h,Ns,pr,mr,Ml,Aa,yi,Fn,to,Ht,bl,gr,_t,yo,ri,zn,Qh,ed,vo,Sl,Yn,bn,nn,wl,El,Mo,td,nd,id,sd,Kn,Pi,Us,bo,Tl,oi,Al,Rl,Ra,Ca,Pa,Ia,Cl,Pl,Il,Ll,Dl,Nl,Ul,Fl,Ol,La,Bl,zl,Hl,kl,Vl,Gl,Wl,Xl,ql,Yl,Kl,Zl,jl,Jl,$l,Ql,eu,tu,nu,iu,Da,su,vm,Mm,bm,Qs,er,Bc,Rh,Zs,js,Yo,ru,Sm,rd,Na,So,wm,Ua,Em,Si,It,sn,Ko,bt,zc,Tm,Am,Rm,Cm,ou,Pm,Im,au,Lm,od,cu,ad,_i,no,rp,so,Fm,vi,_n,op,$r,tr,Me,ue,Tt,I,Ju,ap,rt,$u,cp,lp,at,Nr,Kc,Nx,ro,Ux,eh,rn,At,Zc,on,jo,jc,Fe,Ur,pi,Fx,Ox,bs,sc,Vn,up,hp,Ii,oo,Bx,dp,Fr,Zi,rc,Lo,zx,Hx,fp,pp,mp,gp,kx,Or,th,ct,ke,Vx,ao,Om,Ss,oc,ye,yn,co,Jo,mi,ji,ih,Ji,Br,zr,xp,sh,rh,oh,ah,ch,lh,Ri,en,$i,gi,ac,Hr,kr,Vr,ws,Es,Xs,Do,cc,lc,qs,ts,Rn,Qt,uc,qx,Lt,$o,Qo,Ne,Yx,No,hh,vn,Kx,ti,dh,Gr,Gn,Uo,mn,$e,is,An,Li,fh,Zx,jx,ni,Jx,Mn,nr,Wr,Fo,Xr,qr,Yr,Oo,Bm,hc,Bo,dc,_p,ph,yp,lo,Qi,mh,pc,mc,Cs,an,vp,Ys,gc,Mp,xc,_c,yc,gh,vc,bp,Mc,Pe,zo,Sp,wp,Qx,Ep,Sc,xh,Tp,_h,ea,uo,si,Ap,e_,ta,ss,Kr,Rp,wc,Cp,t_,Ho,ko,Ut,Ks,n_,Ec,Ps,rs,Jc,$c,Pp,Vo,Tc,yh,Ip,ir,Lp,Dp,Di,na,ho,Np,Ch,Rc,Cc,Is,ia,os,Ni,Qc,sa,On,sr,Gt,ra,el,Pc,Ic,vh,Lc,oa,Wn,fo,tl,Fp,Op,Mh,bh,Sh,qt,aa,nl,ca,il,la,ua,ha,sl,rl,da,po,Lh,Js,ga,A_,Ls,cn,Cn,as,or,lu,P_,I_,Rt,ol,st,ln,Ui,al,cl,Fi,ll,xa,ul,hl,Bn,cs,_a,ls,dl,Mi,us,Oi,hs,Ci,fl,Wm,Xn,es,Dh,Bi,Zr,pl,ya,ar,cr,va,wh,qp,Yp,go,Uc,Fc,Ai,lr,Ts,Kp,Zp,Nt,Nh,Ma,Uh,ur,Ds,Fh,hr,qn,Eh,ba,jr,Jr,ml,gl,xl,hd,B_,dd,z_,H_,k_,V_,G_,W_,X_,Oh,Pt,_l,q_,zi,jp,Sa,zh,As,Oc,Th,wa,pd=ju(()=>{"use strict";$p=0,Hh=1,Qp=2,dr=1,em=2,xo=3,Hi=0,tn=1,yt=2,ki=0,_o=1,kh=2,Vh=3,Gh=4,yl=5,fr=100,tm=101,nm=102,im=103,sm=104,rm=200,Ea=201,om=202,am=203,Wh=204,Xh=205,cm=206,lm=207,um=208,hm=209,dm=210,fm=211,pm=212,mm=213,gm=214,kc=0,Vc=1,Gc=2,eo=3,Wc=4,Xc=5,qc=6,Yc=7,vl=0,xm=1,_m=2,bi=0,qh=1,Yh=2,Kh=3,Ta=4,Zh=5,jh=6,Jh=7,Ah="attached",ym="detached",$h=300,Ns=301,pr=302,mr=303,Ml=304,Aa=306,yi=1e3,Fn=1001,to=1002,Ht=1003,bl=1004,gr=1005,_t=1006,yo=1007,ri=1008,zn=1009,Qh=1010,ed=1011,vo=1012,Sl=1013,Yn=1014,bn=1015,nn=1016,wl=1017,El=1018,Mo=1020,td=35902,nd=35899,id=1021,sd=1022,Kn=1023,Pi=1026,Us=1027,bo=1028,Tl=1029,oi=1030,Al=1031,Rl=1033,Ra=33776,Ca=33777,Pa=33778,Ia=33779,Cl=35840,Pl=35841,Il=35842,Ll=35843,Dl=36196,Nl=37492,Ul=37496,Fl=37488,Ol=37489,La=37490,Bl=37491,zl=37808,Hl=37809,kl=37810,Vl=37811,Gl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,Kl=37817,Zl=37818,jl=37819,Jl=37820,$l=37821,Ql=36492,eu=36494,tu=36495,nu=36283,iu=36284,Da=36285,su=36286,vm=2200,Mm=2201,bm=2202,Qs=2300,er=2301,Bc=2302,Rh=2303,Zs=2400,js=2401,Yo=2402,ru=2500,Sm=2501,rd=0,Na=1,So=2,wm=3200,Ua=0,Em=1,Si="",It="srgb",sn="srgb-linear",Ko="linear",bt="srgb",zc=7680,Tm=519,Am=512,Rm=513,Cm=514,ou=515,Pm=516,Im=517,au=518,Lm=519,od=35044,cu=35048,ad="300 es",_i=2e3,no=2001;rp={},so=null;Fm={[kc]:Vc,[Gc]:qc,[Wc]:Yc,[eo]:Xc,[Vc]:kc,[qc]:Gc,[Yc]:Wc,[Xc]:eo},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],op=1234567,$r=Math.PI/180,tr=180/Math.PI;Me={DEG2RAD:$r,RAD2DEG:tr,generateUUID:ii,clamp:ut,euclideanModulo:cd,mapLinear:xx,inverseLerp:_x,lerp:Wo,damp:yx,pingpong:vx,smoothstep:Mx,smootherstep:bx,randInt:Sx,randFloat:wx,randFloatSpread:Ex,seededRandom:Tx,degToRad:Ax,radToDeg:Rx,isPowerOfTwo:Cx,ceilPowerOfTwo:Px,floorPowerOfTwo:Ix,setQuaternionFromProperEuler:Lx,normalize:Et,denormalize:xi},ue=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(h!==y||c!==d||l!==f||u!==g){let m=c*d+l*f+u*g+h*y;m<0&&(d=-d,f=-f,g=-g,y=-y,m=-m);let p=1-a;if(m<.9995){let b=Math.acos(m),v=Math.sin(b);p=Math.sin(p*b)/v,a=Math.sin(a*b)/v,c=c*p+d*a,l=l*p+f*a,u=u*p+g*a,h=h*p+y*a}else{c=c*p+d*a,l=l*p+f*a,u=u*p+g*a,h=h*p+y*a;let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ap.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ap.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ju.copy(this).projectOnVector(e),this.sub(Ju)}reflect(e){return this.sub(Ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ju=new I,ap=new Tt,rt=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],b=s[1],v=s[4],_=s[7],w=s[2],S=s[5],T=s[8];return r[0]=o*y+a*b+c*w,r[3]=o*m+a*v+c*S,r[6]=o*p+a*_+c*T,r[1]=l*y+u*b+h*w,r[4]=l*m+u*v+h*S,r[7]=l*p+u*_+h*T,r[2]=d*y+f*b+g*w,r[5]=d*m+f*v+g*S,r[8]=d*p+f*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return $s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($u.makeScale(e,t)),this}rotate(e){return $s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($u.makeRotation(-e)),this}translate(e,t){return $s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$u=new rt,cp=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lp=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at=Dx();Kc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=io("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nx=0,ro=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qu(s[o].image)):r.push(Qu(s[o]))}else r=Qu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Ux=0,eh=new I,rn=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fn,s=Fn,r=_t,o=ri,a=Kn,c=zn,l=i.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=ii(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=$h;rn.DEFAULT_ANISOTROPY=1;At=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(f+1)/2,w=(p+1)/2,S=(u+d)/4,T=(h+y)/4,x=(g+m)/4;return v>_&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=T/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=x/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=x/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-y)/b,this.z=(d-u)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zc=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new rn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jo=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},jc=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Fe=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,y,m)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ur.setFromMatrixColumn(e,0).length(),r=1/Ur.setFromMatrixColumn(e,1).length(),o=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,y=l*h;t[0]=d+y*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,y=l*h;t[0]=d-y*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+y,t[1]=c*h,t[5]=y*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fx,e,Ox)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),bs.crossVectors(n,Vn),bs.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),bs.crossVectors(n,Vn)),bs.normalize(),sc.crossVectors(Vn,bs),s[0]=bs.x,s[4]=sc.x,s[8]=Vn.x,s[1]=bs.y,s[5]=sc.y,s[9]=Vn.y,s[2]=bs.z,s[6]=sc.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],b=n[3],v=n[7],_=n[11],w=n[15],S=s[0],T=s[4],x=s[8],M=s[12],E=s[1],C=s[5],D=s[9],P=s[13],R=s[2],N=s[6],U=s[10],F=s[14],H=s[3],B=s[7],k=s[11],W=s[15];return r[0]=o*S+a*E+c*R+l*H,r[4]=o*T+a*C+c*N+l*B,r[8]=o*x+a*D+c*U+l*k,r[12]=o*M+a*P+c*F+l*W,r[1]=u*S+h*E+d*R+f*H,r[5]=u*T+h*C+d*N+f*B,r[9]=u*x+h*D+d*U+f*k,r[13]=u*M+h*P+d*F+f*W,r[2]=g*S+y*E+m*R+p*H,r[6]=g*T+y*C+m*N+p*B,r[10]=g*x+y*D+m*U+p*k,r[14]=g*M+y*P+m*F+p*W,r[3]=b*S+v*E+_*R+w*H,r[7]=b*T+v*C+_*N+w*B,r[11]=b*x+v*D+_*U+w*k,r[15]=b*M+v*P+_*F+w*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15],b=c*f-l*d,v=a*f-l*h,_=a*d-c*h,w=o*f-l*u,S=o*d-c*u,T=o*h-a*u;return t*(y*b-m*v+p*_)-n*(g*b-m*w+p*S)+s*(g*v-y*w+p*T)-r*(g*_-y*S+m*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=t*a-n*o,v=t*c-s*o,_=t*l-r*o,w=n*c-s*a,S=n*l-r*a,T=s*l-r*c,x=u*y-h*g,M=u*m-d*g,E=u*p-f*g,C=h*m-d*y,D=h*p-f*y,P=d*p-f*m,R=b*P-v*D+_*C+w*E-S*M+T*x;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/R;return e[0]=(a*P-c*D+l*C)*N,e[1]=(s*D-n*P-r*C)*N,e[2]=(y*T-m*S+p*w)*N,e[3]=(d*S-h*T-f*w)*N,e[4]=(c*E-o*P-l*M)*N,e[5]=(t*P-s*E+r*M)*N,e[6]=(m*_-g*T-p*v)*N,e[7]=(u*T-d*_+f*v)*N,e[8]=(o*D-a*E+l*x)*N,e[9]=(n*E-t*D-r*x)*N,e[10]=(g*S-y*_+p*b)*N,e[11]=(h*_-u*S-f*b)*N,e[12]=(a*M-o*C-c*x)*N,e[13]=(t*C-n*M+s*x)*N,e[14]=(y*v-g*w-m*b)*N,e[15]=(u*w-h*v+d*b)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,y=o*u,m=o*h,p=a*h,b=c*l,v=c*u,_=c*h,w=n.x,S=n.y,T=n.z;return s[0]=(1-(y+p))*w,s[1]=(f+_)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+v)*T,s[9]=(m-b)*T,s[10]=(1-(d+y))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ur.set(s[0],s[1],s[2]).length(),a=Ur.set(s[4],s[5],s[6]).length(),c=Ur.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pi.copy(this);let l=1/o,u=1/a,h=1/c;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=_i,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===_i)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===no)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=_i,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===_i)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===no)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ur=new I,pi=new Fe,Fx=new I(0,0,0),Ox=new I(1,1,1),bs=new I,sc=new I,Vn=new I,up=new Fe,hp=new Tt,Ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return up.makeRotationFromQuaternion(e),this.setFromRotationMatrix(up,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hp.setFromEuler(this),this.setFromQuaternion(hp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bx=0,dp=new I,Fr=new Tt,Zi=new Fe,rc=new I,Lo=new I,zx=new I,Hx=new Tt,fp=new I(1,0,0),pp=new I(0,1,0),mp=new I(0,0,1),gp={type:"added"},kx={type:"removed"},Or={type:"childadded",child:null},th={type:"childremoved",child:null},ct=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Ii,n=new Tt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new rt}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(fp,e)}rotateY(e){return this.rotateOnAxis(pp,e)}rotateZ(e){return this.rotateOnAxis(mp,e)}translateOnAxis(e,t){return dp.copy(e).applyQuaternion(this.quaternion),this.position.add(dp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fp,e)}translateY(e){return this.translateOnAxis(pp,e)}translateZ(e){return this.translateOnAxis(mp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rc.copy(e):rc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Lo,rc,this.up):Zi.lookAt(rc,Lo,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(Zi),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gp),Or.child=e,this.dispatchEvent(Or),Or.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kx),th.child=e,this.dispatchEvent(th),th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gp),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,zx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,Hx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ct.DEFAULT_UP=new I(0,1,0);ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ke=class extends ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vx={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},oc={h:0,s:0,l:0};ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=cd(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=nh(o,r,e+1/3),this.g=nh(o,r,e),this.b=nh(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=Om[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return at.workingToColorSpace(yn.copy(this),e),Math.round(ut(yn.r*255,0,255))*65536+Math.round(ut(yn.g*255,0,255))*256+Math.round(ut(yn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=It){at.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(oc);let n=Wo(Ss.h,oc.h,t),s=Wo(Ss.s,oc.s,t),r=Wo(Ss.l,oc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new ye;ye.NAMES=Om;co=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Jo=class extends ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new I,ji=new I,ih=new I,Ji=new I,Br=new I,zr=new I,xp=new I,sh=new I,rh=new I,oh=new I,ah=new At,ch=new At,lh=new At,Ri=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),ji.subVectors(n,t),ih.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(ji),c=mi.dot(ih),l=ji.dot(ji),u=ji.dot(ih),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ji.x),c.addScaledVector(o,Ji.y),c.addScaledVector(a,Ji.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ah.setScalar(0),ch.setScalar(0),lh.setScalar(0),ah.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,n),lh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ah,r.x),o.addScaledVector(ch,r.y),o.addScaledVector(lh,r.z),o}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),ji.subVectors(e,t),mi.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),mi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Br.subVectors(s,n),zr.subVectors(r,n),sh.subVectors(e,n);let c=Br.dot(sh),l=zr.dot(sh);if(c<=0&&l<=0)return t.copy(n);rh.subVectors(e,s);let u=Br.dot(rh),h=zr.dot(rh);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Br,o);oh.subVectors(e,r);let f=Br.dot(oh),g=zr.dot(oh);if(g>=0&&f<=g)return t.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(zr,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return xp.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(xp,a);let p=1/(m+y+d);return o=y*p,a=d*p,t.copy(n).addScaledVector(Br,o).addScaledVector(zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},en=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ac.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ac.copy(n.boundingBox)),ac.applyMatrix4(e.matrixWorld),this.union(ac)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),cc.subVectors(this.max,Do),Hr.subVectors(e.a,Do),kr.subVectors(e.b,Do),Vr.subVectors(e.c,Do),ws.subVectors(kr,Hr),Es.subVectors(Vr,kr),Xs.subVectors(Hr,Vr);let t=[0,-ws.z,ws.y,0,-Es.z,Es.y,0,-Xs.z,Xs.y,ws.z,0,-ws.x,Es.z,0,-Es.x,Xs.z,0,-Xs.x,-ws.y,ws.x,0,-Es.y,Es.x,0,-Xs.y,Xs.x,0];return!uh(t,Hr,kr,Vr,cc)||(t=[1,0,0,0,1,0,0,0,1],!uh(t,Hr,kr,Vr,cc))?!1:(lc.crossVectors(ws,Es),t=[lc.x,lc.y,lc.z],uh(t,Hr,kr,Vr,cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new I,new I,new I,new I,new I,new I,new I,new I],gi=new I,ac=new en,Hr=new I,kr=new I,Vr=new I,ws=new I,Es=new I,Xs=new I,Do=new I,cc=new I,lc=new I,qs=new I;ts=Gx();Rn=class{static toHalfFloat(e){return Wx(e)}static fromHalfFloat(e){return Xx(e)}},Qt=new I,uc=new ue,qx=0,Lt=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=od,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uc.fromBufferAttribute(this,t),uc.applyMatrix3(e),this.setXY(t,uc.x,uc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}},$o=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Qo=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ne=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yx=new en,No=new I,hh=new I,vn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(No,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(hh)),this.expandByPoint(No.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kx=0,ti=new Fe,dh=new ct,Gr=new I,Gn=new en,Uo=new en,mn=new I,$e=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mx(e)?Qo:$o)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Gn.min,Uo.min),Gn.expandByPoint(mn),mn.addVectors(Gn.max,Uo.max),Gn.expandByPoint(mn)):(Gn.expandByPoint(Uo.min),Gn.expandByPoint(Uo.max))}Gn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)mn.fromBufferAttribute(a,l),c&&(Gr.fromBufferAttribute(e,l),mn.add(Gr)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let x=0;x<n.count;x++)a[x]=new I,c[x]=new I;let l=new I,u=new I,h=new I,d=new ue,f=new ue,g=new ue,y=new I,m=new I;function p(x,M,E){l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,E),d.fromBufferAttribute(r,x),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,E),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),a[x].add(y),a[M].add(y),a[E].add(y),c[x].add(m),c[M].add(m),c[E].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let x=0,M=b.length;x<M;++x){let E=b[x],C=E.start,D=E.count;for(let P=C,R=C+D;P<R;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new I,_=new I,w=new I,S=new I;function T(x){w.fromBufferAttribute(s,x),S.copy(w);let M=a[x];v.copy(M),v.sub(w.multiplyScalar(w.dot(M))).normalize(),_.crossVectors(S,M);let C=_.dot(c[x])<0?-1:1;o.setXYZW(x,v.x,v.y,v.z,C)}for(let x=0,M=b.length;x<M;++x){let E=b[x],C=E.start,D=E.count;for(let P=C,R=C+D;P<R;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Lt(d,u,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},is=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=od,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},An=new I,Li=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fh=new I,Zx=new I,jx=new rt,ni=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fh.subVectors(n,t).cross(Zx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jx.getNormalMatrix(e),s=this.coplanarPoint(fh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jx=0,Mn=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=_o,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=Xh,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zc,this.stencilZFail=zc,this.stencilZPass=zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nr=class extends Mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fo=new I,Xr=new I,qr=new I,Yr=new ue,Oo=new ue,Bm=new Fe,hc=new I,Bo=new I,dc=new I,_p=new ue,ph=new ue,yp=new ue,lo=class extends ct{constructor(e=new nr){if(super(),this.isSprite=!0,this.type="Sprite",Wr===void 0){Wr=new $e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new is(t,5);Wr.setIndex([0,1,2,0,2,3]),Wr.setAttribute("position",new Li(n,3,0,!1)),Wr.setAttribute("uv",new Li(n,2,3,!1))}this.geometry=Wr,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&it('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),Bm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-qr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;fc(hc.set(-.5,-.5,0),qr,o,Xr,s,r),fc(Bo.set(.5,-.5,0),qr,o,Xr,s,r),fc(dc.set(.5,.5,0),qr,o,Xr,s,r),_p.set(0,0),ph.set(1,0),yp.set(1,1);let a=e.ray.intersectTriangle(hc,Bo,dc,!1,Fo);if(a===null&&(fc(Bo.set(-.5,.5,0),qr,o,Xr,s,r),ph.set(0,1),a=e.ray.intersectTriangle(hc,dc,Bo,!1,Fo),a===null))return;let c=e.ray.origin.distanceTo(Fo);c<e.near||c>e.far||t.push({distance:c,point:Fo.clone(),uv:Ri.getInterpolation(Fo,hc,Bo,dc,_p,ph,yp,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Qi=new I,mh=new I,pc=new I,mc=new I,Cs=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mh.copy(e).add(t).multiplyScalar(.5),pc.copy(t).sub(e).normalize(),mc.copy(this.origin).sub(mh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pc),a=mc.dot(this.direction),c=-mc.dot(pc),l=mc.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(mh).addScaledVector(pc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,y=t.y-o.y,m=t.z-o.z,p=n.x-o.x,b=n.y-o.y,v=n.z-o.z,_=Math.abs(c),w=Math.abs(l),S=Math.abs(u),T,x,M,E,C,D,P,R,N,U,F,H;if(_>=w&&_>=S?(M=c,D=h,N=g,H=p,c>=0?(T=l,x=u,E=d,C=f,P=y,R=m,U=b,F=v):(T=u,x=l,E=f,C=d,P=m,R=y,U=v,F=b)):w>=S?(M=l,D=d,N=y,H=b,l>=0?(T=u,x=c,E=f,C=h,P=m,R=g,U=v,F=p):(T=c,x=u,E=h,C=f,P=g,R=m,U=p,F=v)):(M=u,D=f,N=m,H=v,u>=0?(T=c,x=l,E=h,C=d,P=g,R=y,U=p,F=b):(T=l,x=c,E=d,C=h,P=y,R=g,U=b,F=p)),M===0)return null;let B=T/M,k=x/M,W=1/M,q=E-B*D,Z=C-k*D,ge=P-B*N,de=R-k*N,Re=U-B*H,ee=F-k*H,ie=Re*de-ee*ge,xe=q*ee-Z*Re,ae=ge*Z-de*q;if(s){if(ie<0||xe<0||ae<0)return null}else if((ie<0||xe<0||ae<0)&&(ie>0||xe>0||ae>0))return null;let re=ie+xe+ae;if(re===0)return null;let ve=W*(ie*D+xe*N+ae*H);return(re>0?ve<0:ve>0)?null:this.at(ve/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vp=new Fe,Ys=new Cs,gc=new vn,Mp=new I,xc=new I,_c=new I,yc=new I,gh=new I,vc=new I,bp=new I,Mc=new I,Pe=class extends ct{constructor(e=new $e,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){vc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(gh.fromBufferAttribute(h,e),o?vc.addScaledVector(gh,u):vc.addScaledVector(gh.sub(t),u))}t.add(vc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(gc.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(gc,Mp)===null||Ys.origin.distanceToSquared(Mp)>(e.far-e.near)**2))&&(vp.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(vp),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,w=v;_<w;_+=3){let S=a.getX(_),T=a.getX(_+1),x=a.getX(_+2);s=bc(this,p,e,n,l,u,h,S,T,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=bc(this,o,e,n,l,u,h,b,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=b,w=v;_<w;_+=3){let S=_,T=_+1,x=_+2;s=bc(this,p,e,n,l,u,h,S,T,x),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=m,v=m+1,_=m+2;s=bc(this,o,e,n,l,u,h,b,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};zo=new At,Sp=new At,wp=new At,Qx=new At,Ep=new Fe,Sc=new I,xh=new vn,Tp=new Fe,_h=new Cs,ea=class extends Pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new en),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sc),this.boundingBox.expandByPoint(Sc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Sc),this.boundingSphere.expandByPoint(Sc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xh.copy(this.boundingSphere),xh.applyMatrix4(s),e.ray.intersectsSphere(xh)!==!1&&(Tp.copy(s).invert(),_h.copy(e.ray).applyMatrix4(Tp),!(this.boundingBox!==null&&_h.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_h)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ym?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Sp.fromBufferAttribute(s.attributes.skinIndex,e),wp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(zo.copy(t),t.set(0,0,0,0)):(zo.set(...t,1),t.set(0,0,0)),zo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=wp.getComponent(r);if(o!==0){let a=Sp.getComponent(r);Ep.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Qx.copy(zo).applyMatrix4(Ep),o)}}return t.isVector4&&(t.w=zo.w),t.applyMatrix4(this.bindMatrixInverse)}},uo=class extends ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},si=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Ht,u=Ht,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ap=new Fe,e_=new Fe,ta=class i{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:e_;Ap.multiplyMatrices(a,t[r]),Ap.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new si(t,e,e,Kn,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(qe("Skeleton: No bone found with UUID:",r),o=new uo),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ss=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kr=new Fe,Rp=new Fe,wc=[],Cp=new en,t_=new Fe,Ho=new Pe,ko=new vn,Ut=class extends Pe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new en),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Cp.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),ko.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),e.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),Rp.multiplyMatrices(n,Kr),Ho.matrixWorld=Rp,Ho.raycast(e,wc);for(let o=0,a=wc.length;o<a;o++){let c=wc[o];c.instanceId=r,c.object=this,t.push(c)}wc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(s*this.count),s,this.count,bo,bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ks=new vn,n_=new ue(.5,.5),Ec=new I,Ps=class{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],b=r[12],v=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,f-u,p-g,w-b).normalize(),s[1].setComponents(l+o,f+u,p+g,w+b).normalize(),s[2].setComponents(l+a,f+h,p+y,w+v).normalize(),s[3].setComponents(l-a,f-h,p-y,w-v).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,p-m,w-_).normalize();else if(s[4].setComponents(l-c,f-d,p-m,w-_).normalize(),t===_i)s[5].setComponents(l+c,f+d,p+m,w+_).normalize();else if(t===no)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=n_.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ec.x=s.normal.x>0?e.max.x:e.min.x,Ec.y=s.normal.y>0?e.max.y:e.min.y,Ec.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rs=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jc=new I,$c=new I,Pp=new Fe,Vo=new Cs,Tc=new vn,yh=new I,Ip=new I,ir=class extends ct{constructor(e=new $e,t=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Jc.fromBufferAttribute(t,s-1),$c.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Jc.distanceTo($c);e.setAttribute("lineDistance",new Ne(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tc.copy(n.boundingSphere),Tc.applyMatrix4(s),Tc.radius+=r,e.ray.intersectsSphere(Tc)===!1)return;Pp.copy(s).invert(),Vo.copy(e.ray).applyMatrix4(Pp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=l){let p=u.getX(y),b=u.getX(y+1),v=Ac(this,e,Vo,c,p,b,y);v&&t.push(v)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(f),p=Ac(this,e,Vo,c,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=l){let p=Ac(this,e,Vo,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Ac(this,e,Vo,c,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Lp=new I,Dp=new I,Di=class extends ir{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lp.fromBufferAttribute(t,s),Dp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lp.distanceTo(Dp);e.setAttribute("lineDistance",new Ne(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},na=class extends ir{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ho=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Np=new Fe,Ch=new Cs,Rc=new vn,Cc=new I,Is=class extends ct{constructor(e=new $e,t=new ho){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rc.copy(n.boundingSphere),Rc.applyMatrix4(s),Rc.radius+=r,e.ray.intersectsSphere(Rc)===!1)return;Np.copy(s).invert(),Ch.copy(e.ray).applyMatrix4(Np);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,y=f;g<y;g++){let m=l.getX(g);Cc.fromBufferAttribute(h,m),Up(Cc,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,y=f;g<y;g++)Cc.fromBufferAttribute(h,g),Up(Cc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ia=class extends rn{constructor(e=[],t=Ns,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},os=class extends rn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ni=class extends rn{constructor(e,t,n=Yn,s,r,o,a=Ht,c=Ht,l,u=Pi,h=1){if(u!==Pi&&u!==Us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qc=class extends Ni{constructor(e,t=Yn,n=Ns,s,r,o=Ht,a=Ht,c,l=Pi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sa=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},On=class i extends $e{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(h,2));function g(y,m,p,b,v,_,w,S,T,x,M){let E=_/T,C=w/x,D=_/2,P=w/2,R=S/2,N=T+1,U=x+1,F=0,H=0,B=new I;for(let k=0;k<U;k++){let W=k*C-P;for(let q=0;q<N;q++){let Z=q*E-D;B[y]=Z*b,B[m]=W*v,B[p]=R,l.push(B.x,B.y,B.z),B[y]=0,B[m]=0,B[p]=S>0?1:-1,u.push(B.x,B.y,B.z),h.push(q/T),h.push(1-k/x),F+=1}}for(let k=0;k<x;k++)for(let W=0;W<T;W++){let q=d+W+N*k,Z=d+W+N*(k+1),ge=d+(W+1)+N*(k+1),de=d+(W+1)+N*k;c.push(q,Z,de),c.push(Z,ge,de),H+=6}a.addGroup(f,H,M),f+=H,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},sr=class i extends $e{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new I,u=new ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gt=class i extends $e{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,y=[],m=n/2,p=0;b(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(f,2));function b(){let _=new I,w=new I,S=0,T=(t-e)/n;for(let x=0;x<=r;x++){let M=[],E=x/r,C=E*(t-e)+e;for(let D=0;D<=s;D++){let P=D/s,R=P*c+a,N=Math.sin(R),U=Math.cos(R);w.x=C*N,w.y=-E*n+m,w.z=C*U,h.push(w.x,w.y,w.z),_.set(N,T,U).normalize(),d.push(_.x,_.y,_.z),f.push(P,1-E),M.push(g++)}y.push(M)}for(let x=0;x<s;x++)for(let M=0;M<r;M++){let E=y[M][x],C=y[M+1][x],D=y[M+1][x+1],P=y[M][x+1];(e>0||M!==0)&&(u.push(E,C,P),S+=3),(t>0||M!==r-1)&&(u.push(C,D,P),S+=3)}l.addGroup(p,S,0),p+=S}function v(_){let w=g,S=new ue,T=new I,x=0,M=_===!0?e:t,E=_===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let R=D/s*c+a,N=Math.cos(R),U=Math.sin(R);T.x=M*U,T.y=m*E,T.z=M*N,h.push(T.x,T.y,T.z),d.push(0,E,0),S.x=N*.5+.5,S.y=U*.5*E+.5,f.push(S.x,S.y),g++}for(let D=0;D<s;D++){let P=w+D,R=C+D;_===!0?u.push(R,R+1,P):u.push(R+1,R,P),x+=3}l.addGroup(p,x,_===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ra=class i extends Gt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},el=class i extends $e{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new I,_=new I,w=new I;for(let S=0;S<t.length;S+=3)f(t[S+0],v),f(t[S+1],_),f(t[S+2],w),c(v,_,w,b)}function c(b,v,_,w){let S=w+1,T=[];for(let x=0;x<=S;x++){T[x]=[];let M=b.clone().lerp(_,x/S),E=v.clone().lerp(_,x/S),C=S-x;for(let D=0;D<=C;D++)D===0&&x===S?T[x][D]=M:T[x][D]=M.clone().lerp(E,D/C)}for(let x=0;x<S;x++)for(let M=0;M<2*(S-x)-1;M++){let E=Math.floor(M/2);M%2===0?(d(T[x][E+1]),d(T[x+1][E]),d(T[x][E])):(d(T[x][E+1]),d(T[x+1][E+1]),d(T[x+1][E]))}}function l(b){let v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(b),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let b=new I;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let _=m(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;o.push(_,1-w)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){let v=o[b+0],_=o[b+2],w=o[b+4],S=Math.max(v,_,w),T=Math.min(v,_,w);S>.9&&T<.1&&(v<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,v){let _=b*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let b=new I,v=new I,_=new I,w=new I,S=new ue,T=new ue,x=new ue;for(let M=0,E=0;M<r.length;M+=9,E+=6){b.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),S.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),x.set(o[E+4],o[E+5]),w.copy(b).add(v).add(_).divideScalar(3);let C=m(w);y(S,E+0,b,C),y(T,E+2,v,C),y(x,E+4,_,C)}}function y(b,v,_,w){w<0&&b.x===1&&(o[v]=b.x-1),_.x===0&&_.z===0&&(o[v]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Pc=new I,Ic=new I,vh=new I,Lc=new Ri,oa=class extends $e{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos($r*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:y,b:m,c:p}=Lc;if(y.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Lc.getNormal(vh),h[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let b=0;b<3;b++){let v=(b+1)%3,_=h[b],w=h[v],S=Lc[u[b]],T=Lc[u[v]],x=`${_}_${w}`,M=`${w}_${_}`;M in d&&d[M]?(vh.dot(d[M].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(T.x,T.y,T.z)),d[M]=null):x in d||(d[x]={index0:l[b],index1:l[v],normal:vh.clone()})}}for(let g in d)if(d[g]){let{index0:y,index1:m}=d[g];Pc.fromBufferAttribute(a,y),Ic.fromBufferAttribute(a,m),f.push(Pc.x,Pc.y,Pc.z),f.push(Ic.x,Ic.y,Ic.z)}this.setAttribute("position",new Ne(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ue:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],o=[],a=new I,c=new Fe;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fo=class extends Wn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tl=class extends fo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Fp=new I,Op=new I,Mh=new ld,bh=new ld,Sh=new ld,qt=class extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Op.subVectors(s[0],s[1]).add(s[0]),l=Op);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Fp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Mh.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,y,m),bh.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,y,m),Sh.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),bh.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Sh.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Mh.calc(c),bh.calc(c),Sh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};aa=class extends Wn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,s.x,r.x,o.x,a.x),qo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends Wn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,s.x,r.x,o.x,a.x),qo(e,s.y,r.y,o.y,a.y),qo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends Wn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends Wn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Wn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,s.x,r.x,o.x),Xo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Wn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,s.x,r.x,o.x),Xo(e,s.y,r.y,o.y),Xo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Bp(a,c.x,l.x,u.x,h.x),Bp(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},sl=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:qt,CubicBezierCurve:aa,CubicBezierCurve3:nl,EllipseCurve:fo,LineCurve:ca,LineCurve3:il,QuadraticBezierCurve:la,QuadraticBezierCurve3:ua,SplineCurve:ha}),rl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new sl[s.type]().fromJSON(s))}return this}},da=class extends rl{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ca(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new la(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new aa(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new fo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},po=class extends da{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new da().fromJSON(s))}return this}};Lh=class{static triangulate(e,t,n=2){return u_(e,t,n)}},Js=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Hp(e),kp(n,e);let o=e.length;t.forEach(Hp);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,kp(n,t[c]);let a=Lh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};ga=class i extends $e{constructor(e=new po([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:A_,v,_=!1,w,S,T,x;if(p){v=p.getSpacedPoints(u),_=!0,d=!1;let G=p.isCatmullRomCurve3?p.closed:!1;w=p.computeFrenetFrames(u,G),S=new I,T=new I,x=new I}d||(m=0,f=0,g=0,y=0);let M=a.extractPoints(l),E=M.shape,C=M.holes;if(!Js.isClockWise(E)){E=E.reverse();for(let G=0,le=C.length;G<le;G++){let pe=C[G];Js.isClockWise(pe)&&(C[G]=pe.reverse())}}function P(G){let pe=10000000000000001e-36,me=G[0];for(let _e=1;_e<=G.length;_e++){let Ze=_e%G.length,Ye=G[Ze],Qe=Ye.x-me.x,tt=Ye.y-me.y,z=Qe*Qe+tt*tt,gt=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(me.x),Math.abs(me.y)),ot=pe*gt*gt;if(z<=ot){G.splice(Ze,1),_e--;continue}me=Ye}}P(E),C.forEach(P);let R=C.length,N=E;for(let G=0;G<R;G++){let le=C[G];E=E.concat(le)}function U(G,le,pe){return le||it("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(le,pe)}let F=E.length;function H(G,le,pe){let me,_e,Ze,Ye=G.x-le.x,Qe=G.y-le.y,tt=pe.x-G.x,z=pe.y-G.y,gt=Ye*Ye+Qe*Qe,ot=Ye*z-Qe*tt;if(Math.abs(ot)>Number.EPSILON){let O=Math.sqrt(gt),A=Math.sqrt(tt*tt+z*z),Y=le.x-Qe/O,Q=le.y+Ye/O,oe=pe.x-z/A,be=pe.y+tt/A,ne=((oe-Y)*z-(be-Q)*tt)/(Ye*z-Qe*tt);me=Y+Ye*ne-G.x,_e=Q+Qe*ne-G.y;let K=me*me+_e*_e;if(K<=2)return new ue(me,_e);Ze=Math.sqrt(K/2)}else{let O=!1;Ye>Number.EPSILON?tt>Number.EPSILON&&(O=!0):Ye<-Number.EPSILON?tt<-Number.EPSILON&&(O=!0):Math.sign(Qe)===Math.sign(z)&&(O=!0),O?(me=-Qe,_e=Ye,Ze=Math.sqrt(gt)):(me=Ye,_e=Qe,Ze=Math.sqrt(gt/2))}return new ue(me/Ze,_e/Ze)}let B=[];for(let G=0,le=N.length,pe=le-1,me=G+1;G<le;G++,pe++,me++)pe===le&&(pe=0),me===le&&(me=0),B[G]=H(N[G],N[pe],N[me]);let k=[],W,q=B.concat();for(let G=0,le=R;G<le;G++){let pe=C[G];W=[];for(let me=0,_e=pe.length,Ze=_e-1,Ye=me+1;me<_e;me++,Ze++,Ye++)Ze===_e&&(Ze=0),Ye===_e&&(Ye=0),W[me]=H(pe[me],pe[Ze],pe[Ye]);k.push(W),q=q.concat(W)}let Z;if(m===0)Z=Js.triangulateShape(N,C);else{let G=[],le=[];for(let pe=0;pe<m;pe++){let me=pe/m,_e=f*Math.cos(me*Math.PI/2),Ze=g*Math.sin(me*Math.PI/2)+y;for(let Ye=0,Qe=N.length;Ye<Qe;Ye++){let tt=U(N[Ye],B[Ye],Ze);xe(tt.x,tt.y,-_e),me===0&&G.push(tt)}for(let Ye=0,Qe=R;Ye<Qe;Ye++){let tt=C[Ye];W=k[Ye];let z=[];for(let gt=0,ot=tt.length;gt<ot;gt++){let O=U(tt[gt],W[gt],Ze);xe(O.x,O.y,-_e),me===0&&z.push(O)}me===0&&le.push(z)}}Z=Js.triangulateShape(G,le)}let ge=Z.length,de=g+y;for(let G=0;G<F;G++){let le=d?U(E[G],q[G],de):E[G];_?(T.copy(w.normals[0]).multiplyScalar(le.x),S.copy(w.binormals[0]).multiplyScalar(le.y),x.copy(v[0]).add(T).add(S),xe(x.x,x.y,x.z)):xe(le.x,le.y,0)}for(let G=1;G<=u;G++)for(let le=0;le<F;le++){let pe=d?U(E[le],q[le],de):E[le];_?(T.copy(w.normals[G]).multiplyScalar(pe.x),S.copy(w.binormals[G]).multiplyScalar(pe.y),x.copy(v[G]).add(T).add(S),xe(x.x,x.y,x.z)):xe(pe.x,pe.y,h/u*G)}for(let G=m-1;G>=0;G--){let le=G/m,pe=f*Math.cos(le*Math.PI/2),me=g*Math.sin(le*Math.PI/2)+y;for(let _e=0,Ze=N.length;_e<Ze;_e++){let Ye=U(N[_e],B[_e],me);xe(Ye.x,Ye.y,h+pe)}for(let _e=0,Ze=C.length;_e<Ze;_e++){let Ye=C[_e];W=k[_e];for(let Qe=0,tt=Ye.length;Qe<tt;Qe++){let z=U(Ye[Qe],W[Qe],me);_?xe(z.x,z.y+v[u-1].y,v[u-1].x+pe):xe(z.x,z.y,h+pe)}}}Re(),ee();function Re(){let G=s.length/3;if(d){let le=0,pe=F*le;for(let me=0;me<ge;me++){let _e=Z[me];ae(_e[2]+pe,_e[1]+pe,_e[0]+pe)}le=u+m*2,pe=F*le;for(let me=0;me<ge;me++){let _e=Z[me];ae(_e[0]+pe,_e[1]+pe,_e[2]+pe)}}else{for(let le=0;le<ge;le++){let pe=Z[le];ae(pe[2],pe[1],pe[0])}for(let le=0;le<ge;le++){let pe=Z[le];ae(pe[0]+F*u,pe[1]+F*u,pe[2]+F*u)}}n.addGroup(G,s.length/3-G,0)}function ee(){let G=s.length/3,le=0;ie(N,le),le+=N.length;for(let pe=0,me=C.length;pe<me;pe++){let _e=C[pe];ie(_e,le),le+=_e.length}n.addGroup(G,s.length/3-G,1)}function ie(G,le){let pe=G.length;for(;--pe>=0;){let me=pe,_e=pe-1;_e<0&&(_e=G.length-1);for(let Ze=0,Ye=u+m*2;Ze<Ye;Ze++){let Qe=F*Ze,tt=F*(Ze+1),z=le+me+Qe,gt=le+_e+Qe,ot=le+_e+tt,O=le+me+tt;re(z,gt,ot,O)}}}function xe(G,le,pe){c.push(G),c.push(le),c.push(pe)}function ae(G,le,pe){ve(G),ve(le),ve(pe);let me=s.length/3,_e=b.generateTopUV(n,s,me-3,me-2,me-1);ze(_e[0]),ze(_e[1]),ze(_e[2])}function re(G,le,pe,me){ve(G),ve(le),ve(me),ve(le),ve(pe),ve(me);let _e=s.length/3,Ze=b.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);ze(Ze[0]),ze(Ze[1]),ze(Ze[3]),ze(Ze[1]),ze(Ze[2]),ze(Ze[3])}function ve(G){s.push(c[G*3+0]),s.push(c[G*3+1]),s.push(c[G*3+2])}function ze(G){r.push(G.x),r.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return R_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new sl[s.type]().fromJSON(s)),new i(n,e.options)}},A_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ue(r,o),new ue(a,c),new ue(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-h),new ue(d,1-g),new ue(y,1-p)]:[new ue(a,1-c),new ue(u,1-h),new ue(f,1-g),new ue(m,1-p)]}};Ls=class i extends el{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},cn=class i extends $e{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let b=p*d-o;for(let v=0;v<l;v++){let _=v*h-r;g.push(_,-b,0),y.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let v=b+l*p,_=b+l*(p+1),w=b+1+l*(p+1),S=b+1+l*p;f.push(v,_,S),f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Cn=class i extends $e{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new I,d=new I,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let b=[],v=p/n,_=o+v*a,w=e*Math.cos(_),S=Math.sqrt(e*e-w*w),T=0;p===0&&o===0?T=.5/t:p===n&&c===Math.PI&&(T=-.5/t);for(let x=0;x<=t;x++){let M=x/t,E=s+M*r;h.x=-S*Math.cos(E),h.y=w,h.z=S*Math.sin(E),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),m.push(M+T,1-v),b.push(l++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let v=u[p][b+1],_=u[p][b],w=u[p+1][b],S=u[p+1][b+1];(p!==0||o>0)&&f.push(v,_,S),(p!==n-1||c<Math.PI)&&f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},as=class i extends $e{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new I,f=new I,g=new I;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let p=0;p<=s;p++){let b=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),g.subVectors(f,d).normalize(),u.push(g.x,g.y,g.z),h.push(p/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,v=(s+1)*(y-1)+m,_=(s+1)*y+m;c.push(p,b,_),c.push(b,v,_)}this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},or=class i extends $e{constructor(e=new ua(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,l=new ue,u=new I,h=[],d=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(f,2));function y(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),b(),p()}function m(v){u=e.getPointAt(v/t,u);let _=o.normals[v],w=o.binormals[v];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,x=Math.sin(T),M=-Math.cos(T);c.x=M*_.x+x*w.x,c.y=M*_.y+x*w.y,c.z=M*_.z+x*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=s;_++){let w=(s+1)*(v-1)+(_-1),S=(s+1)*v+(_-1),T=(s+1)*v+_,x=(s+1)*(v-1)+_;g.push(w,S,x),g.push(S,T,x)}}function b(){for(let v=0;v<=t;v++)for(let _=0;_<=s;_++)l.x=v/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new sl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};lu={clone:xr,merge:Sn},P_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P_,this.fragmentShader=I_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=C_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ol=class extends Rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},st=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends st{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ui=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=vl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},al=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ll=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zs,endingEnd:Zs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case js:r=e,a=2*t-n;break;case Yo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case js:o=e,c=2*n-t;break;case Yo:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-d*m+2*d*y-d*g,b=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*y+.5*g,_=f*m-f*y;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+b*o[l+w]+v*o[c+w]+_*o[h+w];return r}},xa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},ul=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends Fi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*y+o[c+m]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let y=o[l+g],m=o[c+g],p=f*d+g*2,b=h[p],v=h[p+1],_=e*d+g*2,w=u[_],S=u[_+1],T=U_(n,t,b,w,s);r[g]=Gm(T,y,v,S,m)}return r}};Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rs(t,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rs(e.times,Array),values:Rs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Hc(e.settings)&&(n.settings={inTangents:Rs(e.settings.inTangents,Array),outTangents:Rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case Bc:t=this.InterpolantFactoryMethodSmooth;break;case Rh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Bc;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Hc(this.settings)&&(Wp(this.settings.inTangents,e),Wp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){it("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){it("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&gx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Hc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=er;cs=class extends Bn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Qs;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;_a=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};_a.prototype.ValueTypeName="color";ls=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};ls.prototype.ValueTypeName="number";dl=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Tt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Mi=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};Mi.prototype.ValueTypeName="quaternion";Mi.prototype.InterpolantFactoryMethodSmooth=void 0;us=class extends Bn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Qs;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;Oi=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Oi.prototype.ValueTypeName="vector";hs=class{constructor(e="",t=-1,n=[],s=ru){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(O_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=L_(c);c=Gp(c,1,u),l=Gp(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ls(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Ci={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Xp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Xp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};fl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wm=new fl,Xn=class{constructor(e){this.manager=e!==void 0?e:Wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xn.DEFAULT_MATERIAL_NAME="__DEFAULT";es={},Dh=class extends Error{constructor(e,t){super(e),this.response=t}},Bi=class extends Xn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ci.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(es[e]!==void 0){es[e].push({onLoad:t,onProgress:n,onError:s});return}es[e]=[],es[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=es[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,y=0,m=new ReadableStream({start(p){b();function b(){h.read().then(({done:v,value:_})=>{if(v)p.close();else{y+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let S=0,T=u.length;S<T;S++){let x=u[S];x.onProgress&&x.onProgress(w)}p.enqueue(_),b()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Dh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Ci.add(`file:${e}`,l);let u=es[e];delete es[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=es[e];if(u===void 0)throw this.manager.itemError(e),l;delete es[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Zr=new WeakMap,pl=class extends Xn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ci.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Zr.get(o);h===void 0&&(h=[],Zr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=io("img");function c(){u(),t&&t(this);let h=Zr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Zr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ci.remove(`image:${e}`);let d=Zr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Zr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ci.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},ya=class extends Xn{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new si,a=new Bi(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(u){s!==void 0?s(u):it(u);return}r._applyTexData(o,l),t&&t(o,l)},n,s),o}createDataTexture(e){let t=new si;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Fn,e.wrapT=t.wrapT!==void 0?t.wrapT:Fn,e.magFilter=t.magFilter!==void 0?t.magFilter:_t,e.minFilter=t.minFilter!==void 0?t.minFilter:_t,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ri),t.mipmapCount===1&&(e.minFilter=_t),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},ar=class extends Xn{constructor(e){super(e)}load(e,t,n,s){let r=new rn,o=new pl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},cr=class extends ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},va=class extends cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wh=new Fe,qp=new I,Yp=new I,go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qp.setFromMatrixPosition(e.matrixWorld),t.position.copy(qp),Yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===no||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uc=new I,Fc=new Tt,Ai=new I,lr=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uc,Fc,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Fc,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Uc,Fc,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Fc,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ts=new I,Kp=new ue,Zp=new ue,Nt=class extends lr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Kp,Zp),t.subVectors(Zp,Kp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nh=class extends go{constructor(){super(new Nt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ma=class extends cr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Uh=class extends go{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0}},ur=class extends cr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ds=class extends lr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fh=class extends go{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hr=class extends cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ct.DEFAULT_UP),this.updateMatrix(),this.target=new ct,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},qn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Eh=new WeakMap,ba=class extends Xn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ci.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Eh.has(o)===!0?(s&&s(Eh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ci.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Eh.set(c,l),Ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ci.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},jr=-90,Jr=1,ml=class extends ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(jr,Jr,e,t);s.layers=this.layers,this.add(s);let r=new Nt(jr,Jr,e,t);r.layers=this.layers,this.add(r);let o=new Nt(jr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new Nt(jr,Jr,e,t);a.layers=this.layers,this.add(a);let c=new Nt(jr,Jr,e,t);c.layers=this.layers,this.add(c);let l=new Nt(jr,Jr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},gl=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},xl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Tt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Tt.multiplyQuaternionsFlat(e,o,e,t,e,n),Tt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},hd="\\[\\]\\.:\\/",B_=new RegExp("["+hd+"]","g"),dd="[^"+hd+"]",z_="[^"+hd.replace("\\.","")+"]",H_=/((?:WC+[\/:])*)/.source.replace("WC",dd),k_=/(WCOD+)?/.source.replace("WCOD",z_),V_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),G_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),W_=new RegExp("^"+H_+k_+V_+G_+"$"),X_=["material","materials","bones","map"],Oh=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B_,"")}static parseTrackName(e){let t=W_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);X_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Oh;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];_l=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Zs,endingEnd:Zs};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Mm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Sm:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case ru:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===bm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===vm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=js,s.endingEnd=js):(e?s.endingStart=this.zeroSlopeAtStart?js:Zs:s.endingStart=Yo,t?s.endingEnd=this.zeroSlopeAtEnd?js:Zs:s.endingEnd=Yo)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},q_=new Float32Array(1),zi=class extends vi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,g=u[f];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}let y=t&&t._propertyBindings[h].binding.parsedPath;g=new xl(Pt.create(n,f,y),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new xa(new Float32Array(2),new Float32Array(2),1,q_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?hs.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ru),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new _l(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?hs.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},jp=new Fe,Sa=class{constructor(e,t,n=0,s=1/0){this.ray=new Cs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jp),this}intersectObject(e,t=!0,n=[]){return Bh(e,this,n,t),n.sort(Jp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Bh(e[s],this,n,t);return n.sort(Jp),n}};zh=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},As=new I,Oc=new Fe,Th=new Fe,wa=class extends Di{constructor(e){let t=Xm(e),n=new $e,s=[],r=[];for(let l=0;l<t.length;l++){let u=t[l];u.parent&&u.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ne(s,3)),n.setAttribute("color",new Ne(r,3));let o=new rs({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new ye(255),c=new ye(65280);this.setColors(a,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");Th.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(Oc.multiplyMatrices(Th,a.matrixWorld),As.setFromMatrixPosition(Oc),s.setXYZ(o,As.x,As.y,As.z),Oc.multiplyMatrices(Th,a.parent.matrixWorld),As.setFromMatrixPosition(Oc),s.setXYZ(o+1,As.x,As.y,As.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});function fg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Z_(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],y=h[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let y=h[f];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function I1(i,e,t,n,s,r){let o=new ye(0),a=s===!0?0:1,c,l,u=null,h=0,d=null;function f(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let _=b.backgroundBlurriness>0;v=e.get(v,_)}return v}function g(b){let v=!1,_=f(b);_===null?m(o,a):_&&_.isColor&&(m(_,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,v){let _=f(v);_&&(_.isCubeTexture||_.mapping===Aa)?(l===void 0&&(l=new Pe(new On(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:xr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(P1.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pg),l.material.toneMapped=at.getTransfer(_.colorSpace)!==bt,(u!==_||h!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Pe(new cn(2,2),new Rt({name:"BackgroundMaterial",uniforms:xr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=at.getTransfer(_.colorSpace)!==bt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,v){b.getRGB(uu,ud(i)),t.buffers.color.setClear(uu.r,uu.g,uu.b,v,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:g,addToRenderList:y,dispose:p}}function L1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(C,D,P,R,N){let U=!1,F=h(C,R,P,D);r!==F&&(r=F,l(r.object)),U=f(C,R,P,N),U&&g(C,R,P,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(C,D,P,R),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,D,P,R){let N=R.wireframe===!0,U=n[D.id];U===void 0&&(U={},n[D.id]=U);let F=C.isInstancedMesh===!0?C.id:0,H=U[F];H===void 0&&(H={},U[F]=H);let B=H[P.id];B===void 0&&(B={},H[P.id]=B);let k=B[N];return k===void 0&&(k=d(c()),B[N]=k),k}function d(C){let D=[],P=[],R=[];for(let N=0;N<t;N++)D[N]=0,P[N]=0,R[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:R,object:C,attributes:{},index:null}}function f(C,D,P,R){let N=r.attributes,U=D.attributes,F=0,H=P.getAttributes();for(let B in H)if(H[B].location>=0){let W=N[B],q=U[B];if(q===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),W===void 0||W.attribute!==q||q&&W.data!==q.data)return!0;F++}return r.attributesNum!==F||r.index!==R}function g(C,D,P,R){let N={},U=D.attributes,F=0,H=P.getAttributes();for(let B in H)if(H[B].location>=0){let W=U[B];W===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(W=C.instanceColor));let q={};q.attribute=W,W&&W.data&&(q.data=W.data),N[B]=q,F++}r.attributes=N,r.attributesNum=F,r.index=R}function y(){let C=r.newAttributes;for(let D=0,P=C.length;D<P;D++)C[D]=0}function m(C){p(C,0)}function p(C,D){let P=r.newAttributes,R=r.enabledAttributes,N=r.attributeDivisors;P[C]=1,R[C]===0&&(i.enableVertexAttribArray(C),R[C]=1),N[C]!==D&&(i.vertexAttribDivisor(C,D),N[C]=D)}function b(){let C=r.newAttributes,D=r.enabledAttributes;for(let P=0,R=D.length;P<R;P++)D[P]!==C[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function v(C,D,P,R,N,U,F){F===!0?i.vertexAttribIPointer(C,D,P,N,U):i.vertexAttribPointer(C,D,P,R,N,U)}function _(C,D,P,R){y();let N=R.attributes,U=P.getAttributes(),F=D.defaultAttributeValues;for(let H in U){let B=U[H];if(B.location>=0){let k=N[H];if(k===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),k!==void 0){let W=k.normalized,q=k.itemSize,Z=e.get(k);if(Z===void 0)continue;let ge=Z.buffer,de=Z.type,Re=Z.bytesPerElement,ee=de===i.INT||de===i.UNSIGNED_INT||k.gpuType===Sl;if(k.isInterleavedBufferAttribute){let ie=k.data,xe=ie.stride,ae=k.offset;if(ie.isInstancedInterleavedBuffer){for(let re=0;re<B.locationSize;re++)p(B.location+re,ie.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let re=0;re<B.locationSize;re++)m(B.location+re);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let re=0;re<B.locationSize;re++)v(B.location+re,q/B.locationSize,de,W,xe*Re,(ae+q/B.locationSize*re)*Re,ee)}else{if(k.isInstancedBufferAttribute){for(let ie=0;ie<B.locationSize;ie++)p(B.location+ie,k.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ie=0;ie<B.locationSize;ie++)m(B.location+ie);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let ie=0;ie<B.locationSize;ie++)v(B.location+ie,q/B.locationSize,de,W,q*Re,q/B.locationSize*ie*Re,ee)}}else if(F!==void 0){let W=F[H];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(B.location,W);break;case 3:i.vertexAttrib3fv(B.location,W);break;case 4:i.vertexAttrib4fv(B.location,W);break;default:i.vertexAttrib1fv(B.location,W)}}}}b()}function w(){M();for(let C in n){let D=n[C];for(let P in D){let R=D[P];for(let N in R){let U=R[N];for(let F in U)u(U[F].object),delete U[F];delete R[N]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let P in D){let R=D[P];for(let N in R){let U=R[N];for(let F in U)u(U[F].object),delete U[F];delete R[N]}}delete n[C.id]}function T(C){for(let D in n){let P=n[D];for(let R in P){let N=P[R];if(N[C.id]===void 0)continue;let U=N[C.id];for(let F in U)u(U[F].object),delete U[F];delete N[C.id]}}}function x(C){for(let D in n){let P=n[D],R=C.isInstancedMesh===!0?C.id:0,N=P[R];if(N!==void 0){for(let U in N){let F=N[U];for(let H in F)u(F[H].object),delete F[H];delete N[U]}delete P[R],Object.keys(P).length===0&&delete n[D]}}}function M(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function D1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function N1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Kn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let x=T===nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==zn&&T!==bn&&!x&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:_,maxSamples:w,samples:S}}function U1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ni,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let b=r?0:n,v=b*4,_=p.clippingState||null;c.value=_,_=u(g,d,v,f);for(let w=0;w!==v;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==y;++v,_+=4)o.copy(h[v]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function H1(i){let e=[],t=[],n=i,s=i-Eo+1+F1;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let a=1/(o-2),c=-a,l=1+a,u=[c,c,l,c,l,l,c,c,l,l,c,l],h=6,d=6,f=3,g=new Float32Array(f*d*h),y=new Float32Array(f*d*h);for(let p=0;p<h;p++){let b=p%3*2/3-1,v=p>2?0:-1,_=[b,v,0,b+2/3,v,0,b+2/3,v+1,0,b,v,0,b+2/3,v+1,0,b,v+1,0];g.set(_,f*d*p);for(let w=0;w<d;w++){let S=u[w*2]*2-1,T=u[w*2+1]*2-1;p===0?_r.set(1,T,S):p===1?_r.set(-S,1,-T):p===2?_r.set(-S,T,1):p===3?_r.set(-1,T,-S):p===4?_r.set(-S,-1,T):_r.set(S,T,-1),_r.toArray(y,(p*d+w)*f)}}let m=new $e;m.setAttribute("position",new Lt(g,f)),m.setAttribute("outputDirection",new Lt(y,f)),t.push(new Pe(m,null)),n>Eo&&n--}return{lodMeshes:t,sizeLods:e}}function Ym(i,e,t){let n=new on(i,e,t);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function k1(i,e,t){return new Rt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:B1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:mu(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function V1(i,e,t){return new Rt({name:"SphericalGaussianBlur",defines:{SAMPLES:O1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:mu(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Km(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mu(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Zm(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function mu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}function G1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===mr||f===Ml)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new fu(g.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",l),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let f=d.mapping,g=f===mr||f===Ml,y=f===Ns||f===pr;if(g||y){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new du(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return g&&b&&b.height>0||y&&b&&c(b)?(n===null&&(n=new du(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===mr?d.mapping=Ns:f===Ml&&(d.mapping=pr),d}function c(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function W1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$s("WebGLRenderer: "+n+" extension not supported."),s}}}function X1(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,g=h.attributes.position,y=0;if(g===void 0)return;if(f!==null){let b=f.array;y=f.version;for(let v=0,_=b.length;v<_;v+=3){let w=b[v+0],S=b[v+1],T=b[v+2];d.push(w,S,S,T,T,w)}}else{let b=g.array;y=g.version;for(let v=0,_=b.length/3-1;v<_;v+=3){let w=v+0,S=v+1,T=v+2;d.push(w,S,S,T,T,w)}}let m=new(g.count>=65535?Qo:$o)(d,1);m.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function q1(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Y1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function K1(i,e,t){let n=new WeakMap,s=new At;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let E=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",E)};var f=E;d!==void 0&&d.texture.dispose();let g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;g===!0&&(_=1),y===!0&&(_=2),m===!0&&(_=3);let w=a.attributes.position.count*_,S=1;w>e.maxTextureSize&&(S=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*S*4*h),x=new jo(T,w,S,h);x.type=bn,x.needsUpdate=!0;let M=_*4;for(let C=0;C<h;C++){let D=p[C],P=b[C],R=v[C],N=w*S*4*C;for(let U=0;U<D.count;U++){let F=U*M;g===!0&&(s.fromBufferAttribute(D,U),T[N+F+0]=s.x,T[N+F+1]=s.y,T[N+F+2]=s.z,T[N+F+3]=0),y===!0&&(s.fromBufferAttribute(P,U),T[N+F+4]=s.x,T[N+F+5]=s.y,T[N+F+6]=s.z,T[N+F+7]=0),m===!0&&(s.fromBufferAttribute(R,U),T[N+F+8]=s.x,T[N+F+9]=s.y,T[N+F+10]=s.z,T[N+F+11]=R.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new ue(w,S)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];let y=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Z1(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function J1(i,e,t,n,s,r){let o=new on(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new $e;l.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let u=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Pe(l,u),d=new Ds(-1,1,1,-1,0,1),f=null,g=null,y=!1,m,p=null,b=[],v=!1;this.setSize=function(_,w){o.setSize(_,w),a!==null&&a.setSize(_,w),c!==null&&c.setSize(_,w);for(let S=0;S<b.length;S++){let T=b[S];T.setSize&&T.setSize(_,w)}},this.setEffects=function(_){b=_,v=b.length>0&&b[0].isRenderPass===!0;let w=o.width,S=o.height;b.length>0&&a===null&&(a=new on(w,S,{type:nn,depthBuffer:!1,stencilBuffer:!1}),c=new on(w,S,{type:nn,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<b.length;T++){let x=b[T];x.setSize&&x.setSize(w,S)}},this.begin=function(_,w){if(y||_.toneMapping===bi&&b.length===0)return!1;if(p=w,w!==null){let S=w.width,T=w.height;(o.width!==S||o.height!==T)&&this.setSize(S,T)}return v===!1&&_.setRenderTarget(o),m=_.toneMapping,_.toneMapping=bi,!0},this.hasRenderPass=function(){return v},this.end=function(_,w){_.toneMapping=m,y=!0;let S=o,T=a;for(let x=0;x<b.length;x++){let M=b[x];M.enabled!==!1&&(M.render(_,T,S,w),M.needsSwap!==!1&&(S=T,T=T===a?c:a))}if(f!==_.outputColorSpace||g!==_.toneMapping){f=_.outputColorSpace,g=_.toneMapping,u.defines={},at.getTransfer(f)===bt&&(u.defines.SRGB_TRANSFER="");let x=j1[g];x&&(u.defines[x]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(p),_.render(h,d),p=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}function Ao(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=jm[s];if(r===void 0&&(r=new Float32Array(s),jm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gu(i,e){let t=Jm[e];t===void 0&&(t=new Int32Array(e),Jm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function nM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;eg.set(n),i.uniformMatrix2fv(this.addr,!1,eg),hn(t,n)}}function iM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;Qm.set(n),i.uniformMatrix3fv(this.addr,!1,Qm),hn(t,n)}}function sM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;$m.set(n),i.uniformMatrix4fv(this.addr,!1,$m),hn(t,n)}}function rM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function cM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function lM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function uM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function fM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Md.compareFunction=t.isReversedDepthBuffer()?au:ou,r=Md):r=mg,t.setTexture2D(e||r,s)}function pM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xg,s)}function mM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_g,s)}function gM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gg,s)}function xM(i){switch(i){case 5126:return $1;case 35664:return Q1;case 35665:return eM;case 35666:return tM;case 35674:return nM;case 35675:return iM;case 35676:return sM;case 5124:case 35670:return rM;case 35667:case 35671:return oM;case 35668:case 35672:return aM;case 35669:case 35673:return cM;case 5125:return lM;case 36294:return uM;case 36295:return hM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}function _M(i,e){i.uniform1fv(this.addr,e)}function yM(i,e){let t=Ao(e,this.size,2);i.uniform2fv(this.addr,t)}function vM(i,e){let t=Ao(e,this.size,3);i.uniform3fv(this.addr,t)}function MM(i,e){let t=Ao(e,this.size,4);i.uniform4fv(this.addr,t)}function bM(i,e){let t=Ao(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function SM(i,e){let t=Ao(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wM(i,e){let t=Ao(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function EM(i,e){i.uniform1iv(this.addr,e)}function TM(i,e){i.uniform2iv(this.addr,e)}function AM(i,e){i.uniform3iv(this.addr,e)}function RM(i,e){i.uniform4iv(this.addr,e)}function CM(i,e){i.uniform1uiv(this.addr,e)}function PM(i,e){i.uniform2uiv(this.addr,e)}function IM(i,e){i.uniform3uiv(this.addr,e)}function LM(i,e){i.uniform4uiv(this.addr,e)}function DM(i,e,t){let n=this.cache,s=e.length,r=gu(t,s);un(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Md:o=mg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function NM(i,e,t){let n=this.cache,s=e.length,r=gu(t,s);un(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xg,r[o])}function UM(i,e,t){let n=this.cache,s=e.length,r=gu(t,s);un(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_g,r[o])}function FM(i,e,t){let n=this.cache,s=e.length,r=gu(t,s);un(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gg,r[o])}function OM(i){switch(i){case 5126:return _M;case 35664:return yM;case 35665:return vM;case 35666:return MM;case 35674:return bM;case 35675:return SM;case 35676:return wM;case 5124:case 35670:return EM;case 35667:case 35671:return TM;case 35668:case 35672:return AM;case 35669:case 35673:return RM;case 5125:return CM;case 36294:return PM;case 36295:return IM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return DM;case 35679:case 36299:case 36307:return NM;case 35680:case 36300:case 36308:case 36293:return UM;case 36289:case 36303:case 36311:case 36292:return FM}}function tg(i,e){i.seq.push(e),i.map[e.id]=e}function BM(i,e,t){let n=i.name,s=n.length;for(yd.lastIndex=0;;){let r=yd.exec(n),o=yd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){tg(t,l===void 0?new bd(a,i,e):new Sd(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new wd(a),tg(t,h)),t=h}}}function ng(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function kM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function VM(i){at._getMatrix(ig,at.workingColorSpace,i);let e=`mat3( ${ig.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Ko:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+kM(i.getShaderSource(e),a)}else return r}function GM(i,e){let t=VM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function XM(i,e){let t=WM[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function qM(){at.getLuminanceCoefficients(hu);let i=hu.x.toFixed(4),e=hu.y.toFixed(4),t=hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function KM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ZM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ba(i){return i!==""}function rg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function og(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ed(i){return i.replace(jM,$M)}function $M(i,e){let t=ht[e];if(t===void 0){let n=JM.get(e);if(n!==void 0)t=ht[n],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ed(t)}function ag(i){return i.replace(QM,eb)}function eb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function nb(i){return tb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function sb(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":ib[i.envMapMode]||"ENVMAP_TYPE_CUBE"}function ob(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function cb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ab[i.combine]||"ENVMAP_BLENDING_NONE"}function lb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ub(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=nb(t),l=sb(t),u=ob(t),h=cb(t),d=lb(t),f=YM(t),g=KM(r),y=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ba).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ba).join(`
`),p.length>0&&(p+=`
`)):(m=[cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),p=[cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?ht.tonemapping_pars_fragment:"",t.toneMapping!==bi?XM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,GM("linearToOutputTexel",t.outputColorSpace),qM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ba).join(`
`)),o=Ed(o),o=rg(o,t),o=og(o,t),a=Ed(a),a=rg(a,t),a=og(a,t),o=ag(o),a=ag(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+m+o,_=b+p+a,w=ng(s,s.VERTEX_SHADER,v),S=ng(s,s.FRAGMENT_SHADER,_);s.attachShader(y,w),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(y)||"",P=s.getShaderInfoLog(w)||"",R=s.getShaderInfoLog(S)||"",N=D.trim(),U=P.trim(),F=R.trim(),H=!0,B=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,w,S);else{let k=sg(s,w,"vertex"),W=sg(s,S,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+k+`
`+W)}else N!==""?qe("WebGLProgram: Program Info Log:",N):(U===""||F==="")&&(B=!1);B&&(C.diagnostics={runnable:H,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(w),s.deleteShader(S),x=new To(s,y),M=ZM(s,y)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(y,zM)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HM++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=S,this}function db(i){return i===oi||i===La||i===Da}function fb(i,e,t,n,s,r){let o=new oo,a=new Td,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return c.add(x),x===0?"uv":`uv${x}`}function y(x,M,E,C,D,P){let R=C.fog,N=D.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||U,F),B=H&&H.mapping===Aa?H.image.height:null,k=f[x.type];x.precision!==null&&(d=n.getMaxPrecision(x.precision),d!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=W!==void 0?W.length:0,Z=0;N.morphAttributes.position!==void 0&&(Z=1),N.morphAttributes.normal!==void 0&&(Z=2),N.morphAttributes.color!==void 0&&(Z=3);let ge,de,Re,ee;if(k){let Ft=Gi[k];ge=Ft.vertexShader,de=Ft.fragmentShader}else{ge=x.vertexShader,de=x.fragmentShader;let Ft=a.getVertexShaderStage(x),vt=a.getFragmentShaderStage(x);a.update(x,Ft,vt),Re=Ft.id,ee=vt.id}let ie=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),ae=D.isInstancedMesh===!0,re=D.isBatchedMesh===!0,ve=!!x.map,ze=!!x.matcap,G=!!H,le=!!x.aoMap,pe=!!x.lightMap,me=!!x.bumpMap&&x.wireframe===!1,_e=!!x.normalMap,Ze=!!x.displacementMap,Ye=!!x.emissiveMap,Qe=!!x.metalnessMap,tt=!!x.roughnessMap,z=x.anisotropy>0,gt=x.clearcoat>0,ot=x.dispersion>0,O=x.retroreflectivity>0,A=x.iridescence>0,Y=x.sheen>0,Q=x.transmission>0,oe=z&&!!x.anisotropyMap,be=gt&&!!x.clearcoatMap,ne=gt&&!!x.clearcoatNormalMap,K=gt&&!!x.clearcoatRoughnessMap,te=A&&!!x.iridescenceMap,he=A&&!!x.iridescenceThicknessMap,Ue=Y&&!!x.sheenColorMap,we=Y&&!!x.sheenRoughnessMap,Te=!!x.specularMap,He=!!x.specularColorMap,nt=!!x.specularIntensityMap,et=Q&&!!x.transmissionMap,V=Q&&!!x.thicknessMap,Ee=!!x.gradientMap,ce=!!x.alphaMap,Ae=x.alphaTest>0,De=!!x.alphaHash,fe=!!x.extensions,Je=bi;x.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Je=i.toneMapping);let Xe={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:ge,fragmentShader:de,defines:x.defines,customVertexShaderID:Re,customFragmentShaderID:ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:re,batchingColor:re&&D._colorsTexture!==null,instancing:ae,instancingColor:ae&&D.instanceColor!==null,instancingMorph:ae&&D.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ve,matcap:ze,envMap:G,envMapMode:G&&H.mapping,envMapCubeUVHeight:B,aoMap:le,lightMap:pe,bumpMap:me,normalMap:_e,displacementMap:Ze,emissiveMap:Ye,normalMapObjectSpace:_e&&x.normalMapType===Em,normalMapTangentSpace:_e&&x.normalMapType===Ua,packedNormalMap:_e&&x.normalMapType===Ua&&db(x.normalMap.format),metalnessMap:Qe,roughnessMap:tt,anisotropy:z,anisotropyMap:oe,clearcoat:gt,clearcoatMap:be,clearcoatNormalMap:ne,clearcoatRoughnessMap:K,dispersion:ot,retroreflection:O,iridescence:A,iridescenceMap:te,iridescenceThicknessMap:he,sheen:Y,sheenColorMap:Ue,sheenRoughnessMap:we,specularMap:Te,specularColorMap:He,specularIntensityMap:nt,transmission:Q,transmissionMap:et,thicknessMap:V,gradientMap:Ee,opaque:x.transparent===!1&&x.blending===_o&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:Ae,alphaHash:De,combine:x.combine,mapUv:ve&&g(x.map.channel),aoMapUv:le&&g(x.aoMap.channel),lightMapUv:pe&&g(x.lightMap.channel),bumpMapUv:me&&g(x.bumpMap.channel),normalMapUv:_e&&g(x.normalMap.channel),displacementMapUv:Ze&&g(x.displacementMap.channel),emissiveMapUv:Ye&&g(x.emissiveMap.channel),metalnessMapUv:Qe&&g(x.metalnessMap.channel),roughnessMapUv:tt&&g(x.roughnessMap.channel),anisotropyMapUv:oe&&g(x.anisotropyMap.channel),clearcoatMapUv:be&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:ne&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:we&&g(x.sheenRoughnessMap.channel),specularMapUv:Te&&g(x.specularMap.channel),specularColorMapUv:He&&g(x.specularColorMap.channel),specularIntensityMapUv:nt&&g(x.specularIntensityMap.channel),transmissionMapUv:et&&g(x.transmissionMap.channel),thicknessMapUv:V&&g(x.thicknessMap.channel),alphaMapUv:ce&&g(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_e||z),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(ve||ce),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&_e===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Z,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:P.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,decodeVideoTexture:ve&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:Ye&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yt,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&x.extensions.multiDraw===!0||re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function m(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)M.push(E),M.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(p(M,x),b(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function b(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let M=f[x.type],E;if(M){let C=Gi[M];E=lu.clone(C.uniforms)}else E=x.uniforms;return E}function _(x,M){let E=u.get(M);return E!==void 0?++E.usedTimes:(E=new ub(i,M,x,s),l.push(E),u.set(M,E)),E}function w(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function T(){a.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:v,acquireProgram:_,releaseProgram:w,releaseShaderCache:S,programs:l,dispose:T}}function pb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function mb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function lg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ug(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,y,m,p){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.materialVariant=o(d),b.groupOrder=y,b.renderOrder=d.renderOrder,b.z=m,b.group=p),e++,b}function c(d,f,g,y,m,p,b){b.reversedDepth===!0&&(m=-m);let v=a(d,f,g,y,m,p);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):t.push(v)}function l(d,f,g,y,m,p){let b=a(d,f,g,y,m,p);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function u(d,f){t.length>1&&t.sort(d||mb),n.length>1&&n.sort(f||lg),s.length>1&&s.sort(f||lg)}function h(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function gb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ug,i.set(n,[o])):s>=r.length?(o=new ug,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function xb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new ye};break;case"SpotLight":t={position:new I,direction:new I,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function _b(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function vb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Mb(i){let e=new xb,t=_b(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Fe,o=new Fe;function a(l){let u=0,h=0,d=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,b=0,v=0,_=0,w=0,S=0,T=0,x=0,M=0,E=0;l.sort(vb);for(let D=0,P=l.length;D<P;D++){let R=l[D],N=R.color,U=R.intensity,F=R.distance,H=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===oi?H=R.shadow.map.texture:H=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=N.r*U,h+=N.g*U,d+=N.b*U;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],U);E++}else if(R.isSunLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,W=t.get(R);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[g]=W,n.sunShadowMap[g]=H;let q=k.getViewportCount();for(let Z=0;Z<q;Z++)n.sunShadowMatrix[y+Z]=k.getMatrix(Z),n.sunShadowCascade[y+Z]=k._cascadeData[Z];y+=q,g++}n.sun[f]=B,f++}else if(R.isDirectionalLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let k=R.shadow,W=t.get(R);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=B,m++}else if(R.isSpotLight){let B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(N).multiplyScalar(U),B.distance=F,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[b]=B;let k=R.shadow;if(R.map&&(n.spotLightMap[x]=R.map,x++,k.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[b]=k.matrix,R.castShadow){let W=t.get(R);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,n.spotShadow[b]=W,n.spotShadowMap[b]=H,T++}b++}else if(R.isRectAreaLight){let B=e.get(R);B.color.copy(N).multiplyScalar(U),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[v]=B,v++}else if(R.isPointLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let k=R.shadow,W=t.get(R);W.shadowIntensity=k.intensity,W.shadowBias=k.bias,W.shadowNormalBias=k.normalBias,W.shadowRadius=k.radius,W.shadowMapSize=k.mapSize,W.shadowCameraNear=k.camera.near,W.shadowCameraFar=k.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=R.shadow.matrix,S++}n.point[p]=B,p++}else if(R.isHemisphereLight){let B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(U),B.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[_]=B,_++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==b||C.rectAreaLength!==v||C.hemiLength!==_||C.numSunShadows!==g||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==T||C.numSpotMaps!==x||C.numLightProbes!==E)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=v,n.point.length=p,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+x-M,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=b,C.rectAreaLength=v,C.hemiLength=_,C.numSunShadows=g,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=T,C.numSpotMaps=x,C.numLightProbes=E,n.version=yb++)}function c(l,u){let h=0,d=0,f=0,g=0,y=0,m=0,p=u.matrixWorldInverse;for(let b=0,v=l.length;b<v;b++){let _=l[b];if(_.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),h++}else if(_.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(_.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function hg(i){let e=new Mb(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){t.push(d)}function a(d){n.push(d)}function c(d){s.push(d)}function l(){e.setup(t)}function u(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function bb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new hg(i),e.set(s,[a])):r>=o.length?(a=new hg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ab(i,e,t){let n=new Ps,s=new ue,r=new ue,o=new At,a=new al,c=new cl,l={},u=t.maxTextureSize,h={[Hi]:tn,[tn]:Hi,[yt]:yt},d=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Sb,fragmentShader:wb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Pe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let p=this.type;this.render=function(S,T,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===em&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let M=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ki),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=p!==this.type;P&&T.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(N=>N.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,N=S.length;R<N;R++){let U=S[R],F=U.shadow;if(F===void 0){qe("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let H=F.getFrameExtents();s.multiply(H),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,F.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=B,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===xo){if(U.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new on(s.x,s.y,{format:oi,type:nn,minFilter:_t,magFilter:_t,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new Ni(s.x,s.y,bn),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=Pi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ht,F.map.depthTexture.magFilter=Ht}else U.isPointLight?(F.map=new fu(s.x),F.map.depthTexture=new Qc(s.x,Yn)):(F.map=new on(s.x,s.y),F.map.depthTexture=new Ni(s.x,s.y,Yn)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=Pi,this.type===dr?(F.map.depthTexture.compareFunction=B?au:ou,F.map.depthTexture.minFilter=_t,F.map.depthTexture.magFilter=_t):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ht,F.map.depthTexture.magFilter=Ht);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let k=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,x);for(let W=0;W<k;W++){let q=F.getCamera(W);if(U.isPointLight){let Z=F.camera,ge=F.matrix,de=U.distance||Z.far;de!==Z.far&&(Z.far=de,Z.updateProjectionMatrix()),Oa.setFromMatrixPosition(U.matrixWorld),Z.position.copy(Oa),vd.copy(Z.position),vd.add(Eb[W]),Z.up.copy(Tb[W]),Z.lookAt(vd),Z.updateMatrixWorld(),ge.makeTranslation(-Oa.x,-Oa.y,-Oa.z),dg.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(dg,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,W),i.clear();else{W===0&&(i.setRenderTarget(F.map),i.clear());let Z=F.getViewport(W);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(o)}n=F.getFrustum(W),_(T,x,q,U,this.type)}F.isPointLightShadow!==!0&&this.type===xo&&b(F,x),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,E,C)};function b(S,T){let x=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new on(s.x,s.y,{format:oi,type:nn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,x,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,x,f,y,null)}function v(S,T,x,M){let E=null,C=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=x.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let D=E.uuid,P=T.uuid,R=l[D];R===void 0&&(R={},l[D]=R);let N=R[P];N===void 0&&(N=E.clone(),R[P]=N,T.addEventListener("dispose",w)),E=N}if(E.visible=T.visible,E.wireframe=T.wireframe,M===xo?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:h[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,x.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=x}return E}function _(S,T,x,M,E){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===xo)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let P=e.update(S),R=S.material;if(Array.isArray(R)){let N=P.groups;for(let U=0,F=N.length;U<F;U++){let H=N[U],B=R[H.materialIndex];if(B&&B.visible){let k=v(S,B,M,E);S.onBeforeShadow(i,S,T,x,P,k,H),i.renderBufferDirect(x,null,P,k,S,H),S.onAfterShadow(i,S,T,x,P,k,H)}}}else if(R.visible){let N=v(S,R,M,E);S.onBeforeShadow(i,S,T,x,P,N,null),i.renderBufferDirect(x,null,P,N,S,null),S.onAfterShadow(i,S,T,x,P,N,null)}}let D=S.children;for(let P=0,R=D.length;P<R;P++)_(D[P],T,x,M,E)}function w(S){S.target.removeEventListener("dispose",w);for(let x in l){let M=l[x],E=S.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function Rb(i,e){function t(){let V=!1,Ee=new At,ce=null,Ae=new At(0,0,0,0);return{setMask:function(De){ce!==De&&!V&&(i.colorMask(De,De,De,De),ce=De)},setLocked:function(De){V=De},setClear:function(De,fe,Je,Xe,Ft){Ft===!0&&(De*=Xe,fe*=Xe,Je*=Xe),Ee.set(De,fe,Je,Xe),Ae.equals(Ee)===!1&&(i.clearColor(De,fe,Je,Xe),Ae.copy(Ee))},reset:function(){V=!1,ce=null,Ae.set(-1,0,0,0)}}}function n(){let V=!1,Ee=!1,ce=null,Ae=null,De=null;return{setReversed:function(fe){if(Ee!==fe){let Je=e.get("EXT_clip_control");fe?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),Ee=fe;let Xe=De;De=null,this.setClear(Xe)}},getReversed:function(){return Ee},setTest:function(fe){fe?ie(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(fe){ce!==fe&&!V&&(i.depthMask(fe),ce=fe)},setFunc:function(fe){if(Ee&&(fe=Fm[fe]),Ae!==fe){switch(fe){case kc:i.depthFunc(i.NEVER);break;case Vc:i.depthFunc(i.ALWAYS);break;case Gc:i.depthFunc(i.LESS);break;case eo:i.depthFunc(i.LEQUAL);break;case Wc:i.depthFunc(i.EQUAL);break;case Xc:i.depthFunc(i.GEQUAL);break;case qc:i.depthFunc(i.GREATER);break;case Yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=fe}},setLocked:function(fe){V=fe},setClear:function(fe){De!==fe&&(De=fe,Ee&&(fe=1-fe),i.clearDepth(fe))},reset:function(){V=!1,ce=null,Ae=null,De=null,Ee=!1}}}function s(){let V=!1,Ee=null,ce=null,Ae=null,De=null,fe=null,Je=null,Xe=null,Ft=null;return{setTest:function(vt){V||(vt?ie(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(vt){Ee!==vt&&!V&&(i.stencilMask(vt),Ee=vt)},setFunc:function(vt,fi,Ei){(ce!==vt||Ae!==fi||De!==Ei)&&(i.stencilFunc(vt,fi,Ei),ce=vt,Ae=fi,De=Ei)},setOp:function(vt,fi,Ei){(fe!==vt||Je!==fi||Xe!==Ei)&&(i.stencilOp(vt,fi,Ei),fe=vt,Je=fi,Xe=Ei)},setLocked:function(vt){V=vt},setClear:function(vt){Ft!==vt&&(i.clearStencil(vt),Ft=vt)},reset:function(){V=!1,Ee=null,ce=null,Ae=null,De=null,fe=null,Je=null,Xe=null,Ft=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d={},f=new WeakMap,g=[],y=null,m=!1,p=null,b=null,v=null,_=null,w=null,S=null,T=null,x=new ye(0,0,0),M=0,E=!1,C=null,D=null,P=null,R=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=H>=2);let k=null,W={},q=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),ge=new At().fromArray(q),de=new At().fromArray(Z);function Re(V,Ee,ce,Ae){let De=new Uint8Array(4),fe=i.createTexture();i.bindTexture(V,fe),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<ce;Je++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(Ee+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return fe}let ee={};ee[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(eo),me(!1),_e(Hh),ie(i.CULL_FACE),le(ki);function ie(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function xe(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function ae(V,Ee){return d[V]!==Ee?(i.bindFramebuffer(V,Ee),d[V]=Ee,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ee),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function re(V,Ee){let ce=g,Ae=!1;if(V){ce=f.get(Ee),ce===void 0&&(ce=[],f.set(Ee,ce));let De=V.textures;if(ce.length!==De.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Je=De.length;fe<Je;fe++)ce[fe]=i.COLOR_ATTACHMENT0+fe;ce.length=De.length,Ae=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(ce)}function ve(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let ze={[fr]:i.FUNC_ADD,[tm]:i.FUNC_SUBTRACT,[nm]:i.FUNC_REVERSE_SUBTRACT};ze[im]=i.MIN,ze[sm]=i.MAX;let G={[rm]:i.ZERO,[Ea]:i.ONE,[om]:i.SRC_COLOR,[Wh]:i.SRC_ALPHA,[dm]:i.SRC_ALPHA_SATURATE,[um]:i.DST_COLOR,[cm]:i.DST_ALPHA,[am]:i.ONE_MINUS_SRC_COLOR,[Xh]:i.ONE_MINUS_SRC_ALPHA,[hm]:i.ONE_MINUS_DST_COLOR,[lm]:i.ONE_MINUS_DST_ALPHA,[fm]:i.CONSTANT_COLOR,[pm]:i.ONE_MINUS_CONSTANT_COLOR,[mm]:i.CONSTANT_ALPHA,[gm]:i.ONE_MINUS_CONSTANT_ALPHA};function le(V,Ee,ce,Ae,De,fe,Je,Xe,Ft,vt){if(V===ki){m===!0&&(xe(i.BLEND),m=!1);return}if(m===!1&&(ie(i.BLEND),m=!0),V!==yl){if(V!==p||vt!==E){if((b!==fr||w!==fr)&&(i.blendEquation(i.FUNC_ADD),b=fr,w=fr),vt)switch(V){case _o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",V);break}else switch(V){case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vh:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",V);break}v=null,_=null,S=null,T=null,x.set(0,0,0),M=0,p=V,E=vt}return}De=De||Ee,fe=fe||ce,Je=Je||Ae,(Ee!==b||De!==w)&&(i.blendEquationSeparate(ze[Ee],ze[De]),b=Ee,w=De),(ce!==v||Ae!==_||fe!==S||Je!==T)&&(i.blendFuncSeparate(G[ce],G[Ae],G[fe],G[Je]),v=ce,_=Ae,S=fe,T=Je),(Xe.equals(x)===!1||Ft!==M)&&(i.blendColor(Xe.r,Xe.g,Xe.b,Ft),x.copy(Xe),M=Ft),p=V,E=!1}function pe(V,Ee){V.side===yt?xe(i.CULL_FACE):ie(i.CULL_FACE);let ce=V.side===tn;Ee&&(ce=!ce),me(ce),V.blending===_o&&V.transparent===!1?le(ki):le(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ae=V.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ye(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(V){C!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),C=V)}function _e(V){V!==$p?(ie(i.CULL_FACE),V!==D&&(V===Hh?i.cullFace(i.BACK):V===Qp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),D=V}function Ze(V){V!==P&&(F&&i.lineWidth(V),P=V)}function Ye(V,Ee,ce){V?(ie(i.POLYGON_OFFSET_FILL),(R!==Ee||N!==ce)&&(R=Ee,N=ce,o.getReversed()&&(Ee=-Ee),i.polygonOffset(Ee,ce))):xe(i.POLYGON_OFFSET_FILL)}function Qe(V){V?ie(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function tt(V){V===void 0&&(V=i.TEXTURE0+U-1),k!==V&&(i.activeTexture(V),k=V)}function z(V,Ee,ce){ce===void 0&&(k===null?ce=i.TEXTURE0+U-1:ce=k);let Ae=W[ce];Ae===void 0&&(Ae={type:void 0,texture:void 0},W[ce]=Ae),(Ae.type!==V||Ae.texture!==Ee)&&(k!==ce&&(i.activeTexture(ce),k=ce),i.bindTexture(V,Ee||ee[V]),Ae.type=V,Ae.texture=Ee)}function gt(){let V=W[k];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(V){it("WebGLState:",V)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(V){it("WebGLState:",V)}}function A(){try{i.texSubImage2D(...arguments)}catch(V){it("WebGLState:",V)}}function Y(){try{i.texSubImage3D(...arguments)}catch(V){it("WebGLState:",V)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(V){it("WebGLState:",V)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(V){it("WebGLState:",V)}}function be(){try{i.texStorage2D(...arguments)}catch(V){it("WebGLState:",V)}}function ne(){try{i.texStorage3D(...arguments)}catch(V){it("WebGLState:",V)}}function K(){try{i.texImage2D(...arguments)}catch(V){it("WebGLState:",V)}}function te(){try{i.texImage3D(...arguments)}catch(V){it("WebGLState:",V)}}function he(V){return h[V]!==void 0?h[V]:i.getParameter(V)}function Ue(V,Ee){h[V]!==Ee&&(i.pixelStorei(V,Ee),h[V]=Ee)}function we(V){ge.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ge.copy(V))}function Te(V){de.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),de.copy(V))}function He(V,Ee){let ce=l.get(Ee);ce===void 0&&(ce=new WeakMap,l.set(Ee,ce));let Ae=ce.get(V);Ae===void 0&&(Ae=i.getUniformBlockIndex(Ee,V.name),ce.set(V,Ae))}function nt(V,Ee){let Ae=l.get(Ee).get(V);c.get(Ee)!==Ae&&(i.uniformBlockBinding(Ee,Ae,V.__bindingPointIndex),c.set(Ee,Ae))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},k=null,W={},d={},f=new WeakMap,g=[],y=null,m=!1,p=null,b=null,v=null,_=null,w=null,S=null,T=null,x=new ye(0,0,0),M=0,E=!1,C=null,D=null,P=null,R=null,N=null,ge.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:xe,bindFramebuffer:ae,drawBuffers:re,useProgram:ve,setBlending:le,setMaterial:pe,setFlipSided:me,setCullFace:_e,setLineWidth:Ze,setPolygonOffset:Ye,setScissorTest:Qe,activeTexture:tt,bindTexture:z,unbindTexture:gt,compressedTexImage2D:ot,compressedTexImage3D:O,texImage2D:K,texImage3D:te,pixelStorei:Ue,getParameter:he,updateUBOMapping:He,uniformBlockBinding:nt,texStorage2D:be,texStorage3D:ne,texSubImage2D:A,texSubImage3D:Y,compressedTexSubImage2D:Q,compressedTexSubImage3D:oe,scissor:we,viewport:Te,reset:et}}function Cb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap,h=new Set,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(O,A){return g?new OffscreenCanvas(O,A):io("canvas")}function m(O,A,Y){let Q=1,oe=ot(O);if((oe.width>Y||oe.height>Y)&&(Q=Y/Math.max(oe.width,oe.height)),Q<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let be=Math.floor(Q*oe.width),ne=Math.floor(Q*oe.height);d===void 0&&(d=y(be,ne));let K=A?y(be,ne):d;return K.width=be,K.height=ne,K.getContext("2d").drawImage(O,0,0,be,ne),qe("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+be+"x"+ne+")."),K}else return"data"in O&&qe("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),O;return O}function p(O){return O.generateMipmaps}function b(O){i.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(O,A,Y,Q,oe,be=!1){if(O!==null){if(i[O]!==void 0)return i[O];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ne;Q&&(ne=e.get("EXT_texture_norm16"),ne||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=A;if(A===i.RED&&(Y===i.FLOAT&&(K=i.R32F),Y===i.HALF_FLOAT&&(K=i.R16F),Y===i.UNSIGNED_BYTE&&(K=i.R8),Y===i.UNSIGNED_SHORT&&ne&&(K=ne.R16_EXT),Y===i.SHORT&&ne&&(K=ne.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.R8UI),Y===i.UNSIGNED_SHORT&&(K=i.R16UI),Y===i.UNSIGNED_INT&&(K=i.R32UI),Y===i.BYTE&&(K=i.R8I),Y===i.SHORT&&(K=i.R16I),Y===i.INT&&(K=i.R32I)),A===i.RG&&(Y===i.FLOAT&&(K=i.RG32F),Y===i.HALF_FLOAT&&(K=i.RG16F),Y===i.UNSIGNED_BYTE&&(K=i.RG8),Y===i.UNSIGNED_SHORT&&ne&&(K=ne.RG16_EXT),Y===i.SHORT&&ne&&(K=ne.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.RG8UI),Y===i.UNSIGNED_SHORT&&(K=i.RG16UI),Y===i.UNSIGNED_INT&&(K=i.RG32UI),Y===i.BYTE&&(K=i.RG8I),Y===i.SHORT&&(K=i.RG16I),Y===i.INT&&(K=i.RG32I)),A===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(K=i.RGB16UI),Y===i.UNSIGNED_INT&&(K=i.RGB32UI),Y===i.BYTE&&(K=i.RGB8I),Y===i.SHORT&&(K=i.RGB16I),Y===i.INT&&(K=i.RGB32I)),A===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),Y===i.UNSIGNED_INT&&(K=i.RGBA32UI),Y===i.BYTE&&(K=i.RGBA8I),Y===i.SHORT&&(K=i.RGBA16I),Y===i.INT&&(K=i.RGBA32I)),A===i.RGB&&(Y===i.UNSIGNED_SHORT&&ne&&(K=ne.RGB16_EXT),Y===i.SHORT&&ne&&(K=ne.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),A===i.RGBA){let te=be?Ko:at.getTransfer(oe);Y===i.FLOAT&&(K=i.RGBA32F),Y===i.HALF_FLOAT&&(K=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(K=te===bt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&ne&&(K=ne.RGBA16_EXT),Y===i.SHORT&&ne&&(K=ne.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function w(O,A){let Y;return O?A===null||A===Yn||A===Mo?Y=i.DEPTH24_STENCIL8:A===bn?Y=i.DEPTH32F_STENCIL8:A===vo&&(Y=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Yn||A===Mo?Y=i.DEPTH_COMPONENT24:A===bn?Y=i.DEPTH_COMPONENT32F:A===vo&&(Y=i.DEPTH_COMPONENT16),Y}function S(O,A){return p(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ht&&O.minFilter!==_t?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function T(O){let A=O.target;A.removeEventListener("dispose",T),M(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function x(O){let A=O.target;A.removeEventListener("dispose",x),C(A)}function M(O){let A=n.get(O);if(A.__webglInit===void 0)return;let Y=O.source,Q=f.get(Y);if(Q){let oe=Q[A.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&E(O),Object.keys(Q).length===0&&f.delete(Y)}n.remove(O)}function E(O){let A=n.get(O);i.deleteTexture(A.__webglTexture);let Y=O.source,Q=f.get(Y);delete Q[A.__cacheKey],o.memory.textures--}function C(O){let A=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(A.__webglFramebuffer[Q]))for(let oe=0;oe<A.__webglFramebuffer[Q].length;oe++)i.deleteFramebuffer(A.__webglFramebuffer[Q][oe]);else i.deleteFramebuffer(A.__webglFramebuffer[Q]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Q])}else{if(Array.isArray(A.__webglFramebuffer))for(let Q=0;Q<A.__webglFramebuffer.length;Q++)i.deleteFramebuffer(A.__webglFramebuffer[Q]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Q=0;Q<A.__webglColorRenderbuffer.length;Q++)A.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Q]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Y=O.textures;for(let Q=0,oe=Y.length;Q<oe;Q++){let be=n.get(Y[Q]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(Y[Q])}n.remove(O)}let D=0;function P(){D=0}function R(){return D}function N(O){D=O}function U(){let O=D;return O>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,O}function F(O){let A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function H(O,A){let Y=n.get(O);if(O.isVideoTexture&&z(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&Y.__version!==O.version){let Q=O.image;if(Q===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(Y,O,A);return}}else O.isExternalTexture&&(Y.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+A)}function B(O,A){let Y=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Y.__version!==O.version){xe(Y,O,A);return}else O.isExternalTexture&&(Y.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+A)}function k(O,A){let Y=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Y.__version!==O.version){xe(Y,O,A);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+A)}function W(O,A){let Y=n.get(O);if(O.isCubeDepthTexture!==!0&&O.version>0&&Y.__version!==O.version){ae(Y,O,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+A)}let q={[yi]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},Z={[Ht]:i.NEAREST,[bl]:i.NEAREST_MIPMAP_NEAREST,[gr]:i.NEAREST_MIPMAP_LINEAR,[_t]:i.LINEAR,[yo]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},ge={[Am]:i.NEVER,[Lm]:i.ALWAYS,[Rm]:i.LESS,[ou]:i.LEQUAL,[Cm]:i.EQUAL,[au]:i.GEQUAL,[Pm]:i.GREATER,[Im]:i.NOTEQUAL};function de(O,A){if(A.type===bn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===_t||A.magFilter===yo||A.magFilter===gr||A.magFilter===ri||A.minFilter===_t||A.minFilter===yo||A.minFilter===gr||A.minFilter===ri)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,q[A.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,q[A.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,q[A.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Z[A.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Z[A.minFilter]),A.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,ge[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ht||A.minFilter!==gr&&A.minFilter!==ri||A.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(O,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Re(O,A){let Y=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",T));let Q=A.source,oe=f.get(Q);oe===void 0&&(oe={},f.set(Q,oe));let be=F(A);if(be!==O.__cacheKey){oe[be]===void 0&&(oe[be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),oe[be].usedTimes++;let ne=oe[O.__cacheKey];ne!==void 0&&(oe[O.__cacheKey].usedTimes--,ne.usedTimes===0&&E(A)),O.__cacheKey=be,O.__webglTexture=oe[be].texture}return Y}function ee(O,A,Y){return Math.floor(Math.floor(O/Y)/A)}function ie(O,A,Y,Q){let be=O.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Y,Q,A.data);else{be.sort((Ue,we)=>Ue.start-we.start);let ne=0;for(let Ue=1;Ue<be.length;Ue++){let we=be[ne],Te=be[Ue],He=we.start+we.count,nt=ee(Te.start,A.width,4),et=ee(we.start,A.width,4);Te.start<=He+1&&nt===et&&ee(Te.start+Te.count-1,A.width,4)===nt?we.count=Math.max(we.count,Te.start+Te.count-we.start):(++ne,be[ne]=Te)}be.length=ne+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ue=0,we=be.length;Ue<we;Ue++){let Te=be[Ue],He=Math.floor(Te.start/4),nt=Math.ceil(Te.count/4),et=He%A.width,V=Math.floor(He/A.width),Ee=nt,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,et),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,et,V,Ee,ce,Y,Q,A.data)}O.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function xe(O,A,Y){let Q=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=i.TEXTURE_3D);let oe=Re(O,A),be=A.source;t.bindTexture(Q,O.__webglTexture,i.TEXTURE0+Y);let ne=n.get(be);if(be.version!==ne.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ce=at.getPrimaries(at.workingColorSpace),Ae=A.colorSpace===Si?null:at.getPrimaries(A.colorSpace),De=A.colorSpace===Si||ce===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let te=m(A.image,!1,s.maxTextureSize);te=gt(A,te);let he=r.convert(A.format,A.colorSpace),Ue=r.convert(A.type),we=_(A.internalFormat,he,Ue,A.normalized,A.colorSpace,A.isVideoTexture);de(Q,A);let Te,He=A.mipmaps,nt=A.isVideoTexture!==!0,et=ne.__version===void 0||oe===!0,V=be.dataReady,Ee=S(A,te);if(A.isDepthTexture)we=w(A.format===Us,A.type),et&&(nt?t.texStorage2D(i.TEXTURE_2D,1,we,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,we,te.width,te.height,0,he,Ue,null));else if(A.isDataTexture)if(He.length>0){nt&&et&&t.texStorage2D(i.TEXTURE_2D,Ee,we,He[0].width,He[0].height);for(let ce=0,Ae=He.length;ce<Ae;ce++)Te=He[ce],nt?V&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Te.width,Te.height,he,Ue,Te.data):t.texImage2D(i.TEXTURE_2D,ce,we,Te.width,Te.height,0,he,Ue,Te.data);A.generateMipmaps=!1}else nt?(et&&t.texStorage2D(i.TEXTURE_2D,Ee,we,te.width,te.height),V&&ie(A,te,he,Ue)):t.texImage2D(i.TEXTURE_2D,0,we,te.width,te.height,0,he,Ue,te.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){nt&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,we,He[0].width,He[0].height,te.depth);for(let ce=0,Ae=He.length;ce<Ae;ce++)if(Te=He[ce],A.format!==Kn)if(he!==null)if(nt){if(V)if(A.layerUpdates.size>0){let De=fd(Te.width,Te.height,A.format,A.type);for(let fe of A.layerUpdates){let Je=Te.data.subarray(fe*De/Te.data.BYTES_PER_ELEMENT,(fe+1)*De/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,fe,Te.width,Te.height,1,he,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Te.width,Te.height,te.depth,he,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,we,Te.width,Te.height,te.depth,0,Te.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Te.width,Te.height,te.depth,he,Ue,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,we,Te.width,Te.height,te.depth,0,he,Ue,Te.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{nt&&et&&t.texStorage2D(i.TEXTURE_2D,Ee,we,He[0].width,He[0].height);for(let ce=0,Ae=He.length;ce<Ae;ce++)Te=He[ce],A.format!==Kn?he!==null?nt?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Te.width,Te.height,he,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,we,Te.width,Te.height,0,Te.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?V&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Te.width,Te.height,he,Ue,Te.data):t.texImage2D(i.TEXTURE_2D,ce,we,Te.width,Te.height,0,he,Ue,Te.data)}else if(A.isDataArrayTexture)if(nt){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,we,te.width,te.height,te.depth),V)if(A.layerUpdates.size>0){let ce=fd(te.width,te.height,A.format,A.type);for(let Ae of A.layerUpdates){let De=te.data.subarray(Ae*ce/te.data.BYTES_PER_ELEMENT,(Ae+1)*ce/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ae,te.width,te.height,1,he,Ue,De)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,he,Ue,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,we,te.width,te.height,te.depth,0,he,Ue,te.data);else if(A.isData3DTexture)nt?(et&&t.texStorage3D(i.TEXTURE_3D,Ee,we,te.width,te.height,te.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,he,Ue,te.data)):t.texImage3D(i.TEXTURE_3D,0,we,te.width,te.height,te.depth,0,he,Ue,te.data);else if(A.isFramebufferTexture){if(et)if(nt)t.texStorage2D(i.TEXTURE_2D,Ee,we,te.width,te.height);else{let ce=te.width,Ae=te.height;for(let De=0;De<Ee;De++)t.texImage2D(i.TEXTURE_2D,De,we,ce,Ae,0,he,Ue,null),ce>>=1,Ae>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let ce=i.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),te.parentNode!==ce){ce.appendChild(te),h.add(A),ce.onpaint=Ae=>{let De=Ae.changedElements;for(let fe of h)De.includes(fe.image)&&(fe.needsUpdate=!0)},ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let De=i.RGBA,fe=i.RGBA,Je=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,De,fe,Je,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(He.length>0){if(nt&&et){let ce=ot(He[0]);t.texStorage2D(i.TEXTURE_2D,Ee,we,ce.width,ce.height)}for(let ce=0,Ae=He.length;ce<Ae;ce++)Te=He[ce],nt?V&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,he,Ue,Te):t.texImage2D(i.TEXTURE_2D,ce,we,he,Ue,Te);A.generateMipmaps=!1}else if(nt){if(et){let ce=ot(te);t.texStorage2D(i.TEXTURE_2D,Ee,we,ce.width,ce.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Ue,te)}else t.texImage2D(i.TEXTURE_2D,0,we,he,Ue,te);p(A)&&b(Q),ne.__version=be.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function ae(O,A,Y){if(A.image.length!==6)return;let Q=Re(O,A),oe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+Y);let be=n.get(oe);if(oe.version!==be.__version||Q===!0){t.activeTexture(i.TEXTURE0+Y);let ne=at.getPrimaries(at.workingColorSpace),K=A.colorSpace===Si?null:at.getPrimaries(A.colorSpace),te=A.colorSpace===Si||ne===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let he=A.isCompressedTexture||A.image[0].isCompressedTexture,Ue=A.image[0]&&A.image[0].isDataTexture,we=[];for(let fe=0;fe<6;fe++)!he&&!Ue?we[fe]=m(A.image[fe],!0,s.maxCubemapSize):we[fe]=Ue?A.image[fe].image:A.image[fe],we[fe]=gt(A,we[fe]);let Te=we[0],He=r.convert(A.format,A.colorSpace),nt=r.convert(A.type),et=_(A.internalFormat,He,nt,A.normalized,A.colorSpace),V=A.isVideoTexture!==!0,Ee=be.__version===void 0||Q===!0,ce=oe.dataReady,Ae=S(A,Te);de(i.TEXTURE_CUBE_MAP,A);let De;if(he){V&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,et,Te.width,Te.height);for(let fe=0;fe<6;fe++){De=we[fe].mipmaps;for(let Je=0;Je<De.length;Je++){let Xe=De[Je];A.format!==Kn?He!==null?V?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Je,0,0,Xe.width,Xe.height,He,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Je,et,Xe.width,Xe.height,0,Xe.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Je,0,0,Xe.width,Xe.height,He,nt,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Je,et,Xe.width,Xe.height,0,He,nt,Xe.data)}}}else{if(De=A.mipmaps,V&&Ee){De.length>0&&Ae++;let fe=ot(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,et,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(Ue){V?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,we[fe].width,we[fe].height,He,nt,we[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,et,we[fe].width,we[fe].height,0,He,nt,we[fe].data);for(let Je=0;Je<De.length;Je++){let Ft=De[Je].image[fe].image;V?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Je+1,0,0,Ft.width,Ft.height,He,nt,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Je+1,et,Ft.width,Ft.height,0,He,nt,Ft.data)}}else{V?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,He,nt,we[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,et,He,nt,we[fe]);for(let Je=0;Je<De.length;Je++){let Xe=De[Je];V?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Je+1,0,0,He,nt,Xe.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Je+1,et,He,nt,Xe.image[fe])}}}p(A)&&b(i.TEXTURE_CUBE_MAP),be.__version=oe.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function re(O,A,Y,Q,oe,be){let ne=r.convert(Y.format,Y.colorSpace),K=r.convert(Y.type),te=_(Y.internalFormat,ne,K,Y.normalized,Y.colorSpace),he=n.get(A),Ue=n.get(Y);if(Ue.__renderTarget=A,!he.__hasExternalTextures){let we=Math.max(1,A.width>>be),Te=Math.max(1,A.height>>be);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,be,te,we,Te,A.depth,0,ne,K,null):t.texImage2D(oe,be,te,we,Te,0,ne,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,O),tt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,oe,Ue.__webglTexture,0,Qe(A)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,oe,Ue.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(O,A,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,O),A.depthBuffer){let Q=A.depthTexture,oe=Q&&Q.isDepthTexture?Q.type:null,be=w(A.stencilBuffer,oe),ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;tt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(A),be,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(A),be,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,be,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,O)}else{let Q=A.textures;for(let oe=0;oe<Q.length;oe++){let be=Q[oe],ne=r.convert(be.format,be.colorSpace),K=r.convert(be.type),te=_(be.internalFormat,ne,K,be.normalized,be.colorSpace);tt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(A),te,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(A),te,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,te,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(O,A,Y){let Q=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(A.depthTexture);if(oe.__renderTarget=A,(!oe.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Q){if(oe.__webglInit===void 0&&(oe.__webglInit=!0,A.depthTexture.addEventListener("dispose",T)),oe.__webglTexture===void 0){oe.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),de(i.TEXTURE_CUBE_MAP,A.depthTexture);let he=r.convert(A.depthTexture.format),Ue=r.convert(A.depthTexture.type),we;A.depthTexture.format===Pi?we=i.DEPTH_COMPONENT24:A.depthTexture.format===Us&&(we=i.DEPTH24_STENCIL8);for(let Te=0;Te<6;Te++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,A.width,A.height,0,he,Ue,null)}}else H(A.depthTexture,0);let be=oe.__webglTexture,ne=Qe(A),K=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,te=A.depthTexture.format===Us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Pi)tt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,K,be,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,te,K,be,0);else if(A.depthTexture.format===Us)tt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,K,be,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,te,K,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function G(O){let A=n.get(O),Y=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){let Q=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Q){let oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Q.removeEventListener("dispose",oe)};Q.addEventListener("dispose",oe),A.__depthDisposeCallback=oe}A.__boundDepthTexture=Q}if(O.depthTexture&&!A.__autoAllocateDepthBuffer)if(Y)for(let Q=0;Q<6;Q++)ze(A.__webglFramebuffer[Q],O,Q);else{let Q=O.texture.mipmaps;Q&&Q.length>0?ze(A.__webglFramebuffer[0],O,0):ze(A.__webglFramebuffer,O,0)}else if(Y){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]===void 0)A.__webglDepthbuffer[Q]=i.createRenderbuffer(),ve(A.__webglDepthbuffer[Q],O,!1);else{let oe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,be)}}else{let Q=O.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ve(A.__webglDepthbuffer,O,!1);else{let oe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,be)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(O,A,Y){let Q=n.get(O);A!==void 0&&re(Q.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&G(O)}function pe(O){let A=O.texture,Y=n.get(O),Q=n.get(A);O.addEventListener("dispose",x);let oe=O.textures,be=O.isWebGLCubeRenderTarget===!0,ne=oe.length>1;if(ne||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=A.version,o.memory.textures++),be){Y.__webglFramebuffer=[];for(let K=0;K<6;K++)if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[K]=[];for(let te=0;te<A.mipmaps.length;te++)Y.__webglFramebuffer[K][te]=i.createFramebuffer()}else Y.__webglFramebuffer[K]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let K=0;K<A.mipmaps.length;K++)Y.__webglFramebuffer[K]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ne)for(let K=0,te=oe.length;K<te;K++){let he=n.get(oe[K]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&tt(O)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let K=0;K<oe.length;K++){let te=oe[K];Y.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[K]);let he=r.convert(te.format,te.colorSpace),Ue=r.convert(te.type),we=_(te.internalFormat,he,Ue,te.normalized,te.colorSpace,O.isXRRenderTarget===!0),Te=Qe(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,we,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,Y.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(Y.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),de(i.TEXTURE_CUBE_MAP,A);for(let K=0;K<6;K++)if(A.mipmaps&&A.mipmaps.length>0)for(let te=0;te<A.mipmaps.length;te++)re(Y.__webglFramebuffer[K][te],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,te);else re(Y.__webglFramebuffer[K],O,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);p(A)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){for(let K=0,te=oe.length;K<te;K++){let he=oe[K],Ue=n.get(he),we=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(we=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,Ue.__webglTexture),de(we,he),re(Y.__webglFramebuffer,O,he,i.COLOR_ATTACHMENT0+K,we,0),p(he)&&b(we)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(K=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,Q.__webglTexture),de(K,A),A.mipmaps&&A.mipmaps.length>0)for(let te=0;te<A.mipmaps.length;te++)re(Y.__webglFramebuffer[te],O,A,i.COLOR_ATTACHMENT0,K,te);else re(Y.__webglFramebuffer,O,A,i.COLOR_ATTACHMENT0,K,0);p(A)&&b(K),t.unbindTexture()}O.depthBuffer&&G(O)}function me(O){let A=O.textures;for(let Y=0,Q=A.length;Y<Q;Y++){let oe=A[Y];if(p(oe)){let be=v(O),ne=n.get(oe).__webglTexture;t.bindTexture(be,ne),b(be),t.unbindTexture()}}}let _e=[],Ze=[];function Ye(O){if(O.samples>0){if(tt(O)===!1){let A=O.textures,Y=O.width,Q=O.height,oe=i.COLOR_BUFFER_BIT,be=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(O),K=A.length>1;if(K)for(let he=0;he<A.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer);let te=O.texture.mipmaps;te&&te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let he=0;he<A.length;he++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[he]);let Ue=n.get(A[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,Y,Q,0,0,Y,Q,oe,i.NEAREST),c===!0&&(_e.length=0,Ze.length=0,_e.push(i.COLOR_ATTACHMENT0+he),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&(_e.push(be),Ze.push(be),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ze)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let he=0;he<A.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,ne.__webglColorRenderbuffer[he]);let Ue=n.get(A[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&c){let A=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Qe(O){return Math.min(s.maxSamples,O.samples)}function tt(O){let A=n.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function z(O){let A=o.render.frame;u.get(O)!==A&&(u.set(O,A),O.update())}function gt(O,A){let Y=O.colorSpace,Q=O.format,oe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Y!==sn&&Y!==Si&&(at.getTransfer(Y)===bt?(Q!==Kn||oe!==zn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",Y)),A}function ot(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.getTextureUnits=R,this.setTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=B,this.setTexture3D=k,this.setTextureCube=W,this.rebindTextures=le,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=re,this.useMultisampledRTT=tt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Pb(i,e){function t(n,s=Si){let r,o=at.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===ed)return i.SHORT;if(n===vo)return i.UNSIGNED_SHORT;if(n===Sl)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===id)return i.ALPHA;if(n===sd)return i.RGB;if(n===Kn)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===bo)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===oi)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===Rl)return i.RGBA_INTEGER;if(n===Ra||n===Ca||n===Pa||n===Ia)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Pl||n===Il||n===Ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===La||n===Bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Nl)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return r.COMPRESSED_R11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===La)return r.COMPRESSED_RG11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zl||n===Hl||n===kl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Kl||n===Zl||n===jl||n===Jl||n===$l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===eu||n===tu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nu||n===iu||n===Da||n===su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Nb(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ud(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,v,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),v=b.envMap,_=b.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(Db.makeRotationFromEuler(_)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ub(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,w){let S=w.program;n.uniformBlockBinding(_,S)}function l(_,w){let S=s[_.id];S===void 0&&(m(_),S=u(_),s[_.id]=S,_.addEventListener("dispose",b));let T=w.program;n.updateUBOMapping(_,T);let x=e.render.frame;r[_.id]!==x&&(d(_),r[_.id]=x)}function u(_){let w=h();_.__bindingPointIndex=w;let S=i.createBuffer(),T=_.__size,x=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,T,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let w=s[_.id],S=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let x=0,M=S.length;x<M;x++){let E=S[x];if(Array.isArray(E))for(let C=0,D=E.length;C<D;C++)f(E[C],x,C,T);else f(E,x,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,w,S,T){if(y(_,w,S,T)===!0){let x=_.__offset,M=_.value;if(Array.isArray(M)){let E=0;for(let C=0;C<M.length;C++){let D=M[C],P=p(D);g(D,_.__data,E),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(E+=P.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(M,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,_.__data)}}function g(_,w,S){typeof _=="number"||typeof _=="boolean"?w[0]=_:_.isMatrix3?(w[0]=_.elements[0],w[1]=_.elements[1],w[2]=_.elements[2],w[3]=0,w[4]=_.elements[3],w[5]=_.elements[4],w[6]=_.elements[5],w[7]=0,w[8]=_.elements[6],w[9]=_.elements[7],w[10]=_.elements[8],w[11]=0):ArrayBuffer.isView(_)?w.set(new _.constructor(_.buffer,_.byteOffset,w.length)):_.toArray(w,S)}function y(_,w,S,T){let x=_.value,M=w+"_"+S;if(T[M]===void 0)return typeof x=="number"||typeof x=="boolean"?T[M]=x:ArrayBuffer.isView(x)?T[M]=x.slice():T[M]=x.clone(),!0;{let E=T[M];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return T[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function m(_){let w=_.uniforms,S=0,T=16;for(let M=0,E=w.length;M<E;M++){let C=Array.isArray(w[M])?w[M]:[w[M]];for(let D=0,P=C.length;D<P;D++){let R=C[D],N=Array.isArray(R.value)?R.value:[R.value];for(let U=0,F=N.length;U<F;U++){let H=N[U],B=p(H),k=S%T,W=k%B.boundary,q=k+W;S+=W,q!==0&&T-q<B.storage&&(S+=T-q),R.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=S,S+=B.storage}}}let x=S%T;return x>0&&(S+=T-x),_.__size=S,_.__cache={},this}function p(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",_),w}function b(_){let w=_.target;w.removeEventListener("dispose",b);let S=o.indexOf(w.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function v(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:v}}function Ob(){return Vi===null&&(Vi=new si(Fb,16,16,oi,nn),Vi.name="DFG_LUT",Vi.minFilter=_t,Vi.magFilter=_t,Vi.wrapS=Fn,Vi.wrapT=Fn,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var j_,J_,$_,Q_,ey,ty,ny,iy,sy,ry,oy,ay,cy,ly,uy,hy,dy,fy,py,my,gy,xy,_y,yy,vy,My,by,Sy,wy,Ey,Ty,Ay,Ry,Cy,Py,Iy,Ly,Dy,Ny,Uy,Fy,Oy,By,zy,Hy,ky,Vy,Gy,Wy,Xy,qy,Yy,Ky,Zy,jy,Jy,$y,Qy,ev,tv,nv,iv,sv,rv,ov,av,cv,lv,uv,hv,dv,fv,pv,mv,gv,xv,_v,yv,vv,Mv,bv,Sv,wv,Ev,Tv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,zv,Hv,kv,Vv,Gv,Wv,Xv,qv,Yv,Kv,Zv,jv,Jv,$v,Qv,e1,t1,n1,i1,s1,r1,o1,a1,c1,l1,u1,h1,d1,f1,p1,m1,g1,x1,_1,y1,v1,M1,b1,S1,w1,E1,T1,A1,R1,C1,ht,Ce,Gi,uu,P1,pg,Eo,F1,O1,B1,Fa,qm,md,gd,xd,_d,z1,_r,du,fu,j1,mg,Md,gg,xg,_g,jm,Jm,$m,Qm,eg,bd,Sd,wd,yd,To,zM,HM,ig,WM,hu,jM,JM,QM,tb,ib,rb,ab,hb,Td,Ad,yb,Sb,wb,Eb,Tb,dg,Oa,vd,Ib,Lb,Rd,Cd,Db,yg,Fb,Vi,pu,kt=ju(()=>{"use strict";pd();pd();j_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J_=`#ifdef USE_ALPHAHASH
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
#endif`,$_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ey=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ty=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ny=`#ifdef USE_AOMAP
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
#endif`,iy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sy=`#ifdef USE_BATCHING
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
#endif`,ry=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ay=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ly=`#ifdef USE_IRIDESCENCE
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
#endif`,uy=`#ifdef USE_BUMPMAP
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
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,my=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yy=`#define PI 3.141592653589793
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
} // validated`,vy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,My=`vec3 transformedNormal = objectNormal;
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
#endif`,by=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ey=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ty="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ay=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Cy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Dy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ny=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Oy=`#ifdef USE_GRADIENTMAP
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
}`,By=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ky=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vy=`#ifdef USE_ENVMAP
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
#endif`,Gy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yy=`PhysicalMaterial material;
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
#endif`,Ky=`uniform sampler2D dfgLUT;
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
}`,Zy=`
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
#endif`,jy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$y=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ov=`#if defined( USE_POINTS_UV )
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
#endif`,av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dv=`#ifdef USE_MORPHTARGETS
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
#endif`,fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yv=`#ifdef USE_NORMALMAP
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
#endif`,vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ev=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uv=`float getShadowMask() {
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
}`,Fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,Bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zv=`#ifdef USE_SKINNING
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
#endif`,Hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wv=`#ifdef USE_TRANSMISSION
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
#endif`,Xv=`#ifdef USE_TRANSMISSION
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jv=`uniform sampler2D t2D;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`#include <common>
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
}`,i1=`#if DEPTH_PACKING == 3200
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
}`,s1=`#define DISTANCE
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
}`,r1=`#define DISTANCE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`uniform float scale;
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
}`,l1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,h1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,f1=`#define LAMBERT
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
}`,p1=`#define MATCAP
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
}`,m1=`#define MATCAP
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
}`,g1=`#define NORMAL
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
}`,x1=`#define NORMAL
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
}`,_1=`#define PHONG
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
}`,y1=`#define PHONG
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
}`,v1=`#define STANDARD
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
}`,M1=`#define STANDARD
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
}`,b1=`#define TOON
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
}`,S1=`#define TOON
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
}`,w1=`uniform float size;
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
}`,E1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,A1=`uniform vec3 color;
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
}`,R1=`uniform float rotation;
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
}`,C1=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:j_,alphahash_pars_fragment:J_,alphamap_fragment:$_,alphamap_pars_fragment:Q_,alphatest_fragment:ey,alphatest_pars_fragment:ty,aomap_fragment:ny,aomap_pars_fragment:iy,batching_pars_vertex:sy,batching_vertex:ry,begin_vertex:oy,beginnormal_vertex:ay,bsdfs:cy,iridescence_fragment:ly,bumpmap_pars_fragment:uy,clipping_planes_fragment:hy,clipping_planes_pars_fragment:dy,clipping_planes_pars_vertex:fy,clipping_planes_vertex:py,color_fragment:my,color_pars_fragment:gy,color_pars_vertex:xy,color_vertex:_y,common:yy,cube_uv_reflection_fragment:vy,defaultnormal_vertex:My,displacementmap_pars_vertex:by,displacementmap_vertex:Sy,emissivemap_fragment:wy,emissivemap_pars_fragment:Ey,colorspace_fragment:Ty,colorspace_pars_fragment:Ay,envmap_fragment:Ry,envmap_common_pars_fragment:Cy,envmap_pars_fragment:Py,envmap_pars_vertex:Iy,envmap_physical_pars_fragment:Vy,envmap_vertex:Ly,fog_vertex:Dy,fog_pars_vertex:Ny,fog_fragment:Uy,fog_pars_fragment:Fy,gradientmap_pars_fragment:Oy,lightmap_pars_fragment:By,lights_lambert_fragment:zy,lights_lambert_pars_fragment:Hy,lights_pars_begin:ky,lights_toon_fragment:Gy,lights_toon_pars_fragment:Wy,lights_phong_fragment:Xy,lights_phong_pars_fragment:qy,lights_physical_fragment:Yy,lights_physical_pars_fragment:Ky,lights_fragment_begin:Zy,lights_fragment_maps:jy,lights_fragment_end:Jy,lightprobes_pars_fragment:$y,logdepthbuf_fragment:Qy,logdepthbuf_pars_fragment:ev,logdepthbuf_pars_vertex:tv,logdepthbuf_vertex:nv,map_fragment:iv,map_pars_fragment:sv,map_particle_fragment:rv,map_particle_pars_fragment:ov,metalnessmap_fragment:av,metalnessmap_pars_fragment:cv,morphinstance_vertex:lv,morphcolor_vertex:uv,morphnormal_vertex:hv,morphtarget_pars_vertex:dv,morphtarget_vertex:fv,normal_fragment_begin:pv,normal_fragment_maps:mv,normal_pars_fragment:gv,normal_pars_vertex:xv,normal_vertex:_v,normalmap_pars_fragment:yv,clearcoat_normal_fragment_begin:vv,clearcoat_normal_fragment_maps:Mv,clearcoat_pars_fragment:bv,iridescence_pars_fragment:Sv,opaque_fragment:wv,packing:Ev,premultiplied_alpha_fragment:Tv,project_vertex:Av,dithering_fragment:Rv,dithering_pars_fragment:Cv,roughnessmap_fragment:Pv,roughnessmap_pars_fragment:Iv,shadowmap_pars_fragment:Lv,shadowmap_pars_vertex:Dv,shadowmap_vertex:Nv,shadowmask_pars_fragment:Uv,skinbase_vertex:Fv,skinning_pars_vertex:Ov,skinning_vertex:Bv,skinnormal_vertex:zv,specularmap_fragment:Hv,specularmap_pars_fragment:kv,tonemapping_fragment:Vv,tonemapping_pars_fragment:Gv,transmission_fragment:Wv,transmission_pars_fragment:Xv,uv_pars_fragment:qv,uv_pars_vertex:Yv,uv_vertex:Kv,worldpos_vertex:Zv,background_vert:jv,background_frag:Jv,backgroundCube_vert:$v,backgroundCube_frag:Qv,cube_vert:e1,cube_frag:t1,depth_vert:n1,depth_frag:i1,distance_vert:s1,distance_frag:r1,equirect_vert:o1,equirect_frag:a1,linedashed_vert:c1,linedashed_frag:l1,meshbasic_vert:u1,meshbasic_frag:h1,meshlambert_vert:d1,meshlambert_frag:f1,meshmatcap_vert:p1,meshmatcap_frag:m1,meshnormal_vert:g1,meshnormal_frag:x1,meshphong_vert:_1,meshphong_frag:y1,meshphysical_vert:v1,meshphysical_frag:M1,meshtoon_vert:b1,meshtoon_frag:S1,points_vert:w1,points_frag:E1,shadow_vert:T1,shadow_frag:A1,sprite_vert:R1,sprite_frag:C1},Ce={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Gi={basic:{uniforms:Sn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Sn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Sn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Sn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Sn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new ye(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Sn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Sn([Ce.points,Ce.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Sn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Sn([Ce.common,Ce.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Sn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Sn([Ce.sprite,Ce.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Sn([Ce.common,Ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Sn([Ce.lights,Ce.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Gi.physical={uniforms:Sn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};uu={r:0,b:0,g:0},P1=new Fe,pg=new rt;pg.set(-1,0,0,0,1,0,0,0,1);Eo=4,F1=6,O1=20,B1=256,Fa=new Ds,qm=new ye,md=null,gd=0,xd=0,_d=!1,z1=new I,_r=new I,du=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=z1}=r;md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),_d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(md,gd,xd),this._renderer.xr.enabled=_d,e.scissorTest=!1,wo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),xd=this._renderer.getActiveMipmapLevel(),_d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:nn,format:Kn,colorSpace:sn,depthBuffer:!1},s=Ym(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ym(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=H1(r)),this._blurMaterial=V1(r,e,t),this._ggxMaterial=k1(r,e,t)}return s}_compileMaterial(e){let t=new Pe(new $e,e);this._renderer.compile(t,Fa)}_sceneToCubeUV(e,t,n,s,r){let c=new Nt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(qm),h.toneMapping=bi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pe(new On,new an({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let y=this._backgroundBox,m=y.material,p=!1,b=e.background;b?b.isColor&&(m.color.copy(b),e.background=null,p=!0):(m.color.copy(qm),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let w=this._cubeSize;wo(s,_*w,v>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(y,c),h.render(e,c)}h.toneMapping=f,h.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ns||e.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Km());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;wo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Fa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),d=l*1.25,f=h*d,{_lodMax:g}=this,y=this._sizeLods[n],m=3*y*(n>g-Eo?n-g+Eo:0),p=4*(this._cubeSize-y);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,wo(r,m,p,3*y,2*y),s.setRenderTarget(r),s.render(a,Fa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,wo(e,m,p,3*y,2*y),s.setRenderTarget(e),s.render(a,Fa)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,o),this._blurPass(r,e,n,n,o)}_blurPass(e,t,n,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let u=this._sizeLods[s],h=3*u*(s>this._lodMax-Eo?s-this._lodMax+Eo:0),d=4*(this._cubeSize-u);wo(t,h,d,3*u,2*u),o.setRenderTarget(t),o.render(c,Fa)}};fu=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ki});r.uniforms.tEquirect.value=t;let o=new Pe(s,r),a=t.minFilter;return t.minFilter===ri&&(t.minFilter=_t),new ml(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};j1={[qh]:"LINEAR_TONE_MAPPING",[Yh]:"REINHARD_TONE_MAPPING",[Kh]:"CINEON_TONE_MAPPING",[Ta]:"ACES_FILMIC_TONE_MAPPING",[jh]:"AGX_TONE_MAPPING",[Jh]:"NEUTRAL_TONE_MAPPING",[Zh]:"CUSTOM_TONE_MAPPING"};mg=new rn,Md=new Ni(1,1),gg=new jo,xg=new jc,_g=new ia,jm=[],Jm=[],$m=new Float32Array(16),Qm=new Float32Array(9),eg=new Float32Array(4);bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xM(t.type)}},Sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OM(t.type)}},wd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},yd=/(\w+)(\])?(\[|\.)?/g;To=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);BM(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};zM=37297,HM=0;ig=new rt;WM={[qh]:"Linear",[Yh]:"Reinhard",[Kh]:"Cineon",[Ta]:"ACESFilmic",[jh]:"AgX",[Jh]:"Neutral",[Zh]:"Custom"};hu=new I;jM=/^[ \t]*#include +<([\w\d./]+)>/gm;JM=new Map;QM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;tb={[dr]:"SHADOWMAP_TYPE_PCF",[xo]:"SHADOWMAP_TYPE_VSM"};ib={[Ns]:"ENVMAP_TYPE_CUBE",[pr]:"ENVMAP_TYPE_CUBE",[Aa]:"ENVMAP_TYPE_CUBE_UV"};rb={[pr]:"ENVMAP_MODE_REFRACTION"};ab={[vl]:"ENVMAP_BLENDING_MULTIPLY",[xm]:"ENVMAP_BLENDING_MIX",[_m]:"ENVMAP_BLENDING_ADD"};hb=0,Td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ad(e),t.set(e,n)),n}},Ad=class{constructor(e){this.id=hb++,this.code=e,this.usedTimes=0}};yb=0;Sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wb=`uniform sampler2D shadow_pass;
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
}`,Eb=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Tb=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],dg=new Fe,Oa=new I,vd=new I;Ib=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lb=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:Ib,fragmentShader:Lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cd=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Rd,p={},b=t.getContextAttributes(),v=null,_=null,w=[],S=[],T=new ue,x=null,M=null,E=new Nt;E.viewport=new At;let C=new Nt;C.viewport=new At;let D=[E,C],P=new gl,R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ie=w[ee];return ie===void 0&&(ie=new ao,w[ee]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(ee){let ie=w[ee];return ie===void 0&&(ie=new ao,w[ee]=ie),ie.getGripSpace()},this.getHand=function(ee){let ie=w[ee];return ie===void 0&&(ie=new ao,w[ee]=ie),ie.getHandSpace()};function U(ee){let ie=S.indexOf(ee.inputSource);if(ie===-1)return;let xe=w[ie];xe!==void 0&&(xe.update(ee.inputSource,ee.frame,l||o),xe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let ee=0;ee<w.length;ee++){let ie=S[ee];ie!==null&&(S[ee]=null,w[ee].disconnect(ie))}R=null,N=null,m.reset();for(let ee in p)delete p[ee];if(e.setRenderTarget(v),f=null,d=null,h=null,s=null,_=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(T.width,T.height,!1),M!==null){let ee=M.camera;ee.fov=M.fov,ee.zoom=M.zoom,ee.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(T),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ae=null,re=null;b.depth&&(re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=b.stencil?Us:Pi,ae=b.stencil?Mo:Yn);let ve={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new on(d.textureWidth,d.textureHeight,{format:Kn,type:zn,depthTexture:new Ni(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new on(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(ee){for(let ie=0;ie<ee.removed.length;ie++){let xe=ee.removed[ie],ae=S.indexOf(xe);ae>=0&&(S[ae]=null,w[ae].disconnect(xe))}for(let ie=0;ie<ee.added.length;ie++){let xe=ee.added[ie],ae=S.indexOf(xe);if(ae===-1){for(let ve=0;ve<w.length;ve++)if(ve>=S.length){S.push(xe),ae=ve;break}else if(S[ve]===null){S[ve]=xe,ae=ve;break}if(ae===-1)break}let re=w[ae];re&&re.connect(xe)}}let B=new I,k=new I;function W(ee,ie,xe){B.setFromMatrixPosition(ie.matrixWorld),k.setFromMatrixPosition(xe.matrixWorld);let ae=B.distanceTo(k),re=ie.projectionMatrix.elements,ve=xe.projectionMatrix.elements,ze=re[14]/(re[10]-1),G=re[14]/(re[10]+1),le=(re[9]+1)/re[5],pe=(re[9]-1)/re[5],me=(re[8]-1)/re[0],_e=(ve[8]+1)/ve[0],Ze=ze*me,Ye=ze*_e,Qe=ae/(-me+_e),tt=Qe*-me;if(ie.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(tt),ee.translateZ(Qe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),re[10]===-1)ee.projectionMatrix.copy(ie.projectionMatrix),ee.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let z=ze+Qe,gt=G+Qe,ot=Ze-tt,O=Ye+(ae-tt),A=le*G/gt*z,Y=pe*G/gt*z;ee.projectionMatrix.makePerspective(ot,O,A,Y,z,gt),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function q(ee,ie){ie===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ie.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ie=ee.near,xe=ee.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),P.near=C.near=E.near=ie,P.far=C.far=E.far=xe,(R!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),R=P.near,N=P.far),P.layers.mask=ee.layers.mask|6,E.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let ae=ee.parent,re=P.cameras;q(P,ae);for(let ve=0;ve<re.length;ve++)q(re[ve],ae);re.length===2?W(P,E,C):P.projectionMatrix.copy(E.projectionMatrix),M===null&&ee.isPerspectiveCamera&&(M={camera:ee,fov:ee.fov,zoom:ee.zoom}),Z(ee,P,ae)};function Z(ee,ie,xe){xe===null?ee.matrix.copy(ie.matrixWorld):(ee.matrix.copy(xe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ie.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ie.projectionMatrix),ee.projectionMatrixInverse.copy(ie.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=tr*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ee){c=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(ee){return p[ee]};let ge=null;function de(ee,ie){if(u=ie.getViewerPose(l||o),g=ie,u!==null){let xe=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ae=!1;xe.length!==P.cameras.length&&(P.cameras.length=0,ae=!0);for(let G=0;G<xe.length;G++){let le=xe[G],pe=null;if(f!==null)pe=f.getViewport(le);else{let _e=h.getViewSubImage(d,le);pe=_e.viewport,G===0&&(e.setRenderTargetTextures(_,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(_))}let me=D[G];me===void 0&&(me=new Nt,me.layers.enable(G),me.viewport=new At,D[G]=me),me.matrix.fromArray(le.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(le.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(pe.x,pe.y,pe.width,pe.height),G===0&&(P.matrix.copy(me.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ae===!0&&P.cameras.push(me)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let G=h.getDepthInformation(xe[0]);G&&G.isValid&&G.texture&&m.init(G,s.renderState)}if(re&&re.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let G=0;G<xe.length;G++){let le=xe[G].camera;if(le){let pe=p[le];pe||(pe=new sa,p[le]=pe);let me=h.getCameraImage(le);pe.sourceTexture=me}}}}for(let xe=0;xe<w.length;xe++){let ae=S[xe],re=w[xe];ae!==null&&re!==void 0&&re.update(ae,ie,l||o)}ge&&ge(ee,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Re=new fg;Re.setAnimationLoop(de),this.setAnimationLoop=function(ee){ge=ee},this.dispose=function(){}}},Db=new Fe,yg=new rt;yg.set(-1,0,0,0,1,0,0,0,1);Fb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;pu=class{constructor(e={}){let{canvas:t=Dm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=zn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=f,m=new Set([Rl,Al,Tl]),p=new Set([zn,Yn,vo,Mo,wl,El]),b=new Uint32Array(4),v=new Int32Array(4),_=new I,w=null,S=null,T=[],x=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,D=null,P=null,R=null,N=null;this._outputColorSpace=It;let U=0,F=0,H=null,B=-1,k=null,W=new At,q=new At,Z=null,ge=new ye(0),de=0,Re=t.width,ee=t.height,ie=1,xe=null,ae=null,re=new At(0,0,Re,ee),ve=new At(0,0,Re,ee),ze=!1,G=new Ps,le=!1,pe=!1,me=new Fe,_e=new I,Ze=new At,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function tt(){return H===null?ie:1}let z=n;function gt(L,X){return t.getContext(L,X)}let ot,O,A,Y,Q,oe,be,ne,K,te,he,Ue,we,Te,He,nt,et,V,Ee,ce,Ae,De,fe;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ft,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",fi,!1),z===null){let X="webgl2";if(z=gt(X,L),z===null)throw gt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(L){throw t.removeEventListener("webglcontextlost",Ft,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",fi,!1),it("WebGLRenderer: "+L.message),L}function Je(){ot=new W1(z),ot.init(),Ae=new Pb(z,ot),O=new N1(z,ot,e,Ae),A=new Rb(z,ot),O.reversedDepthBuffer&&d&&A.buffers.depth.setReversed(!0),P=z.createFramebuffer(),R=z.createFramebuffer(),N=z.createFramebuffer(),Y=new Y1(z),Q=new pb,oe=new Cb(z,ot,A,Q,O,Ae,Y),be=new G1(E),ne=new Z_(z),De=new L1(z,ne),K=new X1(z,ne,Y,De),te=new Z1(z,K,ne,De,Y),V=new K1(z,O,oe),He=new U1(Q),he=new fb(E,be,ot,O,De,He),Ue=new Nb(E,Q),we=new gb,Te=new bb(ot),et=new I1(E,be,A,te,g,c),nt=new Ab(E,te,O),fe=new Ub(z,Y,O,A),Ee=new D1(z,ot,Y),ce=new q1(z,ot,Y),Y.programs=he.programs,E.capabilities=O,E.extensions=ot,E.properties=Q,E.renderLists=we,E.shadowMap=nt,E.state=A,E.info=Y}y!==zn&&(M=new J1(y,t.width,t.height,a,s,r));let Xe=new Cd(E,z);this.xr=Xe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let L=ot.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ot.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(L){L!==void 0&&(ie=L,this.setSize(Re,ee,!1))},this.getSize=function(L){return L.set(Re,ee)},this.setSize=function(L,X,se=!0){if(Xe.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=L,ee=X,t.width=Math.floor(L*ie),t.height=Math.floor(X*ie),se===!0&&(t.style.width=L+"px",t.style.height=X+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,L,X)},this.getDrawingBufferSize=function(L){return L.set(Re*ie,ee*ie).floor()},this.setDrawingBufferSize=function(L,X,se){Re=L,ee=X,ie=se,t.width=Math.floor(L*se),t.height=Math.floor(X*se),this.setViewport(0,0,L,X)},this.setEffects=function(L){if(y===zn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let X=0;X<L.length;X++)if(L[X].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(W)},this.getViewport=function(L){return L.copy(re)},this.setViewport=function(L,X,se,J){L.isVector4?re.set(L.x,L.y,L.z,L.w):re.set(L,X,se,J),A.viewport(W.copy(re).multiplyScalar(ie).round())},this.getScissor=function(L){return L.copy(ve)},this.setScissor=function(L,X,se,J){L.isVector4?ve.set(L.x,L.y,L.z,L.w):ve.set(L,X,se,J),A.scissor(q.copy(ve).multiplyScalar(ie).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(L){A.setScissorTest(ze=L)},this.setOpaqueSort=function(L){xe=L},this.setTransparentSort=function(L){ae=L},this.getClearColor=function(L){return L.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(L=!0,X=!0,se=!0){let J=0;if(L){let $=!1;if(H!==null){let Le=H.texture.format;$=m.has(Le)}if($){let Le=H.texture.type,Be=p.has(Le),Ie=et.getClearColor(),Ve=et.getClearAlpha(),Ke=Ie.r,lt=Ie.g,ft=Ie.b;Be?(b[0]=Ke,b[1]=lt,b[2]=ft,b[3]=Ve,z.clearBufferuiv(z.COLOR,0,b)):(v[0]=Ke,v[1]=lt,v[2]=ft,v[3]=Ve,z.clearBufferiv(z.COLOR,0,v))}else J|=z.COLOR_BUFFER_BIT}X&&(J|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),D=L},this.dispose=function(){t.removeEventListener("webglcontextlost",Ft,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",fi,!1),et.dispose(),we.dispose(),Te.dispose(),Q.dispose(),be.dispose(),te.dispose(),De.dispose(),fe.dispose(),he.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",Zf),Xe.removeEventListener("sessionend",jf),Ws.stop()};function Ft(L){L.preventDefault(),Zo("WebGLRenderer: Context Lost."),C=!0}function vt(){Zo("WebGLRenderer: Context Restored."),C=!1;let L=Y.autoReset,X=nt.enabled,se=nt.autoUpdate,J=nt.needsUpdate,$=nt.type;Je(),Y.autoReset=L,nt.enabled=X,nt.autoUpdate=se,nt.needsUpdate=J,nt.type=$}function fi(L){it("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ei(L){let X=L.target;X.removeEventListener("dispose",Ei),rx(X)}function rx(L){ox(L),Q.remove(L)}function ox(L){let X=Q.get(L).programs;X!==void 0&&(X.forEach(function(se){he.releaseProgram(se)}),L.isShaderMaterial&&he.releaseShaderCache(L))}this.renderBufferDirect=function(L,X,se,J,$,Le){X===null&&(X=Ye);let Be=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ie=lx(L,X,se,J,$);A.setMaterial(J,Be);let Ve=se.index,Ke=1;if(J.wireframe===!0){if(Ve=K.getWireframeAttribute(se),Ve===void 0)return;Ke=2}let lt=se.drawRange,ft=se.attributes.position,Ge=lt.start*Ke,Mt=(lt.start+lt.count)*Ke;Le!==null&&(Ge=Math.max(Ge,Le.start*Ke),Mt=Math.min(Mt,(Le.start+Le.count)*Ke)),Ve!==null?(Ge=Math.max(Ge,0),Mt=Math.min(Mt,Ve.count)):ft!=null&&(Ge=Math.max(Ge,0),Mt=Math.min(Mt,ft.count));let $t=Mt-Ge;if($t<0||$t===1/0)return;De.setup($,J,Ie,se,Ve);let zt,Dt=Ee;if(Ve!==null&&(zt=ne.get(Ve),Dt=ce,Dt.setIndex(zt)),$.isMesh)J.wireframe===!0?(A.setLineWidth(J.wireframeLinewidth*tt()),Dt.setMode(z.LINES)):Dt.setMode(z.TRIANGLES);else if($.isLine){let xn=J.linewidth;xn===void 0&&(xn=1),A.setLineWidth(xn*tt()),$.isLineSegments?Dt.setMode(z.LINES):$.isLineLoop?Dt.setMode(z.LINE_LOOP):Dt.setMode(z.LINE_STRIP)}else $.isPoints?Dt.setMode(z.POINTS):$.isSprite&&Dt.setMode(z.TRIANGLES);if($.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Dt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let xn=$._multiDrawStarts,Oe=$._multiDrawCounts,Tn=$._multiDrawCount,xt=Ve?ne.get(Ve).bytesPerElement:1,ei=Q.get(J).currentProgram.getUniforms();for(let Ti=0;Ti<Tn;Ti++)ei.setValue(z,"_gl_DrawID",Ti),Dt.render(xn[Ti]/xt,Oe[Ti])}else if($.isInstancedMesh)Dt.renderInstances(Ge,$t,$.count);else if(se.isInstancedBufferGeometry){let xn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Oe=Math.min(se.instanceCount,xn);Dt.renderInstances(Ge,$t,Oe)}else Dt.render(Ge,$t)};function Kf(L,X,se,J){D!==null&&L.isNodeMaterial&&D.setObject(J,L),le===!0&&He.setState(L,se,!1),L.transparent===!0&&L.side===yt&&L.forceSinglePass===!1?(L.side=tn,L.needsUpdate=!0,ic(L,X,J),L.side=Hi,L.needsUpdate=!0,ic(L,X,J),L.side=yt):ic(L,X,J)}this.compile=function(L,X,se=null){se===null&&(se=L),D!==null&&D.renderStart(L,X,se),S=Te.get(se),S.init(X),x.push(S),se.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),L!==se&&L.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),pe=this.localClippingEnabled,le=He.init(this.clippingPlanes,pe),le===!0&&He.setGlobalState(this.clippingPlanes,X),D!==null&&nt.render(S.state.shadowsArray,se,X);let J=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Le=$.material;if(Le)if(Array.isArray(Le))for(let Be=0;Be<Le.length;Be++){let Ie=Le[Be];Kf(Ie,se,X,$),J.add(Ie)}else Kf(Le,se,X,$),J.add(Le)}),S=x.pop(),D!==null&&D.renderEnd(),J},this.compileAsync=function(L,X,se=null){let J=this.compile(L,X,se);return new Promise($=>{function Le(){if(J.forEach(function(Be){let Ve=Q.get(Be).currentProgram;(Ve===void 0||Ve.isReady())&&J.delete(Be)}),J.size===0){$(L);return}setTimeout(Le,10)}ot.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Ku=null;function ax(L){Ku&&Ku(L)}function Zf(){Ws.stop()}function jf(){Ws.start()}let Ws=new fg;Ws.setAnimationLoop(ax),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(L){Ku=L,Xe.setAnimationLoop(L),L===null?Ws.stop():Ws.start()},Xe.addEventListener("sessionstart",Zf),Xe.addEventListener("sessionend",jf),this.render=function(L,X){if(X!==void 0&&X.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(L,X);let se=Xe.enabled===!0&&Xe.isPresenting===!0,J=M!==null&&(H===null||se)&&M.begin(E,H);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(X),X=Xe.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,X,H),S=Te.get(L,x.length),S.init(X),S.state.textureUnits=oe.getTextureUnits(),x.push(S),me.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G.setFromProjectionMatrix(me,_i,X.reversedDepth),pe=this.localClippingEnabled,le=He.init(this.clippingPlanes,pe),w=we.get(L,T.length),w.init(),T.push(w),Xe.enabled===!0&&Xe.isPresenting===!0){let Be=E.xr.getDepthSensingMesh();Be!==null&&Zu(Be,X,-1/0,E.sortObjects)}Zu(L,X,0,E.sortObjects),w.finish(),D!==null&&D.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(xe,ae),Qe=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,Qe&&et.addToRenderList(w,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),le===!0&&He.beginShadows();let $=S.state.shadowsArray;if(nt.render($,L,X),le===!0&&He.endShadows(),(J&&M.hasRenderPass())===!1){let Be=w.opaque,Ie=w.transmissive;if(S.setupLights(),X.isArrayCamera){let Ve=X.cameras;if(Ie.length>0)for(let Ke=0,lt=Ve.length;Ke<lt;Ke++){let ft=Ve[Ke];$f(Be,Ie,L,ft)}Qe&&et.render(L);for(let Ke=0,lt=Ve.length;Ke<lt;Ke++){let ft=Ve[Ke];Jf(w,L,ft,ft.viewport)}}else Ie.length>0&&$f(Be,Ie,L,X),Qe&&et.render(L),Jf(w,L,X)}H!==null&&F===0&&(oe.updateMultisampleRenderTarget(H),oe.updateRenderTargetMipmap(H)),J&&M.end(E),L.isScene===!0&&L.onAfterRender(E,L,X),De.resetDefaultState(),B=-1,k=null,x.pop(),x.length>0?(S=x[x.length-1],oe.setTextureUnits(S.state.textureUnits),le===!0&&He.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,T.pop(),T.length>0?w=T[T.length-1]:w=null,D!==null&&D.renderEnd()};function Zu(L,X,se,J){if(L.visible===!1)return;if(L.layers.test(X.layers)){if(L.isGroup)se=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(X);else if(L.isLightProbeGrid)S.pushLightProbeGrid(L);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(G)){J&&Ze.setFromMatrixPosition(L.matrixWorld).applyMatrix4(me);let Be=te.update(L),Ie=L.material;Ie.visible&&w.push(L,Be,Ie,se,Ze.z,null,X)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(G))){let Be=te.update(L),Ie=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ze.copy(L.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Ze.copy(Be.boundingSphere.center)),Ze.applyMatrix4(L.matrixWorld).applyMatrix4(me)),Array.isArray(Ie)){let Ve=Be.groups;for(let Ke=0,lt=Ve.length;Ke<lt;Ke++){let ft=Ve[Ke],Ge=Ie[ft.materialIndex];Ge&&Ge.visible&&w.push(L,Be,Ge,se,Ze.z,ft,X)}}else Ie.visible&&w.push(L,Be,Ie,se,Ze.z,null,X)}}let Le=L.children;for(let Be=0,Ie=Le.length;Be<Ie;Be++)Zu(Le[Be],X,se,J)}function Jf(L,X,se,J){let{opaque:$,transmissive:Le,transparent:Be}=L;S.setupLightsView(se),le===!0&&He.setGlobalState(E.clippingPlanes,se),J&&A.viewport(W.copy(J)),$.length>0&&nc($,X,se),Le.length>0&&nc(Le,X,se),Be.length>0&&nc(Be,X,se),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function $f(L,X,se,J){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){let Ge=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new on(1,1,{generateMipmaps:!0,type:Ge?nn:zn,minFilter:ri,samples:Math.max(4,O.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Le=S.state.transmissionRenderTarget[J.id],Be=J.viewport||W;Le.setSize(Be.z*E.transmissionResolutionScale,Be.w*E.transmissionResolutionScale);let Ie=E.getRenderTarget(),Ve=E.getActiveCubeFace(),Ke=E.getActiveMipmapLevel();E.setRenderTarget(Le),E.getClearColor(ge),de=E.getClearAlpha(),de<1&&E.setClearColor(16777215,.5),E.clear(),Qe&&et.render(se);let lt=E.toneMapping;E.toneMapping=bi;let ft=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),le===!0&&He.setGlobalState(E.clippingPlanes,J),nc(L,se,J),oe.updateMultisampleRenderTarget(Le),oe.updateRenderTargetMipmap(Le),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Mt=0,$t=X.length;Mt<$t;Mt++){let zt=X[Mt],{object:Dt,geometry:xn,material:Oe,group:Tn}=zt;if(Oe.side===yt&&Dt.layers.test(J.layers)){let xt=Oe.side;Oe.side=tn,Oe.needsUpdate=!0,Qf(Dt,se,J,xn,Oe,Tn),Oe.side=xt,Oe.needsUpdate=!0,Ge=!0}}Ge===!0&&(oe.updateMultisampleRenderTarget(Le),oe.updateRenderTargetMipmap(Le))}E.setRenderTarget(Ie,Ve,Ke),E.setClearColor(ge,de),ft!==void 0&&(J.viewport=ft),E.toneMapping=lt}function nc(L,X,se){let J=X.isScene===!0?X.overrideMaterial:null;for(let $=0,Le=L.length;$<Le;$++){let Be=L[$],{object:Ie,geometry:Ve,group:Ke}=Be,lt=Be.material;lt.allowOverride===!0&&J!==null&&(lt=J),Ie.layers.test(se.layers)&&Qf(Ie,X,se,Ve,lt,Ke)}}function Qf(L,X,se,J,$,Le){D!==null&&$.isNodeMaterial&&D.setObject(L,$),L.onBeforeRender(E,X,se,J,$,Le),L.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(E,X,se,J,L,Le),$.transparent===!0&&$.side===yt&&$.forceSinglePass===!1?($.side=tn,$.needsUpdate=!0,E.renderBufferDirect(se,X,J,$,L,Le),$.side=Hi,$.needsUpdate=!0,E.renderBufferDirect(se,X,J,$,L,Le),$.side=yt):E.renderBufferDirect(se,X,J,$,L,Le),L.onAfterRender(E,X,se,J,$,Le)}function ic(L,X,se){X.isScene!==!0&&(X=Ye);let J=Q.get(L),$=S.state.lights,Le=S.state.shadowsArray,Be=$.state.version,Ie=he.getParameters(L,$.state,Le,X,se,S.state.lightProbeGridArray),Ve=he.getProgramCacheKey(Ie),Ke=J.programs;J.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;let lt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;J.envMap=be.get(L.envMap||J.environment,lt),J.envMapRotation=J.environment!==null&&L.envMap===null?X.environmentRotation:L.envMapRotation,Ke===void 0&&(L.addEventListener("dispose",Ei),Ke=new Map,J.programs=Ke);let ft=Ke.get(Ve);if(ft!==void 0){if(J.currentProgram===ft&&J.lightsStateVersion===Be)return tp(L,Ie),ft}else Ie.uniforms=he.getUniforms(L),D!==null&&L.isNodeMaterial&&D.build(L,se,Ie),L.onBeforeCompile(Ie,E),ft=he.acquireProgram(Ie,Ve),Ke.set(Ve,ft),J.uniforms=Ie.uniforms;let Ge=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ge.clippingPlanes=He.uniform),tp(L,Ie),J.needsLights=hx(L),J.lightsStateVersion=Be,J.needsLights&&(Ge.ambientLightColor.value=$.state.ambient,Ge.lightProbe.value=$.state.probe,Ge.sunLights.value=$.state.sun,Ge.sunLightShadows.value=$.state.sunShadow,Ge.directionalLights.value=$.state.directional,Ge.directionalLightShadows.value=$.state.directionalShadow,Ge.spotLights.value=$.state.spot,Ge.spotLightShadows.value=$.state.spotShadow,Ge.rectAreaLights.value=$.state.rectArea,Ge.ltc_1.value=$.state.rectAreaLTC1,Ge.ltc_2.value=$.state.rectAreaLTC2,Ge.pointLights.value=$.state.point,Ge.pointLightShadows.value=$.state.pointShadow,Ge.hemisphereLights.value=$.state.hemi,Ge.sunShadowMatrix.value=$.state.sunShadowMatrix,Ge.sunShadowCascade.value=$.state.sunShadowCascade,Ge.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ge.spotLightMatrix.value=$.state.spotLightMatrix,Ge.spotLightMap.value=$.state.spotLightMap,Ge.pointShadowMatrix.value=$.state.pointShadowMatrix),J.lightProbeGrid=S.state.lightProbeGridArray.length>0,J.currentProgram=ft,J.uniformsList=null,ft}function ep(L){if(L.uniformsList===null){let X=L.currentProgram.getUniforms();L.uniformsList=To.seqWithValue(X.seq,L.uniforms)}return L.uniformsList}function tp(L,X){let se=Q.get(L);se.outputColorSpace=X.outputColorSpace,se.batching=X.batching,se.batchingColor=X.batchingColor,se.instancing=X.instancing,se.instancingColor=X.instancingColor,se.instancingMorph=X.instancingMorph,se.skinning=X.skinning,se.morphTargets=X.morphTargets,se.morphNormals=X.morphNormals,se.morphColors=X.morphColors,se.morphTargetsCount=X.morphTargetsCount,se.numClippingPlanes=X.numClippingPlanes,se.numIntersection=X.numClipIntersection,se.vertexAlphas=X.vertexAlphas,se.vertexTangents=X.vertexTangents,se.toneMapping=X.toneMapping}function cx(L,X){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;_.setFromMatrixPosition(X.matrixWorld);for(let se=0,J=L.length;se<J;se++){let $=L[se];if($.texture!==null&&$.boundingBox.containsPoint(_))return $}return null}function lx(L,X,se,J,$){X.isScene!==!0&&(X=Ye),oe.resetTextureUnits();let Le=X.fog,Be=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,Ie=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:at.workingColorSpace,Ve=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ke=be.get(J.envMap||Be,Ve),lt=J.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ft=!!se.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ge=!!se.morphAttributes.position,Mt=!!se.morphAttributes.normal,$t=!!se.morphAttributes.color,zt=bi;J.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(zt=E.toneMapping);let Dt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,xn=Dt!==void 0?Dt.length:0,Oe=Q.get(J),Tn=S.state.lights;if(le===!0&&(pe===!0||L!==k)){let Ot=L===k&&J.id===B;He.setState(J,L,Ot)}let xt=!1;J.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Tn.state.version||Oe.outputColorSpace!==Ie||$.isBatchedMesh&&Oe.batching===!1||!$.isBatchedMesh&&Oe.batching===!0||$.isBatchedMesh&&Oe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Oe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Oe.instancing===!1||!$.isInstancedMesh&&Oe.instancing===!0||$.isSkinnedMesh&&Oe.skinning===!1||!$.isSkinnedMesh&&Oe.skinning===!0||$.isInstancedMesh&&Oe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Oe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Oe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Oe.instancingMorph===!1&&$.morphTexture!==null||Oe.envMap!==Ke||J.fog===!0&&Oe.fog!==Le||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==He.numPlanes||Oe.numIntersection!==He.numIntersection)||Oe.vertexAlphas!==lt||Oe.vertexTangents!==ft||Oe.morphTargets!==Ge||Oe.morphNormals!==Mt||Oe.morphColors!==$t||Oe.toneMapping!==zt||Oe.morphTargetsCount!==xn||!!Oe.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(xt=!0):(xt=!0,Oe.__version=J.version);let ei=Oe.currentProgram;xt===!0&&(ei=ic(J,X,$),D&&J.isNodeMaterial&&D.onUpdateProgram(J,ei,Oe));let Ti=!1,ys=!1,Lr=!1,Ct=ei.getUniforms(),Xt=Oe.uniforms;if(A.useProgram(ei.program)&&(Ti=!0,ys=!0,Lr=!0),J.id!==B&&(B=J.id,ys=!0),Oe.needsLights){let Ot=cx(S.state.lightProbeGridArray,$);Oe.lightProbeGrid!==Ot&&(Oe.lightProbeGrid=Ot,ys=!0)}if(Ti||k!==L){A.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ct.setValue(z,"projectionMatrix",L.projectionMatrix),Ct.setValue(z,"viewMatrix",L.matrixWorldInverse);let Ms=Ct.map.cameraPosition;Ms!==void 0&&Ms.setValue(z,_e.setFromMatrixPosition(L.matrixWorld)),O.logarithmicDepthBuffer&&Ct.setValue(z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ct.setValue(z,"isOrthographic",L.isOrthographicCamera===!0),k!==L&&(k=L,ys=!0,Lr=!0)}if(Oe.needsLights&&(Tn.state.sunShadowMap.length>0&&Ct.setValue(z,"sunShadowMap",Tn.state.sunShadowMap,oe),Tn.state.directionalShadowMap.length>0&&Ct.setValue(z,"directionalShadowMap",Tn.state.directionalShadowMap,oe),Tn.state.spotShadowMap.length>0&&Ct.setValue(z,"spotShadowMap",Tn.state.spotShadowMap,oe),Tn.state.pointShadowMap.length>0&&Ct.setValue(z,"pointShadowMap",Tn.state.pointShadowMap,oe)),$.isSkinnedMesh){Ct.setOptional(z,$,"bindMatrix"),Ct.setOptional(z,$,"bindMatrixInverse");let Ot=$.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Ct.setValue(z,"boneTexture",Ot.boneTexture,oe))}$.isBatchedMesh&&(Ct.setOptional(z,$,"batchingTexture"),Ct.setValue(z,"batchingTexture",$._matricesTexture,oe),Ct.setOptional(z,$,"batchingIdTexture"),Ct.setValue(z,"batchingIdTexture",$._indirectTexture,oe),Ct.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&Ct.setValue(z,"batchingColorTexture",$._colorsTexture,oe));let vs=se.morphAttributes;if((vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0)&&V.update($,se,ei),(ys||Oe.receiveShadow!==$.receiveShadow)&&(Oe.receiveShadow=$.receiveShadow,Ct.setValue(z,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(Xt.envMapIntensity.value=X.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=Ob()),ys){if(Ct.setValue(z,"toneMappingExposure",E.toneMappingExposure),Oe.needsLights&&ux(Xt,Lr),Le&&J.fog===!0&&Ue.refreshFogUniforms(Xt,Le),Ue.refreshMaterialUniforms(Xt,J,ie,ee,S.state.transmissionRenderTarget[L.id]),Oe.needsLights&&Oe.lightProbeGrid){let Ot=Oe.lightProbeGrid;Xt.probesSH.value=Ot.texture,Xt.probesMin.value.copy(Ot.boundingBox.min),Xt.probesMax.value.copy(Ot.boundingBox.max),Xt.probesResolution.value.copy(Ot.resolution)}To.upload(z,ep(Oe),Xt,oe)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(To.upload(z,ep(Oe),Xt,oe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ct.setValue(z,"center",$.center),Ct.setValue(z,"modelViewMatrix",$.modelViewMatrix),Ct.setValue(z,"normalMatrix",$.normalMatrix),Ct.setValue(z,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Ot=J.uniformsGroups;for(let Ms=0,Dr=Ot.length;Ms<Dr;Ms++){let ip=Ot[Ms];fe.update(ip,ei),fe.bind(ip,ei)}}return ei}function ux(L,X){L.ambientLightColor.needsUpdate=X,L.lightProbe.needsUpdate=X,L.sunLights.needsUpdate=X,L.sunLightShadows.needsUpdate=X,L.directionalLights.needsUpdate=X,L.directionalLightShadows.needsUpdate=X,L.pointLights.needsUpdate=X,L.pointLightShadows.needsUpdate=X,L.spotLights.needsUpdate=X,L.spotLightShadows.needsUpdate=X,L.rectAreaLights.needsUpdate=X,L.hemisphereLights.needsUpdate=X}function hx(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(L,X,se){let J=Q.get(L);J.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Q.get(L.texture).__webglTexture=X,Q.get(L.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:se,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,X){let se=Q.get(L);se.__webglFramebuffer=X,se.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(L,X=0,se=0){H=L,U=X,F=se;let J=null,$=!1,Le=!1;if(L){let Ie=Q.get(L);if(Ie.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(z.FRAMEBUFFER,Ie.__webglFramebuffer),W.copy(L.viewport),q.copy(L.scissor),Z=L.scissorTest,A.viewport(W),A.scissor(q),A.setScissorTest(Z),B=-1;return}else if(Ie.__webglFramebuffer===void 0)oe.setupRenderTarget(L);else if(Ie.__hasExternalTextures)oe.rebindTextures(L,Q.get(L.texture).__webglTexture,Q.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let lt=L.depthTexture;if(Ie.__boundDepthTexture!==lt){if(lt!==null&&Q.has(lt)&&(L.width!==lt.image.width||L.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(L)}}let Ve=L.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Le=!0);let Ke=Q.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ke[X])?J=Ke[X][se]:J=Ke[X],$=!0):L.samples>0&&oe.useMultisampledRTT(L)===!1?J=Q.get(L).__webglMultisampledFramebuffer:Array.isArray(Ke)?J=Ke[se]:J=Ke,W.copy(L.viewport),q.copy(L.scissor),Z=L.scissorTest}else W.copy(re).multiplyScalar(ie).floor(),q.copy(ve).multiplyScalar(ie).floor(),Z=ze;if(se!==0&&(J=P),A.bindFramebuffer(z.FRAMEBUFFER,J)&&A.drawBuffers(L,J),A.viewport(W),A.scissor(q),A.setScissorTest(Z),$){let Ie=Q.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ie.__webglTexture,se)}else if(Le){let Ie=X;for(let Ve=0;Ve<L.textures.length;Ve++){let Ke=Q.get(L.textures[Ve]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ve,Ke.__webglTexture,se,Ie)}}else if(L!==null&&se!==0){let Ie=Q.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ie.__webglTexture,se)}B=-1};function np(L){let X=Q.get(L);return(X.__readFormat!==L.format||X.__readType!==L.type)&&(X.__readFormat=L.format,X.__readType=L.type,X.__formatReadable=O.textureFormatReadable(L.format),X.__typeReadable=O.textureTypeReadable(L.type)),X}this.readRenderTargetPixels=function(L,X,se,J,$,Le,Be,Ie=0){if(!(L&&L.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Be!==void 0&&(Ve=Ve[Be]),Ve){A.bindFramebuffer(z.FRAMEBUFFER,Ve);try{let Ke=L.textures[Ie],lt=Ke.format,ft=Ke.type;L.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ie);let Ge=np(Ke);if(Ge.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=L.width-J&&se>=0&&se<=L.height-$&&z.readPixels(X,se,J,$,Ae.convert(lt),Ae.convert(ft),Le)}finally{let Ke=H!==null?Q.get(H).__webglFramebuffer:null;A.bindFramebuffer(z.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(L,X,se,J,$,Le,Be,Ie=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Be!==void 0&&(Ve=Ve[Be]),Ve)if(X>=0&&X<=L.width-J&&se>=0&&se<=L.height-$){A.bindFramebuffer(z.FRAMEBUFFER,Ve);let Ke=L.textures[Ie],lt=Ke.format,ft=Ke.type;L.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ie);let Ge=np(Ke);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Mt),z.bufferData(z.PIXEL_PACK_BUFFER,Le.byteLength,z.STREAM_READ),z.readPixels(X,se,J,$,Ae.convert(lt),Ae.convert(ft),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let $t=H!==null?Q.get(H).__webglFramebuffer:null;A.bindFramebuffer(z.FRAMEBUFFER,$t);let zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Um(z,zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Mt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Le),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Mt),z.deleteSync(zt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,X=null,se=0){let J=Math.pow(2,-se),$=Math.floor(L.image.width*J),Le=Math.floor(L.image.height*J),Be=X!==null?X.x:0,Ie=X!==null?X.y:0;oe.setTexture2D(L,0),z.copyTexSubImage2D(z.TEXTURE_2D,se,0,0,Be,Ie,$,Le),A.unbindTexture()},this.copyTextureToTexture=function(L,X,se=null,J=null,$=0,Le=0){let Be,Ie,Ve,Ke,lt,ft,Ge,Mt,$t,zt=L.isCompressedTexture?L.mipmaps[Le]:L.image;if(se!==null)Be=se.max.x-se.min.x,Ie=se.max.y-se.min.y,Ve=se.isBox3?se.max.z-se.min.z:1,Ke=se.min.x,lt=se.min.y,ft=se.isBox3?se.min.z:0;else{let Xt=Math.pow(2,-$);Be=Math.floor(zt.width*Xt),Ie=Math.floor(zt.height*Xt),L.isDataArrayTexture?Ve=zt.depth:L.isData3DTexture?Ve=Math.floor(zt.depth*Xt):Ve=1,Ke=0,lt=0,ft=0}J!==null?(Ge=J.x,Mt=J.y,$t=J.z):(Ge=0,Mt=0,$t=0);let Dt=Ae.convert(X.format),xn=Ae.convert(X.type),Oe;X.isData3DTexture?(oe.setTexture3D(X,0),Oe=z.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(oe.setTexture2DArray(X,0),Oe=z.TEXTURE_2D_ARRAY):(oe.setTexture2D(X,0),Oe=z.TEXTURE_2D),A.activeTexture(z.TEXTURE0),A.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),A.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),A.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment);let Tn=A.getParameter(z.UNPACK_ROW_LENGTH),xt=A.getParameter(z.UNPACK_IMAGE_HEIGHT),ei=A.getParameter(z.UNPACK_SKIP_PIXELS),Ti=A.getParameter(z.UNPACK_SKIP_ROWS),ys=A.getParameter(z.UNPACK_SKIP_IMAGES);A.pixelStorei(z.UNPACK_ROW_LENGTH,zt.width),A.pixelStorei(z.UNPACK_IMAGE_HEIGHT,zt.height),A.pixelStorei(z.UNPACK_SKIP_PIXELS,Ke),A.pixelStorei(z.UNPACK_SKIP_ROWS,lt),A.pixelStorei(z.UNPACK_SKIP_IMAGES,ft);let Lr=L.isDataArrayTexture||L.isData3DTexture,Ct=X.isDataArrayTexture||X.isData3DTexture;if(L.isDepthTexture){let Xt=Q.get(L),vs=Q.get(X),Ot=Q.get(Xt.__renderTarget),Ms=Q.get(vs.__renderTarget);A.bindFramebuffer(z.READ_FRAMEBUFFER,Ot.__webglFramebuffer),A.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ms.__webglFramebuffer);for(let Dr=0;Dr<Ve;Dr++)Lr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Q.get(L).__webglTexture,$,ft+Dr),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Q.get(X).__webglTexture,Le,$t+Dr)),z.blitFramebuffer(Ke,lt,Be,Ie,Ge,Mt,Be,Ie,z.DEPTH_BUFFER_BIT,z.NEAREST);A.bindFramebuffer(z.READ_FRAMEBUFFER,null),A.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||L.isRenderTargetTexture||Q.has(L)){let Xt=Q.get(L),vs=Q.get(X);A.bindFramebuffer(z.READ_FRAMEBUFFER,R),A.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let Ot=0;Ot<Ve;Ot++)Lr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.__webglTexture,$,ft+Ot):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xt.__webglTexture,$),Ct?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,vs.__webglTexture,Le,$t+Ot):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vs.__webglTexture,Le),$!==0?z.blitFramebuffer(Ke,lt,Be,Ie,Ge,Mt,Be,Ie,z.COLOR_BUFFER_BIT,z.NEAREST):Ct?z.copyTexSubImage3D(Oe,Le,Ge,Mt,$t+Ot,Ke,lt,Be,Ie):z.copyTexSubImage2D(Oe,Le,Ge,Mt,Ke,lt,Be,Ie);A.bindFramebuffer(z.READ_FRAMEBUFFER,null),A.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ct?L.isDataTexture||L.isData3DTexture?z.texSubImage3D(Oe,Le,Ge,Mt,$t,Be,Ie,Ve,Dt,xn,zt.data):X.isCompressedArrayTexture?z.compressedTexSubImage3D(Oe,Le,Ge,Mt,$t,Be,Ie,Ve,Dt,zt.data):z.texSubImage3D(Oe,Le,Ge,Mt,$t,Be,Ie,Ve,Dt,xn,zt):L.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Le,Ge,Mt,Be,Ie,Dt,xn,zt.data):L.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Le,Ge,Mt,zt.width,zt.height,Dt,zt.data):z.texSubImage2D(z.TEXTURE_2D,Le,Ge,Mt,Be,Ie,Dt,xn,zt);A.pixelStorei(z.UNPACK_ROW_LENGTH,Tn),A.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xt),A.pixelStorei(z.UNPACK_SKIP_PIXELS,ei),A.pixelStorei(z.UNPACK_SKIP_ROWS,Ti),A.pixelStorei(z.UNPACK_SKIP_IMAGES,ys),Le===0&&X.generateMipmaps&&z.generateMipmap(Oe),A.unbindTexture()},this.initRenderTarget=function(L){Q.get(L).__webglFramebuffer===void 0&&oe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?oe.setTextureCube(L,0):L.isData3DTexture?oe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?oe.setTexture2DArray(L,0):oe.setTexture2D(L,0),A.unbindTexture()},this.resetState=function(){U=0,F=0,H=null,A.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}});var Dg={};fx(Dg,{clone:()=>Bd,retarget:()=>Pg,retargetClip:()=>Wb});function Od(i,e){return e.getBoneName!==void 0?e.getBoneName(i):e.names[i.name]}function Pg(i,e,t={}){let n=new Tt,s=new I,r=new Fe,o=new Fe;t.preserveBoneMatrix=t.preserveBoneMatrix!==void 0?t.preserveBoneMatrix:!0,t.preserveBonePositions=t.preserveBonePositions!==void 0?t.preserveBonePositions:!0,t.useTargetMatrix=t.useTargetMatrix!==void 0?t.useTargetMatrix:!1,t.hip=t.hip!==void 0?t.hip:"hip",t.hipInfluence=t.hipInfluence!==void 0?t.hipInfluence:new I(1,1,1),t.scale=t.scale!==void 0?t.scale:1,t.names=t.names||{};let a=e.isObject3D?e.skeleton.bones:Su(e),c=i.isObject3D?i.skeleton.bones:Su(i),l,u,h,d;if(i.isObject3D?i.skeleton.pose():(t.useTargetMatrix=!0,t.preserveBoneMatrix=!1),t.preserveBonePositions){d=[];for(let f=0;f<c.length;f++)d.push(c[f].position.clone())}if(t.preserveBoneMatrix){i.updateMatrixWorld(),i.matrixWorld.identity();for(let f=0;f<i.children.length;++f)i.children[f].updateMatrixWorld(!0)}for(let f=0;f<c.length;++f)l=c[f],u=Od(l,t),h=Ig(u,a),o.copy(l.matrixWorld),h&&(h.updateMatrixWorld(),t.useTargetMatrix?r.copy(h.matrixWorld):(r.copy(i.matrixWorld).invert(),r.multiply(h.matrixWorld)),s.setFromMatrixScale(r),r.scale(s.set(1/s.x,1/s.y,1/s.z)),o.makeRotationFromQuaternion(n.setFromRotationMatrix(r)),i.isObject3D&&t.localOffsets&&t.localOffsets[l.name]&&o.multiply(t.localOffsets[l.name]),o.copyPosition(r)),u===t.hip&&(o.elements[12]*=t.scale*t.hipInfluence.x,o.elements[13]*=t.scale*t.hipInfluence.y,o.elements[14]*=t.scale*t.hipInfluence.z,t.hipPosition!==void 0&&(o.elements[12]+=t.hipPosition.x*t.scale,o.elements[13]+=t.hipPosition.y*t.scale,o.elements[14]+=t.hipPosition.z*t.scale)),l.parent?(l.matrix.copy(l.parent.matrixWorld).invert(),l.matrix.multiply(o)):l.matrix.copy(o),l.matrix.decompose(l.position,l.quaternion,l.scale),l.updateMatrixWorld();if(t.preserveBonePositions)for(let f=0;f<c.length;++f)l=c[f],u=Od(l,t)||l.name,u!==t.hip&&l.position.copy(d[f]);t.preserveBoneMatrix&&i.updateMatrixWorld(!0)}function Wb(i,e,t,n={}){n.useFirstFramePosition=n.useFirstFramePosition!==void 0?n.useFirstFramePosition:!1,n.fps=n.fps!==void 0?n.fps:Math.max(...t.tracks.map(p=>p.times.length))/t.duration,n.names=n.names||[],e.isObject3D||(e=Xb(e));let s=Math.round(t.duration*(n.fps/1e3)*1e3),r=t.duration/(s-1),o=[],a=new zi(e),c=Su(i.skeleton),l=[],u,h,d,f,g;a.clipAction(t).play();let y=0,m=s;n.trim!==void 0?(y=Math.round(n.trim[0]*n.fps),m=Math.min(Math.round(n.trim[1]*n.fps),s)-y,a.update(n.trim[0])):a.update(0),e.updateMatrixWorld();for(let p=0;p<m;++p){let b=p*r;Pg(i,e,n);for(let v=0;v<c.length;++v)h=c[v],g=Od(h,n)||h.name,d=Ig(g,e.skeleton),d&&(f=l[v]=l[v]||{bone:h},n.hip===g&&(f.pos||(f.pos={times:new Float32Array(m),values:new Float32Array(m*3)}),n.useFirstFramePosition&&(p===0&&(u=h.position.clone()),h.position.sub(u)),f.pos.times[p]=b,h.position.toArray(f.pos.values,p*3)),f.quat||(f.quat={times:new Float32Array(m),values:new Float32Array(m*4)}),f.quat.times[p]=b,h.quaternion.toArray(f.quat.values,p*4));p===m-2?a.update(r-1e-7):a.update(r),e.updateMatrixWorld()}for(let p=0;p<l.length;++p)f=l[p],f&&(f.pos&&o.push(new Oi(".bones["+f.bone.name+"].position",f.pos.times,f.pos.values)),o.push(new Mi(".bones["+f.bone.name+"].quaternion",f.quat.times,f.quat.values)));return a.uncacheAction(t),new hs(t.name,-1,o)}function Bd(i){let e=new Map,t=new Map,n=i.clone();return Lg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ig(i,e){for(let t=0,n=Su(e);t<n.length;t++)if(i===n[t].name)return n[t]}function Su(i){return Array.isArray(i)?i:i.bones}function Xb(i){let e=new wa(i.bones[0]);return e.skeleton=i,e}function Lg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Lg(i.children[n],e.children[n],t)}var zd=ju(()=>{"use strict";kt()});var px={approach:[["This island is fictional. Could all these animals have lived together?","The park mixes places and times. Compare fossil locations and rock ages to test that idea."],["What could survive after an animal walks across a muddy shore?","A buried footprint can become a trace fossil. It records an action. A bone records part of a body."]],canopy:[["Look at the long necks. Which leaves might be within reach?","Long front legs raised the shoulders of Brachiosaurus. Open Science to explore its reach in the Field Lab."]],plains:[["Choose one animal. Which feature could a fossil bone help you check?","Compare the shape of a leg or skull. The colors in this park are artistic choices."]],ridge:[["How could you tell whether two animals moved in the same direction?","Compare the directions of their trackways. Parallel tracks alone cannot prove they traveled together."]],bluff:[["What can a rock layer tell us about a fossil found inside it?","The layer helps estimate when the animal lived. A single find cannot tell us how long its entire group survived."]],river:[["Would a skeleton found in river sediment prove the animal could swim?","Water can carry bones. Scientists also look at limb shape and the surrounding rock."]],lagoon:[["Look for flippers. Were all these swimmers dinosaurs?","Plesiosaurs and mosasaurs belonged to other groups of marine reptiles. Living at the same time does not make animals close relatives."]],volcano:[["Can you spot as many animals from up here? What changed?","Distance and trees can hide animals. A low count might tell you more about your view than the size of a population."]],gate:[["Think back to one animal. What did you see, and what did you infer?","A long neck is a feature. Using it to reach high leaves is an inference about behavior."],["Where could you check a fossil find from this tour?","Open Science and select a nearby animal. Look for a real collection name and location beside the park zone."],["What evidence would help you test one claim from the flight?","At the gate, share a claim, the evidence behind it and one thing you still want to find out."]]};function sp(i,e,t,n){let s=i[e],r=px[s.id??"approach"];if(!r)return null;let o=(i[e+1]?.start??n)-s.start,a=Math.min(2*r.length-1,Math.floor((t-s.start)/o*2*r.length));return{title:s.name,action:a%2?"Compare":"Observe",text:r[Math.floor(a/2)][a%2]}}kt();kt();kt();var vg=0,Yt=1240,Pn=420,Se={x:-20,z:123,rx:99,rz:70,y:13},Bb=[[131,-204],[163,-147],[143,-99],[174,-45],[152,11],[174,56],[136,108],[185,171],[214,231],[264,274]],_u=new qt(Bb.map(([i,e])=>new I(i,0,e))),Pd=_u.getPoints(52).map(({x:i,z:e})=>[i,e]),zb=Pd.slice(1).map(([i,e],t)=>{let[n,s]=Pd[t],r=i-n,o=e-s;return{x:n,z:s,dx:r,dz:o,inverseLength:1/(r*r+o*o)}}),Hb=Pd.reduce(([i,e,t,n],[s,r])=>[Math.min(i,s),Math.max(e,s),Math.min(t,r),Math.max(n,r)],[1/0,-1/0,1/0,-1/0]),Ro=i=>7.3+(270-i)*.025,kb=i=>i-Math.floor(i),j=(i,e)=>kb(Math.sin(i*117.7+e*317.1)*43758.5453),Fs=Me.lerp,Kt=Me.clamp,mt=Me.smoothstep;function Bt(i,e){let t=Math.floor(i),n=Math.floor(e),s=mt(i-t,0,1),r=mt(e-n,0,1);return Fs(Fs(j(t,n),j(t+1,n),s),Fs(j(t,n+1),j(t+1,n+1),s),r)}function Wt(i,e,t,n,s,r){return Math.hypot((i-t)/s,(e-n)/r)}function Zn(i,e,t=1/0){let[n,s,r,o]=Hb;if(i<n-t||i>s+t||e<r-t||e>o+t)return t;let a=t*t;for(let{x:c,z:l,dx:u,dz:h,inverseLength:d}of zb){let f=i-c,g=e-l,y=Kt((f*u+g*h)*d,0,1),m=f-y*u,p=g-y*h;a=Math.min(a,m*m+p*p)}return Math.sqrt(a)}function dn(i,e){let t=1-Math.min(Wt(i,e,-73,-151,365,304),Wt(i,e,87,22,303,280),Wt(i,e,-16,199,228,291),Wt(i,e,-81,363,128,145))+.071*(Bt(i*.017,e*.019)-.46)+.036*(Bt(i*.05,e*.05)-.5);if(t<0)return-4+t*52;let n=mt(t,0,.12),s=37*Math.exp(-(Wt(i,e,-216,-61,114,141)**2)),r=46*Math.exp(-(Wt(i,e,260,-63,83,184)**2)),o=Math.hypot((i+63)*.97,e+286),a=221*Math.exp(-((o/108)**1.07))-31*Math.exp(-((o/15)**2)),c=Math.atan2(e+286,i+63),l=Math.sin(c*9+o*.028)*Math.sin(c*15-o*.011),u=1+.54*(Bt(i*.033,e*.033)-.5)+.16*l*mt(o,15,75),h=n*(18+s+r+a*u+17*(Bt(i*.028,e*.028)-.45))-3;if(o<163){let y=mt(h,66,119)*(1-mt(o,94,163)),m=c+.13*Math.sin(o*.045)+.08*Math.sin(c*5),p=Math.pow(.5+.5*Math.sin(m*12+.24*Math.sin(o*.13)),6),b=1-Math.abs(Bt(i*.18+e*.058,e*.175-i*.047)*2-1),v=Bt(i*.26-26,e*.25+31),_=Math.pow(Math.max(0,Math.cos(c+1.42)),11)*(1-mt(o,16,61));h+=y*((b-.5)*7.8+(v-.5)*3.2-p*11.6-_*17)}let d=Math.exp(-(Wt(i,e,-242,-32,88,53)**4));h=Fs(h,23+3*Bt(i*.023,e*.023),d*.87);let f=Wt(i,e,Se.x,Se.z,Se.rx,Se.rz)+.13*(Bt(i*.032,e*.032)-.5);f<1.23&&(h=Fs(Se.y-7+f**2*3,h,mt(f,.87,1.23)));let g=Zn(i,e,27);if(g<27){let y=6.7+1.8*Bt(e*.034,6.1),m=Ro(e)+(g-y)*.36;h=Fs(Math.min(h,m),h,mt(g,10,27))}return h}var Mg={pier:{name:"Southwest Landing",x:-250,z:213,reelTime:11},station:{name:"Lagoon Station",x:-64,z:54,reelTime:74},bridge:{name:"River Crossing",x:156,z:82,reelTime:63}},Id=[[-230,210],[-204,220],[-144,220],[-138,172],[-138,114],[-115,67],[-92,54],[-68,48],[-42,31],[-6,25],[39,43],[70,58],[107,83]],yr=[[107,83],[196,78]],Os={x:200,z:-240},yu=[[193.125,-240],[186.72,-240],[178.91,-235.31],[175,-225.16],[175,-215.78]],Ld=[yr[1],[214,45],[220,-10],[221,-61],[224,-108],[222,-150],[207,-177],[193,-190],[182,-204],yu.at(-1)],vu=[[207,-177],[187,-181],[175,-192],[166,-207],[154,-221]],Dd=i=>new qt(i.map(([e,t])=>new I(e,0,t))),xu=new Map,za=12;for(let i of[Id,Ld,vu,yu]){let e=Dd(i);for(let t of e.getSpacedPoints(Math.ceil(e.getLength()/2))){let n=Math.floor(t.x/za)+256*Math.floor(t.z/za);xu.has(n)||xu.set(n,[]),xu.get(n).push(t)}}function vr(i,e,t){let n=Math.floor(i/za),s=Math.floor(e/za),r=Math.ceil(t/za);for(let o=s-r;o<=s+r;o++)for(let a=n-r;a<=n+r;a++)if(xu.get(a+256*o)?.some(l=>(i-l.x)**2+(e-l.z)**2<t**2))return!0;return!1}var Sg={quadruped:{duty:.65,stride:.047,lift:.032,legs:[["hind_right","upper","lower",0],["fore_right","upper","lower",.6],["hind_left","upper","lower",.5],["fore_left","upper","lower",.1]]},biped:{duty:.64,stride:.072,lift:.052,legs:[["right","thigh","shin",0],["left","thigh","shin",.5]]}};function St(i,e,t=dn){let n=Yt/Pn,s=Math.floor((i+Yt/2)/n)*n-Yt/2,r=Math.floor((e+Yt/2)/n)*n-Yt/2,o=(i-s)/n,a=(e-r)/n,c=s+n,l=r+n,u=t(s,l),h=t(c,r);return o+a<=1?t(s,r)*(1-o-a)+u*a+h*o:t(c,l)*(o+a-1)+u*(1-o)+h*(1-a)}var wn=i=>i.getWorldPosition(new I),Mu=i=>i.getWorldQuaternion(new Tt);function wg(i,e){i.quaternion.copy(Mu(i.parent).invert().multiply(e)),i.updateWorldMatrix(!1,!0)}function bg(i,e,t){let n=new Tt().setFromUnitVectors(e.normalize(),t.normalize());wg(i,n.multiply(Mu(i)))}function Nd(i,e){return wn(i.foot).add(e.clone().sub(i.foot.localToWorld(i.sole.clone())))}function Eg(i,e){let{upper:t,lower:n,foot:s,upperLength:r,lowerLength:o}=i,a=Mu(s),c=wn(t),l=wn(n),h=Nd(i,e).clone().sub(c),d=Kt(h.length(),Math.abs(r-o)+.001,r+o-.002);h.normalize();let f=l.clone().sub(c);f.addScaledVector(h,-f.dot(h)),f.lengthSq()<1e-9&&(f.set(0,0,1).applyQuaternion(Mu(t)),f.addScaledVector(h,-f.dot(h))),f.normalize();let g=(r**2-o**2+d**2)/(2*d),y=c.clone().addScaledVector(h,g).addScaledVector(f,Math.sqrt(Math.max(0,r**2-g**2))),m=c.clone().addScaledVector(h,d);bg(t,l.sub(c),y.clone().sub(c));let p=wn(n);bg(n,wn(s).sub(p),m.sub(p)),wg(s,a)}function Tg(i,{mode:e,scale:t,x:n,z:s,yaw:r,offset:o,speed:a,mixer:c,duration:l,soleY:u}){let h=Sg[e],d=l/a,f=h.stride*t,g=2*f/(h.duty*d),y=new I(Math.sin(r),0,Math.cos(r)),m=new I(n,0,s);i.updateMatrixWorld(!0);let p=h.legs.map(([_,w,S,T])=>{let x=i.getObjectByName(_+"_"+w),M=i.getObjectByName(_+"_"+S),E=i.getObjectByName(_+"_foot"),C=i.getObjectByName(_+"_toes"),D=wn(x),P=wn(M),R=wn(E),N=C?wn(C).lerp(R,.15):R.clone().addScaledVector(y,.028*t),U=N.clone().sub(m);return U.y=0,N.y=u,{upper:x,lower:M,foot:E,phase:T,resting:U,upperLength:D.distanceTo(P),lowerLength:P.distanceTo(R),sole:E.worldToLocal(N)}});function b(_,w){let S=(w-_.phase)*d-o/a;return m.clone().add(_.resting).addScaledVector(y,g*(S-9)+f)}function v(_){c.setTime(_*a+o),i.position.copy(m).addScaledVector(y,g*(_-9));let w=p.map(M=>{let E=(_*a+o)/l+M.phase,C=Math.floor(E),D=E-C,P=b(M,C),R=Kt((D-h.duty)/(1-h.duty),0,1);return R&&P.lerp(b(M,C+1),R*R*(3-2*R)),P.y=St(P.x,P.z)+h.lift*t*Math.sin(Math.PI*R)**2,{leg:M,target:P,planted:R===0}}),S=w.filter(M=>M.planted),T=S.reduce((M,{target:E})=>M+E.y,0)/Math.max(S.length,1);i.position.y=Fs(St(i.position.x,i.position.z),T,.55)-u,i.position.y-=.026*t,i.updateMatrixWorld(!0);let x=0;for(let{leg:M,target:E}of S){let C=wn(M.upper).sub(Nd(M,E)),D=M.upperLength+M.lowerLength-.01,P=Math.sqrt(Math.max(0,D**2-C.x**2-C.z**2));x=Math.max(x,C.y-P)}i.position.y-=Math.min(x,.105*t),i.updateMatrixWorld(!0);for(let{leg:M,target:E}of w)Eg(M,E);return w}return v}function Ag(i,e,{mixer:t,clip:n,size:s,pace:r,phase:o,steer:a,sampleGround:c}){let l=i.getObjectByName("fore_left_upper")?"quadruped":"biped",u=Sg[l];if(!n||!/^walk$/i.test(n.name))return null;i.updateWorldMatrix(!0,!0);let h=i.position.y,d=[],f=new Map;for(let[_,w,S,T]of u.legs){let x=i.getObjectByName(_+"_"+w),M=i.getObjectByName(_+"_"+S),E=i.getObjectByName(_+"_foot"),C=i.getObjectByName(_+"_toes");if(!x||!M||!E)return null;let D=wn(E),P=C?wn(C).lerp(D,.23):D.clone().add(new I(0,0,s*.024));P.y=0;let R=e.worldToLocal(P.clone()),N=E.worldToLocal(P),U=wn(x).distanceTo(wn(M)),F=wn(M).distanceTo(D);if(Math.min(U,F)<.015)return null;for(let H of[x,M,E])f.set(H,H.quaternion.clone());d.push({upper:x,lower:M,foot:E,offset:T,resting:R,sole:N,upperLength:U,lowerLength:F,target:new I,planted:!1})}let g=n.duration/r;if(!Number.isFinite(g)||g<=0)return null;let y=o/r,m=new I,p=new I;function b(_,w,S){let T=(w-_.offset+u.duty*.5)*g-y,x=a(T,S),{x:M,z:E}=_.resting,C=S.x+M*Math.cos(x)+E*Math.sin(x),D=S.z-M*Math.sin(x)+E*Math.cos(x);return S.set(C,c(C,D)+.032,D)}function v(_){for(let[M,E]of f)M.quaternion.copy(E);t.setTime(_*r+o),i.position.y=h;let w=a(_,m);e.position.copy(m),e.position.y=c(m.x,m.z),e.rotation.y=w;let S=0,T=0;for(let M of d){let E=(_+y)/g+M.offset,C=Math.floor(E),D=Kt((E-C-u.duty)/(1-u.duty),0,1);b(M,C,M.target),M.planted=D===0,M.planted?(T++,S+=M.target.y):(b(M,C+1,p),M.target.lerp(p,D*D*(3-2*D)),M.target.y=c(M.target.x,M.target.z)+.032+u.lift*s*.65*Math.sin(Math.PI*D)**2)}T&&(i.position.y+=Kt((S/T-e.position.y)*.52,-s*.053,s*.03)),i.position.y-=.018*s,e.updateMatrixWorld(!0);let x=0;for(let M of d){if(!M.planted)continue;let E=wn(M.upper).sub(Nd(M,M.target)),C=M.upperLength+M.lowerLength-.012,D=Math.sqrt(Math.max(0,C**2-E.x**2-E.z**2));x=Math.max(x,E.y-D)}x>0&&(i.position.y-=Math.min(x,s*.085),e.updateMatrixWorld(!0));for(let M of d)Eg(M,M.target);return d}return v}var ai={x:-658,z:-4,length:22,height:12};function Ud(i){let{x:e,z:t}=ai,n=St(e/i,t/i);return{watch:!0,position:new I(e+21,n+1.9,t+3),eye:new I(e+21,n+1.9,t+3),target:new I(e,n+5.9,t+2),heading:Math.PI,bank:0,gear:0,gateOpen:!1}}function Rg(i){let{x:e,z:t}=ai,n=new ke;n.position.set(e,St(e/i,t/i),t);let s=new Ui({color:6572081}),r=new I(0,1,0);function o(u,h,d){let f=h.clone().sub(u),g=new Pe(new Gt(d*.55,d,f.length(),8),s);g.position.lerpVectors(u,h,.5),g.quaternion.setFromUnitVectors(r,f.normalize()),n.add(g)}let a=new I(-.35,8,16.6);o(new I(-.7,-3,16.9),a,.74);let c=new Ls(1,0),l=[4288041,6918962,8628024,3498797,5668131].map(u=>new Ui({color:u}));for(let u=0;u<11;u++){let h=u===0?new I(-.15,10.85,13.9):new I(Math.cos(u*2.4)*2,12.4+2*j(u,52),16.3+Math.sin(u*2.4)*2.7);o(a,h,u===0?.21:.29);for(let d=0;d<17;d++){let f=u*17+d,g=new Pe(c,l[f%l.length]);g.position.copy(h).add(new I(j(f,33)-.5,j(f,36)-.4,j(f,88)-.5).multiplyScalar(u?2:1.2)),g.rotation.set(.2*j(f,18),f*2.4,j(f,37)-.5),g.scale.set(.76,.29,1.1).multiplyScalar(u?1.25:.63),n.add(g)}}return Vb(n,i),n}function Vb(i,e){let t=new $e,n=[];for(let a=0;a<10;a++){let c=f=>[0,1.65*f-1.32*f*f,1.5*f],l=a/10,u=c(l),h=c(l+.1),d=.23*Math.sin(Math.PI*(l+.07));for(let f of[-1,1])n.push(...u,...h,f*d,u[1]-.05,u[2]+.28)}t.setAttribute("position",new Ne(n,3)),t.computeVertexNormals();let r=[2314020,4484389,6324009,3104563].map(a=>new Ui({color:a,side:yt})).map(a=>new Ut(t,a,152));for(let a of r)a.count=0;let o=new ct;for(let a=0;a<55;a++){let c=j(a,219)*29-16,l=(a%2?1:-1)*(8+j(a,143)*12),u=St((ai.x+c)/e,(ai.z+l)/e)-i.position.y;for(let h=0;h<11;h++){let d=r[(a+h)%4];o.position.set(c,u-.05,l),o.rotation.set(-.12-h*.05,a+h*2.4,0,"YXZ"),o.scale.setScalar(.58+j(a,63)*.87),o.updateMatrix(),d.setMatrixAt(d.count++,o.matrix)}}i.add(...r)}kt();kt();var Wi=Me.smoothstep;function bu(i){let e=Wi(i,.26,.39)*(1-Wi(i,.405,.46)),t=Wi(i,.48,.56)*(1-Wi(i,.91,.99));return .19*e+.11*t*(.5+.5*Math.cos(2*Math.PI*(i-.55)*8))}var Gb=new qt([[11.4,10.8],[11.3,11.32],[11.1,12.1],[10.75,12.95],[10.3,13.6],[10,13.92],[10,13.89],[10.3,13.52],[10.75,12.86],[11,12],[11.3,11.27],[11.4,10.81]].map(([i,e])=>new I(.11,i,e)),!0);function Cg(){let i=new ke,e=[5143074,7576872,9812289,9741602,6458405].map(f=>new Ui({color:f,side:yt})),t=new $e;t.setAttribute("position",new Ne([0,0,0,.06,.03,.23,.02,.1,.35,.06,.03,.23,0,-.08,.65,.02,.1,.35,0,0,0,.02,.1,.35,-.12,0,.28,-.12,0,.28,.02,.1,.35,0,-.08,.65],3)),t.computeVertexNormals();function n(f){let g=new ke;for(let y=0;y<f;y++){let m=new Pe(t,e[y%e.length]);m.rotation.set(j(y,4)-.16,y*2.4,j(y,14)-.45),m.scale.setScalar(.6+j(y,75)*.72),g.add(m)}return i.add(g),g}let s=new Ui({color:7361067}),r=new Pe(new Gt(.035,.083,1,6),s);i.add(r);let o=new I(-.1,11.05,15.15),a=new I(0,1,0),c=new I,l=new I,u=n(16),h=n(7),d=[n(1),n(1),n(1)];return i.userData.pose=f=>{Gb.getPoint(f,l);let g=Wi(f,.42,.57)*(1-Wi(f,.57,.625)),y=f<.6?0:Math.sin((f-.6)*62)*Math.exp(-23*(f-.6));c.set(-.18,10.22-.23*g+.29*y,14.12-.92*g+.24*y),u.position.copy(c),u.rotation.x=.38*g-.36*y,r.position.lerpVectors(o,c,.5),r.scale.y=o.distanceTo(c),r.quaternion.setFromUnitVectors(a,c.clone().sub(o).normalize()),h.position.copy(l),h.position.y-=.03+bu(f)*.5,h.rotation.set(.65+bu(f)*3,1.5,-.6),h.scale.setScalar(Wi(f,.4,.46)*(1-Wi(f,.58,.94))),d.forEach((m,p)=>{let b=Me.clamp((f-.56-p*.022)*3,0,1);m.position.set(.3+Math.sin(b*8+p),10.1-b*b*10.6,13.5-1.5*b+Math.sin(b*9+p)*.5),m.rotation.set(b*12,p+b*6,b*10),m.scale.setScalar(.65*Wi(b,0,.09)*(1-Wi(b,.89,1)))})},i}function Mr(i,e,t,n){if(!i.isMeshStandardMaterial)return;let s=i.onBeforeCompile.bind(i),r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"-lagoon-light-extinction",i.onBeforeCompile=o=>{s(o),o.uniforms.lagoonClock=e,o.vertexShader=`varying vec3 lagoonPoint;
`+o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 lagoonVertex=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          lagoonVertex=instanceMatrix*lagoonVertex;
        #endif
        lagoonPoint=(modelMatrix*lagoonVertex).xyz;`),o.fragmentShader=`varying vec3 lagoonPoint;
      uniform float lagoonClock;
      vec2 causticSeed(vec2 p) {
        return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);
      }
    `+o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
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
    `)}}kt();kt();kt();kt();function Fd(i,e){if(e===rd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===So||e===Na){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===So)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}zd();var ds=class extends Xn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new wu(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new wu(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new of(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=qn.extractUrlBase(e);o=qn.resolveURL(l,this.path)}else o=qn.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Bi(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Bg){try{o[dt.KHR_BINARY_GLTF]=new af(e)}catch(h){s&&s(h);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new pf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:o[h]=new Wd;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[h]=new cf(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[h]=new lf;break;case dt.KHR_MESH_QUANTIZATION:o[h]=new uf;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function qb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gd=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ye(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],sn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new hr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ur(u),l.distance=h;break;case"spot":l=new Ma(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Xi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Wd=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return an}extendParams(e,t,n){let s=[];e.color=new ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],sn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},qd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(r,r)}return Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Kd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Zd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],sn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Jd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(r[0],r[1],r[2],sn),Promise.all(s)}},$d=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Qd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(r[0],r[1],r[2],sn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(s)}},ef=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?ln:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},sf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},rf=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},wu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},of=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ci.TRIANGLES&&l.mode!==ci.TRIANGLE_STRIP&&l.mode!==ci.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let y=new Fe,m=new I,p=new Tt,b=new I(1,1,1),v=new Ut(g.geometry,g.material,d);for(let w=0;w<d;w++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,w),c.SCALE&&b.fromBufferAttribute(c.SCALE,w),v.setMatrixAt(w,y.compose(m,p,b));let _=null;for(let w in c)if(w==="_COLOR_0"){let S=c[w];v.instanceColor=new ss(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(_===null){let T=v.geometry;_=new $e,_.name=T.name;for(let x in T.attributes)_.setAttribute(x,T.attributes[x]);for(let x in T.morphAttributes)_.morphAttributes[x]=T.morphAttributes[x];T.index!==null&&_.setIndex(T.index),_.morphTargetsRelative=T.morphTargetsRelative;for(let x of T.groups)_.addGroup(x.start,x.count,x.materialIndex);T.boundingBox!==null&&(_.boundingBox=T.boundingBox.clone()),T.boundingSphere!==null&&(_.boundingSphere=T.boundingSphere.clone()),_.drawRange.start=T.drawRange.start,_.drawRange.count=T.drawRange.count,_.userData=Object.assign({},T.userData),v.geometry=_}let S=c[w];_.setAttribute(w,new ss(S.array,S.itemSize,S.normalized))}ct.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Bg="glTF",Ha=12,Ng={JSON:1313821514,BIN:5130562},af=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ha),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ha,r=new DataView(e,Ha),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Ng.JSON){let l=new Uint8Array(e,Ha+o,a);this.content=n.decode(l)}else if(c===Ng.BIN){let l=Ha+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=df[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=df[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Co[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let y=f.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}h(f)},a,l,sn,d)})})}},lf=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},uf=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Eu=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,y=g-l,m=-2*f+3*d,p=f-d,b=1-m,v=p-d+h;for(let _=0;_!==a;_++){let w=o[y+_+a],S=o[y+_+c]*u,T=o[g+_+a],x=o[g+_]*u;r[_]=b*w+v*S+m*T+p*x}return r}},Yb=new Tt,hf=class extends Eu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Yb.fromArray(r).normalize().toArray(r),r}},ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Co={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ug={9728:Ht,9729:_t,9984:bl,9985:yo,9986:gr,9987:ri},Fg={33071:Fn,33648:to,10497:yi},Hd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},df={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Kb={CUBICSPLINE:void 0,LINEAR:er,STEP:Qs},kd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new st({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hi})),i.DefaultMaterial}function br(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jb(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Jb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $b(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vd(t.attributes):e=i.indices+":"+Vd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Vd(i.targets[n]);return e}function Vd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ff(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var eS=new Fe,pf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ar(this.options.manager):this.textureLoader=new ba(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return br(r,a,s),Xi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(qn.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Hd[s.type],a=Co[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Lt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Hd[s.type],l=Co[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,m;if(f&&f!==h){let p=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(b);v||(y=new l(a,p*f,s.count*f/u),v=new is(y,f/u),t.cache.add(b,v)),m=new Li(v,c,d%f/u,g)}else a===null?y=new l(s.count*c):y=new l(a,d,s.count*c),m=new Lt(y,c,g);if(s.sparse!==void 0){let p=Hd.SCALAR,b=Co[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new b(o[1],v,s.sparse.count*p),S=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,x=w.length;T<x;T++){let M=w[T];if(m.setX(M,S[T*c]),c>=2&&m.setY(M,S[T*c+1]),c>=3&&m.setZ(M,S[T*c+2]),c>=4&&m.setW(M,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Ug[d.magFilter]||_t,u.minFilter=Ug[d.minFilter]||ri,u.wrapS=Fg[d.wrapS]||yi,u.wrapT=Fg[d.wrapT]||yi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ht&&u.minFilter!==_t,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(y){let m=new rn(y);m.needsUpdate=!0,d(m)}),t.load(qn.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Xi(h,o),h.userData.mimeType=o.mimeType||Qb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ho,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new rs,Mn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return st}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){let h=s[dt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new ye(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],sn),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,It)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=yt);let u=r.alphaMode||kd.OPAQUE;if(u===kd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===kd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==an&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==an&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==an){let h=r.emissiveFactor;a.emissive=new ye().setRGB(h[0],h[1],h[2],sn)}return r.emissiveTexture!==void 0&&o!==an&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Xi(h,r),t.associations.set(h,{materials:e}),r.extensions&&br(s,h,r),h})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Og(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=$b(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Og(new $e,l,t),l.mode===ci.TRIANGLE_STRIP?d=d.then(f=>Fd(f,Na)):l.mode===ci.TRIANGLE_FAN&&(d=d.then(f=>Fd(f,So))),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Zb(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let y=u[f],m=o[f],p,b=l[f];if(m.mode===ci.TRIANGLES||m.mode===ci.TRIANGLE_STRIP||m.mode===ci.TRIANGLE_FAN||m.mode===void 0){let v=r.isSkinnedMesh===!0,_=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");v&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=v&&_?new ea(y,b):new Pe(y,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===ci.LINES)p=new Di(y,b);else if(m.mode===ci.LINE_STRIP)p=new ir(y,b);else if(m.mode===ci.LINE_LOOP)p=new na(y,b);else if(m.mode===ci.POINTS)p=new Is(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Jb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Xi(p,r),m.extensions&&br(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&br(s,h[0],r),h[0];let d=new ke;r.extensions&&br(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nt(Me.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ds(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new Fe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ta(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],y=f.target,m=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],y=h[3],m=h[4],p=[];for(let v=0,_=d.length;v<_;v++){let w=d[v],S=f[v],T=g[v],x=y[v],M=m[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let E=n._createAnimationTracks(w,S,T,x,M);if(E)for(let C=0;C<E.length;C++)p.push(E[C])}let b=new hs(r,void 0,p);return Xi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,eS)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,g=h[0];u.pivot=new I().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new uo:l.length>1?u=new ke:l.length===1?u=l[0]:u=new ct,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Xi(u,r),r.extensions&&br(n,u,r),r.matrix!==void 0){let h=new Fe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ke;n.name&&(r.name=s.createUniqueName(n.name)),Xi(r,n),n.extensions&&br(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(Bd(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Mn||d instanceof rn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Bs[r.path]===Bs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Bs[r.path]){case Bs.weights:u=ls;break;case Bs.rotation:u=Mi;break;case Bs.translation:case Bs.scale:u=Oi;break;default:switch(n.itemSize){case 1:u=ls;break;case 2:case 3:default:u=Oi;break}break}let h=s.interpolation!==void 0?Kb[s.interpolation]:er,d=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let y=new u(c[f]+"."+Bs[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ff(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Mi?hf:Eu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tS(i,e,t){let n=e.attributes,s=new en;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let u=ff(Co[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let y=ff(Co[d.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new vn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Og(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=df[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return at.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Xi(i,e),tS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?jb(i,e.targets,t):i})}kt();var mf=new WeakMap,nS=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),iS=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),sS=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),mA={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},Tu=class extends Xn{constructor(e){super(e),this.decoderPaths={js:iS,wasm:nS,dep_js:sS},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=qn.resolveURL("draco_wasm_wrapper.js",e),t.wasm=qn.resolveURL("draco_decoder.wasm",e),t.dep_js=qn.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new Bi(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,It,n).catch(n)}decodeDracoFile(e,t,n,s,r=sn,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(mf.has(e)){let c=mf.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(c=>(s=c,new Promise((l,u)=>{s._callbacks[r]={resolve:l,reject:u},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return a.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),mf.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new $e;e.index&&t.setIndex(new Lt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:s,array:r,itemSize:o,stride:a,vertexColorSpace:c}=e.attributes[n],l;if(o===a)l=new Lt(r,o);else{let u=new is(r,a);l=new Li(u,o,0)}s==="color"&&(this._assignVertexColorSpace(l,c),l.normalized=!(r instanceof Float32Array)),t.setAttribute(s,l)}return t}_assignVertexColorSpace(e,t){if(t!==It)return;let n=new ye;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),at.colorSpaceToWorking(n,It),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Bi(this.manager);return n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(s=>{let r=s[0];e||(this.decoderConfig.wasmBinary=s[1]);let o=rS.toString(),a=["/* draco decoder */",r,"","/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let o=r.data;switch(o.type){case"decode":s._callbacks[o.id].resolve(o);break;case"error":s._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function rS(){let i,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":i=a.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(i)});break;case"decode":let c=a.buffer,l=a.taskConfig;e.then(u=>{let h=u.draco,d=new h.Decoder;try{let f=t(h,d,new Int8Array(c),l),g=f.attributes.map(y=>y.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{h.destroy(d)}});break}};function t(o,a,c,l){let u=l.attributeIDs,h=l.attributeTypes,d,f,g=a.GetEncodedGeometryType(c);if(g===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(c,c.byteLength,d);else if(g===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(c,c.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let y={index:null,attributes:[]};for(let m in u){let p=self[h[m]],b,v;if(l.useUniqueIDs)v=u[m],b=a.GetAttributeByUniqueId(d,v);else{if(v=a.GetAttributeId(d,o[u[m]]),v===-1)continue;b=a.GetAttribute(d,v)}let _=s(o,a,d,m,p,b);m==="color"&&(_.vertexColorSpace=l.vertexColorSpace),y.attributes.push(_)}return g===o.TRIANGULAR_MESH&&(y.index=n(o,a,d)),o.destroy(d),y}function n(o,a,c){let u=c.num_faces()*3,h=u*4,d=o._malloc(h);a.GetTrianglesUInt32Array(c,h,d);let f=new Uint32Array(o.HEAPF32.buffer,d,u).slice();return o._free(d),{array:f,itemSize:1}}function s(o,a,c,l,u,h){let d=c.num_points(),f=h.num_components(),g=r(o,u),y=f*u.BYTES_PER_ELEMENT,m=Math.ceil(y/4)*4,p=m/u.BYTES_PER_ELEMENT,b=d*y,v=d*m,_=o._malloc(b);a.GetAttributeDataArrayForAllPoints(c,h,g,b,_);let w=new u(o.HEAPF32.buffer,_,b/u.BYTES_PER_ELEMENT),S;if(y===m)S=w.slice();else{S=new u(v/u.BYTES_PER_ELEMENT);let T=0;for(let x=0,M=w.length;x<M;x++){for(let E=0;E<f;E++)S[T+E]=w[x*f+E];T+=p}}return o._free(_),{name:l,count:d,itemSize:f,array:S,stride:p}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}kt();var oS={Archaeopteryx:[["upper",.236,.342,.084,.108,.168,.154,7],["outer",.331,.545,.108,-.29,.154,.196,9],["feathers",.508,.704,-.23,-.612,.188,.219,8]],Microraptor:[["upper",.203,.448,.085,.109,.094,.101,8],["outer",.424,.697,.117,.139,.102,.125,10],["feathers",.663,.913,.139,.145,.119,.201,9]]};function aS(i,e,t,n){let s=i==="Microraptor",r=new ln({side:yt,vertexColors:!0,roughness:.61,alphaHash:!0,sheen:.25,sheenColor:new ye(s?"#58768c":"#ad8667"),sheenRoughness:.69,iridescence:s?.28:.03,iridescenceIOR:1.27,iridescenceThicknessRange:[145,279]});return r.customProgramCacheKey=()=>`reel-feather-vane-${s}`,r.onBeforeCompile=o=>{o.uniforms.plumeTime=e,o.uniforms.plumePhase={value:t},o.uniforms.plumeVisibility=n,o.vertexShader=`attribute vec3 plumeCoord;
      varying vec3 vPlume;
      uniform float plumeTime,plumePhase;
    `+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vPlume=plumeCoord;
      float bend=sin(plumeTime*17.+plumePhase+plumeCoord.z*6.283);
      transformed.z+=.009*bend*plumeCoord.x*plumeCoord.x;
      transformed.x+=.004*bend*plumeCoord.x*plumeCoord.x;
    `),o.fragmentShader=`varying vec3 vPlume;
      uniform float plumeVisibility;
    `+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
    `)},r}function zg(i,e,t,n,s,r,o,a,c,l){let u=s.clone().sub(n),h=new I(-u.z,0,u.x).normalize(),d=new I,f=8,g=4;function y(m,p){let b=m/f,v=2*p/g-1,_=Math.pow(Math.sin(Math.PI*(.11+.89*b)),.72);d.copy(n).addScaledVector(u,b).addScaledVector(h,v*r*_*(v<0?.77:1.17)),d.y+=.023*Math.sin(Math.PI*b)*(1-v*v)-.012*b*b,c.worldToLocal(l.localToWorld(d)),i.push(d.x,d.y,d.z),e.push(b,v,o);let w=.9+.16*b+.1*(1-Math.abs(v));t.push(a.r*w,a.g*w,a.b*w)}for(let m=0;m<f;m++)for(let p=0;p<g;p++)y(m,p),y(m+1,p),y(m,p+1),y(m,p+1),y(m+1,p),y(m+1,p+1)}function Hg(i,e,t,n,s){let r=new $e;r.setAttribute("position",new Ne(t,3)),r.setAttribute("plumeCoord",new Ne(n,3)),r.setAttribute("color",new Ne(s,3)),r.computeVertexNormals();let o=new Pe(r,e);o.name="Layered flight feathers",o.castShadow=!0,o.receiveShadow=!0,i.add(o)}function kg(i,e,t,n,s){let r=oS[e];if(!r)return;let o=aS(e,t,n,s),a=e==="Microraptor",c=new ye(a?"#172633":"#39291d"),l=new ye(a?"#303c48":"#886442"),u=new ye;i.updateWorldMatrix(!0,!0);for(let[h,d]of[["left",-1],["right",1]]){for(let[g,y,m,p,b,v,_,w]of r){let S=i.getObjectByName(h+"_wing_"+g);if(!S)continue;let T=[],x=[],M=[];for(let E=0;E<2;E++)for(let C=0;C<w;C++){let D=(C+.48)/w,P=(C+E*13+g.length*4)*.382962%1,R=Me.lerp(y,m,D),N=Me.lerp(p,b,D),U=Me.lerp(v,_,D),F=E===0?0:.051,H=new I(R*d,N+.021+E*.015,U+.1),B=new I((R+.026+D*.017)*d,N-.013+E*.012,U-.049+F);u.copy(c).lerp(l,.17+P*.62),zg(T,x,M,H,B,.018+(1-D)*.008,P,u,S,i)}Hg(S,o,T,x,M)}let f=i.getObjectByName(h+"_leg_foot");if(a&&f){let g=[],y=[],m=[];for(let p=0;p<7;p++){let b=(p+.5)/7,v=p*.61287%1,_=new I(d*(.134+.051*b),-.266-.216*b,.096-.1*b),w=new I(d*(.288+.069*b),-.337-.158*b,-.098-.204*b);u.copy(c).lerp(l,.23+v*.43),zg(g,y,m,_,w,.019,v,u,f,i)}Hg(f,o,g,y,m)}}}kt();async function Gg(i,e,t){let n=new I,s=new I,r=new I,o=new I,a=new I,c=new I,l=[["neck_base","neck_lower",.071,.04,.0052],["neck_lower","neck_middle",.044,.017,.0022],["fore_left_lower","fore_left_foot",.043,.026,.0037],["fore_right_lower","fore_right_foot",.043,.026,.0037],["hind_left_lower","hind_left_foot",.046,.025,.0037],["hind_right_lower","hind_right_foot",.046,.025,.0037]];i.updateWorldMatrix(!0,!0);let u=[];i.traverse(h=>{h.isSkinnedMesh&&u.push(h)});for(let[h,d]of u.entries()){let f=l.map(([S,T,x,M,E])=>{let C=d.skeleton.getBoneByName(S),D=d.skeleton.getBoneByName(T);if(!C||!D)return null;let P=d.worldToLocal(C.getWorldPosition(new I)),R=d.worldToLocal(D.getWorldPosition(new I)).sub(P).normalize();return{origin:P,direction:R,width:x*e,period:M*e,amplitude:E*e}}).filter(Boolean);if(f.length!==l.length)continue;let{position:g,normal:y}=d.geometry.attributes,m=t&&JSON.stringify([t,h,e,g.count]),p=m&&zs.get(m);if(p){zs.delete(m),zs.set(m,p),g.array.set(p.positions),y.array.set(p.normals),g.needsUpdate=y.needsUpdate=!0;continue}let b=S=>{let T=0;for(let{origin:x,direction:M,width:E,period:C,amplitude:D}of f){o.subVectors(S,x);let P=o.dot(M);if(Math.abs(P)>E*2.4)continue;a.copy(o).addScaledVector(M,-P);let R=a.length()/E,N=Math.exp(-1.7*(P/E)**2-.26*R**2),U=P/C+a.z/E*.29+a.y/E*.19,F=.5+.5*Math.cos(U*2*Math.PI);T+=D*N*(F**3-.32)}return T},v=e*7e-4,_=performance.now();for(let S=0;S<g.count;S++){t&&S%128===0&&performance.now()-_>=3&&(globalThis.scheduler?.yield?await globalThis.scheduler.yield():await new Promise(x=>setTimeout(x,0)),_=performance.now()),s.fromBufferAttribute(g,S),r.fromBufferAttribute(y,S);let T=b(s);for(let x=0;x<3;x++){let M=s.getComponent(x),E=b(n.copy(s).setComponent(x,M+v)),C=b(n.copy(s).setComponent(x,M-v));c.setComponent(x,(E-C)/(2*v))}n.copy(s).addScaledVector(r,T),g.setXYZ(S,n.x,n.y,n.z),c.addScaledVector(r,-c.dot(r)),r.sub(c).normalize(),y.setXYZ(S,r.x,r.y,r.z)}g.needsUpdate=!0,y.needsUpdate=!0;let w=g.array.byteLength+y.array.byteLength;if(m&&w<=Vg&&!zs.has(m)){for(;gf+w>Vg;){let S=zs.keys().next().value;gf-=zs.get(S).bytes,zs.delete(S)}zs.set(m,{positions:g.array.slice(),normals:y.array.slice(),bytes:w}),gf+=w}}}var zs=new Map,Vg=8*1024*1024,gf=0;var cS=[{name:"Idle",start:0,end:30},{name:"Attack",start:30,end:60},{name:"Fall",start:60,end:90,once:!0},{name:"Locomotion",start:90,end:120}],lS=[{id:"quaternius",credit:"Quaternius",source:"https://quaternius.itch.io/animated-lowpoly-dinosaurs",taxa:["Apatosaurus","Parasaurolophus","Stegosaurus","Triceratops","Tyrannosaurus rex","Velociraptor"]},{id:"gobkit",credit:"Gobkit",source:"https://gobkit.itch.io/gobkit-free-dinosaur-pack",ranges:cS,taxa:["Ankylosaurus","Carnotaurus","Oviraptor","Pachycephalosaurus","Plesiosaurus","Spinosaurus"]}],uS=[["Alamosaurus","alamosaurus"],["Apatosaurus","apatosaurus",1.36],["Amargasaurus","amargasaurus-dinosaur"],["Argentinosaurus","argentinosaurus"],["Brachiosaurus","brachiosaurus"],["Brontosaurus","brontosaurus-dinosaur"],["Camarasaurus","camarasaurus"],["Diplodocus","diplodocus"],["Dreadnoughtus","dreadnoughtus"],["Mamenchisaurus","mamenchisaurus"],["Nigersaurus","nigersaurus"],["Patagotitan","patagotitan"],["Saltasaurus","saltasaurus",1.36],["Supersaurus","supersaurus",1.36],["Plateosaurus","plateosaurus",1.36],["Albertosaurus","albertosaurus"],["Baryonyx","baryonyx"],["Carcharodontosaurus","carcharodontosaurus"],["Ceratosaurus","ceratosaurus-dinosaur"],["Coelophysis","coelophysis"],["Dilophosaurus","dilophosaurus"],["Giganotosaurus","giganotosaurus"],["Gorgosaurus","gorgosaurus"],["Guanlong","guanlong"],["Herrerasaurus","herrerasaurus"],["Majungasaurus","majungasaurus"],["Yutyrannus","yutyrannus"],["Allosaurus","allosaurus",1.68],["Carnotaurus","carnotaurus",1.46],["Cryolophosaurus","cryolophosaurus"],["Daspletosaurus","daspletosaurus"],["Deinonychus","deinonychus",1.85],["Eoraptor","eoraptor"],["Mapusaurus","mapusaurus",1.7],["Ornitholestes","ornitholestes"],["Spinosaurus","spinosaurus",1.55],["Suchomimus","suchomimus-dinosaur"],["Tarbosaurus","tarbosaurus"],["Tyrannosaurus rex","tyrannosaurus-rex",1.3],["Utahraptor","utahraptor-dinosaur"],["Archaeopteryx","archaeopteryx",1.22],["Microraptor","microraptor",1.22],["Nanotyrannus","nanotyrannus",1.36],["Velociraptor","feathered-velociraptor",1.36],["Deinocheirus","deinocheirus",1.36],["Gigantoraptor","gigantoraptor",1.36],["Heterodontosaurus","heterodontosaurus",1.36],["Hypsilophodon","hypsilophodon",1.36],["Ornithomimus","ornithomimus",1.36],["Oviraptor","oviraptor-dinosaur",1.36],["Pachycephalosaurus","pachycephalosaurus",1.36],["Sinosauropteryx","sinosauropteryx",1.36],["Struthiomimus","struthiomimus",1.36],["Therizinosaurus","therizinosaurus",1.36]].map(([i,e,t])=>({...xf(i,e),cameraAzimuth:t})),hS=[["Ankylosaurus","ankylosaurus"],["Centrosaurus","centrosaurus"],["Chasmosaurus","chasmosaurus"],["Euoplocephalus","euoplocephalus"],["Kentrosaurus","kentrosaurus-dinosaur"],["Kosmoceratops","kosmoceratops"],["Nodosaurus","nodosaurus"],["Pachyrhinosaurus","pachyrhinosaurus"],["Pentaceratops","pentaceratops"],["Polacanthus","polacanthus"],["Protoceratops","protoceratops-dinosaur"],["Scelidosaurus","scelidosaurus"],["Stegosaurus","stegosaurus"],["Styracosaurus","styracosaurus"],["Torosaurus","torosaurus"],["Triceratops","triceratops"],["Tuojiangosaurus","tuojiangosaurus"],["Camptosaurus","camptosaurus"],["Corythosaurus","corythosaurus-dinosaur"],["Einiosaurus","einiosaurus"],["Olorotitan","olorotitan"],["Psittacosaurus","psittacosaurus"],["Edmontosaurus","edmontosaurus"],["Hadrosaurus","hadrosaurus"],["Iguanodon","iguanodon"],["Lambeosaurus","lambeosaurus"],["Maiasaura","maiasaura-dinosaur"],["Parasaurolophus","parasaurolophus"],["Saurolophus","saurolophus"],["Shantungosaurus","shantungosaurus"],["Tsintaosaurus","tsintaosaurus"]].map(([i,e])=>({...xf(i,e),cameraAzimuth:1.38,cameraDistance:4.15})),dS=[["Elasmosaurus","elasmosaurus",4.75],["Ichthyosaurus","ichthyosaurus"],["Kronosaurus","kronosaurus"],["Liopleurodon","liopleurodon-marine-reptile"],["Mosasaurus","mosasaurus"],["Plesiosaurus","plesiosaurus"],["Pliosaurus","pliosaurus"],["Shonisaurus","shonisaurus"],["Tylosaurus","tylosaurus"]].map(([i,e,t=4.05])=>({...xf(i,e," \xB7 marine reptile"),marine:!0,cameraAzimuth:1.33,cameraDistance:t})),fn=i=>"https://www.nhm.ac.uk/discover/dino-directory/"+i+".html",fS=[["Anzu","https://doi.org/10.1371/journal.pone.0092022",1.34],["Bambiraptor","https://www.amnh.org/exhibitions/dinosaurs-ancient-fossils/bambiraptor",1.34],["Dromaeosaurus","https://open-paleo.org/genus/dromaeosaurus/",1.34],["Acristavus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4641681/",1.32],["Altirhinus","https://doi.org/10.1371/journal.pone.0045712",1.32],["Amurosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC3724916/",1.32],["Arenysaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC3724916/",1.32],["Augustynolophus","https://open-paleo.org/genus/augustynolophus/",1.32],["Bactrosaurus","https://doi.org/10.1371/journal.pone.0045712",1.32],["Brachylophosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4641681/",1.32],["Eolambia","https://doi.org/10.1371/journal.pone.0045712",1.32],["Fukuisaurus","https://doi.org/10.1371/journal.pone.0176896",1.32],["Gryposaurus","https://doi.org/10.1111/j.1096-3642.2007.00349.x",1.32],["Hypacrosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC3724916/",1.32],["Kerberosaurus","https://open-paleo.org/genus/kerberosaurus/",1.32],["Kritosaurus","https://open-paleo.org/genus/kritosaurus/",1.32],["Lurdusaurus","https://www.nhm.ac.uk/discover/dino-directory/lurdusaurus.html",1.32],["Mantellisaurus","https://doi.org/10.1371/journal.pone.0045712",1.32],["Muttaburrasaurus","https://open-paleo.org/genus/muttaburrasaurus/",1.32],["Ouranosaurus","https://open-paleo.org/reference/bertozzo2017a/",1.32],["Probactrosaurus","https://doi.org/10.1371/journal.pone.0045712",1.32],["Prosaurolophus","https://open-paleo.org/genus/prosaurolophus/",1.32],["Telmatosaurus","https://open-paleo.org/genus/telmatosaurus/",1.32],["Tethyshadros","https://doi.org/10.13130/2039-4942/14075",1.32],["Wulagasaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC3724916/",1.32],["Anabisetia","https://open-paleo.org/genus/anabisetia/",1.32],["Changchunsaurus","https://open-paleo.org/genus/changchunsaurus/",1.32],["Dryosaurus","https://open-paleo.org/genus/dryosaurus/",1.32],["Dysalotosaurus","https://open-paleo.org/genus/dysalotosaurus/",1.32],["Gasparinisaura","https://open-paleo.org/genus/gasparinisaura/",1.32],["Gideonmantellia","https://open-paleo.org/genus/gideonmantellia/",1.32],["Haya","https://open-paleo.org/genus/haya/",1.32],["Homalocephale","https://pmc.ncbi.nlm.nih.gov/articles/PMC3260247/",1.32],["Jeholosaurus","https://open-paleo.org/genus/jeholosaurus/",1.32],["Kulindadromeus","https://doi.org/10.7717/peerj.6239",1.32],["Lesothosaurus","https://open-paleo.org/genus/lesothosaurus/",1.32],["Orodromeus","https://pmc.ncbi.nlm.nih.gov/articles/PMC2176205/",1.32],["Oryctodromeus","https://pmc.ncbi.nlm.nih.gov/articles/PMC2176205/",1.32],["Parksosaurus","https://open-paleo.org/genus/parksosaurus/",1.32],["Prenocephale","https://pmc.ncbi.nlm.nih.gov/articles/PMC3260247/",1.32],["Rhabdodon","https://open-paleo.org/genus/rhabdodon/",1.32],["Stegoceras","https://pmc.ncbi.nlm.nih.gov/articles/PMC3126802/",1.32],["Talenkauen","https://open-paleo.org/genus/talenkauen/",1.32],["Thescelosaurus","https://open-paleo.org/genus/thescelosaurus/",1.32],["Zalmoxes","https://open-paleo.org/genus/zalmoxes/",1.32],["Acrocanthosaurus",fn("acrocanthosaurus"),1.34],["Afrovenator",fn("afrovenator"),1.34],["Alioramus","https://www.biodiversitylibrary.org/page/62194637",1.34],["Aucasaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC6021374/",1.34],["Australovenator","https://museum.wa.gov.au/explore/dinosaur-discovery/australovenator/index.html",1.34],["Concavenator","https://pubmed.ncbi.nlm.nih.gov/20829793/",1.34],["Deltadromeus","https://repository.si.edu/bitstream/handle/10088/7641/paleo_Carrano_Sampson_08a.pdf",1.34],["Eocarcharia","https://doi.org/10.4202/app.2008.0102",1.34],["Eotyrannus","https://doi.org/10.7717/peerj.12727",1.34],["Elaphrosaurus",fn("elaphrosaurus"),1.34],["Limusaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC6021374/",1.34],["Lythronax","https://doi.org/10.1371/journal.pone.0079420",1.34],["Maip","https://doi.org/10.1038/s41598-022-09272-z",1.34],["Masiakasaurus","https://www.nature.com/articles/35054046",1.34],["Megalosaurus",fn("megalosaurus"),1.34],["Megaraptor","https://doi.org/10.1098/rspb.2008.0504",1.34],["Monolophosaurus","https://doi.org/10.1111/j.1096-3642.2009.00563.x",1.34],["Neovenator",fn("neovenator"),1.34],["Pelecanimimus","https://academic.oup.com/zoolinnean/article-abstract/194/2/553/6271061",1.34],["Proceratosaurus","https://doi.org/10.1111/j.1096-3642.2009.00591.x",1.34],["Rajasaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC6021374/",1.34],["Rugops","https://pmc.ncbi.nlm.nih.gov/articles/PMC8930818/",1.34],["Sinraptor",fn("sinraptor"),1.34],["Skorpiovenator","https://pmc.ncbi.nlm.nih.gov/articles/PMC8930818/",1.34],["Teratophoneus","https://doi.org/10.1371/journal.pone.0079420",1.34],["Torvosaurus","https://doi.org/10.1371/journal.pone.0088905",1.34],["Yangchuanosaurus",fn("yangchuanosaurus"),1.34],["Borealopelta","https://doi.org/10.1016/j.cub.2017.06.071",1.28],["Dacentrurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",1.28],["Edmontonia",fn("edmontonia"),1.28],["Gargoyleosaurus",fn("gargoyleosaurus"),1.28],["Gastonia",fn("gastonia"),1.28],["Gigantspinosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",1.28],["Hesperosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",1.28],["Huayangosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",1.28],["Hungarosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC7936564/",1.28],["Kunbarrasaurus","https://doi.org/10.7717/peerj.1475",1.28],["Minmi","https://australian.museum/learn/dinosaurs/fact-sheets/minmi-paravertebra/",1.28],["Pinacosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4580109/",1.28],["Saichania","https://doi.org/10.1002/ar.25205",1.28],["Sauropelta",fn("sauropelta"),1.28],["Scolosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4580109/",1.28],["Tarchia","https://doi.org/10.1002/ar.25205",1.28],["Wuerhosaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4605687/",1.28],["Zuul","https://www.rom.on.ca/collections-research/rom-research/zuul-destroyer-shins",1.28],["Ampelosaurus",fn("ampelosaurus"),1.35],["Bajadasaurus","https://doi.org/10.1038/s41598-018-37943-3",1.35],["Cetiosaurus",fn("cetiosaurus"),1.35],["Diamantinasaurus","https://pmc.ncbi.nlm.nih.gov/articles/PMC10090887/",1.35],["Dicraeosaurus",fn("dicraeosaurus"),1.35],["Europasaurus","https://www.nature.com/articles/nature04633",1.35],["Giraffatitan","https://www.museumfuernaturkunde.berlin/forschung/projekte/forschung-und-verantwortung/",1.35],["Isisaurus",fn("isisaurus"),1.35],["Jobaria",fn("jobaria"),1.35],["Malawisaurus",fn("malawisaurus"),1.35],["Omeisaurus",fn("omeisaurus"),1.35],["Rapetosaurus","https://www.nature.com/articles/ncomms1578",1.35],["Shunosaurus",fn("shunosaurus"),1.35],["Agujaceratops","https://doi.org/10.1371/journal.pone.0012292"],["Anchiceratops","https://pmc.ncbi.nlm.nih.gov/articles/PMC7278894/"],["Arrhinoceratops","https://academic.oup.com/zoolinnean/article-abstract/175/4/910/2449802"],["Coahuilaceratops","https://www.eurekalert.org/news-releases/645354"],["Eotriceratops","https://doi.org/10.1139/e07-011"],["Regaliceratops","https://nhmu.utah.edu/sites/default/files/trail-resource/New%20Horned%20Dinosaur%20.pdf"],["Spiclypeus","https://pmc.ncbi.nlm.nih.gov/articles/PMC4871577/"],["Utahceratops","https://pmc.ncbi.nlm.nih.gov/articles/PMC2929175/"],["Vagaceratops","https://pmc.ncbi.nlm.nih.gov/articles/PMC2929175/"],["Albertaceratops","https://www.nhm.ac.uk/discover/dino-directory/albertaceratops.html"],["Diabloceratops","https://nhmu.utah.edu/diabloceratops-eatoni"],["Medusaceratops","https://doi.org/10.1017/jpa.2017.62"],["Nasutoceratops","https://pmc.ncbi.nlm.nih.gov/articles/PMC3730592/"],["Sinoceratops","https://peerj.com/articles/17224/"],["Wendiceratops","https://doi.org/10.1371/journal.pone.0130007"]].map(([i,e,t=1.01])=>({taxon:i,source:e,label:i+" \xB7 animated reconstruction",credit:"Astrarium reconstruction \xB7 anatomy reference",file:"./animated/"+i.toLowerCase()+"-atlas.glb",cameraAzimuth:t,cameraDistance:4.38,animated:!0}));function xf(i,e,t=""){return{taxon:i,label:i+t+" \xB7 textured animation",file:"./animated/"+e+"-atlas.glb",credit:"Mint mesh \xB7 Astrarium rig and animation",source:"https://mint.gg/free-3d-models/"+e,animated:!0}}var Sr=lS.flatMap(i=>i.taxa.map(e=>({taxon:e,label:e+(e==="Plesiosaurus"?" \xB7 marine reptile":"")+" \xB7 animated",file:"./animated/"+e.toLowerCase().replaceAll(" ","-")+"-"+i.id+".glb",credit:i.credit,source:i.source,ranges:i.ranges,animated:!0}))).concat(uS,hS,fS,dS);var ka=[{id:"canopy",name:"Canopy Basin",marker:"C",x:-248,z:-36,color:"#d8e39e",description:"A broad forest basin with high canopy, wooded cover, and browsing clearings.",taxa:["Alamosaurus","Amargasaurus","Apatosaurus","Argentinosaurus","Brachiosaurus","Brontosaurus","Camarasaurus","Diplodocus","Dreadnoughtus","Mamenchisaurus","Nigersaurus","Patagotitan","Therizinosaurus","Heterodontosaurus","Hypsilophodon","Saltasaurus","Supersaurus","Plateosaurus","Ampelosaurus","Bajadasaurus","Cetiosaurus","Diamantinasaurus","Dicraeosaurus","Europasaurus","Giraffatitan","Isisaurus","Jobaria","Malawisaurus","Omeisaurus","Rapetosaurus","Shunosaurus","Anabisetia","Changchunsaurus","Dryosaurus","Dysalotosaurus","Gasparinisaura","Gideonmantellia","Haya","Jeholosaurus","Kulindadromeus","Lesothosaurus","Orodromeus","Oryctodromeus","Parksosaurus","Rhabdodon","Talenkauen","Thescelosaurus","Zalmoxes"]},{id:"ridge",name:"Raptor Ridge",marker:"R",x:136,z:-264,color:"#e9ac7d",description:"Raised scrubland with rocky perches and shaded cover for feathered dinosaurs and smaller hunters.",taxa:["Coelophysis","Dilophosaurus","Guanlong","Herrerasaurus","Oviraptor","Velociraptor","Deinonychus","Eoraptor","Ornitholestes","Utahraptor","Sinosauropteryx","Archaeopteryx","Microraptor","Deltadromeus","Eotyrannus","Elaphrosaurus","Limusaurus","Masiakasaurus","Pelecanimimus","Proceratosaurus","Anzu","Bambiraptor","Dromaeosaurus"]},{id:"plains",name:"Fern Plains",marker:"F",x:-63,z:-62,color:"#d5de90",description:"Open fern meadow with room for horned, armored, and herd-forming dinosaurs.",taxa:["Ankylosaurus","Centrosaurus","Chasmosaurus","Euoplocephalus","Kentrosaurus","Kosmoceratops","Nodosaurus","Pachycephalosaurus","Pachyrhinosaurus","Parasaurolophus","Pentaceratops","Polacanthus","Protoceratops","Scelidosaurus","Stegosaurus","Styracosaurus","Torosaurus","Triceratops","Tuojiangosaurus","Corythosaurus","Edmontosaurus","Hadrosaurus","Iguanodon","Lambeosaurus","Maiasaura","Saurolophus","Shantungosaurus","Tsintaosaurus","Gigantoraptor","Ornithomimus","Struthiomimus","Camptosaurus","Einiosaurus","Olorotitan","Psittacosaurus","Albertaceratops","Diabloceratops","Medusaceratops","Nasutoceratops","Sinoceratops","Wendiceratops","Agujaceratops","Anchiceratops","Arrhinoceratops","Coahuilaceratops","Eotriceratops","Regaliceratops","Spiclypeus","Utahceratops","Vagaceratops","Borealopelta","Dacentrurus","Edmontonia","Gargoyleosaurus","Gastonia","Gigantspinosaurus","Hesperosaurus","Huayangosaurus","Hungarosaurus","Kunbarrasaurus","Minmi","Pinacosaurus","Saichania","Sauropelta","Scolosaurus","Tarchia","Wuerhosaurus","Zuul","Acristavus","Altirhinus","Amurosaurus","Arenysaurus","Augustynolophus","Bactrosaurus","Brachylophosaurus","Eolambia","Fukuisaurus","Gryposaurus","Hypacrosaurus","Kerberosaurus","Kritosaurus","Mantellisaurus","Muttaburrasaurus","Probactrosaurus","Prosaurolophus","Telmatosaurus","Tethyshadros","Wulagasaurus","Homalocephale","Prenocephale","Stegoceras"]},{id:"river",name:"Delta Marsh",marker:"D",x:159,z:121,color:"#9bdabc",description:"A winding river, muddy banks, and quiet shallows for fish-eaters and wetland foragers.",taxa:["Baryonyx","Spinosaurus","Suchomimus","Deinocheirus","Australovenator","Lurdusaurus","Ouranosaurus"]},{id:"bluff",name:"Basalt Bluff",marker:"B",x:93,z:11,color:"#e8af8e",description:"Rocky slopes and wooded valleys for the park\u2019s large land predators.",taxa:["Albertosaurus","Carnotaurus","Carcharodontosaurus","Ceratosaurus","Giganotosaurus","Gorgosaurus","Majungasaurus","Tyrannosaurus rex","Yutyrannus","Allosaurus","Cryolophosaurus","Daspletosaurus","Mapusaurus","Tarbosaurus","Nanotyrannus","Acrocanthosaurus","Afrovenator","Alioramus","Aucasaurus","Concavenator","Eocarcharia","Lythronax","Maip","Megalosaurus","Megaraptor","Monolophosaurus","Neovenator","Rajasaurus","Rugops","Sinraptor","Skorpiovenator","Teratophoneus","Torvosaurus","Yangchuanosaurus"]},{id:"lagoon",name:"Kelp Lagoon",marker:"K",x:306,z:246,color:"#9ad8df",description:"A protected coastal habitat for the park\u2019s marine reptiles.",taxa:Sr.filter(i=>i.marine).map(i=>i.taxon),marine:!0},{id:"reserve",name:"South Reserve",marker:"S",x:-57,z:328,color:"#f4d492",description:"New arrivals can be explored here as the island roster grows.",taxa:[]}];var wt=2,jt=Math.round(102*wt/1.28),Jg=jt*4+1,Rf=(i,e)=>dn(i/wt,e/wt),Ga=Pn+1,_f=new Float64Array(Ga*Ga).fill(NaN);function pS(i,e){let t=Math.round((i+Yt*.5)*Pn/Yt),n=Math.round((e+Yt*.5)*Pn/Yt);if(t<0||t>=Ga||n<0||n>=Ga)return dn(i,e);let s=n*Ga+t;return Number.isNaN(_f[s])&&(_f[s]=dn(i,e)),_f[s]}var Hs=(i,e)=>St(i/wt,e/wt,pS),Cf=(i,e)=>((i/wt-Se.x)/Se.rx)**2+((e/wt-Se.z)/Se.rz)**2,$g=[[-438,84,344],[-370,62,280],[-282,34,194],[-280,24,96],[-298,18,23],[-269,13,-41],[-208,14,-67],[-139,16,-57],[-66,14,-60],[0,15,-94],[49,18,-169],[113,16,-218],[174,15,-205],[182,18,-142],[129,17,-73],[111,15,-18],[96,14,43],[132,15,97],[154,17,140],[103,17,157],[63,12,142],[33,10.6,127],[0,10.4,116],[-37,10.3,112],[-72,13,99],[-120,21,65],[-160,39,-4],[-161,55,-90],[-144,75,-152],[-109,101,-207],[-62,123,-248]],jn=new qt($g.map(([i,e,t],n)=>new I(i*wt,n>=21&&n<=24?e:Math.max(n<2?e:0,dn(i,t)+e),t*wt)));jn.arcLengthDivisions=($g.length-1)*64;var Ef=jn.getLengths(),mS=Ef[Ef.length-1],wr=i=>Ef[i*64]/mS,Pf=[["canopy",4,7],["plains",7,10],["ridge",10,14],["bluff",14,17],["river",17,20],["lagoon",21,24]];function Qg(){let i=Pf.map(([e,t])=>({id:e,name:ka.find(n=>n.id===e).name,start:Math.floor(wr(t)*jt)}));return[{name:"Pacific approach",start:0},...i,{id:"volcano",name:"Northern volcano",start:Math.floor(wr(26)*jt)}]}var e0=new ue(...yr[0]).multiplyScalar(wt),yf=new ue(...yr[1]).multiplyScalar(wt).sub(e0),gS=Math.max(...yr.map(i=>St(...i)))+2.5,vf=new ue;function Mf(i,e){vf.set(i.x,i.z).sub(e0);let t=Kt(vf.dot(yf)/yf.lengthSq(),0,1),n=vf.addScaledVector(yf,-t).length(),s=1-Me.smoothstep(n,13,58);i.y+=Math.max(0,gS+e-i.y)*s}var bf=new I,Wg=24,Au=(()=>{let i=jt*Wg+1,e=new Float32Array(i);for(let n=0;n<i;n++){let s=jn.getPointAt(n/(i-1)),r=-1/0;for(let o=-7;o<=7;o+=1.4)for(let a=-7;a<=7;a+=1.4)Math.hypot(a,o)>7.25||(r=Math.max(r,Hs(s.x+a,s.z+o)));e[n]=Math.max(0,r+4.25-s.y)}let t=Math.round(Wg*1.25);return e.map((n,s)=>{for(let r=-t;r<=t;r++){let o=e[s+r]??0,a=1-Me.smoothstep(Math.abs(r),0,t);n=Math.max(n,o*a)}return n})})();function Xg(i){let e=jn.getPointAt(i),t=i*(Au.length-1),n=Math.floor(t);return e.y+=Me.lerp(Au[n],Au[n+1]??Au[n],t-n),e}function If(i,e,t){let n=Kt(i/jt,0,1),s=Xg(n),r=jn.getTangentAt(n),o=Xg(Kt(n-.013*102/jt,0,1)),a=new I(r.x,0,r.z).normalize(),c=new I(a.z,0,-a.x);Mf(s,10),Mf(o,10),t.position.copy(s);let l=Cf(s.x,s.z)<.96,u=l?1-Me.smoothstep(s.y,14,22):0;e.position.copy(o).addScaledVector(a,-5-5*(1-u)).addScaledVector(c,4),e.position.y=Me.lerp(o.y+6.5,s.y+.25,u);let h=Hs(e.position.x,e.position.z);e.position.y=Math.max(e.position.y,h+Me.lerp(4,1.2,u)),Mf(e.position,6),bf.copy(s).addScaledVector(a,13),bf.y=s.y-Me.lerp(8,3.2,u),e.lookAt(bf);let d=jn.getTangentAt(Kt(n+.007*102/jt,0,1)),f=Kt(a.x*d.z-a.z*d.x,-.23,.23);return t.rotation.set(.065*r.y,Math.atan2(-r.z,r.x),f,"YXZ"),l&&e.position.y<Se.y}var Tf=["Archaeopteryx","Microraptor"],qg=new I,Sf=new I,Va=new I;function t0(i,e,t){let n=i.phase+(e-i.encounter)*i.rate;return t.x=i.x+i.rx*Math.cos(n),t.z=i.z+i.rz*Math.sin(n),n}function n0(i,e,t,n){let s=i.altitude+2.8*Math.sin(e*2+i.phase),r=Rf(t,n)+11,o=s-r;return r+.5*(o+Math.sqrt(o*o+9))}function Ru(i,e,t){let n=t0(i,e,t);return t.y=n0(i,n,t.x,t.z),t}var wf=(i,e)=>(i.x-e.x)**2+(i.z-e.z)**2;function xS(){let i=new Nt(46,1.7777777777777777,1,5600),e=new ke,t=Array.from({length:Jg},(a,c)=>{let l=c*.25;return If(l,i,e),i.updateMatrixWorld(),{time:l,eye:i.position.clone(),ship:e.position.clone(),projection:new Fe().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)}}),n=[],s=[],r=new I,o=new I;for(let[a,c]of[21,43,94].map(l=>Math.round(l*jt/102)).entries()){let l=t[c*4],u=jn.getTangentAt(c/jt),h=new I(u.z,0,-u.x).normalize(),d=new I(-h.z,0,h.x);for(let f=0;f<3;f++){let g=a*3+f,y=Tf[(a+f)%Tf.length],m=Sr.find(b=>b.taxon===y),p;for(let b=0;b<120;b++){let v=30+24*j(g,104+b),_=22+18*j(g,208+b),w=2*Math.PI*j(g,303+b),S=15+24*j(g,401+b),T=25+38*j(g,501+b),x=j(g,601+b)<.5?-1:1,M={model:m,encounter:c,rx:v,rz:_,phase:w,rate:(.13+.055*j(g,702+b))*x,size:2.5+j(g,23)*1.1,pace:1.05+.35*j(g,38),x:l.eye.x+d.x*T+h.x*S*x-v*Math.cos(w),z:l.eye.z+d.z*T+h.z*S*x-_*Math.sin(w),altitude:l.eye.y-11+12*j(g,805+b)},E=0,C=1/0,D=!0;for(let R=0;R<t.length;R++){let N=t[R],U=t0(M,N.time,r),F=wf(r,N.ship)<13**2,H=wf(r,N.eye),B=Math.abs(N.time-c)<=4&&H<=80**2,k=s.filter(q=>wf(r,q[R])<6**2);if(!F&&H>=8**2&&!B&&!k.length)continue;if(r.y=n0(M,U,r.x,r.z),F&&r.distanceToSquared(N.ship)<13**2||r.distanceToSquared(N.eye)<8**2||k.some(q=>r.distanceToSquared(q[R])<6**2)){D=!1;break}if(!B)continue;let W=r.distanceTo(N.eye);W>80||(o.copy(r).applyMatrix4(N.projection),Math.abs(o.x)<.84&&Math.abs(o.y)<.84&&Math.abs(o.z)<1&&(E+=.25,C=Math.min(C,W)))}let P=E*10-C*.35;D&&E>1&&(!p||P>p.score)&&(p={...M,score:P})}if(!p)throw new Error(`No aerial route near ${c}s for ${y}`);n.push(p),s.push(t.map(({time:b})=>Ru(p,b,new I)))}}return n}var _S=new Set(["Elasmosaurus","Kronosaurus","Liopleurodon","Plesiosaurus","Pliosaurus"]),qi=new I,Yg=new I,yS=new I(1,0,0),Kg=new Tt,Zg=new Tt,jg=new Tt;function vS(i,e,t,n){if(e.length){i.updateWorldMatrix(!0,!0),i.getWorldQuaternion(Kg);for(let[s,r]of e)s.parent.getWorldQuaternion(Zg).invert(),Yg.copy(yS).applyQuaternion(Kg).applyQuaternion(Zg),jg.setFromAxisAngle(Yg,r*(1+.08*Math.sin(t*1.22+n))),s.quaternion.premultiply(jg),s.updateWorldMatrix(!1,!0)}}function Af(i,e,t){let{orbit:n}=i,r=(e-n.encounter)*n.rate,o=n.phase+r+.14*Math.sin(r),a=n.rx*Math.cos(o),c=n.rz*Math.sin(o),l=i.x+a*n.cos-c*n.sin,u=i.z+a*n.sin+c*n.cos,h=Hs(l,u),d=n.depth+.28*Math.sin(o*2+n.phase);return t.set(l,Math.max(h+n.keel,Se.y-d),u)}function MS(i,e,t,n,s){let r=[],o=new I,a=new I,c=new I,l=[];for(let[u,h]of i.entries()){let d=4+j(u,16)*5,f=h==="Elasmosaurus"?1.96:h==="Plesiosaurus"?2.58:2.68,g=h==="Elasmosaurus"?3.98:h==="Plesiosaurus"?2.67:1.45,y;for(let m=0;m<255;m++){let p=Kt((u+.5)/i.length+(j(u,m+128)-.5)*.39,.04,.96),b=Me.lerp(wr(e),wr(t),p),v=jn.getPointAt(b),_=jn.getTangentAt(b),w=new I(_.z,0,-_.x).normalize(),S=j(u,m+515)<.5?-1:1,T=S*(17+j(u,m+243)*25),x=j(u,m+74)*Math.PI*2,M=Math.atan2(_.z,_.x)+(j(u,m+618)-.5)*2.4,E={phase:x,rx:11+j(u,m+41)*11,rz:8+j(u,m+166)*6,rate:(.12+j(u,m+613)*.067)*S,encounter:b*jt,cos:Math.cos(M),sin:Math.sin(M),depth:f+j(u,m+374)*.82,keel:g},C=E.rx*Math.cos(x),D=E.rz*Math.sin(x),P={model:s.get(h),marine:!0,size:d,orbit:E,x:v.x+w.x*T-C*E.cos+D*E.sin,z:v.z+w.z*T-C*E.sin-D*E.cos,phase:j(u,353)*Math.PI*2,pace:(_S.has(h)?.73:1.03)+j(u,27)*.32},R=[],N=!0,U=1/0,F=0;for(let[B,k]of n.entries()){if(Af(P,B*.25,o),o.y>Se.y-.84||Cf(o.x,o.z)>.89||o.distanceToSquared(k.ship)<(8+d*.61)**2||o.distanceToSquared(k.position)<(3+d*.63)**2){N=!1;break}for(let[q,Z]of r.entries())if(a.copy(l[q][B]),o.distanceToSquared(a)<((d+Z.size)*.53+1)**2){N=!1;break}if(!N)break;if(R.push(o.clone()),!k.submerged)continue;let W=o.distanceTo(k.position);W>64||(c.copy(o).applyMatrix4(k.matrix),Math.abs(c.x)<.94&&Math.abs(c.y)<.91&&Math.abs(c.z)<1&&(U=Math.min(U,W),F+=.25))}let H=F*9-U*.42+Math.min(E.rx,16)*.16;N&&F>=.75&&(!y||H>y.score)&&(y={avatar:P,score:H,samples:R})}if(!y)throw new Error(`No clear swim route for ${h}`);r.push(y.avatar),l.push(y.samples)}return r}function bS(){let i=new Nt(46,1.7777777777777777,1,5600),e=new ke,t=new Fe,n=new I,s=Array.from({length:Jg},(o,a)=>{let c=If(a*.25,i,e);return i.updateMatrixWorld(),{submerged:c,matrix:t.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).clone(),position:i.position.clone(),ship:e.position.clone()}}),r=new Map(Sr.map(o=>[o.taxon,o]));return Pf.flatMap(([o,a,c],l)=>{let{taxa:u,marine:h}=ka.find(f=>f.id===o);if(h)return MS(u,a,c,s,r);let d=[];for(let[f,g]of u.entries()){if(g==="Brachiosaurus"){d.push({x:ai.x,z:ai.z,heading:0,model:r.get(g),marine:!1,browsing:!0,size:ai.length,phase:0,pace:.24});continue}let y=o==="canopy"?7+j(f,7)*9:5+j(f,9)*6,m=(f+.5)/u.length,p;for(let b=0;b<52;b++){let v=Kt(m+(j(f,b+41)-.5)*.18,.015,.985),_=Me.lerp(wr(a),wr(c),v),w=jn.getPointAt(_),S=jn.getTangentAt(_),T=new I(S.z,0,-S.x).normalize(),x=j(f,b+113)<.5?-1:1,M=f%3===0?16+j(f,b+211)*18:(16+j(f,b+211)*62)*wt,E=w.x+T.x*M*x,C=w.z+T.z*M*x,D=Rf(E,C),P=Math.min(52,...d.map(ge=>Math.hypot(E-ge.x,C-ge.z)-(ge.size+y)*.45)),R=Math.max(0,13-D)*9+Math.max(0,D-w.y+4)*3+Math.max(0,9-Zn(E/wt,C/wt))*4,N=Hs(E,C),U=new I(E,N+y*.2,C),F=y*.66+5.5,H=N-1.5,B=N+y+2.5,k=(ge,de,Re)=>ge.y>=H-Re&&ge.y<=B+Re&&Math.abs(ge.x-E)<F+de&&Math.abs(ge.z-C)<F+de;if(s.some(ge=>k(ge.ship,7.1,5.7)||k(ge.position,1.1,1.1)))continue;let W,q=-1/0;for(let[ge,de]of s.entries()){let Re=U.distanceToSquared(de.position);if(de.submerged||Re>105**2||(n.copy(U).applyMatrix4(de.matrix),Math.abs(n.x)>=.84||Math.abs(n.y)>=.89||Math.abs(n.z)>=1))continue;let ee=1-Math.abs(Math.abs(n.x)-.48)-Math.abs(n.y)*.45-Re/11025;ee>q&&(q=ee,W=ge*.25)}let Z=P-R-M*.075+(W===void 0?-75:q*28);(!p||Z>p.score)&&(p={x:E,z:C,viewTime:W,score:Z,heading:Math.atan2(T.x*x,T.z*x)})}if(!p)throw new Error(`No clear habitat position for ${g}`);d.push({...p,model:r.get(g),marine:h,size:y,pace:.55+j(f,109)*.65,phase:j(f,181+l)*Math.PI*2})}return d})}function SS(i,e,t,n,s){let r=e.getSize(new I),o=1/Math.max(r.x,r.y,r.z);i.alphaHash=!0,i.customProgramCacheKey=()=>`resident-skin-${t}-${n}`,i.onBeforeCompile=a=>{a.uniforms.skinScale={value:o},a.uniforms.residentVisibility=s,t&&(a.uniforms.marineBodyHeight={value:new ue(e.min.y+r.y*.23,e.min.y+r.y*.51)}),a.vertexShader=`varying vec3 vSkinPoint; varying vec3 vSkinNormal;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSkinPoint=position; vSkinNormal=normal;`),!t&&!n&&(a.fragmentShader=a.fragmentShader.replace("#include <lights_physical_pars_fragment>",`
        #include <lights_physical_pars_fragment>
        void RE_Direct_Skin(IncidentLight light, vec3 point, vec3 normal, vec3 eye,
            vec3 clearcoatNormal, PhysicalMaterial skin, inout ReflectedLight reflected) {
          RE_Direct_Physical(light,point,normal,eye,clearcoatNormal,skin,reflected);
          // Approximate shallow scattering around the terminator. Use the
          // shadowed incident light so it cannot brighten an occluded surface.
          float facing=dot(normal,light.direction);
          float wrapped=clamp((facing+.21)/1.21,0.,1.)-max(facing,0.);
          float rim=pow(1.-max(dot(normal,eye),0.),3.);
          float backlit=pow(max(dot(eye,-light.direction),0.),3.);
          vec3 tint=skin.diffuseContribution*vec3(1.0,.66,.43);
          reflected.directDiffuse+=light.color*BRDF_Lambert(tint)*
            (wrapped*.42+rim*backlit*smoothstep(0.,.42,-facing)*.115);
        }
        #undef RE_Direct
        #define RE_Direct RE_Direct_Skin
      `)),a.fragmentShader=`varying vec3 vSkinPoint;
      varying vec3 vSkinNormal;
      uniform float skinScale;
      uniform float residentVisibility;
      ${t?"uniform vec2 marineBodyHeight;":""}
      float skinHash(vec3 q){ return fract(sin(dot(q,vec3(39.3,101.7,53.9)))*1587.31); }
      float skinNoise(vec3 p){
        vec3 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(
          mix(mix(skinHash(i),skinHash(i+vec3(1,0,0)),f.x),mix(skinHash(i+vec3(0,1,0)),skinHash(i+vec3(1,1,0)),f.x),f.y),
          mix(mix(skinHash(i+vec3(0,0,1)),skinHash(i+vec3(1,0,1)),f.x),mix(skinHash(i+vec3(0,1,1)),skinHash(i+vec3(1,1,1)),f.x),f.y),f.z);
      }
      ${t||n?"":`
      float scalePlate(vec2 p) {
        vec2 cell=floor(p), local=fract(p);
        float first=10., second=10.;
        for(int y=-1;y<=1;y++){
          for(int x=-1;x<=1;x++){
            vec2 offset=vec2(float(x),float(y));
            vec3 seed=vec3(cell+offset,0.);
            vec2 center=.5+.38*(vec2(skinHash(seed),skinHash(seed+vec3(13.,9.,3.)))*2.-1.);
            vec2 delta=offset+center-local;
            float distanceSquared=dot(delta,delta);
            second=min(second,max(first,distanceSquared));
            first=min(first,distanceSquared);
          }
        }
        return smoothstep(.018,.24,second-first)*(1.-.23*sqrt(first));
      }`}
      `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 p=vSkinPoint*skinScale;
        float camouflage=skinNoise(p*7.+skinNoise(p*17.)*.85);
        float mottling=skinNoise(p*31.+camouflage);
        float crease=skinNoise(p*21.+camouflage*1.4);
        float seam=0.;
        float relief=mottling*.32+crease*.20;
        ${t||n?"":`
          vec3 cells=p*vec3(108.,132.,94.)+vec3(camouflage,mottling,crease)*1.3;
          float grainVisibility=1.-smoothstep(.32,.9,length(fwidth(cells)));
          if(grainVisibility>.001){
            vec3 weights=pow(abs(normalize(vSkinNormal)),vec3(4.));
            weights/=max(dot(weights,vec3(1.)),.0001);
            float plates=dot(weights,vec3(scalePlate(cells.yz),scalePlate(cells.zx),scalePlate(cells.xy)));
            seam=(1.-plates)*grainVisibility;
            relief-=seam*.27;
          }
        `}
        diffuseColor.rgb*=mix(.72,1.18,camouflage)*mix(.84,1.13,mottling)*(1.-seam*.15);
        ${t?`float back=smoothstep(marineBodyHeight.x,marineBodyHeight.y,vSkinPoint.y+(mottling-.5)*.085);
          diffuseColor.rgb*=mix(vec3(1.23,1.23,1.16),vec3(.89,.96,.95),back);`:""}
        diffuseColor.a*=residentVisibility;
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+${t?"-.19":".04"}+(mottling-.5)*.28+seam*.08,.28,.96);
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition);
        vec3 tx=cross(sy,normal), ty=cross(normal,sx);
        float det=dot(sx,tx);
        vec2 slope=vec2(dFdx(relief),dFdy(relief));
        float strength=${t?".0024":n?".0011":".0043"};
        normal=normalize(normal-sign(det)*strength*(tx*slope.x+ty*slope.y)/max(abs(det),.00001));
      `)}}function wS(){let i=new cn(2,2,4,4);i.rotateX(-Math.PI/2);let e=new Rt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{opacity:{value:0}},vertexShader:`varying vec2 patchUv;
      void main(){patchUv=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float opacity;varying vec2 patchUv;
      void main(){
        float r=length(patchUv);
        float shade=(1.-smoothstep(.09,.99,r))*exp(-r*r*2.4);
        gl_FragColor=vec4(.045,.061,.029,shade*opacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new Pe(i,e);return t.frustumCulled=!1,t.visible=!1,{mesh:t,displacement:i.attributes.position.array.slice()}}function ES(i,e,t,n,s){let{mesh:r,displacement:o}=i,a=r.geometry.attributes.position,{x:c,z:l}=e.position,u=e.rotation.y,h=Math.cos(u),d=Math.sin(u);r.position.set(c,0,l);for(let f=0;f<a.count;f++){let g=o[f*3]*t,y=o[f*3+2]*n,m=g*h+y*d,p=-g*d+y*h;a.setXYZ(f,m,Hs(c+m,l+p)+.072,p)}a.needsUpdate=!0,r.material.uniforms.opacity.value=s,r.visible=s>.01}function TS(i){i.traverse(e=>{if(e.isMesh){e.geometry.dispose();for(let t of[e.material].flat()){for(let n of Object.values(t))n?.isTexture&&n.dispose();t.dispose()}e.skeleton?.dispose()}})}function AS(i,e,t){let{x:n,z:s,phase:r,pace:o,heading:a}=i;if(i.browsing)return t.set(n,0,s),a;let c=e*.21*o+r,l=3.3*Math.sin(c);t.set(n+Math.sin(a)*l,0,s+Math.cos(a)*l);let u=.5*Math.PI*(1-Math.tanh(5*Math.cos(c)));return a+.14*Math.sin(e*.27+r)+u}function i0(i,e={value:0},t){let n=bS(),s=n.filter(x=>!Tf.includes(x.model.taxon)),r=xS(),o,a=new Map,c=new Map,l=s.filter(x=>x.marine),u=Math.floor(wr(Pf.find(([x])=>x==="lagoon")[1])*jt),h=new Map,d=new ds().setDRACOLoader(new Tu().setDecoderPath("../vendor/draco/")),f=s.filter((x,M)=>!x.marine&&M%2===0).map(x=>[x.x,x.z,8,9]);for(let x=.13;x<.86;x+=.0065){let M=jn.getPointAt(x);M.y-Rf(M.x,M.z)<31&&f.push([M.x,M.z,17,17])}async function g(x){let{model:M}=x,{scene:E,animations:C}=await d.loadAsync(new URL(M.file,import.meta.url).href),D=new en().setFromObject(E),P=D.getSize(new I),R=new ke;R.name=M.taxon;let N=Math.max(P.x,P.y,P.z);E.getObjectByName("neck_lower")&&E.getObjectByName("fore_right_lower")&&await Gg(E,N,M.file);let U=x.size/N;E.scale.setScalar(U),x.browsing&&E.scale.set(x.size*.14/P.x,ai.height/P.y,x.size/P.z),E.position.y=x.marine||x.encounter!==void 0?-D.getCenter(new I).y*U:-D.min.y*E.scale.y,M.taxon==="Elasmosaurus"&&(E.position.y+=.35),R.add(E),R.visible=!1;let F={value:1},H=x.encounter!==void 0,B=!x.marine&&!H?wS():null;B&&i.add(B.mesh),E.traverse(G=>{if(G.isMesh){G.castShadow=!0,G.receiveShadow=!0;for(let le of[G.material].flat())SS(le,D,x.marine,H,F),x.marine?Mr(le,e,wt,Se):t?.apply(le)}}),H&&kg(E,x.model.taxon,e,x.phase,F),i.add(R);let k=new zi(E),W=x.browsing&&C.find(G=>G.name==="Browse")||C.find(G=>/^(walk|swim|flap|locomotion)$/i.test(G.name))||C[0],q=W?k.clipAction(W).play():null,Z=(H||x.marine)&&C.find(G=>/^glide$/i.test(G.name)),ge=Z?k.clipAction(Z).play():null,de=(G,le)=>AS(x,G,le),Re=B&&!x.browsing?Ag(E,R,{mixer:k,clip:W,size:x.size,pace:x.pace,phase:x.phase,steer:de,sampleGround:Hs}):null,ie=(x.model.taxon==="Elasmosaurus"?[["neck_0",.56],["neck_1",.27],["head",-.31]]:x.model.taxon==="Plesiosaurus"?[["neck_base",.23],["neck_middle",.11],["head",-.13]]:[]).map(([G,le])=>[E.getObjectByName(G),le]).filter(([G])=>G),xe=x.marine?E.getObjectByName("trunk"):null,ae=x.marine?E.getObjectByName("head"):null,re=0;if(xe&&ae){R.updateMatrixWorld(!0),ae.getWorldPosition(qi);let G=xe.getWorldPosition(new I);qi.sub(G),re=Math.atan2(qi.x,qi.z)*.72}let ve=Math.max(.65,P.x*U*.52),ze=Math.max(.9,P.z*U*.34);a.set(x,{frame:R,mixer:k,visibility:F,flap:q,glide:ge,shadow:B,contactWidth:ve,contactLength:ze,steer:de,walk:Re,headingCorrection:re,body:E,neck:ie})}async function y(x,M,E,C){C||await(o??=Promise.all(r.map(g)));let D=E?[E]:[x-1,x,x+1,x+2].map(q=>q>jt&&M?M(q,new I):jn.getPointAt(Kt(q/jt,0,1))),P=new Map,R=q=>{if(!P.has(q)){let Z=1/0;for(let ge of D){let de=q.x-ge.x,Re=q.z-ge.z;Z=Math.min(Z,de*de+Re*Re)}P.set(q,Math.sqrt(Z))}return P.get(q)},N=s.filter(q=>R(q)<(q.marine?181:234)),U=C&&(E?Cf(E.x,E.z)<1.6:x>=u-9&&x<=u+10),F=E?.watch,H=F?s.filter(q=>q.browsing):U?l:[],B=q=>{let Z=q.viewTime-x;return!E&&Z>=-1.5&&Z<=5?-200+Math.abs(Z-1)*20+R(q)*.25:R(q)},k=F?H:C?[...H,...N.filter(q=>!H.includes(q)).sort((q,Z)=>B(q)-B(Z)).slice(0,5)]:N;for(let[q,{frame:Z,mixer:ge,shadow:de,body:Re}]of a)!F&&q.encounter!==void 0||k.includes(q)||!F&&C&&Z.visible&&Re.visible&&R(q)<260||(ge.stopAllAction(),i.remove(Z),de&&(i.remove(de.mesh),de.mesh.geometry.dispose(),de.mesh.material.dispose()),TS(Z),a.delete(q));let W=(F?H:C?[...k,...r]:k).filter(q=>!a.has(q)&&Date.now()>=(h.get(q)??0));if(C){let q=[];for(let Z of W){if(c.has(Z))continue;if(c.size>=(U&&Z.marine?12:6))break;let ge=g(Z).then(()=>{a.get(Z).arrival=0,h.delete(Z)}).catch(de=>{h.set(Z,Date.now()+15e3),console.warn("Tour model will retry:",Z.model.taxon,de)}).finally(()=>c.delete(Z));c.set(Z,ge),q.push(ge)}await Promise.all(q);return}for(let q=0;q<W.length;q+=6)await Promise.all(W.slice(q,q+6).map(g))}let m,p=new Ps,b=new Fe,v=new vn;function _(x,M,E=!1){E&&(M.updateMatrixWorld(),p.setFromProjectionMatrix(b.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)));let C=m===void 0?0:Math.min(.1,Math.abs(x-m));m=x,e.value=x;for(let[D,P]of a){let{frame:R,mixer:N,visibility:U,flap:F,glide:H,shadow:B,contactWidth:k,contactLength:W,steer:q,walk:Z,headingCorrection:ge,body:de,neck:Re}=P;P.arrival!==void 0&&(P.arrival=Math.min(1,P.arrival+C/1.35));let ee=Me.smoothstep(P.arrival??1,0,1);if(D.encounter!==void 0){if(Ru(D,x,R.position),E&&(v.center.copy(R.position),v.radius=D.size*2+4,de.visible=p.intersectsSphere(v),!de.visible)){R.visible=R.position.distanceToSquared(M.position)<44100;continue}let ve=.22;Ru(D,x-ve,Sf),Ru(D,x+ve,Va),qg.copy(Va).sub(Sf).multiplyScalar(.5/ve),Va.add(Sf).addScaledVector(R.position,-2).multiplyScalar(1/(ve*ve));let{x:ze,y:G,z:le}=qg,pe=Math.hypot(ze,le),me=(ze*Va.z-le*Va.x)/Math.max(pe,.1),_e=Kt(Math.atan2(me,9.81),-.47,.47),Ze=D.model.taxon==="Archaeopteryx",Ye=Math.sin(x*(Ze?1.16:.84)+D.phase)+.22*Math.sin(x*2.73+D.phase*.57),Qe=Kt(G/4,-.09,.26),tt=Kt(Me.smoothstep(Ye,Ze?-.28:.1,.61)+Qe,0,1),z=.022*Math.sin(x*8.5+D.phase)*tt;R.rotation.set(-Math.atan2(G,pe)+z,Math.atan2(ze,le),_e,"YXZ"),H&&F&&(H.setEffectiveWeight(1-tt),F.setEffectiveWeight(tt));let gt=D.pace*(Ze?1.38:1.18);N.setTime(x*gt+D.phase+.057*Math.sin(x*2.7+D.phase)),U.value=ee*(1-Me.smoothstep(R.position.distanceTo(M.position),140,210)),R.visible=U.value>0;continue}let{marine:ie,phase:xe,pace:ae}=D;if(E&&!ie){q(x,R.position),R.position.y=Hs(R.position.x,R.position.z),v.center.copy(R.position),v.radius=D.size*1.5+5;let ve=R.position.distanceTo(M.position);if(de.visible=ve<192&&p.intersectsSphere(v),!de.visible){U.value=ee*(1-Me.smoothstep(ve,140,192)),R.visible=U.value>0,B&&(B.mesh.visible=!1);continue}}if(ie){if(Af(D,x,R.position),E&&(v.center.copy(R.position),v.radius=D.size*1.5+4,de.visible=R.position.distanceToSquared(M.position)<8100&&p.intersectsSphere(v),!de.visible)){R.visible=R.position.distanceToSquared(M.position)<8100;continue}Af(D,x+.075,qi).sub(R.position);let{rate:ve,encounter:ze}=D.orbit,G=-Math.atan2(qi.y,Math.hypot(qi.x,qi.z)),le=Math.sign(ve)*.125+.035*Math.sin(x*ae*2.1+xe);R.rotation.set(Me.clamp(G,-.26,.26),Math.atan2(qi.x,qi.z)-ge,le,"YXZ");let pe=Me.smoothstep(Math.sin((x-ze)*.92+xe),-.72,.48);if(H&&F){let me=.37+.63*pe;H.setEffectiveWeight(1-me),F.setEffectiveWeight(me)}N.setTime(x*ae+xe),vS(de,Re,x,xe)}else Z&&(!E||R.position.distanceToSquared(M.position)<2025)?Z(x):(R.rotation.y=q(x,R.position),R.position.y=Hs(R.position.x,R.position.z),N.setTime(x*ae+xe));if(D.browsing&&!P.cycle){let ve=de.getObjectByName("head");ve&&ve.rotateX(bu(x*.12%1)*.35)}let re=R.position.distanceTo(M.position);if(U.value=ee*(1-Me.smoothstep(re,ie?55:140,ie?90:192)),R.visible=U.value>0,B){let ve=.53*U.value*(1-Me.smoothstep(re,92,133));ve>.01?ES(B,R,k,W,ve):B.mesh.visible=!1}}}function w(x){let M=[];for(let{frame:C}of a.values())C.visible&&M.push(C);let E=x.intersectObjects(M,!0)[0];if(!E)return null;for(let C=E.object;C;C=C.parent)if(M.includes(C))return{name:C.name,distance:E.distance};return null}function S(x){return[...a.values()].filter(({frame:M})=>M.visible).sort((M,E)=>M.frame.position.distanceToSquared(x)-E.frame.position.distanceToSquared(x)).map(({frame:M})=>M.name)}return{gaps:f.map(x=>x.map(M=>M/wt)),prepare:y,pose:_,pick:w,nearby:S,follow:If,residentCount:n.length,flierCount:r.length}}kt();var Cu=class extends ya{constructor(e){super(e),this.type=nn}parse(e){let o=function(x,M){switch(x){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(M||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(M||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(M||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(M||""))}},h=function(x,M,E){M=M||1024;let D=x.pos,P=-1,R=0,N="",U=String.fromCharCode.apply(null,new Uint16Array(x.subarray(D,D+128)));for(;0>(P=U.indexOf(`
`))&&R<M&&D<x.byteLength;)N+=U,R+=U.length,D+=128,U=String.fromCharCode.apply(null,new Uint16Array(x.subarray(D,D+128)));return-1<P?(E!==!1&&(x.pos+=R+P+1),N+U.slice(0,P)):!1},d=function(x){let M=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,R={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},N,U;for((x.pos>=x.byteLength||!(N=h(x)))&&o(1,"no header found"),(U=N.match(M))||o(3,"bad initial token"),R.valid|=1,R.programtype=U[1],R.string+=N+`
`;N=h(x),N!==!1;){if(R.string+=N+`
`,N.charAt(0)==="#"){R.comments+=N+`
`;continue}if((U=N.match(E))&&(R.gamma=parseFloat(U[1])),(U=N.match(C))&&(R.exposure=parseFloat(U[1])),(U=N.match(D))&&(R.valid|=2,R.format=U[1]),(U=N.match(P))&&(R.valid|=4,R.height=parseInt(U[1],10),R.width=parseInt(U[2],10)),R.valid&2&&R.valid&4)break}return R.valid&2||o(3,"missing format specifier"),R.valid&4||o(3,"missing image size specifier"),R},f=function(x,M,E){let C=M;if(C<8||C>32767||x[0]!==2||x[1]!==2||x[2]&128)return new Uint8Array(x);C!==(x[2]<<8|x[3])&&o(3,"wrong scanline width");let D=new Uint8Array(4*M*E);D.length||o(4,"unable to allocate buffer space");let P=0,R=0,N=4*C,U=new Uint8Array(4),F=new Uint8Array(N),H=E;for(;H>0&&R<x.byteLength;){R+4>x.byteLength&&o(1),U[0]=x[R++],U[1]=x[R++],U[2]=x[R++],U[3]=x[R++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=C)&&o(3,"bad rgbe scanline format");let B=0,k;for(;B<N&&R<x.byteLength;){k=x[R++];let q=k>128;if(q&&(k-=128),(k===0||B+k>N)&&o(3,"bad scanline data"),q){let Z=x[R++];for(let ge=0;ge<k;ge++)F[B++]=Z}else F.set(x.subarray(R,R+k),B),B+=k,R+=k}let W=C;for(let q=0;q<W;q++){let Z=0;D[P]=F[q+Z],Z+=C,D[P+1]=F[q+Z],Z+=C,D[P+2]=F[q+Z],Z+=C,D[P+3]=F[q+Z],P+=4}H--}return D},g=function(x,M,E,C){let D=x[M+3],P=Math.pow(2,D-128)/255;E[C+0]=x[M+0]*P,E[C+1]=x[M+1]*P,E[C+2]=x[M+2]*P,E[C+3]=1},y=function(x,M,E,C){let D=x[M+3],P=Math.pow(2,D-128)/255;E[C+0]=Rn.toHalfFloat(Math.min(x[M+0]*P,65504)),E[C+1]=Rn.toHalfFloat(Math.min(x[M+1]*P,65504)),E[C+2]=Rn.toHalfFloat(Math.min(x[M+2]*P,65504)),E[C+3]=Rn.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),b=p.width,v=p.height,_=f(m.subarray(m.pos),b,v),w,S,T;switch(this.type){case bn:T=_.length/4;let x=new Float32Array(T*4);for(let E=0;E<T;E++)g(_,E*4,x,E*4);w=x,S=bn;break;case nn:T=_.length/4;let M=new Uint16Array(T*4);for(let E=0;E<T;E++)y(_,E*4,M,E*4);w=M,S=nn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:b,height:v,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:S,colorSpace:sn,minFilter:_t,magFilter:_t,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};kt();var In=(i,e=.8,t=0)=>new st({color:i,roughness:e,metalness:t}),r0=In(11248523),Nf=In(6380104),Ki=In(3426889,.59,.32),Df=In(8021841),RS=In(4220266,.51,.36),Yi=In(14272932,.69,.08),s0=In(2840932,.28,.32),o0=In(6515286),CS=In(12093783,.55,.25),a0=new st({color:16764805,emissive:15963975,emissiveIntensity:.64}),c0=new On(1,1,1),PS=new Gt(1,1,1,9),IS=new I(0,1,0);function pt(i,e,t,n,s,r,o,a){let c=new Pe(c0,a);return c.position.set(e,t,n),c.scale.set(s,r,o),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function li(i,[e,t,n],[s,r,o],a,c,l=!1){let u=new I(s-e,r-t,o-n),h=new Pe(l?PS:c0,c);return h.position.set((e+s)*.5,(t+r)*.5,(n+o)*.5),h.quaternion.setFromUnitVectors(IS,u.clone().normalize()),h.scale.set(a,u.length(),a),h.castShadow=!0,h.receiveShadow=!0,i.add(h),h}function LS(i,e){let t=[],n=[],s=[];for(let u of[Id,Ld,vu]){let h=Dd(u),d=Math.ceil(h.getLength()/1.1),f=t.length/3,g=5;for(let y=0;y<=d;y++){let m=h.getPointAt(y/d),p=h.getTangentAt(y/d);for(let b=0;b<g;b++){let v=b/(g-1),_=(v-.5)*(u===vu?4.7:6),w=m.x+p.z*_,S=m.z-p.x*_;t.push(w,St(w,S)+.17,S),s.push(v,y/d);let T=f+y*g+b;y&&b&&n.push(T-g-1,T-g,T-1,T-g,T,T-1)}}}let r=new $e;r.setAttribute("position",new Ne(t,3)),r.setAttribute("uv",new Ne(s,2)),r.setIndex(n),r.computeVertexNormals();let o=e(new st({color:8552294,roughness:.98,side:yt}),8.2,.66),a=o.onBeforeCompile.bind(o),c=o.customProgramCacheKey();o.customProgramCacheKey=()=>c+":road-tracks",o.onBeforeCompile=u=>{a(u),u.vertexShader=`varying float roadAcross;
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
    `)};let l=new Pe(r,o);l.receiveShadow=!0,i.add(l)}function DS(i){let e=i(r0.clone(),7.8,.37),t=e.onBeforeCompile.bind(e),n=e.customProgramCacheKey();return e.customProgramCacheKey=()=>n+":bridge-pier",e.onBeforeCompile=s=>{t(s),s.vertexShader=`varying float pierHeight;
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
    `)},e}function NS(i,e){let[t,n]=yr,s=new I(n[0]-t[0],0,n[1]-t[1]),r=s.length(),o=new ke;o.name="Eastern River Crossing",o.position.set(t[0],0,t[1]),o.rotation.y=Math.atan2(-s.z,s.x),i.add(o);let a=St(...t)+.25,c=St(...n)+.35,l=d=>Me.lerp(a,c,d/r)+1.2*Math.sin(Math.PI*d/r),u=DS(e),h=e(o0.clone(),5.4,.52);for(let d=0;d<16;d++){let f=d/16*r,g=(d+1)/16*r,y=(f+g)*.5,m=pt(o,y,l(y)-.4,0,g-f+.07,.79,6.25,h);m.rotation.z=Math.atan2(l(g)-l(f),g-f);for(let p of[-1,1])li(o,[f,l(f)+1.03,p*3],[g,l(g)+1.03,p*3],.16,Ki),li(o,[f,l(f)+.23,p*3],[g,l(g)+.23,p*3],.11,Ki),pt(o,f,l(f)+.54,p*3,.19,1.09,.19,Ki);if(d%2===0){let p=l(f),b=t[0]+s.x*f/r,v=t[1]+s.z*f/r;for(let _ of[-1,1]){let w=_*2,S=St(b-s.z/r*w,v+s.x/r*w)-.6,T=p-S-.35;T>.25&&pt(o,f,S+T*.5,w,.9,T,1,u)}pt(o,f,p-.87,0,1.23,.48,5.45,u)}d%4===0&&pt(o,f+.4,l(f)+.01,0,1.85,.022,.1,Yi)}}function l0(i,e,t,n,s){let r=e*.5,o=t*.5,a=[-r,n,-o,0,n+s,-o,-r,n,o,0,n+s,o,r,n,-o,r,n,o],c=new $e;c.setAttribute("position",new Ne(a,3)),c.setIndex([0,2,1,1,2,3,1,3,4,4,3,5]),c.computeVertexNormals();let l=new Pe(c,RS);l.castShadow=!0,l.receiveShadow=!0,i.add(l),li(i,[-r,n,-o],[-r,n,o],.24,Yi),li(i,[r,n,-o],[r,n,o],.24,Yi),li(i,[0,n+s,-o],[0,n+s,o],.15,Ki,!0);for(let u of[-o,o])li(i,[-r,n,u],[0,n+s,u],.23,Yi),li(i,[0,n+s,u],[r,n,u],.23,Yi)}function Lf(i,e,t,n,s,r,o){let a=new ke;a.position.set(e,0,t),a.rotation.y=n,i.add(a),pt(a,0,.17,0,s+.4,.33,r+.4,Yi),pt(a,0,o*.5,0,s*.89,o,r*.79,Nf);for(let c of[-1,1]){pt(a,0,o*.58,c*r*.405,s*.89,o*.53,.12,s0);for(let l=-s*.43;l<=s*.45;l+=2.25)pt(a,l,o*.56,c*r*.423,.17,o*.91,.2,Yi);pt(a,c*s*.45,o*.56,0,.12,o*.5,r*.72,s0),pt(a,0,o*.94,c*r*.42,s*.95,.22,.32,Yi)}l0(a,s+2.4,r+2,o+.28,1.35)}function US(i){let{x:e,z:t}=Mg.station,n=Math.max(...[[e-18,t],[e+15,t],[e,t-14],[e,t+13]].map(r=>St(...r)))+.4,s=new ke;s.name="Central Lagoon Visitor Station",s.position.set(e,n,t),s.rotation.y=Math.PI-.12,i.add(s),pt(s,0,-.55,0,42,1.1,25,r0),pt(s,0,-.14,-15,28,.34,7,Df);for(let r of[-17,-8,8,17])for(let o of[-10,10]){let a=s.rotation.y,c=e+r*Math.cos(a)+o*Math.sin(a),l=t-r*Math.sin(a)+o*Math.cos(a),u=St(c,l)-.55-n,h=-u;h>.1&&pt(s,r,u*.5,o,1.33,h,1.33,Nf)}Lf(s,-10,0,-.13,15.5,14.5,4.35),Lf(s,11,1.8,.18,15,12.3,4.04),Lf(s,0,1,0,9.5,9.3,5.2);for(let r of[-1,1]){for(let o of[-13,-7,0,7,13])pt(s,o,.61,r*12.25,.18,1.23,.18,Ki),o!==13&&li(s,[o,.97,r*12.25],[o+6,.97,r*12.25],.1,Ki);pt(s,r*12.5,.38,-10.6,2.6,.78,.79,CS)}for(let r of[-12,0,12])pt(s,r,1.82,-17.7,.19,3.63,.19,Ki),pt(s,r,3.63,-17.7,.94,.22,.38,a0)}function FS(i){let e=new ke;e.name="Southwest Arrival Pier",e.position.set(-234,4.1,210),e.rotation.y=.17,i.add(e),pt(e,-22.5,-.18,0,49,.45,7.5,Df),pt(e,-45,-.12,0,10.4,.46,16.4,Df);for(let s=-46;s<=0;s+=6.55)for(let r of[-1,1]){let o=e.position.x+s*Math.cos(.17),a=e.position.z-s*Math.sin(.17)+3.2*r,c=St(o,a)-.5-e.position.y;li(e,[s,c,3.2*r],[s,.17,3.2*r],.3,Nf,!0),pt(e,s,.48,r*3.46,.21,.97,.21,Ki),s<-7&&li(e,[s,.9,r*3.46],[s+6.55,.9,r*3.46],.12,Ki)}let t=pt(e,7,2.35,0,18,.44,7.2,o0);t.rotation.z=.28;let n=new ke;n.position.set(-43,0,0),e.add(n);for(let s of[-3,3])for(let r of[-3,3])pt(n,s,1.6,r,.26,3.2,.26,Ki);l0(n,7.8,8.2,3.21,1.1);for(let s of[-6.6,6.6])pt(e,-47.6,.38,s,.7,.77,.68,a0)}function u0(i,e){LS(i,e),NS(i,e),US(i),FS(i)}function h0(i,e,t,n=OS){let s=new ke;s.name="Saurian Safari front gate",s.rotation.y=Math.PI/2;let r=Os.x*e,o=Os.z*e,a=-1/0;for(let x=-9;x<=38;x+=2)for(let M=-10;M<=10;M+=2)a=Math.max(a,St((r+x)/e,(o+M)/e));a+=.24,s.position.set(r,a,o),i.add(s);let c=t(In(5326911,.98),5.4,.72),l=t(In(7629400,.93),3.6,.51),u=t(In(5855047,.94),4.7,.96),h=In(3354153,.84),d=[4797736,5651242,6440243,4732712,5850937].map(x=>t(In(x,.88),8.2,.46)),f=In(3354667,.55,.55);pt(s,0,-3,14.5,19,5.6,47,l),pt(s,0,-.095,14.5,18.85,.19,46.8,u);let g=new qt([new I(0,0,-8.5),...yu.map(([x,M])=>new I((Os.z-M)*e,0,(x-Os.x)*e))]),y=[],m=[],p=7;for(let x=0;x<=60;x++){let M=x/60,E=g.getPoint(M),C=g.getTangent(M),D=Me.lerp(4.6,2.9,M);for(let P=0;P<p;P++){let R=D*(2*P/(p-1)-1),N=E.x+C.z*R,U=E.z-C.x*R,F=St((r+U)/e,(o-N)/e)-a;y.push(N,Me.lerp(.012,F+.2,Me.smoothstep(M,0,.49)),U);let H=x*p+P;x&&P&&m.push(H-p-1,H-p,H-1,H-p,H,H-1)}}let b=new $e;b.setAttribute("position",new Ne(y,3)),b.setIndex(m),b.computeVertexNormals();let v=new Pe(b,u);v.receiveShadow=!0,s.add(v);for(let x of[-1,1]){pt(s,x*8.85,.045,14,.105,.09,44,Yi);for(let D=0;D<7;D++){let P=3.45-D*.2,R=pt(s,x*(8.55-D*.1),D*1.82+.9,-.1,P,1.82,3.4-D*.17,D===0?h:c);R.rotation.y=x*.024}pt(s,x*7.95,12.77,-.1,2.24,.46,2.32,l);let M=[x*8.9,0,-.43],E=8,C=[.65,1.5,2.35,3.2,4.05,4.9,5.75,6.6,7.55];for(let D=0;D<14;D++){let P=x*(11+D*3.15),R=-.43+Math.max(0,D-5)*(x<0?3.65:-1.2),U=St((r+R)/e,(o-P)/e)-a;pt(s,P,U+E*.5,R,.32,E,.41,f);for(let F of C)li(s,[M[0],M[1]+F,M[2]],[P,U+F,R],.038,f,!0),pt(s,P,U+F,R+.2,.4,.14,.18,Yi);M=[P,U,R]}}pt(s,0,9.83,-.11,14.5,1.28,1.45,c),n(s);let _=[-1,1].map(x=>{let M=new ke;M.name=x<0?"Left gate leaf":"Right gate leaf",M.position.set(x*7.06,0,.02),s.add(M);for(let E=0;E<13;E++){let C=8.34+E%3*.035;pt(M,-x*(E+.5)*.54,C*.5+.2,0,.526,C,.36,d[(E*7+x+6)%d.length])}for(let E of[.52,4.1,8.32])pt(M,-x*3.49,E,.24,7,.25,.22,d[0]);li(M,[-x*.26,.7,.24],[-x*6.74,7.99,.24],.28,d[2]);for(let E of[1.25,4.6,7.45])pt(M,-x*.36,E,.33,.77,.17,.13,f),pt(M,-x*.07,E,.27,.22,.68,.28,f);return M}),w=[],S=new st({color:16749649,emissive:16730389,emissiveIntensity:2.1,roughness:.83}),T=new ra(.15,1,7);for(let x of[-1,1])for(let M of[3.5,6.1,11.55]){let E=x*(8.62-M*.048);pt(s,E,M,1.7,.32,.48,.39,f);let C=new Pe(T,S);C.position.set(E,M+.35,1.89),C.rotation.z=x*.12,s.add(C),w.push(C)}return{x:r,y:a,z:o,pose(x,M){_.forEach((E,C)=>{E.rotation.y=(C===0?1:-1)*M*1.49}),w.forEach((E,C)=>{E.scale.y=.43+.08*Math.sin(x*13.2+C*2.4)})}}}function OS(i){let e=document.createElement("canvas");e.width=1024,e.height=256;let t=e.getContext("2d");t.fillStyle="#241d19",t.fillRect(0,0,1024,256),t.strokeStyle="#ad7857",t.lineWidth=8,t.strokeRect(14,14,996,228),t.textAlign="center",t.textBaseline="middle";for(let[r,o,a]of[["SAURIAN",104,112],["SAFARI",186,88]])t.font="900 "+a+"px Georgia, serif",t.strokeStyle="#ffe2a2",t.lineWidth=5,t.strokeText(r,512,o),t.fillStyle="#c84d28",t.fillText(r,512,o);let n=new os(e);n.colorSpace=It;let s=new Pe(new cn(9.8,2.45),new st({map:n,roughness:.81,emissive:10708289,emissiveMap:n,emissiveIntensity:.11}));s.position.set(0,10.05,.68),i.add(s)}kt();var Jn=Math.round(36*wt/1.28),BS=Jn+6.05,f0=Jn+10,d0=Jn+5.4,Pu=1.16*2.05,zS=Pu/2.05;function HS(i,e,t,n,s,r,o){let a=Me.clamp(r/o,0,1),c=a*a,l=c*a;return i.copy(e).multiplyScalar(2*l-3*c+1).addScaledVector(n,(l-2*c+a)*o).addScaledVector(t,3*c-2*l).addScaledVector(s,(l-c)*o)}function p0(i,e,t,n){let s=new Nt,r=new ct;e(t-.08,s,r);let o=r.position.clone(),a=s.position.clone();e(t,s,r);let c=r.position.clone(),l=r.rotation.clone(),u=s.position.clone().sub(c),h=c.clone().sub(o).multiplyScalar(1/.08),d=s.position.clone().sub(a).multiplyScalar(1/.08).sub(h),f=s.getWorldDirection(new I).multiplyScalar(u.length()+12).add(u),g=new I(i.x+19,i.y+Pu,i.z),y=new I(i.x+63,i.y+23,i.z),m=(U,F,H)=>new I(U*n/1.28,F,H*n/1.28),p=new qt([c,c.clone().addScaledVector(h,2.2),m(65,c.y-7,-441),m(201,c.y-40,-506),m(358,i.y+151,-485),m(466,i.y+104,-413),m(476,i.y+78,-337),new I(417*n/1.28,i.y+56,i.z+4),new I(i.x+91,i.y+34,i.z),y]);p.arcLengthDivisions=1200;let b=p.getLength(),v=p.getTangentAt(1).multiplyScalar(14.8),_=h.length()*Jn/b,w=v.length()*Jn/b,S=new I,T=new I,x=new I,M=new I,E=new I,C=new I,D=new I,P=(U,F)=>St(U/n,F/n);function R(U,F){if(F<=Jn){let H=Me.clamp(F/Jn,0,1),B=H*H*(3-2*H)+H*(1-H)*((1-H)*_-H*w);return p.getPointAt(B,U)}return HS(U,y,g,v,S,F-Jn,d0-Jn)}let N=(U,F,H)=>{let B=U-t;R(H.position,B),R(M,B+.08),E.subVectors(M,H.position);let k=Me.smoothstep(B,Jn-2,d0),W=E.lengthSq()>1e-5?Math.atan2(-E.z,E.x):Math.PI,q=l.y+Math.atan2(Math.sin(W-l.y),Math.cos(W-l.y))*Me.smoothstep(B,0,2),Z=Me.clamp(E.y*.16,-.09,.09);H.rotation.set(Me.lerp(l.x,Z,Me.smoothstep(B,0,2))*(1-k),q,l.z*(1-Me.smoothstep(B,0,4)),"YXZ");let ge=Math.cos(q),de=-Math.sin(q);C.set(-ge*27+de*4.1,8.4,-de*27-ge*4.1);let Re=Me.smoothstep(B,0,5);return T.copy(u).addScaledVector(d,B*(1-Re)).lerp(C,Re),F.position.copy(H.position).add(T),F.position.y=Math.max(F.position.y,P(F.position.x,F.position.z)+3.4),D.set(ge*10,3.5,de*10),x.copy(f).lerp(D,Me.smoothstep(B,0,8)).add(H.position),F.lookAt(x),i.pose(U,Me.smoothstep(B,BS,Jn+9.2)),Me.smoothstep(B,Jn-2.6,Jn)};return N.position=(U,F)=>R(F,U-t),N}function Uf(i,e){i.updateLandingGear(!1),e>0&&i.updateLandingGear(!0,.85*e,()=>-zS)}kt();function m0(i){let e={value:0},t={value:0},n=3400,s=new Float32Array(n*6),r=new Float32Array(n*4);for(let l=0;l<n;l++){let u=[j(l,12)*96,j(l,47)*54,j(l,65)*96];s.set(u,l*6),s.set(u,l*6+3);let h=.44+j(l,71)*.75;r.set([0,h,1,h],l*4)}let o=new $e;o.setAttribute("position",new Lt(s,3)),o.setAttribute("drop",new Lt(r,2));let a=new Rt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{strength:e,time:t},vertexShader:`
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
      }`}),c=new Di(o,a);return c.frustumCulled=!1,c.visible=!1,i.add(c),{strength:e,pose(l){let u=mt(l,64.15,66.2)*(1-mt(l,70.2,73.15));return e.value=u*(.88+.12*Math.sin(l*2.2)),t.value=l,c.visible=u>0,e.value}}}kt();var Wa=Math.PI*2,Iu=new ye;function _0(i){let t=new Uint8Array(204800),n=new si(t,320,320,oi);n.magFilter=n.minFilter=_t,n.unpackAlignment=1;let s={value:n},r={value:Yt*i};return{add(o,a,c,l){let u=320/Yt,h=(o+Yt*.5)*u-.5,d=(a+Yt*.5)*u-.5,f=c*u,g=Math.min(255,Math.round(l*255/160));for(let y=Math.max(0,Math.ceil(d-f));y<=Math.min(319,d+f);y++)for(let m=Math.max(0,Math.ceil(h-f));m<=Math.min(319,h+f);m++){let p=1-mt(Math.hypot(m-h,y-d)/f,.2,1);if(p<=0)continue;let b=2*(y*320+m);t[b]=Math.round(t[b]+(255-t[b])*p*.69),t[b+1]=Math.max(t[b+1],g)}},finish(){n.needsUpdate=!0},apply(o){let a=o.onBeforeCompile.bind(o),c=o.customProgramCacheKey();o.customProgramCacheKey=()=>c+":canopy-shade",o.onBeforeCompile=l=>{a(l),l.uniforms.canopyAtlas=s,l.uniforms.canopyWorldSize=r,l.vertexShader=`varying vec3 canopyPoint;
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
        `)}}}}function Lu(i,e){let t=new $e;return t.setAttribute("position",new Ne(i,3)),e&&t.setAttribute("color",new Ne(e,3)),t.computeVertexNormals(),t}function g0(i,e,t=!1){let n=[],s=[],r=i%3,o=[1.04,.8,1.29][r],a=[.8,1.18,.7][r],c=new ue(Math.cos(i*2.4),Math.sin(i*2.4)).multiplyScalar(.17),l=new I,u=new I,h=new I,d=new I,f=new I,g=new I,y=new I,m=new I,p=[];function b(x,M,E,C){n.push(x.x,x.y,x.z,M.x,M.y,M.z,E.x,E.y,E.z),s.push(C,C,C,C*.92,C*.98,C*.91,C,C,C)}for(let x=0;x<14;x++){let M=x*2.399963+i*.73+(j(x,101+i)-.5)*.93,E=(x+.24+.53*j(x,117+i))/14,C=1+.22*Math.cos(M-i*1.3)+.12*Math.cos(M*3+i),D=o*Math.sin(E*Math.PI)**.62*C*(.64+.42*j(x,37+i));f.set(c.x*E,-.84+E*.81,c.y*E),g.set(f.x+Math.cos(M)*D,a*(E*1.4-.34)+(j(x,125+i)-.5)*.36,f.z+Math.sin(M)*D),p.push(f.clone(),g.clone());for(let P=0;P<4;P++){let R=x*4+P,N=.47+P*.16,U=P%2===0?1:-1;m.copy(f).lerp(g,N);let F=(.18+.25*j(R,141+i))*Math.sqrt(o);y.copy(m),y.x+=Math.cos(M+U*1.19)*F,y.z+=Math.sin(M+U*1.19)*F,y.y+=.07+.17*j(R,162+i),P<3&&p.push(m.clone(),y.clone());for(let H=0;H<(t?3:e?6:11);H++){let B=R*11+H,k=.35+.78*j(B,i+51),W=H*2.399963+x,q=.042+.21*j(B,99),Z=(j(B,344)-.46)*q*2.1;d.copy(m).lerp(y,k),d.x+=Math.cos(W)*q,d.y+=Z,d.z+=Math.sin(W)*q;let ge=W*.76+M*.24;l.set(Math.cos(ge),.62*(j(B,162)-.3),Math.sin(ge)).normalize(),u.set(-l.z,.43*(2*j(B,133)-1),l.x).normalize();let de=(.109+.154*j(B,81))*(t?1.72:e?1.22:1),Re=de*(.19+.16*j(B,46));h.copy(d).addScaledVector(l,de*.32);let ee=h.clone().addScaledVector(u,Re),ie=h.clone().addScaledVector(u,-Re),xe=d.clone().addScaledVector(l,de*.69);xe.y-=de*.024;let ae=xe.clone().addScaledVector(u,Re*.75),re=xe.clone().addScaledVector(u,-Re*.78),ve=h.clone().lerp(xe,.5);ve.y+=de*.078;let ze=d.clone().addScaledVector(l,de);ze.y-=de*.12;let G=.52+.35*j(B,238)+E*.18;if(t){b(d,ee,ze,G),b(d,ze,ie,G*.89);continue}b(d,ee,ve,G*.91),b(ee,ae,ve,G),b(ae,ze,ve,G*.96),b(d,ve,ie,G*.86),b(ie,ve,re,G*.91),b(ve,ze,re,G*.95)}}}let v=[],_=new Fe,w=new Tt,S=new Gt(.011,.032,1,5,1,!0).toNonIndexed(),T=new Gt(.0025,.008,1,3,1,!0).toNonIndexed();for(let x=0;x<p.length;x+=2){let M=p[x],E=p[x+1];l.subVectors(E,M);let C=l.length();w.setFromUnitVectors(ct.DEFAULT_UP,l.normalize()),_.compose(h.copy(M).lerp(E,.5),w,u.set(1,C,1));let D=(x%8===0?S:T).attributes.position;for(let P=0;P<D.count;P++)d.fromBufferAttribute(D,P).applyMatrix4(_),v.push(d.x,d.y,d.z)}return S.dispose(),T.dispose(),{foliage:Lu(n,s),branches:Lu(v)}}function kS(){let i=[],e=(t,n)=>{let s=.063*(1-.48*t)*(.94+.06*Math.cos(t*64));return[t*t*.24+s*Math.cos(n),t,s*Math.sin(n)]};for(let t=0;t<13;t++)for(let n=0;n<7;n++){let s=n/7*Wa,r=(n+1)/7*Wa,o=t/13,a=(t+1)/13;i.push(...e(o,s),...e(a,r),...e(o,r),...e(o,s),...e(a,s),...e(a,r))}return Lu(i)}function x0(i){let e=[],t=[],n=(s,r,o,a)=>{e.push(...s,...r,...o),t.push(a,a,a,a,a,a,a,a,a)};for(let s=0;s<10;s++){let r=s*2.399+i*.7,o=Math.cos(r),a=Math.sin(r),c=.38+j(s,i+9)*.22,l=.2+j(s,i+12)*.19,u=(h,d=0,f=0)=>[.24+o*(h*c+f)-a*d,1+l*Math.sin(h*Math.PI*.93)-.34*h*h,a*(h*c+f)+o*d];for(let h=0;h<10;h++){let d=.13+.081*h,f=.145*Math.sin(Math.PI*d)**.68*(1-.25*d);for(let g of[-1,1]){let y=u(d),m=u(d+.043),p=u(d+.071,f*g,.033);p[1]-=.042+.032*d;let b=u(d+.055,f*g*.64,.011);b[1]-=.011;let v=.7+.27*j(h,s+i);n(y,m,b,v),n(m,p,b,v*.84)}}}return Lu(e,t)}function Xa(i,e,t){let n=i.onBeforeCompile.bind(i),s=i.customProgramCacheKey();return i.customProgramCacheKey=()=>s+":leaf-transmission:"+e+":"+!!t,i.onBeforeCompile=r=>{n(r),r.fragmentShader=r.fragmentShader.replace("#include <lights_physical_pars_fragment>",`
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
      `))},i}function Ff(i,e,t,n=!1,s){let r=i.onBeforeCompile.bind(i),o=i.customProgramCacheKey();return i.customProgramCacheKey=()=>o+":wind:"+t+":"+n,i.onBeforeCompile=a=>{r(a),a.uniforms.windTime=e,a.uniforms.forestRain=s??{value:0},a.vertexShader=`uniform float windTime, forestRain;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec2 root = instanceMatrix[3].xz;
        float gust = sin(windTime*.93+dot(root,vec2(.037,.047))) * .62
                   + sin(windTime*1.71+dot(root,vec2(.094,-.063))) * .38;
        float compliance = ${n?"smoothstep(.86,1.31,transformed.y)":"smoothstep(-.75,1.25,transformed.y)"};
        float stormGust=forestRain*(.52+.48*sin(windTime*2.25+dot(root,vec2(.065,.038))));
        transformed.x += (gust*(1.+2.1*stormGust)-stormGust*.87) * ${t.toFixed(3)} * compliance;
        transformed.z += sin(windTime*1.30+root.x*.077)*${(t*.54).toFixed(3)}*compliance*(1.+stormGust);
      `)},i}function y0(i,e,t=[],n=!1,s,r){let o={value:0},a=1500,c=Xa(Ff(e(new st({color:16777215,vertexColors:!0,side:yt,roughness:.76}),2.2,.46),o,.075,!1,s),.54,s),l=6,u=a*3/l,h=Array.from({length:l},(P,R)=>g0(R,n)),d=h.map(P=>new Ut(P.foliage,c,u)),f=e(new st({color:5326649,roughness:.96}),3,.72),g=h.map(P=>new Ut(P.branches,f,u)),y=new Ut(new Gt(.075,.13,1,6),e(new st({color:5850680,roughness:.98}),2.9,1),a*3),m=[[-264,-13,123,79],[166,93,86,99],[-312,52,40,23],[-221,-54,25,22],[-64,53,33,24],[-219,215,26,13],[147,84,56,13],...t],p=new Array(l).fill(0),b=new ct,v=0;for(let P=0;P<19500&&v<a*3;P++){let R=-455+j(P,13)*905,N=-470+j(P,26)*984,U=dn(R,N),F=Bt(R*.019+32,N*.019);if(U<8.8||U>107||Zn(R,N)<17||Wt(R,N,Se.x,Se.z,121,91)<1||m.some(q=>Wt(R,N,...q)<1)||F<.18||vr(R,N,6.5))continue;let H=Math.floor(j(P,719)*l),B=p[H];if(B>=u)continue;let k=1.8+j(P,41)**1.4*5.15,W=1+j(P,17)*.58;r?.add(R,N,k*1.45,U+k*1.65*W),b.position.set(R,U+k*.99*W,N),b.rotation.set((j(P,72)-.5)*.24,j(P,7)*Wa,(j(P,81)-.5)*.26),b.scale.set(k,k*W,k*(.82+j(P,2)*.29)),b.updateMatrix(),d[H].setMatrixAt(B,b.matrix),g[H].setMatrixAt(B,b.matrix),Iu.setHSL(.196+.081*j(P,35),.39+.2*j(P,14),.139+.134*j(P,82)),d[H].setColorAt(B,Iu),p[H]++,b.position.set(R,U+k*.57*W,N),b.scale.set(k*.62,k*1.38*W,k*.62),b.updateMatrix(),y.setMatrixAt(v++,b.matrix)}d.forEach((P,R)=>{P.count=p[R],P.castShadow=!0,P.receiveShadow=!0,g[R].count=p[R],g[R].receiveShadow=!0}),y.count=v,y.castShadow=!0,y.receiveShadow=!0;let _=[...g,...d,y],w=[],S=new I;if(n){let P=new Fe,R=new ye,N=h.map((U,F)=>g0(F,!0,!0).foliage);for(let U of _){let F=N[d.indexOf(U)],H=new Map;for(let B=0;B<U.count;B++){U.getMatrixAt(B,P);let k=F?72:148,W=Math.floor(P.elements[12]/k)+","+Math.floor(P.elements[14]/k);H.has(W)||H.set(W,[]),H.get(W).push(B)}for(let B of H.values()){let k=new Ut(U.geometry,U.material,B.length);B.forEach((W,q)=>{U.getMatrixAt(W,P),k.setMatrixAt(q,P),U.instanceColor&&(U.getColorAt(W,R),k.setColorAt(q,R))}),k.castShadow=U.castShadow,k.receiveShadow=U.receiveShadow,k.computeBoundingSphere(),F&&(k.boundingSphere.radius+=3,w.push({grove:k,near:U.geometry,distant:F})),i.add(k)}U.dispose()}}else i.add(..._);let T=180,x=new Ut(kS(),e(new st({color:8676170,roughness:.89}),2.4,.84),T),M=Xa(Ff(new st({vertexColors:!0,color:16777215,side:yt,roughness:.8}),o,.047,!0,s),.74,s),E=[new Ut(x0(6),M,T),new Ut(x0(17),M,T)],C=[0,0],D=0;for(let P=0;P<2200&&D<T;P++){let R=j(P,84)*Wa,N=1.2+j(P,173)*.29,U=P%3===0,F=U?108+j(P,3)*148:Se.x+Math.cos(R)*Se.rx*N,H=U?-100+j(P,5)*305:Se.z+Math.sin(R)*Se.rz*N,B=dn(F,H),k=Zn(F,H);if(B<13.6||B>29||k<15||U&&k>24||m.some(de=>Wt(F,H,...de)<.63)||vr(F,H,4.8))continue;let W=P%2,q=5.2+j(P,148)*6.4;r?.add(F,H,q*.65,B+q*1.25),b.position.set(F,B-.16,H),b.rotation.set(0,j(P,148)*Wa,0),b.scale.set(q*.81,q,q*.81),b.updateMatrix(),x.setMatrixAt(D++,b.matrix);let Z=E[W],ge=C[W]++;Z.setMatrixAt(ge,b.matrix),Iu.setHSL(.211+.046*j(P,26),.49+.19*j(P,53),.13+.12*j(P,48)),Z.setColorAt(ge,Iu)}return x.count=D,E.forEach((P,R)=>{P.count=C[R],P.castShadow=!0,P.receiveShadow=!0}),i.add(x,...E),r?.finish(),(P,R)=>{if(o.value=P,!R)return;let N=i.matrixWorld.getMaxScaleOnAxis();for(let{grove:U,near:F,distant:H}of w){let{center:B,radius:k}=U.boundingSphere,W=R.position.distanceTo(S.copy(B).applyMatrix4(i.matrixWorld))-k*N,q=U.geometry===F?145:125;U.geometry=W>q?H:F}}}async function Of(i,e,t){let n=new ds,s=await Promise.all(["anthurium_botany_01","calathea_orbifolia_01"].map(h=>n.loadAsync(new URL("./reel-materials/"+h+"/"+h+".gltf",import.meta.url).href))),r=[],o=80,a=new Set;for(let{scene:h}of s)h.traverse(d=>{if(!d.isMesh)return;let f=d.material;a.has(f)||(Ff(f,e,.037,!1,t),Xa(f,.66,t),a.add(f));let g=new en().setFromBufferAttribute(d.geometry.attributes.position),y=new Ut(d.geometry,f,o);y.count=0,y.castShadow=!0,y.receiveShadow=!0;let m=g.getCenter(new I);m.y=g.min.y,r.push({mesh:y,center:m,height:g.max.y-g.min.y})});let c=new ct,l=new I,u=[];for(let h=0;h<5200&&u.length<590;h++){let d=h%3,f=d===0?-346+j(h,13)*263:d===1?-90+j(h,28)*301:78+j(h,59)*139,g=d===0?-95+j(h,83)*196:d===1?-203+j(h,47)*208:7+j(h,112)*171,y=St(f,g);if(y<14||y>53||Zn(f,g)<14||vr(f,g,4.6)||Wt(f,g,Se.x,Se.z,Se.rx*1.15,Se.rz*1.16)<1||Bt(f*.062,g*.063)<.53||u.some(([_,w])=>(f-_)**2+(g-w)**2<1.2**2))continue;let{mesh:m,center:p,height:b}=r[Math.floor(j(h,134)*r.length)];if(m.count>=o)continue;u.push([f,g]);let v=(.42+1.28*j(h,18)**1.32)/b;c.rotation.set(0,j(h,66)*Math.PI*2,0),c.scale.setScalar(v),l.copy(p).multiplyScalar(v).applyQuaternion(c.quaternion),c.position.set(f,y-.055,g).sub(l),c.updateMatrix(),m.setMatrixAt(m.count++,c.matrix)}i.add(...r.filter(({mesh:h})=>h.count>0).map(({mesh:h})=>h))}kt();kt();var VS=`
  varying vec2 texcoord;
  void main() {
    texcoord=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`;function v0(i,e,t){let n=Math.ceil(i/2),s=Math.ceil(e/2),r=new on(n,s,{type:nn,format:oi,depthBuffer:!1,minFilter:Ht,magFilter:Ht}),o={sceneDepth:{value:t},inverseProjection:{value:new Fe},projectionScale:{value:1},frameSize:{value:new ue(i,e)},strength:{value:1}},a=new Rt({uniforms:o,vertexShader:VS,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:`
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
    `});return{target:r,material:a,values:{occlusionFrame:{value:r.texture},inverseProjection:o.inverseProjection,occlusionSize:{value:new ue(n,s)},depthInput:o.sceneDepth},resize(c,l){r.setSize(Math.ceil(c/2),Math.ceil(l/2)),o.frameSize.value.set(c,l),this.values.occlusionSize.value.set(r.width,r.height)},focus(c,l){o.inverseProjection.value.copy(c.projectionMatrixInverse),o.projectionScale.value=c.projectionMatrix.elements[5],o.strength.value=1-.77*l}}}var M0=`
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
`;function Bf(i,e,t,n,s,r=!1,o=null){let a=o!==null,c=r||a?new Ni(e,t,Yn):null,l=new on(e,t,{type:nn,depthTexture:c}),u=r?v0(e,t,c):null,h={sceneDepth:{value:c},waterLevel:{value:o??0},dive:{value:0},sampleTime:{value:0},projectionInverse:{value:new Fe},cameraWorld:{value:new Fe}},d=new on(e,t,{type:nn,depthBuffer:!1}),f=new cn(2,2),g=new lr,y=`
    varying vec2 texcoord;
    void main() {
      texcoord = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,m=new Rt({vertexShader:y,fragmentShader:`
      uniform sampler2D inputFrame;
      uniform float weight;
      varying vec2 texcoord;
      ${u?M0:""}
      ${a?`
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
        ${a?"if(dive>.001)color+=scatterWater(texcoord);":""}
        gl_FragColor = vec4(color * weight, 0.0);
      }
    `,uniforms:{inputFrame:{value:l.texture},weight:{value:1/n},...u?.values,...h},blending:yl,blendSrc:Ea,blendDst:Ea,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1}),p=new Rt({vertexShader:y,fragmentShader:`
      uniform sampler2D exposedFrame;
      varying vec2 texcoord;
      void main() {
        gl_FragColor = vec4(texture2D(exposedFrame, texcoord).rgb, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,uniforms:{exposedFrame:{value:d.texture}},depthTest:!1,depthWrite:!1}),b=new Pe(f,p);b.frustumCulled=!1;let v=new ye(0),_=new ye,w=(S,T,x,M)=>{let E=i.getClearColor(_),C=i.getClearAlpha(),D=i.autoClear;i.setRenderTarget(d),i.setClearColor(v,0),i.clearColor(),i.setClearColor(E,C);for(let P=0;P<n;P++){let R=((P+.5)/n-.5)*s,N=Me.clamp(S+R,T,x-1e-7);i.setRenderTarget(l),i.autoClear=!0,M(N,P,(U,F)=>{u?.focus(U,F),a&&(h.dive.value=F,F>.001&&(U.updateMatrixWorld(),h.sampleTime.value=N,h.projectionInverse.value.copy(U.projectionMatrixInverse),h.cameraWorld.value.copy(U.matrixWorld)))}),u&&(i.setRenderTarget(u.target),i.autoClear=!1,b.material=u.material,i.render(b,g)),i.setRenderTarget(d),i.autoClear=!1,b.material=m,i.render(b,g)}i.setRenderTarget(null),i.autoClear=D,b.material=p,i.render(b,g)};return w.resize=(S,T)=>{l.setSize(S,T),d.setSize(S,T),u?.resize(S,T)},w}kt();var zf=72;function GS(i,e){for(let s of i.children)s.isGroup&&(s.visible=!1);let t=lu.merge([Ce.fog,{bladeAngle:{value:0},shutterArc:{value:zf/48},bladeTone:{value:new ye("#877e70")}}]),n=new Pe(new cn(.554,.554),new Rt({uniforms:t,transparent:!0,depthWrite:!1,side:yt,fog:!0,vertexShader:`
      varying vec2 rotorUV;
      #include <fog_pars_vertex>
      void main() {
        rotorUV=uv*2.-1.;
        vec4 mvPosition=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <fog_pars_fragment>
      varying vec2 rotorUV;
      uniform vec3 bladeTone;
      uniform float bladeAngle,shutterArc;
      void main(){
        float radius=length(rotorUV);
        float ring=smoothstep(.25,.39,radius)*(1.-smoothstep(.86,.985,radius));
        float pitch=.25*(radius-.44);
        float angle=atan(rotorUV.y,rotorUV.x)-bladeAngle+pitch;
        float sector=PI2/3.;
        float mark=abs(mod(angle+sector*.5,sector)-sector*.5);
        float edge=.09+fwidth(mark)*.35;
        float blur=1.-smoothstep(shutterArc*.5-edge,shutterArc*.5+edge,mark);
        float reflected=.85+.18*sin(angle+radius*1.6);
        gl_FragColor=vec4(bladeTone*reflected,ring*(.08+min(.75,.38/max(.51,shutterArc))*blur));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `}));return n.rotation.y=Math.PI*.5,n.position.x=-.023,n.name="Propeller shutter exposure",n.userData.exposureSurface=!0,i.parent.add(n),(s,r)=>{let o=e*zf*s;i.rotation.x=o,t.bladeAngle.value=-o,t.shutterArc.value=zf*r}}function b0(i,{canopyCenter:e,canopyRadii:t,windows:n,propellers:s}){let r=new st({name:"Canopy seals",color:2566435,roughness:.82}),o=new st({name:"Stainless fasteners",color:10064777,metalness:.74,roughness:.32}),a=new st({name:"Weathered access hardware",color:6444358,metalness:.63,roughness:.43}),c=new ke;c.name="Flight hardware and glazing seals",i.add(c);let l=(v,_,w=!1)=>new or(new qt(v,w),Math.max(18,v.length*2),_,6,w);function u(v,_,w,S=!1){let T=new Pe(l(v,_,S),w);return c.add(T),T}let[h,d]=e,[f,g,y]=t;function m(v,_,w=1.006){return new I(h-f*w*Math.cos(v)*Math.sin(_),d+g*w*Math.cos(_),y*w*Math.sin(v)*Math.sin(_))}for(let v of n){let _=[...Array(44)].map((w,S)=>{let T=S%11/11;return S<11?m(Me.lerp(v.from,v.to,T),v.top):S<22?m(v.to,Me.lerp(v.top,v.bottom,T)):S<33?m(Me.lerp(v.to,v.from,T),v.bottom):m(v.from,Me.lerp(v.bottom,v.top,T))});u(_,.02,r,!0),u(_.map(w=>w.clone().add(new I(0,.006,0))),.009,a,!0)}let p=new Fe;for(let v of[-1,1]){let _=i.getObjectByName(v<0?"Port engine":"Starboard engine");if(!_)continue;let w=[];for(let x=0;x<44;x++){let M=x/44*Math.PI*2;w.push(new I(-.39,.313*Math.cos(M),.319*Math.sin(M)))}let S=new Pe(l(w,.022,!0),a);_.add(S);let T=new Ut(new Cn(.024,8,6),o,14);for(let x=0;x<14;x++){let M=x/14*Math.PI*2;p.makeTranslation(-.413,.317*Math.cos(M),.323*Math.sin(M)),T.setMatrixAt(x,p)}_.add(T)}let b=s.map(({rotor:v,side:_})=>GS(v,_));return(v,_=1/48)=>{for(let w of b)w(v,_)}}kt();kt();var{clamp:S0,lerp:WS,smoothstep:w0}=Me,Ln={left:-.88,right:-.2,port:-.86,inboard:-.44,top:-.04},E0=-.511,R0=[i=>i.x-Ln.left,i=>Ln.right-i.x,i=>i.z-Ln.port,i=>Ln.inboard-i.z],XS=[...R0,i=>Ln.top-i.y];function T0(i,e,t){for(let n=1;n+1<i.length;n++)for(let s of[i[0],i[n],i[n+1]])e.push(s.point.x,s.point.y,s.point.z),t.push(s.normal.x,s.normal.y,s.normal.z)}function A0(i,e){let t=new $e;return t.setAttribute("position",new Ne(i,3)),t.setAttribute("normal",new Ne(e,3)),t}function qa(i,{deck:e=!1}={}){i.updateMatrix();let t=new rt().getNormalMatrix(i.matrix),{position:n,normal:s}=i.geometry.attributes,r=i.geometry.index,o={points:[],normals:[]},a={points:[],normals:[]};for(let c=0;c<(r?.count??n.count);c+=3){let l=[0,1,2].map(u=>{let h=r?r.getX(c+u):c+u;return{point:new I().fromBufferAttribute(n,h).applyMatrix4(i.matrix),normal:new I().fromBufferAttribute(s,h).applyNormalMatrix(t)}});for(let u of e?R0:XS){if(!l.length)break;let h=[],d=[],f=l.at(-1),g=u(f.point);for(let y of l){let m=u(y.point);if(g>=0!=m>=0){let p=g/(g-m),b={point:f.point.clone().lerp(y.point,p),normal:f.normal.clone().lerp(y.normal,p).normalize()};h.push(b),d.push(b)}(m>=0?h:d).push(y),f=y,g=m}T0(d,o.points,o.normals),l=h}T0(l,a.points,a.normals)}return a.points.length?(i.geometry=A0(o.points,o.normals),i.position.set(0,0,0),i.rotation.set(0,0,0),i.scale.set(1,1,1),i.updateMatrix(),A0(a.points,a.normals)):null}function C0(i,e,t,n,s,r){let o=new ke,a=new ke;a.name="Underside port airstair hinge";let c=new I((Ln.right+Ln.left)/2,E0,Ln.port);a.position.copy(c),o.add(a);let l=new ke;l.name="Rear-left boarding stairs",a.add(l);let u=new ke;l.add(u);let h=new I(c.x,-s,-2.34),d=new I(0,-.13,Ln.inboard-Ln.port),f=d.length(),g=Math.atan2(d.z,d.y),y=1.1,m=.62,p=new ke;p.name="Folding ventral hatch panel",a.add(p);let b=new st({color:8886951,metalness:.28,roughness:.55,emissive:4413802,emissiveIntensity:.3}),v=new an({color:16766113});function _(W,q,Z,ge){let de=new Pe(new On(...Z),q);return de.position.set(...ge),W.add(de),de}_(l,b,[m,.045,f],[0,d.y/2+.058,d.z/2]).rotation.x=g-Math.PI/2,u.position.copy(d);let w=d.clone().normalize().multiplyScalar(y);_(u,i,[m,.077,y],[0,w.y/2,w.z/2+.04]).rotation.x=g-Math.PI/2;function S(W,q,Z){let ge=d.clone().normalize();return Array.from({length:Z},(de,Re)=>{let ee=(Re+.56)/Z,ie=ge.y*ee*q,xe=ge.z*ee*q,ae=new ke;ae.position.set(0,ie,xe+.055),W.add(ae),_(ae,e,[m-.032,.052,.19],[0,0,0]),_(ae,n,[m-.075,.008,.075],[0,.03,0]);for(let re of[-1,1])_(ae,v,[.018,.016,.075],[re*(m/2-.034),.028,0]);return ae})}let T=S(l,f,3),x=S(u,y,4),M=new ke;M.name="Illuminated ventral hatch and access ladder",o.add(M);for(let W of[Ln.left+.008,Ln.right-.008]){let q=[[W,E0+.012,Ln.port],[W,-.595,Ln.inboard]];for(let Z=1;Z<q.length;Z++){let ge=new I(...q[Z-1]),de=new I(...q[Z]),Re=new Pe(new Gt(.018,.018,ge.distanceTo(de),10),v);Re.position.addVectors(ge,de).multiplyScalar(.5),Re.quaternion.setFromUnitVectors(new I(0,1,0),de.sub(ge).normalize()),M.add(Re)}}_(M,t,[.66,.043,.052],[c.x,c.y+.017,c.z+.035]);let E=Ln.inboard-.024,C=-.51,D=.305;for(let W of[-1,1])_(M,e,[.025,D-C,.036],[c.x+W*.225,(D+C)/2,E]);for(let W=0;W<6;W++)_(M,b,[.47,.026,.078],[c.x,WS(C,D,W/5),E-.028]);let P=new ur(16768428,17,13,2);P.position.set(c.x,-.46,-.44),M.add(P);let R,N=r?0:1,U=!0;function F(W,q=()=>-s){N=S0(N+(U?W:-W)/1.3,0,1);let Z=w0(N,0,.48),ge=w0(N,.48,1),de=f+y,Re=S0(q(h.x,h.z)+.065,c.y-de+.08,c.y-.15),ee=Re-c.y,ie=-Math.sqrt(de**2-ee**2),xe=Me.euclideanModulo(Math.atan2(ie,ee)-g,Math.PI*2);a.rotation.x=xe*Z,l.scale.set(1,ge,ge),h.set(c.x,Re,c.z+ie),l.visible=ge>.001,M.visible=N>.06,R&&(R.visible=N>.04);for(let ae of T)ae.rotation.x=-a.rotation.x;for(let ae of x)ae.rotation.x=-a.rotation.x}function H(W){let q=qa(W);if(!q)return;let Z=new oa(q,180);Z.translate(0,-.006,0),R=new Di(Z,new rs({color:n.color})),R.visible=N>.04,R.name="Ventral hatch perimeter seal",R.raycast=()=>{},o.add(R),q.translate(-c.x,-c.y,-c.z);let ge=new Pe(q,i);ge.name="Curved underside boarding hatch",p.add(ge)}function B(W){U=W,r||F(1/0)}function k(W){for(let q=W;q;q=q.parent)if(q===a||q===M)return!0;return!1}return F(0),{assembly:o,stairs:l,sill:c,toe:h,update:F,setDeployed:B,fitDoor:H,contains:k}}var Hf={red:{label:"Red",hull:14228773,underside:5708580,trim:11384766,fittings:9050405,metalness:.12,roughness:.28},yellow:{label:"Yellow Submarine",hull:16765466,underside:14187289,trim:16772530,fittings:15750190,metalness:.08,roughness:.34},nautilus:{label:"Nautilus",hull:15117366,underside:5322535,trim:12751951,fittings:9852986,metalness:.38,roughness:.39},"sand-beige":{label:"Sand Beige Metallic",hull:12758665,underside:5721668,trim:9205346,fittings:10305846,metalness:.48,roughness:.36,stripe:11672357}},P0="red";var ui=[-.04,.22,0],$n=[1.68,1.28,1.16],I0=1.3,Vf=14.35,s2=Vf*.3048,kf=.33,L0=.95;function qS(i,e,t){let n=new ke;n.name="Retractable landing gear";let s=.145,r=new Gt(s,s,.092,24),o=new Gt(.074,.074,.104,20),a=new Gt(.032,.046,1,12),c=new Gt(.026,.026,.245,12),l=[[1.2,-.44,0],[-1.16,-.36,-.65],[-1.16,-.36,.65]].map(([d,f,g],y)=>{let m=new ke;m.name=["Nose gear","Port main gear","Starboard main gear"][y],m.position.set(d,f,g),n.add(m);let p=new Pe(a,e),b=new ke;b.scale.x=1/I0;let v=new ke;b.add(v),m.add(p,b);let _=new Pe(c,i);_.rotation.x=Math.PI/2,v.add(_);for(let w of[-1,1]){let S=new Pe(r,t),T=new Pe(o,i);S.rotation.x=T.rotation.x=Math.PI/2,S.position.z=T.position.z=w*.075,v.add(S,T)}return{x:d,y:f,z:g,piston:p,wheelCarrier:b,wheels:v}}),u=1;function h(d,f=1/0,g=()=>-L0,y=0){if(u=d?Math.min(1,u+f/.85):Math.max(0,u-f/.85),n.visible=u>0,!n.visible)return;let m=Me.smoothstep(u,0,1);for(let{x:p,y:b,z:v,piston:_,wheelCarrier:w,wheels:S}of l){let T=Math.min(-.1,g(p,v)+s-b);w.position.y=Me.lerp(0,T,m),y&&(S.rotation.z=(S.rotation.z-y*f/s)%(2*Math.PI)),_.scale.y=Math.max(.001,-w.position.y),_.position.y=w.position.y/2}}return h(!0),{gear:n,update:h}}function YS(i,e,t,n,s){let r=new ke;r.name=e<0?"Port propeller assembly":"Starboard propeller assembly",r.position.x=-.58,r.visible=!1,i.add(r);let o=new Pe(new Gt(.088,.109,.74,18),t);o.rotation.z=Math.PI/2,o.position.x=.36,r.add(o);let a=new Pe(new as(.277,.026,9,44),n);a.rotation.y=Math.PI/2,r.add(a);let c=new On(.033,.213,.026);for(let d=0;d<3;d++){let f=new ke;f.rotation.x=Math.PI/3+d*Math.PI*2/3;let g=new Pe(c,t);g.position.set(.043,.15,0),f.add(g),r.add(f)}let l=new ke;l.name="Propeller rotor",r.add(l);let u=new Pe(new Cn(.084,16,12),t);u.scale.x=1.37,l.add(u);let h=new Cn(1,14,10);for(let d=0;d<3;d++){let f=new ke;f.rotation.x=d/3*Math.PI*2;let g=new Pe(h,s);g.position.y=.146,g.scale.set(.023,.118,.058),g.rotation.set(.27*e,-.43*e,.17*e),f.add(g),l.add(f)}return{assembly:r,rotor:l,side:e}}var KS=35,ZS=20,jS=KS/(Vf*I0),JS=ZS/Vf,Ya=[{name:"Starboard window",from:.75,to:1.81,top:.69,bottom:1.39},{name:"Windshield",from:1.92,to:4.36,top:.59,bottom:1.41},{name:"Port window",from:4.47,to:5.53,top:.69,bottom:1.39}];function D0(i,e,t=i){let n=new ke;n.name="Canopy";let s=Math.acos((.02-ui[1])/$n[1]);function r(a,c,l,u,h,d){if(u=Math.min(u,s),l>=u)return;let f=new Cn(1,Math.ceil((c-a)*16),28,a,c-a,l,u-l),g=new Pe(f,h);g.name=d,g.position.set(...ui),g.scale.set(...$n),n.add(g)}r(0,Ya[0].from,0,Math.PI,i,"Starboard aft cabin wall");let o=Ya[0].from;for(let{name:a,from:c,to:l,top:u,bottom:h}of Ya)c>o&&r(o,c,0,Math.PI,t,"Canopy pillar"),r(c,l,0,u,i,"Canopy roof"),r(c,l,h,h+.045,t,"Window sill"),r(c,l,h+.045,Math.PI,i,"Lower cabin shell"),r(c,l,u,h,e,a),o=l;return r(o,Math.PI*2,0,Math.PI,i,"Aft cabin wall"),n}function $S(i){let e=new ke;e.name="Four-seat cockpit furniture";let t=new st({color:2699578,roughness:.64}),n=new st({name:"White seat upholstery",color:15988214,roughness:.85}),s=new st({color:12963541,metalness:.28,roughness:.47}),r=new an({color:1057843});function o(P,R,N,U,F){let H=new Pe(new On(...U),N);return H.name=R,H.position.set(...F),P.add(H),H}for(let[P,R]of[["Front",.42],["Rear",-.43]])for(let[N,U]of[["left",-.31],["right",.31]]){let F=new ke;F.name=`${P} ${N} seat`,F.position.set(R,0,U),e.add(F),o(F,"Seat pedestal",s,[.23,.105,.19],[0,.38,0]),o(F,"Seat cushion",n,[.29,.085,.25],[.02,.465,0]),o(F,"Seat back",n,[.065,.245,.25],[-.136,.57,0]).rotation.z=.11,o(F,"Headrest",n,[.075,.065,.155],[-.15,.715,0]);for(let H of[-1,1])o(F,"Armrest",n,[.18,.045,.038],[-.03,.54,H*.142])}let a=new ke;a.name="Flight dashboard",e.add(a);let c=.89,l=P=>i?Me.smoothstep(P,.456,.88):0,u=P=>1.015-.55*P*P-l(P)*.069,h=P=>Math.atan(-1.1*P),d=(P,R)=>ui[0]+$n[0]*Math.sqrt(Math.max(0,1-((P-ui[1])/$n[1])**2-(R/$n[2])**2))-.045;function f(P,R,N,U,F,H=0){let B=new $e,k=[],W=[],q=[],Z=36;for(let de=0;de<=Z;de++){let Re=de/Z,ee=H+(2*Re-1)*N;if(k.push(...U(ee),...F(ee)),W.push(Re,0,Re,1),de<Z){let ie=de*2;q.push(ie,ie+2,ie+1,ie+2,ie+3,ie+1)}}B.setAttribute("position",new Ne(k,3)),B.setAttribute("uv",new Ne(W,2)),B.setIndex(q),B.computeVertexNormals();let ge=new Pe(B,R);return ge.name=P,a.add(ge),ge}let g=P=>{let R=.642+.185*(1-Me.smoothstep(Math.abs(P),.44,.85)),N=i?Me.smoothstep(P,.435,.57):0;return Me.lerp(R,.815,N)},y=P=>[u(P)+.035,.37,P],m=P=>[u(P),g(P),P],p=(P,R)=>N=>{let U=g(N);return[u(N)+.035*(U-P)/(U-.37)-R,P,N]},b=ui[1]+$n[1]*Math.cos(Ya[1].bottom)-.02,v=P=>[d(b,P),b,P],_=P=>[d(.37,P),.37,P];f("Curved dashboard fascia",s,c,y,m),f("Dashboard below the windshield",t,c,m,v),f("Dashboard underside",t,c,_,y);for(let P of[-1,1]){let R=P*c,N=new $e;N.setAttribute("position",new Ne([...y(R),...m(R),...v(R),..._(R)],3)),N.setIndex(P<0?[0,1,2,0,2,3]:[0,2,1,0,3,2]),N.computeVertexNormals(),a.add(new Pe(N,t))}f("Curved instrument bezel",t,.322,p(.519,.005),p(.617,.005));let w=f("Flight readout",r.clone(),.302,p(.529,.009),p(.607,.009)),S={};for(let[P,R]of[["flight",-.225],["navigation",.225]]){f(`${P} monitor bezel`,t,.207,p(.63,.005),p(.813,.005),R);let N=f(`${P} monitor`,new an({color:1189947,toneMapped:!1}),.194,p(.642,.009),p(.801,.009),R);N.userData.dashboardAction="openHelm",S[P]=N}let T;if(i){f("Starboard science console surround",t,.188,p(.583,.004),p(.805,.004),.682),f("Starboard science display bezel",r,.174,p(.601,.01),p(.793,.01),.682);let H=f("Starboard science display",r.clone(),.162,p(.615,.015),p(.782,.015),.682),B=new I(...p(.6985,.015)(.682));H.geometry.translate(-B.x,-B.y,-B.z),H.position.copy(B);let k=p(.6985,.015)(.682-.01),W=p(.6985,.015)(.682+.01),q=new I(-1,.2,(W[0]-k[0])/.02).normalize(),Z=B.clone().addScaledVector(q,.68).add(new I(0,.1,0)),ge=[-.162,.162].flatMap(de=>[.615,.782].map(Re=>new I(...p(Re,.015)(.682+de))));T={panel:H,eye:Z,corners:ge}}let x={},M=new an({color:16762474}),E=new an({color:15266804});for(let[P,R]of[["speed",-1],["throttle",1]]){let N=new ke;N.name=`${P} instrument pod`;let U=R*.448;N.position.set(u(U),.514,U),N.rotation.y=h(U),a.add(N);let F=new ke;F.name=`${P} analog gauge`,F.position.x=-.031,F.rotation.y=-Math.PI/2,N.add(F);let H=new Pe(new sr(.084,32),r);F.add(H);let B=new Pe(new as(.085,.005,6,36),t);B.position.z=.004,F.add(B);for(let W=0;W<=8;W++){let q=-Math.PI*.75+W*Math.PI*1.5/8;o(F,"Gauge tick",E,[.003,.011,.002],[.068*Math.sin(q),.068*Math.cos(q),.004]).rotation.z=-q}let k=new ke;k.position.z=.009,F.add(k),o(k,"Gauge needle",M,[.004,.064,.003],[0,.025,0]),x[P]=k}let C=new ke;C.name="Dashboard controls",a.add(C);for(let[P,R,N,U]of[[0,"blastoff","BLASTOFF",6610093],[1,"lowerThrust","\u2212",7650047],[2,"raiseThrust","+",7650047],[3,"brake","BRAKE",16760678],[4,"return","HOME",12888052]]){let F=(P-2)*.114,H=u(F),B=o(C,"Control housing",t,[.034,.067,.1],[H+.008,.477,F]),k=o(C,N,new st({color:U,roughness:.54}),[.018,.05,.084],[H-.016,.477,F]);B.rotation.y=k.rotation.y=h(F),k.userData.dashboardAction=R}let D=[-.31,.31].map(P=>{let R=new Pe(new as(.052,.012,8,24),t);return R.name="Steering yoke",R.position.set(.88,.421,P),R.rotation.y=Math.PI/2,a.add(R),R});return{furniture:e,display:w,controls:C,needles:x,helmDisplays:S,yokes:D,scienceStation:T}}function QS({science:i=!1,boardingAccess:e=!1}={}){let t=new ke;t.name="Cockpit";let n=new st({name:"White cabin wall panels",color:15856884,roughness:.66,side:tn}),s=new an({visible:!1}),r=new st({color:14739179,metalness:.08,roughness:.49,side:tn}),o=D0(n,s,r);t.add(o);let a=new Pe(new Gt(1,1,.05,80),new st({color:3421749,roughness:.92})),c=Math.sqrt(1-((kf-ui[1])/$n[1])**2);a.position.set(ui[0],kf-.025,0),a.scale.set($n[0]*c,1,$n[2]*c),t.add(a);let l=new Pe(new cn(jS,JS),new st({color:5785401,roughness:.85}));if(l.name="35 \xD7 20 ft cockpit floor",l.rotation.x=-Math.PI/2,l.position.set(ui[0],kf+.0015,0),t.add(l),e){let p=new ke;p.name="Interior boarding hatch cover";for(let b of[a,l]){let v=qa(b,{deck:!0});v&&p.add(new Pe(v,b.material))}t.add(p)}let{furniture:u,display:h,controls:d,needles:f,helmDisplays:g,yokes:y,scienceStation:m}=$S(i);return t.add(u),{cockpit:t,display:h,controls:d,needles:f,helmDisplays:g,yokes:y,scienceStation:m}}function ew(i,e){let t=new Cn(1,112,56),n=t.attributes.position,s=t.index.array,r=[];for(let o=0;o<s.length;o+=3){let a=[0,0,0];for(let l=0;l<3;l++){let u=s[o+l];a[0]+=n.getX(u)/3,a[1]+=n.getY(u)/3,a[2]+=n.getZ(u)/3}a.reduce((l,u,h)=>l+((i[h]+u*e[h]-ui[h])/$n[h])**2,0)>=1.002&&r.push(s[o],s[o+1],s[o+2])}return t.setIndex(r),t}function N0({animateBoarding:i=!1,reelDetail:e=null}={}){let t=new ke;t.name="Nautilus saucer";let n=Hf[P0],s=new st({color:13555164,metalness:.83,roughness:.31}),r=new ln({name:"Golden yellow brass",color:n.hull,metalness:n.metalness,roughness:n.roughness,clearcoat:.32}),o=r.clone(),a={value:new ye},c={value:0};o.onBeforeCompile=ae=>{ae.uniforms.stripeColor=a,ae.uniforms.stripeEnabled=c,ae.vertexShader=`varying vec3 hullPosition;
`+ae.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
hullPosition = position;`),ae.fragmentShader=`varying vec3 hullPosition;
uniform vec3 stripeColor;
uniform float stripeEnabled;
`+ae.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float stripeDistance = abs(hullPosition.y - .32 * hullPosition.x - .13);
        float stripe = 1.0 - smoothstep(.125, .14, stripeDistance);
        diffuseColor.rgb = mix(diffuseColor.rgb, stripeColor, stripe * stripeEnabled);
      `)};let l=new st({name:"Dark bronze",color:n.underside,metalness:.54,roughness:.48}),u=new st({name:"Brass trim",color:n.trim,metalness:.55,roughness:.35}),h=new st({name:"Copper fittings",color:n.fittings,metalness:.57,roughness:.39}),d=new st({color:3226704,metalness:.63,roughness:.45}),f=new st({color:2702407,roughness:.72}),g=new ln({color:1216406,metalness:.19,roughness:.22,clearcoat:.9,emissive:1066057,emissiveIntensity:.38}),y=new st({color:16764277,emissive:16753460,emissiveIntensity:1.25}),m=new st({color:3306633,emissive:4640767,emissiveIntensity:.2}),p=new Cn(1,48,24);function b(ae,re,ve,ze){let G=new Pe(ae,re);return G.position.set(...ve),ze&&G.scale.set(...ze),t.add(G),G}let v=new Cn(1,48,24,0,Math.PI*2,.61,Math.PI-.61),_=b(v,l,[.16,-.17,0],[2.03,.56,1.2]);_.name="Ventral hull";let w=C0(l,s,u,f,L0,i);t.add(w.assembly);let S=[.18,.03,0],T=[2.23,.54,1.33],x=b(p,o,S,T),M=b(ew(S,T),o,S,T);w.fitDoor(_),qa(x),qa(M),x.name="Upper hull",M.name="Exposed cockpit hull",M.visible=!1;let E=b(new as(1,.013,8,96),u,[.18,-.09,0],[2.17,1.29,1]);E.rotation.x=Math.PI/2;let C=D0(r,g,u);t.add(C);let D=new Ut(new Cn(.022,8,6),h,56);D.name="Hull seam rivets";let P=new Fe;for(let ae=0;ae<D.count;ae++){let re=ae*2*Math.PI/D.count;P.makeTranslation(.18+2.19*Math.cos(re),-.1,1.31*Math.sin(re)),D.setMatrixAt(ae,P)}t.add(D);let R=new qt([-1.3,-.95,-.45,.15,.7,.86].map(ae=>{let re=ui[1]+$n[1]*Math.sqrt(1-((ae-ui[0])/$n[0])**2);return new I(ae,re+.016,0)})),N=new Pe(new or(R,40,.034,8,!1),h);N.name="Copper canopy ridge",t.add(N);let U=new po,F=ae=>{let re=(ae-.74)/1.65;return 1.415-2.2*re**2+.925*re**3+1.1*re*(1-re)**2};U.moveTo(.74,1.26),U.lineTo(.74,F(.74));for(let ae=.78;ae<1.1;ae+=.04)U.lineTo(ae,F(ae));for(let ae=0;ae<10;ae++){let re=1.12+ae*.12;U.lineTo(re,F(re)),U.lineTo(re+.075,F(re+.075)+.074-ae*.003),U.lineTo(re+.083,F(re+.083))}U.lineTo(2.39,.14),U.lineTo(2.39,.04),U.lineTo(2.26,.12);for(let ae=0;ae<=32;ae++){let re=2.22-ae*.045;U.lineTo(re,F(re)-.105)}U.closePath();let H=new ga(U,{depth:.056,bevelThickness:.009,bevelSize:.006,bevelSegments:1});H.translate(0,0,-.028);let B=new Pe(H,h);B.name="Copper bow ridge",t.add(B);let k=[];for(let ae of[-1,1]){let re=ae*.65,ve=b(p,d,[1.97,.25,re],[.12,.214,.238]),ze=b(p,y,[2.045,.284,re+ae*.028],[.085,.165,.18]);ve.rotation.set(0,-ae*.38,.5),ze.rotation.copy(ve.rotation),ze.name=ae<0?"Port headlight":"Starboard headlight",k.push(ze)}let W=new as(.277,.03,10,40),q=new On(.024,.102,.025),Z=[],ge=0,de=0;function Re(ae,re,ve=0){ge=Me.clamp(ge+(ae?re:-re)/.68,0,1);let ze=Me.smoothstep(ge,0,1);de=Me.damp(de,ae?29*Me.clamp(ve,0,1):0,5.5,re);for(let{assembly:G,rotor:le,side:pe}of Z)G.visible=ze>0,G.position.x=-.25-.83*ze,le.rotation.x=(le.rotation.x+pe*de*ze*re)%(Math.PI*2)}for(let ae of[-1,1]){let ze=function(G,le,pe,me){let _e=new Pe(G,le);return _e.position.set(...pe),me&&_e.scale.set(...me),ve.add(_e),_e};var xe=ze;let re=ae*1.26,ve=new ke;ve.name=ae===-1?"Port engine":"Starboard engine",ve.position.set(-2.3,.19,re),t.add(ve),Z.push(YS(ve,ae,d,s,u)),b(p,r,[-1.82,.09,ae*.73],[.54,.21,.7]).rotation.y=ae*.28,ze(p,r,[0,0,0],[.65,.39,.4]),ze(p,h,[-.22,.54,0],[.17,.57,.12]).rotation.z=.4,ze(p,d,[.505,0,0],[.135,.301,.301]),ze(W,u,[.596,0,0]).rotation.y=Math.PI/2,ze(p,m,[.585,0,0],[.058,.247,.247]).name="Turbine",ze(p,h,[.639,0,0],[.046,.081,.081]);for(let G=0;G<12;G++){let le=G*Math.PI/6;ze(q,s,[.632,.169*Math.cos(le),.169*Math.sin(le)]).rotation.x=le+.44}}b(p,r,[-.4,1.44,0],[.29,.19,.21]),b(p,u,[-.52,1.67,0],[.07,.29,.065]).rotation.z=.34,b(p,h,[-.61,1.93,0],[.105,.105,.105]);let ee=qS(u,s,f);t.add(ee.gear);let ie=e?.(t,{canopyCenter:ui,canopyRadii:$n,windows:Ya,propellers:Z})??null;if(e){let re=QS().cockpit.getObjectByName("Four-seat cockpit furniture");re&&(re.userData.interiorOnly=!0,t.add(re))}return{ship:t,boarding:w,updateLandingGear:ee.update,updatePropellers:Re,setRotorExposure:ie,headlights:k,setCockpitHull(ae){x.visible=C.visible=N.visible=B.visible=!ae,M.visible=ae},setPaint(ae){let re=typeof ae=="string"?Hf[ae]:ae;!re||!Number.isInteger(re.hull)||(r.color.setHex(re.hull),r.metalness=re.metalness,r.roughness=re.roughness,o.color.copy(r.color),o.metalness=re.metalness,o.roughness=re.roughness,c.value=re.stripe===void 0?0:1,re.stripe!==void 0&&a.value.setHex(re.stripe),l.color.setHex(re.underside),u.color.setHex(re.trim),h.color.setHex(re.fittings),g.color.setHex(re.glass??1216406),g.emissive.setHex(re.glassGlow??1066057),y.color.setHex(re.lamp??16764277),y.emissive.setHex(re.lampGlow??16753460))},setUnderway(ae){m.emissiveIntensity=ae?1.7:.2,w.setDeployed(!ae)}}}var Wf=25,tw=[{end:5,label:"PACIFIC OCEAN  /  APPROACH",title:"ISLA NUBLAR",sub:"A NAUTILUS EXPEDITION",camera:[[-525,137,365],[-472,118,300],[-392,98,249]],ship:[[-474,104,326],[-405,90,257],[-300,74,198]],aim:[[-288,76,197],[-231,68,148],[-205,72,58]]},{end:10.4,label:"01  /  CANOPY BASIN",title:"Land of giants",sub:"BRACHIOSAURUS  \xB7  DIPLODOCUS",camera:[[-331,56,63],[-301,52,43],[-263,52,16]],ship:[[-309,48,18],[-264,47,-8],[-215,48,-38]],aim:[[-250,34,-10],[-239,33,-34],[-188,30,-61]]},{end:15.4,label:"02  /  EASTERN RIVER",title:"Along the river",sub:"BARYONYX  \xB7  DEINOCHEIRUS",camera:[[224,53,162],[198,49,114],[183,52,75]],ship:[[206,43,118],[163,44,72],[148,53,25]],aim:[[149,26,94],[143,24,66],[125,27,34]]},{end:17,label:"03  /  CENTRAL LAGOON",title:"The lagoon pass",sub:"LAGOON STATION",camera:[[66,53,245],[38,37,213],[15,27,185]],ship:[[69,51,185],[32,35,140],[0,23,98]],aim:[[-26,23,119],[-30,24,111],[-25,20,101]]},{end:20,label:"03  /  CENTRAL LAGOON",title:"Below the surface",sub:"PLESIOSAURUS  \xB7  MOSASAURUS  \xB7  ICHTHYOSAURUS",submerged:!0,camera:[[4,10.45,119],[7,10.7,112],[14,10.4,110]],ship:[[-3,19,102],[8,19.8,97],[20,23,90]],aim:[[-2,11.3,105],[3,11.3,105],[9,11.2,105]]},{end:25,label:"04  /  NORTHERN HIGHLANDS",title:"Into the highlands",sub:"NAUTILUS EXPEDITION",camera:[[274,103,-43],[216,129,-116],[143,184,-190]],ship:[[220,91,-66],[152,132,-151],[73,193,-256]],aim:[[12,166,-257],[-18,183,-273],[-52,201,-290]]}];function Ka(i,e,t){return i.customProgramCacheKey=()=>e+":"+t,i.onBeforeCompile=n=>{n.vertexShader=`varying vec3 texturePoint;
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
    `)},i}function nw(i){let e=new Set;i.traverse(t=>{if(t.isMesh)for(let n of[t.material].flat()){if(e.has(n))continue;if(e.add(n),t.name.endsWith("window")){n.color.set("#456679"),n.emissiveIntensity=.035,n.metalness=.06,n.roughness=.115,n.transmission=.61,n.thickness=.12,n.attenuationColor.set("#618a95"),n.attenuationDistance=.59,n.clearcoatRoughness=.11,n.envMapIntensity=1.45;continue}if(n.name!=="Golden yellow brass")continue;let s=n.onBeforeCompile.bind(n),r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"-expedition-enamel",n.onBeforeCompile=o=>{s(o),o.vertexShader=`varying vec3 panelPaintPoint;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panelPaintPoint=position;`),o.fragmentShader=`varying vec3 panelPaintPoint;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          vec3 p=panelPaintPoint;
          vec3 cell=floor(p*473.);
          vec3 fleckPoint=fract(cell*.1031+vec3(.011,.021,.073));
          fleckPoint+=dot(fleckPoint,fleckPoint.yzx+33.33);
          float flake=fract((fleckPoint.x+fleckPoint.y)*fleckPoint.z);
          float mip=1.-smoothstep(.04,.48,length(fwidth(p*473.)));
          float handling=sin(p.x*8.+p.z*7.)*sin(p.y*5.-p.z*6.);
          float rain=sin(72.*atan(p.z,p.x)+sin(p.x*13.))*(1.-smoothstep(-.36,.35,p.y));
          roughnessFactor=clamp(roughnessFactor+.040*handling+.07*rain+.055*mip*(flake-.5),.22,.64);
          diffuseColor.rgb*=.97+.037*handling-.015*rain;
        `)}}})}async function U0(i){let e=new ar,t=async(u,h=!0)=>{let d=i?u.replace(".jpg","-live.jpg"):u,f=await e.loadAsync(new URL("./reel-materials/"+d,import.meta.url).href);return f.wrapS=f.wrapT=yi,f.colorSpace=h?It:Si,f.anisotropy=8,{value:f}},[n,s,r,o,a,c,l]=await Promise.all([t("leafy-grass-color.jpg"),t("forest-floor-color.jpg"),t("rock-color.jpg"),t("leafy-grass-normal.jpg",!1),t("lagoon-sand-color.jpg"),t("volcanic-rock-color.jpg"),t("volcanic-rock-normal.jpg",!1)]);return{grass:n,leafLitter:s,stone:r,grassNormal:o,lagoonSand:a,cliff:c,cliffNormal:l}}function iw(i,e,t,n){let s=i.onBeforeCompile.bind(i),r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"-terrain-photographs",i.onBeforeCompile=o=>{s(o),Object.assign(o.uniforms,e),o.uniforms.rainStrength=n,o.fragmentShader=`uniform float rainStrength;
      uniform sampler2D grass, leafLitter, stone, grassNormal, lagoonSand, cliff, cliffNormal;
`+o.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
      vec2 bedUv=(texturePoint.xz-vec2(${Se.x*t},${Se.z*t}))
        /vec2(${Se.rx*t},${Se.rz*t});
      float bedCoverage=(1.-smoothstep(.79,1.04,dot(bedUv,bedUv)))*
        (1.-smoothstep(11.5,13.5,texturePoint.y));
      vec3 sandDetail=texture2D(lagoonSand,groundUv*.55).rgb;
      diffuseColor.rgb*=mix(vec3(1.),clamp(sandDetail/vec3(.162,.117,.094),.39,1.78),bedCoverage*.75);
      float damp=rainStrength*(.42+.58*smoothstep(.24,.69,scaleNoise))*(1.-bedCoverage);
      // Damp sand extends slightly above the current waterline.
      float shoreVariation=grain(texturePoint*.43);
      float lagoonEdge=1.-smoothstep(.94,1.40,dot(bedUv,bedUv));
      float lagoonMargin=texturePoint.y-${Se.y.toFixed(2)};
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
      `)}}function sw(i,e,t,n,s,r){let o=new cn(Yt,Yt,Pn,Pn);o.rotateX(-Math.PI/2);let a=o.attributes.position,c=new Float32Array(a.count*3),l=new Uint8Array(a.count),u=new ye("#344c2b"),h=new ye("#bca989"),d=new ye("#62774a"),f=new ye("#48443a"),g=new ye("#7e7365"),y=new ye("#554432"),m=new ye,p=Pn+1,b=Yt/Pn;for(let S=0;S<a.count;S++)a.setY(S,dn(a.getX(S),a.getZ(S)));for(let S=0;S<a.count;S++){let T=a.getX(S),x=a.getZ(S),M=a.getY(S),E=Bt(T*.11,x*.11),C=Bt(T*.047,x*.064),D=Bt(T*.18+E*3,x*.23+C*2),P=S%p,R=P>0?S-1:S,N=P<Pn?S+1:S,U=S>=p?S-p:S,F=S+p<a.count?S+p:S,H=Math.hypot((a.getY(N)-a.getY(R))/((N-R)*b),(a.getY(F)-a.getY(U))/((F-U)/p*b));m.copy(u).lerp(d,E*.55+C*.45),m.lerp(y,mt(D,.46,.77)*mt(H,.11,.37)*.62),m.lerp(h,(1-mt(M,-.7,10))*.94),m.lerp(f,mt(M,49,113));let B=mt(M,68,130),k=Bt(T*.115+M*.073,x*.13-M*.022),W=Bt(T*.16+M*.14,x*.124-M*.084);m.lerp(g,B*(.18+.48*k)*(.73+.28*W)),m.multiplyScalar(1-B*mt(H,.39,.92)*(.12+.24*(1-k))),M>8&&Math.abs(M-Se.y)<5&&Wt(T,x,Se.x,Se.z,Se.rx,Se.rz)<1.16&&m.lerp(h,(1-mt(Math.abs(M-Se.y),1,5))*.56);let q=M-Ro(x);if(T>105&&T<287&&x>-229&&x<298&&Math.abs(q)<2.1){let Z=1-mt(Zn(T,x),8,14);m.lerp(y,Z*(1-mt(q,.32,2.1))*(.59+.35*E))}m.multiplyScalar(.8+.32*E),c.set([m.r,m.g,m.b],S*3),l[S]=Math.round(255*Kt((M+38)/82,0,1))}o.setAttribute("color",new Ne(c,3)),o.computeVertexNormals();let v=new Pe(o,Ka(new st({vertexColors:!0,roughness:.91}),2.4,.81));v.name="Island terrain";let _=S=>{iw(v.material,S,n,s),v.material.needsUpdate=!0};e&&_(e),t&&Mr(v.material,t,n,Se),r?.apply(v.material),v.receiveShadow=!0,i.add(v);let w=new si(l,Pn+1,Pn+1,bo);return w.minFilter=w.magFilter=_t,w.needsUpdate=!0,{texture:w,setPhotographs:_}}function F0(i,e,t,n){let s=new Ls(1,4),r=s.attributes.position,o=new I;for(let v=0;v<r.count;v++){o.fromBufferAttribute(r,v);let _=o.clone(),w=Bt(_.x*2.4+_.y*1.8,_.z*2.7-_.y*.67),S=Bt(_.x*7.1+_.z*3.8,_.y*6.4-_.z*2.7),T=.76+.42*w+.13*S;o.multiplyScalar(T),o.y=Math.max(-.46,o.y*.78+(Bt(_.x*4,_.z*4)-.5)*.15),r.setXYZ(v,o.x,o.y,o.z)}s.computeVertexNormals();let a=s.attributes.normal,c=new Map,l=v=>[r.getX(v),r.getY(v),r.getZ(v)].map(_=>Math.round(_*1e5)).join(",");for(let v=0;v<r.count;v++){let _=l(v);c.has(_)||c.set(_,new I),c.get(_).add(o.fromBufferAttribute(a,v))}for(let v of c.values())v.normalize();for(let v=0;v<r.count;v++)o.fromBufferAttribute(a,v).lerp(c.get(l(v)),.78).normalize(),a.setXYZ(v,o.x,o.y,o.z);let u=new st({map:n.cliff.value,normalMap:n.cliffNormal.value,normalScale:new ue(.47,.47),roughness:.89}),h=215,d=new Ut(s,u,h),f=new Nt,g=new ke,y=[];for(let v=79;v<=jt;v+=.25)e.follow(v,f,g),y.push([f.position.clone(),g.position.clone()]);let m=new ct,p=new ye,b=new I;d.count=0;for(let v=0;v<3500&&d.count<h;v++){let _=j(v,601)*Math.PI*2,w=35+j(v,619)*104,S=-63+w*Math.cos(_),T=-286+w*Math.sin(_),x=St(S,T),M=Bt(S*.073+13,T*.055-4),E=Math.hypot(dn(S+1,T)-dn(S-1,T),dn(S,T+1)-dn(S,T-1))*.5;if(x<68||M<.5||E>.94)continue;let C=.49+j(v,651)**2.7*3.6,D=1.04*C,P=.97*C,R=C*(.35+j(v,714)*.53);b.set(S*t,x,T*t);let N=Math.max(D,P)*t;y.some(([U,F])=>b.distanceToSquared(U)<(N+4.5)**2||b.distanceToSquared(F)<(N+10)**2)||(m.position.set(S,x-R*.35,T),m.rotation.set((j(v,735)-.5)*.42,j(v,652)*Math.PI*2,(j(v,980)-.5)*.63),m.scale.set(D,R,P*.78),m.updateMatrix(),d.setMatrixAt(d.count,m.matrix),d.setColorAt(d.count++,p.setScalar(.83+.31*j(v,612))))}d.castShadow=!0,d.receiveShadow=!0,i.add(d)}function rw(i){let e=new $e,t=[],n=[];for(let c=0;c<9;c++){let l=c*2.399963,u=Math.cos(l),h=Math.sin(l),d=.34+j(c,7)*.62,f=.12+.1*j(c,21),g=.15+.22*j(c,44),y=(m,p)=>[u*(f+g*m*m)+h*p,m*d*(1-.18*m*m),h*(f+g*m*m)-u*p];for(let m=0;m<4;m++){let p=m/4,b=(m+1)/4,v=.041*(1-p)**.74,_=.041*(1-b)**.74,w=.57+.43*p,S=.57+.43*b;t.push(...y(p,-v),...y(p,v),...y(b,-_),...y(p,v),...y(b,_),...y(b,-_));for(let T of[w,w,S,w,S,S])n.push(T,T,T)}}e.setAttribute("position",new Ne(t,3)),e.setAttribute("color",new Ne(n,3)),e.computeVertexNormals();let s=new Ut(e,new st({color:10725223,vertexColors:!0,side:yt,roughness:.91}),9600),r=new ct,o=new ye,a=0;for(let c=0;c<13500&&a<9600;c++){let l=c%3===0,u=l?74+j(c,19)*166:-350+j(c,19)*465,h=l?2+j(c,29)*175:-185+j(c,29)*285,d=dn(u,h);d<12||Zn(u,h)<14||Bt(u*.14,h*.14)<.36||vr(u,h,3.3)||(r.position.set(u,d-.12,h),r.rotation.y=j(c,72)*Math.PI*2,r.scale.setScalar(.45+j(c,49)*1.65),r.updateMatrix(),s.setMatrixAt(a,r.matrix),o.setHSL(.16+j(c,12)*.13,.24+j(c,17)*.38,.42+j(c,22)*.27),s.setColorAt(a++,o))}s.count=a,s.receiveShadow=!0,i.add(s)}function ow(i,e,t,n,s){let r=[],o=[];for(let v=0;v<7;v++){let _=v*2.399963,w=new ue(Math.cos(_),Math.sin(_)),S=new ue(w.y,-w.x),T=.21+j(v,20)*.26,x=.03+j(v,29)*.19,M=.09+j(v,38)*.24,E=.016+j(v,47)*.017,C=(D,P)=>{let R=x+M*D*D;r.push(w.x*R+S.x*E*P,T*D,w.y*R+S.y*E*P);let N=.49+.51*D;o.push(N,N,N*.94)};C(0,-1),C(0,1),C(.58,-.62),C(0,1),C(.58,.62),C(.58,-.62),C(.58,-.62),C(.58,.62),C(1,0)}let a=new $e;a.setAttribute("position",new Ne(r,3)),a.setAttribute("color",new Ne(o,3)),a.computeVertexNormals();let c=new st({vertexColors:!0,side:yt,roughness:1,envMapIntensity:.68});c.onBeforeCompile=v=>{v.uniforms.meadowTime=t,v.vertexShader=`uniform float meadowTime;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec2 root=instanceMatrix[3].xz;
        float gust=sin(dot(root,vec2(.21,.32))-meadowTime*2.2)+.35*sin(root.x*.52+meadowTime*3.1);
        vec2 wind=vec2(.95,.32)*gust;
        mat2 heading=mat2(normalize(instanceMatrix[0].xz),normalize(instanceMatrix[2].xz));
        transformed.xz+=transpose(heading)*wind*position.y*position.y*.44;
      `)};let l=.91,u=new Set;for(let[v,_,w,S]of e)for(let T=Math.floor((_-S*1.6)/l);T<=(_+S*1.6)/l;T++)for(let x=Math.floor((v-w*1.6)/l);x<=(v+w*1.6)/l;x++)Wt(x*l,T*l,v,_,w*1.6,S*1.6)<1&&u.add(x+4096*T);let h=new Ut(a,Xa(c,.43),u.size),d=new ct,f=new ye,g=0;for(let v of u){let _=Math.round(v/4096),w=v-_*4096,S=w+2048+(_+2048)*4096,T=(w+j(S,67)-.5)*l,x=(_+j(S,71)-.5)*l,M=Bt(T*.32,x*.32)*.63+Bt(T*.09,x*.09)*.37;if(j(S,78)>mt(M,.28,.68)*.94||Zn(T,x)<8||vr(T,x,3.8))continue;let E=St(T,x);E<8||E>71||E<Se.y+.38&&Wt(T,x,Se.x,Se.z,Se.rx,Se.rz)<1.12||(d.position.set(T,E-.026,x),d.rotation.y=j(S,87)*Math.PI*2,d.scale.set(.63+M*.48,.6+j(S,91)*.85,.63+M*.48),d.updateMatrix(),h.setMatrixAt(g,d.matrix),f.setHSL(.143+M*.133,.34+j(S,97)*.23,.2+j(S,101)*.13),h.setColorAt(g++,f))}if(h.count=g,n.apply(c),h.receiveShadow=!0,!s)return i.add(h),null;let y=new Map,m=new Fe;for(let v=0;v<g;v++){h.getMatrixAt(v,m);let _=Math.floor(m.elements[12]/44)+","+Math.floor(m.elements[14]/44);y.has(_)||y.set(_,[]),y.get(_).push(v)}let p=[];for(let v of y.values()){let _=new Ut(a,c,v.length);v.forEach((w,S)=>{h.getMatrixAt(w,m),_.setMatrixAt(S,m),h.getColorAt(w,f),_.setColorAt(S,f)}),_.receiveShadow=!0,_.computeBoundingSphere(),p.push(_),i.add(_)}h.dispose();let b=new I;return v=>{let _=i.matrixWorld.getMaxScaleOnAxis();for(let w of p){let S=w.boundingSphere,T=148+S.radius*_;w.visible=v.position.distanceToSquared(b.copy(S.center).applyMatrix4(i.matrixWorld))<T*T}}}function aw(i,e,t=1,n=!1,s=null,r={value:0},o={value:null}){let a={time:{value:0},terrainDepth:{value:e},terrainSize:{value:Yt*t},terrainGrid:{value:Pn+1},submerged:{value:0},lagoonWaves:{value:0},riverWater:{value:0},rainStrength:r,sand:o,ocean:{value:new ye("#287884")},sky:{value:new ye("#b4d8d8")},mist:{value:new ye("#a8c8cc")},skyPhoto:{value:s?.lighting??null},skyRotation:{value:s?.rotation??0},usePhoto:{value:s?1:0},useSand:{value:o.value?1:0},sunDirection:{value:s?.direction??new I(-.55,.65,.5).normalize()}},c=`
    float lagoonHeight(vec2 p,float t) {
      return .072*sin(dot(p,vec2(.34,.53))-t*1.77)
        +.031*sin(dot(p,vec2(-1.02,.43))+t*2.19)
        +.014*sin(dot(p,vec2(1.46,-1.25))-t*3.1);
    }`,l=new Rt({uniforms:a,side:yt,vertexShader:`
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
        vec2 lagoonShape=(p-vec2(${Se.x*t},${Se.z*t}))
          /vec2(${Se.rx*t*1.25},${Se.rz*t*1.25});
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
    `}),u=new Pe(new cn(12500,12500),l);u.rotation.x=-Math.PI/2,u.position.y=vg,i.add(u);let h=l.clone();h.uniforms={...a,submerged:{value:0},lagoonWaves:{value:n?1:0}};let d=n?new cn(2,2,168,112):new sr(1,120),f=new Pe(d,h);f.rotation.x=-Math.PI/2,f.position.set(Se.x,Se.y,Se.z),f.scale.set(Se.rx*1.25,Se.rz*1.25,1),i.add(f);let g=[],y=[];for(let v=0;v<=125;v++){let _=_u.getPoint(v/125),w=_u.getTangent(v/125),S=11.5;for(let T of[-1,1]){let x=_.x+S*w.z*T,M=_.z-S*w.x*T;g.push(x,Ro(M),M)}v>0&&y.push(v*2-2,v*2-1,v*2,v*2-1,v*2+1,v*2)}let m=new $e;m.setAttribute("position",new Ne(g,3)),m.setIndex(y);let p=l.clone();p.uniforms={...a,riverWater:{value:1}};let b=new Pe(m,p);return i.add(b),{time:a.time,submerged:h.uniforms.submerged,lagoonMaterial:h,setDaylight({lighting:v,rotation:_,direction:w}){a.skyPhoto.value=v,a.skyRotation.value=_,a.sunDirection.value=w,a.usePhoto.value=1},setSand(v){a.sand.value=v,a.useSand.value=1}}}async function O0(i){let e=a=>new Cu().loadAsync(new URL("./reel-materials/"+a,import.meta.url).href),[t,n]=await Promise.all([e(i?"partly-cloudy-live.hdr":"partly-cloudy-sky.hdr"),e("partly-cloudy-lighting.hdr")]),s=-1.8,r=new I(.55456,.74198,.37673).applyAxisAngle(ct.DEFAULT_UP,s).normalize(),o=n.image.data;for(let a=0;a<o.length;a+=4){let c=Rn.fromHalfFloat(o[a]),l=Rn.fromHalfFloat(o[a+1]),u=Rn.fromHalfFloat(o[a+2]),h=Math.max(c,l,u);if(h<=8)continue;let d=8/h;o[a]=Rn.toHalfFloat(c*d),o[a+1]=Rn.toHalfFloat(l*d),o[a+2]=Rn.toHalfFloat(u*d)}for(let a of[t,n])a.mapping=mr,a.wrapS=yi,a.needsUpdate=!0;return{sky:t,lighting:n,rotation:s,direction:r}}function B0(i,{sky:e,lighting:t,rotation:n},s=i.fog){i.environment=t,i.environmentRotation.y=n,i.environmentIntensity=.74,i.background=e,i.backgroundRotation.y=n,i.backgroundIntensity=1.14,s.color.set("#a2b8c0")}function cw(i){let e=document.createElement("canvas");e.width=256,e.height=128;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,"#527d9c"),n.addColorStop(.42,"#8fc1d2"),n.addColorStop(.51,"#e9dbb6"),n.addColorStop(.57,"#718e94"),n.addColorStop(1,"#334536"),t.fillStyle=n,t.fillRect(0,0,256,128);let s=t.createRadialGradient(82,37,0,82,37,29);s.addColorStop(0,"#fff8d7"),s.addColorStop(1,"#fff0c400"),t.fillStyle=s,t.fillRect(0,0,256,128);let r=new os(e);r.mapping=mr,r.colorSpace=It,i.environment=r,i.environmentIntensity=.56,i.background=new ye("#afc9cb");let o=new Pe(new Cn(3300,32,18),new Rt({side:tn,depthWrite:!1,vertexShader:"varying vec3 point; void main(){point=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 point;
        void main() {
          vec3 dir=normalize(point);
          float h=clamp(dir.y*1.8,0.,1.);
          vec3 c=mix(vec3(.69,.79,.76),vec3(.20,.42,.59),pow(h,.65));
          float solar=pow(max(dot(dir,normalize(vec3(-.55,.65,.50))),0.),84.);
          c+=vec3(.73,.46,.23)*solar*.65;
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));return o.renderOrder=-20,i.add(o),()=>{i.remove(o),o.geometry.dispose(),o.material.dispose(),r.dispose()}}function lw(i,e=!1){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");for(let a=0;a<22;a++){let c=j(a,61)*Math.PI*2,l=Math.sqrt(j(a,64))*38,u=64+l*Math.cos(c),h=64+l*Math.sin(c),d=9+j(a,27)*19,f=n.createRadialGradient(u,h,0,u,h,d);f.addColorStop(0,e?"#e9edef63":"#f3ddc44a"),f.addColorStop(1,"#f3ddc400"),n.fillStyle=f,n.fillRect(0,0,128,128)}let s=new os(t),r=new I(-61,dn(-61,-286)+.8,-286),o=Array.from({length:e?22:14},()=>{let a=new lo(new nr({map:s,transparent:!0,depthWrite:!1,opacity:0,fog:!0}));return i.add(a),a});return a=>{for(let c=0;c<o.length;c++){let l=(c*(e?.93:1.41)+a*.57)%20,u=o[c],h=e?4+l*1.92:7+l*2.5,d=e?l*.69+l*l*.13:l*4.6,f=e?3.5+l*3.3:6+l*2.8;u.position.set(r.x+d,r.y+f,r.z-l*1.26+Math.sin(c*2.7+l*.25)*l*.64),u.scale.set(h*1.35,h,1),u.material.opacity=mt(l,0,3)*(1-mt(l,11.5,20))*(e?.32:.26),u.material.rotation=c*1.37+l*.11}}}function uw(i){let e=document.createElement("canvas");e.width=128,e.height=64;let t=e.getContext("2d");for(let o=0;o<18;o++){let a=22+j(o,26)*85,c=18+j(o,33)*27,l=10+j(o,49)*21,u=t.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,"#fff3dc57"),u.addColorStop(1,"#fff3dc00"),t.fillStyle=u,t.fillRect(0,0,128,64)}let n=new os(e),s=new nr({map:n,depthWrite:!1,transparent:!0,opacity:.69,fog:!0}),r=[];for(let o=0;o<22;o++){let a=new lo(s),c=(j(o,91)-.5)*2100,l=(j(o,51)-.5)*1650;a.position.set(c,128+j(o,19)*225,l),a.scale.set(185+j(o,34)*270,42+j(o,22)*71,1),r.push({sprite:a,x:c}),i.add(a)}return r}async function hw(i){let e=new ds,t=[["brachiosaurus",30,-258,-33,.64,.2,"quadruped",.36],["brachiosaurus",22,-230,-62,1.09,1.1,"quadruped",.36],["diplodocus",29,-220,-9,-.74,.15,"quadruped",.36],["diplodocus",22,-201,-44,.45,.73,"quadruped",.36],["baryonyx",10,133,103,2.8,.42,"biped",.62],["deinocheirus",11,128,65,1.38,.71,"biped",.48],["baryonyx",8,121,123,-.91,1.13,"biped",.62]],n=new Map(await Promise.all([...new Set(t.map(r=>r[0]))].map(async r=>[r,await e.loadAsync(new URL("./animated/"+r+"-atlas.glb",import.meta.url).href)]))),{clone:s}=await Promise.resolve().then(()=>(zd(),Dg));return t.map(([r,o,a,c,l,u,h,d])=>{let f=n.get(r),g=s(f.scene),y=new en().setFromObject(g),m=y.getSize(new I),p=o/Math.max(m.x,m.y,m.z);g.scale.setScalar(p),g.position.set(a,0,c),g.rotation.y=l,g.traverse(w=>{w.isMesh&&(w.castShadow=!0,w.receiveShadow=!0)}),i.add(g);let b=new zi(g),v=f.animations.find(w=>/walk/i.test(w.name))||f.animations[0],_=Tg(g,{mode:h,scale:p,x:a,z:c,yaw:l,offset:u,mixer:b,duration:v.duration,speed:d,soleY:y.min.y*p});return b.clipAction(v).play(),_})}function dw(i,e){i.traverse(t=>{t.isMesh&&(t.material=t.material.clone(),t.material.onBeforeCompile=n=>{n.uniforms.waterClock=e,n.vertexShader=`varying vec3 swimPoint;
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
      `)})})}async function fw(i){let e=new ds,t={value:0},n=[{name:"plesiosaurus",length:4.7,origin:[-2.5,10.7,105.5],velocity:[3.55,0,-.21],yaw:1.3,tempo:1.05,phase:1.5,heave:.17},{name:"mosasaurus",length:10.8,origin:[8.5,10.85,95.7],velocity:[-5.1,0,.53],yaw:-1.55,tempo:.85,phase:.35,heave:.08},{name:"ichthyosaurus",length:2.7,origin:[7.6,9.25,105.9],velocity:[-3.8,.1,-1.3],yaw:-1.89,tempo:1.35,phase:.65,heave:.07}],s=await Promise.all(n.map(async r=>{let o=await e.loadAsync(new URL("./animated/"+r.name+"-atlas.glb",import.meta.url).href),a=o.scene,c=new en().setFromObject(a).getSize(new I);a.scale.setScalar(r.length/Math.max(c.x,c.y,c.z)),dw(a,t);let l=new zi(a);return l.clipAction(o.animations.find(u=>u.name==="Swim")).play(),a.visible=!1,i.add(a),{animal:a,mixer:l,path:r,origin:new I(...r.origin),velocity:new I(...r.velocity)}}));return(r,o)=>{t.value=r;let a=r-17;for(let{animal:c,mixer:l,path:u,origin:h,velocity:d}of s){if(c.visible=o,!o)continue;l.setTime(a*u.tempo+u.phase);let f=a*2.8+u.phase;c.position.copy(h).addScaledVector(d,a),c.position.y+=u.heave*Math.sin(f),c.rotation.set(.043*Math.sin(f),u.yaw+.071*Math.sin(f*.55),.055*Math.sin(f))}}}function pw(i,e,t){let n=[];for(let y=0;y<8;y++){let w=function(S,T){let x=.18+_*S*S,M=(.045+.022*j(y,98))*Math.sin(Math.PI*(.09+.91*S))**.6;return[b*x-p*T*M,v*S*(1-.14*S*S),p*x+b*T*M]};var g=w;let m=y*2.399963,p=Math.sin(m),b=Math.cos(m),v=.43+.53*j(y,32),_=.19+.43*j(y,72);for(let S=0;S<6;S++){let T=S/6,x=(S+1)/6;n.push(...w(T,-1),...w(x,-1),...w(T,1),...w(T,1),...w(x,-1),...w(x,1))}}let s=new $e;s.setAttribute("position",new Ne(n,3)),s.computeVertexNormals();let r=new st({color:16777215,side:yt,roughness:.68});r.onBeforeCompile=y=>{y.uniforms.lagoonCurrent=e,y.vertexShader=`uniform float lagoonCurrent;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float sway=sin(lagoonCurrent*1.13+instanceMatrix[3].x*.31+instanceMatrix[3].z*.23);
        transformed.x+=transformed.y*transformed.y*sway*.27;
        transformed.z+=transformed.y*.13*sway;`)},Mr(r,e,t,Se);let o=new Ut(s,r,1450),a=new Ls(1,1),c=Ka(new st({color:16777215,roughness:.82}),7.5,.83);Mr(c,e,t,Se);let l=new Ut(a,c,310),u=new ct,h=new ye,d=0,f=0;for(let y=0;y<9200&&(d<o.count||f<l.count);y++){let m=Se.x+(j(y,27)*2-1)*Se.rx,p=Se.z+(j(y,78)*2-1)*Se.rz,b=Se.y-St(m,p);if(Wt(m,p,Se.x,Se.z,Se.rx,Se.rz)>.91||b<1.15)continue;let v=Bt(m*.078+15,p*.085),_=.28+j(y,61)*.64;u.rotation.set(0,j(y,16)*Math.PI*2,0),v>.54&&d<o.count?(u.position.set(m,Se.y-b-.014,p),u.scale.set(_,_*Math.min(1.18,b*.35),_),u.updateMatrix(),o.setMatrixAt(d,u.matrix),o.setColorAt(d++,h.setHSL(.2+.078*j(y,115),.39+.22*j(y,63),.16+.14*j(y,164)))):v<.46&&f<l.count&&y%3===0&&(u.position.set(m,Se.y-b-.1,p),u.scale.set(_*.9,_*.31,_*.51),u.updateMatrix(),l.setMatrixAt(f,u.matrix),l.setColorAt(f++,h.setHSL(.082+.052*j(y,133),.11,.24+.2*j(y,31))))}o.count=d,l.count=f,o.receiveShadow=l.receiveShadow=!0,i.add(o,l)}function mw(i){let e=[];for(let r=0;r<360;r++)e.push(-25+j(r,83)*52,8+j(r,81)*5,90+j(r,79)*42);let t=new $e;t.setAttribute("position",new Ne(e,3));let n=new Rt({transparent:!0,depthWrite:!1,uniforms:{time:{value:0}},vertexShader:`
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
      }`}),s=new Is(t,n);return s.visible=!1,i.add(s),{particles:s,time:n.uniforms.time}}function gw(i,e){let n=new $e,s=new Lt(new Float32Array(432),3),r=new Lt(new Float32Array(288),2);s.setUsage(cu),r.setUsage(cu),n.setAttribute("position",s),n.setAttribute("bubble",r);let o=new Rt({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),a=new Is(n,o);a.name="Submerged propeller bubbles",a.frustumCulled=!1,a.visible=!1,i.add(a);let c=new Nt,l=new ke,u=new I,h=Array.from({length:12},(d,f)=>({age:.035+f*.102,craft:new I,rotation:new Tt}));return(d,f)=>{if(a.visible=f>.02,!a.visible)return;for(let y of h)e.follow(d-y.age,c,l),y.craft.copy(l.position),y.rotation.copy(l.quaternion);let g=0;for(let y=0;y<144;y++){let m=h[y%h.length],p=m.age,b=Math.floor(y/h.length)%2===0?-1:1,v=6.283*j(y,422)+p*3.5*b+d*.78,_=.073+(.11+j(y,843)*.23)*p;u.set(-7.11-p*1.51,.38+Math.sin(v)*_,b*2.58+Math.cos(v)*_),u.applyQuaternion(m.rotation).add(m.craft),u.y+=p*(.31+.33*j(y,603));let w=mt(Se.y-u.y,.05,.75),S=1-mt(p,.39,1.23);w*S<.025||(s.setXYZ(g,u.x,u.y,u.z),r.setXY(g,f*w*S*(.13+.22*j(y,200)),18+54*j(y,91)),g++)}n.setDrawRange(0,g),s.needsUpdate=!0,r.needsUpdate=!0}}var Gf=i=>new qt(i.map(e=>new I(...e))),Po=tw.map(i=>({...i,camera:Gf(i.camera),ship:Gf(i.ship),aim:Gf(i.aim)}));function xw(i,e,t,n,s,r){let o=n-r,a=1-mt(n,s.end-.75,s.end),c=mt(o,0,.45)*a,l=s===Po[0]||s===Po.at(-1),u=i.createLinearGradient(0,t*.63,0,t);u.addColorStop(0,"#071a1800"),u.addColorStop(1,"#071614c9"),i.fillStyle=u,i.fillRect(0,t*.63,e,t*.37),i.save(),i.globalAlpha=c,i.fillStyle="#e8bb7b",i.font="600 "+Math.round(e*.012)+"px sans-serif";let h=e*.061;i.fillText(s.label,h,t*.8),i.fillStyle="#fff5db",i.font=Math.round(e*(l?.046:.04))+"px Georgia, serif",i.fillText(s.title,h,t*.875),i.fillStyle="#e0e5ce",i.font="500 "+Math.round(e*.012)+"px sans-serif",i.fillText(s.sub,h,t*.925),i.restore();let d=Math.max(1-mt(n,0,.7),mt(n,Wf-1.05,Wf));d>0&&(i.fillStyle="rgba(8,20,17,"+d+")",i.fillRect(0,0,e,t))}async function z0(i,e,{samples:t=1,shutterSeconds:n=1/48,continuous:s=!1,contactShadows:r=s,interactive:o=!1}={}){let a=new pu({antialias:!0,preserveDrawingBuffer:!o});a.setSize(i,e,!o),a.setPixelRatio(1),a.toneMapping=Ta,a.toneMappingExposure=1.05,a.shadowMap.enabled=!0,a.shadowMap.type=dr;let c=document.createElement("canvas");c.width=i,c.height=e;let l=c.getContext("2d",{alpha:!1}),u=new Jo;u.fog=new co("#adcac9",.00123);let h=ne=>o?ne.catch(K=>(console.warn("Optional tour scenery could not load:",K),null)):ne,[d,f]=s&&!o?await Promise.all([O0(!1),U0(!1)]):[null,null],g=d?null:cw(u);d&&B0(u,d);let y=new va("#d6e5ff","#8a7957",s?.65:1.52);u.add(y);let m=new hr(s?"#fff0da":"#ffe0ae",s?3.1:2.15);m.position.set(-320,500,270),m.castShadow=!0;let p=s?wt:1,b=s&&!o?4096:2048;m.shadow.mapSize.set(b,b),Object.assign(m.shadow.camera,{left:-510*p,right:510*p,bottom:-550*p,top:520*p,near:10,far:1100}),m.shadow.normalBias=.32,m.shadow.bias=-15e-5,u.add(m);let v=d?d.direction.clone().multiplyScalar(495):new I(-290,320,230),_=new I,w=o?165:235,S=new I().crossVectors(ct.DEFAULT_UP,v).normalize(),T=new I().crossVectors(v,S).normalize(),x=2*w/m.shadow.mapSize.x;s&&(u.add(m.target),Object.assign(m.shadow.camera,{left:-w,right:w,bottom:-w,top:w,near:40,far:900}),m.shadow.camera.updateProjectionMatrix(),m.shadow.normalBias=o?.078:.125,m.shadow.bias=-13e-5,m.shadow.radius=2);let M={value:0},E=s?_0(p):null,C=s?i0(u,M,E):null,D=C?m0(u):null,P=new ke;P.scale.set(p,1,p),u.add(P);let R=sw(P,f,s?M:null,p,D?.strength,E);C&&f&&F0(P,C,p,f);let N=aw(P,R.texture,p,s,d,D?.strength,f?.lagoonSand),U=C?h0(u,p,Ka):null,F;if(C&&!window.NautilusGL){let ne=Rg(p);F=Cg(),ne.add(F),u.add(ne)}let H=C?[...C.gaps,[ai.x/p,ai.z/p,17,15],[Os.x+8,Os.z,38,17]]:[],B=y0(P,Ka,H,o,D?.strength,E);u0(P,Ka),rw(P);let k;s&&(k=ow(P,C.gaps,M,E,o),pw(P,M,p),o||await Of(P,M,D.strength));let W=d||o?[]:uw(u),q=lw(P,s),Z=N0({reelDetail:s?b0:null});if(Z.setPaint("sand-beige"),s){nw(Z.ship);let ne=new Set;Z.ship.traverse(K=>{if(K.isMesh)for(let te of[K.material].flat())ne.has(te)||(Mr(te,M,p,Se),ne.add(te))})}Z.setUnderway(!0),Z.updateLandingGear(!1),Z.updatePropellers(!1,0),Z.ship.scale.setScalar(2.05),Z.ship.traverse(ne=>{ne.isMesh&&!ne.userData.exposureSurface&&(ne.castShadow=!0,ne.receiveShadow=!0)}),u.add(Z.ship);let[ge,de]=C?[[],()=>{}]:await Promise.all([hw(u),fw(u)]),Re=mw(P),ee=C?gw(u,C):null,ie=u.fog;s&&o&&requestAnimationFrame(()=>requestAnimationFrame(()=>{let ne=O0(!0).then(te=>{te&&(B0(u,te,ie),g(),N.setDaylight(te),v.copy(te.direction).multiplyScalar(495),S.crossVectors(ct.DEFAULT_UP,v).normalize(),T.crossVectors(v,S).normalize())}),K=U0(!0).then(te=>{te&&(R.setPhotographs(te),N.setSand(te.lagoonSand.value),F0(P,C,p,te))});h(Promise.all([h(ne),h(K)]).then(()=>Of(P,M,D.strength)))}));let xe=new co(s?"#2a6a60":"#3a7973",s?.029:.048),ae=ie.clone(),re=new ye("#7e9197"),ve=new ye("#fff0da"),ze=new ye("#d5dff0"),G=new Nt(46,i/e,1,5600),le=C?p0(U,C.follow,jt,p):null,pe=jt+f0,me=new I,_e=t>1?Bf(a,i,e,t,n,r&&s,s?Se.y:null):null;function Ze(ne,K,te){let he=Kt((ne-te)/(K.end-te),0,1),Ue=K.ship.getPoint(he),we=K.ship.getTangent(he);Z.ship.position.copy(Ue),Z.ship.rotation.set(.035*Math.sin(ne*1.7),Math.atan2(-we.z,we.x),-.1-.1*Math.sin(he*Math.PI),"YXZ"),K.camera.getPoint(he,G.position),G.position.y=Math.max(G.position.y,dn(G.position.x,G.position.z)+(K.submerged?.45:5)),K.aim.getPoint(he,me),G.lookAt(me),N.time.value=ne,N.submerged.value=K.submerged?1:0,N.lagoonMaterial.transparent!==!!K.submerged&&(N.lagoonMaterial.transparent=!!K.submerged,N.lagoonMaterial.depthWrite=!K.submerged,N.lagoonMaterial.needsUpdate=!0),u.fog=K.submerged?xe:ie,Re.particles.visible=!!K.submerged,Re.time.value=ne,de(ne,!!K.submerged),q(ne),B(ne,G);for(let{sprite:Te,x:He}of W)Te.position.x=He+ne*2.1;for(let Te of ge)Te(ne);a.render(u,G)}let Ye=[...Qg(),{id:"gate",name:"Saurian Safari front gate",start:jt}],Qe=[[-.28,.19],[0,-.32],[.28,.13]];function tt(ne,K,te,he,Ue=ne,we){let Te=ne>=jt;Z.ship.visible=!he?.watch;let He;he?(Z.ship.position.copy(he.position),Z.ship.rotation.set(0,he.heading,he.bank,"YXZ"),G.position.copy(he.eye),G.lookAt(he.target),He=G.position.y<Se.y&&Wt(G.position.x/p,G.position.z/p,Se.x,Se.z,Se.rx,Se.rz)<1,Uf(Z,he.gear),U.pose(ne,he.gateOpen?1:0)):(He=!Te&&C.follow(ne,G,Z.ship),Uf(Z,Te?le(ne,G,Z.ship):0)),_.copy(Z.ship.position).lerp(G.position,.25);for(let Ee of[S,T]){let ce=_.dot(Ee);_.addScaledVector(Ee,Math.round(ce/x)*x-ce)}m.target.position.copy(_),m.position.copy(m.target.position).add(v);let et=Wt(G.position.x/p,G.position.z/p,Se.x,Se.z,Se.rx,Se.rz)<1.12?1-mt(G.position.y,Se.y-.3,Se.y+.12):0,V=D.pose(ne);m.intensity=Me.lerp(3.1,1.9,et)*(1-.87*V),m.color.copy(ve).lerp(ze,V),y.intensity=.65+.38*V,u.backgroundIntensity=1.14-.58*V,u.environmentIntensity=.74-.17*V,N.time.value=ne,N.submerged.value=et,N.lagoonMaterial.transparent=et>0,N.lagoonMaterial.depthWrite=et===0,ae.color.copy(ie.color).lerp(re,V).lerp(xe.color,et),ae.density=Me.lerp(ie.density+.0046*V,xe.density,et),u.fog=ae,Re.particles.visible=He,Re.time.value=ne,B(ne,G),q(ne);for(let{sprite:Ee,x:ce}of W)Ee.position.x=ce+ne*2.1;if(F?.userData.pose(Ue*.12%1),C.pose(Ue,G),k?.(G),ee(ne,et),we){we(ne,et);return}if(_e&&t===Qe.length){let[Ee,ce]=Qe[K],Ae=G.projectionMatrix;Ae.elements[8]+=Ee*2/i,Ae.elements[9]+=ce*2/e,G.projectionMatrixInverse.copy(Ae).invert();try{te?.(G,et),a.render(u,G)}finally{Ae.elements[8]-=Ee*2/i,Ae.elements[9]-=ce*2/e,G.projectionMatrixInverse.copy(Ae).invert()}}else te?.(G,et),a.render(u,G)}function z(ne){_e?_e(ne,0,pe,tt):tt(ne,0),l.drawImage(a.domElement,0,0);let K=Ye.findLast(he=>he.start<=ne),te=1-mt(ne-K.start,3.1,4.1);if(te>0){l.save(),l.globalAlpha=te;let he=l.createLinearGradient(0,e*.74,0,e);he.addColorStop(0,"transparent"),he.addColorStop(1,"#071614d9"),l.fillStyle=he,l.fillRect(0,e*.74,i,e*.26),l.fillStyle="#efbd71",l.font="600 "+Math.round(i*.015)+"px sans-serif",l.fillText("ISLA NUBLAR  /  NAUTILUS",i*.06,e*.84),l.fillStyle="#fff5db",l.font=Math.round(i*.034)+"px Georgia",l.fillText(K.name,i*.06,e*.915),l.restore()}return c}function gt(ne){if(C)return z(ne);let K=Po.findIndex(we=>ne<we.end);K<0&&(K=Po.length-1);let te=Po[K],he=K?Po[K-1].end:0,Ue=we=>Ze(we,te,he);return _e?_e(ne,he,te.end,Ue):Ue(ne),l.drawImage(a.domElement,0,0),xw(l,i,e,ne,te,he),c}let ot=new Sa,O=o&&C&&a.extensions.has("EXT_color_buffer_float")?Bf(a,i,e,1,n,r,Se.y):null,A=!0,Y=-1/0,Q=new I;o&&(a.shadowMap.autoUpdate=!1);function oe(ne,K){if(a.shadowMap.enabled){let te=performance.now();(te-Y>=110||_.distanceToSquared(Q)>100)&&(a.shadowMap.needsUpdate=!0,Y=te,Q.copy(_))}O&&A&&K>.001?O(ne,0,1/0,(te,he,Ue)=>{Ue(G,K),a.render(u,G)}):a.render(u,G)}let be=o&&C?{canvas:a.domElement,draw(ne,K,te){tt(ne,0,void 0,K,te,oe)},setEffects(ne){A=ne,a.shadowMap.enabled=ne,ne&&(Y=-1/0)},nearby:()=>C.nearby(G.position),gate:U,pose:()=>({position:Z.ship.position.clone(),eye:G.position.clone(),heading:Z.ship.rotation.y}),resize(ne,K){a.setSize(ne,K,!1),O?.resize(ne,K),G.aspect=ne/K,G.updateProjectionMatrix()},pick(ne,K){ot.setFromCamera(new ue(ne,K),G);let te=C.pick(ot);if(!te)return null;let he=ot.intersectObject(P.children.find(Ue=>Ue.name==="Island terrain"))[0];return!he||te.distance<he.distance?te.name:null}}:void 0;return{render:gt,live:be,prepare:C?(ne,K)=>C.prepare(ne,le.position,K,o):void 0,residentCount:C?.residentCount,flierCount:C?.flierCount,chapters:C?Ye:void 0,duration:C?pe:Wf}}var We=i=>document.getElementById(i),Ou=We("view"),Bu=We("drawer"),gs=We("nearby"),kn=We("tour"),Za=We("projector"),Er=We("animal-tip"),Cr=We("chapter"),wi=We("pause"),q0=We("pilot"),zu=We("navigation-screen"),ks=We("navigation-map"),Hu=[...kn.querySelectorAll(".handles button")];function hi(i){i!=="science-panel"&&Gs&&ex();let e=Hu.find(t=>t.getAttribute("aria-expanded")==="true");i?kn.dataset.panel=i:delete kn.dataset.panel;for(let t of Hu){let n=We(t.getAttribute("aria-controls")),s=n.id===i;n.hidden===s&&(n.hidden=!s,n.inert=!s,t.setAttribute("aria-expanded",String(s)),s&&(n.scrollTop=0))}!i&&e&&e.focus({preventScroll:!0}),kn.scrollLeft=0,Dn.clear(),Vs(),zu.hidden||(ks.hasAttribute("src")?Yf():ks.src=ks.dataset.src)}var fs=We("tour-music"),Du=We("music-toggle"),Nu=!1,_w=new Map(Sr.map(i=>[i.taxon,i])),yw=new Set(["Archaeopteryx","Microraptor"]),vw=fetch(new URL("./collections-edge3.json",import.meta.url)).then(i=>i.ok?i.json():{}).catch(()=>({})),Dn=new Set,Mw=new Set(["w","a","s","d","q","e","arrowleft","arrowright","arrowup","arrowdown"]),Uu=new I,H0=new I,gn=new I,je={position:new I,eye:new I,target:new I,heading:0,bank:0,ground:!1,gateOpen:!1,gear:0},Y0=i=>ka.find(e=>e.taxa.includes(i)),Jt,pn,Nn=!1,di=!1,Un=0,xs=0,Pr=0,K0=Ud(wt);K0.position.watch=!0;var Ir=Ud(wt);Ir.eye.x+=14;Ir.eye.y+=1.7;Ir.target.z-=6;Ir.position.copy(Ir.eye);Ir.position.watch=!0;var Z0=()=>Gs?Ir:K0,Qn=!1,_s=!1,Yu=0,j0=3.28,Tr=0,Rr=.21,ec=22,ku=0,Vu=0,k0="",En,ps,Gu,V0=0,G0,Io=1,Ja=20,Wu=0,Xu=()=>kn.classList.contains("projector-active");function qu(){let i=Ou.getBoundingClientRect();if(!i.width||!i.height)return;if(window.NautilusGL){Jt.resize(1920,1080);return}if(Xu()){let t=Math.min(1920/i.width,1080/i.height);Jt.resize(Math.round(i.width*t),Math.round(i.height*t));return}let e=Io*Math.min(1,1024/i.width,640/i.height);Jt.resize(Math.max(1,Math.round(i.width*e)),Math.max(1,Math.round(i.height*e)))}function qf(){ps=void 0,Bu.classList.remove("open"),Bu.inert=!0,gs.value=""}function J0(i,e){return e?.marine?"Marine reptile":yw.has(i)?"Flying dinosaur":"Dinosaur"}function $0(i,e){let t=Jt.canvas.getBoundingClientRect();return Jt.pick((i-t.left)/t.width*2-1,1-(e-t.top)/t.height*2)}function Vs(){Er.hidden=!0,Gu=void 0}function bw(i){if(!Gu||i-V0<200)return;V0=i;let{x:e,y:t}=Gu;if(En||document.elementFromPoint(e,t)!==Jt.canvas){Vs();return}let n=$0(e,t);if(Er.hidden=!n,!n)return;if(n!==G0){G0=n;let o=Y0(n);We("tip-name").textContent=n,We("tip-detail").textContent=[J0(n,o),o?.name].filter(Boolean).join(" \xB7 ")}let s=Ou.getBoundingClientRect();Er.style.left=Math.max(6,Math.min(e-s.left+14,s.width-Er.offsetWidth-6))+"px";let r=t-s.top+16;Er.style.top=Math.max(6,r+Er.offsetHeight>s.height?t-s.top-Er.offsetHeight-10:r)+"px"}function W0(i){Gs&&ex();let e=_w.get(i);if(!e)return;let t=Y0(i),n=J0(i,t);Vs(),hi("science-panel"),ps=i,We("animal-kind").textContent=n,We("animal-name").textContent=i,We("animal-habitat").textContent=t?.description??"A resident of Saurian Safari.";let s=We("animal-source");s.href=e.source,s.textContent=e.credit?"Model by "+e.credit+" \u2197":"Model source \u2197",Bu.inert=!1,Bu.classList.add("open"),[...gs.options].some(u=>u.value===i)&&(gs.value=i);let r=[["Park zone",t?.name??"South Reserve"]],o=We("fossil-source");o.hidden=!0;let a=We("collection-note");a.textContent="Checking the fossil atlas\u2026";let c=We("animal-facts"),l=()=>c.replaceChildren(...r.flatMap(([u,h])=>{let d=document.createElement("dt"),f=document.createElement("dd");return d.textContent=u,f.textContent=h,[d,f]}));l(),vw.then(u=>{if(ps!==i)return;let h=u[i];if(!h?.example){a.textContent="No matching collection is available in this atlas snapshot. This does not mean no fossils exist.";return}let d=h.example,f=d.country;try{f&&Intl.DisplayNames&&(f=new Intl.DisplayNames(["en"],{type:"region"}).of(f))}catch{}r.push(["Collections",h.sites.toLocaleString()],["Example",d.name],["Location",[d.region,f].filter(Boolean).join(", ")||"Unspecified"]),d.formation&&r.push(["Rock unit",d.formation]),l(),a.textContent="These are matching fossil collections in our atlas. Several collections can come from one site.",o.href="https://paleobiodb.org/classic/basicCollectionSearch?collection_no="+d.id,o.textContent="Paleobiology Database #"+d.id+" \xB7 CC BY 4.0 \u2197",o.hidden=!1})}var Gs=null,Q0=We("field-lab"),Sw=[{title:"How high could it reach?",clue:"Watch Brachiosaurus feed. Follow the slope of its back from its hips to its shoulders. Its front legs were longer than its back legs.",question:"Which claim does its skeleton support?",choices:["It could reach high branches.","It ate only one kind of tree."],answer:0,hint:"Leg length tells us about reach. What evidence would identify the plant?",why:"Long forelimbs raised the shoulders. Together with a long neck, they put high leaves within reach. The exact feeding motion is our reconstruction.",credit:"Natural History Museum, London \xB7 Brachiosaurus"},{title:"What did the fossil tell us?",clue:"A collection from Bone Cabin Quarry in Wyoming lists Brachiosaurus. Compare that record with the animal on screen.",question:"Which detail can you check in the collection record?",choices:["The exact color of its skin","Where researchers found the fossil"],answer:1,hint:"The record names a quarry and a state. Which claim does that help you test?",why:"The quarry links the animal to a real place. Our artists chose the colors. Finding a fossil in Wyoming does not tell us that it lived only there.",credit:"Paleobiology Database \xB7 Collection 22648 \xB7 Occurrence 632806 \xB7 CC BY 4.0"},{title:"Who swims here?",clue:"Look at the limbs of a swimmer. Compare them with a plesiosaur\u2019s four flippers. Plesiosaurs lived alongside some dinosaurs.",question:"How do scientists classify plesiosaurs?",choices:["As a separate group of marine reptiles","As dinosaurs because they lived at the same time"],answer:0,hint:"Sharing a time period does not establish a family relationship. Think about ancestry.",why:"Plesiosaurs belonged to a different branch of the reptile family tree. Flippers help explain how they moved. Classification depends on ancestry.",credit:"Natural History Museum, London \xB7 What is a plesiosaur?"}];function ex(){if(!Gs)return;let i=Gs;Gs=null,Q0.hidden=!0,We("science-home").hidden=We("tray").hidden=!1,{tourTime:Un,renderTime:xs,wildlifeTime:Pr,watching:Qn,stopped:di,waitingForHerd:_s}=i,Yu=performance.now()+8e3,Cr.value=i.chapter,Nn=i.piloting,ms(i.piloting),wi.textContent=i.pause,We("mode").textContent=i.mode,tc()}function tx(i){let e=Sw[i],t=We("lab-next"),n=We("lab-feedback"),s=We("lab-options");if(We("science-panel").scrollTop=0,s.replaceChildren(),n.textContent="",We("lab-clue").hidden=!1,t.hidden=!0,We("lab-step").textContent=e?"Field lab \xB7 "+(i+1)+" of 3":"Field lab \xB7 3 of 3 complete",We("lab-title").textContent=e?.title??"Make a case",We("lab-clue").textContent=e?.clue??"Tell a partner one claim you can support with evidence and one detail the model maker had to imagine.",We("lab-question").textContent=e?.question??"What new fossil would help you test your idea?",We("lab-credit").textContent=e?.credit??"Use a bone, a fossil location or a feature of the swimming reptiles as your example.",!e){We("lab-exit").focus();return}i===0&&Qa(-1),i===2&&(Qa(pn.chapters.find(r=>r.name==="Kelp Lagoon").start),di=!0,wi.textContent="Play",We("mode").textContent="Kelp Lagoon \xB7 Observation");for(let[r,o]of e.choices.entries()){let a=document.createElement("button");a.textContent=o,a.onclick=()=>{if(r!==e.answer)n.textContent=e.hint,a.disabled=!0,s.children[e.answer].focus();else{We("lab-clue").hidden=!0,n.textContent=e.why;for(let c of s.children)c.disabled=!0;a.classList.add("supported"),t.textContent=i===2?"Discuss your evidence":"Next question",t.hidden=!1,t.focus()}n.scrollIntoView({block:"nearest"})},s.append(a)}t.onclick=()=>tx(i+1),s.firstChild.focus({preventScroll:!0})}function ww(){Gs={tourTime:Un,renderTime:xs,wildlifeTime:Pr,watching:Qn,stopped:di,piloting:Nn,waitingForHerd:_s,pause:wi.textContent,chapter:Cr.value,mode:We("mode").textContent},We("science-home").hidden=We("tray").hidden=!0,Q0.hidden=!1,tx(0)}var $a=We("notes-toggle"),Fu=We("field-note");function Ew(i){if(Nn||Qn||Gs||$a.getAttribute("aria-pressed")!=="true"){Fu.hidden=!0;return}let e=sp(pn.chapters,pn.chapters.indexOf(i),Un,pn.duration);if(!e){Fu.hidden=!0;return}let t=e.title+" \xB7 "+e.action;We("note-text").textContent!==e.text&&(We("note-label").textContent=t,We("note-text").textContent=e.text),Fu.hidden&&(Fu.hidden=!1)}$a.onclick=()=>{let i=$a.getAttribute("aria-pressed")!=="true";$a.setAttribute("aria-pressed",String(i)),$a.textContent=i?"Field notes on":"Field notes off",ku=0};var Ar=()=>Un>=pn.duration;function ms(i){if(i&&Qn&&(Qn=!1,wi.textContent="Pause"),i&&(_s=!1),i&&!Nn){let e=Jt.pose();je.position.copy(e.position),je.eye.copy(e.eye),je.heading=e.heading,gn.subVectors(e.eye,e.position),je.gateOpen=Ar(),je.ground=je.gateOpen,je.gear=je.ground?1:0,Tr=je.ground?e.heading-Math.PI/2:Math.atan2(gn.x,gn.z),Rr=Me.clamp(Math.atan2(gn.y,Math.hypot(gn.x,gn.z)),.04,1.04),ec=Me.clamp(gn.length(),9,66)}Nn=i,q0.textContent=i?Ar()?"Return to landing":"Resume guided flight":Ar()?"Drive in":"Take controls",wi.hidden=i||Ar(),We("touch").hidden=!i,We("mode").textContent=i?je.ground?"Ground driving":"Manual flight":Ar()?"Landed at the front gate":"Guided flight",ku=0}function nx(i,e){return St(i/wt,e/wt)}function X0(i,e){let t=Jt.gate,n=i-t.x,s=(1-Me.smoothstep(Math.abs(e-t.z),8.2,10))*Me.smoothstep(n,-20,-8.8)*(1-Me.smoothstep(n,37,44));return Me.lerp(nx(i,e),t.y,s)}function Xf(i){je.ground=i,We("mode").textContent=i?"Ground driving":"Manual flight"}function ja(i,e){e?Dn.add(i):Dn.delete(i)}function Tw(i){let e=Dn.has("e"),t=Dn.has("q")&&!e;if(je.ground&&e&&Xf(!1),Tr+=((Dn.has("arrowleft")?1:0)-(Dn.has("arrowright")?1:0))*i*1.5,Rr=Me.clamp(Rr+((Dn.has("arrowup")?1:0)-(Dn.has("arrowdown")?1:0))*i,.04,1.12),Uu.set(-Math.sin(Tr),0,-Math.cos(Tr)),H0.set(Math.cos(Tr),0,-Math.sin(Tr)),gn.set(0,0,0),gn.addScaledVector(Uu,(Dn.has("w")?1:0)-(Dn.has("s")?1:0)),gn.addScaledVector(H0,(Dn.has("d")?1:0)-(Dn.has("a")?1:0)),gn.lengthSq()>0){gn.normalize();let g=Math.atan2(-gn.z,gn.x),y=Math.atan2(Math.sin(g-je.heading),Math.cos(g-je.heading));je.heading+=y*Math.min(1,i*5.5),je.bank=Me.lerp(je.bank,je.ground?0:-y*.22,i*4);let m=i*(je.ground?8:Dn.has("shift")?76:39),p=je.position.x+gn.x*m,b=je.position.z+gn.z*m;je.ground&&je.position.x>=Jt.gate.x+4&&p<Jt.gate.x+4&&(!je.gateOpen||Math.abs(b-Jt.gate.z)>3.8)&&Math.abs(b-Jt.gate.z)<60?je.position.z=b:je.position.addScaledVector(gn,m)}else je.bank=Me.lerp(je.bank,0,i*4);je.position.y+=(Number(e)-Number(t))*i*20;let s=555*wt;je.position.x=Me.clamp(je.position.x,-s,s),je.position.z=Me.clamp(je.position.z,-s,s);let{x:r,z:o}=je.position,a=X0(r,o),c=Math.max(a,...[[3,0],[-3,0],[0,3],[0,-3]].map(([g,y])=>X0(r+g,o+y))),l=r/wt,u=o/wt,h=a<.45||a<Se.y+.22&&Wt(l,u,Se.x,Se.z,Se.rx,Se.rz)<1.2||a<Ro(u)+.22&&Zn(l,u,11)<11,d=!h&&c-a<.85,f=a+Pu;if(je.ground&&h&&Xf(!1),!je.ground&&t&&d&&je.position.y<=f&&Xf(!0),je.ground)je.position.y=f,je.bank=0,je.gear=1;else{let g=d&&(t||je.gear>0)?f:Math.max(c+4.3,3);je.position.y=Me.clamp(je.position.y,g,430),je.gear=d&&(t||je.gear>0)?1-Me.smoothstep(je.position.y-f,1.9,5.4):0}je.eye.copy(je.position).addScaledVector(Uu,-ec*Math.cos(Rr)),je.eye.y=Math.max(je.eye.y+ec*Math.sin(Rr),nx(je.eye.x,je.eye.z)+2),je.target.copy(je.position).addScaledVector(Uu,4.5)}function ix(){let i=[...new Set(Jt.nearby())];ps&&!i.includes(ps)&&i.push(ps);let e=i.slice().sort().join("|");e!==k0&&(k0=e,gs.replaceChildren(new Option("Select an animal",""),...i.map(t=>new Option(t,t))),ps&&i.includes(ps)&&(gs.value=ps))}function Yf(){if(zu.hidden||!ks.contentWindow)return;let{position:i,heading:e}=Jt.pose();ks.contentWindow.postMessage({type:"saurian-position",x:i.x/wt,z:i.z/wt,heading:e},location.origin)}function Qa(i){if(i===-1){Qn=!0,di=!1,_s=!1,Un=xs=33.28,ms(!1),We("mode").textContent="Brachiosaurus \xB7 Feeding",wi.textContent="Resume flight",Cr.value="-1",qf(),Vs(),tc();return}if(!Number.isFinite(i)||i<0||i>=pn.duration)return;Qn&&(Qn=!1,wi.textContent="Pause");let e=Ar(),t=pn.chapters.find(r=>r.name==="Kelp Lagoon"),n=i===pn.chapters[1].start,s=i+(n?j0:i===t?.start?3.5:.08);_s=n,Yu=performance.now()+8e3,Un=xs=Pr=s,e&&(di=!1,wi.textContent="Pause"),ms(!1),Vs(),qf(),tc()}async function tc(){try{await pn.prepare(Un,Qn?Z0().position:Nn?je.position.clone():void 0),We("status").textContent=""}catch(i){console.error(i)}}function sx(i){let e=Math.max(0,i-Vu),t=Math.min(.1,e/1e3);if(Vu=i,Pr+=Math.min(.25,e/1e3),e>0&&(Ja+=.045*(Math.min(e,150)-Ja)),i-Wu>2500){Wu=i;let n=Ja>34?Math.max(.58,Io-.12):Ja<22?Math.min(1,Io+.06):Io;n!==Io&&(Io=n,n<=.76?Jt.setEffects(!1):n>=.9&&Jt.setEffects(!0),Xu()||qu())}if(Nn?(Tw(t),xs+=t):!Qn&&!di&&!_s&&(Un=Math.min(Un+t,pn.duration),xs=Un,Ar()&&(di=!0,ms(!1),kn.dataset.panel||Hu.find(n=>n.getAttribute("aria-controls")==="control-panel").focus({preventScroll:!0}))),Jt.draw(xs,Qn?Z0():Nn?je:null,Pr),bw(i),i-ku>500){ku=i,ix(),_s&&(gs.options.length>1||i>=Yu)&&(_s=!1);let n=pn.chapters.findLast(s=>Un>=s.start);Ew(n),!Qn&&!Nn&&We("warp-panel").hidden&&(Cr.value=String(n.start)),tc(),Yf()}requestAnimationFrame(sx)}function Aw(){let i=!!(document.fullscreenEnabled&&kn.requestFullscreen);i||(Za.textContent="High resolution");let e=r=>{kn.classList.toggle("projector-active",r),document.body.classList.toggle("projector-active",r),Za.setAttribute("aria-pressed",String(r)),Za.textContent=i?r?"Exit full screen":"Full screen":r?"Exit high resolution":"High resolution",Ja=20,Wu=performance.now(),qu()};Za.onclick=async()=>{Xu()?(document.fullscreenElement===kn&&await document.exitFullscreen(),e(!1)):(e(!0),i&&await kn.requestFullscreen().catch(()=>{}),document.fullscreenElement||(Za.textContent="Exit high resolution"),hi(null))},kn.addEventListener("fullscreenchange",()=>{document.fullscreenElement||e(!1)});let t=Jt.canvas;ks.addEventListener("load",()=>{ks.contentWindow.addEventListener("keydown",r=>{r.key==="Escape"&&(r.preventDefault(),hi(null))})}),t.tabIndex=0,t.setAttribute("aria-label","Live park view. Click an animal, or take controls and fly with the keyboard."),fs.volume=.6;let n=()=>{Du.setAttribute("aria-pressed",String(!fs.paused)),Du.textContent=fs.paused?"Music":"Mute music"};fs.addEventListener("play",n),fs.addEventListener("pause",n);let s=()=>{Nu||(Nu=!0,fs.play().catch(()=>{Nu=!1}))};Du.onclick=()=>{Nu=!0,fs.paused?fs.play().catch(()=>{Du.textContent="Retry music"}):fs.pause()},q0.onclick=()=>{s(),ms(!Nn),hi(null),t.focus()},wi.onclick=()=>{if(Qn){Qa(pn.chapters[1].start),hi(null);return}di=!di,di||s(),wi.textContent=di?"Play":"Pause"};for(let r of Hu)r.onclick=()=>{let o=r.getAttribute("aria-controls");hi(We(o).hidden?o:null)};We("warp-go").onclick=()=>{Qa(Number(Cr.value)),hi(null),t.focus()};for(let r of kn.querySelectorAll(".panel-close"))r.onclick=()=>hi(null);window.addEventListener("message",r=>{if(!(r.origin!==location.origin||r.source!==ks.contentWindow||zu.hidden)&&(r.data?.type==="saurian-map-ready"&&Yf(),r.data?.type==="saurian-destination")){let o=r.data.id==="station"?"lagoon":r.data.id,a=o&&pn.chapters.find(l=>l.id===o),c=r.data.time;if(!Number.isFinite(c))return;Qa(a?.start??c*jt/102),hi(null)}}),We("start-lab").onclick=ww,We("lab-exit").onclick=()=>hi(null),gs.onchange=()=>gs.value?W0(gs.value):qf(),window.addEventListener("keydown",r=>{let o=r.key.toLowerCase();if(o==="escape"){kn.dataset.panel?(r.preventDefault(),hi(null)):Xu()&&!document.fullscreenElement?e(!1):Nn&&ms(!1);return}zu.hidden&&(r.target.matches?.("input,select,button,textarea")||r.metaKey||r.ctrlKey||r.altKey||(Mw.has(o)||o==="shift")&&(!Nn&&o!=="shift"&&ms(!0),Nn&&(r.preventDefault(),ja(o,!0))))}),window.addEventListener("keyup",r=>ja(r.key.toLowerCase(),!1)),window.addEventListener("blur",()=>Dn.clear());for(let r of We("touch").querySelectorAll("[data-key]"))r.onpointerdown=o=>{o.preventDefault(),r.setPointerCapture(o.pointerId),ja(r.dataset.key,!0)},r.onlostpointercapture=()=>ja(r.dataset.key,!1),r.onpointerup=()=>ja(r.dataset.key,!1);t.onpointerdown=r=>{if(r.button===0){if(kn.dataset.panel){r.preventDefault(),hi(null);return}Vs(),t.focus({preventScroll:!0}),t.setPointerCapture(r.pointerId),En={id:r.pointerId,x:r.clientX,y:r.clientY,dx:0,dy:0,moved:!1}}},t.onpointermove=r=>{if(!En){r.pointerType==="mouse"&&(Gu={x:r.clientX,y:r.clientY});return}if(En.id!==r.pointerId)return;let o=r.clientX-En.x,a=r.clientY-En.y;!En.moved&&Math.hypot(o,a)<5||(Nn||ms(!0),En.moved=!0,Tr-=(o-En.dx)*.008,Rr=Me.clamp(Rr+(a-En.dy)*.006,.04,1.12),En.dx=o,En.dy=a)},t.onpointerup=r=>{if(En?.id===r.pointerId){if(!En.moved){let o=$0(r.clientX,r.clientY);o&&W0(o)}En=void 0}},t.onpointerleave=Vs,t.onpointercancel=()=>{En=void 0,Vs()},t.addEventListener("wheel",r=>{r.preventDefault(),Nn||ms(!0),ec=Me.clamp(ec+r.deltaY*.026,9,66)},{passive:!1})}try{pn=await z0(960,540,{continuous:!0,interactive:!0}),Jt=pn.live,Ou.append(Jt.canvas),qu(),new ResizeObserver(qu).observe(Ou),Un=xs=Pr=pn.chapters[1].start+j0;let i=Number(new URLSearchParams(location.search).get("start"));i>0&&i<pn.duration&&(Un=xs=Pr=i),_s=!(i>0),Yu=performance.now()+8e3,Cr.replaceChildren(new Option("Brachiosaurus \xB7 Feeding","-1"),...pn.chapters.map(e=>new Option(e.name,e.start))),tc(),Cr.value=String(pn.chapters.findLast(e=>Un>=e.start).start),Jt.draw(Un),ix(),Aw(),matchMedia("(prefers-reduced-motion: reduce)").matches&&(di=!0,wi.textContent="Play"),We("loading").hidden=!0,We("controls").hidden=!1,Vu=performance.now(),Wu=Vu,requestAnimationFrame(sx)}catch(i){let e=/webgl|context/i.test(i?.message??"")?"This browser could not start WebGL. Try a browser with graphics acceleration enabled, or ":"The 3D tour could not start. Reload the page to retry, or ",t=document.querySelector("header nav a:last-child").cloneNode();We("status").replaceChildren(e,t,"."),console.error(i)}
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
