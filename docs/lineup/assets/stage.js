(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ih=0,Dl=1,Ph=2;var Ki=1,Lh=2,Yn=3,li=0,rn=1,En=2,gi=0,ci=1,Rr=2,Ul=3,Nl=4,Dh=5,Ii=100,Uh=101,Nh=102,Fh=103,kh=104,Oh=200,Bh=201,zh=202,Vh=203,po=204,mo=205,Hh=206,Gh=207,Wh=208,Xh=209,qh=210,Yh=211,Zh=212,Jh=213,$h=214,ko=0,Oo=1,Bo=2,Yi=3,zo=4,Vo=5,Ho=6,Go=7,Wo=0,jh=1,Kh=2,xi=0,Qh=1,tu=2,eu=3,nu=4,iu=5,su=6,ru=7,wl="attached",ou="detached",Fl=300,Qi=301,ts=302,Xo=303,qo=304,Cr=306,go=1e3,Ci=1001,xo=1002,hn=1003,au=1004;var Ir=1005;var xn=1006,Yo=1007;var Di=1008,kl=1008,On=1009,Ol=1010,Bl=1011,ks=1012,Zo=1013,Ui=1014,An=1015,Os=1016,Jo=1017,$o=1018,Bs=1020,zl=35902,Vl=35899,Hl=1021,Gl=1022,yn=1023,Is=1026,zs=1027,jo=1028,Ko=1029,Wl=1030,Qo=1031;var ta=1033,Pr=33776,Lr=33777,Dr=33778,Ur=33779,ea=35840,na=35841,ia=35842,sa=35843,ra=36196,oa=37492,aa=37496,la=37808,ca=37809,ha=37810,ua=37811,fa=37812,da=37813,pa=37814,ma=37815,ga=37816,xa=37817,_a=37818,va=37819,ya=37820,Ma=37821,ba=36492,Sa=36494,wa=36495,Ta=36283,Ea=36284,Aa=36285,Ra=36286;var cr=2300,_o=2301,fo=2302,Tl=2400,El=2401,Al=2402;var lu=3200,cu=3201;var Ca=0,hu=1,_i="",Be="srgb",Zi="srgb-linear",hr="linear",ge="srgb";var qi=7680;var Rl=519,uu=512,fu=513,du=514,Xl=515,pu=516,mu=517,gu=518,xu=519,Cl=35044,Ni=35048;var ql="300 es",Nn=2e3,ur=2001;var hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nh=1234567,ar=Math.PI/180,Ps=180/Math.PI;function es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Yl(i,t){return(i%t+t)%t}function Gf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Wf(i,t,e){return i!==t?(e-i)/(t-i):0}function lr(i,t,e){return(1-e)*i+e*t}function Xf(i,t,e,n){return lr(i,t,1-Math.exp(-e*n))}function qf(i,t=1){return t-Math.abs(Yl(i,t*2)-t)}function Yf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Jf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $f(i,t){return i+Math.random()*(t-i)}function jf(i){return i*(.5-Math.random())}function Kf(i){i!==void 0&&(nh=i);let t=nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qf(i){return i*ar}function td(i){return i*Ps}function ed(i){return(i&i-1)===0&&i!==0}function nd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function id(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Zl={DEG2RAD:ar,RAD2DEG:Ps,generateUUID:es,clamp:se,euclideanModulo:Yl,mapLinear:Gf,inverseLerp:Wf,lerp:lr,damp:Xf,pingpong:qf,smoothstep:Yf,smootherstep:Zf,randInt:Jf,randFloat:$f,randFloatSpread:jf,seededRandom:Kf,degToRad:Qf,radToDeg:td,isPowerOfTwo:ed,ceilPowerOfTwo:nd,floorPowerOfTwo:id,setQuaternionFromProperEuler:sd,normalize:tn,denormalize:Rs},ce=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),x=Math.atan2(I,p*y);m=Math.sin(m*x)/I,a=Math.sin(a*x)/I}let b=a*y;if(l=l*m+f*b,c=c*m+d*b,h=h*m+g*b,u=u*m+_*b,m===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ih.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new X,ih=new ui,Yt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],M=s[4],b=s[7],I=s[2],x=s[5],v=s[8];return r[0]=o*_+a*y+l*I,r[3]=o*m+a*M+l*x,r[6]=o*p+a*b+l*v,r[1]=c*_+h*y+u*I,r[4]=c*m+h*M+u*x,r[7]=c*p+h*b+u*v,r[2]=f*_+d*y+g*I,r[5]=f*m+d*M+g*x,r[8]=f*p+d*b+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(el.makeScale(t,e)),this}rotate(t){return this.premultiply(el.makeRotation(-t)),this}translate(t,e){return this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},el=new Yt;function Jl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _u(){let i=fr("canvas");return i.style.display="block",i}var sh={};function Ls(i){i in sh||(sh[i]=!0,console.warn(i))}function vu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rd(){let i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:t,whitePoint:n,transfer:hr,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var le=rd();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=fr("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},od=0,Ds=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ad=0,il=new X,un=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=xn,o=Di,a=yn,l=On,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=es(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case go:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case go:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Fl;un.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(d+1)/2,I=(p+1)/2,x=(h+f)/4,v=(u+_)/4,R=(g+m)/4;return M>b&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=x/n,r=v/n):b>I?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=x/s,r=R/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=v/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new un(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},dr=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),Yr.subVectors(this.max,er),gs.subVectors(t.a,er),xs.subVectors(t.b,er),_s.subVectors(t.c,er),bi.subVectors(xs,gs),Si.subVectors(_s,xs),Hi.subVectors(gs,_s);let e=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-Hi.z,Hi.y,bi.z,0,-bi.x,Si.z,0,-Si.x,Hi.z,0,-Hi.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-Hi.y,Hi.x,0];return!sl(e,gs,xs,_s,Yr)||(e=[1,0,0,0,1,0,0,0,1],!sl(e,gs,xs,_s,Yr))?!1:(Zr.crossVectors(bi,Si),e=[Zr.x,Zr.y,Zr.z],sl(e,gs,xs,_s,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ni=[new X,new X,new X,new X,new X,new X,new X,new X],Ln=new X,qr=new Fn,gs=new X,xs=new X,_s=new X,bi=new X,Si=new X,Hi=new X,er=new X,Yr=new X,Zr=new X,Gi=new X;function sl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ld=new Fn,nr=new X,rl=new X,Xn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ld.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(rl)),this.expandByPoint(nr.copy(t.center).sub(rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ii=new X,ol=new X,Jr=new X,wi=new X,al=new X,$r=new X,ll=new X,pr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ol.copy(t).add(e).multiplyScalar(.5),Jr.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Jr),a=wi.dot(this.direction),l=-wi.dot(Jr),c=wi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ol).addScaledVector(Jr,f),d}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){al.subVectors(e,t),$r.subVectors(n,t),ll.crossVectors(al,$r);let o=this.direction.dot(ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wi.subVectors(this.origin,t);let l=a*this.direction.dot($r.crossVectors(wi,$r));if(l<0)return null;let c=a*this.direction.dot(al.cross(wi));if(c<0||l+c>o)return null;let h=-a*wi.dot(ll);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cd,t,hd)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ti.crossVectors(n,mn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ti.crossVectors(n,mn)),Ti.normalize(),jr.crossVectors(mn,Ti),s[0]=Ti.x,s[4]=jr.x,s[8]=mn.x,s[1]=Ti.y,s[5]=jr.y,s[9]=mn.y,s[2]=Ti.z,s[6]=jr.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],M=n[7],b=n[11],I=n[15],x=s[0],v=s[4],R=s[8],w=s[12],E=s[1],k=s[5],F=s[9],O=s[13],T=s[2],D=s[6],N=s[10],U=s[14],L=s[3],B=s[7],W=s[11],q=s[15];return r[0]=o*x+a*E+l*T+c*L,r[4]=o*v+a*k+l*D+c*B,r[8]=o*R+a*F+l*N+c*W,r[12]=o*w+a*O+l*U+c*q,r[1]=h*x+u*E+f*T+d*L,r[5]=h*v+u*k+f*D+d*B,r[9]=h*R+u*F+f*N+d*W,r[13]=h*w+u*O+f*U+d*q,r[2]=g*x+_*E+m*T+p*L,r[6]=g*v+_*k+m*D+p*B,r[10]=g*R+_*F+m*N+p*W,r[14]=g*w+_*O+m*U+p*q,r[3]=y*x+M*E+b*T+I*L,r[7]=y*v+M*k+b*D+I*B,r[11]=y*R+M*F+b*N+I*W,r[15]=y*w+M*O+b*U+I*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,b=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,I=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,x=e*y+n*M+s*b+r*I;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=y*v,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*v,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*v,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*v,t[4]=M*v,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*v,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*v,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*v,t[8]=b*v,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*p-e*u*p)*v,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*v,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*v,t[12]=I*v,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*v,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*v,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*v,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,y=l*c,M=l*h,b=l*u,I=n.x,x=n.y,v=n.z;return s[0]=(1-(_+p))*I,s[1]=(d+b)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(d-b)*x,s[5]=(1-(f+p))*x,s[6]=(m+y)*x,s[7]=0,s[8]=(g+M)*v,s[9]=(m-y)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);let c=1/r,h=1/o,u=1/a;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Nn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ur)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Nn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===ur)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vs=new X,Dn=new re,cd=new X(0,0,0),hd=new X(1,1,1),Ti=new X,jr=new X,mn=new X,ah=new re,lh=new ui,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ah,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lh.setFromEuler(this),this.setFromQuaternion(lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ud=0,ch=new X,ys=new ui,si=new re,Kr=new X,ir=new X,fd=new X,dd=new ui,hh=new X(1,0,0),uh=new X(0,1,0),fh=new X(0,0,1),dh={type:"added"},pd={type:"removed"},Ms={type:"childadded",child:null},cl={type:"childremoved",child:null},_e=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Tn,n=new ui,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Yt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(hh,t)}rotateY(t){return this.rotateOnAxis(uh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return ch.copy(t).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hh,t)}translateY(t){return this.translateOnAxis(uh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(ir,Kr,this.up):si.lookAt(Kr,ir,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(si),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};_e.DEFAULT_UP=new X(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new X,ri=new X,hl=new X,oi=new X,bs=new X,Ss=new X,ph=new X,ul=new X,fl=new X,dl=new X,pl=new Me,ml=new Me,gl=new Me,Ri=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),ri.subVectors(n,e),hl.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(ri),l=Un.dot(hl),c=ri.dot(ri),h=ri.dot(hl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(t,e),ml.fromBufferAttribute(t,n),gl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pl,r.x),o.addScaledVector(ml,r.y),o.addScaledVector(gl,r.z),o}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),ri.subVectors(t,e),Un.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Un.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;bs.subVectors(s,n),Ss.subVectors(r,n),ul.subVectors(t,n);let l=bs.dot(ul),c=Ss.dot(ul);if(l<=0&&c<=0)return e.copy(n);fl.subVectors(t,s);let h=bs.dot(fl),u=Ss.dot(fl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(bs,o);dl.subVectors(t,r);let d=bs.dot(dl),g=Ss.dot(dl);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ss,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return ph.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(ph,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(bs,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function xl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Yl(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xl(o,r,t+1/3),this.g=xl(o,r,t),this.b=xl(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return le.workingToColorSpace($e.copy(this),t),Math.round(se($e.r*255,0,255))*65536+Math.round(se($e.g*255,0,255))*256+Math.round(se($e.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Be){le.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Qr);let n=lr(Ei.h,Qr.h,e),s=lr(Ei.s,Qr.s,e),r=lr(Ei.l,Qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Pt;Pt.NAMES=yu;var md=0,fi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=es(),this.name="",this.type="Material",this.blending=ci,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==po&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fn=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new X,to=new ce,gd=0,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cl&&(t.usage=this.usage),t}};var Us=class extends Ae{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var gr=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xr=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gn=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},xd=0,wn=new re,_l=new _e,ws=new X,gn=new Fn,sr=new Fn,We=new X,_n=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jl(t)?xr:gr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return _l.lookAt(t),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(gn.min,sr.min),gn.expandByPoint(We),We.addVectors(gn.max,sr.max),gn.expandByPoint(We)):(gn.expandByPoint(sr.min),gn.expandByPoint(sr.max))}gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)We.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(t,c),We.add(ws)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new X,l[R]=new X;let c=new X,h=new X,u=new X,f=new ce,d=new ce,g=new ce,_=new X,m=new X;function p(R,w,E){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,E),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let k=1/(d.x*g.y-g.x*d.y);isFinite(k)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(k),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(k),a[R].add(_),a[w].add(_),a[E].add(_),l[R].add(m),l[w].add(m),l[E].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,w=y.length;R<w;++R){let E=y[R],k=E.start,F=E.count;for(let O=k,T=k+F;O<T;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new X,b=new X,I=new X,x=new X;function v(R){I.fromBufferAttribute(s,R),x.copy(I);let w=a[R];M.copy(w),M.sub(I.multiplyScalar(I.dot(w))).normalize(),b.crossVectors(x,w);let k=b.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,k)}for(let R=0,w=y.length;R<w;++R){let E=y[R],k=E.start,F=E.count;for(let O=k,T=k+F;O<T;O+=3)v(t.getX(O+0)),v(t.getX(O+1)),v(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,u=new X;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ae(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mh=new re,Wi=new pr,eo=new Xn,gh=new X,no=new X,io=new X,so=new X,vl=new X,ro=new X,xh=new X,oo=new X,ze=class extends _e{constructor(t=new _n,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(vl.fromBufferAttribute(u,t),o?ro.addScaledVector(vl,h):ro.addScaledVector(vl.sub(e),h))}e.add(ro)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(eo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(eo,gh)===null||Wi.origin.distanceToSquared(gh)>(t.far-t.near)**2))&&(mh.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(mh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,I=M;b<I;b+=3){let x=a.getX(b),v=a.getX(b+1),R=a.getX(b+2);s=ao(this,p,t,n,c,h,u,x,v,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=a.getX(m),M=a.getX(m+1),b=a.getX(m+2);s=ao(this,o,t,n,c,h,u,y,M,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,I=M;b<I;b+=3){let x=b,v=b+1,R=b+2;s=ao(this,p,t,n,c,h,u,x,v,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=m,M=m+1,b=m+2;s=ao(this,o,t,n,c,h,u,y,M,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _d(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===li,a),l===null)return null;oo.copy(a),oo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:i}}function ao(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,no),i.getVertexPosition(l,io),i.getVertexPosition(c,so);let h=_d(i,t,e,n,no,io,so,xh);if(h){let u=new X;Ri.getBarycoord(xh,no,io,so,u),s&&(h.uv=Ri.getInterpolatedAttribute(s,a,l,c,u,new ce)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(h.normal=Ri.getInterpolatedAttribute(o,a,l,c,u,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new X,materialIndex:0};Ri.getNormal(no,io,so,f.normal),h.face=f,h.barycoord=u}return h}var en=class i extends _n{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gn(c,3)),this.setAttribute("normal",new Gn(h,3)),this.setAttribute("uv",new Gn(u,2));function g(_,m,p,y,M,b,I,x,v,R,w){let E=b/v,k=I/R,F=b/2,O=I/2,T=x/2,D=v+1,N=R+1,U=0,L=0,B=new X;for(let W=0;W<N;W++){let q=W*k-O;for(let Q=0;Q<D;Q++){let rt=Q*E-F;B[_]=rt*y,B[m]=q*M,B[p]=T,c.push(B.x,B.y,B.z),B[_]=0,B[m]=0,B[p]=x>0?1:-1,h.push(B.x,B.y,B.z),u.push(Q/v),u.push(1-W/R),U+=1}}for(let W=0;W<R;W++)for(let q=0;q<v;q++){let Q=f+q+D*W,rt=f+q+D*(W+1),xt=f+(q+1)+D*(W+1),Tt=f+(q+1)+D*W;l.push(Q,rt,Tt),l.push(rt,xt,Tt),L+=6}a.addGroup(d,L,w),d+=L,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function vd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $l(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Mu={clone:ns,merge:je},yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},_r=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new X,_h=new ce,vh=new ce,ln=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,_h,vh),e.subVectors(vh,_h)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ar*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ts=-90,Es=1,bo=class extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Ts,Es,t,e);s.layers=this.layers,this.add(s);let r=new ln(Ts,Es,t,e);r.layers=this.layers,this.add(r);let o=new ln(Ts,Es,t,e);o.layers=this.layers,this.add(o);let a=new ln(Ts,Es,t,e);a.layers=this.layers,this.add(a);let l=new ln(Ts,Es,t,e);l.layers=this.layers,this.add(l);let c=new ln(Ts,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vr=class extends un{constructor(t=[],e=Qi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},So=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:gi});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=xn),new bo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},cn=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},bd={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var di=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var yh=new X,Mh=new Me,bh=new Me,Sd=new X,Sh=new re,lo=new X,yl=new Xn,wh=new re,Ml=new pr,yr=class extends ze{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wl,this.bindMatrix=new re,this.bindMatrixInverse=new re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lo),this.boundingSphere.expandByPoint(lo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yl.copy(this.boundingSphere),yl.applyMatrix4(s),t.ray.intersectsSphere(yl)!==!1&&(wh.copy(s).invert(),Ml.copy(t.ray).applyMatrix4(wh),!(this.boundingBox!==null&&Ml.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ml)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ou?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Mh.fromBufferAttribute(s.attributes.skinIndex,t),bh.fromBufferAttribute(s.attributes.skinWeight,t),yh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=bh.getComponent(r);if(o!==0){let a=Mh.getComponent(r);Sh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Sd.copy(yh).applyMatrix4(Sh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},wo=class extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ji=class extends un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=hn,h=hn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Th=new re,wd=new re,Mr=class i{constructor(t=[],e=[]){this.uuid=es(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new re)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new re;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:wd;Th.multiplyMatrices(a,e[r]),Th.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ji(e,t,t,yn,An);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new wo),this.bones.push(o),this.boneInverses.push(new re().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},pi=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new re,Eh=new re,co=[],Ah=new Fn,Td=new re,rr=new ze,or=new Xn,Xe=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Td)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),Ah.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(Ah)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),or.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,As),Eh.multiplyMatrices(n,As),rr.matrixWorld=Eh,rr.raycast(t,co);for(let o=0,a=co.length;o<a;o++){let l=co[o];l.instanceId=r,l.object=this,e.push(l)}co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(s*this.count),s,this.count,jo,An));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bl=new X,Ed=new X,Ad=new Yt,Hn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bl.subVectors(n,e).cross(Ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(bl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ad.getNormalMatrix(t),s=this.coplanarPoint(bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Xn,Rd=new ce(.5,.5),ho=new X,Fs=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],y=r[12],M=r[13],b=r[14],I=r[15];if(s[0].setComponents(c-o,d-h,p-g,I-y).normalize(),s[1].setComponents(c+o,d+h,p+g,I+y).normalize(),s[2].setComponents(c+a,d+u,p+_,I+M).normalize(),s[3].setComponents(c-a,d-u,p-_,I-M).normalize(),n)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,p-m,I-b).normalize();else if(s[4].setComponents(c-l,d-f,p-m,I-b).normalize(),e===Nn)s[5].setComponents(c+l,d+f,p+m,I+b).normalize();else if(e===ur)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);let e=Rd.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ho.x=s.normal.x>0?t.max.x:t.min.x,ho.y=s.normal.y>0?t.max.y:t.min.y,ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var br=class extends un{constructor(t,e,n=Ui,s,r,o,a=hn,l=hn,c,h=Is,u=1){if(h!==Is&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Sr=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var mi=class i extends _n{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let M=0;M<c;M++){let b=M*u-r;g.push(b,-y,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let M=y+c*p,b=y+c*(p+1),I=y+1+c*(p+1),x=y+1+c*p;d.push(M,b,x),d.push(b,I,x)}this.setIndex(d),this.setAttribute("position",new Gn(g,3)),this.setAttribute("normal",new Gn(_,3)),this.setAttribute("uv",new Gn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var wr=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sn=class extends fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},To=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Eo=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function uo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Cd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ao=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case El:r=t,a=2*e-n;break;case Al:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case El:o=t,l=2*n-e;break;case Al:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*_+.5*g,b=d*m-d*_;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+y*o[c+I]+M*o[l+I]+b*o[u+I];return r}},Ro=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Co=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=uo(e,this.TimeBufferType),this.values=uo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:uo(t.times,Array),values:uo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ao(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case cr:e=this.InterpolantFactoryMethodDiscrete;break;case _o:e=this.InterpolantFactoryMethodLinear;break;case fo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return fo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Cd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=_o;var Pi=class extends vn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=cr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};Io.prototype.ValueTypeName="color";var Po=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};Po.prototype.ValueTypeName="number";var Lo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ui.slerpFlat(r,0,o,c-a,o,c,l);return r}},Tr=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends vn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=cr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="vector";var Uo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bu=new Uo,No=class{constructor(t){this.manager=t!==void 0?t:bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ji=class extends Er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sl=new re,Rh=new X,Ch=new X,Il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rh),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),Sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var kn=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pl=class extends Il{constructor(){super(new kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qn=class extends Er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Pl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ar=class extends _n{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Fo=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var jl="\\[\\]\\.:\\/",Id=new RegExp("["+jl+"]","g"),Kl="[^"+jl+"]",Pd="[^"+jl.replace("\\.","")+"]",Ld=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Dd=/(WCOD+)?/.source.replace("WCOD",Pd),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),Nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),Fd=new RegExp("^"+Ld+Dd+Ud+Nd+"$"),kd=["material","materials","bones","map"],Ll=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(t){let e=Fd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Ll;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rx=new Float32Array(1);function Ql(i,t,e,n){let s=Od(n);switch(e){case Hl:return i*t;case jo:return i*t/s.components*s.byteLength;case Ko:return i*t/s.components*s.byteLength;case Wl:return i*t*2/s.components*s.byteLength;case Qo:return i*t*2/s.components*s.byteLength;case Gl:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case ta:return i*t*4/s.components*s.byteLength;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:case sa:return Math.max(i,16)*Math.max(t,8)/4;case ea:case ia:return Math.max(i,8)*Math.max(t,8)/2;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ba:case Sa:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ta:case Ea:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Aa:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Od(i){switch(i){case On:case Ol:return{byteLength:1,components:1};case ks:case Bl:case Os:return{byteLength:2,components:1};case Jo:case $o:return{byteLength:2,components:4};case Ui:case Zo:case An:return{byteLength:4,components:1};case zl:case Vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zd(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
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
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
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
#endif`,Zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tp=`#ifdef USE_IRIDESCENCE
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
#endif`,ep=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,hp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Dp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Bp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Tm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sg=`#define MATCAP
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
}`,rg=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,ag=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lg=`#define PHONG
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
}`,cg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,fg=`#define TOON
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
}`,dg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pg=`uniform float size;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,xg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_g=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Vd,alphahash_pars_fragment:Hd,alphamap_fragment:Gd,alphamap_pars_fragment:Wd,alphatest_fragment:Xd,alphatest_pars_fragment:qd,aomap_fragment:Yd,aomap_pars_fragment:Zd,batching_pars_vertex:Jd,batching_vertex:$d,begin_vertex:jd,beginnormal_vertex:Kd,bsdfs:Qd,iridescence_fragment:tp,bumpmap_pars_fragment:ep,clipping_planes_fragment:np,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:sp,clipping_planes_vertex:rp,color_fragment:op,color_pars_fragment:ap,color_pars_vertex:lp,color_vertex:cp,common:hp,cube_uv_reflection_fragment:up,defaultnormal_vertex:fp,displacementmap_pars_vertex:dp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:xp,colorspace_pars_fragment:_p,envmap_fragment:vp,envmap_common_pars_fragment:yp,envmap_pars_fragment:Mp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Dp,envmap_vertex:Sp,fog_vertex:wp,fog_pars_vertex:Tp,fog_fragment:Ep,fog_pars_fragment:Ap,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Cp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Pp,lights_pars_begin:Lp,lights_toon_fragment:Up,lights_toon_pars_fragment:Np,lights_phong_fragment:Fp,lights_phong_pars_fragment:kp,lights_physical_fragment:Op,lights_physical_pars_fragment:Bp,lights_fragment_begin:zp,lights_fragment_maps:Vp,lights_fragment_end:Hp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:qp,map_fragment:Yp,map_pars_fragment:Zp,map_particle_fragment:Jp,map_particle_pars_fragment:$p,metalnessmap_fragment:jp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:Qp,morphcolor_vertex:tm,morphnormal_vertex:em,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:om,normal_pars_vertex:am,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:fm,iridescence_pars_fragment:dm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:xm,dithering_fragment:_m,dithering_pars_fragment:vm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:Sm,shadowmap_vertex:wm,shadowmask_pars_fragment:Tm,skinbase_vertex:Em,skinning_pars_vertex:Am,skinning_vertex:Rm,skinnormal_vertex:Cm,specularmap_fragment:Im,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Um,transmission_pars_fragment:Nm,uv_pars_fragment:Fm,uv_pars_vertex:km,uv_vertex:Om,worldpos_vertex:Bm,background_vert:zm,background_frag:Vm,backgroundCube_vert:Hm,backgroundCube_frag:Gm,cube_vert:Wm,cube_frag:Xm,depth_vert:qm,depth_frag:Ym,distanceRGBA_vert:Zm,distanceRGBA_frag:Jm,equirect_vert:$m,equirect_frag:jm,linedashed_vert:Km,linedashed_frag:Qm,meshbasic_vert:tg,meshbasic_frag:eg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:sg,meshmatcap_frag:rg,meshnormal_vert:og,meshnormal_frag:ag,meshphong_vert:lg,meshphong_frag:cg,meshphysical_vert:hg,meshphysical_frag:ug,meshtoon_vert:fg,meshtoon_frag:dg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:xg,sprite_vert:_g,sprite_frag:vg},gt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Zn={basic:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:je([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:je([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:je([gt.points,gt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:je([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:je([gt.common,gt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:je([gt.sprite,gt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:je([gt.common,gt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:je([gt.lights,gt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Zn.physical={uniforms:je([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Ia={r:0,b:0,g:0},is=new Tn,yg=new re;function Mg(i,t,e,n,s,r,o){let a=new Pt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function _(M){let b=!1,I=g(M);I===null?p(a,l):I&&I.isColor&&(p(I,1),b=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){let I=g(b);I&&(I.isCubeTexture||I.mapping===Cr)?(h===void 0&&(h=new ze(new en(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ns(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,v,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),is.copy(b.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(is)),h.material.toneMapped=le.getTransfer(I.colorSpace)!==ge,(u!==I||f!==I.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,f=I.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new ze(new mi(2,2),new nn({name:"BackgroundMaterial",uniforms:ns(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=le.getTransfer(I.colorSpace)!==ge,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||f!==I.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=I,f=I.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(Ia,$l(i)),n.buffers.color.setClear(Ia.r,Ia.g,Ia.b,b,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:m,dispose:y}}function bg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(E,k,F,O,T){let D=!1,N=u(O,F,k);r!==N&&(r=N,c(r.object)),D=d(E,O,F,T),D&&g(E,O,F,T),T!==null&&t.update(T,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,b(E,k,F,O),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,k,F){let O=F.wireframe===!0,T=n[E.id];T===void 0&&(T={},n[E.id]=T);let D=T[k.id];D===void 0&&(D={},T[k.id]=D);let N=D[O];return N===void 0&&(N=f(l()),D[O]=N),N}function f(E){let k=[],F=[],O=[];for(let T=0;T<e;T++)k[T]=0,F[T]=0,O[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:O,object:E,attributes:{},index:null}}function d(E,k,F,O){let T=r.attributes,D=k.attributes,N=0,U=F.getAttributes();for(let L in U)if(U[L].location>=0){let W=T[L],q=D[L];if(q===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(q=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(q=E.instanceColor)),W===void 0||W.attribute!==q||q&&W.data!==q.data)return!0;N++}return r.attributesNum!==N||r.index!==O}function g(E,k,F,O){let T={},D=k.attributes,N=0,U=F.getAttributes();for(let L in U)if(U[L].location>=0){let W=D[L];W===void 0&&(L==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),L==="instanceColor"&&E.instanceColor&&(W=E.instanceColor));let q={};q.attribute=W,W&&W.data&&(q.data=W.data),T[L]=q,N++}r.attributes=T,r.attributesNum=N,r.index=O}function _(){let E=r.newAttributes;for(let k=0,F=E.length;k<F;k++)E[k]=0}function m(E){p(E,0)}function p(E,k){let F=r.newAttributes,O=r.enabledAttributes,T=r.attributeDivisors;F[E]=1,O[E]===0&&(i.enableVertexAttribArray(E),O[E]=1),T[E]!==k&&(i.vertexAttribDivisor(E,k),T[E]=k)}function y(){let E=r.newAttributes,k=r.enabledAttributes;for(let F=0,O=k.length;F<O;F++)k[F]!==E[F]&&(i.disableVertexAttribArray(F),k[F]=0)}function M(E,k,F,O,T,D,N){N===!0?i.vertexAttribIPointer(E,k,F,T,D):i.vertexAttribPointer(E,k,F,O,T,D)}function b(E,k,F,O){_();let T=O.attributes,D=F.getAttributes(),N=k.defaultAttributeValues;for(let U in D){let L=D[U];if(L.location>=0){let B=T[U];if(B===void 0&&(U==="instanceMatrix"&&E.instanceMatrix&&(B=E.instanceMatrix),U==="instanceColor"&&E.instanceColor&&(B=E.instanceColor)),B!==void 0){let W=B.normalized,q=B.itemSize,Q=t.get(B);if(Q===void 0)continue;let rt=Q.buffer,xt=Q.type,Tt=Q.bytesPerElement,Y=xt===i.INT||xt===i.UNSIGNED_INT||B.gpuType===Zo;if(B.isInterleavedBufferAttribute){let K=B.data,et=K.stride,wt=B.offset;if(K.isInstancedInterleavedBuffer){for(let Et=0;Et<L.locationSize;Et++)p(L.location+Et,K.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Et=0;Et<L.locationSize;Et++)m(L.location+Et);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Et=0;Et<L.locationSize;Et++)M(L.location+Et,q/L.locationSize,xt,W,et*Tt,(wt+q/L.locationSize*Et)*Tt,Y)}else{if(B.isInstancedBufferAttribute){for(let K=0;K<L.locationSize;K++)p(L.location+K,B.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let K=0;K<L.locationSize;K++)m(L.location+K);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let K=0;K<L.locationSize;K++)M(L.location+K,q/L.locationSize,xt,W,q*Tt,q/L.locationSize*K*Tt,Y)}}else if(N!==void 0){let W=N[U];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(L.location,W);break;case 3:i.vertexAttrib3fv(L.location,W);break;case 4:i.vertexAttrib4fv(L.location,W);break;default:i.vertexAttrib1fv(L.location,W)}}}}y()}function I(){R();for(let E in n){let k=n[E];for(let F in k){let O=k[F];for(let T in O)h(O[T].object),delete O[T];delete k[F]}delete n[E]}}function x(E){if(n[E.id]===void 0)return;let k=n[E.id];for(let F in k){let O=k[F];for(let T in O)h(O[T].object),delete O[T];delete k[F]}delete n[E.id]}function v(E){for(let k in n){let F=n[k];if(F[E.id]===void 0)continue;let O=F[E.id];for(let T in O)h(O[T].object),delete O[T];delete F[E.id]}}function R(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:x,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Sg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==yn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let R=v===Os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==On&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==An&&!R)}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:I,maxSamples:x}}function Tg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Hn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,b=p.clippingState||null;l.value=b,b=h(g,f,M,d);for(let I=0;I!==M;++I)b[I]=e[I];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,b=d;M!==_;++M,b+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Eg(i){let t=new WeakMap;function e(o,a){return a===Xo?o.mapping=Qi:a===qo&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xo||a===qo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new So(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Hs=4,Su=[.125,.215,.35,.446,.526,.582],os=20,tc=new kn,wu=new Pt,ec=null,nc=0,ic=0,sc=!1,rs=(1+Math.sqrt(5))/2,Vs=1/rs,Tu=[new X(-rs,Vs,0),new X(rs,Vs,0),new X(-Vs,0,rs),new X(Vs,0,rs),new X(0,rs,-Vs),new X(0,rs,Vs),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Ag=new X,Da=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ag}=r;ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ec,nc,ic),this._renderer.xr.enabled=sc,t.scissorTest=!1,Pa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Os,format:yn,colorSpace:Zi,depthBuffer:!1},s=Eu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rg(r)),this._blurMaterial=Cg(r,t,e)}return s}_compileMaterial(t){let e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,tc)}_sceneToCubeUV(t,e,n,s,r){let l=new ln(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(wu),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new fn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new ze(new en,_),p=!1,y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,p=!0):(_.color.copy(wu),p=!0);for(let M=0;M<6;M++){let b=M%3;b===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):b===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let I=this._cubeSize;Pa(s,b*I,M>2?I:0,I,I),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Pa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,tc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tu[(s-r-1)%Tu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ze(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*os-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let p=[],y=0;for(let v=0;v<os;++v){let R=v/_,w=Math.exp(-R*R/2);p.push(w),v===0?y+=w:v<m&&(y+=2*w)}for(let v=0;v<p.length;v++)p[v]=p[v]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let b=this._sizeLods[s],I=3*b*(s>M-Hs?s-M+Hs:0),x=4*(this._cubeSize-b);Pa(e,I,x,3*b,2*b),l.setRenderTarget(e),l.render(u,tc)}};function Rg(i){let t=[],e=[],n=[],s=i,r=i-Hs+1+Su.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Hs?l=Su[o-i+Hs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*d),M=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let x=0;x<d;x++){let v=x%3*2/3-1,R=x>2?0:-1,w=[v,R,0,v+2/3,R,0,v+2/3,R+1,0,v,R,0,v+2/3,R+1,0,v,R+1,0];y.set(w,_*g*x),M.set(f,m*g*x);let E=[x,x,x,x,x,x];b.set(E,p*g*x)}let I=new _n;I.setAttribute("position",new Ae(y,_)),I.setAttribute("uv",new Ae(M,m)),I.setAttribute("faceIndex",new Ae(b,p)),t.push(I),s>Hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Eu(i,t,e){let n=new Wn(i,t,e);return n.texture.mapping=Cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Cg(i,t,e){let n=new Float32Array(os),s=new X(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Au(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Ru(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function pc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ig(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xo||l===qo,h=l===Qi||l===ts;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Da(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Da(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let y=d.array;_=d.version;for(let M=0,b=y.length;M<b;M+=3){let I=y[M+0],x=y[M+1],v=y[M+2];f.push(I,x,x,v,v,I)}}else if(g!==void 0){let y=g.array;_=g.version;for(let M=0,b=y.length/3-1;M<b;M+=3){let I=M+0,x=M+1,v=M+2;f.push(I,x,x,v,v,I)}}else return;let m=new(Jl(f)?xr:gr)(f,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Dg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*_[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ug(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ng(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let b=a.attributes.position.count*M,I=1;b>t.maxTextureSize&&(I=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let x=new Float32Array(b*I*4*u),v=new dr(x,b,I,u);v.type=An,v.needsUpdate=!0;let R=M*4;for(let E=0;E<u;E++){let k=m[E],F=p[E],O=y[E],T=b*I*4*E;for(let D=0;D<k.count;D++){let N=D*R;d===!0&&(s.fromBufferAttribute(k,D),x[T+N+0]=s.x,x[T+N+1]=s.y,x[T+N+2]=s.z,x[T+N+3]=0),g===!0&&(s.fromBufferAttribute(F,D),x[T+N+4]=s.x,x[T+N+5]=s.y,x[T+N+6]=s.z,x[T+N+7]=0),_===!0&&(s.fromBufferAttribute(O,D),x[T+N+8]=s.x,x[T+N+9]=s.y,x[T+N+10]=s.z,x[T+N+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new ce(b,I)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Yu=new un,Cu=new br(1,1),Zu=new dr,Ju=new Mo,$u=new vr,Iu=[],Pu=[],Lu=new Float32Array(16),Du=new Float32Array(9),Uu=new Float32Array(4);function Xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Iu[s];if(r===void 0&&(r=new Float32Array(s),Iu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ua(i,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function Vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Uu.set(n),i.uniformMatrix2fv(this.addr,!1,Uu),He(e,n)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Du.set(n),i.uniformMatrix3fv(this.addr,!1,Du),He(e,n)}}function Gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Lu.set(n),i.uniformMatrix4fv(this.addr,!1,Lu),He(e,n)}}function Wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cu.compareFunction=Xl,r=Cu):r=Yu,e.setTexture2D(t||r,s)}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ju,s)}function t0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$u,s)}function e0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zu,s)}function n0(i){switch(i){case 5126:return kg;case 35664:return Og;case 35665:return Bg;case 35666:return zg;case 35674:return Vg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return Jg;case 36295:return $g;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return e0}}function i0(i,t){i.uniform1fv(this.addr,t)}function s0(i,t){let e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function r0(i,t){let e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function o0(i,t){let e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function a0(i,t){let e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l0(i,t){let e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function c0(i,t){let e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function h0(i,t){i.uniform1iv(this.addr,t)}function u0(i,t){i.uniform2iv(this.addr,t)}function f0(i,t){i.uniform3iv(this.addr,t)}function d0(i,t){i.uniform4iv(this.addr,t)}function p0(i,t){i.uniform1uiv(this.addr,t)}function m0(i,t){i.uniform2uiv(this.addr,t)}function g0(i,t){i.uniform3uiv(this.addr,t)}function x0(i,t){i.uniform4uiv(this.addr,t)}function _0(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Yu,r[o])}function v0(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ju,r[o])}function y0(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$u,r[o])}function M0(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zu,r[o])}function b0(i){switch(i){case 5126:return i0;case 35664:return s0;case 35665:return r0;case 35666:return o0;case 35674:return a0;case 35675:return l0;case 35676:return c0;case 5124:case 35670:return h0;case 35667:case 35671:return u0;case 35668:case 35672:return f0;case 35669:case 35673:return d0;case 5125:return p0;case 36294:return m0;case 36295:return g0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return M0}}var oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n0(e.type)}},ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b0(e.type)}},lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},rc=/(\w+)(\])?(\[|\.)?/g;function Nu(i,t){i.seq.push(t),i.map[t.id]=t}function S0(i,t,e){let n=i.name,s=n.length;for(rc.lastIndex=0;;){let r=rc.exec(n),o=rc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nu(e,c===void 0?new oc(a,i,t):new ac(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new lc(a),Nu(e,u)),e=u}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);S0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Fu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w0=37297,T0=0;function E0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ku=new Yt;function A0(i){le._getMatrix(ku,le.workingColorSpace,i);let t=`mat3( ${ku.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case hr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ou(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+E0(i.getShaderSource(t),a)}else return r}function R0(i,t){let e=A0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function C0(i,t){let e;switch(t){case Qh:e="Linear";break;case tu:e="Reinhard";break;case eu:e="Cineon";break;case nu:e="ACESFilmic";break;case su:e="AgX";break;case ru:e="Neutral";break;case iu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var La=new X;function I0(){le.getLuminanceCoefficients(La);let i=La.x.toFixed(4),t=La.y.toFixed(4),e=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function L0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Nr(i){return i!==""}function Bu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(i){return i.replace(U0,F0)}var N0=new Map;function F0(i,t){let e=Qt[t];if(e===void 0){let n=N0.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return cc(e)}var k0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(i){return i.replace(k0,O0)}function O0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function B0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ki?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function z0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function H0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wo:t="ENVMAP_BLENDING_MULTIPLY";break;case jh:t="ENVMAP_BLENDING_MIX";break;case Kh:t="ENVMAP_BLENDING_ADD";break}return t}function G0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function W0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=B0(e),c=z0(e),h=V0(e),u=H0(e),f=G0(e),d=P0(e),g=L0(r),_=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),p.length>0&&(p+=`
`)):(m=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),p=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==xi?C0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,R0("linearToOutputTexel",e.outputColorSpace),I0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),o=cc(o),o=Bu(o,e),o=zu(o,e),a=cc(a),a=Bu(a,e),a=zu(a,e),o=Vu(o),a=Vu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+o,b=y+p+a,I=Fu(s,s.VERTEX_SHADER,M),x=Fu(s,s.FRAGMENT_SHADER,b);s.attachShader(_,I),s.attachShader(_,x),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(k){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(I)||"",T=s.getShaderInfoLog(x)||"",D=F.trim(),N=O.trim(),U=T.trim(),L=!0,B=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,I,x);else{let W=Ou(s,I,"vertex"),q=Ou(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+D+`
`+W+`
`+q)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||U==="")&&(B=!1);B&&(k.diagnostics={runnable:L,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(I),s.deleteShader(x),R=new Gs(s,_),w=D0(s,_)}let R;this.getUniforms=function(){return R===void 0&&v(this),R};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,w0)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=x,this}var X0=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uc(t),e.set(t,n)),n}},uc=class{constructor(t){this.id=X0++,this.code=t,this.usedTimes=0}};function q0(i,t,e,n,s,r,o){let a=new mr,l=new hc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,E,k,F,O){let T=F.fog,D=O.geometry,N=w.isMeshStandardMaterial?F.environment:null,U=(w.isMeshStandardMaterial?e:t).get(w.envMap||N),L=U&&U.mapping===Cr?U.image.height:null,B=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=W!==void 0?W.length:0,Q=0;D.morphAttributes.position!==void 0&&(Q=1),D.morphAttributes.normal!==void 0&&(Q=2),D.morphAttributes.color!==void 0&&(Q=3);let rt,xt,Tt,Y;if(B){let de=Zn[B];rt=de.vertexShader,xt=de.fragmentShader}else rt=w.vertexShader,xt=w.fragmentShader,l.update(w),Tt=l.getVertexShaderID(w),Y=l.getFragmentShaderID(w);let K=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),wt=O.isInstancedMesh===!0,Et=O.isBatchedMesh===!0,Kt=!!w.map,Fe=!!w.matcap,A=!!U,it=!!w.aoMap,tt=!!w.lightMap,lt=!!w.bumpMap,ot=!!w.normalMap,Ot=!!w.displacementMap,pt=!!w.emissiveMap,Dt=!!w.metalnessMap,Jt=!!w.roughnessMap,ue=w.anisotropy>0,P=w.clearcoat>0,S=w.dispersion>0,G=w.iridescence>0,$=w.sheen>0,st=w.transmission>0,j=ue&&!!w.anisotropyMap,Ut=P&&!!w.clearcoatMap,dt=P&&!!w.clearcoatNormalMap,Nt=P&&!!w.clearcoatRoughnessMap,Ft=G&&!!w.iridescenceMap,ut=G&&!!w.iridescenceThicknessMap,bt=$&&!!w.sheenColorMap,Ht=$&&!!w.sheenRoughnessMap,kt=!!w.specularMap,_t=!!w.specularColorMap,$t=!!w.specularIntensityMap,z=st&&!!w.transmissionMap,ft=st&&!!w.thicknessMap,mt=!!w.gradientMap,Ct=!!w.alphaMap,at=w.alphaTest>0,nt=!!w.alphaHash,Lt=!!w.extensions,qt=xi;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(qt=i.toneMapping);let ye={shaderID:B,shaderType:w.type,shaderName:w.name,vertexShader:rt,fragmentShader:xt,defines:w.defines,customVertexShaderID:Tt,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Et,batchingColor:Et&&O._colorsTexture!==null,instancing:wt,instancingColor:wt&&O.instanceColor!==null,instancingMorph:wt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Zi,alphaToCoverage:!!w.alphaToCoverage,map:Kt,matcap:Fe,envMap:A,envMapMode:A&&U.mapping,envMapCubeUVHeight:L,aoMap:it,lightMap:tt,bumpMap:lt,normalMap:ot,displacementMap:f&&Ot,emissiveMap:pt,normalMapObjectSpace:ot&&w.normalMapType===hu,normalMapTangentSpace:ot&&w.normalMapType===Ca,metalnessMap:Dt,roughnessMap:Jt,anisotropy:ue,anisotropyMap:j,clearcoat:P,clearcoatMap:Ut,clearcoatNormalMap:dt,clearcoatRoughnessMap:Nt,dispersion:S,iridescence:G,iridescenceMap:Ft,iridescenceThicknessMap:ut,sheen:$,sheenColorMap:bt,sheenRoughnessMap:Ht,specularMap:kt,specularColorMap:_t,specularIntensityMap:$t,transmission:st,transmissionMap:z,thicknessMap:ft,gradientMap:mt,opaque:w.transparent===!1&&w.blending===ci&&w.alphaToCoverage===!1,alphaMap:Ct,alphaTest:at,alphaHash:nt,combine:w.combine,mapUv:Kt&&_(w.map.channel),aoMapUv:it&&_(w.aoMap.channel),lightMapUv:tt&&_(w.lightMap.channel),bumpMapUv:lt&&_(w.bumpMap.channel),normalMapUv:ot&&_(w.normalMap.channel),displacementMapUv:Ot&&_(w.displacementMap.channel),emissiveMapUv:pt&&_(w.emissiveMap.channel),metalnessMapUv:Dt&&_(w.metalnessMap.channel),roughnessMapUv:Jt&&_(w.roughnessMap.channel),anisotropyMapUv:j&&_(w.anisotropyMap.channel),clearcoatMapUv:Ut&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:dt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&_(w.sheenRoughnessMap.channel),specularMapUv:kt&&_(w.specularMap.channel),specularColorMapUv:_t&&_(w.specularColorMap.channel),specularIntensityMapUv:$t&&_(w.specularIntensityMap.channel),transmissionMapUv:z&&_(w.transmissionMap.channel),thicknessMapUv:ft&&_(w.thicknessMap.channel),alphaMapUv:Ct&&_(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ot||ue),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(Kt||Ct),fog:!!T,useFog:w.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:et,skinning:O.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:Kt&&w.map.isVideoTexture===!0&&le.getTransfer(w.map.colorSpace)===ge,decodeVideoTextureEmissive:pt&&w.emissiveMap.isVideoTexture===!0&&le.getTransfer(w.emissiveMap.colorSpace)===ge,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===En,flipSided:w.side===rn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Lt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&w.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function p(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let k in w.defines)E.push(k),E.push(w.defines[k]);return w.isRawShaderMaterial===!1&&(y(E,w),M(E,w),E.push(i.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function y(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function M(w,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),w.push(a.mask)}function b(w){let E=g[w.type],k;if(E){let F=Zn[E];k=Mu.clone(F.uniforms)}else k=w.uniforms;return k}function I(w,E){let k;for(let F=0,O=h.length;F<O;F++){let T=h[F];if(T.cacheKey===E){k=T,++k.usedTimes;break}}return k===void 0&&(k=new W0(i,E,w,r),h.push(k)),k}function x(w){if(--w.usedTimes===0){let E=h.indexOf(w);h[E]=h[h.length-1],h.pop(),w.destroy()}}function v(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:I,releaseProgram:x,releaseShaderCache:v,programs:h,dispose:R}}function Y0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Z0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Z0),n.length>1&&n.sort(f||Gu),s.length>1&&s.sort(f||Gu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function J0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wu,i.set(n,[o])):s>=r.length?(o=new Wu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Pt};break;case"SpotLight":e={position:new X,direction:new X,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function j0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var K0=0;function Q0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function t1(i){let t=new $0,e=j0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new re,o=new re;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,y=0,M=0,b=0,I=0,x=0,v=0;c.sort(Q0);for(let w=0,E=c.length;w<E;w++){let k=c[w],F=k.color,O=k.intensity,T=k.distance,D=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=F.r*O,u+=F.g*O,f+=F.b*O;else if(k.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(k.sh.coefficients[N],O);v++}else if(k.isDirectionalLight){let N=t.get(k);if(N.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let U=k.shadow,L=e.get(k);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,n.directionalShadow[d]=L,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=k.shadow.matrix,y++}n.directional[d]=N,d++}else if(k.isSpotLight){let N=t.get(k);N.position.setFromMatrixPosition(k.matrixWorld),N.color.copy(F).multiplyScalar(O),N.distance=T,N.coneCos=Math.cos(k.angle),N.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),N.decay=k.decay,n.spot[_]=N;let U=k.shadow;if(k.map&&(n.spotLightMap[I]=k.map,I++,U.updateMatrices(k),k.castShadow&&x++),n.spotLightMatrix[_]=U.matrix,k.castShadow){let L=e.get(k);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,n.spotShadow[_]=L,n.spotShadowMap[_]=D,b++}_++}else if(k.isRectAreaLight){let N=t.get(k);N.color.copy(F).multiplyScalar(O),N.halfWidth.set(k.width*.5,0,0),N.halfHeight.set(0,k.height*.5,0),n.rectArea[m]=N,m++}else if(k.isPointLight){let N=t.get(k);if(N.color.copy(k.color).multiplyScalar(k.intensity),N.distance=k.distance,N.decay=k.decay,k.castShadow){let U=k.shadow,L=e.get(k);L.shadowIntensity=U.intensity,L.shadowBias=U.bias,L.shadowNormalBias=U.normalBias,L.shadowRadius=U.radius,L.shadowMapSize=U.mapSize,L.shadowCameraNear=U.camera.near,L.shadowCameraFar=U.camera.far,n.pointShadow[g]=L,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=k.shadow.matrix,M++}n.point[g]=N,g++}else if(k.isHemisphereLight){let N=t.get(k);N.skyColor.copy(k.color).multiplyScalar(O),N.groundColor.copy(k.groundColor).multiplyScalar(O),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==b||R.numSpotMaps!==I||R.numLightProbes!==v)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=b+I-x,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=v,R.directionalLength=d,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=b,R.numSpotMaps=I,R.numLightProbes=v,n.version=K0++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let M=c[p];if(M.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(M.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let b=n.hemi[_];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Xu(i){let t=new t1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function e1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xu(i),t.set(s,[a])):r>=o.length?(a=new Xu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function s1(i,t,e){let n=new Fs,s=new ce,r=new ce,o=new Me,a=new To({depthPacking:cu}),l=new Eo,c={},h=e.maxTextureSize,u={[li]:rn,[rn]:li,[En]:En},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:n1,fragmentShader:i1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new _n;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ki;let p=this.type;this.render=function(x,v,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||x.length===0)return;let w=i.getRenderTarget(),E=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),F=i.state;F.setBlending(gi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=p!==Yn&&this.type===Yn,T=p===Yn&&this.type!==Yn;for(let D=0,N=x.length;D<N;D++){let U=x[D],L=U.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let B=L.getFrameExtents();if(s.multiply(B),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,L.mapSize.y=r.y)),L.map===null||O===!0||T===!0){let q=this.type!==Yn?{minFilter:hn,magFilter:hn}:{};L.map!==null&&L.map.dispose(),L.map=new Wn(s.x,s.y,q),L.map.texture.name=U.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let W=L.getViewportCount();for(let q=0;q<W;q++){let Q=L.getViewport(q);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),F.viewport(o),L.updateMatrices(U,q),n=L.getFrustum(),b(v,R,L.camera,U,this.type)}L.isPointLightShadow!==!0&&this.type===Yn&&y(L,R),L.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,E,k)};function y(x,v){let R=t.update(_);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Wn(s.x,s.y)),f.uniforms.shadow_pass.value=x.map.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(v,null,R,f,_,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(v,null,R,d,_,null)}function M(x,v,R,w){let E=null,k=R.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(k!==void 0)E=k;else if(E=R.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=E.uuid,O=v.uuid,T=c[F];T===void 0&&(T={},c[F]=T);let D=T[O];D===void 0&&(D=E.clone(),T[O]=D,v.addEventListener("dispose",I)),E=D}if(E.visible=v.visible,E.wireframe=v.wireframe,w===Yn?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:u[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=i.properties.get(E);F.light=R}return E}function b(x,v,R,w,E){if(x.visible===!1)return;if(x.layers.test(v.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&E===Yn)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,x.matrixWorld);let O=t.update(x),T=x.material;if(Array.isArray(T)){let D=O.groups;for(let N=0,U=D.length;N<U;N++){let L=D[N],B=T[L.materialIndex];if(B&&B.visible){let W=M(x,B,w,E);x.onBeforeShadow(i,x,v,R,O,W,L),i.renderBufferDirect(R,null,O,W,x,L),x.onAfterShadow(i,x,v,R,O,W,L)}}}else if(T.visible){let D=M(x,T,w,E);x.onBeforeShadow(i,x,v,R,O,D,null),i.renderBufferDirect(R,null,O,D,x,null),x.onAfterShadow(i,x,v,R,O,D,null)}}let F=x.children;for(let O=0,T=F.length;O<T;O++)b(F[O],v,R,w,E)}function I(x){x.target.removeEventListener("dispose",I);for(let R in c){let w=c[R],E=x.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}var r1={[ko]:Oo,[Bo]:Ho,[zo]:Go,[Yi]:Vo,[Oo]:ko,[Ho]:Bo,[Go]:zo,[Vo]:Yi};function o1(i,t){function e(){let z=!1,ft=new Me,mt=null,Ct=new Me(0,0,0,0);return{setMask:function(at){mt!==at&&!z&&(i.colorMask(at,at,at,at),mt=at)},setLocked:function(at){z=at},setClear:function(at,nt,Lt,qt,ye){ye===!0&&(at*=qt,nt*=qt,Lt*=qt),ft.set(at,nt,Lt,qt),Ct.equals(ft)===!1&&(i.clearColor(at,nt,Lt,qt),Ct.copy(ft))},reset:function(){z=!1,mt=null,Ct.set(-1,0,0,0)}}}function n(){let z=!1,ft=!1,mt=null,Ct=null,at=null;return{setReversed:function(nt){if(ft!==nt){let Lt=t.get("EXT_clip_control");nt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),ft=nt;let qt=at;at=null,this.setClear(qt)}},getReversed:function(){return ft},setTest:function(nt){nt?K(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(nt){mt!==nt&&!z&&(i.depthMask(nt),mt=nt)},setFunc:function(nt){if(ft&&(nt=r1[nt]),Ct!==nt){switch(nt){case ko:i.depthFunc(i.NEVER);break;case Oo:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=nt}},setLocked:function(nt){z=nt},setClear:function(nt){at!==nt&&(ft&&(nt=1-nt),i.clearDepth(nt),at=nt)},reset:function(){z=!1,mt=null,Ct=null,at=null,ft=!1}}}function s(){let z=!1,ft=null,mt=null,Ct=null,at=null,nt=null,Lt=null,qt=null,ye=null;return{setTest:function(de){z||(de?K(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function(de){ft!==de&&!z&&(i.stencilMask(de),ft=de)},setFunc:function(de,ei,Vn){(mt!==de||Ct!==ei||at!==Vn)&&(i.stencilFunc(de,ei,Vn),mt=de,Ct=ei,at=Vn)},setOp:function(de,ei,Vn){(nt!==de||Lt!==ei||qt!==Vn)&&(i.stencilOp(de,ei,Vn),nt=de,Lt=ei,qt=Vn)},setLocked:function(de){z=de},setClear:function(de){ye!==de&&(i.clearStencil(de),ye=de)},reset:function(){z=!1,ft=null,mt=null,Ct=null,at=null,nt=null,Lt=null,qt=null,ye=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,M=null,b=null,I=null,x=null,v=new Pt(0,0,0),R=0,w=!1,E=null,k=null,F=null,O=null,T=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,U=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(L)[1]),N=U>=1):L.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),N=U>=2);let B=null,W={},q=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),rt=new Me().fromArray(q),xt=new Me().fromArray(Q);function Tt(z,ft,mt,Ct){let at=new Uint8Array(4),nt=i.createTexture();i.bindTexture(z,nt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<mt;Lt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(ft+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return nt}let Y={};Y[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Yi),lt(!1),ot(Dl),K(i.CULL_FACE),it(gi);function K(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function et(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function wt(z,ft){return u[z]!==ft?(i.bindFramebuffer(z,ft),u[z]=ft,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ft),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Et(z,ft){let mt=d,Ct=!1;if(z){mt=f.get(ft),mt===void 0&&(mt=[],f.set(ft,mt));let at=z.textures;if(mt.length!==at.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,Lt=at.length;nt<Lt;nt++)mt[nt]=i.COLOR_ATTACHMENT0+nt;mt.length=at.length,Ct=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(mt)}function Kt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Fe={[Ii]:i.FUNC_ADD,[Uh]:i.FUNC_SUBTRACT,[Nh]:i.FUNC_REVERSE_SUBTRACT};Fe[Fh]=i.MIN,Fe[kh]=i.MAX;let A={[Oh]:i.ZERO,[Bh]:i.ONE,[zh]:i.SRC_COLOR,[po]:i.SRC_ALPHA,[qh]:i.SRC_ALPHA_SATURATE,[Wh]:i.DST_COLOR,[Hh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[mo]:i.ONE_MINUS_SRC_ALPHA,[Xh]:i.ONE_MINUS_DST_COLOR,[Gh]:i.ONE_MINUS_DST_ALPHA,[Yh]:i.CONSTANT_COLOR,[Zh]:i.ONE_MINUS_CONSTANT_COLOR,[Jh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function it(z,ft,mt,Ct,at,nt,Lt,qt,ye,de){if(z===gi){_===!0&&(et(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),z!==Dh){if(z!==m||de!==w){if((p!==Ii||b!==Ii)&&(i.blendEquation(i.FUNC_ADD),p=Ii,b=Ii),de)switch(z){case ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,M=null,I=null,x=null,v.set(0,0,0),R=0,m=z,w=de}return}at=at||ft,nt=nt||mt,Lt=Lt||Ct,(ft!==p||at!==b)&&(i.blendEquationSeparate(Fe[ft],Fe[at]),p=ft,b=at),(mt!==y||Ct!==M||nt!==I||Lt!==x)&&(i.blendFuncSeparate(A[mt],A[Ct],A[nt],A[Lt]),y=mt,M=Ct,I=nt,x=Lt),(qt.equals(v)===!1||ye!==R)&&(i.blendColor(qt.r,qt.g,qt.b,ye),v.copy(qt),R=ye),m=z,w=!1}function tt(z,ft){z.side===En?et(i.CULL_FACE):K(i.CULL_FACE);let mt=z.side===rn;ft&&(mt=!mt),lt(mt),z.blending===ci&&z.transparent===!1?it(gi):it(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ct=z.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),pt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(z){E!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),E=z)}function ot(z){z!==Ih?(K(i.CULL_FACE),z!==k&&(z===Dl?i.cullFace(i.BACK):z===Ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),k=z}function Ot(z){z!==F&&(N&&i.lineWidth(z),F=z)}function pt(z,ft,mt){z?(K(i.POLYGON_OFFSET_FILL),(O!==ft||T!==mt)&&(i.polygonOffset(ft,mt),O=ft,T=mt)):et(i.POLYGON_OFFSET_FILL)}function Dt(z){z?K(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function Jt(z){z===void 0&&(z=i.TEXTURE0+D-1),B!==z&&(i.activeTexture(z),B=z)}function ue(z,ft,mt){mt===void 0&&(B===null?mt=i.TEXTURE0+D-1:mt=B);let Ct=W[mt];Ct===void 0&&(Ct={type:void 0,texture:void 0},W[mt]=Ct),(Ct.type!==z||Ct.texture!==ft)&&(B!==mt&&(i.activeTexture(mt),B=mt),i.bindTexture(z,ft||Y[z]),Ct.type=z,Ct.texture=ft)}function P(){let z=W[B];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function bt(z){rt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),rt.copy(z))}function Ht(z){xt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),xt.copy(z))}function kt(z,ft){let mt=c.get(ft);mt===void 0&&(mt=new WeakMap,c.set(ft,mt));let Ct=mt.get(z);Ct===void 0&&(Ct=i.getUniformBlockIndex(ft,z.name),mt.set(z,Ct))}function _t(z,ft){let Ct=c.get(ft).get(z);l.get(ft)!==Ct&&(i.uniformBlockBinding(ft,Ct,z.__bindingPointIndex),l.set(ft,Ct))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},B=null,W={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,y=null,M=null,b=null,I=null,x=null,v=new Pt(0,0,0),R=0,w=!1,E=null,k=null,F=null,O=null,T=null,rt.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:et,bindFramebuffer:wt,drawBuffers:Et,useProgram:Kt,setBlending:it,setMaterial:tt,setFlipSided:lt,setCullFace:ot,setLineWidth:Ot,setPolygonOffset:pt,setScissorTest:Dt,activeTexture:Jt,bindTexture:ue,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:Ft,texImage3D:ut,updateUBOMapping:kt,uniformBlockBinding:_t,texStorage2D:dt,texStorage3D:Nt,texSubImage2D:$,texSubImage3D:st,compressedTexSubImage2D:j,compressedTexSubImage3D:Ut,scissor:bt,viewport:Ht,reset:$t}}function a1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return d?new OffscreenCanvas(P,S):fr("canvas")}function _(P,S,G){let $=1,st=ue(P);if((st.width>G||st.height>G)&&($=G/Math.max(st.width,st.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let j=Math.floor($*st.width),Ut=Math.floor($*st.height);u===void 0&&(u=g(j,Ut));let dt=S?g(j,Ut):u;return dt.width=j,dt.height=Ut,dt.getContext("2d").drawImage(P,0,0,j,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+j+"x"+Ut+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,S,G,$,st=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=S;if(S===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),S===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){let Ut=st?hr:le.getTransfer($);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Ut===ge?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function b(P,S){let G;return P?S===null||S===Ui||S===Bs?G=i.DEPTH24_STENCIL8:S===An?G=i.DEPTH32F_STENCIL8:S===ks&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ui||S===Bs?G=i.DEPTH_COMPONENT24:S===An?G=i.DEPTH_COMPONENT32F:S===ks&&(G=i.DEPTH_COMPONENT16),G}function I(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==xn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function x(P){let S=P.target;S.removeEventListener("dispose",x),R(S),S.isVideoTexture&&h.delete(S)}function v(P){let S=P.target;S.removeEventListener("dispose",v),E(S)}function R(P){let S=n.get(P);if(S.__webglInit===void 0)return;let G=P.source,$=f.get(G);if($){let st=$[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&w(P),Object.keys($).length===0&&f.delete(G)}n.remove(P)}function w(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let G=P.source,$=f.get(G);delete $[S.__cacheKey],o.memory.textures--}function E(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let st=0;st<S.__webglFramebuffer[$].length;st++)i.deleteFramebuffer(S.__webglFramebuffer[$][st]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=P.textures;for(let $=0,st=G.length;$<st;$++){let j=n.get(G[$]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[$])}n.remove(P)}let k=0;function F(){k=0}function O(){let P=k;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),k+=1,P}function T(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function D(P,S){let G=n.get(P);if(P.isVideoTexture&&Dt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,P,S);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function N(P,S){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Y(G,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function U(P,S){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Y(G,P,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function L(P,S){let G=n.get(P);if(P.version>0&&G.__version!==P.version){K(G,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let B={[go]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},W={[hn]:i.NEAREST,[au]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Yo]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},q={[uu]:i.NEVER,[xu]:i.ALWAYS,[fu]:i.LESS,[Xl]:i.LEQUAL,[du]:i.EQUAL,[gu]:i.GEQUAL,[pu]:i.GREATER,[mu]:i.NOTEQUAL};function Q(P,S){if(S.type===An&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xn||S.magFilter===Yo||S.magFilter===Ir||S.magFilter===Di||S.minFilter===xn||S.minFilter===Yo||S.minFilter===Ir||S.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,B[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,B[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,B[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,W[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,W[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,q[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==Ir&&S.minFilter!==Di||S.type===An&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function rt(P,S){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",x));let $=S.source,st=f.get($);st===void 0&&(st={},f.set($,st));let j=T(S);if(j!==P.__cacheKey){st[j]===void 0&&(st[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),st[j].usedTimes++;let Ut=st[P.__cacheKey];Ut!==void 0&&(st[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&w(S)),P.__cacheKey=j,P.__webglTexture=st[j].texture}return G}function xt(P,S,G){return Math.floor(Math.floor(P/G)/S)}function Tt(P,S,G,$){let j=P.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,$,S.data);else{j.sort((ut,bt)=>ut.start-bt.start);let Ut=0;for(let ut=1;ut<j.length;ut++){let bt=j[Ut],Ht=j[ut],kt=bt.start+bt.count,_t=xt(Ht.start,S.width,4),$t=xt(bt.start,S.width,4);Ht.start<=kt+1&&_t===$t&&xt(Ht.start+Ht.count-1,S.width,4)===_t?bt.count=Math.max(bt.count,Ht.start+Ht.count-bt.start):(++Ut,j[Ut]=Ht)}j.length=Ut+1;let dt=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ut=0,bt=j.length;ut<bt;ut++){let Ht=j[ut],kt=Math.floor(Ht.start/4),_t=Math.ceil(Ht.count/4),$t=kt%S.width,z=Math.floor(kt/S.width),ft=_t,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,$t,z,ft,mt,G,$,S.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function Y(P,S,G){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let st=rt(P,S),j=S.source;e.bindTexture($,P.__webglTexture,i.TEXTURE0+G);let Ut=n.get(j);if(j.version!==Ut.__version||st===!0){e.activeTexture(i.TEXTURE0+G);let dt=le.getPrimaries(le.workingColorSpace),Nt=S.colorSpace===_i?null:le.getPrimaries(S.colorSpace),Ft=S.colorSpace===_i||dt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ut=_(S.image,!1,s.maxTextureSize);ut=Jt(S,ut);let bt=r.convert(S.format,S.colorSpace),Ht=r.convert(S.type),kt=M(S.internalFormat,bt,Ht,S.colorSpace,S.isVideoTexture);Q($,S);let _t,$t=S.mipmaps,z=S.isVideoTexture!==!0,ft=Ut.__version===void 0||st===!0,mt=j.dataReady,Ct=I(S,ut);if(S.isDepthTexture)kt=b(S.format===zs,S.type),ft&&(z?e.texStorage2D(i.TEXTURE_2D,1,kt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,kt,ut.width,ut.height,0,bt,Ht,null));else if(S.isDataTexture)if($t.length>0){z&&ft&&e.texStorage2D(i.TEXTURE_2D,Ct,kt,$t[0].width,$t[0].height);for(let at=0,nt=$t.length;at<nt;at++)_t=$t[at],z?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,_t.width,_t.height,bt,Ht,_t.data):e.texImage2D(i.TEXTURE_2D,at,kt,_t.width,_t.height,0,bt,Ht,_t.data);S.generateMipmaps=!1}else z?(ft&&e.texStorage2D(i.TEXTURE_2D,Ct,kt,ut.width,ut.height),mt&&Tt(S,ut,bt,Ht)):e.texImage2D(i.TEXTURE_2D,0,kt,ut.width,ut.height,0,bt,Ht,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,kt,$t[0].width,$t[0].height,ut.depth);for(let at=0,nt=$t.length;at<nt;at++)if(_t=$t[at],S.format!==yn)if(bt!==null)if(z){if(mt)if(S.layerUpdates.size>0){let Lt=Ql(_t.width,_t.height,S.format,S.type);for(let qt of S.layerUpdates){let ye=_t.data.subarray(qt*Lt/_t.data.BYTES_PER_ELEMENT,(qt+1)*Lt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,qt,_t.width,_t.height,1,bt,ye)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,ut.depth,bt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,kt,_t.width,_t.height,ut.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,ut.depth,bt,Ht,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,kt,_t.width,_t.height,ut.depth,0,bt,Ht,_t.data)}else{z&&ft&&e.texStorage2D(i.TEXTURE_2D,Ct,kt,$t[0].width,$t[0].height);for(let at=0,nt=$t.length;at<nt;at++)_t=$t[at],S.format!==yn?bt!==null?z?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,_t.width,_t.height,bt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,at,kt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,_t.width,_t.height,bt,Ht,_t.data):e.texImage2D(i.TEXTURE_2D,at,kt,_t.width,_t.height,0,bt,Ht,_t.data)}else if(S.isDataArrayTexture)if(z){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,kt,ut.width,ut.height,ut.depth),mt)if(S.layerUpdates.size>0){let at=Ql(ut.width,ut.height,S.format,S.type);for(let nt of S.layerUpdates){let Lt=ut.data.subarray(nt*at/ut.data.BYTES_PER_ELEMENT,(nt+1)*at/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ut.width,ut.height,1,bt,Ht,Lt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,bt,Ht,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,ut.width,ut.height,ut.depth,0,bt,Ht,ut.data);else if(S.isData3DTexture)z?(ft&&e.texStorage3D(i.TEXTURE_3D,Ct,kt,ut.width,ut.height,ut.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,bt,Ht,ut.data)):e.texImage3D(i.TEXTURE_3D,0,kt,ut.width,ut.height,ut.depth,0,bt,Ht,ut.data);else if(S.isFramebufferTexture){if(ft)if(z)e.texStorage2D(i.TEXTURE_2D,Ct,kt,ut.width,ut.height);else{let at=ut.width,nt=ut.height;for(let Lt=0;Lt<Ct;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,kt,at,nt,0,bt,Ht,null),at>>=1,nt>>=1}}else if($t.length>0){if(z&&ft){let at=ue($t[0]);e.texStorage2D(i.TEXTURE_2D,Ct,kt,at.width,at.height)}for(let at=0,nt=$t.length;at<nt;at++)_t=$t[at],z?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,bt,Ht,_t):e.texImage2D(i.TEXTURE_2D,at,kt,bt,Ht,_t);S.generateMipmaps=!1}else if(z){if(ft){let at=ue(ut);e.texStorage2D(i.TEXTURE_2D,Ct,kt,at.width,at.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Ht,ut)}else e.texImage2D(i.TEXTURE_2D,0,kt,bt,Ht,ut);m(S)&&p($),Ut.__version=j.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function K(P,S,G){if(S.image.length!==6)return;let $=rt(P,S),st=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let j=n.get(st);if(st.version!==j.__version||$===!0){e.activeTexture(i.TEXTURE0+G);let Ut=le.getPrimaries(le.workingColorSpace),dt=S.colorSpace===_i?null:le.getPrimaries(S.colorSpace),Nt=S.colorSpace===_i||Ut===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Ft=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,bt=[];for(let nt=0;nt<6;nt++)!Ft&&!ut?bt[nt]=_(S.image[nt],!0,s.maxCubemapSize):bt[nt]=ut?S.image[nt].image:S.image[nt],bt[nt]=Jt(S,bt[nt]);let Ht=bt[0],kt=r.convert(S.format,S.colorSpace),_t=r.convert(S.type),$t=M(S.internalFormat,kt,_t,S.colorSpace),z=S.isVideoTexture!==!0,ft=j.__version===void 0||$===!0,mt=st.dataReady,Ct=I(S,Ht);Q(i.TEXTURE_CUBE_MAP,S);let at;if(Ft){z&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,$t,Ht.width,Ht.height);for(let nt=0;nt<6;nt++){at=bt[nt].mipmaps;for(let Lt=0;Lt<at.length;Lt++){let qt=at[Lt];S.format!==yn?kt!==null?z?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt,0,0,qt.width,qt.height,kt,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt,$t,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt,0,0,qt.width,qt.height,kt,_t,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt,$t,qt.width,qt.height,0,kt,_t,qt.data)}}}else{if(at=S.mipmaps,z&&ft){at.length>0&&Ct++;let nt=ue(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,$t,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ut){z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,bt[nt].width,bt[nt].height,kt,_t,bt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,$t,bt[nt].width,bt[nt].height,0,kt,_t,bt[nt].data);for(let Lt=0;Lt<at.length;Lt++){let ye=at[Lt].image[nt].image;z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt+1,0,0,ye.width,ye.height,kt,_t,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt+1,$t,ye.width,ye.height,0,kt,_t,ye.data)}}else{z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,kt,_t,bt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,$t,kt,_t,bt[nt]);for(let Lt=0;Lt<at.length;Lt++){let qt=at[Lt];z?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt+1,0,0,kt,_t,qt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt+1,$t,kt,_t,qt.image[nt])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),j.__version=st.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function et(P,S,G,$,st,j){let Ut=r.convert(G.format,G.colorSpace),dt=r.convert(G.type),Nt=M(G.internalFormat,Ut,dt,G.colorSpace),Ft=n.get(S),ut=n.get(G);if(ut.__renderTarget=S,!Ft.__hasExternalTextures){let bt=Math.max(1,S.width>>j),Ht=Math.max(1,S.height>>j);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,j,Nt,bt,Ht,S.depth,0,Ut,dt,null):e.texImage2D(st,j,Nt,bt,Ht,0,Ut,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,st,ut.__webglTexture,0,Ot(S)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,st,ut.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(P,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let $=S.depthTexture,st=$&&$.isDepthTexture?$.type:null,j=b(S.stencilBuffer,st),Ut=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=Ot(S);pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,j,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{let $=S.textures;for(let st=0;st<$.length;st++){let j=$[st],Ut=r.convert(j.format,j.colorSpace),dt=r.convert(j.type),Nt=M(j.internalFormat,Ut,dt,j.colorSpace),Ft=Ot(S);G&&pt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Nt,S.width,S.height):pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,Nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),D(S.depthTexture,0);let st=$.__webglTexture,j=Ot(S);if(S.depthTexture.format===Is)pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(S.depthTexture.format===zs)pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Kt(P){let S=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",st)};$.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=$}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let $=P.texture.mipmaps;$&&$.length>0?Et(S.__webglFramebuffer[0],P):Et(S.__webglFramebuffer,P)}else if(G){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),wt(S.__webglDepthbuffer[$],P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,j)}}else{let $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),wt(S.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(P,S,G){let $=n.get(P);S!==void 0&&et($.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Kt(P)}function A(P){let S=P.texture,G=n.get(P),$=n.get(S);P.addEventListener("dispose",v);let st=P.textures,j=P.isWebGLCubeRenderTarget===!0,Ut=st.length>1;if(Ut||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[dt]=[];for(let Nt=0;Nt<S.mipmaps.length;Nt++)G.__webglFramebuffer[dt][Nt]=i.createFramebuffer()}else G.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)G.__webglFramebuffer[dt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let dt=0,Nt=st.length;dt<Nt;dt++){let Ft=n.get(st[dt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&pt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let dt=0;dt<st.length;dt++){let Nt=st[dt];G.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[dt]);let Ft=r.convert(Nt.format,Nt.colorSpace),ut=r.convert(Nt.type),bt=M(Nt.internalFormat,Ft,ut,Nt.colorSpace,P.isXRRenderTarget===!0),Ht=Ot(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,bt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,G.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Q(i.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Nt=0;Nt<S.mipmaps.length;Nt++)et(G.__webglFramebuffer[dt][Nt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt);else et(G.__webglFramebuffer[dt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let dt=0,Nt=st.length;dt<Nt;dt++){let Ft=st[dt],ut=n.get(Ft),bt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ut.__webglTexture),Q(bt,Ft),et(G.__webglFramebuffer,P,Ft,i.COLOR_ATTACHMENT0+dt,bt,0),m(Ft)&&p(bt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,$.__webglTexture),Q(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let Nt=0;Nt<S.mipmaps.length;Nt++)et(G.__webglFramebuffer[Nt],P,S,i.COLOR_ATTACHMENT0,dt,Nt);else et(G.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,dt,0);m(S)&&p(dt),e.unbindTexture()}P.depthBuffer&&Kt(P)}function it(P){let S=P.textures;for(let G=0,$=S.length;G<$;G++){let st=S[G];if(m(st)){let j=y(P),Ut=n.get(st).__webglTexture;e.bindTexture(j,Ut),p(j),e.unbindTexture()}}}let tt=[],lt=[];function ot(P){if(P.samples>0){if(pt(P)===!1){let S=P.textures,G=P.width,$=P.height,st=i.COLOR_BUFFER_BIT,j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),dt=S.length>1;if(dt)for(let Ft=0;Ft<S.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let Nt=P.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ft=0;Ft<S.length;Ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ft]);let ut=n.get(S[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,st,i.NEAREST),l===!0&&(tt.length=0,lt.length=0,tt.push(i.COLOR_ATTACHMENT0+Ft),P.depthBuffer&&P.resolveDepthBuffer===!1&&(tt.push(j),lt.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Ft=0;Ft<S.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ft]);let ut=n.get(S[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ot(P){return Math.min(s.maxSamples,P.samples)}function pt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Dt(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Jt(P,S){let G=P.colorSpace,$=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Zi&&G!==_i&&(le.getTransfer(G)===ge?($!==yn||st!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function ue(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=U,this.setTextureCube=L,this.rebindTextures=Fe,this.setupRenderTarget=A,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=pt}function l1(i,t){function e(n,s=_i){let r,o=le.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ol)return i.BYTE;if(n===Bl)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Os)return i.HALF_FLOAT;if(n===Hl)return i.ALPHA;if(n===Gl)return i.RGB;if(n===yn)return i.RGBA;if(n===Is)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===jo)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===Wl)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===ta)return i.RGBA_INTEGER;if(n===Pr||n===Lr||n===Dr||n===Ur)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ea||n===na||n===ia||n===sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ra||n===oa||n===aa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ra||n===oa)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===aa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===la||n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===xa||n===_a||n===va||n===ya||n===Ma)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===la)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ca)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ha)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ua)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ma)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ga)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_a)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===va)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ma)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ba||n===Sa||n===wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ba)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ta||n===Ea||n===Aa||n===Ra)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ta)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h1=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:c1,fragmentShader:h1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dc=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new fc,p={},y=e.getContextAttributes(),M=null,b=null,I=[],x=[],v=new ce,R=null,w=new ln;w.viewport=new Me;let E=new ln;E.viewport=new Me;let k=[w,E],F=new Fo,O=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=I[Y];return K===void 0&&(K=new Ns,I[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=I[Y];return K===void 0&&(K=new Ns,I[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=I[Y];return K===void 0&&(K=new Ns,I[Y]=K),K.getHandSpace()};function D(Y){let K=x.indexOf(Y.inputSource);if(K===-1)return;let et=I[K];et!==void 0&&(et.update(Y.inputSource,Y.frame,c||o),et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",U);for(let Y=0;Y<I.length;Y++){let K=x[Y];K!==null&&(x[Y]=null,I[Y].disconnect(K))}O=null,T=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(M),d=null,f=null,u=null,s=null,b=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,wt=null,Et=null;y.depth&&(Et=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=y.stencil?zs:Is,wt=y.stencil?Bs:Ui);let Kt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Wn(f.textureWidth,f.textureHeight,{format:yn,type:On,depthTexture:new br(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let et={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Wn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(Y){for(let K=0;K<Y.removed.length;K++){let et=Y.removed[K],wt=x.indexOf(et);wt>=0&&(x[wt]=null,I[wt].disconnect(et))}for(let K=0;K<Y.added.length;K++){let et=Y.added[K],wt=x.indexOf(et);if(wt===-1){for(let Kt=0;Kt<I.length;Kt++)if(Kt>=x.length){x.push(et),wt=Kt;break}else if(x[Kt]===null){x[Kt]=et,wt=Kt;break}if(wt===-1)break}let Et=I[wt];Et&&Et.connect(et)}}let L=new X,B=new X;function W(Y,K,et){L.setFromMatrixPosition(K.matrixWorld),B.setFromMatrixPosition(et.matrixWorld);let wt=L.distanceTo(B),Et=K.projectionMatrix.elements,Kt=et.projectionMatrix.elements,Fe=Et[14]/(Et[10]-1),A=Et[14]/(Et[10]+1),it=(Et[9]+1)/Et[5],tt=(Et[9]-1)/Et[5],lt=(Et[8]-1)/Et[0],ot=(Kt[8]+1)/Kt[0],Ot=Fe*lt,pt=Fe*ot,Dt=wt/(-lt+ot),Jt=Dt*-lt;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Jt),Y.translateZ(Dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Et[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ue=Fe+Dt,P=A+Dt,S=Ot-Jt,G=pt+(wt-Jt),$=it*A/P*ue,st=tt*A/P*ue;Y.projectionMatrix.makePerspective(S,G,$,st,ue,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function q(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,et=Y.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(et=m.depthFar)),F.near=E.near=w.near=K,F.far=E.far=w.far=et,(O!==F.near||T!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,T=F.far),F.layers.mask=Y.layers.mask|6,w.layers.mask=F.layers.mask&3,E.layers.mask=F.layers.mask&5;let wt=Y.parent,Et=F.cameras;q(F,wt);for(let Kt=0;Kt<Et.length;Kt++)q(Et[Kt],wt);Et.length===2?W(F,w,E):F.projectionMatrix.copy(w.projectionMatrix),Q(Y,F,wt)};function Q(Y,K,et){et===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ps*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let rt=null;function xt(Y,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let et=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let wt=!1;et.length!==F.cameras.length&&(F.cameras.length=0,wt=!0);for(let A=0;A<et.length;A++){let it=et[A],tt=null;if(d!==null)tt=d.getViewport(it);else{let ot=u.getViewSubImage(f,it);tt=ot.viewport,A===0&&(t.setRenderTargetTextures(b,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(b))}let lt=k[A];lt===void 0&&(lt=new ln,lt.layers.enable(A),lt.viewport=new Me,k[A]=lt),lt.matrix.fromArray(it.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(it.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(tt.x,tt.y,tt.width,tt.height),A===0&&(F.matrix.copy(lt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),wt===!0&&F.cameras.push(lt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let A=u.getDepthInformation(et[0]);A&&A.isValid&&A.texture&&m.init(A,s.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let A=0;A<et.length;A++){let it=et[A].camera;if(it){let tt=p[it];tt||(tt=new Sr,p[it]=tt);let lt=u.getCameraImage(it);tt.sourceTexture=lt}}}}for(let et=0;et<I.length;et++){let wt=x[et],Et=I[et];wt!==null&&Et!==void 0&&Et.update(wt,K,c||o)}rt&&rt(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let Tt=new qu;Tt.setAnimationLoop(xt),this.setAnimationLoop=function(Y){rt=Y},this.dispose=function(){}}},ss=new Tn,u1=new re;function f1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$l(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),M=y.envMap,b=y.envMapRotation;M&&(m.envMap.value=M,ss.copy(b),ss.x*=-1,ss.y*=-1,ss.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(ss)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function d1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let b=M.program;n.uniformBlockBinding(y,b)}function c(y,M){let b=s[y.id];b===void 0&&(g(y),b=h(y),s[y.id]=b,y.addEventListener("dispose",m));let I=M.program;n.updateUBOMapping(y,I);let x=t.render.frame;r[y.id]!==x&&(f(y),r[y.id]=x)}function h(y){let M=u();y.__bindingPointIndex=M;let b=i.createBuffer(),I=y.__size,x=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,I,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=s[y.id],b=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let x=0,v=b.length;x<v;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let w=0,E=R.length;w<E;w++){let k=R[w];if(d(k,x,w,I)===!0){let F=k.__offset,O=Array.isArray(k.value)?k.value:[k.value],T=0;for(let D=0;D<O.length;D++){let N=O[D],U=_(N);typeof N=="number"||typeof N=="boolean"?(k.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,F+T,k.__data)):N.isMatrix3?(k.__data[0]=N.elements[0],k.__data[1]=N.elements[1],k.__data[2]=N.elements[2],k.__data[3]=0,k.__data[4]=N.elements[3],k.__data[5]=N.elements[4],k.__data[6]=N.elements[5],k.__data[7]=0,k.__data[8]=N.elements[6],k.__data[9]=N.elements[7],k.__data[10]=N.elements[8],k.__data[11]=0):(N.toArray(k.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,b,I){let x=y.value,v=M+"_"+b;if(I[v]===void 0)return typeof x=="number"||typeof x=="boolean"?I[v]=x:I[v]=x.clone(),!0;{let R=I[v];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return I[v]=x,!0}else if(R.equals(x)===!1)return R.copy(x),!0}return!1}function g(y){let M=y.uniforms,b=0,I=16;for(let v=0,R=M.length;v<R;v++){let w=Array.isArray(M[v])?M[v]:[M[v]];for(let E=0,k=w.length;E<k;E++){let F=w[E],O=Array.isArray(F.value)?F.value:[F.value];for(let T=0,D=O.length;T<D;T++){let N=O[T],U=_(N),L=b%I,B=L%U.boundary,W=L+B;b+=B,W!==0&&I-W<U.storage&&(b+=I-W),F.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=U.storage}}}let x=b%I;return x>0&&(b+=I-x),y.__size=b,y.__cache={},this}function _(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ws=class{constructor(t={}){let{canvas:e=_u(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,I=!1;this._outputColorSpace=Be;let x=0,v=0,R=null,w=-1,E=null,k=new Me,F=new Me,O=null,T=new Pt(0),D=0,N=e.width,U=e.height,L=1,B=null,W=null,q=new Me(0,0,N,U),Q=new Me(0,0,N,U),rt=!1,xt=new Fs,Tt=!1,Y=!1,K=new re,et=new X,wt=new Me,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Fe(){return R===null?L:1}let A=n;function it(C,V){return e.getContext(C,V)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",at,!1),A===null){let V="webgl2";if(A=it(V,C),A===null)throw it(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let tt,lt,ot,Ot,pt,Dt,Jt,ue,P,S,G,$,st,j,Ut,dt,Nt,Ft,ut,bt,Ht,kt,_t,$t;function z(){tt=new Pg(A),tt.init(),kt=new l1(A,tt),lt=new wg(A,tt,t,kt),ot=new o1(A,tt),lt.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),Ot=new Ug(A),pt=new Y0,Dt=new a1(A,tt,ot,pt,lt,kt,Ot),Jt=new Eg(b),ue=new Ig(b),P=new zd(A),_t=new bg(A,P),S=new Lg(A,P,Ot,_t),G=new Fg(A,S,P,Ot),ut=new Ng(A,lt,Dt),dt=new Tg(pt),$=new q0(b,Jt,ue,tt,lt,_t,dt),st=new f1(b,pt),j=new J0,Ut=new e1(tt),Ft=new Mg(b,Jt,ue,ot,G,d,l),Nt=new s1(b,G,lt),$t=new d1(A,Ot,lt,ot),bt=new Sg(A,tt,Ot),Ht=new Dg(A,tt,Ot),Ot.programs=$.programs,b.capabilities=lt,b.extensions=tt,b.properties=pt,b.renderLists=j,b.shadowMap=Nt,b.state=ot,b.info=Ot}z();let ft=new dc(b,A);this.xr=ft,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let C=tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(C){C!==void 0&&(L=C,this.setSize(N,U,!1))},this.getSize=function(C){return C.set(N,U)},this.setSize=function(C,V,Z=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,U=V,e.width=Math.floor(C*L),e.height=Math.floor(V*L),Z===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(N*L,U*L).floor()},this.setDrawingBufferSize=function(C,V,Z){N=C,U=V,L=Z,e.width=Math.floor(C*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(k)},this.getViewport=function(C){return C.copy(q)},this.setViewport=function(C,V,Z,J){C.isVector4?q.set(C.x,C.y,C.z,C.w):q.set(C,V,Z,J),ot.viewport(k.copy(q).multiplyScalar(L).round())},this.getScissor=function(C){return C.copy(Q)},this.setScissor=function(C,V,Z,J){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,V,Z,J),ot.scissor(F.copy(Q).multiplyScalar(L).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(C){ot.setScissorTest(rt=C)},this.setOpaqueSort=function(C){B=C},this.setTransparentSort=function(C){W=C},this.getClearColor=function(C){return C.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,Z=!0){let J=0;if(C){let H=!1;if(R!==null){let ct=R.texture.format;H=ct===ta||ct===Qo||ct===Ko}if(H){let ct=R.texture.type,Mt=ct===On||ct===Ui||ct===ks||ct===Bs||ct===Jo||ct===$o,It=Ft.getClearColor(),At=Ft.getClearAlpha(),Vt=It.r,Gt=It.g,Bt=It.b;Mt?(g[0]=Vt,g[1]=Gt,g[2]=Bt,g[3]=At,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Vt,_[1]=Gt,_[2]=Bt,_[3]=At,A.clearBufferiv(A.COLOR,0,_))}else J|=A.COLOR_BUFFER_BIT}V&&(J|=A.DEPTH_BUFFER_BIT),Z&&(J|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Ft.dispose(),j.dispose(),Ut.dispose(),pt.dispose(),Jt.dispose(),ue.dispose(),G.dispose(),_t.dispose(),$t.dispose(),$.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Vn),ft.removeEventListener("sessionend",$c),zi.stop()};function mt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let C=Ot.autoReset,V=Nt.enabled,Z=Nt.autoUpdate,J=Nt.needsUpdate,H=Nt.type;z(),Ot.autoReset=C,Nt.enabled=V,Nt.autoUpdate=Z,Nt.needsUpdate=J,Nt.type=H}function at(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function nt(C){let V=C.target;V.removeEventListener("dispose",nt),Lt(V)}function Lt(C){qt(C),pt.remove(C)}function qt(C){let V=pt.get(C).programs;V!==void 0&&(V.forEach(function(Z){$.releaseProgram(Z)}),C.isShaderMaterial&&$.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,Z,J,H,ct){V===null&&(V=Et);let Mt=H.isMesh&&H.matrixWorld.determinant()<0,It=kf(C,V,Z,J,H);ot.setMaterial(J,Mt);let At=Z.index,Vt=1;if(J.wireframe===!0){if(At=S.getWireframeAttribute(Z),At===void 0)return;Vt=2}let Gt=Z.drawRange,Bt=Z.attributes.position,ie=Gt.start*Vt,xe=(Gt.start+Gt.count)*Vt;ct!==null&&(ie=Math.max(ie,ct.start*Vt),xe=Math.min(xe,(ct.start+ct.count)*Vt)),At!==null?(ie=Math.max(ie,0),xe=Math.min(xe,At.count)):Bt!=null&&(ie=Math.max(ie,0),xe=Math.min(xe,Bt.count));let Le=xe-ie;if(Le<0||Le===1/0)return;_t.setup(H,J,It,Z,At);let Te,ve=bt;if(At!==null&&(Te=P.get(At),ve=Ht,ve.setIndex(Te)),H.isMesh)J.wireframe===!0?(ot.setLineWidth(J.wireframeLinewidth*Fe()),ve.setMode(A.LINES)):ve.setMode(A.TRIANGLES);else if(H.isLine){let zt=J.linewidth;zt===void 0&&(zt=1),ot.setLineWidth(zt*Fe()),H.isLineSegments?ve.setMode(A.LINES):H.isLineLoop?ve.setMode(A.LINE_LOOP):ve.setMode(A.LINE_STRIP)}else H.isPoints?ve.setMode(A.POINTS):H.isSprite&&ve.setMode(A.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))ve.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let zt=H._multiDrawStarts,Re=H._multiDrawCounts,he=H._multiDrawCount,dn=At?P.get(At).bytesPerElement:1,ps=pt.get(J).currentProgram.getUniforms();for(let pn=0;pn<he;pn++)ps.setValue(A,"_gl_DrawID",pn),ve.render(zt[pn]/dn,Re[pn])}else if(H.isInstancedMesh)ve.renderInstances(ie,Le,H.count);else if(Z.isInstancedBufferGeometry){let zt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Re=Math.min(Z.instanceCount,zt);ve.renderInstances(ie,Le,Re)}else ve.render(ie,Le)};function ye(C,V,Z){C.transparent===!0&&C.side===En&&C.forceSinglePass===!1?(C.side=rn,C.needsUpdate=!0,Xr(C,V,Z),C.side=li,C.needsUpdate=!0,Xr(C,V,Z),C.side=En):Xr(C,V,Z)}this.compile=function(C,V,Z=null){Z===null&&(Z=C),p=Ut.get(Z),p.init(V),M.push(p),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),C!==Z&&C.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let J=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let Mt=0;Mt<ct.length;Mt++){let It=ct[Mt];ye(It,Z,H),J.add(It)}else ye(ct,Z,H),J.add(ct)}),p=M.pop(),J},this.compileAsync=function(C,V,Z=null){let J=this.compile(C,V,Z);return new Promise(H=>{function ct(){if(J.forEach(function(Mt){pt.get(Mt).currentProgram.isReady()&&J.delete(Mt)}),J.size===0){H(C);return}setTimeout(ct,10)}tt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let de=null;function ei(C){de&&de(C)}function Vn(){zi.stop()}function $c(){zi.start()}let zi=new qu;zi.setAnimationLoop(ei),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(C){de=C,ft.setAnimationLoop(C),C===null?zi.stop():zi.start()},ft.addEventListener("sessionstart",Vn),ft.addEventListener("sessionend",$c),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(V),V=ft.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,V,R),p=Ut.get(C,M.length),p.init(V),M.push(p),K.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),xt.setFromProjectionMatrix(K,Nn,V.reversedDepth),Y=this.localClippingEnabled,Tt=dt.init(this.clippingPlanes,Y),m=j.get(C,y.length),m.init(),y.push(m),ft.enabled===!0&&ft.isPresenting===!0){let ct=b.xr.getDepthSensingMesh();ct!==null&&Ka(ct,V,-1/0,b.sortObjects)}Ka(C,V,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(B,W),Kt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Kt&&Ft.addToRenderList(m,C),this.info.render.frame++,Tt===!0&&dt.beginShadows();let Z=p.state.shadowsArray;Nt.render(Z,C,V),Tt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let ct=V.cameras;if(H.length>0)for(let Mt=0,It=ct.length;Mt<It;Mt++){let At=ct[Mt];Kc(J,H,C,At)}Kt&&Ft.render(C);for(let Mt=0,It=ct.length;Mt<It;Mt++){let At=ct[Mt];jc(m,C,At,At.viewport)}}else H.length>0&&Kc(J,H,C,V),Kt&&Ft.render(C),jc(m,C,V);R!==null&&v===0&&(Dt.updateMultisampleRenderTarget(R),Dt.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(b,C,V),_t.resetDefaultState(),w=-1,E=null,M.pop(),M.length>0?(p=M[M.length-1],Tt===!0&&dt.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ka(C,V,Z,J){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||xt.intersectsSprite(C)){J&&wt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(K);let Mt=G.update(C),It=C.material;It.visible&&m.push(C,Mt,It,Z,wt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||xt.intersectsObject(C))){let Mt=G.update(C),It=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),wt.copy(C.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),wt.copy(Mt.boundingSphere.center)),wt.applyMatrix4(C.matrixWorld).applyMatrix4(K)),Array.isArray(It)){let At=Mt.groups;for(let Vt=0,Gt=At.length;Vt<Gt;Vt++){let Bt=At[Vt],ie=It[Bt.materialIndex];ie&&ie.visible&&m.push(C,Mt,ie,Z,wt.z,Bt)}}else It.visible&&m.push(C,Mt,It,Z,wt.z,null)}}let ct=C.children;for(let Mt=0,It=ct.length;Mt<It;Mt++)Ka(ct[Mt],V,Z,J)}function jc(C,V,Z,J){let H=C.opaque,ct=C.transmissive,Mt=C.transparent;p.setupLightsView(Z),Tt===!0&&dt.setGlobalState(b.clippingPlanes,Z),J&&ot.viewport(k.copy(J)),H.length>0&&Wr(H,V,Z),ct.length>0&&Wr(ct,V,Z),Mt.length>0&&Wr(Mt,V,Z),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Kc(C,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Wn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Os:On,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let ct=p.state.transmissionRenderTarget[J.id],Mt=J.viewport||k;ct.setSize(Mt.z*b.transmissionResolutionScale,Mt.w*b.transmissionResolutionScale);let It=b.getRenderTarget(),At=b.getActiveCubeFace(),Vt=b.getActiveMipmapLevel();b.setRenderTarget(ct),b.getClearColor(T),D=b.getClearAlpha(),D<1&&b.setClearColor(16777215,.5),b.clear(),Kt&&Ft.render(Z);let Gt=b.toneMapping;b.toneMapping=xi;let Bt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Tt===!0&&dt.setGlobalState(b.clippingPlanes,J),Wr(C,Z,J),Dt.updateMultisampleRenderTarget(ct),Dt.updateRenderTargetMipmap(ct),tt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let xe=0,Le=V.length;xe<Le;xe++){let Te=V[xe],ve=Te.object,zt=Te.geometry,Re=Te.material,he=Te.group;if(Re.side===En&&ve.layers.test(J.layers)){let dn=Re.side;Re.side=rn,Re.needsUpdate=!0,Qc(ve,Z,J,zt,Re,he),Re.side=dn,Re.needsUpdate=!0,ie=!0}}ie===!0&&(Dt.updateMultisampleRenderTarget(ct),Dt.updateRenderTargetMipmap(ct))}b.setRenderTarget(It,At,Vt),b.setClearColor(T,D),Bt!==void 0&&(J.viewport=Bt),b.toneMapping=Gt}function Wr(C,V,Z){let J=V.isScene===!0?V.overrideMaterial:null;for(let H=0,ct=C.length;H<ct;H++){let Mt=C[H],It=Mt.object,At=Mt.geometry,Vt=Mt.group,Gt=Mt.material;Gt.allowOverride===!0&&J!==null&&(Gt=J),It.layers.test(Z.layers)&&Qc(It,V,Z,At,Gt,Vt)}}function Qc(C,V,Z,J,H,ct){C.onBeforeRender(b,V,Z,J,H,ct),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(b,V,Z,J,C,ct),H.transparent===!0&&H.side===En&&H.forceSinglePass===!1?(H.side=rn,H.needsUpdate=!0,b.renderBufferDirect(Z,V,J,H,C,ct),H.side=li,H.needsUpdate=!0,b.renderBufferDirect(Z,V,J,H,C,ct),H.side=En):b.renderBufferDirect(Z,V,J,H,C,ct),C.onAfterRender(b,V,Z,J,H,ct)}function Xr(C,V,Z){V.isScene!==!0&&(V=Et);let J=pt.get(C),H=p.state.lights,ct=p.state.shadowsArray,Mt=H.state.version,It=$.getParameters(C,H.state,ct,V,Z),At=$.getProgramCacheKey(It),Vt=J.programs;J.environment=C.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(C.isMeshStandardMaterial?ue:Jt).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",nt),Vt=new Map,J.programs=Vt);let Gt=Vt.get(At);if(Gt!==void 0){if(J.currentProgram===Gt&&J.lightsStateVersion===Mt)return eh(C,It),Gt}else It.uniforms=$.getUniforms(C),C.onBeforeCompile(It,b),Gt=$.acquireProgram(It,At),Vt.set(At,Gt),J.uniforms=It.uniforms;let Bt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=dt.uniform),eh(C,It),J.needsLights=Bf(C),J.lightsStateVersion=Mt,J.needsLights&&(Bt.ambientLightColor.value=H.state.ambient,Bt.lightProbe.value=H.state.probe,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.directionalShadowMap.value=H.state.directionalShadowMap,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotShadowMap.value=H.state.spotShadowMap,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMap.value=H.state.pointShadowMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=Gt,J.uniformsList=null,Gt}function th(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Gs.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function eh(C,V){let Z=pt.get(C);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function kf(C,V,Z,J,H){V.isScene!==!0&&(V=Et),Dt.resetTextureUnits();let ct=V.fog,Mt=J.isMeshStandardMaterial?V.environment:null,It=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Zi,At=(J.isMeshStandardMaterial?ue:Jt).get(J.envMap||Mt),Vt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Gt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Bt=!!Z.morphAttributes.position,ie=!!Z.morphAttributes.normal,xe=!!Z.morphAttributes.color,Le=xi;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Le=b.toneMapping);let Te=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ve=Te!==void 0?Te.length:0,zt=pt.get(J),Re=p.state.lights;if(Tt===!0&&(Y===!0||C!==E)){let Qe=C===E&&J.id===w;dt.setState(J,C,Qe)}let he=!1;J.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Re.state.version||zt.outputColorSpace!==It||H.isBatchedMesh&&zt.batching===!1||!H.isBatchedMesh&&zt.batching===!0||H.isBatchedMesh&&zt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&zt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&zt.instancing===!1||!H.isInstancedMesh&&zt.instancing===!0||H.isSkinnedMesh&&zt.skinning===!1||!H.isSkinnedMesh&&zt.skinning===!0||H.isInstancedMesh&&zt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&zt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&zt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&zt.instancingMorph===!1&&H.morphTexture!==null||zt.envMap!==At||J.fog===!0&&zt.fog!==ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==dt.numPlanes||zt.numIntersection!==dt.numIntersection)||zt.vertexAlphas!==Vt||zt.vertexTangents!==Gt||zt.morphTargets!==Bt||zt.morphNormals!==ie||zt.morphColors!==xe||zt.toneMapping!==Le||zt.morphTargetsCount!==ve)&&(he=!0):(he=!0,zt.__version=J.version);let dn=zt.currentProgram;he===!0&&(dn=Xr(J,V,H));let ps=!1,pn=!1,tr=!1,Ce=dn.getUniforms(),bn=zt.uniforms;if(ot.useProgram(dn.program)&&(ps=!0,pn=!0,tr=!0),J.id!==w&&(w=J.id,pn=!0),ps||E!==C){ot.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ce.setValue(A,"projectionMatrix",C.projectionMatrix),Ce.setValue(A,"viewMatrix",C.matrixWorldInverse);let an=Ce.map.cameraPosition;an!==void 0&&an.setValue(A,et.setFromMatrixPosition(C.matrixWorld)),lt.logarithmicDepthBuffer&&Ce.setValue(A,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ce.setValue(A,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,pn=!0,tr=!0)}if(H.isSkinnedMesh){Ce.setOptional(A,H,"bindMatrix"),Ce.setOptional(A,H,"bindMatrixInverse");let Qe=H.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ce.setValue(A,"boneTexture",Qe.boneTexture,Dt))}H.isBatchedMesh&&(Ce.setOptional(A,H,"batchingTexture"),Ce.setValue(A,"batchingTexture",H._matricesTexture,Dt),Ce.setOptional(A,H,"batchingIdTexture"),Ce.setValue(A,"batchingIdTexture",H._indirectTexture,Dt),Ce.setOptional(A,H,"batchingColorTexture"),H._colorsTexture!==null&&Ce.setValue(A,"batchingColorTexture",H._colorsTexture,Dt));let Sn=Z.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&ut.update(H,Z,dn),(pn||zt.receiveShadow!==H.receiveShadow)&&(zt.receiveShadow=H.receiveShadow,Ce.setValue(A,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(bn.envMap.value=At,bn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(bn.envMapIntensity.value=V.environmentIntensity),pn&&(Ce.setValue(A,"toneMappingExposure",b.toneMappingExposure),zt.needsLights&&Of(bn,tr),ct&&J.fog===!0&&st.refreshFogUniforms(bn,ct),st.refreshMaterialUniforms(bn,J,L,U,p.state.transmissionRenderTarget[C.id]),Gs.upload(A,th(zt),bn,Dt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Gs.upload(A,th(zt),bn,Dt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ce.setValue(A,"center",H.center),Ce.setValue(A,"modelViewMatrix",H.modelViewMatrix),Ce.setValue(A,"normalMatrix",H.normalMatrix),Ce.setValue(A,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Qe=J.uniformsGroups;for(let an=0,Qa=Qe.length;an<Qa;an++){let Vi=Qe[an];$t.update(Vi,dn),$t.bind(Vi,dn)}}return dn}function Of(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Bf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,V,Z){let J=pt.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),pt.get(C.texture).__webglTexture=V,pt.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let Z=pt.get(C);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let zf=A.createFramebuffer();this.setRenderTarget=function(C,V=0,Z=0){R=C,x=V,v=Z;let J=!0,H=null,ct=!1,Mt=!1;if(C){let At=pt.get(C);if(At.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(A.FRAMEBUFFER,null),J=!1;else if(At.__webglFramebuffer===void 0)Dt.setupRenderTarget(C);else if(At.__hasExternalTextures)Dt.rebindTextures(C,pt.get(C.texture).__webglTexture,pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Bt=C.depthTexture;if(At.__boundDepthTexture!==Bt){if(Bt!==null&&pt.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(C)}}let Vt=C.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);let Gt=pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Gt[V])?H=Gt[V][Z]:H=Gt[V],ct=!0):C.samples>0&&Dt.useMultisampledRTT(C)===!1?H=pt.get(C).__webglMultisampledFramebuffer:Array.isArray(Gt)?H=Gt[Z]:H=Gt,k.copy(C.viewport),F.copy(C.scissor),O=C.scissorTest}else k.copy(q).multiplyScalar(L).floor(),F.copy(Q).multiplyScalar(L).floor(),O=rt;if(Z!==0&&(H=zf),ot.bindFramebuffer(A.FRAMEBUFFER,H)&&J&&ot.drawBuffers(C,H),ot.viewport(k),ot.scissor(F),ot.setScissorTest(O),ct){let At=pt.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+V,At.__webglTexture,Z)}else if(Mt){let At=V;for(let Vt=0;Vt<C.textures.length;Vt++){let Gt=pt.get(C.textures[Vt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Vt,Gt.__webglTexture,Z,At)}}else if(C!==null&&Z!==0){let At=pt.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,At.__webglTexture,Z)}w=-1},this.readRenderTargetPixels=function(C,V,Z,J,H,ct,Mt,It=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At){ot.bindFramebuffer(A.FRAMEBUFFER,At);try{let Vt=C.textures[It],Gt=Vt.format,Bt=Vt.type;if(!lt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-J&&Z>=0&&Z<=C.height-H&&(C.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+It),A.readPixels(V,Z,J,H,kt.convert(Gt),kt.convert(Bt),ct))}finally{let Vt=R!==null?pt.get(R).__webglFramebuffer:null;ot.bindFramebuffer(A.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(C,V,Z,J,H,ct,Mt,It=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At)if(V>=0&&V<=C.width-J&&Z>=0&&Z<=C.height-H){ot.bindFramebuffer(A.FRAMEBUFFER,At);let Vt=C.textures[It],Gt=Vt.format,Bt=Vt.type;if(!lt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,ie),A.bufferData(A.PIXEL_PACK_BUFFER,ct.byteLength,A.STREAM_READ),C.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+It),A.readPixels(V,Z,J,H,kt.convert(Gt),kt.convert(Bt),0);let xe=R!==null?pt.get(R).__webglFramebuffer:null;ot.bindFramebuffer(A.FRAMEBUFFER,xe);let Le=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await vu(A,Le,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,ie),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ct),A.deleteBuffer(ie),A.deleteSync(Le),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,Z=0){let J=Math.pow(2,-Z),H=Math.floor(C.image.width*J),ct=Math.floor(C.image.height*J),Mt=V!==null?V.x:0,It=V!==null?V.y:0;Dt.setTexture2D(C,0),A.copyTexSubImage2D(A.TEXTURE_2D,Z,0,0,Mt,It,H,ct),ot.unbindTexture()};let Vf=A.createFramebuffer(),Hf=A.createFramebuffer();this.copyTextureToTexture=function(C,V,Z=null,J=null,H=0,ct=null){ct===null&&(H!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=H,H=0):ct=0);let Mt,It,At,Vt,Gt,Bt,ie,xe,Le,Te=C.isCompressedTexture?C.mipmaps[ct]:C.image;if(Z!==null)Mt=Z.max.x-Z.min.x,It=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,Vt=Z.min.x,Gt=Z.min.y,Bt=Z.isBox3?Z.min.z:0;else{let Sn=Math.pow(2,-H);Mt=Math.floor(Te.width*Sn),It=Math.floor(Te.height*Sn),C.isDataArrayTexture?At=Te.depth:C.isData3DTexture?At=Math.floor(Te.depth*Sn):At=1,Vt=0,Gt=0,Bt=0}J!==null?(ie=J.x,xe=J.y,Le=J.z):(ie=0,xe=0,Le=0);let ve=kt.convert(V.format),zt=kt.convert(V.type),Re;V.isData3DTexture?(Dt.setTexture3D(V,0),Re=A.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Dt.setTexture2DArray(V,0),Re=A.TEXTURE_2D_ARRAY):(Dt.setTexture2D(V,0),Re=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,V.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,V.unpackAlignment);let he=A.getParameter(A.UNPACK_ROW_LENGTH),dn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ps=A.getParameter(A.UNPACK_SKIP_PIXELS),pn=A.getParameter(A.UNPACK_SKIP_ROWS),tr=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Te.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Te.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Vt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Gt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Bt);let Ce=C.isDataArrayTexture||C.isData3DTexture,bn=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Sn=pt.get(C),Qe=pt.get(V),an=pt.get(Sn.__renderTarget),Qa=pt.get(Qe.__renderTarget);ot.bindFramebuffer(A.READ_FRAMEBUFFER,an.__webglFramebuffer),ot.bindFramebuffer(A.DRAW_FRAMEBUFFER,Qa.__webglFramebuffer);for(let Vi=0;Vi<At;Vi++)Ce&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,pt.get(C).__webglTexture,H,Bt+Vi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,pt.get(V).__webglTexture,ct,Le+Vi)),A.blitFramebuffer(Vt,Gt,Mt,It,ie,xe,Mt,It,A.DEPTH_BUFFER_BIT,A.NEAREST);ot.bindFramebuffer(A.READ_FRAMEBUFFER,null),ot.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||pt.has(C)){let Sn=pt.get(C),Qe=pt.get(V);ot.bindFramebuffer(A.READ_FRAMEBUFFER,Vf),ot.bindFramebuffer(A.DRAW_FRAMEBUFFER,Hf);for(let an=0;an<At;an++)Ce?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Sn.__webglTexture,H,Bt+an):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Sn.__webglTexture,H),bn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Qe.__webglTexture,ct,Le+an):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Qe.__webglTexture,ct),H!==0?A.blitFramebuffer(Vt,Gt,Mt,It,ie,xe,Mt,It,A.COLOR_BUFFER_BIT,A.NEAREST):bn?A.copyTexSubImage3D(Re,ct,ie,xe,Le+an,Vt,Gt,Mt,It):A.copyTexSubImage2D(Re,ct,ie,xe,Vt,Gt,Mt,It);ot.bindFramebuffer(A.READ_FRAMEBUFFER,null),ot.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else bn?C.isDataTexture||C.isData3DTexture?A.texSubImage3D(Re,ct,ie,xe,Le,Mt,It,At,ve,zt,Te.data):V.isCompressedArrayTexture?A.compressedTexSubImage3D(Re,ct,ie,xe,Le,Mt,It,At,ve,Te.data):A.texSubImage3D(Re,ct,ie,xe,Le,Mt,It,At,ve,zt,Te):C.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ct,ie,xe,Mt,It,ve,zt,Te.data):C.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ct,ie,xe,Te.width,Te.height,ve,Te.data):A.texSubImage2D(A.TEXTURE_2D,ct,ie,xe,Mt,It,ve,zt,Te);A.pixelStorei(A.UNPACK_ROW_LENGTH,he),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,dn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ps),A.pixelStorei(A.UNPACK_SKIP_ROWS,pn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,tr),ct===0&&V.generateMipmaps&&A.generateMipmap(Re),ot.unbindTexture()},this.initRenderTarget=function(C){pt.get(C).__webglFramebuffer===void 0&&Dt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Dt.setTextureCube(C,0):C.isData3DTexture?Dt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Dt.setTexture2DArray(C,0):Dt.setTexture2D(C,0),ot.unbindTexture()},this.resetState=function(){x=0,v=0,R=null,ot.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var mc=new mi(1,1),Na=new _e,p1=new Pt;function ju(i){let t=[];function e(l,c=!1){let h=new Ar;h.setIndex(mc.index),h.setAttribute("position",mc.getAttribute("position")),h.setAttribute("uv",mc.getAttribute("uv"));let u=new pi(new Float32Array(320*3),3);u.setUsage(Ni),h.setAttribute("style",u);let f=new nn({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:En,forceSinglePass:!0,blending:c?ci:Rr,vertexShader:`
    attribute vec3 style;
    varying vec3 shade; varying vec3 detail; varying vec2 pos;
    void main(){
      pos=uv*2.0-1.0;shade=instanceColor;detail=style;
      vec3 center=instanceMatrix[3].xyz;
      vec2 size=vec2(instanceMatrix[0].x,instanceMatrix[1].y);
      vec4 mv=modelViewMatrix*vec4(center,1.);
      float co=cos(style.z),si=sin(style.z);
      vec2 xy=mat2(co,si,-si,co)*(position.xy*size);
      ${l?"mv+=modelViewMatrix*vec4(xy.x,0.,xy.y,0.);":"mv.xy+=xy;"}
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying vec3 shade; varying vec3 detail; varying vec2 pos;
    void main(){
      vec2 p=abs(pos);float r=length(p);
      float alpha=0.;
      if(detail.y<.5){
        alpha=exp(-r*r*4.8)*(1.-smoothstep(.72,1.,r));
      }else if(detail.y<1.5){
        // A soft warm core. Avoid anamorphic streaks and artificial star rays.
        alpha=(.62*exp(-r*r*14.)+.43*exp(-r*r*3.6))*(1.-smoothstep(.65,1.,r));
      }else if(detail.y<2.5){
        alpha=1.-smoothstep(.26,1.,r);
      }else if(detail.y<3.5){
        vec2 c=p*p;
        alpha=(1.-smoothstep(.47,1.,sqrt(length(c*c))))*(1.-.16*r);
      }else{
        // Short fan facing local +X for the guardian. Feather both angular shoulders.
        float cone=smoothstep(-.09,.21,pos.x-.54*p.y);
        alpha=cone*(1.-smoothstep(.54,1.,r));
      }
      gl_FragColor=vec4(shade,clamp(alpha*detail.x,0.,1.));
      #include <colorspace_fragment>
    }`}),d=new Xe(h,f,320);return d.count=0,d.frustumCulled=!1,d.renderOrder=c?-2:l?2:6,d.instanceMatrix.setUsage(Ni),i.add(d),t.push([d,u]),(g,_,m,p,y,M,b=.5,I=0,x=0)=>{if(!Number.isFinite(g+_+m+p+y+M+b+x))throw Error("Invalid light");if(b<=.006||p<.001||y<.001||d.count>=320)return;let v=d.count++;Na.position.set(g,_,m),Na.scale.set(p,y,1),Na.updateMatrix(),d.setMatrixAt(v,Na.matrix),d.setColorAt(v,p1.set(M)),u.setXYZ(v,b,I,x)}}let n=e(!1),s=e(!0),r=e(!0,!0);function o(){for(let[l]of t)l.count=0}function a(){for(let[l,c]of t)l.visible=l.count>0,l.count&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0,c.needsUpdate=!0)}return{halo:n,floor:s,shade:r,starts:o,finish:a}}var vi=(i,t,e)=>i+(t-i)*e,pe=i=>Math.max(0,Math.min(1,i));var Ke=1648700,Zt=16775400,on=3031905,be=5308367,Mn=16732781,vt=16764498,Se=12314623;var Ku=new en(1,1,1),m1=new sn,g1=new fn({toneMapped:!1}),qs=new _e,gc=new Pt;function Fa(i){let t={},e=ju(i),n=0,{halo:s,floor:r,shade:o}=e;function a(y,M,b){let I=y.clone(),x=new pi(new Float32Array(b),1);x.setUsage(Ni),I.setAttribute("strength",x);let v=new fn({transparent:!0,depthWrite:!1,toneMapped:!1});v.onBeforeCompile=w=>{w.vertexShader=`attribute float strength; varying float gain;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 gain=strength;`),w.fragmentShader=`varying float gain;
`+w.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=gain;
#include <opaque_fragment>`)};let R=new Xe(I,v,b);return i.add(R),R.frustumCulled=!1,R.count=0,R.renderOrder=M,R.instanceMatrix.setUsage(Ni),t["alpha"+M]=R,w=>{if(R.count>=b){n++;return}let E=R.count++;x.setX(E,w),R.setMatrixAt(E,qs.matrix),R.setColorAt(E,gc)}}let l=a(Ku,1,768);for(let y of["box","litBox"]){let M=new Xe(Ku,y==="litBox"?m1:g1,1200);M.count=0,M.frustumCulled=!1,M.instanceMatrix.setUsage(Ni),i.add(M),t[y]=M}let c=Object.values(t);function h(y,M,b,I,x,v,R,w=0,E=1,k=!0,F=0){if(!(E<.008||I<=1e-5||x<=1e-5||v<=1e-5)){if(!Number.isFinite(y+M+b+I+x+v+R+w+E+F))throw Error("Invalid effect transform");if(qs.position.set(y,M,b),qs.scale.set(I,x,v),qs.rotation.set(0,w,F,"YXZ"),qs.updateMatrix(),gc.set(R),E>=.998){let O=t[k?"litBox":"box"];if(O.count>=O.instanceMatrix.count){n++;return}O.setMatrixAt(O.count,qs.matrix),O.setColorAt(O.count++,gc)}else l(E)}}function u(){n=0,e.starts();for(let y of c)y.count=0}function f(){e.finish();for(let y of c)y.visible=y.count>0,y.count&&(y.instanceMatrix.needsUpdate=!0,y.instanceColor.needsUpdate=!0,y.geometry.attributes.strength&&(y.geometry.attributes.strength.needsUpdate=!0))}function d(y,M,b,I,x,v,R,w=0,E=1,k=0){h(y,M,b,I,x,v,R,w,E,!0,k)}function g(y,M,b,I,x,v,R,w=0,E=1,k=0){h(y,M,b,I,x,v,R,w,E,!1,k)}function _(y,M,b=1.9,I=1.1,x=.47){o(y,.016,M,b*1.55,I*1.64,397859,x*.92)}function m(y,M,b,I,x,v=10,R=1){if(!(I<=0||I>=1)){s(y,M+.26,b,R*3.9,R*3.7,x,.67*(1-I)**3),s(y,M+.48,b,R*2.61,R*1.32,16773318,.89*(1-I)**3,1,.16);for(let w=0;w<v;w++){let E=w*2.4+.71,k=R*(.32+I*(.95+.36*Math.sin(7*E))),F=(1-I)*.095+.027;g(y+Math.cos(E)*k,Math.max(.1,M+R*(2.4+w%5*.48)*I-3.2*R*I*I),b+Math.sin(E)*k,F*(1.09+w%3*.38),F,F,w%3===0?Zt:x,E,.98-.63*I,w*2+I*6)}}}function p(y,M,b,I=be,x=1,v=1){g(y,M,b,.14*x,.54*x,.105,I,0,v),g(y,M,b,.54*x,.14*x,.11,I,0,v)}return{starts:u,finish:f,halo:s,floor:r,box:d,glow:g,shadow:_,sparks:m,cross:p,dummy:null,budget:()=>({layers:c.map(y=>y.count),dropped:n})}}var as=Object.freeze(["q","e","r"]),Xt=30,Wt=i=>Math.ceil(i*Xt-1e-7),me=(i,t,e,n,s,r,o,a,l,c,h)=>({name:i,hint:t,summary:t,shape:e,range:n,width:s,cd:r,cost:o,wind:a/Xt,recovery:l/Xt,lock:c/Xt,icon:h,target:{self:"self",pick:"enemy",place:"point",leap:"point"}[e]||"direction",radius:s/2,windup:a/Xt,mana:o,cooldown:r}),$n=(i,t,e,n=0)=>({name:"\u666E\u653B",gesture:i,wind:t/Xt,windup:t/Xt,recovery:e/Xt,lock:0,speed:n,cost:0}),jn=(i,t,e,n,s,r,o,a,l,c,h)=>({stats:i,style:t,passiveName:e,passive:n,attack:s,skills:{q:r,e:o,r:a},tactics:[l,c,h]}),Bn={stapler:jn([810,320,6.6,66,10,.85,17,25],"\u67B6\u53F0\u91CD\u70AE","\u68D8\u8F6E\u589E\u538B","\u666E\u653B\u53E0\u52A0\u653B\u51FB\u548C\u66B4\u51FB\uFF0C\u4E94\u5C42\u5C01\u9876\uFF0C\u505C\u706B 1.5 \u79D2\u6E05\u7A7A\u3002\u67B6\u53F0\u65F6\u6548\u679C\u7FFB\u500D\u3002",$n("\u538B\u67C4\u9001\u9489",6,13,34),me("\u5FEB\u62C6\u6273\u624B","\u5E38\u9A7B\u589E\u52A0\u653B\u51FB\uFF0C\u542F\u52A8\u65F6\u7FFB\u500D\u5E76\u83B7\u5F97\u8870\u51CF\u52A0\u901F\u3002\u67B6\u53F0\u65F6\u7ACB\u523B\u6536\u53F0\u3002","self",0,2,9,32,3,14,1,"dash"),me("\u5F39\u7C27\u5939\u96F7","\u7529\u51FA\u4FA6\u5BDF\u5939\uFF0C\u98DE\u884C\u649E\u4EBA\u4F1A\u51FB\u9000\u3002\u89E6\u53D1\u540E\u51CF\u901F\u3001\u524A\u7532\u5E76\u7ED9\u81EA\u5DF1\u62A4\u76FE\uFF0C\u6700\u591A\u7559\u4E24\u679A\u3002","place",9,4.4,6,36,7,16,2,"crossbow"),me("\u91CD\u578B\u88C5\u8BA2\u53F0","\u6ED1\u6B65\u67B6\u53F0\uFF0C\u589E\u52A0\u53CC\u9632\u4E0E\u5C04\u7A0B\uFF0C\u5237\u65B0\u5FEB\u62C6\u3002\u6362\u76EE\u6807\u666E\u653B\u70B8\u5F00\u4E00\u7247\uFF0C\u516D\u53D1\u6216\u5341\u4E94\u79D2\u6536\u53F0\uFF0C\u53EF\u518D\u6309\u64A4\u53F0\u3002","dash",2.3,2.6,28,78,10,25,3,"rapid"),"\u811A\u4E0B\u57CB\u5939\uFF0C\u67B6\u53F0\u540E\u70B9\u9009\u76EE\u6807\uFF0C\u666E\u653B\u5F00\u70AE\u3002","\u62A4\u4F4F\u4FA7\u7FFC\uFF0C\u8BA9\u5F29\u624B\u6362\u9776\u538B\u9635\u3002","\u7B49\u91CD\u70AE\u843D\u5730\u518D\u9760\u8FD1\uFF0C\u522B\u6324\u5728\u4E00\u8D77\u3002"),archer:jn([770,355,6.95,62,9,.96,15,25],"\u5206\u5F26\u8FDE\u5C04","\u4E09\u80A1\u7EDE\u5F26","\u666E\u653B\u547D\u4E2D\u53E0\u653B\u901F\uFF0C\u4E09\u5C42\u540E\u6BCF\u6B21\u8FDE\u5C04\u4E09\u679A\u3002\u505C\u706B\u4E09\u79D2\u677E\u5F26\u3002",$n("\u5F00\u5F13\u6492\u653E",8,16,29),me("\u4E09\u53C9\u5F39\u5F13","\u56DB\u79D2\u5185\u5F3A\u5316\u666E\u653B\uFF0C\u5E76\u5411\u6B63\u9762\u53E6\u4E24\u540D\u654C\u4EBA\u5206\u5C04\u3002\u6EE1\u5F26\u65F6\u6BCF\u8DEF\u90FD\u8FDE\u5C04\u4E09\u679A\u3002","self",0,2,9,33,4,14,1,"rapid"),me("\u5929\u7A97\u843D\u96E8","\u70B9\u4EAE\u6307\u5B9A\u533A\u57DF\uFF0C\u7A0D\u540E\u843D\u4E0B\u4E00\u9635\u80F6\u7C92\uFF0C\u4E2D\u5FC3\u4F24\u5BB3\u548C\u51CF\u901F\u66F4\u5F3A\u3002","place",12,6.4,8,38,7,17,2,"zone"),me("\u4FE1\u5929\u68AD","\u52A0\u901F\u5E76\u5C04\u51FA\u8FDC\u7A0B\u98DE\u68AD\uFF0C\u8D8A\u8FC7\u5730\u5F62\u548C\u5175\u7EBF\u3002\u547D\u4E2D\u9996\u4F4D\u654C\u65B9\u82F1\u96C4\uFF0C\u6309\u98DE\u884C\u8DDD\u79BB\u7729\u6655 1 \u81F3 3 \u79D2\uFF0C\u5468\u56F4\u51CF\u901F\u3002","global",18,1.9,44,80,15,28,3,"pierce"),"\u5148\u94FA\u843D\u96E8\uFF0C\u53E0\u6EE1\u5F26\u518D\u5206\u5C04\u3002\u98DE\u68AD\u80FD\u4ECE\u8FDC\u5904\u5F00\u56E2\u3002","\u770B\u5230\u98DE\u68AD\u547D\u4E2D\u518D\u8FDB\u573A\u3002","\u5DE6\u53F3\u8D70\u4F4D\uFF0C\u7ED5\u5F00\u76F4\u98DE\u7684\u4FE1\u68AD\u3002"),courier:jn([860,355,7.5,76,2.4,.88,20,26],"\u6362\u6863\u7A81\u523A","\u5E94\u6025\u7535\u6C60","\u8840\u91CF\u964D\u5230\u4E03\u6210\u3001\u56DB\u6210\u65F6\u6362\u6863\uFF0C\u51CF\u4F24\u4E0E\u57FA\u7840\u6280\u80FD\u589E\u5F3A\u3002\u8DE8\u6863\u5B58\u4E00\u6B21\u51B2\u523A\uFF0C\u8D8A\u6863\u6CBB\u7597\u5148\u5145\u76FE\u3002",$n("\u4EA4\u66FF\u5207\u5203",5,13),me("\u95EA\u9001","\u6CBF\u9014\u7A7F\u523A\uFF0C\u5F3A\u5316\u4E0B\u4E00\u5200\u5E76\u51CF\u901F\u3002\u6863\u4F4D\u53D8\u5316\u65F6\u80FD\u989D\u5916\u51B2\u4E00\u6B21\u3002","dash",5.4,2,7,32,4,13,1,"dash"),me("\u4E94\u8054\u7B7E\u6536","\u671D\u524D\u8FDE\u7EED\u6233\u51FA\u4E94\u6B21\uFF0C\u6BCF\u6B21\u547D\u4E2D\u56DE\u8840\uFF0C\u540E\u6BB5\u4F24\u5BB3\u548C\u56DE\u590D\u9012\u51CF\u3002","dir",4.6,2.5,6,34,5,23,2,"blades"),me("\u7A7A\u6295\u52A0\u6025","\u8DC3\u5411\u843D\u70B9\uFF0C\u4E2D\u5FC3\u9707\u98DE\uFF0C\u8303\u56F4\u5E26\u7535\u4E94\u79D2\u3002\u6280\u80FD\u8FFD\u51FB\u5E26\u7535\u76EE\u6807\u8FFD\u52A0\u4F24\u5BB3\uFF0C\u6CA1\u6253\u5230\u82F1\u96C4\u8FD4\u8FD8\u4E00\u534A\u51B7\u5374\u3002","leap",8,6.6,38,82,9,25,3,"execute"),"\u5148\u8DF3\u4E2D\u5FC3\uFF0C\u4E94\u523A\u56DE\u8840\uFF0C\u518D\u51B2\u523A\u63A5\u51CF\u901F\u666E\u653B\u3002","\u628A\u5BF9\u624B\u7559\u5728\u5F71\u5BA2\u6B63\u9762\u3002","\u8D70\u51FA\u843D\u70B9\u4E2D\u5FC3\uFF0C\u7ED5\u5230\u8FDE\u523A\u4FA7\u540E\u3002"),mechanic:jn([985,345,7.12,70,2.7,.92,25,28],"\u89E3\u63A7\u72C2\u653B","\u9006\u538B\u9600","\u6BCF\u6B21\u65BD\u653E\u6280\u80FD\u90FD\u89E3\u63A7\u3002\u89E3\u786C\u63A7\u53E0\u4E24\u5C42\u3001\u8F6F\u63A7\u4E00\u5C42\uFF0C\u589E\u52A0\u653B\u51FB\u548C\u89E6\u53CA\u8DDD\u79BB\uFF0C\u6700\u591A\u516D\u5C42\u3002",$n("\u53CD\u624B\u843D\u9524",10,16),me("\u6273\u624B\u8D85\u9891","\u6025\u901F\u8FFD\u51FB\u4E09\u79D2\uFF0C\u4E0B\u4E00\u6B21\u666E\u653B\u4F38\u957F\u6273\u624B\u3002\u76EE\u6807\u504F\u8FDC\u65F6\u7A81\u8FDB\uFF0C\u843D\u9524\u6CE2\u53CA\u56DB\u5468\u3002","self",0,2,8,32,4,15,1,"wrench"),me("\u8E0F\u677F\u5230\u5E95","\u8DFA\u5730\u51CF\u901F\uFF0C\u4E09\u79D2\u5185\u5927\u5E45\u63D0\u5347\u653B\u901F\u3001\u5438\u8840\u5E76\u547D\u4E2D\u56DE\u8840\uFF0C\u8E29\u7A7A\u65F6\u589E\u76CA\u51CF\u534A\u3002","self",0,7.4,8,36,8,20,2,"sweep"),me("\u6DB2\u538B\u7834\u62C6","\u9501\u5B9A\u8DC3\u7838\uFF0C\u771F\u5B9E\u4F24\u5BB3\u5E76\u51CF\u901F\u3002\u6BCF\u7838\u4E2D\u4E00\u540D\u82F1\u96C4\u52A0\u4E00\u5C42\u9006\u538B\uFF0C\u4E94\u79D2\u5185\u653B\u51FB\u548C\u6280\u80FD\u8FFD\u52A0\u751F\u547D\u6BD4\u4F8B\u771F\u4F24\u3002","pick",6,5,42,78,10,25,3,"execute"),"\u7559\u4E00\u62DB\u89E3\u63A7\uFF0C\u8DC3\u7838\u540E\u8DFA\u5730\uFF0C\u8D34\u8EAB\u8FDE\u7EED\u666E\u653B\u3002","\u66FF\u6597\u58EB\u622A\u4F4F\u8FDC\u7A0B\u654C\u4EBA\u3002","\u7B49\u8D85\u9891\u7528\u5B8C\u518D\u63A7\uFF0C\u7ED5\u5F00\u8E0F\u677F\u3002"),printer:jn([750,470,6.2,39,8,1.1,14,28],"\u9501\u654C\u8FDE\u5370","\u6E17\u900F\u5370\u6CB9","\u6280\u80FD\u547D\u4E2D\u524A\u51CF\u9B54\u9632\uFF0C\u4E09\u79D2\u5185\u6700\u591A\u4E09\u5C42\u3002\u5148\u76D6\u5C0F\u7AE0\uFF0C\u518D\u538B\u91CD\u5370\u3002",$n("\u62AC\u7AE0\u62CD\u5370",10,18,25),me("\u6574\u9875\u63A8\u5370","\u5BBD\u5E45\u6EDA\u5370\u5411\u524D\u63A8\u8FC7\u6574\u5217\uFF0C\u6CBF\u8DEF\u6BCF\u4E2A\u654C\u4EBA\u90FD\u53D7\u4F24\u3002","dir",11.5,3.6,6,38,10,19,2,"stamp"),me("\u6302\u53F7\u6025\u4EF6","\u9501\u5B9A\u4E00\u4EBA\u629B\u51FA\u8FFD\u8E2A\u5C01\u7B7E\uFF0C\u9001\u8FBE\u540E\u7729\u6655 1.5 \u79D2\u3002","pick",9,1.8,10,42,6,16,2,"bind"),me("\u4E94\u679A\u7EC8\u5BA1","\u4E94\u679A\u98DE\u7AE0\u5206\u522B\u8FFD\u51FB\u8EAB\u8FB9\u7684\u654C\u4EBA\u3002\u9644\u8FD1\u53EA\u6709\u4E00\u4E2A\u4EBA\u65F6\u5168\u4E2D\u540C\u4E00\u76EE\u6807\uFF0C\u91CD\u590D\u4F24\u5BB3\u51CF\u534A\u3002","self",0,17,31,85,8,25,3,"burst"),"\u5148\u6302\u53F7\u63A7\u4EBA\uFF0C\u5728\u5175\u7EBF\u5916\u653E\u4E94\u7AE0\uFF0C\u6700\u540E\u63A8\u5370\u3002","\u628A\u654C\u4EBA\u4ECE\u5C0F\u5175\u65C1\u8FB9\u903C\u51FA\u6765\u3002","\u501F\u5175\u7EBF\u5206\u644A\u98DE\u7AE0\uFF0C\u7559\u89E3\u63A7\u5E94\u4ED8\u6302\u53F7\u3002"),lecturer:jn([785,490,6.1,38,8.3,1.12,16,29],"\u8F6C\u5411\u5F15\u5BFC","\u706F\u82AF\u5347\u6E29","\u6BCF\u6B21\u6280\u80FD\u547D\u4E2D\u53E0\u52A0\u70ED\u91CF\uFF0C\u8FFD\u6253\u540C\u4E00\u4EBA\u4F24\u5BB3\u9012\u589E\uFF0C\u81EA\u5DF1\u79FB\u901F\u63D0\u5347\u3002\u4E09\u79D2\u5185\u6700\u591A\u5341\u5C42\u3002",$n("\u6536\u7126\u95EA\u5149",8,17,32),me("\u4E94\u8272\u805A\u7126","\u4E94\u679A\u955C\u7247\u4ECE\u4E0D\u540C\u4F4D\u7F6E\u98DE\u5411\u540C\u4E00\u843D\u70B9\uFF0C\u649E\u5230\u9996\u4E2A\u76EE\u6807\u788E\u5F00\u3002\u91CD\u590D\u547D\u4E2D\u4F1A\u8870\u51CF\u3002","place",11,2.4,6,39,8,18,2,"projector"),me("\u5931\u63A7\u7247\u76D8","\u7529\u51FA\u7247\u76D8\uFF0C\u649E\u4E0A\u9996\u540D\u654C\u4EBA\u5C06\u5176\u7729\u6655\uFF0C\u5C55\u5F00\u7F13\u6162\u524D\u79FB\u7684\u6DA1\u6D41\uFF0C\u6301\u7EED\u51CF\u901F\u4E09\u79D2\u3002","dir",10,2,10,44,7,18,2,"zone"),me("\u9AD8\u4EAE\u653E\u6620","\u7AD9\u5B9A\u653E\u6620\u4E09\u79D2\uFF0C\u62D6\u52A8\u8F6C\u5411\uFF0C\u6BCF\u79D2\u56DB\u6B21\u4F24\u5BB3\u3002\u6295\u5F71\u76FE\u5B58\u5728\u65F6\u514D\u63A7\uFF0C\u518D\u6309\u505C\u673A\u3002","beam",13,2.65,40,100,13,23,3,"projector"),"\u5148\u7247\u76D8\u5B9A\u4F4F\uFF0C\u805A\u7126\u53E0\u70ED\uFF0C\u8F6C\u52A8\u5149\u675F\u8FFD\u4EBA\u3002","\u5B88\u4F4F\u6295\u5F71\u673A\u4FA7\u9762\u3002","\u8D70\u5230\u955C\u5934\u4FA7\u8FB9\uFF0C\u7834\u76FE\u540E\u518D\u6253\u65AD\u3002"),guardian:jn([1340,340,6.06,55,2.7,1.05,44,36],"\u6C89\u9ED8\u8FFD\u51FB","\u5B9A\u671F\u7EF4\u62A4","\u6BCF\u4E24\u79D2\u81EA\u4FEE\u590D\u4E00\u6B21\u3002\u79FB\u901F\u53D7\u635F\u65F6\u56DE\u590D\u7FFB\u500D\u3002",$n("\u67DC\u89D2\u91CD\u62F3",11,18),me("\u4E0A\u95E8\u50AC\u529E","\u52A0\u901F\uFF0C\u5F3A\u5316\u4E0B\u4E00\u6B21\u666E\u653B\uFF0C\u8DF3\u7838\u6C89\u9ED8\u5E76\u6807\u8BB0\u4E94\u79D2\u3002\u8FFD\u6253\u8FFD\u52A0\u751F\u547D\u6BD4\u4F8B\u4F24\u5BB3\uFF0C\u6807\u8BB0\u9644\u8FD1\u961F\u53CB\u52A0\u901F\u3002","self",0,2,8,33,4,14,1,"dash"),me("\u6D41\u8F6C\u67DC\u95E8","\u4E09\u6247\u67DC\u95E8\u7ED5\u8EAB\u65CB\u8F6C\u4E94\u79D2\uFF0C\u6BCF\u79D2\u626B\u51FB\u4E00\u6B21\uFF0C\u8D70\u52A8\u65F6\u4ECD\u80FD\u8FFD\u6253\u3002","self",0,7.6,11,42,6,17,2,"shield"),me("\u6863\u6848\u88C1\u51B3","\u9501\u5B9A\u82F1\u96C4\u8DC3\u51FB\uFF0C\u6309\u5176\u751F\u547D\u4E0A\u9650\u9020\u6210\u4F24\u5BB3\uFF0C\u9707\u98DE\u5468\u56F4\u654C\u4EBA\u5E76\u7559\u4E0B\u4E94\u79D2\u6301\u7EED\u4F24\u5BB3\u533A\u3002","pick",6.4,6.2,46,88,12,26,3,"burst"),"\u5148\u5F00\u67DC\u95E8\uFF0C\u52A0\u901F\u8DF3\u7838\u5C01\u53E3\uFF0C\u518D\u88C1\u51B3\u3002","\u8D34\u8FD1\u6807\u8BB0\u76EE\u6807\u4E00\u8D77\u8FFD\u51FB\u3002","\u770B\u89C1\u67DC\u95E8\u5C55\u5F00\u5148\u540E\u9000\uFF0C\u79BB\u5F00\u843D\u5370\u533A\u3002"),custodian:jn([1250,370,6.35,54,2.9,1.08,39,39],"\u84C4\u52BF\u51B2\u9635","\u98DE\u8F6E\u84C4\u52BF","\u6301\u7EED\u8DD1\u52A8\u52A0\u901F\uFF0C\u8DD1\u6EE1\u540E\u666E\u653B\u51FB\u9000\uFF0C\u4E09\u4E2A\u6280\u80FD\u90FD\u53D8\u62DB\u3002\u505C\u6B65\u6216\u53D7\u963B\u6389\u901F\uFF0C\u8349\u8FB9\u4F11\u606F\u53EF\u56DE\u80FD\u4FEE\u590D\u3002",$n("\u6446\u5237\u6A2A\u626B",9,19),me("\u6EDA\u5237\u5F00\u9053","\u7AD9\u5B9A\u65F6\u65CB\u626B\u4E00\u5708\u3002\u51B2\u950B\u65F6\u5148\u63A8\u5F00\u524D\u65B9\u654C\u4EBA\uFF0C\u518D\u5411\u524D\u62CD\u4E0B\u91CD\u5237\u3002","sweep",6.4,3.6,7,34,7,22,2,"sweep"),me("\u8D8A\u969C\u8D77\u8DF3","\u89E3\u63A7\u5E76\u52A0\u901F\u3002\u51B2\u950B\u65F6\u989D\u5916\u8DC3\u5411\u843D\u70B9\uFF0C\u9707\u9000\u56DB\u5468\u654C\u4EBA\u3002","leap",5.7,6.6,11,40,4,18,1,"dash"),me("\u6E05\u573A\u8F66\u961F","\u5341\u79D2\u5185\u84C4\u52BF\u8DDD\u79BB\u7F29\u77ED\u56DB\u5206\u4E4B\u4E09\u3002\u51B2\u950B\u65F6\u989D\u5916\u5E26\u9886\u6574\u6392\u626B\u5730\u673A\u5411\u524D\u51FB\u9000\u3002","rush",8.5,8.6,48,88,11,27,3,"sweep"),"\u8FB9\u8DD1\u8FB9\u84C4\uFF0C\u51B2\u950B\u5F00\u8F66\u961F\uFF0C\u518D\u7ED5\u56DE\u7528\u6EDA\u5237\u63A8\u4EBA\u3002","\u7B49\u961F\u957F\u628A\u4EBA\u63A8\u8FC7\u6765\u518D\u63A5\u62DB\u3002","\u770B\u51C6\u51B2\u950B\u671D\u5411\u6A2A\u79FB\uFF0C\u51CF\u901F\u6253\u65AD\u84C4\u52BF\u3002"),barista:jn([1130,405,6.65,52,2.75,1.01,36,36],"\u5F3A\u653B\u62C6\u5854","\u62C6\u4EF6\u7EF4\u4FEE","\u6280\u80FD\u53EF\u6253\u9632\u5FA1\u5854\uFF0C\u547D\u4E2D\u56DE\u6536\u96F6\u4EF6\u81EA\u4FEE\u590D\u3002\u51FB\u98DE\u548C\u5939\u51FB\u80FD\u8BA9\u5854\u505C\u706B 1.2 \u79D2\u3002",$n("\u74F7\u81C2\u91CD\u62F3",9,17),me("\u538B\u529B\u58F6\u51B2\u950B","\u5F00\u76FE\u52A0\u901F\u4E09\u79D2\uFF0C\u4E0B\u4E00\u6B21\u666E\u653B\u8DC3\u7838\uFF0C\u9707\u98DE\u5468\u56F4\u654C\u4EBA\u5E76\u5E72\u6270\u9632\u5FA1\u5854\u3002","self",0,2,9,39,4,15,1,"shield"),me("\u53CC\u94B3\u5408\u676F","\u53CC\u81C2\u5411\u6B63\u524D\u65B9\u5939\u7D27\uFF0C\u9020\u6210\u751F\u547D\u6BD4\u4F8B\u4F24\u5BB3\u5E76\u7729\u6655\uFF0C\u5939\u4F4F\u9632\u5FA1\u5854\u4F7F\u5176\u505C\u706B\u3002","dir",4,4.1,8,43,8,20,2,"cup"),me("\u65CB\u8F6C\u8336\u76D8","\u5F20\u5F00\u53CC\u81C2\u8FB9\u8D70\u8FB9\u8F6C\u4E09\u79D2\uFF0C\u534A\u79D2\u649E\u51FB\u4E00\u6B21\uFF0C\u6BCF\u79D2\u51CF\u901F\u3002\u65CB\u8F6C\u4E2D\u4ECD\u53EF\u666E\u653B\u548C\u653E\u6280\u80FD\u3002","self",0,8,38,85,8,21,2,"rapid"),"\u8DDF\u5175\u8FDB\u5854\uFF0C\u5F00\u76FE\u8DF3\u7838\uFF0C\u9519\u5F00\u5939\u51FB\u63A5\u65CB\u8F6C\u3002","\u6293\u4F4F\u505C\u706B\u95F4\u9699\u62C6\u5854\u3002","\u6E05\u6389\u5175\u7EBF\uFF0C\u907F\u5F00\u94B3\u53E3\u548C\u65CB\u8F6C\u534A\u5F84\u3002"),broadcaster:jn([1020,435,7.08,44,3.05,1,31,35],"\u7FA4\u4F53\u89E3\u63A7","\u9759\u97F3\u65F6\u6BB5","\u6BCF\u516D\u79D2\u81EA\u51C0\u5E76\u56DE\u590D\uFF0C\u83B7\u5F97\u4E24\u79D2\u514D\u63A7\u3001\u51CF\u4F24\u548C\u79FB\u901F\u3002\u9759\u97F3\u7ED3\u675F\u81EA\u52A8\u89E6\u53D1\u5DF2\u5B66\u7684\u5408\u62CD\u3002",$n("\u6446\u81C2\u6572\u9EA6",7,16),me("\u964D\u566A\u98DE\u7247","\u7ACB\u523B\u8FDB\u5165\u9759\u97F3\u3002\u4E09\u7247\u58F0\u74E3\u6247\u5F62\u98DE\u51FA\uFF0C\u7A7F\u8FC7\u6CBF\u9014\u654C\u4EBA\u5E76\u51CF\u901F\u3002","fan",10,2,7,33,6,16,2,"speaker"),me("\u540C\u9891\u5408\u62CD","\u9707\u51FB\u5468\u56F4\u654C\u4EBA\u5E76\u4E3A\u8EAB\u8FB9\u961F\u53CB\u52A0\u901F\uFF0C\u8FDE\u7EED\u547D\u4E2D\u53E0\u52A0\u4F24\u5BB3\u548C\u52A0\u901F\uFF0C\u6700\u591A\u4E94\u5C42\u3002","self",0,8.4,5,35,5,16,2,"group"),me("\u5168\u53F0\u9759\u9ED8","\u4EE5\u81EA\u5DF1\u4E3A\u4E2D\u5FC3\uFF0C\u89E3\u9664\u8303\u56F4\u5185\u6240\u6709\u961F\u53CB\u7684\u63A7\u5236\uFF0C\u83B7\u5F97\u62A4\u76FE\u5E76\u514D\u63A7 1.5 \u79D2\u3002","self",0,12,46,88,4,23,1,"group"),"\u8D34\u8FD1\u961F\u53CB\u89E3\u63A7\uFF0C\u4E3B\u52A8\u964D\u566A\u540E\u63A5\u5408\u62CD\uFF0C\u518D\u7B49\u81EA\u52A8\u4E00\u62CD\u3002","\u63A7\u5236\u5230\u6765\u524D\u9760\u8FD1\u5E7F\u64AD\u642D\u5B50\u3002","\u903C\u51FA\u9759\u9ED8\uFF0C\u62A4\u76FE\u6D88\u5931\u540E\u518D\u63A7\u3002")};function Qu(i,t){let e=Bn[i].attack,n=Math.min(1,t/Bn[i].stats[5]);return{...e,cd:t,wind:Math.max(3,Math.round(e.wind*Xt*n))/Xt,recovery:Math.max(6,Math.round(e.recovery*Xt*n))/Xt}}function nf(i,t,e){return t===0?{stapler:"staple",archer:"tension",mechanic:"socket",barista:"beans",broadcaster:"mic",guardian:"shoulder",custodian:"squeegee"}[i]||"swing":t===4?"swing":{printer:["","page","reject","ratchet"],lecturer:["","stand","film","bulb"],stapler:["","unfold","binder","gear"],archer:["","tension","hop","tension"],courier:["","ticket","parcel","express"],mechanic:["","socket","valve","pressure"],barista:["","porcelain","latch","beans"],broadcaster:["","mic","station","channel"],guardian:["","rollers","cabinet","latch"],custodian:["","squeegee","paddle","split"]}[i][t]}var St=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),ne=(i,t)=>({x:i,z:t}),Rt=i=>ne(i.x,i.z),ht=(i,t,e,n=0)=>ne(i.x+t.x*e-t.z*n,i.z+t.z*e+t.x*n),Cn=(i,t,e)=>Math.min(e,Math.max(t,i)),x1=Math.abs,yi=1e-6,kr=(i,t)=>i.x*t.x+i.z*t.z,Ne=i=>Math.atan2(i.z,i.x),te=i=>ne(Math.cos(i),Math.sin(i)),Ys=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),_c=(i,t)=>ne(i.x-t.x,i.z-t.z);function Or(i,t=ne(1,0)){let e=Math.hypot(i.x,i.z);return e>yi?ne(i.x/e,i.z/e):Rt(t)}var De=(i,t,e)=>Or(_c(t,i),e),sf=(i,t,e)=>(e.z-i.z)*t.x-(e.x-i.x)*t.z,vc=(i,t,e)=>(e.x-i.x)*t.x+(e.z-i.z)*t.z,Fr=(i,t,e,n,s,r=0)=>vc(i,t,e)>=r-yi&&vc(i,t,e)<=n+yi&&x1(sf(i,t,e))<=s*.5+yi;var ls=(i,t,e)=>ne(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e),_1=i=>i?.kind==="drop"||i?.kind==="hurdle";function rf(i,t){let e=i.motion;if(!(!e||e.forced)){if(_1(e)&&!t(i)){let n=Rt(i),s=Math.ceil(St(n,e.a)*12);for(let r=1;r<=s;r++){let o=ls(n,e.a,r/s);if(r===s||t(o)){Object.assign(i,o);break}}}i.motion=null}}function yc(i,t,e){let n=_c(t,i);return St(ls(i,t,Cn(kr(_c(e,i),n)/(kr(n,n)||1),0,1)),e)}var fe=i=>i&&i.hp>0,Rn=i=>i.kind==="hero",of=(i,t)=>i.id===t.id?0:i.id<t.id?-1:1,tf=i=>(t,e)=>St(i,t)-St(i,e)||of(t,e),xc=(i,t)=>["root","stun","silence","slow"].some(e=>i[e]>t)||i.motion?.forced,ef=(i,t)=>i.stun>t||i.silence>t||i.motion?.forced,we=(i,t,e)=>({start:i,end:i+Wt(t),...e}),zn=i=>i.perks??(i.perks={}),af=(i,t)=>i<=t*.4?3:i<=t*.7?2:1,Mc=(i,t)=>t===3&&["guardian","courier","mechanic","stapler"].includes(i)||t===1&&i==="courier"||i==="custodian"&&t===2,bc=(i,t)=>t>0&&t<=3&&(i==="mechanic"||i==="custodian"&&t===2||i==="broadcaster"&&t!==2),Sc=()=>({marks:{},gauge:0,meter:0,stockTime:0,lastStrike:-100,combo:0,beats:[],lockUntil:0,seed:3999,lastMove:0}),v1=(i,t)=>{let e=Bn[i].skills[as[t-1]];return[e.shape,e.range,e.width]};function lf(i,t,e,n){let s=i.perks;return s?(s.fortified>n&&(e+=45),t==="ap"||t==="magic"?s.ink>n&&(e-=s.inkN*9):s.plate>n&&(e*=1-.1*s.plateN),Math.max(-30,e)):e}function cf(i,t,e){return i.perks?.dream>e&&(t*=.85),(i.heroId||i.art)==="courier"&&(t*=[1,.95,.9,.8][af(i.hp,i.maxHp||i.max)]),t}var wc=(i,t)=>i.cleanUntil>t||i.perks?.lamp>t&&i.perks.lampHp>0;function hf(i,t,e){let n=i.perks;if(n?.lamp>e&&n.lampHp>0){let s=Math.min(t,n.lampHp);n.lampHp-=s,t-=s}if(n?.reserve>0){let s=Math.min(t,n.reserve);n.reserve-=s,t-=s}return t}function Tc(i,t){let e=i.maxHp||i.max;if((i.heroId||i.art)!=="courier"||!i.hp)return Math.min(t,e-i.hp);if(i.hp>e*.7)return i.perks?.reserve&&(t+=i.perks.reserve,i.perks.reserve=0),Math.min(t,e-i.hp);let n=zn(i),s=e*(i.hp<=e*.4?.4:.7),r=Math.min(s,i.hp+t);for(n.reserve=Math.min(e-r,(n.reserve||0)+Math.max(0,t-(r-i.hp)));r<=e*.7;){let o=r<=e*.4?e*.7:e;if(r+n.reserve+yi<o)break;n.reserve=Math.max(0,n.reserve-(o-r)),r=o}return r-i.hp}function uf(i,t){let e=i.perks;return(e?.echo>t?1+.03*e.echoN:1)*(e?.chase>t?1.1:1)}var ka=class{constructor(){this.combat=Sc()}get self(){let t=this.p.stats;if(this.id==="mechanic")return{...t,attack:t.attack+6*this.gauge};if(this.id==="stapler"){let e=this.marks.belt?2:1;return{...t,attack:t.attack+this.gauge*3*e+(this.learned(1)?this.marks.haste?16:8:0)}}return t}get marks(){return this.combat.marks}set marks(t){this.combat.marks=t}get gauge(){return this.combat.gauge}set gauge(t){this.combat.gauge=t}get meter(){return this.combat.meter}set meter(t){this.combat.meter=t}get stockTime(){return this.combat.stockTime}set stockTime(t){this.combat.stockTime=t}get lastStrike(){return this.combat.lastStrike}set lastStrike(t){this.combat.lastStrike=t}get jungle(){return this.id==="courier"||this.id==="mechanic"}get distantTargets(){return this.foes.filter(t=>fe(t)&&Rn(t))}get tier(){return af(this.p.hp,this.p.max)}get charged(){return this.id==="custodian"&&this.meter>=1-yi}get extraHP(){return Math.max(0,this.p.max-Bn[this.id].stats[0])}learned(t){return this.p.skillRanks?.[as[t-1]]??1}refund(t,e=1){this.ready[t]-=Math.round(Math.max(0,this.ready[t]-this.t)*e)}rand(){return this.combat.seed=Math.imul(this.combat.seed,1664525)+1013904223>>>0,this.combat.seed/4294967296}getCast(t){if(t>0)return Bn[this.id].skills[as[t-1]];let{id:e,marks:n}=this,s=(e==="archer"?this.gauge*.02:0)+(n.overdrive?.rate||0),r=Qu(e,this.self.interval/(1+s));return n.belt?{...r,wind:10/Xt,recovery:18/Xt,cd:Math.max(r.cd,.76),speed:20}:n.knock||this.charged?{...r,wind:6/Xt,recovery:19/Xt}:r}attackRange(){let{id:t,marks:e}=this,n=this.self.range+(t==="mechanic"?this.gauge*.19:0);return e.belt?15:e.knock?n+({guardian:2.9,mechanic:2.5,barista:1.65,courier:.7}[t]||0):this.charged?n+1.6:n}speedBonus(t){let{t:e,marks:n,p:s}=this,r=1;return n.haste&&(r+=n.haste.rate*(n.haste.fade?(n.haste.end-e)/(n.haste.end-n.haste.start):1)),n.dream&&(r+=.15),n.heat&&(r+=.02*n.heat.n),this.id==="custodian"&&(r+=Math.floor(10*this.meter)*.02,this.charged&&t&&this.live.some(o=>Rn(o)&&St(o,s)<12&&kr(t,De(s,o))>.65&&this.visible(s,o))&&(r+=.2)),r}shape(t){if(t===4)return this.jungle?["camp",10]:["blink",8];if(t===0)return["aa",this.attackRange()];if(this.id==="custodian"&&!this.charged)return["self",0,[0,7.4,2,2][t]];let e=v1(this.id,t);return this.id==="courier"&&t===1&&(e[1]+=(this.tier-1)*.68+.105*Math.max(0,this.learned(1)-1)),this.id==="courier"&&t===2&&(e[1]+=(this.tier-1)*.32),e}reCast(t){return t===1&&this.marks.reserve?"\u518D\u95EA\u9001":t===3&&this.marks.belt?"\u64A4\u53F0":t===3&&this.marks.show?"\u505C\u673A":""}stopMode(){this.marks.show&&(this.marks.show=null,zn(this.p).lamp=0,this.sound("film",this.p,.45,.81)),this.marks.belt&&(this.marks.belt=null,zn(this.p).fortified=0,this.sound("unfold",this.p,.67),this.fx("foldout",.46,{a:Rt(this.p),d:this.p.d}))}steer(t){return this.marks.show?(t&&Math.hypot(t.x,t.z)>.01&&(this.marks.show.goal=Or(t)),!0):!1}intent(t,e,n=null,s=""){let{p:r,id:o}=this,a=Rt(r),l=this.reCast(t),[c,h,u=1.35]=this.shape(t),f=Number.isFinite(e?.x)?e:n,d=f?De(a,f,r.d):Rt(r.d),g=ht(a,d,h);if(n&&["aa","pick","camp"].includes(c)&&(g=Rt(n),d=De(r,g,r.d)),c==="self"&&(g=Rt(r),d=Rt(r.d),n=null),c==="place"||c==="leap"||c==="blink"){f&&(g=ht(a,d,Math.min(h,St(a,f))));let _=this.limit(a,g,c==="place"?.02:r.radius||.56,!0);!_||St(a,g)>h+yi?s="\u843D\u70B9\u88AB\u5899\u6321\u4F4F\u6216\u8D85\u8DDD":g=_}return(c==="dash"||c==="sweep")&&(g=this.limit(a,g,r.radius||.56),St(a,g)<.08&&o!=="stapler"&&(s="\u5F53\u524D\u65B9\u5411\u6CA1\u6709\u843D\u70B9")),c==="pick"&&n&&(this.structure(n)||o==="guardian"&&!Rn(n))&&(s="\u76EE\u6807\u4E0D\u53EF\u9009"),{id:o,slot:t,type:c,a,b:g,n:h,w:u,d,target:n,reason:s,rec:l,origin:Rt(r),charged:this.charged}}prepare(t,e){let{t:n,p:s,id:r,marks:o,combat:a}=this,{slot:l,rec:c}=t;if(bc(r,l)){let h=this.cleanse(s);h&&r==="mechanic"&&this.rage(h),r==="broadcaster"&&l===1&&this.dream(),r==="broadcaster"&&l===3&&(s.cleanUntil=Math.max(s.cleanUntil||0,n+Wt(e.wind)+1))}r==="stapler"&&l===1&&o.belt&&this.stopMode(),c==="\u518D\u95EA\u9001"&&(o.reserve=null),t.accent=a.accent=l===0?!!(o.knock||o.belt||this.charged||r==="archer"&&this.gauge===3):r==="custodian"&&!!t.charged,l===0&&(a.combo=n-this.lastStrike>Wt(2)?1:a.combo%3+1),t.name=c||e.name,t.start=n,t.until=n+Wt(e.wind),t.recovery=Wt(e.recovery||.32),t.lock=Wt(e.lock||0),t.combo=a.combo,t.moves=Mc(r,l)&&t.type!=="self"||t.type==="blink"}finish(t){let{slot:e,target:n,type:s,n:r,name:o}=t;if(this.combat.lockUntil=this.t+t.lock,s==="pick"&&(!fe(n)||!this.visible(this.p,n)||St(this.p,n)>r+yi)){this.info("\u76EE\u6807\u79BB\u5F00\uFF0C"+o+"\u843D\u7A7A");return}this[this.id](t)}beat(t,e,n){if(e<=0)return this.resolveBeat({type:t,...n});this.combat.beats.push({...n,type:t,due:this.t+e})}pulse(){let{combat:t,t:e}=this;if(!t.beats.length)return;let n=t.beats.filter(s=>s.due<=e);if(n.length){t.beats=t.beats.filter(s=>s.due>e);for(let s of n)fe(this.p)&&this.resolveBeat(s)}}structure(t){return["tower","core","inhibitor","ward","scout"].includes(t.kind)}canHit(t){return!this.structure(t)||this.id==="barista"&&t.kind==="tower"}around(t,e,n=this.live){return n.filter(s=>fe(s)&&this.canHit(s)&&St(t,s)<=e+yi)}shield(t,e,n){!fe(t)||!Rn(t)||t.shieldEnd>this.t&&t.shield>e||(t.shield=e,t.shieldEnd=this.t+Wt(n),this.assistAlly(t),this.fx("shield",.57,{a:Rt(t),d:t.d}))}assistAlly(t){}cleanse(t){let{t:e}=this;if(!xc(t,e))return 0;let n=t.stun>e||t.root>e||t.motion?.forced?2:1;return t.slow=t.root=t.stun=t.silence=t.liftUntil=t.forcedUntil=0,t.motion?.forced&&(t.motion=null),this.fx("unlock",.72,{a:Rt(t)}),this.sound("unlock",t,.84),this.win("\u89E3\u63A7"),n}rise(t,e){let n=this.lock(t,"stun",e);return n>0&&(t.liftUntil=this.t+n,t.liftTicks=n,this.fx("updraft",.5,{a:Rt(t)})),n}tag(t,e,n,s){let r=zn(t),o=e+"N";return r[o]=Math.min(s,(r[e]>this.t?r[o]:0)+1),r[e]=this.t+Wt(n),r[o]}skill(t,e,n,s){if(!fe(t)||!this.canHit(t))return 0;let{p:r,t:o,id:a,self:l,marks:c}=this,h=zn(t);a==="lecturer"&&h.heat>o&&(e+=h.heatN*(3+.012*l.power));let u=this.harm(t,e,n,s);if(!fe(t))return u;if(a==="printer"&&this.tag(t,"ink",3,3),a==="lecturer"){let f=this.tag(t,"heat",3,10);c.heat=we(o,3,{n:Math.min(10,(c.heat?.n||0)+1)}),this.gauge=f,this.stockTime=o+Wt(3),f===10&&this.win("\u6EE1\u70ED")}return a==="mechanic"&&c.redline&&this.harm(t,Math.min(t.max*.025,Rn(t)?1/0:115),"true","\u9006\u538B"),a==="courier"&&h.volt>o&&h.voltBy===r.id&&this.harm(t,12+.1*l.attack,"ap","\u611F\u7535"),a==="guardian"&&h.file>o&&h.fileBy===r.id&&this.harm(t,Math.min(85,t.max*.01),"ap","\u50AC\u529E"),u}attack(t,e){let{p:n,id:s,t:r,marks:o,self:a}=this,l=t===n,c=Rt(t),h=Rt(e),u=De(c,h,t.d),f=l?s:t.art||"stapler",d={a:c,d:u,art:f,hit:l?a.attack:t.stats.attack,primary:!0,combo:l?this.combat.combo:t.gesture?.combo||1},g=Bn[f]?.attack.speed??30;if(l){if(this.lastStrike=r,s==="stapler"){let _=o.belt?2:1;d.crit=this.rand()<this.gauge*.0075*_,d.crit&&(d.hit*=1.7),this.gauge=Math.min(5,this.gauge+1),o.belt&&(this.fx("breech",.44,{a:c,d:u}),this.sound("pressure",n,.67,1.19),g=20,d.belt=!0,d.hit+=80+.42*a.attack,--o.belt.ammo<=0&&this.stopMode())}if(s==="archer"){let _=this.gauge===3,m=[e];o.fan&&m.push(...this.live.filter(y=>y!==e&&!this.structure(y)&&St(n,y)<=a.range&&kr(u,De(n,y))>.45&&this.visible(n,y)).sort(tf(e)).slice(0,2)),_&&this.win("\u4E09\u8FDE"),m.length>1&&this.win("\u5206\u5C04");let p=(o.fan?35+.86*a.attack:a.attack)*(_?.4:1);for(let y of m)for(let M=0;M<(_?3:1);M++){let b={...d,d:De(c,y),hit:y===e?p:p*.5,primary:y===e&&M===0,j:M,fan:!!o.fan};M?this.beat("nock",2*M,{target:y.id,born:y.born,shot:b,speed:g}):this.launchAttack(t,y,b,g)}return}if((o.knock||this.charged)&&(d.heavy=!0,s==="custodian"&&(this.meter=0,d.push=!0),s==="guardian"&&(o.haste=null),o.knock=null,["guardian","barista","mechanic","custodian"].includes(s)&&!(n.root>r))){let _=Math.max(0,St(c,h)-1.35);if(_>.25||s==="barista"||s==="guardian"){this.slide(n,u,_,.17,"pounce",{target:e.id,born:e.born,shot:d});return}}}g?this.launchAttack(t,e,d,g):this.melee(t,e,d)}melee(t,e,n){fe(e)&&(this.fx("melee",.45,{a:Rt(t),b:Rt(e),d:n.d,style:n.art,j:n.combo,heavy:n.heavy}),this.land(t,e,n))}launchAttack(t,e,n,s){let{a:r,art:o,d:a}=n,l=Rt(e),c=Math.max(1,Wt(Math.max(.25,St(r,l)-.65)/s));this.fx(n.belt?"shell":"strike",c/Xt,{a:r,b:l,d:a,style:o,j:n.j,boost:n.fan,target:e}),this.beat("shot",c,{actor:t.id,target:e.id,born:e.born,reach:St(r,l)+3,a:r,shot:n})}land(t,e,n){let{p:s,id:r,marks:o,t:a,self:l}=this,{d:c,hit:h,heavy:u,belt:f}=n,d=Rt(e),g=t===s,_=g?"\u666E\u653B":"\u540C\u4E8B\u666E\u653B",m=this.structure(e),p=this.harm(e,f&&m?h*.5:h,"ad",_,t);if(this.fx("contact",.41,{a:d,d:c,style:n.art,j:n.combo,heavy:!!(f||u||n.crit)}),!(!g||!fe(t)))if(f){this.fx("burstBox",.7,{a:d,d:c}),this.sound("crush",e,.78,1.13),this.win("\u91CD\u70AE");for(let y of this.around(d,3.2))y!==e&&this.harm(y,h*(St(y,d)<1.55?1:.6),"ad","\u91CD\u578B\u88C5\u8BA2\u53F0")}else if(r==="archer")n.primary&&(this.gauge=Math.min(3,this.gauge+1)),this.gauge&&(this.stockTime=a+Wt(3));else if(r==="mechanic"){if(o.overdrive&&!m&&this.heal(s,(p*.2+13)*o.overdrive.rate/2),!m&&o.redline&&fe(e)&&this.harm(e,Math.min(e.max*.025,Rn(e)?1/0:115),"true","\u9006\u538B"),u){this.fx("wrench",.53,{a:Rt(s),d:c}),this.sound("socket",s,.83);for(let y of this.around(s,3.55))this.skill(y,53+.42*l.attack,"ad","\u6273\u624B\u8D85\u9891")}}else if(r==="courier"&&u&&!m)this.skill(e,34+.4*l.attack,"ad","\u95EA\u9001\u8FFD\u51FB"),this.lock(e,"slow",2,.25),this.fx("cut",.5,{a:d,d:c});else if(r==="guardian"&&!m)u&&fe(e)?(this.skill(e,78+.64*l.attack,"ad","\u4E0A\u95E8\u50AC\u529E"),this.lock(e,"silence",1.25)&&this.win("\u6C89\u9ED8"),Object.assign(zn(e),{file:a+Wt(5),fileBy:s.id}),this.fx("gag",.86,{a:d,d:c}),this.sound("latch",e,.89)):e.perks?.file>a&&e.perks.fileBy===s.id&&this.harm(e,Math.min(85,e.max*.01),"ap","\u50AC\u529E");else if(r==="barista"&&u){this.fx("cupSlam",.75,{a:d,d:c}),this.sound("porcelain",e,.96,.84);for(let y of this.around(d,2.85))this.crash(y,(y===e?0:l.attack)+this.crushPower(y),"\u538B\u529B\u58F6\u51B2\u950B",!0),y.kind!=="tower"&&this.rise(y,1)&&this.win("\u8DC3\u7838")}else r==="custodian"&&n.push&&!m&&(this.skill(e,84+.8*l.attack,"ad","\u98DE\u8F6E\u84C4\u52BF"),this.slide(e,c,2.7,.25,"plow"),this.fx("buffet",.61,{a:d,d:c}))}slide(t,e,n,s,r,o={},a=null){if(!fe(t)||t!==this.p&&this.structure(t))return;let l=t!==this.p,c=Wt(s),h=l?this.lock(t,"forced",s):c;if(!h)return;let u=Rt(t),f=this.limit(t,a||ht(t,e,n),t.radius||.56,r==="drop"||r==="hurdle");f&&(h<c&&Object.assign(f,ls(u,f,h/c)),l||this.fx("step",Math.max(.36,s+.24),{a:u,b:f,d:e,style:r}),t.motion={a:u,b:f,d:e,start:this.t,steps:h,forced:l,kind:r,seen:[],effect:!0,owner:this.p.id,rank:this.rank||1,...o},l&&(t.lastPush={a:u,t:this.t}))}advanceSlide(t,e,n,s){let{p:r,t:o,marks:a,self:l}=this,{kind:c,d:h,seen:u}=n;if(!fe(r)){t.motion=null;return}if(c==="rush"||c==="plunge")for(let g of this.live)u.includes(g.id)||!this.canHit(g)||yc(e,t,g)>(c==="rush"?1.05:1.85)||(u.push(g.id),c==="rush"?this.skill(g,79+.68*l.attack+13*(this.tier-1),"ad","\u95EA\u9001"):(this.skill(g,74+.54*l.attack,"ad","\u6EDA\u5237\u51B2\u523A"),this.slide(g,h,3.2,.24,"plow"),this.win("\u51B2\u950B")));if(!s||t.motion!==n||(t.motion=null,n.forced))return;let f=Rt(t),d=n.target!=null?this.entity(n.target):null;switch(c){case"pounce":fe(d)&&d.born===n.born&&St(t,d)<=3.4&&this.visible(t,d)&&this.melee(t,d,n.shot);break;case"deploy":a.belt=we(o,15,{ammo:6}),zn(r).fortified=a.belt.end,this.refund(1),this.fx("deploy",.88,{a:f,d:h}),this.sound("latch",r,.85,.87),this.win("\u67B6\u53F0");break;case"drop":{let g=!1;this.fx("voltaic",.86,{a:f,d:h}),this.sound("express",r,.93,.88);for(let _ of this.around(f,3.3))this.skill(_,128+1.03*l.attack,"ad","\u7A7A\u6295\u52A0\u6025"),Rn(_)&&(g=!0),St(f,_)<=1.7&&this.rise(_,1)&&this.win("\u9707\u98DE"),Object.assign(zn(_),{volt:o+Wt(5),voltBy:r.id});g||this.refund(3,.5);break}case"hammer":this.fx("piston",.71,{a:f,d:h}),this.sound("crush",r,.91,.82);for(let g of this.around(f,2.55))this.skill(g,100+.83*l.attack,"true","\u6DB2\u538B\u7834\u62C6"),Rn(g)&&this.rage(1),this.lock(g,"slow",3,.3);a.redline=we(o,5),this.win("\u7834\u62C6");break;case"verdict":{let g=d&&fe(d)&&St(f,d)<3.2?Rt(d):f;fe(d)&&St(f,d)<3.2&&this.skill(d,d.max*.16,"ap","\u6863\u6848\u88C1\u51B3");for(let _ of this.around(g,3.1))this.rise(_,.5);this.fx("verdict",.93,{a:g,d:h}),this.sound("crush",r,.87),a.seal=we(o,5,{a:g,rank:n.rank});break}case"plunge":this.fx("broom",.78,{a:f,d:h}),this.sound("squeegee",r,.82);for(let g of this.live)Fr(f,h,g,4,4.8,-1.6)&&this.skill(g,104+1.25*l.attack,"ad","\u6EDA\u5237\u91CD\u62CD");break;case"hurdle":this.fx("landing",.77,{a:f,d:h}),this.sound("wake",r,.84);for(let g of this.around(f,3.3))this.skill(g,126+1.2*l.attack,"ad","\u8D8A\u969C\u8D77\u8DF3"),this.slide(g,De(f,g,h),2.35,.25,"plow");break}}missile(t,e,n,s,r,o={}){let a=St(e,n),l=Math.max(1,Wt(a/s)),c=De(e,n,this.p.d),h={key:t,a:e,b:n,d:c,radius:r,steps:l,i:0,seen:[],...o};["skiff","film","lens","clipMine"].includes(t)&&(h.flight=this.flightId(t,o.j)),this.drawFlight(h),this.beat("flight",1,h)}drawFlight(t){let{key:e,a:n,b:s,d:r,i:o,steps:a,flight:l,j:c}=t,h=e==="skiff"?Math.min(o+4,a):a;this.fx(e,(h-o)/Xt,{a:ls(n,s,o/a),b:ls(n,s,h/a),d:r,n:St(n,s),j:c,flight:l})}fly(t){let{key:e,a:n,b:s,d:r,i:o,steps:a,radius:l,seen:c,j:h}=t,{p:u,t:f,marks:d,self:g}=this,_=e==="skiff",m=ls(n,s,o/a),p=ls(n,s,(o+1)/a);if(_&&(Math.abs(m.x)>150||Math.abs(m.z)>150))return;let y=(_?this.distantTargets:this.live).filter(M=>fe(M)&&this.canHit(M)&&!c.includes(M.id)&&yc(m,p,M)<=l&&(!(_||e==="clipMine")||Rn(M)||e==="clipMine"&&M.kind==="prop"&&M.art==="cart")).sort(tf(m));for(let M of y){let b=Rt(M);switch(t.flight!=null&&this.intercept(t.flight,b),e){case"clipMine":this.detonate(b),this.slide(M,r,1.65,1/3,"blast");return;case"skiff":this.fx("unfurl",.87,{a:b,d:r}),this.sound("snap",M,.94,.84);for(let I of this.around(b,3.4,this.nearRemote(b)))this.skill(I,183+1.24*g.attack,"ad","\u4FE1\u5929\u68AD"),this.lock(I,"slow",1,.3);this.lock(M,"stun",Math.min(3,1+St(n,b)/60))&&this.win("\u8FDC\u6655");return;case"film":this.lock(M,"stun",1),this.vortex(b,r);return;case"lens":{let I=d.focus?.start===t.start&&d.focus.seen.includes(M.id);d.focus?.start===t.start&&d.focus.seen.push(M.id),I||this.sound("frame",M,.52),this.skill(M,(88+.34*g.power)*(I?.3:1),"ap","\u4E94\u8272\u805A\u7126"),this.fx("shard",.43,{a:b,d:r,j:h});return}case"inkWave":this.skill(M,161+1.18*g.power,"ap","\u6574\u9875\u63A8\u5370"),this.fx("inkHit",.49,{a:b,d:r}),this.sound("imprint",M,.55);break;case"petal":if(d.song?.start===t.start&&d.song.seen.includes(M.id))break;d.song?.start===t.start&&d.song.seen.push(M.id),this.skill(M,104+.72*g.power,"ap","\u964D\u566A\u98DE\u7247"),this.lock(M,"slow",2,.3);break;case"flotilla":this.skill(M,151+1.48*g.attack,"ad","\u6E05\u573A\u8F66\u961F"),this.slide(M,r,3.5,.29,"plow"),this.win("\u51B2\u950B");break}c.push(M.id)}if(o+1<a){t.i++,_&&t.i%4===0&&this.drawFlight(t),this.beat("flight",1,t);return}e==="clipMine"&&(d.traps??=[],d.traps.length>=2&&d.traps.shift(),d.traps.push(we(f,45,{a:Rt(s),d:r,rank:this.rank||1})),this.sound("latch",s,.49)),e==="film"&&this.vortex(Rt(s),r)}nearRemote(t){return this.foes.filter(e=>fe(e)&&St(e,t)<=5)}launchHoming(t,e,n=0,s=this.t){let r=Rt(this.p),o=Rt(e),a=De(r,o),l=Math.max(4,Wt(St(r,o)/(t==="writ"?19:23)));this.fx(t,l/Xt,{a:r,b:o,d:a,target:e,j:n}),this.beat("seek",l,{key:t,a:r,b:o,target:e.id,born:e.born,j:n,start:s})}resolveBeat(t){let{p:e,t:n,self:s,marks:r}=this,{type:o,a,b:l,d:c,j:h=0}=t,u=t.target!=null?this.entity(t.target):null;switch(o){case"shot":{let f=this.entity(t.actor);fe(u)&&f&&u.born===t.born&&this.free(a,u,.03)&&St(a,u)<=t.reach&&this.land(f,u,t.shot);break}case"nock":fe(u)&&u.born===t.born&&this.launchAttack(e,u,t.shot,t.speed);break;case"flight":this.fly(t);break;case"seek":if(!fe(u)||u.born!==t.born)break;if(St(l,u)>.95&&n-t.start<Wt(1.65)){let f=Rt(u),d=De(l,f),g=Math.max(1,Wt(St(l,f)/28));this.fx(t.key,g/Xt,{a:l,b:f,d,target:u,j:h}),this.beat("seek",g,{key:t.key,a:l,b:f,j:h,target:u.id,born:u.born,start:t.start});break}if(t.key==="writ")this.skill(u,86+.63*s.power,"ap","\u6302\u53F7\u6025\u4EF6"),this.lock(u,"stun",1.5),this.fx("wax",.88,{a:Rt(u),d:De(a,u)}),this.sound("seal",u,.89),this.win("\u6302\u53F7");else{let f=r.edition?.start===t.start?r.edition:null,d=f?.seen.includes(u.id);this.skill(u,(96+.65*s.power)*(d?.5:1),"ap","\u4E94\u679A\u7EC8\u5BA1"),f&&(f.seen.push(u.id),f.seen.length===5&&this.win("\u4E94\u5370")),this.fx("imprint",.54,{a:Rt(u),j:h}),this.sound("imprint",u,.65,.88+.06*h)}break;case"seal":{let f=this.around(e,8.5).filter(d=>this.visible(e,d)).sort(of);if(f.some(d=>d.kind!=="prop")&&(f=f.filter(d=>d.kind!=="prop")),!f.length)break;this.launchHoming("seal",f[Math.floor(this.rand()*f.length)],h,t.start);break}case"rain":this.fx("rain",.7,{a:l}),this.sound("snap",l,.88);for(let f of this.around(l,3.2)){let d=St(l,f)<=1.65?1:.5;this.skill(f,(127+s.attack)*d,"ap","\u5929\u7A97\u843D\u96E8"),this.lock(f,"slow",2,.25*d),this.reveal(f,2)}break;case"thrust":if(ef(e,n))break;this.fx("thrust",.31,{a:Rt(e),d:c,n:t.n,j:h}),this.sound("cut",e,.49,1+h*.047);for(let f of this.live)this.canHit(f)&&Fr(e,c,f,t.n,2.5,-.3)&&this.free(e,f,.05)&&(this.skill(f,(44+.36*s.attack+7*(this.tier-1))*(1-.08*h),"ad","\u4E94\u8054\u7B7E\u6536"),this.heal(e,(23+.01*this.extraHP)*(1-.08*h)),h===4&&this.win("\u4E94\u523A"));break}}reveal(t,e){t.spotted=Math.max(t.spotted||0,this.t+Wt(e))}detonate(t){this.fx("minePop",.67,{a:t}),this.sound("snap",t,.93,.88);let e=!1;for(let n of this.around(t,2.2,this.nearRemote(t)))this.skill(n,96+.62*this.self.attack,"ad","\u5F39\u7C27\u5939\u96F7"),this.tag(n,"plate",1.5,2),this.lock(n,"slow",1.5,.25),this.reveal(n,2),e=!0;e&&(this.shield(this.p,103+.055*this.extraHP,3),this.win("\u5939\u96F7"))}stapler({slot:t,a:e,b:n,d:s}){let{marks:r,t:o,p:a}=this;t===1?(r.haste=we(o,3.5,{rate:.3,fade:!0}),this.fx("unwind",.73,{a:e,d:s}),this.sound("unfold",a,.65)):t===2?(this.sound("tray",e,.51,1.09),this.missile("clipMine",e,n,20,.83)):this.slide(a,s,2.3,.23,"deploy",{},n)}archer({slot:t,a:e,b:n,d:s}){let{marks:r,t:o}=this;if(t===1)r.fan=we(o,4),this.fx("splitBow",.72,{a:e,d:s}),this.sound("snap",e,.6,1.14);else if(t===2){this.fx("skylight",.56,{a:n});for(let a of this.around(n,3.2))this.reveal(a,2);this.beat("rain",16,{b:n})}else r.haste=we(o,5,{rate:.1}),this.missile("skiff",e,ht(e,s,416),37,.95),this.fx("sail",.76,{a:e,d:s}),this.sound("express",e,.88)}courier({slot:t,a:e,d:n,b:s,n:r}){let{marks:o,p:a,t:l}=this;if(t===1)this.sound("rush",a,.71),this.slide(a,n,r,.23,"rush",{},s),o.knock=we(l,4),this.fx("rush",.49,{a:e,b:s,d:n});else if(t===2){this.combat.lockUntil=l+20;for(let c=0;c<5;c++)this.beat("thrust",c*5,{d:n,n:r,j:c})}else this.slide(a,n,r,.36,"drop",{},s)}rage(t){this.gauge=Math.min(6,this.gauge+t),this.stockTime=this.t+Wt(6),this.fx("steam",.64,{a:Rt(this.p),d:this.p.d,j:t}),this.win("\u9006\u538B")}mechanic({slot:t,a:e,d:n,target:s}){let{marks:r,p:o,t:a,self:l}=this;if(t===1)r.haste=we(a,3,{rate:.6}),r.knock=we(a,4),this.fx("ratchet",.76,{a:e,d:n}),this.sound("vent",o,.58,.91);else if(t===2){let c=this.around(e,3.7);for(let h of c)this.skill(h,90+.78*l.attack,"ad","\u8E0F\u677F\u5230\u5E95"),this.lock(h,"slow",2,.25);this.fx("stomp",.85,{a:e,d:n}),this.sound("pressure",o,.87),r.overdrive=we(a,3,{rate:c.length?2:1}),c.length&&this.win("\u8FC7\u8F7D")}else this.slide(o,n,Math.max(.1,St(e,s)-.74),.29,"hammer")}printer({slot:t,a:e,d:n,b:s,target:r}){let{t:o,marks:a}=this;if(t===1)this.sound("stamp",e,.69),this.missile("inkWave",e,s,19,1.8);else if(t===2)this.sound("tear",e,.48,1.13),this.launchHoming("writ",r);else{this.sound("stamp",e,.51,.84),a.edition=we(o,3,{seen:[]}),this.fx("stack",.88,{a:e,d:n});for(let l=0;l<5;l++)this.beat("seal",l*4,{j:l,start:o})}}vortex(t,e){this.marks.vortex=we(this.t,3,{a:t,d:e,rank:this.rank||1}),this.fx("develop",.56,{a:t,d:e}),this.sound("film",t,.79)}lecturer({slot:t,a:e,b:n,d:s}){let{marks:r,t:o,p:a,self:l}=this;if(t===1){this.sound("bulb",a,.73,1.08),r.focus=we(o,1.4,{seen:[]});for(let c=0;c<5;c++){let h=ht(e,s,.28*Math.abs(2-c),(c-2)*1.12);this.missile("lens",h,n,19,.82,{j:c,start:o})}}else t===2?(this.sound("gear",e,.54,1.16),this.missile("film",e,n,16,1)):(r.show=we(o,3,{d:s,goal:s,rank:this.rank||1,j:0}),Object.assign(zn(a),{lamp:r.show.end,lampHp:235+.88*l.power}),this.fx("iris",.64,{a:e,d:s}),this.sound("bulb",a,.77),this.project())}project(){let{marks:t,t:e,p:n,self:s}=this,r=t.show;if(!r||ef(n,e)){this.stopMode();return}let o=Ys(Ne(r.d),Ne(r.goal));r.d=te(Ne(r.d)+Cn(o,-.079,.079)),n.d=r.d;let a=r.j;if(a>=12||e<r.start+Math.round(a*Xt/4))return;r.j++;let l=Rt(n),c=r.d;this.fx("radiance",.38,{a:l,d:c,n:13,j:a}),a%3===0&&this.sound("sweep"+Math.min(2,Math.floor(a/4)),l,.55,.96+.021*a);for(let h of this.live)this.canHit(h)&&Fr(l,c,h,13,2.65)&&(this.skill(h,44+.21*s.power,"ap","\u9AD8\u4EAE\u653E\u6620"),this.fx("glint",.37,{a:Rt(h),d:c,j:a}),a>=3&&this.win("\u653E\u6620"))}guardian({slot:t,a:e,d:n,target:s}){let{marks:r,t:o,p:a}=this;t===1?(r.haste=we(o,3,{rate:.3}),r.knock=we(o,3),this.fx("file",.68,{a:e,d:n}),this.sound("shoulder",a,.57)):t===2?(r.orbit=we(o,5,{rank:this.rank||1}),this.fx("unlockCab",.63,{a:e,d:n}),this.sound("drawer",e,.83)):this.slide(a,n,Math.max(.1,St(e,s)-.81),.29,"verdict",{target:s.id})}buildMomentum(t,e){if(this.id!=="custodian"||this.p.motion||this.p.slow>this.t)return;let n=St(t,e);n<.003||n>1.1||(this.combat.lastMove=this.t,this.charge(n/(this.marks.fleet?2.25:9)))}charge(t){let e=this.charged;this.meter=Cn(this.meter+t,0,1),!e&&this.charged&&(this.fx("rev",.64,{a:Rt(this.p),d:this.p.d}),this.sound("wake",this.p,.63),this.win("\u84C4\u52BF"))}custodian({slot:t,a:e,d:n,b:s,charged:r}){let{marks:o,t:a,p:l,self:c}=this;if(r&&(this.meter=0),t===1)if(r)this.slide(l,n,6.4,.31,"plunge",{},s);else{this.fx("sweep",.78,{a:e,d:n}),this.sound("squeegee",l,.87);for(let h of this.around(e,3.7))this.skill(h,99+1.2*c.attack,"ad","\u6EDA\u5237\u5F00\u9053")}else t===2?(o.haste=we(a,2,{rate:.3}),r?this.slide(l,n,5.7,.35,"hurdle",{},s):(this.fx("wash",.7,{a:e,d:n}),this.sound("wake",l,.52,1.12))):(o.fleet=we(a,10),this.fx("ignition",.78,{a:e,d:n}),this.sound("wake",l,.9),r&&this.missile("flotilla",e,s,14,4.3))}dream(){let{p:t,t:e,marks:n}=this;this.cleanse(t),n.dream=we(e,2),t.cleanUntil=Math.max(t.cleanUntil||0,n.dream.end),zn(t).dream=n.dream.end,this.heal(t,18+.006*this.extraHP),this.fx("quiet",.71,{a:Rt(t),d:t.d}),this.sound("station",t,.52)}echo(t=!1){let{p:e,self:n}=this;for(let s of this.around(e,4.2)){let r=this.tag(s,"harmony",5,5);this.skill(s,(75+.4*n.power)*(1+(r-1)*.5),"ap","\u540C\u9891\u5408\u62CD")}for(let s of this.allies)fe(s)&&St(s,e)<=4.2&&(this.tag(s,"echo",5,5),this.assistAlly(s));this.fx("chime",.87,{a:Rt(e),j:+t}),this.sound("echo",e,.72,t?1.15:.97),t&&this.win("\u56DE\u62CD")}broadcaster({slot:t,a:e,d:n}){let{p:s,t:r,marks:o}=this;if(t===1){o.song=we(r,1,{seen:[]});for(let a=0;a<3;a++){let l=te(Ne(n)+.3*(a-1));this.missile("petal",e,ht(e,l,10),16,1,{j:a,start:r})}}else if(t===2)this.echo();else{this.fx("hush",1.24,{a:e}),this.sound("station",s,.79,.81);for(let a of this.allies)fe(a)&&Rn(a)&&St(e,a)<=6&&(this.cleanse(a)&&this.win("\u6551\u573A"),a.cleanUntil=Math.max(a.cleanUntil||0,r+Wt(1.5)),this.shield(a,142+.12*this.extraHP,1.5),this.assistAlly(a),this.fx("dome",1.5,{a:Rt(a),d:a.d}))}}crushPower(t){return(Rn(t)?t.max:this.p.max)*.1}crash(t,e,n,s=!1){if(!fe(t))return;let r=t.hp,o=t.shield,a=this.skill(t,e,"ad",n);t.kind!=="tower"||!(a>0||t.hp<r||t.shield<o)||(this.heal(this.p,61+.045*this.extraHP),this.win("\u62C6\u4EF6"),s&&fe(t)&&(this.jam(t),this.fx("jam",1.2,{a:Rt(t)}),this.sound("latch",t,.82,.79),this.win("\u505C\u706B")))}jam(t){t.jammedUntil=this.t+Wt(1.2),t.attackT=Math.max(t.attackT||0,t.jammedUntil)}barista({slot:t,a:e,d:n}){let{t:s,p:r,marks:o,self:a}=this;if(t===1)this.shield(r,167+.14*this.extraHP,3),o.haste=we(s,3,{rate:.5,fade:!0}),o.knock=we(s,3),this.fx("kettle",.88,{a:e,d:n}),this.sound("cup0",r,.72,.92);else if(t===2){this.fx("vice",.71,{a:e,d:n}),this.sound("cup1",r,.83,.88);for(let l of this.live)Fr(e,n,l,4,4.1,-.25)&&this.free(e,l,.03)&&(this.crash(l,38+.38*a.attack+this.crushPower(l),"\u53CC\u94B3\u5408\u676F",!0),!this.structure(l)&&this.lock(l,"stun",1)&&this.win("\u5939\u51FB"))}else o.spin=we(s,3,{rank:this.rank||1}),this.fx("tray",.87,{a:e,d:n}),this.sound("cup2",r,.69)}expire(){let{marks:t,t:e,id:n}=this;for(let s in t){let r=t[s];!r||!r.end||r.end>e||((s==="show"||s==="belt")&&this.stopMode(),s==="dream"&&this.learned(2)>0&&this.echo(!0),t[s]=null)}this.gauge&&(n==="stapler"?e-this.lastStrike>=Wt(1.5):["mechanic","lecturer","archer"].includes(n)&&e>=this.stockTime)&&(this.gauge=0)}nearBrush(){return!!this.p.hidden}persistent(){let{p:t,t:e,id:n,marks:s,self:r,combat:o}=this;if(fe(t)){if(s.traps?.length&&(s.traps=s.traps.filter(a=>{if(a.end<=e)return!1;let l=this.nearRemote(a.a);for(let c of l)St(a.a,c)<=3.3&&this.reveal(c,.2);return l.some(c=>fe(c)&&!this.structure(c)&&c.kind!=="prop"&&St(a.a,c)<=1.23)?(this.withRank(a.rank,()=>this.detonate(a.a)),!1):!0})),n==="courier"){let a=this.tier;o.gauge&&a!==o.gauge&&(s.reserve={},this.fx("shift",.72,{a:Rt(t),d:t.d,j:a}),this.win("\u6362\u6863"),this.sound("return",t,.65)),o.gauge=a}if(n==="custodian"&&(t.stun>e||t.root>e||t.motion?.forced||t.slow>e?this.meter=0:e-o.lastMove>9&&!t.motion&&(this.nearBrush()?e%15===0&&(this.heal(t,(16+.006*this.extraHP)*(2-this.meter)),this.charge(.1)):this.meter=0)),n==="guardian"){e%60===0&&t.hp<t.max&&this.heal(t,(35+.025*this.extraHP)*(t.slow>e?2:1));let a=this.live.find(l=>l.perks?.file>e&&l.perks.fileBy===t.id);if(a)for(let l of this.allies)fe(l)&&St(a,l)<=6&&(zn(l).chase=e+5)}if(n==="broadcaster"&&e%180===0&&this.dream(),s.show&&this.withRank(s.show.rank,()=>this.project()),s.vortex){let a=s.vortex;a.a=ht(a.a,a.d,.037),(e-a.start-1)%15===0&&this.withRank(a.rank,()=>{this.fx("eddy",.63,{a:Rt(a.a),d:a.d});for(let l of this.around(a.a,2.5))this.skill(l,38+.2*r.power,"ap","\u5931\u63A7\u7247\u76D8"),this.lock(l,"slow",1.5,.3)})}s.orbit&&(e-s.orbit.start-1)%30===0&&this.withRank(s.orbit.rank,()=>{this.fx("orbit",.94,{a:Rt(t),d:t.d});for(let a of this.around(t,3.8))this.skill(a,45+.68*r.attack,"ad","\u6D41\u8F6C\u67DC\u95E8")}),s.seal&&(e-s.seal.start-1)%30===0&&this.withRank(s.seal.rank,()=>{this.fx("sealFloor",.99,{a:s.seal.a});for(let a of this.around(s.seal.a,3.1,this.nearRemote(s.seal.a)))this.skill(a,38+.1*r.power,"ap","\u6863\u6848\u88C1\u51B3")}),s.spin&&(e-s.spin.start-1)%15===0&&this.withRank(s.spin.rank,()=>{let a=Math.floor((e-s.spin.start)/15);this.fx("rotate",.58,{a:Rt(t),d:t.d,j:a}),this.sound("porcelain",t,.38,.89+a*.035);for(let l of this.around(t,4))this.crash(l,62+.71*r.attack,"\u65CB\u8F6C\u8336\u76D8"),!(a%2)&&!this.structure(l)&&this.lock(l,"slow",.5,.15)})}}withRank(t,e){let n=this.rank;this.rank=t;try{e()}finally{this.rank=n}}choices(t,e=!1){let{id:n,p:s,marks:r,t:o}=this,a=fe(t),l=a?St(s,t):1/0,c=a&&Rn(t),h=a&&this.structure(t),u=xc(s,o);if(r.show)return c&&this.steer(De(s,t)),e?[3]:[];if(r.belt)return e||l>15?[1,3]:[0];if(n==="broadcaster"&&this.allies.some(g=>fe(g)&&St(s,g)<=6&&xc(g,o)))return[3,...u?[1]:[]];if(u&&n==="mechanic")return l<=3.7?[2,1,3]:[1,2];if(u&&n==="custodian")return[2];if(e)return["stapler","guardian","barista","mechanic","broadcaster"].includes(n)?[1]:n==="custodian"?[2]:[];if(!a)return[];if(r.knock&&l<=this.attackRange())return[0];if(h&&!(n==="barista"&&t.kind==="tower"))return[0];let f=[],d=(g,_)=>{_&&f.push(g)};switch(n){case"stapler":d(2,l<9),d(3,c&&l>5&&l<=13),d(1,l<=10);break;case"archer":d(3,c&&l>=6),d(2,l<=12),d(1,l<=9);break;case"printer":d(2,c&&l<=9),d(3,c&&l<8.5),d(1,l<=11.5);break;case"lecturer":d(2,l<10),d(1,l<=11),d(3,c&&l<=12.5);break;case"courier":d(3,c&&l<=8),d(2,l<=this.shape(2)[1]),d(1,l>2.7&&l<=this.shape(1)[1]+1);break;case"mechanic":d(3,c&&l<=6),d(2,l<3.7),d(1,l<=7);break;case"guardian":d(1,l<=8),d(2,l<=3.8),d(3,c&&l<=6.4);break;case"custodian":d(3,c&&this.charged&&l<8.5),d(1,l<=(this.charged?7.5:3.7)),d(2,this.charged&&c&&l<5.7);break;case"barista":d(1,l<6),d(2,l<4&&!(t.jammedUntil>o||t.stun>o)),d(3,(c||h)&&l<4);break;case"broadcaster":d(1,l<=10),d(2,l<=4.2),d(3,c&&this.allies.some(g=>fe(g)&&g.hp<.45*g.max&&St(s,g)<=6));break}return l<=this.attackRange()&&f.push(0),f}stance(){let{marks:t}=this;return this.charged?"charge":["show","belt","spin","orbit","dream","redline","fan","overdrive","fleet","knock","haste"].find(e=>t[e])||""}label(){let{marks:t,t:e,id:n,p:s}=this,r=(a,l)=>t[a]?l+" "+Math.max(0,(t[a].end-e)/Xt).toFixed(1)+" \u79D2":"";return{stapler:["\u589E\u538B "+this.gauge+"/5",t.belt?"\u67B6\u53F0 "+t.belt.ammo+" \u53D1":t.traps?.length?"\u5939\u96F7 \xD7"+t.traps.length:""],archer:[this.gauge>=3?"\u4E09\u8FDE\u5C04":"\u7EDE\u5F26 "+this.gauge+"/3",r("fan","\u5206\u5C04")],courier:[this.tier+" \u6863",t.reserve?"\u5B58\u6709\u95EA\u9001":t.knock?"\u8FFD\u51FB\u5C31\u7EEA":""],mechanic:["\u9006\u538B "+this.gauge+"/6",r("redline","\u7834\u62C6")||r("overdrive","\u8FC7\u8F7D")],printer:[r("edition","\u8FDE\u5370")||"\u9501\u654C\u8FDE\u5370"],lecturer:[r("show",s.perks?.lampHp>0?"\u653E\u6620 \xB7 \u514D\u63A7":"\u653E\u6620")||r("vortex","\u7247\u76D8"),"\u70ED\u91CF "+this.gauge+"/10"],guardian:[r("knock","\u8DF3\u7838")||"\u5B9A\u671F\u7EF4\u62A4",r("orbit","\u67DC\u95E8")],custodian:[this.charged?"\u51B2\u950B\u5C31\u7EEA":"\u84C4\u52BF "+Math.floor(this.meter*100)+"%",r("fleet","\u6E05\u573A")],barista:[r("knock","\u8DC3\u7838")||"\u5F3A\u653B\u62C6\u5854",r("spin","\u65CB\u8F6C")],broadcaster:[r("dream","\u9759\u97F3")||"\u9759\u97F3 "+((180-e%180)/Xt).toFixed(1)+" \u79D2",s.cleanUntil>e?"\u514D\u63A7":""]}[n].filter(Boolean).join(" \xB7 ")}};var{sin:Ue,cos:hs,PI:Oe,abs:Br}=Math,y1=(i,t,e=.5)=>ne(vi(i.x,t.x,e),vi(i.z,t.z,e)),Rc=2504791,qe=16030270,Kn=3735265,zr=7422915,Qn=16773309,Ge=11531355,Ye=16732548,Ec=1554115,cs=[5830399,9874175,16448255,13149183,16746192],ee=[-1,1];function Ze(i,t,e,n=0,s=1){let r=Ne(e);return(o,a,l,c,h,u,f,d=0,g=!1,_=0,m=1)=>{let p=ht(t,e,s*o,s*l);(g?i.glow:i.box)(p.x,n+s*a,p.z,c*s,h*s,u*s,f,-r-d,m,_)}}function oe(i,t,e,n,s,r=.62){i.halo(t.x,e,t.z,n*1.64,n*1.53,s,r)}function In(i,t,e,n,s){i.floor(t.x,.064,t.z,e,e,n,s)}function M1(i,t,e,n,s,r=9,o=.58){let a=1-e;for(let l=0;l<(i.cheap?Math.ceil(r*.55):r);l++){let c=l*2.399+l%3*.134,h=(.23+(1-a*a)*(.35+.098*(l%6)))*n,u=ht(t,te(c),h),f=(.065+.029*(l%4))*n*(1-e*e);i.glow(u.x,o+.92*n*Ue(Oe*e)*(.21+.23*(l%5)),u.z,f,f*(.55+l%2),f,l%4?s:Zt,c,1,5*e+l)}}function Ac(i,t,e,n,s,r=0){let o=Ze(i,t,e,n,s);o(0,0,0,1,.63,.72,Rc,0,!1,r),o(.18,.05,0,.84,.74,.79,15227701,0,!1,r),o(.62,.02,0,.26,.69,.73,qe,0,!1,r);for(let a of ee)o(-.22,.07,a*.434,.55,.29,.18,on,0,!1,r),o(.18,.07,a*.44,.32,.18,.155,vt,0,!0,r),o(.27,.48,a*.27,.43,.14,.22,8798277,0,!1,r)}function b1(i,t,e,n,s,r){let o=Ze(i,t,e,0,n),a=.5+.5*hs(s*7);o(-.06,.16,0,1.72,.32,1.85,Rc),o(.27,.37,0,1.44,.17,2.15,qe),o(.91,.55,0,.59,.69,1.13,10701610);for(let l of ee){o(-.24,.31,l*1.06,1.62,.42,.38,3754854,l*.16);for(let c of ee)o(.06+c*.89,.24,1.27*l,.53,.4,.48,Ke),o(.05+c*.89,.45,1.27*l,.43,.16,.49,vt);o(.55,.77,l*.78,.86,1.08,.37,14182187),o(.83,1.12,l*.79,1.14,.44,.49,vt),o(1.44,1.26,l*.44,1.19,.44,.32,5003112),o(1.95,1.28,l*.44,.36,.49,.37,qe),o(1.48,1.52,l*.42,.62,.086,.17,Qn,0,!0),o(.74,.63,l*1.02,.37,.25,.18,16757830,0,!0)}o(1.47,1.24,0,1.38,.58,.67,on),o(2.14,1.24,0,.41,.78,.89,11095330),o(2.36,1.24,0,.15,.56,.66,Ke),o(2.45,1.24,0,.06,.23+.06*a,.38,Qn,0,!0);for(let l=0;l<(r||6);l++)o(-.95,.56,(l-2.5)*.26,.23,.42,.185,l%2?vt:Qn);oe(i,ht(t,e,2.23),1.31,1.11,vt,.3+.14*a)}function df(i,t,e,n,s=1){let r=Ze(i,t,e,1.36,s);r(0,0,0,1.86,.38,.46,1472100),r(.63,.11,0,1.16,.38,.34,Ge),r(1.24,.1,0,.52,.23,.26,Qn,0,!0),r(-.23,.25,0,.65,.24,.326,qe);for(let o of ee){for(let a=0;a<4;a++){let l=.24*hs(5*n+a*.62);r(.17-a*.27,.04+l*(a+.4),o*(.39+.266*a),1.17-a*.124,.16,.319,a===0?vt:a===3?1411188:Ge,o*.26),r(-.39-a*.27,.045+l*(a+.4),o*(.39+.266*a),.34,.17,.32,a===3?Ge:Zt,o*.26,!0)}r(-1.08,.11,o*.39,.78,.158,.328,Ge,o*-.52)}oe(i,t,1.4,2.16,Ge,.46)}function Zs(i,t,e,n,s,r,o){let a=Ze(i,t,e,n,s);a(0,0,0,.78,.74,.79,zr,.72,!1,o*4),a(.11,.12,.04,.69,.74,.68,r,.72,!0,o*4+.43);for(let l of ee)a(-.34,.25*l,l*.18,.24,.28,.38,Zt,.56,!0,o*3);oe(i,t,n,1.64*s,r,.72)}function Js(i,t,e,n,s,r,o){let a=Ze(i,t,e,s,r);for(let l of ee){let c=.43*Ue(n*8.2);a(.08,.14,l*.26,.61,.36,.39,o,l*.58),a(-.16,.24+c,l*.49,.69,.21,.36,Zt,l*.76),a(-.33,.37+c*1.6,l*.68,.52,.17,.26,be,l*.89,!0),a(-.46,-.03,l*.24,.43,.22,.25,9923053,l*.4)}a(.13,.045,0,.82,.34,.21,5450365),a(.51,.16,0,.28,.23,.24,vt,0,!0),oe(i,t,s,.95*r,be,.48)}function us(i,t,e,n,s,r){let o=Ze(i,t,e,n,r);o(-.23,0,0,1.39,.59,.52,8531781),o(.07,.03,0,1.21,.65,.64,16680043),o(.47,.16,.03,.84,.78,.75,Qn),o(.73,.32,0,.63,.86,.79,Zt),o(.78,.56,.07*s,.81,.14,.77,vt);for(let a=0;a<3;a++)o(.61+a*.25,.14,-s*.46,.21,.69,.32,13845323),o(.59+a*.25,.47,-s*.53,.207,.17,.37,Zt);o(-.64,.18,s*.31,.58,.22,.21,qe);for(let a=0;a<2;a++)o(.18+a*.36,.02,s*.35,.21,.27,.12,7747399)}function S1(i,t,e,n,s=.28){let r=Ze(i,t,e,s,n);r(0,.24,0,1.64,.58,1.37,1466736),r(.14,.63,0,1.15,.34,1.24,Ec),r(-.29,.99,0,.69,.52,.95,Qn),r(-.045,.98,0,.33,.39,.91,Rc),r(-.27,1.32,0,.25,.24,.42,qe,0,!0);for(let o of ee)r(.37,.27,o*.72,.84,.43,.22,Ke),r(.57,.37,o*.81,.39,.21,.14,vt),r(.81,.52,o*.38,.24,.21,.45,Zt,0,!0);r(.95,.07,0,.49,.43,1.76,be);for(let o=0;o<5;o++)r(1.13,-.13,(o-2)*.337,.34,.25,.23,o%2?Ec:Se)}function Oa(i,t,e,n,s=null){let{marks:r,p:o}=t,a=t.t/Xt,l=t.t;if(!r||!o.hp)return;let c=o.d||ne(1,0),h=i.cheap,u=f=>Ue(2*Oe*f);if(r.belt&&b1(i,o,c,.71+.29*pe((l-r.belt.start)/7),a,r.belt.ammo),r.traps)for(let f of r.traps)t.npc&&t.world&&t.world.p.side!==o.side&&St(t.world.p,f.a)>2.15||(e.clasp(f.a.x,.075,f.a.z,Ne(f.d),qe,.9),oe(i,f.a,.33,.75,vt,.39+.17*u(a)));if(r.fan)for(let f of ee){let d=ht(o,c,-.46,f*.76);e.clasp(d.x,1.12+.13*u(a+f),d.z,Ne(c)+f*.35,Ge,.62)}if(r.show){let f=r.show.d,d=Ne(f),g=pe((l-r.show.start+2)/7)*pe((r.show.end-l+3)/8),_=h?10:15;for(let m=0;m<_;m++){let p=(m+.4)/_,y=ht(o,f,1.1+p*11.93),M=(.68+.51*p+.11*Ue(a*15-m*.84))*g,b=Ze(i,y,f,1.32+.054*Ue(m*.8-a*9)),I=.5+.5*Ue(a*16-m*1.3),x=[6502104,4884720,10446335,4967150,10052846][(m*3+1)%5];b(0,0,0,12.2/_*1.04,M*.99,M*1.69,x,0,!0,.04,.41),b(0,0,0,12.1/_*1.06,M*(.48+.19*I),M*(.83+.14*I),12381951,0,!0,.02*Ue(m*8),.68),(!h||m%2===0)&&oe(i,y,1.31,M*1.82,x,.21),m%2===0&&In(i,y,M*3.14,x,.16);for(let v of ee){let R=.62+(.44+.12*v)*Ue(m*4.11+v*a*6);b(.14*Ue(m*2+a*12),R*.6*v,v*(.65+.35*R)*M,.23+.2*R,.24*M,.25*M,v>0?10388991:6478076,0,!0,a*5+m,.85)}}if(o.perks?.lampHp>0||t.offline)for(let m=0;m<5;m++){let p=ht(o,te(a*1.4+m*Oe*.4),1.13);i.glow(p.x,.9+.35*Ue(m*7+a*3),p.z,.29,.67,.41,Se,a+m,.43,m*.53)}}if(r.vortex){let f=r.vortex.a;for(let d=0;d<(h?8:16);d++){let g=(d*.3125+a*1.1)%1,_=a*4+d*2.4,m=.73+g*1.41,p=ht(f,te(_),m);i.glow(p.x,.18+g*1.6,p.z,.32+.27*g,.31+.32*g,.37,d%2?cs[d%5]:zr,-_,.83,g*3.1)}In(i,f,5.4,9138427,.48)}if(r.orbit){let f=(l-r.orbit.start)/Xt;for(let d=0;d<3;d++){let g=f*3.98+d*2.0944,_=ht(o,te(g),2.12);e.cab(_.x,_.z,1.43+.21*u(f+d*.33),g+.04,.85,3309307,.41+.33*Ue(f*5)),oe(i,_,.76,1.26,Se,.42)}}if(r.seal){let f=r.seal.a;In(i,f,6.22,vt,.39+.13*u(a));for(let d=0;d<6;d++){let g=ht(f,te(d*1.05),1.22+d%2*.57);e.receipt(g.x,.1+.034*Ue(d+a*4),g.z,d*1.034,6534655,.72)}}if(r.spin){let f=(l-r.spin.start)*Oe/15;for(let d of ee){let g=te(f+(d<0?Oe:0)),_=ht(o,g,1.87);us(i,_,g,1.04+.14*u(a+.18*d),d,1.11);let m=ht(o,te(Ne(g)-.43),2.5);e.cup(m.x,1.12,m.z,.72,!1,f),oe(i,_,1.13,1.51,16750451,.48)}}if(r.dream)for(let f of ee){let d=a*3.4+f*Oe*.5,g=ht(o,te(d),1.22);Js(i,g,te(d+1.6),a+f,.84+.31*u(a+f*.35),.59,13668607)}if(r.fleet||t.charged)for(let f of ee){let d=ht(o,c,-.84,f*.76);e.jet(d.x,d.z,a,.37+.13*hs(a*13),-c.x,-c.z)}if(r.knock||r.redline){let f=ht(o,c,.48,.64);oe(i,f,1.24,1.13+.12*u(a*2),r.redline?qe:vt,.43);for(let d=0;d<3;d++){let g=ht(f,te(d*2.1+a*3.8),.28);i.glow(g.x,1.34+.088*u(a+d*.3),g.z,.14,.17,.14,Zt,d+a)}}}function Ba(i,t,e,n,s,r=!1){let{a:o,b:a,type:l,j:c=0}=e;if(!o||l==="text")return;let h=pe((n-e.from)/Math.max(1e-4,e.to-e.from)),u=1-h,f=1-u**3,d=Ue(Oe*h),g=e.d||(a?De(o,a):ne(1,0)),_=Ne(g),m=a?y1(o,a,h):o,p=n/Xt,{box:y,glow:M}=i,b=(x=s,v=1,R=10,w=o,E=.6)=>{t.burst(w.x,E,w.z,h,x,v,R),oe(i,w,E,1.93*v,x,.53*u*u)},I=(x=s,v=1,R=12,w=o,E=.42)=>M1(i,w,h,v,x,R,E);switch(l){case"step":e.style==="rush"?t.paper(o.x,o.z,h,Kn,.69):e.style==="hammer"?t.jet(o.x,o.z,h,.87*u,-g.x,-g.z):I(["hurdle","plunge"].includes(e.style)?be:Qn,.85,8,o,.16);break;case"melee":{let x=c===2?-1:1,v=c===3||e.heavy,R=ht(o,g,1.14+.62*f);switch(e.style){case"custodian":t.wave(R.x,R.z,_+.35*x*(h-.3),1.87,p,.84*(1-h*h),s);break;case"guardian":{let w=ht(R,g,-.28*h,x*.27);t.cab(w.x,w.z,(v?1.59:1.24)*(1-h*h),_+Oe/2,.83,3769084,.45*u),t.paper(R.x,R.z,h,s,.48);break}case"mechanic":{let w=ht(R,g,-.21*u,.35*x*hs(h*2.9));t.jet(w.x,w.z,p,(v?1.2:.82)*u,-g.x,-g.z),b(vt,v?1.34:.91,7,R);break}case"barista":us(i,R,g,.84+.36*d,x,.625*(1-h*h)),I(16746089,.64,6,R);break;case"broadcaster":Js(i,R,g,h,.95+.28*d,.72*(1-h*h),13599231),b(be,.84,5,R);break;default:for(let w of v?ee:[x]){let E=ht(R,g,-.48*h,w*(.78-1.52*Ue(h*1.66)));t.bill(E.x,.86+.78*u,E.z,_+w*.63,h,.71*(1-h*h)),oe(i,E,1.2,.88,s,.58*u)}}break}case"contact":{let x={courier:Kn,guardian:vt,mechanic:16748612,custodian:be,barista:16763784,archer:Ge,printer:Ye,broadcaster:15251199,lecturer:11722751}[e.style]||16766305,v=c===3||e.heavy?1.19:.81;oe(i,o,1.02,1.7*v,x,.71*u**3),["stapler","printer","courier"].includes(e.style)?t.paper(o.x,o.z,h,x,v*.49):e.style==="broadcaster"?t.riff(o.x,o.z,h,x):t.burst(o.x,.76,o.z,h,x,v,c===3?11:6);break}case"strike":case"foe":case"bind":{if(l==="bind")t.lock(m.x,1.16+.42*d,m.z);else if(e.style==="stapler")t.bill(m.x,1.27+.18*d,m.z,_,h,1.02);else if(e.style==="printer")t.receipt(m.x,1.23+.21*d,m.z,_+.38*h,Ye,.72);else if(e.style==="lecturer")Zs(i,m,g,1.28,.51,11510271,h);else if(e.style==="archer"){let x=ht(m,g,0,d*(c===1?.32:c===2?-.32:0));t.clasp(x.x,1.08+.11*c,x.z,_,Ge,.59)}else M(m.x,1.25+.12*d,m.z,.32,.263,.33,Mn,h*3.81,1,h*2.71);oe(i,m,1.21,1.05,l==="foe"?Mn:s,.4*d);break}case"unwind":case"foldout":for(let x of ee){let v=ht(o,g,-.22-1.13*h,x*(.85+.14*d));t.bill(v.x,1.28+.31*d,v.z,_+x*h*3,h,.79*u),t.jet(v.x,v.z,p,.48*u,-g.x,-g.z)}break;case"clipMine":t.clasp(m.x,1.04+1.44*d-.83*h,m.z,_+h*Oe*1.75,vt,1.13),oe(i,m,1.24+1.22*d-.79*h,1.04,qe);break;case"minePop":for(let x of ee){let v=ht(o,g,.15,x*(.51*f+.63*d));t.clasp(v.x,.18+1.56*d,v.z,_+x*(Oe*h+.24),qe,1.05*u)}b(vt,1.41),t.paper(o.x,o.z,h,qe,.66);break;case"deploy":for(let x of ee)for(let v of ee){let R=ht(o,g,x*.94,v*1.18);I(16761961,.61,6,R,.13),In(i,R,1.56,vt,.64*u)}break;case"breech":{let x=ht(o,g,2.1+.47*f);b(16760152,1.18,9,x,1.32);let v=ht(o,g,.34,-1.18-.49*h);y(v.x,1.24+1.16*d-.86*h,v.z,.27,.46,.24,qe,-_,1,h*8);break}case"shell":{let x=Ze(i,m,g,1.25+1.62*d);x(0,0,0,.99,.62,.64,15299623,0,!1,.8-h*1.6),x(.36,0,0,.49,.57,.59,vt,0,!0,.8-h*1.6);for(let v of ee)x(-.29,.12,v*.33,.58,.22,.14,Qn,0,!0);oe(i,m,1.24+1.62*d,1.66,vt,.74);break}case"burstBox":In(i,o,6.6,qe,.62*u),b(vt,1.85,13),t.paper(o.x,o.z,h,16746578,1.16);for(let x=0;x<7;x++){let v=x*2.4,R=ht(o,te(v),f*(1.15+x%4*.47));y(R.x,.22+1.37*d,R.z,.54*u,.62*u,.47*u,x%2?qe:Qn,v,1,4*h)}break;case"splitBow":for(let x of ee){let v=ht(o,g,.58+.76*d,x*(.49+.88*d));t.clasp(v.x,1.26+.31*d,v.z,_+x*.65,Ge,.94*(1-h*h))}I(Ge,1);break;case"skylight":In(i,o,5.88,Ge,.23+.27*h);for(let x=0;x<(r?4:8);x++){let v=ht(o,te(x*2.4),.53+x%4*.61),R=pe(h*1.38-x%4*.11);M(v.x,.25+3.46*(1-R*R),v.z,.31*R,.57*R,.31*R,x%3?Ge:vt,x,1,R*.47)}break;case"rain":In(i,o,5.8,Ge,.6*u),b(Ge,1.39);for(let x=0;x<(r?5:11);x++){let v=x*2.4,R=ht(o,te(v),(.56+x%4*.52)*(1+.38*h));t.clasp(R.x,.21+.86*d,R.z,v,x%2?Ge:vt,.5*u)}break;case"skiff":df(i,m,g,h,.86);break;case"sail":for(let x of ee){let v=ht(o,g,-.17-h,x*1.24);t.jet(v.x,v.z,h,.7*u,-g.x,-g.z)}b(Ge,1.21);break;case"unfurl":for(let x=0;x<5;x++){let v=ht(o,te(x*2.4),2.1*f),R=Ze(i,v,te(x*2.4),.58+2.03*d,1-h*h);R(0,0,0,.95,.17,.44,2392915,0,!1,-h*3.4),R(.28,.17,.1,.74,.15,.36,Ge,.46,!0,-h*3.4)}b(Ge,1.82),I(vt,1.96);break;case"writ":{let x=ht(m,g,0,.67*d);t.receipt(x.x,1.08+.43*d,x.z,_+.68*h,Mn,1.13),M(x.x,1.31+.44*d,x.z,.39,.26,.39,Ye,_,1,2.86*h),oe(i,x,1.36,1.4,Ye);break}case"inkWave":for(let x=-2;x<=2;x++){let v=ht(m,g,.31-.14*Br(x),x*.61);t.receipt(v.x,.7+.44*Ue(h*Oe+x*.21),v.z,_+x*.25,x%2?16401016:Ye,.81);let R=Ze(i,v,g,.43+.22*d,.88);R(.11,.09,0,.59,.68,.54,x%2?12527699:16732283,0,!1,h*5),R(.28,.21,0,.26,.62,.31,vt,0,!0,h*5),oe(i,v,.61,1.07,Ye,.54)}break;case"inkHit":t.paper(o.x,o.z,h,Ye,.71),b(Mn,.83);break;case"wax":t.lock(o.x,1.4+.49*d,o.z+.43,h),t.seal(o.x,o.z,.12,h,Ye,.82);break;case"stack":for(let x=-2;x<=2;x++){let v=ht(o,te(_+x*.85+h*.68),1.27*f);t.receipt(v.x,1.18+.71*d,v.z,_+x*1.12,Ye,.91*(1-h*h))}oe(i,o,1.6,2.2,Ye,.38*u);break;case"seal":{let x=ht(m,g,.24*d,(c-2)*.686*d);t.press(x.x,x.z,1.08+(1.34-.13*Br(c-2))*d,.29,Ye),oe(i,x,1.3+1.24*d,1.32,Ye,.57);break}case"imprint":{let x=ht(o,te(2.4*c),.51);t.press(x.x,x.z,.43+1.38*u**6,.41*(1-h**3),Ye),t.paper(x.x,x.z,h,Ye,.47),In(i,x,2.24,Ye,.51*u);break}case"lens":Zs(i,m,g,1.08+.29*d,.87,cs[c],h);break;case"shard":I(cs[c],.94,8,o,.81),oe(i,o,.87,1.69,cs[c],.51*u);break;case"film":{let x=Ze(i,m,g,1.19,.88);for(let v=0;v<6;v++){let R=v*Oe/3+h*8;x(.48*hs(R),.48*Ue(R),0,.38,.34,.73,v%2?zr:cs[v%5],0,v%2===1,R)}x(0,0,0,.73,.71,.75,4207232,.23,!1,h*9),oe(i,m,1.15,1.6,12035327);break}case"develop":b(7463420,1.14),I(zr,1.38);break;case"eddy":for(let x of ee){let v=ht(o,te(x*Oe*.5+f*2),.82+.94*h);Zs(i,v,g,.23+h,.56*u,12883199,h)}break;case"iris":for(let x=0;x<5;x++){let v=ht(o,g,1.01+.83*f,(x-2)*.27);Zs(i,v,g,1.17+.41*hs(x),.71*u,cs[x],h)}break;case"radiance":{let x=ht(o,g,1.26);oe(i,x,1.44,1.42,Zt,.73*u),I(Se,.92,6,x,1.29);break}case"glint":{let x=c%2?4774911:12087551;I(x,1.17,7,o,1.16),oe(i,o,1.3,1.36,x,.27*u**3);break}case"thrust":{let x=(e.n||4.6)*(.35+.58*pe(h*4.1)-.27*h),v=ht(o,g,x,(c%2?-.48:.48)*u),R=Ze(i,v,g,.79+.15*(c%3),1-h*h);R(-.51,0,0,1.32,.19,.22,1275525,.13),R(.16,0,0,.78,.29,.27,Kn,.08,!0),R(.58,0,0,.41,.13,.18,Zt,0,!0),oe(i,v,1,1.28,Kn,.51*u);break}case"cut":case"rush":for(let x of ee){let v=ht(m,g,-.45,x*(.39+.45*d));t.bill(v.x,.68+.37*d,v.z,_+x*.62,h,.87*u),oe(i,v,.7,1.18,Kn,.57*u)}break;case"voltaic":In(i,o,6.85,5829354,.64*u);for(let x=0;x<(r?5:9);x++){let v=x*2.4,R=ht(o,te(v),(.84+x%4*.61)*f),w=Ue(Oe*pe(h*1.2+x%3*.047)),E=Ze(i,R,te(v),0,w);E(0,.44,0,.51,.91,.41,1542546,0,!1,-.45),E(.24,1.06,0,.36,.61,.38,Kn,0,!0,-.34),E(.46,1.59,0,.21,.33,.22,Zt,0,!0,-.42)}b(Kn,1.56),I(Zt,1.8,14);break;case"shift":for(let x=0;x<c;x++){let v=ht(o,g,-.47,(x-1)*.47);M(v.x,1.74+1.3*f,v.z,.29,.59*u,.26,x===2?vt:Kn,_,.97)}I(Kn,1.23);break;case"ratchet":case"wrench":{let x=l==="ratchet"?1:-1,v=_+x*(h-.52)*3.6,R=ht(o,te(v),1.12+1.58*d);Ac(i,R,te(v),.78+.46*d,.94*(1-h*h),x*(h-.6)),t.jet(R.x,R.z,p,.55*u,hs(v),Ue(v));break}case"stomp":case"piston":{let x=l==="piston",v=x?2.38:3.38;In(i,o,v*2,qe,.43*u);for(let R=0;R<(r?5:9);R++){let w=R*2.4,E=te(w),k=ht(o,E,v*(.33+.49*f)*(R%3?.95:.67)),F=Ze(i,k,E,.13+d*(.42+R%4*.14),1-h*h);F(0,0,0,.75,.63,.78,R%3?on:9713969,0,!1,-.94*d),F(.14,.38,0,.58,.15,.68,qe,0,!0,-.91*d)}if(x)for(let R of ee)Ac(i,ht(o,g,.22,R*1.14),g,.63+2.14*u**5,1.36*u,-1.41);I(16740663,2,16),b(vt,1.3);break}case"steam":for(let x of ee){let v=ht(o,g,-.42,x*.71);t.jet(v.x,v.z,p,.94*u,-g.x,-g.z)}break;case"file":t.receipt(o.x,1.54+.86*d,o.z,_+h*1.2,vt,1.45*(1-h*h)),I(Se,.98);break;case"gag":t.lock(o.x,1.46+.18*d,o.z+.39,h),t.paper(o.x,o.z,h,vt,.65);break;case"unlockCab":for(let x of ee){let v=ht(o,g,.48,x*(.75+f));t.cab(v.x,v.z,1.63*u,_+x*.81*h,.91,3308270,f)}break;case"orbit":for(let x of ee){let v=ht(o,te(p*3.98+x*1.58),1.81+.78*h);t.bill(v.x,.88+.81*d,v.z,_+h*3.1,h,u*.77)}break;case"verdict":{let x=ht(o,g,.55);t.cab(x.x,x.z,2.42*(1-h*h*h),_,1.52,2388719,f);for(let v of ee)for(let R of ee){let w=ht(o,g,v*(.74+.89*f),R*(.73+.58*f));t.cab(w.x,w.z,1.61*d,_+.34*v*R,.89,5544447,u),oe(i,w,1.12,1.68,vt,.57*u)}t.paper(o.x,o.z,h,vt,1.42),In(i,o,6.3,vt,.45*u);break}case"sealFloor":I(vt,2.13,11);break;case"sweep":{let x=_+Oe*2*f,v=ht(o,te(x),2.39);t.wave(v.x,v.z,x,2.41,p,.67*(1-h*h),Ec);let R=ht(o,te(x-.37),1.7);oe(i,R,.5,1.33,Se,.62*u);break}case"rev":case"ignition":for(let x of ee){let v=ht(o,g,-.62-h,x*(.41+.54*f));t.jet(v.x,v.z,p,.89*u,-g.x,-g.z)}l==="ignition"&&t.spill(o.x,o.z,h,2.21);break;case"flotilla":for(let x=-2;x<=2;x++){let v=ht(m,g,.52-.39*Br(x),x*1.62);S1(i,v,g,.92,.26+.076*Br(Ue(x+h*8)));let R=ht(v,g,-.89);oe(i,R,.47,1.46,be,.47)}break;case"landing":case"wash":if(t.spill(o.x,o.z,h,l==="landing"?3.08:1.28),b(be,1.28),l==="landing")for(let x of ee){let v=ht(o,g,.36,x*f*1.85);t.wave(v.x,v.z,_+x*Oe*.48,2.36,p,.91*u,s)}break;case"broom":case"buffet":{let x=ht(o,g,1.03+f*1.57);t.wave(x.x,x.z,_,3.83,p,(.39+.74*d)*(1-h*h),be),I(Se,1.42,15,x);break}case"kettle":case"tray":for(let x of ee){let v=ht(o,te(_+x*(.68+.93*f)),1.18+.44*d);us(i,v,g,1.07+.38*d,x,.87*u),oe(i,v,1,1.47,16752003,.52*u)}break;case"vice":for(let x of ee){let v=ht(o,g,1.9+1.16*d,x*(.35+1.65*u**4));us(i,v,te(_-x*.81*f),1.16-.33*h,x,1.09*(1-h**3))}b(16746095,1.14,10,ht(o,g,2.67),1.14);break;case"cupSlam":for(let x of ee){let v=ht(o,g,.11,x*.87);us(i,v,g,.49+1.76*u**5,x,1.12*(1-h*h))}t.spill(o.x,o.z,h,2.63,16757624),b(vt,1.33);break;case"rotate":{let x=h*Oe*1.16+c*Oe;for(let v of ee){let R=ht(o,te(x+v*Oe*.5),1.8+f*1.36);t.cup(R.x,.64+d,R.z,.69*u,!1,2*x),oe(i,R,.78,.88,16750202,.46*u)}break}case"jam":for(let x of ee){let v=ht(o,te(x*1.46),1.21);t.lock(v.x,1.8+.64*d,v.z,.2*h),oe(i,v,1.83,1.67,qe,.51*u)}break;case"quiet":case"dome":for(let x=0;x<5;x++){let v=2.4*x+h*Oe,R=ht(o,te(v),1.12+.29*d),w=Ze(i,R,te(v),1.14+.46*Ue(v*2),1-h**3);w(0,0,0,.18,.97,.64,x%2?be:Se,0,!0,h,.58),w(.05,.59,0,.15,.27,.4,Zt,0,!0,h,.64)}oe(i,o,1.23,1.95,be,.32*u);break;case"petal":Js(i,m,g,h,.95+.29*d,.89,12878847);break;case"hush":case"chime":{let x=l==="hush",v=x?5.27:3.6;In(i,o,v*2,be,.42*u);for(let R=0;R<(r?4:x?8:6);R++){let w=R*2.4+h*(x?.78:-1.17),E=te(w),k=ht(o,E,(.44+.53*f)*v*(R%2?1:.82));if(x)Js(i,k,E,h+R,.46+1.52*d,.74*(1-h*h),R%2?12091899:Se);else{let F=Ze(i,k,E,.67+.64*d,.77*u);F(0,0,0,.57,.57,.46,be),F(.07,.39,0,.29,.32,.31,zr),F(.27,.61,0,.45,.24,.24,c?vt:Zt,0,!0)}oe(i,k,.89,1.22,R%2?be:Se,.51*u)}break}case"flash":b(Se,1),b(s,1,8,a);break;case"heal":t.drum(o.x,.38,o.z,h);break;case"unlock":t.lock(o.x,1.33,o.z+.583,h),t.riff(o.x,o.z,h,be);break;case"updraft":I(Qn,.91,7,o,.24+d);break;case"shield":b(Se,1.06);break;case"break":case"win":I(vt,1.37,11);break;case"out":I(16753755,1.68,14);break;case"deny":b(Mn,.51);break}}function za(i,t,e,n,s){let{d:r,slot:o,id:a}=e,l=t.p,c=pe((t.t-e.start)/(e.until-e.start||1)),h=t.t/Xt;if(o===4)return;let u=ht(l,r,.88,o===0?.21:0);if(o===0){if(["stapler","archer","lecturer","printer"].includes(a)){oe(i,u,1.41,.96,s,.57*c*c);for(let f=-1;f<=1;f++){let d=ht(u,r,f*.24*(1-c),Ue(f*2.1+c)*.33*(1-c));i.glow(d.x,1.39+f*.17*(1-c),d.z,.16*c,.18*c,.15*c,f?s:vt,.37*f+c)}}else n.accent(l.x,l.z,r.x,r.z,.76*c,s,1.59,h);return}if(o===3){if(a==="stapler")for(let f of ee){let d=ht(l,r,-.12,f*.96*c);i.box(d.x,.51,d.z,.92*c,.38,.38,qe,-Ne(r),1,1-c)}if(a==="archer"&&df(i,u,r,c,.57*c),a==="lecturer"&&Zs(i,u,r,1.31,.87*c,Se,c),a==="printer")for(let f=-2;f<=2;f++){let d=ht(l,r,.12,f*.64*c);n.receipt(d.x,1.52+.86*c-.17*Br(f),d.z,Ne(r)+f*.16,Ye,.72*c)}if(a==="mechanic"&&Ac(i,u,r,1.57+c*.94,.91*c,1.04),a==="courier"&&ff(i,l,r,c,Kn),a==="custodian"&&ff(i,l,r,c,be),a==="guardian"&&n.cab(u.x,u.z,1.66*c,Ne(r),.87,4295166,.24*c),a==="barista")for(let f of ee)us(i,ht(l,r,0,f*.83),r,1.18,f,c*.73);a==="broadcaster"&&Js(i,u,r,c,1.28,.92*c,be)}else if(a==="lecturer"&&o===1)for(let f=-2;f<=2;f++)Zs(i,ht(l,r,.14,f*c*1.12),r,1.12,.45*c,cs[f+2],c);else if(a==="printer")n.receipt(u.x,1.12+.61*c,u.z,Ne(r),Ye,c);else if(a==="barista"&&o===2)for(let f of ee)us(i,ht(l,r,.67,f*(.61+.72*c)),r,1.22,f,.83*c);else a==="archer"&&o===2?n.clasp(u.x,1.38+.74*c,u.z,Ne(r),Ge,c):a==="mechanic"?n.jet(l.x,l.z,h,.75*c,r.x,r.z):a==="broadcaster"&&Js(i,u,r,c,1.13,c*.7,be);oe(i,u,1.18,1.16+.15*o,s,.41*c)}function ff(i,t,e,n,s){for(let r of ee)for(let o=0;o<4;o++){let a=ht(t,e,-.31-o*.18,r*(.49+.17*Ue(o+n*3)));i.glow(a.x,.44+.46*n,a.z,.26*n,.34*n,.26*n,o%2?Zt:s,-Ne(e),1,n*4+o)}}var pf=["lean","twist","roll","down","knee","left","right","spread","lTurn","rTurn","lBend","rBend","prop","toolRoll","pan","lift","reach","fire","clean","boost","open","plow","y","look","step","drive","sway"],yt=(i,t)=>[i,t],Pc=(i,t)=>Object.fromEntries(Object.entries(i).map(([e,n])=>[e,n*t]));function jt(i,t,e={},n=[],s=.16,r=.33){return[yt(-1,{}),yt(-.74,Pc(i,.44)),yt(-r,i),yt(0,t),yt(s,e),...n]}function w1(i,t){let e=t?1.23:1;return jt({right:-.56,left:.75,twist:-.97*i,roll:-.17*i,down:.53,knee:.39,lean:-.4,prop:-.8,toolRoll:1.14*i,rTurn:.62*i,rBend:.43,drive:-.16,step:-.23*i},{right:.63,left:.48,twist:1.16*i*e,lean:.93,prop:.51,toolRoll:-1.19*i,rTurn:-.76*i,lTurn:.36*i,drive:.36*e,step:.5*i,down:.22,sway:.13*i},{lean:.57,twist:1.4*i,roll:.21*i,right:.83,left:-.27,prop:.29,toolRoll:-1.1*i,step:.42*i,down:.72,knee:.38,drive:.23},[yt(.28,{lean:-.14,twist:.13*i,right:.14,left:.42,rBend:.41,knee:.24})],.095,.43)}function T1(i,t){return jt({right:1.64,left:.34,rBend:.41,lBend:.37,lean:-.62,roll:-.16*i,twist:-.83*i,down:.3,knee:.13,prop:1.36,toolRoll:.73*i,drive:-.16,step:-.24,look:.52},{lean:1.11,twist:.61*i,down:.44,prop:-.42,right:.53,left:-.23,rTurn:-.29*i,toolRoll:-.21*i,step:.54,drive:.34},{lean:1.25,twist:1.03*i,right:.18,left:-.42,spread:.27,down:t?1.22:.78,knee:.61,toolRoll:-.55*i,prop:-.74,drive:.28,step:.52},[yt(.21,{lean:.62,down:.61,knee:.49,right:.46,lBend:.34,prop:-.28,twist:.58*i,step:.44}),yt(.39,{lean:-.12,right:.38,twist:-.16*i,rBend:.29,prop:.31})],.075,.31)}function E1(i,t){let e=i===1,n=(s,r)=>e?{left:s,right:r}:{left:r,right:s};return jt({...n(-.33,.68),lean:-.48,twist:i*.87,down:.62,knee:.31,spread:.18,pan:-i*.58,drive:-.12,step:-.25*i},{...n(.97,.14),lean:.88,twist:-i*.74,roll:i*.11,drive:.38,step:.45*i,open:t?.47:.16,pan:.26*i},{...n(1.18,-.21),lean:.92,twist:-i*.94,down:.74,knee:.44,drive:.26,step:.45*i,open:.34,pan:.56*i},[yt(.28,{...n(.4,.41),twist:-.37*i,down:.48,knee:.24,step:.16*i})],.09)}function A1(i,t){return jt({right:.65,lBend:.46,twist:-.69*i,pan:-.94*i,roll:-.14*i,drive:-.14,prop:.49,down:.34},{lean:.68,right:.85,left:.31,twist:.35*i,pan:.21*i,plow:t?.93:.65,drive:.28,toolRoll:i*.75},{pan:1.04*i,plow:.62,twist:.88*i,right:.37,roll:.18*i,down:.39,sway:.19*i},[yt(.35,{pan:.11*i,plow:.12,right:.36,left:.22,twist:-.25*i,toolRoll:-.25*i})],.13)}var R1={stapler:(i,t)=>jt({twist:-.33*i,lean:.44,down:.45,right:.23,left:.32,rBend:.23,prop:.06,step:.22},{fire:1,right:.31,left:.43,lean:.47,drive:.14,prop:-.035,twist:-.16*i},{fire:.82,lean:t?-1:-.73,twist:.38*i,prop:.27,right:.18,left:.6,down:.37,drive:-.19,roll:.07*i,step:.29},[yt(.19,{fire:.21,lean:.25,down:.25,left:.33,right:.12,rBend:.38,prop:-.17,toolRoll:-.22*i})],.066,.24),archer:(i,t)=>jt({left:.83,right:-.34,rBend:1.06,spread:.15,lTurn:.31,rTurn:-.81,twist:-.82,lean:-.31,roll:-.105*i,lift:.57,step:.46,prop:.32,toolRoll:-.4*i,drive:-.11},{left:.82,right:.72,lift:.54,twist:-.42,lean:.44,drive:.22,step:.48,prop:.04,lTurn:.08},{left:.68,right:.28,rTurn:.75,twist:.52,spread:.57,prop:.35,toolRoll:.57*i,roll:.13*i,lift:.37,step:.43,y:t?.11:.04},[yt(.31,{left:.3,right:.2,twist:.09,down:.26,knee:.22,toolRoll:.31*i,prop:-.21,step:.23})],.11),courier:w1,mechanic:T1,guardian:E1,custodian:A1,printer:(i,t)=>jt({lift:t?.87:.67,twist:-.57*i,lean:-.36,look:.62,down:.31,drive:-.08,step:.19},{lift:-.24,reach:.88,lean:.94,twist:.19*i,step:.37,drive:.24,down:.49},{lift:-.39,reach:.86,lean:1.04,down:.77,knee:.41,roll:.1*i,twist:.38*i,drive:.24,step:.33},[yt(.24,{lift:.24,reach:.13,lean:-.08,down:.1,step:.21,look:.2})],.065),lecturer:(i,t)=>jt({pan:.34*i,lift:.49,left:.75,right:.29,lBend:.6,twist:.44*i,lean:-.26,prop:.2,look:.43},{pan:0,lift:.31,left:.91,right:.5,lean:.74,drive:.19,twist:-.13*i,step:.22},{pan:-.31*i,lift:.28,prop:t?-.57:-.34,left:.36,right:.75,lean:-.36,twist:-.55*i,step:.21},[yt(.24,{left:.18,pan:-.13*i,lift:.14,prop:.14,down:.25})],.078),barista:(i,t)=>jt({right:.62,rBend:.85,toolRoll:i*.43,left:.51,lBend:.32,twist:-.77*i,down:.44,knee:.31,drive:-.14},{right:.65,prop:-.65,left:.24,lean:.66,twist:.57*i,step:.34,drive:.16,y:.08},{right:.94,left:-.22,roll:.16*i,toolRoll:i*.71,prop:-.86,twist:.83*i,step:.41,lean:.48,y:t?.18:.09},[yt(.31,{right:.07,left:.21,lean:.19,rBend:.38,twist:.11,down:.39})],.14),broadcaster:(i,t)=>jt({left:.45,right:.57,rBend:.94,twist:-.61*i,down:.3,look:.3,boost:.24,roll:-.19*i},{left:.89,right:.68,spread:.28,lean:.71,twist:.32*i,boost:.76,prop:.29,drive:.19,y:.1},{left:1.17,right:.27,spread:.64,lean:-.22,roll:.22*i,twist:.51*i,boost:t?1:.57,step:.19,y:.14},[yt(.32,{twist:-.17*i,prop:-.14,right:.19,down:.19})],.105)};function fs(i,t,e,n,s){return[yt(-1,{}),yt(-.64,Pc(i,.63)),yt(-.21,i),yt(0,t),yt(.48*s,e),yt(s*.82,{...e,y:e.y*.56,lean:.38}),yt(s,n),yt(s+.085,Pc(n,.63))]}function C1(){let i=n=>({lean:.87+.06*n,twist:n%2?-.78:.78,down:.47,drive:.33,right:.93,left:.36,rBend:.061,step:.51,toolRoll:1.22*(n%2?-1:1),prop:-.06,roll:.107*(n%2?1:-1)}),t=n=>({lean:-.21,twist:n%2?.62:-.62,down:.72,drive:-.11,right:.26,left:.65,rBend:.83,knee:.41,step:.31}),e=[yt(-1,{}),yt(-.47,t(0))];for(let n=0;n<5;n++)e.push(yt(n/6,i(n))),n<4&&e.push(yt((n+.56)/6,t(n+1)));return e}var Vr={stapler:[jt({left:.69,right:-.32,twist:.63,down:.54,knee:.41,toolRoll:.73},{left:.12,right:.64,toolRoll:-.55,lean:.82,twist:-.44,drive:.24,fire:.86,step:.46},{left:-.36,right:.41,toolRoll:-.21,lean:.74,roll:.17,y:.16,step:.57},[yt(.31,{step:-.4,down:.24})],.113),jt({left:.99,lBend:.87,twist:-.84,lean:-.44,down:.46,look:.47,right:-.44},{left:1.02,right:.11,drive:.31,twist:.54,lean:.62,lTurn:.48,step:.38},{left:.54,right:-.57,twist:.86,roll:.21,down:.61,lean:.76,drive:.32,knee:.37},[yt(.3,{lBend:.49,twist:.21})],.135),jt({down:.98,knee:.54,lean:.41,lBend:.39,rBend:.31,prop:.52,twist:.52},{y:.16,left:.71,right:.45,lean:-.43,step:.63,drive:.26,prop:.26},{y:.12,left:.49,right:.18,lean:-.41,spread:.51,step:.48},[yt(.23,{down:.93,knee:.48,left:.16,right:.39,toolRoll:.26,lean:.97,step:.65}),yt(.43,{lean:-.17,left:.41,right:.17,fire:.71,roll:.09,down:.18})],.12)],archer:[jt({left:.43,right:.69,rBend:.88,lean:-.32,twist:.64,down:.51,lift:.21},{left:.81,right:.21,spread:.88,toolRoll:.78,twist:-.76,lift:.66,look:.21,y:.17},{left:.68,right:-.27,rBend:.93,twist:-.48,lift:.71,step:.28,y:.08},[yt(.28,{step:.38,left:.32,lean:.25})],.13),jt({right:.16,left:.92,rBend:1.06,prop:.75,lift:1.13,look:.94,roll:.12,down:.61,twist:-.52},{left:1.48,right:1.23,prop:1.12,lift:1.37,look:1.12,lean:-.8,y:.16},{left:1.42,right:.44,twist:.78,spread:.74,step:.58,prop:.94,look:.76,lean:-.9,y:.22},[yt(.33,{lean:.4,down:.34,look:.27,roll:-.08,lift:.37})],.114),jt({left:.93,right:-.81,twist:-1.21,roll:-.16,rBend:1.52,spread:.29,lTurn:.26,rTurn:-.82,lift:.97,prop:.58,lean:-.63,down:.65,knee:.47,step:.71,drive:-.22},{left:1.12,right:.81,twist:-.35,lean:.91,drive:.43,step:.78,lift:.52,rTurn:-.32},{left:.78,right:-.63,twist:.81,lean:-.64,spread:1.07,roll:.26,toolRoll:.91,prop:.65,drive:-.33,y:.24,step:.69},[yt(.31,{left:.46,right:-.75,twist:.77,lean:-.51,down:.67,knee:.58,lift:.56}),yt(.59,{left:.19,right:.47,rBend:.54,twist:-.24,lean:.17})],.134,.24)],courier:[jt({right:-.44,rBend:.91,twist:-1.17,down:.91,roll:.13,lean:.68,step:-.32},{twist:.34,right:.76,left:-.6,prop:.04,lean:1.17,drive:.38,y:.11,step:.69},{right:.82,left:-.71,roll:-.173,twist:.79,lean:1.32,knee:.48,step:.66},[yt(.237,{right:.37,lean:.61,twist:1.14,down:.82,knee:.56,step:.41})],.096),C1(),fs({right:.37,lBend:.52,rBend:.42,down:1.21,knee:.67,twist:.87,lean:.64,look:.86},{lean:-.64,twist:-.78,step:.66,toolRoll:-.93,right:1.74,prop:1.61,y:.17},{y:1.47,lean:-.44,twist:-1.16,step:.91,knee:.54,right:1.52,left:.61,prop:1.04,toolRoll:-.32},{drive:.35,down:1.13,lean:1.42,knee:.71,right:.51,prop:-1.1,toolRoll:.31,twist:.68,step:.52},11/30)],mechanic:[jt({rBend:1.13,right:.24,prop:.83,lBend:.86,down:.7,knee:.53,twist:-.72},{right:1.31,toolRoll:1.32,prop:1.17,left:.74,lean:-.64,look:.85,y:.17,twist:.38},{right:.72,toolRoll:.88,left:-.28,prop:1.05,step:.56,lean:.74,down:.46,roll:.12}),fs({lean:-.51,left:1.27,right:1.75,prop:1.61,down:.72,knee:.41,look:.83},{lean:1.22,down:.91,step:.68,knee:.61,right:.35,prop:-.81},{lean:1.04,down:.82,step:.63,right:.44,prop:-.61,y:.06},{lean:.24,twist:.41,prop:-.24,left:.44,roll:.13,down:.32},.21),fs({down:1.14,knee:.68,twist:-.88,roll:.27,right:.66,prop:.45,left:.87,step:-.47},{right:1.73,left:.56,prop:1.8,toolRoll:1.12,y:.17,twist:-.83,lean:-.58},{right:2,prop:1.94,left:.93,lean:-.83,y:1.15,step:.82,knee:.54,toolRoll:1.07,twist:-.56},{right:.22,prop:-.97,lean:1.44,twist:.82,down:1.29,knee:.79,step:.62,toolRoll:.22,drive:.39},.3)],printer:[jt({lift:.89,twist:-1.01,lean:-.31,knee:.41,look:.43,step:.42},{lift:-.18,reach:1.06,lean:.95,twist:.22,drive:.41,step:.49},{lift:-.31,reach:.75,twist:.78,down:.68,knee:.45,lean:1.06,drive:.21,step:.49},[yt(.31,{lift:.43,lean:.22,twist:.27,down:.32})],.106),jt({lift:.51,twist:.61,down:.52,lean:-.46,roll:.13},{lift:.42,reach:1.24,lean:.67,twist:-.48,step:.56,drive:.33,y:.1},{lift:.85,reach:.48,lean:-.43,twist:-.77,roll:-.18,drive:-.12,step:.44},[yt(.34,{lift:.22,lean:.43,down:.51,step:.21})],.12),[yt(-1,{}),yt(-.38,{lift:1.11,down:.83,knee:.51,twist:-.83,look:.67}),...Array.from({length:5},(i,t)=>[yt(t*4/30,{lift:.41+.12*t,reach:.92,lean:.74,twist:(t-2)*.36,drive:.25,y:.17}),yt((t*4+2)/30,{lift:.78+.1*t,lean:-.36,twist:(t-2)*.31,step:.47,look:.51,y:.12})]).flat(),yt(.7,{lift:-.22,down:.53,knee:.39,reach:.43})]],lecturer:[jt({left:1.02,lBend:.41,right:.69,lift:1.16,prop:.45,pan:-.63,twist:-.64,down:.51,look:.55},{left:1.27,right:.48,spread:.94,pan:.02,lean:.81,drive:.26,lift:.45,step:.51},{right:.69,left:.72,spread:1.16,lean:-.61,twist:.76,pan:.34,lift:.64,prop:.27,step:.48},[yt(.35,{left:.46,pan:.11,down:.45,step:.28})],.11),jt({right:1.21,toolRoll:.74,left:.67,lift:.74,prop:.41,pan:.93,twist:1.15,lean:-.41,down:.36},{right:.63,toolRoll:-.73,left:1.18,lean:.72,twist:-.31,pan:.07,lift:.56,step:.64},{right:.08,left:.81,roll:-.19,twist:-.88,pan:-.82,lean:.91,step:.53,down:.59},[yt(.33,{lift:.23,left:.31,pan:-.42,twist:-.32,down:.31})],.11),jt({left:1.01,right:1.06,lift:.75,pan:.33,lean:-.59,look:.47,knee:.51,down:.68,step:.44,prop:.49},{left:.65,right:.61,lift:.31,lean:.96,drive:.24,prop:-.046,step:.55},{lean:-.84,left:.57,right:.82,lift:.67,step:.61,down:.48,look:.44,drive:-.16},[yt(.29,{lean:.36,down:.38,knee:.32,step:.28}),yt(.52,{lean:-.17,left:.48,right:.41,lift:.29})],.11)],guardian:[jt({left:.19,right:1.01,lBend:.47,rBend:.36,twist:.47,down:.67,open:.68},{left:1.18,right:.32,lean:.86,open:.99,pan:-.82,step:.58,drive:.25},{left:.96,right:-.14,pan:-.56,open:.61,twist:-.75,lean:.93,step:.68,knee:.31}),jt({left:.96,right:.87,pan:-.82,open:.39,twist:-1,lean:-.58,down:.81},{spread:.85,left:.78,right:.86,open:1,twist:.77,lean:.31,y:.13},{spread:1.19,open:.86,twist:1.03,lean:-.24,roll:.16,left:.64,right:.36,step:.55},[yt(.39,{twist:-.23,step:.32,open:.47,down:.48})],.12),fs({lean:.64,down:1.12,knee:.72,left:.41,right:.65,pan:-.72,open:.81,twist:.56},{lean:-.55,left:1.44,right:1.18,spread:.53,step:.67,pan:.25,open:.86},{y:.95,lean:-.41,left:1.35,right:1.16,step:.81,knee:.45,open:1.12,look:.72,twist:.58},{lean:1.18,drive:.36,down:1.21,knee:.74,step:.61,left:.52,right:.25,pan:-.43,open:1},.3)],custodian:[jt({pan:-1.37,twist:-1.04,lean:-.39,roll:-.21,right:1.04,down:.42,prop:.56},{pan:-.11,twist:.16,plow:1,lean:.91,drive:.41,right:.96},{pan:1.35,twist:1.18,roll:.31,plow:1,down:.57,lean:.54,right:.74,toolRoll:1.23},[yt(.31,{pan:.34,lean:.71,plow:1.07,down:.57}),yt(.47,{lean:-.31,pan:-.21,plow:.41})],.137),fs({down:1.11,twist:-.6,pan:.47,lean:.82,look:.78,plow:.64},{lean:-.77,pan:-.31,plow:1,lift:.85,step:.45},{y:1.19,lean:-.91,twist:-.38,pan:.47,plow:1.12,roll:-.28,right:1.09},{lean:1.22,pan:-.11,plow:.84,down:.88,twist:.43,drive:.33},11/30),jt({pan:.65,lean:-.74,twist:.83,right:.37,plow:.18,down:.72},{lean:1.17,plow:1.4,pan:0,twist:-.44,drive:.35,right:1.28,step:.63},{lean:-.71,plow:1.12,pan:-.37,spread:.87,roll:.16,drive:-.26,y:.17},[yt(.32,{lean:.63,plow:1,step:.39,down:.68}),yt(.57,{pan:-.21,twist:.28,lean:.31})],.126)],barista:[jt({right:.38,left:.62,twist:-.73,down:.64,knee:.35,lBend:.67,rBend:.41,toolRoll:.34},{left:.46,right:1.08,twist:.61,lean:.64,drive:.24,step:.61,prop:.38},{left:.95,right:.61,spread:.53,lean:.88,roll:.14,drive:.19,step:.58}),jt({left:.54,right:.68,spread:1.36,toolRoll:.93,lean:-.37,look:.55,step:.49,twist:-.37},{right:.88,left:.88,lean:1.08,spread:-.41,step:.63,drive:.39,rTurn:.36,lTurn:-.36},{right:.64,left:.75,lean:.89,spread:-.37,down:.91,knee:.52,twist:.36,roll:.16,step:.63},[yt(.34,{spread:.68,right:.17,left:.37,lean:-.21,prop:.53})],.091),jt({left:.84,right:.67,lBend:.86,rBend:.63,twist:-1.21,lean:-.41,down:.72},{right:.35,left:.41,spread:1.1,lean:.52,twist:.92,prop:.35,y:.17},{right:.52,left:.32,spread:.83,twist:1.26,roll:.23,lean:.53,step:.37},[yt(.36,{down:.47,lean:.34,twist:.22,step:.41})],.103)],broadcaster:[jt({left:.63,right:.87,clean:.68,boost:.32,lean:-.33,lBend:.71,down:.59,twist:-.81},{right:.78,left:1.11,spread:.81,boost:1,clean:.83,twist:.4,y:.18,drive:.24},{left:.84,right:.37,spread:.91,boost:.87,lean:-.42,twist:.77,roll:.17,y:.23},[yt(.31,{left:.42,twist:.23,boost:.53,y:.13})],.145),jt({left:1.19,right:.83,clean:.41,boost:.33,down:.87,knee:.57,look:.63,spread:.28},{left:.64,right:.61,spread:.35,boost:1,lean:1.03,down:.68,drive:.26,step:.44},{left:.29,right:.19,spread:1.14,lean:-.47,roll:-.14,twist:-.64,y:.31,boost:.63}),jt({right:1.14,left:1.35,clean:.71,boost:.63,lBend:.47,rBend:.39,down:.83,knee:.62,twist:.36,lean:-.52},{right:1.1,left:1.04,clean:1,boost:1,spread:.64,y:.21,lean:.28},{right:.74,left:.73,clean:.88,boost:.81,spread:1.14,y:.39,roll:.14,twist:-.63,lean:-.31},[yt(.35,{left:.73,right:.68,boost:.51,spread:.88,clean:.73,twist:.41,y:.26}),yt(.52,{left:.33,right:.28,down:.47,lean:.31})],.13)]},I1={stapler:[jt({lean:.84,twist:-.21,prop:-.17,right:.36,left:.51,lBend:.19,rBend:.16,down:.48,step:.46,drive:.08},{lean:.81,right:.29,left:.6,fire:1.21,drive:.26,prop:-.16,down:.29},{lean:-1.52,twist:.24,prop:.63,lBend:.45,rBend:.42,left:.78,fire:1.13,drive:-.45,down:.37,roll:.12},[yt(.19,{lean:-.49,prop:.46,left:.47,rBend:.29,drive:-.24,down:.55,fire:.76}),yt(.37,{lean:.42,down:.49,step:.29,drive:.11,left:.11,right:.41,prop:-.13})],.08,.21)],archer:[jt({left:.97,right:-.68,rBend:1.31,lTurn:.32,rTurn:-.98,twist:-1.09,lean:-.42,lift:.74,step:.48,roll:-.21,drive:-.19},{left:.9,right:.72,lift:.65,twist:-.46,lean:.51,drive:.23,step:.5,toolRoll:-.12},{left:.74,right:.05,rTurn:.79,twist:.16,lift:.31,spread:.56,roll:.19},[yt(2/30,{left:.89,right:.6,lift:.61,twist:-.31,lean:.37,toolRoll:.26}),yt(.104,{left:.69,right:.17,rTurn:.73,twist:.13,roll:-.16,lift:.3}),yt(4/30,{left:.92,right:.71,lift:.67,twist:-.33,drive:.26,step:.54,toolRoll:-.19}),yt(.238,{twist:.62,spread:.75,lift:.25,left:.59,right:.35,y:.12,roll:.16})],.039)],courier:[jt({left:.48,right:-.76,twist:-1.05,knee:.73,lean:-.59,toolRoll:-.55,prop:-.71,rBend:.81,drive:-.24},{right:1.05,prop:.31,twist:.94,step:.79,drive:.61,lean:1.13,spread:.11,toolRoll:.26},{right:.69,toolRoll:-1.29,left:-.38,prop:.51,twist:1.24,knee:.72,lean:.94,roll:.22,y:.18},[yt(.27,{right:.25,toolRoll:-.71,twist:.52,left:.39,lean:.33,knee:.37,down:.72})],.106)],mechanic:[jt({lean:-.42,twist:-1.47,roll:-.31,right:.92,rTurn:.86,prop:1.33,left:.47,lBend:.66,knee:.75,down:.71,step:-.43},{twist:-.81,knee:.22,left:.53,right:1.38,toolRoll:1.41,prop:1.32,lean:-.61,step:.42},{twist:.27,right:.81,left:.61,prop:.14,toolRoll:1.51,lean:.67,drive:.25},[yt(.2,{twist:1.16,lean:1.25,step:.63,prop:-.61,toolRoll:-1.29,spread:.83,drive:.36,down:.76,roll:.39}),yt(.36,{twist:1.46,right:.73,toolRoll:-1.15,prop:-.23,lean:.78,roll:.21,down:.66})],.124)],guardian:[fs({left:1.11,right:.74,down:.97,twist:-.92,pan:-.79,open:.12,lean:.42,knee:.78},{left:1.17,right:.61,open:.14,lean:-.57,pan:-.53,twist:-.63,step:.47},{left:1.43,right:.74,pan:.45,lean:.13,twist:.42,open:.71,y:.35,knee:.45,step:.71},{left:.56,right:.38,open:.93,twist:.97,pan:.52,down:1.24,drive:.47,lean:1.05,roll:.12,knee:.69},.2)],barista:[fs({right:.91,left:.63,lBend:.78,rBend:.63,down:1.09,knee:.83,toolRoll:.44,prop:.94,lean:.33},{right:1.35,left:1.1,spread:.51,lean:-.71,prop:.99,step:.45},{right:1.49,left:1.13,lean:-.62,prop:.94,toolRoll:.53,y:.48,step:.62,knee:.52,look:.61},{right:.26,left:.11,prop:-1.13,spread:.22,lean:1.33,down:1.29,step:.68,drive:.48,twist:.39,toolRoll:-.37},.2)],custodian:[jt({lean:-.56,plow:.34,pan:.53,twist:-.53,right:.76,down:.62},{plow:1.18,lean:.7,drive:.25,pan:0,step:.43,right:.41},{plow:1.54,drive:.42,lean:1.21,down:.41,twist:.21,right:.87},[yt(.34,{lean:-.63,right:.37,left:.32,down:.56,drive:-.28,plow:.72})],.2),jt({lean:-.21,twist:-.5,plow:.74,pan:-.31,down:.46,right:.9},{plow:1.19,lean:.82,down:.31,drive:.22,right:.65,step:.44},{plow:1.48,drive:.31,lean:.92,twist:.14,down:.35},[yt(.27,{pan:-.21,lean:-.95,plow:.63,twist:-.86,right:1.69,prop:1.51,lift:.85,down:.16}),yt(10/30,{lean:1.27,twist:.64,plow:1.43,drive:.51,prop:-.81,right:.32,down:1,roll:.21}),yt(.49,{lean:.63,twist:.38,plow:.86,prop:-.39,down:.59})],.159),Vr.custodian[1],Vr.custodian[2]]};Vr.custodian[1]=jt({twist:.61,down:.44,roll:.23,pan:.72,right:.45,plow:.16},{lean:-.42,spread:1.04,pan:-.59,plow:.33,right:.94,lift:.34},{lean:.21,twist:-.55,roll:-.14,spread:.67,plow:.47,down:.21},[yt(.35,{lean:.52,plow:.18})],.13);Vr.custodian[2]=jt({lean:.89,twist:-.22,down:.72,rBend:.37,lBend:.51,plow:.26},{lean:-.78,right:1.16,pan:.42,prop:1.4,toolRoll:.73,plow:.49,step:.42},{lean:-.53,spread:.61,twist:.54,roll:.16,prop:.88,down:.56,right:1.03,left:.82},[yt(.36,{lean:.71,plow:.38,pan:-.42,down:.61,right:.64})],.17);var P1={printer:{left:1.24,right:1.24,lift:.13},lecturer:{left:.68,right:.87,spread:.22,lift:.29},stapler:{right:1.11,left:.94,rTurn:.21,lTurn:-.19,lean:.24},archer:{left:.79,right:.86,lift:.26},courier:{left:.37,right:.98},mechanic:{left:.65,right:.65,lean:.18},barista:{left:.77,right:.82,rBend:.27,lBend:.12,spread:.094},broadcaster:{left:.57,right:.82,spread:.13,y:.06},guardian:{left:.54,right:.68},custodian:{left:.62,right:.62}},mf={belt:{down:.61,knee:.43,step:.48,lean:.26,left:.17},spin:{spread:1.06,left:.37,right:.35,down:.24},orbit:{open:.46,pan:-.21},overdrive:{lean:.26,spread:.17,toolRoll:.46},redline:{lean:.35,spread:.22,toolRoll:.66},show:{left:.58,right:.54,lean:.36,knee:.44,down:.31,step:.47,lift:.21},dream:{clean:.37,boost:.29,y:.13},charge:{plow:.84,lean:.59},fleet:{plow:.5},fan:{left:.31,lift:.26,twist:-.24},knock:{right:.48,twist:-.41,knee:.16,step:.31},haste:{lean:.12}};function Cc(i,t){let e=pf.filter(s=>i.some(([,r])=>s in r)),n=i.concat([[t.recovery,{}]]).map(([s,r])=>{for(let o in r)if(!pf.includes(o))throw Error("Unknown channel "+o);return[s<0?s:+(s/t.recovery).toFixed(6),...e.map(o=>+(r[o]||0).toFixed(5))]});if(n.some(([s],r)=>!Number.isFinite(s)||r&&s<=n[r-1][0])||!n.some(([s])=>s===0))throw Error("Check keys for "+t.name);return{wind:t.wind,recovery:t.recovery,active:e,rows:n}}var L1=Object.fromEntries(Object.entries(Bn).map(([i,t])=>[i,{ready:P1[i],accents:(I1[i]||[]).map((e,n)=>Cc(e,n?t.skills[as[n-1]]:{...t.attack,recovery:i==="stapler"?.6:i==="archer"?t.attack.recovery:19/30})),tracks:[...[1,-1,1].map((e,n)=>Cc(R1[i](e,n===2),t.attack)),...as.map((e,n)=>Cc(Vr[i][n],t.skills[e]))]}]));function D1(i,t,e=i.wind,n=i.recovery){let s={};if(t<0||t>=e+n)return s;let r=t<e?t/e-1:(t-e)/n,o=1,{active:a,rows:l}=i;for(;o<l.length-1&&r>l[o][0];)o++;let c=l[o-1],h=l[o],u=(r-c[0])/(h[0]-c[0]),f=h[0]===0?u*u*(1.93-.93*u):u*u*(3-2*u);for(let d=0;d<a.length;d++)s[a[d]]=c[d+1]+(h[d+1]-c[d+1])*f;return s}function Ic(i,t,e=1){for(let n in t)i[n]+=e*t[n]}function gf(i,t,e,n,s,r,o,a,l,c,h){let u=L1[e];i.step=i.drive=i.sway=0,i.left=i.right=0,Ic(i,u.ready);let f=s&&s.slot>=0&&s.slot<=3,d=f?s.slot?s.slot+2:Math.max(0,(s.combo||1)-1):-1,g=s?.accent&&u.accents[s.slot]||u.tracks[d],_=f?n-s.start/30:99,m=f?(s.until-s.start)/30:0,p=f?s.recovery/30:0,y=g?D1(g,_,m,p):{},M=f?s.start:-1;t.clip!==M&&(t.outgoing=t.offsets,t.clip=M,t.change=n);let b=(n-t.change)/.092;if(b>=0&&b<1&&t.outgoing&&n-t.performedAt<.1&&n>=t.performedAt){let I=(1-b)**2;for(let x in t.outgoing)y[x]=(y[x]||0)*(1-I)+t.outgoing[x]*I}if(t.performedAt=n,t.offsets=y,Ic(i,y),mf[h]&&Ic(i,mf[h]),e==="barista"&&r.spin){let I=(n-r.spin.start/30)*Math.PI*2;i.yaw-=I,i.roll+=.093*Math.sin(I)}e==="lecturer"&&r.show&&(i.lean+=.16*Math.sin((n-r.show.start/30)*Math.PI*8)),e==="mechanic"&&(i.fill=o*.5),e==="barista"&&(i.prop+=.08*Math.sin(n*5)),e==="broadcaster"&&(i.y+=.05*Math.sin(9.1*n)),e==="lecturer"&&(i.pan+=.07*Math.sin(n*2.1)),e==="custodian"&&(i.lean-=.14*a,a=0),i.run=a,i.step*=1-a*.88,i.drive*=1-.63*a,i.lean+=.24*a-.17*l,i.knee+=.1*a,i.down+=.29*l+(c?.22:0),i.roll+=.105*l+.026*Math.sin(n*3)+(c?.17:0),i.look-=.18*l}var Lc=new Map;function xf(i){let t=new sn({vertexColors:!0});return t.customProgramCacheKey=()=>i?"ink-low-v3":"ink-v3",t.onBeforeCompile=e=>{e.vertexShader=`attribute float response; varying float finishId;
`+e.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 finishId=response;`),e.fragmentShader=`varying float finishId;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 eye = isOrthographic ? vec3(0.,0.,1.) : normalize(vViewPosition);
  float side = 1.0-clamp(dot(normal,eye),0.,1.);
  float brass = smoothstep(.46,.645,finishId)*(1.-smoothstep(.82,.852,finishId));
  float magic = smoothstep(.806,.872,finishId);
  float silk = smoothstep(.12,.36,finishId);
  float shine = max(dot(normal,normalize(eye+vec3(-.5,.72,.39))),0.);
  float trace = side*side;
  vec3 albedo=diffuseColor.rgb;
  outgoingLight=outgoingLight*vec3(.994,.971,.956)+albedo*.068;
  outgoingLight+=vec3(.59,.79,1.)*trace*(.068+silk*.036+brass*.035)*smoothstep(-.4,.54,normal.y+.13*normal.x);
  outgoingLight+=mix(vec3(.98,.90,.82),albedo*.82+.18,brass)*pow(shine,9.+24.*brass)*(.016+.046*silk+brass*.36);
  outgoingLight+=magic*(albedo*.44+.083)+albedo*brass*.094;
  #include <opaque_fragment>`)},t}var U1=[xf(!1),xf(!0)],_f=new Pt;function ae(i,t=0,e=0,n=0){let s=new cn;return s.position.set(t,e,n),i.add(s),s}async function N1({parts:i,data:t}){let e=atob(t),n=new Uint8Array(e.length);for(let l=0;l<e.length;l++)n[l]=e.charCodeAt(l);let s=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),r=new DataView(await new Response(s).arrayBuffer()),o={},a=0;for(let[l,c]of i){let h=new Float32Array(c*3),u=new Int8Array(c*3),f=new Float32Array(c*3),d=new Uint16Array(c*1.5),g=new Uint8Array(c);for(let m=0;m<c;m++,a+=13){g[m]=r.getUint8(a+12);for(let p=0;p<3;p++)h[3*m+p]=r.getInt16(a+2*p,!0)/1e4,u[3*m+p]=r.getInt8(a+6+p);if(_f.setRGB(r.getUint8(a+9)/255,r.getUint8(a+10)/255,r.getUint8(a+11)/255,Be),_f.toArray(f,m*3),m%4===0){let p=1.5*m;d[p]=m,d[p+1]=m+1,d[p+2]=m+2,d[p+3]=m,d[p+4]=m+2,d[p+5]=m+3}}let _=new _n;_.setAttribute("position",new Ae(h,3)),_.setAttribute("normal",new Ae(u,3,!0)),_.setAttribute("color",new Ae(f,3)),_.setAttribute("response",new Ae(g,1,!0)),_.setIndex(new Ae(d,1)),_.computeBoundingSphere(),o[l]=_}if(a!==r.byteLength)throw Error("Incorrect mesh byte count");return o}async function $s(i,t=!1){let e=i+(t?"-light":"");Lc.has(e)||Lc.set(e,N1((t?globalThis.O99_LIGHT:globalThis.O99_MESH)[i]));let n=await Lc.get(e),s=new cn,r=ae(s),o=ae(r),a={},l=i==="printer",{anchors:c}=(t?globalThis.O99_LIGHT:globalThis.O99_MESH)[i];function h(T,D){a[T]=ae(a[D],...c[T].map((N,U)=>N-c[D][U]))}a.Torso=ae(o,...c.Torso),a.Head=ae(o,...c.Head),n.Face&&(a.Face=ae(a.Head)),l&&(a.Press=ae(o,...c.Press));for(let T of["L","R"]){let D="Arm"+T,N="Leg"+T;a[D]=ae(o,...c[D]),a["Forearm"+T]=ae(a[D],0,c["Forearm"+T][1]-c[D][1]),a[N]=ae(o,...c[N]),a["Knee"+T]=ae(a[N],0,c["Knee"+T][1]-c[N][1])}if(a.Prop=ae(a.ForearmR,0,-.249,-.3),i==="lecturer"&&(a.Lens=ae(a.Torso,.841,.42,.075),a.StandL=ae(a.Lens,-.12,-.18,-.68),a.StandR=ae(a.Lens,.12,-.18,-.68)),i==="courier")for(let T=0;T<3;T++)h("Tail"+T,"Torso");i==="custodian"&&(a.Skiff=ae(o),a.Baffle=ae(a.ForearmL,0,.051,-.3));for(let T of["Archive","Ribbon","Saucer"])n[T]&&(a[T]=ae(a.ForearmL,0,.301));if(i==="printer"&&h("Slip","Torso"),i==="lecturer"&&(a.Reel=ae(a.Lens,.24,.5,.3),a.Pointer=ae(a.ForearmL,0,-.2,-.29)),i==="stapler"&&(a.Lever=ae(a.Prop,0,.084,.035),h("Feeder","Torso")),i==="courier"&&h("Roll","Torso"),i==="mechanic"){a.Glove=ae(a.ForearmR,.065,0,-.04),h("Boiler","Torso");for(let T=0;T<3;T++)h("Valve"+T,"Boiler")}i==="broadcaster"&&(a.Headset=ae(a.Head),a.Horn=ae(a.Torso,.611,.69,.252)),i==="guardian"&&(a.FileL=ae(a.Torso,-.653,.33,.139),a.FileR=ae(a.Torso,.653,.33,.139)),i==="custodian"&&(a.TrackL=ae(a.Skiff,-.811,.29,0),a.TrackR=ae(a.Skiff,.811,.29,0),a.MopWing=ae(a.Skiff,0,.359,-.724)),l&&(a.Writ=ae(a.Head,0,.395,.24)),i==="lecturer"&&(a.Orrery=ae(a.Head,0,.316,.04)),i==="stapler"&&h("Strip","Torso"),i==="archer"&&h("Fletch","Torso"),i==="courier"&&h("Scarf","Torso"),i==="mechanic"&&h("Gauge","Torso"),i==="barista"&&h("SteamPot","Torso"),i==="broadcaster"&&(a.Signal=ae(a.Head,-.307,.076,.008)),i==="guardian"&&(a.Index=ae(a.Torso,0,.68,.39)),i==="custodian"&&(a.Brush=ae(a.Skiff,0,.236,-.951));for(let[T,D]of Object.entries(n)){if(!a[T])throw Error("Missing pivot "+T);let N=new ze(D,U1[+t]);N.name=T,N.castShadow=!t,N.receiveShadow=!t,a[T].add(N)}let u={mechanic:.142,broadcaster:.016,guardian:-.075,stapler:-.073,courier:-.068,custodian:0,barista:.017,archer:-.024}[i]??-.125,f={mechanic:.2,broadcaster:.125,courier:.09,barista:.065}[i]??0,d=i==="custodian",g=i==="mechanic",_=i==="stapler",m=T=>new X(...c[T]).sub(a.Torso.position),p=m("Head"),y=m("ArmL"),M=m("ArmR"),b={courier:.133,archer:.041,stapler:.077,mechanic:.081,lecturer:-.044,broadcaster:-.021,guardian:.045}[i]??0,I={courier:.186,archer:.115,stapler:.08,mechanic:.12,lecturer:.06,broadcaster:-.084,guardian:.047,barista:.002}[i]??0,x={courier:.055,archer:.055,stapler:.077,mechanic:.108,lecturer:.031,broadcaster:.061,guardian:.103,barista:.071,printer:.073}[i]??.055,v=Math.sin,R=Math.cos,w=new X,E=new X;function k(T,D){a[T].position.copy(D).applyQuaternion(a.Torso.quaternion).add(a.Torso.position)}function F(T,D){let N=Zl.clamp(T.lift,-.45,1.4),U=.39-.31*T.reach+.13*N,L=1.025+.85*N+.36*T.reach+.021*D,B=L+U;a.ArmL.rotation.set(L,0,0),a.ArmR.rotation.copy(a.ArmL.rotation),a.ForearmL.rotation.x=a.ForearmR.rotation.x=U,E.set(0,-.301*R(L)-.251*R(B)+.043*v(B),-.301*v(L)-.251*v(B)-.043*R(B)),a.Press.rotation.set(N*.34,T.twist*.62,.012*D),w.set(0,-.192,-.483).applyQuaternion(a.Press.quaternion),a.Press.position.lerpVectors(a.ArmL.position,a.ArmR.position,.5).add(E).sub(w)}function O(T,D){let N=v(D*3),U=v(D*13)*T.run,L=T.spread;s.position.set(T.x,T.y,T.z),s.rotation.y=T.yaw,s.scale.setScalar(T.size),r.position.set(T.sway||0,.02+.014*N+.055*Math.abs(U)-T.down*.19,-(T.drive||0)),o.scale.set(1+.04*T.down,1-.09*T.down,1+.04*T.down),r.rotation.set(T.lean*.18,T.twist*.35,T.roll);let B=T.flat?0:1;a.Torso.rotation.set(T.lean*.23+b*B,T.twist*.65,.03*U),k("Head",p),k("ArmL",y),k("ArmR",M),a.Head.rotation.set(.02*N-T.look*.27-T.lean*.18,-T.twist*.3+.025*v(3.4*D),.02*N-.22*T.roll),a.ArmL.rotation.set(T.left-.31*U,T.lTurn,-L-.035*N),a.ArmR.rotation.set(T.right+.31*U,T.rTurn,L+f+.035*N),a.ForearmL.rotation.x=T.lBend,a.ForearmR.rotation.x=T.rBend;let W=g?-.63+.25*Math.sin(T.right-.55):i==="broadcaster"?-.22:0;if(a.Prop.rotation.set(-T.right-T.rBend+T.prop-(_?.068:0),0,T.toolRoll+W),a.Prop.position.set(0,0,u).applyQuaternion(a.Prop.quaternion),a.Prop.position.y-=.255,a.Prop.position.z-=.043,d)for(let rt of["L","R"])a["Leg"+rt].position.y=.772,a["Leg"+rt].scale.y=.74;let q=B*I*(1-Math.min(1,Math.abs(T.run)))+(T.step||0);a.LegL.rotation.set(.77*U+T.knee*.63+q,.42*q,-x-.18*T.down),a.LegR.rotation.set(-.77*U+T.knee*.96-q,-.68*q,x+.18*T.down),a.KneeL.rotation.x=-Math.max(0,-U)*.93-T.knee*.9,a.KneeR.rotation.x=-Math.max(0,U)*.93-T.knee*1.16;let Q=v(D*4.8);if(a.Writ&&a.Writ.rotation.set(.1*Q-.46*T.lift+.21*T.down,.16*T.twist,.118*N),a.Orrery&&a.Orrery.rotation.set(-.08,D*.653+T.lift+.89*T.pan,.21+.1*N),a.Strip&&a.Strip.rotation.set(.044*Q+.31*T.fire,.1*N,-.08*U),a.Fletch&&a.Fletch.rotation.set(.13+.19*U+.39*T.knee,.36*N-.62*T.twist,-.1*Q),a.Scarf&&a.Scarf.rotation.set(.14+.19*Q-.45*T.run,.26*U-.19*T.twist,.16*Q),a.Gauge&&(a.Gauge.rotation.x=.076-D*3.7-T.prop*1.3-1.31*T.twist),a.SteamPot&&a.SteamPot.rotation.set(.07*Q+.25*T.down,-.47*T.twist,.05*Q+.13*U),a.Signal&&a.Signal.rotation.set(-.1*Q-.23*T.clean,.19*U,.079*Q+.22*T.boost),a.Index&&(a.Index.rotation.x=.18+.26*T.open,a.Index.position.y=.61+.19*T.open+.034*N),a.Brush&&(a.Brush.rotation.x=D*5.1+4.97*T.plow),a.Press&&!T.flat&&F(T,N),a.Lens&&(a.Lens.position.y=.42+.038*N+.18*T.lift,a.Lens.rotation.set(T.prop,T.pan,0),a.StandL.rotation.z=-.23-.4*T.lift,a.StandR.rotation.z=.23+.4*T.lift),a.Ribbon&&(a.Ribbon.rotation.set(-T.left-T.lBend+.1,0,.1+.24*T.lift),a.Ribbon.position.y=.24+.24*T.lift,a.Ribbon.position.z=-.226-.184*T.lift),a.Saucer&&(a.Saucer.rotation.set(-T.left-T.lBend,0,L),a.Saucer.position.set(-.147,.337,-.06)),a.Archive&&a.Archive.rotation.set(-T.left-T.lBend,T.pan,L),a.Baffle&&a.Baffle.rotation.set(-T.left-T.lBend,T.pan,L),a.Skiff&&(a.Skiff.rotation.y=T.pan,a.Skiff.position.y=-(.02+.014*N-.06*T.down)),a.Slip&&(a.Slip.rotation.z=-.21*T.lift+.08*T.twist),a.Reel&&(a.Reel.rotation.x=D*1.58+1.99*T.lift,a.Pointer.rotation.x=-T.left-.09+T.lift*.18),a.Lever&&(a.Lever.rotation.x=.27*(1-T.fire),a.Feeder.rotation.x=.11+.13*T.fire),a.Roll&&(a.Roll.rotation.x=.38*T.run+.16*T.twist),a.Boiler)for(let rt=0;rt<3;rt++)a["Valve"+rt].position.y=.35+.22*Math.max(0,Math.min(1,T.fill-rt));if(a.Headset&&(a.Headset.position.y=T.clean*.31,a.Headset.rotation.z=-.21*T.clean,a.Horn.rotation.y=T.boost*.51+.09,a.Horn.position.x=.722+.19*T.boost,a.Horn.position.z=.29-.84*T.boost),a.FileL)for(let rt of[-1,1]){let xt=rt<0?a.FileL:a.FileR;xt.position.x=rt*(.615+.33*T.open),xt.position.z=.19-.37*T.open,xt.rotation.y=-rt*(.13+.79*T.open)}if(a.TrackL&&(a.MopWing.position.z=-.712-.55*T.plow,a.MopWing.scale.x=1+.62*T.plow),a.Tail0)for(let rt=0;rt<3;rt++)a["Tail"+rt].rotation.y=.11*v(D*7-rt*.6)-.2*T.twist,a["Tail"+rt].position.y=-.08-rt*.12+T.run*rt*.06+.055*v(5*D-rt*.48)}return{id:i,root:s,pose:O,light:t}}function Va(){return{x:-3.75,y:.02,z:.36,yaw:-2.26,size:1.16,look:0,lean:0,twist:0,roll:0,down:0,knee:0,run:0,left:.24,right:.46,spread:.06,lTurn:0,rTurn:0,lBend:.05,rBend:.07,prop:0,toolRoll:0,pan:0,lift:0,reach:0,fire:0,fill:0,clean:0,boost:0,open:0,plow:0}}var Nc=Math.abs,Fi=1e-6,vf=(i,t)=>ne(i.x-t.x,i.z-t.z),Dc=(i,t,e)=>ne(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function F1(i,t=4){let[e,n,s,r,o,a,l,c]=Bn[i].stats,h=t-1;return{health:e+70*h,mana:n+22*h,attack:r+4*h,range:o,speed:s,interval:a,armor:l+2.4*h,mr:c+1.5*h,power:4*h}}var Ha={w:11.8,h:6.8};function yf(i,t,e,n,s,r){let o=0,a=1;for(let[l,c,h,u]of[[e,n,i.x,t.x-i.x],[s,r,i.z,t.z-i.z]])if(Nc(u)<Fi){if(h<l||h>c)return 1/0}else{let f=(l-h)/u,d=(c-h)/u;if(o=Math.max(o,Math.min(f,d)),a=Math.min(a,Math.max(f,d)),o>a)return 1/0}return o}function k1(i,t){return Math.hypot(Math.max(0,Nc(i.x-t.x)-t.w*.5),Math.max(0,Nc(i.z-t.z)-t.h*.5))}var O1=(i,t,e,n)=>({x:i,z:t,w:e,h:n}),B1=["\u666E\u653B","\u4E00\u6280\u80FD","\u4E8C\u6280\u80FD","\u5927\u62DB","\u901A\u7528"],Hr=i=>i.side==="ally",ti=i=>i.kind==="hero",Ie=i=>i&&i.hp>0,Uc=(i,t)=>["root","stun","silence","slow"].some(e=>i[e]>t),Fc={printer:["\u4E94\u679A\u8FFD\u5370","\u6302\u53F7 \u2192 \u7EC8\u5BA1 \u2192 \u63A8\u5370","\u627E\u4E00\u4F4D\u843D\u5355\u7684\u5BF9\u624B\u3002\u4EBA\u8D8A\u5C11\uFF0C\u98DE\u7AE0\u8D8A\u96C6\u4E2D\u3002","\u4E94\u5370"],lecturer:["\u8F6C\u5411\u8FFD\u5149","\u7247\u76D8 \u2192 \u805A\u7126 \u2192 \u9AD8\u4EAE\u653E\u6620","\u653E\u6620\u65F6\u79FB\u52A8\u6447\u6746\u8F6C\u5411\uFF0C\u76FE\u7834\u540E\u4F1A\u88AB\u6253\u65AD\uFF0C\u518D\u6309\u5927\u62DB\u505C\u673A\u3002","\u653E\u6620"],stapler:["\u67B6\u53F0\u6362\u9776","\u5939\u96F7 \u2192 \u67B6\u53F0 \u2192 \u9009\u4EBA\u666E\u653B \u2192 \u5FEB\u62C6","\u6362\u4E00\u4E2A\u76EE\u6807\uFF0C\u89C2\u5BDF\u70AE\u5F39\u843D\u5730\u7684\u8303\u56F4\u3002\u7B2C\u516D\u53D1\u540E\u81EA\u52A8\u64A4\u53F0\u3002","\u91CD\u70AE"],archer:["\u4E09\u5F26\u9F50\u53D1","\u666E\u653B\u4E09\u6B21 \u2192 \u5206\u5C04 \u2192 \u666E\u653B \u2192 \u98DE\u68AD","\u6EE1\u5F26\u540E\u518D\u5206\u5C04\uFF0C\u4E09\u8DEF\u90FD\u53EF\u8FDE\u53D1\u3002","\u4E09\u8FDE"],courier:["\u843D\u5730\u4E94\u523A","\u7784\u51C6\u4E2D\u5FC3\u7A7A\u6295 \u2192 \u4E94\u523A \u2192 \u95EA\u9001\u8FFD\u51FB","\u6B63\u5BF9\u654C\u4EBA\u843D\u5730\uFF0C\u8FDE\u523A\u4E94\u6B21\uFF0C\u8840\u91CF\u6362\u6863\u65F6\u591A\u4E00\u6B21\u95EA\u9001\u3002","\u4E94\u523A"],mechanic:["\u9006\u538B\u7834\u62C6","\u53D7\u63A7\u65F6\u8D85\u9891 \u2192 \u8DC3\u7838 \u2192 \u8DFA\u5730 \u2192 \u666E\u653B","\u89E3\u6389\u786C\u63A7\u53E0\u4E24\u5C42\u9006\u538B\u3002\u8DFA\u5730\u8981\u8E29\u4E2D\u4EBA\u624D\u6709\u6EE1\u989D\u653B\u901F\u3002","\u8FC7\u8F7D"],barista:["\u8DC3\u7838\u5F00\u56E2","\u5F00\u76FE \u2192 \u666E\u653B\u8DF3\u7838 \u2192 \u5939\u51FB \u2192 \u5F00\u8F6C","\u8D34\u8EAB\u65F6\u5939\u4F4F\u5BF9\u624B\uFF0C\u65CB\u8F6C\u65F6\u4ECD\u53EF\u4EE5\u51FA\u62DB\u3002","\u5939\u51FB"],broadcaster:["\u6551\u573A\u5408\u62CD","\u7B49\u642D\u6863\u88AB\u63A7 \u2192 \u5168\u53F0\u9759\u9ED8 \u2192 \u98DE\u7247 \u2192 \u5408\u62CD","\u7AD9\u5728\u642D\u6863\u516D\u683C\u5185\u6551\u573A\u3002\u9759\u97F3\u7ED3\u675F\u65F6\u4F1A\u81EA\u52A8\u518D\u62CD\u4E00\u6B21\u3002","\u6551\u573A"],guardian:["\u8DF3\u7838\u5C01\u53E3","\u4E0A\u95E8\u50AC\u529E \u2192 \u666E\u653B\u8DF3\u7838 \u2192 \u67DC\u95E8 \u2192 \u88C1\u51B3","\u52A0\u901F\u540E\u8BB0\u5F97\u666E\u653B\uFF0C\u6C89\u9ED8\u6765\u81EA\u4E0B\u4E00\u6B21\u8DF3\u7838\u3002","\u6C89\u9ED8"],custodian:["\u51B2\u9635\u63A8\u4EBA","\u8DD1\u6EE1\u84C4\u52BF \u2192 \u8F66\u961F \u2192 \u518D\u8DD1\u52A8 \u2192 \u6EDA\u5237","\u6301\u7EED\u8DD1\u52A8\u4E5D\u683C\u3002\u5F00\u5927\u540E\u53EA\u9700\u8DD1\u56DB\u5206\u4E4B\u4E00\u7684\u8DDD\u79BB\u5C31\u80FD\u518D\u6B21\u51B2\u950B\u3002","\u51B2\u950B"]};function Mf(i,t,e,n,s,r=1,o="hero"){let a=s.health;return{id:i,side:t,kind:o,x:e,z:n,home:ne(e,n),d:ne(t==="ally"?1:-1,0),velocity:ne(0,0),max:a,hp:a*r,stats:s,hit:-10,stride:0,died:-1e3,attackT:0,root:0,stun:0,silence:0,slow:0,rate:0,immune:0,lastStop:-99,born:0,shield:0,shieldEnd:0,cleanUntil:0,haste:0,perks:{}}}function z1(){return{hurt:0,restored:0,blocked:0,knocks:0,moves:0,controls:0,acts:[0,0,0,0,0],events:0,badges:[],used:new Set,landed:new Set,damageBy:{},received:0,finished:!1}}var js=class extends ka{constructor(t,{mobileEnemy:e=!1,assist:n=!1,emit:s=()=>{}}={}){super(),this.id=t,this.h=globalThis.O99_ROSTER.heroes[t],this.t=0,this.mobileEnemy=e,this.assist=n,this.emit=s;let r=F1,o=this.p=Mf(0,"ally",-4,0,r(t),t==="mechanic"?.82:t==="custodian"?.74:1);this.everyone=[o],this.allies=[o],this.foes=[],this.walls=[];let a=(u,f,d,g=1,_="hero")=>{let m=_==="camp"?{health:650,armor:8,mr:8,attack:35,interval:1.1,range:2.8,speed:0}:r("stapler"),p=Mf(this.everyone.length,u,f,d,m,g,_);return this.everyone.push(p),(u==="ally"?this.allies:this.foes).push(p),p},l=(u,f,d)=>a("bot",u,f,d),c=(u,f,d)=>a("ally",u,f,d),h=(...u)=>this.walls.push(O1(...u));switch(t){case"printer":l(-.22,0,.8),l(5.18,-2.84),h(2.61,-2.26,.92,3);break;case"lecturer":l(.74,0),l(2.82,-1.81),l(4.62,2.33);break;case"stapler":l(1.4,0),l(4.09,.22),l(6.84,-.65);break;case"archer":l(2.32,0),l(2.61,2.14),l(4.14,-2.76),h(6.71,-2,.8,4);break;case"courier":o.x=-5,l(1.74,0),l(6.78,-2.13),a("bot",-4.87,-3.63,.8,"camp"),h(3.57,-3.66,2.92,.89);break;case"mechanic":o.x=-5.35,l(.18,.01),l(3.18,2.96),a("bot",-5.39,4.7,1,"camp");break;case"barista":o.x=-4.6,l(-.74,0),l(.32,.87),l(4.56,-.3);break;case"broadcaster":o.x=-4.93,c(-2.4,1.38,.54),l(-2.1,0),l(1.62,-2.42);break;case"guardian":o.x=-5.73,l(-.49,0),l(1.1,-2.11),l(.76,2.12);break;case"custodian":o.x=-10.26,l(2.26,.34),l(1.58,-2.58);break}o.art=t,o.home=Rt(o),this.mana=o.stats.mana,this.ready=[0,0,0,0,0],this.timer=[],this.serial=0,this.marks={},this.gauge=0,this.meter=0,this.stockTime=0,this.lastStrike=-100,this.aura=[],this.stats=z1(),this.dir=ne(0,0),this.goal=null,this.held=!1,this.aim=null,this.selected=null,this.active=null,this.note="",this.noteEnd=0,this.ended=!1,this.botNext=0,this.started=!1,this.startT=0,this.nextShot=0}get actor(){return this.id}entity(t){return this.everyone[t]}nearWall(t,e){return this.walls.some(n=>k1(t,n)<e)}get seconds(){return(this.t-this.startT)/Xt}get live(){return this.foes.filter(Ie)}get task(){return Fc[this.id]}info(t,e=1.25){this.note=t,this.noteEnd=this.t+Wt(e)}win(t){this.stats.badges.includes(t)||this.stats.badges.push(t),t===this.task[3]&&!this.stats.finished&&(this.stats.finished=!0,this.info("\u5B8C\u6210 \xB7 "+this.task[0],2),this.fx("win",.9,{a:Rt(this.p)}))}sound(t,e=this.p,n=.84,s=1){this.emit({name:t,volume:n,pitch:s,x:e.x,z:e.z,t:this.t})}flightId(t,e){return[this.p.id,this.t,t,e||0].join("/")}intercept(t){let e=(this.world||this).aura,n=e.findIndex(s=>s.flight===t&&s.to>this.t);n!==-1&&e.splice(n,1)}fx(t,e,n={}){let s={type:t,from:this.t,to:this.t+Wt(e),...n};return this.aura.push(s),this.stats.events++,s}float(t,e,n="bonus"){this.fx("text",.86,{a:Rt(t),target:t.id,text:e,kind:n})}after(t,e,n=null,s=this.t){let r=s+Wt(t);if(r<=this.t)return e();this.timer.push({n:r,actor:n,fn:e,id:this.serial++})}getCast(t){if(t===4)return this.jungle?{name:"\u60E9\u6212",cost:0,cd:75,wind:0}:{name:"\u95EA\u73B0",cost:0,cd:300,wind:0};let e=super.getCast(t);return t===0?e:{...this.h.skills[t],...e}}start(){this.started||(this.started=!0,this.startT=this.t,this.botNext=this.t+Wt(this.id==="broadcaster"?1.42:this.id==="custodian"?1.83:.56),this.nextShot=this.t+Wt(1.11))}free(t,e,n=0){return this.walls.every(s=>!Number.isFinite(yf(t,e,s.x-s.w*.5-n,s.x+s.w*.5+n,s.z-s.h*.5-n,s.z+s.h*.5+n)))}visible(t,e){return!!(t&&e&&this.free(t,e))}limit(t,e,n=.56,s=!1){let r=Cn(e.x,-Ha.w+n,Ha.w-n),o=Cn(e.z,-Ha.h+n,Ha.h-n),a=ne(r,o);if(s)return this.free(a,a,n)?a:null;let l=1;for(let c of this.walls){let h=yf(t,a,c.x-c.w/2-n,c.x+c.w/2+n,c.z-c.h/2-n,c.z+c.h/2+n);h<1/0&&(l=Math.min(l,Math.max(0,h-11e-5)))}return Dc(t,a,l)}closest(t,e,n=1/0,s="distance"){return e.filter(r=>Ie(r)&&St(t,r)<=n+Fi&&this.visible(t,r)).sort((r,o)=>(s==="life"?r.hp/r.max-o.hp/o.max:s==="status"?Number(Uc(o,this.t))-Number(Uc(r,this.t)):0)||St(r,t)-St(o,t)||r.id-o.id)[0]}auto(t=this.live,e=1/0){return this.selected&&Ie(this.selected)&&t.includes(this.selected)&&this.visible(this.p,this.selected)&&St(this.p,this.selected)<=e+Fi?this.selected:this.closest(this.p,t,e)}canWalk(t){return t.root<=this.t&&t.stun<=this.t&&!t.motion&&Ie(t)}status(t){return Ie(t)?t.stun>this.t?"\u7729\u6655":t.motion?.forced?"\u63A8\u79FB":t.root>this.t?"\u5B9A\u8EAB":t.silence>this.t?"\u6C89\u9ED8":t.slow>this.t?"\u51CF\u901F":wc(t,this.t)?"\u514D\u63A7":t.perks?.volt>this.t?"\u611F\u7535":t.perks?.file>this.t?"\u50AC\u529E":t.perks?.plate>this.t?"\u7834\u7532":t.perks?.ink>this.t?"\u6E17\u900F \xD7"+t.perks.inkN:t.perks?.heat>this.t?"\u70ED\u91CF \xD7"+t.perks.heatN:t.shieldEnd>this.t&&t.shield>0?"\u62A4\u76FE":t.immune>this.t?"\u4FDD\u62A4":"":"\u5012\u4E0B"}cancel(t,e="\u6253\u65AD",n="stun"){t===this.p&&(this.buffer=null,this.active&&this.active.slot===0&&["stun","forced"].includes(n)&&(this.ready[0]=this.t),this.active&&(n==="stun"||n==="forced"||n==="silence"&&this.active.slot>0||n==="root"&&this.active.moves)&&(this.recent=null,this.active=null,this.info(e),this.fx("deny",.31,{a:Rt(t)})),(n==="stun"||n==="silence"||n==="forced")&&((this.marks.show||n==="forced"&&this.marks.belt)&&(this.stopMode(),this.info("\u52A8\u4F5C\u4E2D\u65AD")),this.id==="courier"&&(this.combat.beats=this.combat.beats.filter(s=>s.type!=="thrust"))))}lock(t,e,n,s=0){if(!Ie(t))return 0;let r=this.t,o=r+Wt(n);if(wc(t,r))return 0;if(e==="slow")return t.rate=t.slow>r?Math.max(t.rate,s):s,t.slow=Math.max(t.slow,o),o-r;if(e!=="silence"){if(t.immune>r)return 0;r>=t.lastStop+Wt(.35)&&(t.startStop=r,t.controlEnd=r+Math.max(Wt(1.8),o-r));let a=t.controlEnd??t.startStop+Wt(1.8);if(o=Math.min(a,o),o<=r)return 0;t.lastStop=Math.max(t.lastStop,o),o===a&&(t.protectAt=o)}return(e==="forced"||e==="stun"||e==="root")&&rf(t,a=>this.free(a,a,t.radius||.56)),e!=="forced"&&(t[e]=Math.max(o,t[e])),this.cancel(t,"\u884C\u52A8\u4E2D\u65AD",e),Hr(t)||this.stats.controls++,o-r}harm(t,e,n="ad",s="\u666E\u653B",r=this.p){if(!Ie(t)||e<=0)return 0;let{p:o,id:a,stats:l,marks:c,t:h}=this,u=lf(t,n,n==="ap"?t.stats.mr:t.stats.armor,h),f=n==="true"?e:cf(t,e*100/(100+u),h);if(t.kind==="camp"&&r===o&&this.jungle&&n!=="true"&&(f*=1.3),ti(t)){let g=f;if(f=hf(t,f,h),t.shieldEnd>h&&t.shield>0){let _=Math.min(t.shield,f);t.shield-=_,f-=_}if(t===o&&(l.blocked+=g-f,l.received+=Math.min(f,t.hp)),f<=Fi)return this.fx("shield",.25,{a:Rt(t),d:t.d}),0}r===o&&!Hr(t)&&(l.hurt+=Math.min(t.hp,f),l.damageBy[s]=(l.damageBy[s]||0)+f,l.landed.add(s));let d=Math.min(t.hp,f);if(t.hp=Math.max(0,t.hp-f),t.hit=h,this.float(t,(n==="ap"?"\u2727":"")+Math.round(f),Hr(t)?"enemy":["\u7A7A\u6295\u52A0\u6025","\u6DB2\u538B\u7834\u62C6","\u6863\u6848\u88C1\u51B3","\u91CD\u578B\u88C5\u8BA2\u53F0"].includes(s)?"heavy":n),!Ie(t)){if(this.fx("out",.65,{a:Rt(t)}),t.died=h,t.motion=null,Hr(r)&&!Hr(t)&&(l.knocks++,this.sound("cut",t,.42)),t===o)return this.end("\u672C\u8F6E\u5012\u4E0B"),d;this.selected===t&&(this.selected=null),t.perks={},t.shield=0}return d}heal(t,e){if(!Ie(t))return 0;let n=Tc(t,e);return n<=0?0:(t.hp+=n,this.stats.restored+=n,this.fx("heal",.76,{a:Rt(t),target:t}),this.float(t,"+"+Math.round(n),"health"),n)}end(t){this.buffer=null,this.ended=!0,this.active=null,this.held=!1,this.dir=ne(0,0),this.goal=null,this.combat=Sc(),this.timer.length=0;for(let e of this.everyone)e.motion=null,e.perks={},e.shield=0,e.cleanUntil=0;this.info(t+" \xB7 \u91CD\u7EC3\u53EF\u6062\u590D\u72B6\u6001",10)}splitPath(t,e,n,s=.56){return this.limit(t,ht(t,e,n),s)}divide(t,e,n,s,r=null,o=!0,a="",l=null,c=null){if(!Ie(t))return;let h=c||ht(t,e,n),u=this.limit(t,h),f=Rt(t),d=St(h,u)>.01,g=Wt(s),_=g;o&&(_=this.lock(t,"forced",s),!_)||(_<g&&Object.assign(u,Dc(f,u,_/g)),t.motion={a:f,b:u,d:e,start:this.t,steps:_,crashed:d,forced:o,kind:a,along:l,final:r,seen:new Set})}moveUnit(t,e,n=!0){let s=Rt(t),r=St(s,e);if(r<=Fi){t.velocity=ne(0,0);return}t.velocity=vf(e,t),Object.assign(t,e),n&&(t.stride=1,t===this.p&&(this.stats.moves+=r,this.buildMomentum(s,e)))}walk(t,e,n){let s=Or(e),r=this.marks,o=1-(t.slow>this.t?t.rate:0);t.haste>this.t&&(o*=1.2),o*=uf(t,this.t),t===this.p&&(o*=this.speedBonus(s),!this.active&&!r.belt&&!r.show&&(t.d=s));let a=n*o/Xt,l=ht(t,s,a),c=this.limit(t,l);if(St(t,c)<a*.97){let h=this.limit(t,ne(l.x,t.z)),u=this.limit(t,ne(t.x,l.z)),f=St(t,h)>St(t,u)?h:u;St(t,f)>St(t,c)&&Object.assign(c,f)}this.moveUnit(t,c)}progressMotion(t){let e=t.motion;if(!e||!Ie(t))return;let n=Cn((this.t-e.start)/e.steps,0,1),s=Rt(t),r=Dc(e.a,e.b,n);this.moveUnit(t,r,!e.forced),e.effect?this.advanceSlide(t,s,e,n>=1):e.along&&e.along(t,s,e),t.motion===e&&n>=1&&(t.motion=null,e.final?.(t,e.crashed))}cooldown(t){return this.reCast(t)?0:Math.max(0,(this.ready[t]-this.t)/Xt)}aimInfo(t,e=null){let{p:n,id:s}=this,[r,o]=this.shape(t),a=r==="camp",l=a?this.foes.filter(u=>u.kind==="camp"):this.live,c=null,h="";if(r==="pick"&&(l=l.filter(u=>!this.structure(u)&&(s!=="guardian"||ti(u)))),a||r==="aa"||r==="pick"){if(e?.target!=null){let u=this.entity(e.target);!Ie(u)||!l.includes(u)||St(n,u)>o+Fi||!this.visible(n,u)?h="\u76EE\u6807\u8D85\u8DDD\u6216\u4E0D\u53EF\u9009":c=u}else e?c=l.filter(u=>Ie(u)&&St(n,u)<=o+Fi&&this.visible(n,u)).sort((u,f)=>St(e,u)-St(e,f))[0]:r==="pick"?c=this.auto(l.filter(ti),o)||this.auto(l,o):c=this.auto(l,o);!c&&!h&&(h=a?"\u9760\u8FD1\u91CE\u602A\u624D\u80FD\u60E9\u6212":"\u9700\u8981\u9760\u8FD1\u53EF\u89C1\u76EE\u6807")}else r!=="self"&&(c=this.auto(l.filter(ti))||this.auto(l));return this.intent(t,e,c,h)}request(t,e,n=!1){let{id:s,t:r,p:o,marks:a}=this,l=d=>(n||this.info(d,.94),!1);if(!Number.isInteger(t)||t<0||t>4||this.ended||!Ie(o))return!1;let c=bc(s,t);if((o.stun>r||o.motion?.forced)&&!c)return l("\u6682\u65F6\u65E0\u6CD5\u884C\u52A8");if(o.silence>r&&t>0&&!c)return l("\u6C89\u9ED8\u4E2D");if(t===3&&(a.belt||a.show))return this.stopMode(),this.held=!1,this.goal=null,!0;if(this.active||o.motion&&!(c&&o.motion.forced)||a.show||this.combat.lockUntil>r&&t!==4&&!(c&&Uc(o,r))){let d=Math.max(this.active?.until||0,this.combat.lockUntil,o.motion?o.motion.start+o.motion.steps:0);return!n&&t>0&&t<4&&!a.show&&d>=r&&d<=r+(this.active?.slot===0?12:5)&&t!==this.active?.slot?(this.buffer={slot:t,aim:e&&{x:e.x,z:e.z,target:e.target},until:d+4},!0):l(a.show?"\u79FB\u52A8\u8F6C\u5411\uFF0C\u518D\u6309\u5927\u62DB\u505C\u673A":"\u7B49\u5F53\u524D\u52A8\u4F5C\u5B8C\u6210")}if(this.cooldown(t)>0)return l("\u8FD8\u9700 "+this.cooldown(t).toFixed(1)+" \u79D2");let h=this.aimInfo(t,e),u=this.getCast(t),f=h.rec;return h.reason?l(h.reason):(h.moves=h.type==="blink"||Mc(s,t),h.moves&&o.root>r&&!c&&h.type!=="self"?l("\u5B9A\u8EAB\u4E2D\uFF0C\u6682\u65F6\u4E0D\u80FD\u79FB\u52A8"):!f&&this.mana<u.cost?l("\u6CD5\u529B\u4E0D\u8DB3\uFF0C\u91CD\u7EC3\u53EF\u8865\u6EE1"):(this.buffer=null,this.start(),this.stats.acts[t]++,this.stats.used.add(B1[t]),t>0&&(this.noteEnd=0,this.goal=null),t===4&&a.belt&&this.stopMode(),f||(this.mana-=u.cost,this.ready[t]=r+Wt(this.assist&&t>0?Math.min(3.3,u.cd):u.cd)),this.prepare(h,u),o.d=h.d,this.recent=h,this.active=h,this.sound(nf(s,t,f),o,[.42,.72,.72,.91,.71][t],t===0?.93+.044*(this.stats.acts[t]%4):t===4?1.42:1),this.after((h.until-r)/Xt,()=>{this.active!==h||!Ie(o)||(this.active=null,this.finish(h))},o),!0))}finish(t){let{p:e,id:n,t:s,marks:r}=this,{slot:o,target:a,b:l,name:c}=t;if(o===0)return!Ie(a)||!this.visible(e,a)||St(e,a)>this.attackRange()+Fi?void 0:this.attack(e,a);if(o===4){this.jungle&&Ie(a)?(this.harm(a,720,"true","\u60E9\u6212"),this.heal(e,100),this.fx("break",.32,{a:Rt(a),d:t.d})):this.jungle||(this.fx("flash",.37,{a:Rt(e),b:l}),this.moveUnit(e,l,!1),this.sound("bulb",l));return}return super.finish(t)}cleanup(){let{marks:t,p:e,id:n,t:s}=this;this.aura=this.aura.filter(r=>r.to>s);for(let r of this.everyone)r.protectAt===s&&(r.immune=s+Wt(.75),r.protectAt=0),ti(r)&&r.shieldEnd<=s&&(r.shield=0),r.stride=Math.max(0,r.stride-.2),r.velocity=ne(0,0);this.expire()}foeActs(){let{p:t,t:e,id:n,marks:s}=this;if(e>=this.botNext){let r=this.allies[1],o=this.foes.find(a=>ti(a)&&Ie(a));n==="broadcaster"&&o&&Ie(r)?(this.lock(r,"stun",1.57),this.sound("lock",r,.92),this.fx("bind",.44,{a:Rt(o),b:Rt(r)}),this.info("\u642D\u6863\u88AB\u9501 \xB7 \u73B0\u5728\u89E3\u63A7",1.51),this.botNext=e+Wt(7.7)):n==="mechanic"&&o?(this.lock(t,"slow",1.6,.34),this.botNext=e+Wt(6)):n==="guardian"&&o?(o.stun<=e&&St(o,t)<=10&&this.visible(o,t)&&(this.fx("foe",.28,{a:Rt(o),b:Rt(t)}),this.sound("gear",o,.34,.78),this.after(.17,()=>this.harm(t,110,"ad","\u966A\u7EC3\u76F4\u51FB",o),o)),this.botNext=e+Wt(.73)):this.botNext=e+Wt(3)}if(e>=this.nextShot&&this.mobileEnemy){let r=this.closest(t,this.live.filter(ti),10);if(r&&r.stun<=e){let o=this.closest(r,this.allies,10);o&&(this.fx("foe",.3,{a:Rt(r),b:Rt(o)}),this.after(.18,()=>this.harm(o,58,"ad","\u966A\u7EC3\u53CD\u51FB",r),r))}this.nextShot=e+Wt(1.36)}for(let r of this.allies.slice(1)){if(!Ie(r)||r.stun>e||r.attackT>e||r.motion)continue;let o=this.closest(r,this.live,10);o&&(r.attackT=e+Wt(1.31),r.d=De(r,o),this.after(.16,()=>{Ie(o)&&r.stun<=this.t&&this.visible(r,o)&&St(r,o)<=10&&this.attack(r,o)},r))}for(let r of this.live.filter(o=>o.kind==="camp"))r.attackT>e||St(r,t)>r.stats.range||r.hp>=r.max||(r.attackT=e+Wt(r.stats.interval),this.harm(t,r.stats.attack,"ad","\u7EB8\u5806",r))}advance(){if(this.ended)return;this.t++;let{t,p:e,id:n,marks:s}=this;if(this.cleanup(),!this.started)return;let r=Math.hypot(this.dir.x,this.dir.z);if(this.goal&&St(this.goal,e)<.23&&(this.goal=null),s.show&&(r>.01||this.goal))this.steer(r>.01?this.dir:De(e,this.goal)),this.goal=null;else if((r>.01||this.goal)&&this.canWalk(e)&&(!this.active||n==="custodian"&&this.active.slot===0)&&!s.belt&&!s.show&&t>=this.combat.lockUntil){let l=r>.01?Or(this.dir):De(e,this.goal),c=Rt(e);this.walk(e,l,this.self.speed*(r?Math.min(1,r):1)),this.goal&&St(c,e)<.01&&(this.goal=null)}if(this.mobileEnemy){for(let l of this.live)if(ti(l)&&this.canWalk(l)){let c=this.seconds*1.79+l.id*2.43,h=(l.id%2?1:-1)*Math.sin(c),u=ne(l.home.x+.962*Math.cos(c),l.home.z+2.18*h);St(u,l)>.14&&this.walk(l,vf(u,l),3.37)}}for(let l of this.everyone)l.motion&&this.progressMotion(l);this.persistent(),this.pulse();let o=[],a=[];for(let l of this.timer)(l.n<=t?o:a).push(l);this.timer=a;for(let l of o){if(this.ended)break;(!l.actor||Ie(l.actor))&&l.fn()}if(!this.ended&&(this.foeActs(),!this.ended)){if(this.buffer){let{slot:l,aim:c,until:h}=this.buffer;t>h||!Ie(e)?this.buffer=null:!e.motion&&!this.active&&t>=this.combat.lockUntil&&(this.buffer=null,this.request(l,c))}this.held&&!this.buffer&&this.request(0,null,!0),this.assist?this.mana=this.self.mana:this.mana=Math.min(this.self.mana,this.mana+4/Xt),e.hp>0&&(e.hp+=Tc(e,2/Xt)),!this.live.some(ti)&&!e.motion&&!this.active&&!this.ended&&!s.show&&this.t-this.foes.filter(ti).reduce((l,c)=>Math.max(l,c.died),0)>38&&this.end("\u5DF2\u6E05\u573A")}}snapshot(){let{id:t,t:e,p:n,stats:s,marks:r}=this;return{id:t,t:e,hp:n.hp,mp:this.mana,point:Rt(n),foes:this.foes.map(o=>[o.hp,o.x,o.z,this.status(o)]),friends:this.allies.slice(1).map(o=>[o.hp,o.x,o.z,this.status(o)]),marks:Object.keys(r).filter(o=>r[o]),gauge:this.gauge,state:this.label(),active:this.active?.name,stats:{...s,landed:[...s.landed],used:[...s.used]},note:this.note,ended:this.ended}}};var V1={printer:["lecturer","archer"],lecturer:["mechanic","courier","stapler"],stapler:["guardian","mechanic","lecturer"],archer:["custodian","courier","printer"],courier:["archer","guardian",null],mechanic:["stapler","courier",null],barista:["stapler","guardian","lecturer"],broadcaster:["archer","lecturer","mechanic"],guardian:["stapler","courier","archer"],custodian:["stapler","courier","mechanic"]},kc=new Map;function H1(i,t){if(kc.has(i))return kc.get(i);let e=t.reduce((h,u)=>h+u.geometry.attributes.position.count,0),n=t.reduce((h,u)=>h+u.geometry.index.count,0),s=new _n;for(let[h,u]of Object.entries(t[0].geometry.attributes)){let f=new u.array.constructor(e*u.itemSize);s.setAttribute(h,new Ae(f,u.itemSize,u.normalized))}let r=e>65535?new Uint32Array(n):new Uint16Array(n),o=new Uint8Array(e*4),a=new Uint8Array(e*4),l=0,c=0;for(let[h,u]of t.entries()){let f=u.geometry;for(let[g,_]of Object.entries(f.attributes))s.attributes[g].array.set(_.array,c*_.itemSize);for(let g=0;g<f.index.count;g++)r[l++]=c+f.index.array[g];let d=c+f.attributes.position.count;for(let g=c;g<d;g++)o[4*g]=h,a[4*g]=255;c=d}return s.setIndex(new Ae(r,1)),s.setAttribute("skinIndex",new Us(o,4)),s.setAttribute("skinWeight",new Us(a,4,!0)),kc.set(i,s),s}async function G1(i){if(!i)return null;let t=await $s(i,!0),e=[];t.root.traverse(r=>{r.isMesh&&e.push(r)});let n=new yr(H1(i,e),e[0].material);for(let r of e)r.visible=!1;let s=new Mr(e,e.map(()=>new re));return n.bind(s,new re),n.frustumCulled=!1,t.root.add(n),t.free=()=>{t.root.removeFromParent(),s.dispose()},t}async function Wa(i){return Promise.all(V1[i].map(G1))}var{sin:ki,cos:W1,atan2:X1,PI:Ga}=Math;function Oc(i,t,e,n,s){let{t:r}=t,o=.35*e.id,a=r/Xt,l=e.side==="ally",c=e.hp?0:pe((r-e.died)/14),h=pe(1-(r-e.hit)/8),u=e.stun>r,f=u||e.root>r?0:e.stride,d=l&&t.foes.find(v=>v.hp&&v.kind==="hero")||t.p,g=t.aura.find(v=>v.a&&v.b&&St(v.a,e)<.45&&(l?v.type==="strike"&&v.style==="friend":["foe","bind","incoming"].includes(v.type))),_=g?pe((r-g.from)/(g.to-g.from)):0,m=g?.type==="incoming"?_:g?ki(_*Ga):0,p=e.motion?ki(Ga*pe((r-e.motion.start)/e.motion.steps)):0,y=e.motion&&!e.motion.forced?e.motion.d:De(e,g?.b||d,e.d),M=Va(),b=X1(-y.x,-y.z);u||(n.face=n.face===void 0?b:n.face+.45*Ys(n.face,b)),M.x=e.x,M.z=e.z,M.size=(n.id==="guardian"?.69:n.id==="custodian"?.711:.792)*(1-.805*c*c),M.y=.031+.22*p+.39*c,e.liftUntil>r&&(M.y+=.83*ki(Ga*pe((e.liftUntil-r)/(e.liftTicks||14)))),M.yaw=n.face??b,M.look=.15-.42*h+.14*m,M.run=f,M.down=.32*h+.52*c+.15*u,M.roll=.036*ki(a*3.1+o)+.09*h+.31*u+.22*p+1.28*c,M.lean=.13+.34*f-.78*h+.39*m+.46*p,M.knee=.41*p+.45*c,M.twist=.23*m+.18*h,M.left=.49+.48*m,M.right=.55+.76*m,n.id==="guardian"&&(M.left=M.right=.82,M.open=.38*m,M.pan=.11),n.id==="stapler"&&(M.left=.94,M.right=1.11-.23*m,M.fire=m,M.prop=.17*m),n.id==="printer"&&(M.left=M.right=1.24,M.lift=.22+.41*m),n.id==="courier"&&(M.lean+=.33*p,M.twist+=.6*m,M.left=.74+.81*f),n.id==="archer"&&(M.left=.68+.35*m,M.lift=.28+.3*m,M.rBend=.31*m),n.id==="lecturer"&&(M.lift=.33+.58*m,M.pan=-.19+.18*ki(2*a+o)),n.id==="mechanic"&&(M.toolRoll=.62*m,M.fill=2),n.id==="custodian"&&(M.plow=.38*m,M.pan=ki(a*3.12+o)*.071),n.pose(M,a+o);let I=l?be:Mn,x=t.selected===e||t.preferred===e;if(i.shadow(e.x,e.z,1.88,1.28,.54*(1-c)),x&&i.halo(e.x,.87,e.z+.06,3.11,2.6,I,.28*(1-c)),h>0&&(i.halo(e.x,1.14,e.z+.21,2.06,2.51,16756595,h*.55),i.halo(e.x+.17,1.44,e.z+.39,1.88,1.12,Zt,.54*h,1,.3)),u)for(let v=0;v<3;v++){let R=a*5+v*2*Ga/3;i.glow(e.x+.5*ki(R),2.47,e.z+.48*W1(R),.157,.157,.157,vt,R,1,R)}!s&&m>.01&&i.halo(e.x+.65*y.x,1.26,e.z+.65*y.z,1.4,1.3,I,.36*m)}function bf(i,t,e,n,s){if(n){n.root.visible=e.hp>0||t.t-e.died<14,n.root.visible&&Oc(i,t,e,n,s);return}let r=e.hp?1:1-pe((t.t-e.died)/14);if(r<.05)return;let o=pe(1-(t.t-e.hit)/9);i.shadow(e.x,e.z,1.56,1.09,.44);for(let a=0;a<6;a++){let l=.073*ki(a*7)+o*(a%2?.116:-.125);i.box(e.x+l,r*(.126+a*.189),e.z,1.13,.183*r,.83,a%2?9197634:16768137,a*.043),i.glow(e.x+l,r*(.139+a*.189),e.z+.407,.91,.074*r,.066,a%2?16760182:Zt)}i.box(e.x,r*.839,e.z,.19,.73*r,.958,7820099)}var Bc=new Map,q1=i=>Math.max(0,Math.min(1,i)),Pn=(i,t,e)=>{let n=q1((e-i)/(t-i));return n*n*(3-2*n)};function Y1(i,t){let e=i+"/"+t;if(Bc.has(e))return Bc.get(e);let n=512,s=288,r=new Uint8Array(n*s*4),{sin:o,cos:a,abs:l,min:c,max:h,exp:u,floor:f,sqrt:d}=Math,g=i/6.87,_=t/5.45,m=[],p=77,y=()=>(p=Math.imul(1664525,p)+1013904223>>>0,p/4294967296);for(let I of[-1,1]){for(let x of[-.84,.7])for(let v=0;v<60;v++){let R=i*I-I*y()*.9+.51*y(),w=x*t+y()*1.72-1.26;m.push([R,w,.12+.61*y(),.09+.27*y(),.027+.134*y()])}for(let x=0;x<46;x++){let v=I*(.73*i+1.65*y()-.77)+.48,R=t-y()*1.26+.125;m.push([v,R,.24+.44*y(),.17+.33*y(),.056+.124*y()])}}let M=new Float32Array(n*s);for(let[I,x,v,R,w]of m){let E=(I/i+1)*n/2,k=(x/t+1)*s/2,F=v*n/(i*2),O=R*s/(t*2);for(let T=h(0,f(k-O));T<=c(s-1,k+O);T++)for(let D=h(0,f(E-F));D<=c(n-1,E+F);D++){let N=(D-E)/F,U=(T-k)/O;M[T*n+D]+=w*(1-Pn(.49,1,N*N+U*U+N*U*.68))}}for(let I=0;I<s;I++)for(let x=0;x<n;x++){let v=i*(2*(x+.5)/n-1),R=t*(2*(I+.5)/s-1),w=i-l(v),E=t-l(R),k=c(w,E),F=v/g,O=R/_,T=F*.76+O*.65,N=.006*(o(v*1.68+R*1.88)+a(R*3.35-v)+o(R*4.81+v*3.27)),U=.36*u(-k*5.18)+.18*u(-k*1.34),L=1-Pn(.47,2.21,k),B=c(.44,M[I*n+x]),W=Pn(-6.5,-2.9,T)*(1-Pn(.18,3.82,T)),q=.27*(1-Pn(-5.42,-4.98,T))+.135*(1-Pn(-4.65,-4.41,T))+.17*(Pn(4.11,4.34,T)-Pn(5.22,5.47,T))+.25*Pn(5.84,6.18,T),Q=(1-Pn(.025,.205,l(T+4.102)))*Pn(.15,2.13,l(O)),rt=.083*u(-.11*(O*O+F*F)),Tt=u(-.58*(O+5.71)**2)*(.13+.94*u(-1.08*(l(F)-2.14)**2)),Y=u(-.83*(w*w+(l(O)-3.39)**2)),K=(Tt+Y*.73)*.63,et=1.01-rt*.47+N-U-B-.14*L-q-.073*Q,wt=.16*Pn(-.2,4.9,F-O),Et=(x+I*n)*4;for(let[Kt,Fe]of[et+.39*W+K*1.66-.081,et+.17*W+K*.67+wt*.53,et+.039*W+K*.14+wt].entries())r[Et+Kt]=Math.round(126*h(.112,c(2.02,Fe)));r[Et+3]=255}let b=new Ji(r,n,s);return b.flipY=!1,b.minFilter=kl,b.magFilter=xn,b.generateMipmaps=!0,b.needsUpdate=!0,Bc.set(e,b),b}function Sf(i,t){let e=new sn({color:14871807,flatShading:!0}),n=Y1(i,t);return e.customProgramCacheKey=()=>`terrace/${i}/${t}`,e.onBeforeCompile=s=>{s.uniforms.lightField={value:n},s.vertexShader=`varying vec2 terracePos;
`+s.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   terracePos=(instanceMatrix*vec4(position,1.)).xz/vec2(${(2*i).toFixed(3)},${(2*t).toFixed(3)})+.5;`),s.fragmentShader=`varying vec2 terracePos;uniform sampler2D lightField;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
   outgoingLight*=texture2D(lightField,terracePos).rgb*2.02381;
   #include <opaque_fragment>`)},e}var wf={printer:[15290477,9778781,16762731],lecturer:[8809450,6045849,10151935],stapler:[16090163,10442279,16771988],archer:[7322171,4354133,13565856],courier:[1685419,1274756,16760480],mechanic:[15168562,9782565,16771992],barista:[16020104,11683940,16768923],broadcaster:[13005276,6370686,16763505],guardian:[4292327,2641555,10609919],custodian:[2136728,1599347,10682335]},Xa=new en(1,1,1);function qa(i,t=!1){let e=new qn(16771261,2.34),n=new qn(15006463,1.43);return e.position.set(-5,9,3.3),n.position.set(3.8,5,-8),i.add(new ji(16775413,10660050,1.65),e,n),e}function Ya(i,{half:t=6.87,depth:e=5.45,wide:n=!1}={}){let s=new sn({flatShading:!0}),r=new fn({toneMapped:!1}),o=new Xe(Xa,s,6e3),a=new Xe(Xa,r,5e3),l=new Xe(Xa,s,5e3);for(let A of[o,a,l])A.count=0,A.frustumCulled=!1,i.add(A);let c=new _e,h=new Pt,u=[],f=95042,d=()=>(f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296),g=A=>A[Math.floor(d()*A.length)],_=3492199,m=6717591,p=2373972,y=16772543,M=15969360,b=14838128;function I(A,it,tt,lt,ot,Ot,pt,Dt,Jt=0,ue=0,P=0){if(A.count>=A.instanceMatrix.count)throw Error("Garden instance pool too small");c.position.set(it,tt,lt),c.rotation.set(P,Jt,ue,"YXZ"),c.scale.set(ot,Ot,pt),c.updateMatrix(),A.setMatrixAt(A.count,c.matrix),A.setColorAt(A.count,h.set(Dt)),A.count++}let x=(...A)=>I(o,...A),v=(...A)=>I(a,...A),R=(...A)=>I(l,...A);function w(A,...it){let tt=o.count;x(...it),u.push([tt,A])}x(0,-.539,0,(t+1.7)*2,.83,(e+1.26)*2,p);let E=Sf(t,e),k=new Xe(Xa,E,n?420:248);k.frustumCulled=!1,k.count=0,k.receiveShadow=!0;let F=n?1.34:1.032,O=n?1.04:.866,T=Math.ceil((t+.22)/F),D=Math.ceil((e+.2)/O),N=new Pt(1388112),U=new Pt(3232373),L=new Pt(6586791),B=new Pt(2111573),W=t/T,q=e/D;for(let A=-T;A<T;A++)for(let it=-D;it<D;it++){let tt=(A+.5)*W,lt=(it+.5)*q,ot=tt/t,Ot=lt/e,pt=1-Math.min(1,Math.max(0,1-(1-Math.max(Math.abs(ot),Math.abs(Ot)))*5))*.33,Dt=Math.sin(.69*lt-.43*tt+.42)*.55+.57;h.copy(B).lerp(U,Math.min(1,(1-Ot)*.48+.1)).lerp(L,.085+.05*d()),Dt>.93&&Ot<.35&&h.lerp(L,.056),h.multiplyScalar(1.03-.24*ot*ot-.17*Ot*Ot),(Math.abs(Ot)>.83||Math.abs(ot)>.845)&&h.lerp(N,.33),h.multiplyScalar((.969+.051*d())*pt),I(k,tt,-.085,lt,W-.0011,.166,q-.0011,h)}i.add(k);for(let A of[-1,1]){let it=A*e;x(0,-.04,it,t*2+.32,.158,.21,_);for(let tt=0;tt<10;tt++){let lt=(tt-4.5)*.2*t;x(lt,.102,it+A*.19,t*.197,.227,.465,5403275),x(lt,.232,it+A*.186,t*.197,.093,.487,8360348),(tt===1||tt===8||tt===4||tt===5)&&(x(lt,.126,it-A*.06,.47,.129,.129,3557724),v(lt,.134,it-A*.136,.297,.079,.052,16762242))}for(let tt=-4;tt<=4;tt++){let lt=tt*e/4.48;x(A*t,.057,lt,.315,.22,e*.22,_),x(A*t,.184,lt,.328,.05,e*.22,m),tt%2===0&&v(A*(t-.176),.095,lt,.046,.08,.37,16766078)}}function Q(A,it,tt,lt,ot=.47){x(A,ot*.42,it,tt,.87*ot,lt,3228765),x(A,ot*.82,it,tt+.04,.095,lt+.04,9925197),x(A,ot,it,tt+.049,.113,lt+.061,12168333),x(A,ot+.067,it,tt-.091,.035,lt-.078,6309169);let Ot=Math.max(2,Math.floor(tt/.29)),pt=Math.max(2,Math.floor(lt/.29));for(let Dt=0;Dt<Ot;Dt++)for(let Jt=0;Jt<pt;Jt++){let P=A+.064*Math.round((Dt-(Ot-1)/2)*4.5),S=it+.064*Math.round((Jt-(pt-1)/2)*4.5),G=2+Math.floor(d()*4),$=ot+.084+.064*G,st=g([2057570,3300690,3111271,4030818,4818020]);x(P,$-G*.064*.5,S,4*.064,G*.064,4*.064,st);let j=(Dt+Jt)%2?1:-1;if(x(P+.064*.5*j,$+.064,S+.064*.5,.064*3,.064*2,.064*3,g([6989907,8105313,5086567])),R(P-1.5*.064*j,$+.5*.064,S-.064*.5,.064,1*.064,.064*3,9747553),(Dt+2*Jt)%4===1){let Ut=g([16759891,16768161,b,14113894]);x(P,$+.064*2.5,S,3*.064,.064,2*.064,Ut),R(P,$+.064*3.5,S,.064,.064,.064,16766336)}}}function rt(A,it,tt,lt=!1){let ot=lt?[9389122,12341825,14513215,15309384,16760157]:[1855833,2189151,3375710,6398799,10274915],Ot=.128,pt=(Dt,Jt,ue,P,S,G,$,st=!1)=>(st?R:x)(A+Ot*Dt,tt+Ot*Jt,it+Ot*ue,Ot*P,Ot*S,Ot*G,$);x(A,tt*.517,it,.256,tt*1.12,.256,5916733);for(let Dt of[-1,1])for(let Jt=0;Jt<3;Jt++)pt(Dt*(Jt+1),Jt-1,0,2,2,2,8412229);for(let[Dt,Jt,ue,P]of[[0,1,0,9],[-4,2,0,6],[3,3,1,7],[-1,4,-3,8],[0,5,3,8],[1,6,-1,7],[-2,7,1,5]]){pt(Dt,Jt,ue,P,3,P,ot[Jt%2]),pt(Dt,Jt+2.5,ue,P,2,P,ot[2+Jt%2]),pt(Dt+.5,Jt+4,ue-.5,P-1,1,P-1,ot[3+Jt%2]);let S=Math.floor((P-3)*.5);for(let G=0;G<3;G++){let $=Math.round((d()-.5)*S*2),st=Math.round((d()-.5)*S*2);pt(Dt+$,Jt+5,ue+st,2,1,2,ot[4],!0)}}}function xt(A,it){x(A,.98,it,.142,1.92,.142,p),x(A,.44,it,.258,.88,.258,_),x(A,1.86,it,.396,.208,.396,12031333),v(A,2.101,it,.267,.36,.267,y),x(A,2.345,it,.408,.117,.41,3163230),x(A,2.454,it,.209,.119,.207,M)}function Tt(A,it){x(A,.622,it,1.29,.97,.74,8492706),x(A,1.144,it,1.33,.138,.8,11975860),x(A,.726,it+.379,.95,.58,.068,p);for(let tt=0;tt<5;tt++)x(A,.494+tt*.113,it+.428,.92,.048,.054,5267578);R(A+.531,.774,it+.423,.083,.151,.034,16235627)}function Y(A,it){x(A,.474,it,2.64,.99,1.05,10380873),x(A,.9,it,2.83,.136,1.33,14925187);for(let tt=0;tt<10;tt++)R(A+(tt-4.5)*.255,.492,it+.55,.048,.666,.067,15445866);for(let tt of[-1,1])x(A+tt*1.21,1.48,it,.081,1.67,.133,p),x(A+tt*1.21,2.1,it,.206,.216,.206,M);for(let tt=0;tt<7;tt++){let lt=A+(tt-3)*.422;for(let ot=0;ot<4;ot++){let Ot=[lt,2.448-.085*ot,it-.61+.404*ot,.422,.192,.404];tt%2?x(...Ot,y):w(0,...Ot,15295842)}tt%2?x(lt,2.05,it+.79,.42,.219,.12,y):w(1,lt,2.05,it+.79,.42,.219,.12,10571089),v(lt,1.93,it+.62,.105,.119,.105,16771217)}x(A-.563,1.156,it,.66,.33,.7,3162713);for(let tt=0;tt<4;tt++)x(A-.563,1.251+tt*.068,it,.56,.04,.406,y,-tt*.051);for(let tt=0;tt<3;tt++){let lt=A+.15+tt*.3;w(0,lt,1.165,it+.18,.206,.307,.206,b),x(lt,1.323,it+.18,.233,.061,.242,y),R(lt,1.4,it+.13,.044,.143,.042,10771011)}}function K(A,it){x(A,.91,it,1.94,1.12,.22,p),x(A,1.484,it,2.04,.088,.26,M),x(A,.345,it,2,.072,.26,10190173);for(let tt of[-1,1]){x(A+.76*tt,.795,it-.08,.079,1.56,.098,_);let lt=A+.256*tt;for(let ot=0;ot<5;ot++)for(let Ot=0;Ot<3;Ot++)["111","101","111","001","111"][ot][Ot]==="1"&&v(lt+(Ot-1)*.124,1.18-ot*.148,it+.12,.118,.134,.033,y);v(A+tt*.726,.884,it+.13,.203,.036,.062,16750424)}}let et=-e-.57;x(0,-.14,et-.74,2*t+3.8,.38,2.17,5399670);for(let A of[-1,1]){x(A*(t+.96),-.23,0,1.85,.474,e*2+2.71,5530491);for(let it=0;it<4;it++){let tt=(it-1.49)*e*.559;Q(A*(t+.623),tt,.845,e*.49,.38)}for(let it of[-1,1]){let tt=it*e*.622;xt(A*(t+.171),tt),rt(A*(t+.98),it*(e-.68),1.13,it*A<0),it===1&&Q(t*A*.73,e+.53,2.35,.87,.41)}if(Q(A*(t*.548),et,2.48,.863,.44),rt(A*(t*.72),et-.35,1.332,A===1),xt(A*(t*.309),et),n)for(let it of[.19,.462,.89])Tt(t*it*A,et-.21),Q(A*t*it,e+.63,2.21,.91,.42);n||Tt(A*t*.205,et-.21),n||rt(A*(t-.21),e+.85,.35,A<0)}Y(-t*.642,et-.83),K(0,et-.19);for(let A=-8;A<=8;A++){let it=A*t/8;x(it,.572,et-1.3,.075,1.1,.076,p),x(it,1.138,et-1.3,t*.129,.078,.13,9533021),(A+8)%2===0&&v(it,1.225,et-1.3,.166,.13,.157,M)}for(let A=0;A<41;A++){let it=(A-20)*1.419,tt=et-3.54-d()*10,lt=-1.6+d()*5.4,ot=1.45+d()*.91,Ot=g([6848929,8559288,8099500,5402258,10329264]);v(it,lt-6,tt,ot,12,1.3,Ot),v(it,lt+.071,tt,ot+.145,.142,1.42,12629683),v(it-ot*.26,lt+.397,tt,.644,.59,.644,10465208);for(let pt=0;pt<7;pt++)v(it,lt-.391-pt*.514,tt+.669,ot*.87,.234,.046,g([6716830,6518169,7440808])),d()>.55&&v(it+ot*(d()-.5)*.652,lt-.391-pt*.514,tt+.705,.301,.214,.044,16768673)}v(0,1,-30,119,51,.5,9615558),v(0,-2.66,0,80,.27,70,4413560);let wt=[o,a,l,k];for(let A of wt)A.instanceMatrix.needsUpdate=!0,A.instanceColor.needsUpdate=!0,A.computeBoundingSphere(),A.frustumCulled=!0;o.castShadow=!1,o.receiveShadow=!0;let Et="",Kt=new cn;Kt.add(...wt),i.add(Kt);function Fe(A,it,tt=!1){let lt=A+"/"+it+"/"+tt;if(Et===lt)return;Et=lt;let ot=wf[A]||wf.printer;for(let[Ot,pt]of u)o.setColorAt(Ot,h.set(ot[pt]));o.instanceColor.needsUpdate=!0,l.visible=!it}return{update:Fe,group:Kt,counts:wt.map(A=>A.count)}}var{sin:Pe,cos:Oi,PI:Mi}=Math;function Za(i,t=!1){let{halo:e,floor:n,box:s,glow:r}=i;function o(F,O,T,D,N=1){if(!(T<=0||T>=1))for(let U=0;U<(t?6:15);U++){let L=U*2.403,B=pe(T*(.92+.18*(U%3))),W=(1-B)*.219+.042,q=N*(.74+(1-(1-B)**2)*(.71+.38*(U%4))),Q=F+Oi(L)*q,rt=O+Pe(L)*q,xt=.122+N*(3.14+.68*(U%5))*B*(1-B);B<1&&s(Q,xt,rt,W*1.32,W*.22,W*1.72,U%4===0?D:U%4===1?vt:Zt,L,1,B*6.24+U)}}function a(F,O,T,D,N,U=1){let L=1-D;if(!(D<=0||D>=1)){n(F,T,O,U*(3.27+1.88*D),U*(3.27+1.72*D),N,.42*L),e(F,T+.47,O+.47,3.14*U,2.61*U,vt,.72*L*L);for(let B of[-1,1])for(let W of[-1,1]){let q=U*(.94+.51*D);e(F+q*W,T+.27,O+q*B,1.28*L,1.28*L,16748901,.56*L,1)}o(F,O,D,N,U)}}function l(F,O,T,D,N){if(D<=.03)return;let U=(L,B,W,q,Q,rt,xt,Tt=0)=>s(F+L*D,T+B*D,O+W*D,q*D,Q*D,rt*D,xt,Tt);U(0,0,0,2.682,.32,2.682,9315403),U(0,-.123,0,2.751,.11,2.751,16760134),U(0,-.208,0,2.711,.072,2.711,16405635),U(0,.177,0,2.733,.103,2.733,vt),U(0,.272,0,2.57,.158,2.57,N),U(0,.351,0,2.371,.064,2.371,7413558),U(0,.393,0,2.245,.049,2.245,10695243),U(0,.433,0,1.49,.082,1.39,12267339),U(0,.444,0,1.74,.07,1.04,12332875);for(let L of[-1,1])U(.43*L,.46,.441,.381,.098,.49,15758702);for(let L of[-1,1]){U(.561*L,.65,0,.22,.61,.48,16233539),U(.561*L,.563,0,.391,.124,.626,vt),U(0,-.01,L*1.35,1.32,.114,.041,6692676);for(let B of[-1,1])U(L*1.184,.014,B*1.26,.251,.302,.184,vt),U(L*1.108,.351,B*1.11,.199,.136,.199,16770451,.785);U(.78*L,.917,0,.128,.378,.452,vt),U(.753*L,.96,0,.173,.272,.516,vt)}U(0,.884,0,1.57,.198,.421,Ke),U(0,1.018,0,1.407,.182,.442,6237009),U(0,1.083,0,1.18,.11,.366,N);for(let L=-2;L<=2;L++)U(.19*L,.318,1.293,.095,.092,.035,vt);U(0,.197,1.377,.291,.313,.074,vt,.78),r(F,T+.201*D,O+1.417*D,.129*D,.121*D,.051*D,Zt,.785),n(F,.024,O,4.91*D,4.91*D,N,.368),e(F+.729*D,T+1.1*D,O+.16*D,.96*D,.96*D,16762480,.67,1,.3)}function c(F,O,T,D,N=1,U=1){let L=Oi(D)*N,B=Pe(D)*N;return(W,q,Q,rt,xt,Tt,Y,K=!1,et=0)=>{(K?r:s)(F+W*L-Q*B,O+q*N,T+Q*L+W*B,rt*N,xt*N,Tt*N,Y,-D,U,et)}}function h(F,O,T,D=0,N=12990545,U=1,L=1){if(L<.02||U<.01)return;let B=c(F,O,T,D,U,L);B(-.046,0,.047,1.026,.081,1.247,13801817),B(0,.064,0,1.12,.08,1.35,Zt),B(.35,.13,-.55,.382,.074,.264,vt),B(.025,.14,.09,.471,.071,.442,N),B(.027,.153,.09,.69,.043,.19,N),B(-.366,.129,-.37,.224,.056,.211,on),B(.05,.146,-.37,.461,.063,.116,8292237)}function u(F,O,T,D,N,U=1){let L=Pe(Mi*N),B=.37*Pe(N*Mi*3.1);s(F,O,T,.77*U,.081*U,.67*U,Zt,-D,1,B),s(F,O+.05*U,T,.19*U,.081*U,.29*U,vt,-D,1,B),e(F,O+.06,T,1.53*U,1.27*U,16767106,.36*L)}function f(F,O,T,D,N,U=1,L=8){if(D<=0||D>=1)return;let B=1-D;e(F,O,T,2.27*U,2.14*U,N,.49*B);for(let W=0;W<(t?Math.ceil(L*.6):L);W++){let q=W*2.423+1.14*D,Q=(.063+.049*(W%4))*U*(1-D*D),rt=U*(.17+(1-B*B)*(.38+.15*(W%5))),xt=Pe(Mi*D)*(.22+.17*(W%4))*U,Tt=F+Oi(q)*rt,Y=T+Pe(q)*rt;s(Tt,O+xt+D*.3,Y,Q,Q*1.31,Q,W%4===0?Zt:N,q,1,D*4+W)}}function d(F,O,T,D,N=be){if(!(D<=0||D>=1)){e(F,O+.47,T,2.45,2.6,N,.56*Pe(D*Mi));for(let U=0;U<(t?1:3);U++){let L=pe(D*1.26-.126*U),B=1.72+2.67*U+1.125*L,W=F+.675*Oi(B),q=O+.16+L*1.46,Q=T+.621*Pe(B),rt=Pe(Mi*L)*(.128-.017*U);if(!(rt<.002)){r(W,q,Q,rt*2.24,rt*2.24,rt*1.34,N,0,1,.785);for(let xt of[-1,1])r(W+xt*rt*.75,q+rt*.92,Q,rt*1.43,rt*1.46,rt*1.33,xt<0?Zt:N);e(W,q,Q,rt*6,rt*7,N,.52)}}}}function g(F,O,T,D=1,N=!1,U=0){if(D<.01)return;let L=c(F,O,T,U,D);L(0,-.237,0,.62,.078,.57,16764790),L(0,-.185,0,.36,.079,.34,11957569),L(0,-.08,0,.412,.26,.366,16773594),L(0,.077,0,.474,.142,.428,16492137),L(0,.18,0,.517,.079,.488,16775386),L(0,.227,0,.388,.044,.351,N?14986642:8272166),N||L(-.023,.261,.029,.179,.033,.112,16768417);for(let B of[0,.14])L(.283,B,0,.181,.069,.108,16773326);L(.366,.066,0,.067,.156,.111,Zt),e(F,O+.15*D,T,1.47*D,1.39*D,16760706,.32)}function _(F,O,T,D,N=1,U=3569104,L=0){if(T<=.02||N<=.02)return;let B=c(F,0,O,D,N),W=T/N;if(W<.4){B(0,W/2,0,.92,W,.58,U);return}B(0,W*.5,0,.94,W,.578,on),B(0,W-.057,0,.91,.121,.63,11430461),B(0,W+.023,0,.846,.098,.563,16761699);for(let q=0;q<(t?1:2);q++){let Q=(q+.5)*W/(t?1:2);B(0,Q,-L*.12,.826,W*(t?.71:.34),.654+.39*L,U),B(0,Q+.03,0,.388,.108,.72+.64*L,16764019),t||B(-.191,Q+.113,0,.185,.113,.688+.62*L,Zt)}i.shadow(F,O,N*1.28,N*.98,.41)}function m(F,O,T,D,N=1){let U=c(F,O,T,D,N);U(0,0,0,.706,.59,.626,12875331),U(0,.242,0,.726,.143,.652,15576157),U(0,.016,0,.127,.629,.681,16768413),U(0,.019,0,.743,.628,.114,vt),U(-.194,.046,.326,.179,.171,.04,Zt),U(.223,.341,-.154,.116,.062,.105,Mn)}function p(F,O,T,D,N=3){if(T<=.01)return;let U=.873*T,L=c(F,0,O,0,1);i.shadow(F,O,2.74,1.44,.47),L(0,.126,0,2.04,.198,.988,Ke),L(0,U*.5,0,1.81,U,.784,12276262),L(0,U,0,2.09,.191,.95,16028477),L(-.625,U+.097,0,.576,.159,.837,Zt),L(.47,U+.179,0,.739,.341,.849,on),L(.47,U+.396,0,.646,.112,.821,vt),L(.124,U+.22,0,.31,.161,.67,4470090);for(let B=0;B<3;B++)L(.151+B*.286,U-.016,.511,.183,.143,.098,B<N?vt:on,!0),B<N&&L(-.638,U+.202+.077*B,-.039*B,.616,.07,.661,Zt);!t&&N>0&&e(F-.177,U+.47,O,1.84,1.73,16759145,.38+.075*Pe(D*7))}function y(F,O,T,D,N,U,L,B=.95){if(B<.02||N<.1||U<.1)return;let W=Math.atan2(D,T)-Mi/2,q=N/8,Q=c(F,0,O,W,1,Math.min(1,B*1.12));for(let rt of[-1,1]){let xt=3.67*q*rt;Q(0,.187,xt,.94,.374,.63*q,Ke),Q(0,.437,xt,.777,.179,.695*q,vt),Q(-.08,.56*U,xt,.31,U*.82,.39*q,7559593),Q(-.14,U,xt,.617,.425,.544*q,4011877),Q(.16,U,xt,.12,.28,.352*q,Se,!0)}for(let rt of[-1,0,1]){let xt=rt===0,Tt=(xt?1.23:1.02)*U,Y=2.19*q*rt,K=c(F,0,O,W,1,B*(xt?.88:.7)),et=c(F,0,O,W,1,B*(xt?.63:.47)),wt=xt?-.26:.06;if(et(wt,Tt*.555,Y,.22,Tt*.914,2.014*q,xt?11705087:9667310,!0,.405),K(wt-.34*Tt,.994*Tt,Y,.51,.246,1.994*q,5523335),K(wt-.34*Tt,Tt+.067,Y,.426,.203,1.43*q,xt?vt:11972607),K(wt+.08,Tt*.56,Y,.36,.41,.58*q,xt?Zt:Se,!0,.405),!t)for(let Et of[-1,1])K(wt-.26*Tt,.984*Tt,Y+Et*.78*q,.418,.269,.187*q,Zt,!0);n(F-Pe(W)*Y,.058,O+Oi(W)*Y,2.89,2.56*q,L,.37*B,0,W)}e(F,U*.64,O,.66*N,U*1.57,L,.37*B)}function M(F,O,T,D,N,U,L,B=0){if(L<=.008)return;let W=Math.atan2(D,T);n(F,.055,O,4.31,N,U,.37*L,0,W);for(let q=-1;q<2;q++){let Q=N*.273*q,rt=F-D*Q,xt=O+T*Q,Tt=.7+.27*Pe(2.12*q+15*B);if(e(rt,1.14,xt,2.73,2.94,q===0?Se:U,L*.5*Tt),!(t&&q!==0))for(let Y=0;Y<3;Y++){let K=(B*1.946+q*.21+Y*.347+10)%1,et=(.126+.173*K)*L,wt=c(rt,0,xt,W,1,L),Et=Pe(7*q+2*Y+.63*B)*.74;wt(Et,.3+1.55*K,Y*.26-.29,et,.91*et,et,Y%2?16764003:Se,!0,.37+K*1.37)}}}function b(F,O,T,D,N,U=1){let L=c(F,O,T,D,U);L(0,.01,0,.66,.46,.617,on),L(.18,.046,0,.49,.41,.579,N),L(.429,.036,0,.093,.316,.419,vt);for(let B of[-1,1])L(-.253,.307,B*.18,.149,.484,.137,16763474),L(-.371,.59,B*.18,.318,.139,.145,16437606);L(-.508,.59,0,.135,.148,.47,Zt),L(.111,.263,0,.312,.114,.316,12252500)}function I(F,O,T,D){if(!(T<=0||T>=1))for(let N=0;N<(t?2:4);N++){let U=pe(T*1.28-.086*N),L=6.72*N+3.2*T+N*1.33,B=.105*Pe(Mi*U),W=F+Oi(L)*(.56+U*.47),q=O+Pe(L)*.69,Q=1.15+T*.91+.21*Pe(11*T+N*.71);r(W,Q,q,2*B,2*B,2*B,D,L),r(W+.76*B,Q+1.37*B,q,B,B*3.53,B,N%2?Zt:vt),r(W+1.49*B,Q+2.94*B,q,1.81*B,B,B,D),e(W,Q,q,1.38,1.37,D,3.48*B)}}function x(F,O,T,D,N,U,L,B){if(N<.03)return;let W=pe(N);for(let q=0;q<(t?2:5);q++){let Q=(q*.379+B*2.44)%1,rt=L*.36*Pe(q*38+B*4),xt=F-D*rt-T*(.33+.45*Q),Tt=O+T*rt-D*(.33+.45*Q),Y=W*(.188-.142*Q);s(xt,.123+Q*(.31+.09*(q%5)),Tt,Y,Y*.82,Y*1.22,q%2?U:16767632,q+B,.84*(1-Q),Q*3)}e(F-.31*T,.42,O-.31*D,L*1.61,1.42,U,.28*W)}function v(F,O,T,D,N=1,U=0){if(!(D<.03))for(let L=0;L<(t?7:16);L++){let B=L%2*2-1,W=.29+L%5*.153,q=(L*.27+1.89*T)%1,Q=D*(1-q),rt=F+B*U*W-N*q*1.13,xt=O-B*N*W-U*q*1.13,Tt=.53+q*(.74+.14*(L%3)),Y=(.168+.417*q)*D;e(rt,Tt,xt,.81+.93*q,.77+.92*q,16759929,.35*Q),L%3===2?s(rt,Tt,xt,.146*Q,.182*Q,.132*Q,16757553,T+L):r(rt,Tt,xt,Y,Y*.96,.97*Y,L%3?16771788:16747849,T+.13*L,.81*Q,q)}}function R(F,O,T,D,N,U,L){if(U<.012)return;let B=c(F,0,O,T,1),W=t?8:15;for(let q=0;q<W;q++){let Q=(q+.5)/W-.5,rt=N*10.4+q*1.421,xt=D*Q,Tt=.33*Oi(3.6*Q)-1.71*Q*Q+.162*Pe(rt),Y=D/W,K=U*(.381+.35*Math.abs(Pe(rt))+.34*Math.abs(Q));B(Tt-.1,K*.4,xt,.524,K*.77,Y*1.09,1478566),B(Tt+.109,K*.681,xt,.379,K*.797,Y*1.16,q%2?L:3790277),B(Tt+.187,K+.06,xt,.221,.17+.057*Pe(rt),Y*.92,12320754,!0);let et=(q*3.119+N*1.786)%1,wt=.153*(1-et)*U;t&&q%2||(B(Tt-.22+et*.78,K+.26+.48*Pe(et*Mi),xt+et*Q,wt,wt*1.31,wt,q%2?Zt:Se,!0,et*3.7),t||B(Tt-.41,.099,xt,.442,.148,Y,3516333))}n(F,.054,O,2.91,D*1.4,L,.31*U,0,T),e(F,.56,O,3.04,2.15,10158061,.25*U)}function w(F,O,T,D,N=5696478){if(!(T<.01)){n(F,.049,O,D,2.71,N,.19*T);for(let U=0;U<(t?3:7);U++){let L=U*5.42,B=Oi(L)*D*.34,W=(.28+.068*(U%5))*T;r(F+B,.045,O+.675*Pe(L),W,.028,W*1.1,U%3?N:Se,.08,.23*T)}}}function E(F,O,T,D=0){if(!(D>=1)){for(let N of[-1,1]){let U=D*N*.887,L=O+Pe(D*Mi)*.51;s(F+.18*N+U,L,T,.356,.514,.26,16759871,0,1-D,-N*D),s(F+N*.229+U,L+.285,T,.13,.378,.145,Zt,0,1-D,-N*D),s(F+N*.111+U,L+.476,T,.25,.126,.128,Zt,0,1-D,-N*D)}r(F,O,T+.162,.12,.17,.063,Ke,0,1-D),e(F,O,T,1.58,1.68,D?be:vt,.48*(1-D))}}function k(F,O,T,D,N){if(N<.03)return;let U=c(F,0,O,T,1);for(let L of[-1,0,1]){let B=L*D*.318,W=D*.327;if(U(0,.131,B,.62,.232,.79,Ke),U(0,.64*N,B,.238,1.08*N,W,16097317),U(0,.67*N,B,.268,.88*N,W*.914,16763986),U(0,1.161*N,B,.34,.132,W*.71,Ke),U(0,.776*N,B,.292,.451*N,.157,Ke),U(0,.389*N,B,.293,.139*N,.136,Ke),!t)for(let q of[-1,1])U(0,1.163*N,B+q*W*.314,.36,.119,.184,16774849)}}return{barrier:k,lock:E,seal:a,press:l,paper:o,receipt:h,bill:u,burst:f,drum:d,cup:g,cab:_,box:m,desk:p,scroll:y,slice:M,clasp:b,riff:I,accent:x,jet:v,wave:R,spill:w}}var{sin:Ks,cos:Z1,PI:zc}=Math;var Tf=(i,t,e=.5)=>ne(vi(i.x,t.x,e),vi(i.z,t.z,e));function Vc(i,t,e,n=1/60,s){let{p:r,t:o,active:a,recent:l,id:c,marks:h}=i,u=Va(),f=o/Xt,d=pe(1-(o-r.hit)/7),g=h.show?.d||a?.d||r.d;u.x=r.x,u.z=r.z,u.y=.025,u.size=e;let _=Math.atan2(-g.x,-g.z),m=a?.moves?.83:.49,p=n===1/60?m:1-Math.pow(1-m,60*n);return t.angle=s??(t.angle===void 0?_:t.angle+Ys(t.angle,_)*p),u.yaw=t.angle,gf(u,t,c,f,l,h,i.gauge,r.stride,d,r.stun>o,i.stance()),r.liftUntil>o&&(u.y+=.93*Ks(zc*pe((r.liftUntil-o)/(r.liftTicks||13)))),r.motion?.kind==="pounce"&&(u.y+=.68*Ks(zc*pe((o-r.motion.start)/r.motion.steps))),r.hp||(u.roll=.91,u.down=1.1),t.pose(u,f),u}function J1(i){let t=Ya(i,{half:12.03,depth:7.12,wide:!0}),e=new Xe(new en,new sn,2e3);i.add(e),e.count=0,e.frustumCulled=!1;let n=new _e,s=new Pt;function r(o,a,l,c,h,u,f,d=0){n.position.set(o,a,l),n.rotation.set(0,d,0),n.scale.set(c,h,u),n.updateMatrix();let g=e.count++;e.setMatrixAt(g,n.matrix),e.setColorAt(g,s.set(f))}for(let o of[-1,1]){r(0,-.637,o*9.62,34,.73,4.37,3033195);for(let a=-12;a<=12;a++)r(a*1.12,-.26,o*8.774,1.09,.14,2.41,a%3?4346994:3557734),r(a*1.12,-.17,o*9.72,.68,.046,.043,a%3?6716300:15253875);for(let a=-3;a<=3;a++){let l=a*1.89,c=o*13.716;r(c,.11,l,1.23,.54,1.76,on),r(c,.39,l,1.14,.083,1.65,10783329);for(let h=0;h<8;h++){let u=c+.39*Ks(h*2.9+l),f=l+.66*Z1(h*2.2),d=.24+(Ks(h*8.5-l)+1)*.22;r(u,.4+d*.5,f,.417,d,.48,h%2?2909795:3765357),r(u,.412+d,f,.37,.118,.376,h%2?4560496:8626268),h%4===0&&r(u,.534+d,f,.12,.14,.1,15436116)}}}return e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0,t}function Hc(i,t){let{x:e,z:n,w:s,h:r}=t;if(i.shadow(e,n,s*1.25,r*1.28,.57),i.box(e,.68,n,s,1.36,r,2505042),i.box(e,1.36,n,s+.034,.13,r+.03,8688549),i.box(e,1.45,n,s*.92,.08,r*.92,on),r>s)for(let o=0;o<7;o++)i.box(e,1.497,n+r*(o-3)*.128,.67*s,.06,r*.071,o%3===0?vt:7309217),i.glow(e-s*.514,.77,n+r*(o-3)*.128,.053,.37,r*.07,o%3===0?vt:on);else for(let o=0;o<9;o++)i.box(e+s*(o-4)*.098,1.5,n,.065*s,.06,.66*r,o%4===0?vt:7309217),i.glow(e+s*(o-4)*.098,.87,n+r*.508,.068*s,.45,.04,o%4===0?vt:on)}function $1(i,t){let e=t.extent||{w:11.8,h:6.8},{type:n,a:s,b:r,d:o,w:a,n:l,id:c,slot:h,target:u,reason:f,rec:d}=i,g=f?16752264:n==="friend"?9437148:10151679;if(d==="\u64A4\u53F0"||d==="\u505C\u673A")return null;let _=r,m=2.74,p=2.74,y=0,M=2;switch(n){case"aa":case"pick":case"camp":if(!u)return null;_=u,m=p=Math.max(2.8,a);break;case"self":if(a<=2)return null;_=s,m=p=a;break;case"place":case"leap":m=p=a;break;case"blink":case"dash":break;case"fan":_=s,M=4,m=p=l*2.13,y=Ne(o);break;case"global":case"beam":_=ht(s,o,Math.min(8.6,l)),m=p=Math.max(2.6,a*1.12);break;default:l>a*2.31?(_=ht(s,o,Math.max(.1,St(s,r)-.44)),m=p=Math.max(2.85,a*1.16)):(_=Tf(s,r),m=St(s,r)*1.14,p=a*1.14,M=3,y=Ne(o))}if(Math.abs(_.x)>e.w||Math.abs(_.z)>e.h){let I=(x,v,R)=>v>R?(R-x)/(v-x):v<-R?(-R-x)/(v-x):1;_=Tf(s,_,pe(Math.min(I(s.x,_.x,e.w),I(s.z,_.z,e.h))))}let b=f?.27:M===2?.46:.29;return{slot:h,id:c,style:M,valid:!f,x:_.x,z:_.z,width:m,depth:p,r:y,col:g,opacity:b}}var ds=new X,Ja=new X;function j1(i,{id:t,gauge:e,p:n}){if(!e||!n.hp||!["stapler","archer","mechanic","courier","lecturer"].includes(t))return null;let{model:s,cam:r,d:o,span:a,w:l,h:c}=i,h=a/l;ds.setFromMatrixColumn(r.matrixWorld,1),Ja.setFromMatrixColumn(r.matrixWorld,2),s.root.updateMatrixWorld(!0);let u=-1/0;for(let x of i.parts){if(!x.visible)continue;x.geometry.boundingBox||x.geometry.computeBoundingBox();let{min:v,max:R}=x.geometry.boundingBox,w=x.matrixWorld.elements,E=D=>ds.x*w[D]+ds.y*w[D+1]+ds.z*w[D+2],k=E(0),F=E(4),O=E(8),T=E(12)+k*(k>0?R.x:v.x)+F*(F>0?R.y:v.y)+O*(O>0?R.z:v.z);u=Math.max(u,T)}let f=i.pixel(n,0),d=f.y-(u-ds.x*n.x-ds.z*n.z)/h,g=Math.max(2.6,.097/h),_=Math.max(3,.083/h),m=2.65*g,p=(e-1)*m*.5,y=d-_-1.5*g;if(y<1.5*g+1||y>=c||f.x<p+g||f.x>l-p-g)return null;let M=i.pixel(n,1.8),b=i.toWorld;b.set(n.x,1.8,n.z).addScaledVector(ds,(M.y-y)*h).addScaledVector(Ja,1.55);let I=g*h;for(let x=0;x<e;x++){let v=b.x+(x*m-p)*h;o.glow(v,b.y,b.z,2*I,1.58*I,1.6*I,Ke),o.glow(v,b.y+Ja.y*I*.54,b.z+Ja.z*I*.54,1.51*I,1.27*I,1.27*I,e==={stapler:5,archer:3,mechanic:6,courier:3,lecturer:10}[t]?16771219:vt)}return{count:e,x:f.x,y,head:d,r:g,step:m}}var $a=class{constructor(t){this.canvas=t;let e=this.renderer=new Ws({canvas:t,alpha:!1,antialias:!0,powerPreference:"low-power"});e.setClearColor(2177365),e.outputColorSpace=Be,e.shadowMap.type=Ki;let n=this.scene=new di,s=this.sun=qa(n);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-14,right:14,top:11,bottom:-11,near:.17,far:43}),s.shadow.normalBias=.023,s.shadow.bias=-34e-5,s.shadow.radius=1.99,s.shadow.intensity=.58,s.shadow.camera.updateProjectionMatrix(),this.cam=new kn(-11,11,6,-6,.1,95),this.yard=J1(n),this.d=Fa(n),this.toWorld=new X,this.seq=0}async load(t,e,n=1){let s=++this.seq,[r,o]=await Promise.all([$s(t,e),Wa(t)]);if(s!==this.seq){for(let a of o)a?.free();return!1}for(let a of this.crew||[])a?.free();this.crew=o;for(let a of o)a&&this.scene.add(a.root);return this.fx=Za(this.d,e),this.d.cheap=e,this.reduced=e,this.tint=Number.parseInt(globalThis.O99_ROSTER.heroes[t].color.slice(1),16),this.model&&this.scene.remove(this.model.root),this.parts=[],r.root.traverse(a=>{a.isMesh&&this.parts.push(a)}),this.model=r,this.scene.add(r.root),this.renderer.shadowMap.enabled=!e,this.yard.update(t,e),this.scale=n,this.resize(),!0}resize(){let{canvas:t,renderer:e,reduced:n}=this,s=this.w=t.clientWidth||820,r=this.h=t.clientHeight||486;this.aspect=s/r;let o=(n?1080:2080)/Math.max(s,r),a=Math.min(o,window.devicePixelRatio||1,n?1:1.8)*(this.scale||1);e.setPixelRatio(Math.max(.5,a)),e.setSize(s,r,!1)}lens(t,e=!1,n=null){let{p:s}=t,r=this.aspect,o=this.cam,a=this.zoom==="far"?Math.max(25.5,r*12.5):this.zoom==="near"?Math.max(12.6,Math.min(18.6,r*12.2),r*7.19):Math.max(r<1&&t.id==="barista"?17.7:15.2,Math.min(24,r*15.36),r*8.56),l=r<1.38?18.1:r>2.7?15.87:17.3,c=r<1.38?11.52:13.4,h=l/Math.hypot(l,c),u=Math.max(0,12.9-a*.5),f=r<1.29?Math.min(t.id==="barista"?5.32:3.12,Math.max(-3.12,-s.x*(t.id==="barista"?.92:.73))):0,d=Cn(s.x+f,-u,u),g=Math.max(0,7.69-a/(2*r*.829)),_=Cn(s.z*.76,-g,g),m=a;if(n){let M=Math.min(1.7,Math.max(n.width,n.depth)*.39),b=Math.min(s.x-1.39,n.x-M),I=Math.max(s.x+1.39,n.x+M),x=Math.min(s.z-2.18,n.z-.79*M),v=Math.max(s.z+1.29,n.z+M+.42);m=Math.max(a,I-b,(v-x)*h*r);let R=m*.5,w=R/(r*h);d=Cn(d,I-R,b+R),_=Cn(_,v-w,x+w)}this.lockCamera&&!e&&this.span&&(d=this.cx,_=this.cz,m=this.span),(e||this.cx===void 0)&&(this.cx=d,this.cz=_,this.span=m);let p=n?.39:.22;this.cx=vi(this.cx,d,p),this.cz=vi(this.cz,_,n?p:.24);let y=Math.abs(m-this.span)<.003?m:vi(this.span,m,p);o.left=-y/2,o.right=y/2,o.top=y/2/r,o.bottom=-o.top,o.position.set(this.cx,.83+l,this.cz+c),o.lookAt(this.cx,.83,this.cz),o.updateProjectionMatrix(),o.updateMatrixWorld(!0),this.span=y,this.height=y/r,this.cos=l/Math.hypot(l,c)}ground(t,e){let n=this.canvas.getBoundingClientRect(),s=(t-n.left)/n.width*2-1,r=1-2*(e-n.top)/n.height,o=this.toWorld.set(s,r,0).unproject(this.cam),a=this.cam.getWorldDirection(new X);return ne(o.x-a.x*o.y/a.y,o.z-a.z*o.y/a.y)}pixel(t,e){let n=this.toWorld.set(t.x,e,t.z).project(this.cam);return{x:(n.x+1)*this.w/2,y:(1-n.y)*this.h/2}}draw(t,e=null,n=!1){if(!this.model||this.model.id!==t.id)return;let{d:s,cam:r,renderer:o,scene:a,model:l,fx:c,tint:h,reduced:u}=this,{p:f,t:d}=t;this.held=e?$1(e,t):null,(n||!this.trackAim)&&(this.focus=null);let g=t.recent;if(this.trackAim&&this.held)this.focus={light:this.held,t:t.t};else if(this.focus){let{light:y,t:M}=this.focus;(!g||g.slot!==y.slot||g.start<M||t.t>g.until+9)&&(this.focus=null)}this.lens(t,n,this.focus?.light),s.starts();let _=d/Xt,m=pe(1-(d-f.hit)/9);for(let y of t.walls)Hc(s,y);if(!u)for(let y of[-1,1]){for(let M of[-1,1])s.shadow(11.1*y,6.31*M,4.24,2.93,.18),s.halo(12.19*y,2.12,4.43*M,1.72,1.76,vt,.49);s.halo(3.741*y,2.12,-7.61,1.61,1.61,vt,.44)}let p=Vc(t,l,t.id==="guardian"?.855:t.id==="custodian"?.91:.944);if(s.shadow(f.x,f.z,2.11,1.38,.51-p.y*.2),t.goal&&s.floor(t.goal.x,.051,t.goal.z,1.76,1.66,Se,.32),m>.02&&s.halo(f.x,1.31,f.z,4,3.31,Mn,.31*m),f.motion){let y=f.motion;c.accent(f.x,f.z,y.d.x,y.d.z,2.69,h,1.4,_),(y.kind==="slide"||y.kind==="recoil")&&c.jet(f.x,f.z,_,.72,y.d.x,y.d.z)}for(let y of t.everyone.slice(1)){let M=this.crew[y.id-1];if(M&&(M.root.visible=y.hp>0||d-y.died<=14),!y.hp&&d-y.died>14)continue;let b=y.hp>0?0:pe((d-y.died)/14),I=pe(1-(d-y.hit)/8);if(y.kind==="camp"){let x=1-b*.74,v=I>.48?Zt:16768658;s.shadow(y.x,y.z,1.76,1.24,.58);for(let R=0;R<7;R++){let w=y.x+Ks(27*R)*.084,E=(.12+R*.19)*x;s.box(w,E,y.z,1.334,.186*x,1.01,R%2?10773047:v,.071*Ks(R*4)),s.glow(w,E,y.z+.52,.944,.065*x,.043,R%2?vt:15639909)}s.box(y.x,1.236*x,y.z,.22,.46*x,1.125,8475193),s.glow(y.x,1.61*x,y.z,1.66,.19,.14,Ke),s.glow(y.x-.73*(1-y.hp/y.max),1.623*x,y.z+.067,1.46*(y.hp/y.max),.12,.12,vt)}else Oc(s,t,y,M,u);if(y.root>d)for(let x=0;x<7;x++){let v=ht(y,te(x*zc/3.5),.78);s.glow(v.x,.38,v.z,.189,.77,.243,x%2?vt:Se,x*.41,.71)}y.motion&&!y.motion.forced&&c.accent(y.x,y.z,y.motion.d.x,y.motion.d.z,1.36,Mn,1.1,_)}if(Oa(s,t,c,h),t.active&&za(s,t,t.active,c,h),this.held){let{x:y,z:M,width:b,depth:I,col:x,opacity:v,style:R,r:w}=this.held;s.floor(y,.061,M,b,I,x,v,R,w)}for(let y of t.aura)Ba(s,c,y,d,h,u);this.resource=j1(this,t),s.finish(),o.render(a,r)}info(){let t=this.renderer.info,e=this.held?{light:this.pixel(this.held,.061),width:this.w,height:this.h}:null;return{id:this.model?.id,resource:this.resource??null,held:this.held??null,frame:e,cast:this.crew?.map(n=>n?.id||"camp"),mode:this.reduced?"light":"studio",width:this.canvas.width,height:this.canvas.height,triangles:t.render.triangles,calls:t.render.calls,memory:t.memory.geometries}}};var Gc={printer:[[2,16],[3,34],[1,40],[0,27]],lecturer:[[2,18],[1,17],[3,108]],stapler:[[2,15],[3,22],[0,29],[0,31],[1,21]],archer:[[0,30],[0,30],[0,30],[1,9],[0,20],[2,14],[3,36]],courier:[[3,24],[2,30],[1,17],[0,24]],mechanic:[[1,10],[3,24],[2,12],[0,12],[0,22]],barista:[[1,13],[0,35],[2,20],[3,27],[0,71]],broadcaster:[[0,47],[3,20],[1,15],[2,64]],guardian:[[1,9],[0,19],[2,13],[3,75]],custodian:[[-1,41],[3,31],[-1,12],[1,37],[2,26]]};function Gr(i,t){return t<0?(i.start(),i.dir={x:1,z:0},!0):(i.dir={x:0,z:0},i.request(t,null))}function Ef(i){let{marks:t,t:e}=i;if(t.show){let n=.19*Math.sin((e-t.show.start)*.073);i.steer({x:Math.cos(n),z:Math.sin(n)})}if(t.spin){let n=-1.04+.15*(e-t.spin.start);i.dir={x:Math.cos(n),z:Math.sin(n)}}i.id==="stapler"&&t.belt&&t.belt.ammo<6&&(i.selected=i.foes[1])}var Af={printer:[["\u5C01\u7B7E\u8FFD\u4E0A\u5BF9\u624B","\u4E94\u679A\u7AE0\u96C6\u4E2D\u843D\u4E0B","\u6EDA\u5370\u6CBF\u6B63\u9762\u7A7F\u900F"],16,50],lecturer:[["\u5377\u76D8\u843D\u5730\u5F62\u6210\u6DA1\u6D41","\u4E94\u7247\u955C\u5934\u805A\u7126","\u8F6C\u52A8\u5149\u675F\uFF0C\u8FFD\u4F4F\u76EE\u6807"],18,35],stapler:[["\u5E03\u96F7\u540E\u67B6\u53F0","\u5F00\u70AE\uFF0C\u6362\u4E00\u4E2A\u76EE\u6807\u518D\u5F00\u70AE","\u5FEB\u62C6\u6536\u817F\uFF0C\u79BB\u5F00\u9635\u5730"],36,96],archer:[["\u8FDE\u7EED\u4E09\u6B21\u666E\u653B\u53E0\u6EE1\u7EDE\u5F26","\u5F00\u5206\u5C04\uFF0C\u4E00\u6B21\u6253\u51FA\u4E09\u8DEF","\u843D\u96E8\u51CF\u901F\uFF0C\u98DE\u68AD\u7559\u4EBA"],90,119],courier:[["\u4ECE\u4E0A\u65B9\u7A7A\u6295\uFF0C\u843D\u70B9\u9707\u98DE","\u5BF9\u7740\u611F\u7535\u76EE\u6807\u8FDE\u523A\u4E94\u4E0B","\u7A81\u8FDB\u540E\u63A5\u5F3A\u5316\u666E\u653B"],24,54],mechanic:[["\u8D85\u9891\u84C4\u8D77\u6273\u624B","\u8DC3\u7838\u8D34\u8EAB\uFF0C\u8E29\u4E2D\u52A0\u901F","\u8D81\u8FC7\u8F7D\u8FDE\u7EED\u6325\u51FB"],10,46],barista:[["\u9876\u76FE\uFF0C\u666E\u653B\u8DF3\u7838","\u5BF9\u51C6\u843D\u5730\u7684\u5BF9\u624B\u5408\u94B3","\u8F6C\u52A8\u6258\u76D8\uFF0C\u8FB9\u8D70\u8FB9\u6253"],48,68],broadcaster:[["\u7559\u5728\u642D\u6863\u9644\u8FD1\u7B49\u63A7\u5236","\u5927\u62DB\u540C\u65F6\u89E3\u63A7\u548C\u52A0\u76FE","\u98DE\u7247\u63A5\u5408\u62CD\uFF0C\u9759\u97F3\u7ED3\u675F\u56DE\u62CD"],47,82],guardian:[["\u52A0\u901F\u540E\u8DF3\u7838\u6C89\u9ED8","\u8D34\u8EAB\u8F6C\u8D77\u67DC\u95E8","\u8DC3\u8D77\u76D6\u7AE0\uFF0C\u5730\u9762\u6301\u7EED\u707C\u70E7"],28,41],custodian:[["\u52A9\u8DD1\u79EF\u6EE1\u98DE\u8F6E","\u8F66\u961F\u6A2A\u63A8\uFF0C\u7EE7\u7EED\u52A0\u901F","\u51B2\u950B\u540E\u91CD\u62CD\uFF0C\u51B2\u6D17\u89E3\u63A7"],41,84]};var Qs=5.6,Xc=5.31,qc=.15,ja={},Wc=new Map,Rf=new WeakMap,Yc={};for(let[i,t]of Object.entries(Gc)){let e=0,n=t.map(([h,u])=>{let f={at:e,key:h};return e+=u,f}),s=ja[i]=e+30,r=h=>qc+Xc*h/s,o=n.find(h=>h.key===3)?.at||e,a=[0,1,2,3].map(h=>r(n.find(u=>u.key===h)?.at??Math.max(0,o-8))),[,l,c]=Af[i];Yc[i]=[a,[r(l),r(c)],r(c+15),r(c+22)]}function K1(i,t,e){let{id:n,foes:s,p:r}=i;if(n==="stapler"&&t===0&&!i.stats.acts[0]&&i.request(3),n==="mechanic"){if(t===3)return Gr(i,2);if(t===2)return Gr(i,3)}if(!(n==="guardian"&&t===0)){if(n==="barista"){if(t===0)return;if(t===2)return i.request(t,ne(r.x,r.z+4))}return n==="courier"&&t===3?i.request(t,ne(1.2,2.34)):(n==="lecturer"&&t===3&&i.after(.82,()=>{i.fx("foe",.34,{a:ne(s[1].x,s[1].z),b:ne(r.x,r.z)}),i.harm(r,320,"ad","\u4FA7\u7FFC\u53CD\u51FB",s[1]),i.lock(r,"silence",1)}),n==="custodian"&&e===0&&i.after(.97,()=>i.lock(r,"slow",2,.49)),Gr(i,t))}}function Cf(i,t,e){let n=new js(i,{assist:!0,emit:h=>e?.push([qc+h.t*Xc/ja[i],h.name,h.volume,h.pitch])}),s=Gc[i],{foes:r,allies:o}=n;if(t)switch(i){case"printer":r[1].goal=ne(.2,1.4);break;case"archer":r[1].goal=ne(8.8,3.8),r[2].goal=ne(5.84,-5.77);break;case"courier":r[0].goal=ne(1.74,-4.8);break;case"broadcaster":o[1].goal=ne(3.14,1.8);break}let a={sim:n,model:{pose(){}},frame:-1,bad:t},l=0,c=0;return a.advance=h=>{for(;a.frame<h;){if(a.frame>=0&&!n.ended){if(t)for(let f of n.everyone)f.goal&&n.canWalk(f)&&St(f,f.goal)>.04&&n.walk(f,De(f,f.goal),f.stats.speed);else Ef(n);n.advance()}let u=++a.frame;if(l===u&&c<s.length){let[f,d]=s[c++];t?K1(n,f,u):Gr(n,f),l+=d}}},a}function If(i,t=!1){let e=i+(t?"!":"");if(!Wc.has(e)){let n=[];Cf(i,t,n).advance(ja[i]),Wc.set(e,n)}return Wc.get(e)}function Pf(i,t,e,n,s=!1){let r=ja[i],o=Math.min(r,Math.max(0,Math.floor((e-qc)*r/Xc))),a=Rf.get(t);(!a||a.sim.id!==i||a.bad!==n||a.frame>o)&&(a=Cf(i,n),Rf.set(t,a)),a.advance(o);let{sim:l,model:c}=a,{p:h}=l,u=parseInt(l.h.color.slice(1),16),f=Za(t,!!t.cheap),d=Vc(l,c,s?1:i==="guardian"?.85:.93);if(d.clock=l.t/Xt,t.drill=l,t.company){for(let g of t.company)g&&(g.root.visible=!1);if(!s)for(let g of l.everyone.slice(1))bf(t,l,g,t.company[g.id-1],t.cheap)}if(!s){t.shadow(h.x,h.z,2.2,1.58,.43);for(let g of l.walls)Hc(t,g);Oa(t,l,f,u),l.active&&za(t,l,l.active,f,u);for(let g of l.aura)Ba(t,f,g,l.t,u,t.cheap)}return d}var Q1=new Set(["printer","lecturer","archer","stapler","barista","broadcaster"]),Lf=/^(Head|Face|Torso|Knee[LR]|Leg[LR]|Arm[LR]|Forearm[LR])$/,tx=new wr({color:15458773,roughness:.76,metalness:0}),ex=new fn({color:1319481}),Df=new Pt(2502987),nx=new Pt(14477045),Uf=new Pt,ix=new Pt,Zc={},sx=i=>["portrait","face","clay","bones"].includes(i),Bi=new X;function Nf(i,{kind:t="face",turn:e=.58,look:n=.078,zoom:s=1,at:r=.185,flat:o=!1,actor:a,alternate:l}={}){let{renderer:c,id:h}=i,u=a??i.main,f=t==="portrait"||t==="clay",d=t==="shape"||t==="ink",g=sx(t),_=t==="bones"&&Q1.has(h),m=t==="clay"||_,p=u.root;if(Zc[h]||(Zc[h]=new Pt(O99_ROSTER.heroes[h].color)),!i.portrait){let L=new di,B=new kn(-1,1,1,-1,.1,50),W=new qn(16772571,2.53),q=new ji(16774897,12365795,1.42),Q=new qn(12180735,1.65),rt=new qn(16772055,.77);W.position.set(-3.7,5.4,5.1),Q.position.set(2.4,3,-5),rt.position.set(1,.2,6),W.castShadow=!0,W.shadow.mapSize.set(1024,1024),Object.assign(W.shadow.camera,{left:-2.8,right:2.8,top:4,bottom:-1,near:.02,far:16}),W.shadow.camera.updateProjectionMatrix(),W.shadow.normalBias=.0018,W.shadow.bias=-95e-6,W.shadow.intensity=.51,W.shadow.radius=1.2,L.add(W,q,Q,rt),i.portrait={set:L,camera:B,sun:W,fill:q,edge:Q,bounce:rt}}let{set:y,camera:M,sun:b,fill:I,bounce:x,edge:v}=i.portrait,R=p.getObjectByName("Head").parent,w=[],E=p.getObjectByName("Face"),k=!!E,F=E?.geometry,O=t==="ink",T=Zc[h],D=o?0:r,N=p.parent,U={flat:o||g,x:0,y:0,z:0,yaw:Math.PI+e,size:1,look:0,lean:0,twist:0,roll:0,down:0,knee:0,run:0,left:.36,right:.43,spread:.13,lTurn:0,rTurn:0,lBend:.07,rBend:.02,prop:0,toolRoll:0,pan:0,lift:0,reach:0,fire:0,fill:0,clean:0,boost:0,open:0,plow:0};y.add(p);try{l&&E&&(E.geometry=l),u.pose(U,D),(g||o)&&(R.rotation.set(0,0,0),R.parent.parent.rotation.set(0,0,0)),p.updateMatrixWorld(!0);let L=[];p.traverse(et=>{et.isMesh&&L.push(et)});for(let et of L){let wt=et.name;w.push([et,et.visible]),_?et.visible=wt==="Face"||!k&&wt==="Head":g?et.visible=["Head","Face","Headset","Signal","Writ","Orrery"].includes(wt)||f&&Lf.test(wt):d&&(et.visible=Lf.test(wt))}R.getWorldPosition(Bi);let B=Bi.clone();if(g){let et=_?-.087:f?-.046:-.023;Bi.copy(new X(0,_?-.016:f?-.075:.012,et).applyMatrix4(R.matrixWorld))}else Bi.set(0,1.45,0);let W=(g?_?.965:f?1.326:1.235:3.19)/s,q=i.aspect,Q=g?W*Math.max(1,.94/q):Math.max(W,2.53/q/s),rt=Q*q;M.left=-rt/2,M.right=rt/2,M.top=Q/2,M.bottom=-Q/2,M.position.set(Bi.x,Bi.y+Math.sin(n)*10,Bi.z+Math.cos(n)*10),M.lookAt(Bi),M.updateProjectionMatrix(),M.updateMatrixWorld(!0);let xt=m||O;y.overrideMaterial=O?ex:m?tx:null,Uf.copy(Df).lerp(T,.135),y.background=ix.copy(O?nx:xt?Df:Uf),I.intensity=m?.7:1.57,x.intensity=m?.21:.65,b.position.set(m?-5.2:-4.1,m?6.75:5.5,m?3:5.4),b.intensity=m?3.27:2.45,v.intensity=m?1.32:1.78;let Tt=b.shadow.camera;Tt.top=g?3.65:4.7,Tt.bottom=g?-.65:-1.2,Tt.updateProjectionMatrix(),c.render(y,M);let Y=c.info;return{id:h,kind:t,turn:e,zoom:s,span:Q,pivot:B.toArray(),hasFace:k,tier:u.light?"light":"studio",objects:L.filter(et=>et.visible).map(et=>et.name),triangles:Y.render.triangles}}finally{for(let[L,B]of w)L.visible=B;l&&E&&(E.geometry=F),N.add(p)}}function Ff(i){let t=new cn;t.visible=!1,i.add(t);let e=new Pt(15228798),n=(m,p,y,M,b)=>{let I=new ze(m,p);return I.position.set(y,M,b),t.add(I),I},s=new Xe(new en,new sn,100);s.count=0,s.receiveShadow=!0,t.add(s);let r=new _e,o=new Pt;function a(m,p,y,M,b,I,x){r.position.set(m,p,y),r.scale.set(M,b,I),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(x))}for(let m=-9;m<10;m++){let p=Math.abs(m),y=p<5?4.32:p<7?3.84:p===7?3.36:p===8?2.88:1.92;if(a(0,-.246,m*.24,y,.286,.24,1320514),a(0,-.059,m*.24,y,.108,.24,p<8?5466246:4347770),[1,2,5,7].includes(p))for(let M of[-1,1])a(M*(y*.5-.02),-.192,m*.24,.1,.121,.17,16434032);if(p===9)for(let M of[-1,1])a(.706*M,-.208,m*.248,.247,.122,.141,16562006)}a(0,-.219,2.28,.64,.26,.131,2572896);for(let m of[-1,0,1])a(m*.139,-.19,2.357,.089,.086,.042,m?12482887:16768403);let l=new nn({uniforms:{accent:{value:e}},vertexShader:`varying vec2 coords;
 void main(){ coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 coords;uniform vec3 accent;
 void main(){
  vec2 p=coords-.5;
  float ring=length(p*vec2(1.,.86));
  vec3 color=mix(vec3(.021,.049,.138),vec3(.043,.145,.323),(1.-smoothstep(-.07,.12,p.y)));
  color+=accent*(.31*exp(-48.*ring*ring)+.032);
  color=mix(color,vec3(.008,.018,.062),smoothstep(.17,.4,ring));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`});n(new mi(24,24),l,0,-2.08,-13);let c=new Xe(new en,new fn({toneMapped:!1}),1100);c.count=0,c.frustumCulled=!1,t.add(c);let h=4214,u=()=>((h=h*16807%2147483647)-1)/2147483646,f=new _e,d=new Pt;function g(m,p,y,M,b,I,x){f.position.set(m,p,y),f.scale.set(M,b,I),f.updateMatrix(),c.setMatrixAt(c.count,f.matrix),c.setColorAt(c.count++,d.set(x))}for(let m of[-1,1])for(let p=0;p<2;p++){let y=p===0?.26:.73;for(let M=0;M<9;M++){let b=.44+u()*.61,I=-7.6+4.4*p,x=Math.min(1.8,(y-.47)*.41)+u()*1.05-.27+p*.07+I*.369,v=p===0?2570853:1518158;g(m*(y+b*.5),x-2.95,I,b,5.9,.36,v),g(m*(y+b*.5),x+.056,I,b*.74,.12,.34,v),u()<.41&&(g(m*(y+b*.43),x+.24,I,.038,.41,.07,v),g(m*(y+b*.43),x+.44,I,.05,.062,.063,16758371));for(let R=0;R<8;R++)for(let w=0;w<3;w++){if(u()<.38)continue;let E=u()>.91?12818808:p===0?5466515:3624563;g(m*(y+b*(.224+.274*w)),x-.14-R*.195,I+.192,b*.105,.086,.036,E)}y+=b+.08}}if(c.count>1100)throw Error("City capacity");function _(m,p,y,M){let{x:b,z:I}=p;t.visible=!0,t.position.set(b,0,I),e.set(globalThis.O99_ROSTER.heroes[m].color);let x=e.getHex();y.shadow(b,I,2.45,1.54,Math.max(.19,.65-p.y*.42)),y.halo(b,1.02,I-1.82,7.51,6.62,x,.195),y.halo(b,1.36,I-1.93,4.43,4.05,Se,.13);for(let v=0;v<(y.cheap?7:16);v++){let R=v%2===0?-1:1,w=v*9.374+.163*M,E=(M*.087+v*.307)%1,k=E*4.39-1.21,F=.041+.043*(v%3),O=b+R*(1.77+v%9*.29+.166*Math.sin(w)),T=I-1.19-.56*Math.cos(w),D=(.57+.37*Math.sin(3.37*M+v))*Math.sin(Math.PI*E);y.glow(O,k,T,F*.73,F*.73,.044,v%2===0?x:vt,w,D,w+.17*M),y.halo(O,k,T,F*6.4,F*6.4,v%3===0?vt:x,D,v%3===0?1:0,w)}}return{stage:t,position:_}}var Jc=class{constructor(t,e={}){this.canvas=t,this.hooks=e;let n=this.renderer=new Ws({canvas:t,alpha:!1,antialias:!0,powerPreference:"low-power",preserveDrawingBuffer:!1});n.setClearColor(1516859),n.outputColorSpace=Be;let s=this.scene=new di,r=this.camera=new kn(-7,7,4,-4,.1,100),o=qa(s);this.sun=o,o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-8.8,right:8.8,top:7.8,bottom:-7.8,near:.14,far:34}),o.shadow.normalBias=.018,o.shadow.bias=-32e-5,o.shadow.radius=2.05,o.shadow.intensity=.59,o.shadow.camera.updateProjectionMatrix(),n.shadowMap.type=Ki,this.garden=Ya(s),this.gallery=Ff(s),this.paint=Fa(s),this.time=0,this.length=Qs,this.gen=0,this.bad=!1,this.mode="play",this.paused=!0,this.reduced=!1,this.last=0,this.onResize=new ResizeObserver(()=>{this.resize(),this.render()}),this.onResize.observe(t),this.loop=this.loop.bind(this),this.visibility=new IntersectionObserver(a=>{this.inView=a[0].isIntersecting,this.inView||e.onAway?.(),this.plan()},{threshold:0}),this.inView=!0,this.visibility.observe(t),document.addEventListener("visibilitychange",()=>this.plan())}resize(){let t=this.canvas.clientWidth||800,e=this.canvas.clientHeight||450,n=this.reduced?1:Math.min(1.75,window.devicePixelRatio||1,1600/t);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.aspect=t/e}plan(){this.raf&&cancelAnimationFrame(this.raf),this.raf=null,this.last=0,!this.paused&&!document.hidden&&this.inView&&this.main&&(this.raf=requestAnimationFrame(this.loop))}async choose(t,e=!1,n=!0,s=0){let r=++this.gen;this.paused=!0,this.plan(),this.loaded=!1;let[o,a]=await Promise.all([$s(t,this.reduced),Wa(t)]);if(r!==this.gen){for(let l of a)l?.free();return!1}for(let l of this.cast||[])l?.free();this.cast=a;for(let l of a)l&&this.scene.add(l.root);return this.main&&this.scene.remove(this.main.root),this.main=o,this.scene.add(o.root),this.renderer.shadowMap.enabled=!this.reduced,this.id=t,this.bad=e,this.time=s,this.paused=!n,this.loaded=!0,this.resize(),this.render(),this.plan(),!0}seek(t,e=!1){this.time=Math.max(0,Math.min(Qs,t)),this.paused=!e,this.render(),this.plan()}loop(t){let e=this.reduced?41.666666666666664:27.77777777777778;(!this.last||t-this.last>=e-.7)&&(this.last&&(this.time+=Math.min(.12,(t-this.last)/1e3)*(this.slow?.5:1)),this.last=t,this.time>=Qs+.47&&(this.time=0),this.render()),this.raf=requestAnimationFrame(this.loop)}render(){if(!this.main)return;let t=this.paint,e=Math.min(this.time,Qs),n=this.mode==="close",s=this.mode==="top";if(this.garden.update(this.id,this.reduced,n),t.cheap=this.reduced,t.starts(),!n)for(let c of[-1,1]){for(let h of[-1,1])t.shadow(c*6.31,h*4.47,3.62,2.36,.17),this.reduced||t.floor(c*6.71,.038,h*3.4,1.84,2.63,16759122,.135);if(t.halo(c*2.129,2.109,-5.85,1.574,1.47,16758612,.59),!this.reduced)for(let h=0;h<8;h++){let u=(e*.167+h*.216)%1,f=6.35-2.72*u-.26*Math.cos(6*u+h);t.glow(c*f,.06+(.51+.12*(h%4))*(1-u),h%2===0?-4.33-.21*Math.cos(e+h):4.64+.26*Math.cos(e+h),.139,.051,.071,h%3===0?16755804:9749611,1.45*u+h,.73*Math.sin(Math.PI*u),1.32*e+h)}}t.company=this.cast;let r=Pf(this.id,t,e,this.bad,n);this.garden.group.visible=!n,this.gallery.stage.visible=n,n&&(t.starts(),this.gallery.position(this.id,r,t,e)),t.finish(),n&&(r.yaw+=this.spin??-.43),this.main.pose(r,r.clock);let o=this.camera,a=n?{x:r.x,y:r.y+1.53,z:r.z}:{x:0,y:.962,z:0},l=n?Math.max(5.6,this.aspect*4.44):Math.max(16.85,this.aspect*(s?11.24:9.32));o.left=-l/2,o.right=l/2,o.top=l/2/this.aspect,o.bottom=-o.top,o.position.set(a.x,a.y+(n?7.02:s?23:12.31),a.z+(n?19:s?8:16.4)),o.lookAt(a.x,a.y,a.z),o.updateProjectionMatrix(),this.renderer.render(this.scene,o),this.hooks.onFrame?.(e,this.paused)}inspect(){let t=this.renderer.info;return{id:this.id,bad:this.bad,ready:this.loaded,seconds:this.time,paused:this.paused,view:this.mode,tier:this.main?.light?"light":"studio",geometries:t.memory.geometries,triangles:t.render.triangles,calls:t.render.calls}}};globalThis.O99={Theatre:Jc,cuts:Yc,length:Qs,cueTrack:If,Rooftop:$a,Drill:js,drills:Fc,ticks:Wt,HZ:Xt,study:Nf};})();
