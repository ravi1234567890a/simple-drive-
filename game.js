(()=>{var gg=Object.defineProperty;var bg=(s,e,t)=>e in s?gg(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Yf=(s,e,t)=>bg(s,typeof e!="symbol"?e+"":e,t);var kp=0,vu=1,Up=2;var sr=1,Op=2,Qr=3,Pi=0,bn=1,jt=2,rr=0,Rs=1,oi=2,yu=3,Mu=4,ea=5;var ar=100,Bp=101,zp=102,Hp=103,Gp=104,Vp=200,ta=201,Wp=202,na=203,Su=204,or=205,qp=206,Xp=207,Kp=208,jp=209,Yp=210,Jp=211,$p=212,Zp=213,Qp=214,gc=0,bc=1,xc=2,Br=3,_c=4,vc=5,yc=6,Mc=7,oo=0,em=1,tm=2,Ii=0,wu=1,Eu=2,Tu=3,Au=4,co=5,Ru=6,Cu=7,cu="attached",nm="detached",Pu=300,cr=301,ia=302,zc=303,Hc=304,Yn=1e3,ri=1001,zr=1002,Vt=1003,Gc=1004;var lr=1005;var Wt=1006,sa=1007;var ci=1008;var Wn=1009,Iu=1010,Lu=1011,ra=1012,Vc=1013,bi=1014,Bn=1015,Jn=1016,Wc=1017,qc=1018,hr=1020,Du=35902,Fu=35899,Nu=1021,ku=1022,Pn=1023,Ji=1026,ss=1027,Xc=1028,Kc=1029,Cs=1030,jc=1031;var Yc=1033,lo=33776,ho=33777,uo=33778,fo=33779,Jc=35840,$c=35841,Zc=35842,Qc=35843,el=36196,tl=37492,nl=37496,il=37488,sl=37489,po=37490,rl=37491,al=37808,ol=37809,cl=37810,ll=37811,hl=37812,ul=37813,dl=37814,fl=37815,pl=37816,ml=37817,gl=37818,bl=37819,xl=37820,_l=37821,vl=36492,yl=36494,Ml=36495,Sl=36283,wl=36284,mo=36285,El=36286;var qs=2300,Xs=2301,pc=2302,lu=2303,hu=2400,uu=2401,du=2402,im=2500;var Uu=0,go=1,aa=2,sm=3200;var oa=0,rm=1,rs="",Lt="srgb",kn="srgb-linear",Oa="linear",Mt="srgb";var mc=7680;var am=519,om=512,cm=513,lm=514,Ou=515,hm=516,um=517,Bu=518,zu=519,Hu=35044,$n=35048;var Gu="300 es",ai=2e3,Hr=2001;function xg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _g(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function dm(){let s=Gr("canvas");return s.style.display="block",s}var Jf={},Vr=null;function Ba(...s){let e="THREE."+s.shift();Vr?Vr("log",e,...s):console.log(e,...s)}function fm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ne(...s){s=fm(s);let e="THREE."+s.shift();if(Vr)Vr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Je(...s){s=fm(s);let e="THREE."+s.shift();if(Vr)Vr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ws(...s){let e=s.join(" ");e in Jf||(Jf[e]=!0,Ne(...s))}function pm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mm={[gc]:gc,[xc]:yc,[_c]:_c,[Br]:vc,[bc]:bc,[yc]:xc,[Mc]:Mc,[vc]:Br},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$f=1234567,ka=Math.PI/180,Ks=180/Math.PI;function Li(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ot(s,e,t){return Math.max(e,Math.min(t,s))}function Vu(s,e){return(s%e+e)%e}function vg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function yg(s,e,t){return s!==e?(t-s)/(e-s):0}function Ua(s,e,t){return(1-t)*s+t*e}function Mg(s,e,t,n){return Ua(s,e,1-Math.exp(-t*n))}function Sg(s,e=1){return e-Math.abs(Vu(s,e*2)-e)}function wg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Eg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Tg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ag(s,e){return s+Math.random()*(e-s)}function Rg(s){return s*(.5-Math.random())}function Cg(s){s!==void 0&&($f=s);let e=$f+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pg(s){return s*ka}function Ig(s){return s*Ks}function Lg(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Dg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Fg(s,e,t,n,i){let r=Math.cos,a=Math.sin,c=r(t/2),o=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(c*h,o*u,o*d,c*l);break;case"YZY":s.set(o*d,c*h,o*u,c*l);break;case"ZXZ":s.set(o*u,o*d,c*h,c*l);break;case"XZX":s.set(c*h,o*p,o*f,c*l);break;case"YXY":s.set(o*f,c*h,o*p,c*l);break;case"ZYZ":s.set(o*p,o*f,c*h,c*l);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qu(s,e){if(e.constructor===Float32Array)return s;let t=Tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Xu(s,e){if(e.constructor===Float32Array)return s;let t=Tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Al={DEG2RAD:ka,RAD2DEG:Ks,generateUUID:Li,clamp:ot,euclideanModulo:Vu,mapLinear:vg,inverseLerp:yg,lerp:Ua,damp:Mg,pingpong:Sg,smoothstep:wg,smootherstep:Eg,randInt:Tg,randFloat:Ag,randFloatSpread:Rg,seededRandom:Cg,degToRad:Pg,radToDeg:Ig,isPowerOfTwo:Lg,ceilPowerOfTwo:Dg,floorPowerOfTwo:Wu,setQuaternionFromProperEuler:Fg,normalize:Xu,denormalize:qu},$u=class $u{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$u.prototype.isVector2=!0;var ke=$u,Kt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,c){let o=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||o!==d||l!==f||h!==p){let g=o*d+l*f+h*p+u*b;g<0&&(d=-d,f=-f,p=-p,b=-b,g=-g);let m=1-c;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);m=Math.sin(m*_)/y,c=Math.sin(c*_)/y,o=o*m+d*c,l=l*m+f*c,h=h*m+p*c,u=u*m+b*c}else{o=o*m+d*c,l=l*m+f*c,h=h*m+p*c,u=u*m+b*c;let _=1/Math.sqrt(o*o+l*l+h*h+u*u);o*=_,l*=_,h*=_,u*=_}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let c=n[i],o=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=c*p+h*u+o*f-l*d,e[t+1]=o*p+h*d+l*u-c*f,e[t+2]=l*p+h*f+c*d-o*u,e[t+3]=h*p-c*u-o*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(n/2),h=c(i/2),u=c(r/2),d=o(n/2),f=o(i/2),p=o(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],h=t[6],u=t[10],d=n+c+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>c&&n>u){let f=2*Math.sqrt(1+n-c-u);this._w=(h-o)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(c>u){let f=2*Math.sqrt(1+c-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+u-n-c);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,h=t._w;return this._x=n*h+a*c+i*l-r*o,this._y=i*h+a*o+r*c-n*l,this._z=r*h+a*l+n*o-i*c,this._w=a*h-n*c-i*o-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,i=-i,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zu=class Zu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*i-c*n),h=2*(c*t-r*i),u=2*(r*n-a*t);return this.x=t+o*l+a*u-c*h,this.y=n+o*h+c*l-r*u,this.z=i+o*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=i*o-r*c,this.y=r*a-n*o,this.z=n*c-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oh.copy(this).projectOnVector(e),this.sub(Oh)}reflect(e){return this.sub(Oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zu.prototype.isVector3=!0;var F=Zu,Oh=new F,Zf=new Kt,Qu=class Qu{constructor(e,t,n,i,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,c,o,l)}set(e,t,n,i,r,a,c,o,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=c,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],b=i[0],g=i[3],m=i[6],_=i[1],y=i[4],v=i[7],S=i[2],T=i[5],x=i[8];return r[0]=a*b+c*_+o*S,r[3]=a*g+c*y+o*T,r[6]=a*m+c*v+o*x,r[1]=l*b+h*_+u*S,r[4]=l*g+h*y+u*T,r[7]=l*m+h*v+u*x,r[2]=d*b+f*_+p*S,r[5]=d*g+f*y+p*T,r[8]=d*m+f*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],h=e[8];return t*a*h-t*c*l-n*r*h+n*c*o+i*r*l-i*a*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],h=e[8],u=h*a-c*l,d=c*o-h*r,f=l*r-a*o,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(i*l-h*n)*b,e[2]=(c*n-i*a)*b,e[3]=d*b,e[4]=(h*t-i*o)*b,e[5]=(i*r-c*t)*b,e[6]=f*b,e[7]=(n*o-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+e,-i*l,i*o,-i*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return Ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(e,t)),this}rotate(e){return Ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-e)),this}translate(e,t){return Ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qu.prototype.isMatrix3=!0;var Ze=Qu,Bh=new Ze,Qf=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ep=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ng(){let s={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(i.r=Or(i.r),i.g=Or(i.g),i.b=Or(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===rs?Oa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[kn]:{primaries:e,whitePoint:n,transfer:Oa,toXYZ:Qf,fromXYZ:ep,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Qf,fromXYZ:ep,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),s}var st=Ng();function Yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Or(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var wr,Sc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Gr("canvas")),wr.width=e.width,wr.height=e.height;let i=wr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kg=0,js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,c=i.length;a<c;a++)i[a].isDataTexture?r.push(zh(i[a].image)):r.push(zh(i[a]))}else r=zh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function zh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Ug=0,Hh=new F,tn=class s extends Ei{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ri,i=ri,r=Wt,a=ci,c=Pn,o=Wn,l=s.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Li(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Pu;tn.DEFAULT_ANISOTROPY=1;var ed=class ed{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,o=e.elements,l=o[0],h=o[4],u=o[8],d=o[1],f=o[5],p=o[9],b=o[2],g=o[6],m=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,S=(m+1)/2,T=(h+d)/4,x=(u+b)/4,w=(p+g)/4;return y>v&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=x/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=T/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=x/r,i=w/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-b)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ed.prototype.isVector4=!0;var Et=ed,wc=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new js(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends wc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},za=class extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ec=class extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bc=class Bc{constructor(e,t,n,i,r,a,c,o,l,h,u,d,f,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,c,o,l,h,u,d,f,p,b,g)}set(e,t,n,i,r,a,c,o,l,h,u,d,f,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=c,m[13]=o,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Er.setFromMatrixColumn(e,0).length(),r=1/Er.setFromMatrixColumn(e,1).length(),a=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=c*h,b=c*u;t[0]=o*h,t[4]=-o*u,t[8]=l,t[1]=f+p*l,t[5]=d-b*l,t[9]=-c*o,t[2]=b-d*l,t[6]=p+f*l,t[10]=a*o}else if(e.order==="YXZ"){let d=o*h,f=o*u,p=l*h,b=l*u;t[0]=d+b*c,t[4]=p*c-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-c,t[2]=f*c-p,t[6]=b+d*c,t[10]=a*o}else if(e.order==="ZXY"){let d=o*h,f=o*u,p=l*h,b=l*u;t[0]=d-b*c,t[4]=-a*u,t[8]=p+f*c,t[1]=f+p*c,t[5]=a*h,t[9]=b-d*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=c*h,b=c*u;t[0]=o*h,t[4]=p*l-f,t[8]=d*l+b,t[1]=o*u,t[5]=b*l+d,t[9]=f*l-p,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,f=a*l,p=c*o,b=c*l;t[0]=o*h,t[4]=b-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-c*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*o,f=a*l,p=c*o,b=c*l;t[0]=o*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=c*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Og,e,Bg)}lookAt(e,t,n){let i=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),ms.crossVectors(n,Kn),ms.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),ms.crossVectors(n,Kn)),ms.normalize(),Vo.crossVectors(Kn,ms),i[0]=ms.x,i[4]=Vo.x,i[8]=Kn.x,i[1]=ms.y,i[5]=Vo.y,i[9]=Kn.y,i[2]=ms.z,i[6]=Vo.z,i[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],b=n[6],g=n[10],m=n[14],_=n[3],y=n[7],v=n[11],S=n[15],T=i[0],x=i[4],w=i[8],N=i[12],C=i[1],k=i[5],O=i[9],H=i[13],A=i[2],G=i[6],I=i[10],P=i[14],V=i[3],L=i[7],W=i[11],q=i[15];return r[0]=a*T+c*C+o*A+l*V,r[4]=a*x+c*k+o*G+l*L,r[8]=a*w+c*O+o*I+l*W,r[12]=a*N+c*H+o*P+l*q,r[1]=h*T+u*C+d*A+f*V,r[5]=h*x+u*k+d*G+f*L,r[9]=h*w+u*O+d*I+f*W,r[13]=h*N+u*H+d*P+f*q,r[2]=p*T+b*C+g*A+m*V,r[6]=p*x+b*k+g*G+m*L,r[10]=p*w+b*O+g*I+m*W,r[14]=p*N+b*H+g*P+m*q,r[3]=_*T+y*C+v*A+S*V,r[7]=_*x+y*k+v*G+S*L,r[11]=_*w+y*O+v*I+S*W,r[15]=_*N+y*H+v*P+S*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],b=e[7],g=e[11],m=e[15],_=o*f-l*d,y=c*f-l*u,v=c*d-o*u,S=a*f-l*h,T=a*d-o*h,x=a*u-c*h;return t*(b*_-g*y+m*v)-n*(p*_-g*S+m*T)+i*(p*y-b*S+m*x)-r*(p*v-b*T+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],h=e[10];return t*(a*h-c*l)-n*(r*h-c*o)+i*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],b=e[13],g=e[14],m=e[15],_=t*c-n*a,y=t*o-i*a,v=t*l-r*a,S=n*o-i*c,T=n*l-r*c,x=i*l-r*o,w=h*b-u*p,N=h*g-d*p,C=h*m-f*p,k=u*g-d*b,O=u*m-f*b,H=d*m-f*g,A=_*H-y*O+v*k+S*C-T*N+x*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/A;return e[0]=(c*H-o*O+l*k)*G,e[1]=(i*O-n*H-r*k)*G,e[2]=(b*x-g*T+m*S)*G,e[3]=(d*T-u*x-f*S)*G,e[4]=(o*C-a*H-l*N)*G,e[5]=(t*H-i*C+r*N)*G,e[6]=(g*v-p*x-m*y)*G,e[7]=(h*x-d*v+f*y)*G,e[8]=(a*O-c*C+l*w)*G,e[9]=(n*C-t*O-r*w)*G,e[10]=(p*T-b*v+m*_)*G,e[11]=(u*v-h*T-f*_)*G,e[12]=(c*N-a*k-o*w)*G,e[13]=(t*k-n*N+i*w)*G,e[14]=(b*y-p*S-g*_)*G,e[15]=(h*S-u*y+d*_)*G,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,c=e.y,o=e.z,l=r*a,h=r*c;return this.set(l*a+n,l*c-i*o,l*o+i*c,0,l*c+i*o,h*c+n,h*o-i*a,0,l*o-i*c,h*o+i*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,h=a+a,u=c+c,d=r*l,f=r*h,p=r*u,b=a*h,g=a*u,m=c*u,_=o*l,y=o*h,v=o*u,S=n.x,T=n.y,x=n.z;return i[0]=(1-(b+m))*S,i[1]=(f+v)*S,i[2]=(p-y)*S,i[3]=0,i[4]=(f-v)*T,i[5]=(1-(d+m))*T,i[6]=(g+_)*T,i[7]=0,i[8]=(p+y)*x,i[9]=(g-_)*x,i[10]=(1-(d+b))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Er.set(i[0],i[1],i[2]).length(),c=Er.set(i[4],i[5],i[6]).length(),o=Er.set(i[8],i[9],i[10]).length();r<0&&(a=-a),fi.copy(this);let l=1/a,h=1/c,u=1/o;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=a,n.y=c,n.z=o,this}makePerspective(e,t,n,i,r,a,c=ai,o=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,b;if(o)p=r/(a-r),b=a*r/(a-r);else if(c===ai)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(c===Hr)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,c=ai,o=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,b;if(o)p=1/(a-r),b=a/(a-r);else if(c===ai)p=-2/(a-r),b=-(a+r)/(a-r);else if(c===Hr)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Bc.prototype.isMatrix4=!0;var qe=Bc,Er=new F,fi=new qe,Og=new F(0,0,0),Bg=new F(1,1,1),ms=new F,Vo=new F,Kn=new F,tp=new qe,np=new Kt,gn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],c=i[8],o=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return np.setFromEuler(this),this.setFromQuaternion(np,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zg=0,ip=new F,Tr=new Kt,Gi=new qe,Wo=new F,Aa=new F,Hg=new F,Gg=new Kt,sp=new F(1,0,0),rp=new F(0,1,0),ap=new F(0,0,1),op={type:"added"},Vg={type:"removed"},Ar={type:"childadded",child:null},Gh={type:"childremoved",child:null},Dt=class s extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new gn,n=new Kt,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ze}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(sp,e)}rotateY(e){return this.rotateOnAxis(rp,e)}rotateZ(e){return this.rotateOnAxis(ap,e)}translateOnAxis(e,t){return ip.copy(e).applyQuaternion(this.quaternion),this.position.add(ip.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sp,e)}translateY(e){return this.translateOnAxis(rp,e)}translateZ(e){return this.translateOnAxis(ap,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wo.copy(e):Wo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Aa,Wo,this.up):Gi.lookAt(Wo,Aa,this.up),this.quaternion.setFromRotationMatrix(Gi),i&&(Gi.extractRotation(i.matrixWorld),Tr.setFromRotationMatrix(Gi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(op),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vg),Gh.child=e,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(op),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,Hg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,Gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(c=>({...c})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let u=o[l];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));i.material=c}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];i.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(c){let o=[];for(let l in c){let h=c[l];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Dt.DEFAULT_UP=new F(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wg={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(l,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return c!==null&&(c.visible=i!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},qo={h:0,s:0,l:0};function Vh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Vu(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vh(a,r,e+1/3),this.g=Vh(a,r,e),this.b=Vh(a,r,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],c=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=gm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return st.workingToColorSpace(En.copy(this),e),Math.round(ot(En.r*255,0,255))*65536+Math.round(ot(En.g*255,0,255))*256+Math.round(ot(En.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(En.copy(this),t);let n=En.r,i=En.g,r=En.b,a=Math.max(n,i,r),c=Math.min(n,i,r),o,l,h=(c+a)/2;if(c===a)o=0,l=0;else{let u=a-c;switch(l=h<=.5?u/(a+c):u/(2-a-c),a){case n:o=(i-r)/u+(i<r?6:0);break;case i:o=(r-n)/u+2;break;case r:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Lt){st.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,i=En.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(qo);let n=Ua(gs.h,qo.h,t),i=Ua(gs.s,qo.s,t),r=Ua(gs.l,qo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new te;te.NAMES=gm;var Ga=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new te(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ys=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new F,Vi=new F,Wh=new F,Wi=new F,Rr=new F,Cr=new F,cp=new F,qh=new F,Xh=new F,Kh=new F,jh=new Et,Yh=new Et,Jh=new Et,ys=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pi.subVectors(e,t),i.cross(pi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){pi.subVectors(i,t),Vi.subVectors(n,t),Wh.subVectors(e,t);let a=pi.dot(pi),c=pi.dot(Vi),o=pi.dot(Wh),l=Vi.dot(Vi),h=Vi.dot(Wh),u=a*l-c*c;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*o-c*h)*d,p=(a*h-c*o)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,i,r,a,c,o){return this.getBarycoord(e,t,n,i,Wi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Wi.x),o.addScaledVector(a,Wi.y),o.addScaledVector(c,Wi.z),o)}static getInterpolatedAttribute(e,t,n,i,r,a){return jh.setScalar(0),Yh.setScalar(0),Jh.setScalar(0),jh.fromBufferAttribute(e,t),Yh.fromBufferAttribute(e,n),Jh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(jh,r.x),a.addScaledVector(Yh,r.y),a.addScaledVector(Jh,r.z),a}static isFrontFacing(e,t,n,i){return pi.subVectors(n,t),Vi.subVectors(e,t),pi.cross(Vi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),pi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,c;Rr.subVectors(i,n),Cr.subVectors(r,n),qh.subVectors(e,n);let o=Rr.dot(qh),l=Cr.dot(qh);if(o<=0&&l<=0)return t.copy(n);Xh.subVectors(e,i);let h=Rr.dot(Xh),u=Cr.dot(Xh);if(h>=0&&u<=h)return t.copy(i);let d=o*u-h*l;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(Rr,a);Kh.subVectors(e,r);let f=Rr.dot(Kh),p=Cr.dot(Kh);if(p>=0&&f<=p)return t.copy(r);let b=f*l-o*p;if(b<=0&&l>=0&&p<=0)return c=l/(l-p),t.copy(n).addScaledVector(Cr,c);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return cp.subVectors(r,i),c=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(cp,c);let m=1/(g+b+d);return a=b*m,c=d*m,t.copy(n).addScaledVector(Rr,a).addScaledVector(Cr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ra),Ko.subVectors(this.max,Ra),Pr.subVectors(e.a,Ra),Ir.subVectors(e.b,Ra),Lr.subVectors(e.c,Ra),bs.subVectors(Ir,Pr),xs.subVectors(Lr,Ir),zs.subVectors(Pr,Lr);let t=[0,-bs.z,bs.y,0,-xs.z,xs.y,0,-zs.z,zs.y,bs.z,0,-bs.x,xs.z,0,-xs.x,zs.z,0,-zs.x,-bs.y,bs.x,0,-xs.y,xs.x,0,-zs.y,zs.x,0];return!$h(t,Pr,Ir,Lr,Ko)||(t=[1,0,0,0,1,0,0,0,1],!$h(t,Pr,Ir,Lr,Ko))?!1:(jo.crossVectors(bs,xs),t=[jo.x,jo.y,jo.z],$h(t,Pr,Ir,Lr,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new F,new F,new F,new F,new F,new F,new F,new F],mi=new F,Xo=new Un,Pr=new F,Ir=new F,Lr=new F,bs=new F,xs=new F,zs=new F,Ra=new F,Ko=new F,jo=new F,Hs=new F;function $h(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Hs.fromArray(s,r);let c=i.x*Math.abs(Hs.x)+i.y*Math.abs(Hs.y)+i.z*Math.abs(Hs.z),o=e.dot(Hs),l=t.dot(Hs),h=n.dot(Hs);if(Math.max(-Math.max(o,l,h),Math.min(o,l,h))>c)return!1}return!0}var ji=qg();function qg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let o=0;o<256;++o){let l=o-127;l<-27?(n[o]=0,n[o|256]=32768,i[o]=24,i[o|256]=24):l<-14?(n[o]=1024>>-l-14,n[o|256]=1024>>-l-14|32768,i[o]=-l-1,i[o|256]=-l-1):l<=15?(n[o]=l+15<<10,n[o|256]=l+15<<10|32768,i[o]=13,i[o|256]=13):l<128?(n[o]=31744,n[o|256]=64512,i[o]=24,i[o|256]=24):(n[o]=31744,n[o|256]=64512,i[o]=13,i[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[o]=l|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(c[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:c}}function Xg(s){Math.abs(s)>65504&&Ne("DataUtils.toHalfFloat(): Value out of range."),s=ot(s,-65504,65504),ji.floatView[0]=s;let e=ji.uint32View[0],t=e>>23&511;return ji.baseTable[t]+((e&8388607)>>ji.shiftTable[t])}function Kg(s){let e=s>>10;return ji.uint32View[0]=ji.mantissaTable[ji.offsetTable[e]+(s&1023)]+ji.exponentTable[e],ji.floatView[0]}var Va=class{static toHalfFloat(e){return Xg(e)}static fromHalfFloat(e){return Kg(e)}},Jt=new F,Yo=new ke,jg=0,Ge=class extends Ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hu,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Tl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xu(e,this.array)}};var Wa=class extends Ge{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qa=class extends Ge{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Ge{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yg=new Un,Ca=new F,Zh=new F,Hn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ca.subVectors(e,this.center);let t=Ca.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ca,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ca.copy(e.center).add(Zh)),this.expandByPoint(Ca.copy(e.center).sub(Zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jg=0,si=new qe,Qh=new Dt,Dr=new F,jn=new Un,Pa=new Un,ln=new F,ft=class s extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xg(e)?qa:Wa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return Qh.lookAt(e),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];Pa.setFromBufferAttribute(c),this.morphTargetsRelative?(ln.addVectors(jn.min,Pa.min),jn.expandByPoint(ln),ln.addVectors(jn.max,Pa.max),jn.expandByPoint(ln)):(jn.expandByPoint(Pa.min),jn.expandByPoint(Pa.max))}jn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)ln.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ln));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,h=c.count;l<h;l++)ln.fromBufferAttribute(c,l),o&&(Dr.fromBufferAttribute(e,l),ln.add(Dr)),i=Math.max(i,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)c[N]=new F,o[N]=new F;let h=new F,u=new F,d=new F,f=new ke,p=new ke,b=new ke,g=new F,m=new F;function _(N,C,k){l[N]=l[C]=l[k]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,k),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,C),b.fromBufferAttribute(r,k),u.sub(h),d.sub(h),p.sub(f),b.sub(f);let O=1/(p.x*b.y-b.x*p.y);isFinite(O)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(O),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(O),c[N].add(g),c[C].add(g),c[k].add(g),o[N].add(m),o[C].add(m),o[k].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,C=y.length;N<C;++N){let k=y[N],O=k.start,H=k.count;for(let A=O,G=O+H;A<G;A+=3)_(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let v=new F,S=new F,T=new F,x=new F;function w(N){T.fromBufferAttribute(i,N),x.copy(T);let C=c[N];v.copy(C),v.sub(T.multiplyScalar(T.dot(C))).normalize(),S.crossVectors(x,C);let O=S.dot(o[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,O)}for(let N=0,C=n.count;N<C;++N)l[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ge(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new F,r=new F,a=new F,c=new F,o=new F,l=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),c.fromBufferAttribute(n,p),o.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),c.add(h),o.add(h),l.add(h),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(c,o){let l=c.array,h=c.itemSize,u=c.normalized,d=new l.constructor(o.length*h),f=0,p=0;for(let b=0,g=o.length;b<g;b++){c.isInterleavedBufferAttribute?f=o[b]*c.data.stride+c.offset:f=o[b]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Ge(d,h,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let c in i){let o=i[c],l=e(o,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);o.push(f)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[o]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hu,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=lp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Li()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Nn=new F,Xr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Tl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ge(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xu(e,this.data.array)}},eu=new F,$g=new F,Zg=new Ze,gi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=eu.subVectors(n,t).cross($g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(eu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zg.getNormalMatrix(e),i=this.coplanarPoint(eu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qg=0,An=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Rs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Su,this.blendDst=or,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new F,tu=new F,Jo=new F,$o=new F,Js=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){tu.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),$o.copy(this.origin).sub(tu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Jo),c=$o.dot(this.direction),o=-$o.dot(Jo),l=$o.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*o-c,d=a*c-o,p=r*h,u>=0)if(d>=-p)if(d<=p){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*c)+d*(a*u+d+2*o)+l}else d=r,u=Math.max(0,-(a*d+c)),f=-u*u+d*(d+2*o)+l;else d=-r,u=Math.max(0,-(a*d+c)),f=-u*u+d*(d+2*o)+l;else d<=-p?(u=Math.max(0,-(-a*r+c)),d=u>0?-r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+l):(u=Math.max(0,-(a*r+c)),d=u>0?r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+c)),f=-u*u+d*(d+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(tu).addScaledVector(Jo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),i=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,c,o,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(c=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(c=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),n>o||c>i)||((c>n||n!==n)&&(n=c),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,h=c.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,y=n.z-a.z,v=Math.abs(o),S=Math.abs(l),T=Math.abs(h),x,w,N,C,k,O,H,A,G,I,P,V;if(v>=S&&v>=T?(N=o,O=u,G=p,V=m,o>=0?(x=l,w=h,C=d,k=f,H=b,A=g,I=_,P=y):(x=h,w=l,C=f,k=d,H=g,A=b,I=y,P=_)):S>=T?(N=l,O=d,G=b,V=_,l>=0?(x=h,w=o,C=f,k=u,H=g,A=p,I=y,P=m):(x=o,w=h,C=u,k=f,H=p,A=g,I=m,P=y)):(N=h,O=f,G=g,V=y,h>=0?(x=o,w=l,C=u,k=d,H=p,A=b,I=m,P=_):(x=l,w=o,C=d,k=u,H=b,A=p,I=_,P=m)),N===0)return null;let L=x/N,W=w/N,q=1/N,re=C-L*O,ie=k-W*O,z=H-L*G,Z=A-W*G,oe=I-L*V,_e=P-W*V,ae=oe*Z-_e*z,Re=re*_e-ie*oe,We=z*ie-Z*re;if(i){if(ae<0||Re<0||We<0)return null}else if((ae<0||Re<0||We<0)&&(ae>0||Re>0||We>0))return null;let me=ae+Re+We;if(me===0)return null;let ye=q*(ae*O+Re*G+We*V);return(me>0?ye<0:ye>0)?null:this.at(ye/me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hp=new qe,Gs=new Js,Zo=new Hn,up=new F,Qo=new F,ec=new F,tc=new F,nu=new F,nc=new F,dp=new F,ic=new F,ct=class extends Dt{constructor(e=new ft,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let c=this.morphTargetInfluences;if(r&&c){nc.set(0,0,0);for(let o=0,l=r.length;o<l;o++){let h=c[o],u=r[o];h!==0&&(nu.fromBufferAttribute(u,e),a?nc.addScaledVector(nu,h):nc.addScaledVector(nu.sub(t),h))}t.add(nc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(Zo.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Zo,up)===null||Gs.origin.distanceToSquared(up)>(e.far-e.near)**2))&&(hp.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(hp),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(c!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,S=y;v<S;v+=3){let T=c.getX(v),x=c.getX(v+1),w=c.getX(v+2);i=sc(this,m,e,n,l,h,u,T,x,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let _=c.getX(g),y=c.getX(g+1),v=c.getX(g+2);i=sc(this,a,e,n,l,h,u,_,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,S=y;v<S;v+=3){let T=v,x=v+1,w=v+2;i=sc(this,m,e,n,l,h,u,T,x,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=p,m=b;g<m;g+=3){let _=g,y=g+1,v=g+2;i=sc(this,a,e,n,l,h,u,_,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function eb(s,e,t,n,i,r,a,c){let o;if(e.side===bn?o=n.intersectTriangle(a,r,i,!0,c):o=n.intersectTriangle(i,r,a,e.side===Pi,c),o===null)return null;ic.copy(c),ic.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ic);return l<t.near||l>t.far?null:{distance:l,point:ic.clone(),object:s}}function sc(s,e,t,n,i,r,a,c,o,l){s.getVertexPosition(c,Qo),s.getVertexPosition(o,ec),s.getVertexPosition(l,tc);let h=eb(s,e,t,n,Qo,ec,tc,dp);if(h){let u=new F;ys.getBarycoord(dp,Qo,ec,tc,u),i&&(h.uv=ys.getInterpolatedAttribute(i,c,o,l,u,new ke)),r&&(h.uv1=ys.getInterpolatedAttribute(r,c,o,l,u,new ke)),a&&(h.normal=ys.getInterpolatedAttribute(a,c,o,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:c,b:o,c:l,normal:new F,materialIndex:0};ys.getNormal(Qo,ec,tc,d.normal),h.face=d,h.barycoord=u}return h}var Ia=new Et,fp=new Et,pp=new Et,tb=new Et,mp=new qe,rc=new F,iu=new Hn,gp=new qe,su=new Js,Xa=class extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cu,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rc),this.boundingBox.expandByPoint(rc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rc),this.boundingSphere.expandByPoint(rc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),iu.copy(this.boundingSphere),iu.applyMatrix4(i),e.ray.intersectsSphere(iu)!==!1&&(gp.copy(i).invert(),su.copy(e.ray).applyMatrix4(gp),!(this.boundingBox!==null&&su.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,su)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;fp.fromBufferAttribute(i.attributes.skinIndex,e),pp.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ia.copy(t),t.set(0,0,0,0)):(Ia.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ia.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=pp.getComponent(r);if(a!==0){let c=fp.getComponent(r);mp.multiplyMatrices(n.bones[c].matrixWorld,n.boneInverses[c]),t.addScaledVector(tb.copy(Ia).applyMatrix4(mp),a)}}return t.isVector4&&(t.w=Ia.w),t.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ti=class extends tn{constructor(e=null,t=1,n=1,i,r,a,c,o,l=Vt,h=Vt,u,d){super(null,a,c,o,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bp=new qe,nb=new qe,Ka=class s{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let c=e[r]?e[r].matrixWorld:nb;bp.multiplyMatrices(c,t[r]),bp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ti(t,e,e,Pn,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ne("Skeleton: No bone found with UUID:",r),a=new Kr),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let c=n[i];e.boneInverses.push(c.toArray())}return e}},Rn=class extends Ge{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new qe,xp=new qe,ac=[],_p=new Un,ib=new qe,La=new ct,Da=new Hn,Gn=class extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ib)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),_p.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(_p)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Da.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=i[a+c]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(n),e.ray.intersectsSphere(Da)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Fr),xp.multiplyMatrices(n,Fr),La.matrixWorld=xp,La.raycast(e,ac);for(let a=0,c=ac.length;a<c;a++){let o=ac[a];o.instanceId=r,o.object=this,t.push(o)}ac.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ti(new Float32Array(i*this.count),i,this.count,Xc,Bn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let c=this.geometry.morphTargetsRelative?1:1-a,o=i*e;return r[o]=c,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vs=new Hn,sb=new ke(.5,.5),oc=new F,Ms=class{constructor(e=new gi,t=new gi,n=new gi,i=new gi,r=new gi,a=new gi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(i),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let i=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],b=r[9],g=r[10],m=r[11],_=r[12],y=r[13],v=r[14],S=r[15];if(i[0].setComponents(l-a,f-h,m-p,S-_).normalize(),i[1].setComponents(l+a,f+h,m+p,S+_).normalize(),i[2].setComponents(l+c,f+u,m+b,S+y).normalize(),i[3].setComponents(l-c,f-u,m-b,S-y).normalize(),n)i[4].setComponents(o,d,g,v).normalize(),i[5].setComponents(l-o,f-d,m-g,S-v).normalize();else if(i[4].setComponents(l-o,f-d,m-g,S-v).normalize(),t===ai)i[5].setComponents(l+o,f+d,m+g,S+v).normalize();else if(t===Hr)i[5].setComponents(o,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=sb.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(oc.x=i.normal.x>0?e.max.x:e.min.x,oc.y=i.normal.y>0?e.max.y:e.min.y,oc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vp=new qe,Tc=class s{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ms),n[i].setFromProjectionMatrix(vp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ms),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ss=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ac=new F,Rc=new F,yp=new qe,Fa=new Js,cc=new Hn,ru=new F,Mp=new F,$s=class extends Dt{constructor(e=new ft,t=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ac.fromBufferAttribute(t,i-1),Rc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ac.distanceTo(Rc);e.setAttribute("lineDistance",new gt(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(i),cc.radius+=r,e.ray.intersectsSphere(cc)===!1)return;yp.copy(i).invert(),Fa.copy(e.ray).applyMatrix4(yp);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=c*c,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=l){let m=h.getX(b),_=h.getX(b+1),y=lc(this,e,Fa,o,m,_,b);y&&t.push(y)}if(this.isLineLoop){let b=h.getX(p-1),g=h.getX(f),m=lc(this,e,Fa,o,b,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,g=p-1;b<g;b+=l){let m=lc(this,e,Fa,o,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=lc(this,e,Fa,o,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function lc(s,e,t,n,i,r,a){let c=s.geometry.attributes.position;if(Ac.fromBufferAttribute(c,i),Rc.fromBufferAttribute(c,r),t.distanceSqToSegment(Ac,Rc,ru,Mp)>n)return;ru.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ru);if(!(l<e.near||l>e.far))return{distance:l,point:Mp.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Sp=new F,wp=new F,ws=class extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Sp.fromBufferAttribute(t,i),wp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sp.distanceTo(wp);e.setAttribute("lineDistance",new gt(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ja=class extends $s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Es=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ep=new qe,fu=new Js,hc=new Hn,uc=new F,Ai=class extends Dt{constructor(e=new ft,t=new Es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(i),hc.radius+=r,e.ray.intersectsSphere(hc)===!1)return;Ep.copy(i).invert(),fu.copy(e.ray).applyMatrix4(Ep);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=c*c,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let g=l.getX(p);uc.fromBufferAttribute(u,g),Tp(uc,g,o,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,b=f;p<b;p++)uc.fromBufferAttribute(u,p),Tp(uc,p,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let c=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Tp(s,e,t,n,i,r,a){let c=fu.distanceSqToPoint(s);if(c<t){let o=new F;fu.closestPointToPoint(s,o),o.applyMatrix4(n);let l=i.ray.origin.distanceTo(o);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(c),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ya=class extends tn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Vt,this.minFilter=Vt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this}};var Ja=class extends tn{constructor(e=[],t=cr,n,i,r,a,c,o,l,h){super(e,t,n,i,r,a,c,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var $i=class extends tn{constructor(e,t,n=bi,i,r,a,c=Vt,o=Vt,l,h=Ji,u=1){if(h!==Ji&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,c,o,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$a=class extends $i{constructor(e,t=bi,n=cr,i,r,a=Vt,c=Vt,o,l=Ji){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,c,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Za=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jr=class s extends ft{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let c=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(o),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function p(b,g,m,_,y,v,S,T,x,w,N){let C=v/x,k=S/w,O=v/2,H=S/2,A=T/2,G=x+1,I=w+1,P=0,V=0,L=new F;for(let W=0;W<I;W++){let q=W*k-H;for(let re=0;re<G;re++){let ie=re*C-O;L[b]=ie*_,L[g]=q*y,L[m]=A,l.push(L.x,L.y,L.z),L[b]=0,L[g]=0,L[m]=T>0?1:-1,h.push(L.x,L.y,L.z),u.push(re/x),u.push(1-W/w),P+=1}}for(let W=0;W<w;W++)for(let q=0;q<x;q++){let re=d+q+G*W,ie=d+q+G*(W+1),z=d+(q+1)+G*(W+1),Z=d+(q+1)+G*W;o.push(re,ie,Z),o.push(ie,z,Z),V+=6}c.addGroup(f,V,N),f+=V,d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qa=class s extends ft{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,c=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:o};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,b=[],g=n/2,m=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(f,2));function _(){let v=new F,S=new F,T=0,x=(t-e)/n;for(let w=0;w<=r;w++){let N=[],C=w/r,k=C*(t-e)+e;for(let O=0;O<=i;O++){let H=O/i,A=H*o+c,G=Math.sin(A),I=Math.cos(A);S.x=k*G,S.y=-C*n+g,S.z=k*I,u.push(S.x,S.y,S.z),v.set(G,x,I).normalize(),d.push(v.x,v.y,v.z),f.push(H,1-C),N.push(p++)}b.push(N)}for(let w=0;w<i;w++)for(let N=0;N<r;N++){let C=b[N][w],k=b[N+1][w],O=b[N+1][w+1],H=b[N][w+1];(e>0||N!==0)&&(h.push(C,k,H),T+=3),(t>0||N!==r-1)&&(h.push(k,O,H),T+=3)}l.addGroup(m,T,0),m+=T}function y(v){let S=p,T=new ke,x=new F,w=0,N=v===!0?e:t,C=v===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),p++;let k=p;for(let O=0;O<=i;O++){let A=O/i*o+c,G=Math.cos(A),I=Math.sin(A);x.x=N*I,x.y=g*C,x.z=N*G,u.push(x.x,x.y,x.z),d.push(0,C,0),T.x=G*.5+.5,T.y=I*.5*C+.5,f.push(T.x,T.y),p++}for(let O=0;O<i;O++){let H=S+O,A=k+O;v===!0?h.push(A,A+1,H):h.push(A+1,A,H),w+=3}l.addGroup(m,w,v===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Cn=class s extends ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,c=Math.floor(n),o=Math.floor(i),l=c+1,h=o+1,u=e/c,d=t/o,f=[],p=[],b=[],g=[];for(let m=0;m<h;m++){let _=m*d-a;for(let y=0;y<l;y++){let v=y*u-r;p.push(v,-_,0),b.push(0,0,1),g.push(y/c),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let _=0;_<c;_++){let y=_+l*m,v=_+l*(m+1),S=_+1+l*(m+1),T=_+1+l*m;f.push(y,v,T),f.push(v,S,T)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(b,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ts=class s extends ft{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+c,Math.PI),l=0,h=[],u=new F,d=new F,f=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){let _=[],y=m/n,v=a+y*c,S=e*Math.cos(v),T=Math.sqrt(e*e-S*S),x=0;m===0&&a===0?x=.5/t:m===n&&o===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let N=w/t,C=i+N*r;u.x=-T*Math.cos(C),u.y=S,u.z=T*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),g.push(N+x,1-y),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let y=h[m][_+1],v=h[m][_],S=h[m+1][_],T=h[m+1][_+1];(m!==0||a>0)&&f.push(y,v,T),(m!==n-1||o<Math.PI)&&f.push(v,S,T)}this.setIndex(f),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(b,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ur(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Ap(i))i.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ap(i[0])){let r=[];for(let a=0,c=i.length;a<c;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function In(s){let e={};for(let t=0;t<s.length;t++){let n=ur(s[t]);for(let i in n)e[i]=n[i]}return e}function Ap(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function rb(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ku(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Rl={clone:ur,merge:In},ab=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ob=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ut=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ab,this.fragmentShader=ob,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=rb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(i.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cc=class extends Ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zs=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},On=class extends Zs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ws('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},eo=class extends An{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new te(16777215),this.specular=new te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=oo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var un=class extends An{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=oo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yr=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pc=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Na(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function cb(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Rp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let c=t[r]*e;for(let o=0;o!==e;++o)i[a++]=s[c+o]}return i}function lb(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Ri=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let c=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ic=class extends Ri{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,c=i[r],o=i[a];if(c===void 0)switch(this.getSettings_().endingStart){case uu:r=e,c=2*t-n;break;case du:r=i.length-2,c=t+i[r]-i[r+1];break;default:r=e,c=n}if(o===void 0)switch(this.getSettings_().endingEnd){case uu:a=e,o=2*n-t;break;case du:a=1,o=n+i[1]-i[0];break;default:a=e-1,o=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),b=p*p,g=b*p,m=-d*g+2*d*b-d*p,_=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*b+.5*p,v=f*g-f*b;for(let S=0;S!==c;++S)r[S]=m*a[h+S]+_*a[l+S]+y*a[o+S]+v*a[u+S];return r}},Lc=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==c;++d)r[d]=a[l+d]*u+a[o+d]*h;return r}},Dc=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Fc=class extends Ri{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),b=1-p;for(let g=0;g!==c;++g)r[g]=a[l+g]*b+a[o+g]*p;return r}let d=c*2,f=e-1;for(let p=0;p!==c;++p){let b=a[l+p],g=a[o+p],m=f*d+p*2,_=u[m],y=u[m+1],v=e*d+p*2,S=h[v],T=h[v+1],x=ub(n,t,_,S,i);r[p]=bm(x,b,y,T,g)}return r}};function bm(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function hb(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function ub(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let c=bm(r,e,t,n,i)-s;if(Math.abs(c)<1e-10)break;let o=hb(r,e,t,n,i);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var Vn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Na(e.settings)&&(n.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break;case lu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return pc;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Na(this.settings)&&(Cp(this.settings.inTangents,e),Cp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Na(this.settings)&&(Pp(this.settings.inTangents,e),Pp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=n[c];if(typeof o=="number"&&isNaN(o)){Je("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){Je("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(i!==void 0&&_g(i))for(let c=0,o=i.length;c!==o;++c){let l=i[c];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===pc,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],h=e[c+1];if(l!==h&&(c!==1||l!==e[0]))if(i)o=!0;else{let u=c*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let b=t[u+p];if(b!==t[d+p]||b!==t[f+p]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let u=c*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,o=a*n,l=0;l!==n;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Na(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Cp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Pp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Xs;var Zi=class extends Vn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=qs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}};to.prototype.ValueTypeName="color";var Qi=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}};Qi.prototype.ValueTypeName="number";var Nc=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(n-t)/(i-t),l=e*c;for(let h=l+c;l!==h;l+=4)Kt.slerpFlat(r,0,a,l-c,a,l,o);return r}},es=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Nc(this.times,this.values,this.getValueSize(),e)}};es.prototype.ValueTypeName="quaternion";es.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Vn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=qs;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}};As.prototype.ValueTypeName="vector";var no=class{constructor(e="",t=-1,n=[],i=im){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,c=n.length;a!==c;++a)t.push(fb(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Vn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let c=0;c<r;c++){let o=[],l=[];o.push((c+r-1)%r,c,(c+1)%r),l.push(0,1,0);let h=cb(o);o=Rp(o,1,h),l=Rp(l,1,h),!i&&o[0]===0&&(o.push(r),l.push(l[0])),a.push(new Qi(".morphTargetInfluences["+t[c].name+"]",o,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let c=0,o=e.length;c<o;c++){let l=e[c],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let c in i)a.push(this.CreateFromMorphTargetSequence(c,i[c],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function db(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return As;case"color":return to;case"quaternion":return es;case"bool":case"boolean":return Zi;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function fb(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=db(s.type);if(s.times===void 0){let n=[],i=[];lb(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Na(s.settings)&&(t.settings={inTangents:vs(s.settings.inTangents,Float32Array),outTangents:vs(s.settings.outTangents,Float32Array)}),t}var wi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Ip(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Ip(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ip(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var kc=class{constructor(e,t,n){let i=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){c++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,c),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,c),a===c&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xm=new kc,Ci=class{constructor(e){this.manager=e!==void 0?e:xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},pu=class extends Error{constructor(e,t){super(e),this.response=t}},Jr=class extends Ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=wi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:n,onError:i});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,o=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ki[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,b=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:y,value:v})=>{if(y)m.close();else{b+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let T=0,x=h.length;T<x;T++){let w=h[T];w.onProgress&&w.onProgress(S)}m.enqueue(v),_()}},y=>{m.error(y)})}}});return new Response(g)}else throw new pu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,c));case"json":return l.json();default:if(c==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(c),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{wi.add(`file:${e}`,l);let h=Ki[e];delete Ki[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ki[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ki[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Nr=new WeakMap,Uc=class extends Ci{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Nr.get(a);u===void 0&&(u=[],Nr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let c=Gr("img");function o(){h(),t&&t(this);let u=Nr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Nr.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),wi.remove(`image:${e}`);let d=Nr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){c.removeEventListener("load",o,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",o,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),wi.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Qs=class extends Ci{constructor(e){super(e)}load(e,t,n,i){let r=new tn,a=new Uc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},er=class extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},io=class extends er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},au=new qe,Lp=new F,Dp=new F,$r=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lp),Dp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){au.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(au,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,c=i?i.w/r.y:1,o=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===Hr||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dc=new F,fc=new Kt,Si=new F,so=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dc,fc,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,fc,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(dc,fc,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dc,fc,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_s=new F,Fp=new ke,Np=new ke,en=class extends so{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,Fp,Np),t.subVectors(Np,Fp)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ka*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/o,t-=a.offsetY*n/l,i*=a.width/o,n*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mu=class extends $r{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ks*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},tr=class extends er{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},gu=class extends $r{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},ro=class extends er{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ns=class extends so{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,c=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=h*this.view.offsetY,o=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends $r{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var is=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ir=class extends ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ou=new WeakMap,ao=class extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=wi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{ou.has(a)===!0?(i&&i(ou.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return wi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ou.set(o,l),wi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});wi.add(`image-bitmap:${e}`,o),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var kr=-90,Ur=1,Zr=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(kr,Ur,e,t);i.layers=this.layers,this.add(i);let r=new en(kr,Ur,e,t);r.layers=this.layers,this.add(r);let a=new en(kr,Ur,e,t);a.layers=this.layers,this.add(a);let c=new en(kr,Ur,e,t);c.layers=this.layers,this.add(c);let o=new en(kr,Ur,e,t);o.layers=this.layers,this.add(o);let l=new en(kr,Ur,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Oc=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ju="\\[\\]\\.:\\/",pb=new RegExp("["+ju+"]","g"),Yu="[^"+ju+"]",mb="[^"+ju.replace("\\.","")+"]",gb=/((?:WC+[\/:])*)/.source.replace("WC",Yu),bb=/(WCOD+)?/.source.replace("WCOD",mb),xb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),_b=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),vb=new RegExp("^"+gb+bb+xb+_b+"$"),yb=["material","materials","bones","map"],xu=class{constructor(e,t,n){let i=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pb,"")}static parseTrackName(e){let t=vb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);yb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=n(c.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=xu;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MS=new Float32Array(1);var td=class td{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};td.prototype.isMatrix2=!0;var _u=td;function Ju(s,e,t,n){let i=Mb(n);switch(t){case Nu:return s*e;case Xc:return s*e/i.components*i.byteLength;case Kc:return s*e/i.components*i.byteLength;case Cs:return s*e*2/i.components*i.byteLength;case jc:return s*e*2/i.components*i.byteLength;case ku:return s*e*3/i.components*i.byteLength;case Pn:return s*e*4/i.components*i.byteLength;case Yc:return s*e*4/i.components*i.byteLength;case lo:case ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $c:case Qc:return Math.max(s,16)*Math.max(e,8)/4;case Jc:case Zc:return Math.max(s,8)*Math.max(e,8)/2;case el:case tl:case il:case sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nl:case po:case rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case vl:case yl:case Ml:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Sl:case wl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case mo:case El:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mb(s){switch(s){case Wn:case Iu:return{byteLength:1,components:1};case ra:case Lu:case Jn:return{byteLength:2,components:1};case Wc:case qc:return{byteLength:2,components:4};case bi:case Vc:case Bn:return{byteLength:4,components:1};case Du:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zm(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function wb(s){let e=new WeakMap;function t(c,o){let l=c.array,h=c.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(o,d),s.bufferData(o,l,h),c.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)c.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,o,l){let h=o.array,u=o.updateRanges;if(s.bindBuffer(l,c),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],b=u[f];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let b=u[f];s.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}o.clearUpdateRanges()}o.onUploadCallback()}function i(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=e.get(c);o&&(s.deleteBuffer(o.buffer),e.delete(c))}function a(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=e.get(c);if(l===void 0)e.set(c,t(c,o));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,c,o),l.version=c.version}}return{get:i,remove:r,update:a}}var Eb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tb=`#ifdef USE_ALPHAHASH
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
#endif`,Ab=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ib=`#ifdef USE_AOMAP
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
#endif`,Lb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Db=`#ifdef USE_BATCHING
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
#endif`,Fb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ub=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ob=`#ifdef USE_IRIDESCENCE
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
#endif`,Bb=`#ifdef USE_BUMPMAP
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
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jb=`#define PI 3.141592653589793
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
} // validated`,Yb=`vec3 transformedNormal = objectNormal;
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
#endif`,Jb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$b=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ux=`#ifdef USE_GRADIENTMAP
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
}`,dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,Mx=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Sx=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,Nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ox=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`#ifdef USE_MORPHTARGETS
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
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kx=`#ifdef USE_NORMALMAP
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
#endif`,jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,h_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,d_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,p_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,S_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`#include <common>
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
}`,I_=`#if DEPTH_PACKING == 3200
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
}`,L_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`uniform float scale;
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
}`,U_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,B_=`uniform vec3 diffuse;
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
}`,z_=`#define LAMBERT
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
}`,H_=`#define LAMBERT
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
}`,G_=`#define MATCAP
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
}`,V_=`#define MATCAP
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
}`,W_=`#define NORMAL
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
}`,q_=`#define NORMAL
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
}`,X_=`#define PHONG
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
}`,K_=`#define PHONG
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
}`,j_=`#define STANDARD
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
}`,Y_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,J_=`#define TOON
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
}`,$_=`#define TOON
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
}`,Z_=`uniform float size;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ev=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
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
}`,iv=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Eb,alphahash_pars_fragment:Tb,alphamap_fragment:Ab,alphamap_pars_fragment:Rb,alphatest_fragment:Cb,alphatest_pars_fragment:Pb,aomap_fragment:Ib,aomap_pars_fragment:Lb,batching_pars_vertex:Db,batching_vertex:Fb,begin_vertex:Nb,beginnormal_vertex:kb,bsdfs:Ub,iridescence_fragment:Ob,bumpmap_pars_fragment:Bb,clipping_planes_fragment:zb,clipping_planes_pars_fragment:Hb,clipping_planes_pars_vertex:Gb,clipping_planes_vertex:Vb,color_fragment:Wb,color_pars_fragment:qb,color_pars_vertex:Xb,color_vertex:Kb,common:jb,defaultnormal_vertex:Yb,displacementmap_pars_vertex:Jb,displacementmap_vertex:$b,emissivemap_fragment:Zb,emissivemap_pars_fragment:Qb,colorspace_fragment:ex,colorspace_pars_fragment:tx,envmap_fragment:nx,envmap_common_pars_fragment:ix,envmap_pars_fragment:sx,envmap_pars_vertex:rx,envmap_physical_pars_fragment:gx,envmap_vertex:ax,fog_vertex:ox,fog_pars_vertex:cx,fog_fragment:lx,fog_pars_fragment:hx,gradientmap_pars_fragment:ux,lightmap_pars_fragment:dx,lights_lambert_fragment:fx,lights_lambert_pars_fragment:px,lights_pars_begin:mx,lights_toon_fragment:bx,lights_toon_pars_fragment:xx,lights_phong_fragment:_x,lights_phong_pars_fragment:vx,lights_physical_fragment:yx,lights_physical_pars_fragment:Mx,lights_fragment_begin:Sx,lights_fragment_maps:wx,lights_fragment_end:Ex,lightprobes_pars_fragment:Tx,logdepthbuf_fragment:Ax,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Cx,logdepthbuf_vertex:Px,map_fragment:Ix,map_pars_fragment:Lx,map_particle_fragment:Dx,map_particle_pars_fragment:Fx,metalnessmap_fragment:Nx,metalnessmap_pars_fragment:kx,morphinstance_vertex:Ux,morphcolor_vertex:Ox,morphnormal_vertex:Bx,morphtarget_pars_vertex:zx,morphtarget_vertex:Hx,normal_fragment_begin:Gx,normal_fragment_maps:Vx,normal_pars_fragment:Wx,normal_pars_vertex:qx,normal_vertex:Xx,normalmap_pars_fragment:Kx,clearcoat_normal_fragment_begin:jx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:Jx,iridescence_pars_fragment:$x,opaque_fragment:Zx,packing:Qx,premultiplied_alpha_fragment:e_,project_vertex:t_,dithering_fragment:n_,dithering_pars_fragment:i_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:a_,shadowmap_pars_vertex:o_,shadowmap_vertex:c_,shadowmask_pars_fragment:l_,skinbase_vertex:h_,skinning_pars_vertex:u_,skinning_vertex:d_,skinnormal_vertex:f_,specularmap_fragment:p_,specularmap_pars_fragment:m_,tonemapping_fragment:g_,tonemapping_pars_fragment:b_,transmission_fragment:x_,transmission_pars_fragment:__,uv_pars_fragment:v_,uv_pars_vertex:y_,uv_vertex:M_,worldpos_vertex:S_,background_vert:w_,background_frag:E_,backgroundCube_vert:T_,backgroundCube_frag:A_,cube_vert:R_,cube_frag:C_,depth_vert:P_,depth_frag:I_,distance_vert:L_,distance_frag:D_,equirect_vert:F_,equirect_frag:N_,linedashed_vert:k_,linedashed_frag:U_,meshbasic_vert:O_,meshbasic_frag:B_,meshlambert_vert:z_,meshlambert_frag:H_,meshmatcap_vert:G_,meshmatcap_frag:V_,meshnormal_vert:W_,meshnormal_frag:q_,meshphong_vert:X_,meshphong_frag:K_,meshphysical_vert:j_,meshphysical_frag:Y_,meshtoon_vert:J_,meshtoon_frag:$_,points_vert:Z_,points_frag:Q_,shadow_vert:ev,shadow_frag:tv,sprite_vert:nv,sprite_frag:iv},Me={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Fi={basic:{uniforms:In([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:In([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:In([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:In([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:In([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new te(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:In([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:In([Me.points,Me.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:In([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:In([Me.common,Me.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:In([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:In([Me.sprite,Me.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:In([Me.common,Me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:In([Me.lights,Me.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Fi.physical={uniforms:In([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Cl={r:0,b:0,g:0},sv=new qe,Hm=new Ze;Hm.set(-1,0,0,0,1,0,0,0,1);function rv(s,e,t,n,i,r){let a=new te(0),c=i===!0?0:1,o,l,h=null,u=0,d=null;function f(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let v=_.backgroundBlurriness>0;y=e.get(y,v)}return y}function p(_){let y=!1,v=f(_);v===null?g(a,c):v&&v.isColor&&(g(v,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(_,y){let v=f(y);v&&v.isCubeTexture?(l===void 0&&(l=new ct(new jr(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:ur(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hm),l.material.toneMapped=st.getTransfer(v.colorSpace)!==Mt,(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new ct(new Cn(2,2),new Ut({name:"BackgroundMaterial",uniforms:ur(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.toneMapped=st.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(o.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null))}function g(_,y){_.getRGB(Cl,Ku(s)),t.buffers.color.setClear(Cl.r,Cl.g,Cl.b,y,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,g(a,c)},render:p,addToRenderList:b,dispose:m}}function av(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function c(k,O,H,A,G){let I=!1,P=u(k,A,H,O);r!==P&&(r=P,l(r.object)),I=f(k,A,H,G),I&&p(k,A,H,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,v(k,O,H,A),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function o(){return s.createVertexArray()}function l(k){return s.bindVertexArray(k)}function h(k){return s.deleteVertexArray(k)}function u(k,O,H,A){let G=A.wireframe===!0,I=n[O.id];I===void 0&&(I={},n[O.id]=I);let P=k.isInstancedMesh===!0?k.id:0,V=I[P];V===void 0&&(V={},I[P]=V);let L=V[H.id];L===void 0&&(L={},V[H.id]=L);let W=L[G];return W===void 0&&(W=d(o()),L[G]=W),W}function d(k){let O=[],H=[],A=[];for(let G=0;G<t;G++)O[G]=0,H[G]=0,A[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:A,object:k,attributes:{},index:null}}function f(k,O,H,A){let G=r.attributes,I=O.attributes,P=0,V=H.getAttributes();for(let L in V)if(V[L].location>=0){let q=G[L],re=I[L];if(re===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&(re=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&(re=k.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;P++}return r.attributesNum!==P||r.index!==A}function p(k,O,H,A){let G={},I=O.attributes,P=0,V=H.getAttributes();for(let L in V)if(V[L].location>=0){let q=I[L];q===void 0&&(L==="instanceMatrix"&&k.instanceMatrix&&(q=k.instanceMatrix),L==="instanceColor"&&k.instanceColor&&(q=k.instanceColor));let re={};re.attribute=q,q&&q.data&&(re.data=q.data),G[L]=re,P++}r.attributes=G,r.attributesNum=P,r.index=A}function b(){let k=r.newAttributes;for(let O=0,H=k.length;O<H;O++)k[O]=0}function g(k){m(k,0)}function m(k,O){let H=r.newAttributes,A=r.enabledAttributes,G=r.attributeDivisors;H[k]=1,A[k]===0&&(s.enableVertexAttribArray(k),A[k]=1),G[k]!==O&&(s.vertexAttribDivisor(k,O),G[k]=O)}function _(){let k=r.newAttributes,O=r.enabledAttributes;for(let H=0,A=O.length;H<A;H++)O[H]!==k[H]&&(s.disableVertexAttribArray(H),O[H]=0)}function y(k,O,H,A,G,I,P){P===!0?s.vertexAttribIPointer(k,O,H,G,I):s.vertexAttribPointer(k,O,H,A,G,I)}function v(k,O,H,A){b();let G=A.attributes,I=H.getAttributes(),P=O.defaultAttributeValues;for(let V in I){let L=I[V];if(L.location>=0){let W=G[V];if(W===void 0&&(V==="instanceMatrix"&&k.instanceMatrix&&(W=k.instanceMatrix),V==="instanceColor"&&k.instanceColor&&(W=k.instanceColor)),W!==void 0){let q=W.normalized,re=W.itemSize,ie=e.get(W);if(ie===void 0)continue;let z=ie.buffer,Z=ie.type,oe=ie.bytesPerElement,_e=Z===s.INT||Z===s.UNSIGNED_INT||W.gpuType===Vc;if(W.isInterleavedBufferAttribute){let ae=W.data,Re=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,We=W.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let me=0;me<L.locationSize;me++)m(L.location+me,ae.meshPerAttribute);k.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let me=0;me<L.locationSize;me++)g(L.location+me);s.bindBuffer(s.ARRAY_BUFFER,z);for(let me=0;me<L.locationSize;me++)y(L.location+me,re/L.locationSize,Z,q,Re*oe,(We+re/L.locationSize*me)*oe,_e)}else{if(W.isInstancedBufferAttribute){for(let ae=0;ae<L.locationSize;ae++)m(L.location+ae,W.meshPerAttribute);k.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ae=0;ae<L.locationSize;ae++)g(L.location+ae);s.bindBuffer(s.ARRAY_BUFFER,z);for(let ae=0;ae<L.locationSize;ae++)y(L.location+ae,re/L.locationSize,Z,q,re*oe,re/L.locationSize*ae*oe,_e)}}else if(P!==void 0){let q=P[V];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(L.location,q);break;case 3:s.vertexAttrib3fv(L.location,q);break;case 4:s.vertexAttrib4fv(L.location,q);break;default:s.vertexAttrib1fv(L.location,q)}}}}_()}function S(){N();for(let k in n){let O=n[k];for(let H in O){let A=O[H];for(let G in A){let I=A[G];for(let P in I)h(I[P].object),delete I[P];delete A[G]}}delete n[k]}}function T(k){if(n[k.id]===void 0)return;let O=n[k.id];for(let H in O){let A=O[H];for(let G in A){let I=A[G];for(let P in I)h(I[P].object),delete I[P];delete A[G]}}delete n[k.id]}function x(k){for(let O in n){let H=n[O];for(let A in H){let G=H[A];if(G[k.id]===void 0)continue;let I=G[k.id];for(let P in I)h(I[P].object),delete I[P];delete G[k.id]}}}function w(k){for(let O in n){let H=n[O],A=k.isInstancedMesh===!0?k.id:0,G=H[A];if(G!==void 0){for(let I in G){let P=G[I];for(let V in P)h(P[V].object),delete P[V];delete G[I]}delete H[A],Object.keys(H).length===0&&delete n[O]}}}function N(){C(),a=!0,r!==i&&(r=i,l(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:c,reset:N,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:g,disableUnusedAttributes:_}}function ov(s,e,t){let n;function i(o){n=o}function r(o,l){s.drawArrays(n,o,l),t.update(l,n,1)}function a(o,l,h){h!==0&&(s.drawArraysInstanced(n,o,l,h),t.update(l,n,h))}function c(o,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function cv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==Pn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(x){let w=x===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Wn&&x!==Bn&&!w&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=o(l);h!==l&&(Ne("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,maxSamples:S,samples:T}}function lv(s){let e=this,t=null,n=0,i=!1,r=!1,a=new gi,c=new Ze,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,y=_*4,v=m.clippingState||null;o.value=v,v=h(p,d,y,f);for(let S=0;S!==y;++S)v[S]=t[S];m.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=o.value,p!==!0||g===null){let m=f+b*4,_=d.matrixWorldInverse;c.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=f;y!==b;++y,v+=4)a.copy(u[y]).applyMatrix4(_,c),a.normal.toArray(g,v),g[v+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var _o=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ja(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jr(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:rr});r.uniforms.tEquirect.value=t;let a=new ct(i,r),c=t.minFilter;return t.minFilter===ci&&(t.minFilter=Wt),new Zr(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},_m=256,hv=3,uv=20,Gm=256,Vm=16,dv=3,fv=new F,pv=new te,Il=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new ct(new jr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:c=fv}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,p=o.autoClearStencil,b=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,b===null&&(e.background=o.getClearColor(pv));let g=new Zr(n,i,h);return g.position.copy(c),g.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_m,Wu(e))}_fromTexture(e,t){e.mapping===cr||e.mapping===ia?this._setSize(e.image.length===0?_m:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vm(e,!1,!1),n=Math.log2(e)-hv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cr||e.mapping===ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ym()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mv(),this._integrationMaterial=gv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Vm);for(let a=0;a<=n;a++){let c=s.lodToRoughness(a,n);if(a>n-dv)r.roughness.value=c,this._renderCube(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(Gm*Math.pow(c,4)))+.5:0;i.roughness.value=c,i.lodBias.value=o,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function vm(s,e,t){return new _o(s,{minFilter:ci,generateMipmaps:e,type:Jn,colorSpace:kn,depthBuffer:t})}function vo(s,e,t){return new Ut({name:s,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:bn,blending:rr,depthTest:!1,depthWrite:!1})}function mv(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gv(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bv(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ym(){return vo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mm(){return vo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===zc||f===Hc)if(e.has(d)){let p=e.get(d).texture;return c(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new _o(p.height);return b.fromEquirectangularTexture(s,d),e.set(d,b),d.addEventListener("dispose",l),c(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===zc||f===Hc,b=f===cr||f===ia;if(p||b){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Il(s)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||b&&_&&o(_)?(n===null&&(n=new Il(s)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function c(d,f){return f===zc?d.mapping=cr:f===Hc&&(d.mapping=ia),d}function o(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function _v(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ws("WebGLRenderer: "+n+" extension not supported."),i}}}function vv(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function c(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",c),delete i[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,b){return i[b.id]!==void 0||(b.addEventListener("dispose",c),i[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let g in b)e.update(b[g],s.ARRAY_BUFFER)}function u(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=b!==null?b.array.length:g.array.length/3-1,y=g.count>=65535?qa:Wa,v=new y(Math.ceil(_/3)*6,1),S=v.array;if(b!==null){let x=b.array;m=b.version;for(let w=0,N=0;w<_;w+=3){let C=x[w+0],k=x[w+1],O=x[w+2];S[N++]=C,S[N++]=k,S[N++]=k,S[N++]=O,S[N++]=O,S[N++]=C}}else{m=g.version;for(let x=0,w=0;x<_;x+=3){let N=x+0,C=x+1,k=x+2;S[w++]=N,S[w++]=C,S[w++]=C,S[w++]=k,S[w++]=k,S[w++]=N}}v.version=m;let T=r.get(p);T&&e.remove(T),r.set(p,v)}function d(p){let b=r.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let b=i[p].deref();b!==void 0&&o(b)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function yv(s,e,t){let n;function i(u){n=u}let r,a;function c(u){r=u.type,a=u.bytesPerElement}function o(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let g=0;g<f;g++)b+=d[g];t.update(b,n,1)}this.setMode=i,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function Mv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=c*(r/3);break;case s.LINES:t.lines+=c*(r/2);break;case s.LINE_STRIP:t.lines+=c*(r-1);break;case s.LINE_LOOP:t.lines+=c*r;break;case s.POINTS:t.points+=c*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Sv(s,e,t){let n=new WeakMap,i=new Et;function r(a,c,o){let l=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(c);if(d===void 0||d.count!==u){let N=function(){x.dispose(),n.delete(c),c.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],_=c.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),b===!0&&(y=3);let v=c.attributes.position.count*y,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*S*4*u),x=new za(T,v,S,u);x.type=Bn,x.needsUpdate=!0;let w=y*4;for(let C=0;C<u;C++){let k=g[C],O=m[C],H=_[C],A=v*S*4*C;for(let G=0;G<k.count;G++){let I=G*w;f===!0&&(i.fromBufferAttribute(k,G),T[A+I+0]=i.x,T[A+I+1]=i.y,T[A+I+2]=i.z,T[A+I+3]=0),p===!0&&(i.fromBufferAttribute(O,G),T[A+I+4]=i.x,T[A+I+5]=i.y,T[A+I+6]=i.z,T[A+I+7]=0),b===!0&&(i.fromBufferAttribute(H,G),T[A+I+8]=i.x,T[A+I+9]=i.y,T[A+I+10]=i.z,T[A+I+11]=H.itemSize===4?i.w:1)}}d={count:u,texture:x,size:new ke(v,S)},n.set(c,d),c.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let p=c.morphTargetsRelative?1:1-f;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",l)}o.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function wv(s,e,t,n,i){let r=new WeakMap;function a(l){let h=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function c(){r=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:c}}var Ev={[wu]:"LINEAR_TONE_MAPPING",[Eu]:"REINHARD_TONE_MAPPING",[Tu]:"CINEON_TONE_MAPPING",[Au]:"ACES_FILMIC_TONE_MAPPING",[Ru]:"AGX_TONE_MAPPING",[Cu]:"NEUTRAL_TONE_MAPPING",[co]:"CUSTOM_TONE_MAPPING"};function Tv(s,e,t,n,i,r){let a=new Tn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,h=new ft;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new Cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ct(h,u),f=new ns(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,_=null,y=[],v=!1;this.setSize=function(S,T){a.setSize(S,T),c!==null&&c.setSize(S,T),o!==null&&o.setSize(S,T);for(let x=0;x<y.length;x++){let w=y[x];w.setSize&&w.setSize(S,T)}},this.setEffects=function(S){y=S,v=y.length>0&&y[0].isRenderPass===!0;let T=a.width,x=a.height;y.length>0&&c===null&&(c=new Tn(T,x,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),o=new Tn(T,x,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&y.some(N=>N.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new $i(T,x),r===!0&&(l.format=ss,l.type=hr)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let N=0;N<y.length;N++){let C=y[N];C.setSize&&C.setSize(T,x),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(S,T){if(g||S.toneMapping===Ii&&y.length===0)return!1;if(_=T,T!==null){let x=T.width,w=T.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return v===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Ii,!0},this.hasRenderPass=function(){return v},this.end=function(S,T){S.toneMapping=m,g=!0;let x=a,w=c;for(let N=0;N<y.length;N++){let C=y[N];C.enabled!==!1&&(C.render(S,w,x,T),C.needsSwap!==!1&&(x=w,w=w===c?o:c))}if(p!==S.outputColorSpace||b!==S.toneMapping){p=S.outputColorSpace,b=S.toneMapping,u.defines={},st.getTransfer(p)===Mt&&(u.defines.SRGB_TRANSFER="");let N=Ev[b];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(_),S.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),h.dispose(),u.dispose()}}var Wm=new tn,qm=new $i(1,1),Xm=new $a(1),Km=new za,jm=new Ec,Ym=new Ja,Sm=[],wm=[],Em=new Float32Array(16),Tm=new Float32Array(9),Am=new Float32Array(4);function la(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Sm[i];if(r===void 0&&(r=new Float32Array(i),Sm[i]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,s[a].toArray(r,c)}return r}function nn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function sn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Dl(s,e){let t=wm[e];t===void 0&&(t=new Int32Array(e),wm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Av(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2fv(this.addr,e),sn(t,e)}}function Cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;s.uniform3fv(this.addr,e),sn(t,e)}}function Pv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4fv(this.addr,e),sn(t,e)}}function Iv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Am.set(n),s.uniformMatrix2fv(this.addr,!1,Am),sn(t,n)}}function Lv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Tm.set(n),s.uniformMatrix3fv(this.addr,!1,Tm),sn(t,n)}}function Dv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Em.set(n),s.uniformMatrix4fv(this.addr,!1,Em),sn(t,n)}}function Fv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Nv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2iv(this.addr,e),sn(t,e)}}function kv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3iv(this.addr,e),sn(t,e)}}function Uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4iv(this.addr,e),sn(t,e)}}function Ov(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Bv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2uiv(this.addr,e),sn(t,e)}}function zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3uiv(this.addr,e),sn(t,e)}}function Hv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4uiv(this.addr,e),sn(t,e)}}function Fl(s){return s.version===0&&(s.compareFunction=zu,s.needsUpdate=!0),s}function Gv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Fl(qm):r=Wm,t.setTexture2D(e||r,i)}function Vv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||jm,i)}function Wv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Fl(Xm):r=Ym,t.setTextureCube(e||r,i)}function qv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Km,i)}function Xv(s){switch(s){case 5126:return Av;case 35664:return Rv;case 35665:return Cv;case 35666:return Pv;case 35674:return Iv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Fv;case 35667:case 35671:return Nv;case 35668:case 35672:return kv;case 35669:case 35673:return Uv;case 5125:return Ov;case 36294:return Bv;case 36295:return zv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return qv}}function Kv(s,e){s.uniform1fv(this.addr,e)}function jv(s,e){let t=la(e,this.size,2);s.uniform2fv(this.addr,t)}function Yv(s,e){let t=la(e,this.size,3);s.uniform3fv(this.addr,t)}function Jv(s,e){let t=la(e,this.size,4);s.uniform4fv(this.addr,t)}function $v(s,e){let t=la(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Zv(s,e){let t=la(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Qv(s,e){let t=la(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ey(s,e){s.uniform1iv(this.addr,e)}function ty(s,e){s.uniform2iv(this.addr,e)}function ny(s,e){s.uniform3iv(this.addr,e)}function iy(s,e){s.uniform4iv(this.addr,e)}function sy(s,e){s.uniform1uiv(this.addr,e)}function ry(s,e){s.uniform2uiv(this.addr,e)}function ay(s,e){s.uniform3uiv(this.addr,e)}function oy(s,e){s.uniform4uiv(this.addr,e)}function cy(s,e,t){let n=this.cache,i=e.length,r=Dl(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Fl(qm):a=Wm;for(let c=0;c!==i;++c)t.setTexture2D(e[c]||a,r[c])}function ly(s,e,t){let n=this.cache,i=e.length,r=Dl(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||jm,r[a])}function hy(s,e,t){let n=this.cache,i=e.length,r=Dl(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Fl(Xm):a=Ym;for(let c=0;c!==i;++c)t.setTextureCube(e[c]||a,r[c])}function uy(s,e,t){let n=this.cache,i=e.length,r=Dl(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Km,r[a])}function dy(s){switch(s){case 5126:return Kv;case 35664:return jv;case 35665:return Yv;case 35666:return Jv;case 35674:return $v;case 35675:return Zv;case 35676:return Qv;case 5124:case 35670:return ey;case 35667:case 35671:return ty;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return ay;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}var sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xv(t.type)}},rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}},ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let c=i[r];c.setValue(e,t[c.id],n)}}},nd=/(\w+)(\])?(\[|\.)?/g;function Rm(s,e){s.seq.push(e),s.map[e.id]=e}function fy(s,e,t){let n=s.name,i=n.length;for(nd.lastIndex=0;;){let r=nd.exec(n),a=nd.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===i){Rm(t,l===void 0?new sd(c,s,e):new rd(c,s,e));break}else{let u=t.map[c];u===void 0&&(u=new ad(c),Rm(t,u)),t=u}}}var ca=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);fy(c,o,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Cm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var py=37297,my=0;function gy(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var Pm=new Ze;function by(s){st._getMatrix(Pm,st.workingColorSpace,s);let e=`mat3( ${Pm.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case Oa:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Im(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gy(s.getShaderSource(e),c)}else return r}function xy(s,e){let t=by(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _y={[wu]:"Linear",[Eu]:"Reinhard",[Tu]:"Cineon",[Au]:"ACESFilmic",[Ru]:"AgX",[Cu]:"Neutral",[co]:"Custom"};function vy(s,e){let t=_y[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pl=new F;function yy(){st.getLuminanceCoefficients(Pl);let s=Pl.x.toFixed(4),e=Pl.y.toFixed(4),t=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function My(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function Sy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wy(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,c=1;r.type===s.FLOAT_MAT2&&(c=2),r.type===s.FLOAT_MAT3&&(c=3),r.type===s.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:c}}return t}function xo(s){return s!==""}function Lm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function od(s){return s.replace(Ey,Ty)}function Ty(s,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return od(t)}var Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fm(s){return s.replace(Ay,Ry)}function Ry(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Cy={[sr]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function Py(s){return Cy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iy={[ia]:"ENVMAP_MODE_REFRACTION"};function Ly(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Iy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dy={[oo]:"ENVMAP_BLENDING_MULTIPLY",[em]:"ENVMAP_BLENDING_MIX",[tm]:"ENVMAP_BLENDING_ADD"};function Fy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Dy[s.combine]||"ENVMAP_BLENDING_NONE"}function Ny(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=Py(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ly(t),u=Fy(t),d=My(t),f=Sy(r),p=i.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xo).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xo).join(`
`),g.length>0&&(g+=`
`)):(b=[Nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),g=[Nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Ii?vy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,xy("linearToOutputTexel",t.outputColorSpace),yy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),a=od(a),a=Lm(a,t),a=Dm(a,t),c=od(c),c=Lm(c,t),c=Dm(c,t),a=Fm(a),c=Fm(c),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+b+a,y=m+g+c,v=Cm(i,i.VERTEX_SHADER,_),S=Cm(i,i.FRAGMENT_SHADER,y);i.attachShader(p,v),i.attachShader(p,S),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(C){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(p)||"",O=i.getShaderInfoLog(v)||"",H=i.getShaderInfoLog(S)||"",A=k.trim(),G=O.trim(),I=H.trim(),P=!0,V=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,v,S);else{let L=Im(i,v,"vertex"),W=Im(i,S,"fragment");Je("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+A+`
`+L+`
`+W)}else A!==""?Ne("WebGLProgram: Program Info Log:",A):(G===""||I==="")&&(V=!1);V&&(C.diagnostics={runnable:P,programLog:A,vertexShader:{log:G,prefix:b},fragmentShader:{log:I,prefix:g}})}i.deleteShader(v),i.deleteShader(S),x=new ca(i,p),w=wy(i,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(p,py)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=my++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var ky=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ld(e),t.set(e,n)),n}},ld=class{constructor(e){this.id=ky++,this.code=e,this.usedTimes=0}};function Uy(s){return s===Cs||s===po||s===mo}function Oy(s,e,t,n,i,r){let a=new Ha,c=new cd,o=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return o.add(x),x===0?"uv":`uv${x}`}function p(x,w,N,C,k,O){let H=C.fog,A=k.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=e.get(x.envMap||G,I),V=d[x.type],L=n.precision;x.precision!==null&&(L=n.getMaxPrecision(x.precision),L!==x.precision&&Ne("WebGLProgram.getParameters:",x.precision,"not supported, using",L,"instead."));let W=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,q=W!==void 0?W.length:0,re=0;A.morphAttributes.position!==void 0&&(re=1),A.morphAttributes.normal!==void 0&&(re=2),A.morphAttributes.color!==void 0&&(re=3);let ie,z,Z,oe;if(V){let Se=Fi[V];ie=Se.vertexShader,z=Se.fragmentShader}else{ie=x.vertexShader,z=x.fragmentShader;let Se=c.getVertexShaderStage(x),wt=c.getFragmentShaderStage(x);c.update(x,Se,wt),Z=Se.id,oe=wt.id}let _e=s.getRenderTarget(),ae=s.state.buffers.depth.getReversed(),Re=k.isInstancedMesh===!0,We=k.isBatchedMesh===!0,me=!!x.map,ye=!!x.matcap,Ue=!!P,Ae=Ue&&P.isPMREMTexture===!0,Ke=!!x.aoMap,lt=!!x.lightMap,tt=!!x.bumpMap&&x.wireframe===!1,Ye=!!x.normalMap,ht=!!x.displacementMap,bt=!!x.emissiveMap,kt=!!x.metalnessMap,fn=!!x.roughnessMap,pn=x.anisotropy>0,B=x.clearcoat>0,Qt=x.diffuseRoughness>0,et=x.dispersion>0,Ve=x.retroreflectivity>0,ce=x.iridescence>0,at=x.sheen>0,we=x.transmission>0,Oe=pn&&!!x.anisotropyMap,R=B&&!!x.clearcoatMap,M=B&&!!x.clearcoatNormalMap,X=B&&!!x.clearcoatRoughnessMap,le=Qt&&!!x.diffuseRoughnessMap,ne=ce&&!!x.iridescenceMap,de=ce&&!!x.iridescenceThicknessMap,fe=at&&!!x.sheenColorMap,$=at&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ge=!!x.specularColorMap,D=!!x.specularIntensityMap,ee=we&&!!x.transmissionMap,J=we&&!!x.thicknessMap,be=!!x.gradientMap,ue=!!x.alphaMap,pe=x.alphaTest>0,Be=!!x.alphaHash,it=!!x.extensions,he=Ii;x.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(he=s.toneMapping);let He=Ae?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,nt={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:ie,fragmentShader:z,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:oe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:L,batching:We,batchingColor:We&&k._colorsTexture!==null,instancing:Re,instancingColor:Re&&k.instanceColor!==null,instancingMorph:Re&&k.morphTexture!==null,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:me,matcap:ye,envMap:Ue,envMapMode:Ue&&P.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?He.length-1:null,envMapSize:Ae?He[0].width:null,aoMap:Ke,lightMap:lt,bumpMap:tt,normalMap:Ye,displacementMap:ht,emissiveMap:bt,normalMapObjectSpace:Ye&&x.normalMapType===rm,normalMapTangentSpace:Ye&&x.normalMapType===oa,packedNormalMap:Ye&&x.normalMapType===oa&&Uy(x.normalMap.format),metalnessMap:kt,roughnessMap:fn,anisotropy:pn,anisotropyMap:Oe,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:X,diffuseRoughness:Qt,diffuseRoughnessMap:le,dispersion:et,retroreflection:Ve,iridescence:ce,iridescenceMap:ne,iridescenceThicknessMap:de,sheen:at,sheenColorMap:fe,sheenRoughnessMap:$,specularMap:Q,specularColorMap:ge,specularIntensityMap:D,transmission:we,transmissionMap:ee,thicknessMap:J,gradientMap:be,opaque:x.transparent===!1&&x.blending===Rs&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:pe,alphaHash:Be,combine:x.combine,mapUv:me&&f(x.map.channel),aoMapUv:Ke&&f(x.aoMap.channel),lightMapUv:lt&&f(x.lightMap.channel),bumpMapUv:tt&&f(x.bumpMap.channel),normalMapUv:Ye&&f(x.normalMap.channel),displacementMapUv:ht&&f(x.displacementMap.channel),emissiveMapUv:bt&&f(x.emissiveMap.channel),metalnessMapUv:kt&&f(x.metalnessMap.channel),roughnessMapUv:fn&&f(x.roughnessMap.channel),anisotropyMapUv:Oe&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:ge&&f(x.specularColorMap.channel),specularIntensityMapUv:D&&f(x.specularIntensityMap.channel),transmissionMapUv:ee&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:ue&&f(x.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Ye||pn),vertexNormals:!!A.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!A.attributes.uv&&(me||ue),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||A.attributes.normal===void 0&&Ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:re,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:me&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:bt&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===jt,flipSided:x.side===bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:it&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&x.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return nt.vertexUv1s=o.has(1),nt.vertexUv2s=o.has(2),nt.vertexUv3s=o.has(3),o.clear(),nt}function b(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)w.push(N),w.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x),w.push(s.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=d[x.type],N;if(w){let C=Fi[w];N=Rl.clone(C.uniforms)}else N=x.uniforms;return N}function y(x,w){let N=h.get(w);return N!==void 0?++N.usedTimes:(N=new Ny(s,w,x,i),l.push(N),h.set(w,N)),N}function v(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){c.remove(x)}function T(){c.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:_,acquireProgram:y,releaseProgram:v,releaseShaderCache:S,programs:l,dispose:T}}function By(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let c=s.get(a);return c===void 0&&(c={},s.set(a,c)),c}function n(a){s.delete(a)}function i(a,c,o){s.get(a)[c]=o}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function zy(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function km(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Um(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function c(d,f,p,b,g,m){let _=s[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:m},s[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=b,_.renderOrder=d.renderOrder,_.z=g,_.group=m),e++,_}function o(d,f,p,b,g,m,_){_.reversedDepth===!0&&(g=-g);let y=c(d,f,p,b,g,m);p.transmission>0?n.push(y):p.transparent===!0?i.push(y):t.push(y)}function l(d,f,p,b,g,m){let _=c(d,f,p,b,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||zy),n.length>1&&n.sort(f||km),i.length>1&&i.sort(f||km)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:u,sort:h}}function Hy(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Um,s.set(n,[a])):i>=r.length?(a=new Um,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Gy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new te};break;case"SpotLight":t={position:new F,direction:new F,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new te,groundColor:new te};break;case"RectAreaLight":t={color:new te,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function Vy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Wy=0;function qy(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Xy(s){let e=new Gy,t=Vy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let i=new F,r=new qe,a=new qe;function c(l){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,p=0,b=0,g=0,m=0,_=0,y=0,v=0,S=0,T=0,x=0,w=0,N=0,C=0;l.sort(qy);for(let O=0,H=l.length;O<H;O++){let A=l[O],G=A.color,I=A.intensity,P=A.distance,V=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Cs?V=A.shadow.map.texture:V=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=G.r*I,u+=G.g*I,d+=G.b*I;else if(A.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(A.sh.coefficients[L],I);C++}else if(A.isSunLight){let L=e.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,q=t.get(A);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=V;let re=W.getViewportCount();for(let ie=0;ie<re;ie++)n.sunShadowMatrix[b+ie]=W.getMatrix(ie),n.sunShadowCascade[b+ie]=W._cascadeData[ie];b+=re,p++}n.sun[f]=L,f++}else if(A.isDirectionalLight){let L=e.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,q=t.get(A);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=A.shadow.matrix,S++}n.directional[g]=L,g++}else if(A.isSpotLight){let L=e.get(A);L.position.setFromMatrixPosition(A.matrixWorld),L.color.copy(G).multiplyScalar(I),L.distance=P,L.coneCos=Math.cos(A.angle),L.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),L.decay=A.decay,n.spot[_]=L;let W=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,W.updateMatrices(A),A.castShadow&&N++),n.spotLightMatrix[_]=W.matrix,A.castShadow){let q=t.get(A);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=V,x++}_++}else if(A.isRectAreaLight){let L=e.get(A);L.color.copy(G).multiplyScalar(I),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),n.rectArea[y]=L,y++}else if(A.isPointLight){let L=e.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),L.distance=A.distance,L.decay=A.decay,A.castShadow){let W=A.shadow,q=t.get(A);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=A.shadow.matrix,T++}n.point[m]=L,m++}else if(A.isHemisphereLight){let L=e.get(A);L.skyColor.copy(A.color).multiplyScalar(I),L.groundColor.copy(A.groundColor).multiplyScalar(I),n.hemi[v]=L,v++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let k=n.hash;(k.sunLength!==f||k.directionalLength!==g||k.pointLength!==m||k.spotLength!==_||k.rectAreaLength!==y||k.hemiLength!==v||k.numSunShadows!==p||k.numDirectionalShadows!==S||k.numPointShadows!==T||k.numSpotShadows!==x||k.numSpotMaps!==w||k.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=C,k.sunLength=f,k.directionalLength=g,k.pointLength=m,k.spotLength=_,k.rectAreaLength=y,k.hemiLength=v,k.numSunShadows=p,k.numDirectionalShadows=S,k.numPointShadows=T,k.numSpotShadows=x,k.numSpotMaps=w,k.numLightProbes=C,n.version=Wy++)}function o(l,h){let u=0,d=0,f=0,p=0,b=0,g=0,m=h.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let v=l[_];if(v.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),d++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=n.rectArea[b];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:c,setupView:o,state:n}}function Om(s){let e=new Xy(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function c(u){n.push(u)}function o(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function Ky(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),c;return a===void 0?(c=new Om(s),e.set(i,[c])):r>=a.length?(c=new Om(s),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yy=`uniform sampler2D shadow_pass;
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
}`,Jy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],$y=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Bm=new qe,bo=new F,id=new F;function Zy(s,e,t){let n=new Ms,i=new ke,r=new ke,a=new Et,c=new Yr,o=new Pc,l={},h=t.maxTextureSize,u={[Pi]:bn,[bn]:Pi,[jt]:jt},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:jy,fragmentShader:Yy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ft;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ct(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let m=this.type;this.render=function(T,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Op&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let N=s.getRenderTarget(),C=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),O=s.state;O.setBlending(rr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=m!==this.type;H&&x.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(G=>G.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,G=T.length;A<G;A++){let I=T[A],P=I.shadow;if(P===void 0){Ne("WebGLShadowMap:",I,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);let V=P.getFrameExtents();i.multiply(V),r.copy(P.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/V.x),i.x=r.x*V.x,P.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/V.y),i.y=r.y*V.y,P.mapSize.y=r.y));let L=s.state.buffers.depth.getReversed();if(P.camera._reversedDepth=L,P.map===null||H===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Qr){if(I.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Tn(i.x,i.y,{format:Cs,type:Jn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),P.map.texture.name=I.name+".shadowMap",P.map.depthTexture=new $i(i.x,i.y,Bn),P.map.depthTexture.name=I.name+".shadowMapDepth",P.map.depthTexture.format=Ji,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Vt,P.map.depthTexture.magFilter=Vt}else I.isPointLight?(P.map=new _o(i.x),P.map.depthTexture=new $a(i.x,bi)):(P.map=new Tn(i.x,i.y),P.map.depthTexture=new $i(i.x,i.y,bi)),P.map.depthTexture.name=I.name+".shadowMap",P.map.depthTexture.format=Ji,this.type===sr?(P.map.depthTexture.compareFunction=L?Bu:Ou,P.map.depthTexture.minFilter=Wt,P.map.depthTexture.magFilter=Wt):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Vt,P.map.depthTexture.magFilter=Vt);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==i.x||P.map.height!==i.y)&&P.map.setSize(i.x,i.y);let W=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();I.isPointLight!==!0&&P.updateMatrices(I,w);let q=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:w.layers;for(let re=0;re<W;re++){let ie=P.getCamera(re);if(I.isPointLight){let z=P.camera,Z=P.matrix,oe=I.distance||z.far;oe!==z.far&&(z.far=oe,z.updateProjectionMatrix()),bo.setFromMatrixPosition(I.matrixWorld),z.position.copy(bo),id.copy(z.position),id.add(Jy[re]),z.up.copy($y[re]),z.lookAt(id),z.updateMatrixWorld(),Z.makeTranslation(-bo.x,-bo.y,-bo.z),Bm.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Bm,z.coordinateSystem,z.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)s.setRenderTarget(P.map,re),s.clear();else{re===0&&(s.setRenderTarget(P.map),s.clear());let z=P.getViewport(re);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),O.viewport(a)}n=P.getFrustum(re),v(x,w,ie,I,q,this.type)}P.isPointLightShadow!==!0&&this.type===Qr&&_(P,w),P.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(N,C,k)};function _(T,x){let w=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Tn(i.x,i.y,{format:Cs,type:Jn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(x,null,w,d,b,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(x,null,w,f,b,null)}function y(T,x,w,N){let C=null,k=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)C=k;else if(C=w.isPointLight===!0?o:c,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=C.uuid,H=x.uuid,A=l[O];A===void 0&&(A={},l[O]=A);let G=A[H];G===void 0&&(G=C.clone(),A[H]=G,x.addEventListener("dispose",S)),C=G}if(C.visible=x.visible,C.wireframe=x.wireframe,N===Qr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=s.properties.get(C);O.light=w}return C}function v(T,x,w,N,C,k){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===Qr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let A=e.update(T),G=T.material;if(Array.isArray(G)){let I=A.groups;for(let P=0,V=I.length;P<V;P++){let L=I[P],W=G[L.materialIndex];if(W&&W.visible){let q=y(T,W,N,k);T.onBeforeShadow(s,T,x,w,A,q,L),s.renderBufferDirect(w,null,A,q,T,L),T.onAfterShadow(s,T,x,w,A,q,L)}}}else if(G.visible){let I=y(T,G,N,k);T.onBeforeShadow(s,T,x,w,A,I,null),s.renderBufferDirect(w,null,A,I,T,null),T.onAfterShadow(s,T,x,w,A,I,null)}}let H=T.children;for(let A=0,G=H.length;A<G;A++)v(H[A],x,w,N,C,k)}function S(T){T.target.removeEventListener("dispose",S);for(let w in l){let N=l[w],C=T.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function Qy(s,e){function t(){let D=!1,ee=new Et,J=null,be=new Et(0,0,0,0);return{setMask:function(ue){J!==ue&&!D&&(s.colorMask(ue,ue,ue,ue),J=ue)},setLocked:function(ue){D=ue},setClear:function(ue,pe,Be,it,he){he===!0&&(ue*=it,pe*=it,Be*=it),ee.set(ue,pe,Be,it),be.equals(ee)===!1&&(s.clearColor(ue,pe,Be,it),be.copy(ee))},reset:function(){D=!1,J=null,be.set(-1,0,0,0)}}}function n(){let D=!1,ee=!1,J=null,be=null,ue=null;return{setReversed:function(pe){if(ee!==pe){let Be=e.get("EXT_clip_control");pe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ee=pe;let it=ue;ue=null,this.setClear(it)}},getReversed:function(){return ee},setTest:function(pe){pe?ae(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(pe){J!==pe&&!D&&(s.depthMask(pe),J=pe)},setFunc:function(pe){if(ee&&(pe=mm[pe]),be!==pe){switch(pe){case gc:s.depthFunc(s.NEVER);break;case bc:s.depthFunc(s.ALWAYS);break;case xc:s.depthFunc(s.LESS);break;case Br:s.depthFunc(s.LEQUAL);break;case _c:s.depthFunc(s.EQUAL);break;case vc:s.depthFunc(s.GEQUAL);break;case yc:s.depthFunc(s.GREATER);break;case Mc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}be=pe}},setLocked:function(pe){D=pe},setClear:function(pe){ue!==pe&&(ue=pe,ee&&(pe=1-pe),s.clearDepth(pe))},reset:function(){D=!1,J=null,be=null,ue=null,ee=!1}}}function i(){let D=!1,ee=null,J=null,be=null,ue=null,pe=null,Be=null,it=null,he=null;return{setTest:function(He){D||(He?ae(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(He){ee!==He&&!D&&(s.stencilMask(He),ee=He)},setFunc:function(He,nt,Se){(J!==He||be!==nt||ue!==Se)&&(s.stencilFunc(He,nt,Se),J=He,be=nt,ue=Se)},setOp:function(He,nt,Se){(pe!==He||Be!==nt||it!==Se)&&(s.stencilOp(He,nt,Se),pe=He,Be=nt,it=Se)},setLocked:function(He){D=He},setClear:function(He){he!==He&&(s.clearStencil(He),he=He)},reset:function(){D=!1,ee=null,J=null,be=null,ue=null,pe=null,Be=null,it=null,he=null}}}let r=new t,a=new n,c=new i,o={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],b=null,g=!1,m=null,_=null,y=null,v=null,S=null,T=null,x=null,w=new te(0,0,0),N=0,C=!1,k=null,O=null,H=null,A=null,G=null,I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,V=0,L=s.getParameter(s.VERSION);L.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(L)[1]),P=V>=1):L.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),P=V>=2);let W=null,q={},re=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),z=new Et().fromArray(re),Z=new Et().fromArray(ie);function oe(D,ee,J,be){let ue=new Uint8Array(4),pe=s.createTexture();s.bindTexture(D,pe),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Be=0;Be<J;Be++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ee,0,s.RGBA,1,1,be,0,s.RGBA,s.UNSIGNED_BYTE,ue):s.texImage2D(ee+Be,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ue);return pe}let _e={};_e[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),_e[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_e[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),ae(s.DEPTH_TEST),a.setFunc(Br),tt(!1),Ye(vu),ae(s.CULL_FACE),Ke(rr);function ae(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Re(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function We(D,ee){return d[D]!==ee?(s.bindFramebuffer(D,ee),d[D]=ee,D===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ee),D===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ee),!0):!1}function me(D,ee){let J=p,be=!1;if(D){J=f.get(ee),J===void 0&&(J=[],f.set(ee,J));let ue=D.textures;if(J.length!==ue.length||J[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,Be=ue.length;pe<Be;pe++)J[pe]=s.COLOR_ATTACHMENT0+pe;J.length=ue.length,be=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,be=!0);be&&s.drawBuffers(J)}function ye(D){return b!==D?(s.useProgram(D),b=D,!0):!1}let Ue={[ar]:s.FUNC_ADD,[Bp]:s.FUNC_SUBTRACT,[zp]:s.FUNC_REVERSE_SUBTRACT};Ue[Hp]=s.MIN,Ue[Gp]=s.MAX;let Ae={[Vp]:s.ZERO,[ta]:s.ONE,[Wp]:s.SRC_COLOR,[Su]:s.SRC_ALPHA,[Yp]:s.SRC_ALPHA_SATURATE,[Kp]:s.DST_COLOR,[qp]:s.DST_ALPHA,[na]:s.ONE_MINUS_SRC_COLOR,[or]:s.ONE_MINUS_SRC_ALPHA,[jp]:s.ONE_MINUS_DST_COLOR,[Xp]:s.ONE_MINUS_DST_ALPHA,[Jp]:s.CONSTANT_COLOR,[$p]:s.ONE_MINUS_CONSTANT_COLOR,[Zp]:s.CONSTANT_ALPHA,[Qp]:s.ONE_MINUS_CONSTANT_ALPHA};function Ke(D,ee,J,be,ue,pe,Be,it,he,He){if(D===rr){g===!0&&(Re(s.BLEND),g=!1);return}if(g===!1&&(ae(s.BLEND),g=!0),D!==ea){if(D!==m||He!==C){if((_!==ar||S!==ar)&&(s.blendEquation(s.FUNC_ADD),_=ar,S=ar),He)switch(D){case Rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oi:s.blendFunc(s.ONE,s.ONE);break;case yu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Je("WebGLState: Invalid blending: ",D);break}else switch(D){case Rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case yu:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",D);break}y=null,v=null,T=null,x=null,w.set(0,0,0),N=0,m=D,C=He}return}ue=ue||ee,pe=pe||J,Be=Be||be,(ee!==_||ue!==S)&&(s.blendEquationSeparate(Ue[ee],Ue[ue]),_=ee,S=ue),(J!==y||be!==v||pe!==T||Be!==x)&&(s.blendFuncSeparate(Ae[J],Ae[be],Ae[pe],Ae[Be]),y=J,v=be,T=pe,x=Be),(it.equals(w)===!1||he!==N)&&(s.blendColor(it.r,it.g,it.b,he),w.copy(it),N=he),m=D,C=!1}function lt(D,ee){D.side===jt?Re(s.CULL_FACE):ae(s.CULL_FACE);let J=D.side===bn;ee&&(J=!J),tt(J),D.blending===Rs&&D.transparent===!1?Ke(rr):Ke(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let be=D.stencilWrite;c.setTest(be),be&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),bt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function tt(D){k!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),k=D)}function Ye(D){D!==kp?(ae(s.CULL_FACE),D!==O&&(D===vu?s.cullFace(s.BACK):D===Up?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),O=D}function ht(D){D!==H&&(P&&s.lineWidth(D),H=D)}function bt(D,ee,J){D?(ae(s.POLYGON_OFFSET_FILL),(A!==ee||G!==J)&&(A=ee,G=J,a.getReversed()&&(ee=-ee,J=-J),s.polygonOffset(ee,J))):Re(s.POLYGON_OFFSET_FILL)}function kt(D){D?ae(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function fn(D){D===void 0&&(D=s.TEXTURE0+I-1),W!==D&&(s.activeTexture(D),W=D)}function pn(D,ee,J){J===void 0&&(W===null?J=s.TEXTURE0+I-1:J=W);let be=q[J];be===void 0&&(be={type:void 0,texture:void 0},q[J]=be),(be.type!==D||be.texture!==ee)&&(W!==J&&(s.activeTexture(J),W=J),s.bindTexture(D,ee||_e[D]),be.type=D,be.texture=ee)}function B(){let D=q[W];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Qt(){try{s.compressedTexImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function et(){try{s.compressedTexImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function Ve(){try{s.texSubImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function ce(){try{s.texSubImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function we(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function Oe(){try{s.texStorage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function R(){try{s.texStorage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function M(){try{s.texImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function X(){try{s.texImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function le(D){return u[D]!==void 0?u[D]:s.getParameter(D)}function ne(D,ee){u[D]!==ee&&(s.pixelStorei(D,ee),u[D]=ee)}function de(D){z.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),z.copy(D))}function fe(D){Z.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function $(D,ee){let J=l.get(ee);J===void 0&&(J=new WeakMap,l.set(ee,J));let be=J.get(D);be===void 0&&(be=s.getUniformBlockIndex(ee,D.name),s.uniformBlockBinding(ee,be,be),J.set(D,be))}function Q(D,ee,J){let ue=l.get(ee).get(D);o[ue]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,ue,J),o[ue]=J)}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,q={},d={},o={},f=new WeakMap,p=[],b=null,g=!1,m=null,_=null,y=null,v=null,S=null,T=null,x=null,w=new te(0,0,0),N=0,C=!1,k=null,O=null,H=null,A=null,G=null,z.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:ae,disable:Re,bindFramebuffer:We,drawBuffers:me,useProgram:ye,setBlending:Ke,setMaterial:lt,setFlipSided:tt,setCullFace:Ye,setLineWidth:ht,setPolygonOffset:bt,setScissorTest:kt,activeTexture:fn,bindTexture:pn,unbindTexture:B,compressedTexImage2D:Qt,compressedTexImage3D:et,texImage2D:M,texImage3D:X,pixelStorei:ne,getParameter:le,updateUBOMapping:$,uniformBlockBinding:Q,texStorage2D:Oe,texStorage3D:R,texSubImage2D:Ve,texSubImage3D:ce,compressedTexSubImage2D:at,compressedTexSubImage3D:we,scissor:de,viewport:fe,reset:ge}}function eM(s,e,t,n,i,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return g?new OffscreenCanvas(R,M):Gr("canvas")}function _(R,M,X){let le=1,ne=Oe(R);if((ne.width>X||ne.height>X)&&(le=X/Math.max(ne.width,ne.height)),le<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let de=Math.floor(le*ne.width),fe=Math.floor(le*ne.height);d===void 0&&(d=m(de,fe));let $=M?m(de,fe):d;return $.width=de,$.height=fe,$.getContext("2d").drawImage(R,0,0,de,fe),Ne("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+de+"x"+fe+")."),$}else return"data"in R&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function y(R){return R.generateMipmaps}function v(R){s.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(R,M,X,le,ne,de=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;le&&(fe=e.get("EXT_texture_norm16"),fe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===s.RED&&(X===s.FLOAT&&($=s.R32F),X===s.HALF_FLOAT&&($=s.R16F),X===s.UNSIGNED_BYTE&&($=s.R8),X===s.UNSIGNED_SHORT&&fe&&($=fe.R16_EXT),X===s.SHORT&&fe&&($=fe.R16_SNORM_EXT)),M===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&($=s.R8UI),X===s.UNSIGNED_SHORT&&($=s.R16UI),X===s.UNSIGNED_INT&&($=s.R32UI),X===s.BYTE&&($=s.R8I),X===s.SHORT&&($=s.R16I),X===s.INT&&($=s.R32I)),M===s.RG&&(X===s.FLOAT&&($=s.RG32F),X===s.HALF_FLOAT&&($=s.RG16F),X===s.UNSIGNED_BYTE&&($=s.RG8),X===s.UNSIGNED_SHORT&&fe&&($=fe.RG16_EXT),X===s.SHORT&&fe&&($=fe.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&($=s.RG8UI),X===s.UNSIGNED_SHORT&&($=s.RG16UI),X===s.UNSIGNED_INT&&($=s.RG32UI),X===s.BYTE&&($=s.RG8I),X===s.SHORT&&($=s.RG16I),X===s.INT&&($=s.RG32I)),M===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&($=s.RGB8UI),X===s.UNSIGNED_SHORT&&($=s.RGB16UI),X===s.UNSIGNED_INT&&($=s.RGB32UI),X===s.BYTE&&($=s.RGB8I),X===s.SHORT&&($=s.RGB16I),X===s.INT&&($=s.RGB32I)),M===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&($=s.RGBA8UI),X===s.UNSIGNED_SHORT&&($=s.RGBA16UI),X===s.UNSIGNED_INT&&($=s.RGBA32UI),X===s.BYTE&&($=s.RGBA8I),X===s.SHORT&&($=s.RGBA16I),X===s.INT&&($=s.RGBA32I)),M===s.RGB&&(X===s.UNSIGNED_SHORT&&fe&&($=fe.RGB16_EXT),X===s.SHORT&&fe&&($=fe.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),M===s.RGBA){let Q=de?Oa:st.getTransfer(ne);X===s.FLOAT&&($=s.RGBA32F),X===s.HALF_FLOAT&&($=s.RGBA16F),X===s.UNSIGNED_BYTE&&($=Q===Mt?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&fe&&($=fe.RGBA16_EXT),X===s.SHORT&&fe&&($=fe.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(R,M){let X;return R?M===null||M===bi||M===hr?X=s.DEPTH24_STENCIL8:M===Bn?X=s.DEPTH32F_STENCIL8:M===ra&&(X=s.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===bi||M===hr?X=s.DEPTH_COMPONENT24:M===Bn?X=s.DEPTH_COMPONENT32F:M===ra&&(X=s.DEPTH_COMPONENT16),X}function w(R,M){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==Vt&&R.minFilter!==Wt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function N(R){let M=new WeakRef(R);n.get(R).__ref=M,p.add(M),b.register(R,M,M)}function C(R){let M=n.get(R).__ref;M!==void 0&&(p.delete(M),b.unregister(M))}function k(R){H(R.target)}function O(R){A(R.target)}function H(R){R.removeEventListener("dispose",k),C(R),I(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function A(R){R.removeEventListener("dispose",O),C(R),V(R)}function G(){for(let R of p){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?A(M):H(M))}p.clear(),u.clear()}function I(R){let M=n.get(R);if(M.__webglInit===void 0)return;let X=R.source,le=f.get(X);if(le){let ne=le[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&P(R),Object.keys(le).length===0&&f.delete(X)}n.remove(R)}function P(R){let M=n.get(R);s.deleteTexture(M.__webglTexture);let X=R.source,le=f.get(X);delete le[M.__cacheKey],a.memory.textures--}function V(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&H(X),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let de=0;de<M.__webglFramebuffer[ne].length;de++)s.deleteFramebuffer(M.__webglFramebuffer[ne][de]);else s.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)s.deleteFramebuffer(M.__webglFramebuffer[ne]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let le=R.textures;for(let ne=0,de=le.length;ne<de;ne++){let fe=n.get(le[ne]);fe.__webglTexture&&(s.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(le[ne])}n.remove(R)}let L=0;function W(){L=0}function q(){return L}function re(R){L=R}function ie(){let R=L;return R>=i.maxTextures&&Ne("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function z(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Z(R,M){let X=n.get(R);if(R.isVideoTexture&&at(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let le=R.image;if(le===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(X,R,M);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+M)}function oe(R,M){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){lt(X,R,M);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+M)}function _e(R,M){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){lt(X,R,M);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+M)}function ae(R,M){let X=n.get(R);if(R.version>0&&X.__version!==R.version){tt(X,R,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+M)}let Re={[Yn]:s.REPEAT,[ri]:s.CLAMP_TO_EDGE,[zr]:s.MIRRORED_REPEAT},We={[Vt]:s.NEAREST,[Gc]:s.NEAREST_MIPMAP_NEAREST,[lr]:s.NEAREST_MIPMAP_LINEAR,[Wt]:s.LINEAR,[sa]:s.LINEAR_MIPMAP_NEAREST,[ci]:s.LINEAR_MIPMAP_LINEAR},me={[om]:s.NEVER,[zu]:s.ALWAYS,[cm]:s.LESS,[Ou]:s.LEQUAL,[lm]:s.EQUAL,[Bu]:s.GEQUAL,[hm]:s.GREATER,[um]:s.NOTEQUAL};function ye(R,M){if(M.type===Bn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Wt||M.magFilter===sa||M.magFilter===lr||M.magFilter===ci||M.minFilter===Wt||M.minFilter===sa||M.minFilter===lr||M.minFilter===ci)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Re[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Re[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Re[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,We[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,We[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Vt||M.minFilter!==lr&&M.minFilter!==ci||M.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ue(R,M){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",k),N(M));let le=M.source,ne=f.get(le);ne===void 0&&(ne={},f.set(le,ne));let de=z(M);if(de!==R.__cacheKey){ne[de]===void 0&&(ne[de]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[de].usedTimes++;let fe=ne[R.__cacheKey];fe!==void 0&&(ne[R.__cacheKey].usedTimes--,fe.usedTimes===0&&P(M)),R.__cacheKey=de,R.__webglTexture=ne[de].texture}return X}function Ae(R,M,X){return Math.floor(Math.floor(R/X)/M)}function Ke(R,M,X,le){let de=R.updateRanges;if(de.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,X,le,M.data);else{de.sort((D,ee)=>D.start-ee.start);let fe=0;for(let D=1;D<de.length;D++){let ee=de[fe],J=de[D],be=ee.start+ee.count,ue=Ae(J.start,M.width,4),pe=Ae(ee.start,M.width,4);J.start<=be+1&&ue===pe&&Ae(J.start+J.count-1,M.width,4)===ue?ee.count=Math.max(ee.count,J.start+J.count-ee.start):(++fe,de[fe]=J)}de.length=fe+1;let $=t.getParameter(s.UNPACK_ROW_LENGTH),Q=t.getParameter(s.UNPACK_SKIP_PIXELS),ge=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let D=0,ee=de.length;D<ee;D++){let J=de[D],be=Math.floor(J.start/4),ue=Math.ceil(J.count/4),pe=be%M.width,Be=Math.floor(be/M.width),it=ue,he=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(s.TEXTURE_2D,0,pe,Be,it,he,X,le,M.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,$),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(s.UNPACK_SKIP_ROWS,ge)}}function lt(R,M,X){let le=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=s.TEXTURE_3D);let ne=Ue(R,M),de=M.source;t.bindTexture(le,R.__webglTexture,s.TEXTURE0+X);let fe=n.get(de);if(de.version!==fe.__version||ne===!0){if(t.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let he=st.getPrimaries(st.workingColorSpace),He=M.colorSpace===rs?null:st.getPrimaries(M.colorSpace),nt=M.colorSpace===rs||he===He?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=_(M.image,!1,i.maxTextureSize);Q=we(M,Q);let ge=r.convert(M.format,M.colorSpace),D=r.convert(M.type),ee=T(M.internalFormat,ge,D,M.normalized,M.colorSpace,M.isVideoTexture);ye(le,M);let J,be=M.mipmaps,ue=M.isVideoTexture!==!0,pe=fe.__version===void 0||ne===!0,Be=de.dataReady,it=w(M,Q);if(M.isDepthTexture)ee=x(M.format===ss,M.type),pe&&(ue?t.texStorage2D(s.TEXTURE_2D,1,ee,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,ee,Q.width,Q.height,0,ge,D,null));else if(M.isDataTexture)if(be.length>0){ue&&pe&&t.texStorage2D(s.TEXTURE_2D,it,ee,be[0].width,be[0].height);for(let he=0,He=be.length;he<He;he++)J=be[he],ue?Be&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,J.width,J.height,ge,D,J.data):t.texImage2D(s.TEXTURE_2D,he,ee,J.width,J.height,0,ge,D,J.data);M.generateMipmaps=!1}else ue?(pe&&t.texStorage2D(s.TEXTURE_2D,it,ee,Q.width,Q.height),Be&&Ke(M,Q,ge,D)):t.texImage2D(s.TEXTURE_2D,0,ee,Q.width,Q.height,0,ge,D,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ue&&pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,it,ee,be[0].width,be[0].height,Q.depth);for(let he=0,He=be.length;he<He;he++)if(J=be[he],M.format!==Pn)if(ge!==null)if(ue){if(Be)if(M.layerUpdates.size>0){let nt=Ju(J.width,J.height,M.format,M.type);for(let Se of M.layerUpdates){let wt=J.data.subarray(Se*nt/J.data.BYTES_PER_ELEMENT,(Se+1)*nt/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,Se,J.width,J.height,1,ge,wt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,Q.depth,ge,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,ee,J.width,J.height,Q.depth,0,J.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Be&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,Q.depth,ge,D,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,ee,J.width,J.height,Q.depth,0,ge,D,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ue&&pe&&t.texStorage2D(s.TEXTURE_2D,it,ee,be[0].width,be[0].height);for(let he=0,He=be.length;he<He;he++)J=be[he],M.format!==Pn?ge!==null?ue?Be&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,J.width,J.height,ge,J.data):t.compressedTexImage2D(s.TEXTURE_2D,he,ee,J.width,J.height,0,J.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Be&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,J.width,J.height,ge,D,J.data):t.texImage2D(s.TEXTURE_2D,he,ee,J.width,J.height,0,ge,D,J.data)}else if(M.isDataArrayTexture)if(ue){if(pe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,it,ee,Q.width,Q.height,Q.depth),Be)if(M.layerUpdates.size>0){let he=Ju(Q.width,Q.height,M.format,M.type);for(let He of M.layerUpdates){let nt=Q.data.subarray(He*he/Q.data.BYTES_PER_ELEMENT,(He+1)*he/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,He,Q.width,Q.height,1,ge,D,nt)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,D,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ee,Q.width,Q.height,Q.depth,0,ge,D,Q.data);else if(M.isData3DTexture)ue?(pe&&t.texStorage3D(s.TEXTURE_3D,it,ee,Q.width,Q.height,Q.depth),Be&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,D,Q.data)):t.texImage3D(s.TEXTURE_3D,0,ee,Q.width,Q.height,Q.depth,0,ge,D,Q.data);else if(M.isFramebufferTexture){if(pe)if(ue)t.texStorage2D(s.TEXTURE_2D,it,ee,Q.width,Q.height);else{let he=Q.width,He=Q.height;for(let nt=0;nt<it;nt++)t.texImage2D(s.TEXTURE_2D,nt,ee,he,He,0,ge,D,null),he>>=1,He>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let he=s.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),Q.parentNode!==he){he.appendChild(Q),u.add(M),he.onpaint=He=>{let nt=He.changedElements;for(let Se of u)nt.includes(Se.image)&&(Se.needsUpdate=!0)},he.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let nt=s.RGBA,Se=s.RGBA,wt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,nt,Se,wt,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(be.length>0){if(ue&&pe){let he=Oe(be[0]);t.texStorage2D(s.TEXTURE_2D,it,ee,he.width,he.height)}for(let he=0,He=be.length;he<He;he++)J=be[he],ue?Be&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,ge,D,J):t.texImage2D(s.TEXTURE_2D,he,ee,ge,D,J);M.generateMipmaps=!1}else if(ue){if(pe){let he=Oe(Q);t.texStorage2D(s.TEXTURE_2D,it,ee,he.width,he.height)}Be&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,D,Q)}else t.texImage2D(s.TEXTURE_2D,0,ee,ge,D,Q);y(M)&&M.mipmapsAutoUpdate===!0&&v(le),fe.__version=de.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function tt(R,M,X){if(M.image.length!==6)return;let le=Ue(R,M),ne=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+X);let de=n.get(ne);if(ne.version!==de.__version||le===!0){t.activeTexture(s.TEXTURE0+X);let fe=st.getPrimaries(st.workingColorSpace),$=M.colorSpace===rs?null:st.getPrimaries(M.colorSpace),Q=M.colorSpace===rs||fe===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=M.isCompressedTexture||M.image[0].isCompressedTexture,D=M.image[0]&&M.image[0].isDataTexture,ee=[];for(let Se=0;Se<6;Se++)!ge&&!D?ee[Se]=_(M.image[Se],!0,i.maxCubemapSize):ee[Se]=D?M.image[Se].image:M.image[Se],ee[Se]=we(M,ee[Se]);let J=ee[0],be=r.convert(M.format,M.colorSpace),ue=r.convert(M.type),pe=T(M.internalFormat,be,ue,M.normalized,M.colorSpace),Be=M.isVideoTexture!==!0,it=de.__version===void 0||le===!0,he=ne.dataReady,He=w(M,J);ye(s.TEXTURE_CUBE_MAP,M);let nt;if(M.isDepthTexture){if(pe=x(M.format===ss,M.type),it)if(Be)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,pe,J.width,J.height);else for(let Se=0;Se<6;Se++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,J.width,J.height,0,be,ue,null)}else if(ge){Be&&it&&t.texStorage2D(s.TEXTURE_CUBE_MAP,He,pe,J.width,J.height);for(let Se=0;Se<6;Se++){nt=ee[Se].mipmaps;for(let wt=0;wt<nt.length;wt++){let on=nt[wt];M.format!==Pn?be!==null?Be?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,wt,0,0,on.width,on.height,be,on.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,wt,pe,on.width,on.height,0,on.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,wt,0,0,on.width,on.height,be,ue,on.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,wt,pe,on.width,on.height,0,be,ue,on.data)}}}else{if(nt=M.mipmaps,Be&&it){nt.length>0&&He++;let Se=Oe(ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,He,pe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(D){Be?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ee[Se].width,ee[Se].height,be,ue,ee[Se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,ee[Se].width,ee[Se].height,0,be,ue,ee[Se].data);for(let wt=0;wt<nt.length;wt++){let fs=nt[wt].image[Se].image;Be?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,wt+1,0,0,fs.width,fs.height,be,ue,fs.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,wt+1,pe,fs.width,fs.height,0,be,ue,fs.data)}}else{Be?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,be,ue,ee[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,be,ue,ee[Se]);for(let wt=0;wt<nt.length;wt++){let on=nt[wt];Be?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,wt+1,0,0,be,ue,on.image[Se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,wt+1,pe,be,ue,on.image[Se])}}}y(M)&&M.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),de.__version=ne.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Ye(R,M,X,le,ne,de){let fe=r.convert(X.format,X.colorSpace),$=r.convert(X.type),Q=T(X.internalFormat,fe,$,X.normalized,X.colorSpace),ge=n.get(M),D=n.get(X);if(D.__renderTarget=M,!ge.__hasExternalTextures){let ee=Math.max(1,M.width>>de),J=Math.max(1,M.height>>de);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,de,Q,ee,J,M.depth,0,fe,$,null):t.texImage2D(ne,de,Q,ee,J,0,fe,$,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ce(M)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,ne,D.__webglTexture,0,Ve(M)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,ne,D.__webglTexture,de),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(R,M,X){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){let le=M.depthTexture,ne=le&&le.isDepthTexture?le.type:null,de=x(M.stencilBuffer,ne),fe=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ce(M)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve(M),de,M.width,M.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve(M),de,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,de,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,R)}else{let le=M.textures;for(let ne=0;ne<le.length;ne++){let de=le[ne],fe=r.convert(de.format,de.colorSpace),$=r.convert(de.type),Q=T(de.internalFormat,fe,$,de.normalized,de.colorSpace);ce(M)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve(M),Q,M.width,M.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve(M),Q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Q,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(R,M,X){let le=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(M.depthTexture);ne.__renderTarget=M;let de=le?M.depthTexture.image[0]:M.depthTexture.image;(!ne.__webglTexture||de.width!==M.width||de.height!==M.height)&&(de.width=M.width,de.height=M.height,M.depthTexture.needsUpdate=!0),le?ae(M.depthTexture,0):Z(M.depthTexture,0);let fe=ne.__webglTexture,$=Ve(M),Q=le?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,ge=M.depthTexture.format===ss?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ji)ce(M)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,Q,fe,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ge,Q,fe,0);else if(M.depthTexture.format===ss)ce(M)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,Q,fe,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ge,Q,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(R){let M=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let le=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){let ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",ne)};le.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=le}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(X)for(let le=0;le<6;le++)bt(M.__webglFramebuffer[le],R,le);else R.texture.mipmaps.length>0?bt(M.__webglFramebuffer[0],R,0):bt(M.__webglFramebuffer,R,0);else if(X){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=s.createRenderbuffer(),ht(M.__webglDepthbuffer[le],R,!1);else{let ne=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,de)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),ht(M.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,de)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function fn(R,M,X){let le=n.get(R);M!==void 0&&Ye(le.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&kt(R)}function pn(R){let M=R.texture,X=n.get(R),le=n.get(M);R.addEventListener("dispose",O),N(R);let ne=R.textures,de=R.isWebGLCubeRenderTarget===!0,fe=ne.length>1;if(fe||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=M.version,a.memory.textures++),de){X.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){X.__webglFramebuffer[$]=[];for(let Q=0;Q<M.mipmaps.length;Q++)X.__webglFramebuffer[$][Q]=s.createFramebuffer()}else X.__webglFramebuffer[$]=s.createFramebuffer()}else{if(M.mipmaps.length>0){X.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)X.__webglFramebuffer[$]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(fe)for(let $=0,Q=ne.length;$<Q;$++){let ge=n.get(ne[$]);ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ce(R)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let $=0;$<ne.length;$++){let Q=ne[$];X.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[$]);let ge=r.convert(Q.format,Q.colorSpace),D=r.convert(Q.type),ee=T(Q.internalFormat,ge,D,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),J=Ve(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,ee,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,X.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(de){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),ye(s.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Ye(X.__webglFramebuffer[$][Q],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else Ye(X.__webglFramebuffer[$],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(M)?v(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let $=0,Q=ne.length;$<Q;$++){let ge=ne[$],D=n.get(ge),ee=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ee=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,D.__webglTexture),ye(ee,ge),Ye(X.__webglFramebuffer,R,ge,s.COLOR_ATTACHMENT0+$,ee,0),y(ge)&&v(ee)}t.unbindTexture()}else{let $=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,le.__webglTexture),ye($,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)Ye(X.__webglFramebuffer[Q],R,M,s.COLOR_ATTACHMENT0,$,Q);else Ye(X.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,$,0);y(M)?v($):M.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&kt(R)}function B(R){let M=R.textures;for(let X=0,le=M.length;X<le;X++){let ne=M[X];if(y(ne)&&ne.mipmapsAutoUpdate===!0){let de=S(R),fe=n.get(ne).__webglTexture;t.bindTexture(de,fe),v(de),t.unbindTexture()}}}let Qt=[];function et(R){if(R.samples>0){if(ce(R)===!1){let M=R.textures,X=R.width,le=R.height,ne=s.COLOR_BUFFER_BIT,de=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=n.get(R),$=M.length>1;if($)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,fe.__webglColorRenderbuffer[ge]);let D=n.get(M[ge]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,X,le,0,0,X,le,ne,s.NEAREST),o===!0&&(Qt.length=0,Qt.push(s.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Qt.push(de),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.RENDERBUFFER,fe.__webglColorRenderbuffer[ge]);let D=n.get(M[ge]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ge,s.TEXTURE_2D,D,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){let M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Ve(R){return Math.min(i.maxSamples,R.samples)}function ce(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function at(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function we(R,M){let X=R.colorSpace,le=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==kn&&X!==rs&&(st.getTransfer(X)===Mt?(le!==Pn||ne!==Wn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",X)),M}function Oe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=ie,this.resetTextureUnits=W,this.getTextureUnits=q,this.setTextureUnits=re,this.setTexture2D=Z,this.setTexture2DArray=oe,this.setTexture3D=_e,this.setTextureCube=ae,this.rebindTextures=fn,this.setupRenderTarget=pn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=ce,this.dispose=G}function tM(s,e){function t(n,i=rs){let r,a=st.getTransfer(i);if(n===Wn)return s.UNSIGNED_BYTE;if(n===Wc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Du)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Iu)return s.BYTE;if(n===Lu)return s.SHORT;if(n===ra)return s.UNSIGNED_SHORT;if(n===Vc)return s.INT;if(n===bi)return s.UNSIGNED_INT;if(n===Bn)return s.FLOAT;if(n===Jn)return s.HALF_FLOAT;if(n===Nu)return s.ALPHA;if(n===ku)return s.RGB;if(n===Pn)return s.RGBA;if(n===Ji)return s.DEPTH_COMPONENT;if(n===ss)return s.DEPTH_STENCIL;if(n===Xc)return s.RED;if(n===Kc)return s.RED_INTEGER;if(n===Cs)return s.RG;if(n===jc)return s.RG_INTEGER;if(n===Yc)return s.RGBA_INTEGER;if(n===lo||n===ho||n===uo||n===fo)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jc||n===$c||n===Zc||n===Qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===po||n===rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===tl)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===bl||n===xl||n===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===yl||n===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===wl||n===mo||n===El)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var nM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iM=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ut({vertexShader:nM,fragmentShader:iM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends Ei{constructor(e,t){super();let n=this,i=null,r=1,a=null,c="local-floor",o=1,l=null,h=null,u=null,d=null,f=null,p=null,b=typeof XRWebGLBinding<"u",g=new hd,m={},_=t.getContextAttributes(),y=null,v=null,S=[],T=[],x=new ke,w=null,N=null,C=new en;C.viewport=new Et;let k=new en;k.viewport=new Et;let O=[C,k],H=new Oc,A=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Z=S[z];return Z===void 0&&(Z=new Wr,S[z]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(z){let Z=S[z];return Z===void 0&&(Z=new Wr,S[z]=Z),Z.getGripSpace()},this.getHand=function(z){let Z=S[z];return Z===void 0&&(Z=new Wr,S[z]=Z),Z.getHandSpace()};function I(z){let Z=T.indexOf(z.inputSource);if(Z===-1)return;let oe=S[Z];oe!==void 0&&(oe.update(z.inputSource,z.frame,l||a),oe.dispatchEvent({type:z.type,data:z.inputSource}))}function P(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",V);for(let z=0;z<S.length;z++){let Z=T[z];Z!==null&&(T[z]=null,S[z].disconnect(Z))}A=null,G=null,g.reset();for(let z in m)delete m[z];if(e.setRenderTarget(y),f=null,d=null,u=null,i=null,v=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),N!==null){let z=N.camera;z.fov=N.fov,z.zoom=N.zoom,z.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){c=z,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",P),i.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,_e=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=_.stencil?ss:Ji,_e=_.stencil?hr:bi);let Re={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Re),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Tn(d.textureWidth,d.textureHeight,{format:Pn,type:Wn,depthTexture:new $i(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Tn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(c),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(z){for(let Z=0;Z<z.removed.length;Z++){let oe=z.removed[Z],_e=T.indexOf(oe);_e>=0&&(T[_e]=null,S[_e].disconnect(oe))}for(let Z=0;Z<z.added.length;Z++){let oe=z.added[Z],_e=T.indexOf(oe);if(_e===-1){for(let Re=0;Re<S.length;Re++)if(Re>=T.length){T.push(oe),_e=Re;break}else if(T[Re]===null){T[Re]=oe,_e=Re;break}if(_e===-1)break}let ae=S[_e];ae&&ae.connect(oe)}}function L(z,Z){Z===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Z.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let Z=z.near,oe=z.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),H.near=k.near=C.near=Z,H.far=k.far=C.far=oe,(A!==H.near||G!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),A=H.near,G=H.far),H.layers.mask=z.layers.mask|6,C.layers.mask=H.layers.mask&-5,k.layers.mask=H.layers.mask&-3;let _e=z.parent,ae=H.cameras;L(H,_e);for(let Re=0;Re<ae.length;Re++)L(ae[Re],_e);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&z.isPerspectiveCamera&&(N={camera:z,fov:z.fov,zoom:z.zoom}),W(z,H,_e)};function W(z,Z,oe){oe===null?z.matrix.copy(Z.matrixWorld):(z.matrix.copy(oe.matrixWorld),z.matrix.invert(),z.matrix.multiply(Z.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ks*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(z){o=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(z){return m[z]};let q=null;function re(z,Z){if(h=Z.getViewerPose(l||a),p=Z,h!==null){let oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let _e=!1;oe.length!==H.cameras.length&&(H.cameras.length=0,_e=!0);for(let me=0;me<oe.length;me++){let ye=oe[me],Ue=null;if(f!==null)Ue=f.getViewport(ye);else{let Ke=u.getViewSubImage(d,ye);Ue=Ke.viewport,me===0&&(e.setRenderTargetTextures(v,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(v))}let Ae=O[me];Ae===void 0&&(Ae=new en,Ae.layers.enable(me),Ae.viewport=new Et,O[me]=Ae),Ae.matrix.fromArray(ye.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(ye.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),me===0&&(H.matrix.copy(Ae.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),_e===!0&&H.cameras.push(Ae)}let ae=i.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let me=u.getDepthInformation(oe[0]);me&&me.isValid&&me.texture&&g.init(me,i.renderState)}if(ae&&ae.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let me=0;me<oe.length;me++){let ye=oe[me].camera;if(ye){let Ue=m[ye];Ue||(Ue=new Za,m[ye]=Ue);let Ae=u.getCameraImage(ye);Ue.sourceTexture=Ae}}}}for(let oe=0;oe<S.length;oe++){let _e=T[oe],ae=S[oe];_e!==null&&ae!==void 0&&ae.update(_e,Z,l||a)}q&&q(z,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),p=null}let ie=new zm;ie.setAnimationLoop(re),this.setAnimationLoop=function(z){q=z},this.dispose=function(){}}},sM=new qe,Jm=new Ze;Jm.set(-1,0,0,0,1,0,0,0,1);function rM(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ku(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,y,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?o(g,m,_,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===bn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===bn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(sM.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function aM(s,e,t,n){let i={},r={};function a(_,y){let v=y.program;n.uniformBlockBinding(_,v,i[_.id])}function c(_,y){let v=i[_.id];v===void 0&&(p(_),v=o(_),i[_.id]=v,_.addEventListener("dispose",g));let S=y.program;n.updateUBOMapping(_,S);let T=e.render.frame;r[_.id]!==T&&(l(_),r[_.id]=T)}function o(_){let y=s.createBuffer(),v=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,v,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function l(_){let y=i[_.id],v=_.uniforms,S=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,x=v.length;T<x;T++){let w=v[T];if(Array.isArray(w))for(let N=0,C=w.length;N<C;N++)h(w[N],T,N,S);else h(w,T,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,y,v,S){if(d(_,y,v,S)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let N=0;N<x.length;N++){let C=x[N],k=b(C,!0);u(C,_.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,_.__data)}}function u(_,y,v){typeof _=="number"||typeof _=="boolean"?y[v]=_:_.isMatrix3?(y[v]=_.elements[0],y[v+1]=_.elements[1],y[v+2]=_.elements[2],y[v+3]=0,y[v+4]=_.elements[3],y[v+5]=_.elements[4],y[v+6]=_.elements[5],y[v+7]=0,y[v+8]=_.elements[6],y[v+9]=_.elements[7],y[v+10]=_.elements[8],y[v+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-v),v):_.toArray(y,v)}function d(_,y,v,S){let T=_.value,x=y+"_"+v;if(Array.isArray(T)){S[x]===void 0&&(S[x]=[]);let w=S[x],N=!1;for(let C=0;C<T.length;C++)f(T[C],w,C)===!0&&(N=!0);return N}return f(T,S,x)}function f(_,y,v){if(y[v]===void 0)return typeof _=="number"||typeof _=="boolean"?y[v]=_:ArrayBuffer.isView(_)?y[v]=_.slice():y[v]=_.clone(),!0;{let S=y[v];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return y[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let y=_.uniforms,v=0,S=16;for(let x=0,w=y.length;x<w;x++){let N=Array.isArray(y[x])?y[x]:[y[x]];for(let C=0,k=N.length;C<k;C++){let O=N[C],H=Array.isArray(O.value)?O.value:[O.value],A=Array.isArray(y[x])||Array.isArray(O.value),G=v;for(let P=0,V=H.length;P<V;P++){let L=H[P],W=b(L,A),q=v%S,re=q%W.boundary,ie=q+re;v+=re,ie!==0&&S-ie<W.storage&&(v+=S-ie),P===0&&(G=v),v+=W.storage}let I=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new I((v-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let T=v%S;return T>0&&(v+=S-T),_.__size=v,_.__cache={},this}function b(_,y){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let y=_.target;y.removeEventListener("dispose",g),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:c,dispose:m}}var oM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function cM(){return Di===null&&(Di=new Ti(oM,16,16,Cs,Jn),Di.name="DFG_LUT",Di.minFilter=Wt,Di.magFilter=Wt,Di.wrapS=ri,Di.wrapT=ri,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Ll=class{constructor(e={}){let{canvas:t=dm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Wn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,g=new Set([Yc,jc,Kc]),m=new Set([Wn,bi,ra,hr,Wc,qc]),_=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,T=null,x=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,k=!1,O=null,H=null,A=null,G=null;this._outputColorSpace=Lt;let I=0,P=0,V=null,L=-1,W=null,q=new Et,re=new Et,ie=null,z=new te(0),Z=0,oe=t.width,_e=t.height,ae=1,Re=null,We=null,me=new Et(0,0,oe,_e),ye=new Et(0,0,oe,_e),Ue=!1,Ae=new Ms,Ke=new Tc,lt=!1,tt=!1,Ye=new qe,ht=new F,bt=new Et,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fn=!1;function pn(){return V===null?ae:1}let B=n;function Qt(E,U){return t.getContext(E,U)}let et,Ve,ce,at,we,Oe,R,M,X,le,ne,de,fe,$,Q,ge,D,ee,J,be,ue,pe,Be;try{let E={alpha:!0,depth:i,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Se,!1),B===null){let U="webgl2";if(B=Qt(U,E),B===null)throw Qt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(E){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Je("WebGLRenderer: "+E.message),E}function it(){et=new _v(B),et.init(),ue=new tM(B,et),Ve=new cv(B,et,e,ue),ce=new Qy(B,et),Ve.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),H=B.createFramebuffer(),A=B.createFramebuffer(),G=B.createFramebuffer(),at=new Mv(B),we=new By,Oe=new eM(B,et,ce,we,Ve,ue,at),R=new xv(C),M=new wb(B),pe=new av(B,M),X=new vv(B,M,at,pe),le=new wv(B,X,M,pe,at),ee=new Sv(B,Ve,Oe),Q=new lv(we),ne=new Oy(C,R,et,Ve,pe,Q),de=new rM(C,we),fe=new Hy,$=new Ky(et),D=new rv(C,R,ce,le,p,o),ge=new Zy(C,le,Ve),Be=new aM(B,at,Ve,ce),J=new ov(B,et,at),be=new yv(B,et,at),at.programs=ne.programs,C.capabilities=Ve,C.extensions=et,C.properties=we,C.renderLists=fe,C.shadowMap=ge,C.state=ce,C.info=at}b!==Wn&&(N=new Tv(b,t.width,t.height,c,i,r));let he=new ud(C,B);this.xr=he,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(E){E!==void 0&&(ae=E,this.setSize(oe,_e,!1))},this.getSize=function(E){return E.set(oe,_e)},this.setSize=function(E,U,Y=!0){if(he.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=E,_e=U,t.width=Math.floor(E*ae),t.height=Math.floor(U*ae),Y===!0&&(t.style.width=E+"px",t.style.height=U+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(oe*ae,_e*ae).floor()},this.setDrawingBufferSize=function(E,U,Y){oe=E,_e=U,ae=Y,t.width=Math.floor(E*Y),t.height=Math.floor(U*Y),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(b===Wn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(q)},this.getViewport=function(E){return E.copy(me)},this.setViewport=function(E,U,Y,K){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,U,Y,K),ce.viewport(q.copy(me).multiplyScalar(pn()).round())},this.getScissor=function(E){return E.copy(ye)},this.setScissor=function(E,U,Y,K){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,U,Y,K),ce.scissor(re.copy(ye).multiplyScalar(pn()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(E){ce.setScissorTest(Ue=E)},this.setOpaqueSort=function(E){Re=E},this.setTransparentSort=function(E){We=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,Y=!0){let K=0;if(E){let j=!1;if(V!==null){let ve=V.texture.format;j=g.has(ve)}if(j){let ve=V.texture.type,Ce=m.has(ve),xe=D.getClearColor(),Ee=D.getClearAlpha(),De=xe.r,Qe=xe.g,ut=xe.b;Ce?(_[0]=De,_[1]=Qe,_[2]=ut,_[3]=Ee,B.clearBufferuiv(B.COLOR,0,_)):(y[0]=De,y[1]=Qe,y[2]=ut,y[3]=Ee,B.clearBufferiv(B.COLOR,0,y))}else K|=B.COLOR_BUFFER_BIT}U&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),D.dispose(),fe.dispose(),$.dispose(),Oe.dispose(),we.dispose(),R.dispose(),le.dispose(),X.dispose(),pe.dispose(),Be.dispose(),ne.dispose(),he.dispose(),he.removeEventListener("sessionstart",Bf),he.removeEventListener("sessionend",zf),Us.stop()};function He(E){E.preventDefault(),Ba("WebGLRenderer: Context Lost."),k=!0}function nt(){Ba("WebGLRenderer: Context Restored."),k=!1;let E=at.autoReset,U=ge.enabled,Y=ge.autoUpdate,K=ge.needsUpdate,j=ge.type;it(),at.autoReset=E,ge.enabled=U,ge.autoUpdate=Y,ge.needsUpdate=K,ge.type=j}function Se(E){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function wt(E){let U=E.target;U.removeEventListener("dispose",wt),on(U)}function on(E){fs(E),we.remove(E)}function fs(E){let U=we.get(E).programs;U!==void 0&&(U.forEach(function(Y){ne.releaseProgram(Y)}),E.isShaderMaterial&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,Y,K,j,ve){U===null&&(U=kt);let Ce=j.isMesh&&j.matrixWorld.determinantAffine()<0,xe=fg(E,U,Y,K,j);ce.setMaterial(K,Ce);let Ee=Y.index,De=1;if(K.wireframe===!0){if(Ee=X.getWireframeAttribute(Y),Ee===void 0)return;De=2}let Qe=Y.drawRange,ut=Y.attributes.position,Pe=Qe.start*De,dt=(Qe.start+Qe.count)*De;ve!==null&&(Pe=Math.max(Pe,ve.start*De),dt=Math.min(dt,(ve.start+ve.count)*De)),Ee!==null?(Pe=Math.max(Pe,0),dt=Math.min(dt,Ee.count)):ut!=null&&(Pe=Math.max(Pe,0),dt=Math.min(dt,ut.count));let Yt=dt-Pe;if(Yt<0||Yt===1/0)return;pe.setup(j,K,xe,Y,Ee);let It,Ct=J;if(Ee!==null&&(It=M.get(Ee),Ct=be,Ct.setIndex(It)),j.isMesh)K.wireframe===!0?(ce.setLineWidth(K.wireframeLinewidth*pn()),Ct.setMode(B.LINES)):Ct.setMode(B.TRIANGLES);else if(j.isLine){let Mn=K.linewidth;Mn===void 0&&(Mn=1),ce.setLineWidth(Mn*pn()),j.isLineSegments?Ct.setMode(B.LINES):j.isLineLoop?Ct.setMode(B.LINE_LOOP):Ct.setMode(B.LINE_STRIP)}else j.isPoints?Ct.setMode(B.POINTS):j.isSprite&&Ct.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Ct.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Mn=j._multiDrawStarts,Ie=j._multiDrawCounts,Fn=j._multiDrawCount,xt=Ee?M.get(Ee).bytesPerElement:1,Os=we.get(K).currentProgram.getUniforms();for(let Sn=0;Sn<Fn;Sn++)Os.setValue(B,"_gl_DrawID",Sn),Ct.render(Mn[Sn]/xt,Ie[Sn])}else if(j.isInstancedMesh)Ct.renderInstances(Pe,Yt,j.count);else if(Y.isInstancedBufferGeometry){let Mn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ie=Math.min(Y.instanceCount,Mn);Ct.renderInstances(Pe,Yt,Ie)}else Ct.render(Pe,Yt)};function Of(E,U,Y,K){O!==null&&E.isNodeMaterial&&O.setObject(K,E),lt===!0&&Q.setState(E,Y,!1),E.transparent===!0&&E.side===jt&&E.forceSinglePass===!1?(E.side=bn,E.needsUpdate=!0,Ta(E,U,K),E.side=Pi,E.needsUpdate=!0,Ta(E,U,K),E.side=jt):Ta(E,U,K)}this.compile=function(E,U,Y=null){Y===null&&(Y=E),O!==null&&O.renderStart(E,U,Y),T=$.get(Y),T.init(U),w.push(T),Y.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),E!==Y&&E.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),tt=this.localClippingEnabled,lt=Q.init(this.clippingPlanes,tt),lt===!0&&Q.setGlobalState(this.clippingPlanes,U),O!==null&&ge.render(T.state.shadowsArray,Y,U);let K=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ve=j.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let xe=ve[Ce];Of(xe,Y,U,j),K.add(xe)}else Of(ve,Y,U,j),K.add(ve)}),T=w.pop(),O!==null&&O.renderEnd(),K},this.compileAsync=function(E,U,Y=null){let K=this.compile(E,U,Y);return new Promise(j=>{function ve(){if(K.forEach(function(Ce){let Ee=we.get(Ce).currentProgram;(Ee===void 0||Ee.isReady())&&K.delete(Ce)}),K.size===0){j(E);return}setTimeout(ve,10)}et.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let kh=null;function ug(E){kh&&kh(E)}function Bf(){Us.stop()}function zf(){Us.start()}let Us=new zm;Us.setAnimationLoop(ug),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(E){kh=E,he.setAnimationLoop(E),E===null?Us.stop():Us.start()},he.addEventListener("sessionstart",Bf),he.addEventListener("sessionend",zf),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;O!==null&&O.renderStart(E,U);let Y=he.enabled===!0&&he.isPresenting===!0,K=N!==null&&(V===null||Y)&&N.begin(C,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(U),U=he.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,U,V),T=$.get(E,w.length),T.init(U),T.state.textureUnits=Oe.getTextureUnits(),w.push(T),Ye.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ke.setFromArrayCamera(U):Ae.setFromProjectionMatrix(Ye,ai,U.reversedDepth),tt=this.localClippingEnabled,lt=Q.init(this.clippingPlanes,tt),S=fe.get(E,x.length),S.init(),x.push(S),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ce=C.xr.getDepthSensingMesh();Ce!==null&&Uh(Ce,U,-1/0,C.sortObjects)}Uh(E,U,0,C.sortObjects),S.finish(),O!==null&&O.updateLights(T.state.lightsArray),C.sortObjects===!0&&S.sort(Re,We),fn=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,fn&&D.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),lt===!0&&Q.beginShadows();let j=T.state.shadowsArray;if(ge.render(j,E,U),lt===!0&&Q.endShadows(),(K&&N.hasRenderPass())===!1){let Ce=S.opaque,xe=S.transmissive;if(T.setupLights(),U.isArrayCamera){let Ee=U.cameras;if(xe.length>0)for(let De=0,Qe=Ee.length;De<Qe;De++){let ut=Ee[De];Gf(Ce,xe,E,ut)}fn&&D.render(E);for(let De=0,Qe=Ee.length;De<Qe;De++){let ut=Ee[De];Hf(S,E,ut,ut.viewport)}}else xe.length>0&&Gf(Ce,xe,E,U),fn&&D.render(E),Hf(S,E,U)}V!==null&&P===0&&(Oe.updateMultisampleRenderTarget(V),Oe.updateRenderTargetMipmap(V)),K&&N.end(C),E.isScene===!0&&E.onAfterRender(C,E,U),pe.resetDefaultState(),L=-1,W=null,w.pop(),w.length>0?(T=w[w.length-1],Oe.setTextureUnits(T.state.textureUnits),lt===!0&&Q.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,O!==null&&O.renderEnd()};function Uh(E,U,Y,K){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Ce=U.isArrayCamera?Ke:Ae;if(!E.frustumCulled||E.intersectsFrustum(Ce)){K&&bt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ye);let xe=le.update(E),Ee=E.material;Ee.visible&&S.push(E,xe,Ee,Y,bt.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Ce=U.isArrayCamera?Ke:Ae;if(!E.frustumCulled||E.intersectsFrustum(Ce)){let xe=le.update(E),Ee=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),bt.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),bt.copy(xe.boundingSphere.center)),bt.applyMatrix4(E.matrixWorld).applyMatrix4(Ye)),Array.isArray(Ee)){let De=xe.groups;for(let Qe=0,ut=De.length;Qe<ut;Qe++){let Pe=De[Qe],dt=Ee[Pe.materialIndex];dt&&dt.visible&&S.push(E,xe,dt,Y,bt.z,Pe,U)}}else Ee.visible&&S.push(E,xe,Ee,Y,bt.z,null,U)}}}let ve=E.children;for(let Ce=0,xe=ve.length;Ce<xe;Ce++)Uh(ve[Ce],U,Y,K)}function Hf(E,U,Y,K){let{opaque:j,transmissive:ve,transparent:Ce}=E;T.setupLightsView(Y),lt===!0&&Q.setGlobalState(C.clippingPlanes,Y),K&&ce.viewport(q.copy(K)),j.length>0&&Ho(j,U,Y),ve.length>0&&Ho(ve,U,Y),Ce.length>0&&Ho(Ce,U,Y),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Gf(E,U,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[K.id]===void 0){let Pe=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[K.id]=new Tn(1,1,{generateMipmaps:!0,type:Pe?Jn:Wn,minFilter:ci,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ve=T.state.transmissionRenderTarget[K.id],Ce=K.viewport||q;ve.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);let xe=C.getRenderTarget(),Ee=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(z),Z=C.getClearAlpha(),Z<1&&C.setClearColor(16777215,.5),C.clear(),fn&&D.render(Y);let Qe=C.toneMapping;C.toneMapping=Ii;let ut=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),lt===!0&&Q.setGlobalState(C.clippingPlanes,K),Ho(E,Y,K),Oe.updateMultisampleRenderTarget(ve),Oe.updateRenderTargetMipmap(ve),et.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let dt=0,Yt=U.length;dt<Yt;dt++){let It=U[dt],{object:Ct,geometry:Mn,material:Ie,group:Fn}=It;if(Ie.side===jt&&Ct.layers.test(K.layers)){let xt=Ie.side;Ie.side=bn,Ie.needsUpdate=!0,Vf(Ct,Y,K,Mn,Ie,Fn),Ie.side=xt,Ie.needsUpdate=!0,Pe=!0}}Pe===!0&&(Oe.updateMultisampleRenderTarget(ve),Oe.updateRenderTargetMipmap(ve))}C.setRenderTarget(xe,Ee,De),C.setClearColor(z,Z),ut!==void 0&&(K.viewport=ut),C.toneMapping=Qe}function Ho(E,U,Y){let K=U.isScene===!0?U.overrideMaterial:null;for(let j=0,ve=E.length;j<ve;j++){let Ce=E[j],{object:xe,geometry:Ee,group:De}=Ce,Qe=Ce.material;Qe.allowOverride===!0&&K!==null&&(Qe=K),xe.layers.test(Y.layers)&&Vf(xe,U,Y,Ee,Qe,De)}}function Vf(E,U,Y,K,j,ve){O!==null&&j.isNodeMaterial&&O.setObject(E,j),E.onBeforeRender(C,U,Y,K,j,ve),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(C,U,Y,K,E,ve),j.transparent===!0&&j.side===jt&&j.forceSinglePass===!1?(j.side=bn,j.needsUpdate=!0,C.renderBufferDirect(Y,U,K,j,E,ve),j.side=Pi,j.needsUpdate=!0,C.renderBufferDirect(Y,U,K,j,E,ve),j.side=jt):C.renderBufferDirect(Y,U,K,j,E,ve),E.onAfterRender(C,U,Y,K,j,ve)}function Wf(E){let U=0;for(let Y of E)Y.texture!==null&&U++;return U}function Ta(E,U,Y){U.isScene!==!0&&(U=kt);let K=we.get(E),j=T.state.lights,ve=T.state.shadowsArray,Ce=j.state.version,xe=ne.getParameters(E,j.state,ve,U,Y,T.state.lightProbeGridArray),Ee=ne.getProgramCacheKey(xe),De=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,K.fog=U.fog;let Qe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=R.get(E.envMap||K.environment,Qe),K.envMapRotation=K.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,De===void 0&&(E.addEventListener("dispose",wt),De=new Map,K.programs=De,K.programVariants=new Map);let ut=De.get(Ee);if(ut!==void 0){if(K.currentProgram===ut&&K.lightsStateVersion===Ce)return Xf(E,xe),ut}else xe.uniforms=ne.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,Y,xe),E.onBeforeCompile(xe,C),ut=ne.acquireProgram(xe,Ee),De.set(Ee,ut),K.uniforms=xe.uniforms;let Pe=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=Q.uniform),Xf(E,xe),K.needsLights=mg(E),K.lightsStateVersion=Ce,K.needsLights&&(Pe.ambientLightColor.value=j.state.ambient,Pe.lightProbe.value=j.state.probe,Pe.sunLights.value=j.state.sun,Pe.sunLightShadows.value=j.state.sunShadow,Pe.directionalLights.value=j.state.directional,Pe.directionalLightShadows.value=j.state.directionalShadow,Pe.spotLights.value=j.state.spot,Pe.spotLightShadows.value=j.state.spotShadow,Pe.rectAreaLights.value=j.state.rectArea,Pe.ltc_1.value=j.state.rectAreaLTC1,Pe.ltc_2.value=j.state.rectAreaLTC2,Pe.pointLights.value=j.state.point,Pe.pointLightShadows.value=j.state.pointShadow,Pe.hemisphereLights.value=j.state.hemi,Pe.sunShadowMatrix.value=j.state.sunShadowMatrix,Pe.sunShadowCascade.value=j.state.sunShadowCascade,Pe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Pe.spotLightMatrix.value=j.state.spotLightMatrix,Pe.spotLightMap.value=j.state.spotLightMap,Pe.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=Wf(T.state.lightProbeGridArray),K.currentProgram=ut,K.uniformsList=null,ut}function dg(E,U,Y,K,j){let ve=we.get(E),Ce=ve.currentProgram.id+","+K+","+j,xe=ve.programVariants.get(Ce);return xe===void 0?(xe=Ta(E,U,Y),ve.programVariants.set(Ce,xe)):(ve.currentProgram=xe,ve.uniformsList=null,ve.outputColorSpace=K,ve.toneMapping=j),xe}function qf(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=ca.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Xf(E,U){let Y=we.get(E);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function fg(E,U,Y,K,j){U.isScene!==!0&&(U=kt),Oe.resetTextureUnits();let ve=U.fog,Ce=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?U.environment:null,xe=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:st.workingColorSpace,Ee=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,De=R.get(K.envMap||Ce,Ee),Qe=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ut=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Pe=!!Y.morphAttributes.position,dt=!!Y.morphAttributes.normal,Yt=!!Y.morphAttributes.color,It=Ii;K.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(It=C.toneMapping);let Ct=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Mn=Ct!==void 0?Ct.length:0,Ie=we.get(K),Fn=T.state.lights;if(lt===!0&&(tt===!0||E!==W)){let Gt=E===W&&K.id===L;Q.setState(K,E,Gt)}let xt=!1,Os=!1;K.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Fn.state.version||j.isBatchedMesh&&Ie.batching===!1||!j.isBatchedMesh&&Ie.batching===!0||j.isBatchedMesh&&Ie.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ie.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ie.instancing===!1||!j.isInstancedMesh&&Ie.instancing===!0||j.isSkinnedMesh&&Ie.skinning===!1||!j.isSkinnedMesh&&Ie.skinning===!0||j.isInstancedMesh&&Ie.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ie.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ie.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ie.instancingMorph===!1&&j.morphTexture!==null||Ie.envMap!==De||K.fog===!0&&Ie.fog!==ve||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Q.numPlanes||Ie.numIntersection!==Q.numIntersection)||Ie.vertexAlphas!==Qe||Ie.vertexTangents!==ut||Ie.morphTargets!==Pe||Ie.morphNormals!==dt||Ie.morphColors!==Yt||Ie.morphTargetsCount!==Mn||Ie.numLightProbeGrids!==Wf(T.state.lightProbeGridArray)?xt=!0:(Ie.outputColorSpace!==xe||Ie.toneMapping!==It)&&(Os=!0):(xt=!0,Ie.__version=K.version);let Sn=Ie.currentProgram;(xt===!0||Os===!0)&&(Sn=Os===!0?dg(K,U,j,xe,It):Ta(K,U,j),O&&K.isNodeMaterial&&O.onUpdateProgram(K,Sn,Ie));let Go=!1,ps=!1,Bs=!1,mt=Sn.getUniforms(),mn=Ie.uniforms;if(ce.useProgram(Sn.program)&&(Go=!0,ps=!0,Bs=!0),K.id!==L&&(L=K.id,ps=!0),Go||W!==E){ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),mt.setValue(B,"projectionMatrix",E.projectionMatrix),mt.setValue(B,"viewMatrix",E.matrixWorldInverse);let cn=mt.map.cameraPosition;cn!==void 0&&cn.setValue(B,ht.setFromMatrixPosition(E.matrixWorld)),Ve.logarithmicDepthBuffer&&mt.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&mt.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,ps=!0,Bs=!0)}if(Ie.needsLights&&(Fn.state.sunShadowMap.length>0&&mt.setValue(B,"sunShadowMap",Fn.state.sunShadowMap,Oe),Fn.state.directionalShadowMap.length>0&&mt.setValue(B,"directionalShadowMap",Fn.state.directionalShadowMap,Oe),Fn.state.spotShadowMap.length>0&&mt.setValue(B,"spotShadowMap",Fn.state.spotShadowMap,Oe),Fn.state.pointShadowMap.length>0&&mt.setValue(B,"pointShadowMap",Fn.state.pointShadowMap,Oe)),j.isSkinnedMesh){mt.setOptional(B,j,"bindMatrix"),mt.setOptional(B,j,"bindMatrixInverse");let Gt=j.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),mt.setValue(B,"boneTexture",Gt.boneTexture,Oe))}j.isBatchedMesh&&(mt.setOptional(B,j,"batchingTexture"),mt.setValue(B,"batchingTexture",j._matricesTexture,Oe),mt.setOptional(B,j,"batchingIdTexture"),mt.setValue(B,"batchingIdTexture",j._indirectTexture,Oe),mt.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&mt.setValue(B,"batchingColorTexture",j._colorsTexture,Oe));let di=Y.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&ee.update(j,Y,Sn),(ps||Ie.receiveShadow!==j.receiveShadow)&&(Ie.receiveShadow=j.receiveShadow,mt.setValue(B,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&U.environment!==null&&(mn.envMapIntensity.value=U.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=cM()),ps){if(mt.setValue(B,"toneMappingExposure",C.toneMappingExposure),Ie.needsLights&&pg(mn,Bs),ve&&K.fog===!0&&de.refreshFogUniforms(mn,ve),de.refreshMaterialUniforms(mn,K,ae,_e,T.state.transmissionRenderTarget[E.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Gt=v,cn=0;for(let Hi of T.state.lightProbeGridArray)Hi.texture!==null&&(Gt.textures[cn]=Hi.texture,Gt.min[cn]=Hi.boundingBox.min,Gt.max[cn]=Hi.boundingBox.max,Gt.resolution[cn]=Hi.resolution,cn++);for(let Hi in Gt)Gt[Hi].length=cn;mn.probesSH.value=Gt.textures,mn.probesMin.value=Gt.min,mn.probesMax.value=Gt.max,mn.probesResolution.value=Gt.resolution}ca.upload(B,qf(Ie),mn,Oe)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ca.upload(B,qf(Ie),mn,Oe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&mt.setValue(B,"center",j.center),mt.setValue(B,"modelViewMatrix",j.modelViewMatrix),mt.setValue(B,"normalMatrix",j.normalMatrix),mt.setValue(B,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let Gt=K.uniformsGroups;for(let cn=0,Hi=Gt.length;cn<Hi;cn++){let jf=Gt[cn];Be.update(jf,Sn),Be.bind(jf,Sn)}}return Sn}function pg(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function mg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,U,Y){let K=we.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),we.get(E.texture).__webglTexture=U,we.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Y,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let Y=we.get(E);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,Y=0){V=E,I=U,P=Y;let K=null,j=!1,ve=!1;if(E){let xe=we.get(E);if(xe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(B.FRAMEBUFFER,xe.__webglFramebuffer),q.copy(E.viewport),re.copy(E.scissor),ie=E.scissorTest,ce.viewport(q),ce.scissor(re),ce.setScissorTest(ie),L=-1;return}else if(xe.__webglFramebuffer===void 0)Oe.setupRenderTarget(E);else if(xe.__hasExternalTextures)Oe.rebindTextures(E,we.get(E.texture).__webglTexture,we.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qe=E.depthTexture;if(xe.__boundDepthTexture!==Qe){if(Qe!==null&&we.has(Qe)&&(E.width!==Qe.image.width||E.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(E)}}let Ee=E.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);let De=we.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(De[U])?K=De[U][Y]:K=De[U],j=!0):E.samples>0&&Oe.useMultisampledRTT(E)===!1?K=we.get(E).__webglMultisampledFramebuffer:Array.isArray(De)?K=De[Y]:K=De,q.copy(E.viewport),re.copy(E.scissor),ie=E.scissorTest}else q.copy(me).multiplyScalar(ae).floor(),re.copy(ye).multiplyScalar(ae).floor(),ie=Ue;if(Y!==0&&(K=H),ce.bindFramebuffer(B.FRAMEBUFFER,K)&&ce.drawBuffers(E,K),ce.viewport(q),ce.scissor(re),ce.setScissorTest(ie),j){let xe=we.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,Y)}else if(ve){let xe=U;for(let Ee=0;Ee<E.textures.length;Ee++){let De=we.get(E.textures[Ee]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ee,De.__webglTexture,Y,xe)}}else if(E!==null&&Y!==0){let xe=we.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xe.__webglTexture,Y)}L=-1};function Kf(E){let U=we.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Ve.textureFormatReadable(E.format),U.__typeReadable=Ve.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,Y,K,j,ve,Ce,xe=0){if(!(E&&E.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=we.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ce.bindFramebuffer(B.FRAMEBUFFER,Ee);try{let De=E.textures[xe],Qe=De.format,ut=De.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xe);let Pe=Kf(De);if(Pe.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-K&&Y>=0&&Y<=E.height-j&&B.readPixels(U,Y,K,j,ue.convert(Qe),ue.convert(ut),ve)}finally{let De=V!==null?we.get(V).__webglFramebuffer:null;ce.bindFramebuffer(B.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(E,U,Y,K,j,ve,Ce,xe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=we.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(U>=0&&U<=E.width-K&&Y>=0&&Y<=E.height-j){ce.bindFramebuffer(B.FRAMEBUFFER,Ee);let De=E.textures[xe],Qe=De.format,ut=De.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+xe);let Pe=Kf(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(U,Y,K,j,ue.convert(Qe),ue.convert(ut),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Yt=V!==null?we.get(V).__webglFramebuffer:null;ce.bindFramebuffer(B.FRAMEBUFFER,Yt);let It=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await pm(B,It,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(dt),B.deleteSync(It),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,Y=0){let K=Math.pow(2,-Y),j=Math.floor(E.image.width*K),ve=Math.floor(E.image.height*K),Ce=U!==null?U.x:0,xe=U!==null?U.y:0;Oe.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Ce,xe,j,ve),ce.unbindTexture()},this.copyTextureToTexture=function(E,U,Y=null,K=null,j=0,ve=0){let Ce,xe,Ee,De,Qe,ut,Pe,dt,Yt,It=E.isCompressedTexture?E.mipmaps[ve]:E.image;if(Y!==null)Ce=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,De=Y.min.x,Qe=Y.min.y,ut=Y.isBox3?Y.min.z:0;else{let mt=Math.pow(2,-j);Ce=Math.floor(It.width*mt),xe=Math.floor(It.height*mt),E.isDataArrayTexture?Ee=It.depth:E.isData3DTexture?Ee=Math.floor(It.depth*mt):Ee=1,De=0,Qe=0,ut=0}K!==null?(Pe=K.x,dt=K.y,Yt=K.z):(Pe=0,dt=0,Yt=0);let Ct=ue.convert(U.format),Mn=ue.convert(U.type),Ie;U.isData3DTexture?(Oe.setTexture3D(U,0),Ie=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Oe.setTexture2DArray(U,0),Ie=B.TEXTURE_2D_ARRAY):(Oe.setTexture2D(U,0),Ie=B.TEXTURE_2D),ce.activeTexture(B.TEXTURE0),ce.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),ce.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ce.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let Fn=ce.getParameter(B.UNPACK_ROW_LENGTH),xt=ce.getParameter(B.UNPACK_IMAGE_HEIGHT),Os=ce.getParameter(B.UNPACK_SKIP_PIXELS),Sn=ce.getParameter(B.UNPACK_SKIP_ROWS),Go=ce.getParameter(B.UNPACK_SKIP_IMAGES);ce.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,De),ce.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,ut);let ps=E.isDataArrayTexture||E.isData3DTexture,Bs=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let mt=we.get(E),mn=we.get(U),di=we.get(mt.__renderTarget),Gt=we.get(mn.__renderTarget);ce.bindFramebuffer(B.READ_FRAMEBUFFER,di.__webglFramebuffer),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let cn=0;cn<Ee;cn++)ps&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,we.get(E).__webglTexture,j,ut+cn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,we.get(U).__webglTexture,ve,Yt+cn)),B.blitFramebuffer(De,Qe,De+Ce,Qe+xe,Pe,dt,Pe+Ce,dt+xe,B.DEPTH_BUFFER_BIT,B.NEAREST);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||we.has(E)){let mt=we.get(E),mn=we.get(U);ce.bindFramebuffer(B.READ_FRAMEBUFFER,A),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let di=0;di<Ee;di++)ps?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mt.__webglTexture,j,ut+di):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,j),Bs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mn.__webglTexture,ve,Yt+di):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mn.__webglTexture,ve),j!==0?B.blitFramebuffer(De,Qe,De+Ce,Qe+xe,Pe,dt,Pe+Ce,dt+xe,B.COLOR_BUFFER_BIT,B.NEAREST):Bs?B.copyTexSubImage3D(Ie,ve,Pe,dt,Yt+di,De,Qe,Ce,xe):B.copyTexSubImage2D(Ie,ve,Pe,dt,De,Qe,Ce,xe);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Bs?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Ie,ve,Pe,dt,Yt,Ce,xe,Ee,Ct,Mn,It.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Ie,ve,Pe,dt,Yt,Ce,xe,Ee,Ct,It.data):B.texSubImage3D(Ie,ve,Pe,dt,Yt,Ce,xe,Ee,Ct,Mn,It):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,Pe,dt,Ce,xe,Ct,Mn,It.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,Pe,dt,It.width,It.height,Ct,It.data):B.texSubImage2D(B.TEXTURE_2D,ve,Pe,dt,Ce,xe,Ct,Mn,It);ce.pixelStorei(B.UNPACK_ROW_LENGTH,Fn),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xt),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,Os),ce.pixelStorei(B.UNPACK_SKIP_ROWS,Sn),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,Go),ve===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Ie),ce.unbindTexture()},this.initRenderTarget=function(E){we.get(E).__webglFramebuffer===void 0&&Oe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Oe.setTextureCube(E,0):E.isData3DTexture?Oe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Oe.setTexture2DArray(E,0):Oe.setTexture2D(E,0),ce.unbindTexture()},this.resetState=function(){I=0,P=0,V=null,ce.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function Zn(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function $m(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function dd(s,e,t){let n=Math.imul(s|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,982451653)|0;return n=Math.imul(n^n>>>13,1274126177),(n^n>>>16)>>>0}var lM=.5*(Math.sqrt(3)-1),yo=(3-Math.sqrt(3))/6,ha=new Float64Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1,.7,.7,-.7,.7,.7,-.7,-.7,-.7]),as=class{constructor(e){let t=Zn(e),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let r=t()*(i+1)|0,a=n[i];n[i]=n[r],n[r]=a}this.perm=new Uint8Array(512),this.permG=new Uint8Array(512);for(let i=0;i<512;i++)this.perm[i]=n[i&255],this.permG[i]=this.perm[i]%12}noise(e,t){let n=this.perm,i=this.permG,r=(e+t)*lM,a=Math.floor(e+r),c=Math.floor(t+r),o=(a+c)*yo,l=e-(a-o),h=t-(c-o),u,d;l>h?(u=1,d=0):(u=0,d=1);let f=l-u+yo,p=h-d+yo,b=l-1+2*yo,g=h-1+2*yo,m=a&255,_=c&255,y=0,v=0,S=0,T=.5-l*l-h*h;if(T>0){let N=i[m+n[_]]*2;T*=T,y=T*T*(ha[N]*l+ha[N+1]*h)}let x=.5-f*f-p*p;if(x>0){let N=i[m+u+n[_+d]]*2;x*=x,v=x*x*(ha[N]*f+ha[N+1]*p)}let w=.5-b*b-g*g;if(w>0){let N=i[m+1+n[_+1]]*2;w*=w,S=w*w*(ha[N]*b+ha[N+1]*g)}return 70*(y+v+S)}fbm(e,t,n,i=2,r=.5){let a=1,c=1,o=0,l=0;for(let h=0;h<n;h++)o+=a*this.noise(e*c,t*c),l+=a,a*=r,c*=i;return o/l}ridged(e,t,n,i=2,r=.5){let a=1,c=1,o=0,l=0,h=1;for(let u=0;u<n;u++){let d=this.noise(e*c,t*c);d=1-Math.sqrt(d*d+.006),d*=d,d*=h,h=Math.min(1,d*1.6),o+=a*d,l+=a,a*=r,c*=i}return o/l}},Ot=(s,e,t)=>s<e?e:s>t?t:s,Zm=(s,e,t)=>s+(e-s)*t;function xn(s,e,t){let n=Ot((t-s)/(e-s),0,1);return n*n*(3-2*n)}var xi=6.6,fr=3.2,kl=2.6,So=64,hM=235,uM=110,dr=xi+kl+1.8,Mo=40,_t=4,os=64,Qm=.11,Nl=class{constructor(e,t,n,i){Yf(this,"_tmp",[]);this.cap=6e5,this.x=new Float64Array(6e5),this.z=new Float64Array(6e5),this.y=new Float32Array(6e5),this.hd=new Float32Array(6e5),this.mark=new Int32Array(6e5),this.wide=new Float32Array(6e5),this.towns=[],this.trng=Zn(n*7+3),this.nextTown=620,this.stamp=1,this.count=0,this.hf=e,this.n=new as(n+77),this.curv=i,this.grid=new Map,this.floor=-1e9;let a=t.terrain;a.water==="water"&&(this.floor=a.level+.9),a.water==="ice"&&(this.floor=a.level+.35),a.water==="lava"&&(this.floor=a.level+6),this.onExtend=null,this._near={d:1e9,y:0,i:0,t:0,side:0}}headingAt(e){let t=this.n,n=this.curv,i=.95*t.noise(e/1100,.5)+.5*(.4+n)*t.noise(e/330,3.1)+.24*n*t.noise(e/105,7.3);return n>.9&&(i+=.14*t.noise(e/46,9.9)),1.1*Math.tanh(i*(.35+n*.9))}townAt(e){for(let t of this.towns)if(e>=t.i0&&e<=t.i1)return t;return null}extendTo(e){if(e=Math.min(e,this.cap-2),e<=this.count)return;let t=this.count,n=this.hf.H;for(let i=t;i<e;i++){if(i===this.nextTown){let p=this.towns.length%2===0,b=p?hM:uM;this.towns.push({id:this.towns.length,i0:i,i1:i+b,city:p,port:this.trng()<.6,seed:Math.floor(this.trng()*1e9)}),this.nextTown=i+b+430+Math.floor(this.trng()*320)}let r=this.towns.length?this.towns[this.towns.length-1]:null,a=0;r&&i>=r.i0&&i<=r.i1&&(a=So*xn(r.i0,r.i0+22,i)*xn(r.i1,r.i1-22,i)),this.wide[i]=a;let c=this.headingAt(i*_t),o=0,l=0;i>0&&(o=this.x[i-1]+Math.sin(c)*_t,l=this.z[i-1]-Math.cos(c)*_t);let h=o+Math.sin(c)*36,u=l-Math.cos(c)*36,d=n(o,l)*.45+n(h,u)*.4+n(o+Math.cos(c)*12,l+Math.sin(c)*12)*.075+n(o-Math.cos(c)*12,l-Math.sin(c)*12)*.075+.4,f;if(i===0)f=d;else{let p=this.y[i-1];f=p+Ot((d-p)*(a>1?.02:.11),-Qm*_t,Qm*_t)}f<this.floor&&(f=this.floor),this.x[i]=o,this.z[i]=l,this.y[i]=f,this.hd[i]=c,i>0&&this._insert(i-1)}if(this.count=e,this.onExtend&&t>1){let i=1e18,r=1e18,a=-1e18,c=-1e18;for(let l=t-1;l<e;l++)this.x[l]<i&&(i=this.x[l]),this.x[l]>a&&(a=this.x[l]),this.z[l]<r&&(r=this.z[l]),this.z[l]>c&&(c=this.z[l]);let o=dr+Mo+So+4;this.onExtend(i-o,r-o,a+o,c+o)}}_key(e,t){return(e+1e6)*2000003+(t+1e6)}_insert(e){let t=this.x[e],n=this.z[e],i=this.x[e+1],r=this.z[e+1],a=Math.floor(Math.min(t,i)/os),c=Math.floor(Math.max(t,i)/os),o=Math.floor(Math.min(n,r)/os),l=Math.floor(Math.max(n,r)/os);for(let h=a;h<=c;h++)for(let u=o;u<=l;u++){let d=this._key(h,u),f=this.grid.get(d);f||(f=[],this.grid.set(d,f)),f.push(e)}}segmentsInRect(e,t,n,i,r=[]){r.length=0;let a=++this.stamp,c=Math.floor(e/os),o=Math.floor(n/os),l=Math.floor(t/os),h=Math.floor(i/os);for(let u=c;u<=o;u++)for(let d=l;d<=h;d++){let f=this.grid.get(this._key(u,d));if(f)for(let p=0;p<f.length;p++){let b=f[p];this.mark[b]!==a&&(this.mark[b]=a,r.push(b))}}return r}nearestIn(e,t,n){let i=this._near;i.d=1e9,i.y=0,i.i=-1,i.t=0,i.side=0;let r=1e18,a=this.x,c=this.z;for(let o=0;o<n.length;o++){let l=n[o],h=a[l],u=c[l],d=a[l+1]-h,f=c[l+1]-u,p=e-h,b=t-u,g=(p*d+b*f)/(d*d+f*f);g=g<0?0:g>1?1:g;let m=p-d*g,_=b-f*g,y=m*m+_*_;y<r&&(r=y,i.i=l,i.t=g,i.side=d*b-f*p)}return i.i>=0&&(i.d=Math.sqrt(r),i.y=this.y[i.i]+(this.y[i.i+1]-this.y[i.i])*i.t),i}nearest(e,t){let n=os*2,i=this.segmentsInRect(e-n,t-n,e+n,t+n,this._tmp);return this.nearestIn(e,t,i)}heightWith(e,t,n,i){if(i.i<0)return n;let r=dr+this.wide[i.i]+(this.wide[i.i+1]-this.wide[i.i])*i.t;if(i.d>=r+Mo)return n;let a=i.y-.15;if(i.d<=r)return a;let c=xn(r,r+Mo,i.d);return a+(n-a)*c}groundAt(e,t){let n=this.hf.H(e,t);return this.heightWith(e,t,n,this.nearest(e,t))}track(e,t,n){let i=1e18,r=n,a=Math.max(0,n-60),c=Math.min(this.count-2,n+60);for(let o=a;o<=c;o++){let l=this.x[o]-e,h=this.z[o]-t,u=l*l+h*h;u<i&&(i=u,r=o)}if(i>22500)for(let o=0;o<this.count-1;o+=8){let l=this.x[o]-e,h=this.z[o]-t,u=l*l+h*h;u<i&&(i=u,r=o)}return r}pointAt(e,t){e=Ot(e,0,this.count-1);let n=Math.floor(e),i=e-n,r=Math.min(n+1,this.count-1);return t.x=this.x[n]+(this.x[r]-this.x[n])*i,t.z=this.z[n]+(this.z[r]-this.z[n])*i,t.y=this.y[n]+(this.y[r]-this.y[n])*i,t.h=this.hd[n],t}};var pt={lite:!1,uHazeSun:{value:new te(1,.9,.8)},uSunFlat:{value:new ke(0,-1)},uTime:{value:0},uDetail:{value:200},lkNoise:{value:null},uMist:{value:new F(0,0,.07)},uWet:{value:0},uZen:{value:new te(.4,.5,.7)},uNight:{value:0},uCloud:{value:.4},uHeadPos:{value:new F},uHeadDir:{value:new F(0,0,-1)},uHeadI:{value:0}};Xe.tonemapping_pars_fragment=Xe.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\( vec3 color \) \{[^}]*\}/,`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    color = mix( color, 1.0 - 0.32 * exp( -( color - 0.68 ) / 0.32 ), step( 0.68, color ) );
    float l = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
    color = mix( vec3( l ), color, 1.14 );
    return clamp( color, 0.0, 1.0 );
  }`);var fd=`
uniform vec3 uHazeSun; uniform vec2 uSunFlat;
vec3 hazeColor( vec3 base, vec3 d ){
  float s = dot( normalize( d.xz + 1e-5 ), uSunFlat ) * 0.5 + 0.5;
  return mix( base, uHazeSun, pow( s, 5.0 ) * 0.9 );
}`;Xe.fog_pars_vertex=`#ifdef USE_FOG
 varying vec3 vFogDir;
#endif`;Xe.fog_vertex=`#ifdef USE_FOG
 vFogDir = mvPosition.xyz * mat3( viewMatrix );
#endif`;Xe.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor; varying vec3 vFogDir; uniform float fogNear; uniform float fogFar;
${fd}
uniform sampler2D lkNoise; uniform vec3 uMist; uniform float uLkTime; uniform float uCloud; uniform vec3 uHeadPos; uniform vec3 uHeadDir; uniform float uHeadI; uniform float uWet; uniform vec3 uZen;
// how much ground mist lies between the camera and this point (exponential layer, thinner higher up)
float mistDepth( float vFogDepth ){
  float a = exp( -clamp( ( cameraPosition.y - uMist.x ) * uMist.z, -1.0, 12.0 ) ), t = clamp( vFogDir.y * uMist.z, -4.0, 12.0 );
  float layer = abs( t ) < 0.02 ? 1.0 : ( 1.0 - exp( -t ) ) / t;
  vec2 w = cameraPosition.xz + vFogDir.xz;
#ifdef LOOK_LITE
  float n = 0.5;
#else
  float n = texture2D( lkNoise, ( w + uLkTime * vec2( 5.0, 2.0 ) ) / 400.0 ).r;
#endif
  return uMist.y * a * layer * vFogDepth * smoothstep( 15.0, 140.0, vFogDepth ) * ( 0.25 + 1.5 * smoothstep( 0.3, 0.7, n ) );
}
// wet ground: darker, with a rippling mirror of the sky that shows at low angles (k: how smooth the surface is)
vec3 wetSheen( float k, out float dark ){
  vec2 w = cameraPosition.xz + vFogDir.xz; float d = length( vFogDir ); vec3 v = -vFogDir / max( d, 0.01 );
#ifdef LOOK_LITE
  float pud = 0.5; vec3 n = vec3( 0.0, 1.0, 0.0 );
#else
  float pud = smoothstep( 0.44, 0.58, texture2D( lkNoise, w / 34.0 ).r );
  vec2 r = texture2D( lkNoise, w / 3.1 + uLkTime * vec2( 0.11, 0.07 ) ).rg - texture2D( lkNoise, w / 2.3 - uLkTime * vec2( 0.08, 0.12 ) ).gb;
  vec3 n = normalize( vec3( r.x * 0.22, 1.0, r.y * 0.22 ) );
#endif
  float a = uWet * k * mix( 0.4, 1.0, pud ); dark = 1.0 - 0.42 * uWet * mix( 0.7, 1.0, pud );
  vec3 m = reflect( -v, n ); float f = 0.05 + 0.95 * pow( 1.0 - max( dot( v, n ), 0.0 ), 3.2 );
  vec3 sky = mix( hazeColor( sRGBTransferEOTF( vec4( fogColor, 1.0 ) ).rgb, m ), uZen, sqrt( clamp( m.y, 0.0, 1.0 ) ) );
  return sky * f * a;
}
// slow cloud shadows on the sunlight
float cloudLight(){ return 1.0 - uCloud * smoothstep( 0.46, 0.66, texture2D( lkNoise, ( cameraPosition.xz + vFogDir.xz + uLkTime * vec2( 11.0, 5.0 ) ) / 1700.0 ).b ); }
vec3 headLight(){
  if ( uHeadI < 0.01 ) return vec3( 0.0 );
  vec3 h = cameraPosition + vFogDir - uHeadPos; float d = length( h );
  return vec3( 1.0, 0.86, 0.66 ) * uHeadI * pow( smoothstep( 0.62, 1.0, dot( h / d, uHeadDir ) ), 2.0 ) * exp( -d / 34.0 ) * smoothstep( 0.5, 5.0, d );
}
#endif`;Xe.fog_fragment=`#ifdef USE_FOG
  float fogD = length( vFogDir ); // per pixel: lakes are one huge quad, so this can't be interpolated
  float fogT = clamp( ( fogD - fogNear ) / ( fogFar - fogNear ), 0.0, 1.0 );
  float fogFactor = 1.0 - exp( -3.2 * fogT * fogT - 0.9 * fogT );
  fogFactor = max( fogFactor, smoothstep( 0.86, 1.0, fogT ) );
  fogFactor = 1.0 - ( 1.0 - fogFactor ) * exp( -mistDepth( fogD ) );
  vec3 hz = hazeColor( sRGBTransferEOTF( vec4( fogColor, 1.0 ) ).rgb, vFogDir );
  hz = clamp( hz, 0.0, 1.0 );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, sRGBTransferOETF( vec4( hz, 1.0 ) ).rgb, fogFactor );
#endif`;function pd(s){for(let e of["uHazeSun","uSunFlat","lkNoise","uMist","uCloud","uHeadPos","uHeadDir","uHeadI","uWet","uZen"])s[e]=pt[e];s.uLkTime=pt.uTime}var wo=s=>["#include <aomap_fragment>",`#include <aomap_fragment>
if ( uWet > 0.01 ) { float wd; vec3 ws = wetSheen( ${s}, wd ); reflectedLight.directDiffuse *= wd; reflectedLight.indirectDiffuse *= wd; totalEmissiveRadiance += ws; }`];function rn(s,e,t){return s.onBeforeCompile=n=>{pd(n.uniforms),n.uniforms.uTime=pt.uTime,n.uniforms.uDetail=pt.uDetail,n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#ifdef USE_FOG
#ifndef LOOK_LITE
reflectedLight.directDiffuse *= cloudLight();
#endif
reflectedLight.directDiffuse += diffuseColor.rgb * headLight();
#endif`),e&&e(n),pt.lite&&(n.fragmentShader=`#define LOOK_LITE
`+n.fragmentShader)},s.customProgramCacheKey=()=>(pt.lite?"lite-":"look-")+(t||"plain"),s}function md(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},c=s[0].morphTargetsRelative,o=new ft;o.morphTargetsRelative=c;let l=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}o.setIndex(u)}for(let h in r){let u=e0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let p=e0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}}return o}function e0(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),c=new Ge(a,t,n),o=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=o/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let b=h.getComponent(d,p);c.setComponent(d+u,p,b)}}else a.set(h.array,o);o+=h.count*t}return i!==void 0&&(c.gpuType=i),c}function gd(s,e){if(e===Uu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===aa||e===go){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===aa)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function t0(s){let e=new Map,t=new Map,n=s.clone();return n0(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),c=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=c.map(function(o){return t.get(o)}),r.bind(r.skeleton,r.bindMatrix)}),n}function n0(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)n0(s.children[n],e.children[n],t)}var Ul=class extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Ol(t,rt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ol(t,rt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ud(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=is.extractUrlBase(e);a=is.resolveURL(l,this.path)}else a=is.extractUrlBase(e);this.manager.itemStart(e);let c=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},o=new Jr(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},c)}catch(h){c(h)}},n,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},c={},o=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===o0){try{a[rt.KHR_BINARY_GLTF]=new Od(e)}catch(u){i&&i(u);return}r=JSON.parse(a[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new qd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case rt.KHR_MATERIALS_UNLIT:a[u]=new yd;break;case rt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Bd(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:a[u]=new zd;break;case rt.KHR_MESH_QUANTIZATION:a[u]=new Hd;break;default:d.indexOf(u)>=0&&c[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(c),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function dM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function qt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vd=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,o=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new te(16777215);o.color!==void 0&&h.setRGB(o.color[0],o.color[1],o.color[2],kn);let u=o.range!==void 0?o.range:0;switch(o.type){case"directional":l=new nr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ro(h),l.distance=u;break;case"spot":l=new tr(h),l.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,l.angle=o.spot.outerConeAngle,l.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return l.position.set(0,0,0),Ni(l,o),o.intensity!==void 0&&(l.intensity=o.intensity),l.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(o){return n._getNodeRef(t.cache,c,o)})}},yd=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return hn}extendParams(e,t,n){let i=[];e.color=new te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],kn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(i)}},Md=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(r,r)}return Promise.all(i)}},wd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return qt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Ed=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Ad=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new te(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],kn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Lt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Rd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Cd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new te().setRGB(r[0],r[1],r[2],kn),Promise.all(i)}},Pd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Id=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new te().setRGB(r[0],r[1],r[2],kn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Lt)),Promise.all(i)}},Ld=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Dd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?On:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Fd=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Nd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=i.images[a.source],o=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(o=l)}return n.loadTextureImage(e,a.source,o)}},kd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],c=i.images[a.source],o=n.textureLoader;if(c.uri){let l=n.options.manager.getHandler(c.uri);l!==null&&(o=l)}return n.loadTextureImage(e,a.source,o)}},Ol=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let o=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(c,o,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Ud=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==li.TRIANGLES&&l.mode!==li.TRIANGLE_STRIP&&l.mode!==li.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,c=[],o={};for(let l in a)c.push(this.parser.getDependency("accessor",a[l]).then(h=>(o[l]=h,o[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let b=new qe,g=new F,m=new Kt,_=new F(1,1,1),y=new Gn(p.geometry,p.material,d);for(let S=0;S<d;S++)o.TRANSLATION&&g.fromBufferAttribute(o.TRANSLATION,S),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,S),o.SCALE&&_.fromBufferAttribute(o.SCALE,S),y.setMatrixAt(S,b.compose(g,m,_));let v=null;for(let S in o)if(S==="_COLOR_0"){let T=o[S];y.instanceColor=new Rn(T.array,T.itemSize,T.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let x=y.geometry;v=new ft,v.name=x.name;for(let w in x.attributes)v.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)v.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)v.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),y.geometry=v}let T=o[S];v.setAttribute(S,new Rn(T.array,T.itemSize,T.normalized))}Dt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},o0="glTF",Eo=12,i0={JSON:1313821514,BIN:5130562},Od=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Eo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==o0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Eo,r=new DataView(e,Eo),a=0;for(;a<i;){let c=r.getUint32(a,!0);a+=4;let o=r.getUint32(a,!0);if(a+=4,o===i0.JSON){let l=new Uint8Array(e,Eo+a,c);this.content=n.decode(l)}else if(o===i0.BIN){let l=Eo+a;this.body=e.slice(l,l+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,c={},o={},l={};for(let h in a){let u=Vd[h]||h.toLowerCase();c[u]=a[h]}for(let h in e.attributes){let u=Vd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=ua[d.componentType];l[u]=f.name,o[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let b=f.attributes[p],g=o[p];g!==void 0&&(b.normalized=g)}u(f)},c,l,kn,d)})})}},zd=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hd=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Bl=class extends Ri{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=c*2,l=c*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*l,b=p-l,g=-2*f+3*d,m=f-d,_=1-g,y=m-d+u;for(let v=0;v!==c;v++){let S=a[b+v+c],T=a[b+v+o]*h,x=a[p+v+c],w=a[p+v]*h;r[v]=_*S+y*T+g*x+m*w}return r}},fM=new Kt,Gd=class extends Bl{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return fM.fromArray(r).normalize().toArray(r),r}},li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ua={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},s0={9728:Vt,9729:Wt,9984:Gc,9985:sa,9986:lr,9987:ci},r0={33071:ri,33648:zr,10497:Yn},bd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pM={CUBICSPLINE:void 0,LINEAR:Xs,STEP:qs},xd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Zs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),s.DefaultMaterial}function pr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],c=[],o=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;c.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;o.push(d)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function bM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xM(s){let e,t=s.extensions&&s.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_d(t.attributes):e=s.indices+":"+_d(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+_d(s.targets[n]);return e}function _d(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Wd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _M(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var vM=new qe,qd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(c)===!0;let o=c.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,r=c.indexOf("Firefox")>-1,a=r?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new Qs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ao(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let c={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return pr(r,c,i),Ni(c,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(c)})).then(function(){for(let o of c.scenes)o.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let c=0,o=a.length;c<o;c++)e[a[c]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,c)=>{let o=this.associations.get(a);o!=null&&this.associations.set(c,o);for(let[l,h]of a.children.entries())r(h,c.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(is.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=bd[i.type],c=ua[i.componentType],o=i.normalized===!0,l=new c(i.count*a);return Promise.resolve(new Ge(l,a,o))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let c=a[0],o=bd[i.type],l=ua[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*o,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,b,g;if(f&&f!==u){let m=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,y=t.cache.get(_);y||(b=new l(c,m*f,i.count*f/h),y=new qr(b,f/h),t.cache.add(_,y)),g=new Xr(y,o,d%f/h,p)}else c===null?b=new l(i.count*o):b=new l(c,d,i.count*o),g=new Ge(b,o,p);if(i.sparse!==void 0){let m=bd.SCALAR,_=ua[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,S=new _(a[1],y,i.sparse.count*m),T=new l(a[2],v,i.sparse.count*o);c!==null&&(g=new Ge(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,w=S.length;x<w;x++){let N=S[x];if(g.setX(N,T[x*o]),o>=2&&g.setY(N,T[x*o+1]),o>=3&&g.setZ(N,T[x*o+2]),o>=4&&g.setW(N,T[x*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],c=this.textureLoader;if(a.uri){let o=n.manager.getHandler(a.uri);o!==null&&(c=o)}return this.loadTextureImage(e,r,c)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],c=r.images[t],o=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||c.name||"",h.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(h.name=c.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=s0[d.magFilter]||Wt,h.minFilter=s0[d.minFilter]||ci,h.wrapS=r0[d.wrapS]||Yn,h.wrapT=r0[d.wrapT]||Yn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Vt&&h.minFilter!==Wt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],c=self.URL||self.webkitURL,o=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return o=c.createObjectURL(f),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(o).then(function(d){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(g){let m=new tn(g);m.needsUpdate=!0,f(m)}),t.load(is.resolveURL(d,r.path),b,void 0,p)})})}let u=h.then(function(d){return l===!0&&c.revokeObjectURL(o),Ni(d,a),d.userData.mimeType=a.mimeType||_M(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let c=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let o=r.associations.get(a);a=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),r.associations.set(a,o)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new Es,An.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(c,o)),n=o}else if(e.isLine){let c="LineBasicMaterial:"+n.uuid,o=this.cache.get(c);o||(o=new Ss,An.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(c,o)),n=o}if(i||r||a){let c="ClonedMaterial:"+n.uuid+":";i&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let o=this.cache.get(c);o||(o=n.clone(),r&&(o.vertexColors=!0),a&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(c,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return Zs}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,c={},o=r.extensions||{},l=[];if(o[rt.KHR_MATERIALS_UNLIT]){let u=i[rt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(c,r,t))}else{let u=r.pbrMetallicRoughness||{};if(c.color=new te(1,1,1),c.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;c.color.setRGB(d[0],d[1],d[2],kn),c.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(c,"map",u.baseColorTexture,Lt)),c.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,c.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(c,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(c,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,c)})))}r.doubleSided===!0&&(c.side=jt);let h=r.alphaMode||xd.OPAQUE;if(h===xd.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,h===xd.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==hn&&(l.push(t.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new ke(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;c.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==hn&&(l.push(t.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==hn){let u=r.emissiveFactor;c.emissive=new te().setRGB(u[0],u[1],u[2],kn)}return r.emissiveTexture!==void 0&&a!==hn&&l.push(t.assignTexture(c,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(l).then(function(){let u=new a(c);return r.name&&(u.name=r.name),Ni(u,r),t.associations.set(u,{materials:e}),r.extensions&&pr(i,u,r),u})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(c){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(o){return a0(o,c,t)})}let a=[];for(let c=0,o=e.length;c<o;c++){let l=e[c],h=xM(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=a0(new ft,l,t),l.mode===li.TRIANGLE_STRIP?d=d.then(f=>gd(f,go)):l.mode===li.TRIANGLE_FAN&&(d=d.then(f=>gd(f,aa))),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,c=[];for(let o=0,l=a.length;o<l;o++){let h=a[o].material===void 0?mM(this.cache):this.getDependency("material",a[o].material);c.push(h)}return c.push(t.loadGeometries(a)),Promise.all(c).then(async function(o){let l=o.slice(0,o.length-1),h=o[o.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let b=h[f],g=a[f],m,_=l[f];if(g.mode===li.TRIANGLES||g.mode===li.TRIANGLE_STRIP||g.mode===li.TRIANGLE_FAN||g.mode===void 0){let y=r.isSkinnedMesh===!0,v=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&v?new Xa(b,_):new ct(b,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===li.LINES)m=new ws(b,_);else if(g.mode===li.LINE_STRIP)m=new $s(b,_);else if(g.mode===li.LINE_LOOP)m=new ja(b,_);else if(g.mode===li.POINTS)m=new Ai(b,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&bM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ni(m,r),g.extensions&&pr(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&pr(i,u[0],r),u[0];let d=new yt;r.extensions&&pr(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(Al.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ns(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,c=[],o=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){c.push(u);let d=new qe;r!==null&&d.fromArray(r.array,l*16),o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ka(c,o)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],c=[],o=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],b=f.target,g=b.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),c.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",_)),l.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(o),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],b=u[3],g=u[4],m=[];for(let y=0,v=d.length;y<v;y++){let S=d[y],T=f[y],x=p[y],w=b[y],N=g[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let C=n._createAnimationTracks(S,T,x,w,N);if(C)for(let k=0;k<C.length;k++)m.push(C[k])}let _=new no(r,void 0,m);return Ni(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let o=0,l=i.weights.length;o<l;o++)c.morphTargetInfluences[o]=i.weights[o]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],c=i.children||[];for(let l=0,h=c.length;l<h;l++)a.push(n.getDependency("node",c[l]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),o]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,vM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new F().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",c=[],o=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return o&&c.push(o),r.camera!==void 0&&c.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){c.push(l)}),this.nodeCache[e]=Promise.all(c).then(function(l){let h;if(r.isBone===!0?h=new Kr:l.length>1?h=new yt:l.length===1?h=l[0]:h=new Dt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ni(h,r),r.extensions&&pr(n,h,r),r.matrix!==void 0){let u=new qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new yt;n.name&&(r.name=i.createUniqueName(n.name)),Ni(r,n),n.extensions&&pr(t,r,n);let a=n.nodes||[],c=[];for(let o=0,l=a.length;o<l;o++)c.push(i.getDependency("node",a[o]));return Promise.all(c).then(function(o){for(let h=0,u=o.length;h<u;h++){let d=o[h];d.parent!==null?r.add(t0(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof An||d instanceof tn)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],c=e.name?e.name:e.uuid,o=[];function l(f){f.morphTargetInfluences&&o.push(f.name?f.name:f.uuid)}Ps[r.path]===Ps.weights?(l(e),e.isGroup&&e.children.forEach(l)):o.push(c);let h;switch(Ps[r.path]){case Ps.weights:h=Qi;break;case Ps.rotation:h=es;break;case Ps.translation:case Ps.scale:h=As;break;default:n.itemSize===1?h=Qi:h=As;break}let u=i.interpolation!==void 0?pM[i.interpolation]:Xs,d=this._getArrayFromAccessor(n);for(let f=0,p=o.length;f<p;f++){let b=new h(o[f]+"."+Ps[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wd(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof es?Gd:Bl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function yM(s,e,t){let n=e.attributes,i=new Un;if(n.POSITION!==void 0){let c=t.json.accessors[n.POSITION],o=c.min,l=c.max;if(o!==void 0&&l!==void 0){if(i.set(new F(o[0],o[1],o[2]),new F(l[0],l[1],l[2])),c.normalized){let h=Wd(ua[c.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let c=new F,o=new F;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(o.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),o.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),o.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let b=Wd(ua[d.componentType]);o.multiplyScalar(b)}c.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(c)}s.boundingBox=i;let a=new Hn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function a0(s,e,t){let n=e.attributes,i=[];function r(a,c){return t.getDependency("accessor",a).then(function(o){s.setAttribute(c,o)})}for(let a in n){let c=Vd[a]||a.toLowerCase();c in s.attributes||i.push(r(n[a],c))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(c){s.setIndex(c)});i.push(a)}return st.workingColorSpace!==kn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Ni(s,e),yM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?gM(s,e.targets,t):s})}var c0=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?c(e):c(s),r,a=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function c(m){for(var _=new Uint8Array(m.length),y=0;y<m.length;++y){var v=m.charCodeAt(y);_[y]=v>96?v-97:v>64?v-39:v+4}for(var S=0,y=0;y<m.length;++y)_[S++]=_[y]<60?n[_[y]]:(_[y]-60)*64+_[++y];return _.buffer.slice(0,S)}function o(m,_,y,v,S,T,x){var w=m.exports.sbrk,N=v+3&-4,C=w(N*S),k=w(T.length),O=new Uint8Array(m.exports.memory.buffer);O.set(T,k);var H=_(C,v,S,k,T.length);if(H==0&&x&&x(C,N,S),y.set(O.subarray(C,C+v*S)),w(C-w(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(y){var v=y.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function p(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+o.toString()+g.toString(),y=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(y),S=u.length;S<m;++S)u[S]=f(v);for(var S=m;S<u.length;++S)u[S].object.postMessage({});u.length=m,URL.revokeObjectURL(v)}function b(m,_,y,v,S){for(var T=u[0],x=1;x<u.length;++x)u[x].pending<T.pending&&(T=u[x]);return new Promise(function(w,N){var C=new Uint8Array(y),k=++d;T.pending+=m,T.requests[k]={resolve:w,reject:N},T.object.postMessage({id:k,count:m,size:_,source:C,mode:v,filter:S},[C.buffer])})}function g(m){var _=m.data;self.ready.then(function(y){if(!_.id)return self.close();try{var v=new Uint8Array(_.count*_.size);o(y,y.exports[_.mode],v,_.count,_.size,_.source,y.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:v},[v.buffer])}catch(S){self.postMessage({id:_.id,count:_.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,_,y,v,S){o(r,r.exports.meshopt_decodeVertexBuffer,m,_,y,v,r.exports[l[S]])},decodeIndexBuffer:function(m,_,y,v){o(r,r.exports.meshopt_decodeIndexBuffer,m,_,y,v)},decodeIndexSequence:function(m,_,y,v){o(r,r.exports.meshopt_decodeIndexSequence,m,_,y,v)},decodeGltfBuffer:function(m,_,y,v,S,T){o(r,r.exports[h[S]],m,_,y,v,r.exports[l[T]])},decodeGltfBufferAsync:function(m,_,y,v,S){return u.length>0?b(m,_,y,h[v],l[S]):a.then(function(){var T=new Uint8Array(m*_);return o(r,r.exports[h[v]],T,m,_,y,r.exports[l[S]]),T})}}})();var Xd=typeof window<"u"&&window.__ASSET_PACK||null;function Ui(s){return Xd&&Xd[s]?Xd[s]:"assets/"+s}var MM=new Qs,l0=new Ul;l0.setMeshoptDecoder(c0);var vt={manifest:null,tex:{},sky:{},fx:{},models:{},renderer:null};async function h0(){let s=await fetch(Ui("manifest.json"));return vt.manifest=await s.json(),vt.manifest}function da(s,{srgb:e=!0,repeat:t=!0}={}){return new Promise((n,i)=>{MM.load(Ui(s),r=>{t&&(r.wrapS=r.wrapT=Yn),e&&(r.colorSpace=Lt),r.anisotropy=vt.renderer?Math.min(8,vt.renderer.capabilities.getMaxAnisotropy()):1,n(r)},void 0,()=>i(new Error("Could not load "+s)))})}async function fa(s){return vt.tex[s]||(vt.tex[s]=da(`tex/${s}.webp`,{srgb:s!=="water_normal"})),vt.tex[s]}async function jd(s){return vt.sky[s]||(vt.sky[s]=da(s==="moon"?"sky/moon.jpg":vt.manifest.sky[s].file,{repeat:!1}).then(e=>(e.wrapS=Yn,s!=="moon"&&(e.generateMipmaps=!1,e.minFilter=Wt),e))),vt.sky[s]}async function cs(s){return vt.fx[s]||(vt.fx[s]=da(`fx/${s}.png`,{srgb:s!=="perlin"})),vt.fx[s]}async function u0(){let s={};return await Promise.all(f0.map(async e=>{s["c_"+e]=await(vt.tex["c_"+e]||(vt.tex["c_"+e]=da(`city/${e}.webp`)))})),s.c_icons=await(vt.tex.c_icons||(vt.tex.c_icons=da("city/icons.png",{srgb:!1,repeat:!1}))),s.c_circle=await cs("circle"),s.puff=await cs("puff"),s}function Yd(s){return(vt.manifest.tex[s]||[.3,.3,.3]).slice()}function Kd(s,e){let t=s.count,n=new Float32Array(t*e);for(let i=0;i<t;i++)n[i*e]=s.getX(i),e>1&&(n[i*e+1]=s.getY(i)),e>2&&(n[i*e+2]=s.getZ(i));return new Ge(n,e)}var ki=new te,SM={Light:"#ffdca6",Texture_Signs:"#57cfe0",Screen:"#7fe3ff"};function wM(s,e){let t=s.scene;t.updateMatrixWorld(!0);let n=new Map;t.traverse(u=>{if(!u.isMesh)return;let d=Array.isArray(u.material)?u.material[0]:u.material,f=d.map||null,p=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone(),b=new ft;b.setAttribute("position",Kd(p.attributes.position,3)),p.attributes.normal&&b.setAttribute("normal",Kd(p.attributes.normal,3)),b.applyMatrix4(u.matrixWorld),p.attributes.normal||b.computeVertexNormals(),f&&b.setAttribute("uv",p.attributes.uv?Kd(p.attributes.uv,2):new Ge(new Float32Array(b.attributes.position.count*2),2)),ki.copy(d.color||ki.set(1,1,1)),e&&d.name&&e[d.name]&&ki.set(e[d.name]);let g=b.attributes.position.count,m=new Float32Array(g*3),_=p.attributes.color;for(let S=0;S<g;S++){let T=ki.r,x=ki.g,w=ki.b;_&&(T*=_.getX(S),x*=_.getY(S),w*=_.getZ(S)),m[S*3]=T,m[S*3+1]=x,m[S*3+2]=w}b.setAttribute("color",new Ge(m,3));let y=SM[d.name];if(y)for(let S=0;S<g;S++)ki.set(y),m[S*3]=ki.r,m[S*3+1]=ki.g,m[S*3+2]=ki.b;let v=y?"glow":f?f.uuid:"vc";n.has(v)||n.set(v,{map:y?null:f,glow:!!y,geos:[]}),n.get(v).geos.push(b)});let i=[],r=new Un;for(let{map:u,glow:d,geos:f}of n.values()){d&&f.forEach(b=>b.deleteAttribute("uv"));let p=f.length>1?md(f,!1):f[0];p.computeBoundingBox(),r.union(p.boundingBox),u&&(u.colorSpace=Lt),i.push({geometry:p,map:u,glow:d})}let a=t.userData.ownPivot,c=a?0:(r.min.x+r.max.x)/2,o=a?0:(r.min.z+r.max.z)/2,l=a?0:r.min.y;for(let u of i)u.geometry.translate(-c,-l,-o),u.geometry.computeBoundingSphere();let h=r.getSize(new F);return{parts:i,size:h}}async function EM(s){let e=s.slice(2),t=vt.manifest.veg[e],n=await da(`veg/${e}.webp`,{repeat:!1}),i=[],r=/grass|dryg/.test(e)?[[0,0,1],[.75,.3,.8],[-.6,.65,.9],[-.45,-.8,.75],[.5,-.65,.95]]:[[0,0,1]];for(let[c,o,l]of r)for(let h=0;h<t.v;h++){let u=h*Math.PI/t.v+c*2,d=t.w[h]/2*l,f=Math.cos(u),p=Math.sin(u),b=t.h*l,g=new ft;g.setAttribute("position",new gt([-d*f,0,d*p,d*f,0,-d*p,d*f,b,-d*p,-d*f,b,d*p],3)),g.translate(c*t.h*1.3,0,o*t.h*1.3),g.setAttribute("normal",new gt([0,1,0,0,1,0,0,1,0,0,1,0],3));let m=(h+.004)/t.v,_=(h+.996)/t.v;g.setAttribute("uv",new gt([m,0,_,0,_,1,m,1],2)),g.setAttribute("color",new gt([.62,.62,.62,.62,.62,.62,1.12,1.12,1.12,1.12,1.12,1.12],3)),g.setIndex([0,1,2,0,2,3]),i.push(g)}let a=md(i,!1);return a.computeBoundingSphere(),{parts:[{geometry:a,map:n,veg:!0,h:t.h,gain:t.avg}],size:new F(Math.max(...t.w),t.h,Math.max(...t.w))}}var TM=/^qs_(house|base|building|geodesic)/,AM=/^kenney_(hangar|structure|gate|machine|satellite|supports|barrels)/;function Jd(s,e){if(s.startsWith("v_"))return vt.models[s]||(vt.models[s]=EM(s));let t=s+(e?"|"+e.__id:"");return vt.models[t]||(vt.models[t]=new Promise((n,i)=>{l0.load(Ui(`models/${s}.glb`),r=>{r.scene.userData.ownPivot=s==="prop_blades";let a=wM(r,e),c=TM.test(s)?"plaster":AM.test(s)?"metal":null;for(let o of a.parts)o.detail=c,o.ship=s.startsWith("ship_");n(a)},void 0,()=>i(new Error("Could not load model "+s)))})),vt.models[t]}async function d0(s,e,t){let n=0,i={};return await Promise.all(s.map(async r=>{try{i[r]=await Jd(r,e)}catch(a){console.warn(a.message)}n++,t&&t(n/s.length)})),i}var RM=Xe.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"),$d=["#include <aomap_fragment>",`#include <aomap_fragment>
#if NUM_DIR_LIGHTS > 0 && ! defined( LOOK_LITE )
{ float bl = max( dot( -normalize( vViewPosition ), directionalLights[ 0 ].direction ), 0.0 ); reflectedLight.directDiffuse += directionalLights[ 0 ].color * diffuseColor.rgb * vec3( 1.05, 1.05, 0.75 ) * ( pow( bl, 5.0 ) * 0.34 + bl * 0.05 ) * ( 1.0 - uCloud * 0.4 ); }
#endif`],zl=class{constructor(e){this.T=e,this.all=new Map}get(e,t){let n=e.glow?"lamp":e.veg?t?"vegN":"veg":e.detail||"std",i=n+(e.map?e.map.uuid:""),r=this.all.get(i);return r||(r=this._make(e,n),this.all.set(i,r)),r}_make(e,t){if(e.glow)return rn(new hn({vertexColors:!0,toneMapped:!1}),c=>{c.uniforms.uNight=pt.uNight,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= 0.5 + 0.8 * uNight;`)},"lamp");let n={vertexColors:!0};if(e.map&&(n.map=e.map),e.veg){let c=new un({...n,side:jt,shadowSide:jt,alphaTest:.38});return rn(c,o=>{o.uniforms.uH={value:e.h},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uDetail; uniform float uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 ip = ( modelMatrix * instanceMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ) ).xyz;
float k = position.y / uH;
float sway = sin( uTime * 1.1 + ip.x * 0.05 + ip.z * 0.04 ) + 0.5 * sin( uTime * 2.7 + ip.x * 0.31 );
transformed.xz += vec2( sway, sway * 0.6 ) * k * k * uH * ${t==="vegN"?"0.05":"0.009"};
${t==="vegN"?"transformed *= 1.0 - smoothstep( uDetail * 0.72, uDetail, distance( ip.xz, cameraPosition.xz ) );":""}`),o.fragmentShader=o.fragmentShader.replace(...$d).replace("#include <normal_fragment_begin>",RM).replace("#include <alphatest_fragment>",`
vec3 cn = normalize( cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ) );
vec2 tx = vMapUv * vec2( textureSize( map, 0 ) );
float lod = 0.5 * log2( max( dot( dFdx( tx ), dFdx( tx ) ), dot( dFdy( tx ), dFdy( tx ) ) ) );
diffuseColor.a *= 1.0 + max( 0.0, lod ) * ${t==="vegN"?"0.75":"0.3"}; // keep thin leaves solid far away
diffuseColor.a *= smoothstep( 0.08, 0.38, abs( dot( cn, normalize( vViewPosition ) ) ) ); // hide cards seen edge-on
#include <alphatest_fragment>`)},t)}let i=new un(n);if(t==="std")return rn(i,null,"std");let r=t==="plaster",a=Yd(r?"white_plaster_rough_01":"metal_plate_02");return rn(i,c=>{c.uniforms.tDet={value:r?this.T.plaster:this.T.metal},c.uniforms.uDet={value:new ke(.299*a[0]+.587*a[1]+.114*a[2],r?5:4)},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTp; varying vec3 vTn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTp = ( instanceMatrix * vec4( position, 1.0 ) ).xyz; vTn = normalize( mat3( instanceMatrix ) * normal );`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTp; varying vec3 vTn; uniform sampler2D tDet; uniform vec2 uDet;`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 bw = pow( abs( normalize( vTn ) ), vec3( 4.0 ) ); bw /= bw.x + bw.y + bw.z;
vec3 dt = texture2D( tDet, vTp.zy / uDet.y ).rgb * bw.x + texture2D( tDet, vTp.xz / uDet.y ).rgb * bw.y + texture2D( tDet, vTp.xy / uDet.y ).rgb * bw.z;
diffuseColor.rgb *= clamp( mix( 1.0, dot( dt, vec3( 0.299, 0.587, 0.114 ) ) / uDet.x, 0.85 ), 0.35, 1.5 );`)},"det")}dispose(){for(let e of this.all.values())e.dispose()}};function Hl(s,e){let t=new eo({map:s,vertexColors:!0,shininess:45,specular:4868682});return rn(t,n=>{n.uniforms.cPaint={value:new te(e.trim)},n.uniforms.cHull={value:new te(e.hull)},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cPaint; uniform vec3 cHull;`).replace("#include <map_fragment>",`#include <map_fragment>
float mx = max( diffuseColor.r, max( diffuseColor.g, diffuseColor.b ) ), mn = min( diffuseColor.r, min( diffuseColor.g, diffuseColor.b ) );
float trim = smoothstep( 0.35, 0.7, ( mx - mn ) / max( mx, 0.02 ) );
diffuseColor.rgb = mix( pow( vec3( dot( diffuseColor.rgb, vec3( 0.333 ) ) ), vec3( 0.8 ) ) * 2.1 * cHull, cPaint * mx * 2.0, trim );`).replace("#include <opaque_fragment>",`outgoingLight += uHazeSun * pow( 1.0 - max( dot( normalize( vViewPosition ), normal ), 0.0 ), 3.0 ) * 0.28;
#include <opaque_fragment>`)},"ship")}var pa={glass:[36,.16],tower:[48,.3],brick:[42,.27],open:[29,.2],dark:[42,.24],block:[42,.26],warm:[18,.36],stone:[18,.34]},f0=[...Object.keys(pa),...Object.keys(pa).map(s=>s+"_lit"),"pavers","street","concrete"],m0=["ac","ac2","antenna","dish","lamp","lantern","screens","tanks","kiosk","crate","cratelong","goods","capsule","pod","statue","parasol","awning","mast","blades"].map(s=>"prop_"+s),Zd=["#ff5a3c","#ffb02e","#38e0d0","#5aa9ff","#ff5fa2","#b8ff5a","#c58bff","#fff0c8"].map(s=>new te(s)),ls=new te,p0=new qe,CM=new Kt,PM=new F,IM=new F,LM=new gn,Gl=class{constructor(e){this.T=e,this.mats={};let t=vt.manifest.city,n=o=>.3*o[0]+.59*o[1]+.11*o[2];for(let o in pa){let l=new un({map:e["c_"+o],emissiveMap:e["c_"+o+"_lit"],emissive:16777215,vertexColors:!0}),h=n(t[o]);this.mats[o]=rn(l,u=>{u.uniforms.uNight=pt.uNight,u.uniforms.uGain={value:new ke(pa[o][1]/h,h)},u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float aSeed; varying float vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSeed = aSeed;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight; uniform vec2 uGain; varying float vSeed; float gls;`).replace("#include <map_fragment>",`#include <map_fragment>
gls = 1.0 - smoothstep( uGain.y * 0.25, uGain.y * 1.1, dot( diffuseColor.rgb, vec3( 0.3, 0.59, 0.11 ) ) ); // dark panes are glass
diffuseColor.rgb = min( diffuseColor.rgb * uGain.x, vec3( 0.95 ) );`).replace("#include <color_fragment>","diffuseColor.rgb *= mix( vColor.rgb, vec3( 0.75 ), gls * 0.8 );").replace("#include <emissivemap_fragment>",`vec4 em = texture2D( emissiveMap, vEmissiveMapUv );
totalEmissiveRadiance = em.rgb * smoothstep( vSeed * 0.55, vSeed * 0.55 + 0.4, uNight ) * 1.9; // each building wakes up at its own time`).replace("#include <opaque_fragment>",`{ // the sky mirrored in the windows
  vec3 wn = inverseTransformDirection( normal, viewMatrix ), vd = normalize( vFogDir ), rr = reflect( vd, wn );
  vec3 sk = mix( hazeColor( sRGBTransferEOTF( vec4( fogColor, 1.0 ) ).rgb, rr ), uZen, clamp( rr.y * 1.4, 0.0, 1.0 ) );
  outgoingLight += sk * gls * ( 0.16 + 0.84 * pow( 1.0 - max( dot( -vd, wn ), 0.0 ), 4.0 ) ) * 0.75;
}
#include <opaque_fragment>`)},"facade-"+o)}let i=(o,l,h,u,d)=>{let f=t[l],p=h/n(f),b=new un({map:o,vertexColors:!0,color:l==="roof"||l==="concrete"?new te(p,p,p):new te(h/f[0],h/f[1],h/f[2]).lerp(ls.setRGB(p,p,p),.25)});return d&&(b.polygonOffset=!0,b.polygonOffsetFactor=-d,b.polygonOffsetUnits=-d*2),rn(b,u?g=>{g.fragmentShader=g.fragmentShader.replace(...wo(u))}:null,"cflat-"+(u||""))};this.mats.roof=i(e.c_concrete,"concrete",.24),this.mats.pavers=i(e.c_pavers,"pavers",.3,"0.7",1),this.mats.street=i(e.c_street,"street",.13,"1.0",2);let r=(o,l,h)=>rn(new hn({vertexColors:!0,...o}),u=>{u.uniforms.uNight=pt.uNight,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float aSeed; varying float vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSeed = aSeed;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight; uniform float uTime; varying float vSeed;`).replace("#include <color_fragment>",`#include <color_fragment>
`+h)},l),a="float fl = step( 0.93, vSeed ) * step( 0.6, fract( sin( floor( uTime * 9.0 ) * 12.9 + vSeed * 90.0 ) * 437.5 ) ) * 0.6;";this.mats.glow=r({toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-10},"cglow","diffuseColor.rgb *= 0.45 + 0.75 * uNight;"),this.mats.sign=r({toneMapped:!1,transparent:!0,depthWrite:!1,alphaMap:e.c_icons,side:jt},"csign",a+"diffuseColor.rgb *= ( 0.7 + 0.7 * uNight ) * ( 1.0 - fl );"),this.mats.pool=r({toneMapped:!1,transparent:!0,depthWrite:!1,map:e.c_circle,blending:oi,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8},"cpool","diffuseColor.rgb *= diffuseColor.a * diffuseColor.a * uNight * 0.2; diffuseColor.a = 1.0;");let c=this.mats.pool.onBeforeCompile;this.mats.pool.onBeforeCompile=o=>{c(o),o.fragmentShader=o.fragmentShader.replace("#include <fog_fragment>","gl_FragColor.rgb *= exp( -length( vFogDir ) / 260.0 );")}}dispose(){for(let e in this.mats)this.mats[e].dispose()}},Qd=class{constructor(){this.b={}}part(e){return this.b[e]||(this.b[e]={p:[],n:[],u:[],c:[],s:[],i:[]})}quad(e,t,n,i,r,a){let c=this.part(e),o=c.p.length/3;for(let l=0;l<4;l++)c.p.push(t[l*3],t[l*3+1],t[l*3+2]),c.n.push(n[0],n[1],n[2]),c.u.push(i[l*2],i[l*2+1]),c.c.push(r.r,r.g,r.b),c.s.push(a);c.i.push(o,o+1,o+2,o,o+2,o+3)}wall(e,t,n,i,r,a,c,o,l,h,u,d=0,f=0){let p=Math.hypot(i-t,r-n),b=-(r-n)/p,g=(i-t)/p;this.quad(e,[t,a,n,i,a,r,i+d,c,r+f,t+d,c,n+f],[b,0,g],[l/o,a/o,(l+p)/o,a/o,(l+p)/o,c/o,l/o,c/o],h,u)}box(e,t,n,i,r,a,c,o,l,h,u){let d=Math.cos(o),f=Math.sin(o),p=(g,m)=>[t+g*d+m*f,i-g*f+m*d],b=[p(-r/2,c/2),p(r/2,c/2),p(r/2,-c/2),p(-r/2,-c/2)];for(let g=0;g<4;g++){let m=b[g],_=b[(g+1)%4];this.wall(e,m[0],m[1],_[0],_[1],n,n+a,l,0,h,u)}this.cap(e,b,n+a,h,u,l)}cap(e,t,n,i,r,a=8){let c=this.part(e),o=c.p.length/3;for(let[l,h]of t)c.p.push(l,n,h),c.n.push(0,1,0),c.u.push(l/a,h/a),c.c.push(i.r,i.g,i.b),c.s.push(r);for(let l=1;l<t.length-1;l++)c.i.push(o,o+l,o+l+1)}build(e,t,n){for(let i in this.b){let r=this.b[i],a=new ft;a.setAttribute("position",new gt(r.p,3)),a.setAttribute("normal",new gt(r.n,3)),a.setAttribute("uv",new gt(r.u,2)),a.setAttribute("color",new gt(r.c,3)),a.setAttribute("aSeed",new gt(r.s,1)),a.setIndex(r.i),a.computeBoundingSphere();let c=new ct(a,e.mats[i]),o=/glow|sign|pool|pavers|street/.test(i);c.castShadow=n&&!o,c.receiveShadow=n&&!/glow|sign|pool/.test(i),/sign|pool/.test(i)&&(c.renderOrder=3),c.matrixAutoUpdate=!1,t.add(c)}}};function*g0(s,e,t,n){let i=s.road,r=s.planet.town,a=Zn(e.seed),c=s.kit,o=new Qd,l=new Map,h=[],u=i.x[e.i0],d=i.z[e.i0],f=e.city,p=(I,P)=>I+a()*(P-I),b=I=>I[Math.floor(a()*I.length)],g=new te(r.tint),m=(e.i0+e.i1)/2,_=s.opts.shadows,y=(I,P)=>{let V=Math.max(e.i0,Math.min(e.i1-1,I)),L=Math.floor(V),W=V-L,q=i.hd[L]+(i.hd[L+1]-i.hd[L])*W;return{x:i.x[L]+(i.x[L+1]-i.x[L])*W+Math.cos(q)*P,z:i.z[L]+(i.z[L+1]-i.z[L])*W+Math.sin(q)*P,y:i.y[L]+(i.y[L+1]-i.y[L])*W-.15,h:q}},v=(I,P,V,L,W,q,re={})=>{let ie=s.models[I];if(!ie)return;let z=q/Math.max(.01,ie.size.y);l.has(I)||l.set(I,[]),l.get(I).push({x:P,y:V,z:L,s:z,yaw:W,b:.88+a()*.2}),re.r&&t.colliders.push({x:P,z:L,r:re.r})},S=(I,P,V)=>{for(let W of h)if(Math.hypot(W.x-I,W.z-P)<W.r+V)return!1;let L=i.nearest(I,P);return L.i<0||L.d>V+xi+6},T=I=>{let P=g.clone().multiplyScalar(p(.8,1.1));return P.offsetHSL(p(-.02,.02),p(-.05,.06),0),I==="glass"?P.lerp(ls.set("#bcd4e6"),.4):P},x=(I,P,V,L,W,q,re,ie={})=>{let z=ie.k||b(q>60?["tower","glass","brick","block","dark","glass","open"]:["brick","warm","stone","block","open","tower"]),Z=pa[z][0],oe=T(z),_e=a(),ae=g.clone().multiplyScalar(p(.7,1)),Re=b(Zd),We=ie.kind||b(q>50?["box","box","oct","round","step","blade"]:["box","box","oct","step","round"]),me=We==="round"?20:We==="oct"||We==="blade"?8:4,ye=We==="step"?3+Math.floor(a()*2):q>70?2:1,Ue=Math.cos(re),Ae=Math.sin(re),Ke=et=>{let Ve=[],ce=L/2*et,at=W/2*et;if(me===4)Ve.push([-ce,at],[ce,at],[ce,-at],[-ce,-at]);else if(me===8){let we=Math.min(ce,at)*.45;Ve.push([-ce+we,at],[ce-we,at],[ce,at-we],[ce,-at+we],[ce-we,-at],[-ce+we,-at],[-ce,-at+we],[-ce,at-we])}else for(let we=0;we<me;we++){let Oe=-(we/me)*Math.PI*2+Math.PI/2+Math.PI/me;Ve.push([Math.cos(Oe)*ce,Math.sin(Oe)*at])}return Ve.map(([we,Oe])=>[I+we*Ue+Oe*Ae-u,P-we*Ae+Oe*Ue-d])},lt=f?5.4:4,tt=Ke(1.05),Ye=p(0,40);for(let et=0;et<tt.length;et++){let Ve=tt[et],ce=tt[(et+1)%tt.length];o.wall("roof",Ve[0],Ve[1],ce[0],ce[1],V-16,V+.6,6,Ye,ae,_e),o.wall("open",Ve[0],Ve[1],ce[0],ce[1],V+.6,V+lt,pa.open[0]*1.25,Ye,oe,_e*.3),Ye+=Math.hypot(ce[0]-Ve[0],ce[1]-Ve[1])}o.cap("roof",tt,V+lt,ae,_e);let ht=V+lt,bt=1,kt=V+q;for(let et=0;et<ye;et++){let Ve=et===ye-1?kt:ht+(kt-ht)*p(.4,.66),ce=We==="blade"?.72:1;tt=Ke(bt);let at=Ke(bt*ce);Ye=p(0,40);for(let we=0;we<tt.length;we++){let Oe=tt[we],R=tt[(we+1)%tt.length],M=at[we],X=at[(we+1)%tt.length],le=Math.hypot(R[0]-Oe[0],R[1]-Oe[1]),ne=-(R[1]-Oe[1])/le,de=(R[0]-Oe[0])/le;o.quad(z,[Oe[0],ht,Oe[1],R[0],ht,R[1],X[0],Ve,X[1],M[0],Ve,M[1]],[ne,0,de],[Ye/Z,ht/Z,(Ye+le)/Z,ht/Z,(Ye+le)/Z,Ve/Z,Ye/Z,Ve/Z],oe,_e);let fe=ne*.25,$=de*.25;o.wall("roof",M[0]+fe,M[1]+$,X[0]+fe,X[1]+$,Ve-.3,Ve+1,6,Ye,ae,_e),q>26&&_e>.45&&o.wall("glow",M[0]+fe*1.6,M[1]+$*1.6,X[0]+fe*1.6,X[1]+$*1.6,Ve+.55,Ve+.85,6,0,Re,_e),Ye+=le}o.cap("roof",at,Ve+.1,ae,_e),ht=Ve,bt*=p(.62,.84)}let fn=(et,Ve)=>I+(et*Ue+Ve*Ae),pn=(et,Ve)=>P+(-et*Ae+Ve*Ue),B=L*.28*(ye>1?.6:1),Qt=W*.28*(ye>1?.6:1);q>45?v("prop_antenna",fn(0,0),kt,pn(0,0),re,p(9,24)):a()<.4&&v("prop_dish",fn(B,0),kt,pn(B,0),p(0,6),p(2,4));for(let et=0;et<3;et++)a()<.6&&v(b(["prop_ac","prop_ac2","prop_tanks","prop_ac"]),fn(p(-B,B),p(-Qt,Qt)),kt+.1,pn(p(-B,B),p(-Qt,Qt)),re+Math.floor(a()*4)*1.57,p(1.5,2.8));return q>60&&t.beacons.push([I,kt+(q>45?14:2),P]),ie.front&&a()<.4&&t.vents.push([fn(B,Qt),kt+1,pn(B,Qt),1]),{neon:Re,W:L,D:W,c:Ue,s:Ae}},w=(I,P,V,L,W,q,re,ie)=>{let z=-Math.cos(re)*q,Z=-Math.sin(re)*q,oe=Math.sin(re),_e=-Math.cos(re),ae=(We,me,ye,Ue,Ae,Ke,lt,tt,Ye)=>{let ht=lt%4/4,bt=1-(Math.floor(lt/4)+1)/4;o.quad("sign",[We-Ue*Ke,me-Ke,ye-Ae*Ke,We+Ue*Ke,me-Ke,ye+Ae*Ke,We+Ue*Ke,me+Ke,ye+Ae*Ke,We-Ue*Ke,me+Ke,ye-Ae*Ke],[0,1,0],[ht,bt,ht+.25,bt,ht+.25,bt+.25,ht,bt+.25],tt,Ye)},Re=ls.setRGB(.09,.09,.11).clone();if(a()<.62){let We=2+Math.floor(a()*3),me=p(.9,1.3),ye=p(-.35,.35)*L,Ue=I+z*(W/2+1.9)+oe*ye-u,Ae=P+Z*(W/2+1.9)+_e*ye-d,Ke=V+p(6.4,8.5),lt=We*me*2+.5,tt=a();o.box("roof",Ue,Ke,Ae,.3,lt,me*2+.5,Math.atan2(z,Z),6,Re,0),o.box("roof",Ue-z*1.2,Ke+lt*.7,Ae-Z*1.2,.12,.12,2,Math.atan2(z,Z),6,Re,0);for(let Ye=0;Ye<We;Ye++)for(let ht of[-1,1])ae(Ue+oe*.2*ht,Ke+lt-.25-me-Ye*me*2,Ae+_e*.2*ht,z*ht,Z*ht,me*.86,Math.floor(a()*16),Ye?ie:b(Zd),tt)}for(let We=0;We<2;We++)if(a()<.75){let me=(We-.5)*L*.5,ye=p(.7,1),Ue=I+z*(W/2*1.05+.35)+oe*me-u,Ae=P+Z*(W/2*1.05+.35)+_e*me-d,Ke=b(Zd),lt=a(),tt=2+Math.floor(a()*2);o.box("roof",Ue,V+4.2,Ae,tt*ye*2+.6,ye*2+.2,.25,Math.atan2(z,Z),6,Re,0);for(let ht=0;ht<tt;ht++)ae(Ue+z*.2+oe*(ht-(tt-1)/2)*ye*2,V+4.3+ye,Ae+Z*.2+_e*(ht-(tt-1)/2)*ye*2,oe*-q,_e*-q,ye*.8,Math.floor(a()*16),Ke,lt);let Ye=[Ue+z*1.6,Ae+Z*1.6];N(Ye[0],V+.24,Ye[1],5,ls.copy(Ke).multiplyScalar(.7))}},N=(I,P,V,L,W)=>o.quad("pool",[I-L,P,V+L,I+L,P,V+L,I+L,P,V-L,I-L,P,V-L],[0,1,0],[0,0,1,0,1,1,0,1],W,0),C=(I,P,V,L,W,q,re,ie=e.i0+6,z=e.i1-6,Z=!1)=>{for(let oe=ie;oe<z;oe++){let _e=Z?15+(V-15)*Math.min(1,i.wide[oe]/60):V,ae=Z?15+(V-15)*Math.min(1,i.wide[oe+1]/60):V;for(let Re of[-1,1]){let We=y(oe,P*Re),me=y(oe,_e*Re),ye=y(oe+1,P*Re),Ue=y(oe+1,ae*Re),Ae=(oe-ie)*_t/q,Ke=(oe+1-ie)*_t/q,lt=[We.x-u,We.y+L,We.z-d],tt=[me.x-u,me.y+W,me.z-d],Ye=[Ue.x-u,Ue.y+W,Ue.z-d],ht=[ye.x-u,ye.y+L,ye.z-d],bt=P*Re/q,kt=_e*Re/q;Re>0?o.quad(I,[...lt,...tt,...Ye,...ht],[0,1,0],[bt,Ae,kt,Ae,kt,Ke,bt,Ke],re,0):o.quad(I,[...tt,...lt,...ht,...Ye],[0,1,0],[kt,Ae,bt,Ae,bt,Ke,kt,Ke],re,0)}}},k=g.clone().multiplyScalar(.95),O=new te(s.planet.marker),H=f?62:38;C("street",0,8.2,.2,.2,9,k),C("pavers",8.2,8.22,.2,.36,5,k),C("pavers",8.22,14.5,.36,.36,5,k),yield,C("pavers",14.5,H,.36,.3,7,k.clone().multiplyScalar(.86),e.i0+6,e.i1-6,!0),C("glow",6.45,6.68,.27,.27,9,O),yield;for(let I=e.i0+8;I<e.i1-8;I+=3){let P=y(I,0);o.box("glow",P.x-u,P.y+.2,P.z-d,.2,.07,4,-P.h,6,ls.setRGB(.75,.72,.62),0)}let A=new te("#ffc98a");for(let I=e.i0+10,P=0;I<e.i1-9;I+=f?6:9,P++)for(let V of[-1,1]){let L=y(I+(V>0?3:0),9.1*V);v("prop_lamp",L.x,L.y+.3,L.z,-L.h,7.4,{r:.35});for(let W of[-1.4,1.4]){let q=y(I+(V>0?3:0),(9.1+W)*V);N(q.x-u,q.y+(W<0?.24:.4),q.z-d,8,ls.copy(A).multiplyScalar(.62))}if(r.plants&&a()<.7){let W=y(I+(V>0?3:0)+(f?3:4),12.9*V),q=b(r.plants);v(q,W.x,W.y+.35,W.z,p(0,6),/lucida/.test(q)?1.9:p(4.2,6.5))}(P&31)===31&&(yield)}yield;let G=(I,P,V)=>{let L=y(I,24*P),W=Math.max(3,Math.round(V/6));h.push({x:L.x,z:L.z,r:9}),v(a()<.6?"prop_statue":"prop_pod",L.x,L.y+.35,L.z,p(0,6),p(5,7),{r:2}),N(L.x-u,L.y+.42,L.z-d,11,ls.copy(A).multiplyScalar(.8));for(let q=0;q<W;q++){let re=(q/(W-1)-.5)*V*.85/_t,ie=y(I+re,16.4*P);v("prop_awning",ie.x,ie.y+.35,ie.z,-ie.h+Math.PI/2,2.9),v(b(["prop_goods","prop_crate","prop_cratelong","prop_capsule"]),ie.x+p(-1,1),ie.y+.35,ie.z+p(-1,1),p(0,6),p(.9,1.3));let z=y(I+re+.6,15.6*P);v("prop_lantern",z.x,z.y+.35,z.z,0,.8),t.spots.push({i:I+re,off:14.4*P,face:P,n:1+Math.floor(a()*2)})}for(let q=0;q<3;q++){let re=y(I+p(-.4,.4)*V/_t,p(19,30)*P);v("prop_parasol",re.x,re.y+.35,re.z,0,2.6),t.spots.push({i:I+(a()-.5)*V/_t,off:p(20,29)*P,face:0,n:2+Math.floor(a()*2)})}};if(f){let I=V=>Math.pow(Math.max(0,Math.sin(Math.PI*(V-e.i0)/(e.i1-e.i0))),.9),P=[[26,14,20,12,34,1],[58,22,32,34,110,1],[100,26,40,60,215,1],[152,28,44,40,150,.6],[212,26,40,24,90,.4]];for(let V of[-1,1])for(let L=0;L<P.length;L++){let[W,q,re,ie,z,Z]=P[L],oe=e.i0+(L?26:13),_e=0;for(;oe<e.i1-(L?28:14);){let ae=p(q,re),Re=L?p(q,re):p(15,19),We=I(oe),me=(ae+(L?p(5,12):p(1.5,5)))/_t;if(L===0&&_e>95){_e=0;let Ae=p(26,36);G(oe+Ae/2/_t,V,Ae),oe+=Ae/_t+1,yield;continue}oe+=me/2,_e+=ae;let ye=y(oe,(W+p(-3,3)*(L?1:.3))*V),Ue=Math.hypot(ae,Re)*.42;if(a()<Z&&S(ye.x,ye.z,Ue)){h.push({x:ye.x,z:ye.z,r:Ue});let Ae=(ie+(z-ie)*Math.pow(a(),L>1?1.5:1.1)*(.25+.75*We))*(.55+.45*We)+(L?0:3),Ke=L>1?Math.min(ye.y,s.groundAt(ye.x,ye.z)):ye.y+.3,lt=x(ye.x,ye.z,Ke,ae,Re,Ae,-ye.h+Math.PI/2*0,{front:L===0});L===0&&w(ye.x,ye.z,ye.y+.3,Re,ae,V,ye.h,lt.neon);for(let tt of[-.3,0,.3])t.colliders.push({x:ye.x+Math.sin(ye.h)*ae*tt,z:ye.z-Math.cos(ye.h)*ae*tt,r:Math.min(ae,Re)*.5})}oe+=me/2,yield}}for(let V=0;V<14;V++){let L=a()<.5?-1:1,W=y(p(e.i0+12,e.i1-12),11.6*L);v(b(["prop_kiosk","prop_screens","prop_crate","prop_capsule"]),W.x,W.y+.35,W.z,p(0,6),p(1.6,3))}}else{let P=m+p(-14,14),V=a()<.5?-1:1;G(P,V,30);for(let L=e.i0+16;L<e.i1-14;L+=p(5,7))for(let W of[-1,1]){if(W===V&&Math.abs(L-P)<8||a()<.1)continue;let q=a()<.45,re=(q?p(44,58):p(24,27))*W,ie=y(L,re);if(a()<.3){let z=p(12,17);if(S(ie.x,ie.z,z*.6)){h.push({x:ie.x,z:ie.z,r:z*.6});let Z=x(ie.x,ie.z,ie.y+.3,z,z*p(.8,1),p(8,17),-ie.h,{front:!0});q||w(ie.x,ie.z,ie.y+.3,z,z,W,ie.h,Z.neon),t.colliders.push({x:ie.x,z:ie.z,r:z*.55})}}else{let z=b(r.houses),Z=s.models[z],oe=(z.startsWith("kenney")?8:z==="qs_base_large"||z==="qs_building_l"?8.5:6.8)*p(.9,1.25);if(!Z)continue;let _e=.42*Math.max(Z.size.x,Z.size.z)*oe/Z.size.y;if(!S(ie.x,ie.z,_e))continue;h.push({x:ie.x,z:ie.z,r:_e}),v(z,ie.x,ie.y+.2,ie.z,-ie.h+(W>0?-Math.PI/2:Math.PI/2),oe,{r:_e}),a()<.5&&t.vents.push([ie.x,ie.y+oe,ie.z,.8]);let ae=y(L+1.4,re-W*(_e+1));v("prop_lantern",ae.x,ae.y+.35,ae.z,0,1.1),N(ae.x-u,ae.y+.42,ae.z-d,4.5,ls.copy(A).multiplyScalar(.7))}if(a()<.35&&r.parked){let z=y(L+2.5,11.4*W),Z=b(r.parked),oe=s.models[Z];oe&&v(Z,z.x,z.y+.6,z.z,-z.h+(a()<.5?Math.PI:0),oe.size.y*(6/Math.max(oe.size.x,oe.size.z)))}yield}}if(e.port){let I=a()<.5?-1:1,P=y(e.i0+8,46*I),V=b(r.port.slice(1)),L=s.models[V];L&&S(P.x,P.z,14)&&(v(r.port[0],P.x+Math.cos(P.h)*26*I,P.y,P.z+Math.sin(P.h)*26*I,-P.h,13,{r:13}),v(V,P.x,P.y+1.6,P.z,-P.h+.6,L.size.y*(24/Math.max(L.size.x,L.size.z)),{r:9}),t.vents.push([P.x+6,P.y+1,P.z,.7],[P.x-6,P.y+1,P.z+4,.7]))}for(let I=0;I<(f?5:7);I++){let P=I&1?1:-1,V=I<3?e.i0-4-I*9:e.i1+4+(I-3)*9,L=Math.max(2,Math.min(i.count-3,Math.round(V))),W=p(70,150)*P,q=i.x[L]+Math.cos(i.hd[L])*W,re=i.z[L]+Math.sin(i.hd[L])*W,ie=s.groundAt(q,re);if(s.planet.terrain.water&&ie<s.planet.terrain.level+1.5||i.nearest(q,re).d<40)continue;let z=p(24,34);v("prop_mast",q,ie-.5,re,0,z),t.colliders.push({x:q,z:re,r:1.5}),t.turbines.push({x:q,y:ie-.5+z*.965,z:re,H:z,sp:p(.7,1.3)*(a()<.5?1:-1),ph:p(0,6)})}yield;for(let I of[e.i0+4,e.i1-4]){let P=y(I,0);v(r.gate,P.x,P.y-10.6,P.z,Math.PI-P.h,32);for(let V of[-1,1]){let L=y(I,V*10.4);t.colliders.push({x:L.x,z:L.z,r:2})}}o.build(c,t.far,_),yield;for(let[I,P]of l){let V=/prop_(?!antenna|mast)|^v_/.test(I);n(V?t.near:t.far,s.models[I],P,I.startsWith("v_")?{bright:1.7}:{tint:/^(prop|ship)/.test(I)?"#ffffff":r.tint},u,d,"mid"),yield}}var Vl=class{constructor(e,t,n,i,r,a){this.w=e,this.t=t,this.ox=i,this.oz=r;let c=Zn(t.seed+5),o=(p,b)=>p+c()*(b-p),l=e.planet.traffic.filter(p=>e.models[p]).slice(0,3);this.sets=[],this.all=[];let h=Math.round((t.city?54:8)*Math.min(1.2,e.opts.density*.75)),u=t.city?[[-42,24],[42,28],[-42,44],[42,50],[-79,62],[79,70],[0,86],[-126,96],[126,104]]:[[-34,30],[34,36]];for(let p=0;p<h;p++){let b=u[p%u.length],g=p%u.length&1?1:-1;this.all.push({k:Math.floor(c()*l.length),s:o(t.i0-20,t.i1+20),off:b[0]+o(-3,3),y:b[1]+o(-2.5,2.5),dir:g,v:o(13,26),ph:o(0,6),len:o(5,8.5)})}l.forEach((p,b)=>{let g=this.all.filter(y=>y.k===b),m=e.models[p];if(!g.length)return;let _=1/Math.max(m.size.x,m.size.z);this.sets.push({list:g,sc:_,ims:m.parts.map(y=>{let v=new Gn(y.geometry,e.bank.get(y),g.length);return v.userData.shared=!0,v.frustumCulled=!1,g.forEach((S,T)=>v.setColorAt(T,ls.setHSL(c(),.18,.72))),n.add(v),v})})});let d=new ft,f=[];for(let p of this.all)f.push(1,.92,.75,1,.16,.1);this.pos=new Float32Array(this.all.length*6),d.setAttribute("position",new Ge(this.pos,3)),d.setAttribute("color",new gt(f,3)),this.dots=new Ai(d,new Es({size:3.4,map:a,vertexColors:!0,transparent:!0,depthWrite:!1,blending:oi,fog:!1,toneMapped:!1})),this.dots.frustumCulled=!1,n.add(this.dots),this._p={}}update(e,t){let n=this.w.road,i=this.t,r=Math.max(2,i.i0-24),a=Math.min(n.count-4,i.i1+24),c=0;this.dots.material.opacity=.35+.65*pt.uNight.value;for(let o of this.sets)o.list.forEach((l,h)=>{l.s+=l.dir*l.v*e/_t,l.s>a&&(l.s=r),l.s<r&&(l.s=a);let u=n.pointAt(l.s,this._p),d=Math.min(1,Math.min(l.s-r,a-l.s)/8),f=u.x+Math.cos(u.h)*l.off-this.ox,p=u.z+Math.sin(u.h)*l.off-this.oz,b=u.y+l.y+Math.sin(t*.8+l.ph)*.6,g=-u.h+(l.dir>0?Math.PI:0),m=Math.max(.001,l.len*o.sc*d);p0.compose(PM.set(f,b,p),CM.setFromEuler(LM.set(0,g,0)),IM.set(m,m,m));for(let S of o.ims)S.setMatrixAt(h,p0);let _=Math.sin(u.h)*l.dir*l.len*.5,y=-Math.cos(u.h)*l.dir*l.len*.5,v=this.pos;d<.3?v.fill(-9999,c,c+6):(v[c]=f+_,v[c+1]=b+.4,v[c+2]=p+y,v[c+3]=f-_,v[c+4]=b+.4,v[c+5]=p-y),c+=6});for(let o of this.sets)for(let l of o.ims)l.instanceMatrix.needsUpdate=!0;this.dots.geometry.attributes.position.needsUpdate=!0}dispose(){this.dots.geometry.dispose(),this.dots.material.dispose()}};var tf=(...s)=>s.map(e=>"ship_"+e),ma=tf("striker","dispatcher","executioner","challenger"),To=tf("insurgent","imperial"),Ao=tf("zenith","omen","bob","challenger","imperial"),_n=(...s)=>s.map(e=>"ph_"+e),Ht=(...s)=>s.map(e=>"v_"+e),ef=["qs_house_cylinder","qs_house_single","qs_base_large","qs_building_l","qs_geodesicdome","qs_house_long"],b0=["kenney_hangar-rounda","kenney_hangar-roundb","kenney_hangar-largea","kenney_hangar-smalla"],DM=["kenney_barrels","kenney_machine-barrellarge","qs_roof_antenna","kenney_machine-generator","qs_roof_radar","qs_solarpanel_structure","kenney_satellitedish"],Ln=[{id:"tashari",name:"Tashari",kind:"Canyon desert",blurb:"Honey-coloured dunes, boulder fields and quiver trees under two pale moons.",skies:{dawn:"qwantani_sunrise",day:"kloofendal_48d_partly_cloudy",sunset:"qwantani_sunset",night:"qwantani_night"},skyTint:"#ffffff",moons:[{az:-.5,el:.27,deg:12,tint:"#f3e3cf"},{az:-.14,el:.5,deg:4,tint:"#d8c4e0"}],mist:[.005,18],terrain:{shape:"desert",water:null},tex:{g1:"sand_01",g2:"rocks_ground_05",rock:"cliff_side",road:"rocky_trail_02"},tint:{g1:"#dcb58a",g2:"#cda27c",rock:"#c48d66",road:"#b7906f"},scale:{g1:9,g2:11,rock:34,road:8},rockSlope:[.24,.42],g2Mix:[.5,.66],palette:{__id:"sand",metal:"#ecdfc8",metalDark:"#b9a888",metalRed:"#c06a3a",dark:"#5d5043"},props:[{m:_n("namaqualand_cliff_01","namaqualand_cliff_02","mountainside"),layer:"far",density:5,h:[14,44],clear:34,collide:.36,col:"#cf8f60",sink:.18,accept:s=>.35+s},{m:_n("namaqualand_boulder_02","namaqualand_boulder_03","namaqualand_boulder_04","namaqualand_boulder_06"),layer:"mid",density:80,h:[1.6,7.5],clear:12,collide:.4,col:"#d39a6a",sink:.12,groups:3},{m:_n("pebble_a","pebble_b"),layer:"mid",density:170,h:[.7,2.6],clear:11,collide:.36,col:"#d39a6a",sink:.2,groups:4},{m:Ht("quiver_a","quiver_b"),layer:"mid",density:150,h:[4,9.5],clear:11,collide:.1,bright:1.7,groups:3},{m:Ht("dryg_a","dryg_b"),layer:"near",density:4500,verge:13,reach:42,h:[.35,.95],clear:7.8,bright:2.1,accept:(s,e)=>e},{m:Ht("shrub_a","lucida","succulent"),layer:"near",density:1500,verge:3,reach:44,h:[.4,1.3],clear:8.8,bright:1.7,accept:(s,e)=>e},{m:_n("namaqualand_stones_01_1"),layer:"near",density:600,verge:1.4,h:[.12,.5],clear:8.2,col:"#d8a273"},{m:_n("pebble_a","pebble_b","pebble_c"),layer:"near",density:2600,verge:6,reach:46,h:[.1,.9],clear:8,col:"#cf9a6c",sink:.2,accept:(s,e)=>.25+e},{m:Ht("lucida","shrub_a"),layer:"mid",density:420,h:[.9,2.4],clear:11,bright:1.6,groups:5},{m:["qs_roof_antenna"],layer:"mid",density:1,h:[6,9],clear:18,collide:.15,tint:"#efe4d0",groups:2}],town:{names:["Dunerest","Kessa Wells","Old Varn","Sandreach","Tibra Flats","Mirro Station","Hallowspring"],houses:[...ef,"kenney_hangar-rounda","kenney_hangar-roundb"],tint:"#fff0d8",plants:Ht("quiver_b","lucida")},grass:{key:"v_dryg_b",col:"#cda66c",h:[.35,.95],n:.42,min:.02,bare:.5},traffic:ma,trucks:To,ships:Ao,weather:"dust",kick:"#edc794",marker:"#ffc069",roadGlow:null},{id:"verdaan",name:"Verdaan",kind:"Forest moon",blurb:"Tall firs, ferny verges and quiet lakes, with a huge neighbour world overhead.",skies:{dawn:"belfast_sunset",day:"sunflowers",sunset:"qwantani_sunset",night:"qwantani_night"},skyTint:"#ffffff",moons:[{az:-.42,el:.25,deg:21,tint:"#bcd6e6"}],mist:[.011,15],terrain:{shape:"forest",water:"water",level:0},tex:{g1:"sparse_grass",g2:"leafy_grass",rock:"aerial_rocks_02",road:"stony_dirt_path"},tint:{g1:"#76914c",g2:"#8d9f5c",rock:"#8c8d80",road:"#a08b6e"},scale:{g1:8,g2:9,rock:26,road:7},rockSlope:[.36,.55],g2Mix:[.44,.64],forestFar:"#4b673f",palette:{__id:"forest",metal:"#ded6bb",metalDark:"#8f8a72",metalRed:"#a8683c",dark:"#45453a"},props:[{m:Ht("fir_a","fir_b","firsap_a"),layer:"far",density:3e3,h:[11,34],clear:13,collide:.05,bright:1.7,accept:s=>s*s,sink:.015},{m:Ht("island_a","treesmall","jacaranda"),layer:"mid",density:420,h:[7,16],clear:13,collide:.06,bright:1.75,accept:s=>1.05-s*.8},{m:Ht("firsap_b","firsap_a"),layer:"mid",density:600,verge:.5,reach:40,h:[2,6],clear:11,bright:1.4,accept:s=>.15+.7*s},{m:Ht("grass_b","dryg_b"),layer:"near",density:5e3,verge:26,h:[.4,.9],clear:8,bright:3.4},{m:Ht("fern_a","fern_b"),layer:"near",density:2500,verge:3,h:[.5,1.2],clear:8.8,bright:1.9,accept:(s,e)=>s*.6+e*.6},{m:Ht("shrub_b","lucida"),layer:"near",density:900,verge:2.5,h:[.5,1.2],clear:8.8,bright:1.4,accept:(s,e)=>e},{m:_n("pebble_b","pebble_c"),layer:"near",density:1500,verge:2.5,reach:46,h:[.12,.8],clear:8,col:"#8d8c78",sink:.2,accept:(s,e)=>.25+e},{m:Ht("shrub_b","treesmall"),layer:"mid",density:420,h:[1.4,4],clear:11,bright:1.5,groups:3},{m:Ht("branch"),layer:"near",density:900,verge:.8,h:[.3,.7],clear:9,bright:1.6,accept:s=>s},{m:_n("rock_moss_set_01_1","rock_moss_set_01_3","rock_face_02"),layer:"mid",density:60,h:[.8,4],clear:11,collide:.4,col:"#8b8d74",sink:.15},{m:_n("dead_tree_trunk_02"),layer:"mid",density:22,h:[.6,1.2],clear:11,col:"#8a745a"}],town:{names:["Fernhollow","Canopy Rest","Mosswatch","Lowroot","Greenmere"],houses:[...ef,"kenney_hangar-roundglass"],tint:"#f4ecd6",plants:Ht("treesmall","firsap_a")},grass:{key:"v_grass_b",col:"#6f8a48",h:[.35,.95],n:1,min:.45,bare:.12},traffic:ma,trucks:To,ships:Ao,weather:"spores",kick:"#c9bd94",marker:"#ffe09a",roadGlow:null},{id:"kryos",name:"Kryos",kind:"Snow world",blurb:"Fresh snow, frozen lakes and dark firs beneath long blue peaks.",skies:{dawn:"rosendal_park_sunset",day:"kloofendal_43d_clear",sunset:"qwantani_dusk_2",night:"qwantani_night"},skyTint:"#ffffff",moons:[{az:-.5,el:.38,deg:11,tint:"#dbe8ff"},{az:.2,el:.56,deg:4.5,tint:"#ffd9cf"}],mist:[.007,13],terrain:{shape:"ice",water:"ice",level:0},tex:{g1:"snow_02",g2:"snow_01",rock:"rock_boulder_dry",road:"rocky_terrain_02"},tint:{g1:"#e9eff8",g2:"#dde7f4",rock:"#8a95a6",road:"#a9b3c2"},scale:{g1:11,g2:10,rock:32,road:9},rockSlope:[.4,.58],g2Mix:[.45,.65],palette:{__id:"ice",metal:"#eef2f6",metalDark:"#b8c2cc",metalRed:"#e0623a",dark:"#4a5058"},props:[{m:Ht("fir_a","firsap_a","firsap_b"),layer:"far",density:1450,h:[6,24],clear:12,collide:.05,bright:2.1,frost:.6,accept:s=>1-s*.75,sink:.02},{m:_n("moon_rock_02","moon_rock_03","moon_rock_05","rock_face_01"),layer:"mid",density:60,h:[1,7],clear:12,collide:.4,col:"#b4bfcd",sink:.2},{m:_n("pebble_b","pebble_c"),layer:"near",density:2200,verge:4,reach:46,h:[.12,.9],clear:8,col:"#b9c3d0",sink:.2,accept:(s,e)=>.25+e},{m:_n("mountainside","namaqualand_cliff_01"),layer:"far",density:2.2,h:[16,46],clear:40,collide:.36,col:"#93a0b2",sink:.2},{m:Ht("firsap_b"),layer:"near",density:900,verge:.8,h:[.7,2.2],clear:10,bright:2.1,frost:.55}],town:{names:["Frostgate","Icehold","Whiteshelf","Polar Seven","Glimmerbase"],houses:[...b0,"kenney_hangar-roundglass","qs_geodesicdome","qs_base_large"],tint:"#ffffff",plants:Ht("firsap_a","firsap_b")},grass:{key:"v_dryg_a",col:"#c3ccd6",sat:.12,h:[.25,.6],n:.3,min:0,bare:.55},traffic:ma,trucks:To,ships:Ao,weather:"snow",kick:"#f6faff",marker:"#8fdcff",roadGlow:"#4fc8ff"},{id:"ashfall",name:"Ashfall",kind:"Ember world",blurb:"Dark basalt and slow orange rivers under a warm, smoky sky.",skies:{dawn:"belfast_sunset",day:"rosendal_park_sunset",sunset:"wasteland_clouds",night:"qwantani_night"},skyTint:"#ffd0b4",skyTints:{sunset:"#ffd9cc"},haze:.85,moons:[{az:-.45,el:.36,deg:15,tint:"#e8a07c"}],mist:[.006,15],terrain:{shape:"volcanic",water:"lava",level:-7},tex:{g1:"burned_ground_01",g2:"seaside_rock",rock:"dark_rock_02",road:"dark_rock",lava:"cracked_red_ground"},tint:{g1:"#75645b",g2:"#665a55",rock:"#6d5c55",road:"#57504e"},scale:{g1:10,g2:14,rock:24,road:9},rockSlope:[.3,.5],g2Mix:[.4,.6],lavaGlow:!0,palette:{__id:"ash",metal:"#b5aea6",metalDark:"#7a746e",metalRed:"#e0702e",dark:"#3a3432"},props:[{m:_n("rock_07","rock_09","stone_01","namaqualand_boulder_05"),layer:"mid",density:150,h:[.8,6],clear:12,collide:.4,col:"#6d5b53",sink:.12,groups:2},{m:_n("mountainside","namaqualand_cliff_01","namaqualand_cliff_02"),layer:"far",density:7,h:[14,48],clear:34,collide:.36,col:"#5f4f49",sink:.18},{m:_n("pebble_a","pebble_c"),layer:"near",density:3400,verge:7,reach:46,h:[.12,1.1],clear:8,col:"#675750",sink:.2,accept:(s,e)=>.25+e},{m:Ht("dryg_a","shrub_a"),layer:"near",density:2500,verge:7,h:[.35,.95],clear:8,bright:1.7,accept:(s,e)=>e},{m:Ht("quiver_a"),layer:"mid",density:26,h:[4,8],clear:12,collide:.1,bright:1.1}],town:{names:["Cinderworks","Forge Nine","Slagport","Emberline","Basalt Yard"],houses:[...b0,"kenney_structure-closed","qs_base_large"],tint:"#efe2d8",plants:Ht("quiver_a")},grass:{key:"v_dryg_a",col:"#8a6a50",h:[.3,.75],n:.35,min:0,bare:.52},traffic:ma,trucks:To,ships:Ao,weather:"ash",kick:"#8d7a70",marker:"#ff9a4a",roadGlow:"#ff6a1a"},{id:"saltreach",name:"Coralline",kind:"Pink flats",blurb:"Endless rose-coloured flats, wind-carved stones and candy skies.",skies:{dawn:"qwantani_dawn",day:"wasteland_clouds",sunset:"qwantani_dusk_2",night:"qwantani_night"},skyTint:"#fff4f6",moons:[{az:-.4,el:.3,deg:18,tint:"#ffd3dc"},{az:-.02,el:.5,deg:5,tint:"#c9e6e6"}],mist:[.007,11],terrain:{shape:"salt",water:null},tex:{g1:"mud_cracked_dry_03",g2:"dry_ground_01",rock:"rock_boulder_dry",road:"sand_03"},tint:{g1:"#e8b9b4",g2:"#d99f9b",rock:"#b98a90",road:"#c99a8c"},scale:{g1:8,g2:12,rock:34,road:7},rockSlope:[.3,.5],g2Mix:[.5,.7],palette:{__id:"salt",metal:"#f0ece6",metalDark:"#b4aeaa",metalRed:"#3a9a94",dark:"#4a4648"},props:[{m:_n("moon_rock_02","moon_rock_03","moon_rock_05"),layer:"mid",density:80,h:[.9,8],clear:12,collide:.4,col:"#d9a8a4",sink:.18,groups:3},{m:_n("namaqualand_cliff_01","mountainside","moon_rock_05"),layer:"far",density:5,h:[12,42],clear:34,collide:.36,col:"#c08e92",sink:.2},{m:_n("pebble_a","pebble_b","pebble_c"),layer:"near",density:2400,verge:5,reach:46,h:[.1,.8],clear:8,col:"#d2a09c",sink:.2,accept:(s,e)=>.25+e},{m:Ht("dryg_a","dryg_b"),layer:"near",density:3e3,verge:11,reach:40,h:[.35,.95],clear:7.8,bright:2.4,accept:(s,e)=>e},{m:Ht("succulent"),layer:"near",density:900,verge:4,h:[.25,.8],clear:8.2,bright:1.5,accept:(s,e)=>e},{m:Ht("jacaranda"),layer:"mid",density:12,h:[7,12],clear:14,collide:.06,bright:1.8,groups:2}],town:{names:["Rosewater","Pale Harbour","Blushing Point","Shellgate","Last Lantern"],houses:[...ef,"kenney_hangar-roundb"],tint:"#fff2ee",plants:Ht("jacaranda","lucida")},grass:{key:"v_dryg_b",col:"#dba08e",h:[.35,1],n:.7,min:.08,bare:.36},traffic:ma,trucks:To,ships:Ao,weather:"salt",kick:"#f0c4bc",marker:"#7fe6dc",roadGlow:null}];for(let s of Ln)Object.assign(s.town,{clutter:DM,parked:ma,port:["kenney_hangar-largea","ship_zenith","ship_imperial","ship_omen"],gate:"kenney_gate-complex"});function x0(s){return Ln.find(e=>e.id===s)||Ln[0]}function _0(s){let e=new Set;for(let t of s.props)for(let n of t.m)e.add(n);for(let t of[...s.town.houses,...s.town.clutter,...s.town.parked,...s.town.port,s.town.gate,s.grass.key,...m0,...s.town.plants,...s.traffic,...s.trucks,...s.ships])e.add(t);return[...e]}function v0(s,e){let t=new as(e),n=new as(e+1013),i=(r,a,c)=>{let o=.35+.65*xn(-.3,.5,n.noise(r*.004+9,a*.004));return c*o*(t.noise(r*.018+31,a*.018)*1+t.noise(r*.041,a*.041+17)*.45+t.noise(r*.11,a*.11)*.16)};switch(s.terrain.shape){case"desert":return{H(r,a){let c=t.fbm(r*9e-4,a*9e-4,2)*140,o=t.noise((r+c)*.0032,(a-c)*.0015),l=Math.pow(1-Math.abs(o),2.4)*14;l+=t.fbm(r*6e-4+50,a*6e-4,3)*28+18;let h=n.fbm(r*.0011+300,a*.0011-120,4)+n.noise(r*.013,a*.013)*.022+n.noise(r*.034,a*.034)*.009,u=xn(.24,.33,h);return u>0&&(l=l*(1-u*.5)+u*(62+26*n.noise(r*.002,a*.002))),l+i(r,a,1.5+u*3)},mask(r,a){return xn(.12,.3,n.fbm(r*.0011+300,a*.0011-120,4))}};case"forest":return{H(r,a){let c=t.fbm(r*.0011,a*.0011,5)*52+9;return c+=t.ridged(r*.0035,a*.0035,3)*9,c+i(r,a,1.9)},mask(r,a){return xn(-.3,.12,n.fbm(r*.0021+77,a*.0021,3))}};case"ice":return{H(r,a){let c=t.fbm(r*.0014,a*.0014,4)*11+3,o=xn(.08,.45,n.fbm(r*45e-5+11,a*45e-5,3));return o>0&&(c+=t.ridged(r*.002,a*.002,5)*240*o),c+i(r,a,1.1+o*5)},mask(r,a){return xn(.08,.45,n.fbm(r*45e-5+11,a*45e-5,3))}};case"volcanic":return{H(r,a){let c=t.fbm(r*.0012,a*.0012,5)*42,o=xn(-.25,.35,n.fbm(r*6e-4,a*6e-4,2));return c+=t.ridged(r*.0028+40,a*.0028,5)*75*o,c-3+i(r,a,1.7+o*2.5)},mask(r,a){return xn(-.25,.35,n.fbm(r*6e-4,a*6e-4,2))}};default:return{H(r,a){let c=t.fbm(r*.0018,a*.0018,4)*2.4+i(r,a,.55),o=xn(.32,.6,n.fbm(r*38e-5,a*38e-5,3));return o>0&&(c+=t.ridged(r*.0017,a*.0017,5)*230*o+i(r,a,4*o)),c},mask(r,a){return xn(.32,.6,n.fbm(r*38e-5,a*38e-5,3))}}}}var Oi=s=>new te(s),y0=.45,Wl=(s,e)=>{let t=Yd(s),n=Oi(e),i=.3*t[0]+.59*t[1]+.11*t[2],r=a=>Math.max(.01,i+(a-i)*y0);return new te(n.r/r(t[0]),n.g/r(t[1]),n.b/r(t[2]))},M0=`vec3 soft( vec3 c ){ float l = dot( c, vec3( 0.3, 0.59, 0.11 ) ); return mix( vec3( l ), c, ${y0} ); }`;function S0(s,e){let t=new un({color:16777215}),n=[];s.forestFar&&n.push("FOREST_FAR"),s.lavaGlow&&n.push("LAVA_GLOW");let i=s.tex,r=s.tint,a={tG1:{value:e.g1},tG2:{value:e.g2},tRock:{value:e.rock},tNoise:{value:e.perlin},cG1:{value:Wl(i.g1,r.g1)},cG2:{value:Wl(i.g2,r.g2)},cRock:{value:Wl(i.rock,r.rock)},aG1:{value:Oi(r.g1)},aG2:{value:Oi(r.g2)},cFar:{value:Oi(s.forestFar||"#000000")},sG1:{value:s.scale.g1},sG2:{value:s.scale.g2},sRock:{value:s.scale.rock},uLava:{value:s.terrain.level||0},uRockSlope:{value:new ke(...s.rockSlope)},uG2Mix:{value:new ke(...s.g2Mix)}};return t.userData.uniforms=a,rn(t,c=>{Object.assign(c.uniforms,a),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wuv; attribute vec2 aux;
varying vec2 vWuv; varying vec2 vAux; varying vec3 vWN; varying float vH; varying float vDist;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWuv = wuv; vAux = aux;
vWN = normalize( mat3( modelMatrix ) * objectNormal );
vH = ( modelMatrix * vec4( transformed, 1.0 ) ).y;
vDist = -mvPosition.z;`),c.fragmentShader=n.map(o=>`#define ${o}
`).join("")+c.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tG1; uniform sampler2D tG2; uniform sampler2D tRock; uniform sampler2D tNoise;
uniform vec3 cG1; uniform vec3 cG2; uniform vec3 cRock; uniform vec3 aG1; uniform vec3 aG2; uniform vec3 cFar;
uniform float sG1; uniform float sG2; uniform float sRock; uniform float uLava; uniform vec2 uRockSlope; uniform vec2 uG2Mix;
varying vec2 vWuv; varying vec2 vAux; varying vec3 vWN; varying float vH; varying float vDist;
${M0}`).replace("#include <map_fragment>",`
vec2 wp = vWuv;
vec4 nz = texture2D( tNoise, wp / 640.0 );
vec4 nz2 = texture2D( tNoise, wp / 97.0 );
// two scales + rotated offset hide tiling of the photo texture
vec3 a1 = texture2D( tG1, wp / sG1 ).rgb;
vec3 a2 = texture2D( tG1, mat2( 0.8, -0.6, 0.6, 0.8 ) * wp / ( sG1 * 3.3 ) + 0.37 ).rgb;
vec3 g1 = mix( a1, a2, smoothstep( 0.3, 0.7, nz2.g ) ); g1 = soft( g1 ) * cG1;
vec3 g2 = soft( texture2D( tG2, wp / sG2 ).rgb ) * cG2;
float far = smoothstep( 120.0, 700.0, vDist );
g1 = mix( g1, aG1, 0.3 + far * 0.5 );
g2 = mix( g2, aG2, 0.3 + far * 0.5 );
float gm = smoothstep( uG2Mix.x, uG2Mix.y, nz.r + ( nz2.b - 0.5 ) * 0.35 );
vec3 col = mix( g1, g2, gm );
col *= 0.88 + 0.24 * nz.g;
vec2 gx = dFdx( wp ), gy = dFdy( wp );
#ifndef LOOK_LITE
// extra fine layer of the same photos close to the camera
float closeUp = 1.0 - smoothstep( 14.0, 60.0, vDist );
if ( closeUp > 0.0 ) {
  float k = 1.0 / ( sG1 * 0.23 );
  col *= mix( 1.0, clamp( dot( textureGrad( tG1, wp * k, gx * k, gy * k ).rgb * cG1 / aG1, vec3( 0.333 ) ), 0.45, 1.6 ), closeUp * 0.55 );
}
#endif
vec3 nn = normalize( vWN );
float slope = 1.0 - nn.y;
float rw = smoothstep( uRockSlope.x, uRockSlope.y, slope + ( nz2.r - 0.5 ) * 0.2 );
float hx = dFdx( vH ), hy = dFdy( vH );
if ( rw > 0.004 ) { // the rock photo is only looked up where there is rock
  vec3 an = abs( nn ); an = an * an; an = an * an; an /= ( an.x + an.y + an.z );
  float k = 1.0 / sRock;
  vec3 rx = textureGrad( tRock, vec2( wp.y, vH ) * k, vec2( gx.y, hx ) * k, vec2( gy.y, hy ) * k ).rgb;
  vec3 rz = textureGrad( tRock, vec2( wp.x, vH ) * k, vec2( gx.x, hx ) * k, vec2( gy.x, hy ) * k ).rgb;
  vec3 ry = textureGrad( tRock, wp * k, gx * k, gy * k ).rgb;
  col = mix( col, soft( rx * an.x + ry * an.y + rz * an.z ) * cRock, rw );
}
col *= mix( 1.0, 0.9, vAux.x );
#ifndef LOOK_LITE
float relief = dot( col, vec3( 0.333 ) ) * mix( 0.55, 1.5, rw ) * ( 1.0 - smoothstep( 60.0, 420.0, vDist ) );
#endif
#ifdef FOREST_FAR
float farF = smoothstep( 260.0, 640.0, vDist ) * smoothstep( 0.25, 0.65, vAux.y ) * ( 1.0 - rw );
col = mix( col, cFar * ( 0.7 + 0.6 * nz2.r ), farF );
#endif
diffuseColor.rgb *= col;`).replace(...wo("0.3 * smoothstep( 0.8, 1.0, vWN.y )")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
#ifndef LOOK_LITE
{ // bumps from the photo's own light and dark
  vec3 sx = dFdx( -vViewPosition ), sy = dFdy( -vViewPosition ), r1 = cross( sy, normal ), r2 = cross( normal, sx );
  float det = dot( sx, r1 ), dhx = clamp( dFdx( relief ), -0.2, 0.2 ), dhy = clamp( dFdy( relief ), -0.2, 0.2 );
  vec3 g = sign( det ) * ( dhx * r1 + dhy * r2 );
  normal = normalize( abs( det ) * normal - g * 0.5 );
}
#endif`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
#ifdef LAVA_GLOW
totalEmissiveRadiance += vec3( 1.0, 0.32, 0.06 ) * pow( smoothstep( uLava + 9.0, uLava + 0.5, vH ), 2.0 ) * 1.4;
#endif`)},"terrain-"+n.join()),t}function w0(s,e,t){let n=new un({color:16777215,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),i=s.roadGlow,r={tRoad:{value:e.road},tNoise:{value:e.perlin},aRoad:{value:Oi(s.tint.road)},cRoad:{value:Wl(s.tex.road,s.tint.road)},sRoad:{value:s.scale.road},cGlow:{value:Oi(i||"#000000").multiplyScalar(1.6)},uGlow:{value:i?1:0},uInner:{value:t}};return n.userData.uniforms=r,rn(n,a=>{Object.assign(a.uniforms,r),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ruv; varying vec3 vRuv;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vRuv = ruv;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tRoad; uniform sampler2D tNoise; uniform vec3 cRoad; uniform float sRoad; uniform vec3 cGlow; uniform float uGlow; uniform float uInner;
varying vec3 vRuv; uniform vec3 aRoad;
${M0}`).replace("#include <map_fragment>",`
float edge = abs( vRuv.x - 0.5 ) * 2.0;
vec2 rp = vRuv.zy;
vec3 tc = mix( soft( texture2D( tRoad, rp / sRoad ).rgb ) * cRoad, aRoad, 0.45 );
// hover-wash: two worn lanes
float lane = smoothstep( 0.2, 0.0, abs( edge - 0.34 ) );
tc *= 1.0 - lane * 0.12;
float nzv = texture2D( tNoise, rp / 23.0 ).r * 0.6 + texture2D( tNoise, rp / 5.0 ).g * 0.4;
float a = smoothstep( 1.0, uInner - 0.06, edge + ( nzv - 0.5 ) * 0.5 );
tc *= 0.92 + 0.16 * texture2D( tNoise, rp / 61.0 ).b;
diffuseColor.a = a * a * ( 3.0 - 2.0 * a );
diffuseColor.rgb *= tc;`).replace(...wo("0.95")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float gl = smoothstep( 0.04, 0.0, abs( edge - uInner * 0.94 ) );
float dash = step( 0.45, fract( vRuv.y / 9.0 ) );
totalEmissiveRadiance += cGlow * gl * uGlow * ( 0.55 + 0.45 * dash );`)},"road"),n}function E0(s,e){let t=s.terrain.water,n=Rl.merge([Me.fog,{tNormal:{value:null},tTex:{value:null},tNoise:{value:null},uTime:{value:0},uOff:{value:new ke},cDeep:{value:Oi(t==="water"?"#1f5a66":"#ffffff")},cSky:{value:Oi("#ffffff")},uSunDir:{value:new F(0,1,0)},cSun:{value:Oi("#ffffff")},uLight:{value:1}}]);return pd(n),n.tNormal.value=e.water_normal,n.tNoise.value=e.perlin,n.tTex.value=t==="ice"?e.ice:t==="lava"?e.lava:e.water_normal,new Ut({uniforms:n,fog:!0,defines:{LAVA_MID:"0.249",LIQ_LAVA:t==="lava"?1:0,LIQ_ICE:t==="ice"?1:0},vertexShader:`
#include <common>
#include <fog_pars_vertex>
varying vec3 vW; varying vec2 vP;
uniform vec2 uOff;
void main(){
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  vW = wp.xyz; vP = position.xz + uOff;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,fragmentShader:`
#include <common>
#include <fog_pars_fragment>
uniform sampler2D tNormal; uniform sampler2D tTex; uniform sampler2D tNoise;
uniform float uTime; uniform vec3 cDeep; uniform vec3 cSky; uniform vec3 uSunDir; uniform vec3 cSun; uniform float uLight;
varying vec3 vW; varying vec2 vP;
void main(){
  vec3 V = normalize( cameraPosition - vW );
  vec2 p = vP;
  vec3 col;
#if LIQ_LAVA
  // photo of cracked red earth, pushed into a glowing flow
  vec2 flow = vec2( uTime * 0.6, uTime * 0.25 );
  float n1 = texture2D( tNoise, ( p + flow ) / 256.0 ).r;
  vec3 t1 = texture2D( tTex, ( p + flow * 2.0 ) / 32.0 + n1 * 0.15 ).rgb;
  vec3 t2 = texture2D( tTex, ( p - flow ) / 16.0 ).rgb;
  float n2 = texture2D( tNoise, ( p - flow * 0.7 ) / 61.0 + n1 * 0.2 ).g;
  float n3 = texture2D( tNoise, ( p + flow * 0.4 ) / 1024.0 ).b;
  float crack = dot( t1, vec3( 1.1 ) ) * 0.55 + dot( t2, vec3( 1.1 ) ) * 0.45;
  float cr = ( crack - LAVA_MID ) / LAVA_MID;
  // cooled crust drifts in big plates; the melt shows between them and along the photo's cracks
  float f0 = ( n3 - 0.5 ) * 2.2 + ( n1 - 0.5 ) * 2.6 + ( n2 - 0.5 ) * 1.1;
  float open = 1.0 - smoothstep( 0.0, 0.34, abs( f0 ) ), heat = clamp( open + smoothstep( 0.35, 0.9, f0 ) * 0.75 - cr * 0.22, 0.0, 1.0 );
  float pulse = 0.88 + 0.12 * sin( uTime * 0.5 + n1 * 20.0 );
  col = vec3( 0.085, 0.045, 0.04 ) * clamp( 1.0 + cr * 0.8, 0.35, 2.2 ) * ( 0.5 + uLight );
  col = mix( col, vec3( 0.62, 0.085, 0.012 ), smoothstep( 0.12, 0.5, heat ) );
  col = mix( col, vec3( 1.0, 0.42, 0.08 ) * pulse, smoothstep( 0.45, 0.85, heat ) );
  col = mix( col, vec3( 1.0, 0.78, 0.36 ), smoothstep( 0.86, 1.0, heat ) * 0.7 );
#else
  vec3 n1 = texture2D( tNormal, p / 32.0 + vec2( uTime * 0.012, uTime * 0.008 ) ).rbg * 2.0 - 1.0;
  vec3 n2 = texture2D( tNormal, p / 8.0 - vec2( uTime * 0.017, -uTime * 0.01 ) ).rbg * 2.0 - 1.0;
  #if LIQ_ICE
  vec3 N = normalize( vec3( 0.0, 6.0, 0.0 ) + n1 * 0.4 );
  vec3 ice = texture2D( tTex, p / 32.0 ).rgb;
  float f = pow( 1.0 - max( dot( V, N ), 0.0 ), 4.0 );
  col = mix( ice * vec3( 2.6, 2.2, 3.0 ) * uLight, cSky, 0.12 + f * 0.6 );
  col += cSun * pow( max( dot( reflect( -uSunDir, N ), V ), 0.0 ), 160.0 ) * 1.2;
  #else
  vec3 N = normalize( vec3( 0.0, 3.2, 0.0 ) + n1 + n2 * 0.6 );
  float f = 0.06 + 0.94 * pow( 1.0 - max( dot( V, N ), 0.0 ), 4.0 );
  col = mix( cDeep * uLight, hazeColor( cSky, -V ), f );
  col += cSun * pow( max( dot( reflect( -uSunDir, N ), V ), 0.0 ), 220.0 ) * 2.5;
  #endif
#endif
  gl_FragColor = vec4( col, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`})}function T0(){return new Ut({side:bn,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,uniforms:{tA:{value:null},tB:{value:null},uMix:{value:0},yawA:{value:0},yawB:{value:0},cTintA:{value:new te(1,1,1)},cTintB:{value:new te(1,1,1)},cFog:{value:new te},uHaze:{value:0},uSun:{value:new F(0,1,0)},cSun:{value:new te},uRain:{value:0},uFlash:{value:0},tCloud:{value:null},uT:{value:0},uHazeSun:pt.uHazeSun,uSunFlat:pt.uSunFlat},vertexShader:`
varying vec3 vDir;
void main(){
  vDir = normalize( position );
  vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  gl_Position = p.xyww;
}`,fragmentShader:`
#include <common>
varying vec3 vDir;
uniform sampler2D tA; uniform sampler2D tB; uniform float uMix; uniform float yawA; uniform float yawB;
uniform vec3 cTintA; uniform vec3 cTintB; uniform vec3 cFog; uniform float uHaze; uniform vec3 uSun; uniform vec3 cSun;
uniform float uRain, uFlash, uT; uniform sampler2D tCloud;
${fd}
vec2 eq( vec3 d, float yaw ){
  return vec2( ( atan( d.x, -d.z ) + yaw ) * RECIPROCAL_PI2, clamp( asin( clamp( d.y, 0.0, 1.0 ) ) * RECIPROCAL_PI * 2.0, 0.003, 0.997 ) );
}
void main(){
  vec3 d = normalize( vDir );
  vec3 col = texture2D( tA, eq( d, yawA ) ).rgb * cTintA;
  if ( uMix > 0.001 ) col = mix( col, texture2D( tB, eq( d, yawB ) ).rgb * cTintB, uMix );
  float s = max( dot( d, uSun ), 0.0 );
  col += cSun * ( pow( s, 14.0 ) * 0.10 + pow( s, 160.0 ) * 0.25 + smoothstep( 0.99955, 0.9998, s ) );
  if ( uRain > 0.001 ) { // a soft blanket of cloud closes over the sky photo
    vec2 cp = d.xz / ( d.y + 0.22 );
    float cl = texture2D( tCloud, cp * 0.16 + uT * 0.0011 ).r * 0.6 + texture2D( tCloud, cp * 0.41 - uT * 0.0016 ).g * 0.4;
    col = mix( col, cFog * ( 0.62 + 0.8 * ( cl - 0.25 ) ), uRain * 0.93 );
  }
  col += vec3( 0.55, 0.62, 0.8 ) * uFlash * smoothstep( 0.55, 0.0, d.y ) * 0.35;
  float h = smoothstep( 0.0, 0.075 + uHaze * 0.3, d.y );
  col = mix( clamp( hazeColor( cFog, d ), 0.0, 1.0 ), min( col, 1.0 ), h );
  gl_FragColor = vec4( col, 1.0 );
  #include <colorspace_fragment>
}`})}function A0(s,e){return new Ut({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,blending:ea,blendSrc:ta,blendDst:or,uniforms:{map:{value:s},cTint:{value:Oi(e)},uSun:{value:new F(0,1,0)},uDay:{value:1}},vertexShader:"varying vec3 vN; varying vec2 vUv; void main(){ vUv = uv; vN = normalize( mat3( modelMatrix ) * normal ); vec4 p = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); gl_Position = p; }",fragmentShader:`uniform sampler2D map; uniform vec3 cTint; uniform vec3 uSun; uniform float uDay; varying vec3 vN; varying vec2 vUv;
void main(){
  float l = smoothstep( -0.15, 0.7, dot( normalize( vN ), uSun ) );
  vec3 c = pow( texture2D( map, vUv ).rgb, vec3( 0.8 ) ) * cTint * 1.5;
  // by day the moon only adds light to the sky (its dark side is just sky); at night it's solid
  vec3 lit = pow( clamp( c * ( 0.12 + l ), 0.0, 1.0 ), vec3( 0.4545 ) ), day = pow( clamp( c * l * 0.8, 0.0, 1.0 ), vec3( 0.4545 ) ) * smoothstep( 0.0, 0.5, l ) * 0.62;
  gl_FragColor = vec4( mix( lit, day, uDay ), mix( 0.97, max( day.r, max( day.g, day.b ) ), uDay ) );
}`})}var Tt=256,ga=64,ba=4096,mr=new qe,nf=new Kt,R0=new gn,sf=new F,rf=new F,ql=new te,Xl=class{constructor(e,t,n,i,r,a){if(this.scene=e,this.T=t,this.models=n,this.planet=i,this.seed=r,this.opts=a,this.hf=v0(i,r),this.hf.n=this.hf.n||new as(r),this.kit=new Gl(t),this.townBudget=200,this.road=new Nl(this.hf,i,r,a.curviness),this.road.onExtend=(c,o,l,h)=>this._dirtyRect(c,o,l,h),this.group=new yt,e.add(this.group),this.bank=new zl(t),this.terrainMat=S0(i,t),this.roadMat=w0(i,t,xi/(xi+kl)),this.glowMat=new hn({color:new te(i.marker).multiplyScalar(1.6),toneMapped:!1,fog:!1}),this.postMat=rn(new un({color:12169380}),null,"std"),this.postGeo=new Qa(.09,.13,1.7,6).translate(0,.85,0),this.lightGeo=new Ts(.17,8,6).translate(0,1.8,0),this.chunks=new Map,this.blocks=new Map,this.towns=new Map,this.onTown=null,i.terrain.water){this.liquidMat=E0(i,t);let c=2*a.view+600;this.liquid=new ct(new Cn(c,c,1,1).rotateX(-Math.PI/2),this.liquidMat),this.liquid.position.y=i.terrain.level,this.liquid.frustumCulled=!1,this.group.add(this.liquid)}}dispose(){this.scene.remove(this.group),this.group.traverse(e=>{e.isInstancedMesh?e.dispose():e.isMesh&&e.geometry&&!e.userData.shared&&e.geometry.dispose()});for(let e of this.towns.values())e.air&&e.air.dispose();this.kit.dispose(),this.bank.dispose(),this.terrainMat.dispose(),this.roadMat.dispose(),this.postMat.dispose(),this.glowMat.dispose(),this.postGeo.dispose(),this.lightGeo.dispose(),this.liquidMat&&this.liquidMat.dispose()}groundAt(e,t){let n=this.road.groundAt(e,t),i=this.planet.terrain;return i.water?Math.max(n,i.level+(i.water==="lava"?.6:0)):n}liquidAt(e,t){let n=this.planet.terrain;return n.water&&this.road.groundAt(e,t)<n.level?n.water:null}_dirtyRect(e,t,n,i){for(let r of this.chunks.values())r.ox>n||r.ox+Tt<e||r.oz>i||r.oz+Tt<t||(r.has.lod=-1,r.has.far=r.has.mid=r.has.near=!1,r.stale=!0)}ensureRoad(e){let t=e+Math.ceil(this.opts.view*2.6/_t)+64;this.road.count<t&&this.road.extendTo(t+400)}update(e,t,n,i,r,a){this.ensureRoad(n);let c=this.opts.view,o=this.opts,l=Math.floor((e-c)/Tt),h=Math.floor((e+c)/Tt),u=Math.floor((t-c)/Tt),d=Math.floor((t+c)/Tt);for(let f=l;f<=h;f++)for(let p=u;p<=d;p++){let b=f*100003+p;if(this.chunks.has(b))continue;let g=f*Tt,m=p*Tt,_=Math.max(g-e,0,e-(g+Tt)),y=Math.max(m-t,0,t-(m+Tt));Math.hypot(_,y)>c||this.chunks.set(b,{key:b,cx:f,cz:p,ox:g,oz:m,d:0,mesh:null,task:null,has:{lod:-1,far:!1,mid:!1,near:!1},want:{},layers:{}})}for(let f of this.chunks.values()){let p=Math.max(f.ox-e,0,e-(f.ox+Tt)),b=Math.max(f.oz-t,0,t-(f.oz+Tt));if(f.d=Math.hypot(p,b),f.d>c+200){this._dropChunk(f);continue}f.want.lod=f.d<o.lod0?0:f.d<o.lod1?1:f.d<o.lod2?2:3,f.want.far=f.d<c*.95,f.want.mid=f.d<o.props,f.want.near=f.d<o.detail,f.has.near&&f.d>o.detail+80&&this._dropLayer(f,"near"),f.has.mid&&f.d>o.props+120&&this._dropLayer(f,"mid")}if(this._updateBlocks(n),this._updateTowns(n),this.liquid){let f=Math.round(r/64)*64,p=Math.round(a/64)*64;this.liquid.position.x=f,this.liquid.position.z=p,this.liquidMat.uniforms.uOff.value.set((f%2048+2048)%2048,(p%2048+2048)%2048)}this._runJobs(i)}_needs(e){let t=e.want,n=e.has;return n.lod!==t.lod?"terrain":t.far&&!n.far?"far":t.mid&&!n.mid?"mid":t.near&&!n.near?"near":null}_runJobs(e){let t=performance.now(),n=0;for(;performance.now()-t<e&&n++<400;){if(this.active){this.active.task.next().done&&(this.active.task=null,this.active=null);continue}let i=null,r=1e18;for(let c of this.chunks.values()){let o=this._needs(c);if(!o)continue;let l=c.d;o==="terrain"&&c.has.lod===-1&&(l-=400),o==="near"&&(l+=60),o==="far"&&(l+=150),l<r&&(r=l,i=c,i._need=o)}if(!i)break;let a=i;a._need==="terrain"?(a.stale&&(this._dropLayer(a,"far"),this._dropLayer(a,"mid"),this._dropLayer(a,"near"),a.stale=!1),a.task=this._buildTerrain(a,a.want.lod)):a.task=this._buildLayer(a,a._need),this.active=a}}_dropLayer(e,t){let n=e.layers[t];n&&(this.group.remove(n.group),n.group.traverse(i=>{i.isInstancedMesh&&i.dispose()}),delete e.layers[t]),e.has[t]=!1}_dropChunk(e){this.active===e&&(this.active=null),e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose()),this._dropLayer(e,"far"),this._dropLayer(e,"mid"),this._dropLayer(e,"near"),this.chunks.delete(e.key)}*_buildTerrain(e,t){let n=this.opts.segs[t],i=Tt/n,r=n+1,a=n+3,c=this.road,o=this.hf.H,l=this.hf.mask,h=dr+Mo+So+i*2,u=c.segmentsInRect(e.ox-h,e.oz-h,e.ox+Tt+h,e.oz+Tt+h,[]),d=new Float32Array(a*a),f=new Float32Array(r*r*2),p=!!this.planet.forestFar;for(let A=0;A<a;A++){let G=e.oz+(A-1)*i;for(let I=0;I<a;I++){let P=e.ox+(I-1)*i,V=o(P,G),L=V,W=1e9;if(u.length){let q=c.nearestIn(P,G,u);L=c.heightWith(P,G,V,q),W=q.d}if(d[A*a+I]=L,I>=1&&A>=1&&I<=r&&A<=r){let q=((A-1)*r+(I-1))*2;f[q]=1-xn(dr-1,dr+7,W),f[q+1]=p?l(P,G):0}}(A&3)===3&&(yield)}let b=r*r,g=4*n,m=new Float32Array((b+g+4)*3),_=new Float32Array((b+g+4)*3),y=new Float32Array((b+g+4)*2),v=new Float32Array((b+g+4)*2),S=(e.ox%ba+ba)%ba,T=(e.oz%ba+ba)%ba;for(let A=0;A<r;A++)for(let G=0;G<r;G++){let I=A*r+G,P=(A+1)*a+(G+1),V=G*i,L=A*i;m[I*3]=V,m[I*3+1]=d[P],m[I*3+2]=L;let W=d[P+1]-d[P-1],q=d[P+a]-d[P-a],re=-W,ie=2*i,z=-q,Z=1/Math.hypot(re,ie,z);_[I*3]=re*Z,_[I*3+1]=ie*Z,_[I*3+2]=z*Z,y[I*2]=S+V,y[I*2+1]=T+L,v[I*2]=f[I*2],v[I*2+1]=f[I*2+1]}yield;let x=[];for(let A=0;A<n;A++)for(let G=0;G<n;G++){let I=A*r+G,P=I+1,V=I+r,L=V+1;x.push(I,V,P,P,V,L)}let w=[];for(let A=0;A<n;A++)w.push(A);for(let A=0;A<n;A++)w.push(A*r+n);for(let A=n;A>0;A--)w.push(n*r+A);for(let A=n;A>0;A--)w.push(A*r);let N=i*1.5+3,C=b,k=C;for(let A=0;A<w.length;A++){let G=w[A];m[C*3]=m[G*3],m[C*3+1]=m[G*3+1]-N,m[C*3+2]=m[G*3+2],_[C*3]=_[G*3],_[C*3+1]=_[G*3+1],_[C*3+2]=_[G*3+2],y[C*2]=y[G*2],y[C*2+1]=y[G*2+1],v[C*2]=v[G*2],v[C*2+1]=v[G*2+1],C++}for(let A=0;A<w.length;A++){let G=w[A],I=w[(A+1)%w.length],P=k+A,V=k+(A+1)%w.length;x.push(G,P,I,I,P,V,G,I,P,I,V,P)}let O=new ft;O.setAttribute("position",new Ge(m.subarray(0,C*3),3)),O.setAttribute("normal",new Ge(_.subarray(0,C*3),3)),O.setAttribute("wuv",new Ge(y.subarray(0,C*2),2)),O.setAttribute("aux",new Ge(v.subarray(0,C*2),2)),O.setIndex(x),O.computeBoundingSphere();let H=new ct(O,this.terrainMat);H.position.set(e.ox,0,e.oz),H.receiveShadow=this.opts.shadows,H.matrixAutoUpdate=!1,H.updateMatrix(),e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose()),e.mesh=H,this.group.add(H),e.has.lod=t}*_buildLayer(e,t){let n=this.road,i=this.hf.H,r=this.hf.mask,a=this.planet,c=a.props.filter(b=>b.layer===t),o=60+So,l=n.segmentsInRect(e.ox-o,e.oz-o,e.ox+Tt+o,e.oz+Tt+o,[]),h=new yt;h.position.set(e.ox,0,e.oz);let u=[],d=Tt*Tt/1e6,f=a.terrain.water?a.terrain.level:null,p=0;for(let b=0;b<c.length;b++){let g=c[b],m=Zn(dd(e.cx,e.cz,this.seed*31+a.props.indexOf(g)*7919)),_=g.layer==="near"?this.opts.density:Math.min(1.3,this.opts.density+.25),y=g.density*d*_,v=Math.floor(y)+(m()<y%1?1:0),S=[];if(g.verge)for(let O of l){let H=n.x[O],A=n.z[O];if(H<e.ox-45||H>e.ox+Tt+45||A<e.oz-45||A>e.oz+Tt+45)continue;let G=Zn(dd(O,a.props.indexOf(g),this.seed)),I=g.verge*this.opts.density,P=n.hd[O];for(let V=0;V<I;V++){let L=(g.clear+(g.reach||34)*Math.pow(G(),1.8))*(G()<.5?-1:1),W=(G()-.5)*_t,q=H+Math.cos(P)*L+Math.sin(P)*W,re=A+Math.sin(P)*L-Math.cos(P)*W;q>=e.ox&&q<e.ox+Tt&&re>=e.oz&&re<e.oz+Tt&&S.push(q,re)}}let T=v;v+=S.length/2;let x=g.m.map(()=>[]),w=Math.floor(m()*g.m.length),N=0,C=0,k=0;for(let O=0;O<v;O++){let H,A;if(O>=T&&!k){if(H=S[(O-T)*2],A=S[(O-T)*2+1],H===void 0)break}else k>0?(k--,H=N+(m()-.5)*60,A=C+(m()-.5)*60):(H=e.ox+m()*Tt,A=e.oz+m()*Tt,g.groups&&(N=H,C=A,k=1+Math.floor(m()*g.groups),v+=k));let G=(w+(g.m.length>1&&m()<.35?1:0))%g.m.length,I=m()*Math.PI*2,P=m(),V=m(),L=m(),W=m();if(H<e.ox||H>=e.ox+Tt||A<e.oz||A>=e.oz+Tt||g.accept&&P>g.accept(r(H,A),.5+.7*this.road.n.noise(H*.021,A*.021)))continue;let q=l.length?n.nearestIn(H,A,l):{d:1e9,i:-1};if(q.d<g.clear||q.i>=0&&n.wide[q.i]>1&&q.d<dr+n.wide[q.i]+12)continue;let re=i(H,A),ie=q.i>=0?n.heightWith(H,A,re,q):re;if(f!==null&&ie<f+.4||g.flat&&Math.hypot(i(H+4,A)-i(H-4,A),i(H,A+4)-i(H,A-4))/8>.18)continue;let z=this.models[g.m[G]];if(!z)continue;let Z=g.h[0]+(g.h[1]-g.h[0])*Math.pow(V,1.5),oe=Z/Math.max(.01,z.size.y),_e=g.tilt||0,ae=ie;if(g.col&&Z>.8){let Re=.38*Math.max(z.size.x,z.size.z)*oe,We=ie;for(let me=0;me<4;me++){let ye=H+(me<2?me?Re:-Re:0),Ue=A+(me>1?me>2?Re:-Re:0),Ae=l.length?n.heightWith(ye,Ue,i(ye,Ue),n.nearestIn(ye,Ue,l)):i(ye,Ue);Ae<ae&&(ae=Ae),Ae>We&&(We=Ae)}if(We-ae>Z*.6||f!==null&&ae<f+.3)continue}x[G].push({x:H,y:ae-(g.sink||0)*Z,z:A,s:oe,yaw:I,tx:(L-.5)*_e,tz:(W-.5)*_e,b:.85+L*.25}),g.collide&&u.push({x:H,z:A,r:g.collide*Math.max(z.size.x,z.size.z)*oe+.3}),(++p&63)===0&&(yield)}for(let O=0;O<g.m.length;O++)x[O].length&&this._instances(h,this.models[g.m[O]],x[O],g,e.ox,e.oz,t);yield}h.matrixAutoUpdate=!1,h.updateMatrix(),this.group.add(h),e.layers[t]&&this._dropLayer(e,t),e.layers[t]={group:h,colliders:u},e.has[t]=!0}_instances(e,t,n,i,r,a,c){let o=new te(i.tint||"#ffffff"),l=1,h=c!=="near";if(i.col){let u=t.avg||(t.avg=FM(t.parts[0].map)),d=ql.set(i.col);o.setRGB(Math.min(6,d.r/u[0]),Math.min(6,d.g/u[1]),Math.min(6,d.b/u[2])),o.lerp(ql.setScalar((o.r+o.g+o.b)/3),.25)}i.bright&&o.setScalar(i.bright),i.frost&&(o.b*=1+i.frost*1.6,o.r*=1+i.frost*.5,o.g*=1+i.frost*.5);for(let u of t.parts){let d=new Gn(u.geometry,this.bank.get(u,c==="near"),n.length);d.userData.shared=!0;for(let f=0;f<n.length;f++){let p=n[f];sf.set(p.x-r,p.y,p.z-a),nf.setFromEuler(R0.set(p.tx||0,p.yaw,p.tz||0));let b=p.s*l;rf.set(b,b,b),mr.compose(sf,nf,rf),d.setMatrixAt(f,mr),d.setColorAt(f,ql.copy(o).multiplyScalar(p.b||1))}d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0),d.computeBoundingSphere(),d.castShadow=this.opts.shadows&&h,d.receiveShadow=this.opts.shadows&&!u.veg,d.matrixAutoUpdate=!1,d.updateMatrix(),e.add(d)}}_updateTowns(e){let t=this.opts.view*1.05/_t,n=130,i=performance.now();for(let r of this.road.towns){let a=r.i0<e+t&&r.i1>e-n,c=this.towns.get(r.id);a&&!c&&r.i1+60<this.road.count&&this.towns.set(r.id,this._startTown(r)),!a&&c&&(this.group.remove(c.group),c.air&&c.air.dispose(),c.group.traverse(o=>{o.isInstancedMesh?o.dispose():o.isMesh&&!o.userData.shared&&o.geometry.dispose()}),this.towns.delete(r.id))}for(let r of this.towns.values()){for(;r.task&&performance.now()-i<this.townBudget;)r.task.next().done&&(r.task=null,r.group.updateMatrixWorld(!0),this.opts.shadows!==void 0&&(r.air=new Vl(this,r.t,r.group,this.road.x[r.t.i0],this.road.z[r.t.i0],this.T.spark)),this._blades(r),r.ready=!0);let a=Math.max(r.t.i0-e,e-r.t.i1,0)*_t;r.near.visible=a<this.opts.detail*2.2,r.d=a}if(this.onTown){let r=this.road.townAt(e+10);r&&r!==this._inTown&&this.onTown(this.townName(r),r.port),this._inTown=r}}townName(e){let t=this.planet.town.names;return t[(e.id+this.seed)%t.length]}_startTown(e){let t=new yt,n={t:e,group:t,far:new yt,near:new yt,colliders:[],spots:[],vents:[],beacons:[],turbines:[],ready:!1};return t.position.set(this.road.x[e.i0],0,this.road.z[e.i0]),t.add(n.far,n.near),this.group.add(t),n.task=g0(this,e,n,(...i)=>this._instances(...i)),n}_blades(e){let t=this.models.prop_blades,n=this.models.prop_mast;if(!(!t||!e.turbines.length)){e.blades=[];for(let i of t.parts){let r=new Gn(i.geometry,this.bank.get(i),e.turbines.length);r.userData.shared=!0,r.frustumCulled=!1,r.castShadow=this.opts.shadows,e.turbines.forEach((a,c)=>r.setColorAt(c,ql.set(this.planet.town.tint))),e.far.add(r),e.blades.push(r)}for(let i of e.turbines)i.s=i.H/n.size.y,i.y=i.y-i.H*.965+2.05*i.s}}animate(e,t){for(let n of this.towns.values())if(!(!n.ready||n.d>this.opts.view)&&(n.air.update(e,t),n.blades)){let i=n.group.position.x,r=n.group.position.z;n.turbines.forEach((a,c)=>{mr.compose(sf.set(a.x-i,a.y,a.z-r),nf.setFromEuler(R0.set(0,0,a.ph+t*a.sp)),rf.set(a.s,a.s,a.s));for(let o of n.blades)o.setMatrixAt(c,mr)});for(let a of n.blades)a.instanceMatrix.needsUpdate=!0}}_updateBlocks(e){let t=this.opts.view,n=Math.max(0,Math.floor((e-t/_t*.6)/ga)),i=Math.floor((e+t*1.25/_t)/ga);for(let[a,c]of this.blocks)(a<n-1||a>i+1)&&(this.group.remove(c),c.traverse(o=>{o.isInstancedMesh?o.dispose():o.isMesh&&!o.userData.shared&&o.geometry.dispose()}),this.blocks.delete(a));let r=0;for(let a=n;a<=i&&r<3;a++)if(!this.blocks.has(a)){if((a+1)*ga+2>=this.road.count)break;this.blocks.set(a,this._buildBlock(a)),r++}}_buildBlock(e){let t=this.road,n=e*ga,i=ga+1,r=xi+kl,a=[-r,-xi,-xi*.5,0,xi*.5,xi,r],c=a.length,o=t.x[n],l=t.z[n],h=new Float32Array(i*c*3),u=new Float32Array(i*c*3),d=new Float32Array(i*c*3);for(let _=0;_<i;_++){let y=n+_,v=t.hd[y],S=Math.cos(v),T=Math.sin(v);for(let x=0;x<c;x++){let w=_*c+x,N=a[x];h[w*3]=t.x[y]+S*N-o,h[w*3+1]=t.y[y]+.06,h[w*3+2]=t.z[y]+T*N-l,u[w*3+1]=1,d[w*3]=(N+r)/(2*r),d[w*3+1]=y*_t%4096,d[w*3+2]=N+r}}for(let _=1;_<i;_++)for(let y=0;y<c;y++){let v=_*c+y,S=(_-1)*c+y;d[v*3+1]<d[S*3+1]&&(d[v*3+1]+=4096)}let f=[];for(let _=0;_<i-1;_++)for(let y=0;y<c-1;y++){let v=t.townAt(n+_);if(v&&n+_>=v.i0+6&&n+_<v.i1-6)continue;let S=_*c+y,T=S+1,x=S+c,w=x+1;f.push(S,T,x,T,w,x)}let p=new ft;p.setAttribute("position",new Ge(h,3)),p.setAttribute("normal",new Ge(u,3)),p.setAttribute("ruv",new Ge(d,3)),p.setIndex(f),p.computeBoundingSphere();let b=new yt;b.position.set(o,0,l);let g=new ct(p,this.roadMat);g.receiveShadow=this.opts.shadows,b.add(g);let m=[];for(let _=0;_<ga;_+=12){let y=n+_,v=t.hd[y],S=Math.floor(y/12)&1?1:-1;t.wide[y]>1||m.push([t.x[y]+Math.cos(v)*(r+1.2)*S-o,t.y[y],t.z[y]+Math.sin(v)*(r+1.2)*S-l])}if(m.length){let _=new Gn(this.postGeo,this.postMat,m.length),y=new Gn(this.lightGeo,this.glowMat,m.length);_.userData.shared=y.userData.shared=!0,m.forEach((v,S)=>{mr.makeTranslation(v[0],v[1]-.2,v[2]),_.setMatrixAt(S,mr),y.setMatrixAt(S,mr)}),_.computeBoundingSphere(),y.computeBoundingSphere(),b.add(_,y)}return b.traverse(_=>{_.matrixAutoUpdate=!1,_.updateMatrix()}),this.group.add(b),b}collide(e,t,n,i){let r=Math.floor(e/Tt),a=Math.floor(t/Tt),c=null,o=0,l=h=>{for(let u=0;u<h.length;u++){let d=h[u],f=e-d.x,p=t-d.z,b=d.r+n,g=f*f+p*p;if(g<b*b){let m=Math.sqrt(g)||.001,_=b-m;_>o&&(o=_,c=d,i.nx=f/m,i.nz=p/m,i.pen=_)}}};for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let d=this.chunks.get((r+h)*100003+(a+u));d&&(d.layers.far&&l(d.layers.far.colliders),d.layers.mid&&l(d.layers.mid.colliders))}for(let h of this.towns.values())l(h.colliders);return c}};function FM(s){let e=document.createElement("canvas");e.width=e.height=24;let t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(s.image,0,0,24,24);let n=t.getImageData(0,0,24,24).data,i=[0,0,0],r=0;for(let a=0;a<n.length;a+=4)if(n[a]+n[a+1]+n[a+2]>24){r++;for(let c=0;c<3;c++)i[c]+=Math.pow(n[a+c]/255,2.2)}return i.map(a=>Math.max(.02,a/Math.max(1,r)))}var _i=["dawn","day","sunset","night"],af={dawn:"Dawn",day:"Day",sunset:"Sunset",night:"Night"},NM={dawn:-.62,day:.9,sunset:.5,night:.7},kM={dawn:{sun:3.3,hemi:1.75,col:"#ffcf9f",el:.36,sky:"#fff0e2"},day:{sun:3.5,hemi:1.5,col:"#fff1d8",el:.72,sky:"#ffffff"},sunset:{sun:3.7,hemi:1.6,col:"#ffad69",el:.3,sky:"#ffe3cd"},night:{sun:.75,hemi:.85,col:"#9db8ff",el:.7,sky:"#8fa8ff"}},UM={dawn:.45,day:0,sunset:.62,night:1},OM={dawn:1.7,day:.55,sunset:1.15,night:1.2},BM=new te,Kl=class{constructor(e,t){this.scene=e,this.renderer=t,this.skyMat=T0(),this.sky=new ct(new Ts(100,48,24),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-1e3,e.add(this.sky),this.sun=new nr(16777215,2),this.sun.target=new Dt,e.add(this.sun,this.sun.target),this.hemi=new io(16777215,4473924,1),e.add(this.hemi),this.fog=new Ga(16777215,300,1400),e.fog=this.fog,this.sunDir=new F(0,1,0),this.horizon=new te,this.day=1,this.weather=0,this.preset="day",this.cur=null,this.next=null,this.fade=1,this.bodies=new yt,e.add(this.bodies)}async setPlanet(e,t){this.planet=e;let n=_i.map(i=>e.skies[i]);this.tex={},await Promise.all(n.map(async i=>{this.tex[i]=await jd(i)})),this.moonTex||(this.moonTex=await jd("moon"));for(let i of[...this.bodies.children])this.bodies.remove(i),i.material.dispose();for(let i of e.moons){let r=new ct(this.moonGeo||(this.moonGeo=new Ts(1,48,32)),A0(this.moonTex,i.tint));r.renderOrder=-900,r.frustumCulled=!1,r.userData.b=i,r.rotation.set(.3,i.az*2+1,.2),this.bodies.add(r)}this.cur=this._params(t||this.preset),this.preset=t||this.preset,this.next=null,this.fade=1,this._applySky()}_params(e){let t=this.planet,n=t.skies[e],i=vt.manifest.sky[n],r=kM[e],a=new te(t.skyTint).multiply(new te(r.sky));t.skyTints&&t.skyTints[e]&&a.multiply(new te(t.skyTints[e]));let c=NM[e],o=i.night?.8:Math.max(.035,i.el*Math.PI/180),l=d=>new F(Math.cos(d)*Math.sin(c),Math.sin(d),-Math.cos(d)*Math.cos(c)),h=new te(...i.zenith),u=Math.max(h.r,h.g,h.b,.01);return h.multiplyScalar(1/u).lerp(new te(1,.98,.95),.72),{tex:this.tex[n],yaw:i.az*Math.PI*2-c,tint:a,sunDir:l(o),light:l(Math.max(r.el,o)),sunI:r.sun,hemiI:r.hemi,sunCol:new te(r.col),night:i.night,fog:new te(...i.haze).multiply(a),fogSun:(i.night?new te(...i.haze):new te(...i.hazeSun)).multiply(a).multiply(new te(e==="sunset"?"#ffe0b8":e==="dawn"?"#ffe9d6":"#ffffff")),zen:h,gnd:new te(t.tint.g1).lerp(new te(1,1,1),.25),day:i.night?0:e==="day"?1:.8}}_applySky(){let e=this.skyMat.uniforms,t=this.next||this.cur;e.tA.value=this.cur.tex,e.yawA.value=this.cur.yaw,e.cTintA.value.copy(this.cur.tint),e.tB.value=t.tex,e.yawB.value=t.yaw,e.cTintB.value.copy(t.tint)}setPreset(e,t,n=6){if(!(!this.planet||e===this.preset&&!this.next)){if(this.preset=e,this.fadeTime=n,t){this.cur=this._params(e),this.next=null,this.fade=1,this._applySky();return}this.next&&(this.cur=this.next),this.next=this._params(e),this.fade=0,this._applySky()}}setShadows(e,t,n){if(this.sun.castShadow=e,e){let i=this.sun.shadow.camera;i.left=-t,i.right=t,i.top=t,i.bottom=-t,i.near=1,i.far=900,this.sun.shadow.mapSize.set(n,n),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.6,this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),i.updateProjectionMatrix()}}update(e,t,n,i,r,a){if(!this.cur)return;this.next&&(this.fade=Math.min(1,this.fade+e/(this.fadeTime||6)),this.fade>=1&&(this.cur=this.next,this.next=null,this._applySky()));let c=this.cur,o=this.next||this.cur,l=this.next?this.fade:0,h=l*l*(3-2*l),u=this.skyMat.uniforms;u.uMix.value=this.next?h:0,this.sunDir.copy(c.light).lerp(o.light,h).normalize(),this.day=c.day+(o.day-c.day)*h,this.horizon.copy(c.fog).lerp(o.fog,h);let d=this.rain||0,f=this.horizon.r*.3+this.horizon.g*.55+this.horizon.b*.15;this.horizon.lerp(C0.setRGB(f*.72,f*.76,f*.8),d*.8),this.sun.color.copy(c.sunCol).lerp(o.sunCol,h),this.sun.intensity=(c.sunI+(o.sunI-c.sunI)*h)*(1-this.weather*.35)*(1-d*.8),this.hemi.color.copy(c.zen).lerp(o.zen,h),this.hemi.groundColor.copy(c.gnd).lerp(o.gnd,h).multiplyScalar(.75),this.hemi.intensity=(c.hemiI+(o.hemiI-c.hemiI)*h)*(1-d*.12),this.hemi.color.lerp(C0.setRGB(.86,.92,1),d*.7),this.sun.position.set(n.x+this.sunDir.x*400,n.y+this.sunDir.y*400,n.z+this.sunDir.z*400),this.sun.target.position.set(n.x,n.y,n.z),this.sun.target.updateMatrixWorld(),this.fog.color.copy(this.horizon),u.cFog.value.copy(this.horizon),u.uHaze.value=this.weather,pt.uHazeSun.value.copy(c.fogSun).lerp(o.fogSun,h).lerp(this.horizon,d*.92),u.uRain.value=d,u.uT.value=a,u.tCloud.value=pt.lkNoise.value,this.flash=Math.max(0,(this.flash||0)-e/1.6),u.uFlash.value=Math.sin(Math.PI*this.flash)**2,pt.uZen.value.copy(c.zen).lerp(o.zen,h).multiplyScalar(.5*(.12+.88*this.day)).lerp(this.horizon,.25+d*.6);let p=zM.copy(c.sunDir).lerp(o.sunDir,h).normalize();pt.uSunFlat.value.set(p.x,p.z).normalize(),pt.uTime.value=a;let b=this.planet.mist,g=this.planet.terrain,m=OM[this.preset];this.mistK=this.mistK===void 0?m:this.mistK+(m-this.mistK)*Math.min(1,e*.4);let _=g.water?g.level+1:n.y-4,y=pt.uMist.value;y.x=Math.abs(y.x-_)>60?_:y.x+(_-y.x)*Math.min(1,e*.25),y.y=b[0]*this.mistK*(.8+this.weather+d*.9),y.z=1/b[1];let v=UM[this.preset];this.nightK=this.nightK===void 0?v:this.nightK+(v-this.nightK)*Math.min(1,e*.35),pt.uNight.value=Math.min(1,this.nightK+d*.3*this.day),pt.uCloud.value=(.12+.4*this.day)*(1-d),pt.uHeadI.value=Math.max(0,1-this.day*1.6*(1-d*.25))*2.6,u.uSun.value.copy(p),u.cSun.value.copy(this.sun.color).multiplyScalar(1.6*this.day*(1-this.weather*.7)*(1-d)),this.fog.near=i*.03,this.fog.far=i*(1-this.weather*.4)*(1-d*.3)*(this.planet.haze||1),this.sky.position.copy(t.position);let S=t.far*.8;for(let T of this.bodies.children){let x=T.userData.b;T.position.set(Math.cos(x.el)*Math.sin(x.az),Math.sin(x.el),-Math.cos(x.el)*Math.cos(x.az)).multiplyScalar(S).add(t.position),T.scale.setScalar(S*Math.tan(x.deg*Math.PI/360)),T.material.uniforms.uSun.value.copy(p).y+=.35,T.material.uniforms.uDay.value=this.day,T.visible=d<.6,T.material.blendDst=this.day>.4?na:or}if(this.renderer.toneMappingExposure=1,r){let T=r.uniforms;T.cSky.value.copy(this.horizon).lerp(BM.copy(c.zen).lerp(o.zen,h).multiplyScalar(.55*(.15+.85*this.day)),.35),T.uSunDir.value.copy(this.sunDir),T.cSun.value.copy(this.sun.color).multiplyScalar(this.day),T.uLight.value=.3+.7*this.day,T.uTime.value=a}}},zM=new F,C0=new te;var jl=[{id:"ember",name:"Ember",trim:"#e2582a",hull:"#f4efe6"},{id:"teal",name:"Lagoon",trim:"#1f9c98",hull:"#f2f0ea"},{id:"gold",name:"Marigold",trim:"#eda62b",hull:"#d9dde2"},{id:"rose",name:"Rose",trim:"#d9587c",hull:"#f5ebea"},{id:"night",name:"Midnight",trim:"#5fc8ff",hull:"#5d6675"}],Ro={vmax:74,boost:118,accel:21,boostAccel:36,brake:36,steerLo:1.6,steerHi:.78,grip:4.6,hover:1.25,k:40,c:7.5,bank:.85,len:6},br={ship_executioner:{name:"Kestrel",...Ro,len:6.4,jets:[[-.82,.32],[-.2,.36],[.2,.36],[.82,.32]],jet:.62},ship_striker:{name:"Heron",...Ro,vmax:80,boost:125,steerHi:.72,len:6.6,jets:[[-.3,.36],[.3,.36]],jet:.7},ship_dispatcher:{name:"Swift",...Ro,vmax:78,grip:5.2,len:7,jets:[[-.22,.3],[.22,.3]],jet:.7},ship_challenger:{name:"Badger",...Ro,vmax:66,accel:17,grip:6,bank:.6,len:6.6,jets:[[-.26,.3],[.26,.3]],jet:.9},ship_omen:{name:"Manta",...Ro,vmax:86,boost:135,accel:25,steerHi:.68,len:7,jets:[[-.12,.4],[.12,.4]],jet:.8}};function of(s){return new Ut({transparent:!0,depthWrite:!1,blending:oi,fog:!1,toneMapped:!1,uniforms:{c:{value:new te(s)},uK:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; vec4 mv = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 ); vec2 s = vec2( length( modelMatrix[0].xyz ), length( modelMatrix[1].xyz ) ); mv.xy += position.xy * s; gl_Position = projectionMatrix * mv; }",fragmentShader:"varying vec2 vUv; uniform vec3 c; uniform float uK; void main(){ float r = length( vUv ); float a = exp( -r * r * 5.0 ) - 0.007; float core = smoothstep( 0.32, 0.05, r ); if ( a < 0.0 ) discard; gl_FragColor = vec4( ( c * a + vec3( core ) * 0.8 ) * uK, 1.0 ); }"})}var HM=new Cn(1,1),Yl=class{constructor(e,t=13){this.n=t,this.pts=[];let n=this.geo=new ft;this.p=new Float32Array(t*6),this.a=new Float32Array(t*2),n.setAttribute("position",new Ge(this.p,3).setUsage($n)),n.setAttribute("aA",new Ge(this.a,1).setUsage($n));let i=[];for(let r=0;r<t-1;r++)i.push(r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2);n.setIndex(i),this.mat=new Ut({transparent:!0,depthWrite:!1,side:jt,blending:oi,fog:!1,uniforms:{c:{value:new te}},vertexShader:"attribute float aA; varying float v; void main(){ v = aA; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:"varying float v; uniform vec3 c; void main(){ gl_FragColor = vec4( c * v * v, 1.0 ); }"}),this.mesh=new ct(n,this.mat),this.mesh.frustumCulled=!1,this.origin=new F,e.add(this.mesh)}reset(){this.pts.length=0}update(e,t,n,i,r){let a=this.pts,c=a[0];c&&c.p.distanceTo(e)>40&&(a.length=0),!a[1]||a[1].p.distanceTo(e)>.9?(a.unshift({p:e.clone(),s:i,rx:t,rz:n}),a.length>this.n&&a.pop()):(a[0].p.copy(e),a[0].s=i),this.mesh.position.copy(e),this.mat.uniforms.c.value.copy(r);for(let o=0;o<this.n;o++){let l=a[Math.min(o,a.length-1)],h=1-o/(this.n-1),u=.05*(.3+h),d=l.p.x-e.x,f=l.p.y-e.y,p=l.p.z-e.z;this.p.set([d-l.rx*u,f,p-l.rz*u,d+l.rx*u,f,p+l.rz*u],o*6),this.a[o*2]=this.a[o*2+1]=o<a.length?h*l.s:0}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aA.needsUpdate=!0}};function GM(s,e){let i=s.size.x,r=s.size.z,a=new Map;for(let c of s.parts){let o=c.geometry.attributes.position;for(let l=0;l<o.count;l++){let h=o.getX(l),u=o.getY(l),d=o.getZ(l),f=Math.min(6,Math.floor((h/i+.5)*7))*5+Math.min(4,Math.floor((d/r+.5)*5)),p=a.get(f);(!p||u<p.y)&&a.set(f,{x:h,y:u,z:d})}}return[...a.values()].map(c=>new F(-c.x*e,c.y*e-.55,-c.z*e))}var P0=.3,gr=new F,Jl=class{constructor(e){this.scene=e,this.root=new yt,this.bodyPivot=new yt,this.root.add(this.bodyPivot),e.add(this.root),this.pos=new F,this.vel=new F,this.yaw=0,this.roll=0,this.pitch=0,this.speed=0,this.yawRate=0,this.steerS=0,this.odometer=0,this.airborne=0,this.boosting=!1,this.throttleVis=0,this.shake=0,this.groundY=0,this.hit=0,this.overLiquid=null,this.spec=br.ship_executioner,this.flames=[]}async init(e){let t=await cs("circle");this.flameMat=of("#59b8ff"),this.trails=[new Yl(this.scene),new Yl(this.scene)],this._tp=new F,this._tc=new te,e!=="low"&&(this.head=new tr(16773596,0,140,.5,.6,1.2),this.head.position.set(0,2.2,-3),this.head.target.position.set(0,-1.5,-46),this.root.add(this.head,this.head.target)),this.blob=new ct(new Cn(1,1).rotateX(-Math.PI/2),new hn({map:t,color:0,transparent:!0,opacity:.5,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4})),this.blob.renderOrder=2,this.scene.add(this.blob)}async setType(e,t){br[e]||(e="ship_executioner"),this.type=e,this.spec=br[e];let n=jl.find(h=>h.id===t)||jl[0],i=this.job=(this.job||0)+1,r=await Jd(e);if(i!==this.job)return;this.mesh&&(this.bodyPivot.remove(this.mesh),this.mesh.traverse(h=>{h.material&&h.material.dispose()}));for(let h of this.flames)this.bodyPivot.remove(h);let a=new yt,c=this.spec.len/Math.max(r.size.x,r.size.z);for(let h of r.parts){let u=new ct(h.geometry,Hl(h.map,n));u.castShadow=!0,a.add(u)}a.scale.setScalar(c),a.rotation.y=Math.PI,a.position.y=-.55,this.mesh=a,this.bodyPivot.add(a),this.hull=GM(r,c),this.hullLow=this.hull.map(h=>h.y).sort((h,u)=>h-u)[Math.min(10,this.hull.length-1)];let o=r.size.z*c,l=r.size.x*c;this.flames=this.spec.jets.map(([h,u])=>{let d=new ct(HM,this.flameMat);return d.position.set(h*l/2,-.55+u*r.size.y*c,o/2-.1),d.renderOrder=5,this.bodyPivot.add(d),d});for(let h of this.trails)h.reset();this.blob.scale.set(l*1.15,1,o*1.15)}place(e,t){let n=e.pointAt(t,{});this.pos.set(n.x+Math.cos(n.h)*fr,n.y+this.spec.hover,n.z+Math.sin(n.h)*fr),this.yaw=n.h,this.vel.set(0,0,0),this.speed=0,this.roadIdx=Math.floor(t)}update(e,t,n,i,r){let a=this.spec,c=n.road;this.roadIdx=c.track(this.pos.x,this.pos.z,this.roadIdx||0);let o=t.throttle,l=t.brake,h=t.steer,u=t.boost;if(i&&i.on){let Z=i.control(this,c,r);o=Z.throttle,l=Z.brake,h=Z.steer,u=!1}this.boosting=u&&o>.1;let d=Math.sin(this.yaw),f=-Math.cos(this.yaw),p=Math.cos(this.yaw),b=Math.sin(this.yaw),g=this.vel.x*d+this.vel.z*f,m=this.vel.x*p+this.vel.z*b,_=this.boosting?a.boost:a.vmax,y=0;if(o>0){let Z=this.boosting?a.boostAccel:a.accel;y+=o*Z*Math.max(0,1-Math.max(0,g)/_),g>_&&(y-=(g-_)*.8)}l>0&&(y-=(g>.5?a.brake:8)*l),y-=.9+35e-5*g*Math.abs(g),o===0&&l===0&&Math.abs(g)<.6&&(g*=.9),g+=y*e,g<-12&&(g=-12),this.steerS+=(h-this.steerS)*Math.min(1,e*7);let v=Ot(Math.abs(g)/a.vmax,0,1.6),S=Zm(a.steerLo,a.steerHi,Math.min(1,v))*(v<.08?.5+v*6:1);this.yawRate=this.steerS*S*(g<-.5?-1:1),this.yaw+=this.yawRate*e;let T=this.boosting?a.grip*.65:a.grip;m*=Math.exp(-T*e);let x=Math.sin(this.yaw),w=-Math.cos(this.yaw),N=Math.cos(this.yaw),C=Math.sin(this.yaw);this.vel.x=x*g+N*m,this.vel.z=w*g+C*m;let k=n.groundAt(this.pos.x,this.pos.z);this.groundY=k;let O=this.pos.y-k,H=a.hover*3.2,A=-14;O<H?(A+=14+a.k*(a.hover-O)-a.c*this.vel.y,this.airborne=Math.max(0,this.airborne-e*4)):this.airborne=Math.min(1,this.airborne+e*2),t.hop&&O<H&&(this.vel.y=7.5,t.hop=!1),this.vel.y+=A*e,this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.pos.y+=this.vel.y*e;let G=n.groundAt(this.pos.x,this.pos.z);this.pos.y<G+.35&&(this.pos.y=G+.35,this.vel.y<0&&(this.vel.y<-9&&(this.shake=Math.min(1,this.shake+.4)),this.vel.y=0));let I=this._col||(this._col={});if(n.collide(this.pos.x,this.pos.z,1,I)){this.pos.x+=I.nx*I.pen,this.pos.z+=I.nz*I.pen;let Z=this.vel.x*I.nx+this.vel.z*I.nz;Z<0&&(this.vel.x-=Z*I.nx*1.5,this.vel.z-=Z*I.nz*1.5,this.vel.x*=.55,this.vel.z*=.55,this.hit=Math.min(1,-Z/30+.2),this.shake=Math.min(1,this.shake+this.hit))}this.overLiquid=n.liquidAt(this.pos.x,this.pos.z),this.speed=Math.hypot(this.vel.x,this.vel.z),this.odometer+=this.speed*e;let P=n.groundAt(this.pos.x+x*4,this.pos.z+w*4),V=(P-this.groundY)/4;if(V>.75&&g>5){let Z=Math.min(.95,(V-.75)*1.4)*e*4;this.vel.x-=x*g*Z,this.vel.z-=w*g*Z}let L=n.groundAt(this.pos.x-x*3,this.pos.z-w*3),W=Math.atan2(P-L,7)*(1-this.airborne*.7)+Ot(this.vel.y*.02,-.25,.25)*this.airborne;W+=Ot(-y*.004,-.06,.06),this.pitch+=(W-this.pitch)*Math.min(1,e*6);let q=n.groundAt(this.pos.x+N*2.5,this.pos.z+C*2.5),re=n.groundAt(this.pos.x-N*2.5,this.pos.z-C*2.5),ie=Ot(Math.atan2(q-re,5),-.6,.6)*(1-this.airborne*.8),z=ie+Ot(-this.yawRate*Math.max(0,g)*.017*a.bank,-.5,.5)-this.steerS*.06*a.bank;this.roll+=((this.calm?ie+(z-ie)*.45:z)-this.roll)*Math.min(1,e*(this.calm?2:5)),this.throttleVis+=((this.boosting?1.6:o)-this.throttleVis)*Math.min(1,e*6),this.shake=Math.max(0,this.shake-e*1.8),this.hit=Math.max(0,this.hit-e*2)}syncVisual(e,t,n,i){if(this.root.position.copy(this.pos),this.bodyPivot.position.set(0,Math.sin(e*2.3)*.05+Math.sin(e*5.1)*.015,0),this.root.rotation.order="YXZ",this.root.rotation.set(this.pitch,-this.yaw,this.roll),this.hull&&n){let a=0,c=0,o=this.bodyPivot.position.y;for(let u of this.hull)if(gr.set(u.x,u.y+o,u.z).applyEuler(this.root.rotation).add(this.pos),a=Math.max(a,n.groundAt(gr.x,gr.z)+P0-gr.y),u.y<this.hullLow){let d=gr.x+this.vel.x*.16,f=gr.z+this.vel.z*.16;c=Math.max(c,n.groundAt(d,f)+P0-gr.y-this.vel.y*.16)}let l=this.lift||0,h=Math.min(3,Math.max(a,c));this.lift=Math.max(a,l+(h-l)*(1-Math.exp(-i*(h>l?14:4)))),this.root.position.y+=this.lift}let r=.5+this.throttleVis*.6+Math.sin(e*40)*.05;for(let a of this.flames)a.scale.setScalar(2.1*this.spec.jet*r);if(this.flameMat){let a=this.flameMat.uniforms.c.value;a.setRGB(this.boosting?1:.25,this.boosting?.6:.62,this.boosting?.25:1),this.root.updateMatrixWorld(!0);let c=Ot(this.speed/this.spec.vmax,0,1.4)*(.03+.5*(1-t))*(this.boosting?2:1)+(this.boosting?.25:0),o=Math.cos(this.yaw),l=Math.sin(this.yaw);this._tc.copy(a),this.boosting||this._tc.setRGB(.08,.4,1),[this.flames[0],this.flames[this.flames.length-1]].forEach((h,u)=>{h.getWorldPosition(this._tp),this.trails[u].update(this._tp,o,l,Math.sqrt(c),this._tc)})}this.head&&(this.head.intensity=(1-t)*70),this.blob&&(this.blob.position.set(this.pos.x,this.groundY+.08,this.pos.z),this.blob.rotation.y=-this.yaw,this.blob.material.opacity=Ot(.6-(this.pos.y-this.groundY)*.08,.05,.6)*(.4+.6*t)*(this.mapShadow?.45:1))}},$l=class{constructor(){this.on=!1,this.speed=.75,this.lane=fr,this._p={},this._f={}}control(e,t,n){let r=14+Math.max(8,e.speed)*.75,a=t.pointAt(e.roadIdx+r/4,this._p),c=a.x+Math.cos(a.h)*this.lane,o=a.z+Math.sin(a.h)*this.lane,h=Math.atan2(c-e.pos.x,-(o-e.pos.z))-e.yaw;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;let d=t.pointAt(e.roadIdx+r*2.5/4,this._f).h-a.h,f=e.spec.vmax*this.speed*Ot(1-Math.abs(d)*1.6,.45,1);if(t.townAt(e.roadIdx+20)&&(f=Math.min(f,22)),n){let m=n.leaderAhead(e.roadIdx,this.lane>0?1:-1,45);m&&(f=Math.min(f,Math.max(0,m.speed-1+(m.gap-20)*.3)))}let p=e.calm?Ot(h*1.7-e.yawRate*.45,-.6,.6):Ot(h*2.6-e.yawRate*.25,-1,1),b=e.speed<f?Ot((f-e.speed)*.2+.3,0,1):0,g=e.speed>f+6?.5:0;return{steer:p,throttle:b,brake:g}}};var Co=["Chase","Low chase","Cockpit","Cinematic","Drift","Window"],cf={chase:0,low:1,cockpit:2,cine:3,drift:4,window:5},Is=new F,bT=new F,I0=new Kt,Zl=class{constructor(e){this.cam=e,this.mode=0,this.yawS=0,this.orbYaw=0,this.orbPitch=0,this.idle=0,this.pos=new F,this.look=new F,this.cine={t:99,x:0,y:0,z:0,kind:0},this.first=!0,this.calm=!1,this.ySm=0,this.t=0,this.pit=0}get cabin(){return this.mode===2||this.mode===5}next(){this.mode=(this.mode+1)%Co.length,this.first=!0,this.cine.t=99}drag(e,t){this.orbYaw-=e*.006,this.orbPitch=Ot(this.orbPitch+t*.004,-.35,.9),this.idle=0}update(e,t,n,i,r){let a=this.cam,c=this.calm;this.t+=e,this.ySm=this.first?t.pos.y:this.ySm+(t.pos.y-this.ySm)*(1-Math.exp(-e/(c||this.mode>3?.8:.05)));let o=Ot(t.speed/t.spec.vmax,0,1.7);this.idle+=e,this.idle>2&&!i.dragging&&(this.orbYaw*=Math.exp(-e*1.5),this.orbPitch*=Math.exp(-e*1.5));let l=t.yaw-this.yawS;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;this.yawS+=l*Math.min(1,e*(this.first?100:c||this.mode>3?1.1:4.5));let h=c?58:54+o*9+(t.boosting?8:0);if(this.mode===4||this.mode===3&&c){let u=this.yawS+this.orbYaw+Math.sin(this.t*.045)*.42,d=12.5+Math.sin(this.t*.031+1)*2.5,f=3.6+Math.sin(this.t*.037+2)*1.3+this.orbPitch*d;this.pos.set(t.pos.x-Math.sin(u)*d,this.ySm+f,t.pos.z+Math.cos(u)*d);let p=n.groundAt(this.pos.x,this.pos.z)+1.4;this.lift=Math.max(p-this.pos.y,(this.lift||0)*Math.exp(-e*.8),0),this.pos.y+=this.lift,a.position.copy(this.pos),a.up.set(0,1,0),a.lookAt(t.pos.x+Math.sin(this.yawS)*14,this.ySm+2.1,t.pos.z-Math.cos(this.yawS)*14),h=56}else if(this.mode===5){let u=this.yawS+1.12+this.orbYaw,d=Math.cos(t.yaw),f=Math.sin(t.yaw);this.pos.set(t.pos.x+d*3.4,this.ySm+2.8,t.pos.z+f*3.4);let p=n.groundAt(this.pos.x,this.pos.z)+1.2;this.pos.y<p&&(this.pos.y=p),a.position.copy(this.pos),a.up.set(0,1,0),a.lookAt(this.pos.x+Math.sin(u)*20,this.pos.y+1.2-this.orbPitch*14,this.pos.z-Math.cos(u)*20),h=52}else if(this.mode===0||this.mode===1){let u=this.mode===1,d=this.yawS+this.orbYaw,f=Math.sin(d),p=-Math.cos(d),b=(u?7.6:10.8)+o*1.6,g=(u?1.7:3.5)+this.orbPitch*b;Is.set(t.pos.x-f*b,t.pos.y+g,t.pos.z-p*b),c&&(Is.y=this.ySm+g);let m=this.first||c?1:1-Math.exp(-e*(u?12:9));this.pos.lerp(Is,m);let _=n.groundAt(this.pos.x,this.pos.z)+.9;this.pos.y<_&&(this.pos.y=_);let y=16*Ot(1-Math.abs(this.orbYaw)/1.1,0,1);this.look.set(t.pos.x+Math.sin(this.yawS)*y,(c?this.ySm:t.pos.y)+(u?1.1:1.7),t.pos.z-Math.cos(this.yawS)*y),a.position.copy(this.pos),a.up.set(0,1,0),a.lookAt(this.look),c||a.rotateZ(-t.roll*.18)}else if(this.mode===2)Is.set(0,1.5,-.6),t.root.updateMatrixWorld(),Is.applyMatrix4(t.root.matrixWorld),a.position.copy(Is),t.root.getWorldQuaternion(I0),c?(this.pit+=(t.pitch-this.pit)*(1-Math.exp(-e/1.2)),a.rotation.set(this.pit*.5,-t.yaw,t.roll*.12,"YXZ")):a.quaternion.copy(I0),a.rotateY(this.orbYaw),a.rotateX(-.06-this.orbPitch*.5),c||(h+=8),this.pos.copy(a.position);else{let u=this.cine;u.t+=e;let d=t.pos.x-u.x,f=t.pos.z-u.z,p=Math.sin(t.yaw),b=-Math.cos(t.yaw),g=-(d*p+f*b)<-40;if(u.t>10||g||Math.hypot(d,f)>400){u.t=0,u.kind=(u.kind+1)%3;let v=n.road.pointAt(t.roadIdx+30+Math.random()*40,{}),S=Math.random()<.5?-1:1,T=14+Math.random()*30;u.x=v.x+Math.cos(v.h)*T*S,u.z=v.z+Math.sin(v.h)*T*S,u.y=n.groundAt(u.x,u.z)+1.5+Math.random()*(u.kind===2?30:9)}if(u.kind===1){let y=this.yawS+1.2;Is.set(t.pos.x+Math.sin(y)*16,t.pos.y+5,t.pos.z-Math.cos(y)*16),this.pos.lerp(Is,this.first?1:1-Math.exp(-e*3))}else this.pos.set(u.x,u.y,u.z);let m=n.groundAt(this.pos.x,this.pos.z)+1;this.pos.y<m&&(this.pos.y=m),a.position.copy(this.pos),a.up.set(0,1,0),a.lookAt(t.pos.x,t.pos.y+.8,t.pos.z);let _=a.position.distanceTo(t.pos);h=Ot(2*Math.atan(9/_)*180/Math.PI,14,70)}if(t.shake>0&&!c){let u=t.shake*.25;a.position.x+=(Math.random()-.5)*u,a.position.y+=(Math.random()-.5)*u}o>.8&&this.mode!==3&&!c&&(a.position.y+=Math.sin(r*37)*.012*o),a.fov+=(h-a.fov)*Math.min(1,e*3),a.updateProjectionMatrix(),this.first=!1}};var VM={dust:{n:1,box:90,wind:[16,-.6,5],size:.1,color:"#ffe9c8",opacity:.22,additive:!1},snow:{n:1,box:70,wind:[1.5,-5,.8],size:.16,color:"#ffffff",opacity:.9,additive:!1},ash:{n:1,box:80,wind:[1.2,-2.2,.6],size:.16,color:"#8a817c",opacity:.75,additive:!1,embers:!0},spores:{n:.5,box:80,wind:[.4,.25,.3],size:.12,color:"#e9ffb0",opacity:.7,additive:!0},salt:{n:.5,box:80,wind:[7,-.3,2],size:.1,color:"#ffffff",opacity:.35,additive:!1}},Ql=class{constructor(e,t,n){this.scene=e,this.count=t,this.points=null,this.intensity=1,this.sprites=n}setPlanet(e){this.points&&(this.scene.remove(this.points),this.points.geometry.dispose(),this.points.material.dispose());let t=VM[e.weather];if(!t){this.points=null;return}this.cfg=t;let n=Math.floor(this.count*t.n),i=new Float32Array(n*3),r=new Float32Array(n);for(let o=0;o<n;o++)i[o*3]=Math.random()*t.box,i[o*3+1]=Math.random()*t.box,i[o*3+2]=Math.random()*t.box,r[o]=Math.random();let a=new ft;a.setAttribute("position",new Ge(i,3)),a.setAttribute("aRnd",new Ge(r,1));let c=new Ut({transparent:!0,depthWrite:!1,blending:t.additive?oi:Rs,uniforms:{uMap:{value:e.weather==="snow"?this.sprites.snowflake1:this.sprites.circle},uOff:{value:new F},uBox:{value:t.box},uSize:{value:t.size},uColor:{value:new te(t.color)},uOpacity:{value:t.opacity},uTime:{value:0},uEmber:{value:t.embers?1:0},uGlow:{value:1},uPx:{value:1}},vertexShader:`
uniform vec3 uOff; uniform float uBox; uniform float uSize; uniform float uTime; uniform float uPx;
attribute float aRnd; varying float vR; varying float vFade;
void main(){
  vec3 p = mod( position - uOff + vec3( sin( uTime * 0.7 + aRnd * 40.0 ), cos( uTime * 0.9 + aRnd * 17.0 ), 0.0 ) * 0.6 * aRnd, uBox ) - uBox * 0.5;
  vR = aRnd;
  vec4 mv = modelViewMatrix * vec4( p, 1.0 );
  vFade = smoothstep( uBox * 0.5, uBox * 0.3, length( p ) ) * smoothstep( 3.0, 9.0, -mv.z );
  gl_PointSize = min( uSize * ( 0.6 + aRnd ) * uPx * 420.0 / max( 0.5, -mv.z ), 14.0 * uPx );
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:`
uniform vec3 uColor; uniform float uOpacity; uniform float uEmber; uniform float uGlow; uniform sampler2D uMap;
varying float vR; varying float vFade;
void main(){
  vec4 tx = texture2D( uMap, gl_PointCoord );
  float a = tx.a * max( tx.r, 0.0 ) * uOpacity * vFade;
  vec3 c = uColor;
  if ( uEmber > 0.5 && vR > 0.93 ) { c = vec3( 2.2, 0.8, 0.2 ); a *= 1.4; }
  gl_FragColor = vec4( c * uGlow, a );
}`});this.points=new Ai(a,c),this.points.frustumCulled=!1,this.scene.add(this.points),this.drift=new F}update(e,t,n,i,r){if(!this.points)return;let a=this.cfg,c=this.points.material.uniforms;this.drift.x+=a.wind[0]*e,this.drift.y+=a.wind[1]*e,this.drift.z+=a.wind[2]*e;let o=a.box,l=h=>(h%o+o)%o;c.uOff.value.set(l(t.position.x-this.drift.x),l(t.position.y-this.drift.y),l(t.position.z-this.drift.z)),this.points.position.copy(t.position),c.uTime.value=n,c.uPx.value=r,c.uOpacity.value=a.opacity*this.intensity,c.uGlow.value=a.additive?.4+(1-i)*1.6:.35+.65*i,this.points.visible=this.intensity>.01}},eh=class{constructor(e,t,n=260){this.n=n,this.i=0,this.origin=new F;let i=new ft;this.pos=new Float32Array(n*3),this.vel=new Float32Array(n*3),this.life=new Float32Array(n),this.max=new Float32Array(n).fill(1),this.size=new Float32Array(n),this.col=new Float32Array(n*3),i.setAttribute("position",new Ge(this.pos,3).setUsage($n)),i.setAttribute("aLife",new Ge(this.life,1).setUsage($n)),i.setAttribute("aSize",new Ge(this.size,1).setUsage($n)),i.setAttribute("aCol",new Ge(this.col,3).setUsage($n)),this.mat=new Ut({transparent:!0,depthWrite:!1,uniforms:{uPx:{value:1},uLight:{value:1},uMap:{value:t.circle}},vertexShader:`
attribute float aLife; attribute float aSize; attribute vec3 aCol; uniform float uPx;
varying float vL; varying vec3 vC;
void main(){
  vL = aLife; vC = aCol;
  vec4 mv = modelViewMatrix * vec4( position, 1.0 );
  gl_PointSize = aLife > 0.0 ? min( aSize * uPx * 620.0 / max( 0.5, -mv.z ), 150.0 * uPx ) : 0.0; vL *= smoothstep( 2.0, 6.0, -mv.z );
  gl_Position = projectionMatrix * mv;
}`,fragmentShader:`
uniform float uLight; uniform sampler2D uMap; varying float vL; varying vec3 vC;
void main(){
  float rr = length( gl_PointCoord - 0.5 ) * 2.0;
  float a = ( 1.0 - smoothstep( 0.0, 1.0, rr ) ) * clamp( vL * vL, 0.0, 1.0 ) * 0.16;
  gl_FragColor = vec4( vC * uLight, a );
}`}),this.points=new Ai(i,this.mat),this.points.frustumCulled=!1,e.add(this.points),this.c=new te,this.acc=0}setColor(e){this.base=new te(e)}update(e,t,n,i,r,a){if(!this.base)return;if(t.pos.distanceTo(this.origin)>800){let p=this.origin.x-t.pos.x,b=this.origin.y-t.pos.y,g=this.origin.z-t.pos.z;for(let m=0;m<this.n;m++)this.pos[m*3]+=p,this.pos[m*3+1]+=b,this.pos[m*3+2]+=g;this.origin.copy(t.pos)}this.points.position.copy(this.origin);let c=t.pos.y-t.groundY,o=t.overLiquid,h=c<3.2?Ot(t.speed/8,0,14)*4.5*1.3*(1-c/3.2):0;this.acc+=h*e;let u=Math.sin(t.yaw),d=-Math.cos(t.yaw);for(;this.acc>=1;){this.acc-=1;let p=this.i;this.i=(this.i+1)%this.n;let b=(Math.random()-.5)*2.2;this.pos[p*3]=t.pos.x-this.origin.x-u*1.6+Math.cos(t.yaw)*b,this.pos[p*3+1]=t.groundY-this.origin.y+.25,this.pos[p*3+2]=t.pos.z-this.origin.z-d*1.6+Math.sin(t.yaw)*b;let g=t.speed*(.08+Math.random()*.12);this.vel[p*3]=-u*g+Math.cos(t.yaw)*b*2.5+t.vel.x*.55,this.vel[p*3+1]=1.2+Math.random()*(o==="water"?6:3.2),this.vel[p*3+2]=-d*g+Math.sin(t.yaw)*b*2.5+t.vel.z*.55,this.max[p]=.9+Math.random()*1.4,this.life[p]=1,this.size[p]=.3+Math.random()*.45,o==="water"?this.c.set("#e8f2f6"):o==="lava"?this.c.set("#ffb070").multiplyScalar(2):o==="ice"?this.c.set("#eef6ff"):this.c.copy(this.base);let m=.9+Math.random()*.2;this.col[p*3]=this.c.r*m,this.col[p*3+1]=this.c.g*m,this.col[p*3+2]=this.c.b*m}for(let p=0;p<this.n;p++){if(this.life[p]<=0)continue;this.life[p]-=e/this.max[p],this.vel[p*3+1]-=3.5*e;let b=Math.exp(-e*1.6);this.vel[p*3]*=b,this.vel[p*3+2]*=b,this.pos[p*3]+=this.vel[p*3]*e,this.pos[p*3+1]+=this.vel[p*3+1]*e,this.pos[p*3+2]+=this.vel[p*3+2]*e,this.size[p]+=e*1.4}let f=this.points.geometry.attributes;f.position.needsUpdate=!0,f.aLife.needsUpdate=!0,f.aSize.needsUpdate=!0,f.aCol.needsUpdate=!0,this.mat.uniforms.uPx.value=r,this.mat.uniforms.uLight.value=.3+.7*i}},th=class{constructor(e,t=70){this.n=t;let n=new Float32Array(t*6);this.data=[];for(let r=0;r<t;r++)this.data.push(this._spawn({},!0));let i=new ft;i.setAttribute("position",new Ge(n,3).setUsage($n)),this.mat=new Ss({color:16777215,transparent:!0,opacity:0,blending:oi,depthWrite:!1,fog:!1}),this.lines=new ws(i,this.mat),this.lines.frustumCulled=!1,e.add(this.lines)}_spawn(e,t){let n=Math.random()*Math.PI*2,i=2.2+Math.random()*6;return e.x=Math.cos(n)*i,e.y=Math.sin(n)*i*.65,e.z=t?-Math.random()*70:-70+Math.random()*10,e.len=3+Math.random()*6,e}update(e,t,n){let i=Ot((t-.72)*2.2,0,1)+(n?.35:0);if(this.mat.opacity=Math.min(.55,i*.45),this.lines.visible=this.mat.opacity>.01,!this.lines.visible)return;let r=this.lines.geometry.attributes.position.array,a=60+t*90;for(let c=0;c<this.n;c++){let o=this.data[c];o.z+=a*e,o.z>1&&this._spawn(o,!1),r[c*6]=o.x,r[c*6+1]=o.y,r[c*6+2]=o.z,r[c*6+3]=o.x,r[c*6+4]=o.y,r[c*6+5]=o.z-o.len*(.5+t)}this.lines.geometry.attributes.position.needsUpdate=!0}};function L0(s,e){return new Promise(t=>{let n=s.getContext("2d");s.width=innerWidth,s.height=innerHeight,s.style.display="block";let i=s.width,r=s.height,a=i/2,c=r/2,o=Array.from({length:420},()=>({a:Math.random()*Math.PI*2,r:10+Math.random()*Math.max(i,r)*.6,s:.4+Math.random()})),l=performance.now(),h=!1,u=!1,d=0,f=0,p=3;function b(){if(u){n.fillStyle="#fff",n.fillRect(0,0,i,r),requestAnimationFrame(b);return}let g=(performance.now()-l-d)/1e3,m=g/p;n.globalAlpha=1,n.fillStyle=`rgba(2,4,12,${m<.12?m/.12:1})`,n.fillRect(0,0,i,r);let _=Math.pow(Math.min(1,g/1.2),2.5);n.lineCap="round";for(let y of o){let v=y.r*(1+_*.15),S=v*(1+_*2.4*y.s)+2;y.r*=1+_*.05*y.s,y.r>Math.max(i,r)&&(y.r=20+Math.random()*120);let T=Math.cos(y.a),x=Math.sin(y.a);n.strokeStyle=`rgba(${180+75*_|0},${210+45*_|0},255,${.6+.4*_})`,n.lineWidth=1+y.s*1.5*_,n.beginPath(),n.moveTo(a+T*v,c+x*v),n.lineTo(a+T*S,c+x*S),n.stroke()}if(g>1.2){let y=Math.min(1,(g-1.2)/.6),v=n.createRadialGradient(a,c,0,a,c,Math.max(i,r)*.7);v.addColorStop(0,`rgba(255,255,255,${y})`),v.addColorStop(.4,`rgba(120,170,255,${y*.5})`),v.addColorStop(1,"rgba(0,0,30,0)"),n.fillStyle=v,n.fillRect(0,0,i,r)}if(g>1.85&&!h){h=!0,u=!0,f=performance.now(),n.fillStyle="#fff",n.fillRect(0,0,i,r),Promise.resolve(e()).then(()=>{d+=performance.now()-f,u=!1}),requestAnimationFrame(b);return}if(g>1.8){let y=Ot(1-(g-2.1)/.9,0,1);n.fillStyle=`rgba(255,255,255,${y})`,n.fillRect(0,0,i,r),s.style.opacity=String(y>.999?1:y)}g<p?requestAnimationFrame(b):(s.style.display="none",s.style.opacity="1",t())}requestAnimationFrame(b)})}var nh=class{constructor(e,t){let n=new Float32Array(t*6),i=new Float32Array(t*2),r=new Float32Array(t*2);for(let c=0;c<t;c++){let o=Math.random(),l=Math.random(),h=Math.random(),u=Math.random();n.set([o,l,h,o,l,h],c*6),i[c*2+1]=1,r[c*2]=r[c*2+1]=u}let a=new ft;a.setAttribute("position",new Ge(n,3)),a.setAttribute("aEnd",new Ge(i,1)),a.setAttribute("aRnd",new Ge(r,1)),this.mat=new Ut({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{uOff:{value:new F},uDir:{value:new F(0,-1,0)},uAmt:{value:0},uCol:{value:new te}},vertexShader:`uniform vec3 uOff, uDir; uniform float uAmt; attribute float aEnd, aRnd; varying float vA;
const vec3 B = vec3( 44.0, 26.0, 44.0 );
void main(){
  vec3 p = mod( position * B - uOff, B ) - B * 0.5;
  float d = length( p.xz );
  vA = step( aRnd, uAmt ) * smoothstep( 1.5, 6.0, d ) * ( 1.0 - smoothstep( 12.0, 22.0, d ) ) * ( 0.35 + 0.65 * aEnd );
  p += uDir * aEnd * ( 0.7 + 0.6 * aRnd );
  gl_Position = projectionMatrix * modelViewMatrix * vec4( p, 1.0 );
}`,fragmentShader:"uniform vec3 uCol; varying float vA; void main(){ if ( vA < 0.01 ) discard; gl_FragColor = vec4( uCol, vA * 0.62 ); }"}),this.lines=new ws(a,this.mat),this.lines.frustumCulled=!1,this.lines.visible=!1,e.add(this.lines),this.scene=e,this.drift=new F,this.last=new F,this.v=new F}dispose(){this.scene.remove(this.lines),this.lines.geometry.dispose(),this.mat.dispose()}update(e,t,n,i,r){this.lines.visible=n>.02;let a=t.position,c=this.mat.uniforms,o=[44,26,44];if(e>0&&this.v.lerp(WM.copy(a).sub(this.last).divideScalar(Math.max(e,.001)).clampLength(0,60),Math.min(1,e*4)),this.last.copy(a),!this.lines.visible)return;this.drift.x+=2.5*e,this.drift.y-=17*e,this.drift.z+=1.2*e;let l=(h,u)=>(h%(u*10)+u*10)%(u*10);c.uOff.value.set(l(a.x-this.drift.x,o[0]),l(a.y-this.drift.y,o[1]),l(a.z-this.drift.z,o[2])),c.uDir.value.set(2.5-this.v.x*.6,-17,1.2-this.v.z*.6).multiplyScalar(.05),c.uAmt.value=Math.min(1,n*1.05),c.uCol.value.copy(i).lerp(qM,.6).multiplyScalar(.5+.5*r),this.lines.position.copy(a)}},WM=new F,qM=new te(1,1,1);var XM=s=>s.startsWith("kenney")?0:Math.PI,D0=[["#d2643a","#efe7da"],["#3f8f9c","#e8ebec"],["#d8a63c","#cfd3d6"],["#7c9a56","#e9e4d2"],["#b8506a","#efe6e4"],["#e8e2d4","#8b93a0"]].map(([s,e])=>({trim:s,hull:e})),KM=new Cn(1,1),ih=class{constructor(e,t,n,i,r,a){this.scene=e,this.models=t,this.bank=n,this.planet=i,this.spark=r,this.group=new yt,e.add(this.group),this.cars=[],this.ships=[],this.density=a.density,this.shipCount=a.ships,this.rng=Zn(1234),this.cool=0,this.shipCool=2,this.glowMat=of("#6cc0ff"),this.mats=new Map,this._p={},this._p2={},this.onFlyby=null}dispose(){this.scene.remove(this.group),this.glowMat.dispose();for(let e of this.mats.values())e.dispose()}_mat(e){let t=Math.floor(this.rng()*D0.length),n=e.map.uuid+t;return this.mats.has(n)||this.mats.set(n,Hl(e.map,D0[t])),this.mats.get(n)}_mesh(e,t){let n=this.models[e],i=new yt,r=new yt,a=t/Math.max(n.size.x,n.size.z);for(let l of n.parts){let h=new ct(l.geometry,this._mat(l));h.castShadow=t<14,r.add(h)}r.scale.setScalar(a),r.rotation.y=XM(e),i.add(r);let c=n.size.z*a,o=new ct(KM,this.glowMat);return o.position.set(0,n.size.y*a*.35,c/2),o.scale.setScalar(Math.max(1.6,t*.28)),i.add(o),this.group.add(i),i}_spawnCar(e,t,n){let i=this.planet.traffic.filter(d=>this.models[d]);if(!i.length)return;let r=this.rng,a=r()<.55?-1:1,o=a>0&&n.speed<25&&r()<.3?e-60-r()*30:e+115+r()*140;if(o<2||o>t.count-4)return;for(let d of this.cars)if(d.dir===a&&Math.abs(d.s-o)<12)return;let l=r()<.22,h=l?this.planet.trucks[Math.floor(r()*this.planet.trucks.length)]:i[Math.floor(r()*i.length)],u=l?11+r()*3:5.8+r()*.8;this.cars.push({key:h,g:this._mesh(h,u),dir:a,s:o,len:u,v0:l?24+r()*8:(a>0?34:30)+r()*20,v:30,roll:0,phase:r()*10,hover:l?1.8:1.2})}leaderAhead(e,t,n){let i=null;for(let r of this.cars){if(r.dir!==t)continue;let a=(r.s-e)*_t*t;a>0&&a<n&&(!i||a<i.gap)&&(i={gap:a,speed:r.v})}return i}_spawnShip(e,t){let n=this.planet.ships.filter(y=>this.models[y]);if(!n.length)return;let i=this.rng,r=n[Math.floor(i()*n.length)],a=/imperial|zenith/.test(r),c=a?26+i()*20:12+i()*6,o=this._mesh(r,c),l=t.pointAt(e.roadIdx+40,this._p),h=Math.sin(l.h),u=-Math.cos(l.h),d=i()<.6,f=d?900+i()*500:-500,p=(i()-.5)*(d?260:120),b=new F(e.pos.x+h*f+Math.cos(l.h)*p,e.pos.y+45+i()*(a?220:140),e.pos.z+u*f+Math.sin(l.h)*p),g=(a?45:90)+i()*(a?40:90),m=d?-1:1,_=new F(h*m,0,u*m).multiplyScalar(g);_.x+=(i()-.5)*30,_.z+=(i()-.5)*30,this.ships.push({g:o,pos:b,vel:_,t:0,life:40,len:c,near:!1,wob:i()*10})}update(e,t,n,i){let r=t.roadIdx,a=Math.round(this.density);this.cool-=e,this.cars.length<a&&this.cool<=0&&(this._spawnCar(r,n,t),this.cool=1.2+this.rng()*2);for(let c=this.cars.length-1;c>=0;c--){let o=this.cars[c],l=o.v0;n.townAt(Math.floor(o.s))&&(l=Math.min(l,14));for(let v of this.cars){if(v===o||v.dir!==o.dir)continue;let S=(v.s-o.s)*_t*o.dir;S>0&&S<30&&(l=Math.min(l,v.v*(S/30)))}if(o.dir>0){let v=(r-o.s)*_t,S=n.pointAt(r,this._p2),T=(t.pos.x-S.x)*Math.cos(S.h)+(t.pos.z-S.z)*Math.sin(S.h);v>0&&v<28&&T>0&&(l=Math.min(l,Math.max(0,t.speed-2)))}if(o.v+=(l-o.v)*Math.min(1,e*1.5),o.s+=o.dir*o.v*e/_t,o.s<r-75||o.s>r+330||o.s<1||o.s>n.count-3){this.group.remove(o.g),this.cars.splice(c,1);continue}let h=n.pointAt(o.s,this._p),u=n.pointAt(o.s+o.dir*6,this._p2),d=u.h-h.h,f=Math.cos(h.h),p=Math.sin(h.h);o.g.position.set(h.x+f*fr*o.dir,h.y+o.hover+Math.sin(i*2+o.phase)*.08,h.z+p*fr*o.dir);let b=h.h+(o.dir<0?Math.PI:0);o.roll+=(-d*o.v*.06-o.roll)*Math.min(1,e*3),o.g.rotation.order="YXZ",o.g.rotation.set(Math.atan2(u.y-h.y,24),-b,Math.max(-.4,Math.min(.4,o.roll)));let g=t.pos.x-o.g.position.x,m=t.pos.z-o.g.position.z,_=Math.hypot(g,m),y=o.len*.45+1.2;_<y&&_>.01&&(t.pos.x+=g/_*(y-_)*.6,t.pos.z+=m/_*(y-_)*.6,t.vel.multiplyScalar(.985),t.shake=Math.min(.6,t.shake+.05))}this.shipCool-=e,this.ships.length<this.shipCount&&this.shipCool<=0&&(this._spawnShip(t,n),this.shipCool=4+this.rng()*8);for(let c=this.ships.length-1;c>=0;c--){let o=this.ships[c];o.t+=e,o.pos.addScaledVector(o.vel,e),o.g.position.copy(o.pos),o.g.position.y+=Math.sin(i*.7+o.wob)*3,o.g.rotation.order="YXZ",o.g.rotation.set(0,-Math.atan2(o.vel.x,-o.vel.z),Math.sin(i*.5+o.wob)*.12);let l=o.pos.distanceTo(t.pos);l<220&&!o.near&&(o.near=!0,this.onFlyby&&this.onFlyby(o.len>20)),(o.t>o.life||o.t>5&&l>2200)&&(this.group.remove(o.g),this.ships.splice(c,1))}}};var Qn="HoliznaCC0",Ls={lofi:{name:"Lo-fi",tracks:[["lofi_first_snow","First Snow",Qn],["lofi_morning_coffee","Morning Coffee",Qn],["lofi_snow_drift","Snow Drift",Qn],["lofi_stuck_inside","Glad To Be Stuck Inside",Qn],["lofi_two_hour_delay","2 Hour Delay",Qn],["lofi_everything","Everything You Ever Dreamed",Qn],["lofi_something_air","Something In the Air",Qn],["lofi_a_little_shade","A Little Shade",Qn],["lofi_fire_place","Fire Place",Qn],["lofi_winter_blues","Winter Blues",Qn],["lofi_yesterday","Yesterday",Qn],["lofi_letting_go","Letting Go Of The Past",Qn],["lofi_clouds","Clouds",Qn],["lofi_chill_inspired","Chill lofi inspired","omfgdude, loop edit by qubodup"]]},space:{name:"Space",tracks:[["out_there","Space Music: Out There","yd"],["calm_track","Calm Track","pmiller"],["desert_plains","Caught in the Desert Plains","Tozan"]]},off:{name:"Nature only",tracks:[]}},hf=[["music","Music"],["rain","Rain"],["wind","Wind"],["nature","Nature"],["town","Towns"],["speeder","Speeder"],["noise","Soft noise"]],uf={music:.45,rain:.7,wind:.5,nature:.65,town:.4,speeder:.4,noise:0},sh={rain_soft:["rain",9e3],rain_hard:["rain",8e3],rain_roof:["rain",1500],wind_low:["wind",700],wind_high:["wind",2600],birds_a:["nature",8e3],birds_b:["nature",6e3],crickets_a:["nature",7e3],crickets_b:["nature",6500],water:["nature",3500],rumble:["nature",320],embers:["nature",4500],town:["town",1100]},jM={tashari:{wind_low:[.75,.55],wind_high:[.16,.08],crickets_b:[0,.5]},verdaan:{birds_a:[.6,0],birds_b:[.45,.05],crickets_a:[0,.45],crickets_b:[0,.35],wind_low:[.22,.2]},kryos:{wind_high:[.4,.34],wind_low:[.55,.6]},ashfall:{rumble:[.9,.9],embers:[.3,.38],wind_low:[.35,.35]},saltreach:{wind_low:[.45,.35],wind_high:[.12,.1],birds_b:[.28,0],crickets_b:[0,.35]}},YM={verdaan:[7,26,1],saltreach:[25,70,.5],tashari:[40,110,.35]},vi=(s,e)=>s+Math.random()*(e-s),lf=null;function JM(){return lf||(lf=new Promise(s=>{let e=document.createElement("script");e.src="sound-pack.js",e.onload=e.onerror=s,document.head.appendChild(e)})),lf}var rh=class{constructor(e){this.mix=Object.assign({},uf,e),this.ctx=null,this.beds={},this.bufs={},this.station="lofi",this.gaps=!0,this.noiseType="brown",this.scene={planet:"tashari",day:1,rain:0,snow:!1,water:0,town:0,speed:0,throttle:0,boost:!1,cabin:!1,calm:!1,active:!1,hidden:!1,thunder:!1},this.onTrack=null,this.onFlash=null,this.nextCall=6,this.nextThunder=60,this.t=0,this.fade=1,this.lastCall=-1,this.playing=null}start(){this.ctx||this._build(),this.ctx&&this.ctx.resume(),this.music?this.music.paused&&!this.waiting&&this._resumeMusic():(this.music=new window.Audio,this.music.preload="auto",this.music.addEventListener("ended",()=>this._gap()),this._shuffle(),this._play())}_build(){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e({latencyHint:"playback"});this.master=t.createGain(),this.master.gain.value=0,this.master.gain.setTargetAtTime(1,t.currentTime+.1,1.5);let n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,n.knee.value=12,n.attack.value=.02,n.release.value=.6,this.master.connect(n),n.connect(t.destination),this.bus={};for(let[r]of hf){if(r==="music")continue;let a=this.bus[r]=t.createGain();a.gain.value=this._curve(this.mix[r]),a.connect(this.master)}this.eng=t.createGain(),this.eng.gain.value=0,this.engF=t.createBiquadFilter(),this.engF.type="lowpass",this.engF.frequency.value=220,this.engF.Q.value=.4,this.engF.connect(this.eng),this.eng.connect(this.bus.speeder),this.osc=[[46,1],[69.4,.4],[92.6,.18]].map(([r,a])=>{let c=t.createOscillator(),o=t.createGain();return c.type="triangle",c.frequency.value=r,o.gain.value=a,c.connect(o),o.connect(this.engF),c.start(),[c,r]});let i=r=>{let a=t.createBuffer(1,t.sampleRate*9,t.sampleRate),c=a.getChannelData(0),o=0,l=[0,0,0];for(let u=0;u<c.length;u++){let d=Math.random()*2-1;r?(l[0]=.997*l[0]+.03*d,l[1]=.963*l[1]+.0995*d,l[2]=.57*l[2]+.3*d,c[u]=(l[0]+l[1]+l[2]+.1*d)*.28):(o=(o+.02*d)/1.02,c[u]=o*2.6)}let h=4e3;for(let u=0;u<h;u++)c[u]=c[u]*(u/h)+c[c.length-h+u]*(1-u/h);return a};this.noiseB={brown:i(!1),pink:i(!0)},this.air=t.createBufferSource(),this.air.buffer=this.noiseB.pink,this.air.loop=!0,this.air.loopEnd=9-4e3/t.sampleRate,this.airF=t.createBiquadFilter(),this.airF.type="lowpass",this.airF.frequency.value=400,this.airG=t.createGain(),this.airG.gain.value=0,this.air.connect(this.airF),this.airF.connect(this.airG),this.airG.connect(this.bus.speeder),this.air.start(),this._noise()}_noise(){if(!this.ctx)return;this.ns&&this.ns.stop();let e=this.ns=this.ctx.createBufferSource();e.buffer=this.noiseB[this.noiseType],e.loop=!0,e.loopEnd=9-4e3/this.ctx.sampleRate,e.connect(this.bus.noise),e.start()}setNoise(e){this.noiseType=e,this._noise()}_curve(e){return e*e*1.6}setMix(e,t){this.mix[e]=t,e==="music"?(this._vol(),t>0&&this.music&&this.music.paused&&!this.waiting&&this._resumeMusic(),t===0&&this.music&&this.music.pause()):this.ctx&&this.bus[e].gain.setTargetAtTime(this._curve(t),this.ctx.currentTime,.15)}_vol(){this.music&&(this.music.volume=Math.min(1,this._curve(this.mix.music)*this.fade))}_shuffle(){let e=Ls[this.station].tracks.map((t,n)=>n);for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}this.list=e,this.at=0}_play(){clearTimeout(this.waiting),this.waiting=0;let e=Ls[this.station].tracks;if(!e.length){this.playing=null;return}this.at>=this.list.length&&this._shuffle();let t=this.playing=e[this.list[this.at++]];this.music.src=Ui(`music/${t[0]}.ogg`),this.fade=1,this._vol(),this.mix.music>0&&this._resumeMusic(),this.onTrack&&this.onTrack({title:t[1],by:t[2]})}_resumeMusic(){Ls[this.station].tracks.length&&this.music.play().catch(()=>{})}_gap(){this.waiting=setTimeout(()=>this._play(),this.gaps?vi(25e3,7e4):1500)}nextTrack(){if(!this.music)return;if(clearInterval(this.fader),clearTimeout(this.waiting),this.music.paused){this._play();return}let e=performance.now();this.fader=setInterval(()=>{this.fade=Math.max(0,1-(performance.now()-e)/2e3),this._vol(),this.fade===0&&(clearInterval(this.fader),this.music.pause(),this._play())},50)}setStation(e){Ls[e]||(e="lofi"),e!==this.station&&(this.station=e,this.music&&(this._shuffle(),this.nextTrack()))}async _buffer(e){return this.bufs[e]||(this.bufs[e]=(async()=>{let t=`amb/${e}.ogg`,n=Ui(t);return location.protocol==="file:"&&(await JM(),n=(window.__SOUND_PACK||{})[t]||n),this.ctx.decodeAudioData(await(await fetch(n)).arrayBuffer())})()),this.bufs[e]}async _bed(e){let t=this.beds[e]={g:0,on:!1,walk:0,idle:0};try{let n=await this._buffer(e),i=this.ctx,[r,a]=sh[e];if(this.beds[e]!==t)return;t.gain=i.createGain(),t.gain.gain.value=0,t.f=i.createBiquadFilter(),t.f.type="lowpass",t.f.frequency.value=a,t.f.Q.value=.3,t.f.connect(t.gain),t.gain.connect(this.bus[r]),t.src=[[-.75,1],[.75,.973]].map(([c,o],l)=>{let h=i.createBufferSource(),u=i.createStereoPanner();return h.buffer=n,h.loop=!0,h.playbackRate.value=o,u.pan.value=c,h.connect(u),u.connect(t.f),h.start(0,(Math.random()*.4+l*.5)*n.duration),h}),t.on=!0}catch{console.warn("Sound not loaded: "+e),t.failed=!0}}_drop(e){let t=this.beds[e];t.src&&t.src.forEach(n=>n.stop()),t.gain&&t.gain.disconnect(),delete this.beds[e],delete this.bufs[e]}async _shot(e,t,n,{pan:i=0,rate:r=1,cut:a=8e3}={}){if(this.ctx)try{let c=await this._buffer(e),o=this.ctx,l=o.createBufferSource(),h=o.createGain(),u=o.createBiquadFilter(),d=o.createStereoPanner();l.buffer=c,l.playbackRate.value=r,h.gain.value=n,u.type="lowpass",u.frequency.value=a,d.pan.value=i,l.connect(u),u.connect(h),h.connect(d),d.connect(t?this.bus[t]:this.master),l.start()}catch{}}chime(){[[0,.62,.5],[900,.5,.42],[2100,.62,.3]].forEach(([e,t,n])=>setTimeout(()=>this._shot("chime",null,n,{rate:t,cut:2600}),e))}thunder(e=1){this._shot("thunder","rain",.75*e,{pan:vi(-.6,.6),rate:vi(.72,.95),cut:vi(180,380)})}tick(e){if(!this.ctx||this.ctx.state!=="running")return;let t=this.scene,n=this.ctx,i=n.currentTime,r=1-Math.min(1,t.day*1.25);this.t+=e;let a={},c=jM[t.planet]||{},o=t.snow?0:t.rain;for(let h in c)a[h]=c[h][0]*(1-r)+c[h][1]*r;for(let h in a)/birds|crickets/.test(h)&&(a[h]*=1-.85*Math.min(1,o*1.6));t.snow&&t.rain>0&&(a.wind_high=(a.wind_high||0)+t.rain*.3,a.wind_low=(a.wind_low||0)+t.rain*.25),o>.02&&(a.rain_soft=Math.min(1,o*2.2)*(1-.5*o)*.9,a.rain_hard=Math.max(0,(o-.35)/.65)*.85,t.cabin&&(a.rain_roof=Math.min(1,o*1.4)*.9,a.rain_soft*=.5,a.rain_hard*=.5)),t.water>.02&&(a.water=t.water*.7),t.town>.02&&(a.town=t.town*.6);for(let h in a)a[h]>.015&&this.mix[sh[h][0]]>0&&!this.beds[h]&&this._bed(h);for(let h in this.beds){let u=this.beds[h],d=this.mix[sh[h][0]]>0&&a[h]||0;if(!u.on){u.failed&&!d&&delete this.beds[h];continue}u.walk+=(Math.random()-.5)*.35*Math.sqrt(e)-u.walk*.03*e,u.walk=Math.max(-1,Math.min(1,u.walk)),u.gain.gain.setTargetAtTime(d*(1+u.walk*.3),i,3.5),u.f.frequency.setTargetAtTime(sh[h][1]*(t.cabin&&h!=="rain_roof"?.3:1)*(1+u.walk*.25),i,t.cabin?.4:1.5),u.idle=d<.01?u.idle+e:0,u.idle>25&&this._drop(h)}let l=YM[t.planet];if(this.nextCall-=e,this.nextCall<=0&&(this.nextCall=l?vi(l[0],l[1]):20,l&&r<.5&&o<.25&&this.mix.nature>0)){let h;do h=1+Math.floor(Math.random()*7);while(h===this.lastCall);this.lastCall=h,this._shot("bird_"+h,"nature",vi(.05,.14)*l[2],{pan:vi(-.9,.9),rate:vi(.9,1.06),cut:vi(2500,6e3)})}o>.55&&this.mix.rain>0&&(this.nextThunder-=e,this.nextThunder<=0&&(this.nextThunder=vi(130,290),this.onFlash&&!t.calm&&!t.hidden&&this.onFlash(),setTimeout(()=>this.thunder(t.calm?.6:1),vi(5e3,11e3)))),t.hidden&&this.engine(.25)}engine(e=1){if(!this.ctx)return;let t=this.scene,n=this.ctx.currentTime,i=Math.min(1.6,t.speed),r=(t.calm?.4:1)*(t.active?1:.35)*e*(t.cabin?.75:1);for(let[a,c]of this.osc)a.frequency.setTargetAtTime(c*(1+i*.55+t.throttle*.06+(t.boost?.2:0)),n,.5);this.engF.frequency.setTargetAtTime(150+i*260+t.throttle*60,n,.4),this.eng.gain.setTargetAtTime((.16+i*.08+t.throttle*.06)*r,n,.4),this.airF.frequency.setTargetAtTime(400+i*i*1500,n,.5),this.airG.gain.setTargetAtTime(Math.min(.5,i*i*.34)*(t.calm?.6:1)*(t.active?1:.4)*e,n,.5)}hit(e){this.ctx&&e>.15&&this._puff(.45,.35*e,500,200,.02)}whoosh(e=2.6,t=.35){this.ctx&&this._puff(e,t,250,1600,e*.5)}flyby(e){this.ctx&&!this.scene.calm&&this._puff(e?4:2.4,e?.14:.1,e?110:260,e?420:1100,e?1.9:1.1)}_puff(e,t,n,i,r){let a=this.ctx,c=a.currentTime,o=a.createBufferSource(),l=a.createBiquadFilter(),h=a.createGain();o.buffer=this.noiseB.pink,l.type="lowpass",l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(i,c+e*.5),l.frequency.exponentialRampToValueAtTime(n,c+e),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(t,c+r),h.gain.exponentialRampToValueAtTime(5e-4,c+e),o.connect(l),l.connect(h),h.connect(this.bus.speeder),o.start(c,Math.random()*4),o.stop(c+e+.05)}};function df(s,e){try{let t=new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),${s})`],{type:"text/javascript"})));t.onmessage=e,t.onerror=()=>{t.terminate(),setInterval(e,s)}}catch{setInterval(e,s)}}var ei=s=>document.getElementById(s),Ft=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},F0={"25/5":[25,5],"50/10":[50,10],"90/15":[90,15],flow:[0,0]},ff=s=>String(s).padStart(2,"0"),$M=s=>(s>=3600?Math.floor(s/3600)+":"+ff(Math.floor(s/60)%60):ff(Math.floor(s/60)))+":"+ff(Math.floor(s)%60),mf=class{constructor(e,t,n){this.S=e,this.save=t,this.onPhase=n,this.plan=F0[e.plan]?e.plan:"25/5",this.reset()}reset(){this.phase="focus",this.running=!1,this.spent=0,this.t0=0,this.credited=0,this.nudged=0,this.used=!1}setPlan(e){this.plan=e,this.S.plan=e,this.save(),this.reset()}get length(){return this.plan==="flow"?0:F0[this.plan][this.phase==="focus"?0:1]*60}get elapsed(){return this.spent+(this.running?(Date.now()-this.t0)/1e3:0)}toggle(){this.running?(this.spent=this.elapsed,this.running=!1,this._credit()):(this.t0=Date.now(),this.running=!0,this.used=!0)}skip(){this._credit(),this._next(0)}_next(e){this.phase=this.phase==="focus"&&this.plan!=="flow"?"break":"focus",this.spent=0,this.credited=0,this.nudged=0,this.t0=Date.now()-e*1e3}_credit(e=1/0){if(this.phase!=="focus")return;let t=new Date().toDateString(),n=this.S.focus&&this.S.focus.day===t?this.S.focus:{day:t,sec:0},i=Math.min(this.elapsed,e);n.sec+=Math.max(0,i-this.credited),this.credited=Math.max(this.credited,i),this.S.focus=n,this.save()}tick(){if(!this.running)return;let e=this.length,t=this.elapsed;if(e&&t>=e){this._credit(e);let n=t-e;this._next(n<5?n:0),this.onPhase(this.phase)}else!e&&t-this.nudged>4500&&(this.nudged=t,this.onPhase("stretch"));this.elapsed-this.credited>30&&this._credit()}get text(){let e=this.length;return $M(e?Math.max(0,Math.ceil(e-this.elapsed)):this.elapsed)}get label(){return this.phase==="break"?"Break":this.plan==="flow"?"Flow":"Focus"}get today(){let e=this.S.focus;return e&&e.day===new Date().toDateString()?Math.floor(e.sec/60):0}};function ah(s,e,t,n){s.innerHTML="",s.className="seg";for(let[i,r]of e){let a=Ft("button",i===t?"on":"",r);a.setAttribute("aria-pressed",i===t),a.onclick=()=>{for(let c of s.children)c.className=c===a?"on":"",c.setAttribute("aria-pressed",c===a);n(i)},s.appendChild(a)}}var Bi=(s,e)=>{let t=Ft("label","line");return t.append(Ft("span","",s),e),t},pf=(s,e,t,n,i)=>{let r=Ft("input");return r.type="range",r.min=e,r.max=t,r.step=n,r.value=s,r.oninput=()=>i(parseFloat(r.value)),r},Po=(s,e)=>{let t=Ft("input");return t.type="checkbox",t.checked=s,t.onchange=()=>e(t.checked),t},oh=class{constructor(e){this.api=e;let{S:t,save:n,sound:i}=e;this.timer=new mf(t,n,c=>{i.chime(),this.flash(c==="break"?"Time for a break":c==="stretch"?"You\u2019ve been at it a while. Stretch?":"Back to focus")}),t.tasks=Array.isArray(t.tasks)?t.tasks:[],this.panels={sounds:ei("pSounds"),scene:ei("pScene"),timer:ei("pTimer"),tasks:ei("pTasks")};for(let c of ei("dock").querySelectorAll("[data-p]"))c.onclick=()=>this.open(c.dataset.p);ei("dStudy").onclick=()=>e.toggleStudy(),ei("dPop").onclick=()=>e.pop();let r=0,a=()=>{r=performance.now(),document.body.classList.remove("idle")};for(let c of["pointermove","pointerdown","focusin"])addEventListener(c,a,{passive:!0});addEventListener("keydown",c=>{c.key==="Tab"&&a()}),setInterval(()=>{performance.now()-r>3e3&&!this.current&&!(document.activeElement&&document.activeElement.tagName==="INPUT")&&document.body.classList.add("idle")},500),ei("c").addEventListener("pointerdown",()=>{this.open(null),document.activeElement&&document.activeElement.blur()}),this.buildAll()}open(e){this.current=this.current===e?null:e;for(let t in this.panels)this.panels[t].classList.toggle("hidden",t!==this.current);for(let t of ei("dock").querySelectorAll("[data-p]"))t.classList.toggle("on",t.dataset.p===this.current),t.setAttribute("aria-expanded",t.dataset.p===this.current);this.current&&this["_"+this.current]()}buildAll(){this._sounds(),this._scene(),this._timer(),this._tasks(),this.tick()}flash(e){let t=ei("note");t.textContent=e,t.classList.add("show"),clearTimeout(this._f),this._f=setTimeout(()=>t.classList.remove("show"),7e3)}_sounds(){let{S:e,save:t,sound:n}=this.api,i=this.panels.sounds;i.innerHTML="",i.append(Ft("h3","","Sounds"));let r=Ft("div");ah(r,Object.entries(Ls).map(([l,h])=>[l,h.name]),e.station,l=>{e.station=l,n.setStation(l),t(),this._now()}),i.append(Bi("Station",r));let a=Ft("div","now");this.nowEl=Ft("span");let c=Ft("button","small","Next song");c.onclick=()=>n.nextTrack(),a.append(this.nowEl,c),i.append(a),this._now();for(let[l,h]of hf)i.append(Bi(h,pf(n.mix[l],0,1,.02,u=>{n.setMix(l,u),e.mix={...n.mix},t()})));let o=Ft("div");ah(o,[["brown","Brown"],["pink","Pink"]],e.noiseType,l=>{e.noiseType=l,n.setNoise(l),t()}),i.append(Bi("Noise type",o)),i.append(Bi("Quiet breaks between songs",Po(e.gaps,l=>{e.gaps=n.gaps=l,t()})))}_now(){if(!this.nowEl)return;let e=this.api.sound.playing;this.nowEl.textContent=this.api.S.station==="off"?"Just the outdoors":e?`${e[1]} \u2014 ${e[2]}`:"Starts when you ride"}_scene(){let e=this.api,{S:t}=e,n=this.panels.scene;n.innerHTML="",n.append(Ft("h3","","Scene"));let i=(r,a,c,o)=>{let l=Ft("div");ah(l,a,c,o),n.append(Bi(r,l))};i("View",[[4,"Drift"],[0,"Chase"],[5,"Window"],[2,"Cockpit"]],e.cam(),r=>e.setCam(r)),i(e.snowy()?"Snowfall":"Rain",[["off","Off"],["auto","Comes & goes"],["light","Light"],["steady","Steady"],["heavy","Heavy"]],t.rain,r=>e.setRain(r)),i("Sky",[["dawn","Dawn"],["day","Day"],["sunset","Sunset"],["night","Night"]],t.sky,r=>e.setSky(r)),n.append(Bi("Slow day and night",Po(t.cycle,r=>e.setCycle(r)))),n.append(Bi("Study speed",pf(t.studySpeed,.14,.6,.02,r=>e.setSpeed(r)))),n.append(Bi("Calm camera when riding",Po(t.calm,r=>e.setCalm(r)))),n.append(Bi("Dim the picture",pf(t.dim,0,.8,.05,r=>e.setDim(r)))),n.append(Bi("Battery saver",Po(t.saver,r=>e.setSaver(r))))}_timer(){let e=this.timer,t=this.panels.timer;t.innerHTML="",t.append(Ft("h3","","Focus timer"));let n=Ft("div");ah(n,[["25/5","25 / 5"],["50/10","50 / 10"],["90/15","90 / 15"],["flow","Flow"]],e.plan,c=>{e.setPlan(c),this._timer()}),t.append(n),t.append(Ft("p","dim",e.plan==="flow"?"Counts up. Stop whenever you like; there\u2019s a gentle nudge after 75 minutes.":"Minutes of focus, then minutes of break. A soft chime marks each change."));let i=Ft("div","btns"),r=Ft("button","primary",e.running?"Pause":e.spent?"Continue":"Start");if(r.onclick=()=>{e.toggle(),this.tick(),this._timer()},i.append(r),e.used&&e.plan!=="flow"){let c=Ft("button","",e.phase==="focus"?"Skip to break":"Skip break");c.onclick=()=>{e.skip(),this.tick(),this._timer()},i.append(c)}let a=Ft("button","","Reset");a.onclick=()=>{e._credit(),e.reset(),this.tick(),this._timer()},i.append(a),t.append(i),t.append(Ft("p","dim",`Focused today: ${e.today} min`))}_tasks(){let{S:e,save:t}=this.api,n=this.panels.tasks;if(n.innerHTML="",n.append(Ft("h3","","To do")),e.tasks.forEach((i,r)=>{let a=Ft("div","task"+(i.done?" done":"")),c=Po(i.done,l=>{i.done=l,t(),a.classList.toggle("done",l)}),o=Ft("button","x","\xD7");c.setAttribute("aria-label",i.text),o.setAttribute("aria-label","Remove "+i.text),o.onclick=()=>{e.tasks.splice(r,1),t(),this._tasks()},a.append(c,Ft("span","",i.text),o),n.append(a)}),e.tasks.length<6){let i=Ft("input","add");i.placeholder=e.tasks.length?"Add another":"What are you working on?",i.maxLength=80,i.onkeydown=r=>{r.stopPropagation(),r.key==="Enter"&&i.value.trim()&&(e.tasks.push({text:i.value.trim(),done:!1}),t(),this._tasks(),this.panels.tasks.querySelector(".add")?.focus()),r.key==="Escape"&&(i.blur(),this.open(null))},n.append(i)}}tick(){let e=this.timer,t=e.phase;e.tick(),t!==e.phase&&this.current==="timer"&&this._timer();let n=e.used,i=ei("clock");i.classList.toggle("hidden",!n||document.body.classList.contains("menuing")),n&&(ei("clockT").textContent=e.text,ei("clockL").textContent=e.running?e.label:"Paused",i.style.setProperty("--p",e.length?Math.min(1,e.elapsed/e.length):0));let r=e.used&&e.running?`${e.text} ${e.label} \xB7 Speeder Roads`:"Speeder Roads \u2014 endless hover-speeder rides";document.title!==r&&(document.title=r),this.mini&&(this.mini.textContent=n?e.text:"")}};var ch=class{constructor(e){this.keys=new Set,this.throttle=0,this.brake=0,this.steer=0,this.boost=!1,this.hop=!1,this.dragging=!1,this.dragDX=0,this.dragDY=0,this.touch={left:0,right:0,gas:0,brake:0,boost:0},this.handlers={},this.anyDrive=!1,addEventListener("keydown",i=>{if(i.target&&(i.target.tagName==="INPUT"||i.target.tagName==="SELECT"))return;let r=i.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(r)&&i.preventDefault(),this.keys.has(r)||this._press(r),this.keys.add(r)}),addEventListener("keyup",i=>this.keys.delete(i.code)),addEventListener("blur",()=>this.keys.clear());let t=0,n=0;e.addEventListener("pointerdown",i=>{i.pointerType==="mouse"&&(this.dragging=!0,t=i.clientX,n=i.clientY)}),addEventListener("pointermove",i=>{this.dragging&&(this.dragDX+=i.clientX-t,this.dragDY+=i.clientY-n,t=i.clientX,n=i.clientY)}),addEventListener("pointerup",()=>{this.dragging=!1}),this.gpPrev={}}on(e,t){this.handlers[e]=t}_press(e){let t={KeyC:"camera",KeyT:"autopilot",KeyH:"hud",KeyP:"photo",Escape:"pause",KeyF:"fullscreen",KeyM:"music",BracketLeft:"timeBack",BracketRight:"timeFwd",KeyQ:"timeBack",KeyE:"timeFwd",KeyJ:"jump",KeyN:"night",KeyR:"respawn",KeyL:"lane",KeyB:"study",KeyO:"rain"};e==="Space"&&(this.hop=!0),t[e]&&this.handlers[t[e]]&&this.handlers[t[e]]()}bindTouch(e){let t=(n,i)=>r=>{r.preventDefault(),this.touch[n]=i};for(let n of e.querySelectorAll("[data-t]")){let i=n.dataset.t;n.addEventListener("pointerdown",t(i,1)),n.addEventListener("pointerup",t(i,0)),n.addEventListener("pointercancel",t(i,0)),n.addEventListener("pointerleave",t(i,0))}}poll(){let e=this.keys,t=e.has("KeyW")||e.has("ArrowUp")?1:0,n=e.has("KeyS")||e.has("ArrowDown")?1:0,i=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),r=e.has("ShiftLeft")||e.has("ShiftRight"),a=this.touch;t=Math.max(t,a.gas),n=Math.max(n,a.brake),i+=a.right-a.left,r=r||!!a.boost;let c=navigator.getGamepads?navigator.getGamepads():[];for(let o of c){if(!o)continue;let l=o.axes[0]||0;Math.abs(l)>.12&&(i+=l);let h=o.buttons[7]?o.buttons[7].value:0,u=o.buttons[6]?o.buttons[6].value:0;t=Math.max(t,h),n=Math.max(n,u),o.buttons[0]&&o.buttons[0].pressed&&(r=!0);let d=(b,g)=>{let m=o.buttons[b]&&o.buttons[b].pressed;m&&!this.gpPrev[b]&&this.handlers[g]&&this.handlers[g](),this.gpPrev[b]=m};d(3,"camera"),d(2,"autopilot"),d(9,"pause"),o.buttons[1]&&o.buttons[1].pressed&&(this.hop=!0);let f=o.axes[2]||0,p=o.axes[3]||0;(Math.abs(f)>.15||Math.abs(p)>.15)&&(this.dragDX+=f*12,this.dragDY+=p*8)}this.throttle=Math.min(1,t),this.brake=Math.min(1,n),this.steer=Math.max(-1,Math.min(1,i)),this.boost=r,this.anyDrive=this.throttle>0||this.brake>0||Math.abs(this.steer)>.05}};var ZM="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",lh=(s,e,t)=>new Ut({vertexShader:ZM,fragmentShader:`varying vec2 vUv;
`+s,uniforms:e,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,...t}),hh=class{constructor(e){this.r=e,this.on=!0,this.w=this.h=0,this.cam=new ns(-1,1,1,-1,0,1),this.quad=new ct(new Cn(2,2)),this.quad.frustumCulled=!1,this.scene=new Ys,this.scene.add(this.quad),this.sun=new ke,this.v=new F,this.size=new ke;let t={value:new ke},n={value:this.sun},i={value:1};this.px=t,this.asp=i,this.mBright=lh(`uniform sampler2D t; uniform vec2 px, sun; uniform float asp;
void main(){
  vec3 c = ( texture2D( t, vUv + px * vec2( -0.25, -0.25 ) ).rgb + texture2D( t, vUv + px * vec2( 0.25, -0.25 ) ).rgb + texture2D( t, vUv + px * vec2( -0.25, 0.25 ) ).rgb + texture2D( t, vUv + px * 0.25 ).rgb ) * 0.25;
  float l = dot( c, vec3( 0.3, 0.59, 0.11 ) ), m = max( c.r, max( c.g, c.b ) );
  float near = 1.0 - smoothstep( 0.0, 0.62, length( ( vUv - sun ) * vec2( asp, 1.0 ) ) );
  gl_FragColor = vec4( c * smoothstep( 0.84, 1.0, l * 0.55 + m * 0.45 ), smoothstep( 0.6, 0.95, l ) * near );
}`,{t:{value:null},px:t,sun:n,asp:i}),this.mBlur=lh(`uniform sampler2D t; uniform vec2 px, sun, dir; uniform float reach;
void main(){
  vec3 c = texture2D( t, vUv ).rgb * 0.2;
  for ( int i = 1; i <= 4; i++ ) { vec2 o = dir * px * float( i ) * 1.7; float w = i == 1 ? 0.16 : i == 2 ? 0.12 : i == 3 ? 0.08 : 0.04; c += ( texture2D( t, vUv + o ).rgb + texture2D( t, vUv - o ).rgb ) * w; }
  vec2 s = ( sun - vUv ) * reach / 12.0; float a = 0.0, k = 1.0, n = 0.0;
  for ( int i = 0; i < 12; i++ ) { a += texture2D( t, vUv + s * float( i ) ).a * k; n += k; k *= 0.93; }
  gl_FragColor = vec4( c, a / n );
}`,{t:{value:null},px:t,sun:n,dir:{value:new ke(1,0)},reach:{value:.8}}),this.mOut=lh(`uniform sampler2D t; uniform vec3 cRay; uniform float glow;
void main(){ vec4 c = texture2D( t, vUv ); gl_FragColor = vec4( min( c.rgb * glow + cRay * c.a, 0.9 ), 1.0 ); }`,{t:{value:null},cRay:{value:new te},glow:{value:.4}},{transparent:!0,blending:ea,blendSrc:ta,blendDst:na}),this.mDrops=lh(`uniform sampler2D t; uniform float asp, time, amt;
vec4 h4( vec2 p ){ vec4 q = fract( vec4( p.xyxy ) * vec4( 0.1031, 0.1030, 0.0973, 0.1099 ) ); q += dot( q, q.wzxy + 33.33 ); return fract( ( q.xxyz + q.yzzw ) * q.zywx ); }
void main(){
  vec2 uv = vUv * vec2( asp, 1.0 ), o = vec2( 0.0 );
  for ( int i = 0; i < 2; i++ ) { // beads that form, sit, and fade
    float s = i == 0 ? 17.0 : 34.0; vec2 g = uv * s + float( i ) * 7.3, id = floor( g ); vec4 r = h4( id ); vec2 q = fract( g ) - 0.5 - ( r.xy - 0.5 ) * 0.5;
    float life = fract( time * ( 0.012 + 0.02 * r.z ) + r.w ), rad = 0.12 + 0.2 * r.z;
    float m = step( r.y, amt * 0.6 ) * ( 1.0 - smoothstep( rad * 0.55, rad, length( q * vec2( 1.0, 0.85 ) ) ) ) * smoothstep( 0.0, 0.05, life ) * ( 1.0 - smoothstep( 0.7, 1.0, life ) ); o += q * m * ( i == 0 ? 1.0 : 0.6 );
  }
  { // a few that slowly run down
    float cx = floor( uv.x * 8.0 ); vec4 r = h4( vec2( cx, 3.0 ) ); float t = time * ( 0.02 + 0.03 * r.x ) + r.y * 9.0, k = floor( t ); vec4 r2 = h4( vec2( cx, k ) );
    float y = 1.1 - fract( t ) * 1.25, x = ( cx + 0.3 + 0.4 * r2.x ) / 8.0 + sin( vUv.y * 24.0 + r2.y * 6.0 ) * 0.004; vec2 q = ( uv - vec2( x, y ) );
    float on = step( r2.z, amt * 0.7 ), m = ( 1.0 - smoothstep( 0.008, 0.017, length( q * vec2( 1.0, 0.7 ) ) ) ) * on; o += q * 26.0 * m;
    float tr = ( 1.0 - smoothstep( 0.002, 0.006, abs( q.x ) ) ) * smoothstep( 0.0, 0.02, q.y ) * ( 1.0 - smoothstep( 0.0, 0.3, q.y ) ) * on; o += vec2( q.x * 30.0, 0.0 ) * tr * 0.5;
  }
  if ( dot( o, o ) < 1e-5 ) discard;
  vec3 c = texture2D( t, clamp( vUv - o * vec2( 0.55 / asp, 0.55 ), 0.0, 1.0 ) ).rgb;
  gl_FragColor = vec4( c * 1.04 + 0.05 * clamp( o.y * 3.0, -0.6, 1.0 ), 1.0 );
}`,{t:{value:null},asp:i,time:{value:0},amt:{value:0}})}_resize(e,t){this.w=e,this.h=t,this.copy&&(this.copy.dispose(),this.a.dispose(),this.b.dispose()),this.copy=new Ya(e,t),this.copy.minFilter=this.copy.magFilter=Wt;let n={depthBuffer:!1,generateMipmaps:!1},i=Math.max(1,e>>2),r=Math.max(1,t>>2);this.a=new Tn(i,r,n),this.b=new Tn(i,r,n),this.px.value.set(1/i,1/r),this.asp.value=e/t}_pass(e,t,n){e.uniforms.t.value=t,this.quad.material=e,this.r.setRenderTarget(n),this.r.render(this.scene,this.cam)}render(e,t,n,i,r,a=0,c=0,o=0){let l=this.r;l.getDrawingBufferSize(this.size),(this.size.x!==this.w||this.size.y!==this.h)&&this._resize(this.size.x,this.size.y);let h=this.v.copy(t).transformDirection(e.matrixWorldInverse),u=-h.z;h.copy(t).multiplyScalar(100).add(e.position).project(e),this.sun.set(h.x*.5+.5,h.y*.5+.5);let d=Math.max(Math.abs(h.x),Math.abs(h.y)),f=u>.05?Math.max(0,1-Math.max(0,d-.9)/.8)*i:0;f===0&&this.sun.set(-9,-9),this.mOut.uniforms.cRay.value.copy(n).multiplyScalar(f*(.42+r*.3)*(1-a)),this.mOut.uniforms.glow.value=.34+(1-i)*.35;let p=l.autoClear;l.autoClear=!1,l.copyFramebufferToTexture(this.copy),this._pass(this.mBright,this.copy,this.a),this.mBlur.uniforms.dir.value.set(1,0),this.mBlur.uniforms.reach.value=.85,this._pass(this.mBlur,this.a.texture,this.b),this.mBlur.uniforms.dir.value.set(0,1),this.mBlur.uniforms.reach.value=.14,this._pass(this.mBlur,this.b.texture,this.a),this._pass(this.mOut,this.a.texture,null),c>.02&&(this.mDrops.uniforms.time.value=o,this.mDrops.uniforms.amt.value=c,this._pass(this.mDrops,this.copy,null)),l.autoClear=p}};var Ds=null,gf=new Map;async function U0(){if(Ds)return;let s=await(await fetch(Ui("models/actors.bin"))).arrayBuffer(),e=new DataView(s).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,e)));Ds={b:s,at:4+e,by:Object.fromEntries(t.map(n=>[n.name,n]))}}function QM(s){if(gf.has(s))return gf.get(s);let e=Ds.by[s],t=e.verts*e.frames,n=Ds.at+e.off,i=Va.toHalfFloat,r=new DataView(Ds.b,n,t*6),a=new Uint16Array(t*4),c=i(1);for(let m=0;m<t;m++){for(let _=0;_<3;_++)a[m*4+_]=i(r.getInt16((m*3+_)*2,!0)/32767*e.m);a[m*4+3]=c}let o=new Ti(a,e.verts,e.frames,Pn,Jn);o.needsUpdate=!0;let l=new Uint8Array(Ds.b,n+t*6,e.verts*3),h=t*6+e.verts*3,u=new Float32Array(e.verts*3),d=new te;for(let m=0;m<e.verts;m++)d.setRGB(l[m*3]/255,l[m*3+1]/255,l[m*3+2]/255,Lt),u.set([d.r,d.g,d.b],m*3);let f=new Uint16Array(Ds.b.slice(n+h+(4-h%4)%4,n+h+(4-h%4)%4+e.tris*6)),p=new Float32Array(e.verts*3),b=new Float32Array(e.verts);for(let m=0;m<e.verts;m++){b[m]=m;for(let _=0;_<3;_++)p[m*3+_]=r.getInt16((m*3+_)*2,!0)/32767*e.m}let g={...e,tex:o,col:u,idx:f,pos:p,vid:b};return gf.set(s,g),g}var dh=s=>Ds.by[s],N0=(s,e)=>{s.uniforms.tPose={value:e},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform sampler2D tPose; attribute float aVid; attribute vec3 aAnim; // first frame, frames, phase
vec3 pose( float f ){ return texelFetch( tPose, ivec2( int( aVid ), int( f + 0.5 ) ), 0 ).xyz; }`).replace("#include <begin_vertex>",`float fr = fract( aAnim.z ) * aAnim.y, f0 = floor( fr );
vec3 transformed = mix( pose( aAnim.x + f0 ), pose( aAnim.x + mod( f0 + 1.0, aAnim.y ) ), fr - f0 );`)},uh=class{constructor(e,t,n,i){let r=this.info=QM(e);this.max=t,this.n=0;let a=new ft;a.setAttribute("position",new Ge(r.pos,3)),a.setAttribute("normal",new Ge(new Float32Array(r.verts*3).fill(.577),3)),a.setAttribute("color",new Ge(r.col,3)),a.setAttribute("aVid",new Ge(r.vid,1)),a.setIndex(new Ge(r.idx,1)),this.anim=new Rn(new Float32Array(t*3),3),this.anim.setUsage($n),a.setAttribute("aAnim",this.anim);let c=new un({vertexColors:!0,flatShading:!0});if(rn(c,o=>N0(o,r.tex),"actor"),this.mesh=new Gn(a,c,t),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage($n),this.mesh.setColorAt(0,sS.set("#fff")),this.mesh.receiveShadow=!1,i){this.mesh.castShadow=!0;let o=new Yr;o.onBeforeCompile=l=>N0(l,r.tex),o.customProgramCacheKey=()=>"actor-depth",this.mesh.customDepthMaterial=o}this.group=n,n.add(this.mesh),this.begin()}begin(){this.n=0}put(e,t,n,i,r,a,c,o,l=0,h=0){if(this.n>=this.max)return;let u=this.n++,d=this.info.clips[a]||Object.values(this.info.clips)[0];k0.compose(eS.set(e,t,n),tS.setFromEuler(nS.set(h,i,l,"YXZ")),iS.set(r,r,r)),this.mesh.setMatrixAt(u,k0),this.mesh.setColorAt(u,o||rS),this.anim.setXYZ(u,d[0],d[1],c)}end(){this.mesh.count=this.n,this.mesh.visible=this.n>0,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.anim.needsUpdate=!0}dispose(){this.group.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}},k0=new qe,eS=new F,tS=new Kt,nS=new gn,iS=new F,sS=new te,rS=new te(1,1,1);var O0=["p_casual","p_worker","p_scout","p_pilot","p_farmer","p_tech","p_trader","p_local","p_punk"],B0=s=>Math.atan2(Math.sin(s),Math.cos(s)),xa=s=>new te(s),aS={tashari:[["alpaca",[4,9],[1.9,2.4],[26,110],"#f0d9b8",1,3],["parasaurolophus",[3,6],[4.5,6],[60,190],"#e8c49a",1,2],["triceratops",[2,5],[4,5.5],[60,170],"#dcae84",0,2],["apatosaurus",[2,3],[13,17],[150,380],"#d8b28c",0,1.6]],verdaan:[["deer",[4,8],[1.7,2.1],[20,70],"#ffffff",1,3],["stag",[1,3],[2.3,2.7],[22,80],"#ffffff",1,2],["fox",[1,2],[.85,1],[14,40],"#ffffff",1,1.4],["parasaurolophus",[2,5],[4,5.5],[50,150],"#b9e0b0",1,1.6],["apatosaurus",[2,4],[16,22],[130,380],"#b7cfa8",0,1.8]],kryos:[["stag",[2,6],[2.3,2.7],[22,90],"#dfeaf4",1,3],["wolf",[3,6],[1,1.2],[26,90],"#f2f6fa",1,2],["bull",[4,8],[2.4,3],[40,130],"#ffffff",0,2],["stegosaurus",[2,4],[5,7],[70,220],"#bcd0e4",0,1.4]],ashfall:[["stegosaurus",[2,5],[4.5,6.5],[50,180],"#c89a84",0,2.4],["triceratops",[3,6],[4,5.5],[50,170],"#c58a78",0,2.4],["crab",[3,6],[1.6,2.2],[22,70],"#ffe0c8",1,2]],saltreach:[["horse_white",[4,9],[2.2,2.6],[26,110],"#ffdfe2",1,3],["alpaca",[3,7],[1.9,2.3],[24,90],"#ffe3e0",1,2],["apatosaurus",[2,3],[14,19],[140,380],"#e6b8c4",0,2]]},bf=class{constructor(e,t){this.g=new yt,e.add(this.g),this.scene=e,this.sets=new Map,this.shadows=t}get(e,t){let n=this.sets.get(e);return n||this.sets.set(e,n=new uh(e,t,this.g,this.shadows)),n}begin(){for(let e of this.sets.values())e.begin()}end(){for(let e of this.sets.values())e.end()}dispose(){for(let e of this.sets.values())e.dispose();this.scene.remove(this.g)}},fh=class{constructor(e,t,n,i,r){this.scene=e,this.world=t,this.planet=n,this.q=i,this.rng=Zn(t.seed+77),this.pool=new bf(e,i.shadows),this.herds=[],this.flocks=[],this.crowds=new Map,this.nextHerd=0,this.t=0,this.frame=0,this._p={},this.k=i.life,this.smoke=new xf(e,r.puff)}dispose(){this.pool.dispose(),this.smoke.dispose()}R(e,t){return e+this.rng()*(t-e)}_crowd(e,t){let n=this.rng,i=[],r=Math.round((e.city?210:40)*this.k),a=e.i1-e.i0,c=()=>({m:O0[Math.floor(n()*O0.length)],h:this.R(1.62,1.9),tint:xa("#fff").setHSL(n(),this.R(0,.3),.8).multiplyScalar(this.R(1.7,2.6)),ph:n(),push:0});for(let o=0;o<r;o++)i.push({...c(),s:e.i0+8+n()*(a-16),off:(n()<.5?-1:1)*this.R(9.9,12.2),dir:n()<.5?-1:1,v:this.R(.75,1.1),wait:n()<.12?this.R(2,9):0});for(let o of t.spots)if(n()<this.k*1.1)for(let l=0;l<o.n;l++){let h=l/o.n*6.28+n(),u=this._at(o.i,o.off),d=o.n>1?.75:0;i.push({...c(),x:u.x+Math.cos(h)*d,z:u.z+Math.sin(h)*d,y:u.y+.36,yaw:o.n>1?Math.atan2(-Math.cos(h),-Math.sin(h)):-u.h+(o.face>0?Math.PI/2:-Math.PI/2),still:!0})}for(let o=0;o<(e.city?5:2);o++)i.push({m:o&1?"bot_mike":"bot_leela",h:this.R(2.9,3.6),tint:xa("#fff"),ph:n(),push:0,s:e.i0+12+n()*(a-24),off:(n()<.5?-1:1)*13.2,dir:n()<.5?-1:1,v:.7,wait:0});for(let o=0;o<(e.city?6:2);o++)i.push({m:"husky",h:.8,tint:xa("#fff"),ph:n(),push:0,s:e.i0+12+n()*(a-24),off:(n()<.5?-1:1)*this.R(10,13),dir:n()<.5?-1:1,v:1,wait:0});for(let o=0;o<(e.city?12:4)*this.k;o++)i.push({m:"drone",h:this.R(.8,1.3),tint:xa("#fff"),ph:n(),push:0,s:e.i0+10+n()*(a-20),off:(n()<.5?-1:1)*this.R(9,24),dir:n()<.5?-1:1,v:this.R(1.5,4),fly:this.R(4.5,11),wait:0});return{t:e,list:i}}_at(e,t){let n=this.world.road.pointAt(e,this._p);return{x:n.x+Math.cos(n.h)*t,z:n.z+Math.sin(n.h)*t,y:n.y-.15,h:n.h}}_people(e,t){for(let[n,i]of this.world.towns)i.ready&&!this.crowds.has(n)&&this.crowds.set(n,this._crowd(i.t,i));for(let[n,i]of this.crowds){if(!this.world.towns.get(n)){this.crowds.delete(n);continue}let a=this.q.detail*1.5,c=this.rng;for(let o of i.list){if(!o.still){if(Math.abs(o.s-t.roadIdx)*_t>a+60)continue;o.wait>0?o.wait-=e:(o.s+=o.dir*o.v*e*(o.m[0]==="p"?1.5:1)/_t,(o.s>i.t.i1-8||o.s<i.t.i0+8)&&(o.dir*=-1),!o.fly&&c()<e*.02&&(o.wait=this.R(2,8)));let v=this._at(o.s,o.off);o.x=v.x,o.z=v.z,o.y=v.y+.36;let S=-v.h+(o.dir>0?Math.PI:0);o.yaw=o.yaw===void 0?S:o.yaw+B0(S-o.yaw)*Math.min(1,e*4)}let l=o.x,h=o.z,u=l-t.pos.x,d=h-t.pos.z,f=Math.hypot(u,d);if(f>a)continue;o.push+=((f<6?6-f:0)-o.push)*Math.min(1,e*6),o.push>.01&&!o.fly&&(l+=u/(f+.1)*o.push,h+=d/(f+.1)*o.push);let p=dh(o.m),b=!o.still&&!(o.wait>0)&&!o.fly,g=b?"walk":"idle",m=p.clips[g]||p.clips.eat,_=p.clips[g]?g:"eat";o.ph+=e*(b?o.v*(o.m[0]==="p"?1.5:1)/(p.speed.walk*o.h*m[2]):1/m[2]);let y=o.fly?o.y+o.fly+Math.sin(this.t*1.3+o.off)*.5:o.y;this.pool.get(o.m,o.m[0]==="p"?60:24).put(l,y,h,o.yaw,o.h,_,o.ph,o.tint)}}}_spawnHerd(e,t){let n=aS[this.planet.id];if(!n)return;let i=this.rng,r=n.reduce((v,S)=>v+S[6],0),a=i()*r,c=n[0];for(let v of n)if(a-=v[6],a<=0){c=v;break}let o=this.world.road,l=Math.min(o.count-5,e.roadIdx+(t?this.R(12,90):this.R(70,190)));if(o.townAt(l)||o.townAt(l+14)||o.townAt(l-14))return;let h=i()<.5?-1:1,u=this._at(l,this.R(c[3][0],c[3][1])*h),d=this.planet.terrain,f=(v,S)=>{let T=this.world.road.groundAt(v,S);return d.water&&T<d.level+.8?null:Math.abs(this.world.road.groundAt(v+4,S)-T)<1.7&&Math.abs(this.world.road.groundAt(v,S+4)-T)<1.7?T:null};if(f(u.x,u.z)===null)return;let p=Math.max(1,Math.round(this.R(c[1][0],c[1][1]+.99)*Math.max(.6,this.k))),b=this.R(c[2][0],c[2][1]),g=dh(c[0]),m=b*Math.max(.8,g.len)*1.1+1.5,_=[],y=this.R(0,6.28);for(let v=0;v<p;v++){let S=i()*6.28,T=Math.sqrt(i())*m*Math.sqrt(p),x=u.x+Math.cos(S)*T,w=u.z+Math.sin(S)*T,N=f(x,w);if(N===null||_.some(k=>Math.hypot(k.x-x,k.z-w)<m*.55))continue;let C=v>1&&i()<.25;_.push({x,z:w,y:N,h:b*(C?.55:this.R(.88,1.1)),yaw:y+this.R(-.8,.8),ph:i(),st:i()<.5?"eat":"walk",left:this.R(2,9),tint:xa(c[4]).multiplyScalar(this.R(.88,1.12)*(/deer|stag|fox/.test(c[0])?1.6:2.5)),run:0,pit:0,gp:0})}_.length&&this.herds.push({m:c[0],list:_,dir:y,i:l,shy:c[5],ok:f,far:c[2][0]>10})}_herds(e,t){let n=Math.round(5*this.k)+1;this.nextHerd-=e,this.herds.length<n&&this.nextHerd<=0&&(this._spawnHerd(t,this.t<1.5),this.nextHerd=this.t<1.5?0:1.2);for(let i=this.herds.length-1;i>=0;i--){let r=this.herds[i];if(r.i<t.roadIdx-60||r.i>t.roadIdx+420){this.herds.splice(i,1);continue}let a=dh(r.m),c=a.clips.eat?"eat":"idle";this.rng()<e*.03&&(r.dir+=this.R(-.8,.8)),r.list.forEach((o,l)=>{let h=o.x-t.pos.x,u=o.z-t.pos.z,d=Math.hypot(h,u);r.shy&&d<30+t.speed*.35&&o.run<=0&&(o.run=this.R(2.5,4.5),o.bolt=Math.atan2(h,u)+this.R(-.4,.4)),o.left-=e,o.left<=0&&(o.st=o.st==="walk"?c:"walk",o.left=o.st==="walk"?this.R(4,12):this.R(4,14));let f=o.st==="walk"?"walk":c,p=0;if(o.run>0&&(o.run-=e,f="run"),f!==c&&(p=a.speed[f]*o.h*(f==="run"?.9:1)),p){let b=f==="run"?o.bolt:r.dir;o.yaw+=B0(b-o.yaw)*Math.min(1,e*(f==="run"?3:.35));let g=o.x+Math.sin(o.yaw)*p*e,m=o.z+Math.cos(o.yaw)*p*e;if((this.frame+l&3)===0){let _=o.x+Math.sin(o.yaw)*(3+o.h),y=o.z+Math.cos(o.yaw)*(3+o.h);(r.ok(_,y)===null||this.world.road.nearest(_,y).d<13+o.h*.6)&&(o.yaw+=2.2,o.bolt=o.yaw,l===0&&(r.dir=o.yaw)),this._foot(o,g,m,a)}o.x=g,o.z=m,o.gy!==void 0&&(o.y+=(o.gy-o.y)*Math.min(1,e*6))}o.gy===void 0&&this._foot(o,o.x,o.z,a),o.pit+=(o.gp-o.pit)*Math.min(1,e*3),o.ph+=e*(1/a.clips[f][2]),d<(r.far?1400:700)&&this.pool.get(r.m,40).put(o.x,o.y-.03*o.h,o.z,o.yaw,o.h,f,o.ph,o.tint,0,o.pit)})}}_foot(e,t,n,i){let r=i.len*e.h*.28,a=Math.sin(e.yaw)*r,c=Math.cos(e.yaw)*r,o=this.world.road.groundAt(t+a,n+c),l=this.world.road.groundAt(t-a,n-c);e.gy=(o+l)/2,e.gp=-Math.atan2(o-l,2*r)}_birds(e,t){let n=Math.max(1,Math.round(3*this.k));for(;this.flocks.length<n;){let a=this.rng,c=this._at(t.roadIdx+this.R(20,130),this.R(-120,120)),o=Math.round(this.R(9,24));this.flocks.push({x:c.x,z:c.z,y:c.y+this.R(22,60),rad:this.R(25,80),a:a()*6.28,w:(a()<.5?-1:1)*this.R(7,11),vx:this.R(-3,3),vz:this.R(-3,3),size:this.R(.34,.5),list:Array.from({length:o},()=>({da:this.R(-.5,.5),dr:this.R(-9,9),dy:this.R(-5,5),ph:a(),f:this.R(.8,1.2),g:a()*6}))})}let i=this.pool.get("eagle",90),r=this._bt||(this._bt=xa("#5a5552"));for(let a=this.flocks.length-1;a>=0;a--){let c=this.flocks[a];if(c.x+=c.vx*e,c.z+=c.vz*e,c.a+=c.w/c.rad*e,Math.hypot(c.x-t.pos.x,c.z-t.pos.z)>700){this.flocks.splice(a,1);continue}for(let o of c.list){let l=c.a+o.da,h=c.rad+o.dr+Math.sin(this.t*.4+o.g)*3;(!(Math.sin(this.t*.35+o.g)>.35)||o.ph%1>.08)&&(o.ph+=e*o.f/.8),i.put(c.x+Math.cos(l)*h,c.y+o.dy+Math.sin(this.t*.6+o.g)*2,c.z+Math.sin(l)*h,c.w>0?-l:Math.PI-l,c.size,"fly",o.ph,r,(c.w>0?1:-1)*.3)}}}update(e,t,n,i,r){e=Math.min(e,.1),this.t+=e,this.frame++,this.pool.begin(),this._people(e,t),this._herds(e,t),i>.15&&this._birds(e,t),this.pool.end(),this.smoke.update(this.world,this.t,n,r,i)}},xf=class{constructor(e,t){let n=this.N=14,i=this.M=40,r=new ir,a=new Cn(1,1);r.index=a.index,r.setAttribute("position",a.attributes.position),r.setAttribute("uv",a.attributes.uv),this.src=new Rn(new Float32Array(n*i*4),4),this.rnd=new Rn(new Float32Array(n*i*2),2);for(let c=0;c<n*i;c++)this.rnd.setXY(c,c%n/n,Math.random());r.setAttribute("aSrc",this.src),r.setAttribute("aR",this.rnd),this.mat=new Ut({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{map:{value:t},uT:{value:0},uCol:{value:new te}},vertexShader:`attribute vec4 aSrc; attribute vec2 aR; uniform float uT; varying vec2 vUv; varying float vA;
void main(){ float l = fract( uT * 0.075 + aR.x ), s = ( 0.8 + l * 5.5 ) * aSrc.w; vec3 p = aSrc.xyz + vec3( l * l * 9.0 + sin( uT * 0.5 + aR.y * 40.0 ) * l, l * 15.0 * aSrc.w, l * l * 4.0 );
 vec4 mv = viewMatrix * vec4( p, 1.0 ); float a = aR.y * 6.28 + l * 1.2; mv.xy += mat2( cos( a ), sin( a ), -sin( a ), cos( a ) ) * position.xy * s; vUv = uv; vA = smoothstep( 0.0, 0.12, l ) * ( 1.0 - l ) * ( 1.0 - l ) * smoothstep( 500.0, 250.0, -mv.z ) * smoothstep( 2.0, 9.0, -mv.z ); gl_Position = projectionMatrix * mv; }`,fragmentShader:"uniform sampler2D map; uniform vec3 uCol; varying vec2 vUv; varying float vA; void main(){ vec4 t = texture2D( map, vUv ); gl_FragColor = vec4( uCol * ( 0.8 + 0.3 * t.r ), t.a * vA * 0.34 ); }"}),this.mesh=new ct(r,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,e.add(this.mesh),this.scene=e,this.g=r,this.key=""}update(e,t,n,i,r){let a=[];for(let o of e.towns.values())if(o.ready)for(let l of o.vents)a.push(l);let c=a.length+"|"+(a[0]?a[0][0]:0);if(c!==this.key){this.key=c;let o=Math.min(this.M,a.length);for(let l=0;l<o;l++)for(let h=0;h<this.N;h++)this.src.setXYZW(l*this.N+h,...a[l]);this.src.needsUpdate=!0,this.g.instanceCount=o*this.N,this.mesh.visible=o>0}this.mat.uniforms.uT.value=t,this.mat.uniforms.uCol.value.copy(i).lerp(new te(1,1,1),.35).multiplyScalar(.25+.75*r)}dispose(){this.scene.remove(this.mesh),this.g.dispose(),this.mat.dispose()}};var ph=class{constructor(e,t,n,i,r,a,c,o){this.scene=e,this.world=t,this.step=c,this.G=Math.ceil(r*2/c/16)*16+16,this.R=r,this.g=n.grass;let l=this.G;this.data=new Float32Array(l*l*4),this.key=new Int32Array(l*l*2).fill(1<<30),this.tex=new Ti(this.data,l,l,Pn,Bn),this.tex.needsUpdate=!0;let h=a.parts[0],u=h.geometry,d=new ir;for(let y of["position","normal","uv","color"])d.setAttribute(y,u.attributes[y]);d.index=u.index;let f=new Float32Array(i*4);for(let y=0;y<i*4;y++)f[y]=Math.random();d.setAttribute("aTuft",new Rn(f,4)),d.instanceCount=i;let p=new te(this.g.col),b=h.gain,g=new te(Math.min(9,p.r/b[0]),Math.min(9,p.g/b[1]),Math.min(9,p.b/b[2])),m=new un({map:h.map,vertexColors:!0,color:g,side:jt,alphaTest:.4}),_=this.g.sat===void 0?1:this.g.sat;this.u={tGround:{value:this.tex},uGrid:{value:new F(l,c,r)},uSize:{value:new ke(this.g.h[0]/h.h,this.g.h[1]/h.h)}},rn(m,y=>{Object.assign(y.uniforms,this.u),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
uniform sampler2D tGround, lkNoise; uniform vec3 uGrid; uniform vec2 uSize; uniform float uTime; attribute vec4 aTuft; varying float vGust;
vec4 cell( ivec2 c ){ int g = int( uGrid.x ); return texelFetch( tGround, ivec2( ( ( c.x % g ) + g ) % g, ( ( c.y % g ) + g ) % g ), 0 ); }`).replace("#include <begin_vertex>",`float B = uGrid.z * 2.0; vec2 q = mod( aTuft.xy * B - cameraPosition.xz, B ) - uGrid.z; vec2 w = q + cameraPosition.xz;
vec2 gp = w / uGrid.y, gf = fract( gp ); ivec2 gi = ivec2( floor( gp ) );
vec4 g0 = mix( cell( gi ), cell( gi + ivec2( 1, 0 ) ), gf.x ), g1 = mix( cell( gi + ivec2( 0, 1 ) ), cell( gi + ivec2( 1, 1 ) ), gf.x ), gr = mix( g0, g1, gf.y );
float far = length( q ) / uGrid.z, keep = step( aTuft.w, gr.g ) * ( 1.0 - smoothstep( 0.72, 0.98, far + aTuft.z * 0.12 ) );
float sz = mix( uSize.x, uSize.y, aTuft.z * aTuft.z ) * ( 0.7 + 0.6 * gr.b ) * keep, an = aTuft.w * 40.0;
vec3 transformed = position * sz; transformed.xz = mat2( cos( an ), sin( an ), -sin( an ), cos( an ) ) * transformed.xz;
float gust = texture2D( lkNoise, ( w - uTime * vec2( 13.0, 6.0 ) ) / 210.0 ).r, fl = sin( uTime * 3.1 + w.x * 0.6 + aTuft.z * 9.0 ) * 0.5 + 0.5;
vGust = smoothstep( 0.42, 0.68, gust ); float bend = ( 0.12 + vGust * 0.75 + fl * 0.1 ) * transformed.y; transformed.xz += vec2( 0.9, 0.42 ) * bend * 0.75; transformed.y -= bend * bend * 0.22;
transformed += vec3( w.x, gr.r - 0.04, w.y ); if ( keep < 0.01 ) transformed = vec3( 0.0, -9999.0, 0.0 );`),y.fragmentShader=y.fragmentShader.replace(...$d).replace("#include <common>",`#include <common>
varying float vGust;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( vec3( dot( diffuseColor.rgb, vec3( 0.3, 0.59, 0.11 ) ) ), diffuseColor.rgb, ${_.toFixed(2)} ) * ( 0.86 + 0.42 * vGust );`).replace("#include <normal_fragment_begin>","float faceDirection = 1.0; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;")},"grass"+_),this.mesh=new ct(d,m),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!1,e.add(this.mesh),this.last=null}update(e,t){let n=this.G,i=this.step,r=Math.floor(e.position.x/i),a=Math.floor(e.position.z/i),c=n/2-1,o=r+","+a+","+this.world.road.count;if(o===this.last)return;let l=performance.now(),h=this.world,u=h.road,d=h.planet.terrain,f=this.g,p=!1,b=0;for(let g=-c;g<=c;g++)for(let m=-c;m<=c;m++){let _=r+m,y=a+g,v=(y%n+n)%n*n+(_%n+n)%n;if(this.key[v*2]===_&&this.key[v*2+1]===y)continue;let S=_*i,T=y*i,x=h.hf.H(S,T),w=u.nearest(S,T),N=u.heightWith(S,T,x,w),C=w.i<0?999:w.d,k=w.i<0?0:u.wide[w.i],O=.5+.5*h.hf.n.noise(S*.017+40,T*.017-9),H=f.min+(1-f.min)*Math.min(1,Math.max(0,(O-f.bare)/.35));if(H*=Math.min(1,Math.max(0,(C-(8.4+(k>1?k*1.02:0)))/1.5)),d.water&&N<d.level+.35&&(H=0),H>0){let A=Math.abs(x-h.hf.H(S+2,T))+Math.abs(x-h.hf.H(S,T+2));H*=Math.max(0,1-Math.max(0,A-1.3)/1.2)}if(this.data[v*4]=N,this.data[v*4+1]=H,this.data[v*4+2]=O,this.key[v*2]=_,this.key[v*2+1]=y,p=!0,(++b&31)===0&&performance.now()-l>t){this.tex.needsUpdate=!0;return}}this.last=o,p&&(this.tex.needsUpdate=!0)}dispose(){this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.tex.dispose()}};var _f=[1,2,3],oS="speederroads.save.",z0="speederroads.slot",cS={};function H0(s){let e=2166136261;for(let t=0;t<s.length;t++)e=Math.imul(e^s.charCodeAt(t),16777619);return(e>>>0).toString(16)}function vf(s,e){let t=JSON.stringify(s);return JSON.stringify({game:"speeder-roads",v:1,at:e,sum:H0(t),body:t})}function mh(s){let e;try{e=JSON.parse(s)}catch{throw new Error("That is not a Speeder Roads save.")}if(!e||e.game!=="speeder-roads"||typeof e.body!="string")throw new Error("That is not a Speeder Roads save.");if(e.v>1){let n=new Error("That save comes from a newer version of the game.");throw n.newer=!0,n}if(H0(e.body)!==e.sum)throw new Error("That save is damaged.");let t=JSON.parse(e.body);if(!t||typeof t!="object"||Array.isArray(t))throw new Error("That save is damaged.");for(let n=e.v;n<1;n++)t=cS[n](t);return{data:t,at:e.at}}var gh=class{constructor(e,t=()=>Date.now()){this.storage=e,this.now=t,this.blocked=null,this.recovered=!1;let n=Number(this._get(z0));this.slot=_f.includes(n)?n:1}_get(e){try{return this.storage?this.storage.getItem(e):null}catch{return null}}key(e=this.slot){return oS+e}load(){let e=this._get(this.key()),t=this._get(this.key()+".bak"),n="";for(let[i,r]of[[e,!1],[t,!0]])if(i)try{let{data:a}=mh(i);return this.recovered=r,r||this._put(this.key()+".bak",i),a}catch(a){if(a.newer)return this.blocked="newer",null;n=n||i}return n&&this._put(this.key()+".damaged",n),null}_put(e,t){try{return this.storage.setItem(e,t),!0}catch{return!1}}write(e){if(this.blocked==="newer"||this.blocked==="other-tab")return!1;let t=this._put(this.key(),vf(e,this.now()));return this.blocked=t?null:"storage",t}peek(e){for(let t of[this.key(e),this.key(e)+".bak"]){let n=this._get(t);if(n)try{return mh(n)}catch(i){if(i.newer)return{newer:!0}}}return null}use(e){this._put(z0,String(e))}erase(){try{this.storage.removeItem(this.key()),this.storage.removeItem(this.key()+".bak")}catch{}}};var xr=s=>110*(s-1)**2+250*(s-1),lS=[[1,"Drifter"],[4,"Courier"],[8,"Lane Runner"],[13,"Outrider"],[19,"Pathfinder"],[26,"Canyon Ace"],[34,"Lane Captain"],[42,"Star Rider"],[50,"Legend of the Roads"]],yf=s=>lS.filter(([e])=>s>=e).pop()[1],zi={km:15,nearMiss:15,airSecond:25,drift:12,town:150,planet:400,escape:200,takedown:150},G0=1.5,V0=3,_r=3,_a=[{id:"haul",name:"Long hauler",per:10,text:s=>`Distance pays ${s}% more`},{id:"nerve",name:"Steady nerve",per:15,text:s=>`Near misses pay ${s}% more`},{id:"smooth",name:"Smooth hands",per:15,text:s=>`The clean-driving multiplier builds ${s}% faster`},{id:"sky",name:"Sky legs",per:25,text:s=>`Air time pays ${s}% more`},{id:"contract",name:"Contractor",per:5,text:s=>`Events pay ${s}% more`},{id:"scout",name:"Scout",per:30,text:s=>`New towns and planets pay ${s}% more`},{id:"lawyer",name:"Good lawyer",per:12,text:s=>`Fines are ${s}% smaller`},{id:"student",name:"Quick study",per:5,text:s=>`Earn ${s}% more XP`}],vr=3,At=(s,e,t,n,i,r)=>({id:s,text:e,stat:t,target:n,pay:i,total:!!r}),va=[{id:"first",name:"First light",story:"A borrowed speeder, an empty lane and a full charge. Learn how she handles.",need:3,pay:1e3,goals:[At("first-km","Ride 10 km yourself","manualKm",10,250),At("first-speed","Reach 250 km/h","topSpeed",250,250,!0),At("first-town","Visit 2 towns","towns",2,250,!0),At("first-clean","Ride 3 km without a crash","bestClean",3,300,!0)]},{id:"courier",name:"Courier papers",story:"Dunerest needs parcels moved, and nobody asks how fast you went.",need:4,pay:2500,goals:[At("courier-km","Ride 40 km yourself","manualKm",40,500),At("courier-miss","Slip past 20 speeders closely","nearMisses",20,500),At("courier-win","Win 2 events","eventsWon",2,600),At("courier-planets","Ride on 3 planets","planets",3,600,!0),At("courier-money","Earn 5,000 cr","earned",5e3,500)]},{id:"night",name:"Lamps and rain",story:"The good jobs run after dark, when the lanes are wet and the windows are lit.",need:4,pay:5e3,goals:[At("night-km","Ride 25 km at night","nightKm",25,900),At("night-rain","Ride 15 km in rain or snowfall","wetKm",15,900),At("night-win","Win 5 events","eventsWon",5,1200),At("night-clean","Ride 12 km without a crash","bestClean",12,1e3,!0),At("night-level","Reach level 8","level",8,1e3,!0)]},{id:"outrider",name:"Outrider",story:"People know your engine note now. Some of them are paid to listen for it.",need:4,pay:9e3,goals:[At("out-speed","Reach 420 km/h","topSpeed",420,1500,!0),At("out-miss","Slip past 100 speeders closely","nearMisses",100,1500),At("out-gold","Win 3 gold medals","golds",3,2e3),At("out-towns","Visit 15 towns","towns",15,1500,!0),At("out-air","Spend 30 seconds in the air","airTime",30,1200)]},{id:"five",name:"Five suns",story:"One lane on every world. The guild wants a rider who has seen them all.",need:4,pay:15e3,goals:[At("five-planets","Ride 20 km on each of 5 planets","planets20",5,3e3,!0),At("five-win","Win 15 events","eventsWon",15,3e3),At("five-clean","Ride 30 km without a crash","bestClean",30,2500,!0),At("five-km","Ride 250 km yourself","manualKm",250,2500),At("five-daily","Finish 10 daily challenges","dailies",10,2500)]},{id:"legend",name:"Legend of the roads",story:"There is nobody left to chase. Ride so that somebody chases you.",need:5,pay:4e4,goals:[At("legend-gold","Win 15 gold medals","golds",15,6e3),At("legend-km","Ride 1,000 km yourself","manualKm",1e3,6e3),At("legend-miss","Slip past 500 speeders closely","nearMisses",500,5e3),At("legend-towns","Visit 30 towns","towns",30,5e3,!0),At("legend-level","Reach level 30","level",30,6e3,!0)]}],bh=[{id:"km",stat:"manualKm",base:12,step:.6,text:s=>`Ride ${s} km yourself`},{id:"miss",stat:"nearMisses",base:12,step:.8,text:s=>`Slip past ${s} speeders closely`},{id:"night",stat:"nightKm",base:6,step:.3,text:s=>`Ride ${s} km at night`},{id:"wet",stat:"wetKm",base:5,step:.2,text:s=>`Ride ${s} km in rain or snowfall`},{id:"event",stat:"eventsWon",base:1,step:.08,text:s=>s===1?"Win an event":`Win ${s} events`},{id:"earn",stat:"earned",base:1500,step:150,text:s=>`Earn ${s.toLocaleString("en-US")} cr`},{id:"air",stat:"airTime",base:5,step:.3,text:s=>`Spend ${s} seconds in the air`},{id:"boost",stat:"boostKm",base:4,step:.3,text:s=>`Boost for ${s} km`},{id:"visit",stat:"townVisits",base:4,step:.1,text:s=>`Ride into ${s} towns`}],W0=s=>300+40*s,xh=250,_h=7,$e=(s,e,t,n,i,r)=>({id:s,name:e,text:t,stat:n,target:i,pay:r}),ya=[$e("km1","Out of the hangar","Ride 5 km yourself","manualKm",5,100),$e("km2","Lane regular","Ride 100 km yourself","manualKm",100,500),$e("km3","Long way from home","Ride 500 km yourself","manualKm",500,2e3),$e("km4","Around the moon","Ride 2,500 km yourself","manualKm",2500,8e3),$e("speed1","Wind in the wires","Reach 300 km/h","topSpeed",300,200),$e("speed2","Blue shift","Reach 400 km/h","topSpeed",400,600),$e("speed3","Faster than the radio","Reach 480 km/h","topSpeed",480,2500),$e("clean1","Not a scratch","Ride 5 km without a crash","bestClean",5,200),$e("clean2","Showroom finish","Ride 20 km without a crash","bestClean",20,1e3),$e("clean3","Untouchable","Ride 60 km without a crash","bestClean",60,5e3),$e("miss1","Excuse me","10 near misses","nearMisses",10,150),$e("miss2","Paint thief","150 near misses","nearMisses",150,1200),$e("miss3","Threading the needle","1,000 near misses","nearMisses",1e3,6e3),$e("air1","Little hop","Stay up for 1.5 seconds","bestAir",1.5,200),$e("air2","Who needs a lane","Stay up for 3 seconds","bestAir",3,1e3),$e("air3","Part-time pilot","Spend 3 minutes in the air","airTime",180,3e3),$e("drift1","Sideways","Drift for 30 seconds in all","driftTime",30,400),$e("drift2","Sand painter","Drift for 10 minutes in all","driftTime",600,5e3),$e("planet1","Second sunrise","Ride on 2 planets","planets",2,200),$e("planet2","Five suns","Ride on 5 planets","planets",5,1200),$e("town1","Passing through","Visit 5 towns","towns",5,300),$e("town2","Known in every bar","Visit 20 towns","towns",20,1500),$e("town3","Mapmaker","Visit 35 towns","towns",35,5e3),$e("night1","Night shift","Ride 50 km at night","nightKm",50,1e3),$e("night2","Owl","Ride 250 km at night","nightKm",250,4e3),$e("wet1","Rain never bothered me","Ride 50 km in rain or snowfall","wetKm",50,1e3),$e("win1","First of many","Win an event","eventsWon",1,300),$e("win2","Reliable","Win 15 events","eventsWon",15,2e3),$e("win3","The name on the board","Win 60 events","eventsWon",60,8e3),$e("gold1","Shiny","Win a gold medal","golds",1,500),$e("gold2","Heavy shelf","Win 20 gold medals","golds",20,6e3),$e("escape1","Wrong speeder, officer","Escape the police","escapes",1,400),$e("escape2","Ghost on the lane","Escape the police 20 times","escapes",20,4e3),$e("takedown1","Resisting politely","Wreck 10 patrols","takedowns",10,2500),$e("busted1","It was the wind","Get caught by the police","busted",1,50),$e("money1","Pocket money","Earn 10,000 cr in all","earned",1e4,500),$e("money2","Well off","Earn 100,000 cr in all","earned",1e5,3e3),$e("money3","Moon for sale?","Earn 1,000,000 cr in all","earned",1e6,2e4),$e("ship1","Room for one more","Buy a speeder","shipsBought",1,500),$e("ship2","Collector","Buy 5 speeders","shipsBought",5,5e3),$e("part1","Under the hood","Fit an upgrade","partsBought",1,200),$e("part2","Never stock","Fit 20 upgrades","partsBought",20,4e3),$e("daily1","Every single day","Finish 7 days of challenges in a row","bestStreak",7,4e3),$e("photo1","Postcard","Take 5 photos","photos",5,200),$e("level1","Getting known","Reach level 10","level",10,1e3),$e("level2","Halfway to legend","Reach level 25","level",25,5e3),$e("level3","Legend","Reach level 50","level",50,25e3)];var hS=()=>({km:0,manualKm:0,playTime:0,topSpeed:0,nightKm:0,wetKm:0,boostKm:0,bestClean:0,crashes:0,nearMisses:0,airTime:0,bestAir:0,driftTime:0,townVisits:0,eventsWon:0,eventsPlayed:0,golds:0,silvers:0,bronzes:0,escapes:0,takedowns:0,busted:0,photos:0,shipsBought:0,partsBought:0,paintsBought:0,earned:0,spent:0,fines:0,dailies:0,bestStreak:0}),uS=()=>({credits:0,xp:0,stats:hS(),towns:[],planetKm:{},owned:[],perks:{},achievements:{},career:{chapter:0,from:{},done:[]},daily:null,streak:{days:0,last:""},slices:{}}),vn=s=>Number.isFinite(s)?s:0,ti=s=>s&&typeof s=="object"&&!Array.isArray(s)?s:{},Mf=s=>Array.isArray(s)?[...new Set(s.filter(e=>typeof e=="string"))]:[];function q0(s){let e=uS(),t=ti(s);e.credits=Math.max(0,Math.floor(vn(t.credits))),e.xp=Math.max(0,Math.floor(vn(t.xp)));for(let r in e.stats)e.stats[r]=Math.max(0,vn(ti(t.stats)[r]));e.towns=Mf(t.towns),e.owned=Mf(t.owned);for(let[r,a]of Object.entries(ti(t.planetKm)))e.planetKm[r]=Math.max(0,vn(a));for(let r of _a){let a=Math.floor(vn(ti(t.perks)[r.id]));a>0&&(e.perks[r.id]=Math.min(vr,a))}for(let r of ya)ti(t.achievements)[r.id]&&(e.achievements[r.id]=vn(t.achievements[r.id])||1);let n=ti(t.career);e.career={chapter:Math.min(va.length,Math.max(0,Math.floor(vn(n.chapter)))),from:ti(n.from),done:Mf(n.done)};let i=ti(t.daily);return typeof i.day=="string"&&Array.isArray(i.list)&&(e.daily={day:i.day,list:i.list.filter(r=>bh.some(a=>a.id===ti(r).id)).map(r=>({id:r.id,target:vn(r.target),pay:vn(r.pay),from:vn(r.from),done:!!r.done}))}),e.daily&&e.daily.list.length!==3&&(e.daily=null),e.streak={days:Math.floor(vn(ti(t.streak).days)),last:String(ti(t.streak).last||"")},e.slices=ti(t.slices),e}var Sf=s=>`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`,yh=class{constructor(e,t=()=>Date.now()){this.now=t,this.handlers={},this.file=new gh(e,t),this.data=q0(this.file.load()),this.dirty=!1,this._timer=null,this._checking=!1,this._frozen=!1,this._startChapter()}on(e,t){return(this.handlers[e]=this.handlers[e]||[]).push(t),()=>{this.handlers[e]=this.handlers[e].filter(n=>n!==t)}}emit(e,t){for(let n of this.handlers[e]||[])try{n(t)}catch(i){console.error(i)}}save(){this.dirty=!0,this._timer===null&&(this._timer=setTimeout(()=>this.flush(),1500),this._timer.unref&&this._timer.unref())}flush(){if(clearTimeout(this._timer),this._timer=null,!this.dirty||this._frozen)return;let e=this.file.blocked;this.file.write(this.data)&&(this.dirty=!1),this.file.blocked!==e&&this.emit("saving",this.file.blocked)}slice(e,t={}){let n=this.data.slices;return n[e]={...t,...ti(n[e])},n[e]}putSlice(e,t){this.data.slices[e]=t,this.save()}exportText(){return vf(this.data,this.now())}importText(e){let t=q0(mh(e).data);if(this.file.blocked==="other-tab"||this.file.blocked==="newer")throw new Error("Saving is off right now, so nothing was loaded.");if(this.flush(),!this.file.write(t))throw new Error("This browser is not letting the game save.");this._frozen=!0}useSlot(e){this.flush(),this.file.use(e),this._frozen=!0}eraseSlot(){this._frozen=!0,this.file.erase()}get credits(){return this.data.credits}get xp(){return this.data.xp}get level(){let e=1;for(;e<50&&this.data.xp>=xr(e+1);)e++;return e}get rank(){return yf(this.level)}get levelProgress(){let e=this.level;return e>=50?1:(this.data.xp-xr(e))/(xr(e+1)-xr(e))}earn({credits:e=0,xp:t,reason:n="",quiet:i=!1,source:r}={}){e=Math.max(0,Math.round(vn(e)*(r==="event"?this.boost("contract"):1)));let a=Math.max(0,Math.round((t===void 0?e/4:vn(t))*this.boost("student"))),c=this.level;this.data.credits+=e,this.data.xp+=a,this.data.stats.earned+=e,this.save(),this.emit("credits",{credits:this.data.credits,change:e,xp:a,reason:n,quiet:i});for(let o=c+1;o<=this.level;o++)this.emit("level",{level:o,rank:yf(o),perk:o%_r===0});return this._check(),e}canAfford(e){return Number.isFinite(e)&&e>=0&&this.data.credits>=e}spend(e,t=""){return e=Math.ceil(e),this.canAfford(e)?(this.data.credits-=e,this.data.stats.spent+=e,this.save(),this.emit("credits",{credits:this.data.credits,change:-e,xp:0,reason:t,quiet:!0}),!0):!1}fine(e,t="Fine"){let n=Math.min(this.data.credits,Math.max(0,Math.round(vn(e)*(2-this.boost("lawyer")))));return n&&(this.data.credits-=n,this.data.stats.fines+=n,this.save(),this.emit("credits",{credits:this.data.credits,change:-n,xp:0,reason:t,quiet:!1})),n}own(e){this.owns(e)||(this.data.owned.push(e),this.save())}owns(e){return this.data.owned.includes(e)}get wallet(){let e=this;return{get balance(){return e.credits},spend:(t,n)=>e.spend(t,n),earn:(t,n)=>e.earn({credits:t,reason:n}),onChange:t=>e.on("credits",()=>t(e.credits))}}perk(e){return this.data.perks[e]||0}boost(e){return 1+this.perk(e)*_a.find(t=>t.id===e).per/100}get perkPoints(){return Math.floor(this.level/_r)-Object.values(this.data.perks).reduce((e,t)=>e+t,0)}buyPerk(e){return this.perkPoints<1||!_a.some(t=>t.id===e)||this.perk(e)>=vr?!1:(this.data.perks[e]=this.perk(e)+1,this.save(),!0)}resetPerks(){this.data.perks={},this.save()}stat(e){return e==="level"?this.level:e==="towns"?this.data.towns.length:e==="planets"?Object.values(this.data.planetKm).length:e==="planets20"?Object.values(this.data.planetKm).filter(t=>t>=20).length:this.data.stats[e]||0}add(e,t=1){this.data.stats[e]+=t}best(e,t){t>this.data.stats[e]&&(this.data.stats[e]=t)}event(e,t={}){if(e==="nearMiss")this.add("nearMisses");else if(e==="crash")this.add("crashes");else if(e==="photo")this.add("photos");else if(e==="busted")this.add("busted");else if(e==="escape")this.add("escapes"),this.earn({credits:t.bounty===void 0?zi.escape*Math.max(1,vn(t.stars)):t.bounty,reason:"Escaped the police"});else if(e==="takedown")this.add("takedowns"),this.earn({credits:zi.takedown*Math.max(1,vn(t.level)),reason:"Patrol wrecked"});else if(e==="buy"){let n={ship:"shipsBought",part:"partsBought",paint:"paintsBought"}[t.what];n&&this.add(n)}else if(e==="mission"){if(this.add("eventsPlayed"),t.won){this.add("eventsWon");let n={gold:"golds",silver:"silvers",bronze:"bronzes"}[t.medal];n&&this.add(n)}}else if(e==="planet")t.id&&!(t.id in this.data.planetKm)&&(this.data.planetKm[t.id]=0,this.earn({credits:zi.planet*this.boost("scout"),reason:`New planet: ${t.name||t.id}`}));else if(e==="town"){this.add("townVisits");let n=`${t.planet}/${t.name}`;this.data.towns.includes(n)||(this.data.towns.push(n),this.earn({credits:zi.town*this.boost("scout"),reason:`New town: ${t.name}`}))}else{this.emit(e,t);return}this.emit(e,t),this.save(),this._check()}get chapter(){return va[this.data.career.chapter]||null}_startChapter(){let e=this.chapter,t=this.data.career.from;if(e)for(let n of e.goals)!n.total&&!Number.isFinite(t[n.id])&&(t[n.id]=this.stat(n.stat))}goalState(e){let t=this.data.career.done.includes(e.id),n=t?e.target:Math.max(0,this.stat(e.stat)-(e.total?0:vn(this.data.career.from[e.id])));return{have:Math.min(e.target,n),target:e.target,done:t||n>=e.target}}chapterDone(e){return e.goals.filter(t=>this.data.career.done.includes(t.id)).length}today(){let e=Sf(new Date(this.now()));if(!this.data.daily||this.data.daily.day!==e){let t=0;for(let a of e)t=Math.imul(t^a.charCodeAt(0),1540483477)>>>0;let n=[...bh],i=[],r=this.level;for(;i.length<3;){t=Math.imul(t^t>>>15,739982445)+2654435769>>>0;let a=n.splice(t%n.length,1)[0];i.push({id:a.id,target:Math.round(a.base+a.step*(r-1)),pay:W0(r),from:this.stat(a.stat),done:!1})}this.data.daily={day:e,list:i},this.save()}return this.data.daily.list.map(t=>{let n=bh.find(i=>i.id===t.id);return{...t,text:n.text(t.target),have:t.done?t.target:Math.min(t.target,Math.max(0,this.stat(n.stat)-t.from))}})}get streakDays(){let e=this.data.streak,t=new Date(this.now()),n=Sf(t);return t.setDate(t.getDate()-1),e.last===n||e.last===Sf(t)?e.days:0}_check(){if(!this._checking){this._checking=!0;try{for(;this._checkOnce(););}finally{this._checking=!1}}}_checkOnce(){let e=this.data,t=!1;for(let i of ya)!e.achievements[i.id]&&this.stat(i.stat)>=i.target&&(e.achievements[i.id]=this.now(),t=!0,this.earn({credits:i.pay,reason:i.name,quiet:!0}),this.emit("achievement",i));let n=this.chapter;if(n){for(let i of n.goals)!e.career.done.includes(i.id)&&this.goalState(i).done&&(e.career.done.push(i.id),t=!0,this.earn({credits:i.pay,reason:i.text,quiet:!0}),this.emit("goal",i));this.chapterDone(n)>=n.need&&(e.career.chapter++,t=!0,this._startChapter(),this.earn({credits:n.pay,reason:n.name,quiet:!0}),this.emit("chapter",{done:n,next:this.chapter}))}for(let i of this.today())if(!i.done&&i.have>=i.target&&(e.daily.list.find(r=>r.id===i.id).done=!0,t=!0,this.add("dailies"),this.earn({credits:i.pay,reason:i.text,quiet:!0}),this.emit("daily",i),e.daily.list.every(r=>r.done))){let r=this.streakDays+1;e.streak={days:r,last:e.daily.day},this.best("bestStreak",r);let a=xh*Math.min(r,_h);this.earn({credits:a,reason:"All daily challenges",quiet:!0}),this.emit("streak",{days:r,bonus:a})}return t}};var dS=.25,Mh=class{constructor(e){this.p=e,this.clean=0,this.manual=!1,this.followed=!1,this.owed=0,this.owedKm=0,this.air=0,this.crashCool=0,this.lastSave=0,this.cars=new WeakMap,this.seen=new Set,this.sending=!1,e.on("nearMiss",()=>{this.sending||this.seen.add("nearMiss"),this._nearMiss()}),e.on("crash",()=>{this.sending||this.seen.add("crash"),this.clean=0}),e.on("drift",t=>{let n=Math.min(10,Number(t&&t.time)||0);n>.5&&(e.add("driftTime",n),this._bonus(zi.drift*n,"Drift"))})}follow(e){typeof e.on=="function"&&(e.on("drift",t=>{this.manual&&this.p.event("drift",t)}),e.on("land",t=>{this.manual&&this._landed(t.air)}),e.on("impact",t=>{this.manual&&!this.seen.has("crash")&&t.force>6&&this.crashCool<=0&&(this.crashCool=1.5,this._send("crash",{force:t.force}))}),this.followed=!0)}_landed(e){e>.6&&(this.p.add("airTime",e),this.p.best("bestAir",e),this._bonus(zi.airSecond*e*this.p.boost("sky"),`Air time ${e.toFixed(1)} s`))}get multiplier(){return Math.min(V0,1+.5*Math.floor(this.clean*this.p.boost("smooth")/G0))}_send(e,t){this.sending=!0,this.p.event(e,t),this.sending=!1}_bonus(e,t){return this.p.earn({credits:e*this.multiplier,reason:t})}_nearMiss(){this._bonus(zi.nearMiss*this.p.boost("nerve"),"Near miss")}update(e,t){this.manual=t.manual;let n=this.p,i=t.vehicle,r=i.speed*e/1e3,a=n.data.stats;if(a.km+=r,a.playTime+=e,!t.manual){this.air=0,this._tick(e);return}if(i.speed>5&&!(t.planet.id in n.data.planetKm)&&n.event("planet",t.planet),a.manualKm+=r,t.planet.id in n.data.planetKm&&(n.data.planetKm[t.planet.id]+=r),t.night&&(a.nightKm+=r),t.wet&&(a.wetKm+=r),i.boosting&&(a.boostKm+=r),n.best("topSpeed",i.speed*3.6),this.crashCool-=e,!this.followed&&!this.seen.has("crash")&&i.hit>.3&&this.crashCool<=0&&(this.crashCool=1.5,this._send("crash",{force:i.hit})),this.clean+=r,n.best("bestClean",this.clean),this.owed+=r*zi.km*this.multiplier*n.boost("haul"),this.owedKm+=r,this.owedKm>=dS){let c=Math.floor(this.owed);this.owed-=c,this.owedKm=0,n.earn({credits:c,reason:"Distance",quiet:!0})}this.followed||(i.airborne>.5&&i.speed>15?this.air+=e:this.air&&(this._landed(this.air),this.air=0)),!this.seen.has("nearMiss")&&t.traffic&&this._watchCars(t.traffic.cars||[],i),this._tick(e)}_watchCars(e,t){for(let n of e){let i=n.g&&n.g.position;if(!i)continue;let r=Math.hypot(t.pos.x-i.x,t.pos.z-i.z),a=(n.len||6)*.45+1.2,c=this.cars.get(n);r<18?c?(c.d=Math.min(c.d,r),c.fast=c.fast&&t.speed>20):this.cars.set(n,{d:r,touch:a,fast:t.speed>20}):c&&(this.cars.delete(n),c.fast&&c.d>c.touch&&c.d<c.touch+1.5&&this._send("nearMiss",{}))}}_tick(e){this.lastSave+=e,this.lastSave>10&&(this.lastSave=0,this.p.save(),this.p._check())}};var X0=null;try{X0=window.localStorage}catch{}var Fe=new yh(X0),Ma=new Mh(Fe);typeof window<"u"&&(addEventListener("pagehide",()=>Fe.flush()),document.addEventListener("visibilitychange",()=>{document.hidden&&Fe.flush()}),addEventListener("storage",s=>{s.key===Fe.file.key()&&Fe.file.blocked!=="other-tab"&&(Fe.file.blocked="other-tab",Fe.emit("saving","other-tab"))}));var fS=`
#wallet { position: absolute; top: 40px; left: 22px; font-size: 12px; text-shadow: 0 1px 6px rgba(0,0,0,.8); display: grid; gap: 5px; width: 170px; }
#wallet b { font-size: 19px; font-weight: 600; font-variant-numeric: tabular-nums; } #wallet .mult { color: var(--amber); font-weight: 700; margin-left: 8px; }
.pbar { display: block; height: 4px; border-radius: 4px; background: rgba(255,255,255,.2); overflow: hidden; } .pbar i { display: block; height: 100%; background: var(--amber); }
#earned { position: fixed; top: 74px; right: 22px; z-index: 31; display: grid; gap: 6px; justify-items: end; pointer-events: none; }
#earned div { background: rgba(10,14,24,.78); border: 1px solid var(--line); border-radius: 10px; padding: 7px 12px; font-size: 13px; animation: earnIn .25s; max-width: min(320px, 70vw); }
#earned b { color: var(--amber); } #earned .big { border-color: var(--amber); padding: 11px 16px; font-size: 14px; } #earned .loss b { color: #ff8d7a; }
@keyframes earnIn { from { opacity: 0; transform: translateX(16px); } }
#career { position: fixed; inset: 0; z-index: 45; background: #070b14; overflow-y: auto; font-size: 14px; line-height: 1.45; user-select: text; -webkit-user-select: text; }
#career .in { max-width: 980px; margin: 0 auto; padding: clamp(16px, 3vw, 34px); display: grid; gap: 18px; }
#career .top { display: flex; flex-wrap: wrap; gap: 10px 28px; align-items: center; } #career .who { flex: 1 1 240px; display: grid; gap: 5px; } #career .who strong { font-size: 24px; }
#career .cash { font-size: 24px; font-weight: 700; color: var(--amber); font-variant-numeric: tabular-nums; }
#career button { background: rgba(255,255,255,.08); border: 1px solid var(--line); border-radius: 9px; padding: 9px 14px; font-size: 13px; } #career button:hover:not(:disabled) { background: rgba(255,255,255,.15); } #career button:disabled { opacity: .4; cursor: default; }
#career .main { background: var(--amber); color: #1a0e02; font-weight: 700; } #career .main:hover:not(:disabled) { background: #ffc673; }
#career .tabs { display: flex; flex-wrap: wrap; gap: 6px; } #career .tabs [aria-selected=true] { background: rgba(255,179,71,.2); color: var(--amber); border-color: var(--amber); }
#career .page { display: grid; gap: 14px; } #career p { margin: 0; opacity: .85; max-width: 68ch; } #career h4 { margin: 0; font-size: 18px; }
#career .box { grid-template-columns: minmax(0, 1fr); background: rgba(255,255,255,.045); border: 1px solid var(--line); border-radius: 12px; padding: 16px; display: grid; gap: 12px; } #career .box.now { border-color: var(--amber); } #career .box.shut { opacity: .5; }
#career .goal { display: grid; grid-template-columns: 20px 1fr auto; gap: 4px 10px; align-items: baseline; } #career .goal .pbar { grid-column: 2 / 4; } #career .goal.done { opacity: .65; } #career .goal small, #career .fine { opacity: .75; font-size: 12.5px; font-variant-numeric: tabular-nums; }
#career .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; } #career .grid .box { padding: 13px; gap: 6px; align-content: start; }
#career .grid .got { border-color: rgba(255,179,71,.6); } #career .got b { color: var(--amber); } #career .btns { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
#career dl { display: grid; grid-template-columns: 1fr auto; gap: 8px 16px; margin: 0; } #career dt { opacity: .8; } #career dd { margin: 0; text-align: right; font-variant-numeric: tabular-nums; }
#career .warn { border-color: #ff8d7a; }
@media (prefers-reduced-motion: reduce) { #earned div { animation: none; } }
`,Te=(s,e,t)=>{let n=document.createElement(s);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n},dn=s=>Math.floor(s).toLocaleString("en-US"),ni=s=>s<100&&s%1?(Math.floor(s*10)/10).toLocaleString("en-US"):dn(s),ii=s=>dn(s)+" cr",Sh=s=>{let e=Te("span","pbar"),t=Te("i");return t.style.width=Math.min(100,Math.max(0,s*100)).toFixed(1)+"%",e.append(t),e},pS=s=>s>=3600?`${Math.floor(s/3600)} h ${Math.floor(s/60)%60} min`:`${Math.floor(s/60)} min`,wf={"other-tab":"The game is open in another tab, which is now keeping the save. Reload this page to carry on here.",newer:"This save was made by a newer version of the game. Reload to get the latest version. Nothing you do now is saved.",storage:"This browser is not letting the game save. Allow site data or free up some space, or download your save below."},mS=[["career","Career"],["daily","Daily"],["perks","Perks"],["achievements","Achievements"],["stats","Statistics"],["saves","Saves"]],wh=class{constructor(e={}){this.opts=e,this.tab="career",this.shown="";let t=Te("style");t.textContent=fS,document.head.append(t),this.notes=Te("div"),this.notes.id="earned",this.notes.setAttribute("role","status"),this.root=Te("div","hidden"),this.root.id="career",this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-modal","true"),this.root.setAttribute("aria-label","Career"),document.body.append(this.notes,this.root);let n=document.getElementById("hud");n&&(this.wallet=Te("div"),this.wallet.id="wallet",n.append(this.wallet));let i=document.getElementById("go");if(i){let a=Te("button","go alt","CAREER");a.id="careerBtn",a.onclick=()=>this.open(),i.after(a)}let r=document.getElementById("resume");if(r){let a=Te("button","","Career");a.onclick=()=>this.open(),r.after(a)}addEventListener("keydown",a=>{this.isOpen&&(a.stopImmediatePropagation(),a.key==="Escape"?this.close():a.key==="Tab"&&this._keepFocus(a))},!0),Fe.on("credits",a=>{!a.quiet&&a.change&&this.note(a.reason,a.change)}),Fe.on("level",a=>this.note(`Level ${a.level} \xB7 ${a.rank}${a.perk?" \xB7 new perk point":""}`,0,!0)),Fe.on("achievement",a=>this.note(`Achievement: ${a.name}`,a.pay,!0)),Fe.on("goal",a=>this.note(`Career goal: ${a.text}`,a.pay,!0)),Fe.on("chapter",a=>this.note(a.next?`Chapter complete. Next: ${a.next.name}`:"Career complete. The roads are yours.",a.done.pay,!0)),Fe.on("daily",a=>this.note(`Daily challenge: ${a.text}`,a.pay,!0)),Fe.on("streak",a=>this.note(`All daily challenges done, ${a.days} ${a.days===1?"day":"days"} in a row`,a.bonus,!0)),Fe.on("saving",a=>{a&&this.note(wf[a],0,!0),this.isOpen&&this.draw()}),Fe.file.blocked?this.note(wf[Fe.file.blocked],0,!0):Fe.file.recovered&&this.note("Your save was damaged, so the backup from your last session was loaded.",0,!0)}get isOpen(){return!this.root.classList.contains("hidden")}open(e){e&&(this.tab=e),this.isOpen||(this._back=document.activeElement,this.opts.onOpen&&this.opts.onOpen()),this.root.classList.remove("hidden"),this.draw(),this.root.querySelector(".tabs [aria-selected=true]").focus()}close(){this.root.classList.add("hidden"),this._back&&this._back.focus&&this._back.focus(),this.opts.onClose&&this.opts.onClose()}_keepFocus(e){let t=[...this.root.querySelectorAll("button:not(:disabled)")],n=t[0],i=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),i.focus()):!e.shiftKey&&document.activeElement===i&&(e.preventDefault(),n.focus())}note(e,t=0,n=!1){if(this.opts.isQuiet&&this.opts.isQuiet())return;let i=[...this.notes.children].find(c=>c.dataset.text===e&&!n),r=t+(i?Number(i.dataset.credits):0),a=i||Te("div",n?"big":t<0?"loss":"");for(a.dataset.text=e,a.dataset.credits=r,a.textContent=e+" ",r&&a.append(Te("b","",(r>0?"+":"\u2212")+ii(Math.abs(r)))),i||this.notes.append(a);this.notes.children.length>5;)this.notes.firstChild.remove();clearTimeout(a._t),a._t=setTimeout(()=>a.remove(),n?6e3:2600)}tick(){if(!this.wallet)return;let e=Ma.multiplier,t=`${Fe.credits}|${Fe.xp}|${e}`;if(t===this.shown)return;this.shown=t,this.wallet.innerHTML="";let n=Te("div");if(n.append(Te("b","",ii(Fe.credits))),e>1){let i=Te("span","mult",`\xD7${e}`);i.title="Clean driving",n.append(i)}this.wallet.append(n,Sh(Fe.levelProgress),Te("div","",`Level ${Fe.level} \xB7 ${Fe.rank}`))}draw(){let e=document.activeElement&&this.root.contains(document.activeElement)?document.activeElement.dataset.k:null,t=this.root.scrollTop;this.root.innerHTML="";let n=Te("div","in"),i=Te("div","top"),r=Te("div","who"),a=Fe.level;r.append(Te("strong","",Fe.rank),Sh(Fe.levelProgress),Te("span","fine",a>=50?`Level ${a}, the highest there is`:`Level ${a} \xB7 ${dn(xr(a+1)-Fe.xp)} XP to level ${a+1}`)),i.append(r,Te("div","cash",ii(Fe.credits)),this._button("Close","close",()=>this.close()));let c=Te("div","tabs");c.setAttribute("role","tablist");for(let[l,h]of mS){let u=l==="perks"&&Fe.perkPoints>0?`${h} (${Fe.perkPoints})`:h,d=this._button(u,"tab-"+l,()=>{this.tab=l,this.root.scrollTop=0,this.draw()});d.setAttribute("role","tab"),d.setAttribute("aria-selected",this.tab===l),c.append(d)}let o=Te("div","page");if(o.setAttribute("role","tabpanel"),n.append(i,c),Fe.file.blocked){let l=Te("div","box warn");l.append(Te("p","",wf[Fe.file.blocked])),n.append(l)}if(n.append(o),this.root.append(n),this["_"+this.tab](o),this.root.scrollTop=t,e){let l=this.root.querySelector(`[data-k="${e}"]`);l&&l.focus()}}_button(e,t,n,i){let r=Te("button",i,e);return r.type="button",r.dataset.k=t,r.onclick=n,r}_goal(e,t,n){let i=Te("div","goal"+(t.done?" done":""));return i.append(Te("span","",t.done?"\u2713":"\u25CB"),Te("span","",e),Te("small","",t.done?`${ii(n)} paid`:`${ni(t.have)} / ${ni(t.target)} \xB7 ${ii(n)}`)),t.done||i.append(Sh(t.have/t.target)),i}_career(e){let t=Fe.data.career.chapter;t>=va.length&&e.append(Te("p","","You have finished the career. Daily challenges and achievements still pay.")),va.forEach((n,i)=>{let r=Te("div","box"+(i===t?" now":i>t?" shut":"")),a=Te("div","top");if(a.append(Te("h4","",`${i+1}. ${n.name}`),Te("span","fine",i<t?"Complete":i>t?"Opens after the chapter before it":`Finish any ${n.need} of ${n.goals.length} goals for ${ii(n.pay)}`)),r.append(a),i<=t&&r.append(Te("p","",n.story)),i===t)for(let c of n.goals)r.append(this._goal(c.text,Fe.goalState(c),c.pay));e.append(r)})}_daily(e){let t=Fe.streakDays,n=Te("div","box now");n.append(Te("h4","","Today"));for(let i of Fe.today())n.append(this._goal(i.text,i,i.pay));n.append(Te("p","",`Finish all three for a bonus of ${ii(xh)} times the days in a row, up to ${_h} days.`),Te("p","fine",t?`${t} ${t===1?"day":"days"} in a row so far. New challenges at midnight.`:"New challenges at midnight.")),e.append(n)}_perks(e){let t=Fe.perkPoints,n=Object.keys(Fe.data.perks).length>0;e.append(Te("p","",`You get a perk point every ${_r} levels. ${t?`You have ${t} to spend.`:`The next one comes at level ${(Math.floor(Fe.level/_r)+1)*_r}.`}`));let i=Te("div","grid");for(let r of _a){let a=Fe.perk(r.id),c=Te("div","box"+(a?" got":""));c.append(Te("b","",r.name),Te("span","",r.text(r.per*Math.max(1,a))),Te("span","fine",`Rank ${a} of ${vr}`));let o=this._button(a>=vr?"Complete":a?`Raise to ${r.per*(a+1)}%`:"Learn","perk-"+r.id,()=>{Fe.buyPerk(r.id),this.draw()});o.disabled=t<1||a>=vr,c.append(o),i.append(c)}if(e.append(i),n){let r=Te("div","btns");r.append(this._button("Take back all points","perk-reset",()=>{Fe.resetPerks(),this.draw()}),Te("span","fine","Free, as often as you like")),e.append(r)}}_achievements(e){let t=Fe.data.achievements,n=Te("div","grid");e.append(Te("p","",`${Object.keys(t).length} of ${ya.length} earned`));for(let i of[...ya].sort((r,a)=>!!t[a.id]-!!t[r.id])){let r=Te("div","box"+(t[i.id]?" got":"")),a=Fe.stat(i.stat);r.append(Te("b","",i.name),Te("span","",i.text)),t[i.id]?r.append(Te("span","fine",`Earned ${new Date(t[i.id]).toLocaleDateString()}`)):r.append(Sh(a/i.target),Te("span","fine",`${ni(Math.min(a,i.target))} / ${ni(i.target)} \xB7 ${ii(i.pay)}`)),n.append(r)}e.append(n)}_stats(e){let t=Fe.data.stats,n=Te("div","grid"),i=(r,a)=>{let c=Te("div","box"),o=Te("dl");for(let[l,h]of a)o.append(Te("dt","",l),Te("dd","",h));c.append(Te("b","",r),o),n.append(c)};i("Riding",[["Time on the road",pS(t.playTime)],["Distance",ni(t.km)+" km"],["Ridden yourself",ni(t.manualKm)+" km"],["At night",ni(t.nightKm)+" km"],["In rain or snowfall",ni(t.wetKm)+" km"],["Boosting",ni(t.boostKm)+" km"],["Towns visited",dn(Fe.stat("towns"))]]),i("Records",[["Top speed",dn(t.topSpeed)+" km/h"],["Longest ride without a crash",ni(t.bestClean)+" km"],["Longest time in the air",ni(t.bestAir)+" s"],["Most days of challenges in a row",dn(t.bestStreak)]]),i("Skill",[["Near misses",dn(t.nearMisses)],["Time in the air",ni(t.airTime)+" s"],["Time drifting",ni(t.driftTime)+" s"],["Crashes",dn(t.crashes)]]),i("Events and police",[["Events won",`${dn(t.eventsWon)} of ${dn(t.eventsPlayed)}`],["Gold medals",dn(t.golds)],["Silver medals",dn(t.silvers)],["Bronze medals",dn(t.bronzes)],["Escapes",dn(t.escapes)],["Patrols wrecked",dn(t.takedowns)],["Caught",dn(t.busted)]]),i("Money",[["Earned",ii(t.earned)],["Spent",ii(t.spent)],["Fines",ii(t.fines)],["Speeders bought",dn(t.shipsBought)],["Upgrades fitted",dn(t.partsBought)]]),e.append(n)}_saves(e){e.append(Te("p","","Your career saves by itself in this browser. Clearing the browser\u2019s site data deletes it, so download a copy if you want to keep it or move it to another computer."));let t=Fe.file,n=Te("div","grid");for(let h of _f){let u=h===t.slot,d=u?null:t.peek(h),f=Te("div","box"+(u?" got":""));f.append(Te("b","",`Save ${h}${u?" (playing)":""}`)),u?f.append(Te("span","",`${Fe.rank} \xB7 ${ii(Fe.credits)}`)):d&&d.newer?f.append(Te("span","","From a newer version of the game")):d?f.append(Te("span","",`${ii(Number(d.data.credits)||0)}`),Te("span","fine",`Last played ${new Date(d.at).toLocaleDateString()}`)):f.append(Te("span","","Empty")),u||f.append(this._button(d?"Play this save":"Start a new career","slot-"+h,()=>{Fe.useSlot(h),location.reload()})),n.append(f)}e.append(n);let i=Te("div","btns"),r=Te("p");r.setAttribute("role","status");let a=Te("input");a.type="file",a.accept=".json,application/json",a.hidden=!0;let c=null,o=this._button("Load a copy","import",()=>{if(!c){a.click();return}try{Fe.importText(c),location.reload()}catch(h){r.textContent=h.message,c=null,o.textContent="Load a copy"}});a.onchange=async()=>{a.files[0]&&(c=await a.files[0].text(),a.value="",o.textContent=`Replace save ${t.slot}`,r.textContent=`This replaces everything in save ${t.slot} with the copy.`)};let l=this._button(`Delete save ${t.slot}`,"erase",()=>{if(l.dataset.sure){Fe.eraseSlot(),location.reload();return}l.dataset.sure=1,l.textContent=`Yes, delete save ${t.slot}`,r.textContent="This deletes the money, levels, speeders and medals in this save. It can\u2019t be undone."});i.append(this._button("Download a copy","export",()=>this._download(),"main"),o,l,a),e.append(i,r)}_download(){let e=Te("a"),t=URL.createObjectURL(new Blob([Fe.exportText()],{type:"application/json"}));e.href=t,e.download=`speeder-roads-save-${Fe.file.slot}.json`,e.click(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}};var Q0={low:{rain:2400,pr:1,view:950,lod0:190,lod1:430,lod2:760,props:420,detail:140,density:.6,segs:[64,32,16,8],post:!1,shadows:!1,weather:900,life:.4,grass:0,shadowMap:0,shadowSize:0,budget:4,cars:5,ships:2},medium:{rain:5500,pr:1.25,view:1350,lod0:240,lod1:600,lod2:1050,props:580,detail:220,density:1.2,segs:[96,48,24,12],post:!0,shadows:!0,weather:1800,life:.75,grass:14e3,grassR:50,shadowMap:2048,shadowSize:100,budget:5,cars:9,ships:4},high:{rain:8500,pr:2,view:1900,lod0:300,lod1:760,lod2:1400,props:820,detail:300,density:1.7,segs:[128,64,32,16],post:!0,shadows:!0,weather:3e3,life:1,grass:38e3,grassR:74,shadowMap:3072,shadowSize:165,budget:6,cars:14,ships:6},ultra:{rain:11e3,pr:2,view:2600,lod0:430,lod1:1e3,lod2:1900,props:1150,detail:400,density:2.5,segs:[128,64,32,16],post:!0,shadows:!0,weather:4e3,life:1.25,grass:8e4,grassR:100,shadowMap:4096,shadowSize:230,budget:7,cars:16,ships:8}},eg={straight:.25,flowing:.6,twisty:1},ze=s=>document.getElementById(s),Dn={load(){try{return JSON.parse(localStorage.getItem("speederroads3")||"{}")}catch{return{}}},save(s){try{localStorage.setItem("speederroads3",JSON.stringify(s))}catch{}}},gS=(navigator.deviceMemory||8)<=4&&(navigator.hardwareConcurrency||8)<=4,se=Object.assign({planet:"tashari",vehicle:"ship_executioner",paint:"ember",curve:"flowing",quality:"auto",seed:String(Math.floor(Math.random()*99999)),sky:"day",cycle:!0,weather:.25,cruise:.6,traffic:1,tour:!1,station:"lofi",noiseType:"brown",gaps:!0,rain:"auto",plan:"25/5",studySpeed:.25,studyCam:4,calm:matchMedia("(prefers-reduced-motion: reduce)").matches,dim:0,saver:!1},Dn.load());se.mix=Object.assign({},uf,se.mix);Ls[se.station]||(se.station="lofi");delete se._autoQ;se._autoQ=gS?"low":"medium";br[se.vehicle]||(se.vehicle="ship_executioner");for(let s of location.hash.slice(1).split("&")){let[e,t]=s.split("=");e==="planet"&&t&&(se.planet=t),e==="seed"&&t&&(se.seed=decodeURIComponent(t)),e==="lane"&&eg[t]&&(se.curve=t)}se.planet!=="tour"&&!Ln.find(s=>s.id===se.planet)&&(se.planet="tashari");_i.includes(se.sky)||(se.sky="day");var Sr=()=>Q0[se.quality==="auto"?se._autoQ:se.quality],yr=ze("c"),Xn=new Ll({canvas:yr,antialias:Sr()!==Q0.low,powerPreference:"high-performance",stencil:!1});Xn.toneMapping=co;Xn.outputColorSpace=Lt;Xn.shadowMap.enabled=!0;Xn.shadowMap.type=sr;vt.renderer=Xn;var hi=new Ys,yn=new en(62,innerWidth/innerHeight,.3,3e3);hi.add(yn);var hs=1,ui=null,K0=()=>ui?ui.innerWidth:innerWidth,j0=()=>ui?ui.innerHeight:innerHeight;function Mr(){Xn.setPixelRatio(Math.min(devicePixelRatio||1,Sr().pr)*hs),Xn.setSize(K0(),j0(),!1),yn.aspect=K0()/Math.max(1,j0()),yn.updateProjectionMatrix()}addEventListener("resize",Mr);Mr();var Xt=new Kl(hi,Xn),Ch=new hh(Xn);Xn.info.autoReset=!1;function tg(){Xn.info.reset(),Xn.render(hi,yn),Ch.on&&Sr().post&&Ch.render(yn,Xt.skyMat.uniforms.uSun.value,pt.uHazeSun.value,Xt.day,Xt.weather,Xt.rain,zt.cabin&&!wa()?qn:0,Ns)}var Rt=new ch(yr),Zt=new rh(se.mix);Zt.station=se.station;Zt.gaps=se.gaps;Zt.noiseType=se.noiseType;var zt=new Zl(yn),Nt=new $l,bS=new th(yn),Le=new Jl(hi),Uo=performance.now(),If,Fo,us,Th,ng,St,No,$t,ds,Ff,yi,Io,je="loading",Mi=null,ig=0,ko=!1,Ns=0,Ph=0,xS=()=>$m(String(se.seed))%1e6,Bt=!1,qn=0,ks=0,Ah=1/15,Lo=150,Do=0,wa=()=>!!Mi&&Mi.weather==="snow";function an(s,e=2400){if(Bt)return;let t=ze("toast");t.innerHTML=s,t.classList.add("show"),clearTimeout(an._t),an._t=setTimeout(()=>t.classList.remove("show"),e)}function Ih(s){ze("msg").textContent=s}function Y0(s){ze("bar").style.width=(5+95*s).toFixed(0)+"%"}async function Lh(s,e,t){let n=Sr();Ih(`Loading ${s.name}\u2026`);let i={g1:s.tex.g1,g2:s.tex.g2,rock:s.tex.rock,road:s.tex.road};s.tex.lava&&(i.lava=s.tex.lava);let r={...ng};await Promise.all(Object.entries(i).map(async([o,l])=>{r[o]=await fa(l)})),Io=await d0(_0(s),s.palette,o=>Y0(o*.5)),Fo&&Fo.dispose(),us&&us.dispose(),us=null,St&&St.dispose(),yi&&yi.dispose(),Mi=s,pt.uDetail.value=n.detail+60,pt.lite=!n.post,yn.far=n.view*1.15+300,yn.updateProjectionMatrix(),await Xt.setPlanet(s,se.sky),Le.mapShadow=n.shadows,Xt.setShadows(n.shadows,n.shadowSize,n.shadowMap),St=new Xl(hi,r,Io,s,xS()+Ln.indexOf(s)*7,{view:n.view,lod0:n.lod0,lod1:n.lod1,lod2:n.lod2,props:n.props,detail:n.detail,density:n.density,segs:n.segs,shadows:n.shadows,curviness:eg[se.curve]}),St.onTown=(o,l)=>{je==="ride"&&(an(`Entering <b>${o}</b>${l?" \xB7 spaceport":""}`,3e3),!Bt&&!Nt.on&&Fe.event("town",{name:o,planet:s.id}))},yi=new ih(hi,Io,St.bank,s,Th.spark1,{density:n.cars*se.traffic,ships:Math.round(n.ships*Math.max(.4,se.traffic))}),yi.onFlyby=o=>Zt.flyby(o),Fo=new fh(hi,St,s,n,r),n.grass&&Io[s.grass.key]&&(us=new ph(hi,St,s,Math.round(n.grass*s.grass.n),n.grassR,Io[s.grass.key],256/n.segs[0]));let a=e||500;St.ensureRoad(a),Le.place(St.road,a),t&&(Le.vel.set(Math.sin(Le.yaw)*t,0,-Math.cos(Le.yaw)*t),Le.speed=t),No&&No.dispose(),No=new nh(hi,n.rain),ds.count=n.weather*(s.weather==="snow"?1.6:1),ds.setPlanet(s),ds.intensity=se.weather,Zt.scene.planet=s.id,Ff.setColor(s.kick),zt.first=!0,Ih(`Generating ${s.name}\u2026`);let c=0;for(let o=0;o<600;o++){St.update(Le.pos.x,Le.pos.z,Le.roadIdx,45,Le.pos.x,Le.pos.z);let l=[...St.chunks.values()].filter(h=>h.d<n.props&&St._needs(h)).length;if(c=Math.max(c,l),Y0(.5+.5*(1-l/Math.max(1,c))),l===0&&o>2&&[...St.towns.values()].every(h=>h.ready))break;await new Promise(h=>{let u=ui||window,d=setTimeout(h,120);u.requestAnimationFrame(()=>{clearTimeout(d),h()})})}St.townBudget=3,us&&us.update({position:Le.pos},400),ig=Le.odometer,ze("planetName").textContent=s.name.toUpperCase(),sg()}function sg(){try{history.replaceState(null,"",`#planet=${se.planet}&seed=${encodeURIComponent(se.seed)}&lane=${se.curve}`)}catch{}}async function Fh(s){if(je==="jump"||je==="loading")return;let e=je;if(Bt){ze("fade").classList.add("on"),await new Promise(i=>setTimeout(i,2700)),je="jump";let n=Le.speed;await Lh(s,0,n),je=e,$t&&$t.buildAll(),setTimeout(()=>ze("fade").classList.remove("on"),400);return}je="jump",Zt.whoosh();let t=Math.min(Le.speed,Le.spec.vmax);await L0(ze("hyper"),async()=>{await Lh(s,0,e==="ride"?Math.max(t,25):0)}),je=e==="jump"?"ride":e,$t&&$t.buildAll(),an(`<b>${s.name}</b> \u2014 ${s.kind}`,3500)}function Oo(){let s=ze("planets");s.innerHTML="";let e=[...Ln,{id:"tour",name:"Galaxy Tour",kind:"All planets",blurb:"Hyperspace to a new planet every 15 km."}];for(let n of e){let i=document.createElement("button");i.className="card"+(se.planet===n.id?" on":"");let r=`<i style="background-image:url(${Ui("thumbs/"+n.id+".webp")})"></i>`;i.innerHTML=`<div class="thumb">${r}</div><b>${n.name}</b><small>${n.kind}</small><em>${n.blurb}</em>`,i.onclick=()=>{se.planet=n.id,se.tour=n.id==="tour",Dn.save(se),Oo();let a=n.id==="tour"?Ln[0]:n;a!==Mi&&Fh(a)},s.appendChild(i)}Rh("vehicles",Object.keys(br).map(n=>[n,br[n].name]),se.vehicle,n=>{se.vehicle=n,Le.setType(n,se.paint)});let t=ze("paints");t.innerHTML="";for(let n of jl){let i=document.createElement("button");i.className="sw"+(se.paint===n.id?" on":""),i.title=n.name,i.style.background=`linear-gradient(135deg, ${n.hull} 50%, ${n.trim} 50%)`,i.onclick=()=>{se.paint=n.id,Dn.save(se),Le.setType(se.vehicle,n.id),Oo()},t.appendChild(i)}Rh("curves",[["straight","Straight"],["flowing","Flowing"],["twisty","Twisty"]],se.curve,n=>{se.curve=n,Bo()}),Rh("quality",[["auto","Auto"],["low","Low"],["medium","Med"],["high","High"],["ultra","Ultra"]],se.quality,n=>{se.quality=n,Mr(),Bo(!0)}),ze("seed").value=se.seed}function Rh(s,e,t,n){let i=ze(s);i.innerHTML="";for(let[r,a]of e){let c=document.createElement("button");c.textContent=a,c.className=r===t?"on":"",c.onclick=()=>{n(r),Dn.save(se),Oo(),Nh()},i.appendChild(c)}}async function Bo(s){if(je==="loading"||je==="jump")return;let e=je;je="jump",ze("loading").classList.remove("hidden"),await Lh(Mi,s?Le.roadIdx:0),ze("loading").classList.add("hidden"),je=e}ze("seed").addEventListener("change",()=>{se.seed=ze("seed").value.trim()||"1",Dn.save(se),Bo()});ze("dice").onclick=()=>{se.seed=String(Math.floor(Math.random()*99999)),ze("seed").value=se.seed,Dn.save(se),Bo()};ze("go").onclick=()=>Ea();ze("goStudy").onclick=()=>{Ea(),Bt||zo()};function Ea(){Zt.start(),document.body.classList.remove("menuing"),ze("menu").classList.add("hidden"),ze("pause").classList.add("hidden"),ze("hud").classList.toggle("hidden",ko),je==="menu"&&(zt.mode=Bt?se.studyCam:0,zt.first=!0,Nt.on=Bt),je="ride",Nf(),Bt||ze("hint").classList.add("show"),setTimeout(()=>ze("hint").classList.remove("show"),9e3)}Zt.onTrack=s=>{je==="ride"&&Zt.mix.music>0&&an(`\u266A ${s.title} \u2014 ${s.by}`,3500),$t&&$t._now()};Zt.onFlash=()=>{Xt.flash=1};function Nf(){let s=Bt||se.calm;zt.calm=s,Le.calm=s,Zt.scene.calm=s}function zo(){je==="pause"&&Ea(),je==="ride"&&(Bt=!Bt,document.body.classList.toggle("study",Bt),ze("dStudy").textContent=Bt?"Leave study mode":"Study mode",ze("toast").classList.remove("show"),ze("hint").classList.remove("show"),zt.mode=Bt?se.studyCam:0,zt.first=!0,Nt.on=Bt,Nf(),rg(),$t.open(null),$t._scene())}var Fs=null;async function rg(){try{Bt&&!document.hidden&&!Fs&&navigator.wakeLock?(Fs=await navigator.wakeLock.request("screen"),Fs.addEventListener("release",()=>{Fs=null}),Bt||Fs.release()):!Bt&&Fs&&await Fs.release()}catch{Fs=null}}var ag={off:0,light:.3,steady:.6,heavy:1};function Lf(s){se.rain=s,Dn.save(se),Ah=1/14,s==="auto"?(ks=Math.max(.45,qn),Lo=240):ks=ag[s]}se.rain!=="auto"&&(ks=ag[se.rain]||0);function og(s){se.rain==="auto"&&(Lo-=s,Lo<=0&&(Ah=1/150,ks>0?(ks=0,Lo=300+Math.random()*360):(ks=.3+Math.random()*.6,Lo=300+Math.random()*300))),qn+=Math.max(-s*Ah,Math.min(s*Ah,ks-qn)),Do+=(Math.min(1,qn*1.7)-Do)*(1-Math.exp(-s/(qn*1.7>Do?14:55)));let e=wa();Xt.rain=Math.min(1,qn*1.25)*(e?.7:1),pt.uWet.value=e?0:Do,ds&&(ds.intensity=e?Math.min(1,se.weather+qn):se.weather*(1-qn))}async function J0(){if(ui){ui.close();return}try{if(window.documentPictureInPicture){let s=await documentPictureInPicture.requestWindow({width:480,height:270});s.document.title="Speeder Roads";let e=s.document.createElement("style");e.textContent="body{margin:0;background:#05070d;overflow:hidden}canvas{width:100vw;height:100vh;display:block}#m{position:fixed;left:12px;bottom:8px;color:#fff;font:300 22px system-ui;text-shadow:0 1px 8px #000;font-variant-numeric:tabular-nums}";let t=s.document.createElement("div");t.id="m",s.document.head.append(e),s.document.body.append(yr,t),$t.mini=t,ui=s,ze("popped").classList.remove("hidden"),s.addEventListener("resize",Mr),s.addEventListener("pagehide",()=>{ui=null,$t.mini=null,document.body.prepend(yr),ze("popped").classList.add("hidden"),Mr(),Df()}),Mr(),Df(),$t.tick()}else if(document.pictureInPictureEnabled&&yr.captureStream){let s=document.createElement("video");s.muted=!0,s.srcObject=yr.captureStream(30),await s.play(),await s.requestPictureInPicture(),Dh=s,s.addEventListener("leavepictureinpicture",()=>{s.srcObject.getTracks().forEach(e=>e.stop()),Dh=null})}else $t.flash("This browser can\u2019t open a floating window")}catch(s){console.warn("Pop-out: "+s.message),$t.flash("The floating window couldn\u2019t open")}}var Dh=null;document.addEventListener("visibilitychange",()=>{Uo=performance.now(),rg()});var Ef=0,Tf=0,$0=performance.now();df(250,()=>{let s=performance.now(),e=Math.min(5,(s-$0)/1e3);if(e<.4||($0=s,!St||!$t))return;let t=document.hidden&&!ui&&!Dh,n=je==="ride";if(t&&n&&og(e),!t){let i=0;if(Mi.terrain.water==="water")for(let a=0;a<12;a++){let c=a*1.05,o=a<6?22:65;St.liquidAt(Le.pos.x+Math.cos(c)*o,Le.pos.z+Math.sin(c)*o)&&(i+=a<6?.13:.05)}Ef+=(Math.min(1,i)-Ef)*.2;let r=St.road.townAt(Le.roadIdx)?1:St.road.townAt(Le.roadIdx+25)?.4:0;Tf+=(r-Tf)*.12}Object.assign(Zt.scene,{day:Xt.day,rain:qn,snow:wa(),water:Ef,town:Tf,cabin:zt.cabin&&n,hidden:t}),Zt.tick(e),$t.tick()});df(33,()=>{if(Dh&&document.hidden){let s=performance.now(),e=Math.min(.1,(s-Uo)/1e3);Uo=s,St&&je!=="loading"&&Uf(e,!0)}});Rt.on("study",()=>zo());Rt.on("rain",()=>{let s=["off","auto","light","steady","heavy"],e=s[(s.indexOf(se.rain)+1)%s.length];Lf(e),$t._scene(),an((wa()?"Snowfall: ":"Rain: ")+(e==="auto"?"comes and goes":e))});function Sa(s,e){se.sky=s,Dn.save(se),Ph=0,Xt.setPreset(s,!1,e?100:6),$t&&$t._scene(),Nh(),an(af[s])}function Nh(){Rh("skyBtns",_i.map(s=>[s,af[s]]),se.sky,s=>Sa(s))}function kf(s,e,t){let n=ze(s);n.value=se[e],n.oninput=()=>{se[e]=parseFloat(n.value),t&&t(se[e]),Dn.save(se)}}kf("wx","weather",s=>{Xt.weather=s*.5,ds&&(ds.intensity=s)});kf("traf","traffic",s=>{if(yi){let e=Sr();yi.density=e.cars*s,yi.shipCount=Math.round(e.ships*Math.max(.4,s))}});kf("cruise","cruise",s=>{Nt.speed=s});ze("resume").onclick=()=>Ea();ze("tomenu").onclick=()=>{Bt&&(je="ride",zo()),je="menu",document.body.classList.add("menuing"),ze("pause").classList.add("hidden"),ze("hud").classList.add("hidden"),ze("menu").classList.remove("hidden"),zt.mode=cf.drift,zt.first=!0,Nt.on=!0,Oo()};ze("copylink").onclick=()=>{sg(),(navigator.clipboard?navigator.clipboard.writeText(location.href):Promise.reject()).then(()=>an("Link copied \u2014 share this exact road"),()=>an("Seed: "+se.seed))};ze("camBtn").onclick=()=>{zt.next(),an(Co[zt.mode]+" camera")};ze("photoBtn").onclick=()=>lg();ze("nextTrack").onclick=()=>Zt.nextTrack();function cg(){je==="ride"?(je="pause",ze("pause").classList.remove("hidden"),Nh()):je==="pause"&&Ea()}function lg(){tg();let s=document.createElement("a");s.download=`speeder-roads-${Mi.id}-${Date.now()}.png`,s.href=yr.toDataURL("image/png"),s.click(),an("Photo saved"),Fe.event("photo")}var hg=s=>Sa(_i[(_i.indexOf(se.sky)+s+_i.length)%_i.length]);Rt.on("pause",cg);Rt.on("camera",()=>{je==="ride"&&(zt.next(),an(Co[zt.mode]+" camera"))});Rt.on("autopilot",()=>{je==="ride"&&(Bt||(Nt.on=!Nt.on,an(Nt.on?"Cruise on \u2014 sit back (steer or brake to take over)":"Cruise off")))});Rt.on("hud",()=>{ko=!ko,ze("hud").classList.toggle("hidden",ko||je!=="ride")});Rt.on("photo",()=>lg());Rt.on("fullscreen",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()});Rt.on("music",()=>Zt.nextTrack());Rt.on("timeBack",()=>hg(-1));Rt.on("timeFwd",()=>hg(1));Rt.on("night",()=>Sa(se.sky==="night"?"day":"night"));Rt.on("respawn",()=>{je==="ride"&&(Le.place(St.road,Le.roadIdx),an("Back on the lane"))});Rt.on("lane",()=>{Nt.lane=-Nt.lane,an(Nt.lane>0?"Cruise: right lane":"Cruise: left lane")});Rt.on("jump",()=>{je==="ride"&&Fh(Ln[(Ln.indexOf(Mi)+1)%Ln.length])});addEventListener("pointerdown",s=>{s.pointerType==="touch"&&je==="ride"&&ze("touch").classList.remove("hidden")});Rt.bindTouch(ze("touch"));ze("tPause").onclick=()=>cg();ze("tCam").onclick=()=>{zt.next(),an(Co[zt.mode]+" camera")};ze("tAuto").onclick=()=>{Nt.on=!Nt.on,an(Nt.on?"Cruise on":"Cruise off")};var Af=0,Rf=0,Cf=0,Eh=0,Z0=0;function Df(){let s=++Z0,e=()=>{s===Z0&&((ui||window).requestAnimationFrame(e),_S(performance.now()))};(ui||window).requestAnimationFrame(e)}function _S(s){let e=(s-Uo)/1e3;if(se.saver&&e<.03)return;let t=Math.min(.1,e);Uo=s,!(!St||je==="loading")&&(e<1&&!se.saver&&vS(e),Uf(t,!0))}var Pf=0;function Uf(s,e){Ns+=s,Rt.poll(),(Rt.dragDX||Rt.dragDY)&&(zt.drag(Rt.dragDX,Rt.dragDY),Rt.dragDX=Rt.dragDY=0);let t=je==="ride"||je==="menu"||je==="jump";if(je==="ride"&&Nt.on&&(Math.abs(Rt.steer)>.3||Rt.brake>0)&&(Nt.on=!1,an("Cruise off")),Bt&&je==="ride"&&(Pf=Rt.anyDrive?0:Pf+s,!Nt.on&&Pf>4&&(Nt.on=!0)),je==="menu"?(Nt.on=!0,Nt.speed=.35):Nt.speed=Bt?se.studySpeed:se.cruise,je!=="pause"&&og(s),t){let r=Math.ceil(s/.011111111111111112),a=s/r,c=je==="ride"?Rt:{throttle:0,brake:0,steer:0,boost:!1,hop:!1};for(let o=0;o<r;o++)Le.update(a,c,St,Nt,yi);Le.hit>.3&&!Le._hitSnd&&(Zt.hit(Le.hit),Le._hitSnd=!0),Le.hit<.1&&(Le._hitSnd=!1),yi.update(s,Le,St.road,Ns)}if(je==="ride"){let r=!Bt&&!Nt.on;Ma.update(s,{vehicle:Le,traffic:yi,planet:Mi,manual:r,night:Xt.day<.35,wet:qn>.15}),If.tick()}se.cycle&&je==="ride"&&(Ph+=s,Ph>720&&Sa(_i[(_i.indexOf(se.sky)+1)%_i.length],!0)),Le.syncVisual(Ns,Xt.day,St,s),zt.update(s,Le,St,Rt,Ns);let n=Sr();St.update(Le.pos.x,Le.pos.z,Le.roadIdx,je==="jump"?12:n.budget,yn.position.x,yn.position.z),t&&(St.animate(s,Ns),Fo.update(s,Le,yn,Xt.day,Xt.horizon)),us&&us.update(yn,2.5),Xt.update(s,yn,Le.pos,n.view,St.liquidMat,Ns);let i=Xn.getPixelRatio();No.update(t?s:0,yn,wa()?0:qn,Xt.horizon,Xt.day),ds.update(s,yn,Ns,Xt.day,i),Ff.update(s,Le,St,Xt.day,i,Mi),bS.update(s,zt.calm?0:Le.speed/Le.spec.vmax,Le.boosting&&!zt.calm),Object.assign(Zt.scene,{speed:Le.speed/Le.spec.vmax,throttle:Le.throttleVis,boost:Le.boosting,active:je==="ride"||je==="jump"}),Zt.engine(),se.tour&&je==="ride"&&Le.odometer-ig>15e3&&Fh(Ln[(Ln.indexOf(Mi)+1)%Ln.length]),je==="ride"&&!ko&&(ze("spd").textContent=Math.round(Le.speed*3.6),ze("dist").textContent=(Le.odometer/1e3).toFixed(1)+" km",ze("status").textContent=(Nt.on?"CRUISE  ":"")+(Le.boosting?"BOOST":""),ze("speedo").style.setProperty("--p",Math.min(1,Le.speed/Le.spec.boost).toFixed(3))),pt.uHeadDir.value.set(Math.sin(Le.yaw),-.1,-Math.cos(Le.yaw)).normalize(),pt.uHeadPos.value.copy(Le.pos).addScaledVector(pt.uHeadDir.value,2),pt.uHeadPos.value.y+=.6,e&&tg()}function vS(s){if(Af+=Math.min(s,.5),Rf++,Cf+=s,Cf>1){let e=Af/Rf;Af=0,Rf=0,Cf=0;let t=hs;e>1/42&&hs<.75&&(Ch.on=!1),e>1/42?hs=Math.max(.5,hs-.08):e<1/57&&(hs=Math.min(1,hs+.04)),t!==hs&&Mr(),se.quality==="auto"&&e>1/30&&hs<=.5?Eh++:Eh=0,Eh>4&&se._autoQ!=="low"&&(se._autoQ="low",Eh=0,an("Switching to Low graphics for smoothness"),Bo(!0)),ze("fps").textContent=Math.round(1/e)+" fps"}}(async function(){try{Ih("Loading assets\u2026"),await h0();let[e,t,n,i,r,a]=await Promise.all([cs("spark1"),cs("circle"),cs("snowflake1"),cs("perlin"),fa("water_normal"),fa("ice")]),[c,o]=await Promise.all([fa("white_plaster_rough_01"),fa("metal_plate_02")]);Th={spark1:e,circle:t,snowflake1:n},i.wrapS=i.wrapT=Yn,pt.lkNoise.value=i;let[l]=await Promise.all([u0(),U0()]);ng={perlin:i,water_normal:r,ice:a,plaster:c,metal:o,spark:e,...l},await Le.init(se.quality==="low"?"low":"med"),await Le.setType(se.vehicle,se.paint),ds=new Ql(hi,Sr().weather,Th),Ff=new eh(hi,Th),Xt.weather=se.weather*.5,Nt.on=!0,zt.mode=cf.drift,document.body.classList.add("menuing"),se.tour=se.planet==="tour",await Lh(se.planet==="tour"?Ln[0]:x0(se.planet)),ze("loading").classList.add("hidden"),$t=new oh({S:se,save:()=>Dn.save(se),sound:Zt,setRain:Lf,setSky:Sa,toggleStudy:zo,pop:J0,snowy:wa,cam:()=>zt.mode,setCam:h=>{zt.mode=h,zt.first=!0,Bt&&(se.studyCam=h,Dn.save(se))},setCalm:h=>{se.calm=h,Dn.save(se),Nf()},setDim:h=>{se.dim=h,Dn.save(se),ze("dimmer").style.opacity=h},setSaver:h=>{se.saver=h,Dn.save(se)},setSpeed:h=>{se.studySpeed=h,Dn.save(se)},setCycle:h=>{se.cycle=h,Ph=0,Dn.save(se)}}),ze("dimmer").style.opacity=se.dim,If=new wh({isQuiet:()=>Bt}),Ma.follow(Le),Oo(),Nh(),ze("menu").classList.remove("hidden"),je="menu",window.__game={progress:Fe,driving:Ma,career:If,step:Uf,world:()=>St,vehicle:()=>Le,traffic:()=>yi,env:Xt,rig:zt,renderer:Xn,life:()=>Fo,grass:()=>us,post:Ch,LOOK:pt,S:se,jumpTo:Fh,PLANETS:Ln,startRide:Ea,autopilot:Nt,camera:yn,scene:hi,setSky:Sa,audio:Zt,ui:$t,toggleStudy:zo,setRain:Lf,popOut:J0,rain:()=>No,get study(){return Bt},get rainNow(){return qn},set rainNow(h){qn=ks=h,Do=Math.min(1,h*1.7)}}}catch(e){console.error(e),Ih("Could not start: "+(e&&e.message?e.message:e))}Df()})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
