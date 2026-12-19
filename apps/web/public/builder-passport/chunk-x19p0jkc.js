import{s,n,a,l,e,t,p,A,w,u,i,I,R}from"./chunk-hc1h9bmc.js";import{c,r,Z,K,J,f,y,b,Q,E,j,ee,T,_,L,m,g,C,te,M}from"./chunk-380qpt3n.js";var Gh="187";var Wh=0,hl=1,Vh=2;var Us=1,Xh=2,pr=3,Ti=0,si=1,Oi=2,Os=0,Wr=1,ul=2,dl=3,fl=4,$h=5;var mr=100,qh=101,Yh=102,Zh=103,Jh=104,Kh=200,Qh=201,jh=202,eu=203,tu=204,nu=205,iu=206,su=207,ru=208,au=209,ou=210,lu=211,cu=212,hu=213,uu=214,du=0,fu=1,pu=2,pl=3,mu=4,gu=5,_u=6,xu=7,vu=0,yu=1,Su=2,Bi=0,ml=1,gl=2,_l=3,Vr=4,xl=5,vl=6,yl=7;var Xr=301,gr=302,za=303,ka=304,Ha=1e3,vs=1001,Mu=1002,ys=1003,bu=1004;var $r=1005;var Yn=1006,Ga=1007;var ui=1008;var wi=1009,Eu=1010,Tu=1011,qr=1012,Sl=1013,Ss=1014,ss=1015,zi=1016,Ml=1017,bl=1018,Bs=1020,wu=35902,Au=35899,Ru=1021,Cu=1022,rs=1023,_r=1026,Ms=1027,Iu=1028,El=1029,zs=1030,Tl=1031;var wl=1033,Wa=33776,Va=33777,Xa=33778,$a=33779,Al=35840,Rl=35841,Cl=35842,Il=35843,Pl=36196,Ll=37492,Dl=37496,Nl=37488,Fl=37489,qa=37490,Ul=37491,Ol=37808,Bl=37809,zl=37810,kl=37811,Hl=37812,Gl=37813,Wl=37814,Vl=37815,Xl=37816,$l=37817,ql=37818,Yl=37819,Zl=37820,Jl=37821,Kl=36492,Ql=36494,jl=36495,ec=36283,tc=36284,Ya=36285,nc=36286;var ic=0,Pu=1,ei="",ki="srgb",sc="srgb-linear",rc="linear",pn="srgb";var Lu=512,Du=513,Nu=514,ac=515,Fu=516,Uu=517,oc=518,lc=519;var cc="300 es",hc=2e3;function af(o){for(let h=o.length-1;h>=0;--h)if(o[h]>=65535)return!0;return!1}function of(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function zr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Ou(){let o=zr("canvas");return o.style.display="block",o}var uh={},dr=null;function uc(...o){let h="THREE."+o.shift();if(dr)dr("log",h,...o);else console.log(h,...o)}function Bu(o){let h=o[0];if(typeof h==="string"&&h.startsWith("TSL:")){let d=o[1];if(d&&d.isStackTrace)o[0]+=" "+d.getLocation();else o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function Ft(...o){o=Bu(o);let h="THREE."+o.shift();if(dr)dr("warn",h,...o);else{let d=o[0];if(d&&d.isStackTrace)console.warn(d.getError(h));else console.warn(h,...o)}}function Ut(...o){o=Bu(o);let h="THREE."+o.shift();if(dr)dr("error",h,...o);else{let d=o[0];if(d&&d.isStackTrace)console.error(d.getError(h));else console.error(h,...o)}}function Ur(...o){let h=o.join(" ");if(h in uh)return;uh[h]=!0,Ft(...o)}function zu(o,h,d){return new Promise(function(x,v){function S(){switch(o.clientWaitSync(h,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:v();break;case o.TIMEOUT_EXPIRED:setTimeout(S,d);break;default:x()}}setTimeout(S,d)})}var ku={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class as{addEventListener(o,h){if(this._listeners===void 0)this._listeners={};let d=this._listeners;if(d[o]===void 0)d[o]=[];if(d[o].indexOf(h)===-1)d[o].push(h)}hasEventListener(o,h){let d=this._listeners;if(d===void 0)return!1;return d[o]!==void 0&&d[o].indexOf(h)!==-1}removeEventListener(o,h){let d=this._listeners;if(d===void 0)return;let x=d[o];if(x!==void 0){let v=x.indexOf(h);if(v!==-1)x.splice(v,1)}}dispatchEvent(o){let h=this._listeners;if(h===void 0)return;let d=h[o.type];if(d!==void 0){o.target=this;let x=d.slice(0);for(let v=0,S=x.length;v<S;v++)x[v].call(this,o);o.target=null}}}var $n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fo=Math.PI/180,Oa=180/Math.PI;function xr(){let o=Math.random()*4294967295|0,h=Math.random()*4294967295|0,d=Math.random()*4294967295|0,x=Math.random()*4294967295|0;return($n[o&255]+$n[o>>8&255]+$n[o>>16&255]+$n[o>>24&255]+"-"+$n[h&255]+$n[h>>8&255]+"-"+$n[h>>16&15|64]+$n[h>>24&255]+"-"+$n[d&63|128]+$n[d>>8&255]+"-"+$n[d>>16&255]+$n[d>>24&255]+$n[x&255]+$n[x>>8&255]+$n[x>>16&255]+$n[x>>24&255]).toLowerCase()}function Qt(o,h,d){return Math.max(h,Math.min(d,o))}function lf(o,h){return(o%h+h)%h}function Uo(o,h,d){return(1-d)*o+d*h}function Hu(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function dc(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cf(o,h){if(h.constructor===Float32Array)return o;let d=dc(h);if(d===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(o/d,-1)}function hf(o,h){if(h.constructor===Float32Array)return o;let d=dc(h);if(d===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(o*d)}class st{static{this.prototype.isVector2=!0}constructor(o=0,h=0){this.x=o,this.y=h}get width(){return this.x}set width(o){this.x=o}get height(){return this.y}set height(o){this.y=o}set(o,h){return this.x=o,this.y=h,this}setScalar(o){return this.x=o,this.y=o,this}setX(o){return this.x=o,this}setY(o){return this.y=o,this}setComponent(o,h){switch(o){case 0:this.x=h;break;case 1:this.y=h;break;default:throw Error("THREE.Vector2: index is out of range: "+o)}return this}getComponent(o){switch(o){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+o)}}clone(){return new this.constructor(this.x,this.y)}copy(o){return this.x=o.x,this.y=o.y,this}add(o){return this.x+=o.x,this.y+=o.y,this}addScalar(o){return this.x+=o,this.y+=o,this}addVectors(o,h){return this.x=o.x+h.x,this.y=o.y+h.y,this}addScaledVector(o,h){return this.x+=o.x*h,this.y+=o.y*h,this}sub(o){return this.x-=o.x,this.y-=o.y,this}subScalar(o){return this.x-=o,this.y-=o,this}subVectors(o,h){return this.x=o.x-h.x,this.y=o.y-h.y,this}multiply(o){return this.x*=o.x,this.y*=o.y,this}multiplyScalar(o){return this.x*=o,this.y*=o,this}divide(o){return this.x/=o.x,this.y/=o.y,this}divideScalar(o){return this.multiplyScalar(1/o)}applyMatrix3(o){let h=this.x,d=this.y,x=o.elements;return this.x=x[0]*h+x[3]*d+x[6],this.y=x[1]*h+x[4]*d+x[7],this}min(o){return this.x=Math.min(this.x,o.x),this.y=Math.min(this.y,o.y),this}max(o){return this.x=Math.max(this.x,o.x),this.y=Math.max(this.y,o.y),this}clamp(o,h){return this.x=Qt(this.x,o.x,h.x),this.y=Qt(this.y,o.y,h.y),this}clampScalar(o,h){return this.x=Qt(this.x,o,h),this.y=Qt(this.y,o,h),this}clampLength(o,h){let d=this.length();return this.divideScalar(d||1).multiplyScalar(Qt(d,o,h))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(o){return this.x*o.x+this.y*o.y}cross(o){return this.x*o.y-this.y*o.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(o){let h=Math.sqrt(this.lengthSq()*o.lengthSq());if(h===0)return Math.PI/2;let d=this.dot(o)/h;return Math.acos(Qt(d,-1,1))}distanceTo(o){return Math.sqrt(this.distanceToSquared(o))}distanceToSquared(o){let h=this.x-o.x,d=this.y-o.y;return h*h+d*d}manhattanDistanceTo(o){return Math.abs(this.x-o.x)+Math.abs(this.y-o.y)}setLength(o){return this.normalize().multiplyScalar(o)}lerp(o,h){return this.x+=(o.x-this.x)*h,this.y+=(o.y-this.y)*h,this}lerpVectors(o,h,d){return this.x=o.x+(h.x-o.x)*d,this.y=o.y+(h.y-o.y)*d,this}equals(o){return o.x===this.x&&o.y===this.y}fromArray(o,h=0){return this.x=o[h],this.y=o[h+1],this}toArray(o=[],h=0){return o[h]=this.x,o[h+1]=this.y,o}fromBufferAttribute(o,h){return this.x=o.getX(h),this.y=o.getY(h),this}rotateAround(o,h){let d=Math.cos(h),x=Math.sin(h),v=this.x-o.x,S=this.y-o.y;return this.x=v*d-S*x+o.x,this.y=v*x+S*d+o.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class os{constructor(o=0,h=0,d=0,x=1){this.isQuaternion=!0,this._x=o,this._y=h,this._z=d,this._w=x}static slerpFlat(o,h,d,x,v,S,P){let D=d[x+0],N=d[x+1],F=d[x+2],U=d[x+3],O=v[S+0],B=v[S+1],z=v[S+2],W=v[S+3];if(U!==W||D!==O||N!==B||F!==z){let X=D*O+N*B+F*z+U*W;if(X<0)O=-O,B=-B,z=-z,W=-W,X=-X;let k=1-P;if(X<.9995){let H=Math.acos(X),Y=Math.sin(H);k=Math.sin(k*H)/Y,P=Math.sin(P*H)/Y,D=D*k+O*P,N=N*k+B*P,F=F*k+z*P,U=U*k+W*P}else{D=D*k+O*P,N=N*k+B*P,F=F*k+z*P,U=U*k+W*P;let H=1/Math.sqrt(D*D+N*N+F*F+U*U);D*=H,N*=H,F*=H,U*=H}}o[h]=D,o[h+1]=N,o[h+2]=F,o[h+3]=U}static multiplyQuaternionsFlat(o,h,d,x,v,S){let P=d[x],D=d[x+1],N=d[x+2],F=d[x+3],U=v[S],O=v[S+1],B=v[S+2],z=v[S+3];return o[h]=P*z+F*U+D*B-N*O,o[h+1]=D*z+F*O+N*U-P*B,o[h+2]=N*z+F*B+P*O-D*U,o[h+3]=F*z-P*U-D*O-N*B,o}get x(){return this._x}set x(o){this._x=o,this._onChangeCallback()}get y(){return this._y}set y(o){this._y=o,this._onChangeCallback()}get z(){return this._z}set z(o){this._z=o,this._onChangeCallback()}get w(){return this._w}set w(o){this._w=o,this._onChangeCallback()}set(o,h,d,x){return this._x=o,this._y=h,this._z=d,this._w=x,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(o){return this._x=o.x,this._y=o.y,this._z=o.z,this._w=o.w,this._onChangeCallback(),this}setFromEuler(o,h=!0){let{_x:d,_y:x,_z:v,_order:S}=o,{cos:P,sin:D}=Math,N=P(d/2),F=P(x/2),U=P(v/2),O=D(d/2),B=D(x/2),z=D(v/2);switch(S){case"XYZ":this._x=O*F*U+N*B*z,this._y=N*B*U-O*F*z,this._z=N*F*z+O*B*U,this._w=N*F*U-O*B*z;break;case"YXZ":this._x=O*F*U+N*B*z,this._y=N*B*U-O*F*z,this._z=N*F*z-O*B*U,this._w=N*F*U+O*B*z;break;case"ZXY":this._x=O*F*U-N*B*z,this._y=N*B*U+O*F*z,this._z=N*F*z+O*B*U,this._w=N*F*U-O*B*z;break;case"ZYX":this._x=O*F*U-N*B*z,this._y=N*B*U+O*F*z,this._z=N*F*z-O*B*U,this._w=N*F*U+O*B*z;break;case"YZX":this._x=O*F*U+N*B*z,this._y=N*B*U+O*F*z,this._z=N*F*z-O*B*U,this._w=N*F*U-O*B*z;break;case"XZY":this._x=O*F*U-N*B*z,this._y=N*B*U-O*F*z,this._z=N*F*z+O*B*U,this._w=N*F*U+O*B*z;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+S)}if(h===!0)this._onChangeCallback();return this}setFromAxisAngle(o,h){let d=h/2,x=Math.sin(d);return this._x=o.x*x,this._y=o.y*x,this._z=o.z*x,this._w=Math.cos(d),this._onChangeCallback(),this}setFromRotationMatrix(o){let h=o.elements,d=h[0],x=h[4],v=h[8],S=h[1],P=h[5],D=h[9],N=h[2],F=h[6],U=h[10],O=d+P+U;if(O>0){let B=.5/Math.sqrt(O+1);this._w=.25/B,this._x=(F-D)*B,this._y=(v-N)*B,this._z=(S-x)*B}else if(d>P&&d>U){let B=2*Math.sqrt(1+d-P-U);this._w=(F-D)/B,this._x=.25*B,this._y=(x+S)/B,this._z=(v+N)/B}else if(P>U){let B=2*Math.sqrt(1+P-d-U);this._w=(v-N)/B,this._x=(x+S)/B,this._y=.25*B,this._z=(D+F)/B}else{let B=2*Math.sqrt(1+U-d-P);this._w=(S-x)/B,this._x=(v+N)/B,this._y=(D+F)/B,this._z=.25*B}return this._onChangeCallback(),this}setFromUnitVectors(o,h){let d=o.dot(h)+1;if(d<1e-8)if(d=0,Math.abs(o.x)>Math.abs(o.z))this._x=-o.y,this._y=o.x,this._z=0,this._w=d;else this._x=0,this._y=-o.z,this._z=o.y,this._w=d;else this._x=o.y*h.z-o.z*h.y,this._y=o.z*h.x-o.x*h.z,this._z=o.x*h.y-o.y*h.x,this._w=d;return this.normalize()}angleTo(o){return 2*Math.acos(Math.abs(Qt(this.dot(o),-1,1)))}rotateTowards(o,h){let d=this.angleTo(o);if(d===0)return this;let x=Math.min(1,h/d);return this.slerp(o,x),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(o){return this._x*o._x+this._y*o._y+this._z*o._z+this._w*o._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let o=this.length();if(o===0)this._x=0,this._y=0,this._z=0,this._w=1;else o=1/o,this._x=this._x*o,this._y=this._y*o,this._z=this._z*o,this._w=this._w*o;return this._onChangeCallback(),this}multiply(o){return this.multiplyQuaternions(this,o)}premultiply(o){return this.multiplyQuaternions(o,this)}multiplyQuaternions(o,h){let{_x:d,_y:x,_z:v,_w:S}=o,{_x:P,_y:D,_z:N,_w:F}=h;return this._x=d*F+S*P+x*N-v*D,this._y=x*F+S*D+v*P-d*N,this._z=v*F+S*N+d*D-x*P,this._w=S*F-d*P-x*D-v*N,this._onChangeCallback(),this}slerp(o,h){let{_x:d,_y:x,_z:v,_w:S}=o,P=this.dot(o);if(P<0)d=-d,x=-x,v=-v,S=-S,P=-P;let D=1-h;if(P<.9995){let N=Math.acos(P),F=Math.sin(N);D=Math.sin(D*N)/F,h=Math.sin(h*N)/F,this._x=this._x*D+d*h,this._y=this._y*D+x*h,this._z=this._z*D+v*h,this._w=this._w*D+S*h,this._onChangeCallback()}else this._x=this._x*D+d*h,this._y=this._y*D+x*h,this._z=this._z*D+v*h,this._w=this._w*D+S*h,this.normalize();return this}slerpQuaternions(o,h,d){return this.copy(o).slerp(h,d)}random(){let o=2*Math.PI*Math.random(),h=2*Math.PI*Math.random(),d=Math.random(),x=Math.sqrt(1-d),v=Math.sqrt(d);return this.set(x*Math.sin(o),x*Math.cos(o),v*Math.sin(h),v*Math.cos(h))}equals(o){return o._x===this._x&&o._y===this._y&&o._z===this._z&&o._w===this._w}fromArray(o,h=0){return this._x=o[h],this._y=o[h+1],this._z=o[h+2],this._w=o[h+3],this._onChangeCallback(),this}toArray(o=[],h=0){return o[h]=this._x,o[h+1]=this._y,o[h+2]=this._z,o[h+3]=this._w,o}fromBufferAttribute(o,h){return this._x=o.getX(h),this._y=o.getY(h),this._z=o.getZ(h),this._w=o.getW(h),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(o){return this._onChangeCallback=o,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ye{static{this.prototype.isVector3=!0}constructor(o=0,h=0,d=0){this.x=o,this.y=h,this.z=d}set(o,h,d){if(d===void 0)d=this.z;return this.x=o,this.y=h,this.z=d,this}setScalar(o){return this.x=o,this.y=o,this.z=o,this}setX(o){return this.x=o,this}setY(o){return this.y=o,this}setZ(o){return this.z=o,this}setComponent(o,h){switch(o){case 0:this.x=h;break;case 1:this.y=h;break;case 2:this.z=h;break;default:throw Error("THREE.Vector3: index is out of range: "+o)}return this}getComponent(o){switch(o){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+o)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(o){return this.x=o.x,this.y=o.y,this.z=o.z,this}add(o){return this.x+=o.x,this.y+=o.y,this.z+=o.z,this}addScalar(o){return this.x+=o,this.y+=o,this.z+=o,this}addVectors(o,h){return this.x=o.x+h.x,this.y=o.y+h.y,this.z=o.z+h.z,this}addScaledVector(o,h){return this.x+=o.x*h,this.y+=o.y*h,this.z+=o.z*h,this}sub(o){return this.x-=o.x,this.y-=o.y,this.z-=o.z,this}subScalar(o){return this.x-=o,this.y-=o,this.z-=o,this}subVectors(o,h){return this.x=o.x-h.x,this.y=o.y-h.y,this.z=o.z-h.z,this}multiply(o){return this.x*=o.x,this.y*=o.y,this.z*=o.z,this}multiplyScalar(o){return this.x*=o,this.y*=o,this.z*=o,this}multiplyVectors(o,h){return this.x=o.x*h.x,this.y=o.y*h.y,this.z=o.z*h.z,this}applyEuler(o){return this.applyQuaternion(dh.setFromEuler(o))}applyAxisAngle(o,h){return this.applyQuaternion(dh.setFromAxisAngle(o,h))}applyMatrix3(o){let h=this.x,d=this.y,x=this.z,v=o.elements;return this.x=v[0]*h+v[3]*d+v[6]*x,this.y=v[1]*h+v[4]*d+v[7]*x,this.z=v[2]*h+v[5]*d+v[8]*x,this}applyNormalMatrix(o){return this.applyMatrix3(o).normalize()}applyMatrix4(o){let h=this.x,d=this.y,x=this.z,v=o.elements,S=1/(v[3]*h+v[7]*d+v[11]*x+v[15]);return this.x=(v[0]*h+v[4]*d+v[8]*x+v[12])*S,this.y=(v[1]*h+v[5]*d+v[9]*x+v[13])*S,this.z=(v[2]*h+v[6]*d+v[10]*x+v[14])*S,this}applyQuaternion(o){let h=this.x,d=this.y,x=this.z,{x:v,y:S,z:P,w:D}=o,N=2*(S*x-P*d),F=2*(P*h-v*x),U=2*(v*d-S*h);return this.x=h+D*N+S*U-P*F,this.y=d+D*F+P*N-v*U,this.z=x+D*U+v*F-S*N,this}project(o){return this.applyMatrix4(o.matrixWorldInverse).applyMatrix4(o.projectionMatrix)}unproject(o){return this.applyMatrix4(o.projectionMatrixInverse).applyMatrix4(o.matrixWorld)}transformDirection(o){let h=this.x,d=this.y,x=this.z,v=o.elements;return this.x=v[0]*h+v[4]*d+v[8]*x,this.y=v[1]*h+v[5]*d+v[9]*x,this.z=v[2]*h+v[6]*d+v[10]*x,this.normalize()}divide(o){return this.x/=o.x,this.y/=o.y,this.z/=o.z,this}divideScalar(o){return this.multiplyScalar(1/o)}min(o){return this.x=Math.min(this.x,o.x),this.y=Math.min(this.y,o.y),this.z=Math.min(this.z,o.z),this}max(o){return this.x=Math.max(this.x,o.x),this.y=Math.max(this.y,o.y),this.z=Math.max(this.z,o.z),this}clamp(o,h){return this.x=Qt(this.x,o.x,h.x),this.y=Qt(this.y,o.y,h.y),this.z=Qt(this.z,o.z,h.z),this}clampScalar(o,h){return this.x=Qt(this.x,o,h),this.y=Qt(this.y,o,h),this.z=Qt(this.z,o,h),this}clampLength(o,h){let d=this.length();return this.divideScalar(d||1).multiplyScalar(Qt(d,o,h))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(o){return this.x*o.x+this.y*o.y+this.z*o.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(o){return this.normalize().multiplyScalar(o)}lerp(o,h){return this.x+=(o.x-this.x)*h,this.y+=(o.y-this.y)*h,this.z+=(o.z-this.z)*h,this}lerpVectors(o,h,d){return this.x=o.x+(h.x-o.x)*d,this.y=o.y+(h.y-o.y)*d,this.z=o.z+(h.z-o.z)*d,this}cross(o){return this.crossVectors(this,o)}crossVectors(o,h){let{x:d,y:x,z:v}=o,{x:S,y:P,z:D}=h;return this.x=x*D-v*P,this.y=v*S-d*D,this.z=d*P-x*S,this}projectOnVector(o){let h=o.lengthSq();if(h===0)return this.set(0,0,0);let d=o.dot(this)/h;return this.copy(o).multiplyScalar(d)}projectOnPlane(o){return Oo.copy(this).projectOnVector(o),this.sub(Oo)}reflect(o){return this.sub(Oo.copy(o).multiplyScalar(2*this.dot(o)))}angleTo(o){let h=Math.sqrt(this.lengthSq()*o.lengthSq());if(h===0)return Math.PI/2;let d=this.dot(o)/h;return Math.acos(Qt(d,-1,1))}distanceTo(o){return Math.sqrt(this.distanceToSquared(o))}distanceToSquared(o){let h=this.x-o.x,d=this.y-o.y,x=this.z-o.z;return h*h+d*d+x*x}manhattanDistanceTo(o){return Math.abs(this.x-o.x)+Math.abs(this.y-o.y)+Math.abs(this.z-o.z)}setFromSpherical(o){return this.setFromSphericalCoords(o.radius,o.phi,o.theta)}setFromSphericalCoords(o,h,d){let x=Math.sin(h)*o;return this.x=x*Math.sin(d),this.y=Math.cos(h)*o,this.z=x*Math.cos(d),this}setFromCylindrical(o){return this.setFromCylindricalCoords(o.radius,o.theta,o.y)}setFromCylindricalCoords(o,h,d){return this.x=o*Math.sin(h),this.y=d,this.z=o*Math.cos(h),this}setFromMatrixPosition(o){let h=o.elements;return this.x=h[12],this.y=h[13],this.z=h[14],this}setFromMatrixScale(o){let h=this.setFromMatrixColumn(o,0).length(),d=this.setFromMatrixColumn(o,1).length(),x=this.setFromMatrixColumn(o,2).length();return this.x=h,this.y=d,this.z=x,this}setFromMatrixColumn(o,h){return this.fromArray(o.elements,h*4)}setFromMatrix3Column(o,h){return this.fromArray(o.elements,h*3)}setFromEuler(o){return this.x=o._x,this.y=o._y,this.z=o._z,this}setFromColor(o){return this.x=o.r,this.y=o.g,this.z=o.b,this}equals(o){return o.x===this.x&&o.y===this.y&&o.z===this.z}fromArray(o,h=0){return this.x=o[h],this.y=o[h+1],this.z=o[h+2],this}toArray(o=[],h=0){return o[h]=this.x,o[h+1]=this.y,o[h+2]=this.z,o}fromBufferAttribute(o,h){return this.x=o.getX(h),this.y=o.getY(h),this.z=o.getZ(h),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let o=Math.random()*Math.PI*2,h=Math.random()*2-1,d=Math.sqrt(1-h*h);return this.x=d*Math.cos(o),this.y=h,this.z=d*Math.sin(o),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Oo=new ye,dh=new os;class Ht{static{this.prototype.isMatrix3=!0}constructor(o,h,d,x,v,S,P,D,N){if(this.elements=[1,0,0,0,1,0,0,0,1],o!==void 0)this.set(o,h,d,x,v,S,P,D,N)}set(o,h,d,x,v,S,P,D,N){let F=this.elements;return F[0]=o,F[1]=x,F[2]=P,F[3]=h,F[4]=v,F[5]=D,F[6]=d,F[7]=S,F[8]=N,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(o){let h=this.elements,d=o.elements;return h[0]=d[0],h[1]=d[1],h[2]=d[2],h[3]=d[3],h[4]=d[4],h[5]=d[5],h[6]=d[6],h[7]=d[7],h[8]=d[8],this}extractBasis(o,h,d){return o.setFromMatrix3Column(this,0),h.setFromMatrix3Column(this,1),d.setFromMatrix3Column(this,2),this}setFromMatrix4(o){let h=o.elements;return this.set(h[0],h[4],h[8],h[1],h[5],h[9],h[2],h[6],h[10]),this}multiply(o){return this.multiplyMatrices(this,o)}premultiply(o){return this.multiplyMatrices(o,this)}multiplyMatrices(o,h){let d=o.elements,x=h.elements,v=this.elements,S=d[0],P=d[3],D=d[6],N=d[1],F=d[4],U=d[7],O=d[2],B=d[5],z=d[8],W=x[0],X=x[3],k=x[6],H=x[1],Y=x[4],q=x[7],V=x[2],ie=x[5],ae=x[8];return v[0]=S*W+P*H+D*V,v[3]=S*X+P*Y+D*ie,v[6]=S*k+P*q+D*ae,v[1]=N*W+F*H+U*V,v[4]=N*X+F*Y+U*ie,v[7]=N*k+F*q+U*ae,v[2]=O*W+B*H+z*V,v[5]=O*X+B*Y+z*ie,v[8]=O*k+B*q+z*ae,this}multiplyScalar(o){let h=this.elements;return h[0]*=o,h[3]*=o,h[6]*=o,h[1]*=o,h[4]*=o,h[7]*=o,h[2]*=o,h[5]*=o,h[8]*=o,this}determinant(){let o=this.elements,h=o[0],d=o[1],x=o[2],v=o[3],S=o[4],P=o[5],D=o[6],N=o[7],F=o[8];return h*S*F-h*P*N-d*v*F+d*P*D+x*v*N-x*S*D}invert(){let o=this.elements,h=o[0],d=o[1],x=o[2],v=o[3],S=o[4],P=o[5],D=o[6],N=o[7],F=o[8],U=F*S-P*N,O=P*D-F*v,B=N*v-S*D,z=h*U+d*O+x*B;if(z===0)return this.set(0,0,0,0,0,0,0,0,0);let W=1/z;return o[0]=U*W,o[1]=(x*N-F*d)*W,o[2]=(P*d-x*S)*W,o[3]=O*W,o[4]=(F*h-x*D)*W,o[5]=(x*v-P*h)*W,o[6]=B*W,o[7]=(d*D-N*h)*W,o[8]=(S*h-d*v)*W,this}transpose(){let o,h=this.elements;return o=h[1],h[1]=h[3],h[3]=o,o=h[2],h[2]=h[6],h[6]=o,o=h[5],h[5]=h[7],h[7]=o,this}getNormalMatrix(o){return this.setFromMatrix4(o).invert().transpose()}transposeIntoArray(o){let h=this.elements;return o[0]=h[0],o[1]=h[3],o[2]=h[6],o[3]=h[1],o[4]=h[4],o[5]=h[7],o[6]=h[2],o[7]=h[5],o[8]=h[8],this}setUvTransform(o,h,d,x,v,S,P){let D=Math.cos(v),N=Math.sin(v);return this.set(d*D,d*N,-d*(D*S+N*P)+S+o,-x*N,x*D,-x*(-N*S+D*P)+P+h,0,0,1),this}scale(o,h){return Ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bo.makeScale(o,h)),this}rotate(o){return Ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bo.makeRotation(-o)),this}translate(o,h){return Ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bo.makeTranslation(o,h)),this}makeTranslation(o,h){if(o.isVector2)this.set(1,0,o.x,0,1,o.y,0,0,1);else this.set(1,0,o,0,1,h,0,0,1);return this}makeRotation(o){let h=Math.cos(o),d=Math.sin(o);return this.set(h,-d,0,d,h,0,0,0,1),this}makeScale(o,h){return this.set(o,0,0,0,h,0,0,0,1),this}equals(o){let h=this.elements,d=o.elements;for(let x=0;x<9;x++)if(h[x]!==d[x])return!1;return!0}fromArray(o,h=0){for(let d=0;d<9;d++)this.elements[d]=o[d+h];return this}toArray(o=[],h=0){let d=this.elements;return o[h]=d[0],o[h+1]=d[1],o[h+2]=d[2],o[h+3]=d[3],o[h+4]=d[4],o[h+5]=d[5],o[h+6]=d[6],o[h+7]=d[7],o[h+8]=d[8],o}clone(){return new this.constructor().fromArray(this.elements)}}var Bo=new Ht,fh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uf(){let o={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(v,S,P){if(this.enabled===!1||S===P||!S||!P)return v;if(this.spaces[S].transfer==="srgb")v.r=ns(v.r),v.g=ns(v.g),v.b=ns(v.b);if(this.spaces[S].primaries!==this.spaces[P].primaries)v.applyMatrix3(this.spaces[S].toXYZ),v.applyMatrix3(this.spaces[P].fromXYZ);if(this.spaces[P].transfer==="srgb")v.r=ur(v.r),v.g=ur(v.g),v.b=ur(v.b);return v},workingToColorSpace:function(v,S){return this.convert(v,this.workingColorSpace,S)},colorSpaceToWorking:function(v,S){return this.convert(v,S,this.workingColorSpace)},getPrimaries:function(v){return this.spaces[v].primaries},getTransfer:function(v){if(v==="")return"linear";return this.spaces[v].transfer},getToneMappingMode:function(v){return this.spaces[v].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(v,S=this.workingColorSpace){return v.fromArray(this.spaces[S].luminanceCoefficients)},define:function(v){Object.assign(this.spaces,v)},_getMatrix:function(v,S,P){return v.copy(this.spaces[P].fromXYZ).multiply(this.spaces[S].toXYZ)},_getDrawingBufferColorSpace:function(v){return this.spaces[v].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(v=this.workingColorSpace){return this.spaces[v].workingColorSpaceConfig.unpackColorSpace}},h=[.64,.33,.3,.6,.15,.06],d=[.2126,.7152,.0722],x=[.3127,.329];return o.define({["srgb-linear"]:{primaries:h,whitePoint:x,transfer:"linear",toXYZ:fh,fromXYZ:ph,luminanceCoefficients:d,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:h,whitePoint:x,transfer:"srgb",toXYZ:fh,fromXYZ:ph,luminanceCoefficients:d,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),o}var tn=uf();function ns(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ur(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var Qs;class fc{static getDataURL(o,h="image/png"){if(/^data:/i.test(o.src))return o.src;if(typeof HTMLCanvasElement>"u")return o.src;let d;if(o instanceof HTMLCanvasElement)d=o;else{if(Qs===void 0)Qs=zr("canvas");Qs.width=o.width,Qs.height=o.height;let x=Qs.getContext("2d");if(o instanceof ImageData)x.putImageData(o,0,0);else x.drawImage(o,0,0,o.width,o.height);d=Qs}return d.toDataURL(h)}static sRGBToLinear(o){if(typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap){let h=zr("canvas");h.width=o.width,h.height=o.height;let d=h.getContext("2d");d.drawImage(o,0,0,o.width,o.height);let x=d.getImageData(0,0,o.width,o.height),v=x.data;for(let S=0;S<v.length;S++)v[S]=ns(v[S]/255)*255;return d.putImageData(x,0,0),h}else if(o.data){let h=o.data.slice(0);for(let d=0;d<h.length;d++)if(h instanceof Uint8Array||h instanceof Uint8ClampedArray)h[d]=Math.floor(ns(h[d]/255)*255);else h[d]=ns(h[d]);return{data:h,width:o.width,height:o.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),o}}var df=0;class Yr{constructor(o=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=xr(),this.data=o,this.dataReady=!0,this.version=0}getSize(o){let h=this.data;if(typeof HTMLVideoElement<"u"&&h instanceof HTMLVideoElement)o.set(h.videoWidth,h.videoHeight,0);else if(typeof VideoFrame<"u"&&h instanceof VideoFrame)o.set(h.displayWidth,h.displayHeight,0);else if(h!==null)o.set(h.width||0,h.height||0,h.depth||0);else o.set(0,0,0);return o}set needsUpdate(o){if(o===!0)this.version++}toJSON(o){let h=o===void 0||typeof o==="string";if(!h&&o.images[this.uuid]!==void 0)return o.images[this.uuid];let d={uuid:this.uuid,url:""},x=this.data;if(x!==null){let v;if(Array.isArray(x)){v=[];for(let S=0,P=x.length;S<P;S++)if(x[S].isDataTexture)v.push(zo(x[S].image));else v.push(zo(x[S]))}else v=zo(x);d.url=v}if(!h)o.images[this.uuid]=d;return d}}function zo(o){if(typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap)return fc.getDataURL(o);else if(o.data)return{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name};else return Ft("Texture: Unable to serialize Texture."),{}}var ff=0,ko=new ye;class Hn extends as{constructor(o=Hn.DEFAULT_IMAGE,h=Hn.DEFAULT_MAPPING,d=1001,x=1001,v=1006,S=1008,P=1023,D=1009,N=Hn.DEFAULT_ANISOTROPY,F=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=xr(),this.name="",this.source=new Yr(o),this.mipmaps=[],this.mapping=h,this.channel=0,this.wrapS=d,this.wrapT=x,this.magFilter=v,this.minFilter=S,this.anisotropy=N,this.format=P,this.internalFormat=null,this.type=D,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=F,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=o&&o.depth&&o.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ko).x}get height(){return this.source.getSize(ko).y}get depth(){return this.source.getSize(ko).z}get image(){return this.source.data}set image(o){this.source.data=o}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(o,h){this.updateRanges.push({start:o,count:h})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(o){return this.name=o.name,this.source=o.source,this.mipmaps=o.mipmaps.slice(0),this.mapping=o.mapping,this.channel=o.channel,this.wrapS=o.wrapS,this.wrapT=o.wrapT,this.magFilter=o.magFilter,this.minFilter=o.minFilter,this.anisotropy=o.anisotropy,this.format=o.format,this.internalFormat=o.internalFormat,this.type=o.type,this.normalized=o.normalized,this.offset.copy(o.offset),this.repeat.copy(o.repeat),this.center.copy(o.center),this.rotation=o.rotation,this.matrixAutoUpdate=o.matrixAutoUpdate,this.matrix.copy(o.matrix),this.generateMipmaps=o.generateMipmaps,this.mipmapsAutoUpdate=o.mipmapsAutoUpdate,this.premultiplyAlpha=o.premultiplyAlpha,this.flipY=o.flipY,this.unpackAlignment=o.unpackAlignment,this.colorSpace=o.colorSpace,this.renderTarget=o.renderTarget,this.isRenderTargetTexture=o.isRenderTargetTexture,this.isPMREMTexture=o.isPMREMTexture,this.isArrayTexture=o.isArrayTexture,this.userData=JSON.parse(JSON.stringify(o.userData)),this.needsUpdate=!0,this}setValues(o){for(let h in o){let d=o[h];if(d===void 0){Ft(`Texture.setValues(): parameter '${h}' has value of undefined.`);continue}let x=this[h];if(x===void 0){Ft(`Texture.setValues(): property '${h}' does not exist.`);continue}if(x&&d&&(x.isVector2&&d.isVector2))x.copy(d);else if(x&&d&&(x.isVector3&&d.isVector3))x.copy(d);else if(x&&d&&(x.isMatrix3&&d.isMatrix3))x.copy(d);else this[h]=d}}toJSON(o){let h=o===void 0||typeof o==="string";if(!h&&o.textures[this.uuid]!==void 0)return o.textures[this.uuid];let d={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(o).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)d.userData=this.userData;if(!h)o.textures[this.uuid]=d;return d}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(o){if(this.mapping!==300)return o;if(o.applyMatrix3(this.matrix),o.x<0||o.x>1)switch(this.wrapS){case 1e3:o.x=o.x-Math.floor(o.x);break;case 1001:o.x=o.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(o.x)%2)===1)o.x=Math.ceil(o.x)-o.x;else o.x=o.x-Math.floor(o.x);break}if(o.y<0||o.y>1)switch(this.wrapT){case 1e3:o.y=o.y-Math.floor(o.y);break;case 1001:o.y=o.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(o.y)%2)===1)o.y=Math.ceil(o.y)-o.y;else o.y=o.y-Math.floor(o.y);break}if(this.flipY)o.y=1-o.y;return o}set needsUpdate(o){if(o===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(o){if(o===!0)this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=300;Hn.DEFAULT_ANISOTROPY=1;class wn{static{this.prototype.isVector4=!0}constructor(o=0,h=0,d=0,x=1){this.x=o,this.y=h,this.z=d,this.w=x}get width(){return this.z}set width(o){this.z=o}get height(){return this.w}set height(o){this.w=o}set(o,h,d,x){return this.x=o,this.y=h,this.z=d,this.w=x,this}setScalar(o){return this.x=o,this.y=o,this.z=o,this.w=o,this}setX(o){return this.x=o,this}setY(o){return this.y=o,this}setZ(o){return this.z=o,this}setW(o){return this.w=o,this}setComponent(o,h){switch(o){case 0:this.x=h;break;case 1:this.y=h;break;case 2:this.z=h;break;case 3:this.w=h;break;default:throw Error("THREE.Vector4: index is out of range: "+o)}return this}getComponent(o){switch(o){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+o)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(o){return this.x=o.x,this.y=o.y,this.z=o.z,this.w=o.w!==void 0?o.w:1,this}add(o){return this.x+=o.x,this.y+=o.y,this.z+=o.z,this.w+=o.w,this}addScalar(o){return this.x+=o,this.y+=o,this.z+=o,this.w+=o,this}addVectors(o,h){return this.x=o.x+h.x,this.y=o.y+h.y,this.z=o.z+h.z,this.w=o.w+h.w,this}addScaledVector(o,h){return this.x+=o.x*h,this.y+=o.y*h,this.z+=o.z*h,this.w+=o.w*h,this}sub(o){return this.x-=o.x,this.y-=o.y,this.z-=o.z,this.w-=o.w,this}subScalar(o){return this.x-=o,this.y-=o,this.z-=o,this.w-=o,this}subVectors(o,h){return this.x=o.x-h.x,this.y=o.y-h.y,this.z=o.z-h.z,this.w=o.w-h.w,this}multiply(o){return this.x*=o.x,this.y*=o.y,this.z*=o.z,this.w*=o.w,this}multiplyScalar(o){return this.x*=o,this.y*=o,this.z*=o,this.w*=o,this}applyMatrix4(o){let h=this.x,d=this.y,x=this.z,v=this.w,S=o.elements;return this.x=S[0]*h+S[4]*d+S[8]*x+S[12]*v,this.y=S[1]*h+S[5]*d+S[9]*x+S[13]*v,this.z=S[2]*h+S[6]*d+S[10]*x+S[14]*v,this.w=S[3]*h+S[7]*d+S[11]*x+S[15]*v,this}divide(o){return this.x/=o.x,this.y/=o.y,this.z/=o.z,this.w/=o.w,this}divideScalar(o){return this.multiplyScalar(1/o)}setAxisAngleFromQuaternion(o){this.w=2*Math.acos(o.w);let h=Math.sqrt(1-o.w*o.w);if(h<1e-4)this.x=1,this.y=0,this.z=0;else this.x=o.x/h,this.y=o.y/h,this.z=o.z/h;return this}setAxisAngleFromRotationMatrix(o){let h,d,x,v,S=.01,P=.1,D=o.elements,N=D[0],F=D[4],U=D[8],O=D[1],B=D[5],z=D[9],W=D[2],X=D[6],k=D[10];if(Math.abs(F-O)<.01&&Math.abs(U-W)<.01&&Math.abs(z-X)<.01){if(Math.abs(F+O)<.1&&Math.abs(U+W)<.1&&Math.abs(z+X)<.1&&Math.abs(N+B+k-3)<.1)return this.set(1,0,0,0),this;h=Math.PI;let Y=(N+1)/2,q=(B+1)/2,V=(k+1)/2,ie=(F+O)/4,ae=(U+W)/4,G=(z+X)/4;if(Y>q&&Y>V)if(Y<.01)d=0,x=.707106781,v=.707106781;else d=Math.sqrt(Y),x=ie/d,v=ae/d;else if(q>V)if(q<.01)d=.707106781,x=0,v=.707106781;else x=Math.sqrt(q),d=ie/x,v=G/x;else if(V<.01)d=.707106781,x=.707106781,v=0;else v=Math.sqrt(V),d=ae/v,x=G/v;return this.set(d,x,v,h),this}let H=Math.sqrt((X-z)*(X-z)+(U-W)*(U-W)+(O-F)*(O-F));if(Math.abs(H)<.001)H=1;return this.x=(X-z)/H,this.y=(U-W)/H,this.z=(O-F)/H,this.w=Math.acos((N+B+k-1)/2),this}setFromMatrixPosition(o){let h=o.elements;return this.x=h[12],this.y=h[13],this.z=h[14],this.w=h[15],this}min(o){return this.x=Math.min(this.x,o.x),this.y=Math.min(this.y,o.y),this.z=Math.min(this.z,o.z),this.w=Math.min(this.w,o.w),this}max(o){return this.x=Math.max(this.x,o.x),this.y=Math.max(this.y,o.y),this.z=Math.max(this.z,o.z),this.w=Math.max(this.w,o.w),this}clamp(o,h){return this.x=Qt(this.x,o.x,h.x),this.y=Qt(this.y,o.y,h.y),this.z=Qt(this.z,o.z,h.z),this.w=Qt(this.w,o.w,h.w),this}clampScalar(o,h){return this.x=Qt(this.x,o,h),this.y=Qt(this.y,o,h),this.z=Qt(this.z,o,h),this.w=Qt(this.w,o,h),this}clampLength(o,h){let d=this.length();return this.divideScalar(d||1).multiplyScalar(Qt(d,o,h))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(o){return this.x*o.x+this.y*o.y+this.z*o.z+this.w*o.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(o){return this.normalize().multiplyScalar(o)}lerp(o,h){return this.x+=(o.x-this.x)*h,this.y+=(o.y-this.y)*h,this.z+=(o.z-this.z)*h,this.w+=(o.w-this.w)*h,this}lerpVectors(o,h,d){return this.x=o.x+(h.x-o.x)*d,this.y=o.y+(h.y-o.y)*d,this.z=o.z+(h.z-o.z)*d,this.w=o.w+(h.w-o.w)*d,this}equals(o){return o.x===this.x&&o.y===this.y&&o.z===this.z&&o.w===this.w}fromArray(o,h=0){return this.x=o[h],this.y=o[h+1],this.z=o[h+2],this.w=o[h+3],this}toArray(o=[],h=0){return o[h]=this.x,o[h+1]=this.y,o[h+2]=this.z,o[h+3]=this.w,o}fromBufferAttribute(o,h){return this.x=o.getX(h),this.y=o.getY(h),this.z=o.getZ(h),this.w=o.getW(h),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pc extends as{constructor(o=1,h=1,d={}){super(),d=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},d),this.isRenderTarget=!0,this.width=o,this.height=h,this.depth=d.depth,this.scissor=new wn(0,0,o,h),this.scissorTest=!1,this.viewport=new wn(0,0,o,h),this.textures=[];let x=d.count;for(let v=0;v<x;v++)this.textures[v]=new Hn({width:o,height:h,depth:d.depth}),this.textures[v].isRenderTargetTexture=!0,this.textures[v].renderTarget=this;this._setTextureOptions(d),this.depthBuffer=d.depthBuffer,this.stencilBuffer=d.stencilBuffer,this.resolveColorBuffer=d.resolveColorBuffer,this.resolveDepthBuffer=d.resolveDepthBuffer,this.resolveStencilBuffer=d.resolveStencilBuffer,this.storeMultisampledColorBuffer=d.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=d.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=d.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=d.depthTexture,this.samples=d.samples,this.multiview=d.multiview,this.useArrayDepthTexture=d.useArrayDepthTexture}_setTextureOptions(o={}){let h={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(o.mapping!==void 0)h.mapping=o.mapping;if(o.wrapS!==void 0)h.wrapS=o.wrapS;if(o.wrapT!==void 0)h.wrapT=o.wrapT;if(o.wrapR!==void 0)h.wrapR=o.wrapR;if(o.magFilter!==void 0)h.magFilter=o.magFilter;if(o.minFilter!==void 0)h.minFilter=o.minFilter;if(o.format!==void 0)h.format=o.format;if(o.type!==void 0)h.type=o.type;if(o.anisotropy!==void 0)h.anisotropy=o.anisotropy;if(o.colorSpace!==void 0)h.colorSpace=o.colorSpace;if(o.flipY!==void 0)h.flipY=o.flipY;if(o.generateMipmaps!==void 0)h.generateMipmaps=o.generateMipmaps;if(o.mipmapsAutoUpdate!==void 0)h.mipmapsAutoUpdate=o.mipmapsAutoUpdate;if(o.internalFormat!==void 0)h.internalFormat=o.internalFormat;for(let d=0;d<this.textures.length;d++)this.textures[d].setValues(h)}get texture(){return this.textures[0]}set texture(o){this.textures[0]=o}set depthTexture(o){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(o!==null&&o.renderTarget===null)o.renderTarget=this;this._depthTexture=o}get depthTexture(){return this._depthTexture}setSize(o,h,d=1){if(this.width!==o||this.height!==h||this.depth!==d){this.width=o,this.height=h,this.depth=d;for(let x=0,v=this.textures.length;x<v;x++)if(this.textures[x].image.width=o,this.textures[x].image.height=h,this.textures[x].image.depth=d,this.textures[x].isData3DTexture!==!0)this.textures[x].isArrayTexture=this.textures[x].image.depth>1;this.dispose()}this.viewport.set(0,0,o,h),this.scissor.set(0,0,o,h)}clone(){return new this.constructor().copy(this)}copy(o){this.width=o.width,this.height=o.height,this.depth=o.depth,this.scissor.copy(o.scissor),this.scissorTest=o.scissorTest,this.viewport.copy(o.viewport),this.textures.length=0;for(let h=0,d=o.textures.length;h<d;h++){this.textures[h]=o.textures[h].clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;let x=Object.assign({},o.textures[h].image);this.textures[h].source=new Yr(x)}if(this.depthBuffer=o.depthBuffer,this.stencilBuffer=o.stencilBuffer,this.resolveColorBuffer=o.resolveColorBuffer,this.resolveDepthBuffer=o.resolveDepthBuffer,this.resolveStencilBuffer=o.resolveStencilBuffer,this.storeMultisampledColorBuffer=o.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=o.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=o.storeMultisampledStencilBuffer,o.depthTexture!==null)if(o.depthTexture.renderTarget===o){let h=o.depthTexture.clone();h.renderTarget=null,this.depthTexture=h}else this.depthTexture=o.depthTexture;else this.depthTexture=null;return this.samples=o.samples,this.multiview=o.multiview,this.useArrayDepthTexture=o.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends pc{constructor(o=1,h=1,d={}){super(o,h,d),this.isWebGLRenderTarget=!0}}class Za extends Hn{constructor(o=null,h=1,d=1,x=1){super(null),this.isDataArrayTexture=!0,this.image={data:o,width:h,height:d,depth:x},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(o){return super.copy(o),this.wrapR=o.wrapR,this}addLayerUpdate(o){this.layerUpdates.add(o)}clearLayerUpdates(){this.layerUpdates.clear()}}class mc extends Hn{constructor(o=null,h=1,d=1,x=1){super(null),this.isData3DTexture=!0,this.image={data:o,width:h,height:d,depth:x},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(o){return super.copy(o),this.wrapR=o.wrapR,this}}class _n{static{this.prototype.isMatrix4=!0}constructor(o,h,d,x,v,S,P,D,N,F,U,O,B,z,W,X){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],o!==void 0)this.set(o,h,d,x,v,S,P,D,N,F,U,O,B,z,W,X)}set(o,h,d,x,v,S,P,D,N,F,U,O,B,z,W,X){let k=this.elements;return k[0]=o,k[4]=h,k[8]=d,k[12]=x,k[1]=v,k[5]=S,k[9]=P,k[13]=D,k[2]=N,k[6]=F,k[10]=U,k[14]=O,k[3]=B,k[7]=z,k[11]=W,k[15]=X,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _n().fromArray(this.elements)}copy(o){let h=this.elements,d=o.elements;return h[0]=d[0],h[1]=d[1],h[2]=d[2],h[3]=d[3],h[4]=d[4],h[5]=d[5],h[6]=d[6],h[7]=d[7],h[8]=d[8],h[9]=d[9],h[10]=d[10],h[11]=d[11],h[12]=d[12],h[13]=d[13],h[14]=d[14],h[15]=d[15],this}copyPosition(o){let h=this.elements,d=o.elements;return h[12]=d[12],h[13]=d[13],h[14]=d[14],this}setFromMatrix3(o){let h=o.elements;return this.set(h[0],h[3],h[6],0,h[1],h[4],h[7],0,h[2],h[5],h[8],0,0,0,0,1),this}extractBasis(o,h,d){if(this.determinantAffine()===0)return o.set(1,0,0),h.set(0,1,0),d.set(0,0,1),this;return o.setFromMatrixColumn(this,0),h.setFromMatrixColumn(this,1),d.setFromMatrixColumn(this,2),this}makeBasis(o,h,d){return this.set(o.x,h.x,d.x,0,o.y,h.y,d.y,0,o.z,h.z,d.z,0,0,0,0,1),this}extractRotation(o){if(o.determinantAffine()===0)return this.identity();let h=this.elements,d=o.elements,x=1/js.setFromMatrixColumn(o,0).length(),v=1/js.setFromMatrixColumn(o,1).length(),S=1/js.setFromMatrixColumn(o,2).length();return h[0]=d[0]*x,h[1]=d[1]*x,h[2]=d[2]*x,h[3]=0,h[4]=d[4]*v,h[5]=d[5]*v,h[6]=d[6]*v,h[7]=0,h[8]=d[8]*S,h[9]=d[9]*S,h[10]=d[10]*S,h[11]=0,h[12]=0,h[13]=0,h[14]=0,h[15]=1,this}makeRotationFromEuler(o){let h=this.elements,{x:d,y:x,z:v}=o,S=Math.cos(d),P=Math.sin(d),D=Math.cos(x),N=Math.sin(x),F=Math.cos(v),U=Math.sin(v);if(o.order==="XYZ"){let O=S*F,B=S*U,z=P*F,W=P*U;h[0]=D*F,h[4]=-D*U,h[8]=N,h[1]=B+z*N,h[5]=O-W*N,h[9]=-P*D,h[2]=W-O*N,h[6]=z+B*N,h[10]=S*D}else if(o.order==="YXZ"){let O=D*F,B=D*U,z=N*F,W=N*U;h[0]=O+W*P,h[4]=z*P-B,h[8]=S*N,h[1]=S*U,h[5]=S*F,h[9]=-P,h[2]=B*P-z,h[6]=W+O*P,h[10]=S*D}else if(o.order==="ZXY"){let O=D*F,B=D*U,z=N*F,W=N*U;h[0]=O-W*P,h[4]=-S*U,h[8]=z+B*P,h[1]=B+z*P,h[5]=S*F,h[9]=W-O*P,h[2]=-S*N,h[6]=P,h[10]=S*D}else if(o.order==="ZYX"){let O=S*F,B=S*U,z=P*F,W=P*U;h[0]=D*F,h[4]=z*N-B,h[8]=O*N+W,h[1]=D*U,h[5]=W*N+O,h[9]=B*N-z,h[2]=-N,h[6]=P*D,h[10]=S*D}else if(o.order==="YZX"){let O=S*D,B=S*N,z=P*D,W=P*N;h[0]=D*F,h[4]=W-O*U,h[8]=z*U+B,h[1]=U,h[5]=S*F,h[9]=-P*F,h[2]=-N*F,h[6]=B*U+z,h[10]=O-W*U}else if(o.order==="XZY"){let O=S*D,B=S*N,z=P*D,W=P*N;h[0]=D*F,h[4]=-U,h[8]=N*F,h[1]=O*U+W,h[5]=S*F,h[9]=B*U-z,h[2]=z*U-B,h[6]=P*F,h[10]=W*U+O}return h[3]=0,h[7]=0,h[11]=0,h[12]=0,h[13]=0,h[14]=0,h[15]=1,this}makeRotationFromQuaternion(o){return this.compose(pf,o,mf)}lookAt(o,h,d){let x=this.elements;if(ri.subVectors(o,h),ri.lengthSq()===0)ri.z=1;if(ri.normalize(),ps.crossVectors(d,ri),ps.lengthSq()===0){if(Math.abs(d.z)===1)ri.x+=1e-4;else ri.z+=1e-4;ri.normalize(),ps.crossVectors(d,ri)}return ps.normalize(),ma.crossVectors(ri,ps),x[0]=ps.x,x[4]=ma.x,x[8]=ri.x,x[1]=ps.y,x[5]=ma.y,x[9]=ri.y,x[2]=ps.z,x[6]=ma.z,x[10]=ri.z,this}multiply(o){return this.multiplyMatrices(this,o)}premultiply(o){return this.multiplyMatrices(o,this)}multiplyMatrices(o,h){let d=o.elements,x=h.elements,v=this.elements,S=d[0],P=d[4],D=d[8],N=d[12],F=d[1],U=d[5],O=d[9],B=d[13],z=d[2],W=d[6],X=d[10],k=d[14],H=d[3],Y=d[7],q=d[11],V=d[15],ie=x[0],ae=x[4],G=x[8],ne=x[12],le=x[1],ue=x[5],he=x[9],xe=x[13],we=x[2],ce=x[6],ve=x[10],Se=x[14],_e=x[3],Ge=x[7],de=x[11],Ce=x[15];return v[0]=S*ie+P*le+D*we+N*_e,v[4]=S*ae+P*ue+D*ce+N*Ge,v[8]=S*G+P*he+D*ve+N*de,v[12]=S*ne+P*xe+D*Se+N*Ce,v[1]=F*ie+U*le+O*we+B*_e,v[5]=F*ae+U*ue+O*ce+B*Ge,v[9]=F*G+U*he+O*ve+B*de,v[13]=F*ne+U*xe+O*Se+B*Ce,v[2]=z*ie+W*le+X*we+k*_e,v[6]=z*ae+W*ue+X*ce+k*Ge,v[10]=z*G+W*he+X*ve+k*de,v[14]=z*ne+W*xe+X*Se+k*Ce,v[3]=H*ie+Y*le+q*we+V*_e,v[7]=H*ae+Y*ue+q*ce+V*Ge,v[11]=H*G+Y*he+q*ve+V*de,v[15]=H*ne+Y*xe+q*Se+V*Ce,this}multiplyScalar(o){let h=this.elements;return h[0]*=o,h[4]*=o,h[8]*=o,h[12]*=o,h[1]*=o,h[5]*=o,h[9]*=o,h[13]*=o,h[2]*=o,h[6]*=o,h[10]*=o,h[14]*=o,h[3]*=o,h[7]*=o,h[11]*=o,h[15]*=o,this}determinant(){let o=this.elements,h=o[0],d=o[4],x=o[8],v=o[12],S=o[1],P=o[5],D=o[9],N=o[13],F=o[2],U=o[6],O=o[10],B=o[14],z=o[3],W=o[7],X=o[11],k=o[15],H=D*B-N*O,Y=P*B-N*U,q=P*O-D*U,V=S*B-N*F,ie=S*O-D*F,ae=S*U-P*F;return h*(W*H-X*Y+k*q)-d*(z*H-X*V+k*ie)+x*(z*Y-W*V+k*ae)-v*(z*q-W*ie+X*ae)}determinantAffine(){let o=this.elements,h=o[0],d=o[4],x=o[8],v=o[1],S=o[5],P=o[9],D=o[2],N=o[6],F=o[10];return h*(S*F-P*N)-d*(v*F-P*D)+x*(v*N-S*D)}transpose(){let o=this.elements,h;return h=o[1],o[1]=o[4],o[4]=h,h=o[2],o[2]=o[8],o[8]=h,h=o[6],o[6]=o[9],o[9]=h,h=o[3],o[3]=o[12],o[12]=h,h=o[7],o[7]=o[13],o[13]=h,h=o[11],o[11]=o[14],o[14]=h,this}setPosition(o,h,d){let x=this.elements;if(o.isVector3)x[12]=o.x,x[13]=o.y,x[14]=o.z;else x[12]=o,x[13]=h,x[14]=d;return this}invert(){let o=this.elements,h=o[0],d=o[1],x=o[2],v=o[3],S=o[4],P=o[5],D=o[6],N=o[7],F=o[8],U=o[9],O=o[10],B=o[11],z=o[12],W=o[13],X=o[14],k=o[15],H=h*P-d*S,Y=h*D-x*S,q=h*N-v*S,V=d*D-x*P,ie=d*N-v*P,ae=x*N-v*D,G=F*W-U*z,ne=F*X-O*z,le=F*k-B*z,ue=U*X-O*W,he=U*k-B*W,xe=O*k-B*X,we=H*xe-Y*he+q*ue+V*le-ie*ne+ae*G;if(we===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ce=1/we;return o[0]=(P*xe-D*he+N*ue)*ce,o[1]=(x*he-d*xe-v*ue)*ce,o[2]=(W*ae-X*ie+k*V)*ce,o[3]=(O*ie-U*ae-B*V)*ce,o[4]=(D*le-S*xe-N*ne)*ce,o[5]=(h*xe-x*le+v*ne)*ce,o[6]=(X*q-z*ae-k*Y)*ce,o[7]=(F*ae-O*q+B*Y)*ce,o[8]=(S*he-P*le+N*G)*ce,o[9]=(d*le-h*he-v*G)*ce,o[10]=(z*ie-W*q+k*H)*ce,o[11]=(U*q-F*ie-B*H)*ce,o[12]=(P*ne-S*ue-D*G)*ce,o[13]=(h*ue-d*ne+x*G)*ce,o[14]=(W*Y-z*V-X*H)*ce,o[15]=(F*V-U*Y+O*H)*ce,this}scale(o){let h=this.elements,{x:d,y:x,z:v}=o;return h[0]*=d,h[4]*=x,h[8]*=v,h[1]*=d,h[5]*=x,h[9]*=v,h[2]*=d,h[6]*=x,h[10]*=v,h[3]*=d,h[7]*=x,h[11]*=v,this}getMaxScaleOnAxis(){let o=this.elements,h=o[0]*o[0]+o[1]*o[1]+o[2]*o[2],d=o[4]*o[4]+o[5]*o[5]+o[6]*o[6],x=o[8]*o[8]+o[9]*o[9]+o[10]*o[10];return Math.sqrt(Math.max(h,d,x))}makeTranslation(o,h,d){if(o.isVector3)this.set(1,0,0,o.x,0,1,0,o.y,0,0,1,o.z,0,0,0,1);else this.set(1,0,0,o,0,1,0,h,0,0,1,d,0,0,0,1);return this}makeRotationX(o){let h=Math.cos(o),d=Math.sin(o);return this.set(1,0,0,0,0,h,-d,0,0,d,h,0,0,0,0,1),this}makeRotationY(o){let h=Math.cos(o),d=Math.sin(o);return this.set(h,0,d,0,0,1,0,0,-d,0,h,0,0,0,0,1),this}makeRotationZ(o){let h=Math.cos(o),d=Math.sin(o);return this.set(h,-d,0,0,d,h,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(o,h){let d=Math.cos(h),x=Math.sin(h),v=1-d,{x:S,y:P,z:D}=o,N=v*S,F=v*P;return this.set(N*S+d,N*P-x*D,N*D+x*P,0,N*P+x*D,F*P+d,F*D-x*S,0,N*D-x*P,F*D+x*S,v*D*D+d,0,0,0,0,1),this}makeScale(o,h,d){return this.set(o,0,0,0,0,h,0,0,0,0,d,0,0,0,0,1),this}makeShear(o,h,d,x,v,S){return this.set(1,d,v,0,o,1,S,0,h,x,1,0,0,0,0,1),this}compose(o,h,d){let x=this.elements,{_x:v,_y:S,_z:P,_w:D}=h,N=v+v,F=S+S,U=P+P,O=v*N,B=v*F,z=v*U,W=S*F,X=S*U,k=P*U,H=D*N,Y=D*F,q=D*U,{x:V,y:ie,z:ae}=d;return x[0]=(1-(W+k))*V,x[1]=(B+q)*V,x[2]=(z-Y)*V,x[3]=0,x[4]=(B-q)*ie,x[5]=(1-(O+k))*ie,x[6]=(X+H)*ie,x[7]=0,x[8]=(z+Y)*ae,x[9]=(X-H)*ae,x[10]=(1-(O+W))*ae,x[11]=0,x[12]=o.x,x[13]=o.y,x[14]=o.z,x[15]=1,this}decompose(o,h,d){let x=this.elements;o.x=x[12],o.y=x[13],o.z=x[14];let v=this.determinantAffine();if(v===0)return d.set(1,1,1),h.identity(),this;let S=js.set(x[0],x[1],x[2]).length(),P=js.set(x[4],x[5],x[6]).length(),D=js.set(x[8],x[9],x[10]).length();if(v<0)S=-S;yi.copy(this);let N=1/S,F=1/P,U=1/D;return yi.elements[0]*=N,yi.elements[1]*=N,yi.elements[2]*=N,yi.elements[4]*=F,yi.elements[5]*=F,yi.elements[6]*=F,yi.elements[8]*=U,yi.elements[9]*=U,yi.elements[10]*=U,h.setFromRotationMatrix(yi),d.x=S,d.y=P,d.z=D,this}makePerspective(o,h,d,x,v,S,P=2e3,D=!1){let N=this.elements,F=2*v/(h-o),U=2*v/(d-x),O=(h+o)/(h-o),B=(d+x)/(d-x),z,W;if(D)z=v/(S-v),W=S*v/(S-v);else if(P===2e3)z=-(S+v)/(S-v),W=-2*S*v/(S-v);else if(P===2001)z=-S/(S-v),W=-S*v/(S-v);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+P);return N[0]=F,N[4]=0,N[8]=O,N[12]=0,N[1]=0,N[5]=U,N[9]=B,N[13]=0,N[2]=0,N[6]=0,N[10]=z,N[14]=W,N[3]=0,N[7]=0,N[11]=-1,N[15]=0,this}makeOrthographic(o,h,d,x,v,S,P=2e3,D=!1){let N=this.elements,F=2/(h-o),U=2/(d-x),O=-(h+o)/(h-o),B=-(d+x)/(d-x),z,W;if(D)z=1/(S-v),W=S/(S-v);else if(P===2e3)z=-2/(S-v),W=-(S+v)/(S-v);else if(P===2001)z=-1/(S-v),W=-v/(S-v);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+P);return N[0]=F,N[4]=0,N[8]=0,N[12]=O,N[1]=0,N[5]=U,N[9]=0,N[13]=B,N[2]=0,N[6]=0,N[10]=z,N[14]=W,N[3]=0,N[7]=0,N[11]=0,N[15]=1,this}equals(o){let h=this.elements,d=o.elements;for(let x=0;x<16;x++)if(h[x]!==d[x])return!1;return!0}fromArray(o,h=0){for(let d=0;d<16;d++)this.elements[d]=o[d+h];return this}toArray(o=[],h=0){let d=this.elements;return o[h]=d[0],o[h+1]=d[1],o[h+2]=d[2],o[h+3]=d[3],o[h+4]=d[4],o[h+5]=d[5],o[h+6]=d[6],o[h+7]=d[7],o[h+8]=d[8],o[h+9]=d[9],o[h+10]=d[10],o[h+11]=d[11],o[h+12]=d[12],o[h+13]=d[13],o[h+14]=d[14],o[h+15]=d[15],o}}var js=new ye,yi=new _n,pf=new ye(0,0,0),mf=new ye(1,1,1),ps=new ye,ma=new ye,ri=new ye,mh=new _n,gh=new os;class is{constructor(o=0,h=0,d=0,x=is.DEFAULT_ORDER){this.isEuler=!0,this._x=o,this._y=h,this._z=d,this._order=x}get x(){return this._x}set x(o){this._x=o,this._onChangeCallback()}get y(){return this._y}set y(o){this._y=o,this._onChangeCallback()}get z(){return this._z}set z(o){this._z=o,this._onChangeCallback()}get order(){return this._order}set order(o){this._order=o,this._onChangeCallback()}set(o,h,d,x=this._order){return this._x=o,this._y=h,this._z=d,this._order=x,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(o){return this._x=o._x,this._y=o._y,this._z=o._z,this._order=o._order,this._onChangeCallback(),this}setFromRotationMatrix(o,h=this._order,d=!0){let x=o.elements,v=x[0],S=x[4],P=x[8],D=x[1],N=x[5],F=x[9],U=x[2],O=x[6],B=x[10];switch(h){case"XYZ":if(this._y=Math.asin(Qt(P,-1,1)),Math.abs(P)<.9999999)this._x=Math.atan2(-F,B),this._z=Math.atan2(-S,v);else this._x=Math.atan2(O,N),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Qt(F,-1,1)),Math.abs(F)<.9999999)this._y=Math.atan2(P,B),this._z=Math.atan2(D,N);else this._y=Math.atan2(-U,v),this._z=0;break;case"ZXY":if(this._x=Math.asin(Qt(O,-1,1)),Math.abs(O)<.9999999)this._y=Math.atan2(-U,B),this._z=Math.atan2(-S,N);else this._y=0,this._z=Math.atan2(D,v);break;case"ZYX":if(this._y=Math.asin(-Qt(U,-1,1)),Math.abs(U)<.9999999)this._x=Math.atan2(O,B),this._z=Math.atan2(D,v);else this._x=0,this._z=Math.atan2(-S,N);break;case"YZX":if(this._z=Math.asin(Qt(D,-1,1)),Math.abs(D)<.9999999)this._x=Math.atan2(-F,N),this._y=Math.atan2(-U,v);else this._x=0,this._y=Math.atan2(P,B);break;case"XZY":if(this._z=Math.asin(-Qt(S,-1,1)),Math.abs(S)<.9999999)this._x=Math.atan2(O,N),this._y=Math.atan2(P,v);else this._x=Math.atan2(-F,B),this._y=0;break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+h)}if(this._order=h,d===!0)this._onChangeCallback();return this}setFromQuaternion(o,h,d){return mh.makeRotationFromQuaternion(o),this.setFromRotationMatrix(mh,h,d)}setFromVector3(o,h=this._order){return this.set(o.x,o.y,o.z,h)}reorder(o){return gh.setFromEuler(this),this.setFromQuaternion(gh,o)}equals(o){return o._x===this._x&&o._y===this._y&&o._z===this._z&&o._order===this._order}fromArray(o){if(this._x=o[0],this._y=o[1],this._z=o[2],o[3]!==void 0)this._order=o[3];return this._onChangeCallback(),this}toArray(o=[],h=0){return o[h]=this._x,o[h+1]=this._y,o[h+2]=this._z,o[h+3]=this._order,o}_onChange(o){return this._onChangeCallback=o,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}is.DEFAULT_ORDER="XYZ";class Zr{constructor(){this.mask=1}set(o){this.mask=(1<<o|0)>>>0}enable(o){this.mask|=1<<o|0}enableAll(){this.mask=-1}toggle(o){this.mask^=1<<o|0}disable(o){this.mask&=~(1<<o|0)}disableAll(){this.mask=0}test(o){return(this.mask&o.mask)!==0}isEnabled(o){return(this.mask&(1<<o|0))!==0}}var gf=0,_h=new ye,er=new os,Ki=new _n,ga=new ye,Pr=new ye,_f=new ye,xf=new os,xh=new ye(1,0,0),vh=new ye(0,1,0),yh=new ye(0,0,1),Sh={type:"added"},vf={type:"removed"},tr={type:"childadded",child:null},Ho={type:"childremoved",child:null};class kn extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();let o=new ye,h=new is,d=new os,x=new ye(1,1,1);function v(){d.setFromEuler(h,!1)}function S(){h.setFromQuaternion(d,void 0,!1)}h._onChange(v),d._onChange(S),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:o},rotation:{configurable:!0,enumerable:!0,value:h},quaternion:{configurable:!0,enumerable:!0,value:d},scale:{configurable:!0,enumerable:!0,value:x},modelViewMatrix:{value:new _n},normalMatrix:{value:new Ht}}),this.matrix=new _n,this.matrixWorld=new _n,this.matrixAutoUpdate=kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(o){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(o),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(o){return this.quaternion.premultiply(o),this}setRotationFromAxisAngle(o,h){this.quaternion.setFromAxisAngle(o,h)}setRotationFromEuler(o){this.quaternion.setFromEuler(o,!0)}setRotationFromMatrix(o){this.quaternion.setFromRotationMatrix(o)}setRotationFromQuaternion(o){this.quaternion.copy(o)}rotateOnAxis(o,h){return er.setFromAxisAngle(o,h),this.quaternion.multiply(er),this}rotateOnWorldAxis(o,h){return er.setFromAxisAngle(o,h),this.quaternion.premultiply(er),this}rotateX(o){return this.rotateOnAxis(xh,o)}rotateY(o){return this.rotateOnAxis(vh,o)}rotateZ(o){return this.rotateOnAxis(yh,o)}translateOnAxis(o,h){return _h.copy(o).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(h)),this}translateX(o){return this.translateOnAxis(xh,o)}translateY(o){return this.translateOnAxis(vh,o)}translateZ(o){return this.translateOnAxis(yh,o)}localToWorld(o){return this.updateWorldMatrix(!0,!1),o.applyMatrix4(this.matrixWorld)}worldToLocal(o){return this.updateWorldMatrix(!0,!1),o.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(o,h,d){if(o.isVector3)ga.copy(o);else ga.set(o,h,d);let x=this.parent;if(this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ki.lookAt(Pr,ga,this.up);else Ki.lookAt(ga,Pr,this.up);if(this.quaternion.setFromRotationMatrix(Ki),x)Ki.extractRotation(x.matrixWorld),er.setFromRotationMatrix(Ki),this.quaternion.premultiply(er.invert())}add(o){if(arguments.length>1){for(let h=0;h<arguments.length;h++)this.add(arguments[h]);return this}if(o===this)return Ut("Object3D.add: object can't be added as a child of itself.",o),this;if(o&&o.isObject3D)o.removeFromParent(),o.parent=this,this.children.push(o),o.dispatchEvent(Sh),tr.child=o,this.dispatchEvent(tr),tr.child=null;else Ut("Object3D.add: object not an instance of THREE.Object3D.",o);return this}remove(o){if(arguments.length>1){for(let d=0;d<arguments.length;d++)this.remove(arguments[d]);return this}let h=this.children.indexOf(o);if(h!==-1)o.parent=null,this.children.splice(h,1),o.dispatchEvent(vf),Ho.child=o,this.dispatchEvent(Ho),Ho.child=null;return this}removeFromParent(){let o=this.parent;if(o!==null)o.remove(this);return this}clear(){return this.remove(...this.children)}attach(o){if(this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),o.parent!==null)o.parent.updateWorldMatrix(!0,!1),Ki.multiply(o.parent.matrixWorld);return o.applyMatrix4(Ki),o.removeFromParent(),o.parent=this,this.children.push(o),o.updateWorldMatrix(!1,!0),o.dispatchEvent(Sh),tr.child=o,this.dispatchEvent(tr),tr.child=null,this}getObjectById(o){return this.getObjectByProperty("id",o)}getObjectByName(o){return this.getObjectByProperty("name",o)}getObjectByProperty(o,h){if(this[o]===h)return this;for(let d=0,x=this.children.length;d<x;d++){let S=this.children[d].getObjectByProperty(o,h);if(S!==void 0)return S}return}getObjectsByProperty(o,h,d=[]){if(this[o]===h)d.push(this);let x=this.children;for(let v=0,S=x.length;v<S;v++)x[v].getObjectsByProperty(o,h,d);return d}getWorldPosition(o){return this.updateWorldMatrix(!0,!1),o.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(o){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,o,_f),o}getWorldScale(o){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,xf,o),o}getWorldDirection(o){this.updateWorldMatrix(!0,!1);let h=this.matrixWorld.elements;return o.set(h[8],h[9],h[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(o){o(this);let h=this.children;for(let d=0,x=h.length;d<x;d++)h[d].traverse(o)}traverseVisible(o){if(this.visible===!1)return;o(this);let h=this.children;for(let d=0,x=h.length;d<x;d++)h[d].traverseVisible(o)}traverseAncestors(o){let h=this.parent;if(h!==null)o(h),h.traverseAncestors(o)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let o=this.pivot;if(o!==null){let{x:h,y:d,z:x}=o,v=this.matrix.elements;v[12]+=h-v[0]*h-v[4]*d-v[8]*x,v[13]+=d-v[1]*h-v[5]*d-v[9]*x,v[14]+=x-v[2]*h-v[6]*d-v[10]*x}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(o){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||o){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,o=!0}let h=this.children;for(let d=0,x=h.length;d<x;d++)h[d].updateMatrixWorld(o)}updateWorldMatrix(o,h,d=!1){let x=this.parent;if(o===!0&&x!==null)x.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||d){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,d=!0}if(h===!0){let v=this.children;for(let S=0,P=v.length;S<P;S++)v[S].updateWorldMatrix(!1,!0,d)}}toJSON(o){let h=o===void 0||typeof o==="string",d={};if(h)o={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},d.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let x={};if(x.uuid=this.uuid,x.type=this.type,x.name=this.name,x.castShadow=this.castShadow,x.receiveShadow=this.receiveShadow,x.visible=this.visible,x.frustumCulled=this.frustumCulled,x.renderOrder=this.renderOrder,x.static=this.static,x.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)x.userData=this.userData;if(x.layers=this.layers.mask,x.matrix=this.matrix.toArray(),x.up=this.up.toArray(),this.pivot!==null)x.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)x.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)x.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(x.type="InstancedMesh",x.count=this.count,x.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)x.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(x.type="BatchedMesh",x.perObjectFrustumCulled=this.perObjectFrustumCulled,x.sortObjects=this.sortObjects,x.drawRanges=this._drawRanges,x.reservedRanges=this._reservedRanges,x.geometryInfo=this._geometryInfo.map((P)=>({...P,boundingBox:P.boundingBox?P.boundingBox.toJSON():void 0,boundingSphere:P.boundingSphere?P.boundingSphere.toJSON():void 0})),x.instanceInfo=this._instanceInfo.map((P)=>({...P})),x.availableInstanceIds=this._availableInstanceIds.slice(),x.availableGeometryIds=this._availableGeometryIds.slice(),x.nextIndexStart=this._nextIndexStart,x.nextVertexStart=this._nextVertexStart,x.geometryCount=this._geometryCount,x.maxInstanceCount=this._maxInstanceCount,x.maxVertexCount=this._maxVertexCount,x.maxIndexCount=this._maxIndexCount,x.geometryInitialized=this._geometryInitialized,x.matricesTexture=this._matricesTexture.toJSON(o),x.indirectTexture=this._indirectTexture.toJSON(o),this._colorsTexture!==null)x.colorsTexture=this._colorsTexture.toJSON(o);if(this.boundingSphere!==null)x.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)x.boundingBox=this.boundingBox.toJSON()}function v(P,D){if(P[D.uuid]===void 0)P[D.uuid]=D.toJSON(o);return D.uuid}if(this.isScene){if(this.background){if(this.background.isColor)x.background=this.background.toJSON();else if(this.background.isTexture)x.background=this.background.toJSON(o).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)x.environment=this.environment.toJSON(o).uuid}else if(this.isMesh||this.isLine||this.isPoints){x.geometry=v(o.geometries,this.geometry);let P=this.geometry.parameters;if(P!==void 0&&P.shapes!==void 0){let D=P.shapes;if(Array.isArray(D))for(let N=0,F=D.length;N<F;N++){let U=D[N];v(o.shapes,U)}else v(o.shapes,D)}}if(this.isSkinnedMesh){if(x.bindMode=this.bindMode,x.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)v(o.skeletons,this.skeleton),x.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let P=[];for(let D=0,N=this.material.length;D<N;D++)P.push(v(o.materials,this.material[D]));x.material=P}else x.material=v(o.materials,this.material);if(this.children.length>0){x.children=[];for(let P=0;P<this.children.length;P++)x.children.push(this.children[P].toJSON(o).object)}if(this.animations.length>0){x.animations=[];for(let P=0;P<this.animations.length;P++){let D=this.animations[P];x.animations.push(v(o.animations,D))}}if(h){let P=S(o.geometries),D=S(o.materials),N=S(o.textures),F=S(o.images),U=S(o.shapes),O=S(o.skeletons),B=S(o.animations),z=S(o.nodes);if(P.length>0)d.geometries=P;if(D.length>0)d.materials=D;if(N.length>0)d.textures=N;if(F.length>0)d.images=F;if(U.length>0)d.shapes=U;if(O.length>0)d.skeletons=O;if(B.length>0)d.animations=B;if(z.length>0)d.nodes=z}return d.object=x,d;function S(P){let D=[];for(let N in P){let F=P[N];delete F.metadata,D.push(F)}return D}}clone(o){return new this.constructor().copy(this,o)}copy(o,h=!0){if(this.name=o.name,this.up.copy(o.up),this.position.copy(o.position),this.rotation.order=o.rotation.order,this.quaternion.copy(o.quaternion),this.scale.copy(o.scale),this.pivot=o.pivot!==null?o.pivot.clone():null,this.matrix.copy(o.matrix),this.matrixWorld.copy(o.matrixWorld),this.matrixAutoUpdate=o.matrixAutoUpdate,this.matrixWorldAutoUpdate=o.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=o.matrixWorldNeedsUpdate,this.layers.mask=o.layers.mask,this.visible=o.visible,this.castShadow=o.castShadow,this.receiveShadow=o.receiveShadow,this.frustumCulled=o.frustumCulled,this.renderOrder=o.renderOrder,this.static=o.static,this.animations=o.animations.slice(),this.userData=JSON.parse(JSON.stringify(o.userData)),h===!0)for(let d=0;d<o.children.length;d++){let x=o.children[d];this.add(x.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}kn.DEFAULT_UP=new ye(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bi extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}var yf={type:"move"};class Jr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ye,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ye;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ye,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ye,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(o){if(this._targetRay!==null)this._targetRay.dispatchEvent(o);if(this._grip!==null)this._grip.dispatchEvent(o);if(this._hand!==null)this._hand.dispatchEvent(o);return this}connect(o){if(o&&o.hand){let h=this._hand;if(h)for(let d of o.hand.values())this._getHandJoint(h,d)}return this.dispatchEvent({type:"connected",data:o}),this}disconnect(o){if(this.dispatchEvent({type:"disconnected",data:o}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(o,h,d){let x=null,v=null,S=null,P=this._targetRay,D=this._grip,N=this._hand;if(o&&h.session.visibilityState!=="visible-blurred"){if(N&&o.hand){S=!0;for(let W of o.hand.values()){let X=h.getJointPose(W,d),k=this._getHandJoint(N,W);if(X!==null)k.matrix.fromArray(X.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.matrixWorldNeedsUpdate=!0,k.jointRadius=X.radius;k.visible=X!==null}let F=N.joints["index-finger-tip"],U=N.joints["thumb-tip"],O=F.position.distanceTo(U.position),B=.02,z=.005;if(N.inputState.pinching&&O>B+z)N.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:o.handedness,target:this});else if(!N.inputState.pinching&&O<=B-z)N.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:o.handedness,target:this})}else if(D!==null&&o.gripSpace){if(v=h.getPose(o.gripSpace,d),v!==null){if(D.matrix.fromArray(v.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.matrixWorldNeedsUpdate=!0,v.linearVelocity)D.hasLinearVelocity=!0,D.linearVelocity.copy(v.linearVelocity);else D.hasLinearVelocity=!1;if(v.angularVelocity)D.hasAngularVelocity=!0,D.angularVelocity.copy(v.angularVelocity);else D.hasAngularVelocity=!1;if(D.eventsEnabled)D.dispatchEvent({type:"gripUpdated",data:o,target:this})}}if(P!==null){if(x=h.getPose(o.targetRaySpace,d),x===null&&v!==null)x=v;if(x!==null){if(P.matrix.fromArray(x.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.matrixWorldNeedsUpdate=!0,x.linearVelocity)P.hasLinearVelocity=!0,P.linearVelocity.copy(x.linearVelocity);else P.hasLinearVelocity=!1;if(x.angularVelocity)P.hasAngularVelocity=!0,P.angularVelocity.copy(x.angularVelocity);else P.hasAngularVelocity=!1;this.dispatchEvent(yf)}}}if(P!==null)P.visible=x!==null;if(D!==null)D.visible=v!==null;if(N!==null)N.visible=S!==null;return this}_getHandJoint(o,h){if(o.joints[h.jointName]===void 0){let d=new bi;d.matrixAutoUpdate=!1,d.visible=!1,o.joints[h.jointName]=d,o.add(d)}return o.joints[h.jointName]}}var Gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Go(o,h,d){if(d<0)d+=1;if(d>1)d-=1;if(d<.16666666666666666)return o+(h-o)*6*d;if(d<.5)return h;if(d<.6666666666666666)return o+(h-o)*6*(.6666666666666666-d);return o}class $t{constructor(o,h,d){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(o,h,d)}set(o,h,d){if(h===void 0&&d===void 0){let x=o;if(x&&x.isColor)this.copy(x);else if(typeof x==="number")this.setHex(x);else if(typeof x==="string")this.setStyle(x)}else this.setRGB(o,h,d);return this}setScalar(o){return this.r=o,this.g=o,this.b=o,this}setHex(o,h="srgb"){return o=Math.floor(o),this.r=(o>>16&255)/255,this.g=(o>>8&255)/255,this.b=(o&255)/255,tn.colorSpaceToWorking(this,h),this}setRGB(o,h,d,x=tn.workingColorSpace){return this.r=o,this.g=h,this.b=d,tn.colorSpaceToWorking(this,x),this}setHSL(o,h,d,x=tn.workingColorSpace){if(o=lf(o,1),h=Qt(h,0,1),d=Qt(d,0,1),h===0)this.r=this.g=this.b=d;else{let v=d<=.5?d*(1+h):d+h-d*h,S=2*d-v;this.r=Go(S,v,o+.3333333333333333),this.g=Go(S,v,o),this.b=Go(S,v,o-.3333333333333333)}return tn.colorSpaceToWorking(this,x),this}setStyle(o,h="srgb"){function d(v){if(v===void 0)return;if(parseFloat(v)<1)Ft("Color: Alpha component of "+o+" will be ignored.")}let x;if(x=/^(\w+)\(([^\)]*)\)/.exec(o)){let v,S=x[1],P=x[2];switch(S){case"rgb":case"rgba":if(v=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(P))return d(v[4]),this.setRGB(Math.min(255,parseInt(v[1],10))/255,Math.min(255,parseInt(v[2],10))/255,Math.min(255,parseInt(v[3],10))/255,h);if(v=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(P))return d(v[4]),this.setRGB(Math.min(100,parseFloat(v[1]))/100,Math.min(100,parseFloat(v[2]))/100,Math.min(100,parseFloat(v[3]))/100,h);break;case"hsl":case"hsla":if(v=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(P))return d(v[4]),this.setHSL(parseFloat(v[1])/360,parseFloat(v[2])/100,parseFloat(v[3])/100,h);break;default:Ft("Color: Unknown color model "+o)}}else if(x=/^\#([A-Fa-f\d]+)$/.exec(o)){let v=x[1],S=v.length;if(S===3)return this.setRGB(parseInt(v.charAt(0),16)/15,parseInt(v.charAt(1),16)/15,parseInt(v.charAt(2),16)/15,h);else if(S===6)return this.setHex(parseInt(v,16),h);else Ft("Color: Invalid hex color "+o)}else if(o&&o.length>0)return this.setColorName(o,h);return this}setColorName(o,h="srgb"){let d=Gu[o.toLowerCase()];if(d!==void 0)this.setHex(d,h);else Ft("Color: Unknown color "+o);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(o){return this.r=o.r,this.g=o.g,this.b=o.b,this}copySRGBToLinear(o){return this.r=ns(o.r),this.g=ns(o.g),this.b=ns(o.b),this}copyLinearToSRGB(o){return this.r=ur(o.r),this.g=ur(o.g),this.b=ur(o.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(o="srgb"){return tn.workingToColorSpace(qn.copy(this),o),Math.round(Qt(qn.r*255,0,255))*65536+Math.round(Qt(qn.g*255,0,255))*256+Math.round(Qt(qn.b*255,0,255))}getHexString(o="srgb"){return("000000"+this.getHex(o).toString(16)).slice(-6)}getHSL(o,h=tn.workingColorSpace){tn.workingToColorSpace(qn.copy(this),h);let{r:d,g:x,b:v}=qn,S=Math.max(d,x,v),P=Math.min(d,x,v),D,N,F=(P+S)/2;if(P===S)D=0,N=0;else{let U=S-P;switch(N=F<=.5?U/(S+P):U/(2-S-P),S){case d:D=(x-v)/U+(x<v?6:0);break;case x:D=(v-d)/U+2;break;case v:D=(d-x)/U+4;break}D/=6}return o.h=D,o.s=N,o.l=F,o}getRGB(o,h=tn.workingColorSpace){return tn.workingToColorSpace(qn.copy(this),h),o.r=qn.r,o.g=qn.g,o.b=qn.b,o}getStyle(o="srgb"){tn.workingToColorSpace(qn.copy(this),o);let{r:h,g:d,b:x}=qn;if(o!=="srgb")return`color(${o} ${h.toFixed(3)} ${d.toFixed(3)} ${x.toFixed(3)})`;return`rgb(${Math.round(h*255)},${Math.round(d*255)},${Math.round(x*255)})`}offsetHSL(o,h,d){return this.getHSL(ms),this.setHSL(ms.h+o,ms.s+h,ms.l+d)}add(o){return this.r+=o.r,this.g+=o.g,this.b+=o.b,this}addColors(o,h){return this.r=o.r+h.r,this.g=o.g+h.g,this.b=o.b+h.b,this}addScalar(o){return this.r+=o,this.g+=o,this.b+=o,this}sub(o){return this.r=Math.max(0,this.r-o.r),this.g=Math.max(0,this.g-o.g),this.b=Math.max(0,this.b-o.b),this}multiply(o){return this.r*=o.r,this.g*=o.g,this.b*=o.b,this}multiplyScalar(o){return this.r*=o,this.g*=o,this.b*=o,this}lerp(o,h){return this.r+=(o.r-this.r)*h,this.g+=(o.g-this.g)*h,this.b+=(o.b-this.b)*h,this}lerpColors(o,h,d){return this.r=o.r+(h.r-o.r)*d,this.g=o.g+(h.g-o.g)*d,this.b=o.b+(h.b-o.b)*d,this}lerpHSL(o,h){this.getHSL(ms),o.getHSL(_a);let d=Uo(ms.h,_a.h,h),x=Uo(ms.s,_a.s,h),v=Uo(ms.l,_a.l,h);return this.setHSL(d,x,v),this}setFromVector3(o){return this.r=o.x,this.g=o.y,this.b=o.z,this}applyMatrix3(o){let h=this.r,d=this.g,x=this.b,v=o.elements;return this.r=v[0]*h+v[3]*d+v[6]*x,this.g=v[1]*h+v[4]*d+v[7]*x,this.b=v[2]*h+v[5]*d+v[8]*x,this}equals(o){return o.r===this.r&&o.g===this.g&&o.b===this.b}fromArray(o,h=0){return this.r=o[h],this.g=o[h+1],this.b=o[h+2],this}toArray(o=[],h=0){return o[h]=this.r,o[h+1]=this.g,o[h+2]=this.b,o}fromBufferAttribute(o,h){return this.r=o.getX(h),this.g=o.getY(h),this.b=o.getZ(h),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var qn=new $t;$t.NAMES=Gu;class Ja extends kn{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(o,h){return super.copy(o,h),this.background=o.background!==null?o.background.clone():null,this.environment=o.environment!==null?o.environment.clone():null,this.fog=o.fog!==null?o.fog.clone():null,this.backgroundBlurriness=o.backgroundBlurriness,this.backgroundIntensity=o.backgroundIntensity,this.backgroundRotation.copy(o.backgroundRotation),this.environmentIntensity=o.environmentIntensity,this.environmentRotation.copy(o.environmentRotation),this.overrideMaterial=o.overrideMaterial!==null?o.overrideMaterial.clone():null,this.matrixAutoUpdate=o.matrixAutoUpdate,this}toJSON(o){let h=super.toJSON(o);if(this.fog!==null)h.object.fog=this.fog.toJSON();return h.object.backgroundBlurriness=this.backgroundBlurriness,h.object.backgroundIntensity=this.backgroundIntensity,h.object.backgroundRotation=this.backgroundRotation.toArray(),h.object.environmentIntensity=this.environmentIntensity,h.object.environmentRotation=this.environmentRotation.toArray(),h}}var Si=new ye,Qi=new ye,Wo=new ye,ji=new ye,nr=new ye,ir=new ye,Mh=new ye,Vo=new ye,Xo=new ye,$o=new ye,qo=new wn,Yo=new wn,Zo=new wn;class hi{constructor(o=new ye,h=new ye,d=new ye){this.a=o,this.b=h,this.c=d}static getNormal(o,h,d,x){x.subVectors(d,h),Si.subVectors(o,h),x.cross(Si);let v=x.lengthSq();if(v>0)return x.multiplyScalar(1/Math.sqrt(v));return x.set(0,0,0)}static getBarycoord(o,h,d,x,v){Si.subVectors(x,h),Qi.subVectors(d,h),Wo.subVectors(o,h);let S=Si.dot(Si),P=Si.dot(Qi),D=Si.dot(Wo),N=Qi.dot(Qi),F=Qi.dot(Wo),U=S*N-P*P;if(U===0)return v.set(0,0,0),null;let O=1/U,B=(N*D-P*F)*O,z=(S*F-P*D)*O;return v.set(1-B-z,z,B)}static containsPoint(o,h,d,x){if(this.getBarycoord(o,h,d,x,ji)===null)return!1;return ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(o,h,d,x,v,S,P,D){if(this.getBarycoord(o,h,d,x,ji)===null){if(D.x=0,D.y=0,"z"in D)D.z=0;if("w"in D)D.w=0;return null}return D.setScalar(0),D.addScaledVector(v,ji.x),D.addScaledVector(S,ji.y),D.addScaledVector(P,ji.z),D}static getInterpolatedAttribute(o,h,d,x,v,S){return qo.setScalar(0),Yo.setScalar(0),Zo.setScalar(0),qo.fromBufferAttribute(o,h),Yo.fromBufferAttribute(o,d),Zo.fromBufferAttribute(o,x),S.setScalar(0),S.addScaledVector(qo,v.x),S.addScaledVector(Yo,v.y),S.addScaledVector(Zo,v.z),S}static isFrontFacing(o,h,d,x){return Si.subVectors(d,h),Qi.subVectors(o,h),Si.cross(Qi).dot(x)<0}set(o,h,d){return this.a.copy(o),this.b.copy(h),this.c.copy(d),this}setFromPointsAndIndices(o,h,d,x){return this.a.copy(o[h]),this.b.copy(o[d]),this.c.copy(o[x]),this}setFromAttributeAndIndices(o,h,d,x){return this.a.fromBufferAttribute(o,h),this.b.fromBufferAttribute(o,d),this.c.fromBufferAttribute(o,x),this}clone(){return new this.constructor().copy(this)}copy(o){return this.a.copy(o.a),this.b.copy(o.b),this.c.copy(o.c),this}getArea(){return Si.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Si.cross(Qi).length()*.5}getMidpoint(o){return o.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(o){return hi.getNormal(this.a,this.b,this.c,o)}getPlane(o){return o.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(o,h){return hi.getBarycoord(o,this.a,this.b,this.c,h)}getInterpolation(o,h,d,x,v){return hi.getInterpolation(o,this.a,this.b,this.c,h,d,x,v)}containsPoint(o){return hi.containsPoint(o,this.a,this.b,this.c)}isFrontFacing(o){return hi.isFrontFacing(this.a,this.b,this.c,o)}intersectsBox(o){return o.intersectsTriangle(this)}closestPointToPoint(o,h){let d=this.a,x=this.b,v=this.c,S,P;nr.subVectors(x,d),ir.subVectors(v,d),Vo.subVectors(o,d);let D=nr.dot(Vo),N=ir.dot(Vo);if(D<=0&&N<=0)return h.copy(d);Xo.subVectors(o,x);let F=nr.dot(Xo),U=ir.dot(Xo);if(F>=0&&U<=F)return h.copy(x);let O=D*U-F*N;if(O<=0&&D>=0&&F<=0&&D-F>0)return S=D/(D-F),h.copy(d).addScaledVector(nr,S);$o.subVectors(o,v);let B=nr.dot($o),z=ir.dot($o);if(z>=0&&B<=z)return h.copy(v);let W=B*N-D*z;if(W<=0&&N>=0&&z<=0)return P=N/(N-z),h.copy(d).addScaledVector(ir,P);let X=F*z-B*U;if(X<=0&&U-F>=0&&B-z>=0)return Mh.subVectors(v,x),P=(U-F)/(U-F+(B-z)),h.copy(x).addScaledVector(Mh,P);let k=1/(X+W+O);return S=W*k,P=O*k,h.copy(d).addScaledVector(nr,S).addScaledVector(ir,P)}equals(o){return o.a.equals(this.a)&&o.b.equals(this.b)&&o.c.equals(this.c)}}class ks{constructor(o=new ye(1/0,1/0,1/0),h=new ye(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=o,this.max=h}set(o,h){return this.min.copy(o),this.max.copy(h),this}setFromArray(o){this.makeEmpty();for(let h=0,d=o.length;h<d;h+=3)this.expandByPoint(Mi.fromArray(o,h));return this}setFromBufferAttribute(o){this.makeEmpty();for(let h=0,d=o.count;h<d;h++)this.expandByPoint(Mi.fromBufferAttribute(o,h));return this}setFromPoints(o){this.makeEmpty();for(let h=0,d=o.length;h<d;h++)this.expandByPoint(o[h]);return this}setFromCenterAndSize(o,h){let d=Mi.copy(h).multiplyScalar(.5);return this.min.copy(o).sub(d),this.max.copy(o).add(d),this}setFromObject(o,h=!1){return this.makeEmpty(),this.expandByObject(o,h)}clone(){return new this.constructor().copy(this)}copy(o){return this.min.copy(o.min),this.max.copy(o.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(o){return this.isEmpty()?o.set(0,0,0):o.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(o){return this.isEmpty()?o.set(0,0,0):o.subVectors(this.max,this.min)}expandByPoint(o){return this.min.min(o),this.max.max(o),this}expandByVector(o){return this.min.sub(o),this.max.add(o),this}expandByScalar(o){return this.min.addScalar(-o),this.max.addScalar(o),this}expandByObject(o,h=!1){o.updateWorldMatrix(!1,!1);let d=o.geometry;if(d!==void 0){let v=d.getAttribute("position");if(h===!0&&v!==void 0&&o.isInstancedMesh!==!0&&o.isBatchedMesh!==!0)for(let S=0,P=v.count;S<P;S++){if(o.isMesh===!0)o.getVertexPosition(S,Mi);else Mi.fromBufferAttribute(v,S);Mi.applyMatrix4(o.matrixWorld),this.expandByPoint(Mi)}else{if(o.boundingBox!==void 0){if(o.boundingBox===null)o.computeBoundingBox();xa.copy(o.boundingBox)}else{if(d.boundingBox===null)d.computeBoundingBox();xa.copy(d.boundingBox)}xa.applyMatrix4(o.matrixWorld),this.union(xa)}}let x=o.children;for(let v=0,S=x.length;v<S;v++)this.expandByObject(x[v],h);return this}containsPoint(o){return o.x>=this.min.x&&o.x<=this.max.x&&o.y>=this.min.y&&o.y<=this.max.y&&o.z>=this.min.z&&o.z<=this.max.z}containsBox(o){return this.min.x<=o.min.x&&o.max.x<=this.max.x&&this.min.y<=o.min.y&&o.max.y<=this.max.y&&this.min.z<=o.min.z&&o.max.z<=this.max.z}getParameter(o,h){return h.set((o.x-this.min.x)/(this.max.x-this.min.x),(o.y-this.min.y)/(this.max.y-this.min.y),(o.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(o){return o.max.x>=this.min.x&&o.min.x<=this.max.x&&o.max.y>=this.min.y&&o.min.y<=this.max.y&&o.max.z>=this.min.z&&o.min.z<=this.max.z}intersectsSphere(o){return this.clampPoint(o.center,Mi),Mi.distanceToSquared(o.center)<=o.radius*o.radius}intersectsPlane(o){let h,d;if(o.normal.x>0)h=o.normal.x*this.min.x,d=o.normal.x*this.max.x;else h=o.normal.x*this.max.x,d=o.normal.x*this.min.x;if(o.normal.y>0)h+=o.normal.y*this.min.y,d+=o.normal.y*this.max.y;else h+=o.normal.y*this.max.y,d+=o.normal.y*this.min.y;if(o.normal.z>0)h+=o.normal.z*this.min.z,d+=o.normal.z*this.max.z;else h+=o.normal.z*this.max.z,d+=o.normal.z*this.min.z;return h<=-o.constant&&d>=-o.constant}intersectsTriangle(o){if(this.isEmpty())return!1;this.getCenter(Lr),va.subVectors(this.max,Lr),sr.subVectors(o.a,Lr),rr.subVectors(o.b,Lr),ar.subVectors(o.c,Lr),gs.subVectors(rr,sr),_s.subVectors(ar,rr),Is.subVectors(sr,ar);let h=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-Is.z,Is.y,gs.z,0,-gs.x,_s.z,0,-_s.x,Is.z,0,-Is.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-Is.y,Is.x,0];if(!Jo(h,sr,rr,ar,va))return!1;if(h=[1,0,0,0,1,0,0,0,1],!Jo(h,sr,rr,ar,va))return!1;return ya.crossVectors(gs,_s),h=[ya.x,ya.y,ya.z],Jo(h,sr,rr,ar,va)}clampPoint(o,h){return h.copy(o).clamp(this.min,this.max)}distanceToPoint(o){return this.clampPoint(o,Mi).distanceTo(o)}getBoundingSphere(o){if(this.isEmpty())o.makeEmpty();else this.getCenter(o.center),o.radius=this.getSize(Mi).length()*.5;return o}intersect(o){if(this.min.max(o.min),this.max.min(o.max),this.isEmpty())this.makeEmpty();return this}union(o){return this.min.min(o.min),this.max.max(o.max),this}applyMatrix4(o){if(this.isEmpty())return this;return es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(o),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(o),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(o),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(o),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(o),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(o),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(o),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(o),this.setFromPoints(es),this}translate(o){return this.min.add(o),this.max.add(o),this}equals(o){return o.min.equals(this.min)&&o.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(o){return this.min.fromArray(o.min),this.max.fromArray(o.max),this}}var es=[new ye,new ye,new ye,new ye,new ye,new ye,new ye,new ye],Mi=new ye,xa=new ks,sr=new ye,rr=new ye,ar=new ye,gs=new ye,_s=new ye,Is=new ye,Lr=new ye,va=new ye,ya=new ye,Ps=new ye;function Jo(o,h,d,x,v){for(let S=0,P=o.length-3;S<=P;S+=3){Ps.fromArray(o,S);let D=v.x*Math.abs(Ps.x)+v.y*Math.abs(Ps.y)+v.z*Math.abs(Ps.z),N=h.dot(Ps),F=d.dot(Ps),U=x.dot(Ps);if(Math.max(-Math.max(N,F,U),Math.min(N,F,U))>D)return!1}return!0}var Dn=new ye,Sa=new st,Sf=0;class Ei extends as{constructor(o,h,d=!1){if(super(),Array.isArray(o))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sf++}),this.name="",this.array=o,this.itemSize=h,this.count=o!==void 0?o.length/h:0,this.normalized=d,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=o!==void 0?dc(o):void 0}onUploadCallback(){}set needsUpdate(o){if(o===!0)this.version++}setUsage(o){return this.usage=o,this}addUpdateRange(o,h){this.updateRanges.push({start:o,count:h})}clearUpdateRanges(){this.updateRanges.length=0}copy(o){return this.name=o.name,this.array=new o.array.constructor(o.array),this.itemSize=o.itemSize,this.count=o.count,this.normalized=o.normalized,this.usage=o.usage,this.gpuType=o.gpuType,this._normalizationScale=o._normalizationScale,this}copyAt(o,h,d){o*=this.itemSize,d*=h.itemSize;for(let x=0,v=this.itemSize;x<v;x++)this.array[o+x]=h.array[d+x];return this}copyArray(o){return this.array.set(o),this}applyMatrix3(o){if(this.itemSize===2)for(let h=0,d=this.count;h<d;h++)Sa.fromBufferAttribute(this,h),Sa.applyMatrix3(o),this.setXY(h,Sa.x,Sa.y);else if(this.itemSize===3)for(let h=0,d=this.count;h<d;h++)Dn.fromBufferAttribute(this,h),Dn.applyMatrix3(o),this.setXYZ(h,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(o){for(let h=0,d=this.count;h<d;h++)Dn.fromBufferAttribute(this,h),Dn.applyMatrix4(o),this.setXYZ(h,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(o){for(let h=0,d=this.count;h<d;h++)Dn.fromBufferAttribute(this,h),Dn.applyNormalMatrix(o),this.setXYZ(h,Dn.x,Dn.y,Dn.z);return this}transformDirection(o){for(let h=0,d=this.count;h<d;h++)Dn.fromBufferAttribute(this,h),Dn.transformDirection(o),this.setXYZ(h,Dn.x,Dn.y,Dn.z);return this}set(o,h=0){return this.array.set(o,h),this}getComponent(o,h){let d=this.array[o*this.itemSize+h];if(this.normalized)d=this._denormalize(d);return d}setComponent(o,h,d){if(this.normalized)d=this._normalize(d);return this.array[o*this.itemSize+h]=d,this}getX(o){let h=this.array[o*this.itemSize];if(this.normalized)h=this._denormalize(h);return h}setX(o,h){if(this.normalized)h=this._normalize(h);return this.array[o*this.itemSize]=h,this}getY(o){let h=this.array[o*this.itemSize+1];if(this.normalized)h=this._denormalize(h);return h}setY(o,h){if(this.normalized)h=this._normalize(h);return this.array[o*this.itemSize+1]=h,this}getZ(o){let h=this.array[o*this.itemSize+2];if(this.normalized)h=this._denormalize(h);return h}setZ(o,h){if(this.normalized)h=this._normalize(h);return this.array[o*this.itemSize+2]=h,this}getW(o){let h=this.array[o*this.itemSize+3];if(this.normalized)h=this._denormalize(h);return h}setW(o,h){if(this.normalized)h=this._normalize(h);return this.array[o*this.itemSize+3]=h,this}setXY(o,h,d){if(o*=this.itemSize,this.normalized)h=this._normalize(h),d=this._normalize(d);return this.array[o+0]=h,this.array[o+1]=d,this}setXYZ(o,h,d,x){if(o*=this.itemSize,this.normalized)h=this._normalize(h),d=this._normalize(d),x=this._normalize(x);return this.array[o+0]=h,this.array[o+1]=d,this.array[o+2]=x,this}setXYZW(o,h,d,x,v){if(o*=this.itemSize,this.normalized)h=this._normalize(h),d=this._normalize(d),x=this._normalize(x),v=this._normalize(v);return this.array[o+0]=h,this.array[o+1]=d,this.array[o+2]=x,this.array[o+3]=v,this}onUpload(o){return this.onUploadCallback=o,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let o={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return o.name=this.name,o.usage=this.usage,o.gpuType=this.gpuType,o}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(o){let h=this._normalizationScale;return h!==void 0?Math.max(o/h,-1):cf(o,this.array)}_normalize(o){let h=this._normalizationScale;return h!==void 0?Math.round(o*h):hf(o,this.array)}}class Ka extends Ei{constructor(o,h,d){super(new Uint16Array(o),h,d)}}class Qa extends Ei{constructor(o,h,d){super(new Uint32Array(o),h,d)}}class An extends Ei{constructor(o,h,d){super(new Float32Array(o),h,d)}}var Mf=new ks,Dr=new ye,Ko=new ye;class Kr{constructor(o=new ye,h=-1){this.isSphere=!0,this.center=o,this.radius=h}set(o,h){return this.center.copy(o),this.radius=h,this}setFromPoints(o,h){let d=this.center;if(h!==void 0)d.copy(h);else Mf.setFromPoints(o).getCenter(d);let x=0;for(let v=0,S=o.length;v<S;v++)x=Math.max(x,d.distanceToSquared(o[v]));return this.radius=Math.sqrt(x),this}copy(o){return this.center.copy(o.center),this.radius=o.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(o){return o.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(o){return o.distanceTo(this.center)-this.radius}intersectsSphere(o){let h=this.radius+o.radius;return o.center.distanceToSquared(this.center)<=h*h}intersectsBox(o){return o.intersectsSphere(this)}intersectsPlane(o){return Math.abs(o.distanceToPoint(this.center))<=this.radius}clampPoint(o,h){let d=this.center.distanceToSquared(o);if(h.copy(o),d>this.radius*this.radius)h.sub(this.center).normalize(),h.multiplyScalar(this.radius).add(this.center);return h}getBoundingBox(o){if(this.isEmpty())return o.makeEmpty(),o;return o.set(this.center,this.center),o.expandByScalar(this.radius),o}applyMatrix4(o){return this.center.applyMatrix4(o),this.radius=this.radius*o.getMaxScaleOnAxis(),this}translate(o){return this.center.add(o),this}expandByPoint(o){if(this.isEmpty())return this.center.copy(o),this.radius=0,this;Dr.subVectors(o,this.center);let h=Dr.lengthSq();if(h>this.radius*this.radius){let d=Math.sqrt(h),x=(d-this.radius)*.5;this.center.addScaledVector(Dr,x/d),this.radius+=x}return this}union(o){if(o.isEmpty())return this;if(this.isEmpty())return this.copy(o),this;if(this.center.equals(o.center)===!0)this.radius=Math.max(this.radius,o.radius);else Ko.subVectors(o.center,this.center).setLength(o.radius),this.expandByPoint(Dr.copy(o.center).add(Ko)),this.expandByPoint(Dr.copy(o.center).sub(Ko));return this}equals(o){return o.center.equals(this.center)&&o.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(o){return this.radius=o.radius,this.center.fromArray(o.center),this}}var bf=0,ci=new _n,Qo=new kn,or=new ye,ai=new ks,Nr=new ks,zn=new ye;class fi extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(o){if(Array.isArray(o))this.index=new(af(o)?Qa:Ka)(o,1);else this.index=o;return this}setIndirect(o,h=0){return this.indirect=o,this.indirectOffset=h,this}getIndirect(){return this.indirect}getAttribute(o){return this.attributes[o]}setAttribute(o,h){return this.attributes[o]=h,this}deleteAttribute(o){return delete this.attributes[o],this}hasAttribute(o){return this.attributes[o]!==void 0}addGroup(o,h,d=0){this.groups.push({start:o,count:h,materialIndex:d})}clearGroups(){this.groups=[]}setDrawRange(o,h){this.drawRange.start=o,this.drawRange.count=h}applyMatrix4(o){let h=this.attributes.position;if(h!==void 0)h.applyMatrix4(o),h.needsUpdate=!0;let d=this.attributes.normal;if(d!==void 0){let v=new Ht().getNormalMatrix(o);d.applyNormalMatrix(v),d.needsUpdate=!0}let x=this.attributes.tangent;if(x!==void 0)x.transformDirection(o),x.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(o){return ci.makeRotationFromQuaternion(o),this.applyMatrix4(ci),this}rotateX(o){return ci.makeRotationX(o),this.applyMatrix4(ci),this}rotateY(o){return ci.makeRotationY(o),this.applyMatrix4(ci),this}rotateZ(o){return ci.makeRotationZ(o),this.applyMatrix4(ci),this}translate(o,h,d){return ci.makeTranslation(o,h,d),this.applyMatrix4(ci),this}scale(o,h,d){return ci.makeScale(o,h,d),this.applyMatrix4(ci),this}lookAt(o){return Qo.lookAt(o),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(o){let h=this.getAttribute("position");if(h===void 0){let d=[];for(let x=0,v=o.length;x<v;x++){let S=o[x];d.push(S.x,S.y,S.z||0)}this.setAttribute("position",new An(d,3))}else{let d=Math.min(o.length,h.count);for(let x=0;x<d;x++){let v=o[x];h.setXYZ(x,v.x,v.y,v.z||0)}if(o.length>h.count)Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");h.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ks;let o=this.attributes.position,h=this.morphAttributes.position;if(o&&o.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ye(-1/0,-1/0,-1/0),new ye(1/0,1/0,1/0));return}if(o!==void 0){if(this.boundingBox.setFromBufferAttribute(o),h)for(let d=0,x=h.length;d<x;d++){let v=h[d];if(ai.setFromBufferAttribute(v),this.morphTargetsRelative)zn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(zn);else this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Kr;let o=this.attributes.position,h=this.morphAttributes.position;if(o&&o.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ye,1/0);return}if(o){let d=this.boundingSphere.center;if(ai.setFromBufferAttribute(o),h)for(let v=0,S=h.length;v<S;v++){let P=h[v];if(Nr.setFromBufferAttribute(P),this.morphTargetsRelative)zn.addVectors(ai.min,Nr.min),ai.expandByPoint(zn),zn.addVectors(ai.max,Nr.max),ai.expandByPoint(zn);else ai.expandByPoint(Nr.min),ai.expandByPoint(Nr.max)}ai.getCenter(d);let x=0;for(let v=0,S=o.count;v<S;v++)zn.fromBufferAttribute(o,v),x=Math.max(x,d.distanceToSquared(zn));if(h)for(let v=0,S=h.length;v<S;v++){let P=h[v],D=this.morphTargetsRelative;for(let N=0,F=P.count;N<F;N++){if(zn.fromBufferAttribute(P,N),D)or.fromBufferAttribute(o,N),zn.add(or);x=Math.max(x,d.distanceToSquared(zn))}}if(this.boundingSphere.radius=Math.sqrt(x),isNaN(this.boundingSphere.radius))Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let o=this.index,h=this.attributes;if(o===null||h.position===void 0||h.normal===void 0||h.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:d,normal:x,uv:v}=h,S=this.getAttribute("tangent");if(S===void 0||S.count!==d.count)S=new Ei(new Float32Array(4*d.count),4),this.setAttribute("tangent",S);let P=[],D=[],N=new Uint8Array(d.count);for(let ne=0;ne<d.count;ne++)P[ne]=new ye,D[ne]=new ye;let F=new ye,U=new ye,O=new ye,B=new st,z=new st,W=new st,X=new ye,k=new ye;function H(ne,le,ue){N[ne]=N[le]=N[ue]=1,F.fromBufferAttribute(d,ne),U.fromBufferAttribute(d,le),O.fromBufferAttribute(d,ue),B.fromBufferAttribute(v,ne),z.fromBufferAttribute(v,le),W.fromBufferAttribute(v,ue),U.sub(F),O.sub(F),z.sub(B),W.sub(B);let he=1/(z.x*W.y-W.x*z.y);if(!isFinite(he))return;X.copy(U).multiplyScalar(W.y).addScaledVector(O,-z.y).multiplyScalar(he),k.copy(O).multiplyScalar(z.x).addScaledVector(U,-W.x).multiplyScalar(he),P[ne].add(X),P[le].add(X),P[ue].add(X),D[ne].add(k),D[le].add(k),D[ue].add(k)}let Y=this.groups;if(Y.length===0)Y=[{start:0,count:o.count}];for(let ne=0,le=Y.length;ne<le;++ne){let ue=Y[ne],{start:he,count:xe}=ue;for(let we=he,ce=he+xe;we<ce;we+=3)H(o.getX(we+0),o.getX(we+1),o.getX(we+2))}let q=new ye,V=new ye,ie=new ye,ae=new ye;function G(ne){ie.fromBufferAttribute(x,ne),ae.copy(ie);let le=P[ne];q.copy(le),q.sub(ie.multiplyScalar(ie.dot(le))).normalize(),V.crossVectors(ae,le);let he=V.dot(D[ne])<0?-1:1;S.setXYZW(ne,q.x,q.y,q.z,he)}for(let ne=0,le=d.count;ne<le;++ne)if(N[ne])G(ne);this._transformed=!0}computeVertexNormals(){let o=this.index,h=this.getAttribute("position");if(h!==void 0){let d=this.getAttribute("normal");if(d===void 0||d.count!==h.count)d=new Ei(new Float32Array(h.count*3),3),this.setAttribute("normal",d);else for(let O=0,B=d.count;O<B;O++)d.setXYZ(O,0,0,0);let x=new ye,v=new ye,S=new ye,P=new ye,D=new ye,N=new ye,F=new ye,U=new ye;if(o)for(let O=0,B=o.count;O<B;O+=3){let z=o.getX(O+0),W=o.getX(O+1),X=o.getX(O+2);x.fromBufferAttribute(h,z),v.fromBufferAttribute(h,W),S.fromBufferAttribute(h,X),F.subVectors(S,v),U.subVectors(x,v),F.cross(U),P.fromBufferAttribute(d,z),D.fromBufferAttribute(d,W),N.fromBufferAttribute(d,X),P.add(F),D.add(F),N.add(F),d.setXYZ(z,P.x,P.y,P.z),d.setXYZ(W,D.x,D.y,D.z),d.setXYZ(X,N.x,N.y,N.z)}else for(let O=0,B=h.count;O<B;O+=3)x.fromBufferAttribute(h,O+0),v.fromBufferAttribute(h,O+1),S.fromBufferAttribute(h,O+2),F.subVectors(S,v),U.subVectors(x,v),F.cross(U),d.setXYZ(O+0,F.x,F.y,F.z),d.setXYZ(O+1,F.x,F.y,F.z),d.setXYZ(O+2,F.x,F.y,F.z);this.normalizeNormals(),d.needsUpdate=!0}}normalizeNormals(){let o=this.attributes.normal;for(let h=0,d=o.count;h<d;h++)zn.fromBufferAttribute(o,h),zn.normalize(),o.setXYZ(h,zn.x,zn.y,zn.z)}toNonIndexed(){function o(P,D){let{array:N,itemSize:F,normalized:U}=P,O=new N.constructor(D.length*F),B=0,z=0;for(let W=0,X=D.length;W<X;W++){if(P.isInterleavedBufferAttribute)B=D[W]*P.data.stride+P.offset;else B=D[W]*F;for(let k=0;k<F;k++)O[z++]=N[B++]}return new Ei(O,F,U)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let h=new fi,d=this.index.array,x=this.attributes;for(let P in x){let D=x[P],N=o(D,d);h.setAttribute(P,N)}let v=this.morphAttributes;for(let P in v){let D=[],N=v[P];for(let F=0,U=N.length;F<U;F++){let O=N[F],B=o(O,d);D.push(B)}h.morphAttributes[P]=D}h.morphTargetsRelative=this.morphTargetsRelative;let S=this.groups;for(let P=0,D=S.length;P<D;P++){let N=S[P];h.addGroup(N.start,N.count,N.materialIndex)}return h}toJSON(){let o={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(o.uuid=this.uuid,o.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,o.name=this.name,Object.keys(this.userData).length>0)o.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let D=this.parameters;for(let N in D)if(D[N]!==void 0)o[N]=D[N];return o}o.data={attributes:{}};let h=this.index;if(h!==null)o.data.index={type:h.array.constructor.name,array:Array.prototype.slice.call(h.array)};let d=this.attributes;for(let D in d){let N=d[D];o.data.attributes[D]=N.toJSON(o.data)}let x={},v=!1;for(let D in this.morphAttributes){let N=this.morphAttributes[D],F=[];for(let U=0,O=N.length;U<O;U++){let B=N[U];F.push(B.toJSON(o.data))}if(F.length>0)x[D]=F,v=!0}if(v)o.data.morphAttributes=x,o.data.morphTargetsRelative=this.morphTargetsRelative;let S=this.groups;if(S.length>0)o.data.groups=JSON.parse(JSON.stringify(S));let P=this.boundingSphere;if(P!==null)o.data.boundingSphere=P.toJSON();return o}clone(){return new this.constructor().copy(this)}copy(o){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let h={};this.name=o.name;let d=o.index;if(d!==null)this.setIndex(d.clone());let x=o.attributes;for(let N in x){let F=x[N];this.setAttribute(N,F.clone(h))}let v=o.morphAttributes;for(let N in v){let F=[],U=v[N];for(let O=0,B=U.length;O<B;O++)F.push(U[O].clone(h));this.morphAttributes[N]=F}this.morphTargetsRelative=o.morphTargetsRelative;let S=o.groups;for(let N=0,F=S.length;N<F;N++){let U=S[N];this.addGroup(U.start,U.count,U.materialIndex)}let P=o.boundingBox;if(P!==null)this.boundingBox=P.clone();let D=o.boundingSphere;if(D!==null)this.boundingSphere=D.clone();return this.drawRange.start=o.drawRange.start,this.drawRange.count=o.drawRange.count,this.userData=o.userData,this._transformed=o._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var jo=new ye,Ef=new ye,Tf=new Ht;class Fi{constructor(o=new ye(1,0,0),h=0){this.isPlane=!0,this.normal=o,this.constant=h}set(o,h){return this.normal.copy(o),this.constant=h,this}setComponents(o,h,d,x){return this.normal.set(o,h,d),this.constant=x,this}setFromNormalAndCoplanarPoint(o,h){return this.normal.copy(o),this.constant=-h.dot(this.normal),this}setFromCoplanarPoints(o,h,d){let x=jo.subVectors(d,h).cross(Ef.subVectors(o,h)).normalize();return this.setFromNormalAndCoplanarPoint(x,o),this}copy(o){return this.normal.copy(o.normal),this.constant=o.constant,this}normalize(){let o=1/this.normal.length();return this.normal.multiplyScalar(o),this.constant*=o,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(o){return this.normal.dot(o)+this.constant}distanceToSphere(o){return this.distanceToPoint(o.center)-o.radius}projectPoint(o,h){return h.copy(o).addScaledVector(this.normal,-this.distanceToPoint(o))}intersectLine(o,h,d=!0){let x=o.delta(jo),v=this.normal.dot(x);if(v===0){if(this.distanceToPoint(o.start)===0)return h.copy(o.start);return null}let S=-(o.start.dot(this.normal)+this.constant)/v;if(d===!0&&(S<0||S>1))return null;return h.copy(o.start).addScaledVector(x,S)}intersectsLine(o){let h=this.distanceToPoint(o.start),d=this.distanceToPoint(o.end);return h<0&&d>0||d<0&&h>0}intersectsBox(o){return o.intersectsPlane(this)}intersectsSphere(o){return o.intersectsPlane(this)}coplanarPoint(o){return o.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(o,h){let d=h||Tf.getNormalMatrix(o),x=this.coplanarPoint(jo).applyMatrix4(o),v=this.normal.applyMatrix3(d).normalize();return this.constant=-x.dot(v),this}translate(o){return this.constant-=o.dot(this.normal),this}equals(o){return o.normal.equals(this.normal)&&o.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(o){return this.normal.fromArray(o.normal),this.constant=o.constant,this}}var wf=0;class bs extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(o){if(this._alphaTest>0!==o>0)this.version++;this._alphaTest=o}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(o){if(o===void 0)return;for(let h in o){let d=o[h];if(d===void 0){Ft(`Material: parameter '${h}' has value of undefined.`);continue}let x=this[h];if(x===void 0){Ft(`Material: '${h}' is not a property of THREE.${this.type}.`);continue}if(x&&x.isColor)x.set(d);else if(x&&x.isVector2&&(d&&d.isVector2)||x&&x.isEuler&&(d&&d.isEuler)||x&&x.isVector3&&(d&&d.isVector3))x.copy(d);else this[h]=d}}toJSON(o){let h=o===void 0||typeof o==="string";if(h)o={textures:{},images:{}};let d={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(d.uuid=this.uuid,d.type=this.type,d.blending=this.blending,d.side=this.side,d.shadowSide=this.shadowSide,d.vertexColors=this.vertexColors,d.opacity=this.opacity,d.transparent=this.transparent,d.blendSrc=this.blendSrc,d.blendDst=this.blendDst,d.blendEquation=this.blendEquation,d.blendSrcAlpha=this.blendSrcAlpha,d.blendDstAlpha=this.blendDstAlpha,d.blendEquationAlpha=this.blendEquationAlpha,d.blendColor=this.blendColor.getHex(),d.blendAlpha=this.blendAlpha,d.depthFunc=this.depthFunc,d.depthTest=this.depthTest,d.depthWrite=this.depthWrite,d.colorWrite=this.colorWrite,d.clipIntersection=this.clipIntersection,d.clipShadows=this.clipShadows,d.stencilWriteMask=this.stencilWriteMask,d.stencilFunc=this.stencilFunc,d.stencilRef=this.stencilRef,d.stencilFuncMask=this.stencilFuncMask,d.stencilFail=this.stencilFail,d.stencilZFail=this.stencilZFail,d.stencilZPass=this.stencilZPass,d.stencilWrite=this.stencilWrite,d.polygonOffset=this.polygonOffset,d.polygonOffsetFactor=this.polygonOffsetFactor,d.polygonOffsetUnits=this.polygonOffsetUnits,d.dithering=this.dithering,d.alphaTest=this.alphaTest,d.alphaHash=this.alphaHash,d.alphaToCoverage=this.alphaToCoverage,d.premultipliedAlpha=this.premultipliedAlpha,d.forceSinglePass=this.forceSinglePass,d.allowOverride=this.allowOverride,d.visible=this.visible,d.toneMapped=this.toneMapped,d.name=this.name,this.color&&this.color.isColor)d.color=this.color.getHex();if(this.roughness!==void 0)d.roughness=this.roughness;if(this.metalness!==void 0)d.metalness=this.metalness;if(this.sheen!==void 0)d.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)d.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)d.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)d.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)d.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)d.specular=this.specular.getHex();if(this.specularIntensity!==void 0)d.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)d.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)d.shininess=this.shininess;if(this.clearcoat!==void 0)d.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)d.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)d.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)d.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(o).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)d.clearcoatMap=this.clearcoatMap.toJSON(o).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)d.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(o).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)d.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(o).uuid,d.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)d.sheenColorMap=this.sheenColorMap.toJSON(o).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)d.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(o).uuid;if(this.dispersion!==void 0)d.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)d.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)d.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)d.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)d.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)d.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)d.iridescenceMap=this.iridescenceMap.toJSON(o).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)d.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(o).uuid;if(this.anisotropy!==void 0)d.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)d.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)d.anisotropyMap=this.anisotropyMap.toJSON(o).uuid;if(this.map&&this.map.isTexture)d.map=this.map.toJSON(o).uuid;if(this.matcap&&this.matcap.isTexture)d.matcap=this.matcap.toJSON(o).uuid;if(this.alphaMap&&this.alphaMap.isTexture)d.alphaMap=this.alphaMap.toJSON(o).uuid;if(this.lightMap&&this.lightMap.isTexture)d.lightMap=this.lightMap.toJSON(o).uuid,d.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)d.aoMap=this.aoMap.toJSON(o).uuid,d.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)d.bumpMap=this.bumpMap.toJSON(o).uuid,d.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)d.normalMap=this.normalMap.toJSON(o).uuid,d.normalMapType=this.normalMapType,d.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)d.displacementMap=this.displacementMap.toJSON(o).uuid,d.displacementScale=this.displacementScale,d.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)d.roughnessMap=this.roughnessMap.toJSON(o).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)d.metalnessMap=this.metalnessMap.toJSON(o).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)d.emissiveMap=this.emissiveMap.toJSON(o).uuid;if(this.specularMap&&this.specularMap.isTexture)d.specularMap=this.specularMap.toJSON(o).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)d.specularIntensityMap=this.specularIntensityMap.toJSON(o).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)d.specularColorMap=this.specularColorMap.toJSON(o).uuid;if(this.envMap&&this.envMap.isTexture){if(d.envMap=this.envMap.toJSON(o).uuid,this.combine!==void 0)d.combine=this.combine}if(this.envMapRotation!==void 0)d.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)d.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)d.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)d.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)d.gradientMap=this.gradientMap.toJSON(o).uuid;if(this.transmission!==void 0)d.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)d.transmissionMap=this.transmissionMap.toJSON(o).uuid;if(this.thickness!==void 0)d.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)d.thicknessMap=this.thicknessMap.toJSON(o).uuid;if(this.attenuationDistance!==void 0)d.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)d.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)d.size=this.size;if(this.sizeAttenuation!==void 0)d.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)d.clippingPlanes=this.clippingPlanes.map((v)=>v.toJSON());if(this.rotation!==void 0)d.rotation=this.rotation;if(this.depthPacking!==void 0)d.depthPacking=this.depthPacking;if(this.linewidth!==void 0)d.linewidth=this.linewidth;if(this.linecap!==void 0)d.linecap=this.linecap;if(this.linejoin!==void 0)d.linejoin=this.linejoin;if(this.dashSize!==void 0)d.dashSize=this.dashSize;if(this.gapSize!==void 0)d.gapSize=this.gapSize;if(this.scale!==void 0)d.scale=this.scale;if(this.wireframe!==void 0)d.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)d.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)d.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)d.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)d.flatShading=this.flatShading;if(this.fog!==void 0)d.fog=this.fog;if(Object.keys(this.userData).length>0)d.userData=this.userData;function x(v){let S=[];for(let P in v){let D=v[P];delete D.metadata,S.push(D)}return S}if(h){let v=x(o.textures),S=x(o.images);if(v.length>0)d.textures=v;if(S.length>0)d.images=S}return d}fromJSON(o,h){if(o.uuid!==void 0)this.uuid=o.uuid;if(o.name!==void 0)this.name=o.name;if(o.color!==void 0&&this.color!==void 0)this.color.setHex(o.color);if(o.roughness!==void 0)this.roughness=o.roughness;if(o.metalness!==void 0)this.metalness=o.metalness;if(o.sheen!==void 0)this.sheen=o.sheen;if(o.sheenColor!==void 0)this.sheenColor=new $t().setHex(o.sheenColor);if(o.sheenRoughness!==void 0)this.sheenRoughness=o.sheenRoughness;if(o.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(o.emissive);if(o.specular!==void 0&&this.specular!==void 0)this.specular.setHex(o.specular);if(o.specularIntensity!==void 0)this.specularIntensity=o.specularIntensity;if(o.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(o.specularColor);if(o.shininess!==void 0)this.shininess=o.shininess;if(o.clearcoat!==void 0)this.clearcoat=o.clearcoat;if(o.clearcoatRoughness!==void 0)this.clearcoatRoughness=o.clearcoatRoughness;if(o.diffuseRoughness!==void 0)this.diffuseRoughness=o.diffuseRoughness;if(o.dispersion!==void 0)this.dispersion=o.dispersion;if(o.retroreflectivity!==void 0)this.retroreflectivity=o.retroreflectivity;if(o.iridescence!==void 0)this.iridescence=o.iridescence;if(o.iridescenceIOR!==void 0)this.iridescenceIOR=o.iridescenceIOR;if(o.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=o.iridescenceThicknessMinimum;if(o.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=o.iridescenceThicknessMaximum;if(o.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=o.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=o.iridescenceThicknessRange[1];if(o.transmission!==void 0)this.transmission=o.transmission;if(o.thickness!==void 0)this.thickness=o.thickness;if(o.attenuationDistance!==void 0)this.attenuationDistance=o.attenuationDistance;if(o.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(o.attenuationColor);if(o.anisotropy!==void 0)this.anisotropy=o.anisotropy;if(o.anisotropyRotation!==void 0)this.anisotropyRotation=o.anisotropyRotation;if(o.fog!==void 0)this.fog=o.fog;if(o.flatShading!==void 0)this.flatShading=o.flatShading;if(o.blending!==void 0)this.blending=o.blending;if(o.combine!==void 0)this.combine=o.combine;if(o.side!==void 0)this.side=o.side;if(o.shadowSide!==void 0)this.shadowSide=o.shadowSide;if(o.opacity!==void 0)this.opacity=o.opacity;if(o.transparent!==void 0)this.transparent=o.transparent;if(o.alphaTest!==void 0)this.alphaTest=o.alphaTest;if(o.alphaHash!==void 0)this.alphaHash=o.alphaHash;if(o.depthFunc!==void 0)this.depthFunc=o.depthFunc;if(o.depthTest!==void 0)this.depthTest=o.depthTest;if(o.depthWrite!==void 0)this.depthWrite=o.depthWrite;if(o.colorWrite!==void 0)this.colorWrite=o.colorWrite;if(o.clippingPlanes!==void 0)this.clippingPlanes=o.clippingPlanes.map((d)=>new Fi().fromJSON(d));if(o.clipIntersection!==void 0)this.clipIntersection=o.clipIntersection;if(o.clipShadows!==void 0)this.clipShadows=o.clipShadows;if(o.depthPacking!==void 0)this.depthPacking=o.depthPacking;if(o.blendSrc!==void 0)this.blendSrc=o.blendSrc;if(o.blendDst!==void 0)this.blendDst=o.blendDst;if(o.blendEquation!==void 0)this.blendEquation=o.blendEquation;if(o.blendSrcAlpha!==void 0)this.blendSrcAlpha=o.blendSrcAlpha;if(o.blendDstAlpha!==void 0)this.blendDstAlpha=o.blendDstAlpha;if(o.blendEquationAlpha!==void 0)this.blendEquationAlpha=o.blendEquationAlpha;if(o.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(o.blendColor);if(o.blendAlpha!==void 0)this.blendAlpha=o.blendAlpha;if(o.stencilWriteMask!==void 0)this.stencilWriteMask=o.stencilWriteMask;if(o.stencilFunc!==void 0)this.stencilFunc=o.stencilFunc;if(o.stencilRef!==void 0)this.stencilRef=o.stencilRef;if(o.stencilFuncMask!==void 0)this.stencilFuncMask=o.stencilFuncMask;if(o.stencilFail!==void 0)this.stencilFail=o.stencilFail;if(o.stencilZFail!==void 0)this.stencilZFail=o.stencilZFail;if(o.stencilZPass!==void 0)this.stencilZPass=o.stencilZPass;if(o.stencilWrite!==void 0)this.stencilWrite=o.stencilWrite;if(o.wireframe!==void 0)this.wireframe=o.wireframe;if(o.wireframeLinewidth!==void 0)this.wireframeLinewidth=o.wireframeLinewidth;if(o.wireframeLinecap!==void 0)this.wireframeLinecap=o.wireframeLinecap;if(o.wireframeLinejoin!==void 0)this.wireframeLinejoin=o.wireframeLinejoin;if(o.rotation!==void 0)this.rotation=o.rotation;if(o.linewidth!==void 0)this.linewidth=o.linewidth;if(o.linecap!==void 0)this.linecap=o.linecap;if(o.linejoin!==void 0)this.linejoin=o.linejoin;if(o.dashSize!==void 0)this.dashSize=o.dashSize;if(o.gapSize!==void 0)this.gapSize=o.gapSize;if(o.scale!==void 0)this.scale=o.scale;if(o.polygonOffset!==void 0)this.polygonOffset=o.polygonOffset;if(o.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=o.polygonOffsetFactor;if(o.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=o.polygonOffsetUnits;if(o.dithering!==void 0)this.dithering=o.dithering;if(o.alphaToCoverage!==void 0)this.alphaToCoverage=o.alphaToCoverage;if(o.premultipliedAlpha!==void 0)this.premultipliedAlpha=o.premultipliedAlpha;if(o.forceSinglePass!==void 0)this.forceSinglePass=o.forceSinglePass;if(o.allowOverride!==void 0)this.allowOverride=o.allowOverride;if(o.visible!==void 0)this.visible=o.visible;if(o.toneMapped!==void 0)this.toneMapped=o.toneMapped;if(o.userData!==void 0)this.userData=o.userData;if(o.vertexColors!==void 0)if(typeof o.vertexColors==="number")this.vertexColors=o.vertexColors>0;else this.vertexColors=o.vertexColors;if(o.size!==void 0)this.size=o.size;if(o.sizeAttenuation!==void 0)this.sizeAttenuation=o.sizeAttenuation;if(o.map!==void 0)this.map=h[o.map]||null;if(o.matcap!==void 0)this.matcap=h[o.matcap]||null;if(o.alphaMap!==void 0)this.alphaMap=h[o.alphaMap]||null;if(o.bumpMap!==void 0)this.bumpMap=h[o.bumpMap]||null;if(o.bumpScale!==void 0)this.bumpScale=o.bumpScale;if(o.normalMap!==void 0)this.normalMap=h[o.normalMap]||null;if(o.normalMapType!==void 0)this.normalMapType=o.normalMapType;if(o.normalScale!==void 0){let d=o.normalScale;if(Array.isArray(d)===!1)d=[d,d];this.normalScale=new st().fromArray(d)}if(o.displacementMap!==void 0)this.displacementMap=h[o.displacementMap]||null;if(o.displacementScale!==void 0)this.displacementScale=o.displacementScale;if(o.displacementBias!==void 0)this.displacementBias=o.displacementBias;if(o.roughnessMap!==void 0)this.roughnessMap=h[o.roughnessMap]||null;if(o.metalnessMap!==void 0)this.metalnessMap=h[o.metalnessMap]||null;if(o.emissiveMap!==void 0)this.emissiveMap=h[o.emissiveMap]||null;if(o.emissiveIntensity!==void 0)this.emissiveIntensity=o.emissiveIntensity;if(o.specularMap!==void 0)this.specularMap=h[o.specularMap]||null;if(o.specularIntensityMap!==void 0)this.specularIntensityMap=h[o.specularIntensityMap]||null;if(o.specularColorMap!==void 0)this.specularColorMap=h[o.specularColorMap]||null;if(o.envMap!==void 0)this.envMap=h[o.envMap]||null;if(o.envMapRotation!==void 0)this.envMapRotation.fromArray(o.envMapRotation);if(o.envMapIntensity!==void 0)this.envMapIntensity=o.envMapIntensity;if(o.reflectivity!==void 0)this.reflectivity=o.reflectivity;if(o.refractionRatio!==void 0)this.refractionRatio=o.refractionRatio;if(o.lightMap!==void 0)this.lightMap=h[o.lightMap]||null;if(o.lightMapIntensity!==void 0)this.lightMapIntensity=o.lightMapIntensity;if(o.aoMap!==void 0)this.aoMap=h[o.aoMap]||null;if(o.aoMapIntensity!==void 0)this.aoMapIntensity=o.aoMapIntensity;if(o.gradientMap!==void 0)this.gradientMap=h[o.gradientMap]||null;if(o.clearcoatMap!==void 0)this.clearcoatMap=h[o.clearcoatMap]||null;if(o.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=h[o.clearcoatRoughnessMap]||null;if(o.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=h[o.clearcoatNormalMap]||null;if(o.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new st().fromArray(o.clearcoatNormalScale);if(o.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=h[o.diffuseRoughnessMap]||null;if(o.iridescenceMap!==void 0)this.iridescenceMap=h[o.iridescenceMap]||null;if(o.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=h[o.iridescenceThicknessMap]||null;if(o.transmissionMap!==void 0)this.transmissionMap=h[o.transmissionMap]||null;if(o.thicknessMap!==void 0)this.thicknessMap=h[o.thicknessMap]||null;if(o.anisotropyMap!==void 0)this.anisotropyMap=h[o.anisotropyMap]||null;if(o.sheenColorMap!==void 0)this.sheenColorMap=h[o.sheenColorMap]||null;if(o.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=h[o.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(o){this.name=o.name,this.blending=o.blending,this.side=o.side,this.vertexColors=o.vertexColors,this.opacity=o.opacity,this.transparent=o.transparent,this.blendSrc=o.blendSrc,this.blendDst=o.blendDst,this.blendEquation=o.blendEquation,this.blendSrcAlpha=o.blendSrcAlpha,this.blendDstAlpha=o.blendDstAlpha,this.blendEquationAlpha=o.blendEquationAlpha,this.blendColor.copy(o.blendColor),this.blendAlpha=o.blendAlpha,this.depthFunc=o.depthFunc,this.depthTest=o.depthTest,this.depthWrite=o.depthWrite,this.stencilWriteMask=o.stencilWriteMask,this.stencilFunc=o.stencilFunc,this.stencilRef=o.stencilRef,this.stencilFuncMask=o.stencilFuncMask,this.stencilFail=o.stencilFail,this.stencilZFail=o.stencilZFail,this.stencilZPass=o.stencilZPass,this.stencilWrite=o.stencilWrite;let h=o.clippingPlanes,d=null;if(h!==null){let x=h.length;d=Array(x);for(let v=0;v!==x;++v)d[v]=h[v].clone()}return this.clippingPlanes=d,this.clipIntersection=o.clipIntersection,this.clipShadows=o.clipShadows,this.shadowSide=o.shadowSide,this.colorWrite=o.colorWrite,this.precision=o.precision,this.polygonOffset=o.polygonOffset,this.polygonOffsetFactor=o.polygonOffsetFactor,this.polygonOffsetUnits=o.polygonOffsetUnits,this.dithering=o.dithering,this.alphaTest=o.alphaTest,this.alphaHash=o.alphaHash,this.alphaToCoverage=o.alphaToCoverage,this.premultipliedAlpha=o.premultipliedAlpha,this.forceSinglePass=o.forceSinglePass,this.allowOverride=o.allowOverride,this.visible=o.visible,this.toneMapped=o.toneMapped,this.userData=JSON.parse(JSON.stringify(o.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(o){if(o===!0)this.version++}}var ts=new ye,el=new ye,Ma=new ye,ba=new ye;class ja{constructor(o=new ye,h=new ye(0,0,-1)){this.origin=o,this.direction=h}set(o,h){return this.origin.copy(o),this.direction.copy(h),this}copy(o){return this.origin.copy(o.origin),this.direction.copy(o.direction),this}at(o,h){return h.copy(this.origin).addScaledVector(this.direction,o)}lookAt(o){return this.direction.copy(o).sub(this.origin).normalize(),this}recast(o){return this.origin.copy(this.at(o,ts)),this}closestPointToPoint(o,h){h.subVectors(o,this.origin);let d=h.dot(this.direction);if(d<0)return h.copy(this.origin);return h.copy(this.origin).addScaledVector(this.direction,d)}distanceToPoint(o){return Math.sqrt(this.distanceSqToPoint(o))}distanceSqToPoint(o){let h=ts.subVectors(o,this.origin).dot(this.direction);if(h<0)return this.origin.distanceToSquared(o);return ts.copy(this.origin).addScaledVector(this.direction,h),ts.distanceToSquared(o)}distanceSqToSegment(o,h,d,x){el.copy(o).add(h).multiplyScalar(.5),Ma.copy(h).sub(o).normalize(),ba.copy(this.origin).sub(el);let v=o.distanceTo(h)*.5,S=-this.direction.dot(Ma),P=ba.dot(this.direction),D=-ba.dot(Ma),N=ba.lengthSq(),F=Math.abs(1-S*S),U,O,B,z;if(F>0)if(U=S*D-P,O=S*P-D,z=v*F,U>=0)if(O>=-z)if(O<=z){let W=1/F;U*=W,O*=W,B=U*(U+S*O+2*P)+O*(S*U+O+2*D)+N}else O=v,U=Math.max(0,-(S*O+P)),B=-U*U+O*(O+2*D)+N;else O=-v,U=Math.max(0,-(S*O+P)),B=-U*U+O*(O+2*D)+N;else if(O<=-z)U=Math.max(0,-(-S*v+P)),O=U>0?-v:Math.min(Math.max(-v,-D),v),B=-U*U+O*(O+2*D)+N;else if(O<=z)U=0,O=Math.min(Math.max(-v,-D),v),B=O*(O+2*D)+N;else U=Math.max(0,-(S*v+P)),O=U>0?v:Math.min(Math.max(-v,-D),v),B=-U*U+O*(O+2*D)+N;else O=S>0?-v:v,U=Math.max(0,-(S*O+P)),B=-U*U+O*(O+2*D)+N;if(d)d.copy(this.origin).addScaledVector(this.direction,U);if(x)x.copy(el).addScaledVector(Ma,O);return B}intersectSphere(o,h){if(o.radius<0)return null;ts.subVectors(o.center,this.origin);let d=ts.dot(this.direction),x=ts.dot(ts)-d*d,v=o.radius*o.radius;if(x>v)return null;let S=Math.sqrt(v-x),P=d-S,D=d+S;if(D<0)return null;if(P<0)return this.at(D,h);return this.at(P,h)}intersectsSphere(o){if(o.radius<0)return!1;return this.distanceSqToPoint(o.center)<=o.radius*o.radius}distanceToPlane(o){let h=o.normal.dot(this.direction);if(h===0){if(o.distanceToPoint(this.origin)===0)return 0;return null}let d=-(this.origin.dot(o.normal)+o.constant)/h;return d>=0?d:null}intersectPlane(o,h){let d=this.distanceToPlane(o);if(d===null)return null;return this.at(d,h)}intersectsPlane(o){let h=o.distanceToPoint(this.origin);if(h===0)return!0;if(o.normal.dot(this.direction)*h<0)return!0;return!1}intersectBox(o,h){let d,x,v,S,P,D,N=1/this.direction.x,F=1/this.direction.y,U=1/this.direction.z,O=this.origin;if(N>=0)d=(o.min.x-O.x)*N,x=(o.max.x-O.x)*N;else d=(o.max.x-O.x)*N,x=(o.min.x-O.x)*N;if(F>=0)v=(o.min.y-O.y)*F,S=(o.max.y-O.y)*F;else v=(o.max.y-O.y)*F,S=(o.min.y-O.y)*F;if(d>S||v>x)return null;if(v>d||isNaN(d))d=v;if(S<x||isNaN(x))x=S;if(U>=0)P=(o.min.z-O.z)*U,D=(o.max.z-O.z)*U;else P=(o.max.z-O.z)*U,D=(o.min.z-O.z)*U;if(d>D||P>x)return null;if(P>d||d!==d)d=P;if(D<x||x!==x)x=D;if(x<0)return null;return this.at(d>=0?d:x,h)}intersectsBox(o){return this.intersectBox(o,ts)!==null}intersectTriangle(o,h,d,x,v){let S=this.origin,P=this.direction,{x:D,y:N,z:F}=P,U=o.x-S.x,O=o.y-S.y,B=o.z-S.z,z=h.x-S.x,W=h.y-S.y,X=h.z-S.z,k=d.x-S.x,H=d.y-S.y,Y=d.z-S.z,q=Math.abs(D),V=Math.abs(N),ie=Math.abs(F),ae,G,ne,le,ue,he,xe,we,ce,ve,Se,_e;if(q>=V&&q>=ie)if(ne=D,he=U,ce=z,_e=k,D>=0)ae=N,G=F,le=O,ue=B,xe=W,we=X,ve=H,Se=Y;else ae=F,G=N,le=B,ue=O,xe=X,we=W,ve=Y,Se=H;else if(V>=ie)if(ne=N,he=O,ce=W,_e=H,N>=0)ae=F,G=D,le=B,ue=U,xe=X,we=z,ve=Y,Se=k;else ae=D,G=F,le=U,ue=B,xe=z,we=X,ve=k,Se=Y;else if(ne=F,he=B,ce=X,_e=Y,F>=0)ae=D,G=N,le=U,ue=O,xe=z,we=W,ve=k,Se=H;else ae=N,G=D,le=O,ue=U,xe=W,we=z,ve=H,Se=k;if(ne===0)return null;let Ge=ae/ne,de=G/ne,Ce=1/ne,Be=le-Ge*he,lt=ue-de*he,De=xe-Ge*ce,Ve=we-de*ce,ct=ve-Ge*_e,Mt=Se-de*_e,Et=ct*Ve-Mt*De,ht=Be*Mt-lt*ct,Wt=De*lt-Ve*Be;if(x){if(Et<0||ht<0||Wt<0)return null}else if((Et<0||ht<0||Wt<0)&&(Et>0||ht>0||Wt>0))return null;let Ot=Et+ht+Wt;if(Ot===0)return null;let wt=Ce*(Et*he+ht*ce+Wt*_e);if(Ot>0?wt<0:wt>0)return null;return this.at(wt/Ot,v)}applyMatrix4(o){return this.origin.applyMatrix4(o),this.direction.transformDirection(o),this}equals(o){return o.origin.equals(this.origin)&&o.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gc extends bs{constructor(o){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(o)}copy(o){return super.copy(o),this.color.copy(o.color),this.map=o.map,this.lightMap=o.lightMap,this.lightMapIntensity=o.lightMapIntensity,this.aoMap=o.aoMap,this.aoMapIntensity=o.aoMapIntensity,this.specularMap=o.specularMap,this.alphaMap=o.alphaMap,this.envMap=o.envMap,this.envMapRotation.copy(o.envMapRotation),this.combine=o.combine,this.reflectivity=o.reflectivity,this.refractionRatio=o.refractionRatio,this.wireframe=o.wireframe,this.wireframeLinewidth=o.wireframeLinewidth,this.wireframeLinecap=o.wireframeLinecap,this.wireframeLinejoin=o.wireframeLinejoin,this.fog=o.fog,this}}var bh=new _n,Ls=new ja,Ea=new Kr,Eh=new ye,Ta=new ye,wa=new ye,Aa=new ye,tl=new ye,Ra=new ye,Th=new ye,Ca=new ye;class Rn extends kn{constructor(o=new fi,h=new gc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=o,this.material=h,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(o,h){if(super.copy(o,h),o.morphTargetInfluences!==void 0)this.morphTargetInfluences=o.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(o.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},o.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(o.material)?o.material.slice():o.material,this.geometry=o.geometry,this}updateMorphTargets(){let h=this.geometry.morphAttributes,d=Object.keys(h);if(d.length>0){let x=h[d[0]];if(x!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let v=0,S=x.length;v<S;v++){let P=x[v].name||String(v);this.morphTargetInfluences.push(0),this.morphTargetDictionary[P]=v}}}}getVertexPosition(o,h){let d=this.geometry,x=d.attributes.position,v=d.morphAttributes.position,S=d.morphTargetsRelative;h.fromBufferAttribute(x,o);let P=this.morphTargetInfluences;if(v&&P){Ra.set(0,0,0);for(let D=0,N=v.length;D<N;D++){let F=P[D],U=v[D];if(F===0)continue;if(tl.fromBufferAttribute(U,o),S)Ra.addScaledVector(tl,F);else Ra.addScaledVector(tl.sub(h),F)}h.add(Ra)}return h}intersectsFrustum(o){return o.intersectsObject(this)}raycast(o,h){let d=this.geometry,x=this.material,v=this.matrixWorld;if(x===void 0)return;if(d.boundingSphere===null)d.computeBoundingSphere();if(Ea.copy(d.boundingSphere),Ea.applyMatrix4(v),Ls.copy(o.ray).recast(o.near),Ea.containsPoint(Ls.origin)===!1){if(Ls.intersectSphere(Ea,Eh)===null)return;if(Ls.origin.distanceToSquared(Eh)>(o.far-o.near)**2)return}if(bh.copy(v).invert(),Ls.copy(o.ray).applyMatrix4(bh),d.boundingBox!==null){if(Ls.intersectsBox(d.boundingBox)===!1)return}this._computeIntersections(o,h,Ls)}_computeIntersections(o,h,d){let x,v=this.geometry,S=this.material,P=v.index,D=v.attributes.position,N=v.attributes.uv,F=v.attributes.uv1,U=v.attributes.normal,{groups:O,drawRange:B}=v;if(P!==null)if(Array.isArray(S))for(let z=0,W=O.length;z<W;z++){let X=O[z],k=S[X.materialIndex],H=Math.max(X.start,B.start),Y=Math.min(P.count,Math.min(X.start+X.count,B.start+B.count));for(let q=H,V=Y;q<V;q+=3){let ie=P.getX(q),ae=P.getX(q+1),G=P.getX(q+2);if(x=Ia(this,k,o,d,N,F,U,ie,ae,G),x)x.faceIndex=Math.floor(q/3),x.face.materialIndex=X.materialIndex,h.push(x)}}else{let z=Math.max(0,B.start),W=Math.min(P.count,B.start+B.count);for(let X=z,k=W;X<k;X+=3){let H=P.getX(X),Y=P.getX(X+1),q=P.getX(X+2);if(x=Ia(this,S,o,d,N,F,U,H,Y,q),x)x.faceIndex=Math.floor(X/3),h.push(x)}}else if(D!==void 0)if(Array.isArray(S))for(let z=0,W=O.length;z<W;z++){let X=O[z],k=S[X.materialIndex],H=Math.max(X.start,B.start),Y=Math.min(D.count,Math.min(X.start+X.count,B.start+B.count));for(let q=H,V=Y;q<V;q+=3){let ie=q,ae=q+1,G=q+2;if(x=Ia(this,k,o,d,N,F,U,ie,ae,G),x)x.faceIndex=Math.floor(q/3),x.face.materialIndex=X.materialIndex,h.push(x)}}else{let z=Math.max(0,B.start),W=Math.min(D.count,B.start+B.count);for(let X=z,k=W;X<k;X+=3){let H=X,Y=X+1,q=X+2;if(x=Ia(this,S,o,d,N,F,U,H,Y,q),x)x.faceIndex=Math.floor(X/3),h.push(x)}}}}function Af(o,h,d,x,v,S,P,D){let N;if(h.side===1)N=x.intersectTriangle(P,S,v,!0,D);else N=x.intersectTriangle(v,S,P,h.side===0,D);if(N===null)return null;Ca.copy(D),Ca.applyMatrix4(o.matrixWorld);let F=d.ray.origin.distanceTo(Ca);if(F<d.near||F>d.far)return null;return{distance:F,point:Ca.clone(),object:o}}function Ia(o,h,d,x,v,S,P,D,N,F){o.getVertexPosition(D,Ta),o.getVertexPosition(N,wa),o.getVertexPosition(F,Aa);let U=Af(o,h,d,x,Ta,wa,Aa,Th);if(U){let O=new ye;if(hi.getBarycoord(Th,Ta,wa,Aa,O),v)U.uv=hi.getInterpolatedAttribute(v,D,N,F,O,new st);if(S)U.uv1=hi.getInterpolatedAttribute(S,D,N,F,O,new st);if(P){if(U.normal=hi.getInterpolatedAttribute(P,D,N,F,O,new ye),U.normal.dot(x.direction)>0)U.normal.multiplyScalar(-1)}let B={a:D,b:N,c:F,normal:new ye,materialIndex:0};hi.getNormal(Ta,wa,Aa,B.normal),U.face=B,U.barycoord=O}return U}class _c extends Hn{constructor(o=null,h=1,d=1,x,v,S,P,D,N=1003,F=1003,U,O){super(null,S,P,D,N,F,x,v,U,O),this.isDataTexture=!0,this.image={data:o,width:h,height:d},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Ds=new Kr,Rf=new st(.5,.5),Pa=new ye;class Ns{constructor(o=new Fi,h=new Fi,d=new Fi,x=new Fi,v=new Fi,S=new Fi){this.planes=[o,h,d,x,v,S]}set(o,h,d,x,v,S){let P=this.planes;return P[0].copy(o),P[1].copy(h),P[2].copy(d),P[3].copy(x),P[4].copy(v),P[5].copy(S),this}copy(o){let h=this.planes;for(let d=0;d<6;d++)h[d].copy(o.planes[d]);return this}setFromProjectionMatrix(o,h=2e3,d=!1){let x=this.planes,v=o.elements,S=v[0],P=v[1],D=v[2],N=v[3],F=v[4],U=v[5],O=v[6],B=v[7],z=v[8],W=v[9],X=v[10],k=v[11],H=v[12],Y=v[13],q=v[14],V=v[15];if(x[0].setComponents(N-S,B-F,k-z,V-H).normalize(),x[1].setComponents(N+S,B+F,k+z,V+H).normalize(),x[2].setComponents(N+P,B+U,k+W,V+Y).normalize(),x[3].setComponents(N-P,B-U,k-W,V-Y).normalize(),d)x[4].setComponents(D,O,X,q).normalize(),x[5].setComponents(N-D,B-O,k-X,V-q).normalize();else if(x[4].setComponents(N-D,B-O,k-X,V-q).normalize(),h===2e3)x[5].setComponents(N+D,B+O,k+X,V+q).normalize();else if(h===2001)x[5].setComponents(D,O,X,q).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+h);return this}intersectsObject(o){if(o.boundingSphere!==void 0){if(o.boundingSphere===null)o.computeBoundingSphere();Ds.copy(o.boundingSphere).applyMatrix4(o.matrixWorld)}else{let h=o.geometry;if(h.boundingSphere===null)h.computeBoundingSphere();Ds.copy(h.boundingSphere).applyMatrix4(o.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(o){Ds.center.set(0,0,0);let h=Rf.distanceTo(o.center);return Ds.radius=.7071067811865476+h,Ds.applyMatrix4(o.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(o){let h=this.planes,d=o.center,x=-o.radius;for(let v=0;v<6;v++)if(h[v].distanceToPoint(d)<x)return!1;return!0}intersectsBox(o){let h=this.planes;for(let d=0;d<6;d++){let x=h[d];if(Pa.x=x.normal.x>0?o.max.x:o.min.x,Pa.y=x.normal.y>0?o.max.y:o.min.y,Pa.z=x.normal.z>0?o.max.z:o.min.z,x.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(o){let h=this.planes;for(let d=0;d<6;d++)if(h[d].distanceToPoint(o)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var wh=new _n;class eo{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(o){let h=o.cameras,d=this._frustums;for(let x=0;x<h.length;x++){let v=h[x];if(wh.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),d[x]===void 0)d[x]=new Ns;d[x].setFromProjectionMatrix(wh,v.coordinateSystem,v.reversedDepth)}return this._count=h.length,this}getFrustum(o){return this._frustums[o]}intersectsObject(o){let h=this._frustums;for(let d=0;d<this._count;d++)if(h[d].intersectsObject(o))return!0;return!1}intersectsSprite(o){let h=this._frustums;for(let d=0;d<this._count;d++)if(h[d].intersectsSprite(o))return!0;return!1}intersectsSphere(o){let h=this._frustums;for(let d=0;d<this._count;d++)if(h[d].intersectsSphere(o))return!0;return!1}intersectsBox(o){let h=this._frustums;for(let d=0;d<this._count;d++)if(h[d].intersectsBox(o))return!0;return!1}containsPoint(o){let h=this._frustums;for(let d=0;d<this._count;d++)if(h[d].containsPoint(o))return!0;return!1}copy(o){this.coordinateSystem=o.coordinateSystem;let h=this._frustums,d=o._frustums;for(let x=0;x<o._count;x++){if(h[x]===void 0)h[x]=new Ns;h[x].copy(d[x])}return this._count=o._count,this}clone(){return new eo().copy(this)}}class to extends Hn{constructor(o=[],h=301,d,x,v,S,P,D,N,F){super(o,h,d,x,v,S,P,D,N,F),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(o){this.image=o}}class vr extends Hn{constructor(o,h,d,x,v,S,P,D,N){super(o,h,d,x,v,S,P,D,N),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Es extends Hn{constructor(o,h,d=1014,x,v,S,P=1003,D=1003,N,F=1026,U=1){if(F!==1026&&F!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let O={width:o,height:h,depth:U};super(O,x,v,S,P,D,F,d,N),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(o){return super.copy(o),this.source=new Yr(Object.assign({},o.image)),this.compareFunction=o.compareFunction,this}toJSON(o){let h=super.toJSON(o);return h.compareFunction=this.compareFunction,h}}class no extends Es{constructor(o,h=1014,d=301,x,v,S=1003,P=1003,D,N=1026){let F={width:o,height:o,depth:1},U=[F,F,F,F,F,F];super(o,o,h,d,x,v,S,P,D,N),this.image=U,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(o){this.image=o}}class io extends Hn{constructor(o=null){super(),this.sourceTexture=o,this.isExternalTexture=!0}copy(o){return super.copy(o),this.sourceTexture=o.sourceTexture,this}}class yr extends fi{constructor(o=1,h=1,d=1,x=1,v=1,S=1){super(),this.type="BoxGeometry",this.parameters={width:o,height:h,depth:d,widthSegments:x,heightSegments:v,depthSegments:S};let P=this;x=Math.floor(x),v=Math.floor(v),S=Math.floor(S);let D=[],N=[],F=[],U=[],O=0,B=0;z("z","y","x",-1,-1,d,h,o,S,v,0),z("z","y","x",1,-1,d,h,-o,S,v,1),z("x","z","y",1,1,o,d,h,x,S,2),z("x","z","y",1,-1,o,d,-h,x,S,3),z("x","y","z",1,-1,o,h,d,x,v,4),z("x","y","z",-1,-1,o,h,-d,x,v,5),this.setIndex(D),this.setAttribute("position",new An(N,3)),this.setAttribute("normal",new An(F,3)),this.setAttribute("uv",new An(U,2));function z(W,X,k,H,Y,q,V,ie,ae,G,ne){let le=q/ae,ue=V/G,he=q/2,xe=V/2,we=ie/2,ce=ae+1,ve=G+1,Se=0,_e=0,Ge=new ye;for(let de=0;de<ve;de++){let Ce=de*ue-xe;for(let Be=0;Be<ce;Be++){let lt=Be*le-he;Ge[W]=lt*H,Ge[X]=Ce*Y,Ge[k]=we,N.push(Ge.x,Ge.y,Ge.z),Ge[W]=0,Ge[X]=0,Ge[k]=ie>0?1:-1,F.push(Ge.x,Ge.y,Ge.z),U.push(Be/ae),U.push(1-de/G),Se+=1}}for(let de=0;de<G;de++)for(let Ce=0;Ce<ae;Ce++){let Be=O+Ce+ce*de,lt=O+Ce+ce*(de+1),De=O+(Ce+1)+ce*(de+1),Ve=O+(Ce+1)+ce*de;D.push(Be,lt,Ve),D.push(lt,De,Ve),_e+=6}P.addGroup(B,_e,ne),B+=_e,O+=Se}}copy(o){return super.copy(o),this.parameters=Object.assign({},o.parameters),this}static fromJSON(o){return new yr(o.width,o.height,o.depth,o.widthSegments,o.heightSegments,o.depthSegments)}}class Qr extends fi{constructor(o=1,h=32,d=0,x=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:o,segments:h,thetaStart:d,thetaLength:x},h=Math.max(3,h);let v=[],S=[],P=[],D=[],N=new ye,F=new st;S.push(0,0,0),P.push(0,0,1),D.push(.5,.5);for(let U=0,O=3;U<=h;U++,O+=3){let B=d+U/h*x;N.x=o*Math.cos(B),N.y=o*Math.sin(B),S.push(N.x,N.y,N.z),P.push(0,0,1),F.x=(S[O]/o+1)/2,F.y=(S[O+1]/o+1)/2,D.push(F.x,F.y)}for(let U=1;U<=h;U++)v.push(U,U+1,0);this.setIndex(v),this.setAttribute("position",new An(S,3)),this.setAttribute("normal",new An(P,3)),this.setAttribute("uv",new An(D,2))}copy(o){return super.copy(o),this.parameters=Object.assign({},o.parameters),this}static fromJSON(o){return new Qr(o.radius,o.segments,o.thetaStart,o.thetaLength)}}class jr extends fi{constructor(o=1,h=1,d=1,x=32,v=1,S=!1,P=0,D=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:o,radiusBottom:h,height:d,radialSegments:x,heightSegments:v,openEnded:S,thetaStart:P,thetaLength:D};let N=this;x=Math.floor(x),v=Math.floor(v);let F=[],U=[],O=[],B=[],z=0,W=[],X=d/2,k=0;if(H(),S===!1){if(o>0)Y(!0);if(h>0)Y(!1)}this.setIndex(F),this.setAttribute("position",new An(U,3)),this.setAttribute("normal",new An(O,3)),this.setAttribute("uv",new An(B,2));function H(){let q=new ye,V=new ye,ie=0,ae=(h-o)/d;for(let G=0;G<=v;G++){let ne=[],le=G/v,ue=le*(h-o)+o;for(let he=0;he<=x;he++){let xe=he/x,we=xe*D+P,ce=Math.sin(we),ve=Math.cos(we);V.x=ue*ce,V.y=-le*d+X,V.z=ue*ve,U.push(V.x,V.y,V.z),q.set(ce,ae,ve).normalize(),O.push(q.x,q.y,q.z),B.push(xe,1-le),ne.push(z++)}W.push(ne)}for(let G=0;G<x;G++)for(let ne=0;ne<v;ne++){let le=W[ne][G],ue=W[ne+1][G],he=W[ne+1][G+1],xe=W[ne][G+1];if(o>0||ne!==0)F.push(le,ue,xe),ie+=3;if(h>0||ne!==v-1)F.push(ue,he,xe),ie+=3}N.addGroup(k,ie,0),k+=ie}function Y(q){let V=z,ie=new st,ae=new ye,G=0,ne=q===!0?o:h,le=q===!0?1:-1;for(let he=1;he<=x;he++)U.push(0,X*le,0),O.push(0,le,0),B.push(.5,.5),z++;let ue=z;for(let he=0;he<=x;he++){let we=he/x*D+P,ce=Math.cos(we),ve=Math.sin(we);ae.x=ne*ve,ae.y=X*le,ae.z=ne*ce,U.push(ae.x,ae.y,ae.z),O.push(0,le,0),ie.x=ce*.5+.5,ie.y=ve*.5*le+.5,B.push(ie.x,ie.y),z++}for(let he=0;he<x;he++){let xe=V+he,we=ue+he;if(q===!0)F.push(we,we+1,xe);else F.push(we+1,we,xe);G+=3}N.addGroup(k,G,q===!0?1:2),k+=G}}copy(o){return super.copy(o),this.parameters=Object.assign({},o.parameters),this}static fromJSON(o){return new jr(o.radiusTop,o.radiusBottom,o.height,o.radialSegments,o.heightSegments,o.openEnded,o.thetaStart,o.thetaLength)}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ft("Curve: .getPoint() not implemented.")}getPointAt(o,h){let d=this.getUtoTmapping(o);return this.getPoint(d,h)}getPoints(o=5){let h=[];for(let d=0;d<=o;d++)h.push(this.getPoint(d/o));return h}getSpacedPoints(o=5){let h=[];for(let d=0;d<=o;d++)h.push(this.getPointAt(d/o));return h}getLength(){let o=this.getLengths();return o[o.length-1]}getLengths(o=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===o+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let h=[],d,x=this.getPoint(0),v=0;h.push(0);for(let S=1;S<=o;S++)d=this.getPoint(S/o),v+=d.distanceTo(x),h.push(v),x=d;return this.cacheArcLengths=h,h}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(o,h=null){let d=this.getLengths(),x=0,v=d.length,S;if(h)S=h;else S=o*d[v-1];let P=0,D=v-1,N;while(P<=D)if(x=Math.floor(P+(D-P)/2),N=d[x]-S,N<0)P=x+1;else if(N>0)D=x-1;else{D=x;break}if(x=D,d[x]===S)return x/(v-1);let F=d[x],O=d[x+1]-F,B=(S-F)/O;return(x+B)/(v-1)}getTangent(o,h){let x=o-1e-4,v=o+1e-4;if(x<0)x=0;if(v>1)v=1;let S=this.getPoint(x),P=this.getPoint(v),D=h||(S.isVector2?new st:new ye);return D.copy(P).sub(S).normalize(),D}getTangentAt(o,h){let d=this.getUtoTmapping(o);return this.getTangent(d,h)}computeFrenetFrames(o,h=!1){let d=new ye,x=[],v=[],S=[],P=new ye,D=new _n;for(let B=0;B<=o;B++){let z=B/o;x[B]=this.getTangentAt(z,new ye)}v[0]=new ye,S[0]=new ye;let N=Number.MAX_VALUE,F=Math.abs(x[0].x),U=Math.abs(x[0].y),O=Math.abs(x[0].z);if(F<=N)N=F,d.set(1,0,0);if(U<=N)N=U,d.set(0,1,0);if(O<=N)d.set(0,0,1);P.crossVectors(x[0],d).normalize(),v[0].crossVectors(x[0],P),S[0].crossVectors(x[0],v[0]);for(let B=1;B<=o;B++){if(v[B]=v[B-1].clone(),S[B]=S[B-1].clone(),P.crossVectors(x[B-1],x[B]),P.length()>Number.EPSILON){P.normalize();let z=Math.acos(Qt(x[B-1].dot(x[B]),-1,1));v[B].applyMatrix4(D.makeRotationAxis(P,z))}S[B].crossVectors(x[B],v[B])}if(h===!0){let B=Math.acos(Qt(v[0].dot(v[o]),-1,1));if(B/=o,x[0].dot(P.crossVectors(v[0],v[o]))>0)B=-B;for(let z=1;z<=o;z++)v[z].applyMatrix4(D.makeRotationAxis(x[z],B*z)),S[z].crossVectors(x[z],v[z])}return{tangents:x,normals:v,binormals:S}}clone(){return new this.constructor().copy(this)}copy(o){return this.arcLengthDivisions=o.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let o={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return o.arcLengthDivisions=this.arcLengthDivisions,o.type=this.type,o}fromJSON(o){return this.arcLengthDivisions=o.arcLengthDivisions,this.cacheArcLengths=null,this}}class ea extends pi{constructor(o=0,h=0,d=1,x=1,v=0,S=Math.PI*2,P=!1,D=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=o,this.aY=h,this.xRadius=d,this.yRadius=x,this.aStartAngle=v,this.aEndAngle=S,this.aClockwise=P,this.aRotation=D}getPoint(o,h=new st){let d=h,x=Math.PI*2,v=this.aEndAngle-this.aStartAngle,S=Math.abs(v)<Number.EPSILON;while(v<0)v+=x;while(v>x)v-=x;if(v<Number.EPSILON)if(S)v=0;else v=x;if(this.aClockwise===!0&&!S)if(v===x)v=-x;else v=v-x;let P=this.aStartAngle+o*v,D=this.aX+this.xRadius*Math.cos(P),N=this.aY+this.yRadius*Math.sin(P);if(this.aRotation!==0){let F=Math.cos(this.aRotation),U=Math.sin(this.aRotation),O=D-this.aX,B=N-this.aY;D=O*F-B*U+this.aX,N=O*U+B*F+this.aY}return d.set(D,N)}copy(o){return super.copy(o),this.aX=o.aX,this.aY=o.aY,this.xRadius=o.xRadius,this.yRadius=o.yRadius,this.aStartAngle=o.aStartAngle,this.aEndAngle=o.aEndAngle,this.aClockwise=o.aClockwise,this.aRotation=o.aRotation,this}toJSON(){let o=super.toJSON();return o.aX=this.aX,o.aY=this.aY,o.xRadius=this.xRadius,o.yRadius=this.yRadius,o.aStartAngle=this.aStartAngle,o.aEndAngle=this.aEndAngle,o.aClockwise=this.aClockwise,o.aRotation=this.aRotation,o}fromJSON(o){return super.fromJSON(o),this.aX=o.aX,this.aY=o.aY,this.xRadius=o.xRadius,this.yRadius=o.yRadius,this.aStartAngle=o.aStartAngle,this.aEndAngle=o.aEndAngle,this.aClockwise=o.aClockwise,this.aRotation=o.aRotation,this}}class xc extends ea{constructor(o,h,d,x,v,S){super(o,h,d,d,x,v,S),this.isArcCurve=!0,this.type="ArcCurve"}}function vc(){let o=0,h=0,d=0,x=0;function v(S,P,D,N){o=S,h=D,d=-3*S+3*P-2*D-N,x=2*S-2*P+D+N}return{initCatmullRom:function(S,P,D,N,F){v(P,D,F*(D-S),F*(N-P))},initNonuniformCatmullRom:function(S,P,D,N,F,U,O){let B=(P-S)/F-(D-S)/(F+U)+(D-P)/U,z=(D-P)/U-(N-P)/(U+O)+(N-D)/O;B*=U,z*=U,v(P,D,B,z)},calc:function(S){let P=S*S,D=P*S;return o+h*S+d*P+x*D}}}var Ah=new ye,Rh=new ye,nl=new vc,il=new vc,sl=new vc;class yc extends pi{constructor(o=[],h=!1,d="centripetal",x=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=o,this.closed=h,this.curveType=d,this.tension=x}getPoint(o,h=new ye){let d=h,x=this.points,v=x.length,S=(v-(this.closed?0:1))*o,P=Math.floor(S),D=S-P;if(this.closed)P+=P>0?0:(Math.floor(Math.abs(P)/v)+1)*v;else if(D===0&&P===v-1)P=v-2,D=1;let N,F;if(this.closed||P>0)N=x[(P-1)%v];else Rh.subVectors(x[0],x[1]).add(x[0]),N=Rh;let U=x[P%v],O=x[(P+1)%v];if(this.closed||P+2<v)F=x[(P+2)%v];else Ah.subVectors(x[v-1],x[v-2]).add(x[v-1]),F=Ah;if(this.curveType==="centripetal"||this.curveType==="chordal"){let B=this.curveType==="chordal"?.5:.25,z=Math.pow(N.distanceToSquared(U),B),W=Math.pow(U.distanceToSquared(O),B),X=Math.pow(O.distanceToSquared(F),B);if(W<1e-4)W=1;if(z<1e-4)z=W;if(X<1e-4)X=W;nl.initNonuniformCatmullRom(N.x,U.x,O.x,F.x,z,W,X),il.initNonuniformCatmullRom(N.y,U.y,O.y,F.y,z,W,X),sl.initNonuniformCatmullRom(N.z,U.z,O.z,F.z,z,W,X)}else if(this.curveType==="catmullrom")nl.initCatmullRom(N.x,U.x,O.x,F.x,this.tension),il.initCatmullRom(N.y,U.y,O.y,F.y,this.tension),sl.initCatmullRom(N.z,U.z,O.z,F.z,this.tension);return d.set(nl.calc(D),il.calc(D),sl.calc(D)),d}copy(o){super.copy(o),this.points=[];for(let h=0,d=o.points.length;h<d;h++){let x=o.points[h];this.points.push(x.clone())}return this.closed=o.closed,this.curveType=o.curveType,this.tension=o.tension,this}toJSON(){let o=super.toJSON();o.points=[];for(let h=0,d=this.points.length;h<d;h++){let x=this.points[h];o.points.push(x.toArray())}return o.closed=this.closed,o.curveType=this.curveType,o.tension=this.tension,o}fromJSON(o){super.fromJSON(o),this.points=[];for(let h=0,d=o.points.length;h<d;h++){let x=o.points[h];this.points.push(new ye().fromArray(x))}return this.closed=o.closed,this.curveType=o.curveType,this.tension=o.tension,this}}function Ch(o,h,d,x,v){let S=(x-h)*.5,P=(v-d)*.5,D=o*o,N=o*D;return(2*d-2*x+S+P)*N+(-3*d+3*x-2*S-P)*D+S*o+d}function Cf(o,h){let d=1-o;return d*d*h}function If(o,h){return 2*(1-o)*o*h}function Pf(o,h){return o*o*h}function Or(o,h,d,x){return Cf(o,h)+If(o,d)+Pf(o,x)}function Lf(o,h){let d=1-o;return d*d*d*h}function Df(o,h){let d=1-o;return 3*d*d*o*h}function Nf(o,h){return 3*(1-o)*o*o*h}function Ff(o,h){return o*o*o*h}function Br(o,h,d,x,v){return Lf(o,h)+Df(o,d)+Nf(o,x)+Ff(o,v)}class so extends pi{constructor(o=new st,h=new st,d=new st,x=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=o,this.v1=h,this.v2=d,this.v3=x}getPoint(o,h=new st){let d=h,x=this.v0,v=this.v1,S=this.v2,P=this.v3;return d.set(Br(o,x.x,v.x,S.x,P.x),Br(o,x.y,v.y,S.y,P.y)),d}copy(o){return super.copy(o),this.v0.copy(o.v0),this.v1.copy(o.v1),this.v2.copy(o.v2),this.v3.copy(o.v3),this}toJSON(){let o=super.toJSON();return o.v0=this.v0.toArray(),o.v1=this.v1.toArray(),o.v2=this.v2.toArray(),o.v3=this.v3.toArray(),o}fromJSON(o){return super.fromJSON(o),this.v0.fromArray(o.v0),this.v1.fromArray(o.v1),this.v2.fromArray(o.v2),this.v3.fromArray(o.v3),this}}class Sc extends pi{constructor(o=new ye,h=new ye,d=new ye,x=new ye){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=o,this.v1=h,this.v2=d,this.v3=x}getPoint(o,h=new ye){let d=h,x=this.v0,v=this.v1,S=this.v2,P=this.v3;return d.set(Br(o,x.x,v.x,S.x,P.x),Br(o,x.y,v.y,S.y,P.y),Br(o,x.z,v.z,S.z,P.z)),d}copy(o){return super.copy(o),this.v0.copy(o.v0),this.v1.copy(o.v1),this.v2.copy(o.v2),this.v3.copy(o.v3),this}toJSON(){let o=super.toJSON();return o.v0=this.v0.toArray(),o.v1=this.v1.toArray(),o.v2=this.v2.toArray(),o.v3=this.v3.toArray(),o}fromJSON(o){return super.fromJSON(o),this.v0.fromArray(o.v0),this.v1.fromArray(o.v1),this.v2.fromArray(o.v2),this.v3.fromArray(o.v3),this}}class ro extends pi{constructor(o=new st,h=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=o,this.v2=h}getPoint(o,h=new st){let d=h;if(o===1)d.copy(this.v2);else d.copy(this.v2).sub(this.v1),d.multiplyScalar(o).add(this.v1);return d}getPointAt(o,h){return this.getPoint(o,h)}getTangent(o,h=new st){return h.subVectors(this.v2,this.v1).normalize()}getTangentAt(o,h){return this.getTangent(o,h)}copy(o){return super.copy(o),this.v1.copy(o.v1),this.v2.copy(o.v2),this}toJSON(){let o=super.toJSON();return o.v1=this.v1.toArray(),o.v2=this.v2.toArray(),o}fromJSON(o){return super.fromJSON(o),this.v1.fromArray(o.v1),this.v2.fromArray(o.v2),this}}class Mc extends pi{constructor(o=new ye,h=new ye){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=o,this.v2=h}getPoint(o,h=new ye){let d=h;if(o===1)d.copy(this.v2);else d.copy(this.v2).sub(this.v1),d.multiplyScalar(o).add(this.v1);return d}getPointAt(o,h){return this.getPoint(o,h)}getTangent(o,h=new ye){return h.subVectors(this.v2,this.v1).normalize()}getTangentAt(o,h){return this.getTangent(o,h)}copy(o){return super.copy(o),this.v1.copy(o.v1),this.v2.copy(o.v2),this}toJSON(){let o=super.toJSON();return o.v1=this.v1.toArray(),o.v2=this.v2.toArray(),o}fromJSON(o){return super.fromJSON(o),this.v1.fromArray(o.v1),this.v2.fromArray(o.v2),this}}class ao extends pi{constructor(o=new st,h=new st,d=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=o,this.v1=h,this.v2=d}getPoint(o,h=new st){let d=h,x=this.v0,v=this.v1,S=this.v2;return d.set(Or(o,x.x,v.x,S.x),Or(o,x.y,v.y,S.y)),d}copy(o){return super.copy(o),this.v0.copy(o.v0),this.v1.copy(o.v1),this.v2.copy(o.v2),this}toJSON(){let o=super.toJSON();return o.v0=this.v0.toArray(),o.v1=this.v1.toArray(),o.v2=this.v2.toArray(),o}fromJSON(o){return super.fromJSON(o),this.v0.fromArray(o.v0),this.v1.fromArray(o.v1),this.v2.fromArray(o.v2),this}}class bc extends pi{constructor(o=new ye,h=new ye,d=new ye){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=o,this.v1=h,this.v2=d}getPoint(o,h=new ye){let d=h,x=this.v0,v=this.v1,S=this.v2;return d.set(Or(o,x.x,v.x,S.x),Or(o,x.y,v.y,S.y),Or(o,x.z,v.z,S.z)),d}copy(o){return super.copy(o),this.v0.copy(o.v0),this.v1.copy(o.v1),this.v2.copy(o.v2),this}toJSON(){let o=super.toJSON();return o.v0=this.v0.toArray(),o.v1=this.v1.toArray(),o.v2=this.v2.toArray(),o}fromJSON(o){return super.fromJSON(o),this.v0.fromArray(o.v0),this.v1.fromArray(o.v1),this.v2.fromArray(o.v2),this}}class oo extends pi{constructor(o=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=o}getPoint(o,h=new st){let d=h,x=this.points,v=(x.length-1)*o,S=Math.floor(v),P=v-S,D=x[S===0?S:S-1],N=x[S],F=x[S>x.length-2?x.length-1:S+1],U=x[S>x.length-3?x.length-1:S+2];return d.set(Ch(P,D.x,N.x,F.x,U.x),Ch(P,D.y,N.y,F.y,U.y)),d}copy(o){super.copy(o),this.points=[];for(let h=0,d=o.points.length;h<d;h++){let x=o.points[h];this.points.push(x.clone())}return this}toJSON(){let o=super.toJSON();o.points=[];for(let h=0,d=this.points.length;h<d;h++){let x=this.points[h];o.points.push(x.toArray())}return o}fromJSON(o){super.fromJSON(o),this.points=[];for(let h=0,d=o.points.length;h<d;h++){let x=o.points[h];this.points.push(new st().fromArray(x))}return this}}var al=Object.freeze({__proto__:null,ArcCurve:xc,CatmullRomCurve3:yc,CubicBezierCurve:so,CubicBezierCurve3:Sc,EllipseCurve:ea,LineCurve:ro,LineCurve3:Mc,QuadraticBezierCurve:ao,QuadraticBezierCurve3:bc,SplineCurve:oo});class Ec extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(o){this.curves.push(o)}closePath(){let o=this.curves[0].getPoint(0),h=this.curves[this.curves.length-1].getPoint(1);if(!o.equals(h)){let d=o.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new al[d](h,o))}return this}getPoint(o,h){let d=o*this.getLength(),x=this.getCurveLengths(),v=0;while(v<x.length){if(x[v]>=d){let S=x[v]-d,P=this.curves[v],D=P.getLength(),N=D===0?0:1-S/D;return P.getPointAt(N,h)}v++}return null}getLength(){let o=this.getCurveLengths();return o[o.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let o=[],h=0;for(let d=0,x=this.curves.length;d<x;d++)h+=this.curves[d].getLength(),o.push(h);return this.cacheLengths=o,o}getSpacedPoints(o=40){let h=[];for(let d=0;d<=o;d++)h.push(this.getPoint(d/o));if(this.autoClose)h.push(h[0]);return h}getPoints(o=12){let h=[],d;for(let x=0,v=this.curves;x<v.length;x++){let S=v[x],P=S.isEllipseCurve?o*2:S.isLineCurve||S.isLineCurve3?1:S.isSplineCurve?o*S.points.length:o,D=S.getPoints(P);for(let N=0;N<D.length;N++){let F=D[N];if(d&&d.equals(F))continue;h.push(F),d=F}}if(this.autoClose&&h.length>1&&!h[h.length-1].equals(h[0]))h.push(h[0]);return h}copy(o){super.copy(o),this.curves=[];for(let h=0,d=o.curves.length;h<d;h++){let x=o.curves[h];this.curves.push(x.clone())}return this.autoClose=o.autoClose,this.cacheLengths=null,this}toJSON(){let o=super.toJSON();o.autoClose=this.autoClose,o.curves=[];for(let h=0,d=this.curves.length;h<d;h++){let x=this.curves[h];o.curves.push(x.toJSON())}return o}fromJSON(o){super.fromJSON(o),this.autoClose=o.autoClose,this.curves=[];for(let h=0,d=o.curves.length;h<d;h++){let x=o.curves[h];this.curves.push(new al[x.type]().fromJSON(x))}return this.cacheLengths=null,this}}class Ba extends Ec{constructor(o){if(super(),this.type="Path",this.currentPoint=new st,o)this.setFromPoints(o)}setFromPoints(o){this.moveTo(o[0].x,o[0].y);for(let h=1,d=o.length;h<d;h++)this.lineTo(o[h].x,o[h].y);return this}moveTo(o,h){return this.currentPoint.set(o,h),this}lineTo(o,h){let d=new ro(this.currentPoint.clone(),new st(o,h));return this.curves.push(d),this.currentPoint.set(o,h),this}quadraticCurveTo(o,h,d,x){let v=new ao(this.currentPoint.clone(),new st(o,h),new st(d,x));return this.curves.push(v),this.currentPoint.set(d,x),this}bezierCurveTo(o,h,d,x,v,S){let P=new so(this.currentPoint.clone(),new st(o,h),new st(d,x),new st(v,S));return this.curves.push(P),this.currentPoint.set(v,S),this}splineThru(o){let h=[this.currentPoint.clone()].concat(o),d=new oo(h);return this.curves.push(d),this.currentPoint.copy(o[o.length-1]),this}arc(o,h,d,x,v,S){let P=this.currentPoint.x,D=this.currentPoint.y;return this.absarc(o+P,h+D,d,x,v,S),this}absarc(o,h,d,x,v,S){return this.absellipse(o,h,d,d,x,v,S),this}ellipse(o,h,d,x,v,S,P,D){let N=this.currentPoint.x,F=this.currentPoint.y;return this.absellipse(o+N,h+F,d,x,v,S,P,D),this}absellipse(o,h,d,x,v,S,P,D){let N=new ea(o,h,d,x,v,S,P,D);if(this.curves.length>0){let U=N.getPoint(0);if(!U.equals(this.currentPoint))this.lineTo(U.x,U.y)}this.curves.push(N);let F=N.getPoint(1);return this.currentPoint.copy(F),this}copy(o){return super.copy(o),this.currentPoint.copy(o.currentPoint),this}toJSON(){let o=super.toJSON();return o.currentPoint=this.currentPoint.toArray(),o}fromJSON(o){return super.fromJSON(o),this.currentPoint.fromArray(o.currentPoint),this}}class Sr extends Ba{constructor(o){super(o),this.uuid=xr(),this.type="Shape",this.holes=[]}getPointsHoles(o){let h=[];for(let d=0,x=this.holes.length;d<x;d++)h[d]=this.holes[d].getPoints(o);return h}extractPoints(o){return{shape:this.getPoints(o),holes:this.getPointsHoles(o)}}copy(o){super.copy(o),this.holes=[];for(let h=0,d=o.holes.length;h<d;h++){let x=o.holes[h];this.holes.push(x.clone())}return this}toJSON(){let o=super.toJSON();o.uuid=this.uuid,o.holes=[];for(let h=0,d=this.holes.length;h<d;h++){let x=this.holes[h];o.holes.push(x.toJSON())}return o}fromJSON(o){super.fromJSON(o),this.uuid=o.uuid,this.holes=[];for(let h=0,d=o.holes.length;h<d;h++){let x=o.holes[h];this.holes.push(new Ba().fromJSON(x))}return this}}function Uf(o,h,d=2){let x=h&&h.length,v=x?h[0]*d:o.length,S=Wu(o,0,v,d,!0),P=[];if(!S||S.next===S.prev)return P;let D,N,F;if(x)S=Hf(o,h,S,d);if(o.length>80*d){D=o[0],N=o[1];let U=D,O=N;for(let B=d;B<v;B+=d){let z=o[B],W=o[B+1];if(z<D)D=z;if(W<N)N=W;if(z>U)U=z;if(W>O)O=W}F=Math.max(U-D,O-N),F=F!==0?32767/F:0}return kr(S,P,d,D,N,F,0),P}function Wu(o,h,d,x,v){let S;if(v===Qf(o,h,d,x)>0)for(let P=h;P<d;P+=x)S=Ih(P/x|0,o[P],o[P+1],S);else for(let P=d-x;P>=h;P-=x)S=Ih(P/x|0,o[P],o[P+1],S);if(S&&fr(S,S.next))Gr(S),S=S.next;return S}function Fs(o,h){if(!o)return o;if(!h)h=o;let d=o,x;do if(x=!1,!d.steiner&&(fr(d,d.next)||Tn(d.prev,d,d.next)===0)){if(Gr(d),d=h=d.prev,d===d.next)break;x=!0}else d=d.next;while(x||d!==h);return h}function kr(o,h,d,x,v,S,P){if(!o)return;if(!P&&S)$f(o,x,v,S);let D=o;while(o.prev!==o.next){let N=o.prev,F=o.next;if(S?Bf(o,x,v,S):Of(o)){h.push(N.i,o.i,F.i),Gr(o),o=F.next,D=F.next;continue}if(o=F,o===D){if(!P)kr(Fs(o),h,d,x,v,S,1);else if(P===1)o=zf(Fs(o),h),kr(o,h,d,x,v,S,2);else if(P===2)kf(o,h,d,x,v,S);break}}}function Of(o){let h=o.prev,d=o,x=o.next;if(Tn(h,d,x)>=0)return!1;let v=h.x,S=d.x,P=x.x,D=h.y,N=d.y,F=x.y,U=Math.min(v,S,P),O=Math.min(D,N,F),B=Math.max(v,S,P),z=Math.max(D,N,F),W=x.next;while(W!==h){if(W.x>=U&&W.x<=B&&W.y>=O&&W.y<=z&&Fr(v,D,S,N,P,F,W.x,W.y)&&Tn(W.prev,W,W.next)>=0)return!1;W=W.next}return!0}function Bf(o,h,d,x){let v=o.prev,S=o,P=o.next;if(Tn(v,S,P)>=0)return!1;let D=v.x,N=S.x,F=P.x,U=v.y,O=S.y,B=P.y,z=Math.min(D,N,F),W=Math.min(U,O,B),X=Math.max(D,N,F),k=Math.max(U,O,B),H=ol(z,W,h,d,x),Y=ol(X,k,h,d,x),{prevZ:q,nextZ:V}=o;while(q&&q.z>=H&&V&&V.z<=Y){if(q.x>=z&&q.x<=X&&q.y>=W&&q.y<=k&&q!==v&&q!==P&&Fr(D,U,N,O,F,B,q.x,q.y)&&Tn(q.prev,q,q.next)>=0)return!1;if(q=q.prevZ,V.x>=z&&V.x<=X&&V.y>=W&&V.y<=k&&V!==v&&V!==P&&Fr(D,U,N,O,F,B,V.x,V.y)&&Tn(V.prev,V,V.next)>=0)return!1;V=V.nextZ}while(q&&q.z>=H){if(q.x>=z&&q.x<=X&&q.y>=W&&q.y<=k&&q!==v&&q!==P&&Fr(D,U,N,O,F,B,q.x,q.y)&&Tn(q.prev,q,q.next)>=0)return!1;q=q.prevZ}while(V&&V.z<=Y){if(V.x>=z&&V.x<=X&&V.y>=W&&V.y<=k&&V!==v&&V!==P&&Fr(D,U,N,O,F,B,V.x,V.y)&&Tn(V.prev,V,V.next)>=0)return!1;V=V.nextZ}return!0}function zf(o,h){let d=o;do{let x=d.prev,v=d.next.next;if(!fr(x,v)&&Xu(x,d,d.next,v)&&Hr(x,v)&&Hr(v,x))h.push(x.i,d.i,v.i),Gr(d),Gr(d.next),d=o=v;d=d.next}while(d!==o);return Fs(d)}function kf(o,h,d,x,v,S){let P=o;do{let D=P.next.next;while(D!==P.prev){if(P.i!==D.i&&Zf(P,D)){let N=$u(P,D);P=Fs(P,P.next),N=Fs(N,N.next),kr(P,h,d,x,v,S,0),kr(N,h,d,x,v,S,0);return}D=D.next}P=P.next}while(P!==o)}function Hf(o,h,d,x){let v=[];for(let S=0,P=h.length;S<P;S++){let D=h[S]*x,N=S<P-1?h[S+1]*x:o.length,F=Wu(o,D,N,x,!1);if(F===F.next)F.steiner=!0;v.push(Yf(F))}v.sort(Gf);for(let S=0;S<v.length;S++)d=Wf(v[S],d);return d}function Gf(o,h){let d=o.x-h.x;if(d===0){if(d=o.y-h.y,d===0){let x=(o.next.y-o.y)/(o.next.x-o.x),v=(h.next.y-h.y)/(h.next.x-h.x);d=x-v}}return d}function Wf(o,h){let d=Vf(o,h);if(!d)return h;let x=$u(d,o);return Fs(x,x.next),Fs(d,d.next)}function Vf(o,h){let d=h,{x,y:v}=o,S=-1/0,P;if(fr(o,d))return d;do{if(fr(o,d.next))return d.next;else if(v<=d.y&&v>=d.next.y&&d.next.y!==d.y){let O=d.x+(v-d.y)*(d.next.x-d.x)/(d.next.y-d.y);if(O<=x&&O>S){if(S=O,P=d.x<d.next.x?d:d.next,O===x)return P}}d=d.next}while(d!==h);if(!P)return null;let D=P,N=P.x,F=P.y,U=1/0;d=P;do{if(x>=d.x&&d.x>=N&&x!==d.x&&Vu(v<F?x:S,v,N,F,v<F?S:x,v,d.x,d.y)){let O=Math.abs(v-d.y)/(x-d.x);if(Hr(d,o)&&(O<U||O===U&&(d.x>P.x||d.x===P.x&&Xf(P,d))))P=d,U=O}d=d.next}while(d!==D);return P}function Xf(o,h){return Tn(o.prev,o,h.prev)<0&&Tn(h.next,o,o.next)<0}function $f(o,h,d,x){let v=o;do{if(v.z===0)v.z=ol(v.x,v.y,h,d,x);v.prevZ=v.prev,v.nextZ=v.next,v=v.next}while(v!==o);v.prevZ.nextZ=null,v.prevZ=null,qf(v)}function qf(o){let h,d=1;do{let x=o,v;o=null;let S=null;h=0;while(x){h++;let P=x,D=0;for(let F=0;F<d;F++)if(D++,P=P.nextZ,!P)break;let N=d;while(D>0||N>0&&P){if(D!==0&&(N===0||!P||x.z<=P.z))v=x,x=x.nextZ,D--;else v=P,P=P.nextZ,N--;if(S)S.nextZ=v;else o=v;v.prevZ=S,S=v}x=P}S.nextZ=null,d*=2}while(h>1);return o}function ol(o,h,d,x,v){return o=(o-d)*v|0,h=(h-x)*v|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,h=(h|h<<8)&16711935,h=(h|h<<4)&252645135,h=(h|h<<2)&858993459,h=(h|h<<1)&1431655765,o|h<<1}function Yf(o){let h=o,d=o;do{if(h.x<d.x||h.x===d.x&&h.y<d.y)d=h;h=h.next}while(h!==o);return d}function Vu(o,h,d,x,v,S,P,D){return(v-P)*(h-D)>=(o-P)*(S-D)&&(o-P)*(x-D)>=(d-P)*(h-D)&&(d-P)*(S-D)>=(v-P)*(x-D)}function Fr(o,h,d,x,v,S,P,D){return!(o===P&&h===D)&&Vu(o,h,d,x,v,S,P,D)}function Zf(o,h){return o.next.i!==h.i&&o.prev.i!==h.i&&!Jf(o,h)&&(Hr(o,h)&&Hr(h,o)&&Kf(o,h)&&(Tn(o.prev,o,h.prev)||Tn(o,h.prev,h))||fr(o,h)&&Tn(o.prev,o,o.next)>0&&Tn(h.prev,h,h.next)>0)}function Tn(o,h,d){return(h.y-o.y)*(d.x-h.x)-(h.x-o.x)*(d.y-h.y)}function fr(o,h){return o.x===h.x&&o.y===h.y}function Xu(o,h,d,x){let v=Da(Tn(o,h,d)),S=Da(Tn(o,h,x)),P=Da(Tn(d,x,o)),D=Da(Tn(d,x,h));if(v!==S&&P!==D)return!0;if(v===0&&La(o,d,h))return!0;if(S===0&&La(o,x,h))return!0;if(P===0&&La(d,o,x))return!0;if(D===0&&La(d,h,x))return!0;return!1}function La(o,h,d){return h.x<=Math.max(o.x,d.x)&&h.x>=Math.min(o.x,d.x)&&h.y<=Math.max(o.y,d.y)&&h.y>=Math.min(o.y,d.y)}function Da(o){return o>0?1:o<0?-1:0}function Jf(o,h){let d=o;do{if(d.i!==o.i&&d.next.i!==o.i&&d.i!==h.i&&d.next.i!==h.i&&Xu(d,d.next,o,h))return!0;d=d.next}while(d!==o);return!1}function Hr(o,h){return Tn(o.prev,o,o.next)<0?Tn(o,h,o.next)>=0&&Tn(o,o.prev,h)>=0:Tn(o,h,o.prev)<0||Tn(o,o.next,h)<0}function Kf(o,h){let d=o,x=!1,v=(o.x+h.x)/2,S=(o.y+h.y)/2;do{if(d.y>S!==d.next.y>S&&d.next.y!==d.y&&v<(d.next.x-d.x)*(S-d.y)/(d.next.y-d.y)+d.x)x=!x;d=d.next}while(d!==o);return x}function $u(o,h){let d=ll(o.i,o.x,o.y),x=ll(h.i,h.x,h.y),v=o.next,S=h.prev;return o.next=h,h.prev=o,d.next=v,v.prev=d,x.next=d,d.prev=x,S.next=x,x.prev=S,x}function Ih(o,h,d,x){let v=ll(o,h,d);if(!x)v.prev=v,v.next=v;else v.next=x.next,v.prev=x,x.next.prev=v,x.next=v;return v}function Gr(o){if(o.next.prev=o.prev,o.prev.next=o.next,o.prevZ)o.prevZ.nextZ=o.nextZ;if(o.nextZ)o.nextZ.prevZ=o.prevZ}function ll(o,h,d){return{i:o,x:h,y:d,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qf(o,h,d,x){let v=0;for(let S=h,P=d-x;S<d;S+=x)v+=(o[P]-o[S])*(o[S+1]+o[P+1]),P=S;return v}class qu{static triangulate(o,h,d=2){return Uf(o,h,d)}}class Ui{static area(o){let h=o.length,d=0;for(let x=h-1,v=0;v<h;x=v++)d+=o[x].x*o[v].y-o[v].x*o[x].y;return d*.5}static isClockWise(o){return Ui.area(o)<0}static triangulateShape(o,h){let d=[],x=[],v=[];Ph(o),Lh(d,o);let S=o.length;h.forEach(Ph);for(let D=0;D<h.length;D++)x.push(S),S+=h[D].length,Lh(d,h[D]);let P=qu.triangulate(d,x);for(let D=0;D<P.length;D+=3)v.push(P.slice(D,D+3));return v}}function Ph(o){let h=o.length;if(h>2&&o[h-1].equals(o[0]))o.pop()}function Lh(o,h){for(let d=0;d<h.length;d++)o.push(h[d].x),o.push(h[d].y)}class ta extends fi{constructor(o=new Sr([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),h={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:o,options:h},o=Array.isArray(o)?o:[o];let d=this,x=[],v=[];for(let P=0,D=o.length;P<D;P++){let N=o[P];S(N)}this.setAttribute("position",new An(x,3)),this.setAttribute("uv",new An(v,2)),this.computeVertexNormals();function S(P){let D=[],N=h.curveSegments!==void 0?h.curveSegments:12,F=h.steps!==void 0?h.steps:1,U=h.depth!==void 0?h.depth:1,O=h.bevelEnabled!==void 0?h.bevelEnabled:!0,B=h.bevelThickness!==void 0?h.bevelThickness:.2,z=h.bevelSize!==void 0?h.bevelSize:B-.1,W=h.bevelOffset!==void 0?h.bevelOffset:0,X=h.bevelSegments!==void 0?h.bevelSegments:3,k=h.extrudePath,H=h.UVGenerator!==void 0?h.UVGenerator:jf,Y,q=!1,V,ie,ae,G;if(k){Y=k.getSpacedPoints(F),q=!0,O=!1;let be=k.isCatmullRomCurve3?k.closed:!1;V=k.computeFrenetFrames(F,be),ie=new ye,ae=new ye,G=new ye}if(!O)X=0,B=0,z=0,W=0;let ne=P.extractPoints(N),{shape:le,holes:ue}=ne;if(!Ui.isClockWise(le)){le=le.reverse();for(let be=0,ke=ue.length;be<ke;be++){let $e=ue[be];if(Ui.isClockWise($e))ue[be]=$e.reverse()}}function xe(be){let ft=be[0];for(let tt=1;tt<=be.length;tt++){let _t=tt%be.length,St=be[_t],zt=St.x-ft.x,Nt=St.y-ft.y,Jt=zt*zt+Nt*Nt,me=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(ft.x),Math.abs(ft.y)),vn=10000000000000001e-36*me*me;if(Jt<=vn){be.splice(_t,1),tt--;continue}ft=St}}xe(le),ue.forEach(xe);let we=ue.length,ce=le;for(let be=0;be<we;be++){let ke=ue[be];le=le.concat(ke)}function ve(be,ke,$e){if(!ke)Ut("ExtrudeGeometry: vec does not exist");return be.clone().addScaledVector(ke,$e)}let Se=le.length;function _e(be,ke,$e){let ft,tt,_t,St=be.x-ke.x,zt=be.y-ke.y,Nt=$e.x-be.x,Jt=$e.y-be.y,me=St*St+zt*zt,vn=St*Jt-zt*Nt;if(Math.abs(vn)>Number.EPSILON){let kt=Math.sqrt(me),rn=Math.sqrt(Nt*Nt+Jt*Jt),at=ke.x-zt/kt,an=ke.y+St/kt,Rt=$e.x-Jt/rn,Lt=$e.y+Nt/rn,ln=((Rt-at)*Jt-(Lt-an)*Nt)/(St*Jt-zt*Nt);ft=at+St*ln-be.x,tt=an+zt*ln-be.y;let oe=ft*ft+tt*tt;if(oe<=2)return new st(ft,tt);else _t=Math.sqrt(oe/2)}else{let kt=!1;if(St>Number.EPSILON){if(Nt>Number.EPSILON)kt=!0}else if(St<-Number.EPSILON){if(Nt<-Number.EPSILON)kt=!0}else if(Math.sign(zt)===Math.sign(Jt))kt=!0;if(kt)ft=-zt,tt=St,_t=Math.sqrt(me);else ft=St,tt=zt,_t=Math.sqrt(me/2)}return new st(ft/_t,tt/_t)}let Ge=[];for(let be=0,ke=ce.length,$e=ke-1,ft=be+1;be<ke;be++,$e++,ft++){if($e===ke)$e=0;if(ft===ke)ft=0;Ge[be]=_e(ce[be],ce[$e],ce[ft])}let de=[],Ce,Be=Ge.concat();for(let be=0,ke=we;be<ke;be++){let $e=ue[be];Ce=[];for(let ft=0,tt=$e.length,_t=tt-1,St=ft+1;ft<tt;ft++,_t++,St++){if(_t===tt)_t=0;if(St===tt)St=0;Ce[ft]=_e($e[ft],$e[_t],$e[St])}de.push(Ce),Be=Be.concat(Ce)}let lt;if(X===0)lt=Ui.triangulateShape(ce,ue);else{let be=[],ke=[];for(let $e=0;$e<X;$e++){let ft=$e/X,tt=B*Math.cos(ft*Math.PI/2),_t=z*Math.sin(ft*Math.PI/2)+W;for(let St=0,zt=ce.length;St<zt;St++){let Nt=ve(ce[St],Ge[St],_t);if(ht(Nt.x,Nt.y,-tt),ft===0)be.push(Nt)}for(let St=0,zt=we;St<zt;St++){let Nt=ue[St];Ce=de[St];let Jt=[];for(let me=0,vn=Nt.length;me<vn;me++){let kt=ve(Nt[me],Ce[me],_t);if(ht(kt.x,kt.y,-tt),ft===0)Jt.push(kt)}if(ft===0)ke.push(Jt)}}lt=Ui.triangulateShape(be,ke)}let De=lt.length,Ve=z+W;for(let be=0;be<Se;be++){let ke=O?ve(le[be],Be[be],Ve):le[be];if(!q)ht(ke.x,ke.y,0);else ae.copy(V.normals[0]).multiplyScalar(ke.x),ie.copy(V.binormals[0]).multiplyScalar(ke.y),G.copy(Y[0]).add(ae).add(ie),ht(G.x,G.y,G.z)}for(let be=1;be<=F;be++)for(let ke=0;ke<Se;ke++){let $e=O?ve(le[ke],Be[ke],Ve):le[ke];if(!q)ht($e.x,$e.y,U/F*be);else ae.copy(V.normals[be]).multiplyScalar($e.x),ie.copy(V.binormals[be]).multiplyScalar($e.y),G.copy(Y[be]).add(ae).add(ie),ht(G.x,G.y,G.z)}for(let be=X-1;be>=0;be--){let ke=be/X,$e=B*Math.cos(ke*Math.PI/2),ft=z*Math.sin(ke*Math.PI/2)+W;for(let tt=0,_t=ce.length;tt<_t;tt++){let St=ve(ce[tt],Ge[tt],ft);ht(St.x,St.y,U+$e)}for(let tt=0,_t=ue.length;tt<_t;tt++){let St=ue[tt];Ce=de[tt];for(let zt=0,Nt=St.length;zt<Nt;zt++){let Jt=ve(St[zt],Ce[zt],ft);if(!q)ht(Jt.x,Jt.y,U+$e);else ht(Jt.x,Jt.y+Y[F-1].y,Y[F-1].x+$e)}}}ct(),Mt();function ct(){let be=x.length/3;if(O){let ke=0,$e=Se*ke;for(let ft=0;ft<De;ft++){let tt=lt[ft];Wt(tt[2]+$e,tt[1]+$e,tt[0]+$e)}ke=F+X*2,$e=Se*ke;for(let ft=0;ft<De;ft++){let tt=lt[ft];Wt(tt[0]+$e,tt[1]+$e,tt[2]+$e)}}else{for(let ke=0;ke<De;ke++){let $e=lt[ke];Wt($e[2],$e[1],$e[0])}for(let ke=0;ke<De;ke++){let $e=lt[ke];Wt($e[0]+Se*F,$e[1]+Se*F,$e[2]+Se*F)}}d.addGroup(be,x.length/3-be,0)}function Mt(){let be=x.length/3,ke=0;Et(ce,ke),ke+=ce.length;for(let $e=0,ft=ue.length;$e<ft;$e++){let tt=ue[$e];Et(tt,ke),ke+=tt.length}d.addGroup(be,x.length/3-be,1)}function Et(be,ke){let $e=be.length;while(--$e>=0){let ft=$e,tt=$e-1;if(tt<0)tt=be.length-1;for(let _t=0,St=F+X*2;_t<St;_t++){let zt=Se*_t,Nt=Se*(_t+1),Jt=ke+ft+zt,me=ke+tt+zt,vn=ke+tt+Nt,kt=ke+ft+Nt;Ot(Jt,me,vn,kt)}}}function ht(be,ke,$e){D.push(be),D.push(ke),D.push($e)}function Wt(be,ke,$e){wt(be),wt(ke),wt($e);let ft=x.length/3,tt=H.generateTopUV(d,x,ft-3,ft-2,ft-1);ze(tt[0]),ze(tt[1]),ze(tt[2])}function Ot(be,ke,$e,ft){wt(be),wt(ke),wt(ft),wt(ke),wt($e),wt(ft);let tt=x.length/3,_t=H.generateSideWallUV(d,x,tt-6,tt-3,tt-2,tt-1);ze(_t[0]),ze(_t[1]),ze(_t[3]),ze(_t[1]),ze(_t[2]),ze(_t[3])}function wt(be){x.push(D[be*3+0]),x.push(D[be*3+1]),x.push(D[be*3+2])}function ze(be){v.push(be.x),v.push(be.y)}}}copy(o){return super.copy(o),this.parameters=Object.assign({},o.parameters),this}toJSON(){let o=super.toJSON(),h=this.parameters.shapes,d=this.parameters.options;return ep(h,d,o)}static fromJSON(o,h){let d=[];for(let v=0,S=o.shapes.length;v<S;v++){let P=h[o.shapes[v]];d.push(P)}let x=o.options.extrudePath;if(x!==void 0)o.options.extrudePath=new al[x.type]().fromJSON(x);return new ta(d,o.options)}}var jf={generateTopUV:function(o,h,d,x,v){let S=h[d*3],P=h[d*3+1],D=h[x*3],N=h[x*3+1],F=h[v*3],U=h[v*3+1];return[new st(S,P),new st(D,N),new st(F,U)]},generateSideWallUV:function(o,h,d,x,v,S){let P=h[d*3],D=h[d*3+1],N=h[d*3+2],F=h[x*3],U=h[x*3+1],O=h[x*3+2],B=h[v*3],z=h[v*3+1],W=h[v*3+2],X=h[S*3],k=h[S*3+1],H=h[S*3+2];if(Math.abs(D-U)<Math.abs(P-F))return[new st(P,1-N),new st(F,1-O),new st(B,1-W),new st(X,1-H)];else return[new st(D,1-N),new st(U,1-O),new st(z,1-W),new st(k,1-H)]}};function ep(o,h,d){if(d.shapes=[],Array.isArray(o))for(let x=0,v=o.length;x<v;x++){let S=o[x];d.shapes.push(S.uuid)}else d.shapes.push(o.uuid);if(d.options=Object.assign({},h),h.extrudePath!==void 0)d.options.extrudePath=h.extrudePath.toJSON();return d}class Hi extends fi{constructor(o=1,h=1,d=1,x=1){super(),this.type="PlaneGeometry",this.parameters={width:o,height:h,widthSegments:d,heightSegments:x};let v=o/2,S=h/2,P=Math.floor(d),D=Math.floor(x),N=P+1,F=D+1,U=o/P,O=h/D,B=[],z=[],W=[],X=[];for(let k=0;k<F;k++){let H=k*O-S;for(let Y=0;Y<N;Y++){let q=Y*U-v;z.push(q,-H,0),W.push(0,0,1),X.push(Y/P),X.push(1-k/D)}}for(let k=0;k<D;k++)for(let H=0;H<P;H++){let Y=H+N*k,q=H+N*(k+1),V=H+1+N*(k+1),ie=H+1+N*k;B.push(Y,q,ie),B.push(q,V,ie)}this.setIndex(B),this.setAttribute("position",new An(z,3)),this.setAttribute("normal",new An(W,3)),this.setAttribute("uv",new An(X,2))}copy(o){return super.copy(o),this.parameters=Object.assign({},o.parameters),this}static fromJSON(o){return new Hi(o.width,o.height,o.widthSegments,o.heightSegments)}}class na extends fi{constructor(o=new Sr([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),h=12){super(),this.type="ShapeGeometry",this.parameters={shapes:o,curveSegments:h};let d=[],x=[],v=[],S=[],P=0,D=0;if(Array.isArray(o)===!1)N(o);else for(let F=0;F<o.length;F++)N(o[F]),this.addGroup(P,D,F),P+=D,D=0;this.setIndex(d),this.setAttribute("position",new An(x,3)),this.setAttribute("normal",new An(v,3)),this.setAttribute("uv",new An(S,2));function N(F){let U=x.length/3,O=F.extractPoints(h),{shape:B,holes:z}=O;if(Ui.isClockWise(B)===!1)B=B.reverse();for(let X=0,k=z.length;X<k;X++){let H=z[X];if(Ui.isClockWise(H)===!0)z[X]=H.reverse()}let W=Ui.triangulateShape(B,z);for(let X=0,k=z.length;X<k;X++){let H=z[X];B=B.concat(H)}for(let X=0,k=B.length;X<k;X++){let H=B[X];x.push(H.x,H.y,0),v.push(0,0,1),S.push(H.x,H.y)}for(let X=0,k=W.length;X<k;X++){let H=W[X],Y=H[0]+U,q=H[1]+U,V=H[2]+U;d.push(Y,q,V),D+=3}}}copy(o){return super.copy(o),this.parameters=Object.assign({},o.parameters),this}toJSON(){let o=super.toJSON(),h=this.parameters.shapes;return tp(h,o)}static fromJSON(o,h){let d=[];for(let x=0,v=o.shapes.length;x<v;x++){let S=h[o.shapes[x]];d.push(S)}return new na(d,o.curveSegments)}}function tp(o,h){if(h.shapes=[],Array.isArray(o))for(let d=0,x=o.length;d<x;d++){let v=o[d];h.shapes.push(v.uuid)}else h.shapes.push(o.uuid);return h}class lo extends bs{constructor(o){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $t(0),this.transparent=!0,this.fog=!0,this.setValues(o)}copy(o){return super.copy(o),this.color.copy(o.color),this.fog=o.fog,this}}function Hs(o){let h={};for(let d in o){h[d]={};for(let x in o[d]){let v=o[d][x];if(Dh(v))if(v.isRenderTargetTexture)Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),h[d][x]=null;else h[d][x]=v.clone();else if(Array.isArray(v))if(Dh(v[0])){let S=[];for(let P=0,D=v.length;P<D;P++)S[P]=v[P].clone();h[d][x]=S}else h[d][x]=v.slice();else h[d][x]=v}}return h}function Zn(o){let h={};for(let d=0;d<o.length;d++){let x=Hs(o[d]);for(let v in x)h[v]=x[v]}return h}function Dh(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function np(o){let h=[];for(let d=0;d<o.length;d++)h.push(o[d].clone());return h}function Tc(o){let h=o.getRenderTarget();if(h===null)return o.outputColorSpace;if(h.isXRRenderTarget===!0)return h.texture.colorSpace;return tn.workingColorSpace}var Yu={clone:Hs,merge:Zn},ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ls extends bs{constructor(o){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,o!==void 0)this.setValues(o)}copy(o){return super.copy(o),this.fragmentShader=o.fragmentShader,this.vertexShader=o.vertexShader,this.uniforms=Hs(o.uniforms),this.uniformsGroups=np(o.uniformsGroups),this.defines=Object.assign({},o.defines),this.wireframe=o.wireframe,this.wireframeLinewidth=o.wireframeLinewidth,this.fog=o.fog,this.lights=o.lights,this.clipping=o.clipping,this.extensions=Object.assign({},o.extensions),this.glslVersion=o.glslVersion,this.defaultAttributeValues=Object.assign({},o.defaultAttributeValues),this.index0AttributeName=o.index0AttributeName,this.uniformsNeedUpdate=o.uniformsNeedUpdate,this}toJSON(o){let h=super.toJSON(o);h.glslVersion=this.glslVersion,h.uniforms={};for(let x in this.uniforms){let S=this.uniforms[x].value;if(S&&S.isTexture)h.uniforms[x]={type:"t",value:S.toJSON(o).uuid};else if(S&&S.isColor)h.uniforms[x]={type:"c",value:S.getHex()};else if(S&&S.isVector2)h.uniforms[x]={type:"v2",value:S.toArray()};else if(S&&S.isVector3)h.uniforms[x]={type:"v3",value:S.toArray()};else if(S&&S.isVector4)h.uniforms[x]={type:"v4",value:S.toArray()};else if(S&&S.isMatrix3)h.uniforms[x]={type:"m3",value:S.toArray()};else if(S&&S.isMatrix4)h.uniforms[x]={type:"m4",value:S.toArray()};else h.uniforms[x]={value:S}}if(Object.keys(this.defines).length>0)h.defines=this.defines;h.vertexShader=this.vertexShader,h.fragmentShader=this.fragmentShader,h.lights=this.lights,h.clipping=this.clipping;let d={};for(let x in this.extensions)if(this.extensions[x]===!0)d[x]=!0;if(Object.keys(d).length>0)h.extensions=d;return h}fromJSON(o,h){if(super.fromJSON(o,h),o.uniforms!==void 0)for(let d in o.uniforms){let x=o.uniforms[d];switch(this.uniforms[d]={},x.type){case"t":this.uniforms[d].value=h[x.value]||null;break;case"c":this.uniforms[d].value=new $t().setHex(x.value);break;case"v2":this.uniforms[d].value=new st().fromArray(x.value);break;case"v3":this.uniforms[d].value=new ye().fromArray(x.value);break;case"v4":this.uniforms[d].value=new wn().fromArray(x.value);break;case"m3":this.uniforms[d].value=new Ht().fromArray(x.value);break;case"m4":this.uniforms[d].value=new _n().fromArray(x.value);break;default:this.uniforms[d].value=x.value}}if(o.defines!==void 0)this.defines=o.defines;if(o.vertexShader!==void 0)this.vertexShader=o.vertexShader;if(o.fragmentShader!==void 0)this.fragmentShader=o.fragmentShader;if(o.glslVersion!==void 0)this.glslVersion=o.glslVersion;if(o.extensions!==void 0)for(let d in o.extensions)this.extensions[d]=o.extensions[d];if(o.lights!==void 0)this.lights=o.lights;if(o.clipping!==void 0)this.clipping=o.clipping;return this}}class wc extends ls{constructor(o){super(o),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ai extends bs{constructor(o){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(o)}copy(o){return super.copy(o),this.defines={STANDARD:""},this.color.copy(o.color),this.roughness=o.roughness,this.metalness=o.metalness,this.map=o.map,this.lightMap=o.lightMap,this.lightMapIntensity=o.lightMapIntensity,this.aoMap=o.aoMap,this.aoMapIntensity=o.aoMapIntensity,this.emissive.copy(o.emissive),this.emissiveMap=o.emissiveMap,this.emissiveIntensity=o.emissiveIntensity,this.bumpMap=o.bumpMap,this.bumpScale=o.bumpScale,this.normalMap=o.normalMap,this.normalMapType=o.normalMapType,this.normalScale.copy(o.normalScale),this.displacementMap=o.displacementMap,this.displacementScale=o.displacementScale,this.displacementBias=o.displacementBias,this.roughnessMap=o.roughnessMap,this.metalnessMap=o.metalnessMap,this.alphaMap=o.alphaMap,this.envMap=o.envMap,this.envMapRotation.copy(o.envMapRotation),this.envMapIntensity=o.envMapIntensity,this.wireframe=o.wireframe,this.wireframeLinewidth=o.wireframeLinewidth,this.wireframeLinecap=o.wireframeLinecap,this.wireframeLinejoin=o.wireframeLinejoin,this.flatShading=o.flatShading,this.fog=o.fog,this}}class Ac extends bs{constructor(o){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(o)}copy(o){return super.copy(o),this.depthPacking=o.depthPacking,this.map=o.map,this.alphaMap=o.alphaMap,this.displacementMap=o.displacementMap,this.displacementScale=o.displacementScale,this.displacementBias=o.displacementBias,this.wireframe=o.wireframe,this.wireframeLinewidth=o.wireframeLinewidth,this}}class Rc extends bs{constructor(o){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(o)}copy(o){return super.copy(o),this.map=o.map,this.alphaMap=o.alphaMap,this.displacementMap=o.displacementMap,this.displacementScale=o.displacementScale,this.displacementBias=o.displacementBias,this}}function lr(o,h){if(!o||o.constructor===h)return o;if(typeof h.BYTES_PER_ELEMENT==="number")return new h(o);return Array.prototype.slice.call(o)}function Na(o){return o!==void 0&&o.inTangents!==void 0&&o.outTangents!==void 0}class Gs{constructor(o,h,d,x){this.parameterPositions=o,this._cachedIndex=0,this.resultBuffer=x!==void 0?x:new h.constructor(d),this.sampleValues=h,this.valueSize=d,this.settings=null,this.DefaultSettings_={}}evaluate(o){let h=this.parameterPositions,d=this._cachedIndex,x=h[d],v=h[d-1];n:{e:{let S;t:{i:if(!(o<x)){for(let P=d+2;;){if(x===void 0){if(o<v)break i;return d=h.length,this._cachedIndex=d,this.copySampleValue_(d-1)}if(d===P)break;if(v=x,x=h[++d],o<x)break e}S=h.length;break t}if(!(o>=v)){let P=h[1];if(o<P)d=2,v=P;for(let D=d-2;;){if(v===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(d===D)break;if(x=v,v=h[--d-1],o>=v)break e}S=d,d=0;break t}break n}while(d<S){let P=d+S>>>1;if(o<h[P])S=P;else d=P+1}if(x=h[d],v=h[d-1],v===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(x===void 0)return d=h.length,this._cachedIndex=d,this.copySampleValue_(d-1)}this._cachedIndex=d,this.intervalChanged_(d,v,x)}return this.interpolate_(d,v,o,x)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(o){let h=this.resultBuffer,d=this.sampleValues,x=this.valueSize,v=o*x;for(let S=0;S!==x;++S)h[S]=d[v+S];return h}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Cc extends Gs{constructor(o,h,d,x){super(o,h,d,x),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(o,h,d){let x=this.parameterPositions,v=o-2,S=o+1,P=x[v],D=x[S];if(P===void 0)switch(this.getSettings_().endingStart){case 2401:v=o,P=2*h-d;break;case 2402:v=x.length-2,P=h+x[v]-x[v+1];break;default:v=o,P=d}if(D===void 0)switch(this.getSettings_().endingEnd){case 2401:S=o,D=2*d-h;break;case 2402:S=1,D=d+x[1]-x[0];break;default:S=o-1,D=h}let N=(d-h)*.5,F=this.valueSize;this._weightPrev=N/(h-P),this._weightNext=N/(D-d),this._offsetPrev=v*F,this._offsetNext=S*F}interpolate_(o,h,d,x){let v=this.resultBuffer,S=this.sampleValues,P=this.valueSize,D=o*P,N=D-P,F=this._offsetPrev,U=this._offsetNext,O=this._weightPrev,B=this._weightNext,z=(d-h)/(x-h),W=z*z,X=W*z,k=-O*X+2*O*W-O*z,H=(1+O)*X+(-1.5-2*O)*W+(-.5+O)*z+1,Y=(-1-B)*X+(1.5+B)*W+.5*z,q=B*X-B*W;for(let V=0;V!==P;++V)v[V]=k*S[F+V]+H*S[N+V]+Y*S[D+V]+q*S[U+V];return v}}class Ic extends Gs{constructor(o,h,d,x){super(o,h,d,x)}interpolate_(o,h,d,x){let v=this.resultBuffer,S=this.sampleValues,P=this.valueSize,D=o*P,N=D-P,F=(d-h)/(x-h),U=1-F;for(let O=0;O!==P;++O)v[O]=S[N+O]*U+S[D+O]*F;return v}}class Pc extends Gs{constructor(o,h,d,x){super(o,h,d,x)}interpolate_(o){return this.copySampleValue_(o-1)}}class Lc extends Gs{interpolate_(o,h,d,x){let v=this.resultBuffer,S=this.sampleValues,P=this.valueSize,D=o*P,N=D-P,F=this.inTangents,U=this.outTangents;if(!F||!U){let z=(d-h)/(x-h),W=1-z;for(let X=0;X!==P;++X)v[X]=S[N+X]*W+S[D+X]*z;return v}let O=P*2,B=o-1;for(let z=0;z!==P;++z){let W=S[N+z],X=S[D+z],k=B*O+z*2,H=U[k],Y=U[k+1],q=o*O+z*2,V=F[q],ie=F[q+1],ae=ap(d,h,H,V,x);v[z]=Zu(ae,W,Y,ie,X)}return v}}function Zu(o,h,d,x,v){let S=1-o;return S*S*S*h+3*S*S*o*d+3*S*o*o*x+o*o*o*v}function rp(o,h,d,x,v){let S=1-o;return 3*S*S*(d-h)+6*S*o*(x-d)+3*o*o*(v-x)}function ap(o,h,d,x,v){let S=(o-h)/(v-h);for(let P=0;P<8;P++){let D=Zu(S,h,d,x,v)-o;if(Math.abs(D)<1e-10)break;let N=rp(S,h,d,x,v);if(Math.abs(N)<1e-10)break;S=Math.max(0,Math.min(1,S-D/N))}return S}class mi{constructor(o,h,d,x){if(o===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(h===void 0||h.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+o);this.name=o,this.times=lr(h,this.TimeBufferType),this.values=lr(d,this.ValueBufferType),this.setInterpolation(x||this.DefaultInterpolation)}static toJSON(o){let h=o.constructor,d;if(h.toJSON!==this.toJSON)d=h.toJSON(o);else{d={name:o.name,times:lr(o.times,Array),values:lr(o.values,Array)};let x=o.getInterpolation();if(x!==o.DefaultInterpolation)d.interpolation=x;if(Na(o.settings))d.settings={inTangents:lr(o.settings.inTangents,Array),outTangents:lr(o.settings.outTangents,Array)}}return d.type=o.ValueTypeName,d}InterpolantFactoryMethodDiscrete(o){return new Pc(this.times,this.values,this.getValueSize(),o)}InterpolantFactoryMethodLinear(o){return new Ic(this.times,this.values,this.getValueSize(),o)}InterpolantFactoryMethodSmooth(o){return new Cc(this.times,this.values,this.getValueSize(),o)}InterpolantFactoryMethodBezier(o){let h=new Lc(this.times,this.values,this.getValueSize(),o);if(this.settings)h.inTangents=this.settings.inTangents,h.outTangents=this.settings.outTangents;return h}setInterpolation(o){let h;switch(o){case 2300:h=this.InterpolantFactoryMethodDiscrete;break;case 2301:h=this.InterpolantFactoryMethodLinear;break;case 2302:h=this.InterpolantFactoryMethodSmooth;break;case 2303:h=this.InterpolantFactoryMethodBezier;break}if(h===void 0){let d="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(o!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(d);return Ft("KeyframeTrack:",d),this}return this.createInterpolant=h,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(o){if(o!==0){let h=this.times;for(let d=0,x=h.length;d!==x;++d)h[d]+=o;if(Na(this.settings))Nh(this.settings.inTangents,o),Nh(this.settings.outTangents,o)}return this}scale(o){if(o!==1){let h=this.times;for(let d=0,x=h.length;d!==x;++d)h[d]*=o;if(Na(this.settings))Fh(this.settings.inTangents,o),Fh(this.settings.outTangents,o)}return this}trim(o,h){let d=this.times,x=d.length,v=0,S=x-1;while(v!==x&&d[v]<o)++v;while(S!==-1&&d[S]>h)--S;if(++S,v!==0||S!==x){if(v>=S)S=Math.max(S,1),v=S-1;let P=this.getValueSize();this.times=d.slice(v,S),this.values=this.values.slice(v*P,S*P)}return this}validate(){let o=!0,h=this.getValueSize();if(h-Math.floor(h)!==0)Ut("KeyframeTrack: Invalid value size in track.",this),o=!1;let d=this.times,x=this.values,v=d.length;if(v===0)Ut("KeyframeTrack: Track is empty.",this),o=!1;let S=null;for(let P=0;P!==v;P++){let D=d[P];if(typeof D==="number"&&isNaN(D)){Ut("KeyframeTrack: Time is not a valid number.",this,P,D),o=!1;break}if(S!==null&&S>D){Ut("KeyframeTrack: Out of order keys.",this,P,D,S),o=!1;break}S=D}if(x!==void 0){if(of(x))for(let P=0,D=x.length;P!==D;++P){let N=x[P];if(isNaN(N)){Ut("KeyframeTrack: Value is not a valid number.",this,P,N),o=!1;break}}}return o}optimize(){let o=this.times.slice(),h=this.values.slice(),d=this.getValueSize(),x=this.getInterpolation()===2302,v=o.length-1,S=1;for(let P=1;P<v;++P){let D=!1,N=o[P],F=o[P+1];if(N!==F&&(P!==1||N!==o[0]))if(!x){let U=P*d,O=U-d,B=U+d;for(let z=0;z!==d;++z){let W=h[U+z];if(W!==h[O+z]||W!==h[B+z]){D=!0;break}}}else D=!0;if(D){if(P!==S){o[S]=o[P];let U=P*d,O=S*d;for(let B=0;B!==d;++B)h[O+B]=h[U+B]}++S}}if(v>0){o[S]=o[v];for(let P=v*d,D=S*d,N=0;N!==d;++N)h[D+N]=h[P+N];++S}if(S!==o.length)this.times=o.slice(0,S),this.values=h.slice(0,S*d);else this.times=o,this.values=h;return this}clone(){let o=this.times.slice(),h=this.values.slice(),x=new this.constructor(this.name,o,h);if(x.createInterpolant=this.createInterpolant,Na(this.settings))x.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return x}}function Nh(o,h){for(let d=0,x=o.length;d!==x;d+=2)o[d]+=h}function Fh(o,h){for(let d=0,x=o.length;d!==x;d+=2)o[d]*=h}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=2301;class Ws extends mi{constructor(o,h,d){super(o,h,d)}}Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=2300;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class Dc extends mi{constructor(o,h,d,x){super(o,h,d,x)}}Dc.prototype.ValueTypeName="color";class Nc extends mi{constructor(o,h,d,x){super(o,h,d,x)}}Nc.prototype.ValueTypeName="number";class Fc extends Gs{constructor(o,h,d,x){super(o,h,d,x)}interpolate_(o,h,d,x){let v=this.resultBuffer,S=this.sampleValues,P=this.valueSize,D=(d-h)/(x-h),N=o*P;for(let F=N+P;N!==F;N+=4)os.slerpFlat(v,0,S,N-P,S,N,D);return v}}class co extends mi{constructor(o,h,d,x){super(o,h,d,x)}InterpolantFactoryMethodLinear(o){return new Fc(this.times,this.values,this.getValueSize(),o)}}co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;class Vs extends mi{constructor(o,h,d){super(o,h,d)}}Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=2300;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;class Uc extends mi{constructor(o,h,d,x){super(o,h,d,x)}}Uc.prototype.ValueTypeName="vector";class Oc{constructor(o,h,d){let x=this,v=!1,S=0,P=0,D=void 0,N=[];this.onStart=void 0,this.onLoad=o,this.onProgress=h,this.onError=d,this._abortController=null,this.itemStart=function(F){if(P++,v===!1){if(x.onStart!==void 0)x.onStart(F,S,P)}v=!0},this.itemEnd=function(F){if(S++,x.onProgress!==void 0)x.onProgress(F,S,P);if(S===P){if(v=!1,x.onLoad!==void 0)x.onLoad()}},this.itemError=function(F){if(x.onError!==void 0)x.onError(F)},this.resolveURL=function(F){if(F=F.normalize("NFC"),D)return D(F);return F},this.setURLModifier=function(F){return D=F,this},this.addHandler=function(F,U){return N.push(F,U),this},this.removeHandler=function(F){let U=N.indexOf(F);if(U!==-1)N.splice(U,2);return this},this.getHandler=function(F){for(let U=0,O=N.length;U<O;U+=2){let B=N[U],z=N[U+1];if(B.global)B.lastIndex=0;if(B.test(F))return z}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Ju=new Oc;class Bc{constructor(o){if(this.manager=o!==void 0?o:Ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(o,h){let d=this;return new Promise(function(x,v){d.load(o,x,h,v)})}parse(){}setCrossOrigin(o){return this.crossOrigin=o,this}setWithCredentials(o){return this.withCredentials=o,this}setPath(o){return this.path=o,this}setResourcePath(o){return this.resourcePath=o,this}setRequestHeader(o){return this.requestHeader=o,this}setPriority(o){return this.priority=o,this}setCache(o){return this.cache=o,this}abort(){return this}}Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Mr extends kn{static registerNode(o){this.prototype._lightNode=o}constructor(o,h=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(o),this.intensity=h}copy(o,h){return super.copy(o,h),this.color.copy(o.color),this.intensity=o.intensity,this}toJSON(o){let h=super.toJSON(o);return h.object.color=this.color.getHex(),h.object.intensity=this.intensity,h}}class ho extends Mr{constructor(o,h,d){super(o,d),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(h)}copy(o,h){return super.copy(o,h),this.groundColor.copy(o.groundColor),this}toJSON(o){let h=super.toJSON(o);return h.object.groundColor=this.groundColor.getHex(),h}}var rl=new _n,Uh=new ye,Oh=new ye;class uo{constructor(o){this.camera=o,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new _n,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new wn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(o){let h=this.camera;Uh.setFromMatrixPosition(o.matrixWorld),h.position.copy(Uh),Oh.setFromMatrixPosition(o.target.matrixWorld),h.lookAt(Oh),h.updateMatrixWorld(),this._updateMatrix(h,this.matrix,this._frustum)}_updateMatrix(o,h,d,x){rl.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),d.setFromProjectionMatrix(rl,o.coordinateSystem,o.reversedDepth);let v=this._frameExtents,S=x?x.z/v.x:1,P=x?x.w/v.y:1,D=x?x.x/v.x:0,N=x?x.y/v.y:0;if(o.coordinateSystem===2001||o.reversedDepth)h.set(.5*S,0,0,.5*S+D,0,.5*P,0,.5*P+N,0,0,1,0,0,0,0,1);else h.set(.5*S,0,0,.5*S+D,0,.5*P,0,.5*P+N,0,0,.5,.5,0,0,0,1);h.multiply(rl)}getViewport(o){return this._viewports[o]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(o){return this.camera=o.camera.clone(),this.intensity=o.intensity,this.bias=o.bias,this.radius=o.radius,this.autoUpdate=o.autoUpdate,this.needsUpdate=o.needsUpdate,this.normalBias=o.normalBias,this.blurSamples=o.blurSamples,this.mapSize.copy(o.mapSize),this.mapType=o.mapType,this.biasNode=o.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let o={};return o.intensity=this.intensity,o.bias=this.bias,o.normalBias=this.normalBias,o.radius=this.radius,o.blurSamples=this.blurSamples,o.mapSize=this.mapSize.toArray(),o.mapType=this.mapType,o.camera=this.camera.toJSON(!1).object,delete o.camera.matrix,o}}var Fa=new ye,Ua=new os,Ni=new ye;class fo extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _n,this.projectionMatrix=new _n,this.projectionMatrixInverse=new _n,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(o,h){return super.copy(o,h),this.matrixWorldInverse.copy(o.matrixWorldInverse),this.projectionMatrix.copy(o.projectionMatrix),this.projectionMatrixInverse.copy(o.projectionMatrixInverse),this.coordinateSystem=o.coordinateSystem,this}getWorldDirection(o){return super.getWorldDirection(o).negate()}updateMatrixWorld(o){if(super.updateMatrixWorld(o),this.matrixWorld.decompose(Fa,Ua,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Fa,Ua,Ni.set(1,1,1)).invert()}updateWorldMatrix(o,h,d=!1){if(super.updateWorldMatrix(o,h,d),this.matrixWorld.decompose(Fa,Ua,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Fa,Ua,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var xs=new ye,Bh=new st,zh=new st;class jn extends fo{constructor(o=50,h=1,d=.1,x=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=o,this.zoom=1,this.near=d,this.far=x,this.focus=10,this.aspect=h,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(o,h){return super.copy(o,h),this.fov=o.fov,this.zoom=o.zoom,this.near=o.near,this.far=o.far,this.focus=o.focus,this.aspect=o.aspect,this.view=o.view===null?null:Object.assign({},o.view),this.filmGauge=o.filmGauge,this.filmOffset=o.filmOffset,this}setFocalLength(o){let h=.5*this.getFilmHeight()/o;this.fov=Oa*2*Math.atan(h),this.updateProjectionMatrix()}getFocalLength(){let o=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/o}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(o,h,d){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),h.set(xs.x,xs.y).multiplyScalar(-o/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),d.set(xs.x,xs.y).multiplyScalar(-o/xs.z)}getViewSize(o,h){return this.getViewBounds(o,Bh,zh),h.subVectors(zh,Bh)}setViewOffset(o,h,d,x,v,S){if(this.aspect=o/h,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=o,this.view.fullHeight=h,this.view.offsetX=d,this.view.offsetY=x,this.view.width=v,this.view.height=S,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let o=this.near,h=o*Math.tan(Fo*.5*this.fov)/this.zoom,d=2*h,x=this.aspect*d,v=-.5*x,S=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:D,fullHeight:N}=S;v+=S.offsetX*x/D,h-=S.offsetY*d/N,x*=S.width/D,d*=S.height/N}let P=this.filmOffset;if(P!==0)v+=o*P/this.getFilmWidth();this.projectionMatrix.makePerspective(v,v+x,h,h-d,o,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(o){let h=super.toJSON(o);if(h.object.fov=this.fov,h.object.zoom=this.zoom,h.object.near=this.near,h.object.far=this.far,h.object.focus=this.focus,h.object.aspect=this.aspect,this.view!==null)h.object.view=Object.assign({},this.view);return h.object.filmGauge=this.filmGauge,h.object.filmOffset=this.filmOffset,h}}class Ku extends uo{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class po extends Mr{constructor(o,h,d=0,x=2){super(o,h),this.isPointLight=!0,this.type="PointLight",this.distance=d,this.decay=x,this.shadow=new Ku}get power(){return this.intensity*4*Math.PI}set power(o){this.intensity=o/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(o,h){return super.copy(o,h),this.distance=o.distance,this.decay=o.decay,this.shadow=o.shadow.clone(),this}toJSON(o){let h=super.toJSON(o);return h.object.distance=this.distance,h.object.decay=this.decay,h.object.shadow=this.shadow.toJSON(),h}}class mo extends fo{constructor(o=-1,h=1,d=1,x=-1,v=.1,S=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=o,this.right=h,this.top=d,this.bottom=x,this.near=v,this.far=S,this.updateProjectionMatrix()}copy(o,h){return super.copy(o,h),this.left=o.left,this.right=o.right,this.top=o.top,this.bottom=o.bottom,this.near=o.near,this.far=o.far,this.zoom=o.zoom,this.view=o.view===null?null:Object.assign({},o.view),this}setViewOffset(o,h,d,x,v,S){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=o,this.view.fullHeight=h,this.view.offsetX=d,this.view.offsetY=x,this.view.width=v,this.view.height=S,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let o=(this.right-this.left)/(2*this.zoom),h=(this.top-this.bottom)/(2*this.zoom),d=(this.right+this.left)/2,x=(this.top+this.bottom)/2,v=d-o,S=d+o,P=x+h,D=x-h;if(this.view!==null&&this.view.enabled){let N=(this.right-this.left)/this.view.fullWidth/this.zoom,F=(this.top-this.bottom)/this.view.fullHeight/this.zoom;v+=N*this.view.offsetX,S=v+N*this.view.width,P-=F*this.view.offsetY,D=P-F*this.view.height}this.projectionMatrix.makeOrthographic(v,S,P,D,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(o){let h=super.toJSON(o);if(h.object.zoom=this.zoom,h.object.left=this.left,h.object.right=this.right,h.object.top=this.top,h.object.bottom=this.bottom,h.object.near=this.near,h.object.far=this.far,this.view!==null)h.object.view=Object.assign({},this.view);return h}}class Qu extends uo{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class go extends Mr{constructor(o,h){super(o,h),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new Qu}dispose(){super.dispose(),this.shadow.dispose()}copy(o){return super.copy(o),this.target=o.target.clone(),this.shadow=o.shadow.clone(),this}toJSON(o){let h=super.toJSON(o);return h.object.shadow=this.shadow.toJSON(),h.object.target=this.target.uuid,h}}class _o extends Mr{constructor(o,h){super(o,h),this.isAmbientLight=!0,this.type="AmbientLight"}}var cr=-90,hr=1;class ia extends kn{constructor(o,h,d){super(),this.type="CubeCamera",this.renderTarget=d,this.coordinateSystem=null,this.activeMipmapLevel=0;let x=new jn(cr,hr,o,h);x.layers=this.layers,this.add(x);let v=new jn(cr,hr,o,h);v.layers=this.layers,this.add(v);let S=new jn(cr,hr,o,h);S.layers=this.layers,this.add(S);let P=new jn(cr,hr,o,h);P.layers=this.layers,this.add(P);let D=new jn(cr,hr,o,h);D.layers=this.layers,this.add(D);let N=new jn(cr,hr,o,h);N.layers=this.layers,this.add(N)}updateCoordinateSystem(){let o=this.coordinateSystem,h=this.children.concat(),[d,x,v,S,P,D]=h;for(let N of h)this.remove(N);if(o===2e3)d.up.set(0,1,0),d.lookAt(1,0,0),x.up.set(0,1,0),x.lookAt(-1,0,0),v.up.set(0,0,-1),v.lookAt(0,1,0),S.up.set(0,0,1),S.lookAt(0,-1,0),P.up.set(0,1,0),P.lookAt(0,0,1),D.up.set(0,1,0),D.lookAt(0,0,-1);else if(o===2001)d.up.set(0,-1,0),d.lookAt(-1,0,0),x.up.set(0,-1,0),x.lookAt(1,0,0),v.up.set(0,0,1),v.lookAt(0,1,0),S.up.set(0,0,-1),S.lookAt(0,-1,0),P.up.set(0,-1,0),P.lookAt(0,0,1),D.up.set(0,-1,0),D.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+o);for(let N of h)this.add(N),N.updateMatrixWorld()}update(o,h){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:d,activeMipmapLevel:x}=this;if(this.coordinateSystem!==o.coordinateSystem)this.coordinateSystem=o.coordinateSystem,this.updateCoordinateSystem();let[v,S,P,D,N,F]=this.children,U=o.getRenderTarget(),O=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),z=o.xr.enabled;o.xr.enabled=!1;let W=d.texture.mipmapsAutoUpdate;d.texture.mipmapsAutoUpdate=!1;let X=!1;if(o.isWebGLRenderer===!0)X=o.state.buffers.depth.getReversed();else X=o.reversedDepthBuffer;if(o.setRenderTarget(d,0,x),X&&o.autoClear===!1)o.clearDepth();if(o.render(h,v),o.setRenderTarget(d,1,x),X&&o.autoClear===!1)o.clearDepth();if(o.render(h,S),o.setRenderTarget(d,2,x),X&&o.autoClear===!1)o.clearDepth();if(o.render(h,P),o.setRenderTarget(d,3,x),X&&o.autoClear===!1)o.clearDepth();if(o.render(h,D),o.setRenderTarget(d,4,x),X&&o.autoClear===!1)o.clearDepth();if(o.render(h,N),d.texture.mipmapsAutoUpdate=W,o.setRenderTarget(d,5,x),X&&o.autoClear===!1)o.clearDepth();o.render(h,F),o.setRenderTarget(U,O,B),o.xr.enabled=z,d.texture.needsPMREMUpdate=!0}}class zc extends jn{constructor(o=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=o,this.perCameraFrustumCulled=!1}}var kc="\\[\\]\\.:\\/",op=new RegExp("["+kc+"]","g"),Hc="[^"+kc+"]",lp="[^"+kc.replace("\\.","")+"]",cp=/((?:WC+[\/:])*)/.source.replace("WC",Hc),hp=/(WCOD+)?/.source.replace("WCOD",lp),up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),fp=new RegExp("^"+cp+hp+up+dp+"$"),pp=["material","materials","bones","map"];class ju{constructor(o,h,d){let x=d||dn.parseTrackName(h);this._targetGroup=o,this._bindings=o.subscribe_(h,x)}getValue(o,h){this.bind();let d=this._targetGroup.nCachedObjects_,x=this._bindings[d];if(x!==void 0)x.getValue(o,h)}setValue(o,h){let d=this._bindings;for(let x=this._targetGroup.nCachedObjects_,v=d.length;x!==v;++x)d[x].setValue(o,h)}bind(){let o=this._bindings;for(let h=this._targetGroup.nCachedObjects_,d=o.length;h!==d;++h)o[h].bind()}unbind(){let o=this._bindings;for(let h=this._targetGroup.nCachedObjects_,d=o.length;h!==d;++h)o[h].unbind()}}class dn{constructor(o,h,d){this.path=h,this.parsedPath=d||dn.parseTrackName(h),this.node=dn.findNode(o,this.parsedPath.nodeName),this.rootNode=o,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(o,h,d){if(!(o&&o.isAnimationObjectGroup))return new dn(o,h,d);else return new dn.Composite(o,h,d)}static sanitizeNodeName(o){return o.replace(/\s/g,"_").replace(op,"")}static parseTrackName(o){let h=fp.exec(o);if(h===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+o);let d={nodeName:h[2],objectName:h[3],objectIndex:h[4],propertyName:h[5],propertyIndex:h[6]},x=d.nodeName&&d.nodeName.lastIndexOf(".");if(x!==void 0&&x!==-1){let v=d.nodeName.substring(x+1);if(pp.indexOf(v)!==-1)d.nodeName=d.nodeName.substring(0,x),d.objectName=v}if(d.propertyName===null||d.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+o);return d}static findNode(o,h){if(h===void 0||h===""||h==="."||h===-1||h===o.name||h===o.uuid)return o;if(o.skeleton){let d=o.skeleton.getBoneByName(h);if(d!==void 0)return d}if(o.children){let d=function(v){for(let S=0;S<v.length;S++){let P=v[S];if(P.name===h||P.uuid===h)return P;let D=d(P.children);if(D)return D}return null},x=d(o.children);if(x)return x}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(o,h){o[h]=this.targetObject[this.propertyName]}_getValue_array(o,h){let d=this.resolvedProperty;for(let x=0,v=d.length;x!==v;++x)o[h++]=d[x]}_getValue_arrayElement(o,h){o[h]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(o,h){this.resolvedProperty.toArray(o,h)}_setValue_direct(o,h){this.targetObject[this.propertyName]=o[h]}_setValue_direct_setNeedsUpdate(o,h){this.targetObject[this.propertyName]=o[h],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(o,h){this.targetObject[this.propertyName]=o[h],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(o,h){let d=this.resolvedProperty;for(let x=0,v=d.length;x!==v;++x)d[x]=o[h++]}_setValue_array_setNeedsUpdate(o,h){let d=this.resolvedProperty;for(let x=0,v=d.length;x!==v;++x)d[x]=o[h++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(o,h){let d=this.resolvedProperty;for(let x=0,v=d.length;x!==v;++x)d[x]=o[h++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(o,h){this.resolvedProperty[this.propertyIndex]=o[h]}_setValue_arrayElement_setNeedsUpdate(o,h){this.resolvedProperty[this.propertyIndex]=o[h],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(o,h){this.resolvedProperty[this.propertyIndex]=o[h],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(o,h){this.resolvedProperty.fromArray(o,h)}_setValue_fromArray_setNeedsUpdate(o,h){this.resolvedProperty.fromArray(o,h),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(o,h){this.resolvedProperty.fromArray(o,h),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(o,h){this.bind(),this.getValue(o,h)}_setValue_unbound(o,h){this.bind(),this.setValue(o,h)}bind(){let o=this.node,h=this.parsedPath,{objectName:d,propertyName:x,propertyIndex:v}=h;if(!o)o=dn.findNode(this.rootNode,h.nodeName),this.node=o;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!o){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(d){let N=h.objectIndex;switch(d){case"materials":if(!o.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!o.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}o=o.material.materials;break;case"bones":if(!o.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}o=o.skeleton.bones;for(let F=0;F<o.length;F++)if(o[F].name===N){N=F;break}break;case"map":if("map"in o){o=o.map;break}if(!o.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!o.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}o=o.material.map;break;default:if(o[d]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}o=o[d]}if(N!==void 0){if(o[N]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,o);return}o=o[N]}}let S=o[x];if(S===void 0){let N=h.nodeName;Ut("PropertyBinding: Trying to update property for track: "+N+"."+x+" but it wasn't found.",o);return}let P=this.Versioning.None;if(this.targetObject=o,o.isMaterial===!0)P=this.Versioning.NeedsUpdate;else if(o.isObject3D===!0)P=this.Versioning.MatrixWorldNeedsUpdate;let D=this.BindingType.Direct;if(v!==void 0){if(x==="morphTargetInfluences"){if(!o.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!o.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(o.morphTargetDictionary[v]!==void 0)v=o.morphTargetDictionary[v]}D=this.BindingType.ArrayElement,this.resolvedProperty=S,this.propertyIndex=v}else if(S.fromArray!==void 0&&S.toArray!==void 0)D=this.BindingType.HasFromToArray,this.resolvedProperty=S;else if(Array.isArray(S))D=this.BindingType.EntireArray,this.resolvedProperty=S;else this.propertyName=x;this.getValue=this.GetterByBindingType[D],this.setValue=this.SetterByBindingTypeAndVersioning[D][P]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}dn.Composite=ju;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ix=new Float32Array(1);var kh=new _n;class xo{constructor(o,h,d=0,x=1/0){this.ray=new ja(o,h),this.near=d,this.far=x,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(o,h){this.ray.set(o,h)}setFromCamera(o,h){if(h.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(h.matrixWorld),this.ray.direction.set(o.x,o.y,.5).unproject(h).sub(this.ray.origin).normalize(),this.camera=h;else if(h.isOrthographicCamera)this.ray.origin.set(o.x,o.y,h.projectionMatrix.elements[14]).unproject(h),this.ray.direction.set(0,0,-1).transformDirection(h.matrixWorld),this.camera=h;else Ut("Raycaster: Unsupported camera type: "+h.type)}setFromXRController(o){return kh.identity().extractRotation(o.matrixWorld),this.ray.origin.setFromMatrixPosition(o.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kh),this}intersectObject(o,h=!0,d=[]){return cl(o,this,d,h),d.sort(Hh),d}intersectObjects(o,h=!0,d=[]){for(let x=0,v=o.length;x<v;x++)cl(o[x],this,d,h);return d.sort(Hh),d}}function Hh(o,h){return o.distance-h.distance}function cl(o,h,d,x){let v=!0;if(o.layers.test(h.layers)){if(o.raycast(h,d)===!1)v=!1}if(v===!0&&x===!0){let S=o.children;for(let P=0,D=S.length;P<D;P++)cl(S[P],h,d,!0)}}class ed{static{this.prototype.isMatrix2=!0}constructor(o,h,d,x){if(this.elements=[1,0,0,1],o!==void 0)this.set(o,h,d,x)}identity(){return this.set(1,0,0,1),this}fromArray(o,h=0){for(let d=0;d<4;d++)this.elements[d]=o[d+h];return this}set(o,h,d,x){let v=this.elements;return v[0]=o,v[2]=h,v[1]=d,v[3]=x,this}}function Gc(o,h,d,x){let v=mp(x);switch(d){case 1021:return o*h;case 1028:return o*h/v.components*v.byteLength;case 1029:return o*h/v.components*v.byteLength;case 1030:return o*h*2/v.components*v.byteLength;case 1031:return o*h*2/v.components*v.byteLength;case 1022:return o*h*3/v.components*v.byteLength;case 1023:return o*h*4/v.components*v.byteLength;case 1033:return o*h*4/v.components*v.byteLength;case 33776:case 33777:return Math.floor((o+3)/4)*Math.floor((h+3)/4)*8;case 33778:case 33779:return Math.floor((o+3)/4)*Math.floor((h+3)/4)*16;case 35841:case 35843:return Math.max(o,16)*Math.max(h,8)/4;case 35840:case 35842:return Math.max(o,8)*Math.max(h,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((o+3)/4)*Math.floor((h+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((o+3)/4)*Math.floor((h+3)/4)*16;case 37808:return Math.floor((o+3)/4)*Math.floor((h+3)/4)*16;case 37809:return Math.floor((o+4)/5)*Math.floor((h+3)/4)*16;case 37810:return Math.floor((o+4)/5)*Math.floor((h+4)/5)*16;case 37811:return Math.floor((o+5)/6)*Math.floor((h+4)/5)*16;case 37812:return Math.floor((o+5)/6)*Math.floor((h+5)/6)*16;case 37813:return Math.floor((o+7)/8)*Math.floor((h+4)/5)*16;case 37814:return Math.floor((o+7)/8)*Math.floor((h+5)/6)*16;case 37815:return Math.floor((o+7)/8)*Math.floor((h+7)/8)*16;case 37816:return Math.floor((o+9)/10)*Math.floor((h+4)/5)*16;case 37817:return Math.floor((o+9)/10)*Math.floor((h+5)/6)*16;case 37818:return Math.floor((o+9)/10)*Math.floor((h+7)/8)*16;case 37819:return Math.floor((o+9)/10)*Math.floor((h+9)/10)*16;case 37820:return Math.floor((o+11)/12)*Math.floor((h+9)/10)*16;case 37821:return Math.floor((o+11)/12)*Math.floor((h+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(o/4)*Math.ceil(h/4)*16;case 36283:case 36284:return Math.ceil(o/4)*Math.ceil(h/4)*8;case 36285:case 36286:return Math.ceil(o/4)*Math.ceil(h/4)*16}throw Error(`Unable to determine texture byte length for ${d} format.`)}function mp(o){switch(o){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)Ft("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function Md(){let o=null,h=!1,d=null,x=null;function v(S,P){x=o.requestAnimationFrame(v),d(S,P)}return{start:function(){if(h===!0)return;if(d===null)return;if(o===null)return;x=o.requestAnimationFrame(v),h=!0},stop:function(){if(o!==null)o.cancelAnimationFrame(x);h=!1},setAnimationLoop:function(S){d=S},setContext:function(S){o=S}}}function gp(o){let h=new WeakMap;function d(D,N){let{array:F,usage:U}=D,O=F.byteLength,B=o.createBuffer();o.bindBuffer(N,B),o.bufferData(N,F,U),D.onUploadCallback();let z;if(F instanceof Float32Array)z=o.FLOAT;else if(typeof Float16Array<"u"&&F instanceof Float16Array)z=o.HALF_FLOAT;else if(F instanceof Uint16Array)if(D.isFloat16BufferAttribute)z=o.HALF_FLOAT;else z=o.UNSIGNED_SHORT;else if(F instanceof Int16Array)z=o.SHORT;else if(F instanceof Uint32Array)z=o.UNSIGNED_INT;else if(F instanceof Int32Array)z=o.INT;else if(F instanceof Int8Array)z=o.BYTE;else if(F instanceof Uint8Array)z=o.UNSIGNED_BYTE;else if(F instanceof Uint8ClampedArray)z=o.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+F);return{buffer:B,type:z,bytesPerElement:F.BYTES_PER_ELEMENT,version:D.version,size:O}}function x(D,N,F){let{array:U,updateRanges:O}=N;if(o.bindBuffer(F,D),O.length===0)o.bufferSubData(F,0,U);else{O.sort((z,W)=>z.start-W.start);let B=0;for(let z=1;z<O.length;z++){let W=O[B],X=O[z];if(X.start<=W.start+W.count+1)W.count=Math.max(W.count,X.start+X.count-W.start);else++B,O[B]=X}O.length=B+1;for(let z=0,W=O.length;z<W;z++){let X=O[z];o.bufferSubData(F,X.start*U.BYTES_PER_ELEMENT,U,X.start,X.count)}N.clearUpdateRanges()}N.onUploadCallback()}function v(D){if(D.isInterleavedBufferAttribute)D=D.data;return h.get(D)}function S(D){if(D.isInterleavedBufferAttribute)D=D.data;let N=h.get(D);if(N)o.deleteBuffer(N.buffer),h.delete(D)}function P(D,N){if(D.isInterleavedBufferAttribute)D=D.data;if(D.isGLBufferAttribute){let U=h.get(D);if(!U||U.version<D.version)h.set(D,{buffer:D.buffer,type:D.type,bytesPerElement:D.elementSize,version:D.version});return}let F=h.get(D);if(F===void 0)h.set(D,d(D,N));else if(F.version<D.version){if(F.size!==D.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");x(F.buffer,D,N),F.version=D.version}}return{get:v,remove:S,update:P}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kp=`#define PI 3.141592653589793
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
} // validated`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,pm=`uniform sampler2D dfgLUT;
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define LAMBERT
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
}`,N0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,z0=`#define PHONG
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
}`,k0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,W0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:_p,alphahash_pars_fragment:xp,alphamap_fragment:vp,alphamap_pars_fragment:yp,alphatest_fragment:Sp,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:wp,begin_vertex:Ap,beginnormal_vertex:Rp,bsdfs:Cp,iridescence_fragment:Ip,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Fp,color_fragment:Up,color_pars_fragment:Op,color_pars_vertex:Bp,color_vertex:zp,common:kp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Wp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Xp,colorspace_fragment:$p,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Jp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:lm,envmap_vertex:Qp,fog_vertex:jp,fog_pars_vertex:em,fog_fragment:tm,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:am,lights_pars_begin:om,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:dm,lights_physical_fragment:fm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:_m,lightprobes_pars_fragment:xm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:Mm,map_fragment:bm,map_pars_fragment:Em,map_particle_fragment:Tm,map_particle_pars_fragment:wm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Cm,morphcolor_vertex:Im,morphnormal_vertex:Pm,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Nm,normal_fragment_maps:Fm,normal_pars_fragment:Um,normal_pars_vertex:Om,normal_vertex:Bm,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:Vm,packing:Xm,premultiplied_alpha_fragment:$m,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:Zm,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:jm,shadowmap_vertex:e0,shadowmask_pars_fragment:t0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:o0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:h0,transmission_pars_fragment:u0,uv_pars_fragment:d0,uv_pars_vertex:f0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:_0,backgroundCube_vert:x0,backgroundCube_frag:v0,cube_vert:y0,cube_frag:S0,depth_vert:M0,depth_frag:b0,distance_vert:E0,distance_frag:T0,equirect_vert:w0,equirect_frag:A0,linedashed_vert:R0,linedashed_frag:C0,meshbasic_vert:I0,meshbasic_frag:P0,meshlambert_vert:L0,meshlambert_frag:D0,meshmatcap_vert:N0,meshmatcap_frag:F0,meshnormal_vert:U0,meshnormal_frag:O0,meshphong_vert:B0,meshphong_frag:z0,meshphysical_vert:k0,meshphysical_frag:H0,meshtoon_vert:G0,meshtoon_frag:W0,points_vert:V0,points_frag:X0,shadow_vert:$0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:Z0},gt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Wi={basic:{uniforms:Zn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Zn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Zn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Zn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Zn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new $t(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Zn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Zn([gt.points,gt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Zn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Zn([gt.common,gt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Zn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Zn([gt.sprite,gt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Zn([gt.common,gt.displacementmap,{referencePosition:{value:new ye},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Zn([gt.lights,gt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Wi.physical={uniforms:Zn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var vo={r:0,b:0,g:0},J0=new _n,bd=new Ht;bd.set(-1,0,0,0,1,0,0,0,1);function K0(o,h,d,x,v,S){let P=new $t(0),D=v===!0?0:1,N,F,U=null,O=0,B=null;function z(Y){let q=Y.isScene===!0?Y.background:null;if(q&&q.isTexture){let V=Y.backgroundBlurriness>0;q=h.get(q,V)}return q}function W(Y){let q=!1,V=z(Y);if(V===null)k(P,D);else if(V&&V.isColor)k(V,1),q=!0;let ie=o.xr.getEnvironmentBlendMode();if(ie==="additive")d.buffers.color.setClear(0,0,0,1,S);else if(ie==="alpha-blend")d.buffers.color.setClear(0,0,0,0,S);if(o.autoClear||q)d.buffers.depth.setTest(!0),d.buffers.depth.setMask(!0),d.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil)}function X(Y,q){let V=z(q);if(V&&V.isCubeTexture){if(F===void 0)F=new Rn(new yr(1,1,1),new ls({name:"BackgroundCubeMaterial",uniforms:Hs(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),F.geometry.deleteAttribute("normal"),F.geometry.deleteAttribute("uv"),F.onBeforeRender=function(ie,ae,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(F.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),x.update(F);if(F.material.uniforms.envMap.value=V,F.material.uniforms.backgroundBlurriness.value=q.backgroundBlurriness,F.material.uniforms.backgroundIntensity.value=q.backgroundIntensity,F.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(q.backgroundRotation)).transpose(),V.isRenderTargetTexture===!1)F.material.uniforms.backgroundRotation.value.premultiply(bd);if(F.material.toneMapped=tn.getTransfer(V.colorSpace)!==pn,U!==V||O!==V.version||B!==o.toneMapping)F.material.needsUpdate=!0,U=V,O=V.version,B=o.toneMapping;F.layers.enableAll(),Y.unshift(F,F.geometry,F.material,0,0,null)}else if(V&&V.isTexture){if(N===void 0)N=new Rn(new Hi(2,2),new ls({name:"BackgroundMaterial",uniforms:Hs(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),N.geometry.deleteAttribute("normal"),Object.defineProperty(N.material,"map",{get:function(){return this.uniforms.t2D.value}}),x.update(N);if(N.material.uniforms.t2D.value=V,N.material.uniforms.backgroundIntensity.value=q.backgroundIntensity,N.material.toneMapped=tn.getTransfer(V.colorSpace)!==pn,V.matrixAutoUpdate===!0)V.updateMatrix();if(N.material.uniforms.uvTransform.value.copy(V.matrix),U!==V||O!==V.version||B!==o.toneMapping)N.material.needsUpdate=!0,U=V,O=V.version,B=o.toneMapping;N.layers.enableAll(),Y.unshift(N,N.geometry,N.material,0,0,null)}}function k(Y,q){Y.getRGB(vo,Tc(o)),d.buffers.color.setClear(vo.r,vo.g,vo.b,q,S)}function H(){if(F!==void 0)F.geometry.dispose(),F.material.dispose(),F=void 0;if(N!==void 0)N.geometry.dispose(),N.material.dispose(),N=void 0}return{getClearColor:function(){return P},setClearColor:function(Y,q=1){P.set(Y),D=q,k(P,D)},getClearAlpha:function(){return D},setClearAlpha:function(Y){D=Y,k(P,D)},render:W,addToRenderList:X,dispose:H}}function Q0(o,h){let d=o.getParameter(o.MAX_VERTEX_ATTRIBS),x={},v=B(null),S=v,P=!1;function D(he,xe,we,ce,ve){let Se=!1,_e=O(he,ce,we,xe);if(S!==_e)S=_e,F(S.object);if(Se=z(he,ce,we,ve),Se)W(he,ce,we,ve);if(ve!==null)h.update(ve,o.ELEMENT_ARRAY_BUFFER);if(Se||P){if(P=!1,V(he,xe,we,ce),ve!==null)o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,h.get(ve).buffer)}}function N(){return o.createVertexArray()}function F(he){return o.bindVertexArray(he)}function U(he){return o.deleteVertexArray(he)}function O(he,xe,we,ce){let ve=ce.wireframe===!0,Se=x[xe.id];if(Se===void 0)Se={},x[xe.id]=Se;let _e=he.isInstancedMesh===!0?he.id:0,Ge=Se[_e];if(Ge===void 0)Ge={},Se[_e]=Ge;let de=Ge[we.id];if(de===void 0)de={},Ge[we.id]=de;let Ce=de[ve];if(Ce===void 0)Ce=B(N()),de[ve]=Ce;return Ce}function B(he){let xe=[],we=[],ce=[];for(let ve=0;ve<d;ve++)xe[ve]=0,we[ve]=0,ce[ve]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:xe,enabledAttributes:we,attributeDivisors:ce,object:he,attributes:{},index:null}}function z(he,xe,we,ce){let ve=S.attributes,Se=xe.attributes,_e=0,Ge=we.getAttributes();for(let de in Ge)if(Ge[de].location>=0){let Be=ve[de],lt=Se[de];if(lt===void 0){if(de==="instanceMatrix"&&he.instanceMatrix)lt=he.instanceMatrix;if(de==="instanceColor"&&he.instanceColor)lt=he.instanceColor}if(Be===void 0)return!0;if(Be.attribute!==lt)return!0;if(lt&&Be.data!==lt.data)return!0;_e++}if(S.attributesNum!==_e)return!0;if(S.index!==ce)return!0;return!1}function W(he,xe,we,ce){let ve={},Se=xe.attributes,_e=0,Ge=we.getAttributes();for(let de in Ge)if(Ge[de].location>=0){let Be=Se[de];if(Be===void 0){if(de==="instanceMatrix"&&he.instanceMatrix)Be=he.instanceMatrix;if(de==="instanceColor"&&he.instanceColor)Be=he.instanceColor}let lt={};if(lt.attribute=Be,Be&&Be.data)lt.data=Be.data;ve[de]=lt,_e++}S.attributes=ve,S.attributesNum=_e,S.index=ce}function X(){let he=S.newAttributes;for(let xe=0,we=he.length;xe<we;xe++)he[xe]=0}function k(he){H(he,0)}function H(he,xe){let we=S.newAttributes,ce=S.enabledAttributes,ve=S.attributeDivisors;if(we[he]=1,ce[he]===0)o.enableVertexAttribArray(he),ce[he]=1;if(ve[he]!==xe)o.vertexAttribDivisor(he,xe),ve[he]=xe}function Y(){let he=S.newAttributes,xe=S.enabledAttributes;for(let we=0,ce=xe.length;we<ce;we++)if(xe[we]!==he[we])o.disableVertexAttribArray(we),xe[we]=0}function q(he,xe,we,ce,ve,Se,_e){if(_e===!0)o.vertexAttribIPointer(he,xe,we,ve,Se);else o.vertexAttribPointer(he,xe,we,ce,ve,Se)}function V(he,xe,we,ce){X();let ve=ce.attributes,Se=we.getAttributes(),_e=xe.defaultAttributeValues;for(let Ge in Se){let de=Se[Ge];if(de.location>=0){let Ce=ve[Ge];if(Ce===void 0){if(Ge==="instanceMatrix"&&he.instanceMatrix)Ce=he.instanceMatrix;if(Ge==="instanceColor"&&he.instanceColor)Ce=he.instanceColor}if(Ce!==void 0){let Be=Ce.normalized,lt=Ce.itemSize,De=h.get(Ce);if(De===void 0)continue;let{buffer:Ve,type:ct,bytesPerElement:Mt}=De,Et=ct===o.INT||ct===o.UNSIGNED_INT||Ce.gpuType===Sl;if(Ce.isInterleavedBufferAttribute){let ht=Ce.data,Wt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Ot=Ce.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let wt=0;wt<de.locationSize;wt++)H(de.location+wt,ht.meshPerAttribute);if(he.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0)ce._maxInstanceCount=ht.meshPerAttribute*ht.count}else for(let wt=0;wt<de.locationSize;wt++)k(de.location+wt);o.bindBuffer(o.ARRAY_BUFFER,Ve);for(let wt=0;wt<de.locationSize;wt++)q(de.location+wt,lt/de.locationSize,ct,Be,Wt*Mt,(Ot+lt/de.locationSize*wt)*Mt,Et)}else{if(Ce.isInstancedBufferAttribute){for(let ht=0;ht<de.locationSize;ht++)H(de.location+ht,Ce.meshPerAttribute);if(he.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0)ce._maxInstanceCount=Ce.meshPerAttribute*Ce.count}else for(let ht=0;ht<de.locationSize;ht++)k(de.location+ht);o.bindBuffer(o.ARRAY_BUFFER,Ve);for(let ht=0;ht<de.locationSize;ht++)q(de.location+ht,lt/de.locationSize,ct,Be,lt*Mt,lt/de.locationSize*ht*Mt,Et)}}else if(_e!==void 0){let Be=_e[Ge];if(Be!==void 0)switch(Be.length){case 2:o.vertexAttrib2fv(de.location,Be);break;case 3:o.vertexAttrib3fv(de.location,Be);break;case 4:o.vertexAttrib4fv(de.location,Be);break;default:o.vertexAttrib1fv(de.location,Be)}}}}Y()}function ie(){le();for(let he in x){let xe=x[he];for(let we in xe){let ce=xe[we];for(let ve in ce){let Se=ce[ve];for(let _e in Se)U(Se[_e].object),delete Se[_e];delete ce[ve]}}delete x[he]}}function ae(he){if(x[he.id]===void 0)return;let xe=x[he.id];for(let we in xe){let ce=xe[we];for(let ve in ce){let Se=ce[ve];for(let _e in Se)U(Se[_e].object),delete Se[_e];delete ce[ve]}}delete x[he.id]}function G(he){for(let xe in x){let we=x[xe];for(let ce in we){let ve=we[ce];if(ve[he.id]===void 0)continue;let Se=ve[he.id];for(let _e in Se)U(Se[_e].object),delete Se[_e];delete ve[he.id]}}}function ne(he){for(let xe in x){let we=x[xe],ce=he.isInstancedMesh===!0?he.id:0,ve=we[ce];if(ve===void 0)continue;for(let Se in ve){let _e=ve[Se];for(let Ge in _e)U(_e[Ge].object),delete _e[Ge];delete ve[Se]}if(delete we[ce],Object.keys(we).length===0)delete x[xe]}}function le(){if(ue(),P=!0,S===v)return;S=v,F(S.object)}function ue(){v.geometry=null,v.program=null,v.wireframe=!1}return{setup:D,reset:le,resetDefaultState:ue,dispose:ie,releaseStatesOfGeometry:ae,releaseStatesOfObject:ne,releaseStatesOfProgram:G,initAttributes:X,enableAttribute:k,disableUnusedAttributes:Y}}function j0(o,h,d){let x;function v(N){x=N}function S(N,F){o.drawArrays(x,N,F),d.update(F,x,1)}function P(N,F,U){if(U===0)return;o.drawArraysInstanced(x,N,F,U),d.update(F,x,U)}function D(N,F,U){if(U===0)return;h.get("WEBGL_multi_draw").multiDrawArraysWEBGL(x,N,0,F,0,U);let B=0;for(let z=0;z<U;z++)B+=F[z];d.update(B,x,1)}this.setMode=v,this.render=S,this.renderInstances=P,this.renderMultiDraw=D}function eg(o,h,d,x){let v;function S(){if(v!==void 0)return v;if(h.has("EXT_texture_filter_anisotropic")===!0){let G=h.get("EXT_texture_filter_anisotropic");v=o.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else v=0;return v}function P(G){if(G!==rs&&x.convert(G)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function D(G){let ne=G===zi&&(h.has("EXT_color_buffer_half_float")||h.has("EXT_color_buffer_float"));if(G!==wi&&G!==ss&&!ne&&x.convert(G)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function N(G){if(G==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";G="mediump"}if(G==="mediump"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let F=d.precision!==void 0?d.precision:"highp",U=N(F);if(U!==F)Ft("WebGLRenderer:",F,"not supported, using",U,"instead."),F=U;let O=d.reversedDepthBuffer===!0&&h.has("EXT_clip_control"),B=d.logarithmicDepthBuffer===!0&&O===!1;if(d.reversedDepthBuffer===!0&&O===!1)Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(d.logarithmicDepthBuffer===!0&&O===!0)Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let z=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),W=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),X=o.getParameter(o.MAX_TEXTURE_SIZE),k=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),H=o.getParameter(o.MAX_VERTEX_ATTRIBS),Y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),q=o.getParameter(o.MAX_VARYING_VECTORS),V=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),ie=o.getParameter(o.MAX_SAMPLES),ae=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:S,getMaxPrecision:N,textureFormatReadable:P,textureTypeReadable:D,precision:F,logarithmicDepthBuffer:B,reversedDepthBuffer:O,maxTextures:z,maxVertexTextures:W,maxTextureSize:X,maxCubemapSize:k,maxAttributes:H,maxVertexUniforms:Y,maxVaryings:q,maxFragmentUniforms:V,maxSamples:ie,samples:ae}}function tg(o){let h=this,d=null,x=0,v=!1,S=!1,P=new Fi,D=new Ht,N={value:null,needsUpdate:!1};this.uniform=N,this.numPlanes=0,this.numIntersection=0,this.init=function(O,B){let z=O.length!==0||B||x!==0||v;return v=B,x=O.length,z},this.beginShadows=function(){S=!0,U(null)},this.endShadows=function(){S=!1},this.setGlobalState=function(O,B){d=U(O,B,0)},this.setState=function(O,B,z){let{clippingPlanes:W,clipIntersection:X,clipShadows:k}=O,H=o.get(O);if(!v||W===null||W.length===0||S&&!k)if(S)U(null);else F();else{let Y=S?0:x,q=Y*4,V=H.clippingState||null;N.value=V,V=U(W,B,q,z);for(let ie=0;ie!==q;++ie)V[ie]=d[ie];H.clippingState=V,this.numIntersection=X?this.numPlanes:0,this.numPlanes+=Y}};function F(){if(N.value!==d)N.value=d,N.needsUpdate=x>0;h.numPlanes=x,h.numIntersection=0}function U(O,B,z,W){let X=O!==null?O.length:0,k=null;if(X!==0){if(k=N.value,W!==!0||k===null){let H=z+X*4,Y=B.matrixWorldInverse;if(D.getNormalMatrix(Y),k===null||k.length<H)k=new Float32Array(H);for(let q=0,V=z;q!==X;++q,V+=4)P.copy(O[q]).applyMatrix4(Y,D),P.normal.toArray(k,V),k[V+3]=P.constant}N.value=k,N.needsUpdate=!0}return h.numPlanes=X,h.numIntersection=0,k}}class Mo extends di{constructor(o=1,h={}){super(o,o,h),this.isWebGLCubeRenderTarget=!0;let d={width:o,height:o,depth:1},x=[d,d,d,d,d,d];this.texture=new to(x),this._setTextureOptions(h),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(o,h){this.texture.type=h.type,this.texture.colorSpace=h.colorSpace,this.texture.generateMipmaps=h.generateMipmaps,this.texture.minFilter=h.minFilter,this.texture.magFilter=h.magFilter;let d={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},x=new yr(5,5,5),v=new ls({name:"CubemapFromEquirect",uniforms:Hs(d.uniforms),vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,side:si,blending:Os});v.uniforms.tEquirect.value=h;let S=new Rn(x,v),P=h.minFilter;if(h.minFilter===ui)h.minFilter=Yn;return new ia(1,10,this).update(o,S),h.minFilter=P,S.geometry.dispose(),S.material.dispose(),this}clear(o,h=!0,d=!0,x=!0){let v=o.getRenderTarget();for(let S=0;S<6;S++)o.setRenderTarget(this,S),o.clear(h,d,x);o.setRenderTarget(v)}}var td=256,ng=3,ig=20,Ed=256,Td=16,sg=3,rg=new ye,ag=new $t;class So{constructor(o){this._renderer=o,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ia(1,10,null),this._boxMesh=new Rn(new yr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(o,h=0,d=.1,x=100,v={}){let{size:S=256,position:P=rg}=v,D=this._renderer;this._setSize(S);let N=this._allocateTarget(),F=this._getSourceTarget(!0);if(h>0)F.texture.mipmapsAutoUpdate=!1;let{autoClear:U,autoClearColor:O,autoClearDepth:B,autoClearStencil:z}=D,W=o.background;if(D.autoClear=!0,D.autoClearColor=!0,D.autoClearDepth=!0,D.autoClearStencil=!0,W===null)o.background=D.getClearColor(ag);let X=new ia(d,x,F);if(X.position.copy(P),X.update(D,o),D.autoClear=U,D.autoClearColor=O,D.autoClearDepth=B,D.autoClearStencil=z,o.background=W,h>0)F.texture.mipmapsAutoUpdate=!0,this._blur(N,h);return this._applyPMREM(N),N}fromEquirectangular(o,h=null){return this._fromTexture(o,h)}fromCubemap(o,h=null){return this._fromTexture(o,h)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(o,h){return h>0?1-Math.sqrt(1-o/h):0}_setSize(o){this._cubeSize=Math.max(td,Hu(o))}_fromTexture(o,h){if(o.mapping===Xr||o.mapping===gr)this._setSize(o.image.length===0?td:o.image[0].width||o.image[0].image.width);else this._setSize(o.image.width/4);let d=h||this._allocateTarget();return this._textureToCubemap(o),this._applyPMREM(d),d}_allocateTarget(){let o=this._cubeSize,h=nd(o,!1,!1),d=Math.log2(o)-ng;for(let x=0;x<=d;x++)h.texture.mipmaps.push({width:o>>x,height:o>>x});return h.texture.name="PMREM",h.texture.isPMREMTexture=!0,h}_getSourceTarget(o=!1){let h=this._cubeSize,d=this._sourceTarget;if(d===null||d.width!==h||o&&d.depthBuffer===!1){if(d!==null)d.dispose();this._sourceTarget=nd(h,!0,o)}return this._sourceTarget}_compileMaterial(o){this._boxMesh.material=o,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(o,h,d){let x=this._boxMesh,v=this._cubeCamera;x.material=d,v.renderTarget=o,v.activeMipmapLevel=h;let S=o.width>>h;o.viewport.set(0,0,S,S),v.update(this._renderer,x),o.viewport.set(0,0,o.width,o.height)}_textureToCubemap(o){let h;if(o.mapping===Xr||o.mapping===gr){if(this._cubemapMaterial===null)this._cubemapMaterial=sd();h=this._cubemapMaterial,h.uniforms.flipEnvMap.value=o.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=id();h=this._equirectMaterial}h.uniforms.envMap.value=o,this._renderCube(this._getSourceTarget(),0,h)}_applyPMREM(o){if(this._ggxMaterial===null)this._ggxMaterial=og(),this._integrationMaterial=lg();let h=this._cubeSize,d=o.texture.mipmaps.length-1,x=this._ggxMaterial.uniforms;x.envMap.value=this._sourceTarget.texture;let v=this._integrationMaterial.uniforms;v.envMap.value=this._sourceTarget.texture,v.sourceLod.value=Math.log2(h/Td);for(let S=0;S<=d;S++){let P=So.lodToRoughness(S,d);if(S>d-sg)v.roughness.value=P,this._renderCube(o,S,this._integrationMaterial);else{let D=P>0?Math.log2(h)+.5*Math.log2(6/(Ed*Math.pow(P,4)))+.5:0;x.roughness.value=P,x.lodBias.value=D,this._renderCube(o,S,this._ggxMaterial)}}}_blur(o,h){if(this._blurMaterial===null)this._blurMaterial=cg();let d=this._blurMaterial,x=d.uniforms,v=this._sourceTarget;x.sigma.value=Math.min(h,Math.PI)/Math.SQRT2,x.envMap.value=v.texture,this._renderCube(o,0,d),x.envMap.value=o.texture,this._renderCube(v,0,d)}}function nd(o,h,d){return new Mo(o,{minFilter:ui,generateMipmaps:h,type:zi,colorSpace:sc,depthBuffer:d})}function oa(o,h,d){return new ls({name:o,uniforms:h,vertexShader:qt.cube_vert,fragmentShader:d,side:si,blending:Os,depthTest:!1,depthWrite:!1})}function og(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ed}u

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
	`)}function lg(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Td}},`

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
	`)}function cg(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ig}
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
	`)}function id(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sd(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hg(o){let h=new WeakMap,d=new WeakMap,x=null;function v(B,z=!1){if(B===null||B===void 0)return null;if(z)return P(B);return S(B)}function S(B){if(B&&B.isTexture){let z=B.mapping;if(z===za||z===ka)if(h.has(B)){let W=h.get(B).texture;return D(W,B.mapping)}else{let W=B.image;if(W&&W.height>0){let X=new Mo(W.height);return X.fromEquirectangularTexture(o,B),h.set(B,X),B.addEventListener("dispose",F),D(X.texture,B.mapping)}else return null}}return B}function P(B){if(B&&B.isTexture&&B.isPMREMTexture!==!0){let z=B.mapping,W=z===za||z===ka,X=z===Xr||z===gr;if(W||X){let k=d.get(B),H=k!==void 0?k.texture.pmremVersion:0;if(B.isRenderTargetTexture&&B.pmremVersion!==H){if(x===null)x=new So(o);return k=W?x.fromEquirectangular(B,k):x.fromCubemap(B,k),k.texture.pmremVersion=B.pmremVersion,d.set(B,k),k.texture}else if(k!==void 0)return k.texture;else{let Y=B.image;if(W&&Y&&Y.height>0||X&&Y&&N(Y)){if(x===null)x=new So(o);return k=W?x.fromEquirectangular(B):x.fromCubemap(B),k.texture.pmremVersion=B.pmremVersion,d.set(B,k),B.addEventListener("dispose",U),k.texture}else return null}}}return B}function D(B,z){if(z===za)B.mapping=Xr;else if(z===ka)B.mapping=gr;return B}function N(B){let z=0,W=6;for(let X=0;X<W;X++)if(B[X]!==void 0)z++;return z===W}function F(B){let z=B.target;z.removeEventListener("dispose",F);let W=h.get(z);if(W!==void 0)h.delete(z),W.dispose()}function U(B){let z=B.target;z.removeEventListener("dispose",U);let W=d.get(z);if(W!==void 0)d.delete(z),W.dispose()}function O(){if(h=new WeakMap,d=new WeakMap,x!==null)x.dispose(),x=null}return{get:v,dispose:O}}function ug(o){let h={};function d(x){if(h[x]!==void 0)return h[x];let v=o.getExtension(x);return h[x]=v,v}return{has:function(x){return d(x)!==null},init:function(){d("EXT_color_buffer_float"),d("WEBGL_clip_cull_distance"),d("OES_texture_float_linear"),d("EXT_color_buffer_half_float"),d("WEBGL_multisampled_render_to_texture"),d("WEBGL_render_shared_exponent")},get:function(x){let v=d(x);if(v===null)Ur("WebGLRenderer: "+x+" extension not supported.");return v}}}function dg(o,h,d,x){let v={},S=new WeakMap,P=new FinalizationRegistry((W)=>delete v[W]);function D(W){N(W.target)}function N(W){if(W.index!==null)h.remove(W.index);for(let k in W.attributes)h.remove(W.attributes[k]);W.removeEventListener("dispose",D),delete v[W.id],P.unregister(W);let X=S.get(W);if(X)h.remove(X),S.delete(W);if(x.releaseStatesOfGeometry(W),W.isInstancedBufferGeometry===!0)delete W._maxInstanceCount;d.memory.geometries--}function F(W,X){if(v[X.id]!==void 0)return X;return X.addEventListener("dispose",D),v[X.id]=new WeakRef(X),P.register(X,X.id,X),d.memory.geometries++,X}function U(W){let X=W.attributes;for(let k in X)h.update(X[k],o.ARRAY_BUFFER)}function O(W){let X=W.index,k=W.attributes.position,H=0;if(k===void 0)return;let Y=X!==null?X.array.length:k.array.length/3-1,V=new(k.count>=65535?Qa:Ka)(Math.ceil(Y/3)*6,1),ie=V.array;if(X!==null){let G=X.array;H=X.version;for(let ne=0,le=0;ne<Y;ne+=3){let ue=G[ne+0],he=G[ne+1],xe=G[ne+2];ie[le++]=ue,ie[le++]=he,ie[le++]=he,ie[le++]=xe,ie[le++]=xe,ie[le++]=ue}}else{H=k.version;for(let G=0,ne=0;G<Y;G+=3){let le=G+0,ue=G+1,he=G+2;ie[ne++]=le,ie[ne++]=ue,ie[ne++]=ue,ie[ne++]=he,ie[ne++]=he,ie[ne++]=le}}V.version=H;let ae=S.get(W);if(ae)h.remove(ae);S.set(W,V)}function B(W){let X=S.get(W);if(X){let k=W.index;if(k!==null){if(X.version<k.version)O(W)}}else O(W);return S.get(W)}function z(){for(let W in v){let X=v[W].deref();if(X!==void 0)N(X)}}return{get:F,update:U,getWireframeAttribute:B,dispose:z}}function fg(o,h,d){let x;function v(O){x=O}let S,P;function D(O){S=O.type,P=O.bytesPerElement}function N(O,B){o.drawElements(x,B,S,O*P),d.update(B,x,1)}function F(O,B,z){if(z===0)return;o.drawElementsInstanced(x,B,S,O*P,z),d.update(B,x,z)}function U(O,B,z){if(z===0)return;h.get("WEBGL_multi_draw").multiDrawElementsWEBGL(x,B,0,S,O,0,z);let X=0;for(let k=0;k<z;k++)X+=B[k];d.update(X,x,1)}this.setMode=v,this.setIndex=D,this.render=N,this.renderInstances=F,this.renderMultiDraw=U}function pg(o){let h={geometries:0,textures:0},d={frame:0,calls:0,triangles:0,points:0,lines:0};function x(S,P,D){switch(d.calls++,P){case o.TRIANGLES:d.triangles+=D*(S/3);break;case o.LINES:d.lines+=D*(S/2);break;case o.LINE_STRIP:d.lines+=D*(S-1);break;case o.LINE_LOOP:d.lines+=D*S;break;case o.POINTS:d.points+=D*S;break;default:Ut("WebGLInfo: Unknown draw mode:",P);break}}function v(){d.calls=0,d.triangles=0,d.points=0,d.lines=0}return{memory:h,render:d,programs:null,autoReset:!0,reset:v,update:x}}function mg(o,h,d){let x=new WeakMap,v=new wn;function S(P,D,N){let F=P.morphTargetInfluences,U=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,O=U!==void 0?U.length:0,B=x.get(D);if(B===void 0||B.count!==O){let le=function(){G.dispose(),x.delete(D),D.removeEventListener("dispose",le)};if(B!==void 0)B.texture.dispose();let z=D.morphAttributes.position!==void 0,W=D.morphAttributes.normal!==void 0,X=D.morphAttributes.color!==void 0,k=D.morphAttributes.position||[],H=D.morphAttributes.normal||[],Y=D.morphAttributes.color||[],q=0;if(z===!0)q=1;if(W===!0)q=2;if(X===!0)q=3;let V=D.attributes.position.count*q,ie=1;if(V>h.maxTextureSize)ie=Math.ceil(V/h.maxTextureSize),V=h.maxTextureSize;let ae=new Float32Array(V*ie*4*O),G=new Za(ae,V,ie,O);G.type=ss,G.needsUpdate=!0;let ne=q*4;for(let ue=0;ue<O;ue++){let he=k[ue],xe=H[ue],we=Y[ue],ce=V*ie*4*ue;for(let ve=0;ve<he.count;ve++){let Se=ve*ne;if(z===!0)v.fromBufferAttribute(he,ve),ae[ce+Se+0]=v.x,ae[ce+Se+1]=v.y,ae[ce+Se+2]=v.z,ae[ce+Se+3]=0;if(W===!0)v.fromBufferAttribute(xe,ve),ae[ce+Se+4]=v.x,ae[ce+Se+5]=v.y,ae[ce+Se+6]=v.z,ae[ce+Se+7]=0;if(X===!0)v.fromBufferAttribute(we,ve),ae[ce+Se+8]=v.x,ae[ce+Se+9]=v.y,ae[ce+Se+10]=v.z,ae[ce+Se+11]=we.itemSize===4?v.w:1}}B={count:O,texture:G,size:new st(V,ie)},x.set(D,B),D.addEventListener("dispose",le)}if(P.isInstancedMesh===!0&&P.morphTexture!==null)N.getUniforms().setValue(o,"morphTexture",P.morphTexture,d);else{let z=0;for(let X=0;X<F.length;X++)z+=F[X];let W=D.morphTargetsRelative?1:1-z;N.getUniforms().setValue(o,"morphTargetBaseInfluence",W),N.getUniforms().setValue(o,"morphTargetInfluences",F)}N.getUniforms().setValue(o,"morphTargetsTexture",B.texture,d),N.getUniforms().setValue(o,"morphTargetsTextureSize",B.size)}return{update:S}}function gg(o,h,d,x,v){let S=new WeakMap;function P(F){let U=v.render.frame,O=F.geometry,B=h.get(F,O);if(S.get(B)!==U)h.update(B),S.set(B,U);if(F.isInstancedMesh){if(F.hasEventListener("dispose",N)===!1)F.addEventListener("dispose",N);if(S.get(F)!==U){if(d.update(F.instanceMatrix,o.ARRAY_BUFFER),F.instanceColor!==null)d.update(F.instanceColor,o.ARRAY_BUFFER);S.set(F,U)}}if(F.isSkinnedMesh){let z=F.skeleton;if(S.get(z)!==U)z.update(),S.set(z,U)}return B}function D(){S=new WeakMap}function N(F){let U=F.target;if(U.removeEventListener("dispose",N),x.releaseStatesOfObject(U),d.remove(U.instanceMatrix),U.instanceColor!==null)d.remove(U.instanceColor)}return{update:P,dispose:D}}var _g={[ml]:"LINEAR_TONE_MAPPING",[gl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[Vr]:"ACES_FILMIC_TONE_MAPPING",[vl]:"AGX_TONE_MAPPING",[yl]:"NEUTRAL_TONE_MAPPING",[xl]:"CUSTOM_TONE_MAPPING"};function xg(o,h,d,x,v,S){let P=new di(h,d,{type:o,depthBuffer:v,stencilBuffer:S,samples:x?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),D=null,N=null,F=null,U=new fi;U.setAttribute("position",new An([-1,3,0,-1,-1,0,3,-1,0],3)),U.setAttribute("uv",new An([0,2,0,0,2,0],2));let O=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),B=new Rn(U,O),z=new mo(-1,1,1,-1,0,1),W=null,X=null,k=!1,H,Y=null,q=[],V=!1;this.setSize=function(ie,ae){if(P.setSize(ie,ae),D!==null)D.setSize(ie,ae);if(N!==null)N.setSize(ie,ae);for(let G=0;G<q.length;G++){let ne=q[G];if(ne.setSize)ne.setSize(ie,ae)}},this.setEffects=function(ie){q=ie,V=q.length>0&&q[0].isRenderPass===!0;let{width:ae,height:G}=P;if(q.length>0&&D===null)D=new di(ae,G,{type:zi,depthBuffer:!1,stencilBuffer:!1}),N=new di(ae,G,{type:zi,depthBuffer:!1,stencilBuffer:!1});let ne=v===!0&&q.some((le)=>le.needsDepthTexture===!0);if(ne!==(P.depthTexture!==null)){if(ne===!0&&F===null){if(F=new Es(ae,G),S===!0)F.format=Ms,F.type=Bs}P.dispose(),P.depthTexture=ne?F:null,P.resolveDepthBuffer=ne,P.storeMultisampledDepthBuffer=ne}for(let le=0;le<q.length;le++){let ue=q[le];if(ue.setSize)ue.setSize(ae,G);if(ne&&ue.needsDepthTexture===!0&&ue.setDepthTexture)ue.setDepthTexture(F)}},this.begin=function(ie,ae){if(k)return!1;if(ie.toneMapping===Bi&&q.length===0)return!1;if(Y=ae,ae!==null){let{width:G,height:ne}=ae;if(P.width!==G||P.height!==ne)this.setSize(G,ne)}if(V===!1)ie.setRenderTarget(P);return H=ie.toneMapping,ie.toneMapping=Bi,!0},this.hasRenderPass=function(){return V},this.end=function(ie,ae){ie.toneMapping=H,k=!0;let G=P,ne=D;for(let le=0;le<q.length;le++){let ue=q[le];if(ue.enabled===!1)continue;if(ue.render(ie,ne,G,ae),ue.needsSwap!==!1)G=ne,ne=ne===D?N:D}if(W!==ie.outputColorSpace||X!==ie.toneMapping){if(W=ie.outputColorSpace,X=ie.toneMapping,O.defines={},tn.getTransfer(W)===pn)O.defines.SRGB_TRANSFER="";let le=_g[X];if(le)O.defines[le]="";O.needsUpdate=!0}O.uniforms.tDiffuse.value=G.texture,ie.setRenderTarget(Y),ie.render(B,z),Y=null,k=!1},this.isCompositing=function(){return k},this.dispose=function(){if(P.dispose(),D!==null)D.dispose();if(N!==null)N.dispose();U.dispose(),O.dispose()}}var wd=new Hn,Ad=new Es(1,1),Rd=new no(1),Cd=new Za,Id=new mc,Pd=new to,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function br(o,h,d){let x=o[0];if(x<=0||x>0)return o;let v=h*d,S=rd[v];if(S===void 0)S=new Float32Array(v),rd[v]=S;if(h!==0){x.toArray(S,0);for(let P=1,D=0;P!==h;++P)D+=d,o[P].toArray(S,D)}return S}function Un(o,h){if(o.length!==h.length)return!1;for(let d=0,x=o.length;d<x;d++)if(o[d]!==h[d])return!1;return!0}function On(o,h){for(let d=0,x=h.length;d<x;d++)o[d]=h[d]}function bo(o,h){let d=ad[h];if(d===void 0)d=new Int32Array(h),ad[h]=d;for(let x=0;x!==h;++x)d[x]=o.allocateTextureUnit();return d}function vg(o,h){let d=this.cache;if(d[0]===h)return;o.uniform1f(this.addr,h),d[0]=h}function yg(o,h){let d=this.cache;if(h.x!==void 0){if(d[0]!==h.x||d[1]!==h.y)o.uniform2f(this.addr,h.x,h.y),d[0]=h.x,d[1]=h.y}else{if(Un(d,h))return;o.uniform2fv(this.addr,h),On(d,h)}}function Sg(o,h){let d=this.cache;if(h.x!==void 0){if(d[0]!==h.x||d[1]!==h.y||d[2]!==h.z)o.uniform3f(this.addr,h.x,h.y,h.z),d[0]=h.x,d[1]=h.y,d[2]=h.z}else if(h.r!==void 0){if(d[0]!==h.r||d[1]!==h.g||d[2]!==h.b)o.uniform3f(this.addr,h.r,h.g,h.b),d[0]=h.r,d[1]=h.g,d[2]=h.b}else{if(Un(d,h))return;o.uniform3fv(this.addr,h),On(d,h)}}function Mg(o,h){let d=this.cache;if(h.x!==void 0){if(d[0]!==h.x||d[1]!==h.y||d[2]!==h.z||d[3]!==h.w)o.uniform4f(this.addr,h.x,h.y,h.z,h.w),d[0]=h.x,d[1]=h.y,d[2]=h.z,d[3]=h.w}else{if(Un(d,h))return;o.uniform4fv(this.addr,h),On(d,h)}}function bg(o,h){let d=this.cache,x=h.elements;if(x===void 0){if(Un(d,h))return;o.uniformMatrix2fv(this.addr,!1,h),On(d,h)}else{if(Un(d,x))return;cd.set(x),o.uniformMatrix2fv(this.addr,!1,cd),On(d,x)}}function Eg(o,h){let d=this.cache,x=h.elements;if(x===void 0){if(Un(d,h))return;o.uniformMatrix3fv(this.addr,!1,h),On(d,h)}else{if(Un(d,x))return;ld.set(x),o.uniformMatrix3fv(this.addr,!1,ld),On(d,x)}}function Tg(o,h){let d=this.cache,x=h.elements;if(x===void 0){if(Un(d,h))return;o.uniformMatrix4fv(this.addr,!1,h),On(d,h)}else{if(Un(d,x))return;od.set(x),o.uniformMatrix4fv(this.addr,!1,od),On(d,x)}}function wg(o,h){let d=this.cache;if(d[0]===h)return;o.uniform1i(this.addr,h),d[0]=h}function Ag(o,h){let d=this.cache;if(h.x!==void 0){if(d[0]!==h.x||d[1]!==h.y)o.uniform2i(this.addr,h.x,h.y),d[0]=h.x,d[1]=h.y}else{if(Un(d,h))return;o.uniform2iv(this.addr,h),On(d,h)}}function Rg(o,h){let d=this.cache;if(h.x!==void 0){if(d[0]!==h.x||d[1]!==h.y||d[2]!==h.z)o.uniform3i(this.addr,h.x,h.y,h.z),d[0]=h.x,d[1]=h.y,d[2]=h.z}else{if(Un(d,h))return;o.uniform3iv(this.addr,h),On(d,h)}}function Cg(o,h){let d=this.cache;if(h.x!==void 0){if(d[0]!==h.x||d[1]!==h.y||d[2]!==h.z||d[3]!==h.w)o.uniform4i(this.addr,h.x,h.y,h.z,h.w),d[0]=h.x,d[1]=h.y,d[2]=h.z,d[3]=h.w}else{if(Un(d,h))return;o.uniform4iv(this.addr,h),On(d,h)}}function Ig(o,h){let d=this.cache;if(d[0]===h)return;o.uniform1ui(this.addr,h),d[0]=h}function Pg(o,h){let d=this.cache;if(h.x!==void 0){if(d[0]!==h.x||d[1]!==h.y)o.uniform2ui(this.addr,h.x,h.y),d[0]=h.x,d[1]=h.y}else{if(Un(d,h))return;o.uniform2uiv(this.addr,h),On(d,h)}}function Lg(o,h){let d=this.cache;if(h.x!==void 0){if(d[0]!==h.x||d[1]!==h.y||d[2]!==h.z)o.uniform3ui(this.addr,h.x,h.y,h.z),d[0]=h.x,d[1]=h.y,d[2]=h.z}else{if(Un(d,h))return;o.uniform3uiv(this.addr,h),On(d,h)}}function Dg(o,h){let d=this.cache;if(h.x!==void 0){if(d[0]!==h.x||d[1]!==h.y||d[2]!==h.z||d[3]!==h.w)o.uniform4ui(this.addr,h.x,h.y,h.z,h.w),d[0]=h.x,d[1]=h.y,d[2]=h.z,d[3]=h.w}else{if(Un(d,h))return;o.uniform4uiv(this.addr,h),On(d,h)}}function Eo(o){if(o.version===0)o.compareFunction=lc,o.needsUpdate=!0;return o}function Ng(o,h,d){let x=this.cache,v=d.allocateTextureUnit();if(x[0]!==v)o.uniform1i(this.addr,v),x[0]=v;let S;if(this.type===o.SAMPLER_2D_SHADOW)S=Eo(Ad);else S=wd;d.setTexture2D(h||S,v)}function Fg(o,h,d){let x=this.cache,v=d.allocateTextureUnit();if(x[0]!==v)o.uniform1i(this.addr,v),x[0]=v;d.setTexture3D(h||Id,v)}function Ug(o,h,d){let x=this.cache,v=d.allocateTextureUnit();if(x[0]!==v)o.uniform1i(this.addr,v),x[0]=v;let S;if(this.type===o.SAMPLER_CUBE_SHADOW)S=Eo(Rd);else S=Pd;d.setTextureCube(h||S,v)}function Og(o,h,d){let x=this.cache,v=d.allocateTextureUnit();if(x[0]!==v)o.uniform1i(this.addr,v),x[0]=v;d.setTexture2DArray(h||Cd,v)}function Bg(o){switch(o){case 5126:return vg;case 35664:return yg;case 35665:return Sg;case 35666:return Mg;case 35674:return bg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return wg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Ig;case 36294:return Pg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Og}}function zg(o,h){o.uniform1fv(this.addr,h)}function kg(o,h){let d=br(h,this.size,2);o.uniform2fv(this.addr,d)}function Hg(o,h){let d=br(h,this.size,3);o.uniform3fv(this.addr,d)}function Gg(o,h){let d=br(h,this.size,4);o.uniform4fv(this.addr,d)}function Wg(o,h){let d=br(h,this.size,4);o.uniformMatrix2fv(this.addr,!1,d)}function Vg(o,h){let d=br(h,this.size,9);o.uniformMatrix3fv(this.addr,!1,d)}function Xg(o,h){let d=br(h,this.size,16);o.uniformMatrix4fv(this.addr,!1,d)}function $g(o,h){o.uniform1iv(this.addr,h)}function qg(o,h){o.uniform2iv(this.addr,h)}function Yg(o,h){o.uniform3iv(this.addr,h)}function Zg(o,h){o.uniform4iv(this.addr,h)}function Jg(o,h){o.uniform1uiv(this.addr,h)}function Kg(o,h){o.uniform2uiv(this.addr,h)}function Qg(o,h){o.uniform3uiv(this.addr,h)}function jg(o,h){o.uniform4uiv(this.addr,h)}function e_(o,h,d){let x=this.cache,v=h.length,S=bo(d,v);if(!Un(x,S))o.uniform1iv(this.addr,S),On(x,S);let P;if(this.type===o.SAMPLER_2D_SHADOW)P=Eo(Ad);else P=wd;for(let D=0;D!==v;++D)d.setTexture2D(h[D]||P,S[D])}function t_(o,h,d){let x=this.cache,v=h.length,S=bo(d,v);if(!Un(x,S))o.uniform1iv(this.addr,S),On(x,S);for(let P=0;P!==v;++P)d.setTexture3D(h[P]||Id,S[P])}function n_(o,h,d){let x=this.cache,v=h.length,S=bo(d,v);if(!Un(x,S))o.uniform1iv(this.addr,S),On(x,S);let P;if(this.type===o.SAMPLER_CUBE_SHADOW)P=Eo(Rd);else P=Pd;for(let D=0;D!==v;++D)d.setTextureCube(h[D]||P,S[D])}function i_(o,h,d){let x=this.cache,v=h.length,S=bo(d,v);if(!Un(x,S))o.uniform1iv(this.addr,S),On(x,S);for(let P=0;P!==v;++P)d.setTexture2DArray(h[P]||Cd,S[P])}function s_(o){switch(o){case 5126:return zg;case 35664:return kg;case 35665:return Hg;case 35666:return Gg;case 35674:return Wg;case 35675:return Vg;case 35676:return Xg;case 5124:case 35670:return $g;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Kg;case 36295:return Qg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}class Ld{constructor(o,h,d){this.id=o,this.addr=d,this.cache=[],this.type=h.type,this.setValue=Bg(h.type)}}class Dd{constructor(o,h,d){this.id=o,this.addr=d,this.cache=[],this.type=h.type,this.size=h.size,this.setValue=s_(h.type)}}class Nd{constructor(o){this.id=o,this.seq=[],this.map={}}setValue(o,h,d){let x=this.seq;for(let v=0,S=x.length;v!==S;++v){let P=x[v];P.setValue(o,h[P.id],d)}}}var Wc=/(\w+)(\])?(\[|\.)?/g;function hd(o,h){o.seq.push(h),o.map[h.id]=h}function r_(o,h,d){let x=o.name,v=x.length;Wc.lastIndex=0;while(!0){let S=Wc.exec(x),P=Wc.lastIndex,D=S[1],N=S[2]==="]",F=S[3];if(N)D=D|0;if(F===void 0||F==="["&&P+2===v){hd(d,F===void 0?new Ld(D,o,h):new Dd(D,o,h));break}else{let O=d.map[D];if(O===void 0)O=new Nd(D),hd(d,O);d=O}}}class aa{constructor(o,h){this.seq=[],this.map={};let d=o.getProgramParameter(h,o.ACTIVE_UNIFORMS);for(let S=0;S<d;++S){let P=o.getActiveUniform(h,S),D=o.getUniformLocation(h,P.name);r_(P,D,this)}let x=[],v=[];for(let S of this.seq)if(S.type===o.SAMPLER_2D_SHADOW||S.type===o.SAMPLER_CUBE_SHADOW||S.type===o.SAMPLER_2D_ARRAY_SHADOW)x.push(S);else v.push(S);if(x.length>0)this.seq=x.concat(v)}setValue(o,h,d,x){let v=this.map[h];if(v!==void 0)v.setValue(o,d,x)}setOptional(o,h,d){let x=h[d];if(x!==void 0)this.setValue(o,d,x)}static upload(o,h,d,x){for(let v=0,S=h.length;v!==S;++v){let P=h[v],D=d[P.id];if(D.needsUpdate!==!1)P.setValue(o,D.value,x)}}static seqWithValue(o,h){let d=[];for(let x=0,v=o.length;x!==v;++x){let S=o[x];if(S.id in h)d.push(S)}return d}}function ud(o,h,d){let x=o.createShader(h);return o.shaderSource(x,d),o.compileShader(x),x}var a_=37297,o_=0;function l_(o,h){let d=o.split(`
`),x=[],v=Math.max(h-6,0),S=Math.min(h+6,d.length);for(let P=v;P<S;P++){let D=P+1;x.push(`${D===h?">":" "} ${D}: ${d[P]}`)}return x.join(`
`)}var dd=new Ht;function c_(o){tn._getMatrix(dd,tn.workingColorSpace,o);let h=`mat3( ${dd.elements.map((d)=>d.toFixed(4))} )`;switch(tn.getTransfer(o)){case rc:return[h,"LinearTransferOETF"];case pn:return[h,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",o),[h,"LinearTransferOETF"]}}function fd(o,h,d){let x=o.getShaderParameter(h,o.COMPILE_STATUS),S=(o.getShaderInfoLog(h)||"").trim();if(x&&S==="")return"";let P=/ERROR: 0:(\d+)/.exec(S);if(P){let D=parseInt(P[1]);return d.toUpperCase()+`

`+S+`

`+l_(o.getShaderSource(h),D)}else return S}function h_(o,h){let d=c_(h);return[`vec4 ${o}( vec4 value ) {`,`	return ${d[1]}( vec4( ${d[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u_={[ml]:"Linear",[gl]:"Reinhard",[_l]:"Cineon",[Vr]:"ACESFilmic",[vl]:"AgX",[yl]:"Neutral",[xl]:"Custom"};function d_(o,h){let d=u_[h];if(d===void 0)return Ft("WebGLProgram: Unsupported toneMapping:",h),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+o+"( vec3 color ) { return "+d+"ToneMapping( color ); }"}var yo=new ye;function f_(){tn.getLuminanceCoefficients(yo);let o=yo.x.toFixed(4),h=yo.y.toFixed(4),d=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${h}, ${d} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function p_(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function m_(o){let h=[];for(let d in o){let x=o[d];if(x===!1)continue;h.push("#define "+d+" "+x)}return h.join(`
`)}function g_(o,h){let d={},x=o.getProgramParameter(h,o.ACTIVE_ATTRIBUTES);for(let v=0;v<x;v++){let S=o.getActiveAttrib(h,v),P=S.name,D=1;if(S.type===o.FLOAT_MAT2)D=2;if(S.type===o.FLOAT_MAT3)D=3;if(S.type===o.FLOAT_MAT4)D=4;d[P]={type:S.type,location:o.getAttribLocation(h,P),locationSize:D}}return d}function ra(o){return o!==""}function pd(o,h){let d=h.numSpotLightShadows+h.numSpotLightMaps-h.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,h.numSunLights).replace(/NUM_DIR_LIGHTS/g,h.numDirLights).replace(/NUM_SPOT_LIGHTS/g,h.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,h.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,d).replace(/NUM_RECT_AREA_LIGHTS/g,h.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,h.numPointLights).replace(/NUM_HEMI_LIGHTS/g,h.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,h.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,h.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,h.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,h.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,h.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,h.numLightProbeGrids)}function md(o,h){return o.replace(/NUM_CLIPPING_PLANES/g,h.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,h.numClippingPlanes-h.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(o){return o.replace(__,x_)}function x_(o,h){let d=qt[h];if(d===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+h+">");return Xc(d)}var v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(o){return o.replace(v_,y_)}function y_(o,h,d,x){let v="";for(let S=parseInt(h);S<parseInt(d);S++)v+=x.replace(/\[\s*i\s*\]/g,"[ "+S+" ]").replace(/UNROLLED_LOOP_INDEX/g,S);return v}function _d(o){let h=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;if(o.precision==="highp")h+=`
#define HIGH_PRECISION`;else if(o.precision==="mediump")h+=`
#define MEDIUM_PRECISION`;else if(o.precision==="lowp")h+=`
#define LOW_PRECISION`;return h}var S_={[Us]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function M_(o){return S_[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b_={[gr]:"ENVMAP_MODE_REFRACTION"};function E_(o){if(o.envMap===!1)return"ENVMAP_MODE_REFLECTION";return b_[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}var T_={[vu]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[Su]:"ENVMAP_BLENDING_ADD"};function w_(o){if(o.envMap===!1)return"ENVMAP_BLENDING_NONE";return T_[o.combine]||"ENVMAP_BLENDING_NONE"}function A_(o,h,d,x){let v=o.getContext(),{defines:S,vertexShader:P,fragmentShader:D}=d,N=M_(d),F=d.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",U=E_(d),O=w_(d),B=p_(d),z=m_(S),W=v.createProgram(),X,k,H=d.glslVersion?"#version "+d.glslVersion+`
`:"";if(d.isRawShaderMaterial){if(X=["#define SHADER_TYPE "+d.shaderType,"#define SHADER_NAME "+d.shaderName,z].filter(ra).join(`
`),X.length>0)X+=`
`;if(k=["#define SHADER_TYPE "+d.shaderType,"#define SHADER_NAME "+d.shaderName,z].filter(ra).join(`
`),k.length>0)k+=`
`}else X=[_d(d),"#define SHADER_TYPE "+d.shaderType,"#define SHADER_NAME "+d.shaderName,z,d.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",d.batching?"#define USE_BATCHING":"",d.batchingColor?"#define USE_BATCHING_COLOR":"",d.instancing?"#define USE_INSTANCING":"",d.instancingColor?"#define USE_INSTANCING_COLOR":"",d.instancingMorph?"#define USE_INSTANCING_MORPH":"",d.useFog&&d.fog?"#define USE_FOG":"",d.useFog&&d.fogExp2?"#define FOG_EXP2":"",d.map?"#define USE_MAP":"",d.envMap?"#define USE_ENVMAP":"",d.envMap?"#define "+U:"",d.lightMap?"#define USE_LIGHTMAP":"",d.aoMap?"#define USE_AOMAP":"",d.bumpMap?"#define USE_BUMPMAP":"",d.normalMap?"#define USE_NORMALMAP":"",d.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",d.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",d.displacementMap?"#define USE_DISPLACEMENTMAP":"",d.emissiveMap?"#define USE_EMISSIVEMAP":"",d.anisotropy?"#define USE_ANISOTROPY":"",d.anisotropyMap?"#define USE_ANISOTROPYMAP":"",d.clearcoatMap?"#define USE_CLEARCOATMAP":"",d.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",d.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",d.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",d.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",d.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",d.specularMap?"#define USE_SPECULARMAP":"",d.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",d.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",d.roughnessMap?"#define USE_ROUGHNESSMAP":"",d.metalnessMap?"#define USE_METALNESSMAP":"",d.alphaMap?"#define USE_ALPHAMAP":"",d.alphaHash?"#define USE_ALPHAHASH":"",d.transmission?"#define USE_TRANSMISSION":"",d.transmissionMap?"#define USE_TRANSMISSIONMAP":"",d.thicknessMap?"#define USE_THICKNESSMAP":"",d.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",d.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",d.mapUv?"#define MAP_UV "+d.mapUv:"",d.alphaMapUv?"#define ALPHAMAP_UV "+d.alphaMapUv:"",d.lightMapUv?"#define LIGHTMAP_UV "+d.lightMapUv:"",d.aoMapUv?"#define AOMAP_UV "+d.aoMapUv:"",d.emissiveMapUv?"#define EMISSIVEMAP_UV "+d.emissiveMapUv:"",d.bumpMapUv?"#define BUMPMAP_UV "+d.bumpMapUv:"",d.normalMapUv?"#define NORMALMAP_UV "+d.normalMapUv:"",d.displacementMapUv?"#define DISPLACEMENTMAP_UV "+d.displacementMapUv:"",d.metalnessMapUv?"#define METALNESSMAP_UV "+d.metalnessMapUv:"",d.roughnessMapUv?"#define ROUGHNESSMAP_UV "+d.roughnessMapUv:"",d.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+d.anisotropyMapUv:"",d.clearcoatMapUv?"#define CLEARCOATMAP_UV "+d.clearcoatMapUv:"",d.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+d.clearcoatNormalMapUv:"",d.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+d.clearcoatRoughnessMapUv:"",d.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+d.diffuseRoughnessMapUv:"",d.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+d.iridescenceMapUv:"",d.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+d.iridescenceThicknessMapUv:"",d.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+d.sheenColorMapUv:"",d.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+d.sheenRoughnessMapUv:"",d.specularMapUv?"#define SPECULARMAP_UV "+d.specularMapUv:"",d.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+d.specularColorMapUv:"",d.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+d.specularIntensityMapUv:"",d.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+d.transmissionMapUv:"",d.thicknessMapUv?"#define THICKNESSMAP_UV "+d.thicknessMapUv:"",d.vertexTangents&&d.flatShading===!1?"#define USE_TANGENT":"",d.vertexNormals?"#define HAS_NORMAL":"",d.vertexColors?"#define USE_COLOR":"",d.vertexAlphas?"#define USE_COLOR_ALPHA":"",d.vertexUv1s?"#define USE_UV1":"",d.vertexUv2s?"#define USE_UV2":"",d.vertexUv3s?"#define USE_UV3":"",d.pointsUvs?"#define USE_POINTS_UV":"",d.flatShading?"#define FLAT_SHADED":"",d.skinning?"#define USE_SKINNING":"",d.morphTargets?"#define USE_MORPHTARGETS":"",d.morphNormals&&d.flatShading===!1?"#define USE_MORPHNORMALS":"",d.morphColors?"#define USE_MORPHCOLORS":"",d.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+d.morphTextureStride:"",d.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+d.morphTargetsCount:"",d.doubleSided?"#define DOUBLE_SIDED":"",d.flipSided?"#define FLIP_SIDED":"",d.shadowMapEnabled?"#define USE_SHADOWMAP":"",d.shadowMapEnabled?"#define "+N:"",d.sizeAttenuation?"#define USE_SIZEATTENUATION":"",d.numLightProbes>0?"#define USE_LIGHT_PROBES":"",d.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",d.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),k=[_d(d),"#define SHADER_TYPE "+d.shaderType,"#define SHADER_NAME "+d.shaderName,z,d.useFog&&d.fog?"#define USE_FOG":"",d.useFog&&d.fogExp2?"#define FOG_EXP2":"",d.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",d.map?"#define USE_MAP":"",d.matcap?"#define USE_MATCAP":"",d.envMap?"#define USE_ENVMAP":"",d.envMap?"#define "+F:"",d.envMap?"#define "+U:"",d.envMap?"#define "+O:"",d.envMapPMREM?"#define ENVMAP_MAX_LOD "+d.envMapMaxLod+".0":"",d.envMapPMREM?"#define ENVMAP_SIZE "+d.envMapSize+".0":"",d.lightMap?"#define USE_LIGHTMAP":"",d.aoMap?"#define USE_AOMAP":"",d.bumpMap?"#define USE_BUMPMAP":"",d.normalMap?"#define USE_NORMALMAP":"",d.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",d.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",d.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",d.emissiveMap?"#define USE_EMISSIVEMAP":"",d.anisotropy?"#define USE_ANISOTROPY":"",d.anisotropyMap?"#define USE_ANISOTROPYMAP":"",d.clearcoat?"#define USE_CLEARCOAT":"",d.clearcoatMap?"#define USE_CLEARCOATMAP":"",d.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",d.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",d.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",d.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",d.dispersion?"#define USE_DISPERSION":"",d.retroreflection?"#define USE_RETROREFLECTION":"",d.iridescence?"#define USE_IRIDESCENCE":"",d.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",d.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",d.specularMap?"#define USE_SPECULARMAP":"",d.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",d.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",d.roughnessMap?"#define USE_ROUGHNESSMAP":"",d.metalnessMap?"#define USE_METALNESSMAP":"",d.alphaMap?"#define USE_ALPHAMAP":"",d.alphaTest?"#define USE_ALPHATEST":"",d.alphaHash?"#define USE_ALPHAHASH":"",d.sheen?"#define USE_SHEEN":"",d.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",d.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",d.transmission?"#define USE_TRANSMISSION":"",d.transmissionMap?"#define USE_TRANSMISSIONMAP":"",d.thicknessMap?"#define USE_THICKNESSMAP":"",d.vertexTangents&&d.flatShading===!1?"#define USE_TANGENT":"",d.vertexColors||d.instancingColor?"#define USE_COLOR":"",d.vertexAlphas||d.batchingColor?"#define USE_COLOR_ALPHA":"",d.vertexUv1s?"#define USE_UV1":"",d.vertexUv2s?"#define USE_UV2":"",d.vertexUv3s?"#define USE_UV3":"",d.pointsUvs?"#define USE_POINTS_UV":"",d.gradientMap?"#define USE_GRADIENTMAP":"",d.flatShading?"#define FLAT_SHADED":"",d.doubleSided?"#define DOUBLE_SIDED":"",d.flipSided?"#define FLIP_SIDED":"",d.shadowMapEnabled?"#define USE_SHADOWMAP":"",d.shadowMapEnabled?"#define "+N:"",d.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",d.numLightProbes>0?"#define USE_LIGHT_PROBES":"",d.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",d.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",d.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",d.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",d.toneMapping!==Bi?"#define TONE_MAPPING":"",d.toneMapping!==Bi?qt.tonemapping_pars_fragment:"",d.toneMapping!==Bi?d_("toneMapping",d.toneMapping):"",d.dithering?"#define DITHERING":"",d.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,h_("linearToOutputTexel",d.outputColorSpace),f_(),d.useDepthPacking?"#define DEPTH_PACKING "+d.depthPacking:"",`
`].filter(ra).join(`
`);if(P=Xc(P),P=pd(P,d),P=md(P,d),D=Xc(D),D=pd(D,d),D=md(D,d),P=gd(P),D=gd(D),d.isRawShaderMaterial!==!0)H=`#version 300 es
`,X=[B,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+X,k=["#define varying in",d.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",d.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+k;let Y=H+X+P,q=H+k+D,V=ud(v,v.VERTEX_SHADER,Y),ie=ud(v,v.FRAGMENT_SHADER,q);if(v.attachShader(W,V),v.attachShader(W,ie),d.index0AttributeName!==void 0)v.bindAttribLocation(W,0,d.index0AttributeName);else if(d.hasPositionAttribute===!0)v.bindAttribLocation(W,0,"position");v.linkProgram(W);function ae(ue){if(o.debug.checkShaderErrors){let he=v.getProgramInfoLog(W)||"",xe=v.getShaderInfoLog(V)||"",we=v.getShaderInfoLog(ie)||"",ce=he.trim(),ve=xe.trim(),Se=we.trim(),_e=!0,Ge=!0;if(v.getProgramParameter(W,v.LINK_STATUS)===!1)if(_e=!1,typeof o.debug.onShaderError==="function")o.debug.onShaderError(v,W,V,ie);else{let de=fd(v,V,"vertex"),Ce=fd(v,ie,"fragment");Ut("WebGLProgram: Shader Error "+v.getError()+" - VALIDATE_STATUS "+v.getProgramParameter(W,v.VALIDATE_STATUS)+`

Material Name: `+ue.name+`
Material Type: `+ue.type+`

Program Info Log: `+ce+`
`+de+`
`+Ce)}else if(ce!=="")Ft("WebGLProgram: Program Info Log:",ce);else if(ve===""||Se==="")Ge=!1;if(Ge)ue.diagnostics={runnable:_e,programLog:ce,vertexShader:{log:ve,prefix:X},fragmentShader:{log:Se,prefix:k}}}v.deleteShader(V),v.deleteShader(ie),G=new aa(v,W),ne=g_(v,W)}let G;this.getUniforms=function(){if(G===void 0)ae(this);return G};let ne;this.getAttributes=function(){if(ne===void 0)ae(this);return ne};let le=d.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(le===!1)le=v.getProgramParameter(W,a_);return le},this.destroy=function(){x.releaseStatesOfProgram(this),v.deleteProgram(W),this.program=void 0},this.type=d.shaderType,this.name=d.shaderName,this.id=o_++,this.cacheKey=h,this.usedTimes=1,this.program=W,this.vertexShader=V,this.fragmentShader=ie,this}var R_=0;class Fd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(o,h,d){let x=this._getShaderCacheForMaterial(o);if(x.has(h)===!1)x.add(h),h.usedTimes++;if(x.has(d)===!1)x.add(d),d.usedTimes++;return this}remove(o){let h=this.materialCache.get(o);for(let d of h)if(d.usedTimes--,d.usedTimes===0)this.shaderCache.delete(d.code);return this.materialCache.delete(o),this}getVertexShaderStage(o){return this._getShaderStage(o.vertexShader)}getFragmentShaderStage(o){return this._getShaderStage(o.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(o){let h=this.materialCache,d=h.get(o);if(d===void 0)d=new Set,h.set(o,d);return d}_getShaderStage(o){let h=this.shaderCache,d=h.get(o);if(d===void 0)d=new Ud(o),h.set(o,d);return d}}class Ud{constructor(o){this.id=R_++,this.code=o,this.usedTimes=0}}function C_(o){return o===zs||o===qa||o===Ya}function I_(o,h,d,x,v,S){let P=new Zr,D=new Fd,N=new Set,F=[],U=new Map,O=x.logarithmicDepthBuffer,B={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function z(G){if(N.add(G),G===0)return"uv";return`uv${G}`}function W(G,ne,le,ue,he,xe){let we=ue.fog,ce=he.geometry,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?ue.environment:null,Se=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,_e=h.get(G.envMap||ve,Se),Ge=B[G.type],de=x.precision;if(G.precision!==null){if(de=x.getMaxPrecision(G.precision),de!==G.precision)Ft("WebGLProgram.getParameters:",G.precision,"not supported, using",de,"instead.")}let Ce=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Be=Ce!==void 0?Ce.length:0,lt=0;if(ce.morphAttributes.position!==void 0)lt=1;if(ce.morphAttributes.normal!==void 0)lt=2;if(ce.morphAttributes.color!==void 0)lt=3;let De,Ve,ct,Mt;if(Ge){let mt=Wi[Ge];De=mt.vertexShader,Ve=mt.fragmentShader}else{De=G.vertexShader,Ve=G.fragmentShader;let mt=D.getVertexShaderStage(G),Vt=D.getFragmentShaderStage(G);D.update(G,mt,Vt),ct=mt.id,Mt=Vt.id}let Et=o.getRenderTarget(),ht=o.state.buffers.depth.getReversed(),Wt=he.isInstancedMesh===!0,Ot=he.isBatchedMesh===!0,wt=!!G.map,ze=!!G.matcap,be=!!_e,ke=be&&_e.isPMREMTexture===!0,$e=!!G.aoMap,ft=!!G.lightMap,tt=!!G.bumpMap&&G.wireframe===!1,_t=!!G.normalMap,St=!!G.displacementMap,zt=!!G.emissiveMap,Nt=!!G.metalnessMap,Jt=!!G.roughnessMap,me=G.anisotropy>0,vn=G.clearcoat>0,kt=G.diffuseRoughness>0,rn=G.dispersion>0,at=G.retroreflectivity>0,an=G.iridescence>0,Rt=G.sheen>0,Lt=G.transmission>0,ln=me&&!!G.anisotropyMap,oe=vn&&!!G.clearcoatMap,se=vn&&!!G.clearcoatNormalMap,Me=vn&&!!G.clearcoatRoughnessMap,Xe=kt&&!!G.diffuseRoughnessMap,Ue=an&&!!G.iridescenceMap,Ke=an&&!!G.iridescenceThicknessMap,rt=Rt&&!!G.sheenColorMap,Re=Rt&&!!G.sheenRoughnessMap,Ne=!!G.specularMap,Qe=!!G.specularColorMap,fe=!!G.specularIntensityMap,Pe=Lt&&!!G.transmissionMap,Ie=Lt&&!!G.thicknessMap,qe=!!G.gradientMap,Ye=!!G.alphaMap,nt=G.alphaTest>0,Ct=!!G.alphaHash,At=!!G.extensions,pt=Bi;if(G.toneMapped){if(Et===null||Et.isXRRenderTarget===!0)pt=o.toneMapping}let It=ke?_e.isCompressedCubeTexture?_e.image[0].mipmaps:_e.mipmaps:null,Pt={shaderID:Ge,shaderType:G.type,shaderName:G.name,vertexShader:De,fragmentShader:Ve,defines:G.defines,customVertexShaderID:ct,customFragmentShaderID:Mt,isRawShaderMaterial:G.isRawShaderMaterial===!0,glslVersion:G.glslVersion,precision:de,batching:Ot,batchingColor:Ot&&he._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&he.instanceColor!==null,instancingMorph:Wt&&he.morphTexture!==null,outputColorSpace:Et===null?o.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:tn.workingColorSpace,alphaToCoverage:!!G.alphaToCoverage,map:wt,matcap:ze,envMap:be,envMapMode:be&&_e.mapping,envMapPMREM:ke,envMapMaxLod:ke?It.length-1:null,envMapSize:ke?It[0].width:null,aoMap:$e,lightMap:ft,bumpMap:tt,normalMap:_t,displacementMap:St,emissiveMap:zt,normalMapObjectSpace:_t&&G.normalMapType===Pu,normalMapTangentSpace:_t&&G.normalMapType===ic,packedNormalMap:_t&&G.normalMapType===ic&&C_(G.normalMap.format),metalnessMap:Nt,roughnessMap:Jt,anisotropy:me,anisotropyMap:ln,clearcoat:vn,clearcoatMap:oe,clearcoatNormalMap:se,clearcoatRoughnessMap:Me,diffuseRoughness:kt,diffuseRoughnessMap:Xe,dispersion:rn,retroreflection:at,iridescence:an,iridescenceMap:Ue,iridescenceThicknessMap:Ke,sheen:Rt,sheenColorMap:rt,sheenRoughnessMap:Re,specularMap:Ne,specularColorMap:Qe,specularIntensityMap:fe,transmission:Lt,transmissionMap:Pe,thicknessMap:Ie,gradientMap:qe,opaque:G.transparent===!1&&G.blending===Wr&&G.alphaToCoverage===!1,alphaMap:Ye,alphaTest:nt,alphaHash:Ct,combine:G.combine,mapUv:wt&&z(G.map.channel),aoMapUv:$e&&z(G.aoMap.channel),lightMapUv:ft&&z(G.lightMap.channel),bumpMapUv:tt&&z(G.bumpMap.channel),normalMapUv:_t&&z(G.normalMap.channel),displacementMapUv:St&&z(G.displacementMap.channel),emissiveMapUv:zt&&z(G.emissiveMap.channel),metalnessMapUv:Nt&&z(G.metalnessMap.channel),roughnessMapUv:Jt&&z(G.roughnessMap.channel),anisotropyMapUv:ln&&z(G.anisotropyMap.channel),clearcoatMapUv:oe&&z(G.clearcoatMap.channel),clearcoatNormalMapUv:se&&z(G.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&z(G.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Xe&&z(G.diffuseRoughnessMap.channel),iridescenceMapUv:Ue&&z(G.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&z(G.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&z(G.sheenColorMap.channel),sheenRoughnessMapUv:Re&&z(G.sheenRoughnessMap.channel),specularMapUv:Ne&&z(G.specularMap.channel),specularColorMapUv:Qe&&z(G.specularColorMap.channel),specularIntensityMapUv:fe&&z(G.specularIntensityMap.channel),transmissionMapUv:Pe&&z(G.transmissionMap.channel),thicknessMapUv:Ie&&z(G.thicknessMap.channel),alphaMapUv:Ye&&z(G.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(_t||me),vertexNormals:!!ce.attributes.normal,vertexColors:G.vertexColors,vertexAlphas:G.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:he.isPoints===!0&&!!ce.attributes.uv&&(wt||Ye),fog:!!we,useFog:G.fog===!0,fogExp2:!!we&&we.isFogExp2,flatShading:G.wireframe===!1&&(G.flatShading===!0||ce.attributes.normal===void 0&&_t===!1&&(G.isMeshLambertMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isMeshPhysicalMaterial)),sizeAttenuation:G.sizeAttenuation===!0,logarithmicDepthBuffer:O,reversedDepthBuffer:ht,skinning:he.isSkinnedMesh===!0,hasPositionAttribute:ce.attributes.position!==void 0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:lt,numSunLights:ne.sun.length,numDirLights:ne.directional.length,numPointLights:ne.point.length,numSpotLights:ne.spot.length,numSpotLightMaps:ne.spotLightMap.length,numRectAreaLights:ne.rectArea.length,numHemiLights:ne.hemi.length,numSunLightShadows:ne.sunShadowMap.length,numDirLightShadows:ne.directionalShadowMap.length,numPointLightShadows:ne.pointShadowMap.length,numSpotLightShadows:ne.spotShadowMap.length,numSpotLightShadowsWithMaps:ne.numSpotLightShadowsWithMaps,numLightProbes:ne.numLightProbes,numLightProbeGrids:xe.filter((mt)=>mt.texture!==null).length,numClippingPlanes:S.numPlanes,numClipIntersection:S.numIntersection,dithering:G.dithering,shadowMapEnabled:o.shadowMap.enabled&&le.length>0,shadowMapType:o.shadowMap.type,toneMapping:pt,decodeVideoTexture:wt&&G.map.isVideoTexture===!0&&tn.getTransfer(G.map.colorSpace)===pn,decodeVideoTextureEmissive:zt&&G.emissiveMap.isVideoTexture===!0&&tn.getTransfer(G.emissiveMap.colorSpace)===pn,premultipliedAlpha:G.premultipliedAlpha,doubleSided:G.side===Oi,flipSided:G.side===si,useDepthPacking:G.depthPacking>=0,depthPacking:G.depthPacking||0,index0AttributeName:G.index0AttributeName,extensionClipCullDistance:At&&G.extensions.clipCullDistance===!0&&d.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&G.extensions.multiDraw===!0||Ot)&&d.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:d.has("KHR_parallel_shader_compile"),customProgramCacheKey:G.customProgramCacheKey()};return Pt.vertexUv1s=N.has(1),Pt.vertexUv2s=N.has(2),Pt.vertexUv3s=N.has(3),N.clear(),Pt}function X(G){let ne=[];if(G.shaderID)ne.push(G.shaderID);else ne.push(G.customVertexShaderID),ne.push(G.customFragmentShaderID);if(G.defines!==void 0)for(let le in G.defines)ne.push(le),ne.push(G.defines[le]);if(G.isRawShaderMaterial===!1)k(ne,G),H(ne,G),ne.push(o.outputColorSpace);return ne.push(G.customProgramCacheKey),ne.join()}function k(G,ne){G.push(ne.precision),G.push(ne.outputColorSpace),G.push(ne.envMapMode),G.push(ne.envMapPMREM),G.push(ne.envMapMaxLod),G.push(ne.envMapSize),G.push(ne.mapUv),G.push(ne.alphaMapUv),G.push(ne.lightMapUv),G.push(ne.aoMapUv),G.push(ne.bumpMapUv),G.push(ne.normalMapUv),G.push(ne.displacementMapUv),G.push(ne.emissiveMapUv),G.push(ne.metalnessMapUv),G.push(ne.roughnessMapUv),G.push(ne.anisotropyMapUv),G.push(ne.clearcoatMapUv),G.push(ne.clearcoatNormalMapUv),G.push(ne.clearcoatRoughnessMapUv),G.push(ne.diffuseRoughnessMapUv),G.push(ne.iridescenceMapUv),G.push(ne.iridescenceThicknessMapUv),G.push(ne.sheenColorMapUv),G.push(ne.sheenRoughnessMapUv),G.push(ne.specularMapUv),G.push(ne.specularColorMapUv),G.push(ne.specularIntensityMapUv),G.push(ne.transmissionMapUv),G.push(ne.thicknessMapUv),G.push(ne.combine),G.push(ne.fogExp2),G.push(ne.sizeAttenuation),G.push(ne.morphTargetsCount),G.push(ne.numSunLights),G.push(ne.numDirLights),G.push(ne.numPointLights),G.push(ne.numSpotLights),G.push(ne.numSpotLightMaps),G.push(ne.numHemiLights),G.push(ne.numRectAreaLights),G.push(ne.numSunLightShadows),G.push(ne.numDirLightShadows),G.push(ne.numPointLightShadows),G.push(ne.numSpotLightShadows),G.push(ne.numSpotLightShadowsWithMaps),G.push(ne.numLightProbes),G.push(ne.numLightProbeGrids),G.push(ne.shadowMapType),G.push(ne.toneMapping),G.push(ne.numClippingPlanes),G.push(ne.numClipIntersection),G.push(ne.depthPacking)}function H(G,ne){if(P.disableAll(),ne.instancing)P.enable(0);if(ne.instancingColor)P.enable(1);if(ne.instancingMorph)P.enable(2);if(ne.matcap)P.enable(3);if(ne.envMap)P.enable(4);if(ne.normalMapObjectSpace)P.enable(5);if(ne.normalMapTangentSpace)P.enable(6);if(ne.clearcoat)P.enable(7);if(ne.iridescence)P.enable(8);if(ne.alphaTest)P.enable(9);if(ne.vertexColors)P.enable(10);if(ne.vertexAlphas)P.enable(11);if(ne.vertexUv1s)P.enable(12);if(ne.vertexUv2s)P.enable(13);if(ne.vertexUv3s)P.enable(14);if(ne.vertexTangents)P.enable(15);if(ne.anisotropy)P.enable(16);if(ne.alphaHash)P.enable(17);if(ne.batching)P.enable(18);if(ne.dispersion)P.enable(19);if(ne.retroreflection)P.enable(24);if(ne.diffuseRoughness)P.enable(25);if(ne.batchingColor)P.enable(20);if(ne.gradientMap)P.enable(21);if(ne.packedNormalMap)P.enable(22);if(ne.vertexNormals)P.enable(23);if(G.push(P.mask),P.disableAll(),ne.fog)P.enable(0);if(ne.useFog)P.enable(1);if(ne.flatShading)P.enable(2);if(ne.logarithmicDepthBuffer)P.enable(3);if(ne.reversedDepthBuffer)P.enable(4);if(ne.skinning)P.enable(5);if(ne.morphTargets)P.enable(6);if(ne.morphNormals)P.enable(7);if(ne.morphColors)P.enable(8);if(ne.premultipliedAlpha)P.enable(9);if(ne.shadowMapEnabled)P.enable(10);if(ne.doubleSided)P.enable(11);if(ne.flipSided)P.enable(12);if(ne.useDepthPacking)P.enable(13);if(ne.dithering)P.enable(14);if(ne.transmission)P.enable(15);if(ne.sheen)P.enable(16);if(ne.opaque)P.enable(17);if(ne.pointsUvs)P.enable(18);if(ne.decodeVideoTexture)P.enable(19);if(ne.decodeVideoTextureEmissive)P.enable(20);if(ne.alphaToCoverage)P.enable(21);if(ne.numLightProbeGrids>0)P.enable(22);if(ne.hasPositionAttribute)P.enable(23);G.push(P.mask)}function Y(G){let ne=B[G.type],le;if(ne){let ue=Wi[ne];le=Yu.clone(ue.uniforms)}else le=G.uniforms;return le}function q(G,ne){let le=U.get(ne);if(le!==void 0)++le.usedTimes;else le=new A_(o,ne,G,v),F.push(le),U.set(ne,le);return le}function V(G){if(--G.usedTimes===0){let ne=F.indexOf(G);F[ne]=F[F.length-1],F.pop(),U.delete(G.cacheKey),G.destroy()}}function ie(G){D.remove(G)}function ae(){D.dispose()}return{getParameters:W,getProgramCacheKey:X,getUniforms:Y,acquireProgram:q,releaseProgram:V,releaseShaderCache:ie,programs:F,dispose:ae}}function P_(){let o=new WeakMap;function h(P){return o.has(P)}function d(P){let D=o.get(P);if(D===void 0)D={},o.set(P,D);return D}function x(P){o.delete(P)}function v(P,D,N){o.get(P)[D]=N}function S(){o=new WeakMap}return{has:h,get:d,remove:x,update:v,dispose:S}}function L_(o,h){if(o.groupOrder!==h.groupOrder)return o.groupOrder-h.groupOrder;else if(o.renderOrder!==h.renderOrder)return o.renderOrder-h.renderOrder;else if(o.material.id!==h.material.id)return o.material.id-h.material.id;else if(o.materialVariant!==h.materialVariant)return o.materialVariant-h.materialVariant;else if(o.z!==h.z)return o.z-h.z;else return o.id-h.id}function xd(o,h){if(o.groupOrder!==h.groupOrder)return o.groupOrder-h.groupOrder;else if(o.renderOrder!==h.renderOrder)return o.renderOrder-h.renderOrder;else if(o.z!==h.z)return h.z-o.z;else return o.id-h.id}function vd(){let o=[],h=0,d=[],x=[],v=[];function S(){h=0,d.length=0,x.length=0,v.length=0}function P(B){let z=0;if(B.isInstancedMesh)z+=2;if(B.isSkinnedMesh)z+=1;return z}function D(B,z,W,X,k,H){let Y=o[h];if(Y===void 0)Y={id:B.id,object:B,geometry:z,material:W,materialVariant:P(B),groupOrder:X,renderOrder:B.renderOrder,z:k,group:H},o[h]=Y;else Y.id=B.id,Y.object=B,Y.geometry=z,Y.material=W,Y.materialVariant=P(B),Y.groupOrder=X,Y.renderOrder=B.renderOrder,Y.z=k,Y.group=H;return h++,Y}function N(B,z,W,X,k,H,Y){if(Y.reversedDepth===!0)k=-k;let q=D(B,z,W,X,k,H);if(W.transmission>0)x.push(q);else if(W.transparent===!0)v.push(q);else d.push(q)}function F(B,z,W,X,k,H){let Y=D(B,z,W,X,k,H);if(W.transmission>0)x.unshift(Y);else if(W.transparent===!0)v.unshift(Y);else d.unshift(Y)}function U(B,z){if(d.length>1)d.sort(B||L_);if(x.length>1)x.sort(z||xd);if(v.length>1)v.sort(z||xd)}function O(){for(let B=h,z=o.length;B<z;B++){let W=o[B];if(W.id===null)break;W.id=null,W.object=null,W.geometry=null,W.material=null,W.group=null}}return{opaque:d,transmissive:x,transparent:v,init:S,push:N,unshift:F,finish:O,sort:U}}function D_(){let o=new WeakMap;function h(x,v){let S=o.get(x),P;if(S===void 0)P=new vd,o.set(x,[P]);else if(v>=S.length)P=new vd,S.push(P);else P=S[v];return P}function d(){o=new WeakMap}return{get:h,dispose:d}}function N_(){let o={};return{get:function(h){if(o[h.id]!==void 0)return o[h.id];let d;switch(h.type){case"SunLight":case"DirectionalLight":d={direction:new ye,color:new $t};break;case"SpotLight":d={position:new ye,direction:new ye,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":d={position:new ye,color:new $t,distance:0,decay:0};break;case"HemisphereLight":d={direction:new ye,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":d={color:new $t,position:new ye,halfWidth:new ye,halfHeight:new ye};break}return o[h.id]=d,d}}}function F_(){let o={};return{get:function(h){if(o[h.id]!==void 0)return o[h.id];let d;switch(h.type){case"SunLight":case"DirectionalLight":d={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":d={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":d={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[h.id]=d,d}}}var U_=0;function O_(o,h){return(h.castShadow?2:0)-(o.castShadow?2:0)+(h.map?1:0)-(o.map?1:0)}function B_(o){let h=new N_,d=F_(),x={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let F=0;F<9;F++)x.probe.push(new ye);let v=new ye,S=new _n,P=new _n;function D(F){let U=0,O=0,B=0;for(let xe=0;xe<9;xe++)x.probe[xe].set(0,0,0);let z=0,W=0,X=0,k=0,H=0,Y=0,q=0,V=0,ie=0,ae=0,G=0,ne=0,le=0,ue=0;F.sort(O_);for(let xe=0,we=F.length;xe<we;xe++){let ce=F[xe],{color:ve,intensity:Se,distance:_e}=ce,Ge=null;if(ce.shadow&&ce.shadow.map)if(ce.shadow.map.texture.format===zs)Ge=ce.shadow.map.texture;else Ge=ce.shadow.map.depthTexture||ce.shadow.map.texture;if(ce.isAmbientLight)U+=ve.r*Se,O+=ve.g*Se,B+=ve.b*Se;else if(ce.isLightProbe){for(let de=0;de<9;de++)x.probe[de].addScaledVector(ce.sh.coefficients[de],Se);ue++}else if(ce.isSunLight){let de=h.get(ce);if(de.color.copy(ce.color).multiplyScalar(ce.intensity),ce.castShadow){let Ce=ce.shadow,Be=d.get(ce);Be.shadowIntensity=Ce.intensity,Be.shadowBias=Ce.bias,Be.shadowNormalBias=Ce.normalBias,Be.shadowRadius=Ce.radius,Be.shadowMapSize.copy(Ce.mapSize).multiply(Ce.getFrameExtents()),x.sunShadow[W]=Be,x.sunShadowMap[W]=Ge;let lt=Ce.getViewportCount();for(let De=0;De<lt;De++)x.sunShadowMatrix[X+De]=Ce.getMatrix(De),x.sunShadowCascade[X+De]=Ce._cascadeData[De];X+=lt,W++}x.sun[z]=de,z++}else if(ce.isDirectionalLight){let de=h.get(ce);if(de.color.copy(ce.color).multiplyScalar(ce.intensity),ce.castShadow){let Ce=ce.shadow,Be=d.get(ce);Be.shadowIntensity=Ce.intensity,Be.shadowBias=Ce.bias,Be.shadowNormalBias=Ce.normalBias,Be.shadowRadius=Ce.radius,Be.shadowMapSize=Ce.mapSize,x.directionalShadow[k]=Be,x.directionalShadowMap[k]=Ge,x.directionalShadowMatrix[k]=ce.shadow.matrix,ie++}x.directional[k]=de,k++}else if(ce.isSpotLight){let de=h.get(ce);de.position.setFromMatrixPosition(ce.matrixWorld),de.color.copy(ve).multiplyScalar(Se),de.distance=_e,de.coneCos=Math.cos(ce.angle),de.penumbraCos=Math.cos(ce.angle*(1-ce.penumbra)),de.decay=ce.decay,x.spot[Y]=de;let Ce=ce.shadow;if(ce.map){if(x.spotLightMap[ne]=ce.map,ne++,Ce.updateMatrices(ce),ce.castShadow)le++}if(x.spotLightMatrix[Y]=Ce.matrix,ce.castShadow){let Be=d.get(ce);Be.shadowIntensity=Ce.intensity,Be.shadowBias=Ce.bias,Be.shadowNormalBias=Ce.normalBias,Be.shadowRadius=Ce.radius,Be.shadowMapSize=Ce.mapSize,x.spotShadow[Y]=Be,x.spotShadowMap[Y]=Ge,G++}Y++}else if(ce.isRectAreaLight){let de=h.get(ce);de.color.copy(ve).multiplyScalar(Se),de.halfWidth.set(ce.width*.5,0,0),de.halfHeight.set(0,ce.height*.5,0),x.rectArea[q]=de,q++}else if(ce.isPointLight){let de=h.get(ce);if(de.color.copy(ce.color).multiplyScalar(ce.intensity),de.distance=ce.distance,de.decay=ce.decay,ce.castShadow){let Ce=ce.shadow,Be=d.get(ce);Be.shadowIntensity=Ce.intensity,Be.shadowBias=Ce.bias,Be.shadowNormalBias=Ce.normalBias,Be.shadowRadius=Ce.radius,Be.shadowMapSize=Ce.mapSize,Be.shadowCameraNear=Ce.camera.near,Be.shadowCameraFar=Ce.camera.far,x.pointShadow[H]=Be,x.pointShadowMap[H]=Ge,x.pointShadowMatrix[H]=ce.shadow.matrix,ae++}x.point[H]=de,H++}else if(ce.isHemisphereLight){let de=h.get(ce);de.skyColor.copy(ce.color).multiplyScalar(Se),de.groundColor.copy(ce.groundColor).multiplyScalar(Se),x.hemi[V]=de,V++}}if(q>0)if(o.has("OES_texture_float_linear")===!0)x.rectAreaLTC1=gt.LTC_FLOAT_1,x.rectAreaLTC2=gt.LTC_FLOAT_2;else x.rectAreaLTC1=gt.LTC_HALF_1,x.rectAreaLTC2=gt.LTC_HALF_2;x.ambient[0]=U,x.ambient[1]=O,x.ambient[2]=B;let he=x.hash;if(he.sunLength!==z||he.directionalLength!==k||he.pointLength!==H||he.spotLength!==Y||he.rectAreaLength!==q||he.hemiLength!==V||he.numSunShadows!==W||he.numDirectionalShadows!==ie||he.numPointShadows!==ae||he.numSpotShadows!==G||he.numSpotMaps!==ne||he.numLightProbes!==ue)x.sun.length=z,x.directional.length=k,x.spot.length=Y,x.rectArea.length=q,x.point.length=H,x.hemi.length=V,x.sunShadow.length=W,x.sunShadowMap.length=W,x.sunShadowMatrix.length=X,x.sunShadowCascade.length=X,x.directionalShadow.length=ie,x.directionalShadowMap.length=ie,x.directionalShadowMatrix.length=ie,x.pointShadow.length=ae,x.pointShadowMap.length=ae,x.pointShadowMatrix.length=ae,x.spotShadow.length=G,x.spotShadowMap.length=G,x.spotLightMatrix.length=G+ne-le,x.spotLightMap.length=ne,x.numSpotLightShadowsWithMaps=le,x.numLightProbes=ue,he.sunLength=z,he.directionalLength=k,he.pointLength=H,he.spotLength=Y,he.rectAreaLength=q,he.hemiLength=V,he.numSunShadows=W,he.numDirectionalShadows=ie,he.numPointShadows=ae,he.numSpotShadows=G,he.numSpotMaps=ne,he.numLightProbes=ue,x.version=U_++}function N(F,U){let O=0,B=0,z=0,W=0,X=0,k=0,H=U.matrixWorldInverse;for(let Y=0,q=F.length;Y<q;Y++){let V=F[Y];if(V.isSunLight){let ie=x.sun[O];ie.direction.setFromMatrixPosition(V.matrixWorld),ie.direction.transformDirection(H),O++}else if(V.isDirectionalLight){let ie=x.directional[B];ie.direction.setFromMatrixPosition(V.matrixWorld),v.setFromMatrixPosition(V.target.matrixWorld),ie.direction.sub(v),ie.direction.transformDirection(H),B++}else if(V.isSpotLight){let ie=x.spot[W];ie.position.setFromMatrixPosition(V.matrixWorld),ie.position.applyMatrix4(H),ie.direction.setFromMatrixPosition(V.matrixWorld),v.setFromMatrixPosition(V.target.matrixWorld),ie.direction.sub(v),ie.direction.transformDirection(H),W++}else if(V.isRectAreaLight){let ie=x.rectArea[X];ie.position.setFromMatrixPosition(V.matrixWorld),ie.position.applyMatrix4(H),P.identity(),S.copy(V.matrixWorld),S.premultiply(H),P.extractRotation(S),ie.halfWidth.set(V.width*.5,0,0),ie.halfHeight.set(0,V.height*.5,0),ie.halfWidth.applyMatrix4(P),ie.halfHeight.applyMatrix4(P),X++}else if(V.isPointLight){let ie=x.point[z];ie.position.setFromMatrixPosition(V.matrixWorld),ie.position.applyMatrix4(H),z++}else if(V.isHemisphereLight){let ie=x.hemi[k];ie.direction.setFromMatrixPosition(V.matrixWorld),ie.direction.transformDirection(H),k++}}}return{setup:D,setupView:N,state:x}}function yd(o){let h=new B_(o),d=[],x=[],v=[];function S(O){U.camera=O,d.length=0,x.length=0,v.length=0}function P(O){if(O.isLightProbeGrid)v.push(O);else d.push(O)}function D(O){x.push(O)}function N(){h.setup(d),v.sort((O,B)=>O.priority-B.priority||O.id-B.id)}function F(O){h.setupView(d,O)}let U={lightsArray:d,shadowsArray:x,lightProbeGridArray:v,camera:null,lights:h,transmissionRenderTarget:{},textureUnits:0};return{init:S,state:U,setupLights:N,setupLightsView:F,pushLight:P,pushShadow:D}}function z_(o){let h=new WeakMap;function d(v,S=0){let P=h.get(v),D;if(P===void 0)D=new yd(o),h.set(v,[D]);else if(S>=P.length)D=new yd(o),P.push(D);else D=P[S];return D}function x(){h=new WeakMap}return{get:d,dispose:x}}var k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`,G_=[new ye(1,0,0),new ye(-1,0,0),new ye(0,1,0),new ye(0,-1,0),new ye(0,0,1),new ye(0,0,-1)],W_=[new ye(0,-1,0),new ye(0,-1,0),new ye(0,0,1),new ye(0,0,-1),new ye(0,-1,0),new ye(0,-1,0)],Sd=new _n,sa=new ye,Vc=new ye;function V_(o,h,d){let x=new Ns,v=new st,S=new st,P=new wn,D=new Ac,N=new Rc,F={},U=d.maxTextureSize,O={[Ti]:si,[si]:Ti,[Oi]:Oi},B=new ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:k_,fragmentShader:H_}),z=B.clone();z.defines.HORIZONTAL_PASS=1;let W=new fi;W.setAttribute("position",new Ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let X=new Rn(W,B),k=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let H=this.type;this.render=function(ae,G,ne){if(k.enabled===!1)return;if(k.autoUpdate===!1&&k.needsUpdate===!1)return;if(ae.length===0)return;if(this.type===Xh)Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us;let le=o.getRenderTarget(),ue=o.getActiveCubeFace(),he=o.getActiveMipmapLevel(),xe=o.state;if(xe.setBlending(Os),xe.buffers.depth.getReversed()===!0)xe.buffers.color.setClear(0,0,0,0);else xe.buffers.color.setClear(1,1,1,1);xe.buffers.depth.setTest(!0),xe.setScissorTest(!1);let we=H!==this.type;if(we)G.traverse(function(ce){if(ce.material)if(Array.isArray(ce.material))ce.material.forEach((ve)=>ve.needsUpdate=!0);else ce.material.needsUpdate=!0});for(let ce=0,ve=ae.length;ce<ve;ce++){let Se=ae[ce],_e=Se.shadow;if(_e===void 0){Ft("WebGLShadowMap:",Se,"has no shadow.");continue}if(_e.autoUpdate===!1&&_e.needsUpdate===!1)continue;v.copy(_e.mapSize);let Ge=_e.getFrameExtents();if(v.multiply(Ge),S.copy(_e.mapSize),v.x>U||v.y>U){if(v.x>U)S.x=Math.floor(U/Ge.x),v.x=S.x*Ge.x,_e.mapSize.x=S.x;if(v.y>U)S.y=Math.floor(U/Ge.y),v.y=S.y*Ge.y,_e.mapSize.y=S.y}let de=o.state.buffers.depth.getReversed();if(_e.camera._reversedDepth=de,_e.map===null||we===!0){if(_e.map!==null){if(_e.map.depthTexture!==null)_e.map.depthTexture.dispose(),_e.map.depthTexture=null;_e.map.dispose()}if(this.type===pr){if(Se.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}_e.map=new di(v.x,v.y,{format:zs,type:zi,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),_e.map.texture.name=Se.name+".shadowMap",_e.map.depthTexture=new Es(v.x,v.y,ss),_e.map.depthTexture.name=Se.name+".shadowMapDepth",_e.map.depthTexture.format=_r,_e.map.depthTexture.compareFunction=null,_e.map.depthTexture.minFilter=ys,_e.map.depthTexture.magFilter=ys}else{if(Se.isPointLight)_e.map=new Mo(v.x),_e.map.depthTexture=new no(v.x,Ss);else _e.map=new di(v.x,v.y),_e.map.depthTexture=new Es(v.x,v.y,Ss);if(_e.map.depthTexture.name=Se.name+".shadowMap",_e.map.depthTexture.format=_r,this.type===Us)_e.map.depthTexture.compareFunction=de?oc:ac,_e.map.depthTexture.minFilter=Yn,_e.map.depthTexture.magFilter=Yn;else _e.map.depthTexture.compareFunction=null,_e.map.depthTexture.minFilter=ys,_e.map.depthTexture.magFilter=ys}_e.camera.updateProjectionMatrix()}if(_e.map.isWebGLCubeRenderTarget!==!0&&(_e.map.width!==v.x||_e.map.height!==v.y))_e.map.setSize(v.x,v.y);let Ce=_e.map.isWebGLCubeRenderTarget?6:_e.getViewportCount();if(Se.isPointLight!==!0)_e.updateMatrices(Se,ne);let Be=(_e.camera.layers.mask&4294967294)!==0?_e.camera.layers:ne.layers;for(let lt=0;lt<Ce;lt++){let De=_e.getCamera(lt);if(Se.isPointLight){let{camera:Ve,matrix:ct}=_e,Mt=Se.distance||Ve.far;if(Mt!==Ve.far)Ve.far=Mt,Ve.updateProjectionMatrix();sa.setFromMatrixPosition(Se.matrixWorld),Ve.position.copy(sa),Vc.copy(Ve.position),Vc.add(G_[lt]),Ve.up.copy(W_[lt]),Ve.lookAt(Vc),Ve.updateMatrixWorld(),ct.makeTranslation(-sa.x,-sa.y,-sa.z),Sd.multiplyMatrices(Ve.projectionMatrix,Ve.matrixWorldInverse),_e._frustum.setFromProjectionMatrix(Sd,Ve.coordinateSystem,Ve.reversedDepth)}if(_e.map.isWebGLCubeRenderTarget)o.setRenderTarget(_e.map,lt),o.clear();else{if(lt===0)o.setRenderTarget(_e.map),o.clear();let Ve=_e.getViewport(lt);P.set(S.x*Ve.x,S.y*Ve.y,S.x*Ve.z,S.y*Ve.w),xe.viewport(P)}x=_e.getFrustum(lt),V(G,ne,De,Se,Be,this.type)}if(_e.isPointLightShadow!==!0&&this.type===pr)Y(_e,ne);_e.needsUpdate=!1}H=this.type,k.needsUpdate=!1,o.setRenderTarget(le,ue,he)};function Y(ae,G){let ne=h.update(X);if(B.defines.VSM_SAMPLES!==ae.blurSamples)B.defines.VSM_SAMPLES=ae.blurSamples,z.defines.VSM_SAMPLES=ae.blurSamples,B.needsUpdate=!0,z.needsUpdate=!0;if(ae.mapPass===null)ae.mapPass=new di(v.x,v.y,{format:zs,type:zi});else if(ae.mapPass.width!==ae.map.width||ae.mapPass.height!==ae.map.height)ae.mapPass.setSize(ae.map.width,ae.map.height);B.uniforms.shadow_pass.value=ae.map.depthTexture,B.uniforms.resolution.value.set(ae.map.width,ae.map.height),B.uniforms.radius.value=ae.radius,o.setRenderTarget(ae.mapPass),o.clear(),o.renderBufferDirect(G,null,ne,B,X,null),z.uniforms.shadow_pass.value=ae.mapPass.texture,z.uniforms.resolution.value.set(ae.map.width,ae.map.height),z.uniforms.radius.value=ae.radius,o.setRenderTarget(ae.map),o.clear(),o.renderBufferDirect(G,null,ne,z,X,null)}function q(ae,G,ne,le){let ue=null,he=ne.isPointLight===!0?ae.customDistanceMaterial:ae.customDepthMaterial;if(he!==void 0)ue=he;else if(ue=ne.isPointLight===!0?N:D,o.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0||G.alphaToCoverage===!0){let xe=ue.uuid,we=G.uuid,ce=F[xe];if(ce===void 0)ce={},F[xe]=ce;let ve=ce[we];if(ve===void 0)ve=ue.clone(),ce[we]=ve,G.addEventListener("dispose",ie);ue=ve}if(ue.visible=G.visible,ue.wireframe=G.wireframe,le===pr)ue.side=G.shadowSide!==null?G.shadowSide:G.side;else ue.side=G.shadowSide!==null?G.shadowSide:O[G.side];if(ue.alphaMap=G.alphaMap,ue.alphaTest=G.alphaToCoverage===!0?.5:G.alphaTest,ue.map=G.map,ue.clipShadows=G.clipShadows,ue.clippingPlanes=G.clippingPlanes,ue.clipIntersection=G.clipIntersection,ue.displacementMap=G.displacementMap,ue.displacementScale=G.displacementScale,ue.displacementBias=G.displacementBias,ue.wireframeLinewidth=G.wireframeLinewidth,ue.linewidth=G.linewidth,ne.isPointLight===!0&&ue.isMeshDistanceMaterial===!0){let xe=o.properties.get(ue);xe.light=ne}return ue}function V(ae,G,ne,le,ue,he){if(ae.visible===!1)return;if(ae.layers.test(ue)&&(ae.isMesh||ae.isLine||ae.isPoints)){if((ae.castShadow||ae.receiveShadow&&he===pr)&&(!ae.frustumCulled||ae.intersectsFrustum(x))){ae.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,ae.matrixWorld);let ce=h.update(ae),ve=ae.material;if(Array.isArray(ve)){let Se=ce.groups;for(let _e=0,Ge=Se.length;_e<Ge;_e++){let de=Se[_e],Ce=ve[de.materialIndex];if(Ce&&Ce.visible){let Be=q(ae,Ce,le,he);ae.onBeforeShadow(o,ae,G,ne,ce,Be,de),o.renderBufferDirect(ne,null,ce,Be,ae,de),ae.onAfterShadow(o,ae,G,ne,ce,Be,de)}}}else if(ve.visible){let Se=q(ae,ve,le,he);ae.onBeforeShadow(o,ae,G,ne,ce,Se,null),o.renderBufferDirect(ne,null,ce,Se,ae,null),ae.onAfterShadow(o,ae,G,ne,ce,Se,null)}}}let we=ae.children;for(let ce=0,ve=we.length;ce<ve;ce++)V(we[ce],G,ne,le,ue,he)}function ie(ae){ae.target.removeEventListener("dispose",ie);for(let ne in F){let le=F[ne],ue=ae.target.uuid;if(ue in le)le[ue].dispose(),delete le[ue]}}}function X_(o,h){function d(){let fe=!1,Pe=new wn,Ie=null,qe=new wn(0,0,0,0);return{setMask:function(Ye){if(Ie!==Ye&&!fe)o.colorMask(Ye,Ye,Ye,Ye),Ie=Ye},setLocked:function(Ye){fe=Ye},setClear:function(Ye,nt,Ct,At,pt){if(pt===!0)Ye*=At,nt*=At,Ct*=At;if(Pe.set(Ye,nt,Ct,At),qe.equals(Pe)===!1)o.clearColor(Ye,nt,Ct,At),qe.copy(Pe)},reset:function(){fe=!1,Ie=null,qe.set(-1,0,0,0)}}}function x(){let fe=!1,Pe=!1,Ie=null,qe=null,Ye=null;return{setReversed:function(nt){if(Pe!==nt){let Ct=h.get("EXT_clip_control");if(nt)Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT);else Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT);Pe=nt;let At=Ye;Ye=null,this.setClear(At)}},getReversed:function(){return Pe},setTest:function(nt){if(nt)ht(o.DEPTH_TEST);else Wt(o.DEPTH_TEST)},setMask:function(nt){if(Ie!==nt&&!fe)o.depthMask(nt),Ie=nt},setFunc:function(nt){if(Pe)nt=ku[nt];if(qe!==nt){switch(nt){case du:o.depthFunc(o.NEVER);break;case fu:o.depthFunc(o.ALWAYS);break;case pu:o.depthFunc(o.LESS);break;case pl:o.depthFunc(o.LEQUAL);break;case mu:o.depthFunc(o.EQUAL);break;case gu:o.depthFunc(o.GEQUAL);break;case _u:o.depthFunc(o.GREATER);break;case xu:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}qe=nt}},setLocked:function(nt){fe=nt},setClear:function(nt){if(Ye!==nt){if(Ye=nt,Pe)nt=1-nt;o.clearDepth(nt)}},reset:function(){fe=!1,Ie=null,qe=null,Ye=null,Pe=!1}}}function v(){let fe=!1,Pe=null,Ie=null,qe=null,Ye=null,nt=null,Ct=null,At=null,pt=null;return{setTest:function(It){if(!fe)if(It)ht(o.STENCIL_TEST);else Wt(o.STENCIL_TEST)},setMask:function(It){if(Pe!==It&&!fe)o.stencilMask(It),Pe=It},setFunc:function(It,Pt,mt){if(Ie!==It||qe!==Pt||Ye!==mt)o.stencilFunc(It,Pt,mt),Ie=It,qe=Pt,Ye=mt},setOp:function(It,Pt,mt){if(nt!==It||Ct!==Pt||At!==mt)o.stencilOp(It,Pt,mt),nt=It,Ct=Pt,At=mt},setLocked:function(It){fe=It},setClear:function(It){if(pt!==It)o.clearStencil(It),pt=It},reset:function(){fe=!1,Pe=null,Ie=null,qe=null,Ye=null,nt=null,Ct=null,At=null,pt=null}}}let S=new d,P=new x,D=new v,N={},F=new WeakMap,U={},O={},B={},z=new WeakMap,W=[],X=null,k=!1,H=null,Y=null,q=null,V=null,ie=null,ae=null,G=null,ne=new $t(0,0,0),le=0,ue=!1,he=null,xe=null,we=null,ce=null,ve=null,Se=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_e=!1,Ge=0,de=o.getParameter(o.VERSION);if(de.indexOf("WebGL")!==-1)Ge=parseFloat(/^WebGL (\d)/.exec(de)[1]),_e=Ge>=1;else if(de.indexOf("OpenGL ES")!==-1)Ge=parseFloat(/^OpenGL ES (\d)/.exec(de)[1]),_e=Ge>=2;let Ce=null,Be={},lt=o.getParameter(o.SCISSOR_BOX),De=o.getParameter(o.VIEWPORT),Ve=new wn().fromArray(lt),ct=new wn().fromArray(De);function Mt(fe,Pe,Ie,qe){let Ye=new Uint8Array(4),nt=o.createTexture();o.bindTexture(fe,nt),o.texParameteri(fe,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(fe,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ct=0;Ct<Ie;Ct++)if(fe===o.TEXTURE_3D||fe===o.TEXTURE_2D_ARRAY)o.texImage3D(Pe,0,o.RGBA,1,1,qe,0,o.RGBA,o.UNSIGNED_BYTE,Ye);else o.texImage2D(Pe+Ct,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ye);return nt}let Et={};Et[o.TEXTURE_2D]=Mt(o.TEXTURE_2D,o.TEXTURE_2D,1),Et[o.TEXTURE_CUBE_MAP]=Mt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[o.TEXTURE_2D_ARRAY]=Mt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Et[o.TEXTURE_3D]=Mt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),S.setClear(0,0,0,1),P.setClear(1),D.setClear(0),ht(o.DEPTH_TEST),P.setFunc(pl),tt(!1),_t(hl),ht(o.CULL_FACE),$e(Os);function ht(fe){if(U[fe]!==!0)o.enable(fe),U[fe]=!0}function Wt(fe){if(U[fe]!==!1)o.disable(fe),U[fe]=!1}function Ot(fe,Pe){if(B[fe]!==Pe){if(o.bindFramebuffer(fe,Pe),B[fe]=Pe,fe===o.DRAW_FRAMEBUFFER)B[o.FRAMEBUFFER]=Pe;if(fe===o.FRAMEBUFFER)B[o.DRAW_FRAMEBUFFER]=Pe;return!0}return!1}function wt(fe,Pe){let Ie=W,qe=!1;if(fe){if(Ie=z.get(Pe),Ie===void 0)Ie=[],z.set(Pe,Ie);let Ye=fe.textures;if(Ie.length!==Ye.length||Ie[0]!==o.COLOR_ATTACHMENT0){for(let nt=0,Ct=Ye.length;nt<Ct;nt++)Ie[nt]=o.COLOR_ATTACHMENT0+nt;Ie.length=Ye.length,qe=!0}}else if(Ie[0]!==o.BACK)Ie[0]=o.BACK,qe=!0;if(qe)o.drawBuffers(Ie)}function ze(fe){if(X!==fe)return o.useProgram(fe),X=fe,!0;return!1}let be={[mr]:o.FUNC_ADD,[qh]:o.FUNC_SUBTRACT,[Yh]:o.FUNC_REVERSE_SUBTRACT};be[Zh]=o.MIN,be[Jh]=o.MAX;let ke={[Kh]:o.ZERO,[Qh]:o.ONE,[jh]:o.SRC_COLOR,[tu]:o.SRC_ALPHA,[ou]:o.SRC_ALPHA_SATURATE,[ru]:o.DST_COLOR,[iu]:o.DST_ALPHA,[eu]:o.ONE_MINUS_SRC_COLOR,[nu]:o.ONE_MINUS_SRC_ALPHA,[au]:o.ONE_MINUS_DST_COLOR,[su]:o.ONE_MINUS_DST_ALPHA,[lu]:o.CONSTANT_COLOR,[cu]:o.ONE_MINUS_CONSTANT_COLOR,[hu]:o.CONSTANT_ALPHA,[uu]:o.ONE_MINUS_CONSTANT_ALPHA};function $e(fe,Pe,Ie,qe,Ye,nt,Ct,At,pt,It){if(fe===Os){if(k===!0)Wt(o.BLEND),k=!1;return}if(k===!1)ht(o.BLEND),k=!0;if(fe!==$h){if(fe!==H||It!==ue){if(Y!==mr||ie!==mr)o.blendEquation(o.FUNC_ADD),Y=mr,ie=mr;if(It)switch(fe){case Wr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ul:o.blendFunc(o.ONE,o.ONE);break;case dl:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case fl:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Ut("WebGLState: Invalid blending: ",fe);break}else switch(fe){case Wr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ul:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case dl:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",fe);break}q=null,V=null,ae=null,G=null,ne.set(0,0,0),le=0,H=fe,ue=It}return}if(Ye=Ye||Pe,nt=nt||Ie,Ct=Ct||qe,Pe!==Y||Ye!==ie)o.blendEquationSeparate(be[Pe],be[Ye]),Y=Pe,ie=Ye;if(Ie!==q||qe!==V||nt!==ae||Ct!==G)o.blendFuncSeparate(ke[Ie],ke[qe],ke[nt],ke[Ct]),q=Ie,V=qe,ae=nt,G=Ct;if(At.equals(ne)===!1||pt!==le)o.blendColor(At.r,At.g,At.b,pt),ne.copy(At),le=pt;H=fe,ue=!1}function ft(fe,Pe){fe.side===Oi?Wt(o.CULL_FACE):ht(o.CULL_FACE);let Ie=fe.side===si;if(Pe)Ie=!Ie;tt(Ie),fe.blending===Wr&&fe.transparent===!1?$e(Os):$e(fe.blending,fe.blendEquation,fe.blendSrc,fe.blendDst,fe.blendEquationAlpha,fe.blendSrcAlpha,fe.blendDstAlpha,fe.blendColor,fe.blendAlpha,fe.premultipliedAlpha),P.setFunc(fe.depthFunc),P.setTest(fe.depthTest),P.setMask(fe.depthWrite),S.setMask(fe.colorWrite);let qe=fe.stencilWrite;if(D.setTest(qe),qe)D.setMask(fe.stencilWriteMask),D.setFunc(fe.stencilFunc,fe.stencilRef,fe.stencilFuncMask),D.setOp(fe.stencilFail,fe.stencilZFail,fe.stencilZPass);zt(fe.polygonOffset,fe.polygonOffsetFactor,fe.polygonOffsetUnits),fe.alphaToCoverage===!0?ht(o.SAMPLE_ALPHA_TO_COVERAGE):Wt(o.SAMPLE_ALPHA_TO_COVERAGE)}function tt(fe){if(he!==fe){if(fe)o.frontFace(o.CW);else o.frontFace(o.CCW);he=fe}}function _t(fe){if(fe!==Wh){if(ht(o.CULL_FACE),fe!==xe)if(fe===hl)o.cullFace(o.BACK);else if(fe===Vh)o.cullFace(o.FRONT);else o.cullFace(o.FRONT_AND_BACK)}else Wt(o.CULL_FACE);xe=fe}function St(fe){if(fe!==we){if(_e)o.lineWidth(fe);we=fe}}function zt(fe,Pe,Ie){if(fe){if(ht(o.POLYGON_OFFSET_FILL),ce!==Pe||ve!==Ie){if(ce=Pe,ve=Ie,P.getReversed())Pe=-Pe,Ie=-Ie;o.polygonOffset(Pe,Ie)}}else Wt(o.POLYGON_OFFSET_FILL)}function Nt(fe){if(fe)ht(o.SCISSOR_TEST);else Wt(o.SCISSOR_TEST)}function Jt(fe){if(fe===void 0)fe=o.TEXTURE0+Se-1;if(Ce!==fe)o.activeTexture(fe),Ce=fe}function me(fe,Pe,Ie){if(Ie===void 0)if(Ce===null)Ie=o.TEXTURE0+Se-1;else Ie=Ce;let qe=Be[Ie];if(qe===void 0)qe={type:void 0,texture:void 0},Be[Ie]=qe;if(qe.type!==fe||qe.texture!==Pe){if(Ce!==Ie)o.activeTexture(Ie),Ce=Ie;o.bindTexture(fe,Pe||Et[fe]),qe.type=fe,qe.texture=Pe}}function vn(){let fe=Be[Ce];if(fe!==void 0&&fe.type!==void 0)o.bindTexture(fe.type,null),fe.type=void 0,fe.texture=void 0}function kt(){try{o.compressedTexImage2D(...arguments)}catch(fe){Ut("WebGLState:",fe)}}function rn(){try{o.compressedTexImage3D(...arguments)}catch(fe){Ut("WebGLState:",fe)}}function at(){try{o.texSubImage2D(...arguments)}catch(fe){Ut("WebGLState:",fe)}}function an(){try{o.texSubImage3D(...arguments)}catch(fe){Ut("WebGLState:",fe)}}function Rt(){try{o.compressedTexSubImage2D(...arguments)}catch(fe){Ut("WebGLState:",fe)}}function Lt(){try{o.compressedTexSubImage3D(...arguments)}catch(fe){Ut("WebGLState:",fe)}}function ln(){try{o.texStorage2D(...arguments)}catch(fe){Ut("WebGLState:",fe)}}function oe(){try{o.texStorage3D(...arguments)}catch(fe){Ut("WebGLState:",fe)}}function se(){try{o.texImage2D(...arguments)}catch(fe){Ut("WebGLState:",fe)}}function Me(){try{o.texImage3D(...arguments)}catch(fe){Ut("WebGLState:",fe)}}function Xe(fe){if(O[fe]!==void 0)return O[fe];else return o.getParameter(fe)}function Ue(fe,Pe){if(O[fe]!==Pe)o.pixelStorei(fe,Pe),O[fe]=Pe}function Ke(fe){if(Ve.equals(fe)===!1)o.scissor(fe.x,fe.y,fe.z,fe.w),Ve.copy(fe)}function rt(fe){if(ct.equals(fe)===!1)o.viewport(fe.x,fe.y,fe.z,fe.w),ct.copy(fe)}function Re(fe,Pe){let Ie=F.get(Pe);if(Ie===void 0)Ie=new WeakMap,F.set(Pe,Ie);let qe=Ie.get(fe);if(qe===void 0)qe=o.getUniformBlockIndex(Pe,fe.name),o.uniformBlockBinding(Pe,qe,qe),Ie.set(fe,qe)}function Ne(fe,Pe,Ie){let Ye=F.get(Pe).get(fe);if(N[Ye]!==Ie)o.bindBufferBase(o.UNIFORM_BUFFER,Ye,Ie),N[Ye]=Ie}function Qe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),P.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),U={},O={},Ce=null,Be={},B={},N={},z=new WeakMap,W=[],X=null,k=!1,H=null,Y=null,q=null,V=null,ie=null,ae=null,G=null,ne=new $t(0,0,0),le=0,ue=!1,he=null,xe=null,we=null,ce=null,ve=null,Ve.set(0,0,o.canvas.width,o.canvas.height),ct.set(0,0,o.canvas.width,o.canvas.height),S.reset(),P.reset(),D.reset()}return{buffers:{color:S,depth:P,stencil:D},enable:ht,disable:Wt,bindFramebuffer:Ot,drawBuffers:wt,useProgram:ze,setBlending:$e,setMaterial:ft,setFlipSided:tt,setCullFace:_t,setLineWidth:St,setPolygonOffset:zt,setScissorTest:Nt,activeTexture:Jt,bindTexture:me,unbindTexture:vn,compressedTexImage2D:kt,compressedTexImage3D:rn,texImage2D:se,texImage3D:Me,pixelStorei:Ue,getParameter:Xe,updateUBOMapping:Re,uniformBlockBinding:Ne,texStorage2D:ln,texStorage3D:oe,texSubImage2D:at,texSubImage3D:an,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Lt,scissor:Ke,viewport:rt,reset:Qe}}function $_(o,h,d,x,v,S,P){let D=h.has("WEBGL_multisampled_render_to_texture")?h.get("WEBGL_multisampled_render_to_texture"):null,N=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),F=new st,U=new WeakMap,O=new Set,B,z=new WeakMap,W=new Set,X=new FinalizationRegistry((oe)=>W.delete(oe)),k=!1;try{k=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(oe){}function H(oe,se){return k?new OffscreenCanvas(oe,se):zr("canvas")}function Y(oe,se,Me){let Xe=1,Ue=ln(oe);if(Ue.width>Me||Ue.height>Me)Xe=Me/Math.max(Ue.width,Ue.height);if(Xe<1)if(typeof HTMLImageElement<"u"&&oe instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&oe instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&oe instanceof ImageBitmap||typeof VideoFrame<"u"&&oe instanceof VideoFrame){let Ke=Math.floor(Xe*Ue.width),rt=Math.floor(Xe*Ue.height);if(B===void 0)B=H(Ke,rt);let Re=se?H(Ke,rt):B;return Re.width=Ke,Re.height=rt,Re.getContext("2d").drawImage(oe,0,0,Ke,rt),Ft("WebGLRenderer: Texture has been resized from ("+Ue.width+"x"+Ue.height+") to ("+Ke+"x"+rt+")."),Re}else{if("data"in oe)Ft("WebGLRenderer: Image in DataTexture is too big ("+Ue.width+"x"+Ue.height+").");return oe}return oe}function q(oe){return oe.generateMipmaps}function V(oe){o.generateMipmap(oe)}function ie(oe){if(oe.isWebGLCubeRenderTarget)return o.TEXTURE_CUBE_MAP;if(oe.isWebGL3DRenderTarget)return o.TEXTURE_3D;if(oe.isWebGLArrayRenderTarget||oe.isCompressedArrayTexture)return o.TEXTURE_2D_ARRAY;return o.TEXTURE_2D}function ae(oe,se,Me,Xe,Ue,Ke=!1){if(oe!==null){if(o[oe]!==void 0)return o[oe];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+oe+"'")}let rt;if(Xe){if(rt=h.get("EXT_texture_norm16"),!rt)Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Re=se;if(se===o.RED){if(Me===o.FLOAT)Re=o.R32F;if(Me===o.HALF_FLOAT)Re=o.R16F;if(Me===o.UNSIGNED_BYTE)Re=o.R8;if(Me===o.UNSIGNED_SHORT&&rt)Re=rt.R16_EXT;if(Me===o.SHORT&&rt)Re=rt.R16_SNORM_EXT}if(se===o.RED_INTEGER){if(Me===o.UNSIGNED_BYTE)Re=o.R8UI;if(Me===o.UNSIGNED_SHORT)Re=o.R16UI;if(Me===o.UNSIGNED_INT)Re=o.R32UI;if(Me===o.BYTE)Re=o.R8I;if(Me===o.SHORT)Re=o.R16I;if(Me===o.INT)Re=o.R32I}if(se===o.RG){if(Me===o.FLOAT)Re=o.RG32F;if(Me===o.HALF_FLOAT)Re=o.RG16F;if(Me===o.UNSIGNED_BYTE)Re=o.RG8;if(Me===o.UNSIGNED_SHORT&&rt)Re=rt.RG16_EXT;if(Me===o.SHORT&&rt)Re=rt.RG16_SNORM_EXT}if(se===o.RG_INTEGER){if(Me===o.UNSIGNED_BYTE)Re=o.RG8UI;if(Me===o.UNSIGNED_SHORT)Re=o.RG16UI;if(Me===o.UNSIGNED_INT)Re=o.RG32UI;if(Me===o.BYTE)Re=o.RG8I;if(Me===o.SHORT)Re=o.RG16I;if(Me===o.INT)Re=o.RG32I}if(se===o.RGB_INTEGER){if(Me===o.UNSIGNED_BYTE)Re=o.RGB8UI;if(Me===o.UNSIGNED_SHORT)Re=o.RGB16UI;if(Me===o.UNSIGNED_INT)Re=o.RGB32UI;if(Me===o.BYTE)Re=o.RGB8I;if(Me===o.SHORT)Re=o.RGB16I;if(Me===o.INT)Re=o.RGB32I}if(se===o.RGBA_INTEGER){if(Me===o.UNSIGNED_BYTE)Re=o.RGBA8UI;if(Me===o.UNSIGNED_SHORT)Re=o.RGBA16UI;if(Me===o.UNSIGNED_INT)Re=o.RGBA32UI;if(Me===o.BYTE)Re=o.RGBA8I;if(Me===o.SHORT)Re=o.RGBA16I;if(Me===o.INT)Re=o.RGBA32I}if(se===o.RGB){if(Me===o.UNSIGNED_SHORT&&rt)Re=rt.RGB16_EXT;if(Me===o.SHORT&&rt)Re=rt.RGB16_SNORM_EXT;if(Me===o.UNSIGNED_INT_5_9_9_9_REV)Re=o.RGB9_E5;if(Me===o.UNSIGNED_INT_10F_11F_11F_REV)Re=o.R11F_G11F_B10F}if(se===o.RGBA){let Ne=Ke?rc:tn.getTransfer(Ue);if(Me===o.FLOAT)Re=o.RGBA32F;if(Me===o.HALF_FLOAT)Re=o.RGBA16F;if(Me===o.UNSIGNED_BYTE)Re=Ne===pn?o.SRGB8_ALPHA8:o.RGBA8;if(Me===o.UNSIGNED_SHORT&&rt)Re=rt.RGBA16_EXT;if(Me===o.SHORT&&rt)Re=rt.RGBA16_SNORM_EXT;if(Me===o.UNSIGNED_SHORT_4_4_4_4)Re=o.RGBA4;if(Me===o.UNSIGNED_SHORT_5_5_5_1)Re=o.RGB5_A1}if(Re===o.R16F||Re===o.R32F||Re===o.RG16F||Re===o.RG32F||Re===o.RGBA16F||Re===o.RGBA32F)h.get("EXT_color_buffer_float");return Re}function G(oe,se){let Me;if(oe){if(se===null||se===Ss||se===Bs)Me=o.DEPTH24_STENCIL8;else if(se===ss)Me=o.DEPTH32F_STENCIL8;else if(se===qr)Me=o.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(se===null||se===Ss||se===Bs)Me=o.DEPTH_COMPONENT24;else if(se===ss)Me=o.DEPTH_COMPONENT32F;else if(se===qr)Me=o.DEPTH_COMPONENT16;return Me}function ne(oe,se){if(q(oe)===!0||oe.isFramebufferTexture&&oe.minFilter!==ys&&oe.minFilter!==Yn)return Math.log2(Math.max(se.width,se.height))+1;else if(oe.mipmaps.length>0)return oe.mipmaps.length;else if(oe.isCompressedTexture&&Array.isArray(oe.image))return se.mipmaps.length;else return 1}function le(oe){let se=new WeakRef(oe);x.get(oe).__ref=se,W.add(se),X.register(oe,se,se)}function ue(oe){let se=x.get(oe).__ref;if(se===void 0)return;W.delete(se),X.unregister(se)}function he(oe){we(oe.target)}function xe(oe){ce(oe.target)}function we(oe){if(oe.removeEventListener("dispose",he),ue(oe),Se(oe),oe.isVideoTexture)U.delete(oe);if(oe.isHTMLTexture)O.delete(oe)}function ce(oe){oe.removeEventListener("dispose",xe),ue(oe),Ge(oe)}function ve(){for(let oe of W){let se=oe.deref();if(se===void 0)continue;if(se.isRenderTarget===!0)ce(se);else we(se)}W.clear(),O.clear()}function Se(oe){let se=x.get(oe);if(se.__webglInit===void 0)return;let Me=oe.source,Xe=z.get(Me);if(Xe){let Ue=Xe[se.__cacheKey];if(Ue.usedTimes--,Ue.usedTimes===0)_e(oe);if(Object.keys(Xe).length===0)z.delete(Me)}x.remove(oe)}function _e(oe){let se=x.get(oe);o.deleteTexture(se.__webglTexture);let Me=oe.source,Xe=z.get(Me);delete Xe[se.__cacheKey],P.memory.textures--}function Ge(oe){let se=x.get(oe);if(se.__depthDisposeCallback)se.__depthDisposeCallback();let Me=oe.depthTexture;if(Me&&Me.renderTarget===oe)we(Me);if(oe.isWebGLCubeRenderTarget)for(let Ue=0;Ue<6;Ue++){if(Array.isArray(se.__webglFramebuffer[Ue]))for(let Ke=0;Ke<se.__webglFramebuffer[Ue].length;Ke++)o.deleteFramebuffer(se.__webglFramebuffer[Ue][Ke]);else o.deleteFramebuffer(se.__webglFramebuffer[Ue]);if(se.__webglDepthbuffer)o.deleteRenderbuffer(se.__webglDepthbuffer[Ue])}else{if(Array.isArray(se.__webglFramebuffer))for(let Ue=0;Ue<se.__webglFramebuffer.length;Ue++)o.deleteFramebuffer(se.__webglFramebuffer[Ue]);else o.deleteFramebuffer(se.__webglFramebuffer);if(se.__webglDepthbuffer)o.deleteRenderbuffer(se.__webglDepthbuffer);if(se.__webglMultisampledFramebuffer)o.deleteFramebuffer(se.__webglMultisampledFramebuffer);if(se.__webglColorRenderbuffer){for(let Ue=0;Ue<se.__webglColorRenderbuffer.length;Ue++)if(se.__webglColorRenderbuffer[Ue])o.deleteRenderbuffer(se.__webglColorRenderbuffer[Ue])}if(se.__webglDepthRenderbuffer)o.deleteRenderbuffer(se.__webglDepthRenderbuffer)}let Xe=oe.textures;for(let Ue=0,Ke=Xe.length;Ue<Ke;Ue++){let rt=x.get(Xe[Ue]);if(rt.__webglTexture)o.deleteTexture(rt.__webglTexture),P.memory.textures--;x.remove(Xe[Ue])}x.remove(oe)}let de=0;function Ce(){de=0}function Be(){return de}function lt(oe){de=oe}function De(){let oe=de;if(oe>=v.maxTextures)Ft("WebGLTextures: Trying to use "+(oe+1)+" texture units while this GPU supports only "+v.maxTextures);return de+=1,oe}function Ve(oe){let se=[];return se.push(oe.wrapS),se.push(oe.wrapT),se.push(oe.wrapR||0),se.push(oe.magFilter),se.push(oe.minFilter),se.push(oe.anisotropy),se.push(oe.internalFormat),se.push(oe.format),se.push(oe.type),se.push(oe.generateMipmaps),se.push(oe.mipmapsAutoUpdate),se.push(oe.premultiplyAlpha),se.push(oe.flipY),se.push(oe.unpackAlignment),se.push(oe.colorSpace),se.join()}function ct(oe,se){let Me=x.get(oe);if(oe.isVideoTexture)Rt(oe);if(oe.isRenderTargetTexture===!1&&oe.isExternalTexture!==!0&&oe.version>0&&Me.__version!==oe.version){let Xe=oe.image;if(Xe===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(Xe.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(Me,oe,se);return}}else if(oe.isExternalTexture)Me.__webglTexture=oe.sourceTexture?oe.sourceTexture:null;d.bindTexture(o.TEXTURE_2D,Me.__webglTexture,o.TEXTURE0+se)}function Mt(oe,se){let Me=x.get(oe);if(oe.isRenderTargetTexture===!1&&oe.version>0&&Me.__version!==oe.version){ft(Me,oe,se);return}else if(oe.isExternalTexture)Me.__webglTexture=oe.sourceTexture?oe.sourceTexture:null;d.bindTexture(o.TEXTURE_2D_ARRAY,Me.__webglTexture,o.TEXTURE0+se)}function Et(oe,se){let Me=x.get(oe);if(oe.isRenderTargetTexture===!1&&oe.version>0&&Me.__version!==oe.version){ft(Me,oe,se);return}d.bindTexture(o.TEXTURE_3D,Me.__webglTexture,o.TEXTURE0+se)}function ht(oe,se){let Me=x.get(oe);if(oe.version>0&&Me.__version!==oe.version){tt(Me,oe,se);return}d.bindTexture(o.TEXTURE_CUBE_MAP,Me.__webglTexture,o.TEXTURE0+se)}let Wt={[Ha]:o.REPEAT,[vs]:o.CLAMP_TO_EDGE,[Mu]:o.MIRRORED_REPEAT},Ot={[ys]:o.NEAREST,[bu]:o.NEAREST_MIPMAP_NEAREST,[$r]:o.NEAREST_MIPMAP_LINEAR,[Yn]:o.LINEAR,[Ga]:o.LINEAR_MIPMAP_NEAREST,[ui]:o.LINEAR_MIPMAP_LINEAR},wt={[Lu]:o.NEVER,[lc]:o.ALWAYS,[Du]:o.LESS,[ac]:o.LEQUAL,[Nu]:o.EQUAL,[oc]:o.GEQUAL,[Fu]:o.GREATER,[Uu]:o.NOTEQUAL};function ze(oe,se){if(se.type===ss&&h.has("OES_texture_float_linear")===!1&&(se.magFilter===Yn||se.magFilter===Ga||se.magFilter===$r||se.magFilter===ui||se.minFilter===Yn||se.minFilter===Ga||se.minFilter===$r||se.minFilter===ui))Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(o.texParameteri(oe,o.TEXTURE_WRAP_S,Wt[se.wrapS]),o.texParameteri(oe,o.TEXTURE_WRAP_T,Wt[se.wrapT]),oe===o.TEXTURE_3D||oe===o.TEXTURE_2D_ARRAY)o.texParameteri(oe,o.TEXTURE_WRAP_R,Wt[se.wrapR]);if(o.texParameteri(oe,o.TEXTURE_MAG_FILTER,Ot[se.magFilter]),o.texParameteri(oe,o.TEXTURE_MIN_FILTER,Ot[se.minFilter]),se.compareFunction)o.texParameteri(oe,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(oe,o.TEXTURE_COMPARE_FUNC,wt[se.compareFunction]);if(h.has("EXT_texture_filter_anisotropic")===!0){if(se.magFilter===ys)return;if(se.minFilter!==$r&&se.minFilter!==ui)return;if(se.type===ss&&h.has("OES_texture_float_linear")===!1)return;if(se.anisotropy>1||x.get(se).__currentAnisotropy){let Me=h.get("EXT_texture_filter_anisotropic");o.texParameterf(oe,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(se.anisotropy,v.getMaxAnisotropy())),x.get(se).__currentAnisotropy=se.anisotropy}}}function be(oe,se){let Me=!1;if(oe.__webglInit===void 0)oe.__webglInit=!0,se.addEventListener("dispose",he),le(se);let Xe=se.source,Ue=z.get(Xe);if(Ue===void 0)Ue={},z.set(Xe,Ue);let Ke=Ve(se);if(Ke!==oe.__cacheKey){if(Ue[Ke]===void 0)Ue[Ke]={texture:o.createTexture(),usedTimes:0},P.memory.textures++,Me=!0;Ue[Ke].usedTimes++;let rt=Ue[oe.__cacheKey];if(rt!==void 0){if(Ue[oe.__cacheKey].usedTimes--,rt.usedTimes===0)_e(se)}oe.__cacheKey=Ke,oe.__webglTexture=Ue[Ke].texture}return Me}function ke(oe,se,Me){return Math.floor(Math.floor(oe/Me)/se)}function $e(oe,se,Me,Xe){let Ke=oe.updateRanges;if(Ke.length===0)d.texSubImage2D(o.TEXTURE_2D,0,0,0,se.width,se.height,Me,Xe,se.data);else{Ke.sort((fe,Pe)=>fe.start-Pe.start);let rt=0;for(let fe=1;fe<Ke.length;fe++){let Pe=Ke[rt],Ie=Ke[fe],qe=Pe.start+Pe.count,Ye=ke(Ie.start,se.width,4),nt=ke(Pe.start,se.width,4);if(Ie.start<=qe+1&&Ye===nt&&ke(Ie.start+Ie.count-1,se.width,4)===Ye)Pe.count=Math.max(Pe.count,Ie.start+Ie.count-Pe.start);else++rt,Ke[rt]=Ie}Ke.length=rt+1;let Re=d.getParameter(o.UNPACK_ROW_LENGTH),Ne=d.getParameter(o.UNPACK_SKIP_PIXELS),Qe=d.getParameter(o.UNPACK_SKIP_ROWS);d.pixelStorei(o.UNPACK_ROW_LENGTH,se.width);for(let fe=0,Pe=Ke.length;fe<Pe;fe++){let Ie=Ke[fe],qe=Math.floor(Ie.start/4),Ye=Math.ceil(Ie.count/4),nt=qe%se.width,Ct=Math.floor(qe/se.width),At=Ye,pt=1;d.pixelStorei(o.UNPACK_SKIP_PIXELS,nt),d.pixelStorei(o.UNPACK_SKIP_ROWS,Ct),d.texSubImage2D(o.TEXTURE_2D,0,nt,Ct,At,1,Me,Xe,se.data)}oe.clearUpdateRanges(),d.pixelStorei(o.UNPACK_ROW_LENGTH,Re),d.pixelStorei(o.UNPACK_SKIP_PIXELS,Ne),d.pixelStorei(o.UNPACK_SKIP_ROWS,Qe)}}function ft(oe,se,Me){let Xe=o.TEXTURE_2D;if(se.isDataArrayTexture||se.isCompressedArrayTexture)Xe=o.TEXTURE_2D_ARRAY;if(se.isData3DTexture)Xe=o.TEXTURE_3D;let Ue=be(oe,se),Ke=se.source;d.bindTexture(Xe,oe.__webglTexture,o.TEXTURE0+Me);let rt=x.get(Ke);if(Ke.version!==rt.__version||Ue===!0){if(d.activeTexture(o.TEXTURE0+Me),(typeof ImageBitmap<"u"&&se.image instanceof ImageBitmap)===!1){let pt=tn.getPrimaries(tn.workingColorSpace),It=se.colorSpace===ei?null:tn.getPrimaries(se.colorSpace),Pt=se.colorSpace===ei||pt===It?o.NONE:o.BROWSER_DEFAULT_WEBGL;d.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,se.flipY),d.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),d.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}d.pixelStorei(o.UNPACK_ALIGNMENT,se.unpackAlignment);let Ne=Y(se.image,!1,v.maxTextureSize);Ne=Lt(se,Ne);let Qe=S.convert(se.format,se.colorSpace),fe=S.convert(se.type),Pe=ae(se.internalFormat,Qe,fe,se.normalized,se.colorSpace,se.isVideoTexture);ze(Xe,se);let Ie,qe=se.mipmaps,Ye=se.isVideoTexture!==!0,nt=rt.__version===void 0||Ue===!0,Ct=Ke.dataReady,At=ne(se,Ne);if(se.isDepthTexture){if(Pe=G(se.format===Ms,se.type),nt)if(Ye)d.texStorage2D(o.TEXTURE_2D,1,Pe,Ne.width,Ne.height);else d.texImage2D(o.TEXTURE_2D,0,Pe,Ne.width,Ne.height,0,Qe,fe,null)}else if(se.isDataTexture)if(qe.length>0){if(Ye&&nt)d.texStorage2D(o.TEXTURE_2D,At,Pe,qe[0].width,qe[0].height);for(let pt=0,It=qe.length;pt<It;pt++)if(Ie=qe[pt],Ye){if(Ct)d.texSubImage2D(o.TEXTURE_2D,pt,0,0,Ie.width,Ie.height,Qe,fe,Ie.data)}else d.texImage2D(o.TEXTURE_2D,pt,Pe,Ie.width,Ie.height,0,Qe,fe,Ie.data);se.generateMipmaps=!1}else if(Ye){if(nt)d.texStorage2D(o.TEXTURE_2D,At,Pe,Ne.width,Ne.height);if(Ct)$e(se,Ne,Qe,fe)}else d.texImage2D(o.TEXTURE_2D,0,Pe,Ne.width,Ne.height,0,Qe,fe,Ne.data);else if(se.isCompressedTexture)if(se.isCompressedArrayTexture){if(Ye&&nt)d.texStorage3D(o.TEXTURE_2D_ARRAY,At,Pe,qe[0].width,qe[0].height,Ne.depth);for(let pt=0,It=qe.length;pt<It;pt++)if(Ie=qe[pt],se.format!==rs)if(Qe!==null)if(Ye){if(Ct)if(se.layerUpdates.size>0){let Pt=Gc(Ie.width,Ie.height,se.format,se.type);for(let mt of se.layerUpdates){let Vt=Ie.data.subarray(mt*Pt/Ie.data.BYTES_PER_ELEMENT,(mt+1)*Pt/Ie.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,pt,0,0,mt,Ie.width,Ie.height,1,Qe,Vt)}}else d.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,pt,0,0,0,Ie.width,Ie.height,Ne.depth,Qe,Ie.data)}else d.compressedTexImage3D(o.TEXTURE_2D_ARRAY,pt,Pe,Ie.width,Ie.height,Ne.depth,0,Ie.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ye){if(Ct)d.texSubImage3D(o.TEXTURE_2D_ARRAY,pt,0,0,0,Ie.width,Ie.height,Ne.depth,Qe,fe,Ie.data)}else d.texImage3D(o.TEXTURE_2D_ARRAY,pt,Pe,Ie.width,Ie.height,Ne.depth,0,Qe,fe,Ie.data);if(se.layerUpdates.size>0)se.clearLayerUpdates()}else{if(Ye&&nt)d.texStorage2D(o.TEXTURE_2D,At,Pe,qe[0].width,qe[0].height);for(let pt=0,It=qe.length;pt<It;pt++)if(Ie=qe[pt],se.format!==rs)if(Qe!==null)if(Ye){if(Ct)d.compressedTexSubImage2D(o.TEXTURE_2D,pt,0,0,Ie.width,Ie.height,Qe,Ie.data)}else d.compressedTexImage2D(o.TEXTURE_2D,pt,Pe,Ie.width,Ie.height,0,Ie.data);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ye){if(Ct)d.texSubImage2D(o.TEXTURE_2D,pt,0,0,Ie.width,Ie.height,Qe,fe,Ie.data)}else d.texImage2D(o.TEXTURE_2D,pt,Pe,Ie.width,Ie.height,0,Qe,fe,Ie.data)}else if(se.isDataArrayTexture)if(Ye){if(nt)d.texStorage3D(o.TEXTURE_2D_ARRAY,At,Pe,Ne.width,Ne.height,Ne.depth);if(Ct)if(se.layerUpdates.size>0){let pt=Gc(Ne.width,Ne.height,se.format,se.type);for(let It of se.layerUpdates){let Pt=Ne.data.subarray(It*pt/Ne.data.BYTES_PER_ELEMENT,(It+1)*pt/Ne.data.BYTES_PER_ELEMENT);d.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,It,Ne.width,Ne.height,1,Qe,fe,Pt)}se.clearLayerUpdates()}else d.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Ne.width,Ne.height,Ne.depth,Qe,fe,Ne.data)}else d.texImage3D(o.TEXTURE_2D_ARRAY,0,Pe,Ne.width,Ne.height,Ne.depth,0,Qe,fe,Ne.data);else if(se.isData3DTexture)if(Ye){if(nt)d.texStorage3D(o.TEXTURE_3D,At,Pe,Ne.width,Ne.height,Ne.depth);if(Ct)d.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Ne.width,Ne.height,Ne.depth,Qe,fe,Ne.data)}else d.texImage3D(o.TEXTURE_3D,0,Pe,Ne.width,Ne.height,Ne.depth,0,Qe,fe,Ne.data);else if(se.isFramebufferTexture){if(nt)if(Ye)d.texStorage2D(o.TEXTURE_2D,At,Pe,Ne.width,Ne.height);else{let pt=Ne.width,It=Ne.height;for(let Pt=0;Pt<At;Pt++)d.texImage2D(o.TEXTURE_2D,Pt,Pe,pt,It,0,Qe,fe,null),pt>>=1,It>>=1}}else if(se.isHTMLTexture){if("texElementImage2D"in o){let pt=o.canvas;if(!pt.hasAttribute("layoutsubtree"))pt.setAttribute("layoutsubtree","true");if(Ne.parentNode!==pt){pt.appendChild(Ne),O.add(se),pt.onpaint=(It)=>{let Pt=It.changedElements;for(let mt of O)if(Pt.includes(mt.image))mt.needsUpdate=!0},pt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,Ne);else{let{RGBA:Pt,RGBA:mt,UNSIGNED_BYTE:Vt}=o;o.texElementImage2D(o.TEXTURE_2D,0,Pt,mt,Vt,Ne)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(qe.length>0){if(Ye&&nt){let pt=ln(qe[0]);d.texStorage2D(o.TEXTURE_2D,At,Pe,pt.width,pt.height)}for(let pt=0,It=qe.length;pt<It;pt++)if(Ie=qe[pt],Ye){if(Ct)d.texSubImage2D(o.TEXTURE_2D,pt,0,0,Qe,fe,Ie)}else d.texImage2D(o.TEXTURE_2D,pt,Pe,Qe,fe,Ie);se.generateMipmaps=!1}else if(Ye){if(nt){let pt=ln(Ne);d.texStorage2D(o.TEXTURE_2D,At,Pe,pt.width,pt.height)}if(Ct)d.texSubImage2D(o.TEXTURE_2D,0,0,0,Qe,fe,Ne)}else d.texImage2D(o.TEXTURE_2D,0,Pe,Qe,fe,Ne);if(q(se)&&se.mipmapsAutoUpdate===!0)V(Xe);if(rt.__version=Ke.version,se.onUpdate)se.onUpdate(se)}oe.__version=se.version}function tt(oe,se,Me){if(se.image.length!==6)return;let Xe=be(oe,se),Ue=se.source;d.bindTexture(o.TEXTURE_CUBE_MAP,oe.__webglTexture,o.TEXTURE0+Me);let Ke=x.get(Ue);if(Ue.version!==Ke.__version||Xe===!0){d.activeTexture(o.TEXTURE0+Me);let rt=tn.getPrimaries(tn.workingColorSpace),Re=se.colorSpace===ei?null:tn.getPrimaries(se.colorSpace),Ne=se.colorSpace===ei||rt===Re?o.NONE:o.BROWSER_DEFAULT_WEBGL;d.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,se.flipY),d.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),d.pixelStorei(o.UNPACK_ALIGNMENT,se.unpackAlignment),d.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Qe=se.isCompressedTexture||se.image[0].isCompressedTexture,fe=se.image[0]&&se.image[0].isDataTexture,Pe=[];for(let mt=0;mt<6;mt++){if(!Qe&&!fe)Pe[mt]=Y(se.image[mt],!0,v.maxCubemapSize);else Pe[mt]=fe?se.image[mt].image:se.image[mt];Pe[mt]=Lt(se,Pe[mt])}let Ie=Pe[0],qe=S.convert(se.format,se.colorSpace),Ye=S.convert(se.type),nt=ae(se.internalFormat,qe,Ye,se.normalized,se.colorSpace),Ct=se.isVideoTexture!==!0,At=Ke.__version===void 0||Xe===!0,pt=Ue.dataReady,It=ne(se,Ie);ze(o.TEXTURE_CUBE_MAP,se);let Pt;if(se.isDepthTexture){if(nt=G(se.format===Ms,se.type),At)if(Ct)d.texStorage2D(o.TEXTURE_CUBE_MAP,1,nt,Ie.width,Ie.height);else for(let mt=0;mt<6;mt++)d.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,nt,Ie.width,Ie.height,0,qe,Ye,null)}else if(Qe){if(Ct&&At)d.texStorage2D(o.TEXTURE_CUBE_MAP,It,nt,Ie.width,Ie.height);for(let mt=0;mt<6;mt++){Pt=Pe[mt].mipmaps;for(let Vt=0;Vt<Pt.length;Vt++){let Cn=Pt[Vt];if(se.format!==rs)if(qe!==null)if(Ct){if(pt)d.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt,0,0,Cn.width,Cn.height,qe,Cn.data)}else d.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt,nt,Cn.width,Cn.height,0,Cn.data);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ct){if(pt)d.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt,0,0,Cn.width,Cn.height,qe,Ye,Cn.data)}else d.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt,nt,Cn.width,Cn.height,0,qe,Ye,Cn.data)}}}else{if(Pt=se.mipmaps,Ct&&At){if(Pt.length>0)It++;let mt=ln(Pe[0]);d.texStorage2D(o.TEXTURE_CUBE_MAP,It,nt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(fe){if(Ct){if(pt)d.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Pe[mt].width,Pe[mt].height,qe,Ye,Pe[mt].data)}else d.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,nt,Pe[mt].width,Pe[mt].height,0,qe,Ye,Pe[mt].data);for(let Vt=0;Vt<Pt.length;Vt++){let li=Pt[Vt].image[mt].image;if(Ct){if(pt)d.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt+1,0,0,li.width,li.height,qe,Ye,li.data)}else d.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt+1,nt,li.width,li.height,0,qe,Ye,li.data)}}else{if(Ct){if(pt)d.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,qe,Ye,Pe[mt])}else d.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,nt,qe,Ye,Pe[mt]);for(let Vt=0;Vt<Pt.length;Vt++){let Cn=Pt[Vt];if(Ct){if(pt)d.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt+1,0,0,qe,Ye,Cn.image[mt])}else d.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Vt+1,nt,qe,Ye,Cn.image[mt])}}}if(q(se)&&se.mipmapsAutoUpdate===!0)V(o.TEXTURE_CUBE_MAP);if(Ke.__version=Ue.version,se.onUpdate)se.onUpdate(se)}oe.__version=se.version}function _t(oe,se,Me,Xe,Ue,Ke){let rt=S.convert(Me.format,Me.colorSpace),Re=S.convert(Me.type),Ne=ae(Me.internalFormat,rt,Re,Me.normalized,Me.colorSpace),Qe=x.get(se),fe=x.get(Me);if(fe.__renderTarget=se,!Qe.__hasExternalTextures){let Pe=Math.max(1,se.width>>Ke),Ie=Math.max(1,se.height>>Ke);if(Ue===o.TEXTURE_3D||Ue===o.TEXTURE_2D_ARRAY)d.texImage3D(Ue,Ke,Ne,Pe,Ie,se.depth,0,rt,Re,null);else d.texImage2D(Ue,Ke,Ne,Pe,Ie,0,rt,Re,null)}if(d.bindFramebuffer(o.FRAMEBUFFER,oe),an(se))D.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Xe,Ue,fe.__webglTexture,0,at(se));else if(Ue===o.TEXTURE_2D||Ue>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Ue<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)o.framebufferTexture2D(o.FRAMEBUFFER,Xe,Ue,fe.__webglTexture,Ke);d.bindFramebuffer(o.FRAMEBUFFER,null)}function St(oe,se,Me){if(o.bindRenderbuffer(o.RENDERBUFFER,oe),se.depthBuffer){let Xe=se.depthTexture,Ue=Xe&&Xe.isDepthTexture?Xe.type:null,Ke=G(se.stencilBuffer,Ue),rt=se.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(an(se))D.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,at(se),Ke,se.width,se.height);else if(Me)o.renderbufferStorageMultisample(o.RENDERBUFFER,at(se),Ke,se.width,se.height);else o.renderbufferStorage(o.RENDERBUFFER,Ke,se.width,se.height);o.framebufferRenderbuffer(o.FRAMEBUFFER,rt,o.RENDERBUFFER,oe)}else{let Xe=se.textures;for(let Ue=0;Ue<Xe.length;Ue++){let Ke=Xe[Ue],rt=S.convert(Ke.format,Ke.colorSpace),Re=S.convert(Ke.type),Ne=ae(Ke.internalFormat,rt,Re,Ke.normalized,Ke.colorSpace);if(an(se))D.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,at(se),Ne,se.width,se.height);else if(Me)o.renderbufferStorageMultisample(o.RENDERBUFFER,at(se),Ne,se.width,se.height);else o.renderbufferStorage(o.RENDERBUFFER,Ne,se.width,se.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function zt(oe,se,Me){let Xe=se.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(o.FRAMEBUFFER,oe),!(se.depthTexture&&se.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ue=x.get(se.depthTexture);Ue.__renderTarget=se;let Ke=Xe?se.depthTexture.image[0]:se.depthTexture.image;if(!Ue.__webglTexture||Ke.width!==se.width||Ke.height!==se.height)Ke.width=se.width,Ke.height=se.height,se.depthTexture.needsUpdate=!0;if(Xe)ht(se.depthTexture,0);else ct(se.depthTexture,0);let rt=Ue.__webglTexture,Re=at(se),Ne=Xe?o.TEXTURE_CUBE_MAP_POSITIVE_X+Me:o.TEXTURE_2D,Qe=se.depthTexture.format===Ms?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(se.depthTexture.format===_r)if(an(se))D.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Qe,Ne,rt,0,Re);else o.framebufferTexture2D(o.FRAMEBUFFER,Qe,Ne,rt,0);else if(se.depthTexture.format===Ms)if(an(se))D.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Qe,Ne,rt,0,Re);else o.framebufferTexture2D(o.FRAMEBUFFER,Qe,Ne,rt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(oe){let se=x.get(oe),Me=oe.isWebGLCubeRenderTarget===!0;if(se.__boundDepthTexture!==oe.depthTexture){let Xe=oe.depthTexture;if(se.__depthDisposeCallback)se.__depthDisposeCallback();if(Xe){let Ue=()=>{delete se.__boundDepthTexture,delete se.__depthDisposeCallback,Xe.removeEventListener("dispose",Ue)};Xe.addEventListener("dispose",Ue),se.__depthDisposeCallback=Ue}se.__boundDepthTexture=Xe}if(oe.depthTexture&&!se.__autoAllocateDepthBuffer)if(Me)for(let Xe=0;Xe<6;Xe++)zt(se.__webglFramebuffer[Xe],oe,Xe);else if(oe.texture.mipmaps.length>0)zt(se.__webglFramebuffer[0],oe,0);else zt(se.__webglFramebuffer,oe,0);else if(Me){se.__webglDepthbuffer=[];for(let Xe=0;Xe<6;Xe++)if(d.bindFramebuffer(o.FRAMEBUFFER,se.__webglFramebuffer[Xe]),se.__webglDepthbuffer[Xe]===void 0)se.__webglDepthbuffer[Xe]=o.createRenderbuffer(),St(se.__webglDepthbuffer[Xe],oe,!1);else{let Ue=oe.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ke=se.__webglDepthbuffer[Xe];o.bindRenderbuffer(o.RENDERBUFFER,Ke),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ue,o.RENDERBUFFER,Ke)}}else{if(oe.texture.mipmaps.length>0)d.bindFramebuffer(o.FRAMEBUFFER,se.__webglFramebuffer[0]);else d.bindFramebuffer(o.FRAMEBUFFER,se.__webglFramebuffer);if(se.__webglDepthbuffer===void 0)se.__webglDepthbuffer=o.createRenderbuffer(),St(se.__webglDepthbuffer,oe,!1);else{let Ue=oe.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ke=se.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Ke),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ue,o.RENDERBUFFER,Ke)}}d.bindFramebuffer(o.FRAMEBUFFER,null)}function Jt(oe,se,Me){let Xe=x.get(oe);if(se!==void 0)_t(Xe.__webglFramebuffer,oe,oe.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0);if(Me!==void 0)Nt(oe)}function me(oe){let se=oe.texture,Me=x.get(oe),Xe=x.get(se);oe.addEventListener("dispose",xe),le(oe);let Ue=oe.textures,Ke=oe.isWebGLCubeRenderTarget===!0,rt=Ue.length>1;if(!rt){if(Xe.__webglTexture===void 0)Xe.__webglTexture=o.createTexture();Xe.__version=se.version,P.memory.textures++}if(Ke){Me.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(se.mipmaps.length>0){Me.__webglFramebuffer[Re]=[];for(let Ne=0;Ne<se.mipmaps.length;Ne++)Me.__webglFramebuffer[Re][Ne]=o.createFramebuffer()}else Me.__webglFramebuffer[Re]=o.createFramebuffer()}else{if(se.mipmaps.length>0){Me.__webglFramebuffer=[];for(let Re=0;Re<se.mipmaps.length;Re++)Me.__webglFramebuffer[Re]=o.createFramebuffer()}else Me.__webglFramebuffer=o.createFramebuffer();if(rt)for(let Re=0,Ne=Ue.length;Re<Ne;Re++){let Qe=x.get(Ue[Re]);if(Qe.__webglTexture===void 0)Qe.__webglTexture=o.createTexture(),P.memory.textures++}if(oe.samples>0&&an(oe)===!1){Me.__webglMultisampledFramebuffer=o.createFramebuffer(),Me.__webglColorRenderbuffer=[],d.bindFramebuffer(o.FRAMEBUFFER,Me.__webglMultisampledFramebuffer);for(let Re=0;Re<Ue.length;Re++){let Ne=Ue[Re];Me.__webglColorRenderbuffer[Re]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Me.__webglColorRenderbuffer[Re]);let Qe=S.convert(Ne.format,Ne.colorSpace),fe=S.convert(Ne.type),Pe=ae(Ne.internalFormat,Qe,fe,Ne.normalized,Ne.colorSpace,oe.isXRRenderTarget===!0),Ie=at(oe);o.renderbufferStorageMultisample(o.RENDERBUFFER,Ie,Pe,oe.width,oe.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Re,o.RENDERBUFFER,Me.__webglColorRenderbuffer[Re])}if(o.bindRenderbuffer(o.RENDERBUFFER,null),oe.depthBuffer)Me.__webglDepthRenderbuffer=o.createRenderbuffer(),St(Me.__webglDepthRenderbuffer,oe,!0);d.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Ke){d.bindTexture(o.TEXTURE_CUBE_MAP,Xe.__webglTexture),ze(o.TEXTURE_CUBE_MAP,se);for(let Re=0;Re<6;Re++)if(se.mipmaps.length>0)for(let Ne=0;Ne<se.mipmaps.length;Ne++)_t(Me.__webglFramebuffer[Re][Ne],oe,se,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ne);else _t(Me.__webglFramebuffer[Re],oe,se,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);if(q(se))V(o.TEXTURE_CUBE_MAP);else if(se.mipmaps.length>0)o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,se.mipmaps.length-1);d.unbindTexture()}else if(rt){for(let Re=0,Ne=Ue.length;Re<Ne;Re++){let Qe=Ue[Re],fe=x.get(Qe),Pe=o.TEXTURE_2D;if(oe.isWebGL3DRenderTarget||oe.isWebGLArrayRenderTarget)Pe=oe.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY;if(d.bindTexture(Pe,fe.__webglTexture),ze(Pe,Qe),_t(Me.__webglFramebuffer,oe,Qe,o.COLOR_ATTACHMENT0+Re,Pe,0),q(Qe))V(Pe)}d.unbindTexture()}else{let Re=o.TEXTURE_2D;if(oe.isWebGL3DRenderTarget||oe.isWebGLArrayRenderTarget)Re=oe.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY;if(d.bindTexture(Re,Xe.__webglTexture),ze(Re,se),se.mipmaps.length>0)for(let Ne=0;Ne<se.mipmaps.length;Ne++)_t(Me.__webglFramebuffer[Ne],oe,se,o.COLOR_ATTACHMENT0,Re,Ne);else _t(Me.__webglFramebuffer,oe,se,o.COLOR_ATTACHMENT0,Re,0);if(q(se))V(Re);else if(se.mipmaps.length>0)o.texParameteri(Re,o.TEXTURE_MAX_LEVEL,se.mipmaps.length-1);d.unbindTexture()}if(oe.depthBuffer)Nt(oe)}function vn(oe){let se=oe.textures;for(let Me=0,Xe=se.length;Me<Xe;Me++){let Ue=se[Me];if(q(Ue)&&Ue.mipmapsAutoUpdate===!0){let Ke=ie(oe),rt=x.get(Ue).__webglTexture;d.bindTexture(Ke,rt),V(Ke),d.unbindTexture()}}}let kt=[];function rn(oe){if(oe.samples>0){if(an(oe)===!1){let{textures:se,width:Me,height:Xe}=oe,Ue=o.COLOR_BUFFER_BIT,Ke=oe.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,rt=x.get(oe),Re=se.length>1;if(Re)for(let Qe=0;Qe<se.length;Qe++)d.bindFramebuffer(o.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qe,o.RENDERBUFFER,null),d.bindFramebuffer(o.FRAMEBUFFER,rt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qe,o.TEXTURE_2D,null,0);if(d.bindFramebuffer(o.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),oe.texture.mipmaps.length>0)d.bindFramebuffer(o.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]);else d.bindFramebuffer(o.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let Qe=0;Qe<se.length;Qe++){if(oe.resolveDepthBuffer){if(oe.depthBuffer)Ue|=o.DEPTH_BUFFER_BIT;if(oe.stencilBuffer&&oe.resolveStencilBuffer)Ue|=o.STENCIL_BUFFER_BIT}if(Re){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,rt.__webglColorRenderbuffer[Qe]);let fe=x.get(se[Qe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,fe,0)}if(o.blitFramebuffer(0,0,Me,Xe,0,0,Me,Xe,Ue,o.NEAREST),N===!0){if(kt.length=0,kt.push(o.COLOR_ATTACHMENT0+Qe),oe.depthBuffer&&oe.storeMultisampledDepthBuffer===!1)kt.push(Ke);o.invalidateFramebuffer(o.READ_FRAMEBUFFER,kt)}}if(d.bindFramebuffer(o.READ_FRAMEBUFFER,null),d.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Re)for(let Qe=0;Qe<se.length;Qe++){d.bindFramebuffer(o.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qe,o.RENDERBUFFER,rt.__webglColorRenderbuffer[Qe]);let fe=x.get(se[Qe]).__webglTexture;d.bindFramebuffer(o.FRAMEBUFFER,rt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qe,o.TEXTURE_2D,fe,0)}d.bindFramebuffer(o.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(oe.depthBuffer&&oe.storeMultisampledDepthBuffer===!1&&N){let se=oe.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[se])}}}function at(oe){return Math.min(v.maxSamples,oe.samples)}function an(oe){let se=x.get(oe);return oe.samples>0&&h.has("WEBGL_multisampled_render_to_texture")===!0&&se.__useRenderToTexture!==!1}function Rt(oe){let se=P.render.frame;if(U.get(oe)!==se)U.set(oe,se),oe.update()}function Lt(oe,se){let{colorSpace:Me,format:Xe,type:Ue}=oe;if(oe.isCompressedTexture===!0||oe.isVideoTexture===!0)return se;if(Me!==sc&&Me!==ei)if(tn.getTransfer(Me)===pn){if(Xe!==rs||Ue!==wi)Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ut("WebGLTextures: Unsupported texture color space:",Me);return se}function ln(oe){if(typeof HTMLImageElement<"u"&&oe instanceof HTMLImageElement)F.width=oe.naturalWidth||oe.width,F.height=oe.naturalHeight||oe.height;else if(typeof VideoFrame<"u"&&oe instanceof VideoFrame)F.width=oe.displayWidth,F.height=oe.displayHeight;else F.width=oe.width,F.height=oe.height;return F}this.allocateTextureUnit=De,this.resetTextureUnits=Ce,this.getTextureUnits=Be,this.setTextureUnits=lt,this.setTexture2D=ct,this.setTexture2DArray=Mt,this.setTexture3D=Et,this.setTextureCube=ht,this.rebindTextures=Jt,this.setupRenderTarget=me,this.updateRenderTargetMipmap=vn,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=an,this.dispose=ve}function q_(o,h){function d(x,v=ei){let S,P=tn.getTransfer(v);if(x===wi)return o.UNSIGNED_BYTE;if(x===Ml)return o.UNSIGNED_SHORT_4_4_4_4;if(x===bl)return o.UNSIGNED_SHORT_5_5_5_1;if(x===wu)return o.UNSIGNED_INT_5_9_9_9_REV;if(x===Au)return o.UNSIGNED_INT_10F_11F_11F_REV;if(x===Eu)return o.BYTE;if(x===Tu)return o.SHORT;if(x===qr)return o.UNSIGNED_SHORT;if(x===Sl)return o.INT;if(x===Ss)return o.UNSIGNED_INT;if(x===ss)return o.FLOAT;if(x===zi)return o.HALF_FLOAT;if(x===Ru)return o.ALPHA;if(x===Cu)return o.RGB;if(x===rs)return o.RGBA;if(x===_r)return o.DEPTH_COMPONENT;if(x===Ms)return o.DEPTH_STENCIL;if(x===Iu)return o.RED;if(x===El)return o.RED_INTEGER;if(x===zs)return o.RG;if(x===Tl)return o.RG_INTEGER;if(x===wl)return o.RGBA_INTEGER;if(x===Wa||x===Va||x===Xa||x===$a)if(P===pn)if(S=h.get("WEBGL_compressed_texture_s3tc_srgb"),S!==null){if(x===Wa)return S.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(x===Va)return S.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(x===Xa)return S.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(x===$a)return S.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(S=h.get("WEBGL_compressed_texture_s3tc"),S!==null){if(x===Wa)return S.COMPRESSED_RGB_S3TC_DXT1_EXT;if(x===Va)return S.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(x===Xa)return S.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(x===$a)return S.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(x===Al||x===Rl||x===Cl||x===Il)if(S=h.get("WEBGL_compressed_texture_pvrtc"),S!==null){if(x===Al)return S.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(x===Rl)return S.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(x===Cl)return S.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(x===Il)return S.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(x===Pl||x===Ll||x===Dl||x===Nl||x===Fl||x===qa||x===Ul)if(S=h.get("WEBGL_compressed_texture_etc"),S!==null){if(x===Pl||x===Ll)return P===pn?S.COMPRESSED_SRGB8_ETC2:S.COMPRESSED_RGB8_ETC2;if(x===Dl)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:S.COMPRESSED_RGBA8_ETC2_EAC;if(x===Nl)return S.COMPRESSED_R11_EAC;if(x===Fl)return S.COMPRESSED_SIGNED_R11_EAC;if(x===qa)return S.COMPRESSED_RG11_EAC;if(x===Ul)return S.COMPRESSED_SIGNED_RG11_EAC}else return null;if(x===Ol||x===Bl||x===zl||x===kl||x===Hl||x===Gl||x===Wl||x===Vl||x===Xl||x===$l||x===ql||x===Yl||x===Zl||x===Jl)if(S=h.get("WEBGL_compressed_texture_astc"),S!==null){if(x===Ol)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:S.COMPRESSED_RGBA_ASTC_4x4_KHR;if(x===Bl)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:S.COMPRESSED_RGBA_ASTC_5x4_KHR;if(x===zl)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:S.COMPRESSED_RGBA_ASTC_5x5_KHR;if(x===kl)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:S.COMPRESSED_RGBA_ASTC_6x5_KHR;if(x===Hl)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:S.COMPRESSED_RGBA_ASTC_6x6_KHR;if(x===Gl)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:S.COMPRESSED_RGBA_ASTC_8x5_KHR;if(x===Wl)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:S.COMPRESSED_RGBA_ASTC_8x6_KHR;if(x===Vl)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:S.COMPRESSED_RGBA_ASTC_8x8_KHR;if(x===Xl)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:S.COMPRESSED_RGBA_ASTC_10x5_KHR;if(x===$l)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:S.COMPRESSED_RGBA_ASTC_10x6_KHR;if(x===ql)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:S.COMPRESSED_RGBA_ASTC_10x8_KHR;if(x===Yl)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:S.COMPRESSED_RGBA_ASTC_10x10_KHR;if(x===Zl)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:S.COMPRESSED_RGBA_ASTC_12x10_KHR;if(x===Jl)return P===pn?S.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:S.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(x===Kl||x===Ql||x===jl)if(S=h.get("EXT_texture_compression_bptc"),S!==null){if(x===Kl)return P===pn?S.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:S.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(x===Ql)return S.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(x===jl)return S.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(x===ec||x===tc||x===Ya||x===nc)if(S=h.get("EXT_texture_compression_rgtc"),S!==null){if(x===ec)return S.COMPRESSED_RED_RGTC1_EXT;if(x===tc)return S.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(x===Ya)return S.COMPRESSED_RED_GREEN_RGTC2_EXT;if(x===nc)return S.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(x===Bs)return o.UNSIGNED_INT_24_8;return o[x]!==void 0?o[x]:null}return{convert:d}}var Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z_=`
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

}`;class Od{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(o,h){if(this.texture===null){let d=new io(o.texture);if(o.depthNear!==h.depthNear||o.depthFar!==h.depthFar)this.depthNear=o.depthNear,this.depthFar=o.depthFar;this.texture=d}}getMesh(o){if(this.texture!==null){if(this.mesh===null){let h=o.cameras[0].viewport,d=new ls({vertexShader:Y_,fragmentShader:Z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:h.z},depthHeight:{value:h.w}}});this.mesh=new Rn(new Hi(20,20),d)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bd extends as{constructor(o,h){super();let d=this,x=null,v=1,S=null,P="local-floor",D=1,N=null,F=null,U=null,O=null,B=null,z=null,W=typeof XRWebGLBinding<"u",X=new Od,k={},H=h.getContextAttributes(),Y=null,q=null,V=[],ie=[],ae=new st,G=null,ne=null,le=new jn;le.viewport=new wn;let ue=new jn;ue.viewport=new wn;let he=[le,ue],xe=new zc,we=null,ce=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(De){let Ve=V[De];if(Ve===void 0)Ve=new Jr,V[De]=Ve;return Ve.getTargetRaySpace()},this.getControllerGrip=function(De){let Ve=V[De];if(Ve===void 0)Ve=new Jr,V[De]=Ve;return Ve.getGripSpace()},this.getHand=function(De){let Ve=V[De];if(Ve===void 0)Ve=new Jr,V[De]=Ve;return Ve.getHandSpace()};function ve(De){let Ve=ie.indexOf(De.inputSource);if(Ve===-1)return;let ct=V[Ve];if(ct!==void 0)ct.update(De.inputSource,De.frame,N||S),ct.dispatchEvent({type:De.type,data:De.inputSource})}function Se(){x.removeEventListener("select",ve),x.removeEventListener("selectstart",ve),x.removeEventListener("selectend",ve),x.removeEventListener("squeeze",ve),x.removeEventListener("squeezestart",ve),x.removeEventListener("squeezeend",ve),x.removeEventListener("end",Se),x.removeEventListener("inputsourceschange",_e);for(let De=0;De<V.length;De++){let Ve=ie[De];if(Ve===null)continue;ie[De]=null,V[De].disconnect(Ve)}we=null,ce=null,X.reset();for(let De in k)delete k[De];if(o.setRenderTarget(Y),B=null,O=null,U=null,x=null,q=null,lt.stop(),d.isPresenting=!1,o.setPixelRatio(G),o.setSize(ae.width,ae.height,!1),ne!==null){let De=ne.camera;De.fov=ne.fov,De.zoom=ne.zoom,De.updateProjectionMatrix(),ne=null}d.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(De){if(v=De,d.isPresenting===!0)Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(De){if(P=De,d.isPresenting===!0)Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return N||S},this.setReferenceSpace=function(De){N=De},this.getBaseLayer=function(){return O!==null?O:B},this.getBinding=function(){if(U===null&&W)U=new XRWebGLBinding(x,h);return U},this.getFrame=function(){return z},this.getSession=function(){return x},this.setSession=async function(De){if(x=De,x!==null){if(Y=o.getRenderTarget(),x.addEventListener("select",ve),x.addEventListener("selectstart",ve),x.addEventListener("selectend",ve),x.addEventListener("squeeze",ve),x.addEventListener("squeezestart",ve),x.addEventListener("squeezeend",ve),x.addEventListener("end",Se),x.addEventListener("inputsourceschange",_e),H.xrCompatible!==!0)await h.makeXRCompatible();if(G=o.getPixelRatio(),o.getSize(ae),!(W&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ct={antialias:H.antialias,alpha:!0,depth:H.depth,stencil:H.stencil,framebufferScaleFactor:v};B=new XRWebGLLayer(x,h,ct),x.updateRenderState({baseLayer:B}),o.setPixelRatio(1),o.setSize(B.framebufferWidth,B.framebufferHeight,!1),q=new di(B.framebufferWidth,B.framebufferHeight,{format:rs,type:wi,colorSpace:o.outputColorSpace,stencilBuffer:H.stencil,resolveDepthBuffer:B.ignoreDepthValues===!1,resolveStencilBuffer:B.ignoreDepthValues===!1,storeMultisampledDepthBuffer:B.ignoreDepthValues===!1,storeMultisampledStencilBuffer:B.ignoreDepthValues===!1})}else{let ct=null,Mt=null,Et=null;if(H.depth)Et=H.stencil?h.DEPTH24_STENCIL8:h.DEPTH_COMPONENT24,ct=H.stencil?Ms:_r,Mt=H.stencil?Bs:Ss;let ht={colorFormat:h.RGBA8,depthFormat:Et,scaleFactor:v};U=this.getBinding(),O=U.createProjectionLayer(ht),x.updateRenderState({layers:[O]}),o.setPixelRatio(1),o.setSize(O.textureWidth,O.textureHeight,!1),q=new di(O.textureWidth,O.textureHeight,{format:rs,type:wi,depthTexture:new Es(O.textureWidth,O.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:H.stencil,colorSpace:o.outputColorSpace,samples:H.antialias?4:0,resolveDepthBuffer:O.ignoreDepthValues===!1,resolveStencilBuffer:O.ignoreDepthValues===!1,storeMultisampledDepthBuffer:O.ignoreDepthValues===!1,storeMultisampledStencilBuffer:O.ignoreDepthValues===!1})}q.isXRRenderTarget=!0,this.setFoveation(D),N=null,S=await x.requestReferenceSpace(P),lt.setContext(x),lt.start(),d.isPresenting=!0,d.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(x!==null)return x.environmentBlendMode},this.getDepthTexture=function(){return X.getDepthTexture()};function _e(De){for(let Ve=0;Ve<De.removed.length;Ve++){let ct=De.removed[Ve],Mt=ie.indexOf(ct);if(Mt>=0)ie[Mt]=null,V[Mt].disconnect(ct)}for(let Ve=0;Ve<De.added.length;Ve++){let ct=De.added[Ve],Mt=ie.indexOf(ct);if(Mt===-1){for(let ht=0;ht<V.length;ht++)if(ht>=ie.length){ie.push(ct),Mt=ht;break}else if(ie[ht]===null){ie[ht]=ct,Mt=ht;break}if(Mt===-1)break}let Et=V[Mt];if(Et)Et.connect(ct)}}function Ge(De,Ve){if(Ve===null)De.matrixWorld.copy(De.matrix);else De.matrixWorld.multiplyMatrices(Ve.matrixWorld,De.matrix);De.matrixWorldInverse.copy(De.matrixWorld).invert()}this.updateCamera=function(De){if(x===null)return;let{near:Ve,far:ct}=De;if(X.texture!==null){if(X.depthNear>0)Ve=X.depthNear;if(X.depthFar>0)ct=X.depthFar}if(xe.near=ue.near=le.near=Ve,xe.far=ue.far=le.far=ct,we!==xe.near||ce!==xe.far)x.updateRenderState({depthNear:xe.near,depthFar:xe.far}),we=xe.near,ce=xe.far;xe.layers.mask=De.layers.mask|6,le.layers.mask=xe.layers.mask&-5,ue.layers.mask=xe.layers.mask&-3;let Mt=De.parent,Et=xe.cameras;Ge(xe,Mt);for(let ht=0;ht<Et.length;ht++)Ge(Et[ht],Mt);if(xe.projectionMatrix.copy(le.projectionMatrix),xe.projectionMatrixInverse.copy(le.projectionMatrixInverse),ne===null&&De.isPerspectiveCamera)ne={camera:De,fov:De.fov,zoom:De.zoom};de(De,xe,Mt)};function de(De,Ve,ct){if(ct===null)De.matrix.copy(Ve.matrixWorld);else De.matrix.copy(ct.matrixWorld),De.matrix.invert(),De.matrix.multiply(Ve.matrixWorld);if(De.matrix.decompose(De.position,De.quaternion,De.scale),De.updateMatrixWorld(!0),De.projectionMatrix.copy(Ve.projectionMatrix),De.projectionMatrixInverse.copy(Ve.projectionMatrixInverse),De.isPerspectiveCamera)De.fov=Oa*2*Math.atan(1/De.projectionMatrix.elements[5]),De.zoom=1}this.getCamera=function(){return xe},this.getFoveation=function(){if(O===null&&B===null)return;return D},this.setFoveation=function(De){if(D=De,O!==null)O.fixedFoveation=De;if(B!==null&&B.fixedFoveation!==void 0)B.fixedFoveation=De},this.hasDepthSensing=function(){return X.texture!==null},this.getDepthSensingMesh=function(){return X.getMesh(xe)},this.getCameraTexture=function(De){return k[De]};let Ce=null;function Be(De,Ve){if(F=Ve.getViewerPose(N||S),z=Ve,F!==null){let ct=F.views;if(B!==null)o.setRenderTargetFramebuffer(q,B.framebuffer),o.setRenderTarget(q);let Mt=!1;if(ct.length!==xe.cameras.length)xe.cameras.length=0,Mt=!0;for(let Ot=0;Ot<ct.length;Ot++){let wt=ct[Ot],ze=null;if(B!==null)ze=B.getViewport(wt);else{let ke=U.getViewSubImage(O,wt);if(ze=ke.viewport,Ot===0)o.setRenderTargetTextures(q,ke.colorTexture,ke.depthStencilTexture),o.setRenderTarget(q)}let be=he[Ot];if(be===void 0)be=new jn,be.layers.enable(Ot),be.viewport=new wn,he[Ot]=be;if(be.matrix.fromArray(wt.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(wt.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(ze.x,ze.y,ze.width,ze.height),Ot===0)xe.matrix.copy(be.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale);if(Mt===!0)xe.cameras.push(be)}let Et=x.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&x.depthUsage=="gpu-optimized"&&W){U=d.getBinding();let Ot=U.getDepthInformation(ct[0]);if(Ot&&Ot.isValid&&Ot.texture)X.init(Ot,x.renderState)}if(Et&&Et.includes("camera-access")&&W){o.state.unbindTexture(),U=d.getBinding();for(let Ot=0;Ot<ct.length;Ot++){let wt=ct[Ot].camera;if(wt){let ze=k[wt];if(!ze)ze=new io,k[wt]=ze;let be=U.getCameraImage(wt);ze.sourceTexture=be}}}}for(let ct=0;ct<V.length;ct++){let Mt=ie[ct],Et=V[ct];if(Mt!==null&&Et!==void 0)Et.update(Mt,Ve,N||S)}if(Ce)Ce(De,Ve);if(Ve.detectedPlanes)d.dispatchEvent({type:"planesdetected",data:Ve});z=null}let lt=new Md;lt.setAnimationLoop(Be),this.setAnimationLoop=function(De){Ce=De},this.dispose=function(){}}}var J_=new _n,zd=new Ht;zd.set(-1,0,0,0,1,0,0,0,1);function K_(o,h){function d(k,H){if(k.matrixAutoUpdate===!0)k.updateMatrix();H.value.copy(k.matrix)}function x(k,H){if(H.color.getRGB(k.fogColor.value,Tc(o)),H.isFog)k.fogNear.value=H.near,k.fogFar.value=H.far;else if(H.isFogExp2)k.fogDensity.value=H.density}function v(k,H,Y,q,V){if(H.isNodeMaterial)H.uniformsNeedUpdate=!1;else if(H.isMeshBasicMaterial)S(k,H);else if(H.isMeshLambertMaterial){if(S(k,H),H.envMap)k.envMapIntensity.value=H.envMapIntensity}else if(H.isMeshToonMaterial)S(k,H),O(k,H);else if(H.isMeshPhongMaterial){if(S(k,H),U(k,H),H.envMap)k.envMapIntensity.value=H.envMapIntensity}else if(H.isMeshStandardMaterial){if(S(k,H),B(k,H),H.isMeshPhysicalMaterial)z(k,H,V)}else if(H.isMeshMatcapMaterial)S(k,H),W(k,H);else if(H.isMeshDepthMaterial)S(k,H);else if(H.isMeshDistanceMaterial)S(k,H),X(k,H);else if(H.isMeshNormalMaterial)S(k,H);else if(H.isLineBasicMaterial){if(P(k,H),H.isLineDashedMaterial)D(k,H)}else if(H.isPointsMaterial)N(k,H,Y,q);else if(H.isSpriteMaterial)F(k,H);else if(H.isShadowMaterial)k.color.value.copy(H.color),k.opacity.value=H.opacity;else if(H.isShaderMaterial)H.uniformsNeedUpdate=!1}function S(k,H){if(k.opacity.value=H.opacity,H.color)k.diffuse.value.copy(H.color);if(H.emissive)k.emissive.value.copy(H.emissive).multiplyScalar(H.emissiveIntensity);if(H.map)k.map.value=H.map,d(H.map,k.mapTransform);if(H.alphaMap)k.alphaMap.value=H.alphaMap,d(H.alphaMap,k.alphaMapTransform);if(H.bumpMap){if(k.bumpMap.value=H.bumpMap,d(H.bumpMap,k.bumpMapTransform),k.bumpScale.value=H.bumpScale,H.side===si)k.bumpScale.value*=-1}if(H.normalMap){if(k.normalMap.value=H.normalMap,d(H.normalMap,k.normalMapTransform),k.normalScale.value.copy(H.normalScale),H.side===si)k.normalScale.value.negate()}if(H.displacementMap)k.displacementMap.value=H.displacementMap,d(H.displacementMap,k.displacementMapTransform),k.displacementScale.value=H.displacementScale,k.displacementBias.value=H.displacementBias;if(H.emissiveMap)k.emissiveMap.value=H.emissiveMap,d(H.emissiveMap,k.emissiveMapTransform);if(H.specularMap)k.specularMap.value=H.specularMap,d(H.specularMap,k.specularMapTransform);if(H.alphaTest>0)k.alphaTest.value=H.alphaTest;let Y=h.get(H),{envMap:q,envMapRotation:V}=Y;if(q){if(k.envMap.value=q,k.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(V)).transpose(),q.isCubeTexture&&q.isRenderTargetTexture===!1)k.envMapRotation.value.premultiply(zd);k.reflectivity.value=H.reflectivity,k.ior.value=H.ior,k.refractionRatio.value=H.refractionRatio}if(H.lightMap)k.lightMap.value=H.lightMap,k.lightMapIntensity.value=H.lightMapIntensity,d(H.lightMap,k.lightMapTransform);if(H.aoMap)k.aoMap.value=H.aoMap,k.aoMapIntensity.value=H.aoMapIntensity,d(H.aoMap,k.aoMapTransform)}function P(k,H){if(k.diffuse.value.copy(H.color),k.opacity.value=H.opacity,H.map)k.map.value=H.map,d(H.map,k.mapTransform)}function D(k,H){k.dashSize.value=H.dashSize,k.totalSize.value=H.dashSize+H.gapSize,k.scale.value=H.scale}function N(k,H,Y,q){if(k.diffuse.value.copy(H.color),k.opacity.value=H.opacity,k.size.value=H.size*Y,k.scale.value=q*.5,H.map)k.map.value=H.map,d(H.map,k.uvTransform);if(H.alphaMap)k.alphaMap.value=H.alphaMap,d(H.alphaMap,k.alphaMapTransform);if(H.alphaTest>0)k.alphaTest.value=H.alphaTest}function F(k,H){if(k.diffuse.value.copy(H.color),k.opacity.value=H.opacity,k.rotation.value=H.rotation,H.map)k.map.value=H.map,d(H.map,k.mapTransform);if(H.alphaMap)k.alphaMap.value=H.alphaMap,d(H.alphaMap,k.alphaMapTransform);if(H.alphaTest>0)k.alphaTest.value=H.alphaTest}function U(k,H){k.specular.value.copy(H.specular),k.shininess.value=Math.max(H.shininess,1e-4)}function O(k,H){if(H.gradientMap)k.gradientMap.value=H.gradientMap}function B(k,H){if(k.metalness.value=H.metalness,H.metalnessMap)k.metalnessMap.value=H.metalnessMap,d(H.metalnessMap,k.metalnessMapTransform);if(k.roughness.value=H.roughness,H.roughnessMap)k.roughnessMap.value=H.roughnessMap,d(H.roughnessMap,k.roughnessMapTransform);if(H.envMap)k.envMapIntensity.value=H.envMapIntensity}function z(k,H,Y){if(k.ior.value=H.ior,H.diffuseRoughness>0){if(k.diffuseRoughness.value=H.diffuseRoughness,H.diffuseRoughnessMap)k.diffuseRoughnessMap.value=H.diffuseRoughnessMap,d(H.diffuseRoughnessMap,k.diffuseRoughnessMapTransform)}if(H.sheen>0){if(k.sheenColor.value.copy(H.sheenColor).multiplyScalar(H.sheen),k.sheenRoughness.value=H.sheenRoughness,H.sheenColorMap)k.sheenColorMap.value=H.sheenColorMap,d(H.sheenColorMap,k.sheenColorMapTransform);if(H.sheenRoughnessMap)k.sheenRoughnessMap.value=H.sheenRoughnessMap,d(H.sheenRoughnessMap,k.sheenRoughnessMapTransform)}if(H.clearcoat>0){if(k.clearcoat.value=H.clearcoat,k.clearcoatRoughness.value=H.clearcoatRoughness,H.clearcoatMap)k.clearcoatMap.value=H.clearcoatMap,d(H.clearcoatMap,k.clearcoatMapTransform);if(H.clearcoatRoughnessMap)k.clearcoatRoughnessMap.value=H.clearcoatRoughnessMap,d(H.clearcoatRoughnessMap,k.clearcoatRoughnessMapTransform);if(H.clearcoatNormalMap){if(k.clearcoatNormalMap.value=H.clearcoatNormalMap,d(H.clearcoatNormalMap,k.clearcoatNormalMapTransform),k.clearcoatNormalScale.value.copy(H.clearcoatNormalScale),H.side===si)k.clearcoatNormalScale.value.negate()}}if(H.dispersion>0)k.dispersion.value=H.dispersion;if(H.retroreflectivity>0)k.retroreflectivity.value=H.retroreflectivity;if(H.iridescence>0){if(k.iridescence.value=H.iridescence,k.iridescenceIOR.value=H.iridescenceIOR,k.iridescenceThicknessMinimum.value=H.iridescenceThicknessMinimum,k.iridescenceThicknessMaximum.value=H.iridescenceThicknessMaximum,H.iridescenceMap)k.iridescenceMap.value=H.iridescenceMap,d(H.iridescenceMap,k.iridescenceMapTransform);if(H.iridescenceThicknessMap)k.iridescenceThicknessMap.value=H.iridescenceThicknessMap,d(H.iridescenceThicknessMap,k.iridescenceThicknessMapTransform)}if(H.transmission>0){if(k.transmission.value=H.transmission,k.transmissionSamplerMap.value=Y.texture,k.transmissionSamplerSize.value.set(Y.width,Y.height),H.transmissionMap)k.transmissionMap.value=H.transmissionMap,d(H.transmissionMap,k.transmissionMapTransform);if(k.thickness.value=H.thickness,H.thicknessMap)k.thicknessMap.value=H.thicknessMap,d(H.thicknessMap,k.thicknessMapTransform);k.attenuationDistance.value=H.attenuationDistance,k.attenuationColor.value.copy(H.attenuationColor)}if(H.anisotropy>0){if(k.anisotropyVector.value.set(H.anisotropy*Math.cos(H.anisotropyRotation),H.anisotropy*Math.sin(H.anisotropyRotation)),H.anisotropyMap)k.anisotropyMap.value=H.anisotropyMap,d(H.anisotropyMap,k.anisotropyMapTransform)}if(k.specularIntensity.value=H.specularIntensity,k.specularColor.value.copy(H.specularColor),H.specularColorMap)k.specularColorMap.value=H.specularColorMap,d(H.specularColorMap,k.specularColorMapTransform);if(H.specularIntensityMap)k.specularIntensityMap.value=H.specularIntensityMap,d(H.specularIntensityMap,k.specularIntensityMapTransform)}function W(k,H){if(H.matcap)k.matcap.value=H.matcap}function X(k,H){let Y=h.get(H).light;k.referencePosition.value.setFromMatrixPosition(Y.matrixWorld),k.nearDistance.value=Y.shadow.camera.near,k.farDistance.value=Y.shadow.camera.far}return{refreshFogUniforms:x,refreshMaterialUniforms:v}}function Q_(o,h,d,x){let v={},S={};function P(Y,q){let V=q.program;x.uniformBlockBinding(Y,V,v[Y.id])}function D(Y,q){let V=v[Y.id];if(V===void 0)W(Y),V=N(Y),v[Y.id]=V,Y.addEventListener("dispose",k);let ie=q.program;x.updateUBOMapping(Y,ie);let ae=h.render.frame;if(S[Y.id]!==ae)F(Y),S[Y.id]=ae}function N(Y){let q=o.createBuffer(),{__size:V,usage:ie}=Y;return o.bindBuffer(o.UNIFORM_BUFFER,q),o.bufferData(o.UNIFORM_BUFFER,V,ie),o.bindBuffer(o.UNIFORM_BUFFER,null),q}function F(Y){let q=v[Y.id],{uniforms:V,__cache:ie}=Y;o.bindBuffer(o.UNIFORM_BUFFER,q);for(let ae=0,G=V.length;ae<G;ae++){let ne=V[ae];if(Array.isArray(ne))for(let le=0,ue=ne.length;le<ue;le++)U(ne[le],ae,le,ie);else U(ne,ae,0,ie)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function U(Y,q,V,ie){if(B(Y,q,V,ie)===!0){let{__offset:ae,value:G}=Y;if(Array.isArray(G)){let ne=0;for(let le=0;le<G.length;le++){let ue=G[le],he=X(ue,!0);O(ue,Y.__data,ne),ne+=he.storage/Float32Array.BYTES_PER_ELEMENT}}else O(G,Y.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,ae,Y.__data)}}function O(Y,q,V){if(typeof Y==="number"||typeof Y==="boolean")q[V]=Y;else if(Y.isMatrix3)q[V]=Y.elements[0],q[V+1]=Y.elements[1],q[V+2]=Y.elements[2],q[V+3]=0,q[V+4]=Y.elements[3],q[V+5]=Y.elements[4],q[V+6]=Y.elements[5],q[V+7]=0,q[V+8]=Y.elements[6],q[V+9]=Y.elements[7],q[V+10]=Y.elements[8],q[V+11]=0;else if(ArrayBuffer.isView(Y))q.set(Y.subarray(0,q.length-V),V);else Y.toArray(q,V)}function B(Y,q,V,ie){let ae=Y.value,G=q+"_"+V;if(Array.isArray(ae)){if(ie[G]===void 0)ie[G]=[];let ne=ie[G],le=!1;for(let ue=0;ue<ae.length;ue++)if(z(ae[ue],ne,ue)===!0)le=!0;return le}return z(ae,ie,G)}function z(Y,q,V){if(q[V]===void 0){if(typeof Y==="number"||typeof Y==="boolean")q[V]=Y;else if(ArrayBuffer.isView(Y))q[V]=Y.slice();else q[V]=Y.clone();return!0}else{let ie=q[V];if(typeof Y==="number"||typeof Y==="boolean"){if(ie!==Y)return q[V]=Y,!0}else if(ArrayBuffer.isView(Y))return!0;else if(ie.equals(Y)===!1)return ie.copy(Y),!0}return!1}function W(Y){let q=Y.uniforms,V=0,ie=16;for(let G=0,ne=q.length;G<ne;G++){let le=Array.isArray(q[G])?q[G]:[q[G]];for(let ue=0,he=le.length;ue<he;ue++){let xe=le[ue],we=Array.isArray(xe.value)?xe.value:[xe.value],ce=Array.isArray(q[G])||Array.isArray(xe.value),ve=V;for(let _e=0,Ge=we.length;_e<Ge;_e++){let de=we[_e],Ce=X(de,ce),Be=V%ie,lt=Be%Ce.boundary,De=Be+lt;if(V+=lt,De!==0&&ie-De<Ce.storage)V+=ie-De;if(_e===0)ve=V;V+=Ce.storage}let Se=xe.type==="int"?Int32Array:xe.type==="uint"?Uint32Array:Float32Array;xe.__data=new Se((V-ve)/Float32Array.BYTES_PER_ELEMENT),xe.__offset=ve}}let ae=V%ie;if(ae>0)V+=ie-ae;return Y.__size=V,Y.__cache={},this}function X(Y,q){let V={boundary:0,storage:0};if(typeof Y==="number"||typeof Y==="boolean")V.boundary=4,V.storage=4;else if(Y.isVector2)V.boundary=8,V.storage=8;else if(Y.isVector3||Y.isColor)V.boundary=16,V.storage=12;else if(Y.isVector4)V.boundary=16,V.storage=16;else if(Y.isMatrix3)V.boundary=16,V.storage=48;else if(Y.isMatrix4)V.boundary=16,V.storage=64;else if(Y.isTexture)Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(Y))V.boundary=16,V.storage=Y.byteLength;else Ft("WebGLRenderer: Unsupported uniform value type.",Y);if(q===!0)V.boundary=16,V.storage=Math.ceil(V.storage/16)*16;return V}function k(Y){let q=Y.target;q.removeEventListener("dispose",k),o.deleteBuffer(v[q.id]),delete v[q.id],delete S[q.id]}function H(){for(let Y in v)o.deleteBuffer(v[Y]);v={},S={}}return{bind:P,update:D,dispose:H}}var j_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function ex(){if(Gi===null)Gi=new _c(j_,16,16,zs,zi),Gi.name="DFG_LUT",Gi.minFilter=Yn,Gi.magFilter=Yn,Gi.wrapS=vs,Gi.wrapT=vs,Gi.generateMipmaps=!1,Gi.needsUpdate=!0;return Gi}class $c{constructor(o={}){let{canvas:h=Ou(),context:d=null,depth:x=!0,stencil:v=!1,alpha:S=!1,antialias:P=!1,premultipliedAlpha:D=!0,preserveDrawingBuffer:N=!1,powerPreference:F="default",failIfMajorPerformanceCaveat:U=!1,reversedDepthBuffer:O=!1,outputBufferType:B=wi}=o;this.isWebGLRenderer=!0;let z;if(d!==null){if(typeof WebGLRenderingContext<"u"&&d instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");z=d.getContextAttributes().alpha}else z=S;let W=B,X=new Set([wl,Tl,El]),k=new Set([wi,Ss,qr,Bs,Ml,bl]),H=new Uint32Array(4),Y=new Int32Array(4),q={textures:[],min:[],max:[],resolution:[]},V=null,ie=null,ae=[],G=[],ne=null;this.domElement=h,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let le=this,ue=!1,he=null,xe=null,we=null,ce=null;this._outputColorSpace=ki;let ve=0,Se=0,_e=null,Ge=-1,de=null,Ce=new wn,Be=new wn,lt=null,De=new $t(0),Ve=0,{width:ct,height:Mt}=h,Et=1,ht=null,Wt=null,Ot=new wn(0,0,ct,Mt),wt=new wn(0,0,ct,Mt),ze=!1,be=new Ns,ke=new eo,$e=!1,ft=!1,tt=new _n,_t=new ye,St=new wn,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function Jt(){return _e===null?Et:1}let me=d;function vn(re,pe){return h.getContext(re,pe)}let kt,rn,at,an,Rt,Lt,ln,oe,se,Me,Xe,Ue,Ke,rt,Re,Ne,Qe,fe,Pe,Ie,qe,Ye,nt;try{let re={alpha:!0,depth:x,stencil:v,antialias:P,premultipliedAlpha:D,preserveDrawingBuffer:N,powerPreference:F,failIfMajorPerformanceCaveat:U};if("setAttribute"in h)h.setAttribute("data-engine",`three.js r${Gh}`);if(h.addEventListener("webglcontextlost",pt,!1),h.addEventListener("webglcontextrestored",It,!1),h.addEventListener("webglcontextcreationerror",Pt,!1),me===null){if(me=vn("webgl2",re),me===null)if(vn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(re){throw h.removeEventListener("webglcontextlost",pt,!1),h.removeEventListener("webglcontextrestored",It,!1),h.removeEventListener("webglcontextcreationerror",Pt,!1),Ut("WebGLRenderer: "+re.message),re}function Ct(){if(kt=new ug(me),kt.init(),qe=new q_(me,kt),rn=new eg(me,kt,o,qe),at=new X_(me,kt),rn.reversedDepthBuffer&&O)at.buffers.depth.setReversed(!0);xe=me.createFramebuffer(),we=me.createFramebuffer(),ce=me.createFramebuffer(),an=new pg(me),Rt=new P_,Lt=new $_(me,kt,at,Rt,rn,qe,an),ln=new hg(le),oe=new gp(me),Ye=new Q0(me,oe),se=new dg(me,oe,an,Ye),Me=new gg(me,se,oe,Ye,an),fe=new mg(me,rn,Lt),Re=new tg(Rt),Xe=new I_(le,ln,kt,rn,Ye,Re),Ue=new K_(le,Rt),Ke=new D_,rt=new z_(kt),Qe=new K0(le,ln,at,Me,z,D),Ne=new V_(le,Me,rn),nt=new Q_(me,an,rn,at),Pe=new j0(me,kt,an),Ie=new fg(me,kt,an),an.programs=Xe.programs,le.capabilities=rn,le.extensions=kt,le.properties=Rt,le.renderLists=Ke,le.shadowMap=Ne,le.state=at,le.info=an}if(W!==wi)ne=new xg(W,h.width,h.height,P,x,v);let At=new Bd(le,me);this.xr=At,this.getContext=function(){return me},this.getContextAttributes=function(){return me.getContextAttributes()},this.forceContextLoss=function(){let re=kt.get("WEBGL_lose_context");if(re)re.loseContext()},this.forceContextRestore=function(){let re=kt.get("WEBGL_lose_context");if(re)re.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(re){if(re===void 0)return;Et=re,this.setSize(ct,Mt,!1)},this.getSize=function(re){return re.set(ct,Mt)},this.setSize=function(re,pe,Ae=!0){if(At.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ct=re,Mt=pe,h.width=Math.floor(re*Et),h.height=Math.floor(pe*Et),Ae===!0)h.style.width=re+"px",h.style.height=pe+"px";if(ne!==null)ne.setSize(h.width,h.height);this.setViewport(0,0,re,pe)},this.getDrawingBufferSize=function(re){return re.set(ct*Et,Mt*Et).floor()},this.setDrawingBufferSize=function(re,pe,Ae){ct=re,Mt=pe,Et=Ae,h.width=Math.floor(re*Ae),h.height=Math.floor(pe*Ae),this.setViewport(0,0,re,pe)},this.setEffects=function(re){if(W===wi){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(re){for(let pe=0;pe<re.length;pe++)if(re[pe].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}ne.setEffects(re||[])},this.getCurrentViewport=function(re){return re.copy(Ce)},this.getViewport=function(re){return re.copy(Ot)},this.setViewport=function(re,pe,Ae,Ee){if(re.isVector4)Ot.set(re.x,re.y,re.z,re.w);else Ot.set(re,pe,Ae,Ee);at.viewport(Ce.copy(Ot).multiplyScalar(Jt()).round())},this.getScissor=function(re){return re.copy(wt)},this.setScissor=function(re,pe,Ae,Ee){if(re.isVector4)wt.set(re.x,re.y,re.z,re.w);else wt.set(re,pe,Ae,Ee);at.scissor(Be.copy(wt).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(re){at.setScissorTest(ze=re)},this.setOpaqueSort=function(re){ht=re},this.setTransparentSort=function(re){Wt=re},this.getClearColor=function(re){return re.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(re=!0,pe=!0,Ae=!0){let Ee=0;if(re){let Te=!1;if(_e!==null){let it=_e.texture.format;Te=X.has(it)}if(Te){let it=_e.texture.type,xt=k.has(it),Ze=Qe.getClearColor(),dt=Qe.getClearAlpha(),{r:Tt,g:Dt,b:Gt}=Ze;if(xt)H[0]=Tt,H[1]=Dt,H[2]=Gt,H[3]=dt,me.clearBufferuiv(me.COLOR,0,H);else Y[0]=Tt,Y[1]=Dt,Y[2]=Gt,Y[3]=dt,me.clearBufferiv(me.COLOR,0,Y)}else Ee|=me.COLOR_BUFFER_BIT}if(pe)Ee|=me.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Ae)Ee|=me.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(Ee!==0)me.clear(Ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(re){re.setRenderer(this),he=re},this.dispose=function(){h.removeEventListener("webglcontextlost",pt,!1),h.removeEventListener("webglcontextrestored",It,!1),h.removeEventListener("webglcontextcreationerror",Pt,!1),Qe.dispose(),Ke.dispose(),rt.dispose(),Lt.dispose(),Rt.dispose(),ln.dispose(),Me.dispose(),se.dispose(),Ye.dispose(),nt.dispose(),Xe.dispose(),At.dispose(),At.removeEventListener("sessionstart",xi),At.removeEventListener("sessionend",cs),En.stop()};function pt(re){re.preventDefault(),uc("WebGLRenderer: Context Lost."),ue=!0}function It(){uc("WebGLRenderer: Context Restored."),ue=!1;let re=an.autoReset,pe=Ne.enabled,Ae=Ne.autoUpdate,Ee=Ne.needsUpdate,Te=Ne.type;Ct(),an.autoReset=re,Ne.enabled=pe,Ne.autoUpdate=Ae,Ne.needsUpdate=Ee,Ne.type=Te}function Pt(re){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",re.statusMessage)}function mt(re){let pe=re.target;pe.removeEventListener("dispose",mt),Vt(pe)}function Vt(re){Cn(re),Rt.remove(re)}function Cn(re){let pe=Rt.get(re).programs;if(pe!==void 0){if(pe.forEach(function(Ae){Xe.releaseProgram(Ae)}),re.isShaderMaterial)Xe.releaseShaderCache(re)}}this.renderBufferDirect=function(re,pe,Ae,Ee,Te,it){if(pe===null)pe=zt;let xt=Te.isMesh&&Te.matrixWorld.determinantAffine()<0,Ze=ds(re,pe,Ae,Ee,Te);at.setMaterial(Ee,xt);let dt=Ae.index,Tt=1;if(Ee.wireframe===!0){if(dt=se.getWireframeAttribute(Ae),dt===void 0)return;Tt=2}let Dt=Ae.drawRange,Gt=Ae.attributes.position,vt=Dt.start*Tt,Xt=(Dt.start+Dt.count)*Tt;if(it!==null)vt=Math.max(vt,it.start*Tt),Xt=Math.min(Xt,(it.start+it.count)*Tt);if(dt!==null)vt=Math.max(vt,0),Xt=Math.min(Xt,dt.count);else if(Gt!==void 0&&Gt!==null)vt=Math.max(vt,0),Xt=Math.min(Xt,Gt.count);let yn=Xt-vt;if(yn<0||yn===1/0)return;Ye.setup(Te,Ee,Ze,Ae,dt);let cn,un=Pe;if(dt!==null)cn=oe.get(dt),un=Ie,un.setIndex(cn);if(Te.isMesh)if(Ee.wireframe===!0)at.setLineWidth(Ee.wireframeLinewidth*Jt()),un.setMode(me.LINES);else un.setMode(me.TRIANGLES);else if(Te.isLine){let Sn=Ee.linewidth;if(Sn===void 0)Sn=1;if(at.setLineWidth(Sn*Jt()),Te.isLineSegments)un.setMode(me.LINES);else if(Te.isLineLoop)un.setMode(me.LINE_LOOP);else un.setMode(me.LINE_STRIP)}else if(Te.isPoints)un.setMode(me.POINTS);else if(Te.isSprite)un.setMode(me.TRIANGLES);if(Te.isBatchedMesh)if(!kt.get("WEBGL_multi_draw")){let{_multiDrawStarts:Sn,_multiDrawCounts:He,_multiDrawCount:Nn}=Te,on=dt?oe.get(dt).bytesPerElement:1,Vn=Rt.get(Ee).currentProgram.getUniforms();for(let Bn=0;Bn<Nn;Bn++)Vn.setValue(me,"_gl_DrawID",Bn),un.render(Sn[Bn]/on,He[Bn])}else un.renderMultiDraw(Te._multiDrawStarts,Te._multiDrawCounts,Te._multiDrawCount);else if(Te.isInstancedMesh)un.renderInstances(vt,yn,Te.count);else if(Ae.isInstancedBufferGeometry){let Sn=Ae._maxInstanceCount!==void 0?Ae._maxInstanceCount:1/0,He=Math.min(Ae.instanceCount,Sn);un.renderInstances(vt,yn,He)}else un.render(vt,yn)};function li(re,pe,Ae,Ee){if(he!==null&&re.isNodeMaterial)he.setObject(Ee,re);if($e===!0)Re.setState(re,Ae,!1);if(re.transparent===!0&&re.side===Oi&&re.forceSinglePass===!1)re.side=si,re.needsUpdate=!0,Yi(re,pe,Ee),re.side=Ti,re.needsUpdate=!0,Yi(re,pe,Ee),re.side=Oi;else Yi(re,pe,Ee)}this.compile=function(re,pe,Ae=null){if(Ae===null)Ae=re;if(he!==null)he.renderStart(re,pe,Ae);if(ie=rt.get(Ae),ie.init(pe),G.push(ie),Ae.traverseVisible(function(Te){if(Te.isLight&&Te.layers.test(pe.layers)){if(ie.pushLight(Te),Te.castShadow)ie.pushShadow(Te)}}),re!==Ae)re.traverseVisible(function(Te){if(Te.isLight&&Te.layers.test(pe.layers)){if(ie.pushLight(Te),Te.castShadow)ie.pushShadow(Te)}});if(ie.setupLights(),he!==null)he.updateLights(ie.state.lightsArray);if(ft=this.localClippingEnabled,$e=Re.init(this.clippingPlanes,ft),$e===!0)Re.setGlobalState(this.clippingPlanes,pe);if(he!==null)Ne.render(ie.state.shadowsArray,Ae,pe);let Ee=new Set;if(re.traverse(function(Te){if(!(Te.isMesh||Te.isPoints||Te.isLine||Te.isSprite))return;let it=Te.material;if(it)if(Array.isArray(it))for(let xt=0;xt<it.length;xt++){let Ze=it[xt];li(Ze,Ae,pe,Te),Ee.add(Ze)}else li(it,Ae,pe,Te),Ee.add(it)}),ie=G.pop(),he!==null)he.renderEnd();return Ee},this.compileAsync=function(re,pe,Ae=null){let Ee=this.compile(re,pe,Ae);return new Promise((Te)=>{function it(){if(Ee.forEach(function(xt){let dt=Rt.get(xt).currentProgram;if(dt===void 0||dt.isReady())Ee.delete(xt)}),Ee.size===0){Te(re);return}setTimeout(it,10)}if(kt.get("KHR_parallel_shader_compile")!==null)it();else setTimeout(it,10)})};let Vi=null;function As(re){if(Vi)Vi(re)}function xi(){En.stop()}function cs(){En.start()}let En=new Md;if(En.setAnimationLoop(As),typeof self<"u")En.setContext(self);this.setAnimationLoop=function(re){Vi=re,At.setAnimationLoop(re),re===null?En.stop():En.start()},At.addEventListener("sessionstart",xi),At.addEventListener("sessionend",cs),this.render=function(re,pe){if(pe!==void 0&&pe.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ue===!0)return;if(he!==null)he.renderStart(re,pe);let Ae=At.enabled===!0&&At.isPresenting===!0,Ee=ne!==null&&(_e===null||Ae)&&ne.begin(le,_e);if(re.matrixWorldAutoUpdate===!0)re.updateMatrixWorld();if(pe.parent===null&&pe.matrixWorldAutoUpdate===!0)pe.updateMatrixWorld();if(At.enabled===!0&&At.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)){if(At.cameraAutoUpdate===!0)At.updateCamera(pe);pe=At.getCamera()}if(re.isScene===!0)re.onBeforeRender(le,re,pe,_e);if(ie=rt.get(re,G.length),ie.init(pe),ie.state.textureUnits=Lt.getTextureUnits(),G.push(ie),tt.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),pe.isArrayCamera)ke.setFromArrayCamera(pe);else be.setFromProjectionMatrix(tt,hc,pe.reversedDepth);if(ft=this.localClippingEnabled,$e=Re.init(this.clippingPlanes,ft),V=Ke.get(re,ae.length),V.init(),ae.push(V),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let xt=le.xr.getDepthSensingMesh();if(xt!==null)Rs(xt,pe,-1/0,le.sortObjects)}if(Rs(re,pe,0,le.sortObjects),V.finish(),he!==null)he.updateLights(ie.state.lightsArray);if(le.sortObjects===!0)V.sort(ht,Wt);if(Nt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Nt)Qe.addToRenderList(V,re);if(this.info.autoReset===!0)this.info.reset();if($e===!0)Re.beginShadows();let Te=ie.state.shadowsArray;if(Ne.render(Te,re,pe),$e===!0)Re.endShadows();if((Ee&&ne.hasRenderPass())===!1){let xt=V.opaque,Ze=V.transmissive;if(ie.setupLights(),pe.isArrayCamera){let dt=pe.cameras;if(Ze.length>0)for(let Tt=0,Dt=dt.length;Tt<Dt;Tt++){let Gt=dt[Tt];Xi(xt,Ze,re,Gt)}if(Nt)Qe.render(re);for(let Tt=0,Dt=dt.length;Tt<Dt;Tt++){let Gt=dt[Tt];hs(V,re,Gt,Gt.viewport)}}else{if(Ze.length>0)Xi(xt,Ze,re,pe);if(Nt)Qe.render(re);hs(V,re,pe)}}if(_e!==null&&Se===0)Lt.updateMultisampleRenderTarget(_e),Lt.updateRenderTargetMipmap(_e);if(Ee)ne.end(le);if(re.isScene===!0)re.onAfterRender(le,re,pe);if(Ye.resetDefaultState(),Ge=-1,de=null,G.pop(),G.length>0){if(ie=G[G.length-1],Lt.setTextureUnits(ie.state.textureUnits),$e===!0)Re.setGlobalState(le.clippingPlanes,ie.state.camera)}else ie=null;if(ae.pop(),ae.length>0)V=ae[ae.length-1];else V=null;if(he!==null)he.renderEnd()};function Rs(re,pe,Ae,Ee){if(re.visible===!1)return;if(re.layers.test(pe.layers)){if(re.isGroup)Ae=re.renderOrder;else if(re.isLOD){if(re.autoUpdate===!0)re.update(pe)}else if(re.isLight){if(ie.pushLight(re),re.castShadow)ie.pushShadow(re)}else if(re.isSprite){let xt=pe.isArrayCamera?ke:be;if(!re.frustumCulled||re.intersectsFrustum(xt)){if(Ee)St.setFromMatrixPosition(re.matrixWorld).applyMatrix4(tt);let Ze=Me.update(re),dt=re.material;if(dt.visible)V.push(re,Ze,dt,Ae,St.z,null,pe)}}else if(re.isMesh||re.isLine||re.isPoints){let xt=pe.isArrayCamera?ke:be;if(!re.frustumCulled||re.intersectsFrustum(xt)){let Ze=Me.update(re),dt=re.material;if(Ee){if(re.boundingSphere!==void 0){if(re.boundingSphere===null)re.computeBoundingSphere();St.copy(re.boundingSphere.center)}else{if(Ze.boundingSphere===null)Ze.computeBoundingSphere();St.copy(Ze.boundingSphere.center)}St.applyMatrix4(re.matrixWorld).applyMatrix4(tt)}if(Array.isArray(dt)){let Tt=Ze.groups;for(let Dt=0,Gt=Tt.length;Dt<Gt;Dt++){let vt=Tt[Dt],Xt=dt[vt.materialIndex];if(Xt&&Xt.visible)V.push(re,Ze,Xt,Ae,St.z,vt,pe)}}else if(dt.visible)V.push(re,Ze,dt,Ae,St.z,null,pe)}}}let it=re.children;for(let xt=0,Ze=it.length;xt<Ze;xt++)Rs(it[xt],pe,Ae,Ee)}function hs(re,pe,Ae,Ee){let{opaque:Te,transmissive:it,transparent:xt}=re;if(ie.setupLightsView(Ae),$e===!0)Re.setGlobalState(le.clippingPlanes,Ae);if(Ee)at.viewport(Ce.copy(Ee));if(Te.length>0)$i(Te,pe,Ae);if(it.length>0)$i(it,pe,Ae);if(xt.length>0)$i(xt,pe,Ae);at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Xi(re,pe,Ae,Ee){if((Ae.isScene===!0?Ae.overrideMaterial:null)!==null)return;if(ie.state.transmissionRenderTarget[Ee.id]===void 0){let vt=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");ie.state.transmissionRenderTarget[Ee.id]=new di(1,1,{generateMipmaps:!0,type:vt?zi:wi,minFilter:ui,samples:Math.max(4,rn.samples),stencilBuffer:v,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tn.workingColorSpace})}let it=ie.state.transmissionRenderTarget[Ee.id],xt=Ee.viewport||Ce;it.setSize(xt.z*le.transmissionResolutionScale,xt.w*le.transmissionResolutionScale);let Ze=le.getRenderTarget(),dt=le.getActiveCubeFace(),Tt=le.getActiveMipmapLevel();if(le.setRenderTarget(it),le.getClearColor(De),Ve=le.getClearAlpha(),Ve<1)le.setClearColor(16777215,.5);if(le.clear(),Nt)Qe.render(Ae);let Dt=le.toneMapping;le.toneMapping=Bi;let Gt=Ee.viewport;if(Ee.viewport!==void 0)Ee.viewport=void 0;if(ie.setupLightsView(Ee),$e===!0)Re.setGlobalState(le.clippingPlanes,Ee);if($i(re,Ae,Ee),Lt.updateMultisampleRenderTarget(it),Lt.updateRenderTargetMipmap(it),kt.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Xt=0,yn=pe.length;Xt<yn;Xt++){let cn=pe[Xt],{object:un,geometry:Sn,material:He,group:Nn}=cn;if(He.side===Oi&&un.layers.test(Ee.layers)){let on=He.side;He.side=si,He.needsUpdate=!0,qi(un,Ae,Ee,Sn,He,Nn),He.side=on,He.needsUpdate=!0,vt=!0}}if(vt===!0)Lt.updateMultisampleRenderTarget(it),Lt.updateRenderTargetMipmap(it)}if(le.setRenderTarget(Ze,dt,Tt),le.setClearColor(De,Ve),Gt!==void 0)Ee.viewport=Gt;le.toneMapping=Dt}function $i(re,pe,Ae){let Ee=pe.isScene===!0?pe.overrideMaterial:null;for(let Te=0,it=re.length;Te<it;Te++){let xt=re[Te],{object:Ze,geometry:dt,group:Tt}=xt,Dt=xt.material;if(Dt.allowOverride===!0&&Ee!==null)Dt=Ee;if(Ze.layers.test(Ae.layers))qi(Ze,pe,Ae,dt,Dt,Tt)}}function qi(re,pe,Ae,Ee,Te,it){if(he!==null&&Te.isNodeMaterial)he.setObject(re,Te);if(re.onBeforeRender(le,pe,Ae,Ee,Te,it),re.modelViewMatrix.multiplyMatrices(Ae.matrixWorldInverse,re.matrixWorld),re.normalMatrix.getNormalMatrix(re.modelViewMatrix),Te.onBeforeRender(le,pe,Ae,Ee,re,it),Te.transparent===!0&&Te.side===Oi&&Te.forceSinglePass===!1)Te.side=si,Te.needsUpdate=!0,le.renderBufferDirect(Ae,pe,Ee,Te,re,it),Te.side=Ti,Te.needsUpdate=!0,le.renderBufferDirect(Ae,pe,Ee,Te,re,it),Te.side=Oi;else le.renderBufferDirect(Ae,pe,Ee,Te,re,it);re.onAfterRender(le,pe,Ae,Ee,Te,it)}function qs(re){let pe=0;for(let Ae of re)if(Ae.texture!==null)pe++;return pe}function Yi(re,pe,Ae){if(pe.isScene!==!0)pe=zt;let Ee=Rt.get(re),Te=ie.state.lights,it=ie.state.shadowsArray,xt=Te.state.version,Ze=Xe.getParameters(re,Te.state,it,pe,Ae,ie.state.lightProbeGridArray),dt=Xe.getProgramCacheKey(Ze),Tt=Ee.programs;Ee.environment=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?pe.environment:null,Ee.fog=pe.fog;let Dt=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap;if(Ee.envMap=ln.get(re.envMap||Ee.environment,Dt),Ee.envMapRotation=Ee.environment!==null&&re.envMap===null?pe.environmentRotation:re.envMapRotation,Tt===void 0)re.addEventListener("dispose",mt),Tt=new Map,Ee.programs=Tt,Ee.programVariants=new Map;let Gt=Tt.get(dt);if(Gt!==void 0){if(Ee.currentProgram===Gt&&Ee.lightsStateVersion===xt)return us(re,Ze),Gt}else{if(Ze.uniforms=Xe.getUniforms(re),he!==null&&re.isNodeMaterial)he.build(re,Ae,Ze);re.onBeforeCompile(Ze,le),Gt=Xe.acquireProgram(Ze,dt),Tt.set(dt,Gt),Ee.uniforms=Ze.uniforms}let vt=Ee.uniforms;if(!re.isShaderMaterial&&!re.isRawShaderMaterial||re.clipping===!0)vt.clippingPlanes=Re.uniform;if(us(re,Ze),Ee.needsLights=da(re),Ee.lightsStateVersion=xt,Ee.needsLights)vt.ambientLightColor.value=Te.state.ambient,vt.lightProbe.value=Te.state.probe,vt.sunLights.value=Te.state.sun,vt.sunLightShadows.value=Te.state.sunShadow,vt.directionalLights.value=Te.state.directional,vt.directionalLightShadows.value=Te.state.directionalShadow,vt.spotLights.value=Te.state.spot,vt.spotLightShadows.value=Te.state.spotShadow,vt.rectAreaLights.value=Te.state.rectArea,vt.ltc_1.value=Te.state.rectAreaLTC1,vt.ltc_2.value=Te.state.rectAreaLTC2,vt.pointLights.value=Te.state.point,vt.pointLightShadows.value=Te.state.pointShadow,vt.hemisphereLights.value=Te.state.hemi,vt.sunShadowMatrix.value=Te.state.sunShadowMatrix,vt.sunShadowCascade.value=Te.state.sunShadowCascade,vt.directionalShadowMatrix.value=Te.state.directionalShadowMatrix,vt.spotLightMatrix.value=Te.state.spotLightMatrix,vt.spotLightMap.value=Te.state.spotLightMap,vt.pointShadowMatrix.value=Te.state.pointShadowMatrix;return Ee.numLightProbeGrids=qs(ie.state.lightProbeGridArray),Ee.currentProgram=Gt,Ee.uniformsList=null,Gt}function ha(re,pe,Ae,Ee,Te){let it=Rt.get(re),xt=it.currentProgram.id+","+Ee+","+Te,Ze=it.programVariants.get(xt);if(Ze===void 0)Ze=Yi(re,pe,Ae),it.programVariants.set(xt,Ze);else it.currentProgram=Ze,it.uniformsList=null,it.outputColorSpace=Ee,it.toneMapping=Te;return Ze}function Ys(re){if(re.uniformsList===null){let pe=re.currentProgram.getUniforms();re.uniformsList=aa.seqWithValue(pe.seq,re.uniforms)}return re.uniformsList}function us(re,pe){let Ae=Rt.get(re);Ae.outputColorSpace=pe.outputColorSpace,Ae.batching=pe.batching,Ae.batchingColor=pe.batchingColor,Ae.instancing=pe.instancing,Ae.instancingColor=pe.instancingColor,Ae.instancingMorph=pe.instancingMorph,Ae.skinning=pe.skinning,Ae.morphTargets=pe.morphTargets,Ae.morphNormals=pe.morphNormals,Ae.morphColors=pe.morphColors,Ae.morphTargetsCount=pe.morphTargetsCount,Ae.numClippingPlanes=pe.numClippingPlanes,Ae.numIntersection=pe.numClipIntersection,Ae.vertexAlphas=pe.vertexAlphas,Ae.vertexTangents=pe.vertexTangents,Ae.toneMapping=pe.toneMapping}function ds(re,pe,Ae,Ee,Te){if(pe.isScene!==!0)pe=zt;Lt.resetTextureUnits();let it=pe.fog,xt=Ee.isMeshStandardMaterial||Ee.isMeshLambertMaterial||Ee.isMeshPhongMaterial?pe.environment:null,Ze=_e===null?le.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:tn.workingColorSpace,dt=Ee.isMeshStandardMaterial||Ee.isMeshLambertMaterial&&!Ee.envMap||Ee.isMeshPhongMaterial&&!Ee.envMap,Tt=ln.get(Ee.envMap||xt,dt),Dt=Ee.vertexColors===!0&&!!Ae.attributes.color&&Ae.attributes.color.itemSize===4,Gt=!!Ae.attributes.tangent&&(!!Ee.normalMap||Ee.anisotropy>0),vt=!!Ae.morphAttributes.position,Xt=!!Ae.morphAttributes.normal,yn=!!Ae.morphAttributes.color,cn=Bi;if(Ee.toneMapped){if(_e===null||_e.isXRRenderTarget===!0)cn=le.toneMapping}let un=Ae.morphAttributes.position||Ae.morphAttributes.normal||Ae.morphAttributes.color,Sn=un!==void 0?un.length:0,He=Rt.get(Ee),Nn=ie.state.lights;if($e===!0){if(ft===!0||re!==de){let mn=re===de&&Ee.id===Ge;Re.setState(Ee,re,mn)}}let on=!1,Vn=!1;if(Ee.version===He.__version){if(He.needsLights&&He.lightsStateVersion!==Nn.state.version)on=!0;else if(Te.isBatchedMesh&&He.batching===!1)on=!0;else if(!Te.isBatchedMesh&&He.batching===!0)on=!0;else if(Te.isBatchedMesh&&He.batchingColor===!0&&Te._colorsTexture===null)on=!0;else if(Te.isBatchedMesh&&He.batchingColor===!1&&Te._colorsTexture!==null)on=!0;else if(Te.isInstancedMesh&&He.instancing===!1)on=!0;else if(!Te.isInstancedMesh&&He.instancing===!0)on=!0;else if(Te.isSkinnedMesh&&He.skinning===!1)on=!0;else if(!Te.isSkinnedMesh&&He.skinning===!0)on=!0;else if(Te.isInstancedMesh&&He.instancingColor===!0&&Te.instanceColor===null)on=!0;else if(Te.isInstancedMesh&&He.instancingColor===!1&&Te.instanceColor!==null)on=!0;else if(Te.isInstancedMesh&&He.instancingMorph===!0&&Te.morphTexture===null)on=!0;else if(Te.isInstancedMesh&&He.instancingMorph===!1&&Te.morphTexture!==null)on=!0;else if(He.envMap!==Tt)on=!0;else if(Ee.fog===!0&&He.fog!==it)on=!0;else if(He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Re.numPlanes||He.numIntersection!==Re.numIntersection))on=!0;else if(He.vertexAlphas!==Dt)on=!0;else if(He.vertexTangents!==Gt)on=!0;else if(He.morphTargets!==vt)on=!0;else if(He.morphNormals!==Xt)on=!0;else if(He.morphColors!==yn)on=!0;else if(He.morphTargetsCount!==Sn)on=!0;else if(He.numLightProbeGrids!==qs(ie.state.lightProbeGridArray))on=!0;else if(He.outputColorSpace!==Ze||He.toneMapping!==cn)Vn=!0}else on=!0,He.__version=Ee.version;let Bn=He.currentProgram;if(on===!0||Vn===!0){if(Bn=Vn===!0?ha(Ee,pe,Te,Ze,cn):Yi(Ee,pe,Te),he&&Ee.isNodeMaterial)he.onUpdateProgram(Ee,Bn,He)}let Zs=!1,vi=!1,Pi=!1,Kt=Bn.getUniforms(),Ln=He.uniforms;if(at.useProgram(Bn.program))Zs=!0,vi=!0,Pi=!0;if(Ee.id!==Ge)Ge=Ee.id,vi=!0;if(Zs||de!==re){if(at.buffers.depth.getReversed()&&re.reversedDepth!==!0)re._reversedDepth=!0,re.updateProjectionMatrix();Kt.setValue(me,"projectionMatrix",re.projectionMatrix),Kt.setValue(me,"viewMatrix",re.matrixWorldInverse);let In=Kt.map.cameraPosition;if(In!==void 0)In.setValue(me,_t.setFromMatrixPosition(re.matrixWorld));if(rn.logarithmicDepthBuffer)Kt.setValue(me,"logDepthBufFC",2/(Math.log(re.far+1)/Math.LN2));if(Ee.isMeshPhongMaterial||Ee.isMeshToonMaterial||Ee.isMeshLambertMaterial||Ee.isMeshBasicMaterial||Ee.isMeshStandardMaterial||Ee.isShaderMaterial)Kt.setValue(me,"isOrthographic",re.isOrthographicCamera===!0);if(de!==re)de=re,vi=!0,Pi=!0}if(He.needsLights){if(Nn.state.sunShadowMap.length>0)Kt.setValue(me,"sunShadowMap",Nn.state.sunShadowMap,Lt);if(Nn.state.directionalShadowMap.length>0)Kt.setValue(me,"directionalShadowMap",Nn.state.directionalShadowMap,Lt);if(Nn.state.spotShadowMap.length>0)Kt.setValue(me,"spotShadowMap",Nn.state.spotShadowMap,Lt);if(Nn.state.pointShadowMap.length>0)Kt.setValue(me,"pointShadowMap",Nn.state.pointShadowMap,Lt)}if(Te.isSkinnedMesh){Kt.setOptional(me,Te,"bindMatrix"),Kt.setOptional(me,Te,"bindMatrixInverse");let mn=Te.skeleton;if(mn){if(mn.boneTexture===null)mn.computeBoneTexture();Kt.setValue(me,"boneTexture",mn.boneTexture,Lt)}}if(Te.isBatchedMesh){if(Kt.setOptional(me,Te,"batchingTexture"),Kt.setValue(me,"batchingTexture",Te._matricesTexture,Lt),Kt.setOptional(me,Te,"batchingIdTexture"),Kt.setValue(me,"batchingIdTexture",Te._indirectTexture,Lt),Kt.setOptional(me,Te,"batchingColorTexture"),Te._colorsTexture!==null)Kt.setValue(me,"batchingColorTexture",Te._colorsTexture,Lt)}let ii=Ae.morphAttributes;if(ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)fe.update(Te,Ae,Bn);if(vi||He.receiveShadow!==Te.receiveShadow)He.receiveShadow=Te.receiveShadow,Kt.setValue(me,"receiveShadow",Te.receiveShadow);if((Ee.isMeshStandardMaterial||Ee.isMeshLambertMaterial||Ee.isMeshPhongMaterial)&&Ee.envMap===null&&pe.environment!==null)Ln.envMapIntensity.value=pe.environmentIntensity;if(Ln.dfgLUT!==void 0)Ln.dfgLUT.value=ex();if(vi){if(Kt.setValue(me,"toneMappingExposure",le.toneMappingExposure),He.needsLights)ua(Ln,Pi);if(it&&Ee.fog===!0)Ue.refreshFogUniforms(Ln,it);if(Ue.refreshMaterialUniforms(Ln,Ee,Et,Mt,ie.state.transmissionRenderTarget[re.id]),He.needsLights&&He.numLightProbeGrids>0){let mn=q,In=0;for(let gn of ie.state.lightProbeGridArray){if(gn.texture===null)continue;mn.textures[In]=gn.texture,mn.min[In]=gn.boundingBox.min,mn.max[In]=gn.boundingBox.max,mn.resolution[In]=gn.resolution,In++}for(let gn in mn)mn[gn].length=In;Ln.probesSH.value=mn.textures,Ln.probesMin.value=mn.min,Ln.probesMax.value=mn.max,Ln.probesResolution.value=mn.resolution}aa.upload(me,Ys(He),Ln,Lt)}if(Ee.isShaderMaterial&&Ee.uniformsNeedUpdate===!0)aa.upload(me,Ys(He),Ln,Lt),Ee.uniformsNeedUpdate=!1;if(Ee.isSpriteMaterial)Kt.setValue(me,"center",Te.center);if(Kt.setValue(me,"modelViewMatrix",Te.modelViewMatrix),Kt.setValue(me,"normalMatrix",Te.normalMatrix),Kt.setValue(me,"modelMatrix",Te.matrixWorld),Ee.uniformsGroups!==void 0){let mn=Ee.uniformsGroups;for(let In=0,gn=mn.length;In<gn;In++){let Cr=mn[In];nt.update(Cr,Bn),nt.bind(Cr,Bn)}}return Bn}function ua(re,pe){re.ambientLightColor.needsUpdate=pe,re.lightProbe.needsUpdate=pe,re.sunLights.needsUpdate=pe,re.sunLightShadows.needsUpdate=pe,re.directionalLights.needsUpdate=pe,re.directionalLightShadows.needsUpdate=pe,re.pointLights.needsUpdate=pe,re.pointLightShadows.needsUpdate=pe,re.spotLights.needsUpdate=pe,re.spotLightShadows.needsUpdate=pe,re.rectAreaLights.needsUpdate=pe,re.hemisphereLights.needsUpdate=pe}function da(re){return re.isMeshLambertMaterial||re.isMeshToonMaterial||re.isMeshPhongMaterial||re.isMeshStandardMaterial||re.isShadowMaterial||re.isShaderMaterial&&re.lights===!0}this.getActiveCubeFace=function(){return ve},this.getActiveMipmapLevel=function(){return Se},this.getRenderTarget=function(){return _e},this.setRenderTargetTextures=function(re,pe,Ae){let Ee=Rt.get(re);if(Ee.__autoAllocateDepthBuffer=re.resolveDepthBuffer===!1,Ee.__autoAllocateDepthBuffer===!1)Ee.__useRenderToTexture=!1;Rt.get(re.texture).__webglTexture=pe,Rt.get(re.depthTexture).__webglTexture=Ee.__autoAllocateDepthBuffer?void 0:Ae,Ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(re,pe){let Ae=Rt.get(re);Ae.__webglFramebuffer=pe,Ae.__useDefaultFramebuffer=pe===void 0},this.setRenderTarget=function(re,pe=0,Ae=0){_e=re,ve=pe,Se=Ae;let Ee=null,Te=!1,it=!1;if(re){let Ze=Rt.get(re);if(Ze.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(me.FRAMEBUFFER,Ze.__webglFramebuffer),Ce.copy(re.viewport),Be.copy(re.scissor),lt=re.scissorTest,at.viewport(Ce),at.scissor(Be),at.setScissorTest(lt),Ge=-1;return}else if(Ze.__webglFramebuffer===void 0)Lt.setupRenderTarget(re);else if(Ze.__hasExternalTextures)Lt.rebindTextures(re,Rt.get(re.texture).__webglTexture,Rt.get(re.depthTexture).__webglTexture);else if(re.depthBuffer){let Dt=re.depthTexture;if(Ze.__boundDepthTexture!==Dt){if(Dt!==null&&Rt.has(Dt)&&(re.width!==Dt.image.width||re.height!==Dt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(re)}}let dt=re.texture;if(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)it=!0;let Tt=Rt.get(re).__webglFramebuffer;if(re.isWebGLCubeRenderTarget){if(Array.isArray(Tt[pe]))Ee=Tt[pe][Ae];else Ee=Tt[pe];Te=!0}else if(re.samples>0&&Lt.useMultisampledRTT(re)===!1)Ee=Rt.get(re).__webglMultisampledFramebuffer;else if(Array.isArray(Tt))Ee=Tt[Ae];else Ee=Tt;Ce.copy(re.viewport),Be.copy(re.scissor),lt=re.scissorTest}else Ce.copy(Ot).multiplyScalar(Et).floor(),Be.copy(wt).multiplyScalar(Et).floor(),lt=ze;if(Ae!==0)Ee=xe;if(at.bindFramebuffer(me.FRAMEBUFFER,Ee))at.drawBuffers(re,Ee);if(at.viewport(Ce),at.scissor(Be),at.setScissorTest(lt),Te){let Ze=Rt.get(re.texture);me.framebufferTexture2D(me.FRAMEBUFFER,me.COLOR_ATTACHMENT0,me.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ze.__webglTexture,Ae)}else if(it){let Ze=pe;for(let dt=0;dt<re.textures.length;dt++){let Tt=Rt.get(re.textures[dt]);me.framebufferTextureLayer(me.FRAMEBUFFER,me.COLOR_ATTACHMENT0+dt,Tt.__webglTexture,Ae,Ze)}}else if(re!==null&&Ae!==0){let Ze=Rt.get(re.texture);me.framebufferTexture2D(me.FRAMEBUFFER,me.COLOR_ATTACHMENT0,me.TEXTURE_2D,Ze.__webglTexture,Ae)}Ge=-1};function Zi(re){let pe=Rt.get(re);if(pe.__readFormat!==re.format||pe.__readType!==re.type)pe.__readFormat=re.format,pe.__readType=re.type,pe.__formatReadable=rn.textureFormatReadable(re.format),pe.__typeReadable=rn.textureTypeReadable(re.type);return pe}if(this.readRenderTargetPixels=function(re,pe,Ae,Ee,Te,it,xt,Ze=0){if(!(re&&re.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Rt.get(re).__webglFramebuffer;if(re.isWebGLCubeRenderTarget&&xt!==void 0){if(dt=dt[xt],Array.isArray(dt))dt=dt[0]}if(dt){at.bindFramebuffer(me.FRAMEBUFFER,dt);try{let Tt=re.textures[Ze],{format:Dt,type:Gt}=Tt;if(re.textures.length>1)me.readBuffer(me.COLOR_ATTACHMENT0+Ze);let vt=Zi(Tt);if(vt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(pe>=0&&pe<=re.width-Ee&&(Ae>=0&&Ae<=re.height-Te))me.readPixels(pe,Ae,Ee,Te,qe.convert(Dt),qe.convert(Gt),it)}finally{let Tt=_e!==null?Rt.get(_e).__webglFramebuffer:null;at.bindFramebuffer(me.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(re,pe,Ae,Ee,Te,it,xt,Ze=0){if(!(re&&re.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Rt.get(re).__webglFramebuffer;if(re.isWebGLCubeRenderTarget&&xt!==void 0){if(dt=dt[xt],Array.isArray(dt))dt=dt[0]}if(dt)if(pe>=0&&pe<=re.width-Ee&&(Ae>=0&&Ae<=re.height-Te)){at.bindFramebuffer(me.FRAMEBUFFER,dt);let Tt=re.textures[Ze],{format:Dt,type:Gt}=Tt;if(re.textures.length>1)me.readBuffer(me.COLOR_ATTACHMENT0+Ze);let vt=Zi(Tt);if(vt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=me.createBuffer();me.bindBuffer(me.PIXEL_PACK_BUFFER,Xt),me.bufferData(me.PIXEL_PACK_BUFFER,it.byteLength,me.STREAM_READ),me.readPixels(pe,Ae,Ee,Te,qe.convert(Dt),qe.convert(Gt),0),me.bindBuffer(me.PIXEL_PACK_BUFFER,null);let yn=_e!==null?Rt.get(_e).__webglFramebuffer:null;at.bindFramebuffer(me.FRAMEBUFFER,yn);let cn=me.fenceSync(me.SYNC_GPU_COMMANDS_COMPLETE,0);return me.flush(),await zu(me,cn,4),me.bindBuffer(me.PIXEL_PACK_BUFFER,Xt),me.getBufferSubData(me.PIXEL_PACK_BUFFER,0,it),me.bindBuffer(me.PIXEL_PACK_BUFFER,null),me.deleteBuffer(Xt),me.deleteSync(cn),it}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(re,pe=null,Ae=0){let Ee=Math.pow(2,-Ae),Te=Math.floor(re.image.width*Ee),it=Math.floor(re.image.height*Ee),xt=pe!==null?pe.x:0,Ze=pe!==null?pe.y:0;Lt.setTexture2D(re,0),me.copyTexSubImage2D(me.TEXTURE_2D,Ae,0,0,xt,Ze,Te,it),at.unbindTexture()},this.copyTextureToTexture=function(re,pe,Ae=null,Ee=null,Te=0,it=0){let xt,Ze,dt,Tt,Dt,Gt,vt,Xt,yn,cn=re.isCompressedTexture?re.mipmaps[it]:re.image;if(Ae!==null)xt=Ae.max.x-Ae.min.x,Ze=Ae.max.y-Ae.min.y,dt=Ae.isBox3?Ae.max.z-Ae.min.z:1,Tt=Ae.min.x,Dt=Ae.min.y,Gt=Ae.isBox3?Ae.min.z:0;else{let Kt=Math.pow(2,-Te);if(xt=Math.floor(cn.width*Kt),Ze=Math.floor(cn.height*Kt),re.isDataArrayTexture)dt=cn.depth;else if(re.isData3DTexture)dt=Math.floor(cn.depth*Kt);else dt=1;Tt=0,Dt=0,Gt=0}if(Ee!==null)vt=Ee.x,Xt=Ee.y,yn=Ee.z;else vt=0,Xt=0,yn=0;let un=qe.convert(pe.format),Sn=qe.convert(pe.type),He;if(pe.isData3DTexture)Lt.setTexture3D(pe,0),He=me.TEXTURE_3D;else if(pe.isDataArrayTexture||pe.isCompressedArrayTexture)Lt.setTexture2DArray(pe,0),He=me.TEXTURE_2D_ARRAY;else Lt.setTexture2D(pe,0),He=me.TEXTURE_2D;at.activeTexture(me.TEXTURE0),at.pixelStorei(me.UNPACK_FLIP_Y_WEBGL,pe.flipY),at.pixelStorei(me.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),at.pixelStorei(me.UNPACK_ALIGNMENT,pe.unpackAlignment);let Nn=at.getParameter(me.UNPACK_ROW_LENGTH),on=at.getParameter(me.UNPACK_IMAGE_HEIGHT),Vn=at.getParameter(me.UNPACK_SKIP_PIXELS),Bn=at.getParameter(me.UNPACK_SKIP_ROWS),Zs=at.getParameter(me.UNPACK_SKIP_IMAGES);at.pixelStorei(me.UNPACK_ROW_LENGTH,cn.width),at.pixelStorei(me.UNPACK_IMAGE_HEIGHT,cn.height),at.pixelStorei(me.UNPACK_SKIP_PIXELS,Tt),at.pixelStorei(me.UNPACK_SKIP_ROWS,Dt),at.pixelStorei(me.UNPACK_SKIP_IMAGES,Gt);let vi=re.isDataArrayTexture||re.isData3DTexture,Pi=pe.isDataArrayTexture||pe.isData3DTexture;if(re.isDepthTexture){let Kt=Rt.get(re),Ln=Rt.get(pe),ii=Rt.get(Kt.__renderTarget),mn=Rt.get(Ln.__renderTarget);at.bindFramebuffer(me.READ_FRAMEBUFFER,ii.__webglFramebuffer),at.bindFramebuffer(me.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let In=0;In<dt;In++){if(vi)me.framebufferTextureLayer(me.READ_FRAMEBUFFER,me.COLOR_ATTACHMENT0,Rt.get(re).__webglTexture,Te,Gt+In),me.framebufferTextureLayer(me.DRAW_FRAMEBUFFER,me.COLOR_ATTACHMENT0,Rt.get(pe).__webglTexture,it,yn+In);me.blitFramebuffer(Tt,Dt,Tt+xt,Dt+Ze,vt,Xt,vt+xt,Xt+Ze,me.DEPTH_BUFFER_BIT,me.NEAREST)}at.bindFramebuffer(me.READ_FRAMEBUFFER,null),at.bindFramebuffer(me.DRAW_FRAMEBUFFER,null)}else if(Te!==0||re.isRenderTargetTexture||Rt.has(re)){let Kt=Rt.get(re),Ln=Rt.get(pe);at.bindFramebuffer(me.READ_FRAMEBUFFER,we),at.bindFramebuffer(me.DRAW_FRAMEBUFFER,ce);for(let ii=0;ii<dt;ii++){if(vi)me.framebufferTextureLayer(me.READ_FRAMEBUFFER,me.COLOR_ATTACHMENT0,Kt.__webglTexture,Te,Gt+ii);else me.framebufferTexture2D(me.READ_FRAMEBUFFER,me.COLOR_ATTACHMENT0,me.TEXTURE_2D,Kt.__webglTexture,Te);if(Pi)me.framebufferTextureLayer(me.DRAW_FRAMEBUFFER,me.COLOR_ATTACHMENT0,Ln.__webglTexture,it,yn+ii);else me.framebufferTexture2D(me.DRAW_FRAMEBUFFER,me.COLOR_ATTACHMENT0,me.TEXTURE_2D,Ln.__webglTexture,it);if(Te!==0)me.blitFramebuffer(Tt,Dt,Tt+xt,Dt+Ze,vt,Xt,vt+xt,Xt+Ze,me.COLOR_BUFFER_BIT,me.NEAREST);else if(Pi)me.copyTexSubImage3D(He,it,vt,Xt,yn+ii,Tt,Dt,xt,Ze);else me.copyTexSubImage2D(He,it,vt,Xt,Tt,Dt,xt,Ze)}at.bindFramebuffer(me.READ_FRAMEBUFFER,null),at.bindFramebuffer(me.DRAW_FRAMEBUFFER,null)}else if(Pi)if(re.isDataTexture||re.isData3DTexture)me.texSubImage3D(He,it,vt,Xt,yn,xt,Ze,dt,un,Sn,cn.data);else if(pe.isCompressedArrayTexture)me.compressedTexSubImage3D(He,it,vt,Xt,yn,xt,Ze,dt,un,cn.data);else me.texSubImage3D(He,it,vt,Xt,yn,xt,Ze,dt,un,Sn,cn);else if(re.isDataTexture)me.texSubImage2D(me.TEXTURE_2D,it,vt,Xt,xt,Ze,un,Sn,cn.data);else if(re.isCompressedTexture)me.compressedTexSubImage2D(me.TEXTURE_2D,it,vt,Xt,cn.width,cn.height,un,cn.data);else me.texSubImage2D(me.TEXTURE_2D,it,vt,Xt,xt,Ze,un,Sn,cn);if(at.pixelStorei(me.UNPACK_ROW_LENGTH,Nn),at.pixelStorei(me.UNPACK_IMAGE_HEIGHT,on),at.pixelStorei(me.UNPACK_SKIP_PIXELS,Vn),at.pixelStorei(me.UNPACK_SKIP_ROWS,Bn),at.pixelStorei(me.UNPACK_SKIP_IMAGES,Zs),it===0&&pe.generateMipmaps===!0&&pe.mipmapsAutoUpdate===!0)me.generateMipmap(He);at.unbindTexture()},this.initRenderTarget=function(re){if(Rt.get(re).__webglFramebuffer===void 0)Lt.setupRenderTarget(re)},this.initTexture=function(re){if(re.isCubeTexture)Lt.setTextureCube(re,0);else if(re.isData3DTexture)Lt.setTexture3D(re,0);else if(re.isDataArrayTexture||re.isCompressedArrayTexture)Lt.setTexture2DArray(re,0);else Lt.setTexture2D(re,0);at.unbindTexture()},this.resetState=function(){ve=0,Se=0,_e=null,at.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(o){this._outputColorSpace=o;let h=this.getContext();h.drawingBufferColorSpace=tn._getDrawingBufferColorSpace(o),h.unpackColorSpace=tn._getUnpackColorSpace()}}var Jn=Math.PI*2;function Ts(o,h,d){let x=Math.imul(o,374761393)+Math.imul(h,668265263)+Math.imul(d,1442695041);return x=Math.imul(x^x>>>13|0,1274126177),((x^x>>>16)>>>0)/4294967296}function Yc(o,h,d){let x=r((d-o)/(h-o),0,1);return x*x*(3-2*x)}function Xs(o){let h=document.createElement("canvas");h.width=h.height=o;let d=h.getContext("2d");if(!d)throw Error("2D canvas context unavailable");return{canvas:h,ctx:d}}function $s(o,h,d){let x=new vr(o);return x.colorSpace=h,x.wrapS=x.wrapT=d?Ha:vs,x.generateMipmaps=!0,x.minFilter=ui,x.magFilter=Yn,x.needsUpdate=!0,x}function kd(o,h,d,x,v,S,P,D){let N=(D?S===0?x-1:S-1:Math.max(0,S-1))*x,F=S*x,U=(D?S===x-1?0:S+1:Math.min(x-1,S+1))*x,O=D?v===0?x-1:v-1:Math.max(0,v-1),B=D?v===x-1?0:v+1:Math.min(x-1,v+1),z=(d[N+O]+2*d[F+O]+d[U+O]-(d[N+B]+2*d[F+B]+d[U+B]))*P,W=(d[U+O]+2*d[U+v]+d[U+B]-(d[N+O]+2*d[N+v]+d[N+B]))*P,X=1/Math.hypot(z,W,1);o[h]=Math.round((z*X*.5+.5)*255),o[h+1]=Math.round((W*X*.5+.5)*255),o[h+2]=Math.round((X*.5+.5)*255),o[h+3]=255}function Hd(){let x=new Float32Array(1764),v=new Float32Array(1764),S=new Float32Array(1764),P=new Float32Array(1764);for(let Y=0;Y<42;Y++)for(let q=0;q<42;q++){let V=Y*42+q;x[V]=.16+.68*Ts(q,Y,11),v[V]=.16+.68*Ts(q,Y,29),S[V]=.86+.14*Ts(q,Y,53),P[V]=Ts(q,Y,89)-.5}let D=new Float32Array(262144),N=new Float32Array(262144);for(let Y=0;Y<512;Y++){let q=Y/512;for(let V=0;V<512;V++){let ie=V/512,ae=ie+.0075*Math.sin(q*Jn*3)+.0045*Math.cos(ie*Jn*5+q*Jn*2),G=q+.0075*Math.cos(ie*Jn*3)+.0045*Math.sin(q*Jn*5-ie*Jn*2);ae-=Math.floor(ae),G-=Math.floor(G);let ne=ae*42,le=G*42,ue=Math.floor(ne),he=Math.floor(le),xe=1e9,we=1e9,ce=0;for(let de=-1;de<=1;de++){let Ce=((he+de)%42+42)%42*42;for(let Be=-1;Be<=1;Be++){let lt=Ce+((ue+Be)%42+42)%42,De=ue+Be+x[lt]-ne,Ve=he+de+v[lt]-le,ct=De*De+Ve*Ve;if(ct<xe)we=xe,xe=ct,ce=lt;else if(ct<we)we=ct}}let ve=.24+.76*Math.pow(Yc(.01,.42,Math.sqrt(we)-Math.sqrt(xe)),.72),Se=(Ts(V,Y,137)-.5)*.04,_e=Math.sin(ie*Jn*23+q*Jn*13)*Math.cos(q*Jn*19-ie*Jn*11)*.02,Ge=Y*512+V;D[Ge]=r(ve*S[ce]+Se+_e,0,1),N[Ge]=P[ce]}}let F=Xs(512),U=Xs(512),O=Xs(512),B=F.ctx.createImageData(512,512),z=U.ctx.createImageData(512,512),W=O.ctx.createImageData(512,512);for(let Y=0;Y<512;Y++)for(let q=0;q<512;q++){let V=Y*512+q,ie=V*4,ae=D[V],G=N[V];B.data[ie]=r(Math.round(43+ae*25+G*4),0,255),B.data[ie+1]=r(Math.round(58+ae*29+G*5),0,255),B.data[ie+2]=r(Math.round(117+ae*45+G*8),0,255),B.data[ie+3]=255,kd(z.data,ie,D,512,q,Y,1.35,!0);let ne=Math.round(r(.84-ae*.22-G*.02,.58,.88)*255);W.data[ie]=W.data[ie+1]=W.data[ie+2]=ne,W.data[ie+3]=255}F.ctx.putImageData(B,0,0),U.ctx.putImageData(z,0,0),O.ctx.putImageData(W,0,0);let X=$s(F.canvas,ki,!0),k=$s(U.canvas,ei,!0),H=$s(O.canvas,ei,!0);return{colorMap:X,normalMap:k,roughnessMap:H,dispose:()=>{X.dispose(),k.dispose(),H.dispose()}}}function Gd(){let{canvas:d,ctx:x}=Xs(256),v=x.createImageData(256,256),S=new Float32Array(1024);for(let P=0;P<32;P++)for(let D=0;D<32;D++)S[P*32+D]=Ts(D,P,211);for(let P=0;P<256;P++){let D=P/256,N=D*32,F=Math.floor(N)%32,U=(F+1)%32,O=N-Math.floor(N),B=O*O*(3-2*O);for(let z=0;z<256;z++){let W=z/256,X=W*32,k=Math.floor(X)%32,H=(k+1)%32,Y=X-Math.floor(X),q=Y*Y*(3-2*Y),V=S[F*32+k],ie=S[F*32+H],ae=S[U*32+k],G=S[U*32+H],ne=(V+(ie-V)*q)*(1-B)+(ae+(G-ae)*q)*B-.5,le=Math.sin(W*Jn*14+D*Jn*3)*.015+Math.cos(D*Jn*19-W*Jn*5)*.012,ue=Math.round(r(.86+ne*.1+(Ts(z,P,307)-.5)*.065+le,.76,.95)*255),he=(P*256+z)*4;v.data[he]=v.data[he+1]=v.data[he+2]=ue,v.data[he+3]=255}}return x.putImageData(v,0,0),$s(d,ei,!0)}function Wd(){let S=new Float32Array(65536),P=new Float32Array(65536);for(let q=0;q<256;q++){let V=q-128;for(let ie=0;ie<256;ie++){let ae=ie-128,G=Math.hypot(ae,V),ne=Math.atan2(V,ae),le=117.5+6.2*Math.cos(36*ne)-G,ue=Yc(-1.1,1.1,le),he=q*256+ie;if(P[he]=ue,ue<=0)continue;let xe=.42*Yc(0,7.5,le),we=.34*Math.exp(-(((G-98)/2.2)**2)),ce=.32*(.35+.65*(.5+.5*Math.cos(48*ne)))*Math.exp(-(((G-89)/2.5)**2)),ve=.28*Math.exp(-(((G-79)/2)**2)),Se=G<78?.028*Math.sin(ne*54+G*.25)+.018*Math.cos(ne*88-G*.18):0;S[he]=r(.22+xe+we+ce+ve+Se,0,1)}}let D=Xs(256),N=D.ctx;N.save(),N.beginPath();for(let q=0;q<=288;q++){let V=q/288*Jn,ie=117.5+6.2*Math.cos(36*V),ae=128+ie*Math.cos(V),G=128+ie*Math.sin(V);if(q===0)N.moveTo(ae,G);else N.lineTo(ae,G)}N.closePath(),N.clip();let F=N.createLinearGradient(16,16,240,240);[[0,"#F9E79F"],[.26,"#D9AC42"],[.5,"#FFF5C8"],[.76,"#B58522"],[1,"#E7C160"]].forEach(([q,V])=>F.addColorStop(q,V)),N.fillStyle=F,N.fillRect(0,0,256,256);let U=N.createRadialGradient(102,98,8,128,128,134);[[0,"rgba(255,250,224,0.72)"],[.42,"rgba(235,198,98,0.28)"],[.82,"rgba(176,128,32,0.45)"],[1,"rgba(118,82,16,0.68)"]].forEach(([q,V])=>U.addColorStop(q,V)),N.fillStyle=U,N.fillRect(0,0,256,256);let O=(q,V,ie,ae=[])=>{N.save(),N.setLineDash(ae),N.strokeStyle=V,N.lineWidth=ie,N.beginPath(),N.arc(128,128,q,0,Jn),N.stroke(),N.restore()};O(98,"rgba(116,80,16,0.56)",2.4),O(89,"rgba(255,248,212,0.9)",2.2,[3.6,5.2]),O(79,"rgba(130,92,20,0.54)",2),N.textAlign="center",N.textBaseline="middle";for(let[q,V,ie,ae,G]of[["ACTIVE",'700 20px "JetBrains Mono", monospace',104,1.4,"rgba(255,246,204,0.78)"],["12 YRS",'700 49px "Oswald", sans-serif',147,1.6,"rgba(255,246,204,0.82)"]])N.font=V,N.fillStyle=G,N.fillText(q,128,ie+ae),N.fillStyle="#3E2B07",N.fillText(q,128,ie);N.restore();let B=Xs(256),z=Xs(256),W=B.ctx.createImageData(256,256),X=z.ctx.createImageData(256,256);for(let q=0;q<256;q++){let V=q-128;for(let ie=0;ie<256;ie++){let ae=q*256+ie,G=ae*4;if(P[ae]<.05){W.data[G]=128,W.data[G+1]=128,W.data[G+2]=255,W.data[G+3]=255,X.data[G]=X.data[G+1]=X.data[G+2]=82,X.data[G+3]=255;continue}kd(W.data,G,S,256,ie,q,2.35,!1);let ne=ie-128,le=Math.hypot(ne,V),ue=Math.atan2(V,ne),he=Math.sin(ue*44+le*.2)*.025+(Ts(ie,q,419)-.5)*.03,xe=Math.round(r((le>94?.2:le>83?.24:.32)+he,.14,.45)*255);X.data[G]=X.data[G+1]=X.data[G+2]=xe,X.data[G+3]=255}}B.ctx.putImageData(W,0,0),z.ctx.putImageData(X,0,0);let k=$s(D.canvas,ki,!1),H=$s(B.canvas,ei,!1),Y=$s(z.canvas,ei,!1);return{colorMap:k,normalMap:H,roughnessMap:Y,dispose:()=>{k.dispose(),H.dispose(),Y.dispose()}}}var Je=1024,ot=1432,Kd=Math.PI*2,hn='"Oswald", "PingFang SC", "Noto Sans SC", sans-serif',jt='"Newsreader", "Songti SC", "Noto Serif SC", Georgia, serif',Fe='"JetBrains Mono", "PingFang SC", monospace',sn='"PingFang SC", "Noto Sans SC", -apple-system, sans-serif',Zc='"Caveat", "Songti SC", cursive',Mn="#F1EFE7",Gn="#171717",Yt="#4C5BE5",ws="#EA7773",Ri="#F1D262",To="#93DFC3",Ii=(o=Je,h=ot)=>{let d=document.createElement("canvas");d.width=o,d.height=h;let x=d.getContext("2d");if(!x)throw Error("2D canvas context unavailable");return{canvas:d,ctx:x}},tx=(o,h,d=ki)=>{let x=new vr(o);return x.colorSpace=d,x.anisotropy=Math.max(1,h),x.generateMipmaps=!0,x.minFilter=ui,x.magFilter=Yn,x.needsUpdate=!0,x},xn=(o,h,d,x,v,S,P)=>({id:o,uMin:h/Je,uMax:(h+x)/Je,vMin:1-(d+v)/ot,vMax:1-d/ot,kind:S,...P}),Ci=(o,h)=>{let d=Math.sin(o*127.1+h*311.7)*43758.5453;return d-Math.floor(d)};function Jc(o,h,d,x,v,S){let P=Math.min(S,x/2,v/2);o.beginPath(),o.moveTo(h+P,d),o.arcTo(h+x,d,h+x,d+v,P),o.arcTo(h+x,d+v,h,d+v,P),o.arcTo(h,d+v,h,d,P),o.arcTo(h,d,h+x,d,P),o.closePath()}function Bt(o,h,d,x,v,S,P,D,N=2,F){if(o.save(),F)o.setLineDash(F);if(Jc(o,h,d,x,v,S),P)o.fillStyle=P,o.fill();if(D)o.strokeStyle=D,o.lineWidth=N,o.stroke();o.restore()}function nn(o,h,d,x,v,S,P=2,D){if(o.save(),D)o.setLineDash(D);o.strokeStyle=S,o.lineWidth=P,o.beginPath(),o.moveTo(h,d),o.lineTo(x,v),o.stroke(),o.restore()}function Zt(o,h,d,x,v,S,P=2,D){if(o.save(),D)o.setLineDash(D);if(o.beginPath(),o.arc(h,d,x,0,Kd),v)o.fillStyle=v,o.fill();if(S)o.strokeStyle=S,o.lineWidth=P,o.stroke();o.restore()}function ti(o,h,d,x,v,S){let P=o.createLinearGradient(h,d,x,v);return S.forEach(([D,N])=>P.addColorStop(D,N)),P}function wo(o,h,d,x,v,S,P,D){let N=o.createRadialGradient(h,d,x,v,S,P);return D.forEach(([F,U])=>N.addColorStop(F,U)),N}function ge(o,h,d,x,v,S,P="left",D="top",N=0,F){o.font=v,o.fillStyle=S,o.textAlign=P,o.textBaseline=D;let U=h;if(F!==void 0&&o.measureText(U).width>F){while(U.length>1&&o.measureText(`${U}…`).width>F)U=U.slice(0,-1);U=`${U}…`}if(!N||U.length<=1){o.fillText(U,d,x);return}let O=Array.from(U),B=O.map((X)=>o.measureText(X).width),z=B.reduce((X,k)=>X+k,0)+N*(O.length-1),W=P==="center"?d-z/2:P==="right"?d-z:d;o.textAlign="left",O.forEach((X,k)=>{o.fillText(X,W,x),W+=B[k]+N}),o.textAlign=P}function oi(o,h,d,x){let v=[],S="";for(let P of Array.from(h)){let D=S+P;if(o.measureText(D).width>d&&S.length>0){let N=S.lastIndexOf(" ");if(N>S.length*.45&&/[A-Za-z0-9]/.test(P))v.push(S.slice(0,N).trimEnd()),S=S.slice(N+1)+P;else v.push(S.trimEnd()),S=P===" "?"":P;if(v.length>=x)break}else S=D}if(v.length<x&&S)v.push(S.trimEnd());else if(v.length===x&&S)v[x-1]=v[x-1].length>1?`${v[x-1].slice(0,-1)}…`:v[x-1];return v}function Vd(o,h,d,x,v){let S=x/T.reduce((D,N)=>D+N+.9,0),P=h;o.fillStyle="rgba(27,25,23,0.8)",T.forEach((D,N)=>{if(N%2===0)o.fillRect(P,d,D*S,v);P+=(D+.9)*S})}function nx(){let{canvas:h,ctx:d}=Ii(256,256),x=d.createImageData(256,256);for(let v=0;v<256;v++)for(let S=0;S<256;S++){let P=r(Math.round(128+(Ci(S,v)-.5)*44+Math.sin(S*.24+v*.05)*6),0,255),D=(v*256+S)*4;x.data[D]=P,x.data[D+1]=P-2,x.data[D+2]=P-6,x.data[D+3]=28}return d.putImageData(x,0,0),h}function ix(){let{canvas:d,ctx:x}=Ii(128,128),v=x.createImageData(128,128),S=new Float32Array(784),P=new Float32Array(784);for(let D=0;D<28;D++)for(let N=0;N<28;N++){let F=D*28+N;S[F]=.18+.64*Ci(N*3+1,D*7+5),P[F]=.18+.64*Ci(N*11+2,D*5+9)}for(let D=0;D<128;D++){let N=D/128*28,F=Math.floor(N);for(let U=0;U<128;U++){let O=U/128*28,B=Math.floor(O),z=99,W=99;for(let H=-1;H<=1;H++)for(let Y=-1;Y<=1;Y++){let q=(F+H+28)%28*28+(B+Y+28)%28,V=Math.hypot(B+Y+S[q]-O,F+H+P[q]-N);if(V<z)W=z,z=V;else if(V<W)W=V}let X=Math.round((.46+.54*r((W-z)*2.5,0,1))*255),k=(D*128+U)*4;v.data[k]=X,v.data[k+1]=X,v.data[k+2]=Math.min(255,X+14),v.data[k+3]=22}}return x.putImageData(v,0,0),d}function Kc(o,h,d=44){if(o.clearRect(0,0,Je,ot),o.save(),o.beginPath(),h==="left")o.moveTo(d,0),o.lineTo(Je,0),o.lineTo(Je,ot),o.lineTo(d,ot),o.arcTo(0,ot,0,ot-d,d),o.lineTo(0,d),o.arcTo(0,0,d,0,d);else o.moveTo(0,0),o.lineTo(Je-d,0),o.arcTo(Je,0,Je,d,d),o.lineTo(Je,ot-d),o.arcTo(Je,ot,Je-d,ot,d),o.lineTo(0,ot);o.closePath(),o.clip()}function gi(o,h,d,x,v){Kc(o,x),o.fillStyle=d,o.fillRect(0,0,Je,ot);let S=o.createPattern(h,"repeat");if(S)o.save(),o.globalCompositeOperation=v?.dark?"soft-light":"multiply",o.globalAlpha=v?.dark?.35:.65,o.fillStyle=S,o.fillRect(0,0,Je,ot),o.restore();o.fillStyle=wo(o,Je*.5,ot*.45,Je*.3,Je*.5,ot*.5,ot*.72,[[0,"rgba(255,255,255,0)"],[1,"rgba(38,32,22,0.05)"]]),o.fillRect(0,0,Je,ot);let P=Math.round(Je*.068);if(o.fillStyle=x==="left"?ti(o,Je-P,0,Je,0,[[0,"rgba(18,16,12,0)"],[.55,"rgba(18,16,12,0.05)"],[.88,"rgba(18,16,12,0.14)"],[1,"rgba(18,16,12,0.24)"]]):ti(o,0,0,P,0,[[0,"rgba(18,16,12,0.24)"],[.14,"rgba(18,16,12,0.13)"],[.5,"rgba(18,16,12,0.045)"],[1,"rgba(18,16,12,0)"]]),o.fillRect(x==="left"?Je-P:0,0,P,ot),x==="right"&&!v?.noPerf){let F=Je-22-31,U=Math.round(ot*.115),O=v?.dark?"rgba(255,255,255,0.26)":"rgba(255,255,255,0.72)",B=v?.dark?"rgba(22,16,16,0.44)":"rgba(38,42,46,0.46)";"CHEN YUAN".split("").forEach((z,W)=>(b[z]??b[" "]).forEach((X,k)=>Array.from(X).forEach((H,Y)=>{if(H!=="1")return;let q=F+Y*6.2+2.8,V=U+W*52.9+k*6.2+2.8;Zt(o,q+.8,V+1.1,1.75,O),Zt(o,q,V,1.65,B)})))}o.restore()}function wr(o,h,d,x,v,S,P,D){o.font=`600 22px ${Fe}`;let N=o.measureText(h).width+38;Bt(o,x,v,N,38,19,S),ge(o,h,x+N/2,v+20,`600 22px ${Fe}`,P,"center","middle",1.6),ge(o,d.toUpperCase(),x+N+22,v+20,`500 22px ${Fe}`,D,"left","middle",2.8)}function Qd(o,h,d){o.fillStyle=ti(o,0,0,Je,ot,[[0,"#4356A1"],[.54,"#344487"],[1,"#28366F"]]),o.fillRect(0,0,Je,ot);let x=o.createPattern(h,"repeat");if(x)o.save(),o.globalCompositeOperation="overlay",o.globalAlpha=.28,o.fillStyle=x,o.fillRect(0,0,Je,ot),o.restore();if(o.fillStyle=wo(o,Je*.24,ot*.18,30,Je*.35,ot*.32,ot*.88,[[0,"rgba(136,160,250,0.24)"],[.48,"rgba(57,74,143,0.04)"],[1,"rgba(12,18,46,0.36)"]]),o.fillRect(0,0,Je,ot),d==="left"){let v=Math.round(Je*.08),S=Math.round(Je*.076);o.fillStyle=ti(o,0,0,v,0,[[0,"rgba(14,21,52,0.48)"],[.48,"rgba(182,200,255,0.12)"],[.86,"rgba(12,18,44,0.6)"],[1,"rgba(215,226,255,0.24)"]]),o.fillRect(0,0,v,ot),o.fillStyle=ti(o,S,0,S+10,0,[[0,"rgba(10,15,38,0.78)"],[.55,"rgba(16,24,58,0.42)"],[1,"rgba(215,228,255,0.28)"]]),o.fillRect(S,0,10,ot)}else{let v=Math.round(Je*.922);o.fillStyle=ti(o,v,0,v+12,0,[[0,"rgba(16,22,54,0.56)"],[.45,"rgba(16,23,56,0.76)"],[1,"rgba(148,166,238,0.22)"]]),o.fillRect(v,0,12,ot)}o.strokeStyle="rgba(210,224,255,0.2)",o.lineWidth=4,o.strokeRect(2,2,Je-4,ot-4)}function Xd(o,h){let d=Ii(),x=Ii(),v=d.ctx,S=x.ctx;Qd(v,h,"left"),S.fillStyle="#000000",S.fillRect(0,0,Je,ot);let P=Math.round(Je*.128),D=Math.round(Je*.068),N=Math.round(ot*.072),F=P+(Je-P-D)/2,U=(V,ie,ae,G,ne,le,ue,he,xe=2.5)=>{ge(v,V,ie,ae+xe,G,"rgba(10,16,42,0.72)",ue,"top",he),ge(v,V,ie,ae,G,ne,ue,"top",he),ge(S,V,ie,ae,G,le,ue,"top",he)};U(o.identity.nameEn.toUpperCase(),P,N+6,`600 23px ${Fe}`,"#E8EEF8","#E6E6E6","left",3.2),U(`${o.identity.sinceYear}–${o.identity.currentYear}`,Je-D,N+6,`600 23px ${Fe}`,"#E8EEF8","#E6E6E6","right",3.2);let O=ti(v,F-180,N,F+180,N+200,[[0,"#FFFFFF"],[.32,"#EDF2FA"],[.68,"#CBD5E8"],[1,"#F7FAFF"]]);U("BUILDER",F,N-4,`700 94px ${hn}`,O,"#FFFFFF","center",4,3.5),U("PASSPORT",F,N+84,`700 94px ${hn}`,O,"#FFFFFF","center",4,3.5),U("个人工程护照",F,N+192,`500 25px ${jt}`,"rgba(235,240,252,0.9)","#D0D0D0","center",8,2);let B=24,z=f[0].length*B,W=f.length*B,X=F-z/2,k=Math.round(ot*.515-W/2),H=ti(v,X,k,X+z,k+W,[[0,"#FFFFFF"],[.38,"#DCE4F3"],[.68,"#F5F8FF"],[1,"#BDC8DF"]]);f.forEach((V,ie)=>Array.from(V).forEach((ae,G)=>{if(ae!=="2"&&ae!=="1")return;let ne=X+G*B+B/2,le=k+ie*B+B/2,ue=ae==="2"?8.6:6.4;Zt(v,ne,le+3.2,ue,"rgba(10,16,46,0.56)"),v.save(),v.globalAlpha=ae==="2"?.99:.78,Zt(v,ne,le,ue,H),v.restore(),Zt(S,ne,le,ue,ae==="2"?"#FFFFFF":"#D4D4D4")}));let Y=Math.round(ot*.892),q=`${o.identity.handle.replace(/^@/,"").toUpperCase()} · ${o.identity.nameZh}`;return U(q,F,Y,`600 26px ${Fe}`,"#EDF2FB","#F0F0F0","center",4.5),ge(v,"CLICK TO OPEN · 点击翻阅",F,Y+42,`500 18px ${Fe}`,"rgba(224,232,248,0.72)","center","top",3.2),{colorCanvas:d.canvas,metalCanvas:x.canvas}}function $d(o,h){Qd(o,h,"right");let d=Je*.47,x=ot*.5,v=2.95,S=y.map((P)=>new Path2D(P));o.save(),o.translate(d-48*v,x-48*v),o.scale(v,v),o.save(),o.translate(.9,1.1),Zt(o,48,48,41,void 0,"rgba(162,178,245,0.16)",1.3),o.restore(),Zt(o,48,48,41,void 0,"rgba(14,20,48,0.52)",1.4),o.save(),o.translate(1.2,1.4),o.fillStyle="rgba(168,184,248,0.18)",S.forEach((P)=>o.fill(P)),o.restore(),o.fillStyle="rgba(31,41,86,0.92)",S.forEach((P)=>o.fill(P)),o.translate(-.5,-.5),o.strokeStyle="rgba(12,18,44,0.54)",o.lineWidth=1,S.forEach((P)=>o.stroke(P)),o.restore(),ge(o,"CHEN YUAN · BUILDER PASSPORT",d,ot-78,`600 21px ${Fe}`,"rgba(10,16,44,0.65)","center","bottom",5),ge(o,"CHEN YUAN · BUILDER PASSPORT",d,ot-80,`600 21px ${Fe}`,"rgba(232,238,252,0.94)","center","bottom",5)}function sx(o,h,d,x,v,S){gi(o,d,Mn,"left");let{identity:P}=h,D=72,N=(x%3+3)%3,F=166,U=456,O=548;wr(o,"№ 01","IDENTITY · 个人档案",D,D,Gn,Mn,"rgba(23,23,23,0.8)"),o.fillStyle=ws,o.fillRect(D+16,F+16,U,O),o.fillStyle="#F7F6F1",o.fillRect(D,F,U,O),o.save(),o.translate(D,F);let B=U/120,z=O/144;o.fillStyle=Yt;for(let G=4;G<=140;G+=3)for(let ne=4;ne<=116;ne+=3){let le=Math.hypot(ne-60,G-52),ue=Math.hypot((ne-60)/46,(G-138)/47);if(le<=25){if(le/25<.88||Ci(ne,G)>(le/25-.88)*6.5)o.globalAlpha=1,o.fillRect(ne*B,G*z,2.6*B,2.6*z)}else if(ue<=1&&G>=92){if(ue<.9||Ci(ne,G)>(ue-.9)*7)o.globalAlpha=1,o.fillRect(ne*B,G*z,2.65*B,2.65*z)}else if(Ci(ne,G)<Math.max(.03,.34*Math.exp(-Math.min(le-25,Math.max(0,(ue-1)*46))/28))){let he=Ci(G,ne)>.7?1.85:1.35;o.globalAlpha=.78,o.fillRect(ne*B,G*z,he*B,he*z)}}let W=Q[N],X=60-W[0].length*3.1/2,k=52-W.length*3.1/2;o.globalAlpha=1,o.fillStyle="#F7F6F1",W.forEach((G,ne)=>Array.from(G).forEach((le,ue)=>{if(le==="1")o.fillRect((X+ue*3.1)*B,(k+ne*3.1)*z,3.2*B,3.2*z)})),o.save(),o.scale(B,z),o.fill(new Path2D("M77 118 L78.6 121.4 L82 123 L78.6 124.6 L77 128 L75.4 124.6 L72 123 L75.4 121.4 Z")),Zt(o,85,123,1.15,"#F7F6F1"),Zt(o,69,123,1.15,"#F7F6F1"),o.strokeStyle=Yt,o.lineWidth=2.2,o.lineCap="square",o.stroke(new Path2D("M8 17 V8 H17 M103 8 H112 V17 M8 127 V136 H17 M103 136 H112 V127")),o.restore(),Bt(o,U-76,O-42,58,26,13,"rgba(247,246,241,0.86)"),ge(o,`${N+1}/3`,U-47,O-28,`600 15px ${Fe}`,Yt,"center","middle"),o.restore();let H=D+U+56,Y=Je-D-H;ge(o,"YEARS IN ENGINEERING",H,F+12,`500 20px ${Fe}`,"rgba(23,23,23,0.58)","left","top",1.8),ge(o,`${P.yearsCount}+`,H,F+46,`700 106px ${hn}`,Yt),nn(o,H,F+196,H+Y,F+196,"rgba(23,23,23,0.16)",2),ge(o,"COMPANIES",H,F+230,`500 20px ${Fe}`,"rgba(23,23,23,0.58)","left","top",1.8),ge(o,String(P.companiesCount),H,F+264,`700 106px ${hn}`,Gn),nn(o,H,F+412,H+Y,F+412,"rgba(23,23,23,0.16)",2),ge(o,`${P.sinceYear} — ${P.currentYear}`,H,F+442,`500 22px ${Fe}`,"rgba(23,23,23,0.58)","left","top",1.6),ge(o,P.handle.startsWith("@")?P.handle:`@${P.handle}`,H,F+476,`500 22px ${Fe}`,"rgba(76,91,229,0.88)","left","top",1.2),ge(o,P.nameEn.toUpperCase(),D+6,796,`700 132px ${hn}`,ws),ge(o,P.nameEn.toUpperCase(),D,790,`700 132px ${hn}`,Yt),ge(o,P.nameZh,D,938,`600 32px ${jt}`,Gn);let q=o.measureText(P.nameZh).width;ge(o,"·",D+q+14,938,`600 32px ${jt}`,"rgba(23,23,23,0.35)"),ge(o,P.title,D+q+42,940,`500 30px ${jt}`,"rgba(23,23,23,0.85)"),o.font=`400 25px ${sn}`,oi(o,P.bioParagraphs[0]??"",Je-D*2,2).forEach((G,ne)=>ge(o,G,D,994+ne*40,`400 25px ${sn}`,"rgba(23,23,23,0.72)"));let V=112,ie=ot-D-V,ae=Je-D*2;if(Bt(o,D,ie,ae,V,8,v?"rgba(76,91,229,0.12)":"rgba(229,225,214,0.9)",v?"rgba(76,91,229,0.65)":"rgba(23,23,23,0.1)",v?2.6:2),v)ge(o,"✓ PASSPORT VERIFIED · READY TO BUILD",D+ae/2,ie+V/2-10,`700 24px ${Fe}`,Yt,"center","middle",2.6),ge(o,P.mrzLine1.slice(0,38),D+ae/2,ie+V/2+24,`500 17px ${Fe}`,"rgba(76,91,229,0.78)","center","middle",1.8);else ge(o,P.mrzLine1.slice(0,40),D+26,ie+24,`500 22px ${Fe}`,"rgba(23,23,23,0.76)","left","top",2.2),ge(o,P.mrzLine2.slice(0,40),D+26,ie+62,`500 22px ${Fe}`,"rgba(23,23,23,0.76)","left","top",2.2);if(S)S.length=0,S.push(xn("portrait",D,F,U+16,O+16,"portrait"),xn("mrz",D,ie,ae,V,"mrz"))}function rx(o,h,d,x,v){gi(o,d,Mn,"right");let S=72,P=Je-S-112;ge(o,"12 YEARS, STAMPED",S,86,`700 84px ${hn}`,Gn),o.font=`400 32px ${jt}`,oi(o,h.identity.tagline,P,2).forEach((z,W)=>ge(o,z,S,194+W*46,`400 32px ${jt}`,"rgba(23,23,23,0.82)"));let D=4,N=(P-96)/D,F=Math.min(N*.48,92);if(v)v.length=0;h.yearStamps.slice(0,12).forEach((z,W)=>{let X=S+W%D*(N+32)+N/2,k=344+Math.floor(W/D)*(F*2+52)+F,H=m[z.tone],Y=x===W,q=Y?F*1.07:F;if(v)v.push(xn(z.year,X-F,k-F,F*2,F*2,"year",{index:W}));o.save(),o.translate(X,k),o.rotate(Y?0:_[W%_.length]*Math.PI/180),Zt(o,0,0,q,Y?H.activeBg:H.wash,Y?H.ink:H.border,Y?3.8:2.6,Y?[9,4]:[7,5]),o.globalAlpha=Y?.65:.45,Zt(o,0,0,q-9,void 0,Y?H.ink:H.border,Y?2.2:1.6),o.globalAlpha=1,ge(o,z.year,0,-10,`700 ${Y?42:40}px ${hn}`,H.ink,"center","middle"),o.globalAlpha=Y?1:.86,ge(o,z.label,0,28,`600 18px ${Fe}`,H.ink,"center","middle"),o.restore()});let U=ot-192,O=Math.round(P*.68);nn(o,S,U,S+O,U,"rgba(23,23,23,0.14)",2);let B=x!==null?h.yearStamps[x]??null:null;if(B){let z=m[B.tone];Zt(o,S+8,U+32,7,z.ink),ge(o,B.year,S+24,U+20,`600 22px ${Fe}`,z.ink);let W=o.measureText(B.year).width;ge(o,"·",S+34+W,U+20,`600 22px ${Fe}`,"rgba(23,23,23,0.35)"),ge(o,B.company,S+54+W,U+20,`600 22px ${sn}`,"rgba(23,23,23,0.86)","left","top",0,O-W-58),o.font=`400 22px ${sn}`,oi(o,B.detail,O,2).forEach((X,k)=>ge(o,X,S,U+58+k*34,`400 22px ${sn}`,"rgba(23,23,23,0.82)"))}else{ge(o,"悬停或点击任意年份印章，查看里程碑",S,U+24,`500 20px ${Fe}`,"rgba(23,23,23,0.56)");let z=S;for(let[W,X]of[["PLUS","#2E418C"],["红星","#C54E49"],["喜马拉雅","#96721A"],["PayerMax","#24755D"]])Zt(o,z+7,U+80,6,X),ge(o,W,z+20,U+70,`500 20px ${Fe}`,"rgba(23,23,23,0.65)"),z+=o.measureText(W).width+44}}function ax(o,h,d,x){gi(o,d,ws,"left");let v=72;wr(o,"№ 02","CAREER · 十二年四段路",v,v,"#1B1917",Mn,"rgba(27,25,23,0.85)");let S=x!==null?h.career.chapters.find((F)=>F.id===x)??null:null,P=S?.duration.match(/\d+/)?.[0],D=S?P??"NOW":String(h.career.totalYears),N=S?P?`years at ${S.company}.`:`building at ${S.company}.`:"years in production.";ge(o,D,v-12,ot*.49,`700 ${S&&!P?330:470}px ${hn}`,"#1B1917","left","middle"),ge(o,N,v,ot-134,`400 ${S?58:72}px ${jt}`,"#1B1917","left","bottom",0,Je-v*2),ge(o,S?`${S.period} · ${S.role}`:h.career.receiptTagline,v,ot-76,`500 25px ${sn}`,"rgba(27,25,23,0.78)","left","bottom",S?2:3.8)}function ox(o,h,d,x,v){gi(o,d,ws,"right",{dark:!0});let S=72,P=Je-S-114;if(nn(o,S,188,S+P,188,"rgba(27,25,23,0.65)",2.2),ge(o,String(h.career.totalCompanies),S,334,`300 132px ${sn}`,"#1B1917","left","alphabetic"),ge(o,"chapters",S+P,324,`500 38px ${jt}`,"#1B1917","right","alphabetic"),v)v.length=0;let D=h.career.chapters.slice(0,4);D.forEach((N,F)=>{let U=434+F*192,O=x===N.id;if(O)Bt(o,S-14,U+8,P+28,176,10,"rgba(27,25,23,0.14)"),o.fillStyle="#1B1917",o.fillRect(S-14,U+8,6,176);if(nn(o,S,U,S+P,U,"rgba(27,25,23,0.22)",2),ge(o,`0${F+1}`,S+4,U+36,`500 22px ${Fe}`,O?"#1B1917":"rgba(27,25,23,0.58)"),ge(o,N.company,S+54,U+26,`600 36px ${jt}`,"#1B1917","left","top",0,P-250),ge(o,N.period,S+P-4,U+36,`500 23px ${Fe}`,"rgba(27,25,23,0.82)","right"),ge(o,N.role,S+54,U+84,`400 26px ${sn}`,"rgba(27,25,23,0.82)","left","top",0,P-190),ge(o,`${N.duration} →`,S+P-4,U+88,`${O?700:500} 22px ${Fe}`,O?"#1B1917":"rgba(27,25,23,0.68)","right"),ge(o,N.focus,S+54,U+130,`400 20px ${sn}`,"rgba(27,25,23,0.62)","left","top",0,P-60),v)v.push(xn(N.id,S-14,U,P+28,192,"chapter",{index:F}))}),nn(o,S,434+D.length*192,S+P,434+D.length*192,"rgba(27,25,23,0.22)",2),ge(o,"2014 → 2026",S,ot-96,`500 22px ${Fe}`,"rgba(27,25,23,0.72)","left","bottom",2.2),ge(o,x?"右侧查看明细 →":"点击查看小票 →",S+P,ot-96,`500 22px ${Fe}`,"rgba(27,25,23,0.72)","right","bottom",1.5)}function qd(o,h,d,x,v){let D=h+d-128,N=D-12-166;Bt(o,N,x,166,44,22,"#F5F3EC","rgba(27,25,23,0.28)",2),ge(o,"↻ 重新打印",N+83,x+23,`600 19px ${Fe}`,"rgba(27,25,23,0.84)","center","middle"),Bt(o,D,x,128,44,22,"#1B1917"),ge(o,"◀ 收起",D+64,x+23,`600 19px ${Fe}`,"#F5F3EC","center","middle"),v.push(xn("flap-reprint",N,x,166,44,"flap-reprint"),xn("flap-close",D,x,128,44,"flap-toggle"))}function lx(o,h,d,x,v,S){gi(o,d,"#ECEAE2","right",{noPerf:!0}),S.length=0;let P=76,D=Je-P*2,N=r(v,.05,1),F=N<.999,U=x!==null?h.career.chapters.find((Y)=>Y.id===x)??null:null,O=(Y)=>{let q=Y+Math.max(16,(ot-Y-36)*N);if(F)o.save(),o.beginPath(),o.rect(0,Y,Je,q-Y),o.clip();return q},B=(Y)=>{if(!F)return;o.restore(),o.fillStyle="rgba(27,25,23,0.28)",o.fillRect(P-16,Y-2,D+32,3),o.fillStyle="rgba(255,255,255,0.65)",o.fillRect(P-16,Y+1,D+32,2)};if(U){Bt(o,P,P-2,196,44,22,"#F5F3EC","rgba(27,25,23,0.32)",2.2),ge(o,"← 返回总览",P+98,P+21,`600 20px ${Fe}`,"#1B1917","center","middle"),S.push(xn("flap-back",P,P-2,196,44,"flap-back")),qd(o,P,D,P-2,S);let Y=P+64;nn(o,P,Y,P+D,Y,"rgba(27,25,23,0.28)",2,[8,6]);let q=O(Y),V=Y+28;ge(o,U.company,P,V,`700 44px ${jt}`,"#1B1917","left","top",0,D-140),ge(o,U.duration,P+D,V+12,`700 28px ${Fe}`,"rgba(27,25,23,0.8)","right"),ge(o,`${U.period}  ·  ${U.role}`,P,V+62,`500 23px ${Fe}`,"rgba(27,25,23,0.66)"),Bt(o,P,V+106,D,54,10,"rgba(27,25,23,0.055)"),ge(o,U.focus,P+18,V+134,`500 23px ${sn}`,"rgba(27,25,23,0.82)","left","middle",0,D-36);let ie=V+184;nn(o,P,ie,P+D,ie,"rgba(27,25,23,0.24)",2,[8,6]),ge(o,"WORK LOG · 核心履历",P,ie+20,`500 20px ${Fe}`,"rgba(27,25,23,0.52)","left","top",2.2);let ae=ie+60;U.highlights.slice(0,3).forEach((we,ce)=>{ge(o,`0${ce+1}`,P,ae+4,`600 21px ${Fe}`,"rgba(27,25,23,0.54)"),o.font=`400 24px ${sn}`;let ve=oi(o,we,D-48,3);ve.forEach((Se,_e)=>ge(o,Se,P+44,ae+_e*36,`400 24px ${sn}`,"rgba(27,25,23,0.86)")),ae+=ve.length*36+22});let G=Math.max(ae+8,868);nn(o,P,G,P+D,G,"rgba(27,25,23,0.24)",2,[8,6]),ge(o,"STACK · 技术栈",P,G+20,`500 20px ${Fe}`,"rgba(27,25,23,0.52)","left","top",2.2);let ne=P,le=G+58;o.font=`500 20px ${Fe}`;for(let we of U.stack){let ce=o.measureText(we).width+26;if(ne+ce>P+D&&ne>P)ne=P,le+=46;if(le>1068)break;Bt(o,ne,le,ce,36,7,"#F5F3EC","rgba(27,25,23,0.2)",1.6),ge(o,we,ne+13,le+19,`500 20px ${Fe}`,"rgba(27,25,23,0.8)","left","middle"),ne+=ce+12}let ue=ot-294;nn(o,P,ue,P+D,ue,"rgba(27,25,23,0.28)",2,[8,6]);let he=(D-14)/2;h.career.chapters.slice(0,4).forEach((we,ce)=>{let ve=P+ce%2*(he+14),Se=ue+20+Math.floor(ce/2)*60,_e=we.id===U.id;Bt(o,ve,Se,he,48,9,_e?"#1B1917":"rgba(245,243,236,0.85)",_e?"#1B1917":"rgba(27,25,23,0.2)",1.8),ge(o,`0${ce+1}`,ve+16,Se+25,`600 20px ${Fe}`,_e?"rgba(245,243,236,0.7)":"rgba(27,25,23,0.55)","left","middle"),ge(o,we.company,ve+54,Se+25,`500 22px ${sn}`,_e?"#F5F3EC":"rgba(27,25,23,0.82)","left","middle",0,he-68),S.push(xn(we.id,ve,Se,he,48,"chapter",{index:ce}))});let xe=ot-144;nn(o,P,xe-12,P+D,xe-12,"rgba(27,25,23,0.14)",2),Vd(o,P,xe,D,44),ge(o,`SLIP · ${U.id.toUpperCase()}`,P,xe+56,`500 18px ${Fe}`,"rgba(27,25,23,0.56)","left","top",2),ge(o,"CY-1426",P+D,xe+56,`500 18px ${Fe}`,"rgba(27,25,23,0.56)","right","top",2),B(q);return}ge(o,`${h.identity.sinceYear}–${h.identity.currentYear}`,P,P+4,`700 32px ${Fe}`,"#1B1917"),qd(o,P,D,P-2,S),ge(o,"CAREER RECEIPT · 履历小票",P,P+56,`500 22px ${Fe}`,"rgba(27,25,23,0.6)","left","top",2.2);let z=P+102;nn(o,P,z,P+D,z,"rgba(27,25,23,0.28)",2,[8,6]);let W=O(z),X=P+134;h.career.chapters.slice(0,4).forEach((Y,q)=>{Bt(o,P-12,X-8,D+24,198,12,"rgba(27,25,23,0.036)"),ge(o,Y.company,P+4,X+8,`600 32px ${sn}`,"#1B1917","left","top",0,D-140),ge(o,Y.duration,P+D-4,X+12,`600 25px ${Fe}`,"#1B1917","right"),ge(o,Y.role,P+4,X+56,`500 22px ${Fe}`,"rgba(27,25,23,0.64)","left","top",0,D-220),ge(o,Y.period,P+D-4,X+56,`500 22px ${Fe}`,"rgba(27,25,23,0.64)","right"),ge(o,Y.focus,P+4,X+96,`400 23px ${sn}`,"rgba(27,25,23,0.74)","left","top",0,D-110),ge(o,"明细 →",P+D-4,X+99,`600 20px ${Fe}`,Yt,"right");let V=P+4;o.font=`500 18px ${Fe}`;for(let ie of Y.stack.slice(0,4)){let ae=o.measureText(ie).width+22;if(V+ae>P+D)break;Bt(o,V,X+140,ae,32,6,"#F5F3EC","rgba(27,25,23,0.18)",1.5),ge(o,ie,V+11,X+147,`500 18px ${Fe}`,"rgba(27,25,23,0.76)"),V+=ae+10}S.push(xn(Y.id,P-12,X-8,D+24,198,"chapter",{index:q})),X+=212});let k=ot-284;nn(o,P,k,P+D,k,"rgba(27,25,23,0.34)",2,[8,6]),ge(o,"合计 TOTAL",P,k+24,`700 28px ${Fe}`,"#1B1917"),ge(o,`${h.career.totalYears} 年`,P+D,k+24,`700 28px ${Fe}`,"#1B1917","right"),ge(o,h.career.receiptTagline,P,k+66,`400 22px ${sn}`,"rgba(27,25,23,0.62)");let H=k+124;nn(o,P,H-14,P+D,H-14,"rgba(27,25,23,0.14)",2),Vd(o,P,H,D,54),ge(o,"CLICK ROW · 展开小票明细",P,H+68,`500 18px ${Fe}`,"rgba(27,25,23,0.56)","left","top",2),ge(o,"CY-1426",P+D,H+68,`500 18px ${Fe}`,"rgba(27,25,23,0.56)","right","top",2),B(W)}function cx(o){Kc(o,"left"),o.fillStyle="#17191C",o.fillRect(0,0,Je,ot);for(let h=0;h<650;h++)Zt(o,Ci(h*1.3,17.7)*Je,Ci(h*2.1,41.3)*ot,1.1+Ci(h*5.3,23.9)*1.6,Ci(h*3.7,9.1)>.72?"rgba(234,119,115,0.24)":"rgba(241,239,231,0.22)");o.fillStyle=ti(o,0,0,Je,ot,[[0,"rgba(255,255,255,0.05)"],[.45,"rgba(255,255,255,0)"],[1,"rgba(0,0,0,0.3)"]]),o.fillRect(0,0,Je,ot),o.fillStyle=ti(o,Je-44,0,Je,0,[[0,"rgba(0,0,0,0)"],[1,"rgba(0,0,0,0.55)"]]),o.fillRect(Je-44,0,44,ot),ge(o,"CAREER",112,236,`700 148px ${hn}`,ws),ge(o,"RECEIPT",112,374,`700 148px ${hn}`,ws),ge(o,"十二年 · 四段路 · 完整履历",112,564,`500 34px ${jt}`,"rgba(241,239,231,0.92)"),ge(o,"2014 — 2026",112,630,`500 24px ${Fe}`,"rgba(241,239,231,0.46)","left","top",4),o.save(),o.translate(124,ot-178),o.rotate(-12*Math.PI/180),ge(o,"OPENING →",0,0,`700 54px ${Zc}`,ws),o.restore(),o.restore()}function hx(o,h,d,x,v){let{engineering:S}=h,D=Je-144;gi(o,d,Mn,"left"),wr(o,"№ 03","CRAFT · 工程方法",72,72,Gn,Mn,"rgba(23,23,23,0.8)"),ge(o,String(S.flagshipCount),66,174,`200 176px ${sn}`,Yt),ge(o,"flagship systems shipped.",72,366,`400 48px ${jt}`,Gn),ge(o,String(S.pillarsCount),72,492,`700 132px ${hn}`,Yt),ge(o,"long-term",164,510,`400 38px ${jt}`,Gn),ge(o,"engineering beliefs.",164,558,`400 38px ${jt}`,Gn),nn(o,78,654,78,1078,"rgba(76,91,229,0.34)",3),S.pillars.slice(0,3).forEach((O,B)=>{let z=660+B*146;ge(o,`0${B+1}`,98,z+4,`600 22px ${Fe}`,Yt),ge(o,O.title,140,z,`600 26px ${sn}`,Gn),o.font=`400 23px ${sn}`,oi(o,O.desc,D-36,2).forEach((W,X)=>ge(o,W,98,z+42+X*34,`400 23px ${sn}`,"rgba(23,23,23,0.7)"))});let N=ot-246,F=112;nn(o,72,N,Je,N,"rgba(23,23,23,0.45)",2.5,[10,8]),nn(o,72,N+F,Je,N+F,"rgba(23,23,23,0.45)",2.5,[10,8]);let U=x!==null&&x<2?S.trackMilestones[x]:null;if(U)ge(o,`${U.year} ${U.label} · ${U.sub}`,86,N+F/2,`500 26px ${sn}`,Yt,"left","middle",0,Je-72-36);else ge(o,"From ops & commerce infrastructure to agent platforms...",86,N+F/2,`400 28px ${jt}`,"rgba(23,23,23,0.84)","left","middle",0,Je-72-36);if(v)v.length=0;S.trackMilestones.slice(0,2).forEach((O,B)=>{let z=B===0?72:72+Math.round((Je-72)*.54),W=x===B;if(W)Zt(o,z,N+F,9,Yt);else nn(o,z,N+F,z,N+F+16,"rgba(23,23,23,0.55)",2);ge(o,O.year,z,N+F+24,`700 23px ${Fe}`,W?Yt:Gn);let X=o.measureText(O.year).width;if(ge(o,O.label,z+X+10,N+F+24,`400 22px ${sn}`,W?Yt:"rgba(23,23,23,0.7)"),v)v.push(xn(`ms-${B}`,z-12,N+F-12,230,68,"milestone",{index:B}))})}function ux(o,h,d,x,v,S){gi(o,d,Mn,"right");let{engineering:P}=h,D=72,N=114,F=D+(Je-D-N)/2,U=680,O=496;o.save(),o.translate(F,442),o.rotate(-2.5*Math.PI/180),o.save(),o.shadowColor="rgba(18,22,38,0.2)",o.shadowBlur=42,o.shadowOffsetY=22,Bt(o,-U/2,-O/2,U,O,18,"#FAF9F4"),o.restore(),Bt(o,-U/2,-O/2,U,O,18,void 0,"rgba(23,23,23,0.12)",2),o.save(),Jc(o,-U/2,-O/2,U,O,18),o.clip(),o.fillStyle=To,o.fillRect(-U/2,-O/2,U,96),o.restore();for(let[ie,ae]of[[-U/2+24,-O/2+24],[U/2-24,-O/2+24],[-U/2+24,O/2-24],[U/2-24,O/2-24]])Zt(o,ie,ae,7,"rgba(20,32,27,0.22)");ge(o,P.bibTitle.toUpperCase(),0,-O/2+49,`700 34px ${hn}`,"#14201B","center","middle",2.4),ge(o,P.bibMetric,0,-14,`700 132px ${hn}`,Gn,"center","middle"),ge(o,P.bibSubtitle.toUpperCase(),0,74,`500 22px ${Fe}`,"rgba(23,23,23,0.65)","center","middle",2.4),nn(o,-U/2+12,128,U/2-12,128,"rgba(23,23,23,0.24)",2.2,[9,7]),Zt(o,-U/2,128,13,Mn),Zt(o,U/2,128,13,Mn),ge(o,P.bibFooter.toUpperCase(),0,188,`700 27px ${Fe}`,Yt,"center","middle",2.8),o.restore(),o.font=`500 22px ${Fe}`;let B=[],z=[],W=0;if(P.coreStack.forEach((ie,ae)=>{let G=o.measureText(ie).width+38;if(z.length>0&&W+G+14>740)B.push(z),z=[{tag:ie,idx:ae,w:G}],W=G;else z.push({tag:ie,idx:ae,w:G}),W+=(z.length>1?14:0)+G}),z.length)B.push(z);if(S)S.length=0;B.forEach((ie,ae)=>{let G=F-(ie.reduce((le,ue)=>le+ue.w,0)+(ie.length-1)*14)/2,ne=768+ae*54;ie.forEach((le)=>{let ue=x===le.idx;if(Bt(o,G,ne,le.w,40,20,ue?Yt:"rgba(250,249,244,0.92)",ue?Yt:"rgba(23,23,23,0.2)",2),ge(o,le.tag,G+le.w/2,ne+21,`500 22px ${Fe}`,ue?Mn:"rgba(23,23,23,0.84)","center","middle"),S)S.push(xn(le.tag,G,ne,le.w,40,"stack",{index:le.idx,projectId:K(h,le.tag)??"agent-platform"}));G+=le.w+14})}),ge(o,"CLICK STACK TAG · 翻至对应项目签证 →",F,768+B.length*54+14,`500 19px ${Fe}`,"rgba(23,23,23,0.52)","center","top",1.8);let X=ot-246,k=112,H=Je-N-k/2;o.save(),o.setLineDash([10,8]),o.strokeStyle="rgba(23,23,23,0.45)",o.lineWidth=2.5,o.beginPath(),o.moveTo(0,X),o.lineTo(H,X),o.arc(H,X+k/2,k/2,-Math.PI/2,Math.PI/2),o.lineTo(0,X+k),o.stroke(),o.restore();let Y=H-18,q=X-52;nn(o,Y+38,q,Y+38,X+2,Gn,3),o.fillStyle="#FAF9F4",o.fillRect(Y,q+2,36,26),o.strokeStyle=Gn,o.lineWidth=2,o.strokeRect(Y,q+2,36,26),o.fillStyle=Gn;for(let ie=0;ie<3;ie++)for(let ae=0;ae<4;ae++)if((ie+ae)%2===0)o.fillRect(Y+ae*9,q+2+ie*8.6,9,8.6);let V=v!==null&&v>=2?P.trackMilestones[v]:null;if(V)ge(o,`${V.year} ${V.label} · ${V.sub}`,52,X+k/2,`500 26px ${sn}`,Yt,"left","middle",0,H-44);else ge(o,"Still shipping production agent systems.",52,X+k/2,`400 28px ${jt}`,"rgba(23,23,23,0.84)","left","middle",0,H-44);P.trackMilestones.slice(2,4).forEach((ie,ae)=>{let G=2+ae,ne=ae===1,le=ne?Je-N-14:148,ue=v===G;if(ue)Zt(o,le,X+k,9,Yt);else nn(o,le,X+k,le,X+k+16,"rgba(23,23,23,0.55)",2);if(ne){if(ge(o,ie.label,le,X+k+24,`400 22px ${sn}`,ue?Yt:"rgba(23,23,23,0.7)","right"),ge(o,ie.year,le-o.measureText(ie.label).width-10,X+k+24,`700 23px ${Fe}`,ue?Yt:Gn,"right"),S)S.push(xn(`ms-${G}`,le-230,X+k-12,244,68,"milestone",{index:G}))}else if(ge(o,ie.year,le,X+k+24,`700 23px ${Fe}`,ue?Yt:Gn),ge(o,ie.label,le+o.measureText(ie.year).width+10,X+k+24,`400 22px ${sn}`,ue?Yt:"rgba(23,23,23,0.7)"),S)S.push(xn(`ms-${G}`,le-12,X+k-12,230,68,"milestone",{index:G}))})}function dx(o,h,d,x,v){gi(o,d,Ri,"left");let S=72;wr(o,"№ 04","BUILDS · 作品与能力",S,S,"#1B1A16",Mn,"rgba(29,27,22,0.85)"),ge(o,String(h.visas.platformsCount),S-6,138,`700 296px ${hn}`,"#1B1A16"),ge(o,"platforms & domains.",S,444,`400 46px ${jt}`,"#1E1C17"),ge(o,"全链路系统交付",S,504,`400 46px ${jt}`,"rgba(30,28,23,0.9)");let P=h.visas.platformLayers.slice(0,4),D=620,N=(Je-S*2)/384;if(v)v.length=0;let F=(U,O,B,z)=>{o.beginPath(),U.forEach(([W,X],k)=>k?o.lineTo(W,X):o.moveTo(W,X)),o.closePath(),o.fillStyle=O,o.fill(),o.strokeStyle=B,o.lineWidth=z,o.stroke()};o.save(),o.translate(S,D),o.scale(N,N);for(let U=0;U<P.length;U++){let O=P.length-1-U,B=P[O],z=x===O,W=36+O*29+(x===null?0:z?-10:O<x?-4:9),X=C[O%C.length];if(O===P.length-1||z)o.save(),o.shadowColor=z?"rgba(76,91,229,0.28)":"rgba(110,90,20,0.24)",o.shadowBlur=z?10:7,o.shadowOffsetY=z?6:4;if(F([[10,W+22],[106,W+22],[106,W+28],[10,W+28]],X.left,z?Yt:"#3B3629",z?1.15:.8),F([[106,W+22],[162,W],[162,W+6],[106,W+28]],X.right,z?Yt:"#3B3629",z?1.15:.8),F([[10,W+22],[66,W],[162,W],[106,W+22]],z?"#FFFFFF":X.top,z?Yt:"#2E2A20",z?1.35:.9),O===P.length-1||z)o.restore();if(ge(o,`0${O+1}`,60,W+14,`600 7.5px ${Fe}`,z?Yt:"rgba(75,70,57,0.72)","left","alphabetic"),nn(o,164,W+4,178,W+4,z?Yt:"rgba(30,28,23,0.48)",z?1.25:.8),Zt(o,178,W+4,z?2.2:1.6,z?Yt:"rgba(27,26,22,0.65)"),ge(o,B.label,185,W+4,`700 9.4px ${Fe}`,z?"#11100C":"#1B1A16","left","alphabetic"),ge(o,B.sub,185,W+15.5,`400 7.5px ${sn}`,z?"#1B1A16":"rgba(59,53,36,0.88)","left","alphabetic"),v)v.push(xn(B.label,S+8*N,D+(36+O*29-4)*N,370*N,28*N,"layer",{index:O}))}o.restore(),ge(o,h.visas.footnoteMetric,S,ot-168,`700 92px ${hn}`,"#1B1A16"),o.font=`400 28px ${jt}`,oi(o,h.visas.footnoteText,Je-S*2-96,2).forEach((U,O)=>ge(o,U,S+92,ot-154+O*40,`400 28px ${jt}`,"#1F1D17"))}function fx(o,h,d,x,v,S,P){let D=g[h.visaTone],N=P.hov||P.lHi;if(o.save(),P.lDim)o.globalAlpha=.56;if(N)o.save(),o.shadowColor=P.lHi?"rgba(76,91,229,0.28)":"rgba(27,26,22,0.22)",o.shadowBlur=18,o.shadowOffsetY=8,o.fillStyle=D.bg,o.fillRect(d,x,v,S),o.restore();else o.fillStyle=D.bg,o.fillRect(d,x,v,S);for(let H=d+12;H<d+v;H+=24)Zt(o,H,x,7.2,Mn),Zt(o,H,x+S,7.2,Mn);for(let H=x+12;H<x+S;H+=24)Zt(o,d,H,7.2,Mn),Zt(o,d+v,H,7.2,Mn);o.strokeStyle=P.lHi?Yt:N?D.ink:D.ring,o.lineWidth=P.lHi?4.2:N?3.6:2.2,o.strokeRect(d+14,x+14,v-28,S-28);let F=d+30,U=v-60;ge(o,`VISA · ${h.visaCode}`,F,x+30,`500 18px ${Fe}`,D.muted,"left","top",1.5),o.globalAlpha=P.lDim?.5:N?1:.55,ge(o,"↗",d+v-28,x+26,`700 24px ${Fe}`,P.lHi?Yt:D.ink,"right"),o.globalAlpha=P.lDim?.56:1;let O=h.visaTitle.toUpperCase(),B=44;o.font=`700 ${B}px ${hn}`;while(B>30&&o.measureText(O).width>U)B-=2,o.font=`700 ${B}px ${hn}`;let z=o.measureText(O).width<=U?[O]:oi(o,O,U,2),W=Math.round(B*1.1),X=x+S*.44-z.length*W/2;z.forEach((H,Y)=>ge(o,H,F,X+Y*W,`700 ${B}px ${hn}`,D.ink)),ge(o,`${h.org} · ${h.period}`,F,X+z.length*W+10,`500 17px ${Fe}`,D.muted,"left","top",0,U),o.font=`500 18px ${Fe}`;let k=oi(o,h.visaSubtitle,U,2);k.forEach((H,Y)=>ge(o,H,F,x+S-32-k.length*25+Y*25,`500 18px ${Fe}`,D.muted)),o.restore()}function px(o,h,d,x,v,S,P){gi(o,d,Mn,"right"),P.length=0;let D=v!==null?h.visas.projects.find((X)=>X.id===v)??null:null;if(D){let k=Je-72-118,H=g[D.visaTone];o.font=`600 19px ${Fe}`;let Y=`VISA · ${D.visaCode}`,q=o.measureText(Y).width+36;Bt(o,72,74,q,44,22,H.bg,H.ring,2),ge(o,Y,72+q/2,97,`600 19px ${Fe}`,H.ink,"center","middle",1.4);let V=72+k-186,ie=x==="visa-back";Bt(o,V,74,186,44,22,ie?"#1A1D21":"#FAF7F0",ie?"#1A1D21":"rgba(26,29,33,0.28)",2),ge(o,"← 全部签证",V+93,97,`600 19px ${Fe}`,ie?Mn:"#1A1D21","center","middle"),P.push(xn("visa-back",V,74,186,44,"visa-back")),ge(o,`${D.org.toUpperCase()} · ${D.period}`,72,142,`500 20px ${Fe}`,"#5E5B52","left","top",1.6),ge(o,D.name,72,178,`600 44px ${jt}`,Gn,"left","top",0,k),o.font=`400 23px ${sn}`;let ae=oi(o,D.tagline,k,2);ae.forEach((Se,_e)=>ge(o,Se,72,240+_e*33,`400 23px ${sn}`,"#48453D"));let G=258+ae.length*33;o.font=`400 22px ${sn}`;let ne=oi(o,D.summary,k-44,4),le=ne.length*33+34;Bt(o,72,G,k,le,12,"#FAF7F0","#DFD9CB",2),ne.forEach((Se,_e)=>ge(o,Se,94,G+17+_e*33,`400 22px ${sn}`,"#2B2924"));let ue=G+le+28;ge(o,"KEY HIGHLIGHTS · 架构与交付亮点",72,ue,`600 18px ${Fe}`,"#68645A","left","top",2);let he=ue+38;D.highlights.slice(0,3).forEach((Se)=>{Zt(o,85,he+15,13,H.bg,H.ring,1.6),ge(o,"✓",85,he+16,`700 16px ${Fe}`,H.ink,"center","middle"),o.font=`400 22px ${sn}`;let _e=oi(o,Se,k-42,3);_e.forEach((Ge,de)=>ge(o,Ge,112,he+de*33,`400 22px ${sn}`,"#25231F")),he+=_e.length*33+18}),ge(o,"TECH STACK · 技术栈",72,he+10,`600 18px ${Fe}`,"#68645A","left","top",2);let xe=72,we=he+44;o.font=`500 19px ${Fe}`;for(let Se of D.stack){let _e=o.measureText(Se).width+28;if(xe+_e>72+k-60&&xe>72)xe=72,we+=44;if(we>1165)break;Bt(o,xe,we,_e,35,8,"#FAF7F0","#D5CFC0",1.6),ge(o,Se,xe+14,we+18,`500 19px ${Fe}`,"#2A2823","left","middle"),xe+=_e+10}if(D.link){let Se=`${D.link.label} ↗`,_e=`link-${D.id}`;o.font=`600 20px ${Fe}`;let Ge=Math.min(k,o.measureText(Se).width+48);Bt(o,72,we+54,Ge,46,23,x===_e?Yt:"#1A1D21"),ge(o,Se,72+Ge/2,we+78,`600 20px ${Fe}`,Mn,"center","middle"),P.push(xn(_e,72,we+54,Ge,46,"link",{url:D.link.url}))}nn(o,72,ot-166,72+k,ot-166,"rgba(26,29,33,0.14)",2);let ce=h.visas.projects.slice(0,4),ve=(k-12*(ce.length-1))/ce.length;ce.forEach((Se,_e)=>{let Ge=72+_e*(ve+12),de=g[Se.visaTone],Ce=Se.id===D.id,Be=x===Se.id&&!Ce;Bt(o,Ge,ot-142,ve,66,10,Ce?"#1A1D21":Be?de.bg:"#FAF7F0",Ce?"#1A1D21":Be?de.ink:"#D4CEC0",Ce||Be?2.2:1.6),ge(o,Se.visaCode,Ge+ve/2,ot-121,`500 14px ${Fe}`,Ce?"rgba(241,239,231,0.72)":de.muted,"center","middle"),ge(o,Se.visaTitle.toUpperCase(),Ge+ve/2,ot-96,`700 18px ${hn}`,Ce?Mn:de.ink,"center","middle",0,ve-14),P.push(xn(Se.id,Ge,ot-142,ve,66,"visa",{index:_e,projectId:Se.id}))});return}let N=72,F=Je-N-110,U=248,O=ot-U-82;ge(o,"Project Visas Collected",N,84,`400 62px ${jt}`,"#1A1916"),ge(o,"核心代表项目签证 · 点击展开项目档案",N,166,`500 20px ${Fe}`,"#4E4C44","left","top",2.2),Bt(o,N,U,F,O,10,void 0,"#C7C2B5",2.4,[10,8]);let B=(F-116)/2,z=(O-206)/2,W=S!==null?ee[S]??null:null;h.visas.projects.slice(0,4).forEach((X,k)=>{let H=N+42+k%2*(B+32),Y=U+48+Math.floor(k/2)*(z+32),q=W!==null&&W.includes(X.id);fx(o,X,H,Y,B,z,{hov:x===X.id,lHi:q,lDim:W!==null&&!q}),P.push(xn(X.id,H,Y,B,z,"visa",{index:k,projectId:X.id}))}),ge(o,"点击任意签证章，在当前页展开完整项目档案。",N+F/2,U+O-36,`400 25px ${jt}`,"#3A3832","center","bottom")}function mx(o,h,d,x,v){Kc(o,"left"),o.fillStyle=ti(o,0,0,Je*.3,ot,[[0,"#4F5EE8"],[1,"#4452D6"]]),o.fillRect(0,0,Je,ot),o.fillStyle=wo(o,Je*.28,ot*.18,20,Je*.28,ot*.18,Je*.65,[[0,"rgba(116,132,255,0.3)"],[1,"rgba(76,91,229,0)"]]),o.fillRect(0,0,Je,ot);let S=o.createPattern(d,"repeat");if(S)o.save(),o.globalCompositeOperation="soft-light",o.globalAlpha=.28,o.fillStyle=S,o.fillRect(0,0,Je,ot),o.restore();let P=Math.round(Je*.068);o.fillStyle=ti(o,Je-P,0,Je,0,[[0,"rgba(12,16,46,0)"],[1,"rgba(12,16,46,0.26)"]]),o.fillRect(Je-P,0,P,ot);let D=72,N=Je*.5,F=844;wr(o,"№ 05","SIGNAL · 持续输入与开源",D,D,Mn,Yt,"rgba(255,255,255,0.9)"),ge(o,"Signal concentrated in",D,162,`400 32px ${jt}`,"rgba(255,255,255,0.86)"),ge(o,h.signal.headlineTop,D,212,`400 112px ${jt}`,"#FFFFFF"),ge(o,h.signal.headlineAccent,D,326,`400 112px ${jt}`,Ri);let U=h.signal.topicSlices,O=J(U,24),B=15,z=(H)=>(H-90)*Math.PI/180;if(v)v.length=0;for(let H=0;H<24;H++){let Y=O[H]??0,q=Y===0,V=Y===1,ie=x===Y,ae=z(128+H*B+1.4),G=z(128+(H+1)*B-1.4),ne=ie?264:q?252:V?224:192;if(o.save(),o.globalAlpha=x!==null&&!ie?.35:1,o.beginPath(),o.arc(N,F,ne,ae,G,!1),o.arc(N,F,152,G,ae,!0),o.closePath(),o.fillStyle=q?Ri:ie?"#FFFFFF":V?"rgba(218,224,255,0.48)":"rgba(218,224,255,0.24)",o.fill(),o.restore(),v&&U[Y]){let le=(ae+G)*.5,ue=(152+Math.max(ne,210))*.5;v.push(xn(`dial-${H}-${U[Y].label}`,N+Math.cos(le)*ue-24,F+Math.sin(le)*ue-24,48,48,"topic",{index:Y}))}}nn(o,N,F-294,N,F-268,"rgba(255,255,255,0.58)",3),nn(o,N,F+268,N,F+294,"rgba(255,255,255,0.58)",3),nn(o,N-294,F,N-268,F,"rgba(255,255,255,0.58)",3),nn(o,N+268,F,N+294,F,"rgba(255,255,255,0.58)",3),ge(o,"0°",N,F-314,`500 20px ${Fe}`,"rgba(255,255,255,0.66)","center","middle",1.2),ge(o,"180°",N,F+318,`500 20px ${Fe}`,"rgba(255,255,255,0.66)","center","middle",1.2),ge(o,"270°",N-332,F,`500 20px ${Fe}`,"rgba(255,255,255,0.66)","center","middle",1.2),ge(o,"90°",N+330,F,`500 20px ${Fe}`,"rgba(255,255,255,0.66)","center","middle",1.2),Zt(o,N,F,134,void 0,"rgba(255,255,255,0.2)",2.4,[6,9]);let W=x!==null?U[x]??null:null,X=Math.max(h.signal.totalCurations,1);ge(o,(W?W.label:h.signal.peakLabel).toUpperCase(),N,F-52,`500 26px ${Fe}`,"rgba(255,255,255,0.9)","center","middle",2.2),ge(o,W?`${Math.round(W.value/X*100)}%`:h.signal.peakValue,N,F+8,`700 84px ${hn}`,Ri,"center","middle"),ge(o,W?`${W.value.toLocaleString()} / ${X.toLocaleString()} 篇`:`占 ${X.toLocaleString()} 篇（多标签）`,N,F+64,`400 20px ${Fe}`,"rgba(255,255,255,0.74)","center","middle"),o.font=`500 20px ${sn}`;let k=U.map((H,Y)=>{let q=`${Math.round(H.value/X*100)}%`;return{idx:Y,label:H.label,pct:q,dot:Y===0?Ri:H.color||"#C7CEFF",w:o.measureText(`${H.label} ${q}`).width+56}});[k.slice(0,3),k.slice(3)].forEach((H,Y)=>{let q=N-(H.reduce((ie,ae)=>ie+ae.w,0)+(H.length-1)*16)/2,V=ot-196+Y*52;H.forEach((ie)=>{let ae=x===ie.idx;if(Bt(o,q,V,ie.w,40,20,ae?"rgba(255,255,255,0.24)":"rgba(255,255,255,0.08)",ae?"rgba(255,255,255,0.65)":void 0,2),Zt(o,q+18,V+20,5.5,ie.dot),ge(o,ie.label,q+31,V+21,`500 20px ${sn}`,"#FFFFFF","left","middle"),ge(o,ie.pct,q+40+o.measureText(ie.label).width,V+21,`600 19px ${Fe}`,Ri,"left","middle"),v)v.push(xn(ie.label,q,V,ie.w,40,"topic",{index:ie.idx}));q+=ie.w+16})}),ge(o,"MULTI-TAG COVERAGE · 标签可重叠",N,ot-72,`500 16px ${Fe}`,"rgba(255,255,255,0.56)","center","middle",2.2),o.restore()}function gx(o,h,d,x,v){gi(o,d,Mn,"right");let S=72,P=Je-S-104,{signal:D}=h;ge(o,"Curated engineering",S,96,`400 42px ${jt}`,"#1D1C18"),ge(o,"signal",S,146,`400 42px ${jt}`,"#1D1C18"),ge(o,D.totalCurations.toLocaleString(),S-4,212,`700 166px ${hn}`,Yt),ge(o,"items archived.",S,396,`400 42px ${jt}`,"#1D1C18"),ge(o,`ARCHIVE LEDGER · ${D.newsSources} SOURCES`,S,556,`500 20px ${Fe}`,"#4E4C44","left","top",2.2),o.fillStyle="rgba(234,230,218,0.7)",o.fillRect(S,594,P,112),o.strokeStyle="rgba(44,42,37,0.4)",o.lineWidth=2,o.strokeRect(S,594,P,112);let N=String(D.featuredNews);if(ge(o,N,S+22,616,`600 23px ${Fe}`,Yt),ge(o,` / ${D.totalNewsScanned.toLocaleString()} 精选 AI 资讯`,S+22+o.measureText(N).width,616,`400 22px ${Fe}`,"#23211C"),ge(o,`${D.designSaves} 设计收藏  ·  ${D.ossReposCount} 开源精读`,S+22,658,`400 22px ${Fe}`,"#23211C"),v)v.length=0;let F=730;ge(o,"OSS PICKS",S,F+20,`600 17px ${Fe}`,"#5E5B52","left","middle",1.4);let U=S+118;o.font=`500 17px ${Fe}`;for(let q of D.featuredRepos.slice(0,4)){let V=Math.ceil(o.measureText(`${q.name} ↗`).width)+26;if(U+V>S+P)break;if(Bt(o,U,F,V,38,7,"#FAF7F0","rgba(44,42,37,0.3)",1.6),ge(o,q.name,U+13,F+20,`500 17px ${Fe}`,"#1F1D18","left","middle"),ge(o,"↗",U+13+o.measureText(`${q.name} `).width,F+20,`500 17px ${Fe}`,Yt,"left","middle"),v)v.push(xn(q.name,U,F,V,38,"link",{url:q.url}));U+=V+11}ge(o,"TOP ENGINEERING DOMAINS",S,824,`500 20px ${Fe}`,"#4E4C44","left","top",2.2);let O=D.bars.slice(0,7),B=Math.max(...O.map((q)=>q.count),1),z=Math.max(0,O.findIndex((q)=>q.highlight)),W=(x!==null?O[x]:O[z])??null;if(W)ge(o,`${W.label} · ${W.count.toLocaleString()} 篇`,S+P,824,`500 20px ${Fe}`,Yt,"right","top",1.2);let X=ot-148,k=384,H=24,Y=(P-H*(O.length-1))/O.length;O.forEach((q,V)=>{let ie=q.count/B,ae=Math.max(54,Math.round(ie*k)),G=S+V*(Y+H),ne=X-ae,le=x===V,ue=le||x===null&&V===z;if(o.fillStyle=le?"#3B4CE0":ue?Yt:ie>.45?"#C8CDF0":"#B9BEDF",o.fillRect(G,ne,Y,ae),le)o.strokeStyle="#2A38B8",o.lineWidth=3,o.strokeRect(G+1.5,ne+1.5,Y-3,ae-3);if(ge(o,String(q.count),G+Y/2,ne-12,`${ue?700:500} ${le?22:19}px ${Fe}`,ue?Yt:"rgba(78,76,68,0.72)","center","bottom"),ge(o,q.shortLabel.toUpperCase(),G+Y/2,X+18,`${ue?700:500} 21px ${Fe}`,ue?Yt:"#4E4C44","center"),v)v.push(xn(q.shortLabel,G-H*.35,X-k-36,Y+H*.7,k+90,"bar",{index:V}))}),nn(o,S,X,S+P,X,"rgba(43,41,36,0.48)",2.4)}function _x(o,h,d,x,v){gi(o,d,Mn,"left");let S=72,P=Je-S*2;if(wr(o,"№ 06","EXIT 2026 · 入口与戳记",S,S,"#1B1A16",Mn,"#4E4C44"),ge(o,"Explore my work,",S,166,`400 62px ${jt}`,"#1A1916"),ge(o,"across the web.",S,238,`400 62px ${jt}`,"#1A1916"),v)v.length=0;h.links.rows.forEach((D,N)=>{let F=376+N*232,U=te[D.pillTone],O=x===D.id;if(O)Bt(o,S-14,F+6,P+28,220,10,"rgba(231,227,215,0.65)");nn(o,S,F,S+P,F,"#C9C4B7",2.2);let B=`${D.pillLabel} ↗`;o.font=`600 22px ${Fe}`;let z=o.measureText(B).width+44,W=S+P-z+(O?6:0);Bt(o,W,F+48,z,48,24,U.bg,O?"rgba(26,25,22,0.35)":void 0,2.5),ge(o,B,W+z/2,F+73,`600 22px ${Fe}`,U.text,"center","middle"),ge(o,D.metric,S,F+114,`500 94px ${hn}`,"#1B1A17","left","alphabetic");let X=o.measureText(D.metric).width;if(ge(o,D.title,S+X+26,F+98,`600 29px ${sn}`,O?"#11100E":"#2A2823","left","alphabetic",0,W-(S+X+44)),ge(o,D.subtitle,S,F+148,`400 22px ${Fe}`,"#5D5A52","left","top",0,P),v)v.push(xn(D.id,S-14,F,P+28,232,"link",{url:D.url,index:N}))})}function xx(o,h,d,x,v,S,P){gi(o,d,Mn,"right");let D=72,N=Je-D-110;ge(o,h.links.closingTop.toUpperCase(),D,74,`700 144px ${hn}`,"#C84B55"),ge(o,h.links.closingBottom.toUpperCase(),D,214,`700 144px ${hn}`,"#C84B55"),nn(o,D,408,D+N,408,"#C4BFB2",2.4),o.font=`400 30px ${jt}`,oi(o,h.links.nowNote,N,5).forEach((O,B)=>ge(o,O,D,450+B*50,`400 30px ${jt}`,"#2F2D27"));let F=650,U=410;if(P)P.length=0;if(x.length>0){let O=new Date,B=`${String(O.getMonth()+1).padStart(2,"0")}.${String(O.getDate()).padStart(2,"0")}`;for(let z of x){let W=M[(z.variant%4+4)%4],X=r(z.u*Je,D+165,D+N-165),k=r((1-z.v)*ot,F+58,F+U-58);o.save(),o.translate(X,k),o.rotate(z.angle*Math.PI/180),Bt(o,-168,-50,336,100,10,W.bg,W.color,3.8),o.save(),o.globalAlpha=.45,Bt(o,-159,-41,318,82,6,void 0,W.color,1.8),o.restore(),ge(o,z.variant%4===0?`${W.top} · ${B}`:W.top,0,-18,`500 16px ${Fe}`,W.color,"center","middle",2.6),ge(o,W.main,0,18,`700 40px ${hn}`,W.color,"center","middle",2.4),o.restore()}if(x.length>=2){let X=D+N-136,k=F-44;if(Bt(o,X,k,136,36,8,S?"#1B1A16":"#E7E2D5",S?"#1B1A16":"rgba(26,25,23,0.22)",1.6),ge(o,`清除 (${x.length})`,X+68,k+18+1,`500 18px ${Fe}`,S?"#F1EFE7":"#4A463C","center","middle"),P)P.push(xn("stamp-clear",X,k,136,36,"stamp-clear"))}}else Bt(o,D+N/2-270,F+U/2-34,540,68,34,v?"rgba(51,67,131,0.06)":"rgba(255,255,255,0.25)",v?"rgba(51,67,131,0.72)":"#B7B2A3",2.4,[8,6]),ge(o,"+ 点击此处盖章留念 · STAMP PASS",D+N/2,F+U/2+1,`500 22px ${Fe}`,v?"#334383":"#7D786C","center","middle",2.2);if(P)P.push(xn("visitor-stamp",D,F,N,U,"stamp-zone"));o.save(),o.translate(D+230,ot-196),o.rotate(-5.5*Math.PI/180),Bt(o,-223,-93,446,186,10,void 0,"rgba(26,25,23,0.92)",4.5),Bt(o,-215,-85,430,170,5,void 0,"rgba(26,25,23,0.76)",2.2),ge(o,h.links.stampTop.toUpperCase(),0,-52,`500 18px ${Fe}`,"rgba(26,25,23,0.92)","center","middle",2.2),ge(o,h.links.stampMain.toUpperCase(),0,2,`700 62px ${hn}`,"rgba(26,25,23,0.92)","center","middle"),ge(o,h.links.stampSub.toUpperCase(),0,56,`500 17px ${Fe}`,"rgba(26,25,23,0.92)","center","middle",1.8),o.restore()}function vx(o,h){let v=Math.round(49.199999999999996),S=(h%j.length+j.length)%j.length;o.clearRect(0,0,640,410),Bt(o,4,4,632,402,v,"#FCFBF7","rgba(130,126,114,0.22)",2),Bt(o,18,18,604,374,Math.round(v*.75),"#D95D60","#C84D51",3),ge(o,"HELLO",320,28,`700 72px ${hn}`,"#FDFBF7","center","top",4),ge(o,"my name is",320,106,`400 26px ${jt}`,"rgba(253,251,247,0.95)","center"),Bt(o,42,148,556,186,16,"#FBF9F4"),o.save(),o.translate(320,234),o.rotate(-2*Math.PI/180),ge(o,"陈远",0,0,`700 84px ${Zc}`,"#1A1C1E","center","middle"),o.restore(),ge(o,j[S],320,316,`500 22px ${Fe}`,"#5B6066","center","bottom",1.4),ge(o,E[S],320,368,`500 18px ${Fe}`,"rgba(253,236,235,0.92)","center","middle",2.2)}function yx(o){o.clearRect(0,0,640,410),Bt(o,4,4,632,402,Math.round(49.199999999999996),ti(o,0,0,640,410,[[0,"#F5F3EC"],[1,"#EAE7DE"]]),"rgba(130,126,114,0.28)",3)}var Sx=["M 24 24 L 156 16 L 160 48 L 28 56 Z","M 142 74 L 166 64 L 152 94 Z","M 34 86 L 14 98 L 34 112 Z","M 24 150 L 154 160 L 148 190 L 18 180 Z"].map((o)=>new Path2D(o));function Yd(o,h){o.fillStyle=o.strokeStyle=h,o.lineWidth=16,o.lineJoin=o.lineCap="round",Sx.forEach((d)=>{o.stroke(d),o.fill(d)}),o.beginPath(),o.arc(90,102,56,0,Kd),o.stroke(),o.fill()}function Zd(){let v=Ii(512,586),S=v.ctx;S.save(),S.scale(2.8444444444444446,2.8446601941747574),Yd(S,"#FAF8F3"),Zt(S,90,102,63,void 0,"rgba(40,46,56,0.14)",1.2),S.save(),S.translate(90,36),S.rotate(-4*Math.PI/180),S.translate(-90,-36),Bt(S,24,18,132,30,6,"#1E2430"),Bt(S,28,22,124,22,4,Ri),ge(S,"12 YRS · CRAFT",90,33.5,`700 12.5px ${hn}`,"#1B1F26","center","middle",.9),S.restore(),Zt(S,90,102,52,"#2A3778"),Zt(S,90,102,46,void 0,Ri,2,[3,4]);let P=new Path2D("M 48 122 C 48 111, 61 108, 67 115 C 73 105, 92 104, 98 113 C 106 106, 124 110, 128 122 C 132 134, 118 143, 90 143 C 62 143, 48 134, 48 122 Z");S.fillStyle="#F6F2E8",S.fill(P),S.strokeStyle="#1E2430",S.lineWidth=3,S.stroke(P),Bt(S,64,69,52,42,10,ws,"#1E2430",3.5),nn(S,90,69,90,57,"#1E2430",3.5),Zt(S,90,54,5,Ri,"#1E2430",2.5),Bt(S,71,77,38,24,5,"#192038"),Bt(S,78,84,6,6,1.5,To),Bt(S,96,84,6,6,1.5,To),S.strokeStyle=Ri,S.lineWidth=2.4,S.beginPath(),S.moveTo(85,95),S.quadraticCurveTo(90,99,95,95),S.stroke();let D=new Path2D("M 149 69 L 153 79 L 163 81 L 154 86 L 156 96 L 147 89 L 138 94 L 142 84 L 134 77 L 145 78 Z");S.fillStyle=Ri,S.fill(D),S.strokeStyle="#1E2430",S.lineWidth=2.4,S.lineJoin="round",S.stroke(D),S.strokeStyle=To,S.lineWidth=4,S.lineCap=S.lineJoin="round",S.beginPath(),S.moveTo(32,91),S.lineTo(22,98),S.lineTo(32,105),S.stroke(),S.save(),S.translate(90,170),S.rotate(4*Math.PI/180),S.translate(-90,-170),Bt(S,22,153,136,31,6,"#1E2430"),Bt(S,26,157,128,23,4,"#F6F2E8"),ge(S,"INDIE BUILDER",90,169.5,`700 12.2px ${Fe}`,"#1B1F26","center","middle",.7),S.restore(),S.restore();let N=Ii(512,586);return N.ctx.save(),N.ctx.translate(512,0),N.ctx.scale(-2.8444444444444446,2.8446601941747574),Yd(N.ctx,"#F3F1EA"),N.ctx.restore(),{front:v.canvas,back:N.canvas}}function Jd(o){let x=Math.round(20.48),D=Ii(512,656),N=D.ctx;Bt(N,2,2,508,652,x,"#F5F2E9","rgba(90,96,92,0.24)",2),N.save(),Jc(N,22,22,468,612,Math.round(x*.5)),N.clip(),N.save(),N.translate(22,22),N.scale(2.34,2.448),N.fillStyle=ti(N,0,0,0,250,[[0,"#CEDBD6"],[.42,"#EFE3C6"],[.68,"#E9C79B"],[1,"#263B48"]]),N.fillRect(0,0,200,250),Zt(N,136,112,54,wo(N,136,112,4,136,112,54,[[0,"#FFF7DC"],[.55,"#F5CA7A"],[1,"rgba(245,202,122,0)"]])),Zt(N,136,112,20,"rgba(248,216,140,0.94)"),N.fillStyle="rgba(109,138,145,0.74)",N.fill(new Path2D("M 0 144 Q 36 106 72 126 T 144 118 T 200 132 L 200 250 L 0 250 Z")),N.fillStyle="#3A5965",N.fill(new Path2D("M 0 162 Q 46 122 92 148 T 174 134 L 200 146 L 200 250 L 0 250 Z")),N.fillStyle="rgba(42,68,82,0.65)",N.fillRect(0,164,200,32),nn(N,110,173,158,173,"rgba(248,216,140,0.65)",2),nn(N,120,179,148,179,"rgba(248,216,140,0.65)",1.5),N.fillStyle="#192832",N.fill(new Path2D("M 0 182 Q 42 164 88 186 T 200 176 L 200 250 L 0 250 Z")),N.fillStyle="#132029",N.fill(new Path2D("M22 186L29 158L36 186ZM35 189L40 168L45 189ZM164 182L172 150L180 182ZM178 184L184 162L190 184Z")),N.fillStyle="#18232C",N.fillRect(0,192,200,58),N.restore(),ge(N,"Greetings from",50,48,`600 38px ${jt}`,"#1F272B"),ge(N,o.signal.postcardTitle,256,590,`700 44px ${hn}`,"#F4D27A","center","bottom",2.2),ge(N,`EST. ${o.identity.sinceYear} · ${o.signal.totalCurations.toLocaleString()}+ NOTES`,256,620,`500 19px ${Fe}`,"rgba(215,226,222,0.92)","center","bottom",1.2),N.restore();let F=Ii(512,656),U=F.ctx,O=148;Bt(U,2,2,508,652,x,ti(U,0,0,0,656,[[0,"#F5F2E8"],[1,"#EBE7DA"]]),"rgba(118,114,102,0.28)",2.5),Bt(U,30,O,452,656-O-32,8,void 0,"rgba(182,176,160,0.68)",1.8,[7,5]);let B=366,z=O+20,W=96,X=112;U.fillStyle="#E6EAF6",U.fillRect(B,z,W,X),U.strokeStyle="#394A8F",U.lineWidth=2,U.strokeRect(B+6,z+6,W-12,X-12);for(let V=B+8;V<B+W;V+=16)Zt(U,V,z,3.6,"#F0EDE2"),Zt(U,V,z+X,3.6,"#F0EDE2");for(let V=z+8;V<z+X;V+=16)Zt(U,B,V,3.6,"#F0EDE2"),Zt(U,B+W,V,3.6,"#F0EDE2");ge(U,"AIR MAIL",B+W/2,z+28,`600 13px ${Fe}`,"#394A8F","center","middle"),ge(U,"POST",B+W/2,z+58,`700 26px ${hn}`,"#394A8F","center","middle"),ge(U,"2026",B+W/2,z+86,`600 15px ${Fe}`,"#394A8F","center","middle");let k=B-38,H=z+56;Zt(U,k,H,44,void 0,"rgba(57,74,143,0.52)",1.8),Zt(U,k,H,35,void 0,"rgba(57,74,143,0.52)",1.8),ge(U,"SHANGHAI",k,H-12,`600 11px ${Fe}`,"rgba(57,74,143,0.72)","center","middle"),ge(U,"EST. 2014",k,H+8,`700 12px ${Fe}`,"rgba(57,74,143,0.72)","center","middle"),U.strokeStyle="rgba(57,74,143,0.52)",U.lineWidth=1.8,U.beginPath();for(let V=-1;V<=1;V++){let ie=H+V*11;U.moveTo(k+38,ie),U.quadraticCurveTo(k+54,ie-4,k+68,ie),U.quadraticCurveTo(k+82,ie+4,k+98,ie)}U.stroke(),ge(U,"POST CARD",50,O+26,`700 22px ${hn}`,"rgba(42,40,35,0.78)","left","top",3),ge(U,"ARCHIVE EDITION",50,O+56,`500 12px ${Fe}`,"rgba(92,88,78,0.75)");let Y=Math.round(266.24);nn(U,Y,O+150,Y,594,"rgba(145,140,126,0.45)",1.6),U.font=`500 20px ${jt}`;let q=oi(U,"把真实工程做成经得起长期使用的作品。",Y-66,4);return q.forEach((V,ie)=>ge(U,V,48,O+162+ie*34,`500 20px ${jt}`,"#24221E")),ge(U,"— 陈远",48,O+180+q.length*34,`600 26px ${Zc}`,"#394A8F"),["INDIE-BUILDER","default-coder.lovemyrmb.cn","2014 — 2026 · SHANGHAI"].forEach((V,ie)=>{let ae=O+196+ie*62;ge(U,V,Y+22,ae-22,`${ie===1?600:500} 13px ${Fe}`,ie===1?"#394A8F":"rgba(58,55,48,0.8)","left","top",0,512-Y-68),nn(U,Y+22,ae,466,ae,"rgba(145,140,126,0.42)",1.5)}),{front:D.canvas,back:F.canvas}}var Er=256,Tr=358,Mx=(()=>{let o=Er/Je,h=Tr/ot,d=Math.round(Je*.128),x=Math.round(Je*.068),v=24,S=d+(Je-d-x)/2-f[0].length*24/2,P=Math.round(ot*.515-f.length*24/2),D=[];return f.forEach((N,F)=>Array.from(N).forEach((U,O)=>{if(U==="2"||U==="1")D.push({x:(S+O*24+12)*o,y:(P+F*24+12)*h,r:(U==="2"?8.8:6.6)*o,w:U==="2"?1:.78})})),D})();function jd(o,h,d=0,x){let v=nx(),S=ix(),P=[],D=(ze,be=ki)=>{let ke=tx(ze,h,be);return P.push(ke),ke},N=Xd(o,S),F=D(N.colorCanvas),U=D(N.metalCanvas,ei),O=Ii();$d(O.ctx,S);let B=D(O.canvas),z=Ii(Er,Tr);z.ctx.fillStyle="#000000",z.ctx.fillRect(0,0,Er,Tr);let W=D(z.canvas);W.wrapS=W.wrapT=vs;let X=!0,k={s01Left:[],s01Right:[],s02Right:[],s02Flap:[],s02FlapBack:[xn("flap-open",0,0,Je,ot,"flap-toggle")],s03Left:[],s03Right:[],s04Left:[],s04Right:[],s05Left:[],s05Right:[],s06Left:[],s06Right:[]},H=(ze,be,ke=Je,$e=ot)=>{let ft=Ii(ke,$e),tt=D(ft.canvas),_t={tex:tt,hydrated:!1,lastArgs:be,hydrate:()=>{if(_t.hydrated)return;ze(ft.ctx,..._t.lastArgs),_t.hydrated=!0,tt.needsUpdate=!0},redraw:(...St)=>{_t.lastArgs=St,ze(ft.ctx,...St),_t.hydrated=!0,tt.needsUpdate=!0},reprint:()=>{if(!_t.hydrated)return;ze(ft.ctx,..._t.lastArgs),tt.needsUpdate=!0}};return _t},Y=H((ze,be,ke)=>sx(ze,o,v,be,ke,k.s01Left),[0,!1]),q=H((ze,be)=>rx(ze,o,v,be,k.s01Right),[null]),V=H((ze,be)=>ax(ze,o,v,be),[null]),ie=H((ze,be)=>ox(ze,o,v,be,k.s02Right),[null]),ae=H((ze,be,ke)=>lx(ze,o,v,be,ke,k.s02Flap),[null,1]),G=H((ze)=>cx(ze),[]),ne=H((ze,be)=>hx(ze,o,v,be,k.s03Left),[null]),le=H((ze,be,ke)=>ux(ze,o,v,be,ke,k.s03Right),[null,null]),ue=H((ze,be)=>dx(ze,o,v,be,k.s04Left),[null]),he=H((ze,be,ke,$e)=>px(ze,o,v,be,ke,$e,k.s04Right),[null,null,null]),xe=H((ze,be)=>mx(ze,o,v,be,k.s05Left),[null]),we=H((ze,be)=>gx(ze,o,v,be,k.s05Right),[null]),ce=H((ze,be)=>_x(ze,o,v,be,k.s06Left),[null]),ve=H((ze,be,ke,$e)=>xx(ze,o,v,be,ke,$e,k.s06Right),[[],!1,!1]),Se=H((ze,be)=>vx(ze,be),[0],640,410),_e=H((ze)=>yx(ze),[],640,410),Ge=Zd(),de=Jd(o),Ce=D(Ge.front),Be=D(Ge.back),lt=D(de.front),De=D(de.back),Ve=[Y,q,V,ie,ae,G,ne,le,ue,he,xe,we,ce,ve,Se,_e],ct={0:[Y,q,Se,_e],1:[Y,q,V,ie,Se,_e],2:[V,ie,ae,G,q,ne],3:[ne,le,ie,ue],4:[ue,he,le,xe],5:[xe,we,he,ce],6:[ce,ve,we],7:[ce,ve]};for(let ze of ct[d])ze.hydrate();Se.hydrate(),_e.hydrate();let Mt=!1,Et=0,ht=0,Wt=Ve.filter((ze)=>!ze.hydrated),Ot=()=>{if(Et=0,ht=0,Mt)return;let ze=0;while(Wt.length>0&&ze<2){let be=Wt.shift();if(!be||be.hydrated)continue;be.hydrate(),ze++}if(ze>0)x?.();if(Wt.length>0)wt()},wt=()=>{if(Mt||Wt.length===0)return;let ze=window;if(ze.requestIdleCallback)Et=ze.requestIdleCallback(Ot,{timeout:120});else ht=window.setTimeout(Ot,16)};return wt(),{frontCover:F,frontCoverMetalness:U,frontCoverEmissive:W,backCover:B,spreads:{s01Left:Y.tex,s01Right:q.tex,s02Left:V.tex,s02Right:ie.tex,s02FlapFront:ae.tex,s02FlapBack:G.tex,s03Left:ne.tex,s03Right:le.tex,s04Left:ue.tex,s04Right:he.tex,s05Left:xe.tex,s05Right:we.tex,s06Left:ce.tex,s06Right:ve.tex},ephemera:{helloFront:Se.tex,helloBack:_e.tex,mascotFront:Ce,mascotBack:Be,postcardFront:lt,postcardBack:De},hitRegions:k,redrawS01Left:Y.redraw,redrawS01Right:q.redraw,redrawHelloSticker:Se.redraw,redrawS02Left:V.redraw,redrawS02Right:ie.redraw,redrawS02Flap:(ze,be=1)=>ae.redraw(ze,be),redrawS03Left:ne.redraw,redrawS03Right:(ze,be=null)=>le.redraw(ze,be),redrawS04Left:ue.redraw,redrawS04Right:(ze,be,ke=null)=>he.redraw(ze,be,ke),redrawS05Left:xe.redraw,redrawS05Right:we.redraw,redrawS06Left:ce.redraw,redrawS06Right:(ze,be,ke=!1)=>ve.redraw(ze,be,ke),ensureState:(ze)=>{for(let be of ct[ze])be.hydrate()},redrawFonts:()=>{if(Mt)return;N=Xd(o,S),F.image.getContext("2d")?.drawImage(N.colorCanvas,0,0),U.image.getContext("2d")?.drawImage(N.metalCanvas,0,0),F.needsUpdate=!0,U.needsUpdate=!0,$d(O.ctx,S),B.needsUpdate=!0;for(let ke of Ve)ke.reprint();let ze=Zd(),be=Jd(o);Ce.image.getContext("2d")?.clearRect(0,0,512,586),Ce.image.getContext("2d")?.drawImage(ze.front,0,0),Ce.needsUpdate=!0,lt.image.getContext("2d")?.clearRect(0,0,512,656),lt.image.getContext("2d")?.drawImage(be.front,0,0),De.image.getContext("2d")?.clearRect(0,0,512,656),De.image.getContext("2d")?.drawImage(be.back,0,0),lt.needsUpdate=!0,De.needsUpdate=!0,x?.()},updateCoverRipple:(ze,be,ke)=>{let $e=z.ctx;if(ke<=.01){if(X)return;$e.fillStyle="#000000",$e.fillRect(0,0,Er,Tr),W.needsUpdate=!0,X=!0;return}X=!1,$e.fillStyle="#000000",$e.fillRect(0,0,Er,Tr);let ft=ze*Er,tt=(1-be)*Tr,_t=Math.min(1,ke);for(let St of Mx){let zt=Math.hypot(St.x-ft,St.y-tt);if(zt>112)continue;let Nt=1-zt/112,Jt=Math.min(1,Nt*Nt*(.78+.22*Math.cos(zt*.14))*_t*St.w);if(Jt<=.02)continue;let me=Nt<.55?110+Nt/.55*30:140+(Nt-.55)/.45*115,vn=Nt<.55?142+Nt/.55*90:232+(Nt-.55)/.45*23;Zt($e,St.x,St.y,St.r,`rgb(${Math.round(me*Jt)},${Math.round(vn*Jt)},${Math.round(255*Jt)})`)}W.needsUpdate=!0},dispose:()=>{Mt=!0;let ze=window;if(Et&&ze.cancelIdleCallback)ze.cancelIdleCallback(Et);if(ht)window.clearTimeout(ht);P.forEach((be)=>be.dispose())}}}var Ao=7,Rr=5,Kn=Rr*.715,Wn=Kn-.14,_i=Rr-.17,Ro=.038,la=.026,bx=.018,Co=Wn*.56,Qc=.04,jc=.24,ef=.02,tf=.2,sf=32,Ex=560,Tx=620,ca=-Math.PI+.035;function rf(o,h,d,x){let v=new Sr,S=h*.5;return v.moveTo(d,-S),v.lineTo(o-x,-S),v.quadraticCurveTo(o,-S,o,-S+x),v.lineTo(o,S-x),v.quadraticCurveTo(o,S,o-x,S),v.lineTo(d,S),v.quadraticCurveTo(0,S,0,S-d),v.lineTo(0,-S+d),v.quadraticCurveTo(0,-S,d,-S),v}function Io(o,h,d,x,v){let S=new na(rf(o,h,d,x),12),P=S.attributes.position,D=new Float32Array(P.count*2);for(let N=0;N<P.count;N++){let F=P.getX(N),U=P.getY(N);D[N*2]=v?1-F/o:F/o,D[N*2+1]=(U+h*.5)/h}if(S.setAttribute("uv",new Ei(D,2)),v){let N=S.getIndex();if(N){let U=N.array;for(let O=0;O<U.length;O+=3){let B=U[O+1];U[O+1]=U[O+2],U[O+2]=B}N.needsUpdate=!0}let F=S.attributes.normal;for(let U=0;U<F.count;U++)F.setXYZ(U,0,0,-1);F.needsUpdate=!0}return S}function wx(o,h,d,x,v){let S=new ta(rf(o,h,x,v),{depth:d,bevelEnabled:!1,curveSegments:12});return S.translate(0,0,-d*.5),S}var Ar=(o,h)=>o===0?{x:-Kn*.5,zoom:1}:o===2?{x:-Kn*.25,zoom:1.1}:o===7?h?{x:Kn*.5,zoom:1.06}:{x:-Kn*.045,zoom:1}:{x:0,zoom:1};function nf(o,h){let d=Math.max(.45,o/Math.max(1,h)),x=Math.tan(sf*Math.PI/180*.5),v=Rr/.76/(2*x);return Math.max(v,(d>=1.1?Kn*2.12/.84:Kn*1.18/.9)/(2*x*d))}function eh(o,h,d,x,v,S,P){let D=r(-d/Math.PI,0,1),N=Math.sin(D*Math.PI),F=1-2*D,U=r(h/(_i*.5),-1.25,1.25),O=Math.max(0,1-Math.abs(U-S)*.72);if(o<=Wn){let k=Math.max(0,o/Wn),Y=Math.sin(k*Math.PI)*N*.52+k**1.7*N*.14*(1-.16*U*U)+N*k**1.35*P*U*.16+x*F*Math.sin(k**.72*Math.PI)*bx*(1-N*.75)+F*v*k**2.5*O*.22*(1-N);return{x:o*(1-N*.036*k-v*.014*k*k*O),y:h,z:Y}}let B=o-Wn,z=Wn*(1-N*.036-v*.014*O),W=N*.14*(1-.16*U*U)+N*P*U*.16+F*v*O*.22*(1-N),X=-Math.PI*N*.52+1.7*N*.14*(1-.16*U*U)+1.35*N*P*U*.16+F*v*2.5*O*.22*(1-N);return{x:z+B*(1-N*.072),y:h,z:W+B/Wn*X*.45}}function Po(o,h,d,x,v,S,P,D,N=0){let F=new Hi(o,h,d,x);if(v)F.rotateY(Math.PI);if(N)F.rotateZ(N);F.translate(S,P,D);let U=F.attributes.position,O=new Float32Array(U.count),B=new Float32Array(U.count);for(let z=0;z<U.count;z++)O[z]=U.getX(z),B[z]=U.getY(z);return{geo:F,bx:O,by:B}}function Lo(o,h,d,x,v){let S=o.attributes.position;for(let P=0;P<S.count;P++){let D=eh(h[P],d[P],v.angle,v.openAmt,v.peelAmt,v.peelCornerY,v.twistAmt);S.setXYZ(P,D.x,D.y,D.z+x)}S.needsUpdate=!0,o.computeVertexNormals()}function Do(o,h,d,x,v,S,P){let D=o.attributes.position,N=x.hAmt,F=N*.038*x.wSign,U=Math.cos(F),O=Math.sin(F),B=x.fAmt*Math.PI,z=x.fAmt>8e-4,W=Math.cos(B),X=Math.sin(B),k=Math.sin(B)*.28+x.fAmt*.032,H=S?-.002:.002;for(let Y=0;Y<D.count;Y++){let q=h[Y],V=d[Y];if(N>5e-4&&!z){let ie=q-x.cx,ae=V-x.cy;q=x.cx+ie*U-ae*O+N*x.ox,V=x.cy+ie*O+ae*U+N*x.oy}if(z){let ie=q-x.cx,ae=ie*W+H*X,G=-ie*X+H*W,ne=eh(x.cx+ae,V,P.angle,P.openAmt,P.peelAmt,P.peelCornerY,P.twistAmt);D.setXYZ(Y,ne.x,ne.y,ne.z+.011+k+G)}else{let ie=eh(q,V,P.angle,P.openAmt,P.peelAmt,P.peelCornerY,P.twistAmt);D.setXYZ(Y,ie.x,ie.y,ie.z+v)}}D.needsUpdate=!0,o.computeVertexNormals()}var bn=(o,h)=>h.find((d)=>o.x>=d.uMin&&o.x<=d.uMax&&o.y>=d.vMin&&o.y<=d.vMax)??null,ni=(o,h,d)=>{let x=c(o,h,d);return Math.abs(x-h)<8e-4?h:x},Ax=["00 封面","01 个人档案","02 十二年四段路","03 工程方法","04 项目签证","05 持续输入","06 入口与戳记","07 封底联络"];function Rx({state:o,data:h}){return t("section",{className:"sr-only","aria-label":"护照当前页内容",children:[t("p",{"aria-live":"polite",children:["当前章节：",Ax[o]]}),o===0&&t(l,{children:[t("h1",{children:[h.identity.nameZh," ",h.identity.nameEn," · Builder Passport"]}),t("p",{children:[h.identity.title,"。",h.identity.tagline]})]}),o===1&&t(l,{children:[t("h2",{children:[h.identity.nameZh," · ",h.identity.title]}),t("p",{children:[h.identity.yearsCount,"+ 年工程经验，",h.identity.companiesCount," 段履历（",h.identity.sinceYear,"–",h.identity.currentYear,"）。"]}),h.identity.bioParagraphs.map((d)=>e("p",{children:d},d))]}),o===2&&t(l,{children:[e("h2",{children:"十二年四段路"}),e("ul",{children:h.career.chapters.map((d)=>t("li",{children:[d.company,"（",d.period," · ",d.role,"）：",d.focus]},d.id))})]}),o===3&&t(l,{children:[e("h2",{children:"工程方法"}),e("ul",{children:h.engineering.pillars.map((d)=>t("li",{children:[d.title,"：",d.desc]},d.title))})]}),o===4&&t(l,{children:[e("h2",{children:"核心代表项目签证"}),e("ul",{children:h.visas.projects.map((d)=>t("li",{children:[d.name,"（",d.org," · ",d.period,"）：",d.tagline,d.link&&t(l,{children:[" ",e("a",{href:d.link.url,target:"_blank",rel:"noreferrer",children:d.link.label})]})]},d.id))})]}),o===5&&t(l,{children:[e("h2",{children:"持续输入与开源"}),t("p",{children:["共归档 ",h.signal.totalCurations," 条工程信号，精选 ",h.signal.featuredNews," / ",h.signal.totalNewsScanned," 条 AI 资讯。"]}),e("ul",{children:h.signal.featuredRepos.map((d)=>e("li",{children:e("a",{href:d.url,target:"_blank",rel:"noreferrer",children:d.name})},d.name))})]}),o===6&&t(l,{children:[e("h2",{children:"入口与戳记"}),e("p",{children:h.links.nowNote}),e("ul",{children:h.links.rows.map((d)=>e("li",{children:t("a",{href:d.url,target:"_blank",rel:"noreferrer",children:[d.title,"：",d.subtitle]})},d.id))})]}),o===7&&t(l,{children:[e("h2",{children:h.contact.cardTitle}),e("p",{children:e("a",{href:h.contact.ctaUrl,target:"_blank",rel:"noreferrer",children:h.contact.ctaLabel})})]})]})}function Cx({state:o,data:h,onNext:d,onPrev:x,onJump:v,onContextLost:S}){let P=n(null),D=n(null),N=n(o),F=n(d),U=n(x),O=n(v),B=n(S);N.current=o,F.current=d,U.current=x,O.current=v,B.current=S;let z=n(null),W=n(0),X=n(null),[k,H]=a("default");return s(()=>{X.current?.()},[o]),s(()=>{let q=D.current;if(!q)return;let V=window.matchMedia("(prefers-reduced-motion: reduce)"),ie=V.matches,ae=(Le)=>{ie=Le.matches};V.addEventListener("change",ae);let G=Math.max(1,q.clientWidth||window.innerWidth),ne=Math.max(1,q.clientHeight||window.innerHeight),le=G<1024,ue=new $c({alpha:!0,antialias:!0,powerPreference:"high-performance"});ue.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),ue.setSize(G,ne,!1),ue.outputColorSpace=ki,ue.toneMapping=Vr,ue.toneMappingExposure=1.08,ue.shadowMap.enabled=!0,ue.shadowMap.type=Us,Object.assign(ue.domElement.style,{width:"100%",height:"100%",display:"block",touchAction:"none"}),q.appendChild(ue.domElement);let he=0,xe=performance.now(),we=!1,ce=null,ve=()=>{if(we||he!==0||!ce)return;xe=performance.now(),he=window.requestAnimationFrame(ce)};X.current=ve;let Se=Hd();Se.normalMap.repeat.set(3,4.2),Se.roughnessMap.repeat.set(3,4.2);let _e=Wd(),Ge=Gd(),de=jd(h,Math.min(8,ue.capabilities.getMaxAnisotropy()),N.current,ve),Ce=new Ja,Be=new jn(sf,G/ne,.1,60),lt=nf(G,ne),De=Ar(N.current,le);Be.position.set(0,-.05,lt*De.zoom),Be.lookAt(0,0,0),Ce.add(new _o(16775406,.78),new ho(16185855,3886913,.56));let Ve=new go(16775664,1.42);Ve.position.set(2.4,3.2,9.6),Ve.castShadow=!0,Ve.shadow.mapSize.set(1024,1024),Object.assign(Ve.shadow.camera,{near:2,far:18,left:-7.2,right:7.2,top:5.4,bottom:-5.4}),Ve.shadow.bias=-5e-4,Ve.shadow.radius=4;let ct=new po(10281727,1.45,22,1.4);ct.position.set(1.6,1.4,4.4),Ce.add(Ve,ct);let Mt=[],Et=[],ht=new Hi(24,16),Wt=new lo({color:726544,opacity:.34});Mt.push(ht),Et.push(Wt);let Ot=new Rn(ht,Wt);Ot.position.set(0,0,-.09),Ot.receiveShadow=!0,Ce.add(Ot);let wt=new bi;wt.position.set(De.x,0,0),Ce.add(wt);let ze=(Le)=>{let je=new Ai({map:Le,roughnessMap:Ge,roughness:.91,metalness:0,alphaTest:.5,side:Ti});return Et.push(je),je},be=new Ai({color:2766964,normalMap:Se.normalMap,normalScale:new st(.22,.22),roughnessMap:Se.roughnessMap,roughness:.8,metalness:.08}),ke=new Ai({map:de.frontCover,normalMap:Se.normalMap,normalScale:new st(.26,.26),roughnessMap:Se.roughnessMap,roughness:.78,metalnessMap:de.frontCoverMetalness,metalness:.76,emissiveMap:de.frontCoverEmissive,emissive:new $t(16777215),emissiveIntensity:.92}),$e=new Ai({map:de.backCover,normalMap:Se.normalMap,normalScale:new st(.26,.26),roughnessMap:Se.roughnessMap,roughness:.82,metalness:.1});Et.push(be,ke,$e);let ft=[{hard:!0,f:ke,b:ze(de.spreads.s01Left)},{hard:!1,f:ze(de.spreads.s01Right),b:ze(de.spreads.s02Left)},{hard:!1,f:ze(de.spreads.s02Right),b:ze(de.spreads.s03Left)},{hard:!1,f:ze(de.spreads.s03Right),b:ze(de.spreads.s04Left)},{hard:!1,f:ze(de.spreads.s04Right),b:ze(de.spreads.s05Left)},{hard:!1,f:ze(de.spreads.s05Right),b:ze(de.spreads.s06Left)},{hard:!0,f:ze(de.spreads.s06Right),b:$e}],tt=[],_t=[],St=(Le,je)=>je>=1&&je<=6&&(Le===je-1||Le===je);ft.forEach((Le,je)=>{let et=new bi,We=je<N.current,yt=We?-Math.PI:0;if(et.position.set(0,0,We?je*la:(Ao-1-je)*la),et.rotation.y=yt,wt.add(et),Le.hard){let ut=wx(Kn,Rr,Ro,Qc,jc),Oe=je===0?Io(Kn,Rr,Qc,jc,!1):Io(Wn,_i,ef,tf,!1),en=je===6?Io(Kn,Rr,Qc,jc,!0):Io(Wn,_i,ef,tf,!0);Mt.push(ut,Oe,en);let Fn=new Rn(ut,be);Fn.castShadow=Fn.receiveShadow=!0;let Qn=new Rn(Oe,Le.f),Xn=new Rn(en,Le.b);Qn.position.z=Ro*.5+.002,Xn.position.z=-Ro*.5-.002,Qn.castShadow=Qn.receiveShadow=Xn.castShadow=Xn.receiveShadow=!0,Qn.userData={kind:je===0?"leaf":"leafFront",leafIndex:je},Xn.userData={kind:je===6?"leaf":"leafBack",leafIndex:je},et.add(Fn,Qn,Xn),_t.push(Qn,Xn),tt.push({index:je,pivot:et,angle:yt,targetAngle:yt,openAmt:0,peelAmt:0,peelCornerY:1,twistAmt:0,lastA:yt,lastO:0,lastP:0,lastPY:1,lastT:0,isHardcover:!0,frontMesh:Qn,backMesh:Xn})}else{let ut=Po(Wn,_i,28,12,!1,Wn*.5,0,.003),Oe=Po(Wn,_i,28,12,!0,Wn*.5,0,-.003);Mt.push(ut.geo,Oe.geo);let en=new Rn(ut.geo,Le.f),Fn=new Rn(Oe.geo,Le.b);en.castShadow=en.receiveShadow=Fn.castShadow=Fn.receiveShadow=!0,en.userData={kind:"leafFront",leafIndex:je},Fn.userData={kind:"leafBack",leafIndex:je},et.add(en,Fn),_t.push(en,Fn);let Qn=St(je,N.current)?1:0,Xn={index:je,pivot:et,angle:yt,targetAngle:yt,openAmt:Qn,peelAmt:0,peelCornerY:1,twistAmt:0,lastA:yt,lastO:Qn,lastP:0,lastPY:1,lastT:0,isHardcover:!1,frontMesh:en,backMesh:Fn,fBx:ut.bx,fBy:ut.by,bBx:Oe.bx,bBy:Oe.by};Lo(ut.geo,ut.bx,ut.by,.003,Xn),Lo(Oe.geo,Oe.bx,Oe.by,-.003,Xn),tt.push(Xn)}});let zt=new Qr(.46,36),Nt=new Ai({map:_e.colorMap,normalMap:_e.normalMap,normalScale:new st(1.4,1.4),roughnessMap:_e.roughnessMap,metalness:.42,roughness:.28,emissive:new $t(3877382),alphaTest:.1,transparent:!0,side:Ti});Mt.push(zt),Et.push(Nt);let Jt=new Rn(zt,Nt);Jt.position.set(Wn*.76,-_i*.31,Ro*.5+.008),tt[6].pivot.add(Jt);let me=new bi;me.position.set(0,0,Ao*la+.024);let vn=new jr(.013,.013,.24,8),kt=new Ai({color:15330803,metalness:.92,roughness:.2});Mt.push(vn),Et.push(kt);for(let Le of[-.34,-.17,0,.17,.34]){let je=new Rn(vn,kt);je.position.set(0,Le*_i,0),me.add(je)}wt.add(me);let rn=new bi;rn.position.set(Wn,0,.036);let at=new Hi(Co,_i);at.translate(Co*.5,0,.002);let an=new Hi(Co,_i);an.rotateY(Math.PI),an.translate(Co*.5,0,-.002),Mt.push(at,an);let Rt=new Rn(at,ze(de.spreads.s02FlapFront)),Lt=new Rn(an,ze(de.spreads.s02FlapBack));Rt.castShadow=Rt.receiveShadow=Lt.castShadow=Lt.receiveShadow=!0,Rt.userData={kind:"flapFront"},Lt.userData={kind:"flapBack"},rn.add(Rt,Lt),_t.push(Rt,Lt);let ln=N.current===2?0:ca,oe=ln;rn.rotation.y=ln,rn.visible=N.current===2,tt[2].pivot.add(rn);let se=[[1,"hello",de.ephemera.helloFront,de.ephemera.helloBack,Kn*.355,Kn*.355/1.56,Wn*.905,-_i*.34,11*Math.PI/180,.085,0,1],[4,"mascot",de.ephemera.mascotFront,de.ephemera.mascotBack,Kn*.248,Kn*.248*1.15,Wn*.965,-_i*.04,-6*Math.PI/180,.085,0,-1],[5,"postcard",de.ephemera.postcardFront,de.ephemera.postcardBack,Kn*.285,Kn*.285/.78,Wn*.76,_i*.445,3.5*Math.PI/180,0,.085,1]];for(let[Le,je,et,We,yt,ut,Oe,en,Fn,Qn,Xn,fa]of se){let Li=Po(yt,ut,10,4,!1,Oe,en,0,Fn),Di=Po(yt,ut,10,4,!0,Oe,en,0,Fn);Mt.push(Li.geo,Di.geo);let Ir=new Ai({map:et,transparent:!0,alphaTest:.08,roughness:.72,metalness:.04,side:Ti}),Js=new Ai({map:We,transparent:!0,alphaTest:.08,roughness:.86,metalness:0,side:Ti});Et.push(Ir,Js);let Ji=new Rn(Li.geo,Ir),fs=new Rn(Di.geo,Js);Ji.castShadow=!0,Ji.userData=fs.userData={kind:"ephemeron",ephemeron:je};let Cs=tt[Le],Ks={kind:je,frontMesh:Ji,backMesh:fs,fBx:Li.bx,fBy:Li.by,bBx:Di.bx,bBy:Di.by,cx:Oe,cy:en,ox:Qn,oy:Xn,wSign:fa,hTgt:0,hAmt:0,hLast:0,fTgt:0,fAmt:0,fLast:0};Do(Li.geo,Li.bx,Li.by,Ks,.011,!1,Cs),Do(Di.geo,Di.bx,Di.by,Ks,.008,!0,Cs),Cs.pivot.add(Ji,fs),Cs.ephemeron=Ks,_t.push(Ji,fs)}let Me=0,Xe=!1,Ue=null,Ke=null,rt=0,Re=null,Ne=null,Qe=-1,fe=null,Pe=null,Ie=null,qe=null,Ye=null,nt=null,Ct=null,At=null,pt=null,It=null,Pt=null,mt=null,Vt=null,Cn=null,li=null,Vi=!1,As=!1,xi=[],cs=ie?0:.6,En=-1,Rs=1,hs=0,Xi=0,$i=0,qi=0,qs=.5,Yi=.5,ha=0,Ys=!0,us=null,ds=!1,ua=1.6,da=1.4,Zi=1.45,re=N.current,pe={mrz:null,visa:null,flap:null,reprint:null},Ae=(Le)=>{if(pe[Le]!==null)window.clearTimeout(pe[Le]),pe[Le]=null},Ee=()=>{Ne=performance.now(),Qe=-1,A(),ve()},Te=(Le)=>tt.forEach((je)=>{if(je.ephemeron)je.ephemeron.hTgt=je.ephemeron.kind===Le?1:0}),it=(Le)=>{if(Ke!==Le)Ke=Le,de.redrawS01Right(Le),ve()},xt=(Le,je=!1)=>{let et=Re!==Le;if(Re=Le,et)de.redrawS02Left(Le),de.redrawS02Right(Le),ve();if(je)Ee();else if(et)Ne=null,de.redrawS02Flap(Le,1),ve()},Ze=(Le,je=Ie)=>{if(fe!==Le||Ie!==je){if(fe=Le,Ie!==je)Ie=je,de.redrawS03Left(je);de.redrawS03Right(Le,je),ve()}},dt=(Le,je,et=nt)=>{if(At===Le&&pt===je&&It===et)return;At=Le,pt=je,It=et,de.redrawS04Right(Le,je,et),ve()},Tt=(Le)=>{if(nt=Le,Ct!==Le)Ct=Le,de.redrawS04Left(Le),ve();dt(Ye,qe,Le)},Dt=(Le,je=!1)=>{let et=qe;if(qe=Le,Ye=null,dt(null,Le,nt),je){if(et===null&&Le!==null)u(!0);else if(et!==null&&Le===null)u(!1);else if(et!==Le)i()}},Gt=(Le)=>{if(mt!==Le)mt=Le,de.redrawS05Left(Le),ve()},vt=(Le)=>{if(Cn!==Le)Cn=Le,de.redrawS05Right(Le),ve()},Xt=(Le)=>{if(li!==Le)li=Le,de.redrawS06Left(Le),ve()},yn=(Le,je=!1)=>{if(Vi!==Le||As!==je)Vi=Le,As=je,de.redrawS06Right(xi,Le,je),ve()},cn=()=>{if(En=-1,$i=0,Te(null),it(Ue),Ze(null,Pe),Ye=null,nt!==null)Tt(null);else dt(null,qe,null);if(Gt(Pt),vt(Vt),Xt(null),Vi||As)yn(!1,!1)},un=new xo,Sn=new st,He={id:-1,sx:0,sy:0,lx:0,lt:0,vx:0,av:0,dir:null,leaf:0,tgt:N.current,prog:0,active:!1},Nn=(Le,je)=>{let et=ue.domElement.getBoundingClientRect();if(et.width<=0||et.height<=0)return null;return Sn.set((Le-et.left)/et.width*2-1,-((je-et.top)/et.height)*2+1),un.setFromCamera(Sn,Be),un.intersectObjects(_t,!1)[0]??null},on=(Le,je,et)=>{if(!je||et<1||et>6){En=-1;return}let We=je.y*2-1;if(Math.abs(We)<.32){En=-1;return}if(Le.kind==="leafFront"&&Le.leafIndex===et&&et<=5&&je.x>=.78){En=et,Rs=We>=0?1:-1;return}if(Le.kind==="leafBack"&&Le.leafIndex===et-1&&et>=2&&je.x<=.22){En=et-1,Rs=We>=0?1:-1;return}En=-1},Vn=(Le,je,et,We)=>{if(Le)En=-1,H("pointer");else on(je,et,We),H("grab")},Bn=(Le,je)=>{if(He.active)return;let et=Nn(Le,je);if(ua=Sn.x*4.4,da=Sn.y*3.2,!et){ds=!1,Zi=1.4,cn(),H("default");return}let We=et.object.userData,yt=N.current,ut=et.uv;if(yt===0&&We.kind==="leaf"&&We.leafIndex===0){let Oe=ut?.x??.5,en=ut?.y??.5,Fn=Oe>=.62;ds=Fn,Zi=Fn?2.85:1.75,qs=Oe,Yi=en,$i=1,Te(null),En=-1,H("grab");return}if(ds=!1,$i=0,Zi=1.5,We.kind==="ephemeron"&&We.ephemeron){En=-1,Te(We.ephemeron),H("pointer");return}if(Te(null),ut){if(yt===1&&We.kind==="leafBack"&&We.leafIndex===0){En=-1,H(bn(ut,de.hitRegions.s01Left)?"pointer":"grab");return}if(yt===1&&We.kind==="leafFront"&&We.leafIndex===1){let Oe=bn(ut,de.hitRegions.s01Right);it(Oe?.index??Ue),Vn(Oe,We,ut,yt);return}if(yt===2&&We.kind==="flapBack"&&rn.visible&&ln<-1.2){En=-1,H("pointer");return}if(yt===2&&We.kind==="leafFront"&&We.leafIndex===2){En=-1,H(bn(ut,de.hitRegions.s02Right)?"pointer":"grab");return}if(yt===2&&We.kind==="flapFront"&&rn.visible&&ln>-.6){En=-1,H(bn(ut,de.hitRegions.s02Flap)?"pointer":"default");return}if(yt===3&&We.kind==="leafBack"&&We.leafIndex===2){let Oe=bn(ut,de.hitRegions.s03Left);Ze(null,Oe?.index??Pe),Vn(Oe,We,ut,yt);return}if(yt===3&&We.kind==="leafFront"&&We.leafIndex===3){let Oe=bn(ut,de.hitRegions.s03Right);Ze(Oe?.kind==="stack"?Oe.index??null:null,Oe?.kind==="milestone"?Oe.index??null:Pe),Vn(Oe,We,ut,yt);return}if(yt===4&&We.kind==="leafBack"&&We.leafIndex===3){let Oe=bn(ut,de.hitRegions.s04Left);Tt(Oe?.index??null),Vn(Oe,We,ut,yt);return}if(yt===4&&We.kind==="leafFront"&&We.leafIndex===4){if(nt!==null)Tt(null);let Oe=bn(ut,de.hitRegions.s04Right);Ye=Oe?.kind==="visa"?Oe.id:null,dt(Ye,qe,null),Vn(Oe,We,ut,yt);return}if(yt===5&&We.kind==="leafBack"&&We.leafIndex===4){let Oe=bn(ut,de.hitRegions.s05Left),en=Oe?.index??Pt;Gt(en),vt(en!==null&&en<5?en:Vt),Vn(Oe,We,ut,yt);return}if(yt===5&&We.kind==="leafFront"&&We.leafIndex===5){let Oe=bn(ut,de.hitRegions.s05Right),en=Oe?.index??Vt;vt(en),Gt(en!==null&&en<5?en:Pt),Vn(Oe,We,ut,yt);return}if(yt===6&&We.kind==="leafBack"&&We.leafIndex===5){let Oe=bn(ut,de.hitRegions.s06Left);Xt(Oe?.id??null),yn(!1),Vn(Oe,We,ut,yt);return}if(yt===6&&We.kind==="leafFront"&&We.leafIndex===6){En=-1;let Oe=bn(ut,de.hitRegions.s06Right);if(yn(Boolean(Oe&&Oe.kind==="stamp-zone"),Boolean(Oe&&Oe.kind==="stamp-clear")),Xt(null),ut.x>.58&&ut.y<.34)Zi=2.4;H(Oe?"pointer":"grab");return}}cn(),on(We,ut,yt),H("grab")},Zs=(Le,je)=>{let et=Nn(Le,je);if(!et)return;let We=et.object.userData,yt=N.current,ut=et.uv;if(We.kind==="ephemeron"){if(i(),We.ephemeron==="hello")if(yt===1)rt=(rt+1)%4,de.redrawHelloSticker(rt);else O.current(1);else if(We.ephemeron==="mascot")if(yt===4)Dt(qe===null?h.visas.projects[0]?.id??"agent-platform":null,!0);else O.current(4);else if(We.ephemeron==="postcard"){let Oe=tt[5]?.ephemeron;if(yt===5&&Oe)if(Oe.fTgt>.5&&et.uv&&et.uv.x>.5&&et.uv.y<.45)window.open("https://default-coder.lovemyrmb.cn/","_blank","noopener,noreferrer");else Oe.fTgt=Oe.fTgt>.5?0:1,u(Oe.fTgt===1),ve();else O.current(5)}return}if(yt===0&&We.kind==="leaf"&&We.leafIndex===0){F.current();return}if(yt===7&&We.kind==="leaf"&&We.leafIndex===6){O.current(0);return}if(ut){if(yt===1&&We.kind==="leafBack"&&We.leafIndex===0){let Oe=bn(ut,de.hitRegions.s01Left);if(Oe?.kind==="portrait"){Me=(Me+1)%3,I(),de.redrawS01Left(Me,Xe),ve();return}if(Oe?.kind==="mrz"){Xe=!0,R(),de.redrawS01Left(Me,!0),ve(),Ae("mrz"),pe.mrz=window.setTimeout(()=>{Xe=!1,pe.mrz=null,de.redrawS01Left(Me,!1),ve()},2600);return}}if(yt===1&&We.kind==="leafFront"&&We.leafIndex===1){let Oe=bn(ut,de.hitRegions.s01Right);if(Oe?.index!==void 0){i(),Ue=Ue===Oe.index?null:Oe.index,it(Ue);return}}if(yt===2&&We.kind==="flapBack"&&rn.visible&&ln<-1.2){Ae("flap"),oe=0,p(!0),ve();return}if(yt===2&&We.kind==="leafFront"&&We.leafIndex===2){let Oe=bn(ut,de.hitRegions.s02Right);if(Oe){let en=Re===Oe.id?null:Oe.id;if(oe<-.5)oe=0,p(!0),ve();if(en===null)i();xt(en,en!==null);return}}if(yt===2&&We.kind==="flapFront"&&rn.visible&&ln>-.6){let Oe=bn(ut,de.hitRegions.s02Flap);if(Oe){if(Oe.kind==="flap-toggle")oe=ca,p(!1),ve();else if(Oe.kind==="flap-reprint")Ee();else if(Oe.kind==="flap-back")i(),xt(null,!1);else if(Oe.kind==="chapter")xt(Oe.id,!0);return}}if(yt===3&&We.kind==="leafBack"&&We.leafIndex===2){let Oe=bn(ut,de.hitRegions.s03Left);if(Oe?.kind==="milestone"&&Oe.index!==void 0){i(),Pe=Pe===Oe.index?null:Oe.index,Ze(null,Pe);return}}if(yt===3&&We.kind==="leafFront"&&We.leafIndex===3){let Oe=bn(ut,de.hitRegions.s03Right);if(Oe?.kind==="milestone"&&Oe.index!==void 0){i(),Pe=Pe===Oe.index?null:Oe.index,Ze(null,Pe);return}if(Oe?.projectId){i(),z.current=Oe.projectId,O.current(4);return}}if(yt===4&&We.kind==="leafBack"&&We.leafIndex===3){let Oe=bn(ut,de.hitRegions.s04Left);if(Oe?.index!==void 0){i(),Tt(nt===Oe.index?null:Oe.index);return}}if(yt===4&&We.kind==="leafFront"&&We.leafIndex===4){let Oe=bn(ut,de.hitRegions.s04Right);if(Oe){if(Oe.kind==="visa")Dt(Oe.id,!0);else if(Oe.kind==="visa-back")Dt(null,!0);else if(Oe.kind==="link"&&Oe.url)i(),window.open(Oe.url,"_blank","noopener,noreferrer");return}}if(yt===5&&We.kind==="leafBack"&&We.leafIndex===4){let Oe=bn(ut,de.hitRegions.s05Left);if(Oe?.index!==void 0){i(),Pt=Pt===Oe.index?null:Oe.index,Vt=Pt,Gt(Pt),vt(Vt);return}}if(yt===5&&We.kind==="leafFront"&&We.leafIndex===5){let Oe=bn(ut,de.hitRegions.s05Right);if(Oe?.kind==="link"&&Oe.url){i(),window.open(Oe.url,"_blank","noopener,noreferrer");return}if(Oe?.index!==void 0){i(),Vt=Vt===Oe.index?null:Oe.index,Pt=Vt!==null&&Vt<5?Vt:null,vt(Vt),Gt(Pt);return}}if(yt===6&&We.kind==="leafBack"&&We.leafIndex===5){let Oe=bn(ut,de.hitRegions.s06Left);if(Oe?.url){i(),window.open(Oe.url,"_blank","noopener,noreferrer");return}}if(yt===6&&We.kind==="leafFront"&&We.leafIndex===6){let Oe=bn(ut,de.hitRegions.s06Right);if(Oe?.kind==="stamp-clear"){xi.length=0,Vi=!1,As=!1,de.redrawS06Right(xi,!1,!1),i(),ve();return}if(Oe?.kind==="stamp-zone"){if(xi.length>=8)xi.shift();let en=xi.length;if(xi.push({u:ut.x,v:ut.y,variant:en%4,angle:L[en%L.length]}),Vi=!1,As=!1,de.redrawS06Right(xi,!1,!1),w(),!ie)Xi=-1.65;ve();return}}if(yt>=1&&yt<=6){if(We.kind==="leafFront"&&ut.x>.84&&yt<7)F.current();else if(We.kind==="leafBack"&&ut.x<.16&&yt>0)U.current()}}},vi=(Le)=>{if(Le.button!==0)return;ve();let je=Nn(Le.clientX,Le.clientY);Object.assign(He,{id:Le.pointerId,sx:Le.clientX,sy:Le.clientY,lx:Le.clientX,lt:performance.now(),vx:0,av:r(je?.uv?je.uv.y*2-1:Sn.y,-1,1),dir:null,prog:0,active:!1})},Pi=(Le)=>{if(ve(),He.id!==Le.pointerId){Bn(Le.clientX,Le.clientY);return}let je=Le.clientX-He.sx,et=Le.clientY-He.sy,We=performance.now();if(He.vx=(Le.clientX-He.lx)/Math.max(1,We-He.lt),He.lx=Le.clientX,He.lt=We,!He.active){if(Math.abs(je)<7&&Math.abs(et)<7)return;if(Math.abs(et)>Math.abs(je)*1.2){He.id=-1;return}let ut=N.current;if(je<0&&ut<7)He.dir="forward",He.leaf=ut,He.tgt=ut+1;else if(je>0&&ut>0)He.dir="backward",He.leaf=ut-1,He.tgt=ut-1;else{He.id=-1;return}He.active=!0,ds=!1,cn(),H("grabbing"),ue.domElement.setPointerCapture(Le.pointerId)}let yt=Math.max(220,ue.domElement.getBoundingClientRect().width*.34);He.prog=r(Math.abs(He.dir==="forward"?Math.min(0,je):Math.max(0,je))/yt,0,1)},Kt=(Le)=>{if(He.id!==Le.pointerId)return;let{active:je,dir:et,prog:We,vx:yt}=He;if(He.id=-1,He.active=!1,He.dir=null,ue.domElement.hasPointerCapture(Le.pointerId))ue.domElement.releasePointerCapture(Le.pointerId);if(!je||!et){Zs(Le.clientX,Le.clientY);return}if(H("grab"),We>=.35||(et==="forward"?-yt:yt)>.45)if(et==="forward")F.current();else U.current();else if(We>.08)u(!1)},Ln=()=>{if(!He.active)ds=!1,Zi=1.4,cn(),H("default"),ve()},ii=(Le)=>{if(Z(Le.target,P.current))return;let je=Math.abs(Le.deltaX)>Math.abs(Le.deltaY)?Le.deltaX:Le.deltaY;if(Math.abs(je)<24)return;Le.preventDefault();let et=performance.now(),We=N.current;if(et-W.current<Ex)return;if(je>0&&We<7)W.current=et,F.current();else if(je<0&&We>0)W.current=et,U.current()},mn=(Le)=>{if(Le.key!=="Escape")return;if(qe!==null)Le.preventDefault(),Dt(null,!0);else if(Re!==null)Le.preventDefault(),xt(null,!1)},In=(Le)=>{if(Le.preventDefault(),he)window.cancelAnimationFrame(he),he=0;B.current?.()},gn=ue.domElement;gn.addEventListener("pointerdown",vi),gn.addEventListener("pointermove",Pi),gn.addEventListener("pointerup",Kt),gn.addEventListener("pointercancel",Kt),gn.addEventListener("pointerleave",Ln),gn.addEventListener("wheel",ii,{passive:!1}),gn.addEventListener("webglcontextlost",In),window.addEventListener("keydown",mn);let Cr=new ResizeObserver((Le)=>{let je=Le[0]?.contentRect;if(!je)return;let et=Math.max(1,Math.round(je.width)),We=Math.max(1,Math.round(je.height));le=et<1024,Be.aspect=et/We,lt=nf(et,We),Be.updateProjectionMatrix(),ue.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),ue.setSize(et,We,!1),ve()});Cr.observe(q),document.fonts?.ready.then(()=>{if(!we)de.redrawFonts()});let th=(Le)=>{he=0;let je=r((Le-xe)/1e3,.001,.05);xe=Le;let et=N.current;if(et!==re){if(de.ensureState(et),re=et,cn(),et!==1&&Ue!==null)Ue=null,it(null);if(et!==2&&Re!==null)xt(null,!1);if(et!==3&&Pe!==null)Pe=null,Ze(null,null);if(Ae("visa"),et!==4&&qe!==null)Dt(null,!1);else if(et===4&&z.current){let Pn=z.current;z.current=null,pe.visa=window.setTimeout(()=>{Dt(Pn,!0),pe.visa=null,ve()},360)}if(et!==5){if(tt[5]?.ephemeron)tt[5].ephemeron.fTgt=0;if(Pt!==null)Pt=null,Gt(null);if(Vt!==null)Vt=null,vt(null)}if(Ae("flap"),Ae("reprint"),et===2)rn.visible=!0,ln=oe=ca,pe.flap=window.setTimeout(()=>{if(oe=0,p(!0),pe.flap=null,ve(),!ie)pe.reprint=window.setTimeout(()=>{Ee(),pe.reprint=null},220)},280);else Ne=null,oe=ca;us=et===6&&!ie?Le:null}let We=1-Math.exp(-10.5*je),yt=1-Math.exp(-14*je),ut=He.active||Ne!==null||us!==null;if(Ne!==null){let Pn=Math.min(1,(Le-Ne)/Tx),bt=Math.floor(Pn*15);if(Pn>=1)Ne=null,Qe=-1,de.redrawS02Flap(Re,1);else if(bt!==Qe)Qe=bt,de.redrawS02Flap(Re,.14+Pn*.86)}let Oe=et===0&&!He.active?$i:0;if(qi=c(qi,Oe,yt),qi<.008&&Oe===0){if(qi=0,!Ys)de.updateCoverRipple(qs,Yi,0),Ys=!0}else if(ut=!0,qi>=.008&&Le-ha>=32)ha=Le,Ys=!1,de.updateCoverRipple(qs,Yi,qi);if(Math.abs(hs)>4e-4||Math.abs(Xi)>.004)Xi+=(-240*hs-18*Xi)*je,hs+=Xi*je,ut=!0;else hs=Xi=0;let en=He.active&&He.dir?{x:c(Ar(et,le).x,Ar(He.tgt,le).x,He.prog),zoom:c(Ar(et,le).zoom,Ar(He.tgt,le).zoom,He.prog)}:Ar(et,le);if(cs>5e-4)cs=ni(cs,0,We),ut=!0;else cs=0;let Fn=ni(wt.position.x,en.x,We);if(Fn!==en.x)ut=!0;wt.position.x=Fn,wt.position.z=cs+hs;let Qn=ie?0:Sn.x*.14,Xn=ie?-.05:-.05+Sn.y*.1,fa=lt*en.zoom,Li=ni(Be.position.x,Qn,We),Di=ni(Be.position.y,Xn,We),Ir=ni(Be.position.z,fa,We);if(Li!==Qn||Di!==Xn||Ir!==fa)ut=!0;Be.position.set(Li,Di,Ir),Be.lookAt(0,0,0);let Js=ua,Ji=da,fs=Zi;if(us!==null){let Pn=(Le-us)/680;if(Pn>=1)us=null;else Js=c(.4,3.6,Pn),Ji=-1.5,fs=1.6+Math.sin(Pn*Math.PI)*1.5}let Cs=ni(ct.position.x,Js,We),Ks=ni(ct.position.y,Ji,We),nh=ni(ct.intensity,fs,We);if(Cs!==Js||Ks!==Ji||nh!==fs)ut=!0;ct.position.x=Cs,ct.position.y=Ks,ct.intensity=nh;let ih=ni(ln,oe,We);if(ih!==oe)ut=!0;if(ln=ih,rn.rotation.y=ln,et!==2&&Math.abs(ln-ca)<.08)rn.visible=!1;let sh=!1;for(let Pn=0;Pn<Ao;Pn++){let bt=tt[Pn],rh=He.active&&He.leaf===Pn&&He.dir!==null;if(rh)bt.targetAngle=He.dir==="forward"?-Math.PI*He.prog:-Math.PI+Math.PI*He.prog,bt.angle=c(bt.angle,bt.targetAngle,.55),ut=!0;else if(bt.targetAngle=Pn===0&&et===0&&!He.active&&ds?-8*Math.PI/180:Pn<et?-Math.PI:0,bt.angle=ni(bt.angle,bt.targetAngle,yt),bt.angle!==bt.targetAngle)ut=!0;let pa=r(-bt.angle/Math.PI,0,1);if(pa>.02&&pa<.98)sh=!0;bt.pivot.position.z=c((Ao-1-Pn)*la,Pn*la,pa)+Math.sin(pa*Math.PI)*.055,bt.pivot.rotation.y=bt.angle;let ah=St(Pn,et)&&!(Pn===2&&et===2&&ln<-.15)?1:0;if(bt.openAmt=ni(bt.openAmt,ah,yt),bt.openAmt!==ah)ut=!0;let No=!He.active&&En===Pn&&!ie?1:0;if(No>0)bt.peelCornerY=c(bt.peelCornerY,Rs,yt);if(bt.peelAmt=ni(bt.peelAmt,No,yt),bt.peelAmt!==No)ut=!0;let oh=rh?He.av:0;if(bt.twistAmt=ni(bt.twistAmt,oh,yt),bt.twistAmt!==oh)ut=!0;let lh=!1;if(bt.ephemeron){let fn=bt.ephemeron,hh=ie?0:fn.hTgt;if(fn.hAmt=ni(fn.hAmt,hh,yt),fn.fAmt=ie?fn.fTgt:ni(fn.fAmt,fn.fTgt,We),fn.hAmt!==hh||fn.fAmt!==fn.fTgt)ut=!0;lh=Math.abs(fn.hAmt-fn.hLast)>6e-4||Math.abs(fn.fAmt-fn.fLast)>6e-4}let ch=!bt.isHardcover&&bt.fBx&&bt.fBy&&bt.bBx&&bt.bBy&&(Math.abs(bt.angle-bt.lastA)>6e-4||Math.abs(bt.openAmt-bt.lastO)>6e-4||Math.abs(bt.peelAmt-bt.lastP)>6e-4||bt.peelAmt>.001&&Math.abs(bt.peelCornerY-bt.lastPY)>.004||Math.abs(bt.twistAmt-bt.lastT)>6e-4);if(ch)Lo(bt.frontMesh.geometry,bt.fBx,bt.fBy,.003,bt),Lo(bt.backMesh.geometry,bt.bBx,bt.bBy,-.003,bt),bt.lastA=bt.angle,bt.lastO=bt.openAmt,bt.lastP=bt.peelAmt,bt.lastPY=bt.peelCornerY,bt.lastT=bt.twistAmt;if(bt.ephemeron&&(ch||lh)){let fn=bt.ephemeron;Do(fn.frontMesh.geometry,fn.fBx,fn.fBy,fn,.011,!1,bt),Do(fn.backMesh.geometry,fn.bBx,fn.bBy,fn,.008,!0,bt),fn.hLast=fn.hAmt,fn.fLast=fn.fAmt}}if(me.visible=et>=1&&et<=6&&!sh&&!He.active,ue.render(Ce,Be),ut&&!we)he=window.requestAnimationFrame(th)};return ce=th,ve(),()=>{if(we=!0,X.current=null,V.removeEventListener("change",ae),he)window.cancelAnimationFrame(he);if(Object.keys(pe).forEach((Le)=>Ae(Le)),Cr.disconnect(),gn.removeEventListener("pointerdown",vi),gn.removeEventListener("pointermove",Pi),gn.removeEventListener("pointerup",Kt),gn.removeEventListener("pointercancel",Kt),gn.removeEventListener("pointerleave",Ln),gn.removeEventListener("wheel",ii),gn.removeEventListener("webglcontextlost",In),window.removeEventListener("keydown",mn),de.dispose(),Se.dispose(),_e.dispose(),Ge.dispose(),Mt.forEach((Le)=>Le.dispose()),Et.forEach((Le)=>Le.dispose()),ue.dispose(),gn.parentNode===q)q.removeChild(gn)}},[h]),t("div",{ref:P,className:"fixed inset-0 z-15 overflow-hidden select-none",children:[e("div",{ref:D,className:`h-full w-full ${k==="grabbing"?"cursor-grabbing":k==="pointer"?"cursor-pointer":k==="grab"?"cursor-grab":"cursor-default"}`}),e(Rx,{state:o,data:h})]})}var pM=Cx;export{Cx as ThreePassportBook,pM as default};
