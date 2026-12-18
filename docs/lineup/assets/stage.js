(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var eu=0,ic=1,nu=2;var ms=1,iu=2,ei=3,gi=0,hn=1,kn=2,Si=0,xi=1,Wr=2,sc=3,rc=4,su=5,Wi=100,ru=101,ou=102,au=103,lu=104,cu=200,hu=201,uu=202,fu=203,Do=204,Uo=205,du=206,pu=207,mu=208,gu=209,xu=210,_u=211,vu=212,yu=213,bu=214,na=0,ia=1,sa=2,hs=3,ra=4,oa=5,aa=6,la=7,ca=0,Mu=1,wu=2,Ti=0,Su=1,Tu=2,Eu=3,Au=4,Ru=5,Cu=6,Iu=7,Zl="attached",Pu="detached",oc=300,gs=301,xs=302,ha=303,ua=304,qr=306,ko=1e3,Gi=1001,No=1002,gn=1003,Lu=1004;var Xr=1005;var Tn=1006,fa=1007;var Yi=1008,ac=1008,Zn=1009,lc=1010,cc=1011,js=1012,da=1013,Zi=1014,Nn=1015,Ks=1016,pa=1017,ma=1018,Qs=1020,hc=35902,uc=35899,fc=1021,dc=1022,Rn=1023,Ws=1026,tr=1027,ga=1028,xa=1029,pc=1030,_a=1031;var va=1033,Yr=33776,Zr=33777,Jr=33778,$r=33779,ya=35840,ba=35841,Ma=35842,wa=35843,Sa=36196,Ta=37492,Ea=37496,Aa=37808,Ra=37809,Ca=37810,Ia=37811,Pa=37812,La=37813,Da=37814,Ua=37815,ka=37816,Na=37817,Fa=37818,Ba=37819,Oa=37820,za=37821,Va=36492,Ha=36494,Ga=36495,Wa=36283,qa=36284,Xa=36285,Ya=36286;var Tr=2300,Fo=2301,Lo=2302,Jl=2400,$l=2401,jl=2402;var Du=3200,Uu=3201;var Za=0,ku=1,Ei="",Xe="srgb",us="srgb-linear",Er="linear",be="srgb";var cs=7680;var Kl=519,Nu=512,Fu=513,Bu=514,mc=515,Ou=516,zu=517,Vu=518,Hu=519,Ql=35044,Ji=35048;var gc="300 es",qn=2e3,Ar=2001;var _i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ah=1234567,wr=Math.PI/180,qs=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function xc(i,t){return(i%t+t)%t}function wd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Sd(i,t,e){return i!==t?(e-i)/(t-i):0}function Sr(i,t,e){return(1-e)*i+e*t}function Td(i,t,e,n){return Sr(i,t,1-Math.exp(-e*n))}function Ed(i,t=1){return t-Math.abs(xc(i,t*2)-t)}function Ad(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Rd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Cd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Id(i,t){return i+Math.random()*(t-i)}function Pd(i){return i*(.5-Math.random())}function Ld(i){i!==void 0&&(Ah=i);let t=Ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dd(i){return i*wr}function Ud(i){return i*qs}function kd(i){return(i&i-1)===0&&i!==0}function Nd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _c={DEG2RAD:wr,RAD2DEG:qs,generateUUID:_s,clamp:ae,euclideanModulo:xc,mapLinear:wd,inverseLerp:Sd,lerp:Sr,damp:Td,pingpong:Ed,smoothstep:Ad,smootherstep:Rd,randInt:Cd,randFloat:Id,randFloatSpread:Pd,seededRandom:Ld,degToRad:Dd,radToDeg:Ud,isPowerOfTwo:kd,ceilPowerOfTwo:Nd,floorPowerOfTwo:Fd,setQuaternionFromProperEuler:Bd,normalize:on,denormalize:Hs},fe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a,p=l*d+c*f+h*m+u*_,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let I=Math.sqrt(M),x=Math.atan2(I,p*b);g=Math.sin(g*x)/I,a=Math.sin(a*x)/I}let y=a*b;if(l=l*g+d*y,c=c*g+f*y,h=h*g+m*y,u=u*g+_*y,g===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new q,Rh=new vi,Jt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],b=s[1],M=s[4],y=s[7],I=s[2],x=s[5],v=s[8];return r[0]=o*_+a*b+l*I,r[3]=o*g+a*M+l*x,r[6]=o*p+a*y+l*v,r[1]=c*_+h*b+u*I,r[4]=c*g+h*M+u*x,r[7]=c*p+h*y+u*v,r[2]=d*_+f*b+m*I,r[5]=d*g+f*M+m*x,r[8]=d*p+f*y+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Tl.makeScale(t,e)),this}rotate(t){return this.premultiply(Tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new Jt;function vc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){let i=Rr("canvas");return i.style.display="block",i}var Ch={};function Xs(i){i in Ch||(Ch[i]=!0,console.warn(i))}function Wu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ih=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Od(){let i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:t,whitePoint:n,transfer:Er,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var ue=Od();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,Bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cs===void 0&&(Cs=Rr("canvas")),Cs.width=t.width,Cs.height=t.height;let s=Cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zd=0,Ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(El(s[o].image)):r.push(El(s[o]))}else r=El(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vd=0,Al=new q,xn=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Tn,o=Yi,a=Rn,l=Zn,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=_s(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ko:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ko:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=oc;xn.DEFAULT_ANISOTROPY=1;var Ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,I=(p+1)/2,x=(h+d)/4,v=(u+_)/4,R=(m+g)/4;return M>y&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=x/n,r=v/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=x/s,r=R/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=v/r,s=R/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new xn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cr=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),fo.subVectors(this.max,xr),Is.subVectors(t.a,xr),Ps.subVectors(t.b,xr),Ls.subVectors(t.c,xr),Ni.subVectors(Ps,Is),Fi.subVectors(Ls,Ps),rs.subVectors(Is,Ls);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-rs.z,rs.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,rs.z,0,-rs.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-rs.y,rs.x,0];return!Rl(e,Is,Ps,Ls,fo)||(e=[1,0,0,0,1,0,0,0,1],!Rl(e,Is,Ps,Ls,fo))?!1:(po.crossVectors(Ni,Fi),e=[po.x,po.y,po.z],Rl(e,Is,Ps,Ls,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new q,new q,new q,new q,new q,new q,new q,new q],Hn=new q,uo=new Xn,Is=new q,Ps=new q,Ls=new q,Ni=new q,Fi=new q,rs=new q,xr=new q,fo=new q,po=new q,os=new q;function Rl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){os.fromArray(i,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),h=n.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Hd=new Xn,_r=new q,Cl=new q,Qn=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(Cl)),this.expandByPoint(_r.copy(t.center).sub(Cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ui=new q,Il=new q,mo=new q,Bi=new q,Pl=new q,go=new q,Ll=new q,Ir=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Il.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Il);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=Bi.dot(this.direction),l=-Bi.dot(mo),c=Bi.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Il).addScaledVector(mo,d),f}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){Pl.subVectors(e,t),go.subVectors(n,t),Ll.crossVectors(Pl,go);let o=this.direction.dot(Ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);let l=a*this.direction.dot(go.crossVectors(Bi,go));if(l<0)return null;let c=a*this.direction.dot(Pl.cross(Bi));if(c<0||l+c>o)return null;let h=-a*Bi.dot(Ll);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gd,t,Wd)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Oi.crossVectors(n,wn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Oi.crossVectors(n,wn)),Oi.normalize(),xo.crossVectors(wn,Oi),s[0]=Oi.x,s[4]=xo.x,s[8]=wn.x,s[1]=Oi.y,s[5]=xo.y,s[9]=wn.y,s[2]=Oi.z,s[6]=xo.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],b=n[3],M=n[7],y=n[11],I=n[15],x=s[0],v=s[4],R=s[8],w=s[12],T=s[1],F=s[5],k=s[9],B=s[13],E=s[2],D=s[6],U=s[10],N=s[14],L=s[3],O=s[7],W=s[11],Y=s[15];return r[0]=o*x+a*T+l*E+c*L,r[4]=o*v+a*F+l*D+c*O,r[8]=o*R+a*k+l*U+c*W,r[12]=o*w+a*B+l*N+c*Y,r[1]=h*x+u*T+d*E+f*L,r[5]=h*v+u*F+d*D+f*O,r[9]=h*R+u*k+d*U+f*W,r[13]=h*w+u*B+d*N+f*Y,r[2]=m*x+_*T+g*E+p*L,r[6]=m*v+_*F+g*D+p*O,r[10]=m*R+_*k+g*U+p*W,r[14]=m*w+_*B+g*N+p*Y,r[3]=b*x+M*T+y*E+I*L,r[7]=b*v+M*F+y*D+I*O,r[11]=b*R+M*k+y*U+I*W,r[15]=b*w+M*B+y*N+I*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],b=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,M=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,y=h*_*c-m*u*c+m*a*f-o*_*f-h*a*p+o*u*p,I=m*u*l-h*_*l-m*a*d+o*_*d+h*a*g-o*u*g,x=e*b+n*M+s*y+r*I;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=b*v,t[1]=(_*d*r-u*g*r-_*s*f+n*g*f+u*s*p-n*d*p)*v,t[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*p+n*l*p)*v,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*v,t[4]=M*v,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*v,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*v,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*v,t[8]=y*v,t[9]=(m*u*r-h*_*r-m*n*f+e*_*f+h*n*p-e*u*p)*v,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*p+e*a*p)*v,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*v,t[12]=I*v,t[13]=(h*_*s-m*u*s+m*n*d-e*_*d-h*n*g+e*u*g)*v,t[14]=(m*a*s-o*_*s-m*n*l+e*_*l+o*n*g-e*a*g)*v,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*v,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,b=l*c,M=l*h,y=l*u,I=n.x,x=n.y,v=n.z;return s[0]=(1-(_+p))*I,s[1]=(f+y)*I,s[2]=(m-M)*I,s[3]=0,s[4]=(f-y)*x,s[5]=(1-(d+p))*x,s[6]=(g+b)*x,s[7]=0,s[8]=(m+M)*v,s[9]=(g-b)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),a=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);let c=1/r,h=1/o,u=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=qn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===qn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ar)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=qn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===qn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ar)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ds=new q,Gn=new le,Gd=new q(0,0,0),Wd=new q(1,1,1),Oi=new q,xo=new q,wn=new q,Lh=new le,Dh=new vi,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qd=0,Uh=new q,Us=new vi,fi=new le,_o=new q,vr=new q,Xd=new q,Yd=new vi,kh=new q(1,0,0),Nh=new q(0,1,0),Fh=new q(0,0,1),Bh={type:"added"},Zd={type:"removed"},ks={type:"childadded",child:null},Dl={type:"childremoved",child:null},Te=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new Un,n=new vi,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Jt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Nh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,e){return Uh.copy(t).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Nh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_o.copy(t):_o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(vr,_o,this.up):fi.lookAt(_o,vr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(fi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zd),Dl.child=t,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,Xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Te.DEFAULT_UP=new q(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new q,di=new q,Ul=new q,pi=new q,Ns=new q,Fs=new q,Oh=new q,kl=new q,Nl=new q,Fl=new q,Bl=new Ce,Ol=new Ce,zl=new Ce,Hi=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),di.subVectors(n,e),Ul.subVectors(t,e);let o=Wn.dot(Wn),a=Wn.dot(di),l=Wn.dot(Ul),c=di.dot(di),h=di.dot(Ul),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Bl.setScalar(0),Ol.setScalar(0),zl.setScalar(0),Bl.fromBufferAttribute(t,e),Ol.fromBufferAttribute(t,n),zl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bl,r.x),o.addScaledVector(Ol,r.y),o.addScaledVector(zl,r.z),o}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),di.subVectors(t,e),Wn.cross(di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Wn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ns.subVectors(s,n),Fs.subVectors(r,n),kl.subVectors(t,n);let l=Ns.dot(kl),c=Fs.dot(kl);if(l<=0&&c<=0)return e.copy(n);Nl.subVectors(t,s);let h=Ns.dot(Nl),u=Fs.dot(Nl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ns,o);Fl.subVectors(t,r);let f=Ns.dot(Fl),m=Fs.dot(Fl);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Fs,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Oh.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Oh,a);let p=1/(g+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},vo={h:0,s:0,l:0};function Vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=xc(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Vl(o,r,t+1/3),this.g=Vl(o,r,t),this.b=Vl(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=qu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ue.workingToColorSpace(nn.copy(this),t),Math.round(ae(nn.r*255,0,255))*65536+Math.round(ae(nn.g*255,0,255))*256+Math.round(ae(nn.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Xe){ue.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(vo);let n=Sr(zi.h,vo.h,e),s=Sr(zi.s,vo.s,e),r=Sr(zi.l,vo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Lt;Lt.NAMES=qu;var Jd=0,yi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=xi,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Uo,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Do&&(n.blendSrc=this.blendSrc),this.blendDst!==Uo&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_n=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new q,yo=new fe,$d=0,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$d++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ql,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=on(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hs(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hs(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hs(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ql&&(t.usage=this.usage),t}};var Zs=class extends ke{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var Lr=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dr=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jn=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},jd=0,Dn=new le,Hl=new Te,Bs=new q,Sn=new Xn,yr=new Xn,je=new q,En=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vc(t)?Dr:Lr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,n){return Dn.makeTranslation(t,e,n),this.applyMatrix4(Dn),this}scale(t,e,n){return Dn.makeScale(t,e,n),this.applyMatrix4(Dn),this}lookAt(t){return Hl.lookAt(t),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Sn.min,yr.min),Sn.expandByPoint(je),je.addVectors(Sn.max,yr.max),Sn.expandByPoint(je)):(Sn.expandByPoint(yr.min),Sn.expandByPoint(yr.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(t,c),je.add(Bs)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new q,l[R]=new q;let c=new q,h=new q,u=new q,d=new fe,f=new fe,m=new fe,_=new q,g=new q;function p(R,w,T){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,T),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let F=1/(f.x*m.y-m.x*f.y);isFinite(F)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(F),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(F),a[R].add(_),a[w].add(_),a[T].add(_),l[R].add(g),l[w].add(g),l[T].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,w=b.length;R<w;++R){let T=b[R],F=T.start,k=T.count;for(let B=F,E=F+k;B<E;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new q,y=new q,I=new q,x=new q;function v(R){I.fromBufferAttribute(s,R),x.copy(I);let w=a[R];M.copy(w),M.sub(I.multiplyScalar(I.dot(w))).normalize(),y.crossVectors(x,w);let F=y.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,F)}for(let R=0,w=b.length;R<w;++R){let T=b[R],F=T.start,k=T.count;for(let B=F,E=F+k;B<E;B+=3)v(t.getX(B+0)),v(t.getX(B+1)),v(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new q,r=new q,o=new q,a=new q,l=new q,c=new q,h=new q,u=new q;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new ke(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zh=new le,as=new Ir,bo=new Qn,Vh=new q,Mo=new q,wo=new q,So=new q,Gl=new q,To=new q,Hh=new q,Eo=new q,Ye=class extends Te{constructor(t=new En,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){To.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Gl.fromBufferAttribute(u,t),o?To.addScaledVector(Gl,h):To.addScaledVector(Gl.sub(e),h))}e.add(To)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(bo.containsPoint(as.origin)===!1&&(as.intersectSphere(bo,Vh)===null||as.origin.distanceToSquared(Vh)>(t.far-t.near)**2))&&(zh.copy(r).invert(),as.copy(t.ray).applyMatrix4(zh),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,I=M;y<I;y+=3){let x=a.getX(y),v=a.getX(y+1),R=a.getX(y+2);s=Ao(this,p,t,n,c,h,u,x,v,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=Ao(this,o,t,n,c,h,u,b,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,I=M;y<I;y+=3){let x=y,v=y+1,R=y+2;s=Ao(this,p,t,n,c,h,u,x,v,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=g,M=g+1,y=g+2;s=Ao(this,o,t,n,c,h,u,b,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Kd(i,t,e,n,s,r,o,a){let l;if(t.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Eo);return c<e.near||c>e.far?null:{distance:c,point:Eo.clone(),object:i}}function Ao(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Mo),i.getVertexPosition(l,wo),i.getVertexPosition(c,So);let h=Kd(i,t,e,n,Mo,wo,So,Hh);if(h){let u=new q;Hi.getBarycoord(Hh,Mo,wo,So,u),s&&(h.uv=Hi.getInterpolatedAttribute(s,a,l,c,u,new fe)),r&&(h.uv1=Hi.getInterpolatedAttribute(r,a,l,c,u,new fe)),o&&(h.normal=Hi.getInterpolatedAttribute(o,a,l,c,u,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new q,materialIndex:0};Hi.getNormal(Mo,wo,So,d.normal),h.face=d,h.barycoord=u}return h}var an=class i extends En{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jn(c,3)),this.setAttribute("normal",new jn(h,3)),this.setAttribute("uv",new jn(u,2));function m(_,g,p,b,M,y,I,x,v,R,w){let T=y/v,F=I/R,k=y/2,B=I/2,E=x/2,D=v+1,U=R+1,N=0,L=0,O=new q;for(let W=0;W<U;W++){let Y=W*F-B;for(let et=0;et<D;et++){let dt=et*T-k;O[_]=dt*b,O[g]=Y*M,O[p]=E,c.push(O.x,O.y,O.z),O[_]=0,O[g]=0,O[p]=x>0?1:-1,h.push(O.x,O.y,O.z),u.push(et/v),u.push(1-W/R),N+=1}}for(let W=0;W<R;W++)for(let Y=0;Y<v;Y++){let et=d+Y+D*W,dt=d+Y+D*(W+1),vt=d+(Y+1)+D*(W+1),Mt=d+(Y+1)+D*W;l.push(et,dt,Mt),l.push(dt,vt,Mt),L+=6}a.addGroup(f,L,w),f+=L,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Qd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Xu={clone:vs,merge:sn},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=Qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ur=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new q,Gh=new fe,Wh=new fe,pn=class extends Ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,Gh,Wh),e.subVectors(Wh,Gh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Os=-90,zs=1,Vo=class extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Os,zs,t,e);s.layers=this.layers,this.add(s);let r=new pn(Os,zs,t,e);r.layers=this.layers,this.add(r);let o=new pn(Os,zs,t,e);o.layers=this.layers,this.add(o);let a=new pn(Os,zs,t,e);a.layers=this.layers,this.add(a);let l=new pn(Os,zs,t,e);l.layers=this.layers,this.add(l);let c=new pn(Os,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},kr=class extends xn{constructor(t=[],e=gs,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ho=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Si});r.uniforms.tEquirect.value=e;let o=new Ye(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Tn),new Vo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},mn=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},np={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(np)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var bi=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qh=new q,Xh=new Ce,Yh=new Ce,ip=new q,Zh=new le,Ro=new q,Wl=new Qn,Jh=new le,ql=new Ir,Nr=class extends Ye{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zl,this.bindMatrix=new le,this.bindMatrixInverse=new le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ro),this.boundingBox.expandByPoint(Ro)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ro),this.boundingSphere.expandByPoint(Ro)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wl.copy(this.boundingSphere),Wl.applyMatrix4(s),t.ray.intersectsSphere(Wl)!==!1&&(Jh.copy(s).invert(),ql.copy(t.ray).applyMatrix4(Jh),!(this.boundingBox!==null&&ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ql)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ce,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Xh.fromBufferAttribute(s.attributes.skinIndex,t),Yh.fromBufferAttribute(s.attributes.skinWeight,t),qh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Yh.getComponent(r);if(o!==0){let a=Xh.getComponent(r);Zh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(ip.copy(qh).applyMatrix4(Zh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Go=class extends Te{constructor(){super(),this.isBone=!0,this.type="Bone"}},fs=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=gn,h=gn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$h=new le,sp=new le,Fr=class i{constructor(t=[],e=[]){this.uuid=_s(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new le)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new le;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:sp;$h.multiplyMatrices(a,e[r]),$h.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new fs(e,t,t,Rn,Nn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Go),this.bones.push(o),this.boneInverses.push(new le().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Mi=class extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new le,jh=new le,Co=[],Kh=new Xn,rp=new le,br=new Ye,Mr=new Qn,Ke=class extends Ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Kh.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Kh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Mr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),jh.multiplyMatrices(n,Vs),br.matrixWorld=jh,br.raycast(t,Co);for(let o=0,a=Co.length;o<a;o++){let l=Co[o];l.instanceId=r,l.object=this,e.push(l)}Co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,ga,Nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xl=new q,op=new q,ap=new Jt,$n=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xl.subVectors(n,e).cross(op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ap.getNormalMatrix(t),s=this.coplanarPoint(Xl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new Qn,lp=new fe(.5,.5),Io=new q,$s=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],b=r[12],M=r[13],y=r[14],I=r[15];if(s[0].setComponents(c-o,f-h,p-m,I-b).normalize(),s[1].setComponents(c+o,f+h,p+m,I+b).normalize(),s[2].setComponents(c+a,f+u,p+_,I+M).normalize(),s[3].setComponents(c-a,f-u,p-_,I-M).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,p-g,I-y).normalize();else if(s[4].setComponents(c-l,f-d,p-g,I-y).normalize(),e===qn)s[5].setComponents(c+l,f+d,p+g,I+y).normalize();else if(e===Ar)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=lp.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Io.x=s.normal.x>0?t.max.x:t.min.x,Io.y=s.normal.y>0?t.max.y:t.min.y,Io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Br=class extends xn{constructor(t,e,n=Zi,s,r,o,a=gn,l=gn,c,h=Ws,u=1){if(h!==Ws&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Or=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var wi=class i extends En{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let b=p*d-o;for(let M=0;M<c;M++){let y=M*u-r;m.push(y,-b,0),_.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let M=b+c*p,y=b+c*(p+1),I=b+1+c*(p+1),x=b+1+c*p;f.push(M,y,x),f.push(y,I,x)}this.setIndex(f),this.setAttribute("position",new jn(m,3)),this.setAttribute("normal",new jn(_,3)),this.setAttribute("uv",new jn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var zr=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var cn=class extends yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wo=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qo=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Po(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xo=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $l:r=t,a=2*e-n;break;case jl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:o=t,l=2*n-e;break;case jl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,b=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+b*o[c+I]+M*o[l+I]+y*o[u+I];return r}},Yo=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Zo=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Po(e,this.TimeBufferType),this.values=Po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Po(t.times,Array),values:Po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tr:e=this.InterpolantFactoryMethodDiscrete;break;case Fo:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Fo;var qi=class extends An{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Tr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="color";var $o=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="number";var jo=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)vi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vr=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends An{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Tr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="vector";var Qo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yu=new Qo,ta=class{constructor(t){this.manager=t!==void 0?t:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ps=class extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Yl=new le,Qh=new q,tu=new q,tc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qh),tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tu),e.updateMatrixWorld(),Yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yn=class extends Ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ec=class extends tc{constructor(){super(new Yn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ti=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new ec}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Gr=class extends En{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ea=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var bc="\\[\\]\\.:\\/",hp=new RegExp("["+bc+"]","g"),Mc="[^"+bc+"]",up="[^"+bc.replace("\\.","")+"]",fp=/((?:WC+[\/:])*)/.source.replace("WC",Mc),dp=/(WCOD+)?/.source.replace("WCOD",up),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),gp=new RegExp("^"+fp+dp+pp+mp+"$"),xp=["material","materials","bones","map"],nc=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(t){let e=gp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=nc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jx=new Float32Array(1);function wc(i,t,e,n){let s=_p(n);switch(e){case fc:return i*t;case ga:return i*t/s.components*s.byteLength;case xa:return i*t/s.components*s.byteLength;case pc:return i*t*2/s.components*s.byteLength;case _a:return i*t*2/s.components*s.byteLength;case dc:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case va:return i*t*4/s.components*s.byteLength;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:case wa:return Math.max(i,16)*Math.max(t,8)/4;case ya:case Ma:return Math.max(i,8)*Math.max(t,8)/2;case Sa:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Va:case Ha:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wa:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _p(i){switch(i){case Zn:case lc:return{byteLength:1,components:1};case js:case cc:case Ks:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case Zi:case da:case Nn:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _f(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wp=`#define PI 3.141592653589793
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
} // validated`,qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,vm=`struct PhysicalMaterial {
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
}`,ym=`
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`uniform float scale;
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,N0=`#define LAMBERT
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
}`,F0=`#define LAMBERT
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
}`,B0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,z0=`#define NORMAL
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
}`,V0=`#define NORMAL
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
}`,H0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,W0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,X0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,Z0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,j0=`uniform vec3 color;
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
}`,K0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:bp,alphahash_pars_fragment:Mp,alphamap_fragment:wp,alphamap_pars_fragment:Sp,alphatest_fragment:Tp,alphatest_pars_fragment:Ep,aomap_fragment:Ap,aomap_pars_fragment:Rp,batching_pars_vertex:Cp,batching_vertex:Ip,begin_vertex:Pp,beginnormal_vertex:Lp,bsdfs:Dp,iridescence_fragment:Up,bumpmap_pars_fragment:kp,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:Bp,clipping_planes_vertex:Op,color_fragment:zp,color_pars_fragment:Vp,color_pars_vertex:Hp,color_vertex:Gp,common:Wp,cube_uv_reflection_fragment:qp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:Yp,displacementmap_vertex:Zp,emissivemap_fragment:Jp,emissivemap_pars_fragment:$p,colorspace_fragment:jp,colorspace_pars_fragment:Kp,envmap_fragment:Qp,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:om,fog_pars_fragment:am,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:_m,lights_physical_pars_fragment:vm,lights_fragment_begin:ym,lights_fragment_maps:bm,lights_fragment_end:Mm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Em,map_fragment:Am,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Im,metalnessmap_fragment:Pm,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Dm,morphcolor_vertex:Um,morphnormal_vertex:km,morphtarget_pars_vertex:Nm,morphtarget_vertex:Fm,normal_fragment_begin:Bm,normal_fragment_maps:Om,normal_pars_fragment:zm,normal_pars_vertex:Vm,normal_vertex:Hm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:Ym,opaque_fragment:Zm,packing:Jm,premultiplied_alpha_fragment:$m,project_vertex:jm,dithering_fragment:Km,dithering_pars_fragment:Qm,roughnessmap_fragment:t0,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:o0,skinning_pars_vertex:a0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:f0,tonemapping_pars_fragment:d0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:x0,uv_vertex:_0,worldpos_vertex:v0,background_vert:y0,background_frag:b0,backgroundCube_vert:M0,backgroundCube_frag:w0,cube_vert:S0,cube_frag:T0,depth_vert:E0,depth_frag:A0,distanceRGBA_vert:R0,distanceRGBA_frag:C0,equirect_vert:I0,equirect_frag:P0,linedashed_vert:L0,linedashed_frag:D0,meshbasic_vert:U0,meshbasic_frag:k0,meshlambert_vert:N0,meshlambert_frag:F0,meshmatcap_vert:B0,meshmatcap_frag:O0,meshnormal_vert:z0,meshnormal_frag:V0,meshphong_vert:H0,meshphong_frag:G0,meshphysical_vert:W0,meshphysical_frag:q0,meshtoon_vert:X0,meshtoon_frag:Y0,points_vert:Z0,points_frag:J0,shadow_vert:$0,shadow_frag:j0,sprite_vert:K0,sprite_frag:Q0},yt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ni={basic:{uniforms:sn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:sn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:sn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:sn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:sn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:sn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:sn([yt.points,yt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:sn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:sn([yt.common,yt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:sn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:sn([yt.sprite,yt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:sn([yt.common,yt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:sn([yt.lights,yt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};ni.physical={uniforms:sn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Ja={r:0,b:0,g:0},ys=new Un,tg=new le;function eg(i,t,e,n,s,r,o){let a=new Lt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function _(M){let y=!1,I=m(M);I===null?p(a,l):I&&I.isColor&&(p(I,1),y=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,y){let I=m(y);I&&(I.isCubeTexture||I.mapping===qr)?(h===void 0&&(h=new Ye(new an(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:vs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,v,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(y.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(ys)),h.material.toneMapped=ue.getTransfer(I.colorSpace)!==be,(u!==I||d!==I.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,d=I.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new Ye(new wi(2,2),new ln({name:"BackgroundMaterial",uniforms:vs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ue.getTransfer(I.colorSpace)!==be,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||d!==I.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=I,d=I.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(Ja,yc(i)),n.buffers.color.setClear(Ja.r,Ja.g,Ja.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:g,dispose:b}}function ng(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(T,F,k,B,E){let D=!1,U=u(B,k,F);r!==U&&(r=U,c(r.object)),D=f(T,B,k,E),D&&m(T,B,k,E),E!==null&&t.update(E,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(T,F,k,B),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,F,k){let B=k.wireframe===!0,E=n[T.id];E===void 0&&(E={},n[T.id]=E);let D=E[F.id];D===void 0&&(D={},E[F.id]=D);let U=D[B];return U===void 0&&(U=d(l()),D[B]=U),U}function d(T){let F=[],k=[],B=[];for(let E=0;E<e;E++)F[E]=0,k[E]=0,B[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:B,object:T,attributes:{},index:null}}function f(T,F,k,B){let E=r.attributes,D=F.attributes,U=0,N=k.getAttributes();for(let L in N)if(N[L].location>=0){let W=E[L],Y=D[L];if(Y===void 0&&(L==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),L==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),W===void 0||W.attribute!==Y||Y&&W.data!==Y.data)return!0;U++}return r.attributesNum!==U||r.index!==B}function m(T,F,k,B){let E={},D=F.attributes,U=0,N=k.getAttributes();for(let L in N)if(N[L].location>=0){let W=D[L];W===void 0&&(L==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),L==="instanceColor"&&T.instanceColor&&(W=T.instanceColor));let Y={};Y.attribute=W,W&&W.data&&(Y.data=W.data),E[L]=Y,U++}r.attributes=E,r.attributesNum=U,r.index=B}function _(){let T=r.newAttributes;for(let F=0,k=T.length;F<k;F++)T[F]=0}function g(T){p(T,0)}function p(T,F){let k=r.newAttributes,B=r.enabledAttributes,E=r.attributeDivisors;k[T]=1,B[T]===0&&(i.enableVertexAttribArray(T),B[T]=1),E[T]!==F&&(i.vertexAttribDivisor(T,F),E[T]=F)}function b(){let T=r.newAttributes,F=r.enabledAttributes;for(let k=0,B=F.length;k<B;k++)F[k]!==T[k]&&(i.disableVertexAttribArray(k),F[k]=0)}function M(T,F,k,B,E,D,U){U===!0?i.vertexAttribIPointer(T,F,k,E,D):i.vertexAttribPointer(T,F,k,B,E,D)}function y(T,F,k,B){_();let E=B.attributes,D=k.getAttributes(),U=F.defaultAttributeValues;for(let N in D){let L=D[N];if(L.location>=0){let O=E[N];if(O===void 0&&(N==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),N==="instanceColor"&&T.instanceColor&&(O=T.instanceColor)),O!==void 0){let W=O.normalized,Y=O.itemSize,et=t.get(O);if(et===void 0)continue;let dt=et.buffer,vt=et.type,Mt=et.bytesPerElement,X=vt===i.INT||vt===i.UNSIGNED_INT||O.gpuType===da;if(O.isInterleavedBufferAttribute){let j=O.data,Q=j.stride,at=O.offset;if(j.isInstancedInterleavedBuffer){for(let Et=0;Et<L.locationSize;Et++)p(L.location+Et,j.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Et=0;Et<L.locationSize;Et++)g(L.location+Et);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Et=0;Et<L.locationSize;Et++)M(L.location+Et,Y/L.locationSize,vt,W,Q*Mt,(at+Y/L.locationSize*Et)*Mt,X)}else{if(O.isInstancedBufferAttribute){for(let j=0;j<L.locationSize;j++)p(L.location+j,O.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let j=0;j<L.locationSize;j++)g(L.location+j);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let j=0;j<L.locationSize;j++)M(L.location+j,Y/L.locationSize,vt,W,Y*Mt,Y/L.locationSize*j*Mt,X)}}else if(U!==void 0){let W=U[N];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(L.location,W);break;case 3:i.vertexAttrib3fv(L.location,W);break;case 4:i.vertexAttrib4fv(L.location,W);break;default:i.vertexAttrib1fv(L.location,W)}}}}b()}function I(){R();for(let T in n){let F=n[T];for(let k in F){let B=F[k];for(let E in B)h(B[E].object),delete B[E];delete F[k]}delete n[T]}}function x(T){if(n[T.id]===void 0)return;let F=n[T.id];for(let k in F){let B=F[k];for(let E in B)h(B[E].object),delete B[E];delete F[k]}delete n[T.id]}function v(T){for(let F in n){let k=n[F];if(k[T.id]===void 0)continue;let B=k[T.id];for(let E in B)h(B[E].object),delete B[E];delete k[T.id]}}function R(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:x,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function ig(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Rn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let R=v===Ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Zn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==Nn&&!R)}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:I,maxSamples:x}}function rg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $n,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,M=b*4,y=p.clippingState||null;l.value=y,y=h(m,d,M,f);for(let I=0;I!==M;++I)y[I]=e[I];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==_;++M,y+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function og(i){let t=new WeakMap;function e(o,a){return a===ha?o.mapping=gs:a===ua&&(o.mapping=xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ha||a===ua)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ho(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var nr=4,Zu=[.125,.215,.35,.446,.526,.582],ws=20,Sc=new Yn,Ju=new Lt,Tc=null,Ec=0,Ac=0,Rc=!1,Ms=(1+Math.sqrt(5))/2,er=1/Ms,$u=[new q(-Ms,er,0),new q(Ms,er,0),new q(-er,0,Ms),new q(er,0,Ms),new q(0,Ms,-er),new q(0,Ms,er),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],ag=new q,Ka=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ag}=r;Tc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tc,Ec,Ac),this._renderer.xr.enabled=Rc,t.scissorTest=!1,$a(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Ks,format:Rn,colorSpace:us,depthBuffer:!1},s=ju(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ju(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lg(r)),this._blurMaterial=cg(r,t,e)}return s}_compileMaterial(t){let e=new Ye(this._lodPlanes[0],t);this._renderer.compile(e,Sc)}_sceneToCubeUV(t,e,n,s,r){let l=new pn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ju),u.toneMapping=Ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new _n({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new Ye(new an,_),p=!1,b=t.background;b?b.isColor&&(_.color.copy(b),t.background=null,p=!0):(_.color.copy(Ju),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let I=this._cubeSize;$a(s,y*I,M>2?I:0,I,I),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gs||t.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ku());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;$a(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Sc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$u[(s-r-1)%$u.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ye(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ws-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):ws;g>ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let p=[],b=0;for(let v=0;v<ws;++v){let R=v/_,w=Math.exp(-R*R/2);p.push(w),v===0?b+=w:v<g&&(b+=2*w)}for(let v=0;v<p.length;v++)p[v]=p[v]/b;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let y=this._sizeLods[s],I=3*y*(s>M-nr?s-M+nr:0),x=4*(this._cubeSize-y);$a(e,I,x,3*y,2*y),l.setRenderTarget(e),l.render(u,Sc)}};function lg(i){let t=[],e=[],n=[],s=i,r=i-nr+1+Zu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-nr?l=Zu[o-i+nr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*f),M=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let x=0;x<f;x++){let v=x%3*2/3-1,R=x>2?0:-1,w=[v,R,0,v+2/3,R,0,v+2/3,R+1,0,v,R,0,v+2/3,R+1,0,v,R+1,0];b.set(w,_*m*x),M.set(d,g*m*x);let T=[x,x,x,x,x,x];y.set(T,p*m*x)}let I=new En;I.setAttribute("position",new ke(b,_)),I.setAttribute("uv",new ke(M,g)),I.setAttribute("faceIndex",new ke(y,p)),t.push(I),s>nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ju(i,t,e){let n=new Kn(i,t,e);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $a(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cg(i,t,e){let n=new Float32Array(ws),s=new q(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Ku(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Qu(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Bc(){return`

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
	`}function hg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ha||l===ua,h=l===gs||l===xs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ka(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ka(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ug(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let M=0,y=b.length;M<y;M+=3){let I=b[M+0],x=b[M+1],v=b[M+2];d.push(I,x,x,v,v,I)}}else if(m!==void 0){let b=m.array;_=m.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let I=M+0,x=M+1,v=M+2;d.push(I,x,x,v,v,I)}}else return;let g=new(vc(d)?Dr:Lr)(d,1);g.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function dg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*_[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mg(i,t,e){let n=new WeakMap,s=new Ce;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,I=1;y>t.maxTextureSize&&(I=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let x=new Float32Array(y*I*4*u),v=new Cr(x,y,I,u);v.type=Nn,v.needsUpdate=!0;let R=M*4;for(let T=0;T<u;T++){let F=g[T],k=p[T],B=b[T],E=y*I*4*T;for(let D=0;D<F.count;D++){let U=D*R;f===!0&&(s.fromBufferAttribute(F,D),x[E+U+0]=s.x,x[E+U+1]=s.y,x[E+U+2]=s.z,x[E+U+3]=0),m===!0&&(s.fromBufferAttribute(k,D),x[E+U+4]=s.x,x[E+U+5]=s.y,x[E+U+6]=s.z,x[E+U+7]=0),_===!0&&(s.fromBufferAttribute(B,D),x[E+U+8]=s.x,x[E+U+9]=s.y,x[E+U+10]=s.z,x[E+U+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new fe(y,I)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var vf=new xn,tf=new Br(1,1),yf=new Cr,bf=new zo,Mf=new kr,ef=[],nf=[],sf=new Float32Array(16),rf=new Float32Array(9),of=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ef[s];if(r===void 0&&(r=new Float32Array(s),ef[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qa(i,t){let e=nf[t];e===void 0&&(e=new Int32Array(t),nf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;of.set(n),i.uniformMatrix2fv(this.addr,!1,of),Je(e,n)}}function Mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;rf.set(n),i.uniformMatrix3fv(this.addr,!1,rf),Je(e,n)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;sf.set(n),i.uniformMatrix4fv(this.addr,!1,sf),Je(e,n)}}function Sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function Rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function Lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(tf.compareFunction=mc,r=tf):r=vf,e.setTexture2D(t||r,s)}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bf,s)}function Ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Mf,s)}function kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yf,s)}function Ng(i){switch(i){case 5126:return xg;case 35664:return _g;case 35665:return vg;case 35666:return yg;case 35674:return bg;case 35675:return Mg;case 35676:return wg;case 5124:case 35670:return Sg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return Ag;case 5125:return Rg;case 36294:return Cg;case 36295:return Ig;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return kg}}function Fg(i,t){i.uniform1fv(this.addr,t)}function Bg(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function Og(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function zg(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function Vg(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hg(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gg(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wg(i,t){i.uniform1iv(this.addr,t)}function qg(i,t){i.uniform2iv(this.addr,t)}function Xg(i,t){i.uniform3iv(this.addr,t)}function Yg(i,t){i.uniform4iv(this.addr,t)}function Zg(i,t){i.uniform1uiv(this.addr,t)}function Jg(i,t){i.uniform2uiv(this.addr,t)}function $g(i,t){i.uniform3uiv(this.addr,t)}function jg(i,t){i.uniform4uiv(this.addr,t)}function Kg(i,t,e){let n=this.cache,s=t.length,r=Qa(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vf,r[o])}function Qg(i,t,e){let n=this.cache,s=t.length,r=Qa(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bf,r[o])}function t1(i,t,e){let n=this.cache,s=t.length,r=Qa(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Mf,r[o])}function e1(i,t,e){let n=this.cache,s=t.length,r=Qa(e,s);Ze(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yf,r[o])}function n1(i){switch(i){case 5126:return Fg;case 35664:return Bg;case 35665:return Og;case 35666:return zg;case 35674:return Vg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return qg;case 35668:case 35672:return Xg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return Jg;case 36295:return $g;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}var Ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ng(e.type)}},Pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n1(e.type)}},Lc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Cc=/(\w+)(\])?(\[|\.)?/g;function af(i,t){i.seq.push(t),i.map[t.id]=t}function i1(i,t,e){let n=i.name,s=n.length;for(Cc.lastIndex=0;;){let r=Cc.exec(n),o=Cc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){af(e,c===void 0?new Ic(a,i,t):new Pc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Lc(a),af(e,u)),e=u}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);i1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function lf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var s1=37297,r1=0;function o1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var cf=new Jt;function a1(i){ue._getMatrix(cf,ue.workingColorSpace,i);let t=`mat3( ${cf.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Er:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+o1(i.getShaderSource(t),a)}else return r}function l1(i,t){let e=a1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c1(i,t){let e;switch(t){case Su:e="Linear";break;case Tu:e="Reinhard";break;case Eu:e="Cineon";break;case Au:e="ACESFilmic";break;case Cu:e="AgX";break;case Iu:e="Neutral";break;case Ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ja=new q;function h1(){ue.getLuminanceCoefficients(ja);let i=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function f1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function jr(i){return i!==""}function uf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ff(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(i){return i.replace(p1,g1)}var m1=new Map;function g1(i,t){let e=ee[t];if(e===void 0){let n=m1.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Dc(e)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(i){return i.replace(x1,_1)}function _1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function v1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ms?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===iu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function y1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case xs:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function b1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xs:t="ENVMAP_MODE_REFRACTION";break}return t}function M1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ca:t="ENVMAP_BLENDING_MULTIPLY";break;case Mu:t="ENVMAP_BLENDING_MIX";break;case wu:t="ENVMAP_BLENDING_ADD";break}return t}function w1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function S1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=v1(e),c=y1(e),h=b1(e),u=M1(e),d=w1(e),f=u1(e),m=f1(r),_=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jr).join(`
`),p.length>0&&(p+=`
`)):(g=[pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),p=[pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ti?c1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,l1("linearToOutputTexel",e.outputColorSpace),h1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),o=Dc(o),o=uf(o,e),o=ff(o,e),a=Dc(a),a=uf(a,e),a=ff(a,e),o=df(o),a=df(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+g+o,y=b+p+a,I=lf(s,s.VERTEX_SHADER,M),x=lf(s,s.FRAGMENT_SHADER,y);s.attachShader(_,I),s.attachShader(_,x),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(F){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(I)||"",E=s.getShaderInfoLog(x)||"",D=k.trim(),U=B.trim(),N=E.trim(),L=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,I,x);else{let W=hf(s,I,"vertex"),Y=hf(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+W+`
`+Y)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||N==="")&&(O=!1);O&&(F.diagnostics={runnable:L,programLog:D,vertexShader:{log:U,prefix:g},fragmentShader:{log:N,prefix:p}})}s.deleteShader(I),s.deleteShader(x),R=new ir(s,_),w=d1(s,_)}let R;this.getUniforms=function(){return R===void 0&&v(this),R};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,s1)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=x,this}var T1=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kc(t),e.set(t,n)),n}},kc=class{constructor(t){this.id=T1++,this.code=t,this.usedTimes=0}};function E1(i,t,e,n,s,r,o){let a=new Pr,l=new Uc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,T,F,k,B){let E=k.fog,D=B.geometry,U=w.isMeshStandardMaterial?k.environment:null,N=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),L=N&&N.mapping===qr?N.image.height:null,O=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Y=W!==void 0?W.length:0,et=0;D.morphAttributes.position!==void 0&&(et=1),D.morphAttributes.normal!==void 0&&(et=2),D.morphAttributes.color!==void 0&&(et=3);let dt,vt,Mt,X;if(O){let _e=ni[O];dt=_e.vertexShader,vt=_e.fragmentShader}else dt=w.vertexShader,vt=w.fragmentShader,l.update(w),Mt=l.getVertexShaderID(w),X=l.getFragmentShaderID(w);let j=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),at=B.isInstancedMesh===!0,Et=B.isBatchedMesh===!0,te=!!w.map,We=!!w.matcap,A=!!N,st=!!w.aoMap,tt=!!w.lightMap,ct=!!w.bumpMap,ot=!!w.normalMap,Ot=!!w.displacementMap,gt=!!w.emissiveMap,Ut=!!w.metalnessMap,$t=!!w.roughnessMap,me=w.anisotropy>0,P=w.clearcoat>0,S=w.dispersion>0,G=w.iridescence>0,$=w.sheen>0,rt=w.transmission>0,K=me&&!!w.anisotropyMap,kt=P&&!!w.clearcoatMap,pt=P&&!!w.clearcoatNormalMap,Nt=P&&!!w.clearcoatRoughnessMap,Ft=G&&!!w.iridescenceMap,ut=G&&!!w.iridescenceThicknessMap,St=$&&!!w.sheenColorMap,Wt=$&&!!w.sheenRoughnessMap,Bt=!!w.specularMap,bt=!!w.specularColorMap,jt=!!w.specularIntensityMap,z=rt&&!!w.transmissionMap,ft=rt&&!!w.thicknessMap,xt=!!w.gradientMap,It=!!w.alphaMap,lt=w.alphaTest>0,it=!!w.alphaHash,Dt=!!w.extensions,Zt=Ti;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let Re={shaderID:O,shaderType:w.type,shaderName:w.name,vertexShader:dt,fragmentShader:vt,defines:w.defines,customVertexShaderID:Mt,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Et,batchingColor:Et&&B._colorsTexture!==null,instancing:at,instancingColor:at&&B.instanceColor!==null,instancingMorph:at&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:us,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:We,envMap:A,envMapMode:A&&N.mapping,envMapCubeUVHeight:L,aoMap:st,lightMap:tt,bumpMap:ct,normalMap:ot,displacementMap:d&&Ot,emissiveMap:gt,normalMapObjectSpace:ot&&w.normalMapType===ku,normalMapTangentSpace:ot&&w.normalMapType===Za,metalnessMap:Ut,roughnessMap:$t,anisotropy:me,anisotropyMap:K,clearcoat:P,clearcoatMap:kt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Nt,dispersion:S,iridescence:G,iridescenceMap:Ft,iridescenceThicknessMap:ut,sheen:$,sheenColorMap:St,sheenRoughnessMap:Wt,specularMap:Bt,specularColorMap:bt,specularIntensityMap:jt,transmission:rt,transmissionMap:z,thicknessMap:ft,gradientMap:xt,opaque:w.transparent===!1&&w.blending===xi&&w.alphaToCoverage===!1,alphaMap:It,alphaTest:lt,alphaHash:it,combine:w.combine,mapUv:te&&_(w.map.channel),aoMapUv:st&&_(w.aoMap.channel),lightMapUv:tt&&_(w.lightMap.channel),bumpMapUv:ct&&_(w.bumpMap.channel),normalMapUv:ot&&_(w.normalMap.channel),displacementMapUv:Ot&&_(w.displacementMap.channel),emissiveMapUv:gt&&_(w.emissiveMap.channel),metalnessMapUv:Ut&&_(w.metalnessMap.channel),roughnessMapUv:$t&&_(w.roughnessMap.channel),anisotropyMapUv:K&&_(w.anisotropyMap.channel),clearcoatMapUv:kt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:pt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:St&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&_(w.sheenRoughnessMap.channel),specularMapUv:Bt&&_(w.specularMap.channel),specularColorMapUv:bt&&_(w.specularColorMap.channel),specularIntensityMapUv:jt&&_(w.specularIntensityMap.channel),transmissionMapUv:z&&_(w.transmissionMap.channel),thicknessMapUv:ft&&_(w.thicknessMap.channel),alphaMapUv:It&&_(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ot||me),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(te||It),fog:!!E,useFog:w.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:B.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:et,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&ue.getTransfer(w.map.colorSpace)===be,decodeVideoTextureEmissive:gt&&w.emissiveMap.isVideoTexture===!0&&ue.getTransfer(w.emissiveMap.colorSpace)===be,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===kn,flipSided:w.side===hn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Dt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&w.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function p(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)T.push(F),T.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(b(T,w),M(T,w),T.push(i.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function b(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function M(w,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let T=m[w.type],F;if(T){let k=ni[T];F=Xu.clone(k.uniforms)}else F=w.uniforms;return F}function I(w,T){let F;for(let k=0,B=h.length;k<B;k++){let E=h[k];if(E.cacheKey===T){F=E,++F.usedTimes;break}}return F===void 0&&(F=new S1(i,T,w,r),h.push(F)),F}function x(w){if(--w.usedTimes===0){let T=h.indexOf(w);h[T]=h[h.length-1],h.pop(),w.destroy()}}function v(w){l.remove(w)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:I,releaseProgram:x,releaseShaderCache:v,programs:h,dispose:R}}function A1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function R1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function mf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,_,g){let p=o(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||R1),n.length>1&&n.sort(d||mf),s.length>1&&s.sort(d||mf)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function C1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new gf,i.set(n,[o])):s>=r.length?(o=new gf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function I1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new Lt};break;case"SpotLight":e={position:new q,direction:new q,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function P1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var L1=0;function D1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function U1(i){let t=new I1,e=P1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let s=new q,r=new le,o=new le;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,b=0,M=0,y=0,I=0,x=0,v=0;c.sort(D1);for(let w=0,T=c.length;w<T;w++){let F=c[w],k=F.color,B=F.intensity,E=F.distance,D=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=k.r*B,u+=k.g*B,d+=k.b*B;else if(F.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(F.sh.coefficients[U],B);v++}else if(F.isDirectionalLight){let U=t.get(F);if(U.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let N=F.shadow,L=e.get(F);L.shadowIntensity=N.intensity,L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,n.directionalShadow[f]=L,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=F.shadow.matrix,b++}n.directional[f]=U,f++}else if(F.isSpotLight){let U=t.get(F);U.position.setFromMatrixPosition(F.matrixWorld),U.color.copy(k).multiplyScalar(B),U.distance=E,U.coneCos=Math.cos(F.angle),U.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),U.decay=F.decay,n.spot[_]=U;let N=F.shadow;if(F.map&&(n.spotLightMap[I]=F.map,I++,N.updateMatrices(F),F.castShadow&&x++),n.spotLightMatrix[_]=N.matrix,F.castShadow){let L=e.get(F);L.shadowIntensity=N.intensity,L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,n.spotShadow[_]=L,n.spotShadowMap[_]=D,y++}_++}else if(F.isRectAreaLight){let U=t.get(F);U.color.copy(k).multiplyScalar(B),U.halfWidth.set(F.width*.5,0,0),U.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=U,g++}else if(F.isPointLight){let U=t.get(F);if(U.color.copy(F.color).multiplyScalar(F.intensity),U.distance=F.distance,U.decay=F.decay,F.castShadow){let N=F.shadow,L=e.get(F);L.shadowIntensity=N.intensity,L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,L.shadowCameraNear=N.camera.near,L.shadowCameraFar=N.camera.far,n.pointShadow[m]=L,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=F.shadow.matrix,M++}n.point[m]=U,m++}else if(F.isHemisphereLight){let U=t.get(F);U.skyColor.copy(F.color).multiplyScalar(B),U.groundColor.copy(F.groundColor).multiplyScalar(B),n.hemi[p]=U,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==I||R.numLightProbes!==v)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+I-x,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=v,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=I,R.numLightProbes=v,n.version=L1++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let M=c[p];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function xf(i){let t=new U1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function k1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xf(i),t.set(s,[a])):r>=o.length?(a=new xf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`;function B1(i,t,e){let n=new $s,s=new fe,r=new fe,o=new Ce,a=new Wo({depthPacking:Uu}),l=new qo,c={},h=e.maxTextureSize,u={[gi]:hn,[hn]:gi,[kn]:kn},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:N1,fragmentShader:F1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new En;m.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ye(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let p=this.type;this.render=function(x,v,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;let w=i.getRenderTarget(),T=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Si),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=p!==ei&&this.type===ei,E=p===ei&&this.type!==ei;for(let D=0,U=x.length;D<U;D++){let N=x[D],L=N.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let O=L.getFrameExtents();if(s.multiply(O),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,L.mapSize.y=r.y)),L.map===null||B===!0||E===!0){let Y=this.type!==ei?{minFilter:gn,magFilter:gn}:{};L.map!==null&&L.map.dispose(),L.map=new Kn(s.x,s.y,Y),L.map.texture.name=N.name+".shadowMap",L.camera.updateProjectionMatrix()}i.setRenderTarget(L.map),i.clear();let W=L.getViewportCount();for(let Y=0;Y<W;Y++){let et=L.getViewport(Y);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),k.viewport(o),L.updateMatrices(N,Y),n=L.getFrustum(),y(v,R,L.camera,N,this.type)}L.isPointLightShadow!==!0&&this.type===ei&&b(L,R),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,T,F)};function b(x,v){let R=t.update(_);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Kn(s.x,s.y)),d.uniforms.shadow_pass.value=x.map.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(v,null,R,d,_,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(v,null,R,f,_,null)}function M(x,v,R,w){let T=null,F=R.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(F!==void 0)T=F;else if(T=R.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let k=T.uuid,B=v.uuid,E=c[k];E===void 0&&(E={},c[k]=E);let D=E[B];D===void 0&&(D=T.clone(),E[B]=D,v.addEventListener("dispose",I)),T=D}if(T.visible=v.visible,T.wireframe=v.wireframe,w===ei?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:u[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,R.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let k=i.properties.get(T);k.light=R}return T}function y(x,v,R,w,T){if(x.visible===!1)return;if(x.layers.test(v.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&T===ei)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,x.matrixWorld);let B=t.update(x),E=x.material;if(Array.isArray(E)){let D=B.groups;for(let U=0,N=D.length;U<N;U++){let L=D[U],O=E[L.materialIndex];if(O&&O.visible){let W=M(x,O,w,T);x.onBeforeShadow(i,x,v,R,B,W,L),i.renderBufferDirect(R,null,B,W,x,L),x.onAfterShadow(i,x,v,R,B,W,L)}}}else if(E.visible){let D=M(x,E,w,T);x.onBeforeShadow(i,x,v,R,B,D,null),i.renderBufferDirect(R,null,B,D,x,null),x.onAfterShadow(i,x,v,R,B,D,null)}}let k=x.children;for(let B=0,E=k.length;B<E;B++)y(k[B],v,R,w,T)}function I(x){x.target.removeEventListener("dispose",I);for(let R in c){let w=c[R],T=x.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}var O1={[na]:ia,[sa]:aa,[ra]:la,[hs]:oa,[ia]:na,[aa]:sa,[la]:ra,[oa]:hs};function z1(i,t){function e(){let z=!1,ft=new Ce,xt=null,It=new Ce(0,0,0,0);return{setMask:function(lt){xt!==lt&&!z&&(i.colorMask(lt,lt,lt,lt),xt=lt)},setLocked:function(lt){z=lt},setClear:function(lt,it,Dt,Zt,Re){Re===!0&&(lt*=Zt,it*=Zt,Dt*=Zt),ft.set(lt,it,Dt,Zt),It.equals(ft)===!1&&(i.clearColor(lt,it,Dt,Zt),It.copy(ft))},reset:function(){z=!1,xt=null,It.set(-1,0,0,0)}}}function n(){let z=!1,ft=!1,xt=null,It=null,lt=null;return{setReversed:function(it){if(ft!==it){let Dt=t.get("EXT_clip_control");it?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ft=it;let Zt=lt;lt=null,this.setClear(Zt)}},getReversed:function(){return ft},setTest:function(it){it?j(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(it){xt!==it&&!z&&(i.depthMask(it),xt=it)},setFunc:function(it){if(ft&&(it=O1[it]),It!==it){switch(it){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case oa:i.depthFunc(i.GEQUAL);break;case aa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=it}},setLocked:function(it){z=it},setClear:function(it){lt!==it&&(ft&&(it=1-it),i.clearDepth(it),lt=it)},reset:function(){z=!1,xt=null,It=null,lt=null,ft=!1}}}function s(){let z=!1,ft=null,xt=null,It=null,lt=null,it=null,Dt=null,Zt=null,Re=null;return{setTest:function(_e){z||(_e?j(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(_e){ft!==_e&&!z&&(i.stencilMask(_e),ft=_e)},setFunc:function(_e,ci,Jn){(xt!==_e||It!==ci||lt!==Jn)&&(i.stencilFunc(_e,ci,Jn),xt=_e,It=ci,lt=Jn)},setOp:function(_e,ci,Jn){(it!==_e||Dt!==ci||Zt!==Jn)&&(i.stencilOp(_e,ci,Jn),it=_e,Dt=ci,Zt=Jn)},setLocked:function(_e){z=_e},setClear:function(_e){Re!==_e&&(i.clearStencil(_e),Re=_e)},reset:function(){z=!1,ft=null,xt=null,It=null,lt=null,it=null,Dt=null,Zt=null,Re=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,M=null,y=null,I=null,x=null,v=new Lt(0,0,0),R=0,w=!1,T=null,F=null,k=null,B=null,E=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,N=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(L)[1]),U=N>=1):L.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),U=N>=2);let O=null,W={},Y=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),dt=new Ce().fromArray(Y),vt=new Ce().fromArray(et);function Mt(z,ft,xt,It){let lt=new Uint8Array(4),it=i.createTexture();i.bindTexture(z,it),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<xt;Dt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(ft+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return it}let X={};X[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(hs),ct(!1),ot(ic),j(i.CULL_FACE),st(Si);function j(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Q(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function at(z,ft){return u[z]!==ft?(i.bindFramebuffer(z,ft),u[z]=ft,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ft),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Et(z,ft){let xt=f,It=!1;if(z){xt=d.get(ft),xt===void 0&&(xt=[],d.set(ft,xt));let lt=z.textures;if(xt.length!==lt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Dt=lt.length;it<Dt;it++)xt[it]=i.COLOR_ATTACHMENT0+it;xt.length=lt.length,It=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,It=!0);It&&i.drawBuffers(xt)}function te(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let We={[Wi]:i.FUNC_ADD,[ru]:i.FUNC_SUBTRACT,[ou]:i.FUNC_REVERSE_SUBTRACT};We[au]=i.MIN,We[lu]=i.MAX;let A={[cu]:i.ZERO,[hu]:i.ONE,[uu]:i.SRC_COLOR,[Do]:i.SRC_ALPHA,[xu]:i.SRC_ALPHA_SATURATE,[mu]:i.DST_COLOR,[du]:i.DST_ALPHA,[fu]:i.ONE_MINUS_SRC_COLOR,[Uo]:i.ONE_MINUS_SRC_ALPHA,[gu]:i.ONE_MINUS_DST_COLOR,[pu]:i.ONE_MINUS_DST_ALPHA,[_u]:i.CONSTANT_COLOR,[vu]:i.ONE_MINUS_CONSTANT_COLOR,[yu]:i.CONSTANT_ALPHA,[bu]:i.ONE_MINUS_CONSTANT_ALPHA};function st(z,ft,xt,It,lt,it,Dt,Zt,Re,_e){if(z===Si){_===!0&&(Q(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),z!==su){if(z!==g||_e!==w){if((p!==Wi||y!==Wi)&&(i.blendEquation(i.FUNC_ADD),p=Wi,y=Wi),_e)switch(z){case xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,M=null,I=null,x=null,v.set(0,0,0),R=0,g=z,w=_e}return}lt=lt||ft,it=it||xt,Dt=Dt||It,(ft!==p||lt!==y)&&(i.blendEquationSeparate(We[ft],We[lt]),p=ft,y=lt),(xt!==b||It!==M||it!==I||Dt!==x)&&(i.blendFuncSeparate(A[xt],A[It],A[it],A[Dt]),b=xt,M=It,I=it,x=Dt),(Zt.equals(v)===!1||Re!==R)&&(i.blendColor(Zt.r,Zt.g,Zt.b,Re),v.copy(Zt),R=Re),g=z,w=!1}function tt(z,ft){z.side===kn?Q(i.CULL_FACE):j(i.CULL_FACE);let xt=z.side===hn;ft&&(xt=!xt),ct(xt),z.blending===xi&&z.transparent===!1?st(Si):st(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let It=z.stencilWrite;a.setTest(It),It&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),gt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(z){T!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),T=z)}function ot(z){z!==eu?(j(i.CULL_FACE),z!==F&&(z===ic?i.cullFace(i.BACK):z===nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),F=z}function Ot(z){z!==k&&(U&&i.lineWidth(z),k=z)}function gt(z,ft,xt){z?(j(i.POLYGON_OFFSET_FILL),(B!==ft||E!==xt)&&(i.polygonOffset(ft,xt),B=ft,E=xt)):Q(i.POLYGON_OFFSET_FILL)}function Ut(z){z?j(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function $t(z){z===void 0&&(z=i.TEXTURE0+D-1),O!==z&&(i.activeTexture(z),O=z)}function me(z,ft,xt){xt===void 0&&(O===null?xt=i.TEXTURE0+D-1:xt=O);let It=W[xt];It===void 0&&(It={type:void 0,texture:void 0},W[xt]=It),(It.type!==z||It.texture!==ft)&&(O!==xt&&(i.activeTexture(xt),O=xt),i.bindTexture(z,ft||X[z]),It.type=z,It.texture=ft)}function P(){let z=W[O];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(z){dt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),dt.copy(z))}function Wt(z){vt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),vt.copy(z))}function Bt(z,ft){let xt=c.get(ft);xt===void 0&&(xt=new WeakMap,c.set(ft,xt));let It=xt.get(z);It===void 0&&(It=i.getUniformBlockIndex(ft,z.name),xt.set(z,It))}function bt(z,ft){let It=c.get(ft).get(z);l.get(ft)!==It&&(i.uniformBlockBinding(ft,It,z.__bindingPointIndex),l.set(ft,It))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,W={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,M=null,y=null,I=null,x=null,v=new Lt(0,0,0),R=0,w=!1,T=null,F=null,k=null,B=null,E=null,dt.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:Q,bindFramebuffer:at,drawBuffers:Et,useProgram:te,setBlending:st,setMaterial:tt,setFlipSided:ct,setCullFace:ot,setLineWidth:Ot,setPolygonOffset:gt,setScissorTest:Ut,activeTexture:$t,bindTexture:me,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:Ft,texImage3D:ut,updateUBOMapping:Bt,uniformBlockBinding:bt,texStorage2D:pt,texStorage3D:Nt,texSubImage2D:$,texSubImage3D:rt,compressedTexSubImage2D:K,compressedTexSubImage3D:kt,scissor:St,viewport:Wt,reset:jt}}function V1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return f?new OffscreenCanvas(P,S):Rr("canvas")}function _(P,S,G){let $=1,rt=me(P);if((rt.width>G||rt.height>G)&&($=G/Math.max(rt.width,rt.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let K=Math.floor($*rt.width),kt=Math.floor($*rt.height);u===void 0&&(u=m(K,kt));let pt=S?m(K,kt):u;return pt.width=K,pt.height=kt,pt.getContext("2d").drawImage(P,0,0,K,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+K+"x"+kt+")."),pt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,S,G,$,rt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=S;if(S===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),S===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),S===i.RGBA){let kt=rt?Er:ue.getTransfer($);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=kt===be?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(P,S){let G;return P?S===null||S===Zi||S===Qs?G=i.DEPTH24_STENCIL8:S===Nn?G=i.DEPTH32F_STENCIL8:S===js&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zi||S===Qs?G=i.DEPTH_COMPONENT24:S===Nn?G=i.DEPTH_COMPONENT32F:S===js&&(G=i.DEPTH_COMPONENT16),G}function I(P,S){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==gn&&P.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function x(P){let S=P.target;S.removeEventListener("dispose",x),R(S),S.isVideoTexture&&h.delete(S)}function v(P){let S=P.target;S.removeEventListener("dispose",v),T(S)}function R(P){let S=n.get(P);if(S.__webglInit===void 0)return;let G=P.source,$=d.get(G);if($){let rt=$[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(P),Object.keys($).length===0&&d.delete(G)}n.remove(P)}function w(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let G=P.source,$=d.get(G);delete $[S.__cacheKey],o.memory.textures--}function T(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let rt=0;rt<S.__webglFramebuffer[$].length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[$][rt]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=P.textures;for(let $=0,rt=G.length;$<rt;$++){let K=n.get(G[$]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(G[$])}n.remove(P)}let F=0;function k(){F=0}function B(){let P=F;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function E(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function D(P,S){let G=n.get(P);if(P.isVideoTexture&&Ut(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,P,S);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function U(P,S){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){X(G,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function N(P,S){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){X(G,P,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function L(P,S){let G=n.get(P);if(P.version>0&&G.__version!==P.version){j(G,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let O={[ko]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},W={[gn]:i.NEAREST,[Lu]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},Y={[Nu]:i.NEVER,[Hu]:i.ALWAYS,[Fu]:i.LESS,[mc]:i.LEQUAL,[Bu]:i.EQUAL,[Vu]:i.GEQUAL,[Ou]:i.GREATER,[zu]:i.NOTEQUAL};function et(P,S){if(S.type===Nn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Tn||S.magFilter===fa||S.magFilter===Xr||S.magFilter===Yi||S.minFilter===Tn||S.minFilter===fa||S.minFilter===Xr||S.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,O[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,O[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,O[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,W[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,W[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Y[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===gn||S.minFilter!==Xr&&S.minFilter!==Yi||S.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function dt(P,S){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",x));let $=S.source,rt=d.get($);rt===void 0&&(rt={},d.set($,rt));let K=E(S);if(K!==P.__cacheKey){rt[K]===void 0&&(rt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[K].usedTimes++;let kt=rt[P.__cacheKey];kt!==void 0&&(rt[P.__cacheKey].usedTimes--,kt.usedTimes===0&&w(S)),P.__cacheKey=K,P.__webglTexture=rt[K].texture}return G}function vt(P,S,G){return Math.floor(Math.floor(P/G)/S)}function Mt(P,S,G,$){let K=P.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,$,S.data);else{K.sort((ut,St)=>ut.start-St.start);let kt=0;for(let ut=1;ut<K.length;ut++){let St=K[kt],Wt=K[ut],Bt=St.start+St.count,bt=vt(Wt.start,S.width,4),jt=vt(St.start,S.width,4);Wt.start<=Bt+1&&bt===jt&&vt(Wt.start+Wt.count-1,S.width,4)===bt?St.count=Math.max(St.count,Wt.start+Wt.count-St.start):(++kt,K[kt]=Wt)}K.length=kt+1;let pt=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ut=0,St=K.length;ut<St;ut++){let Wt=K[ut],Bt=Math.floor(Wt.start/4),bt=Math.ceil(Wt.count/4),jt=Bt%S.width,z=Math.floor(Bt/S.width),ft=bt,xt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,jt,z,ft,xt,G,$,S.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function X(P,S,G){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let rt=dt(P,S),K=S.source;e.bindTexture($,P.__webglTexture,i.TEXTURE0+G);let kt=n.get(K);if(K.version!==kt.__version||rt===!0){e.activeTexture(i.TEXTURE0+G);let pt=ue.getPrimaries(ue.workingColorSpace),Nt=S.colorSpace===Ei?null:ue.getPrimaries(S.colorSpace),Ft=S.colorSpace===Ei||pt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ut=_(S.image,!1,s.maxTextureSize);ut=$t(S,ut);let St=r.convert(S.format,S.colorSpace),Wt=r.convert(S.type),Bt=M(S.internalFormat,St,Wt,S.colorSpace,S.isVideoTexture);et($,S);let bt,jt=S.mipmaps,z=S.isVideoTexture!==!0,ft=kt.__version===void 0||rt===!0,xt=K.dataReady,It=I(S,ut);if(S.isDepthTexture)Bt=y(S.format===tr,S.type),ft&&(z?e.texStorage2D(i.TEXTURE_2D,1,Bt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Bt,ut.width,ut.height,0,St,Wt,null));else if(S.isDataTexture)if(jt.length>0){z&&ft&&e.texStorage2D(i.TEXTURE_2D,It,Bt,jt[0].width,jt[0].height);for(let lt=0,it=jt.length;lt<it;lt++)bt=jt[lt],z?xt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,bt.width,bt.height,St,Wt,bt.data):e.texImage2D(i.TEXTURE_2D,lt,Bt,bt.width,bt.height,0,St,Wt,bt.data);S.generateMipmaps=!1}else z?(ft&&e.texStorage2D(i.TEXTURE_2D,It,Bt,ut.width,ut.height),xt&&Mt(S,ut,St,Wt)):e.texImage2D(i.TEXTURE_2D,0,Bt,ut.width,ut.height,0,St,Wt,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Bt,jt[0].width,jt[0].height,ut.depth);for(let lt=0,it=jt.length;lt<it;lt++)if(bt=jt[lt],S.format!==Rn)if(St!==null)if(z){if(xt)if(S.layerUpdates.size>0){let Dt=wc(bt.width,bt.height,S.format,S.type);for(let Zt of S.layerUpdates){let Re=bt.data.subarray(Zt*Dt/bt.data.BYTES_PER_ELEMENT,(Zt+1)*Dt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Zt,bt.width,bt.height,1,St,Re)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,bt.width,bt.height,ut.depth,St,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Bt,bt.width,bt.height,ut.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,bt.width,bt.height,ut.depth,St,Wt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Bt,bt.width,bt.height,ut.depth,0,St,Wt,bt.data)}else{z&&ft&&e.texStorage2D(i.TEXTURE_2D,It,Bt,jt[0].width,jt[0].height);for(let lt=0,it=jt.length;lt<it;lt++)bt=jt[lt],S.format!==Rn?St!==null?z?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,bt.width,bt.height,St,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Bt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?xt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,bt.width,bt.height,St,Wt,bt.data):e.texImage2D(i.TEXTURE_2D,lt,Bt,bt.width,bt.height,0,St,Wt,bt.data)}else if(S.isDataArrayTexture)if(z){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Bt,ut.width,ut.height,ut.depth),xt)if(S.layerUpdates.size>0){let lt=wc(ut.width,ut.height,S.format,S.type);for(let it of S.layerUpdates){let Dt=ut.data.subarray(it*lt/ut.data.BYTES_PER_ELEMENT,(it+1)*lt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ut.width,ut.height,1,St,Wt,Dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,St,Wt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,ut.width,ut.height,ut.depth,0,St,Wt,ut.data);else if(S.isData3DTexture)z?(ft&&e.texStorage3D(i.TEXTURE_3D,It,Bt,ut.width,ut.height,ut.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,St,Wt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,ut.width,ut.height,ut.depth,0,St,Wt,ut.data);else if(S.isFramebufferTexture){if(ft)if(z)e.texStorage2D(i.TEXTURE_2D,It,Bt,ut.width,ut.height);else{let lt=ut.width,it=ut.height;for(let Dt=0;Dt<It;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Bt,lt,it,0,St,Wt,null),lt>>=1,it>>=1}}else if(jt.length>0){if(z&&ft){let lt=me(jt[0]);e.texStorage2D(i.TEXTURE_2D,It,Bt,lt.width,lt.height)}for(let lt=0,it=jt.length;lt<it;lt++)bt=jt[lt],z?xt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,St,Wt,bt):e.texImage2D(i.TEXTURE_2D,lt,Bt,St,Wt,bt);S.generateMipmaps=!1}else if(z){if(ft){let lt=me(ut);e.texStorage2D(i.TEXTURE_2D,It,Bt,lt.width,lt.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Wt,ut)}else e.texImage2D(i.TEXTURE_2D,0,Bt,St,Wt,ut);g(S)&&p($),kt.__version=K.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function j(P,S,G){if(S.image.length!==6)return;let $=dt(P,S),rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let K=n.get(rt);if(rt.version!==K.__version||$===!0){e.activeTexture(i.TEXTURE0+G);let kt=ue.getPrimaries(ue.workingColorSpace),pt=S.colorSpace===Ei?null:ue.getPrimaries(S.colorSpace),Nt=S.colorSpace===Ei||kt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Ft=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,St=[];for(let it=0;it<6;it++)!Ft&&!ut?St[it]=_(S.image[it],!0,s.maxCubemapSize):St[it]=ut?S.image[it].image:S.image[it],St[it]=$t(S,St[it]);let Wt=St[0],Bt=r.convert(S.format,S.colorSpace),bt=r.convert(S.type),jt=M(S.internalFormat,Bt,bt,S.colorSpace),z=S.isVideoTexture!==!0,ft=K.__version===void 0||$===!0,xt=rt.dataReady,It=I(S,Wt);et(i.TEXTURE_CUBE_MAP,S);let lt;if(Ft){z&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,jt,Wt.width,Wt.height);for(let it=0;it<6;it++){lt=St[it].mipmaps;for(let Dt=0;Dt<lt.length;Dt++){let Zt=lt[Dt];S.format!==Rn?Bt!==null?z?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,0,0,Zt.width,Zt.height,Bt,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,jt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,0,0,Zt.width,Zt.height,Bt,bt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt,jt,Zt.width,Zt.height,0,Bt,bt,Zt.data)}}}else{if(lt=S.mipmaps,z&&ft){lt.length>0&&It++;let it=me(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,jt,it.width,it.height)}for(let it=0;it<6;it++)if(ut){z?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,St[it].width,St[it].height,Bt,bt,St[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,jt,St[it].width,St[it].height,0,Bt,bt,St[it].data);for(let Dt=0;Dt<lt.length;Dt++){let Re=lt[Dt].image[it].image;z?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,0,0,Re.width,Re.height,Bt,bt,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,jt,Re.width,Re.height,0,Bt,bt,Re.data)}}else{z?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Bt,bt,St[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,jt,Bt,bt,St[it]);for(let Dt=0;Dt<lt.length;Dt++){let Zt=lt[Dt];z?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,0,0,Bt,bt,Zt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Dt+1,jt,Bt,bt,Zt.image[it])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),K.__version=rt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Q(P,S,G,$,rt,K){let kt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),Nt=M(G.internalFormat,kt,pt,G.colorSpace),Ft=n.get(S),ut=n.get(G);if(ut.__renderTarget=S,!Ft.__hasExternalTextures){let St=Math.max(1,S.width>>K),Wt=Math.max(1,S.height>>K);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,K,Nt,St,Wt,S.depth,0,kt,pt,null):e.texImage2D(rt,K,Nt,St,Wt,0,kt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,rt,ut.__webglTexture,0,Ot(S)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,rt,ut.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(P,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let $=S.depthTexture,rt=$&&$.isDepthTexture?$.type:null,K=y(S.stencilBuffer,rt),kt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=Ot(S);gt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,K,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,P)}else{let $=S.textures;for(let rt=0;rt<$.length;rt++){let K=$[rt],kt=r.convert(K.format,K.colorSpace),pt=r.convert(K.type),Nt=M(K.internalFormat,kt,pt,K.colorSpace),Ft=Ot(S);G&&gt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Nt,S.width,S.height):gt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,Nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),D(S.depthTexture,0);let rt=$.__webglTexture,K=Ot(S);if(S.depthTexture.format===Ws)gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(S.depthTexture.format===tr)gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function te(P){let S=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",rt)};$.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=$}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let $=P.texture.mipmaps;$&&$.length>0?Et(S.__webglFramebuffer[0],P):Et(S.__webglFramebuffer,P)}else if(G){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),at(S.__webglDepthbuffer[$],P,!1);else{let rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,K)}}else{let $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),at(S.__webglDepthbuffer,P,!1);else{let rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function We(P,S,G){let $=n.get(P);S!==void 0&&Q($.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&te(P)}function A(P){let S=P.texture,G=n.get(P),$=n.get(S);P.addEventListener("dispose",v);let rt=P.textures,K=P.isWebGLCubeRenderTarget===!0,kt=rt.length>1;if(kt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let Nt=0;Nt<S.mipmaps.length;Nt++)G.__webglFramebuffer[pt][Nt]=i.createFramebuffer()}else G.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)G.__webglFramebuffer[pt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(kt)for(let pt=0,Nt=rt.length;pt<Nt;pt++){let Ft=n.get(rt[pt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&gt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<rt.length;pt++){let Nt=rt[pt];G.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);let Ft=r.convert(Nt.format,Nt.colorSpace),ut=r.convert(Nt.type),St=M(Nt.internalFormat,Ft,ut,Nt.colorSpace,P.isXRRenderTarget===!0),Wt=Ot(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,St,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),at(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),et(i.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Nt=0;Nt<S.mipmaps.length;Nt++)Q(G.__webglFramebuffer[pt][Nt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Nt);else Q(G.__webglFramebuffer[pt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let pt=0,Nt=rt.length;pt<Nt;pt++){let Ft=rt[pt],ut=n.get(Ft),St=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(St=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ut.__webglTexture),et(St,Ft),Q(G.__webglFramebuffer,P,Ft,i.COLOR_ATTACHMENT0+pt,St,0),g(Ft)&&p(St)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,$.__webglTexture),et(pt,S),S.mipmaps&&S.mipmaps.length>0)for(let Nt=0;Nt<S.mipmaps.length;Nt++)Q(G.__webglFramebuffer[Nt],P,S,i.COLOR_ATTACHMENT0,pt,Nt);else Q(G.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,pt,0);g(S)&&p(pt),e.unbindTexture()}P.depthBuffer&&te(P)}function st(P){let S=P.textures;for(let G=0,$=S.length;G<$;G++){let rt=S[G];if(g(rt)){let K=b(P),kt=n.get(rt).__webglTexture;e.bindTexture(K,kt),p(K),e.unbindTexture()}}}let tt=[],ct=[];function ot(P){if(P.samples>0){if(gt(P)===!1){let S=P.textures,G=P.width,$=P.height,rt=i.COLOR_BUFFER_BIT,K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(P),pt=S.length>1;if(pt)for(let Ft=0;Ft<S.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);let Nt=P.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ft=0;Ft<S.length;Ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ft]);let ut=n.get(S[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,rt,i.NEAREST),l===!0&&(tt.length=0,ct.length=0,tt.push(i.COLOR_ATTACHMENT0+Ft),P.depthBuffer&&P.resolveDepthBuffer===!1&&(tt.push(K),ct.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Ft=0;Ft<S.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ft]);let ut=n.get(S[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ot(P){return Math.min(s.maxSamples,P.samples)}function gt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ut(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function $t(P,S){let G=P.colorSpace,$=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==us&&G!==Ei&&(ue.getTransfer(G)===be?($!==Rn||rt!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=N,this.setTextureCube=L,this.rebindTextures=We,this.setupRenderTarget=A,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=gt}function H1(i,t){function e(n,s=Ei){let r,o=ue.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lc)return i.BYTE;if(n===cc)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===da)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Ks)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===dc)return i.RGB;if(n===Rn)return i.RGBA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===tr)return i.DEPTH_STENCIL;if(n===ga)return i.RED;if(n===xa)return i.RED_INTEGER;if(n===pc)return i.RG;if(n===_a)return i.RG_INTEGER;if(n===va)return i.RGBA_INTEGER;if(n===Yr||n===Zr||n===Jr||n===$r)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===ba||n===Ma||n===wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sa||n===Ta||n===Ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sa||n===Ta)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ea)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Aa||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===ka||n===Na||n===Fa||n===Ba||n===Oa||n===za)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Aa)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ra)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ca)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===La)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Da)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ua)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Na)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fa)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oa)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===za)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Va||n===Ha||n===Ga)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Va)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wa||n===qa||n===Xa||n===Ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W1=`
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

}`,Nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:G1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new Nc,p={},b=e.getContextAttributes(),M=null,y=null,I=[],x=[],v=new fe,R=null,w=new pn;w.viewport=new Ce;let T=new pn;T.viewport=new Ce;let F=[w,T],k=new ea,B=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=I[X];return j===void 0&&(j=new Js,I[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=I[X];return j===void 0&&(j=new Js,I[X]=j),j.getGripSpace()},this.getHand=function(X){let j=I[X];return j===void 0&&(j=new Js,I[X]=j),j.getHandSpace()};function D(X){let j=x.indexOf(X.inputSource);if(j===-1)return;let Q=I[j];Q!==void 0&&(Q.update(X.inputSource,X.frame,c||o),Q.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",N);for(let X=0;X<I.length;X++){let j=x[X];j!==null&&(x[X]=null,I[X].disconnect(j))}B=null,E=null,g.reset();for(let X in p)delete p[X];t.setRenderTarget(M),f=null,d=null,u=null,s=null,y=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",N),b.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,at=null,Et=null;b.depth&&(Et=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=b.stencil?tr:Ws,at=b.stencil?Qs:Zi);let te={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(te),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Kn(d.textureWidth,d.textureHeight,{format:Rn,type:Zn,depthTexture:new Br(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Kn(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(X){for(let j=0;j<X.removed.length;j++){let Q=X.removed[j],at=x.indexOf(Q);at>=0&&(x[at]=null,I[at].disconnect(Q))}for(let j=0;j<X.added.length;j++){let Q=X.added[j],at=x.indexOf(Q);if(at===-1){for(let te=0;te<I.length;te++)if(te>=x.length){x.push(Q),at=te;break}else if(x[te]===null){x[te]=Q,at=te;break}if(at===-1)break}let Et=I[at];Et&&Et.connect(Q)}}let L=new q,O=new q;function W(X,j,Q){L.setFromMatrixPosition(j.matrixWorld),O.setFromMatrixPosition(Q.matrixWorld);let at=L.distanceTo(O),Et=j.projectionMatrix.elements,te=Q.projectionMatrix.elements,We=Et[14]/(Et[10]-1),A=Et[14]/(Et[10]+1),st=(Et[9]+1)/Et[5],tt=(Et[9]-1)/Et[5],ct=(Et[8]-1)/Et[0],ot=(te[8]+1)/te[0],Ot=We*ct,gt=We*ot,Ut=at/(-ct+ot),$t=Ut*-ct;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX($t),X.translateZ(Ut),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Et[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let me=We+Ut,P=A+Ut,S=Ot-$t,G=gt+(at-$t),$=st*A/P*me,rt=tt*A/P*me;X.projectionMatrix.makePerspective(S,G,$,rt,me,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Y(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,Q=X.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),k.near=T.near=w.near=j,k.far=T.far=w.far=Q,(B!==k.near||E!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),B=k.near,E=k.far),k.layers.mask=X.layers.mask|6,w.layers.mask=k.layers.mask&3,T.layers.mask=k.layers.mask&5;let at=X.parent,Et=k.cameras;Y(k,at);for(let te=0;te<Et.length;te++)Y(Et[te],at);Et.length===2?W(k,w,T):k.projectionMatrix.copy(w.projectionMatrix),et(X,k,at)};function et(X,j,Q){Q===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(Q.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=qs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(X){return p[X]};let dt=null;function vt(X,j){if(h=j.getViewerPose(c||o),m=j,h!==null){let Q=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let at=!1;Q.length!==k.cameras.length&&(k.cameras.length=0,at=!0);for(let A=0;A<Q.length;A++){let st=Q[A],tt=null;if(f!==null)tt=f.getViewport(st);else{let ot=u.getViewSubImage(d,st);tt=ot.viewport,A===0&&(t.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(y))}let ct=F[A];ct===void 0&&(ct=new pn,ct.layers.enable(A),ct.viewport=new Ce,F[A]=ct),ct.matrix.fromArray(st.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(st.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(tt.x,tt.y,tt.width,tt.height),A===0&&(k.matrix.copy(ct.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),at===!0&&k.cameras.push(ct)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let A=u.getDepthInformation(Q[0]);A&&A.isValid&&A.texture&&g.init(A,s.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let A=0;A<Q.length;A++){let st=Q[A].camera;if(st){let tt=p[st];tt||(tt=new Or,p[st]=tt);let ct=u.getCameraImage(st);tt.sourceTexture=ct}}}}for(let Q=0;Q<I.length;Q++){let at=x[Q],Et=I[Q];at!==null&&Et!==void 0&&Et.update(at,j,c||o)}dt&&dt(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let Mt=new _f;Mt.setAnimationLoop(vt),this.setAnimationLoop=function(X){dt=X},this.dispose=function(){}}},bs=new Un,q1=new le;function X1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),M=b.envMap,y=b.envMapRotation;M&&(g.envMap.value=M,bs.copy(y),bs.x*=-1,bs.y*=-1,bs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(bs)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let y=M.program;n.uniformBlockBinding(b,y)}function c(b,M){let y=s[b.id];y===void 0&&(m(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",g));let I=M.program;n.updateUBOMapping(b,I);let x=t.render.frame;r[b.id]!==x&&(d(b),r[b.id]=x)}function h(b){let M=u();b.__bindingPointIndex=M;let y=i.createBuffer(),I=b.__size,x=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let M=s[b.id],y=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let x=0,v=y.length;x<v;x++){let R=Array.isArray(y[x])?y[x]:[y[x]];for(let w=0,T=R.length;w<T;w++){let F=R[w];if(f(F,x,w,I)===!0){let k=F.__offset,B=Array.isArray(F.value)?F.value:[F.value],E=0;for(let D=0;D<B.length;D++){let U=B[D],N=_(U);typeof U=="number"||typeof U=="boolean"?(F.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,k+E,F.__data)):U.isMatrix3?(F.__data[0]=U.elements[0],F.__data[1]=U.elements[1],F.__data[2]=U.elements[2],F.__data[3]=0,F.__data[4]=U.elements[3],F.__data[5]=U.elements[4],F.__data[6]=U.elements[5],F.__data[7]=0,F.__data[8]=U.elements[6],F.__data[9]=U.elements[7],F.__data[10]=U.elements[8],F.__data[11]=0):(U.toArray(F.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,M,y,I){let x=b.value,v=M+"_"+y;if(I[v]===void 0)return typeof x=="number"||typeof x=="boolean"?I[v]=x:I[v]=x.clone(),!0;{let R=I[v];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return I[v]=x,!0}else if(R.equals(x)===!1)return R.copy(x),!0}return!1}function m(b){let M=b.uniforms,y=0,I=16;for(let v=0,R=M.length;v<R;v++){let w=Array.isArray(M[v])?M[v]:[M[v]];for(let T=0,F=w.length;T<F;T++){let k=w[T],B=Array.isArray(k.value)?k.value:[k.value];for(let E=0,D=B.length;E<D;E++){let U=B[E],N=_(U),L=y%I,O=L%N.boundary,W=L+O;y+=O,W!==0&&I-W<N.storage&&(y+=I-W),k.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=N.storage}}}let x=y%I;return x>0&&(y+=I-x),b.__size=y,b.__cache={},this}function _(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var sr=class{constructor(t={}){let{canvas:e=Gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,I=!1;this._outputColorSpace=Xe;let x=0,v=0,R=null,w=-1,T=null,F=new Ce,k=new Ce,B=null,E=new Lt(0),D=0,U=e.width,N=e.height,L=1,O=null,W=null,Y=new Ce(0,0,U,N),et=new Ce(0,0,U,N),dt=!1,vt=new $s,Mt=!1,X=!1,j=new le,Q=new q,at=new Ce,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function We(){return R===null?L:1}let A=n;function st(C,V){return e.getContext(C,V)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",lt,!1),A===null){let V="webgl2";if(A=st(V,C),A===null)throw st(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let tt,ct,ot,Ot,gt,Ut,$t,me,P,S,G,$,rt,K,kt,pt,Nt,Ft,ut,St,Wt,Bt,bt,jt;function z(){tt=new ug(A),tt.init(),Bt=new H1(A,tt),ct=new sg(A,tt,t,Bt),ot=new z1(A,tt),ct.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),Ot=new pg(A),gt=new A1,Ut=new V1(A,tt,ot,gt,ct,Bt,Ot),$t=new og(y),me=new hg(y),P=new yp(A),bt=new ng(A,P),S=new fg(A,P,Ot,bt),G=new gg(A,S,P,Ot),ut=new mg(A,ct,Ut),pt=new rg(gt),$=new E1(y,$t,me,tt,ct,bt,pt),rt=new X1(y,gt),K=new C1,kt=new k1(tt),Ft=new eg(y,$t,me,ot,G,f,l),Nt=new B1(y,G,ct),jt=new Y1(A,Ot,ct,ot),St=new ig(A,tt,Ot),Wt=new dg(A,tt,Ot),Ot.programs=$.programs,y.capabilities=ct,y.extensions=tt,y.properties=gt,y.renderLists=K,y.shadowMap=Nt,y.state=ot,y.info=Ot}z();let ft=new Fc(y,A);this.xr=ft,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let C=tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(C){C!==void 0&&(L=C,this.setSize(U,N,!1))},this.getSize=function(C){return C.set(U,N)},this.setSize=function(C,V,Z=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,N=V,e.width=Math.floor(C*L),e.height=Math.floor(V*L),Z===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(U*L,N*L).floor()},this.setDrawingBufferSize=function(C,V,Z){U=C,N=V,L=Z,e.width=Math.floor(C*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(Y)},this.setViewport=function(C,V,Z,J){C.isVector4?Y.set(C.x,C.y,C.z,C.w):Y.set(C,V,Z,J),ot.viewport(F.copy(Y).multiplyScalar(L).round())},this.getScissor=function(C){return C.copy(et)},this.setScissor=function(C,V,Z,J){C.isVector4?et.set(C.x,C.y,C.z,C.w):et.set(C,V,Z,J),ot.scissor(k.copy(et).multiplyScalar(L).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(C){ot.setScissorTest(dt=C)},this.setOpaqueSort=function(C){O=C},this.setTransparentSort=function(C){W=C},this.getClearColor=function(C){return C.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,Z=!0){let J=0;if(C){let H=!1;if(R!==null){let ht=R.texture.format;H=ht===va||ht===_a||ht===xa}if(H){let ht=R.texture.type,wt=ht===Zn||ht===Zi||ht===js||ht===Qs||ht===pa||ht===ma,Pt=Ft.getClearColor(),Rt=Ft.getClearAlpha(),Gt=Pt.r,Xt=Pt.g,zt=Pt.b;wt?(m[0]=Gt,m[1]=Xt,m[2]=zt,m[3]=Rt,A.clearBufferuiv(A.COLOR,0,m)):(_[0]=Gt,_[1]=Xt,_[2]=zt,_[3]=Rt,A.clearBufferiv(A.COLOR,0,_))}else J|=A.COLOR_BUFFER_BIT}V&&(J|=A.DEPTH_BUFFER_BIT),Z&&(J|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Ft.dispose(),K.dispose(),kt.dispose(),gt.dispose(),$t.dispose(),me.dispose(),G.dispose(),bt.dispose(),jt.dispose(),$.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Jn),ft.removeEventListener("sessionend",bh),is.stop()};function xt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let C=Ot.autoReset,V=Nt.enabled,Z=Nt.autoUpdate,J=Nt.needsUpdate,H=Nt.type;z(),Ot.autoReset=C,Nt.enabled=V,Nt.autoUpdate=Z,Nt.needsUpdate=J,Nt.type=H}function lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function it(C){let V=C.target;V.removeEventListener("dispose",it),Dt(V)}function Dt(C){Zt(C),gt.remove(C)}function Zt(C){let V=gt.get(C).programs;V!==void 0&&(V.forEach(function(Z){$.releaseProgram(Z)}),C.isShaderMaterial&&$.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,Z,J,H,ht){V===null&&(V=Et);let wt=H.isMesh&&H.matrixWorld.determinant()<0,Pt=xd(C,V,Z,J,H);ot.setMaterial(J,wt);let Rt=Z.index,Gt=1;if(J.wireframe===!0){if(Rt=S.getWireframeAttribute(Z),Rt===void 0)return;Gt=2}let Xt=Z.drawRange,zt=Z.attributes.position,oe=Xt.start*Gt,Se=(Xt.start+Xt.count)*Gt;ht!==null&&(oe=Math.max(oe,ht.start*Gt),Se=Math.min(Se,(ht.start+ht.count)*Gt)),Rt!==null?(oe=Math.max(oe,0),Se=Math.min(Se,Rt.count)):zt!=null&&(oe=Math.max(oe,0),Se=Math.min(Se,zt.count));let He=Se-oe;if(He<0||He===1/0)return;bt.setup(H,J,Pt,Z,Rt);let Pe,Ee=St;if(Rt!==null&&(Pe=P.get(Rt),Ee=Wt,Ee.setIndex(Pe)),H.isMesh)J.wireframe===!0?(ot.setLineWidth(J.wireframeLinewidth*We()),Ee.setMode(A.LINES)):Ee.setMode(A.TRIANGLES);else if(H.isLine){let Ht=J.linewidth;Ht===void 0&&(Ht=1),ot.setLineWidth(Ht*We()),H.isLineSegments?Ee.setMode(A.LINES):H.isLineLoop?Ee.setMode(A.LINE_LOOP):Ee.setMode(A.LINE_STRIP)}else H.isPoints?Ee.setMode(A.POINTS):H.isSprite&&Ee.setMode(A.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ht=H._multiDrawStarts,Fe=H._multiDrawCounts,de=H._multiDrawCount,bn=Rt?P.get(Rt).bytesPerElement:1,Rs=gt.get(J).currentProgram.getUniforms();for(let Mn=0;Mn<de;Mn++)Rs.setValue(A,"_gl_DrawID",Mn),Ee.render(Ht[Mn]/bn,Fe[Mn])}else if(H.isInstancedMesh)Ee.renderInstances(oe,He,H.count);else if(Z.isInstancedBufferGeometry){let Ht=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Fe=Math.min(Z.instanceCount,Ht);Ee.renderInstances(oe,He,Fe)}else Ee.render(oe,He)};function Re(C,V,Z){C.transparent===!0&&C.side===kn&&C.forceSinglePass===!1?(C.side=hn,C.needsUpdate=!0,ho(C,V,Z),C.side=gi,C.needsUpdate=!0,ho(C,V,Z),C.side=kn):ho(C,V,Z)}this.compile=function(C,V,Z=null){Z===null&&(Z=C),p=kt.get(Z),p.init(V),M.push(p),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),C!==Z&&C.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let J=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ht=H.material;if(ht)if(Array.isArray(ht))for(let wt=0;wt<ht.length;wt++){let Pt=ht[wt];Re(Pt,Z,H),J.add(Pt)}else Re(ht,Z,H),J.add(ht)}),p=M.pop(),J},this.compileAsync=function(C,V,Z=null){let J=this.compile(C,V,Z);return new Promise(H=>{function ht(){if(J.forEach(function(wt){gt.get(wt).currentProgram.isReady()&&J.delete(wt)}),J.size===0){H(C);return}setTimeout(ht,10)}tt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let _e=null;function ci(C){_e&&_e(C)}function Jn(){is.stop()}function bh(){is.start()}let is=new _f;is.setAnimationLoop(ci),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(C){_e=C,ft.setAnimationLoop(C),C===null?is.stop():is.start()},ft.addEventListener("sessionstart",Jn),ft.addEventListener("sessionend",bh),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(V),V=ft.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,V,R),p=kt.get(C,M.length),p.init(V),M.push(p),j.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),vt.setFromProjectionMatrix(j,qn,V.reversedDepth),X=this.localClippingEnabled,Mt=pt.init(this.clippingPlanes,X),g=K.get(C,b.length),g.init(),b.push(g),ft.enabled===!0&&ft.isPresenting===!0){let ht=y.xr.getDepthSensingMesh();ht!==null&&Ml(ht,V,-1/0,y.sortObjects)}Ml(C,V,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(O,W),te=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,te&&Ft.addToRenderList(g,C),this.info.render.frame++,Mt===!0&&pt.beginShadows();let Z=p.state.shadowsArray;Nt.render(Z,C,V),Mt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,H=g.transmissive;if(p.setupLights(),V.isArrayCamera){let ht=V.cameras;if(H.length>0)for(let wt=0,Pt=ht.length;wt<Pt;wt++){let Rt=ht[wt];wh(J,H,C,Rt)}te&&Ft.render(C);for(let wt=0,Pt=ht.length;wt<Pt;wt++){let Rt=ht[wt];Mh(g,C,Rt,Rt.viewport)}}else H.length>0&&wh(J,H,C,V),te&&Ft.render(C),Mh(g,C,V);R!==null&&v===0&&(Ut.updateMultisampleRenderTarget(R),Ut.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(y,C,V),bt.resetDefaultState(),w=-1,T=null,M.pop(),M.length>0?(p=M[M.length-1],Mt===!0&&pt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Ml(C,V,Z,J){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||vt.intersectsSprite(C)){J&&at.setFromMatrixPosition(C.matrixWorld).applyMatrix4(j);let wt=G.update(C),Pt=C.material;Pt.visible&&g.push(C,wt,Pt,Z,at.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||vt.intersectsObject(C))){let wt=G.update(C),Pt=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),at.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),at.copy(wt.boundingSphere.center)),at.applyMatrix4(C.matrixWorld).applyMatrix4(j)),Array.isArray(Pt)){let Rt=wt.groups;for(let Gt=0,Xt=Rt.length;Gt<Xt;Gt++){let zt=Rt[Gt],oe=Pt[zt.materialIndex];oe&&oe.visible&&g.push(C,wt,oe,Z,at.z,zt)}}else Pt.visible&&g.push(C,wt,Pt,Z,at.z,null)}}let ht=C.children;for(let wt=0,Pt=ht.length;wt<Pt;wt++)Ml(ht[wt],V,Z,J)}function Mh(C,V,Z,J){let H=C.opaque,ht=C.transmissive,wt=C.transparent;p.setupLightsView(Z),Mt===!0&&pt.setGlobalState(y.clippingPlanes,Z),J&&ot.viewport(F.copy(J)),H.length>0&&co(H,V,Z),ht.length>0&&co(ht,V,Z),wt.length>0&&co(wt,V,Z),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function wh(C,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Kn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Ks:Zn,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let ht=p.state.transmissionRenderTarget[J.id],wt=J.viewport||F;ht.setSize(wt.z*y.transmissionResolutionScale,wt.w*y.transmissionResolutionScale);let Pt=y.getRenderTarget(),Rt=y.getActiveCubeFace(),Gt=y.getActiveMipmapLevel();y.setRenderTarget(ht),y.getClearColor(E),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),te&&Ft.render(Z);let Xt=y.toneMapping;y.toneMapping=Ti;let zt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Mt===!0&&pt.setGlobalState(y.clippingPlanes,J),co(C,Z,J),Ut.updateMultisampleRenderTarget(ht),Ut.updateRenderTargetMipmap(ht),tt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Se=0,He=V.length;Se<He;Se++){let Pe=V[Se],Ee=Pe.object,Ht=Pe.geometry,Fe=Pe.material,de=Pe.group;if(Fe.side===kn&&Ee.layers.test(J.layers)){let bn=Fe.side;Fe.side=hn,Fe.needsUpdate=!0,Sh(Ee,Z,J,Ht,Fe,de),Fe.side=bn,Fe.needsUpdate=!0,oe=!0}}oe===!0&&(Ut.updateMultisampleRenderTarget(ht),Ut.updateRenderTargetMipmap(ht))}y.setRenderTarget(Pt,Rt,Gt),y.setClearColor(E,D),zt!==void 0&&(J.viewport=zt),y.toneMapping=Xt}function co(C,V,Z){let J=V.isScene===!0?V.overrideMaterial:null;for(let H=0,ht=C.length;H<ht;H++){let wt=C[H],Pt=wt.object,Rt=wt.geometry,Gt=wt.group,Xt=wt.material;Xt.allowOverride===!0&&J!==null&&(Xt=J),Pt.layers.test(Z.layers)&&Sh(Pt,V,Z,Rt,Xt,Gt)}}function Sh(C,V,Z,J,H,ht){C.onBeforeRender(y,V,Z,J,H,ht),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(y,V,Z,J,C,ht),H.transparent===!0&&H.side===kn&&H.forceSinglePass===!1?(H.side=hn,H.needsUpdate=!0,y.renderBufferDirect(Z,V,J,H,C,ht),H.side=gi,H.needsUpdate=!0,y.renderBufferDirect(Z,V,J,H,C,ht),H.side=kn):y.renderBufferDirect(Z,V,J,H,C,ht),C.onAfterRender(y,V,Z,J,H,ht)}function ho(C,V,Z){V.isScene!==!0&&(V=Et);let J=gt.get(C),H=p.state.lights,ht=p.state.shadowsArray,wt=H.state.version,Pt=$.getParameters(C,H.state,ht,V,Z),Rt=$.getProgramCacheKey(Pt),Gt=J.programs;J.environment=C.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(C.isMeshStandardMaterial?me:$t).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Gt===void 0&&(C.addEventListener("dispose",it),Gt=new Map,J.programs=Gt);let Xt=Gt.get(Rt);if(Xt!==void 0){if(J.currentProgram===Xt&&J.lightsStateVersion===wt)return Eh(C,Pt),Xt}else Pt.uniforms=$.getUniforms(C),C.onBeforeCompile(Pt,y),Xt=$.acquireProgram(Pt,Rt),Gt.set(Rt,Xt),J.uniforms=Pt.uniforms;let zt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(zt.clippingPlanes=pt.uniform),Eh(C,Pt),J.needsLights=vd(C),J.lightsStateVersion=wt,J.needsLights&&(zt.ambientLightColor.value=H.state.ambient,zt.lightProbe.value=H.state.probe,zt.directionalLights.value=H.state.directional,zt.directionalLightShadows.value=H.state.directionalShadow,zt.spotLights.value=H.state.spot,zt.spotLightShadows.value=H.state.spotShadow,zt.rectAreaLights.value=H.state.rectArea,zt.ltc_1.value=H.state.rectAreaLTC1,zt.ltc_2.value=H.state.rectAreaLTC2,zt.pointLights.value=H.state.point,zt.pointLightShadows.value=H.state.pointShadow,zt.hemisphereLights.value=H.state.hemi,zt.directionalShadowMap.value=H.state.directionalShadowMap,zt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,zt.spotShadowMap.value=H.state.spotShadowMap,zt.spotLightMatrix.value=H.state.spotLightMatrix,zt.spotLightMap.value=H.state.spotLightMap,zt.pointShadowMap.value=H.state.pointShadowMap,zt.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=Xt,J.uniformsList=null,Xt}function Th(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=ir.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Eh(C,V){let Z=gt.get(C);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function xd(C,V,Z,J,H){V.isScene!==!0&&(V=Et),Ut.resetTextureUnits();let ht=V.fog,wt=J.isMeshStandardMaterial?V.environment:null,Pt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:us,Rt=(J.isMeshStandardMaterial?me:$t).get(J.envMap||wt),Gt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Xt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!Z.morphAttributes.position,oe=!!Z.morphAttributes.normal,Se=!!Z.morphAttributes.color,He=Ti;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(He=y.toneMapping);let Pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ee=Pe!==void 0?Pe.length:0,Ht=gt.get(J),Fe=p.state.lights;if(Mt===!0&&(X===!0||C!==T)){let rn=C===T&&J.id===w;pt.setState(J,C,rn)}let de=!1;J.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Fe.state.version||Ht.outputColorSpace!==Pt||H.isBatchedMesh&&Ht.batching===!1||!H.isBatchedMesh&&Ht.batching===!0||H.isBatchedMesh&&Ht.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ht.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ht.instancing===!1||!H.isInstancedMesh&&Ht.instancing===!0||H.isSkinnedMesh&&Ht.skinning===!1||!H.isSkinnedMesh&&Ht.skinning===!0||H.isInstancedMesh&&Ht.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ht.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ht.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ht.instancingMorph===!1&&H.morphTexture!==null||Ht.envMap!==Rt||J.fog===!0&&Ht.fog!==ht||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==pt.numPlanes||Ht.numIntersection!==pt.numIntersection)||Ht.vertexAlphas!==Gt||Ht.vertexTangents!==Xt||Ht.morphTargets!==zt||Ht.morphNormals!==oe||Ht.morphColors!==Se||Ht.toneMapping!==He||Ht.morphTargetsCount!==Ee)&&(de=!0):(de=!0,Ht.__version=J.version);let bn=Ht.currentProgram;de===!0&&(bn=ho(J,V,H));let Rs=!1,Mn=!1,gr=!1,Be=bn.getUniforms(),Pn=Ht.uniforms;if(ot.useProgram(bn.program)&&(Rs=!0,Mn=!0,gr=!0),J.id!==w&&(w=J.id,Mn=!0),Rs||T!==C){ot.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Be.setValue(A,"projectionMatrix",C.projectionMatrix),Be.setValue(A,"viewMatrix",C.matrixWorldInverse);let dn=Be.map.cameraPosition;dn!==void 0&&dn.setValue(A,Q.setFromMatrixPosition(C.matrixWorld)),ct.logarithmicDepthBuffer&&Be.setValue(A,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Be.setValue(A,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,Mn=!0,gr=!0)}if(H.isSkinnedMesh){Be.setOptional(A,H,"bindMatrix"),Be.setOptional(A,H,"bindMatrixInverse");let rn=H.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Be.setValue(A,"boneTexture",rn.boneTexture,Ut))}H.isBatchedMesh&&(Be.setOptional(A,H,"batchingTexture"),Be.setValue(A,"batchingTexture",H._matricesTexture,Ut),Be.setOptional(A,H,"batchingIdTexture"),Be.setValue(A,"batchingIdTexture",H._indirectTexture,Ut),Be.setOptional(A,H,"batchingColorTexture"),H._colorsTexture!==null&&Be.setValue(A,"batchingColorTexture",H._colorsTexture,Ut));let Ln=Z.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ut.update(H,Z,bn),(Mn||Ht.receiveShadow!==H.receiveShadow)&&(Ht.receiveShadow=H.receiveShadow,Be.setValue(A,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Pn.envMap.value=Rt,Pn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(Pn.envMapIntensity.value=V.environmentIntensity),Mn&&(Be.setValue(A,"toneMappingExposure",y.toneMappingExposure),Ht.needsLights&&_d(Pn,gr),ht&&J.fog===!0&&rt.refreshFogUniforms(Pn,ht),rt.refreshMaterialUniforms(Pn,J,L,N,p.state.transmissionRenderTarget[C.id]),ir.upload(A,Th(Ht),Pn,Ut)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ir.upload(A,Th(Ht),Pn,Ut),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Be.setValue(A,"center",H.center),Be.setValue(A,"modelViewMatrix",H.modelViewMatrix),Be.setValue(A,"normalMatrix",H.normalMatrix),Be.setValue(A,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let rn=J.uniformsGroups;for(let dn=0,wl=rn.length;dn<wl;dn++){let ss=rn[dn];jt.update(ss,bn),jt.bind(ss,bn)}}return bn}function _d(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function vd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,V,Z){let J=gt.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),gt.get(C.texture).__webglTexture=V,gt.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let Z=gt.get(C);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let yd=A.createFramebuffer();this.setRenderTarget=function(C,V=0,Z=0){R=C,x=V,v=Z;let J=!0,H=null,ht=!1,wt=!1;if(C){let Rt=gt.get(C);if(Rt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(A.FRAMEBUFFER,null),J=!1;else if(Rt.__webglFramebuffer===void 0)Ut.setupRenderTarget(C);else if(Rt.__hasExternalTextures)Ut.rebindTextures(C,gt.get(C.texture).__webglTexture,gt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let zt=C.depthTexture;if(Rt.__boundDepthTexture!==zt){if(zt!==null&&gt.has(zt)&&(C.width!==zt.image.width||C.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(C)}}let Gt=C.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(wt=!0);let Xt=gt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xt[V])?H=Xt[V][Z]:H=Xt[V],ht=!0):C.samples>0&&Ut.useMultisampledRTT(C)===!1?H=gt.get(C).__webglMultisampledFramebuffer:Array.isArray(Xt)?H=Xt[Z]:H=Xt,F.copy(C.viewport),k.copy(C.scissor),B=C.scissorTest}else F.copy(Y).multiplyScalar(L).floor(),k.copy(et).multiplyScalar(L).floor(),B=dt;if(Z!==0&&(H=yd),ot.bindFramebuffer(A.FRAMEBUFFER,H)&&J&&ot.drawBuffers(C,H),ot.viewport(F),ot.scissor(k),ot.setScissorTest(B),ht){let Rt=gt.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+V,Rt.__webglTexture,Z)}else if(wt){let Rt=V;for(let Gt=0;Gt<C.textures.length;Gt++){let Xt=gt.get(C.textures[Gt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Gt,Xt.__webglTexture,Z,Rt)}}else if(C!==null&&Z!==0){let Rt=gt.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Rt.__webglTexture,Z)}w=-1},this.readRenderTargetPixels=function(C,V,Z,J,H,ht,wt,Pt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){ot.bindFramebuffer(A.FRAMEBUFFER,Rt);try{let Gt=C.textures[Pt],Xt=Gt.format,zt=Gt.type;if(!ct.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-J&&Z>=0&&Z<=C.height-H&&(C.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Pt),A.readPixels(V,Z,J,H,Bt.convert(Xt),Bt.convert(zt),ht))}finally{let Gt=R!==null?gt.get(R).__webglFramebuffer:null;ot.bindFramebuffer(A.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(C,V,Z,J,H,ht,wt,Pt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt)if(V>=0&&V<=C.width-J&&Z>=0&&Z<=C.height-H){ot.bindFramebuffer(A.FRAMEBUFFER,Rt);let Gt=C.textures[Pt],Xt=Gt.format,zt=Gt.type;if(!ct.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,oe),A.bufferData(A.PIXEL_PACK_BUFFER,ht.byteLength,A.STREAM_READ),C.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Pt),A.readPixels(V,Z,J,H,Bt.convert(Xt),Bt.convert(zt),0);let Se=R!==null?gt.get(R).__webglFramebuffer:null;ot.bindFramebuffer(A.FRAMEBUFFER,Se);let He=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Wu(A,He,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,oe),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ht),A.deleteBuffer(oe),A.deleteSync(He),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,Z=0){let J=Math.pow(2,-Z),H=Math.floor(C.image.width*J),ht=Math.floor(C.image.height*J),wt=V!==null?V.x:0,Pt=V!==null?V.y:0;Ut.setTexture2D(C,0),A.copyTexSubImage2D(A.TEXTURE_2D,Z,0,0,wt,Pt,H,ht),ot.unbindTexture()};let bd=A.createFramebuffer(),Md=A.createFramebuffer();this.copyTextureToTexture=function(C,V,Z=null,J=null,H=0,ht=null){ht===null&&(H!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=H,H=0):ht=0);let wt,Pt,Rt,Gt,Xt,zt,oe,Se,He,Pe=C.isCompressedTexture?C.mipmaps[ht]:C.image;if(Z!==null)wt=Z.max.x-Z.min.x,Pt=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Gt=Z.min.x,Xt=Z.min.y,zt=Z.isBox3?Z.min.z:0;else{let Ln=Math.pow(2,-H);wt=Math.floor(Pe.width*Ln),Pt=Math.floor(Pe.height*Ln),C.isDataArrayTexture?Rt=Pe.depth:C.isData3DTexture?Rt=Math.floor(Pe.depth*Ln):Rt=1,Gt=0,Xt=0,zt=0}J!==null?(oe=J.x,Se=J.y,He=J.z):(oe=0,Se=0,He=0);let Ee=Bt.convert(V.format),Ht=Bt.convert(V.type),Fe;V.isData3DTexture?(Ut.setTexture3D(V,0),Fe=A.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ut.setTexture2DArray(V,0),Fe=A.TEXTURE_2D_ARRAY):(Ut.setTexture2D(V,0),Fe=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,V.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,V.unpackAlignment);let de=A.getParameter(A.UNPACK_ROW_LENGTH),bn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Rs=A.getParameter(A.UNPACK_SKIP_PIXELS),Mn=A.getParameter(A.UNPACK_SKIP_ROWS),gr=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Pe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Pe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Gt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Xt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,zt);let Be=C.isDataArrayTexture||C.isData3DTexture,Pn=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Ln=gt.get(C),rn=gt.get(V),dn=gt.get(Ln.__renderTarget),wl=gt.get(rn.__renderTarget);ot.bindFramebuffer(A.READ_FRAMEBUFFER,dn.__webglFramebuffer),ot.bindFramebuffer(A.DRAW_FRAMEBUFFER,wl.__webglFramebuffer);for(let ss=0;ss<Rt;ss++)Be&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gt.get(C).__webglTexture,H,zt+ss),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gt.get(V).__webglTexture,ht,He+ss)),A.blitFramebuffer(Gt,Xt,wt,Pt,oe,Se,wt,Pt,A.DEPTH_BUFFER_BIT,A.NEAREST);ot.bindFramebuffer(A.READ_FRAMEBUFFER,null),ot.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||gt.has(C)){let Ln=gt.get(C),rn=gt.get(V);ot.bindFramebuffer(A.READ_FRAMEBUFFER,bd),ot.bindFramebuffer(A.DRAW_FRAMEBUFFER,Md);for(let dn=0;dn<Rt;dn++)Be?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ln.__webglTexture,H,zt+dn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ln.__webglTexture,H),Pn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,rn.__webglTexture,ht,He+dn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,rn.__webglTexture,ht),H!==0?A.blitFramebuffer(Gt,Xt,wt,Pt,oe,Se,wt,Pt,A.COLOR_BUFFER_BIT,A.NEAREST):Pn?A.copyTexSubImage3D(Fe,ht,oe,Se,He+dn,Gt,Xt,wt,Pt):A.copyTexSubImage2D(Fe,ht,oe,Se,Gt,Xt,wt,Pt);ot.bindFramebuffer(A.READ_FRAMEBUFFER,null),ot.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Pn?C.isDataTexture||C.isData3DTexture?A.texSubImage3D(Fe,ht,oe,Se,He,wt,Pt,Rt,Ee,Ht,Pe.data):V.isCompressedArrayTexture?A.compressedTexSubImage3D(Fe,ht,oe,Se,He,wt,Pt,Rt,Ee,Pe.data):A.texSubImage3D(Fe,ht,oe,Se,He,wt,Pt,Rt,Ee,Ht,Pe):C.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ht,oe,Se,wt,Pt,Ee,Ht,Pe.data):C.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ht,oe,Se,Pe.width,Pe.height,Ee,Pe.data):A.texSubImage2D(A.TEXTURE_2D,ht,oe,Se,wt,Pt,Ee,Ht,Pe);A.pixelStorei(A.UNPACK_ROW_LENGTH,de),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,bn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Rs),A.pixelStorei(A.UNPACK_SKIP_ROWS,Mn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,gr),ht===0&&V.generateMipmaps&&A.generateMipmap(Fe),ot.unbindTexture()},this.initRenderTarget=function(C){gt.get(C).__webglFramebuffer===void 0&&Ut.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ut.setTextureCube(C,0):C.isData3DTexture?Ut.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ut.setTexture2DArray(C,0):Ut.setTexture2D(C,0),ot.unbindTexture()},this.resetState=function(){x=0,v=0,R=null,ot.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Oc=new wi(1,1),tl=new Te,Z1=new Lt;function wf(i){let t=[];function e(l,c=!1){let h=new Gr;h.setIndex(Oc.index),h.setAttribute("position",Oc.getAttribute("position")),h.setAttribute("uv",Oc.getAttribute("uv"));let u=new Mi(new Float32Array(320*3),3);u.setUsage(Ji),h.setAttribute("style",u);let d=new ln({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:kn,forceSinglePass:!0,blending:c?xi:Wr,vertexShader:`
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
    }`}),f=new Ke(h,d,320);return f.count=0,f.frustumCulled=!1,f.renderOrder=c?-2:l?2:6,f.instanceMatrix.setUsage(Ji),i.add(f),t.push([f,u]),(m,_,g,p,b,M,y=.5,I=0,x=0)=>{if(!Number.isFinite(m+_+g+p+b+M+y+x))throw Error("Invalid light");if(y<=.006||p<.001||b<.001||f.count>=320)return;let v=f.count++;tl.position.set(m,_,g),tl.scale.set(p,b,1),tl.updateMatrix(),f.setMatrixAt(v,tl.matrix),f.setColorAt(v,Z1.set(M)),u.setXYZ(v,y,I,x)}}let n=e(!1),s=e(!0),r=e(!0,!0);function o(){for(let[l]of t)l.count=0}function a(){for(let[l,c]of t)l.visible=l.count>0,l.count&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0,c.needsUpdate=!0)}return{halo:n,floor:s,shade:r,starts:o,finish:a}}var Ai=(i,t,e)=>i+(t-i)*e,se=i=>Math.max(0,Math.min(1,i));var Qe=1648700,Yt=16775400,tn=3031905,ge=5308367,Fn=16732781,mt=16764498,ce=12314623;var Sf=new an(1,1,1),J1=new cn,$1=new _n({toneMapped:!1}),or=new Te,zc=new Lt;function el(i){let t={},e=wf(i),n=0,{halo:s,floor:r,shade:o}=e;function a(b,M,y){let I=b.clone(),x=new Mi(new Float32Array(y),1);x.setUsage(Ji),I.setAttribute("strength",x);let v=new _n({transparent:!0,depthWrite:!1,toneMapped:!1});v.onBeforeCompile=w=>{w.vertexShader=`attribute float strength; varying float gain;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 gain=strength;`),w.fragmentShader=`varying float gain;
`+w.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=gain;
#include <opaque_fragment>`)};let R=new Ke(I,v,y);return i.add(R),R.frustumCulled=!1,R.count=0,R.renderOrder=M,R.instanceMatrix.setUsage(Ji),t["alpha"+M]=R,w=>{if(R.count>=y){n++;return}let T=R.count++;x.setX(T,w),R.setMatrixAt(T,or.matrix),R.setColorAt(T,zc)}}let l=a(Sf,1,768);for(let b of["box","litBox"]){let M=new Ke(Sf,b==="litBox"?J1:$1,1200);M.count=0,M.frustumCulled=!1,M.instanceMatrix.setUsage(Ji),i.add(M),t[b]=M}let c=Object.values(t);function h(b,M,y,I,x,v,R,w=0,T=1,F=!0,k=0){if(!(T<.008||I<=1e-5||x<=1e-5||v<=1e-5)){if(!Number.isFinite(b+M+y+I+x+v+R+w+T+k))throw Error("Invalid effect transform");if(or.position.set(b,M,y),or.scale.set(I,x,v),or.rotation.set(0,w,k,"YXZ"),or.updateMatrix(),zc.set(R),T>=.998){let B=t[F?"litBox":"box"];if(B.count>=B.instanceMatrix.count){n++;return}B.setMatrixAt(B.count,or.matrix),B.setColorAt(B.count++,zc)}else l(T)}}function u(){n=0,e.starts();for(let b of c)b.count=0}function d(){e.finish();for(let b of c)b.visible=b.count>0,b.count&&(b.instanceMatrix.needsUpdate=!0,b.instanceColor.needsUpdate=!0,b.geometry.attributes.strength&&(b.geometry.attributes.strength.needsUpdate=!0))}function f(b,M,y,I,x,v,R,w=0,T=1,F=0){h(b,M,y,I,x,v,R,w,T,!0,F)}function m(b,M,y,I,x,v,R,w=0,T=1,F=0){h(b,M,y,I,x,v,R,w,T,!1,F)}function _(b,M,y=1.9,I=1.1,x=.47){o(b,.016,M,y*1.55,I*1.64,397859,x*.92)}function g(b,M,y,I,x,v=10,R=1){if(!(I<=0||I>=1)){s(b,M+.26,y,R*3.9,R*3.7,x,.67*(1-I)**3),s(b,M+.48,y,R*2.61,R*1.32,16773318,.89*(1-I)**3,1,.16);for(let w=0;w<v;w++){let T=w*2.4+.71,F=R*(.32+I*(.95+.36*Math.sin(7*T))),k=(1-I)*.095+.027;m(b+Math.cos(T)*F,Math.max(.1,M+R*(2.4+w%5*.48)*I-3.2*R*I*I),y+Math.sin(T)*F,k*(1.09+w%3*.38),k,k,w%3===0?Yt:x,T,.98-.63*I,w*2+I*6)}}}function p(b,M,y,I=ge,x=1,v=1){m(b,M,y,.14*x,.54*x,.105,I,0,v),m(b,M,y,.54*x,.14*x,.11,I,0,v)}return{starts:u,finish:d,halo:s,floor:r,box:f,glow:m,shadow:_,sparks:g,cross:p,dummy:null,budget:()=>({layers:c.map(b=>b.count),dropped:n})}}var j1=[1,2,1,3,1,2,1,3,1,2,1,3,2,2,2],Ri=82.5,Vc=55,nl=2e3/Ri,Hc=.15,Kr=602,Bn=3,Tf=i=>Bn*(600+i*30),Gc=i=>Math.round(i*1e6)/1e6,Cn=(i,t,e)=>Gc(t+(e-t)*(Math.min(15,Math.max(1,i))-1)/14),Ef=i=>{let t={q:0,e:0,r:0};for(let e=0;e<i&&e<15;e++)t["qer"[j1[e]-1]]++;return t},si=(i,t,e,n,s,r,o,a,l,c,h,u,d=!1)=>({hp:i,hpStep:t,mp:e,ad:n,adStep:s,armorStep:r,mrStep:o,move:a,as:l,asStep:c,hp5:h,reach:u,measured:d}),K1={stapler:si(3318,203.3,600,175,16.1,12.8,8,365,12,2,39,825,!0),archer:si(3362,226.7,600,166,13.7,13.3,8,370,10,2,41,825,!0),courier:si(3468,263,580,175,14.6,17.5,6.5,385,5,1.5,50,200),mechanic:si(3475,289,580,171,12.8,18.5,7.5,385,5,2,52,225),printer:si(3295,200.8,640,172,9.4,15,11,360,5,1.5,46,650,!0),lecturer:si(3328,195.9,640,172,9.4,15,11,360,5,1.5,47,650,!0),guardian:si(3628,316.9,0,175,13.2,19.5,8,385,0,1,55,225),custodian:si(3547,279.9,0,176,12.6,18.7,8,380,0,1,53,240),broadcaster:si(3504,322.1,600,174,9.8,20,8.6,380,0,1.5,78,250),barista:si(3539,362.7,600,180,9.2,20,7.4,375,0,1.5,84,225)},Wc=i=>1/(1+Math.min(2,i));function il(i,t=1){let e=K1[i],n=t-1,s=Math.round(e.hp+e.hpStep*n),r=Math.round(e.ad+e.adStep*n),o=Cn(t,e.mp,e.mp*2),a=Gc((e.as+e.asStep*n)/100);return{hp:s,baseHp:s,mana:Math.round(o),baseAttack:r,attack:r,power:0,armor:Math.round(150+e.armorStep*n),magicResist:Math.round(75+e.mrStep*n),speed:e.move/Vc,range:e.reach/Ri,interval:Wc(a),attackSpeed:a,haste:0,regen:Cn(t,e.hp5,e.hp5*2)/5,manaRegen:o/200,healing:0,crit:0,critScale:1.85}}var ve=(i,t,e,n)=>({cd:[i,t],cost:e,...n}),Q1={stapler:{q:ve(7.5,-.3,40,{attack:[20,4],speed:[.3,.06]}),e:ve(8,-.3,45,{hit:[360,72],bonus:.8,slow:[.25,.05],shred:[.1,.02],shield:[360,72],health:.055}),r:ve(15,-1.5,80,{armor:[200,100],ammo:[6,1],hit:[300,150],edge:.6,tower:.5})},archer:{q:ve(10,-.4,50,{hit:[110,22],total:.75,side:.5}),e:ve(7,-.3,40,{hit:[480,96],total:1.1,slow:[.25,.01],edge:.5}),r:ve(45,-5,130,{hit:[800,400],bonus:1.5,speed:[.1,.05],slow:[.3,.15]})},courier:{q:ve(7.5,-.3,30,{dash:[350,20],hit:[350,70],bonus:1.2,extra:[120,24],follow:.4,slow:[.25,.05]}),e:ve(6,-.2,40,{hit:[210,42],bonus:.65,heal:[70,14],health:.01,decay:.08}),r:ve(20,-2,65,{hit:[450,225],bonus:1.35,volt:[30,15],shock:.1})},mechanic:{q:ve(8,-.3,50,{hit:[200,40],bonus:.5,speed:.6}),e:ve(6,-.2,40,{hit:[320,64],bonus:1,slow:[.25,.05],rate:2,drain:[.2,.04],heal:[30,6]}),r:ve(25,-2.5,90,{hit:[320,160],bonus:.9,slow:[.3,.15],maxHealth:.025})},printer:{q:ve(5,-.2,30,{hit:[570,65],power:1.2}),e:ve(10,-.4,70,{hit:[285,35],power:.66}),r:ve(15,-1.5,100,{hit:[325,80],power:.75,repeat:.5})},lecturer:{q:ve(5,-.2,40,{hit:[270,40],power:.3,repeat:.3}),e:ve(10,-.4,60,{hit:[125,25],power:.2,slow:[.3,.06]}),r:ve(20,0,90,{hit:[150,40],power:.21,shield:[850,450],barrier:.88})},guardian:{q:ve(8,-.6,0,{hit:[325,65],bonus:1,speed:.3,maxHealth:.01}),e:ve(12,-.6,0,{hit:[145,18],total:.8}),r:ve(42,-7,0,{maxHealth:[.16,.04],field:[85,20]})},custodian:{q:ve(6.5,-.3,0,{hit:[440,242],bonus:1.6,push:[350,200],ram:1.3,slam:[500,270],drop:1.8}),e:ve(15,-.6,0,{hit:[600,120],bonus:1.9,speed:[.3,.04]}),r:ve(52,-5,0,{hit:[620,310],bonus:2})},broadcaster:{q:ve(8,0,55,{hit:[400,80],power:.72,slow:[.3,.06]}),e:ve(4.5,-.18,30,{hit:[250,50],power:.4,repeat:.5}),r:ve(60,-5,150,{shield:[500,250],health:.12})},barista:{q:ve(9,-.4,50,{shield:[650,130],health:.14,speed:[.5,.1],total:1,maxHealth:.1}),e:ve(7.5,-.3,40,{hit:[125,25],bonus:.35,maxHealth:.1}),r:ve(40,-5,100,{hit:[380,190],bonus:1.1,slow:[.15,.075]})}},Af={};for(let[i,t]of Object.entries(Q1)){let e=Af[i]={};for(let[n,s]of Object.entries(t))e[n]=Array.from({length:n==="r"?3:6},(r,o)=>{let a={rank:o+1};for(let[l,c]of Object.entries(s))a[l]=Array.isArray(c)?Gc(c[0]+c[1]*o):c;return Object.freeze(a)})}function Qr(i,t,e=1){let n=Af[i][t];return n[Math.max(1,Math.min(e,n.length))-1]}function Ie(i,t){return(i.hit||0)+(i.bonus||0)*Math.max(0,t.attack-t.baseAttack)+(i.total||0)*t.attack+(i.power||0)*t.power}var Rf=i=>Kr/(Kr+Math.max(0,i));var Ii=Object.freeze(["q","e","r"]),At=30,In=Object.freeze({thrust:Object.freeze([0,6,12,18,24]),seal:Object.freeze([0,5,10,15,20]),nock:Object.freeze([0,2,4])}),qt=i=>Math.ceil(i*At-1e-7),ye=(i,t,e,n,s,r,o,a,l)=>({name:i,hint:t,summary:t,shape:e,range:n,width:s,wind:r/At,recovery:o/At,lock:a/At,icon:l,target:{self:"self",pick:"enemy",place:"point",leap:"point"}[e]||"direction",radius:s/2,windup:r/At}),ri=(i,t,e,n=0)=>({name:"\u666E\u653B",gesture:i,wind:t/At,windup:t/At,recovery:e/At,lock:0,speed:n,cost:0}),oi=(i,t,e,n,s,r,o,a,l,c)=>({style:i,passiveName:t,passive:e,attack:n,skills:{q:s,e:r,r:o},tactics:[a,l,c]}),Ci={stapler:oi("\u67B6\u53F0\u91CD\u70AE","\u68D8\u8F6E\u589E\u538B","\u666E\u653B\u53E0\u52A0\u653B\u51FB\u548C\u66B4\u51FB\uFF0C\u4E94\u5C42\u5C01\u9876\uFF0C\u505C\u706B 1.5 \u79D2\u6E05\u7A7A\u3002\u67B6\u53F0\u65F6\u6548\u679C\u7FFB\u500D\u3002",ri("\u538B\u67C4\u9001\u9489",6,16,32),ye("\u5FEB\u62C6\u6273\u624B","\u5E38\u9A7B\u589E\u52A0\u653B\u51FB\uFF0C\u542F\u52A8\u65F6\u7FFB\u500D\u5E76\u83B7\u5F97\u8870\u51CF\u52A0\u901F\u3002\u67B6\u53F0\u65F6\u7ACB\u523B\u6536\u53F0\u3002","self",0,2,3,17,1,"dash"),ye("\u5F39\u7C27\u5939\u96F7","\u98DE\u884C\u649E\u4EBA\u4F1A\u51FB\u9000\u3002\u7A7A\u6295\u540E\u5C55\u5F00\u4FA6\u5BDF\u5939\uFF0C\u4FDD\u7559 45 \u79D2\uFF0C\u6700\u591A\u4E24\u679A\u3002\u89E6\u53D1\u540E\u51CF\u901F\u3001\u524A\u7532\u5E76\u7ED9\u81EA\u5DF1\u62A4\u76FE\u3002","place",9,4.4,7,19,2,"crossbow"),ye("\u91CD\u578B\u88C5\u8BA2\u53F0","\u6ED1\u6B65\u67B6\u53F0\uFF0C\u589E\u52A0\u53CC\u9632\u4E0E\u5C04\u7A0B\uFF0C\u5237\u65B0\u5FEB\u62C6\u3002\u6362\u76EE\u6807\u666E\u653B\u70B8\u5F00\u4E00\u7247\uFF0C\u516D\u81F3\u516B\u53D1\u6216\u5341\u4E94\u79D2\u6536\u53F0\uFF0C\u53EF\u518D\u6309\u64A4\u53F0\u3002","dash",2.3,2.6,8,27,3,"rapid"),"\u811A\u4E0B\u57CB\u5939\uFF0C\u67B6\u53F0\u540E\u70B9\u9009\u76EE\u6807\uFF0C\u666E\u653B\u5F00\u70AE\u3002","\u62A4\u4F4F\u4FA7\u7FFC\uFF0C\u8BA9\u5F29\u624B\u6362\u9776\u538B\u9635\u3002","\u7B49\u91CD\u70AE\u843D\u5730\u518D\u9760\u8FD1\uFF0C\u522B\u6324\u5728\u4E00\u8D77\u3002"),archer:oi("\u5206\u5F26\u8FDE\u5C04","\u4E09\u80A1\u7EDE\u5F26","\u666E\u653B\u547D\u4E2D\u53E0\u653B\u901F\uFF0C\u4E09\u5C42\u540E\u6BCF\u6B21\u8FDE\u5C04\u4E09\u679A\u3002\u505C\u706B\u4E09\u79D2\u677E\u5F26\u3002",ri("\u5F00\u5F13\u6492\u653E",8,18,30),ye("\u4E09\u53C9\u5F39\u5F13","\u56DB\u79D2\u5185\u5F3A\u5316\u666E\u653B\uFF0C\u5E76\u5411\u6B63\u9762\u53E6\u4E24\u540D\u654C\u4EBA\u5206\u5C04\u3002\u6EE1\u5F26\u65F6\u6BCF\u8DEF\u90FD\u8FDE\u5C04\u4E09\u679A\u3002","self",0,2,4,16,1,"rapid"),ye("\u5929\u7A97\u843D\u96E8","\u70B9\u4EAE\u6307\u5B9A\u533A\u57DF\uFF0C\u7A0D\u540E\u843D\u4E0B\u4E00\u9635\u80F6\u7C92\uFF0C\u4E2D\u5FC3\u4F24\u5BB3\u548C\u51CF\u901F\u66F4\u5F3A\u3002","place",12,6.4,7,22,2,"zone"),ye("\u4FE1\u5929\u68AD","\u52A0\u901F\u5E76\u5C04\u51FA\u8FDC\u7A0B\u98DE\u68AD\uFF0C\u8D8A\u8FC7\u5730\u5F62\u548C\u5175\u7EBF\u3002\u547D\u4E2D\u9996\u4F4D\u654C\u65B9\u82F1\u96C4\uFF0C\u6309\u98DE\u884C\u8DDD\u79BB\u7729\u6655 1 \u81F3 3 \u79D2\uFF0C\u5468\u56F4\u51CF\u901F\u3002","global",18,1.9,16,29,3,"pierce"),"\u5148\u94FA\u843D\u96E8\uFF0C\u53E0\u6EE1\u5F26\u518D\u5206\u5C04\u3002\u98DE\u68AD\u80FD\u4ECE\u8FDC\u5904\u5F00\u56E2\u3002","\u770B\u5230\u98DE\u68AD\u547D\u4E2D\u518D\u8FDB\u573A\u3002","\u5DE6\u53F3\u8D70\u4F4D\uFF0C\u7ED5\u5F00\u76F4\u98DE\u7684\u4FE1\u68AD\u3002"),courier:oi("\u6362\u6863\u7A81\u523A","\u5E94\u6025\u7535\u6C60","\u8840\u91CF\u964D\u5230\u4E03\u6210\u3001\u56DB\u6210\u65F6\u6362\u6863\u589E\u5F3A\u51CF\u4F24\u3002\u6362\u6863\u6682\u5B58\u4E00\u6B21\u51B2\u523A\uFF0C\u8D8A\u6863\u6CBB\u7597\u5148\u5145\u76FE\u3002",ri("\u4EA4\u66FF\u5207\u5203",5,15),ye("\u95EA\u9001","\u6CBF\u9014\u7A7F\u523A\uFF0C\u5F3A\u5316\u4E0B\u4E00\u5200\u5E76\u51CF\u901F\u3002\u5347\u7EA7\u5EF6\u957F\u7A81\u8FDB\uFF0C\u6362\u6863\u540E\u56DB\u79D2\u5185\u80FD\u989D\u5916\u51B2\u4E00\u6B21\u3002","dash",350/Ri,2,4,16,1,"dash"),ye("\u4E94\u8054\u7B7E\u6536","\u671D\u524D\u8FDE\u7EED\u6233\u51FA\u4E94\u6B21\uFF0C\u6BCF\u6B21\u547D\u4E2D\u56DE\u8840\uFF0C\u540E\u6BB5\u4F24\u5BB3\u548C\u56DE\u590D\u9012\u51CF\u3002","dir",4.6,2.5,5,33,2,"blades"),ye("\u7A7A\u6295\u52A0\u6025","\u8DC3\u5411\u843D\u70B9\uFF0C\u4E2D\u5FC3\u9707\u98DE\uFF0C\u8303\u56F4\u5E26\u7535\u4E94\u79D2\u3002\u6280\u80FD\u8FFD\u51FB\u5E26\u7535\u76EE\u6807\u8FFD\u52A0\u4F24\u5BB3\uFF0C\u6CA1\u6253\u5230\u82F1\u96C4\u8FD4\u8FD8\u4E00\u534A\u51B7\u5374\u3002","leap",8,6.6,8,28,3,"execute"),"\u5148\u8DF3\u4E2D\u5FC3\uFF0C\u4E94\u523A\u56DE\u8840\uFF0C\u518D\u51B2\u523A\u63A5\u51CF\u901F\u666E\u653B\u3002","\u628A\u5BF9\u624B\u7559\u5728\u5F71\u5BA2\u6B63\u9762\u3002","\u8D70\u51FA\u843D\u70B9\u4E2D\u5FC3\uFF0C\u7ED5\u5230\u8FDE\u523A\u4FA7\u540E\u3002"),mechanic:oi("\u89E3\u63A7\u72C2\u653B","\u9006\u538B\u9600","\u6BCF\u6B21\u65BD\u653E\u6280\u80FD\u90FD\u89E3\u63A7\u3002\u89E3\u786C\u63A7\u53E0\u4E24\u5C42\u3001\u8F6F\u63A7\u4E00\u5C42\uFF0C\u589E\u52A0\u653B\u51FB\u548C\u89E6\u53CA\u8DDD\u79BB\uFF0C\u6700\u591A\u516D\u5C42\u3002",ri("\u53CD\u624B\u843D\u9524",10,19),ye("\u6273\u624B\u8D85\u9891","\u6025\u901F\u8FFD\u51FB\u4E09\u79D2\uFF0C\u4E0B\u4E00\u6B21\u666E\u653B\u4F38\u957F\u6273\u624B\u3002\u76EE\u6807\u504F\u8FDC\u65F6\u7A81\u8FDB\uFF0C\u843D\u9524\u6CE2\u53CA\u56DB\u5468\u3002","self",0,2,4,17,1,"wrench"),ye("\u8E0F\u677F\u5230\u5E95","\u8DFA\u5730\u51CF\u901F\uFF0C\u4E09\u79D2\u5185\u5927\u5E45\u63D0\u5347\u653B\u901F\u3001\u5438\u8840\u5E76\u547D\u4E2D\u56DE\u8840\uFF0C\u8E29\u7A7A\u65F6\u589E\u76CA\u51CF\u534A\u3002","self",0,7.4,8,24,2,"sweep"),ye("\u6DB2\u538B\u7834\u62C6","\u9501\u5B9A\u8DC3\u7838\uFF0C\u771F\u5B9E\u4F24\u5BB3\u5E76\u51CF\u901F\u3002\u6BCF\u7838\u4E2D\u4E00\u540D\u82F1\u96C4\u52A0\u4E00\u5C42\u9006\u538B\uFF0C\u4E94\u79D2\u5185\u653B\u51FB\u548C\u6280\u80FD\u8FFD\u52A0\u751F\u547D\u6BD4\u4F8B\u771F\u4F24\u3002","pick",6,5,10,29,3,"execute"),"\u7559\u4E00\u62DB\u89E3\u63A7\uFF0C\u8DC3\u7838\u540E\u8DFA\u5730\uFF0C\u8D34\u8EAB\u8FDE\u7EED\u666E\u653B\u3002","\u66FF\u6597\u58EB\u622A\u4F4F\u8FDC\u7A0B\u654C\u4EBA\u3002","\u7B49\u8D85\u9891\u7528\u5B8C\u518D\u63A7\uFF0C\u7ED5\u5F00\u8E0F\u677F\u3002"),printer:oi("\u9501\u654C\u8FDE\u5370","\u6E17\u900F\u5370\u6CB9","\u6280\u80FD\u547D\u4E2D\u524A\u51CF\u9B54\u9632\uFF0C\u4E09\u79D2\u5185\u6700\u591A\u4E09\u5C42\u3002\u5148\u76D6\u5C0F\u7AE0\uFF0C\u518D\u538B\u91CD\u5370\u3002",ri("\u62AC\u7AE0\u62CD\u5370",9,19,24),ye("\u6574\u9875\u63A8\u5370","\u5BBD\u5E45\u6EDA\u5370\u5411\u524D\u63A8\u8FC7\u6574\u5217\uFF0C\u6CBF\u8DEF\u6BCF\u4E2A\u654C\u4EBA\u90FD\u53D7\u4F24\u3002","dir",11.5,3.6,11,21,2,"stamp"),ye("\u6302\u53F7\u6025\u4EF6","\u9501\u5B9A\u4E00\u4EBA\u629B\u51FA\u8FFD\u8E2A\u5C01\u7B7E\uFF0C\u9001\u8FBE\u540E\u7729\u6655 1.5 \u79D2\u3002","pick",9,1.8,6,18,2,"bind"),ye("\u4E94\u679A\u7EC8\u5BA1","\u4E94\u679A\u98DE\u7AE0\u5206\u522B\u8FFD\u51FB\u8EAB\u8FB9\u7684\u654C\u4EBA\u3002\u9644\u8FD1\u53EA\u6709\u4E00\u4E2A\u4EBA\u65F6\u5168\u4E2D\u540C\u4E00\u76EE\u6807\uFF0C\u91CD\u590D\u4F24\u5BB3\u51CF\u534A\u3002","self",0,17,8,33,3,"burst"),"\u5148\u6302\u53F7\u63A7\u4EBA\uFF0C\u5728\u5175\u7EBF\u5916\u653E\u4E94\u7AE0\uFF0C\u6700\u540E\u63A8\u5370\u3002","\u628A\u654C\u4EBA\u4ECE\u5C0F\u5175\u65C1\u8FB9\u903C\u51FA\u6765\u3002","\u501F\u5175\u7EBF\u5206\u644A\u98DE\u7AE0\uFF0C\u7559\u89E3\u63A7\u5E94\u4ED8\u6302\u53F7\u3002"),lecturer:oi("\u8F6C\u5411\u5F15\u5BFC","\u706F\u82AF\u5347\u6E29","\u6BCF\u6B21\u6280\u80FD\u547D\u4E2D\u53E0\u52A0\u70ED\u91CF\uFF0C\u8FFD\u6253\u540C\u4E00\u4EBA\u4F24\u5BB3\u9012\u589E\uFF0C\u81EA\u5DF1\u79FB\u901F\u63D0\u5347\u3002\u4E09\u79D2\u5185\u6700\u591A\u5341\u5C42\u3002",ri("\u6536\u7126\u95EA\u5149",7,18,30),ye("\u4E94\u8272\u805A\u7126","\u4E94\u679A\u955C\u7247\u4ECE\u4E0D\u540C\u4F4D\u7F6E\u98DE\u5411\u540C\u4E00\u843D\u70B9\uFF0C\u7A7F\u8FC7\u5C0F\u5175\uFF0C\u649E\u5230\u82F1\u96C4\u788E\u5F00\u3002\u91CD\u590D\u547D\u4E2D\u4F1A\u8870\u51CF\u3002","place",11,2.4,9,22,2,"projector"),ye("\u5931\u63A7\u7247\u76D8","\u7529\u51FA\u7247\u76D8\uFF0C\u649E\u4E0A\u9996\u540D\u654C\u4EBA\u5C06\u5176\u7729\u6655\u3002\u547D\u4E2D\u6216\u98DE\u5230\u7EC8\u70B9\u65F6\u5C55\u5F00\u7F13\u6162\u524D\u79FB\u7684\u6DA1\u6D41\uFF0C\u6301\u7EED\u51CF\u901F 3 \u79D2\u3002","dir",10,2,7,20,2,"zone"),ye("\u9AD8\u4EAE\u653E\u6620","\u7AD9\u5B9A\u653E\u6620\u4E09\u79D2\uFF0C\u62D6\u52A8\u8F6C\u5411\uFF0C\u6BCF\u79D2\u56DB\u6B21\u4F24\u5BB3\u3002\u6295\u5F71\u76FE\u5B58\u5728\u65F6\u514D\u63A7\uFF0C\u534A\u79D2\u540E\u53EF\u518D\u6309\u505C\u673A\u3002","beam",13,2.65,13,26,3,"projector"),"\u5148\u7247\u76D8\u5B9A\u4F4F\uFF0C\u805A\u7126\u53E0\u70ED\uFF0C\u8F6C\u52A8\u5149\u675F\u8FFD\u4EBA\u3002","\u5B88\u4F4F\u6295\u5F71\u673A\u4FA7\u9762\u3002","\u8D70\u5230\u955C\u5934\u4FA7\u8FB9\uFF0C\u7834\u76FE\u540E\u518D\u6253\u65AD\u3002"),guardian:oi("\u6C89\u9ED8\u8FFD\u51FB","\u5B9A\u671F\u7EF4\u62A4","\u6BCF\u4E24\u79D2\u81EA\u4FEE\u590D\u4E00\u6B21\u3002\u79FB\u901F\u53D7\u635F\u65F6\u6BCF 2.5 \u79D2\u989D\u5916\u56DE\u590D\u4E00\u6B21\u3002",ri("\u67DC\u89D2\u91CD\u62F3",11,20),ye("\u4E0A\u95E8\u50AC\u529E","\u52A0\u901F\uFF0C\u5F3A\u5316\u4E0B\u4E00\u6B21\u666E\u653B\uFF0C\u8DF3\u7838\u6C89\u9ED8\u5E76\u6807\u8BB0\u4E94\u79D2\u3002\u8FFD\u6253\u8FFD\u52A0\u751F\u547D\u6BD4\u4F8B\u4F24\u5BB3\uFF0C\u6807\u8BB0\u9644\u8FD1\u961F\u53CB\u52A0\u901F\u3002","self",0,2,4,16,1,"dash"),ye("\u6D41\u8F6C\u67DC\u95E8","\u4E09\u6247\u67DC\u95E8\u7ED5\u8EAB\u65CB\u8F6C\u4E94\u79D2\uFF0C\u6BCF\u79D2\u626B\u51FB\u4E00\u6B21\uFF0C\u8D70\u52A8\u65F6\u4ECD\u80FD\u8FFD\u6253\u3002","self",0,7.6,6,19,2,"shield"),ye("\u6863\u6848\u88C1\u51B3","\u9501\u5B9A\u82F1\u96C4\u8DC3\u51FB\uFF0C\u6309\u5176\u751F\u547D\u4E0A\u9650\u9020\u6210\u4F24\u5BB3\uFF0C\u9707\u98DE\u5468\u56F4\u654C\u4EBA\u5E76\u7559\u4E0B\u4E94\u79D2\u6301\u7EED\u4F24\u5BB3\u533A\u3002","pick",6.4,6.2,12,30,3,"burst"),"\u5148\u5F00\u67DC\u95E8\uFF0C\u52A0\u901F\u8DF3\u7838\u5C01\u53E3\uFF0C\u518D\u88C1\u51B3\u3002","\u8D34\u8FD1\u6807\u8BB0\u76EE\u6807\u4E00\u8D77\u8FFD\u51FB\u3002","\u770B\u89C1\u67DC\u95E8\u5C55\u5F00\u5148\u540E\u9000\uFF0C\u79BB\u5F00\u843D\u5370\u533A\u3002"),custodian:oi("\u84C4\u52BF\u51B2\u9635","\u98DE\u8F6E\u84C4\u52BF","\u6301\u7EED\u8DD1\u52A8\u52A0\u901F\uFF0C\u8DD1\u6EE1\u540E\u666E\u653B\u51FB\u9000\uFF0C\u4E09\u4E2A\u6280\u80FD\u90FD\u53D8\u62DB\u3002\u53D7\u63A7\u6216\u4F4E\u901F\u65F6\u9010\u6B65\u6389\u52BF\uFF0C\u8349\u8FB9\u4F11\u606F\u53EF\u56DE\u80FD\u4FEE\u590D\u3002",ri("\u6446\u5237\u6A2A\u626B",9,20),ye("\u6EDA\u5237\u5F00\u9053","\u7AD9\u5B9A\u65F6\u65CB\u626B\u4E00\u5708\u3002\u51B2\u950B\u65F6\u5148\u63A8\u5F00\u524D\u65B9\u654C\u4EBA\uFF0C\u518D\u5411\u524D\u62CD\u4E0B\u91CD\u5237\u3002","sweep",6.4,3.6,7,24,2,"sweep"),ye("\u8D8A\u969C\u8D77\u8DF3","\u89E3\u63A7\u5E76\u52A0\u901F\u3002\u51B2\u950B\u65F6\u989D\u5916\u8DC3\u5411\u843D\u70B9\uFF0C\u9707\u9000\u56DB\u5468\u654C\u4EBA\u3002","leap",5.7,6.6,4,23,1,"dash"),ye("\u6E05\u573A\u8F66\u961F","\u5341\u79D2\u5185\u84C4\u52BF\u8DDD\u79BB\u7F29\u77ED\u56DB\u5206\u4E4B\u4E09\u3002\u51B2\u950B\u65F6\u989D\u5916\u5E26\u9886\u6574\u6392\u626B\u5730\u673A\u5411\u524D\u51FB\u9000\u3002","rush",8.5,8.6,11,31,3,"sweep"),"\u8FB9\u8DD1\u8FB9\u84C4\uFF0C\u51B2\u950B\u5F00\u8F66\u961F\uFF0C\u518D\u7ED5\u56DE\u7528\u6EDA\u5237\u63A8\u4EBA\u3002","\u7B49\u961F\u957F\u628A\u4EBA\u63A8\u8FC7\u6765\u518D\u63A5\u62DB\u3002","\u770B\u51C6\u51B2\u950B\u671D\u5411\u6A2A\u79FB\uFF0C\u51CF\u901F\u6253\u65AD\u84C4\u52BF\u3002"),barista:oi("\u5F3A\u653B\u62C6\u5854","\u62C6\u4EF6\u7EF4\u4FEE","\u6280\u80FD\u53EF\u6253\u9632\u5FA1\u5854\uFF0C\u547D\u4E2D\u56DE\u6536\u96F6\u4EF6\u81EA\u4FEE\u590D\u3002\u51FB\u98DE\u548C\u5939\u51FB\u80FD\u8BA9\u5854\u505C\u706B 1.2 \u79D2\u3002",ri("\u74F7\u81C2\u91CD\u62F3",9,18),ye("\u538B\u529B\u58F6\u51B2\u950B","\u5F00\u76FE\u52A0\u901F\u4E09\u79D2\uFF0C\u4E0B\u4E00\u6B21\u666E\u653B\u8DC3\u7838\uFF0C\u9707\u98DE\u5468\u56F4\u654C\u4EBA\u5E76\u5E72\u6270\u9632\u5FA1\u5854\u3002","self",0,2,4,19,1,"shield"),ye("\u53CC\u94B3\u5408\u676F","\u53CC\u81C2\u5411\u6B63\u524D\u65B9\u5939\u7D27\uFF0C\u9020\u6210\u751F\u547D\u6BD4\u4F8B\u4F24\u5BB3\u5E76\u7729\u6655\uFF0C\u5939\u4F4F\u9632\u5FA1\u5854\u4F7F\u5176\u505C\u706B\u3002","dir",4,4.1,8,22,2,"cup"),ye("\u65CB\u8F6C\u8336\u76D8","\u5F20\u5F00\u53CC\u81C2\u8FB9\u8D70\u8FB9\u8F6C\u4E09\u79D2\uFF0C\u534A\u79D2\u649E\u51FB\u4E00\u6B21\uFF0C\u6BCF\u79D2\u51CF\u901F\u3002\u65CB\u8F6C\u4E2D\u4ECD\u53EF\u666E\u653B\u548C\u653E\u6280\u80FD\u3002","self",0,8,8,23,2,"rapid"),"\u8DDF\u5175\u8FDB\u5854\uFF0C\u5F00\u76FE\u8DF3\u7838\uFF0C\u9519\u5F00\u5939\u51FB\u63A5\u65CB\u8F6C\u3002","\u6293\u4F4F\u505C\u706B\u95F4\u9699\u62C6\u5854\u3002","\u6E05\u6389\u5175\u7EBF\uFF0C\u907F\u5F00\u94B3\u53E3\u548C\u65CB\u8F6C\u534A\u5F84\u3002"),broadcaster:oi("\u7FA4\u4F53\u89E3\u63A7","\u9759\u97F3\u65F6\u6BB5","\u6BCF\u516D\u79D2\u81EA\u51C0\u5E76\u56DE\u590D\uFF0C\u83B7\u5F97\u4E24\u79D2\u514D\u63A7\u3001\u51CF\u4F24\u548C\u79FB\u901F\u3002\u9759\u97F3\u7ED3\u675F\u81EA\u52A8\u89E6\u53D1\u5DF2\u5B66\u7684\u5408\u62CD\u3002",ri("\u6446\u81C2\u6572\u9EA6",7,17),ye("\u964D\u566A\u98DE\u7247","\u7ACB\u523B\u8FDB\u5165\u9759\u97F3\u3002\u4E09\u7247\u58F0\u74E3\u6247\u5F62\u98DE\u51FA\uFF0C\u7A7F\u8FC7\u6CBF\u9014\u654C\u4EBA\u5E76\u51CF\u901F\u3002","fan",10,2,6,19,2,"speaker"),ye("\u540C\u9891\u5408\u62CD","\u9707\u51FB\u5468\u56F4\u654C\u4EBA\u5E76\u4E3A\u8EAB\u8FB9\u961F\u53CB\u52A0\u901F\uFF0C\u8FDE\u7EED\u547D\u4E2D\u53E0\u52A0\u4F24\u5BB3\u548C\u52A0\u901F\uFF0C\u6700\u591A\u4E94\u5C42\u3002","self",0,8.4,5,19,2,"group"),ye("\u5168\u53F0\u9759\u9ED8","\u4EE5\u81EA\u5DF1\u4E3A\u4E2D\u5FC3\uFF0C\u89E3\u9664\u8303\u56F4\u5185\u6240\u6709\u961F\u53CB\u7684\u63A7\u5236\uFF0C\u83B7\u5F97\u62A4\u76FE\u5E76\u514D\u63A7 1.5 \u79D2\u3002","self",0,12,4,28,1,"group"),"\u8D34\u8FD1\u961F\u53CB\u89E3\u63A7\uFF0C\u4E3B\u52A8\u964D\u566A\u540E\u63A5\u5408\u62CD\uFF0C\u518D\u7B49\u81EA\u52A8\u4E00\u62CD\u3002","\u63A7\u5236\u5230\u6765\u524D\u9760\u8FD1\u5E7F\u64AD\u642D\u5B50\u3002","\u903C\u51FA\u9759\u9ED8\uFF0C\u62A4\u76FE\u6D88\u5931\u540E\u518D\u63A7\u3002")};for(let[i,t]of Object.entries(Ci)){let e=il(i);t.stats=[e.hp,e.mana,e.speed,e.attack,e.range,e.interval,e.armor,e.magicResist];for(let n of Ii){let{cd:s,cost:r}=Qr(i,n);Object.assign(t.skills[n],{cd:s,cost:r,cooldown:s,mana:r})}}function Cf(i,t,e){let n=Ci[i].skills[t];if(!(e>1))return n;let{cd:s,dash:r}=Qr(i,t,e);return{...n,cd:s,cooldown:s,...r?{range:r/Ri}:{}}}function If(i,t){let e=Ci[i].attack,n=Math.min(1,t/Ci[i].stats[5]);return{...e,cd:t,wind:Math.max(3,Math.round(e.wind*At*n))/At,recovery:Math.max(6,Math.round(e.recovery*At*n))/At}}function Df(i,t,e){return t===0?{stapler:"staple",archer:"tension",mechanic:"socket",barista:"beans",broadcaster:"mic",guardian:"shoulder",custodian:"squeegee"}[i]||"swing":t===4?"swing":{printer:["","page","reject","ratchet"],lecturer:["","stand","film","bulb"],stapler:["","unfold","binder","gear"],archer:["","tension","hop","tension"],courier:["","ticket","parcel","express"],mechanic:["","socket","valve","pressure"],barista:["","porcelain","latch","beans"],broadcaster:["","mic","station","channel"],guardian:["","rollers","cabinet","latch"],custodian:["","squeegee","paddle","split"]}[i][t]}var Tt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),ne=(i,t)=>({x:i,z:t}),Ct=i=>ne(i.x,i.z),nt=(i,t,e,n=0)=>ne(i.x+t.x*e-t.z*n,i.z+t.z*e+t.x*n),zn=(i,t,e)=>Math.min(e,Math.max(t,i)),tx=Math.abs,Pi=1e-6,eo=(i,t)=>i.x*t.x+i.z*t.z,Me=i=>Math.atan2(i.z,i.x),Kt=i=>ne(Math.cos(i),Math.sin(i)),ar=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),Xc=(i,t)=>ne(i.x-t.x,i.z-t.z);function no(i,t=ne(1,0)){let e=Math.hypot(i.x,i.z);return e>Pi?ne(i.x/e,i.z/e):Ct(t)}var Oe=(i,t,e)=>no(Xc(t,i),e),Uf=(i,t,e)=>(e.z-i.z)*t.x-(e.x-i.x)*t.z,Yc=(i,t,e)=>(e.x-i.x)*t.x+(e.z-i.z)*t.z,to=(i,t,e,n,s,r=0)=>Yc(i,t,e)>=r-Pi&&Yc(i,t,e)<=n+Pi&&tx(Uf(i,t,e))<=s*.5+Pi;var Ss=(i,t,e)=>ne(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e),ex=i=>i?.kind==="drop"||i?.kind==="hurdle";function kf(i,t){let e=i.motion;if(!(!e||e.forced)){if(ex(e)&&!t(i)){let n=Ct(i),s=Math.ceil(Tt(n,e.a)*12);for(let r=1;r<=s;r++){let o=Ss(n,e.a,r/s);if(r===s||t(o)){Object.assign(i,o);break}}}i.motion=null}}function Zc(i,t,e){let n=Xc(t,i);return Tt(Ss(i,t,zn(eo(Xc(e,i),n)/(eo(n,n)||1),0,1)),e)}var xe=i=>i&&i.hp>0,vn=i=>i.kind==="hero",Nf=(i,t)=>i.id===t.id?0:i.id<t.id?-1:1,Pf=i=>(t,e)=>Tt(i,t)-Tt(i,e)||Nf(t,e),qc=(i,t)=>["root","stun","silence","slow"].some(e=>i[e]>t)||i.motion?.forced,Lf=(i,t)=>i.stun>t||i.silence>t||i.motion?.forced,Ae=(i,t,e)=>({start:i,end:i+qt(t),...e}),On=i=>i.perks??(i.perks={}),Ff=(i,t)=>i<=t*.4?3:i<=t*.7?2:1,Jc=(i,t)=>t===3&&["guardian","courier","mechanic","stapler"].includes(i)||t===1&&i==="courier"||i==="custodian"&&t===2,$c=(i,t)=>t>0&&t<=3&&(i==="mechanic"||i==="custodian"&&t===2||i==="broadcaster"&&t!==2),jc=()=>({marks:{},gauge:0,meter:0,stockTime:0,lastStrike:-100,combo:0,beats:[],lockUntil:0,seed:3999,lastMove:0}),nx=(i,t)=>{let e=Ci[i].skills[Ii[t-1]];return[e.shape,e.range,e.width]};function Bf(i,t,e,n){let s=i.perks;return s?(s.fortified>n&&(e+=s.fortifyArmor),t==="ap"||t==="magic"?s.ink>n&&(e-=s.inkN*s.inkAmount):s.plate>n&&(e*=1-s.plateRate*s.plateN),Math.max(0,e)):e}var Of=qt(.25);function Kc(i,t){return i?.heatN?t<i.heat?i.heatN:Math.max(0,i.heatN-1-Math.floor((t-i.heat)/Of)):0}function zf(i,t,e){return i.perks?.dream>e&&(t*=.85),(i.heroId||i.art)==="courier"&&(t*=[1,.95,.9,.8][Ff(i.hp,i.maxHp||i.max)]),t}var Qc=(i,t)=>i.cleanUntil>t||i.perks?.lamp>t&&i.perks.lampHp>0;function Vf(i,t,e){let n=i.perks;if(n?.lamp>e&&n.lampHp>0){let s=Math.min(t,n.lampHp);n.lampHp-=s,t-=s}if(n?.reserve>0){let s=Math.min(t,n.reserve);n.reserve-=s,t-=s}return t}function th(i,t){let e=i.maxHp||i.max;if((i.heroId||i.art)!=="courier"||!i.hp)return Math.min(t,e-i.hp);if(i.hp>e*.7)return i.perks?.reserve&&(t+=i.perks.reserve,i.perks.reserve=0),Math.min(t,e-i.hp);let n=On(i),s=e*(i.hp<=e*.4?.4:.7),r=Math.min(s,i.hp+t);for(n.reserve=Math.min(e-r,(n.reserve||0)+Math.max(0,t-(r-i.hp)));r<=e*.7;){let o=r<=e*.4?e*.7:e;if(r+n.reserve+Pi<o)break;n.reserve=Math.max(0,n.reserve-(o-r)),r=o}return r-i.hp}function Hf(i,t){let e=i.perks;return(e?.echo>t?1+.03*e.echoN:1)*(e?.chase>t?1.1:1)}var sl=class{constructor(){this.combat=jc()}get level(){return this.p.level||4}value(t,e=this.rank||this.learned(Ii.indexOf(t)+1)){return Qr(this.id,t,e)}bonus(t){return Math.max(0,t.attack-t.baseAttack)}get self(){let t=this.p.stats;if(this.id==="mechanic")return{...t,attack:t.attack+(14+this.level)*this.gauge};if(this.id==="stapler"){let e=this.marks.belt?2:1,n=this.learned(1)?this.value("q",this.learned(1)).attack*(this.marks.haste?2:1):0;return{...t,attack:t.attack+this.gauge*Cn(this.level,6,12)*e+n,crit:t.crit+this.gauge*Cn(this.level,.0075,.015)*e}}return t}get marks(){return this.combat.marks}set marks(t){this.combat.marks=t}get gauge(){return this.combat.gauge}set gauge(t){this.combat.gauge=t}get meter(){return this.combat.meter}set meter(t){this.combat.meter=t}get stockTime(){return this.combat.stockTime}set stockTime(t){this.combat.stockTime=t}get lastStrike(){return this.combat.lastStrike}set lastStrike(t){this.combat.lastStrike=t}get jungle(){return this.id==="courier"||this.id==="mechanic"}get distantTargets(){return this.foes.filter(t=>xe(t)&&vn(t))}get tier(){return Ff(this.p.hp,this.p.max)}get charged(){return this.id==="custodian"&&this.meter>=1-Pi}get extraHP(){return Math.max(0,this.p.max-this.p.stats.baseHp)}learned(t){return this.p.skillRanks?.[Ii[t-1]]??1}refund(t,e=1){this.ready[t]-=Math.round(Math.max(0,this.ready[t]-this.t)*e)}rand(){return this.combat.seed=Math.imul(this.combat.seed,1664525)+1013904223>>>0,this.combat.seed/4294967296}getCast(t){if(t>0)return Cf(this.id,Ii[t-1],this.learned(t));let{id:e,marks:n}=this,s=this.self,r=(e==="archer"?this.gauge*Cn(this.level,.02,.04):0)+(n.overdrive?.rate||0),o=If(e,Wc(s.attackSpeed+r));if(n.belt)return{...o,wind:10/At,recovery:19/At,cd:Math.max(o.cd,.76),speed:23};if(n.knock||this.charged){let a=Math.min(({guardian:7,mechanic:8,barista:8,courier:5,custodian:6}[e]||6)/At,o.cd*.65);return{...o,wind:a,windup:a,recovery:19/At}}return o}attackRange(){let{id:t,marks:e}=this,n=this.self.range+(t==="mechanic"?(e.knock?6:this.gauge)*35/Ri:0);return e.belt?15:e.knock?n+({guardian:2.9,barista:1.65,courier:350/Ri-n}[t]||0):this.charged?n+1.6:n}speedBonus(t){let{t:e,marks:n,p:s}=this,r=1;return n.haste&&(r+=n.haste.rate*(n.haste.fade?(n.haste.end-e)/(n.haste.end-n.haste.start):1)),n.dream&&(r+=.15),n.heat&&(r+=.02*n.heat.n),this.id==="custodian"&&(r+=Math.floor(10*this.meter)*.02,this.charged&&t&&this.live.some(o=>vn(o)&&Tt(o,s)<12&&eo(t,Oe(s,o))>.65&&this.visible(s,o))&&(r+=.2)),r}shape(t){if(t===4)return this.jungle?["camp",10]:["blink",8];if(t===0)return["aa",this.attackRange()];if(this.id==="custodian"&&!this.charged)return["self",0,[0,7.4,2,2][t]];let e=nx(this.id,t);return this.id==="courier"&&t===1&&(e[1]=this.value("q",this.learned(1)).dash/Ri),e}reCast(t){return t===1&&this.marks.reserve?"\u518D\u95EA\u9001":t===3&&this.marks.belt?"\u64A4\u53F0":t===3&&this.marks.show&&this.t>=this.marks.show.start+qt(.5)?"\u505C\u673A":""}stopMode(){this.marks.show&&(this.marks.show=null,On(this.p).lamp=0,On(this.p).lampHp=0,this.sound("film",this.p,.45,.81)),this.marks.belt&&(this.marks.belt=null,On(this.p).fortified=0,this.lastStrike=this.t,this.sound("unfold",this.p,.67),this.fx("foldout",.46,{a:Ct(this.p),d:this.p.d}))}steer(t){return this.marks.show?(t&&Math.hypot(t.x,t.z)>.01&&(this.marks.show.goal=no(t)),!0):!1}intent(t,e,n=null,s=""){let{p:r,id:o}=this,a=Ct(r),l=this.reCast(t),[c,h,u=1.35]=this.shape(t),d=Number.isFinite(e?.x)?e:n,f=d?Oe(a,d,r.d):Ct(r.d),m=nt(a,f,h);if(n&&["aa","pick","camp"].includes(c)&&(m=Ct(n),f=Oe(r,m,r.d)),c==="self"&&(m=Ct(r),f=Ct(r.d),n=null),c==="place"||c==="leap"||c==="blink"){d&&(m=nt(a,f,Math.min(h,Tt(a,d))));let _=this.limit(a,m,c==="place"?.02:r.radius||.56,!0);!_||Tt(a,m)>h+Pi?s="\u843D\u70B9\u88AB\u5899\u6321\u4F4F\u6216\u8D85\u8DDD":m=_}return(c==="dash"||c==="sweep")&&(m=this.limit(a,m,r.radius||.56),Tt(a,m)<.08&&o!=="stapler"&&(s="\u5F53\u524D\u65B9\u5411\u6CA1\u6709\u843D\u70B9")),c==="pick"&&n&&(this.structure(n)||o==="guardian"&&!vn(n))&&(s="\u76EE\u6807\u4E0D\u53EF\u9009"),{id:o,slot:t,type:c,a,b:m,n:h,w:u,d:f,target:n,reason:s,rec:l,origin:Ct(r),charged:this.charged}}prepare(t,e){let{t:n,p:s,id:r,marks:o,combat:a}=this,{slot:l,rec:c}=t;if($c(r,l)){let h=this.cleanse(s);h&&r==="mechanic"&&this.rage(h),r==="broadcaster"&&l===1&&this.dream(),r==="broadcaster"&&l===3&&(s.cleanUntil=Math.max(s.cleanUntil||0,n+qt(e.wind)+1))}r==="stapler"&&l===1&&o.belt&&this.stopMode(),c==="\u518D\u95EA\u9001"&&(o.reserve=null),t.accent=a.accent=l===0?!!(o.knock||o.belt||this.charged||r==="archer"&&this.gauge===3):r==="custodian"&&!!t.charged,l===0&&(a.combo=n-this.lastStrike>qt(2)?1:a.combo%3+1),t.rank=l>=1&&l<=3&&this.learned(l)||1,t.name=c||e.name,t.start=n,t.until=n+qt(e.wind),t.recovery=qt(e.recovery||.32),t.lock=qt(e.lock||0),t.combo=a.combo,t.moves=Jc(r,l)&&t.type!=="self"||t.type==="blink"}finish(t){let{slot:e,target:n,type:s,n:r,name:o}=t;if(this.combat.lockUntil=this.t+t.lock,s==="pick"&&(!xe(n)||!this.visible(this.p,n)||Tt(this.p,n)>r+Pi)){this.info("\u76EE\u6807\u79BB\u5F00\uFF0C"+o+"\u843D\u7A7A");return}this.withRank(t.rank||this.rank||1,()=>this[this.id](t))}beat(t,e,n){if(n={rank:this.rank||1,...n},e<=0)return this.resolveBeat({type:t,...n});this.combat.beats.push({...n,type:t,due:this.t+e})}pulse(){let{combat:t,t:e}=this;if(!t.beats.length)return;let n=t.beats.filter(s=>s.due<=e);if(n.length){t.beats=t.beats.filter(s=>s.due>e);for(let s of n)xe(this.p)&&this.withRank(s.rank,()=>this.resolveBeat(s))}}structure(t){return["tower","core","inhibitor","ward","scout"].includes(t.kind)}canHit(t){return!this.structure(t)||this.id==="barista"&&t.kind==="tower"}around(t,e,n=this.live){return n.filter(s=>xe(s)&&this.canHit(s)&&Tt(t,s)<=e+Pi)}shield(t,e,n){!xe(t)||!vn(t)||t.shieldEnd>this.t&&t.shield>e||(t.shield=e,t.shieldEnd=this.t+qt(n),this.assistAlly(t),this.fx("shield",.57,{a:Ct(t),d:t.d}))}assistAlly(t){}cleanse(t){let{t:e}=this;if(!qc(t,e))return 0;let n=t.stun>e||t.root>e||t.motion?.forced?2:1;return t.slow=t.root=t.stun=t.silence=t.liftUntil=t.forcedUntil=0,t.motion?.forced&&(t.motion=null),this.fx("unlock",.72,{a:Ct(t)}),this.sound("unlock",t,.84),this.win("\u89E3\u63A7"),n}rise(t,e){let n=this.lock(t,"stun",e);return n>0&&(t.liftUntil=this.t+n,t.liftTicks=n,this.fx("updraft",.5,{a:Ct(t)})),n}tag(t,e,n,s){let r=On(t),o=e+"N";return r[o]=Math.min(s,(r[e]>this.t?r[o]:0)+1),r[e]=this.t+qt(n),r[o]}skill(t,e,n,s){if(!xe(t)||!this.canHit(t))return 0;let{p:r,t:o,id:a,self:l,marks:c}=this,h=On(t),u=a==="lecturer"?Kc(h,o):0;u&&(e+=u*(Cn(this.level,10,20)+.02*l.power));let d=this.harm(t,e,n,s);if(!xe(t))return d;if(a==="printer"&&(this.tag(t,"ink",3,3),h.inkAmount=Cn(this.level,36,72)),a==="lecturer"){let f=h.heatN=Math.min(10,u+1);h.heat=o+qt(3),c.heat=Ae(o,3,{n:Math.min(10,(c.heat?.n||0)+1)}),this.gauge=c.heat.n,this.stockTime=h.heat,f===10&&this.win("\u6EE1\u70ED")}if(a==="mechanic"&&c.redline&&this.harm(t,Math.min(t.max*this.value("r",c.redline.rank).maxHealth,vn(t)?1/0:115*Bn),"true","\u9006\u538B"),a==="courier"&&h.volt>o&&h.voltBy===r.id){let f=this.value("r",h.voltRank);this.harm(t,f.volt+f.shock*this.bonus(l),"ap","\u611F\u7535")}return a==="guardian"&&h.file>o&&h.fileBy===r.id&&this.harm(t,Math.min(85*Bn,t.max*this.value("q").maxHealth),"ap","\u50AC\u529E"),d}attack(t,e){let{p:n,id:s,t:r,marks:o,self:a}=this,l=t===n,c=Ct(t),h=Ct(e),u=Oe(c,h,t.d),d=l?s:t.art||"stapler",f={a:c,d:u,art:d,hit:l?a.attack:t.stats.attack,primary:!0,combo:l?this.combat.combo:t.gesture?.combo||1},m=Ci[d]?.attack.speed??30;if(l){if(this.lastStrike=r,s==="stapler"&&(f.crit=this.rand()<a.crit,f.crit&&(f.hit*=a.critScale),this.gauge=Math.min(5,this.gauge+1),o.belt&&(this.fx("breech",.44,{a:c,d:u}),this.sound("pressure",n,.67,1.19),m=23,f.belt=!0,f.hit+=this.value("r",o.belt.rank).hit,--o.belt.ammo<=0&&this.stopMode())),s==="archer"){let _=this.gauge===3,g=[e];o.fan&&g.push(...this.live.filter(M=>M!==e&&!this.structure(M)&&Tt(n,M)<=a.range&&eo(u,Oe(n,M))>.45&&this.visible(n,M)).sort(Pf(e)).slice(0,2)),_&&this.win("\u4E09\u8FDE"),g.length>1&&this.win("\u5206\u5C04");let p=this.value("q",o.fan?.rank),b=(o.fan?Ie(p,a):a.attack)*(_?.4:1);for(let M of g)for(let y=0;y<(_?In.nock.length:1);y++){let I={...f,d:Oe(c,M),hit:M===e?b:b*p.side,primary:M===e&&y===0,j:y,fan:!!o.fan};y?this.beat("nock",In.nock[y],{target:M.id,born:M.born,shot:I,speed:m}):this.launchAttack(t,M,I,m)}return}if((o.knock||this.charged)&&(f.heavy=!0,f.rank=o.knock?.rank||1,s==="guardian"&&!this.structure(e)&&(f.hit=Ie(this.value("q",f.rank),a)),s==="custodian"&&(this.meter=0,f.push=!0),s==="guardian"&&(o.haste=null),o.knock=null,["guardian","barista","mechanic","custodian"].includes(s)&&!(n.root>r))){let _=Math.max(0,Tt(c,h)-1.35);if(_>.25||s==="barista"||s==="guardian"){this.slide(n,u,_,.17,"pounce",{target:e.id,born:e.born,shot:f});return}}}m?this.launchAttack(t,e,f,m):this.melee(t,e,f)}melee(t,e,n){xe(e)&&(this.fx("melee",.45,{a:Ct(t),b:Ct(e),d:n.d,style:n.art,j:n.combo,heavy:n.heavy}),this.land(t,e,n))}launchAttack(t,e,n,s){let{a:r,art:o,d:a}=n,l=Ct(e),c=Math.max(1,qt(Math.max(.25,Tt(r,l)-.65)/s));this.fx(n.belt?"shell":"strike",c/At,{a:r,b:l,d:a,style:o,j:n.j,boost:n.fan,target:e}),this.beat("shot",c,{actor:t.id,target:e.id,born:e.born,reach:Tt(r,l)+3,a:r,shot:n})}land(t,e,n){let{p:s,id:r,marks:o,t:a,self:l}=this,{d:c,hit:h,heavy:u,belt:d}=n,f=Ct(e),m=t===s,_=m?"\u666E\u653B":"\u540C\u4E8B\u666E\u653B",g=this.structure(e),p=this.value("q",n.rank||1),b=d?this.value("r"):null,M=this.harm(e,d&&g?h*b.tower:h,"ad",_,t);if(this.fx("contact",.41,{a:f,d:c,style:n.art,j:n.combo,heavy:!!(d||u||n.crit)}),!(!m||!xe(t)))if(d){this.fx("burstBox",.7,{a:f,d:c}),this.sound("crush",e,.78,1.13),this.win("\u91CD\u70AE");for(let y of this.around(f,3.2))y!==e&&this.harm(y,h*(Tt(y,f)<1.55?1:b.edge),"ad","\u91CD\u578B\u88C5\u8BA2\u53F0")}else if(r==="archer")n.primary&&(this.gauge=Math.min(3,this.gauge+1)),this.gauge&&(this.stockTime=a+qt(3));else if(r==="mechanic"){if(o.overdrive&&!g){let y=this.value("e",o.overdrive.rank);this.heal(s,(M*y.drain+y.heal)*o.overdrive.rate/y.rate)}if(!g&&o.redline&&xe(e)&&this.harm(e,Math.min(e.max*this.value("r",o.redline.rank).maxHealth,vn(e)?1/0:115*Bn),"true","\u9006\u538B"),u){this.fx("wrench",.53,{a:Ct(s),d:c}),this.sound("socket",s,.83);for(let y of this.around(s,3.55))this.skill(y,Ie(p,l),"ad","\u6273\u624B\u8D85\u9891")}}else if(r==="courier"&&u&&!g)this.skill(e,p.extra+p.follow*this.bonus(l),"ad","\u95EA\u9001\u8FFD\u51FB"),this.lock(e,"slow",2,p.slow),this.fx("cut",.5,{a:f,d:c});else if(r==="guardian"&&!g)u&&xe(e)?(this.lock(e,"silence",1.25)&&this.win("\u6C89\u9ED8"),Object.assign(On(e),{file:a+qt(5),fileBy:s.id}),this.fx("gag",.86,{a:f,d:c}),this.sound("latch",e,.89)):e.perks?.file>a&&e.perks.fileBy===s.id&&this.harm(e,Math.min(85*Bn,e.max*this.value("q").maxHealth),"ap","\u50AC\u529E");else if(r==="barista"&&u){this.fx("cupSlam",.75,{a:f,d:c}),this.sound("porcelain",e,.96,.84);for(let y of this.around(f,2.85))this.crash(y,(y===e?0:l.attack)+this.crushPower(y,"q"),"\u538B\u529B\u58F6\u51B2\u950B",!0),y.kind!=="tower"&&this.rise(y,1)&&this.win("\u8DC3\u7838")}else r==="custodian"&&n.push&&!g&&(this.skill(e,Cn(this.level,400,800)+1.25*this.bonus(l),"ad","\u98DE\u8F6E\u84C4\u52BF"),this.slide(e,c,2.7,.25,"plow"),this.fx("buffet",.61,{a:f,d:c}))}slide(t,e,n,s,r,o={},a=null){if(!xe(t)||t!==this.p&&this.structure(t))return;let l=t!==this.p,c=qt(s),h=l?this.lock(t,"forced",s):c;if(!h)return;let u=Ct(t),d=this.limit(t,a||nt(t,e,n),t.radius||.56,r==="drop"||r==="hurdle");d&&(h<c&&Object.assign(d,Ss(u,d,h/c)),l||this.fx("step",Math.max(.36,s+.24),{a:u,b:d,d:e,style:r}),t.motion={a:u,b:d,d:e,start:this.t,steps:h,forced:l,kind:r,seen:[],effect:!0,owner:this.p.id,rank:this.rank||1,...o},l&&(t.lastPush={a:u,t:this.t}))}advanceSlide(t,e,n,s){return this.withRank(n.rank,()=>this.slideTick(t,e,n,s))}slideTick(t,e,n,s){let{p:r,t:o,marks:a,self:l}=this,{kind:c,d:h,seen:u}=n;if(!xe(r)){t.motion=null;return}if(c==="rush"||c==="plunge")for(let m of this.live)u.includes(m.id)||!this.canHit(m)||Zc(e,t,m)>(c==="rush"?1.05:1.85)||(u.push(m.id),c==="rush"?this.skill(m,Ie(this.value("q"),l),"ad","\u95EA\u9001"):(this.skill(m,this.value("q").push+this.value("q").ram*this.bonus(l),"ad","\u6EDA\u5237\u51B2\u523A"),this.slide(m,h,3.2,.24,"plow"),this.win("\u51B2\u950B")));if(!s||t.motion!==n||(t.motion=null,n.forced))return;let d=Ct(t),f=n.target!=null?this.entity(n.target):null;switch(c){case"pounce":xe(f)&&f.born===n.born&&Tt(t,f)<=3.4&&this.visible(t,f)&&this.melee(t,f,n.shot);break;case"deploy":a.belt=Ae(o,15,{ammo:this.value("r").ammo,rank:n.rank}),this.lastStrike=o,Object.assign(On(r),{fortified:a.belt.end,fortifyArmor:this.value("r").armor}),this.refund(1),this.fx("deploy",.88,{a:d,d:h}),this.sound("latch",r,.85,.87),this.win("\u67B6\u53F0");break;case"drop":{let m=!1;this.fx("voltaic",.86,{a:d,d:h}),this.sound("express",r,.93,.88);for(let _ of this.around(d,3.3))this.skill(_,Ie(this.value("r"),l),"ad","\u7A7A\u6295\u52A0\u6025"),vn(_)&&(m=!0),Tt(d,_)<=1.7&&this.rise(_,1)&&this.win("\u9707\u98DE"),Object.assign(On(_),{volt:o+qt(5),voltBy:r.id,voltRank:n.rank});m||this.refund(3,.5);break}case"hammer":this.fx("piston",.71,{a:d,d:h}),this.sound("crush",r,.91,.82);for(let m of this.around(d,2.55))this.skill(m,Ie(this.value("r"),l),"true","\u6DB2\u538B\u7834\u62C6"),vn(m)&&this.rage(1),this.lock(m,"slow",3,this.value("r").slow);a.redline=Ae(o,5,{rank:n.rank}),this.win("\u7834\u62C6");break;case"verdict":{let m=f&&xe(f)&&Tt(d,f)<3.2?Ct(f):d;xe(f)&&Tt(d,f)<3.2&&this.skill(f,f.max*this.value("r").maxHealth,"ap","\u6863\u6848\u88C1\u51B3");for(let _ of this.around(m,3.1))this.rise(_,.5);this.fx("verdict",.93,{a:m,d:h}),this.sound("crush",r,.87),a.seal=Ae(o,5,{a:m,rank:n.rank});break}case"plunge":this.fx("broom",.78,{a:d,d:h}),this.sound("squeegee",r,.82);for(let m of this.live)to(d,h,m,4,4.8,-1.6)&&this.skill(m,this.value("q").slam+this.value("q").drop*this.bonus(l),"ad","\u6EDA\u5237\u91CD\u62CD");break;case"hurdle":this.fx("landing",.77,{a:d,d:h}),this.sound("wake",r,.84);for(let m of this.around(d,3.3))this.skill(m,Ie(this.value("e"),l),"ad","\u8D8A\u969C\u8D77\u8DF3"),this.slide(m,Oe(d,m,h),2.35,.25,"plow");break}}missile(t,e,n,s,r,o={}){let a=Tt(e,n),l=Math.max(1,qt(a/s)),c=Oe(e,n,this.p.d),h={key:t,a:e,b:n,d:c,radius:r,steps:l,i:0,seen:[],...o};["skiff","film","lens","clipMine"].includes(t)&&(h.flight=this.flightId(t,o.j)),this.drawFlight(h),this.beat("flight",1,h)}drawFlight(t){let{key:e,a:n,b:s,d:r,i:o,steps:a,flight:l,j:c}=t,h=e==="skiff"?Math.min(o+4,a):a;this.fx(e,(h-o)/At,{a:Ss(n,s,o/a),b:Ss(n,s,h/a),d:r,n:Tt(n,s),j:c,flight:l})}fly(t){let{key:e,a:n,b:s,d:r,i:o,steps:a,radius:l,seen:c,j:h}=t,{p:u,t:d,marks:f,self:m}=this,_=e==="skiff",g=Ss(n,s,o/a),p=Ss(n,s,(o+1)/a);if(_&&(Math.abs(g.x)>150||Math.abs(g.z)>150))return;let b=(_?this.distantTargets:this.live).filter(M=>xe(M)&&this.canHit(M)&&!c.includes(M.id)&&Zc(g,p,M)<=l&&(!(_||e==="clipMine")||vn(M)||e==="clipMine"&&M.kind==="prop"&&M.art==="cart")).sort(Pf(g));for(let M of b){let y=Ct(M);switch(t.flight!=null&&(e!=="lens"||vn(M)||M.kind==="prop")&&this.intercept(t.flight,y),e){case"clipMine":this.detonate(y),this.slide(M,r,1.65,1/3,"blast");return;case"skiff":this.fx("unfurl",.87,{a:y,d:r}),this.sound("snap",M,.94,.84);for(let I of this.around(y,3.4,this.nearRemote(y))){let x=this.value("r");this.skill(I,Ie(x,m),"ad","\u4FE1\u5929\u68AD"),this.lock(I,"slow",1,x.slow)}this.lock(M,"stun",Math.min(3,1+Tt(n,y)/60))&&this.win("\u8FDC\u6655");return;case"film":this.lock(M,"stun",1),this.vortex(y,r);return;case"lens":{let I=f.focus?.start===t.start&&f.focus.seen.includes(M.id);f.focus?.start===t.start&&f.focus.seen.push(M.id),I||this.sound("frame",M,.52);let x=this.value("q");if(this.skill(M,Ie(x,m)*(I?x.repeat:1),"ap","\u4E94\u8272\u805A\u7126"),this.fx("shard",.52,{a:y,d:r,j:h}),vn(M)||M.kind==="prop")return;break}case"inkWave":this.skill(M,Ie(this.value("q"),m),"ap","\u6574\u9875\u63A8\u5370"),this.fx("inkHit",.49,{a:y,d:r}),this.sound("imprint",M,.55);break;case"petal":if(f.song?.start===t.start&&f.song.seen.includes(M.id))break;f.song?.start===t.start&&f.song.seen.push(M.id),this.skill(M,Ie(this.value("q"),m),"ap","\u964D\u566A\u98DE\u7247"),this.lock(M,"slow",2,this.value("q").slow);break;case"flotilla":this.skill(M,Ie(this.value("r"),m),"ad","\u6E05\u573A\u8F66\u961F"),this.slide(M,r,3.5,.29,"plow"),this.win("\u51B2\u950B");break}c.push(M.id)}if(o+1<a){t.i++,_&&t.i%4===0&&this.drawFlight(t),this.beat("flight",1,t);return}e==="clipMine"&&(f.traps??=[],f.traps.length>=2&&f.traps.shift(),f.traps.push(Ae(d,45,{a:Ct(s),d:r,rank:this.rank||1})),this.sound("latch",s,.49)),e==="film"&&this.vortex(Ct(s),r)}nearRemote(t){return this.foes.filter(e=>xe(e)&&Tt(e,t)<=5)}launchHoming(t,e,n=0,s=this.t){let r=Ct(this.p),o=Ct(e),a=Oe(r,o),l=Math.max(4,qt(Tt(r,o)/(t==="writ"?19:23)));this.fx(t,l/At,{a:r,b:o,d:a,target:e,j:n}),this.beat("seek",l,{key:t,a:r,b:o,target:e.id,born:e.born,j:n,start:s})}resolveBeat(t){let{p:e,t:n,self:s,marks:r}=this,{type:o,a,b:l,d:c,j:h=0}=t,u=t.target!=null?this.entity(t.target):null;switch(o){case"shot":{let d=this.entity(t.actor);xe(u)&&d&&u.born===t.born&&this.free(a,u,.03)&&Tt(a,u)<=t.reach&&this.land(d,u,t.shot);break}case"nock":xe(u)&&u.born===t.born&&this.launchAttack(e,u,t.shot,t.speed);break;case"flight":this.fly(t);break;case"seek":if(!xe(u)||u.born!==t.born)break;if(Tt(l,u)>.95&&n-t.start<qt(1.65)){let d=Ct(u),f=Oe(l,d),m=Math.max(1,qt(Tt(l,d)/28));this.fx(t.key,m/At,{a:l,b:d,d:f,target:u,j:h}),this.beat("seek",m,{key:t.key,a:l,b:d,j:h,target:u.id,born:u.born,start:t.start});break}if(t.key==="writ")this.skill(u,Ie(this.value("e"),s),"ap","\u6302\u53F7\u6025\u4EF6"),this.lock(u,"stun",1.5),this.fx("wax",.88,{a:Ct(u),d:Oe(a,u)}),this.sound("seal",u,.89),this.win("\u6302\u53F7");else{let d=r.edition?.start===t.start?r.edition:null,f=d?.seen.includes(u.id),m=this.value("r");this.skill(u,Ie(m,s)*(f?m.repeat:1),"ap","\u4E94\u679A\u7EC8\u5BA1"),d&&(d.seen.push(u.id),d.seen.length===5&&this.win("\u4E94\u5370")),this.fx("imprint",.54,{a:Ct(u),j:h}),this.sound("imprint",u,.65,.88+.06*h)}break;case"seal":{let d=this.around(e,8.5).filter(f=>this.visible(e,f)).sort(Nf);if(d.some(f=>f.kind!=="prop")&&(d=d.filter(f=>f.kind!=="prop")),!d.length)break;this.launchHoming("seal",d[Math.floor(this.rand()*d.length)],h,t.start);break}case"rain":this.fx("rain",.7,{a:l}),this.sound("snap",l,.88);for(let d of this.around(l,3.2)){let f=this.value("e"),m=Tt(l,d)<=1.65?1:f.edge;this.skill(d,Ie(f,s)*m,"ap","\u5929\u7A97\u843D\u96E8"),this.lock(d,"slow",2,f.slow*m),this.reveal(d,2)}break;case"thrust":if(Lf(e,n))break;this.fx("thrust",.31,{a:Ct(e),d:c,n:t.n,j:h}),this.sound("cut",e,.49,1+h*.047);for(let d of this.live)if(this.canHit(d)&&to(e,c,d,t.n,2.5,-.3)&&this.free(e,d,.05)){let f=this.value("e"),m=1-f.decay*h;this.skill(d,Ie(f,s)*m,"ad","\u4E94\u8054\u7B7E\u6536"),this.heal(e,(f.heal+f.health*this.extraHP)*m),h===4&&this.win("\u4E94\u523A")}break}}reveal(t,e){t.spotted=Math.max(t.spotted||0,this.t+qt(e))}detonate(t){this.fx("minePop",.67,{a:t}),this.sound("snap",t,.93,.88);let e=!1,n=this.value("e");for(let s of this.around(t,2.2,this.nearRemote(t))){this.skill(s,Ie(n,this.self),"ad","\u5F39\u7C27\u5939\u96F7");let r=this.tag(s,"plate",1.5,2);s.perks.plateRate=n.shred,this.lock(s,"slow",1.5,r*n.slow),this.reveal(s,3),e=!0}e&&(this.shield(this.p,n.shield+n.health*this.extraHP,3),this.win("\u5939\u96F7"))}stapler({slot:t,a:e,b:n,d:s}){let{marks:r,t:o,p:a}=this;t===1?(r.haste=Ae(o,3.5,{rate:this.value("q").speed,fade:!0}),this.fx("unwind",.73,{a:e,d:s}),this.sound("unfold",a,.65)):t===2?(this.sound("tray",e,.51,1.09),this.missile("clipMine",e,n,20,.83)):this.slide(a,s,2.3,.23,"deploy",{},n)}archer({slot:t,a:e,b:n,d:s}){let{marks:r,t:o}=this;if(t===1)r.fan=Ae(o,4,{rank:this.rank}),this.fx("splitBow",.72,{a:e,d:s}),this.sound("snap",e,.6,1.14);else if(t===2){this.fx("skylight",.56,{a:n});for(let a of this.around(n,3.2))this.reveal(a,2);this.beat("rain",16,{b:n})}else r.haste=Ae(o,5,{rate:this.value("r").speed}),this.missile("skiff",e,nt(e,s,416),37,.95),this.fx("sail",.76,{a:e,d:s}),this.sound("express",e,.88)}courier({slot:t,a:e,d:n,b:s,n:r}){let{marks:o,p:a,t:l}=this;t===1?(this.sound("rush",a,.71),this.slide(a,n,r,.23,"rush",{},s),o.knock=Ae(l,4,{rank:this.rank}),this.fx("rush",.49,{a:e,b:s,d:n})):t===2?(this.combat.lockUntil=l+In.thrust.at(-1),In.thrust.forEach((c,h)=>this.beat("thrust",c,{d:n,n:r,j:h}))):this.slide(a,n,r,.36,"drop",{},s)}rage(t){this.gauge=Math.min(6,this.gauge+t),this.stockTime=this.t+qt(6),this.fx("steam",.64,{a:Ct(this.p),d:this.p.d,j:t}),this.win("\u9006\u538B")}mechanic({slot:t,a:e,d:n,target:s}){let{marks:r,p:o,t:a,self:l}=this;if(t===1)r.haste=Ae(a,3,{rate:this.value("q").speed,fade:!0}),r.knock=Ae(a,4,{rank:this.rank}),this.fx("ratchet",.76,{a:e,d:n}),this.sound("vent",o,.58,.91);else if(t===2){let c=this.around(e,3.7),h=this.value("e");for(let u of c)this.skill(u,Ie(h,l),"ad","\u8E0F\u677F\u5230\u5E95"),this.lock(u,"slow",2,h.slow);this.fx("stomp",.85,{a:e,d:n}),this.sound("pressure",o,.87),r.overdrive=Ae(a,3,{rate:c.length?h.rate:h.rate/2,rank:this.rank}),c.length&&this.win("\u8FC7\u8F7D")}else this.slide(o,n,Math.max(.1,Tt(e,s)-.74),.29,"hammer")}printer({slot:t,a:e,d:n,b:s,target:r}){let{t:o,marks:a}=this;t===1?(this.sound("stamp",e,.69),this.missile("inkWave",e,s,19,1.8)):t===2?(this.sound("tear",e,.48,1.13),this.launchHoming("writ",r)):(this.sound("stamp",e,.51,.84),a.edition=Ae(o,3,{seen:[]}),this.fx("stack",.88,{a:e,d:n}),In.seal.forEach((l,c)=>this.beat("seal",l,{j:c,start:o})))}vortex(t,e){this.marks.vortex=Ae(this.t,3,{a:t,d:e,rank:this.rank||1}),this.fx("develop",.56,{a:t,d:e}),this.sound("film",t,.79)}lecturer({slot:t,a:e,b:n,d:s}){let{marks:r,t:o,p:a,self:l}=this;if(t===1){this.sound("bulb",a,.73,1.08),r.focus=Ae(o,1.4,{seen:[]});for(let c=0;c<5;c++){let h=nt(e,s,.28*Math.abs(2-c),(c-2)*1.12);this.missile("lens",h,n,19,.82,{j:c,start:o})}}else t===2?(this.sound("gear",e,.54,1.16),this.missile("film",e,n,16,1)):(r.show=Ae(o,3,{d:s,goal:s,rank:this.rank||1,j:0}),Object.assign(On(a),{lamp:r.show.end,lampHp:this.value("r").shield+this.value("r").barrier*l.power}),this.fx("iris",.64,{a:e,d:s}),this.sound("bulb",a,.77),this.project())}project(){let{marks:t,t:e,p:n,self:s}=this,r=t.show;if(!r||Lf(n,e)){this.stopMode();return}let o=ar(Me(r.d),Me(r.goal));r.d=Kt(Me(r.d)+zn(o,-.079,.079)),n.d=r.d;let a=r.j;if(a>=12||e<r.start+Math.round(a*At/4))return;r.j++;let l=Ct(n),c=r.d;this.fx("radiance",.38,{a:l,d:c,n:13,j:a}),a%3===0&&this.sound("sweep"+Math.min(2,Math.floor(a/4)),l,.55,.96+.021*a);for(let h of this.live)this.canHit(h)&&to(l,c,h,13,2.65)&&(this.skill(h,Ie(this.value("r"),s),"ap","\u9AD8\u4EAE\u653E\u6620"),this.fx("glint",.37,{a:Ct(h),d:c,j:a}),a>=3&&this.win("\u653E\u6620"))}guardian({slot:t,a:e,d:n,target:s}){let{marks:r,t:o,p:a}=this;t===1?(r.haste=Ae(o,3,{rate:this.value("q").speed}),r.knock=Ae(o,3,{rank:this.rank}),this.fx("file",.68,{a:e,d:n}),this.sound("shoulder",a,.57)):t===2?(r.orbit=Ae(o,5,{rank:this.rank||1}),this.fx("unlockCab",.63,{a:e,d:n}),this.sound("drawer",e,.83)):this.slide(a,n,Math.max(.1,Tt(e,s)-.81),.29,"verdict",{target:s.id})}buildMomentum(t,e){if(this.id!=="custodian"||this.p.motion||this.belowPace())return;let n=Tt(t,e);n<.003||n>1.1||(this.combat.lastMove=this.t,this.charge(n/(nl*(this.marks.fleet?.25:1))))}belowPace(){let{p:t,t:e}=this,n=t.slow>e?t.rate??t.raw?.slow??0:0;return!!(t.stun>e||t.root>e||t.motion?.forced||t.stats.speed*Vc*this.speedBonus()*(1-n)<375)}charge(t){let e=this.charged;this.meter=zn(this.meter+t,0,1),!e&&this.charged&&(this.fx("rev",.64,{a:Ct(this.p),d:this.p.d}),this.sound("wake",this.p,.63),this.win("\u84C4\u52BF"))}custodian({slot:t,a:e,d:n,b:s,charged:r}){let{marks:o,t:a,p:l,self:c}=this;if(r&&(this.meter=0),t===1)if(r)this.slide(l,n,6.4,.31,"plunge",{},s);else{this.fx("sweep",.78,{a:e,d:n}),this.sound("squeegee",l,.87);for(let h of this.around(e,3.7))this.skill(h,Ie(this.value("q"),c),"ad","\u6EDA\u5237\u5F00\u9053")}else t===2?(o.haste=Ae(a,2,{rate:this.value("e").speed}),r?this.slide(l,n,5.7,.35,"hurdle",{},s):(this.fx("wash",.7,{a:e,d:n}),this.sound("wake",l,.52,1.12))):(o.fleet=Ae(a,10),this.fx("ignition",.78,{a:e,d:n}),this.sound("wake",l,.9),r&&this.missile("flotilla",e,s,14,4.3))}dream(t=!1){let{p:e,t:n,marks:s}=this;this.cleanse(e),s.dream=Ae(n,2),e.cleanUntil=Math.max(e.cleanUntil||0,s.dream.end),On(e).dream=s.dream.end,t&&this.heal(e,Cn(this.level,40,80)+.006*this.extraHP),this.fx("quiet",.71,{a:Ct(e),d:e.d}),this.sound("station",e,.52)}echo(t=!1){let{p:e,self:n}=this;for(let s of this.around(e,4.2)){let r=this.tag(s,"harmony",5,5),o=this.value("e",this.learned(2));this.skill(s,Ie(o,n)*(1+(r-1)*o.repeat),"ap","\u540C\u9891\u5408\u62CD")}for(let s of this.allies)xe(s)&&Tt(s,e)<=4.2&&(this.tag(s,"echo",5,5),this.assistAlly(s));this.fx("chime",.87,{a:Ct(e),j:+t}),this.sound("echo",e,.72,t?1.15:.97),t&&this.win("\u56DE\u62CD")}broadcaster({slot:t,a:e,d:n}){let{p:s,t:r,marks:o}=this;if(t===1){o.song=Ae(r,1,{seen:[]});for(let a=0;a<3;a++){let l=Kt(Me(n)+.3*(a-1));this.missile("petal",e,nt(e,l,10),16,1,{j:a,start:r})}}else if(t===2)this.echo();else{this.fx("hush",1.24,{a:e}),this.sound("station",s,.79,.81);for(let a of this.allies)xe(a)&&vn(a)&&Tt(e,a)<=6&&(this.cleanse(a)&&this.win("\u6551\u573A"),a.cleanUntil=Math.max(a.cleanUntil||0,r+qt(1.5)),this.shield(a,this.value("r").shield+this.value("r").health*this.extraHP,1.5),this.assistAlly(a),this.fx("dome",1.5,{a:Ct(a),d:a.d}))}}crushPower(t,e){return(vn(t)?t.max:this.p.max)*this.value(e).maxHealth}crash(t,e,n,s=!1){if(!xe(t))return;let r=t.hp,o=t.shield,a=this.skill(t,e,"ad",n);t.kind!=="tower"||!(a>0||t.hp<r||t.shield<o)||(this.heal(this.p,Cn(this.level,225,450)+.045*this.extraHP),this.win("\u62C6\u4EF6"),s&&xe(t)&&(this.jam(t),this.fx("jam",1.2,{a:Ct(t)}),this.sound("latch",t,.82,.79),this.win("\u505C\u706B")))}jam(t){t.jammedUntil=this.t+qt(1.2),t.attackT=Math.max(t.attackT||0,t.jammedUntil)}barista({slot:t,a:e,d:n}){let{t:s,p:r,marks:o,self:a}=this;if(t===1){let l=this.value("q");this.shield(r,l.shield+l.health*this.extraHP,3),o.haste=Ae(s,3,{rate:l.speed,fade:!0}),o.knock=Ae(s,3,{rank:this.rank}),this.fx("kettle",.88,{a:e,d:n}),this.sound("cup0",r,.72,.92)}else if(t===2){this.fx("vice",.71,{a:e,d:n}),this.sound("cup1",r,.83,.88);for(let l of this.live)to(e,n,l,4,4.1,-.25)&&this.free(e,l,.03)&&(this.crash(l,Ie(this.value("e"),a)+this.crushPower(l,"e"),"\u53CC\u94B3\u5408\u676F",!0),!this.structure(l)&&this.lock(l,"stun",1)&&this.win("\u5939\u51FB"))}else o.spin=Ae(s,3,{rank:this.rank||1}),this.fx("tray",.87,{a:e,d:n}),this.sound("cup2",r,.69)}expire(){let{marks:t,t:e,id:n}=this;for(let s in t){let r=t[s];if(!(!r||!r.end||r.end>e)){if(s==="heat"&&r.n>1){r.n--,r.end=e+Of,this.gauge=r.n,this.stockTime=r.end;continue}(s==="show"||s==="belt")&&this.stopMode(),s==="dream"&&this.learned(2)>0&&this.echo(!0),t[s]=null}}this.gauge&&(n==="stapler"?e-this.lastStrike>=qt(1.5):["mechanic","lecturer","archer"].includes(n)&&e>=this.stockTime)&&(this.gauge=0)}nearBrush(){return!!this.p.hidden}persistent(){let{p:t,t:e,id:n,marks:s,self:r,combat:o}=this;if(xe(t)){if(s.traps?.length&&(s.traps=s.traps.filter(a=>{if(a.end<=e)return!1;let l=this.nearRemote(a.a);for(let c of l)Tt(a.a,c)<=3.3&&this.reveal(c,.2);return l.some(c=>xe(c)&&!this.structure(c)&&c.kind!=="prop"&&Tt(a.a,c)<=1.23)?(this.withRank(a.rank,()=>this.detonate(a.a)),!1):!0})),n==="courier"){let a=this.tier;o.gauge&&a!==o.gauge&&(s.reserve=Ae(e,4),this.fx("shift",.72,{a:Ct(t),d:t.d,j:a}),this.win("\u6362\u6863"),this.sound("return",t,.65)),o.gauge=a}if(n==="custodian"&&(this.belowPace()?e%3===0&&this.charge(-Hc):e-o.lastMove>9&&!t.motion&&(this.nearBrush()?e%15===0&&(this.heal(t,(Cn(this.level,40,80)+.006*this.extraHP)*(2-this.meter)),this.charge(.1)):e%3===0&&this.charge(-Hc))),n==="guardian"){let a=Cn(this.level,100,200)+.025*this.extraHP;e%60===0&&t.hp<t.max&&this.heal(t,a),t.slow>e&&e%75===0&&t.hp<t.max&&this.heal(t,a);let l=this.live.find(c=>c.perks?.file>e&&c.perks.fileBy===t.id);if(l)for(let c of this.allies)xe(c)&&Tt(l,c)<=6&&(On(c).chase=e+5)}if(n==="broadcaster"&&e%180===0&&this.dream(!0),s.show&&this.withRank(s.show.rank,()=>this.project()),s.vortex){let a=s.vortex;a.a=nt(a.a,a.d,.037),(e-a.start-1)%15===0&&this.withRank(a.rank,()=>{this.fx("eddy",.63,{a:Ct(a.a),d:a.d});for(let l of this.around(a.a,2.5))this.skill(l,Ie(this.value("e"),r),"ap","\u5931\u63A7\u7247\u76D8"),this.lock(l,"slow",1.5,this.value("e").slow)})}s.orbit&&(e-s.orbit.start-1)%30===0&&this.withRank(s.orbit.rank,()=>{this.fx("orbit",.94,{a:Ct(t),d:t.d});for(let a of this.around(t,3.8))this.skill(a,Ie(this.value("e"),r),"ad","\u6D41\u8F6C\u67DC\u95E8")}),s.seal&&(e-s.seal.start-1)%30===0&&this.withRank(s.seal.rank,()=>{this.fx("sealFloor",.99,{a:s.seal.a});for(let a of this.around(s.seal.a,3.1,this.nearRemote(s.seal.a)))this.skill(a,this.value("r").field,"ap","\u6863\u6848\u88C1\u51B3")}),s.spin&&(e-s.spin.start-1)%15===0&&this.withRank(s.spin.rank,()=>{let a=Math.floor((e-s.spin.start)/15);this.fx("rotate",.58,{a:Ct(t),d:t.d,j:a}),this.sound("porcelain",t,.38,.89+a*.035);for(let l of this.around(t,4))this.crash(l,Ie(this.value("r"),r),"\u65CB\u8F6C\u8336\u76D8"),!(a%2)&&!this.structure(l)&&this.lock(l,"slow",.5,this.value("r").slow)})}}withRank(t,e){let n=this.rank;this.rank=t;try{return e()}finally{this.rank=n}}choices(t,e=!1){let{id:n,p:s,marks:r,t:o}=this,a=xe(t),l=a?Tt(s,t):1/0,c=a&&vn(t),h=a&&this.structure(t),u=qc(s,o);if(r.show)return c&&this.steer(Oe(s,t)),e?[3]:[];if(r.belt)return e||l>15?[1,3]:[0];if(n==="broadcaster"&&this.allies.some(m=>xe(m)&&Tt(s,m)<=6&&qc(m,o)))return[3,...u?[1]:[]];if(u&&n==="mechanic")return l<=3.7?[2,1,3]:[1,2];if(u&&n==="custodian")return[2];if(e)return["stapler","guardian","barista","mechanic","broadcaster"].includes(n)?[1]:n==="custodian"?[2]:[];if(!a)return[];if(r.knock&&l<=this.attackRange())return[0];if(h&&!(n==="barista"&&t.kind==="tower"))return[0];let d=[],f=(m,_)=>{_&&d.push(m)};switch(n){case"stapler":f(2,l<9),f(3,c&&l>5&&l<=13),f(1,l<=10);break;case"archer":f(3,c&&l>=6),f(2,l<=12),f(1,l<=9);break;case"printer":f(2,c&&l<=9),f(3,c&&l<8.5),f(1,l<=11.5);break;case"lecturer":f(2,l<10),f(1,l<=11),f(3,c&&l<=12.5);break;case"courier":f(3,c&&l<=8),f(2,l<=this.shape(2)[1]),f(1,l>2.7&&l<=this.shape(1)[1]+1);break;case"mechanic":f(3,c&&l<=6),f(2,l<3.7),f(1,l<=7);break;case"guardian":f(1,l<=8),f(2,l<=3.8),f(3,c&&l<=6.4);break;case"custodian":f(3,c&&this.charged&&l<8.5),f(1,l<=(this.charged?7.5:3.7)),f(2,this.charged&&c&&l<5.7);break;case"barista":f(1,l<6),f(2,l<4&&!(t.jammedUntil>o||t.stun>o)),f(3,(c||h)&&l<4);break;case"broadcaster":f(1,l<=10),f(2,l<=4.2),f(3,c&&this.allies.some(m=>xe(m)&&m.hp<.45*m.max&&Tt(s,m)<=6));break}return l<=this.attackRange()&&d.push(0),d}stance(){let{marks:t}=this;return this.charged?"charge":["show","belt","spin","orbit","dream","redline","fan","overdrive","fleet","knock","haste"].find(e=>t[e])||""}label(){let{marks:t,t:e,id:n,p:s}=this,r=(a,l)=>t[a]?l+" "+Math.max(0,(t[a].end-e)/At).toFixed(1)+" \u79D2":"";return{stapler:["\u589E\u538B "+this.gauge+"/5",t.belt?"\u67B6\u53F0 "+t.belt.ammo+" \u53D1":t.traps?.length?"\u5939\u96F7 \xD7"+t.traps.length+" "+Math.ceil((t.traps[0].end-e)/At)+"\u79D2":""],archer:[this.gauge>=3?"\u4E09\u8FDE\u5C04":"\u7EDE\u5F26 "+this.gauge+"/3",r("fan","\u5206\u5C04")],courier:[this.tier+" \u6863",t.reserve?r("reserve","\u518D\u95EA\u9001"):t.knock?"\u8FFD\u51FB\u5C31\u7EEA":""],mechanic:["\u9006\u538B "+this.gauge+"/6",r("redline","\u7834\u62C6")||r("overdrive","\u8FC7\u8F7D")],printer:[r("edition","\u8FDE\u5370")||"\u9501\u654C\u8FDE\u5370"],lecturer:[r("show",s.perks?.lampHp>0?"\u653E\u6620 \xB7 \u514D\u63A7":"\u653E\u6620")||r("vortex","\u7247\u76D8"),"\u70ED\u91CF "+this.gauge+"/10"],guardian:[r("knock","\u8DF3\u7838")||"\u5B9A\u671F\u7EF4\u62A4",r("orbit","\u67DC\u95E8")],custodian:[this.charged?"\u51B2\u950B\u5C31\u7EEA":"\u84C4\u52BF "+Math.floor(this.meter*100)+"%",r("fleet","\u6E05\u573A")],barista:[r("knock","\u8DC3\u7838")||"\u5F3A\u653B\u62C6\u5854",r("spin","\u65CB\u8F6C")],broadcaster:[r("dream","\u9759\u97F3")||"\u9759\u97F3 "+((180-e%180)/At).toFixed(1)+" \u79D2",s.cleanUntil>e?"\u514D\u63A7":""]}[n].filter(Boolean).join(" \xB7 ")}};var{sin:pe,cos:ai,PI:we,abs:lr}=Math,ix=(i,t,e=.5)=>ne(Ai(i.x,t.x,e),Ai(i.z,t.z,e)),Ts=2504791,De=16030270,fn=3735265,Li=7422915,$e=16773309,Ne=11531355,Ge=16732548,eh=1554115,$i=[5830399,9874175,16448255,13149183,16746192],Vt=[-1,1];function Ue(i,t,e,n=0,s=1){let r=Me(e);return(o,a,l,c,h,u,d,f=0,m=!1,_=0,g=1)=>{let p=nt(t,e,s*o,s*l);(m?i.glow:i.box)(p.x,n+s*a,p.z,c*s,h*s,u*s,d,-r-f,g,_)}}function re(i,t,e,n,s,r=.62){i.halo(t.x,e,t.z,n*1.64,n*1.53,s,r)}function un(i,t,e,n,s){i.floor(t.x,.064,t.z,e,e,n,s)}function sx(i,t,e,n,s,r=9,o=.58){let a=1-e;for(let l=0;l<(i.cheap?Math.ceil(r*.55):r);l++){let c=l*2.399+l%3*.134,h=(.23+(1-a*a)*(.35+.098*(l%6)))*n,u=nt(t,Kt(c),h),d=(.065+.029*(l%4))*n*(1-e*e);i.glow(u.x,o+.92*n*pe(we*e)*(.21+.23*(l%5)),u.z,d,d*(.55+l%2),d,l%4?s:Yt,c,1,5*e+l)}}function io(i,t,e,n,s,r=0){let o=Ue(i,t,e,n,s);o(0,0,0,1,.63,.72,Ts,0,!1,r),o(.18,.05,0,.84,.74,.79,15227701,0,!1,r),o(.62,.02,0,.26,.69,.73,De,0,!1,r);for(let a of Vt)o(-.22,.07,a*.434,.55,.29,.18,tn,0,!1,r),o(.18,.07,a*.44,.32,.18,.155,mt,0,!0,r),o(.27,.48,a*.27,.43,.14,.22,8798277,0,!1,r)}function rx(i,t,e,n,s,r){let o=Ue(i,t,e,0,n),a=.5+.5*ai(s*7);o(-.06,.16,0,1.72,.32,1.85,Ts),o(.27,.37,0,1.44,.17,2.15,De),o(.91,.55,0,.59,.69,1.13,10701610);for(let c of Vt){o(-.24,.31,c*1.06,1.62,.42,.38,3754854,c*.16);for(let h of Vt)o(.06+h*.89,.24,1.27*c,.53,.4,.48,Qe),o(.05+h*.89,.45,1.27*c,.43,.16,.49,mt);o(.55,.77,c*.78,.86,1.08,.37,14182187),o(.83,1.12,c*.79,1.14,.44,.49,mt),o(1.44,1.26,c*.44,1.19,.44,.32,5003112),o(1.95,1.28,c*.44,.36,.49,.37,De),o(1.48,1.52,c*.42,.62,.086,.17,$e,0,!0),o(.74,.63,c*1.02,.37,.25,.18,16757830,0,!0)}o(1.47,1.24,0,1.38,.58,.67,tn),o(2.14,1.24,0,.41,.78,.89,11095330),o(2.36,1.24,0,.15,.56,.66,Qe),o(2.45,1.24,0,.06,.23+.06*a,.38,$e,0,!0);let l=r||6;for(let c=0;c<l;c++)o(-.95,.56,(c-(l-1)*.5)*.225,.23,.42,.175,c%2?mt:$e);re(i,nt(t,e,2.23),1.31,1.11,mt,.3+.14*a)}function Gf(i,t,e,n,s=1){let r=Ue(i,t,e,1.36,s);r(0,0,0,1.86,.38,.46,1472100),r(.63,.11,0,1.16,.38,.34,Ne),r(1.24,.1,0,.52,.23,.26,$e,0,!0),r(-.23,.25,0,.65,.24,.326,De);for(let o of Vt){for(let a=0;a<4;a++){let l=.24*ai(5*n+a*.62);r(.17-a*.27,.04+l*(a+.4),o*(.39+.266*a),1.17-a*.124,.16,.319,a===0?mt:a===3?1411188:Ne,o*.26),r(-.39-a*.27,.045+l*(a+.4),o*(.39+.266*a),.34,.17,.32,a===3?Ne:Yt,o*.26,!0)}r(-1.08,.11,o*.39,.78,.158,.328,Ne,o*-.52)}re(i,t,1.4,2.16,Ne,.46)}function Di(i,t,e,n,s,r,o){let a=Ue(i,t,e,n,s);a(0,0,0,.78,.74,.79,Li,.72,!1,o*4),a(.11,.12,.04,.69,.74,.68,r,.72,!0,o*4+.43);for(let l of Vt)a(-.34,.25*l,l*.18,.24,.28,.38,Yt,.56,!0,o*3);re(i,t,n,1.64*s,r,.72)}function Ui(i,t,e,n,s,r,o){let a=Ue(i,t,e,s,r);for(let l of Vt){let c=.43*pe(n*8.2);a(.08,.14,l*.26,.61,.36,.39,o,l*.58),a(-.16,.24+c,l*.49,.69,.21,.36,Yt,l*.76),a(-.33,.37+c*1.6,l*.68,.52,.17,.26,ge,l*.89,!0),a(-.46,-.03,l*.24,.43,.22,.25,9923053,l*.4)}a(.13,.045,0,.82,.34,.21,5450365),a(.51,.16,0,.28,.23,.24,mt,0,!0),re(i,t,s,.95*r,ge,.48)}function ji(i,t,e,n,s,r){let o=Ue(i,t,e,n,r);o(-.23,0,0,1.39,.59,.52,8531781),o(.07,.03,0,1.21,.65,.64,16680043),o(.47,.16,.03,.84,.78,.75,$e),o(.73,.32,0,.63,.86,.79,Yt),o(.78,.56,.07*s,.81,.14,.77,mt);for(let a=0;a<3;a++)o(.61+a*.25,.14,-s*.46,.21,.69,.32,13845323),o(.59+a*.25,.47,-s*.53,.207,.17,.37,Yt);o(-.64,.18,s*.31,.58,.22,.21,De);for(let a=0;a<2;a++)o(.18+a*.36,.02,s*.35,.21,.27,.12,7747399)}function Wf(i,t,e,n,s=.28){let r=Ue(i,t,e,s,n);r(0,.24,0,1.64,.58,1.37,1466736),r(.14,.63,0,1.15,.34,1.24,eh),r(-.29,.99,0,.69,.52,.95,$e),r(-.045,.98,0,.33,.39,.91,Ts),r(-.27,1.32,0,.25,.24,.42,De,0,!0);for(let o of Vt)r(.37,.27,o*.72,.84,.43,.22,Qe),r(.57,.37,o*.81,.39,.21,.14,mt),r(.81,.52,o*.38,.24,.21,.45,Yt,0,!0);r(.95,.07,0,.49,.43,1.76,ge);for(let o=0;o<5;o++)r(1.13,-.13,(o-2)*.337,.34,.25,.23,o%2?eh:ce)}function ol(i,t,e,n,s=null){let{marks:r,p:o}=t,a=t.t/At,l=t.t;if(!r||!o.hp)return;let c=o.d||ne(1,0),h=i.cheap,u=d=>pe(2*we*d);if(r.belt&&rx(i,o,c,.71+.29*se((l-r.belt.start)/7),a,r.belt.ammo),r.traps)for(let d of r.traps){if(t.npc&&t.world&&t.world.p.side!==o.side&&Tt(t.world.p,d.a)>2.15)continue;let f=Ue(i,d.a,d.d,.042),m=.5+.5*u(a*4/3);un(i,d.a,1.61,tn,.36),f(0,.08,0,1.28,.14,.87,Ts),f(0,.18,0,.81,.12,.62,De);for(let _ of Vt){f(0,.16,_*.53,1.32,.18,.21,tn),f(0,.3,_*.59,1.13,.16,.19,De);for(let g of Vt)f(.43*g,.425,_*.59,.21,.15,.18,mt)}f(0,.26,0,.51,.11,.42,Qe),f(0,.351,0,.32,.064,.26,fn,0,!0),re(i,d.a,.41,.55+.24*m,ge,.18+.28*m)}if(r.fan)for(let d of Vt){let f=nt(o,c,-.46,d*.76);e.clasp(f.x,1.12+.13*u(a+d),f.z,Me(c)+d*.35,Ne,.62)}if(r.show){let d=r.show.d,f=Me(d),m=se((l-r.show.start+2)/7)*se((r.show.end-l+3)/8),_=h?10:15;for(let g=0;g<_;g++){let p=(g+.4)/_,b=nt(o,d,1.1+p*11.93),M=(.68+.51*p+.11*pe(a*15-g*.84))*m,y=Ue(i,b,d,1.32+.054*pe(g*.8-a*9)),I=.5+.5*pe(a*16-g*1.3),x=[6502104,4884720,10446335,4967150,10052846][(g*3+1)%5];y(0,0,0,12.2/_*1.04,M*.99,M*1.69,x,0,!0,.04,.41),y(0,0,0,12.1/_*1.06,M*(.48+.19*I),M*(.83+.14*I),12381951,0,!0,.02*pe(g*8),.68),(!h||g%2===0)&&re(i,b,1.31,M*1.82,x,.21),g%2===0&&un(i,b,M*3.14,x,.16);for(let v of Vt){let R=.62+(.44+.12*v)*pe(g*4.11+v*a*6);y(.14*pe(g*2+a*12),R*.6*v,v*(.65+.35*R)*M,.23+.2*R,.24*M,.25*M,v>0?10388991:6478076,0,!0,a*5+g,.85)}}if(o.perks?.lampHp>0||t.offline)for(let g=0;g<5;g++){let p=nt(o,Kt(a*1.4+g*we*.4),1.13);i.glow(p.x,.9+.35*pe(g*7+a*3),p.z,.29,.67,.41,ce,a+g,.43,g*.53)}}if(r.vortex){let d=r.vortex.a;for(let f=0;f<(h?8:16);f++){let m=(f*.3125+a*1.1)%1,_=a*4.2+f*2.4,g=1.12+m*1.06,p=nt(d,Kt(_),g);i.glow(p.x,.16+m*.91,p.z,.43+.23*m,.27+.32*m,.43,f%2?$i[f%5]:Li,-_,.83,m*3.1)}un(i,d,5.4,9138427,.48)}if(r.orbit){let d=(l-r.orbit.start)/At;for(let f=0;f<3;f++){let m=d*3.98+f*2.0944,_=nt(o,Kt(m),2.43+.22*ai(d*6.28));e.cab(_.x,_.z,1.36+.37*u(d+f*.33),m+.04,.85,3309307,.41+.33*pe(d*5)),re(i,_,.76,1.26,ce,.42)}}if(r.seal){let d=r.seal.a;un(i,d,6.22,mt,.39+.13*u(a));for(let f=0;f<6;f++){let m=nt(d,Kt(f*1.05),1.22+f%2*.57);e.receipt(m.x,.1+.034*pe(f+a*4),m.z,f*1.034,6534655,.72)}}if(r.spin){let d=(l-r.spin.start)*we/15;for(let f of Vt){let m=Kt(d+(f<0?we:0)),_=nt(o,m,1.87);ji(i,_,m,1.04+.14*u(a+.18*f),f,1.11);let g=nt(o,Kt(Me(m)-.43),2.5);e.cup(g.x,1.12,g.z,.72,!1,d),re(i,_,1.13,1.51,16750451,.48)}}if(r.dream)for(let d of Vt){let f=a*3.4+d*we*.5,m=nt(o,Kt(f),1.22);Ui(i,m,Kt(f+1.6),a+d,.84+.31*u(a+d*.35),.59,13668607)}if(r.fleet||t.charged)for(let d of Vt){let f=nt(o,c,-.84,d*.76);e.jet(f.x,f.z,a,.37+.13*ai(a*13),-c.x,-c.z)}if(r.knock||r.redline){let d=nt(o,c,.48,.64);if(r.redline){let f=Ue(i,d,c,1.21,.9+.09*u(a*2));f(.18,0,0,.42,.61,.57,15289642,.48,!0,.37,.67),f(.27,.18,.07,.33,.28,.46,mt,.39,!0,.68,.83)}re(i,d,1.24,1.13+.12*u(a*2),r.redline?De:mt,.43);for(let f=0;f<3;f++){let m=nt(d,Kt(f*2.1+a*3.8),.28);i.glow(m.x,1.34+.088*u(a+f*.3),m.z,.14,.17,.14,Yt,f+a)}}}function yn(i,t,e,n,s,r,o=1,a=8,l=!1){let c=i.cheap?Math.ceil(a*.48):a,h=Me(e);for(let u=0;u<c;u++){let d=se((n-.065-u%3*.046)*1.21);if(d<=0||d>=1)continue;let f=Kt(h+(u%2?-1:1)*(.38+u*1.61%2.62)),m=1-(1-d)**2,_=nt(t,f,(.12+m*(.72+.42*(u%4)))*o),g=pe(we*se(d/.74))+(d>.74?.15*pe(we*se((d-.74)/.26)):0),p=.15+.52*(1-d)**3+o*(.61+.19*(u%5))*g,b=o*(.18+.046*(u%4))*se((1-d)*4),M=h+2.51*u+d*(u%2?-3.7:4.3),y=u%3?s:r;i.box(_.x,p,_.z,b*(l?1.23:1),b*(l?.24:.84),b*(l?.81:1),y,M,1,(l?1.31:.86)*pe(d*6+u*3)),!i.cheap&&u<4&&un(i,_,b*2.2,s,.21*(1-d))}}function Ki(i,t,e,n,s,r,o){let a=Ue(i,t,e,s,r);for(let l of Vt)a(0,0,l*.24,.82,.11,.53,Yt,l*.22,!1,l*.76*(1-n)),a(.11,.085,l*.23,.39,.076,.21,o,l*.16,!0,l*.7*(1-n));a(-.38,.1,.05,.21,.23,.23,mt,.23)}function ox(i,t,e,n,s,r,o){let a={courier:fn,guardian:mt,mechanic:16748612,custodian:ge,barista:16763784,archer:Ne,printer:Ge,broadcaster:15251199,lecturer:11722751}[s]||16766305,l=o?1.24:.89,c=se(r*3.3),h=1-(1-r)**3,u=1-r*r,d=nt(e,n,-.39+.46*c),f=Ue(i,d,n,.96,l);switch(f(0,0,0,.51-.28*c,(.45+1.01*c)*(1-c),(.48+.63*c)*(1-c),Yt,0,!0,.36,.86),re(i,d,1.03,1.87*l,a,.64*(1-r)**3),s){case"stapler":for(let m of Vt)f(.16,-.49*h,m*(.17+.33*h),.28*u,.39*u,.23*u,De,m*r,!0,m*1.43*h);yn(i,d,n,r,Ts,mt,l*.87,o?9:5);break;case"archer":for(let m of Vt){let _=nt(d,n,.75*h,m*h);t.clasp(_.x,.87+.58*pe(we*r),_.z,Me(n)+m*(.69+r),Ne,.69*l*u)}o&&yn(i,d,n,r,Ne,Yt,l*.72,5);break;case"printer":Ki(i,d,n,h,.88-.71*h,.9*l*u,Ge),yn(i,d,n,r,$e,Ge,l*.79,6,!0);break;case"lecturer":for(let m of Vt){let _=nt(d,n,h*.51,m*.78*h);Di(i,_,n,1.07+m*.43*pe(we*r),.61*l*u,m<0?Li:ce,r+m)}break;case"courier":{let m=nt(d,n,.52*h,.81*h);t.bill(m.x,1.06+.37*pe(we*r),m.z,Me(n)+1.47*h,r,.72*u),yn(i,d,n,r,fn,Yt,l,5,!0);break}case"guardian":Ki(i,d,n,r,1.41-1.1*r,.86*l*u,4358622),yn(i,d,n,r,4026820,$e,l,8,!0);break;case"mechanic":f(.03,.09,0,.44*u,.46*u,.61*u,De,h,!0,h*2),yn(i,d,n,r,8733483,16756548,l,o?12:7);break;case"custodian":t.spill(d.x,d.z,r,1.1*l,ge),yn(i,d,n,r,5229529,ce,l*.88,6);break;case"barista":for(let m of Vt){let _=nt(d,n,.37*h,m*.67*h);i.glow(_.x,1.37+.42*pe(r*we),_.z,.42*u,.44*h*u,.49*u,$e,m,.47,1.6*r)}yn(i,d,n,r,$e,14116682,l*.83,6,!0);break;default:t.riff(d.x,d.z,r,a),Ui(i,d,n,r,.91+.67*h,.64*l*u,ge)}}function ax(i,t,e,n,s,r){let o=nt(e,n,.78,.42),a=Me(n),l=pe(r*we);switch(s){case"stapler":{let c=Ue(i,o,n,1.37,.96*r);c(.63*r,.18,0,.42,.26,.28,De,0,!1,-1.2+1.2*r),c(.73*r,.18,0,.29,.21,.32,$e,0,!0),re(i,nt(o,n,.68*r),1.53,.91,mt,.59*r*r);break}case"archer":for(let c of Vt){let h=nt(e,n,1.51-.76*r,c*(.71-.53*r));t.clasp(h.x,1.14+.24*r,h.z,a+c*.38,Ne,(.34+.25*l)*r)}break;case"printer":Ki(i,nt(e,n,.74-.27*l),n,r,1.37+.65*l,r,Ge);break;case"lecturer":Di(i,o,n,1.39+.17*l,.63*r,ce,r);break;case"guardian":{let c=nt(e,n,.53,-.85+.38*r);t.receipt(c.x,1.08+.45*l,c.z,a+r,$e,.93*r);break}case"mechanic":io(i,nt(e,n,-.43+.84*r,.66),n,1.51+.86*l,.65*r,1.43-r);break;case"courier":t.bill(o.x,1.3-.27*l,o.z,a-.6+1.3*r,r*.64,.83*r);break;case"barista":ji(i,o,n,1.17+.32*l,1,.67*r);break;case"custodian":{let c=nt(e,n,.75+.28*r,-.84*l);t.spill(c.x,c.z,.68*r,.82*r,ce);break}case"broadcaster":Ui(i,o,n,r,.98+.38*l,.57*r,Li);break}}function al(i,t,e,n,s,r=!1){let{a:o,b:a,type:l,j:c=0}=e;if(!o||l==="text")return;let h=se((n-e.from)/Math.max(1e-4,e.to-e.from)),u=1-h,d=1-u**3,f=pe(we*h),m=e.d||(a?Oe(o,a):ne(1,0)),_=Me(m),g=a?ix(o,a,h):o,p=n/At,{box:b,glow:M}=i,y=(x=s,v=1,R=10,w=o,T=.6)=>{t.burst(w.x,T,w.z,h,x,v,R),re(i,w,T,1.93*v,x,.53*u*u)},I=(x=s,v=1,R=12,w=o,T=.42)=>sx(i,w,h,v,x,R,T);switch(l){case"step":e.style==="rush"?t.paper(o.x,o.z,h,fn,.69):e.style==="hammer"?t.jet(o.x,o.z,h,.87*u,-m.x,-m.z):I(["hurdle","plunge"].includes(e.style)?ge:$e,.85,8,o,.16);break;case"melee":{let x=c===2?-1:1,v=c===3||e.heavy,R=nt(o,m,1.14+.62*d);switch(e.style){case"custodian":t.wave(R.x,R.z,_+.35*x*(h-.3),1.87,p,.84*(1-h*h),s);break;case"guardian":{let w=nt(R,m,-.28*h,x*.27);t.cab(w.x,w.z,(v?1.59:1.24)*(1-h*h),_+we/2,.83,3769084,.45*u),t.paper(R.x,R.z,h,s,.48);break}case"mechanic":{let w=nt(R,m,-.21*u,.35*x*ai(h*2.9));t.jet(w.x,w.z,p,(v?1.2:.82)*u,-m.x,-m.z),y(mt,v?1.34:.91,7,R);break}case"barista":ji(i,R,m,.84+.36*f,x,.625*(1-h*h)),I(16746089,.64,6,R);break;case"broadcaster":Ui(i,R,m,h,.95+.28*f,.72*(1-h*h),13599231),y(ge,.84,5,R);break;default:for(let w of v?Vt:[x]){let T=nt(R,m,-.48*h,w*(.78-1.52*pe(h*1.66)));t.bill(T.x,.86+.78*u,T.z,_+w*.63,h,.71*(1-h*h)),re(i,T,1.2,.88,s,.58*u)}}break}case"contact":ox(i,t,o,m,e.style,h,c===3||e.heavy);break;case"strike":case"foe":case"bind":{if(l==="bind")t.lock(g.x,1.16+.42*f,g.z);else if(e.style==="stapler")t.bill(g.x,1.27+.18*f,g.z,_,h,1.02);else if(e.style==="printer")t.receipt(g.x,1.23+.21*f,g.z,_+.38*h,Ge,.72);else if(e.style==="lecturer")Di(i,g,m,1.28,.51,11510271,h);else if(e.style==="archer"){let x=nt(g,m,0,f*(c===1?.32:c===2?-.32:0));t.clasp(x.x,1.08+.11*c,x.z,_,Ne,.59)}else M(g.x,1.25+.12*f,g.z,.32,.263,.33,Fn,h*3.81,1,h*2.71);re(i,g,1.21,1.05,l==="foe"?Fn:s,.4*f);break}case"unwind":case"foldout":for(let x of Vt){let v=nt(o,m,-.22-1.13*h,x*(.85+.14*f));t.bill(v.x,1.28+.31*f,v.z,_+x*h*3,h,.79*u),t.jet(v.x,v.z,p,.48*u,-m.x,-m.z)}break;case"clipMine":t.clasp(g.x,1.04+1.44*f-.83*h,g.z,_+h*we*1.75,mt,1.13),re(i,g,1.24+1.22*f-.79*h,1.04,De);break;case"minePop":yn(i,o,m,h,De,ce,1.11,8);for(let x of Vt){let v=nt(o,m,.15,x*(.51*d+.63*f));t.clasp(v.x,.18+1.56*f,v.z,_+x*(we*h+.24),De,1.05*u)}y(mt,1.41),t.paper(o.x,o.z,h,De,.66);break;case"deploy":yn(i,o,m,h,Ts,mt,1.19,7);for(let x of Vt)for(let v of Vt){let R=nt(o,m,x*.94,v*1.18);I(16761961,.61,6,R,.13),un(i,R,1.56,mt,.64*u)}break;case"breech":{let x=nt(o,m,2.1+.47*d);y(16760152,1.18,9,x,1.32);for(let R of Vt){let w=nt(o,m,.84-.75*d,R*(.76+d*.54)),T=Ue(i,w,m,.91+h,.35+.58*f);T(.07,0,0,.58,.48,.41,$e,0,!0,R*h,.69*u),T(-.37,.22,.04,.59,.37,.52,mt,.33,!0,R*h,.47*u)}let v=nt(o,m,.34,-1.18-.49*h);b(v.x,1.24+1.16*f-.86*h,v.z,.27,.46,.24,De,-_,1,h*8);break}case"shell":{let x=Ue(i,g,m,1.25+1.62*f);x(0,0,0,.99,.62,.64,15299623,0,!1,.8-h*1.6),x(.36,0,0,.49,.57,.59,mt,0,!0,.8-h*1.6);for(let v of Vt)x(-.29,.12,v*.33,.58,.22,.14,$e,0,!0);re(i,g,1.24+1.62*f,1.66,mt,.74);break}case"burstBox":yn(i,o,m,h,Ts,De,1.58,12),un(i,o,6.6,De,.62*u),y(mt,1.85,13),t.paper(o.x,o.z,h,16746578,1.16);for(let x=0;x<7;x++){let v=x*2.4,R=nt(o,Kt(v),d*(1.15+x%4*.47));b(R.x,.22+1.37*f,R.z,.54*u,.62*u,.47*u,x%2?De:$e,v,1,4*h)}break;case"splitBow":for(let x of Vt){let v=nt(o,m,.58+.76*f,x*(.49+.88*f));t.clasp(v.x,1.26+.31*f,v.z,_+x*.65,Ne,.94*(1-h*h))}I(Ne,1);break;case"skylight":un(i,o,5.88,Ne,.23+.27*h);for(let x=0;x<(r?4:8);x++){let v=nt(o,Kt(x*2.4),.53+x%4*.61),R=se(h*1.38-x%4*.11);M(v.x,.25+3.46*(1-R*R),v.z,.31*R,.57*R,.31*R,x%3?Ne:mt,x,1,R*.47)}break;case"rain":{let x=se(h*3.4),v=Ue(i,o,m,.27+.41*(1-x),1-h*h);v(0,0,0,.81+.76*x,.93-.76*x,.83+.83*x,4626259,.42),v(.04,.23,0,.76+.57*x,.77-.62*x,.76+.56*x,Ne,.42,!0),un(i,o,5.8,Ne,.6*u),y(Ne,1.39);for(let R=0;R<(r?5:11);R++){let w=R*2.4,T=nt(o,Kt(w),(.56+R%4*.52)*(1+.38*h));t.clasp(T.x,.21+.86*f,T.z,w,R%2?Ne:mt,.5*u)}break}case"skiff":Gf(i,g,m,h,.86);break;case"sail":for(let x of Vt){let v=nt(o,m,-.17-h,x*1.24);t.jet(v.x,v.z,h,.7*u,-m.x,-m.z)}y(Ne,1.21);break;case"unfurl":for(let x=0;x<5;x++){let v=nt(o,Kt(x*2.4),2.1*d),R=Ue(i,v,Kt(x*2.4),.58+2.03*f,1-h*h);R(0,0,0,.95,.17,.44,2392915,0,!1,-h*3.4),R(.28,.17,.1,.74,.15,.36,Ne,.46,!0,-h*3.4)}y(Ne,1.82),I(mt,1.96);break;case"writ":{let x=nt(g,m,0,.67*f);t.receipt(x.x,1.08+.43*f,x.z,_+.68*h,Fn,1.13),M(x.x,1.31+.44*f,x.z,.39,.26,.39,Ge,_,1,2.86*h),re(i,x,1.36,1.4,Ge);break}case"inkWave":for(let x=-2;x<=2;x++){let v=nt(g,m,.31-.14*lr(x),x*.61);t.receipt(v.x,.7+.44*pe(h*we+x*.21),v.z,_+x*.25,x%2?16401016:Ge,.81);let R=Ue(i,v,m,.43+.22*f,.88);R(.11,.09,0,.59,.68,.54,x%2?12527699:16732283,0,!1,h*5),R(.28,.21,0,.26,.62,.31,mt,0,!0,h*5),re(i,v,.61,1.07,Ge,.54)}break;case"inkHit":t.paper(o.x,o.z,h,Ge,.71),y(Fn,.83);break;case"wax":t.lock(o.x,1.4+.49*f,o.z+.43,h),t.seal(o.x,o.z,.12,h,Ge,.82);break;case"stack":for(let x=-2;x<=2;x++){let v=nt(o,Kt(_+x*.85+h*.68),1.27*d);t.receipt(v.x,1.18+.71*f,v.z,_+x*1.12,Ge,.91*(1-h*h))}re(i,o,1.6,2.2,Ge,.38*u);break;case"seal":{let x=nt(g,m,.24*f,(c-2)*.84*f);t.press(x.x,x.z,1.08+(1.34-.13*lr(c-2))*f,.29,Ge),re(i,x,1.3+1.24*f,1.32,Ge,.57);break}case"imprint":{let x=nt(o,Kt(2.4*c),.72);Ki(i,x,m,h,.13+.41*u**3,1.06*(1-h**3),Ge),t.press(x.x,x.z,.43+1.38*u**6,.41*(1-h**3),Ge),t.paper(x.x,x.z,h,Ge,.47),un(i,x,2.24,Ge,.51*u);break}case"lens":Di(i,g,m,1.08+.29*f,.87,$i[c],h);break;case"shard":I($i[c],.94,8,o,.81),re(i,o,.87,1.69,$i[c],.51*u);break;case"film":{let x=Ue(i,g,m,1.19,.88);for(let v=0;v<6;v++){let R=v*we/3+h*8;x(.48*ai(R),.48*pe(R),0,.38,.34,.73,v%2?Li:$i[v%5],0,v%2===1,R)}x(0,0,0,.73,.71,.75,4207232,.23,!1,h*9),re(i,g,1.15,1.6,12035327);break}case"develop":y(7463420,1.14),I(Li,1.38);break;case"eddy":for(let x of Vt){let v=nt(o,Kt(x*we*.5+d*2),.82+.94*h);Di(i,v,m,.23+h,.56*u,12883199,h)}break;case"lampBreak":{for(let x=0;x<(r?4:7);x++){let v=x*2.4,R=Kt(v),w=nt(o,R,1.08+d*(.68+.22*(x%3))),T=Ue(i,w,R,.21+(.8+x%3*.29)*(1-h*h)+.41*f,1-h*h);T(0,0,0,.28,.79,.43,ce,0,!0,.31+h*3.8,.81),T(.16,.13,.1,.18,.41,.31,6125523,0,!1,.65+h*3.6)}re(i,o,1.52,2.4,Yt,.48*u**4),un(i,o,3.4,Li,.38*u);break}case"iris":for(let x=0;x<5;x++){let v=nt(o,m,1.01+.83*d,(x-2)*.27);Di(i,v,m,1.17+.41*ai(x),.71*u,$i[x],h)}break;case"radiance":{let x=nt(o,m,1.26);re(i,x,1.44,1.42,Yt,.73*u),I(ce,.92,6,x,1.29);break}case"glint":{let x=c%2?4774911:12087551;I(x,1.17,7,o,1.16),re(i,o,1.3,1.36,x,.27*u**3);break}case"thrust":{let x=(e.n||4.6)*(.49+.41*se(h*5.4)-.48*se((h-.34)/.66)),v=nt(o,m,x,(c%2?-.48:.48)*u),R=Ue(i,v,m,.79+.15*(c%3),1-h*h);R(-.48,0,0,.96,.32,.36,1275525,.13);let w=nt(v,m,-.24,(c%2?1:-1)*f*.61);Ki(i,w,m,h,.94+.32*f,.67*u,fn),R(.16,0,0,.78,.29,.27,fn,.08,!0),R(.58,0,0,.41,.13,.18,Yt,0,!0),re(i,v,1,1.28,fn,.51*u);break}case"cut":case"rush":for(let x of Vt){let v=nt(g,m,-.45,x*(.39+.45*f));t.bill(v.x,.68+.37*f,v.z,_+x*.62,h,.87*u),re(i,v,.7,1.18,fn,.57*u)}break;case"voltaic":yn(i,o,m,h,2588309,$e,1.39,9,!0),un(i,o,6.85,5829354,.64*u);for(let x=0;x<(r?5:9);x++){let v=x*2.4,R=nt(o,Kt(v),(.84+x%4*.61)*d),w=pe(we*se(h*1.2+x%3*.047)),T=Ue(i,R,Kt(v),0,w);T(0,.44,0,.51,.91,.41,1542546,0,!1,-.45),T(.24,1.06,0,.36,.61,.38,fn,0,!0,-.34),T(.46,1.59,0,.21,.33,.22,Yt,0,!0,-.42)}y(fn,1.56),I(Yt,1.8,14);break;case"shift":for(let x=0;x<c;x++){let v=nt(o,m,-.47,(x-1)*.47);M(v.x,1.74+1.3*d,v.z,.29,.59*u,.26,x===2?mt:fn,_,.97)}I(fn,1.23);break;case"ratchet":case"wrench":{let x=l==="ratchet"?1:-1,v=_+x*(h-.52)*3.6,R=nt(o,Kt(v),1.12+1.58*f);io(i,R,Kt(v),.78+.46*f,.94*(1-h*h),x*(h-.6)),t.jet(R.x,R.z,p,.55*u,ai(v),pe(v));break}case"stomp":case"piston":{let x=l==="piston",v=x?2.38:3.38;yn(i,o,m,h,7616570,De,x?1.43:1.11,x?11:8),un(i,o,v*2,De,.43*u);for(let R=0;R<(r?5:9);R++){let w=R*2.4,T=Kt(w),F=nt(o,T,v*(.33+.49*d)*(R%3?.95:.67)),k=Ue(i,F,T,.13+f*(.42+R%4*.14),1-h*h);k(0,0,0,.75,.63,.78,R%3?tn:9713969,0,!1,-.94*f),k(.14,.38,0,.58,.15,.68,De,0,!0,-.91*f)}if(x)for(let R of Vt)io(i,nt(o,m,.22,R*1.14),m,.63+2.14*u**5,1.36*u,-1.41);I(16740663,2,16),y(mt,1.3);break}case"steam":for(let x of Vt){let v=nt(o,m,-.42,x*.71);t.jet(v.x,v.z,p,.94*u,-m.x,-m.z)}break;case"file":t.receipt(o.x,1.54+.86*f,o.z,_+h*1.2,mt,1.45*(1-h*h)),I(ce,.98);break;case"gag":t.lock(o.x,1.46+.18*f,o.z+.39,h),t.paper(o.x,o.z,h,mt,.65);break;case"unlockCab":for(let x of Vt){let v=nt(o,m,.48,x*(.75+d));t.cab(v.x,v.z,1.63*u,_+x*.81*h,.91,3308270,d)}break;case"orbit":for(let x of Vt){let v=nt(o,Kt(p*3.98+x*1.58),1.81+.78*h);t.bill(v.x,.88+.81*f,v.z,_+h*3.1,h,u*.77)}break;case"verdict":{let x=nt(o,m,.55);t.cab(x.x,x.z,2.42*(1-h*h*h),_,1.52,2388719,d);for(let v of Vt)for(let R of Vt){let w=nt(o,m,v*(.74+.89*d),R*(.73+.58*d));t.cab(w.x,w.z,1.61*f,_+.34*v*R,.89,5544447,u),re(i,w,1.12,1.68,mt,.57*u)}t.paper(o.x,o.z,h,mt,1.42),un(i,o,6.3,mt,.45*u);break}case"sealFloor":for(let x of Vt){let v=nt(o,m,.24,x*(1.16+d*.53));Ki(i,v,m,h,.17+.49*f,.87*(1-h**4),mt)}I(mt,2.13,7);break;case"sweep":{let x=_+we*2*d,v=nt(o,Kt(x),2.39);t.wave(v.x,v.z,x,2.41,p,.67*(1-h*h),eh);let R=nt(o,Kt(x-.37),1.7);re(i,R,.5,1.33,ce,.62*u);break}case"rev":case"ignition":for(let x of Vt){let v=nt(o,m,-.62-h,x*(.41+.54*d));t.jet(v.x,v.z,p,.89*u,-m.x,-m.z)}l==="ignition"&&t.spill(o.x,o.z,h,2.21);break;case"flotilla":for(let x=-2;x<=2;x++){let v=se(5*h-lr(x)*.33);if(!v)continue;let R=nt(g,m,.52-.39*lr(x),x*(.97+.65*v));Wf(i,R,m,.92*v,.26+.13*lr(pe(x+h*8)));let w=nt(R,m,-.89);re(i,w,.47,1.46,ge,.47)}break;case"landing":case"wash":if(t.spill(o.x,o.z,h,l==="landing"?3.08:1.28),y(ge,1.28),l==="landing")for(let x of Vt){let v=nt(o,m,.36,x*d*1.85);t.wave(v.x,v.z,_+x*we*.48,2.36,p,.91*u,s)}break;case"broom":case"buffet":{let x=nt(o,m,1.03+d*1.57);t.wave(x.x,x.z,_,3.83,p,(.39+.74*f)*(1-h*h),ge),I(ce,1.42,15,x);break}case"kettle":case"tray":for(let x of Vt){let v=nt(o,Kt(_+x*(.68+.93*d)),1.18+.44*f);ji(i,v,m,1.07+.38*f,x,.87*u),re(i,v,1,1.47,16752003,.52*u)}break;case"vice":for(let x of Vt){let v=nt(o,m,1.91+.79*f,x*(.37+1.41*u**9+.46*se((h-.45)/.51)));ji(i,v,Kt(_-x*.81*d),1.16-.33*h,x,1.09*(1-h**3))}y(16746095,1.14,10,nt(o,m,2.67),1.14);break;case"cupSlam":yn(i,o,m,h,$e,14840404,1.21,9,!0);for(let x of Vt){let v=nt(o,m,.11,x*.87);ji(i,v,m,.49+1.76*u**5,x,1.12*(1-h*h))}t.spill(o.x,o.z,h,2.63,16757624),y(mt,1.33);break;case"rotate":{let x=h*we*1.16+c*we;for(let v of Vt){let R=nt(o,Kt(x+v*we*.5),1.8+d*1.36);t.cup(R.x,.64+f,R.z,.69*u,!1,2*x),re(i,R,.78,.88,16750202,.46*u)}break}case"jam":for(let x of Vt){let v=nt(o,Kt(x*1.46),1.21);t.lock(v.x,1.8+.64*f,v.z,.2*h),re(i,v,1.83,1.67,De,.51*u)}break;case"quiet":case"dome":if(l==="dome"){let x=se(6*h)*se(5*u);for(let v of Vt){let R=nt(o,m,-.07,v*(.84+.32*x));Ui(i,R,m,h+v,1.61+.13*pe(7*h),.79*x,v<0?ce:ge),re(i,R,1.17,.99,ge,.41*x)}}for(let x=0;x<5;x++){let v=2.4*x+h*we,R=nt(o,Kt(v),1.12+.29*f),w=Ue(i,R,Kt(v),1.14+.46*pe(v*2),1-h**3);w(0,0,0,.18,.97,.64,x%2?ge:ce,0,!0,h,.58),w(.05,.59,0,.15,.27,.4,Yt,0,!0,h,.64)}re(i,o,1.23,1.95,ge,.32*u);break;case"petal":Ui(i,g,m,h,.95+.29*f,.89,12878847);break;case"hush":case"chime":{let x=l==="hush",v=x?5.27:3.6;!x&&c&&t.riff(o.x,o.z,h,mt),un(i,o,v*2,ge,.42*u);for(let R=0;R<(r?4:x?8:6);R++){let w=R*2.4+h*(x?.78:-1.17),T=Kt(w),F=nt(o,T,(.44+.53*d)*v*(R%2?1:.82));if(x)Ui(i,F,T,h+R,.46+1.52*f,.74*(1-h*h),R%2?12091899:ce);else{let k=Ue(i,F,T,.67+.64*f,.77*u);k(0,0,0,.57,.57,.46,ge),k(.07,.39,0,.29,.32,.31,Li),k(.27,.61,0,.45,.24,.24,c?mt:Yt,0,!0)}re(i,F,.89,1.22,R%2?ge:ce,.51*u)}break}case"flash":y(ce,1),y(s,1,8,a);break;case"heal":t.drum(o.x,.38,o.z,h);break;case"unlock":t.lock(o.x,1.33,o.z+.583,h),t.riff(o.x,o.z,h,ge);break;case"updraft":I($e,.91,7,o,.24+f);break;case"shield":y(ce,1.06);break;case"break":case"win":I(mt,1.37,11);break;case"out":I(16753755,1.68,14);break;case"deny":y(Fn,.51);break}}function ll(i,t,e,n,s){let{d:r,slot:o,id:a}=e,l=t.p,c=se((t.t-e.start)/(e.until-e.start||1)),h=t.t/At;if(o===4)return;let u=nt(l,r,.88,o===0?.21:0);if(o===0){ax(i,n,l,r,a,c);return}if(o===3){if(a==="stapler")for(let d of Vt){let f=nt(l,r,-.12,d*.96*c);i.box(f.x,.51,f.z,.92*c,.38,.38,De,-Me(r),1,1-c)}if(a==="archer"&&Gf(i,u,r,c,.57*c),a==="lecturer"&&Di(i,u,r,1.31,.87*c,ce,c),a==="printer")for(let d=-2;d<=2;d++){let f=nt(l,r,.12,d*.64*c);n.receipt(f.x,1.52+.86*c-.17*lr(d),f.z,Me(r)+d*.16,Ge,.72*c)}if(a==="mechanic"&&io(i,u,r,1.57+c*.94,.91*c,1.04),a==="courier"&&rl(i,l,r,c,fn),a==="custodian"&&rl(i,l,r,c,ge),a==="guardian"&&n.cab(u.x,u.z,1.66*c,Me(r),.87,4295166,.24*c),a==="barista")for(let d of Vt)ji(i,nt(l,r,0,d*.83),r,1.18,d,c*.73);a==="broadcaster"&&Ui(i,u,r,c,1.28,.92*c,ge)}else{let d=nt(l,r,.5*c);switch(a){case"lecturer":if(o===1)for(let f=-2;f<=2;f++)Di(i,nt(l,r,.14,f*c*1.12),r,1.12,.45*c,$i[f+2],c);else for(let f=0;f<4;f++){let m=f*we/2+c*2,_=nt(d,r,.42*ai(m),.44*pe(m));Di(i,_,r,1.29+.44*ai(m),.43*c,$i[f],c+f)}break;case"printer":o===1?Ki(i,u,r,c,.96+.72*c,1.23*c,Ge):n.receipt(u.x,1.32+.68*c,u.z,Me(r)+.87*c,Ge,c);break;case"barista":for(let f of Vt)ji(i,nt(l,r,.67,f*(o===2?.61+.72*c:.56)),r,o===2?1.22:.93+c*.49,f,.83*c);break;case"archer":if(o===2)n.clasp(u.x,1.38+.74*c,u.z,Me(r),Ne,c);else for(let f of Vt){let m=nt(l,r,.79,f*.77*c);n.clasp(m.x,1.23,m.z,Me(r)+f*c*.64,Ne,.81*c)}break;case"mechanic":if(o===2){let f=nt(l,r,.51,-.32);io(i,f,r,.29+.43*pe(we*c),.64*c,-1.31)}else n.jet(l.x,l.z,h,.75*c,r.x,r.z);break;case"broadcaster":o===1?Ui(i,u,r,c,1.13,c*.7,ge):n.drum(u.x,.42+.74*c,u.z,1-c*.91,Li);break;case"stapler":o===1?n.bill(u.x,1.4,u.z,Me(r)+c,c*.6,.88*c):n.clasp(d.x,1.22+.61*c,d.z,Me(r)-c,mt,.91*c);break;case"guardian":if(o===1)n.receipt(u.x,1.15+.26*c,u.z,Me(r),mt,.8*c);else for(let f of Vt){let m=nt(l,r,-.22,f*(.72+.52*c));n.cab(m.x,m.z,1.11*c,Me(r)+f*.77,c*.69,4358142,c)}break;case"custodian":o===2?rl(i,l,r,c,ce):Wf(i,u,r,.72*c,.33);break;case"courier":if(o===1)rl(i,l,r,c,fn);else for(let f of Vt){let m=nt(l,r,.73,f*(.94-.57*c));Ki(i,m,r,c,1.16+.13*f,.63*c,fn)}}}re(i,u,1.18,1.16+.15*o,s,.41*c)}function rl(i,t,e,n,s){for(let r of Vt)for(let o=0;o<4;o++){let a=nt(t,e,-.31-o*.18,r*(.49+.17*pe(o+n*3)));i.glow(a.x,.44+.46*n,a.z,.26*n,.34*n,.26*n,o%2?Yt:s,-Me(e),1,n*4+o)}}var lx={guardian:.51,custodian:.58,mechanic:.69,barista:.72,courier:.85,broadcaster:.88},cr=i=>i<=0?0:i>=1?1:i*i*(3-2*i),so=Object.freeze({x:0,z:0});function qf(i,t){let e=(t-i.start)/At;if(e<0||e>=.34)return so;let n=cr(e/.055),s=n*(1-cr((e-.055)/.285))*i.force;return{x:i.dx*s+(1-n)*i.tail.x,z:i.dz*s+(1-n)*i.tail.z}}function cx(i,t){let e=i.x-t?.x,n=i.z-t?.z,s=Math.hypot(e,n);return s>1e-4?{dx:e/s,dz:n/s}:{dx:0,dz:1}}function Xf(i,t,e,n){if(!(n>0))return;let{dx:s,dz:r}=cx(i,t),o=i.impact,a=o&&o.life===i.born&&o.start<=e,l=a&&e-o.start<.19*At?o:{start:e,life:i.born,dx:s,dz:r,force:n>=220?1.08:.86,tail:a?qf(o,e):so};!a||e-o.flash>=.083*At?(l.flash=e,l.sideX=s,l.sideZ=r,l.heavy=n>=220):l!==o&&(l.flash=o.flash,l.sideX=o.sideX,l.sideZ=o.sideZ,l.heavy=o.heavy),l.at=e,i.impact=l}function Yf(i){let t=i.impact;return t&&t.life===i.born&&t.at===i.hit&&i.hp>0?t:null}function hx(i,t,e,n){let s=Yf(i);if(!s)return so;let r=qf(s,t);if(r===so)return so;let o=Math.cos(e),a=Math.sin(e),l=lx[n]??(i.boss?.42:1);return{x:(o*r.x-a*r.z)*l,z:(a*r.x+o*r.z)*l}}function cl(i,t,e,n){let s=hx(t,e,i.yaw,n);i.impactX=s.x,i.impactZ=s.z}function hl(i,t){if(t<=0)return;let e=cr(t/.73);i.roll+=.96*e,i.knee+=.42*e,i.y+=.18*e-2.87*cr((t-.59)/.41)}function hr(i,t,e,n=1.32,s=.55){let r=t.guardGlint;if(r&&r.life===t.born&&t.hp>0&&e>=r.at&&e-r.at<.19*At){let f=1-cr((e-r.at)/(.19*At));i.halo(t.x-s*r.dx,n,t.z-s*r.dz,1.66,.94,8841727,.68*f)}let o=Yf(t);if(!o)return;let a=(e-o.flash)/At;if(a<0||a>=.17)return;let l=a/.17,c=1-cr(l),h=t.x-s*o.sideX,u=t.z-s*o.sideZ,d=(o.heavy?.21:.15)*(.6+.4*c);i.halo(h,n,u,d*5.2,d*4.3,o.heavy?16769955:16756581,.71*c);for(let f of[-1,1]){let m=f*(.09+l*.26),_=.28*l;i.glow(h+m*o.sideZ-_*o.sideX,n+l*(.38+.17*f),u-m*o.sideX-_*o.sideZ,d*.64,d*.64,d*.64,f===1?16772542:16757607,f*l*3.1,.92*c,f*l)}}var Zf=["lean","twist","roll","down","knee","left","right","spread","lTurn","rTurn","lBend","rBend","prop","toolRoll","pan","lift","reach","fire","clean","boost","open","plow","y","look","step","drive","sway","spring","gaze"],_t=(i,t)=>[i,t],ur=(i,t)=>Object.fromEntries(Object.entries(i).map(([e,n])=>[e,n*t]));function Qt(i,t,e={},n=[],s=.16,r=.33){return[_t(-1,{}),_t(-.74,ur(i,.44)),_t(-r,i),_t(0,t),_t(s,e),...n]}function ux(i,t){let e=t?1.23:1;return Qt({right:-.56,left:.75,twist:-.97*i,roll:-.17*i,down:.53,knee:.39,lean:-.4,prop:-.8,toolRoll:1.14*i,rTurn:.62*i,rBend:.43,drive:-.16,step:-.23*i},{right:.63,left:.48,twist:1.16*i*e,lean:.93,prop:.51,toolRoll:-1.19*i,rTurn:-.76*i,lTurn:.36*i,drive:.36*e,step:.5*i,down:.22,sway:.13*i},{lean:.57,twist:1.4*i,roll:.21*i,right:.83,left:-.27,prop:.29,toolRoll:-1.1*i,step:.42*i,down:.72,knee:.38,drive:.23},[_t(.28,{lean:-.14,twist:.13*i,right:.14,left:.42,rBend:.41,knee:.24})],.095,.43)}function fx(i,t){return Qt({right:1.64,left:.34,rBend:.41,lBend:.37,lean:-.62,roll:-.16*i,twist:-.83*i,down:.3,knee:.13,prop:1.36,toolRoll:.73*i,drive:-.16,step:-.24,look:.52},{lean:1.11,twist:.61*i,down:.44,prop:-.42,right:.53,left:-.23,rTurn:-.29*i,toolRoll:-.21*i,step:.54,drive:.34},{lean:1.25,twist:1.03*i,right:.18,left:-.42,spread:.27,down:t?1.22:.78,knee:.61,toolRoll:-.55*i,prop:-.74,drive:.28,step:.52},[_t(.21,{lean:.62,down:.61,knee:.49,right:.46,lBend:.34,prop:-.28,twist:.58*i,step:.44}),_t(.39,{lean:-.12,right:.38,twist:-.16*i,rBend:.29,prop:.31})],.075,.31)}function dx(i,t){let e=i===1,n=(s,r)=>e?{left:s,right:r}:{left:r,right:s};return Qt({...n(-.33,.68),lean:-.48,twist:i*.87,down:.62,knee:.31,spread:.18,pan:-i*.58,drive:-.12,step:-.25*i},{...n(.97,.14),lean:.88,twist:-i*.74,roll:i*.11,drive:.38,step:.45*i,open:t?.47:.16,pan:.26*i},{...n(1.18,-.21),lean:.92,twist:-i*.94,down:.74,knee:.44,drive:.26,step:.45*i,open:.34,pan:.56*i},[_t(.28,{...n(.4,.41),twist:-.37*i,down:.48,knee:.24,step:.16*i})],.09)}function px(i,t){return Qt({right:.65,lBend:.46,twist:-.69*i,pan:-.94*i,roll:-.14*i,drive:-.14,prop:.49,down:.34},{lean:.68,right:.85,left:.31,twist:.35*i,pan:.21*i,plow:t?.93:.65,drive:.28,toolRoll:i*.75},{pan:1.04*i,plow:.62,twist:.88*i,right:.37,roll:.18*i,down:.39,sway:.19*i},[_t(.35,{pan:.11*i,plow:.12,right:.36,left:.22,twist:-.25*i,toolRoll:-.25*i})],.13)}var mx={stapler:(i,t)=>Qt({twist:-.33*i,lean:.44,down:.45,right:.23,left:.32,rBend:.23,prop:.06,step:.22},{fire:1,right:.31,left:.43,lean:.47,drive:.14,prop:-.035,twist:-.16*i},{fire:.82,lean:t?-1:-.73,twist:.38*i,prop:.27,right:.18,left:.6,down:.37,drive:-.19,roll:.07*i,step:.29},[_t(.19,{fire:.21,lean:.25,down:.25,left:.33,right:.12,rBend:.38,prop:-.17,toolRoll:-.22*i})],.066,.24),archer:(i,t)=>Qt({left:.83,right:-.34,rBend:1.06,spread:.15,lTurn:.31,rTurn:-.81,twist:-.82,lean:-.31,roll:-.105*i,lift:.57,step:.46,prop:.32,toolRoll:-.4*i,drive:-.11},{left:.82,right:.72,lift:.54,twist:-.42,lean:.44,drive:.22,step:.48,prop:.04,lTurn:.08},{left:.68,right:.28,rTurn:.75,twist:.52,spread:.57,prop:.35,toolRoll:.57*i,roll:.13*i,lift:.37,step:.43,y:t?.11:.04},[_t(.31,{left:.3,right:.2,twist:.09,down:.26,knee:.22,toolRoll:.31*i,prop:-.21,step:.23})],.11),courier:ux,mechanic:fx,guardian:dx,custodian:px,printer:(i,t)=>Qt({lift:t?.87:.67,twist:-.57*i,lean:-.36,look:.62,down:.31,drive:-.08,step:.19},{lift:-.24,reach:.88,lean:.94,twist:.19*i,step:.37,drive:.24,down:.49},{lift:-.39,reach:.86,lean:1.04,down:.77,knee:.41,roll:.1*i,twist:.38*i,drive:.24,step:.33},[_t(.24,{lift:.24,reach:.13,lean:-.08,down:.1,step:.21,look:.2})],.065),lecturer:(i,t)=>Qt({pan:.34*i,lift:.49,left:.75,right:.29,lBend:.6,twist:.44*i,lean:-.26,prop:.2,look:.43},{pan:0,lift:.31,left:.91,right:.5,lean:.74,drive:.19,twist:-.13*i,step:.22},{pan:-.31*i,lift:.28,prop:t?-.57:-.34,left:.36,right:.75,lean:-.36,twist:-.55*i,step:.21},[_t(.24,{left:.18,pan:-.13*i,lift:.14,prop:.14,down:.25})],.078),barista:(i,t)=>Qt({right:.62,rBend:.85,toolRoll:i*.43,left:.51,lBend:.32,twist:-.77*i,down:.44,knee:.31,drive:-.14},{right:.65,prop:-.65,left:.24,lean:.66,twist:.57*i,step:.34,drive:.16,y:.08},{right:.94,left:-.22,roll:.16*i,toolRoll:i*.71,prop:-.86,twist:.83*i,step:.41,lean:.48,y:t?.18:.09},[_t(.31,{right:.07,left:.21,lean:.19,rBend:.38,twist:.11,down:.39})],.14),broadcaster:(i,t)=>Qt({left:.45,right:.57,rBend:.94,twist:-.61*i,down:.3,look:.3,boost:.24,roll:-.19*i},{left:.89,right:.68,spread:.28,lean:.71,twist:.32*i,boost:.76,prop:.29,drive:.19,y:.1},{left:1.17,right:.27,spread:.64,lean:-.22,roll:.22*i,twist:.51*i,boost:t?1:.57,step:.19,y:.14},[_t(.32,{twist:-.17*i,prop:-.14,right:.19,down:.19})],.105)};function Es(i,t,e,n,s){return[_t(-1,{}),_t(-.64,ur(i,.63)),_t(-.21,i),_t(0,t),_t(.48*s,e),_t(s*.82,{...e,y:e.y*.56,lean:.38}),_t(s,n),_t(s+.085,ur(n,.63))]}function gx(){let i=n=>({lean:.83+.105*n,twist:n%2?-.82:.84,down:.44+.045*n,drive:.31+.05*n,right:1.11,left:.23,rBend:.045,step:.52,sway:n%2?-.13:.13,toolRoll:1.22*(n%2?-1:1),prop:-.06,roll:.107*(n%2?1:-1),spring:1,gaze:n%2?.2:-.2}),t=n=>({lean:-.34,twist:n%2?.66:-.66,down:.77,drive:-.16,right:.16,left:.85,rBend:1.02,knee:.46,step:.31,spring:-.57}),e=[_t(-1,{}),_t(-.47,t(0))];for(let[n,s]of In.thrust.entries())e.push(_t(s/At,i(n))),n<In.thrust.length-1&&e.push(_t((s+3)/At,t(n+1)));return e.push(_t(27/At,{right:.55,lBend:.53,step:.31,lean:.71,down:.58,twist:.46,prop:-.25,spring:-.4})),e}var ro={stapler:[Qt({left:.69,right:-.32,twist:.63,down:.54,knee:.41,toolRoll:.73},{left:.12,right:.64,toolRoll:-.55,lean:.82,twist:-.44,drive:.24,fire:.86,step:.46},{left:-.36,right:.41,toolRoll:-.21,lean:.74,roll:.17,y:.16,step:.57},[_t(.31,{step:-.4,down:.24})],.113),Qt({left:.99,lBend:.87,twist:-.84,lean:-.44,down:.46,look:.47,right:-.44},{left:1.02,right:.11,drive:.31,twist:.54,lean:.62,lTurn:.48,step:.38},{left:.54,right:-.57,twist:.86,roll:.21,down:.61,lean:.76,drive:.32,knee:.37},[_t(.3,{lBend:.49,twist:.21})],.135),Qt({down:.98,knee:.54,lean:.41,lBend:.39,rBend:.31,prop:.52,twist:.52},{y:.16,left:.71,right:.45,lean:-.43,step:.63,drive:.26,prop:.26},{y:.12,left:.49,right:.18,lean:-.41,spread:.51,step:.48},[_t(.23,{down:.93,knee:.48,left:.16,right:.39,toolRoll:.26,lean:.97,step:.65}),_t(.43,{lean:-.17,left:.41,right:.17,fire:.71,roll:.09,down:.18})],.12)],archer:[Qt({left:.43,right:.69,rBend:.88,lean:-.32,twist:.64,down:.51,lift:.21},{left:.81,right:.21,spread:.88,toolRoll:.78,twist:-.76,lift:.66,look:.21,y:.17},{left:.68,right:-.27,rBend:.93,twist:-.48,lift:.71,step:.28,y:.08},[_t(.28,{step:.38,left:.32,lean:.25})],.13),Qt({right:.16,left:.92,rBend:1.06,prop:.75,lift:1.13,look:.94,roll:.12,down:.61,twist:-.52},{left:1.48,right:1.23,prop:1.12,lift:1.37,look:1.12,lean:-.8,y:.16},{left:1.42,right:.44,twist:.78,spread:.74,step:.58,prop:.94,look:.76,lean:-.9,y:.22},[_t(.33,{lean:.4,down:.34,look:.27,roll:-.08,lift:.37})],.114),Qt({left:.93,right:-.81,twist:-1.21,roll:-.16,rBend:1.52,spread:.29,lTurn:.26,rTurn:-.82,lift:.97,prop:.58,lean:-.63,down:.65,knee:.47,step:.71,drive:-.22},{left:1.12,right:.81,twist:-.35,lean:.91,drive:.43,step:.78,lift:.52,rTurn:-.32},{left:.78,right:-.63,twist:.81,lean:-.64,spread:1.07,roll:.26,toolRoll:.91,prop:.65,drive:-.33,y:.24,step:.69},[_t(.31,{left:.46,right:-.75,twist:.77,lean:-.51,down:.67,knee:.58,lift:.56}),_t(.59,{left:.19,right:.47,rBend:.54,twist:-.24,lean:.17})],.134,.24)],courier:[Qt({right:-.44,rBend:.91,twist:-1.17,down:.91,roll:.13,lean:.68,step:-.32},{twist:.34,right:.76,left:-.6,prop:.04,lean:1.17,drive:.38,y:.11,step:.69},{right:.82,left:-.71,roll:-.173,twist:.79,lean:1.32,knee:.48,step:.66},[_t(.237,{right:.37,lean:.61,twist:1.14,down:.82,knee:.56,step:.41})],.096),gx(),Es({right:.37,lBend:.52,rBend:.42,down:1.21,knee:.67,twist:.87,lean:.64,look:.86},{lean:-.64,twist:-.78,step:.66,toolRoll:-.93,right:1.74,prop:1.61,y:.17},{y:1.47,lean:-.44,twist:-1.16,step:.91,knee:.54,right:1.52,left:.61,prop:1.04,toolRoll:-.32},{drive:.35,down:1.13,lean:1.42,knee:.71,right:.51,prop:-1.1,toolRoll:.31,twist:.68,step:.52},11/30)],mechanic:[Qt({rBend:1.13,right:.24,prop:.83,lBend:.86,down:.7,knee:.53,twist:-.72},{right:1.31,toolRoll:1.32,prop:1.17,left:.74,lean:-.64,look:.85,y:.17,twist:.38},{right:.72,toolRoll:.88,left:-.28,prop:1.05,step:.56,lean:.74,down:.46,roll:.12}),Es({lean:-.51,left:1.27,right:1.75,prop:1.61,down:.72,knee:.41,look:.83},{lean:1.22,down:.91,step:.68,knee:.61,right:.35,prop:-.81},{lean:1.04,down:.82,step:.63,right:.44,prop:-.61,y:.06},{lean:.24,twist:.41,prop:-.24,left:.44,roll:.13,down:.32},.21),Es({down:1.14,knee:.68,twist:-.88,roll:.27,right:.66,prop:.45,left:.87,step:-.47},{right:1.73,left:.56,prop:1.8,toolRoll:1.12,y:.17,twist:-.83,lean:-.58},{right:2,prop:1.94,left:.93,lean:-.83,y:1.15,step:.82,knee:.54,toolRoll:1.07,twist:-.56},{right:.22,prop:-.97,lean:1.44,twist:.82,down:1.29,knee:.79,step:.62,toolRoll:.22,drive:.39},.3)],printer:[Qt({lift:.89,twist:-1.01,lean:-.31,knee:.41,look:.43,step:.42},{lift:-.18,reach:1.06,lean:.95,twist:.22,drive:.41,step:.49},{lift:-.31,reach:.75,twist:.78,down:.68,knee:.45,lean:1.06,drive:.21,step:.49},[_t(.31,{lift:.43,lean:.22,twist:.27,down:.32})],.106),Qt({lift:.51,twist:.61,down:.52,lean:-.46,roll:.13},{lift:.42,reach:1.24,lean:.67,twist:-.48,step:.56,drive:.33,y:.1},{lift:.85,reach:.48,lean:-.43,twist:-.77,roll:-.18,drive:-.12,step:.44},[_t(.34,{lift:.22,lean:.43,down:.51,step:.21})],.12),[_t(-1,{}),_t(-.38,{lift:1.11,down:.83,knee:.51,twist:-.83,look:.67}),...In.seal.flatMap((i,t)=>[_t(i/At,{lift:.26+.115*t,reach:1.04,lean:.89,twist:(t-2)*.39,drive:.28,y:.09,sway:(t-2)*.06,spring:1,gaze:(2-t)*.14}),_t((i+2.4)/At,{lift:.86+.075*t,lean:-.44,twist:(t-2)*.31,step:.42,look:.51,y:.13,spring:-.46})]),_t(.84,{lift:-.22,down:.59,knee:.39,reach:.43})]],lecturer:[Qt({left:1.02,lBend:.41,right:.69,lift:1.16,prop:.45,pan:-.63,twist:-.64,down:.51,look:.55},{left:1.27,right:.48,spread:.94,pan:.02,lean:.81,drive:.26,lift:.45,step:.51},{right:.69,left:.72,spread:1.16,lean:-.61,twist:.76,pan:.34,lift:.64,prop:.27,step:.48},[_t(.35,{left:.46,pan:.11,down:.45,step:.28})],.11),Qt({right:1.21,toolRoll:.74,left:.67,lift:.74,prop:.41,pan:.93,twist:1.15,lean:-.41,down:.36},{right:.63,toolRoll:-.73,left:1.18,lean:.72,twist:-.31,pan:.07,lift:.56,step:.64},{right:.08,left:.81,roll:-.19,twist:-.88,pan:-.82,lean:.91,step:.53,down:.59},[_t(.33,{lift:.23,left:.31,pan:-.42,twist:-.32,down:.31})],.11),Qt({left:1.01,right:1.06,lift:.75,pan:.33,lean:-.59,look:.47,knee:.51,down:.68,step:.44,prop:.49},{left:.65,right:.61,lift:.31,lean:.96,drive:.24,prop:-.046,step:.55},{lean:-.84,left:.57,right:.82,lift:.67,step:.61,down:.48,look:.44,drive:-.16},[_t(.29,{lean:.36,down:.38,knee:.32,step:.28}),_t(.52,{lean:-.17,left:.48,right:.41,lift:.29})],.11)],guardian:[Qt({left:.19,right:1.01,lBend:.47,rBend:.36,twist:.47,down:.67,open:.68},{left:1.18,right:.32,lean:.86,open:.99,pan:-.82,step:.58,drive:.25},{left:.96,right:-.14,pan:-.56,open:.61,twist:-.75,lean:.93,step:.68,knee:.31}),Qt({left:.96,right:.87,pan:-.82,open:.39,twist:-1,lean:-.58,down:.81},{spread:.85,left:.78,right:.86,open:1,twist:.77,lean:.31,y:.13},{spread:1.19,open:.86,twist:1.03,lean:-.24,roll:.16,left:.64,right:.36,step:.55},[_t(.39,{twist:-.23,step:.32,open:.47,down:.48})],.12),Es({lean:.64,down:1.12,knee:.72,left:.41,right:.65,pan:-.72,open:.81,twist:.56},{lean:-.55,left:1.44,right:1.18,spread:.53,step:.67,pan:.25,open:.86},{y:.95,lean:-.41,left:1.35,right:1.16,step:.81,knee:.45,open:1.12,look:.72,twist:.58},{lean:1.18,drive:.36,down:1.21,knee:.74,step:.61,left:.52,right:.25,pan:-.43,open:1},.3)],custodian:[Qt({pan:-1.37,twist:-1.04,lean:-.39,roll:-.21,right:1.04,down:.42,prop:.56},{pan:-.11,twist:.16,plow:1,lean:.91,drive:.41,right:.96},{pan:1.35,twist:1.18,roll:.31,plow:1,down:.57,lean:.54,right:.74,toolRoll:1.23},[_t(.31,{pan:.34,lean:.71,plow:1.07,down:.57}),_t(.47,{lean:-.31,pan:-.21,plow:.41})],.137),Es({down:1.11,twist:-.6,pan:.47,lean:.82,look:.78,plow:.64},{lean:-.77,pan:-.31,plow:1,lift:.85,step:.45},{y:1.19,lean:-.91,twist:-.38,pan:.47,plow:1.12,roll:-.28,right:1.09},{lean:1.22,pan:-.11,plow:.84,down:.88,twist:.43,drive:.33},11/30),Qt({pan:.65,lean:-.74,twist:.83,right:.37,plow:.18,down:.72},{lean:1.17,plow:1.4,pan:0,twist:-.44,drive:.35,right:1.28,step:.63},{lean:-.71,plow:1.12,pan:-.37,spread:.87,roll:.16,drive:-.26,y:.17},[_t(.32,{lean:.63,plow:1,step:.39,down:.68}),_t(.57,{pan:-.21,twist:.28,lean:.31})],.126)],barista:[Qt({right:.38,left:.62,twist:-.73,down:.64,knee:.35,lBend:.67,rBend:.41,toolRoll:.34},{left:.46,right:1.08,twist:.61,lean:.64,drive:.24,step:.61,prop:.38},{left:.95,right:.61,spread:.53,lean:.88,roll:.14,drive:.19,step:.58}),Qt({left:.54,right:.68,spread:1.36,toolRoll:.93,lean:-.37,look:.55,step:.49,twist:-.37},{right:.88,left:.88,lean:1.08,spread:-.41,step:.63,drive:.39,rTurn:.36,lTurn:-.36},{right:.64,left:.75,lean:.89,spread:-.37,down:.91,knee:.52,twist:.36,roll:.16,step:.63},[_t(.34,{spread:.68,right:.17,left:.37,lean:-.21,prop:.53})],.091),Qt({left:.84,right:.67,lBend:.86,rBend:.63,twist:-1.21,lean:-.41,down:.72},{right:.35,left:.41,spread:1.1,lean:.52,twist:.92,prop:.35,y:.17},{right:.52,left:.32,spread:.83,twist:1.26,roll:.23,lean:.53,step:.37},[_t(.36,{down:.47,lean:.34,twist:.22,step:.41})],.103)],broadcaster:[Qt({left:.63,right:.87,clean:.68,boost:.32,lean:-.33,lBend:.71,down:.59,twist:-.81},{right:.78,left:1.11,spread:.81,boost:1,clean:.83,twist:.4,y:.18,drive:.24},{left:.84,right:.37,spread:.91,boost:.87,lean:-.42,twist:.77,roll:.17,y:.23},[_t(.31,{left:.42,twist:.23,boost:.53,y:.13})],.145),Qt({left:1.19,right:.83,clean:.41,boost:.33,down:.87,knee:.57,look:.63,spread:.28},{left:.64,right:.61,spread:.35,boost:1,lean:1.03,down:.68,drive:.26,step:.44},{left:.29,right:.19,spread:1.14,lean:-.47,roll:-.14,twist:-.64,y:.31,boost:.63}),Qt({right:1.14,left:1.35,clean:.71,boost:.63,lBend:.47,rBend:.39,down:.83,knee:.62,twist:.36,lean:-.52},{right:1.1,left:1.04,clean:1,boost:1,spread:.64,y:.21,lean:.28},{right:.74,left:.73,clean:.88,boost:.81,spread:1.14,y:.39,roll:.14,twist:-.63,lean:-.31},[_t(.35,{left:.73,right:.68,boost:.51,spread:.88,clean:.73,twist:.41,y:.26}),_t(.52,{left:.33,right:.28,down:.47,lean:.31})],.13)]},xx={stapler:[Qt({lean:.84,twist:-.21,prop:-.17,right:.36,left:.51,lBend:.19,rBend:.16,down:.48,step:.46,drive:.08},{lean:.81,right:.29,left:.6,fire:1.21,drive:.26,prop:-.16,down:.29},{lean:-1.52,twist:.24,prop:.63,lBend:.45,rBend:.42,left:.78,fire:1.13,drive:-.45,down:.37,roll:.12},[_t(.19,{lean:-.49,prop:.46,left:.47,rBend:.29,drive:-.24,down:.55,fire:.76}),_t(.37,{lean:.42,down:.49,step:.29,drive:.11,left:.11,right:.41,prop:-.13})],.08,.21)],archer:[Qt({left:.97,right:-.68,rBend:1.31,lTurn:.32,rTurn:-.98,twist:-1.09,lean:-.42,lift:.74,step:.48,roll:-.21,drive:-.19},{left:.9,right:.72,lift:.65,twist:-.46,lean:.51,drive:.23,step:.5,toolRoll:-.12},{left:.74,right:.05,rTurn:.79,twist:.16,lift:.31,spread:.56,roll:.19},[_t(In.nock[1]/At,{left:.89,right:.6,lift:.61,twist:-.31,lean:.37,toolRoll:.26}),_t(.104,{left:.69,right:.17,rTurn:.73,twist:.13,roll:-.16,lift:.3}),_t(In.nock[2]/At,{left:.92,right:.71,lift:.67,twist:-.33,drive:.26,step:.54,toolRoll:-.19}),_t(.238,{twist:.62,spread:.75,lift:.25,left:.59,right:.35,y:.12,roll:.16})],.039)],courier:[Qt({left:.48,right:-.76,twist:-1.05,knee:.73,lean:-.59,toolRoll:-.55,prop:-.71,rBend:.81,drive:-.24},{right:1.05,prop:.31,twist:.94,step:.79,drive:.61,lean:1.13,spread:.11,toolRoll:.26},{right:.69,toolRoll:-1.29,left:-.38,prop:.51,twist:1.24,knee:.72,lean:.94,roll:.22,y:.18},[_t(.27,{right:.25,toolRoll:-.71,twist:.52,left:.39,lean:.33,knee:.37,down:.72})],.106)],mechanic:[Qt({lean:-.42,twist:-1.47,roll:-.31,right:.92,rTurn:.86,prop:1.33,left:.47,lBend:.66,knee:.75,down:.71,step:-.43},{twist:-.81,knee:.22,left:.53,right:1.38,toolRoll:1.41,prop:1.32,lean:-.61,step:.42},{twist:.27,right:.81,left:.61,prop:.14,toolRoll:1.51,lean:.67,drive:.25},[_t(.2,{twist:1.16,lean:1.25,step:.63,prop:-.61,toolRoll:-1.29,spread:.83,drive:.36,down:.76,roll:.39}),_t(.36,{twist:1.46,right:.73,toolRoll:-1.15,prop:-.23,lean:.78,roll:.21,down:.66})],.124)],guardian:[Es({left:1.11,right:.74,down:.97,twist:-.92,pan:-.79,open:.12,lean:.42,knee:.78},{left:1.17,right:.61,open:.14,lean:-.57,pan:-.53,twist:-.63,step:.47},{left:1.43,right:.74,pan:.45,lean:.13,twist:.42,open:.71,y:.35,knee:.45,step:.71},{left:.56,right:.38,open:.93,twist:.97,pan:.52,down:1.24,drive:.47,lean:1.05,roll:.12,knee:.69},.2)],barista:[Es({right:.91,left:.63,lBend:.78,rBend:.63,down:1.09,knee:.83,toolRoll:.44,prop:.94,lean:.33},{right:1.35,left:1.1,spread:.51,lean:-.71,prop:.99,step:.45},{right:1.49,left:1.13,lean:-.62,prop:.94,toolRoll:.53,y:.48,step:.62,knee:.52,look:.61},{right:.26,left:.11,prop:-1.13,spread:.22,lean:1.33,down:1.29,step:.68,drive:.48,twist:.39,toolRoll:-.37},.2)],custodian:[Qt({lean:-.56,plow:.34,pan:.53,twist:-.53,right:.76,down:.62},{plow:1.18,lean:.7,drive:.25,pan:0,step:.43,right:.41},{plow:1.54,drive:.42,lean:1.21,down:.41,twist:.21,right:.87},[_t(.34,{lean:-.63,right:.37,left:.32,down:.56,drive:-.28,plow:.72})],.2),Qt({lean:-.21,twist:-.5,plow:.74,pan:-.31,down:.46,right:.9},{plow:1.19,lean:.82,down:.31,drive:.22,right:.65,step:.44},{plow:1.48,drive:.31,lean:.92,twist:.14,down:.35},[_t(.27,{pan:-.21,lean:-.95,plow:.63,twist:-.86,right:1.69,prop:1.51,lift:.85,down:.16}),_t(10/30,{lean:1.27,twist:.64,plow:1.43,drive:.51,prop:-.81,right:.32,down:1,roll:.21}),_t(.49,{lean:.63,twist:.38,plow:.86,prop:-.39,down:.59})],.159),ro.custodian[1],ro.custodian[2]]};ro.custodian[1]=Qt({twist:.61,down:.44,roll:.23,pan:.72,right:.45,plow:.16},{lean:-.42,spread:1.04,pan:-.59,plow:.33,right:.94,lift:.34},{lean:.21,twist:-.55,roll:-.14,spread:.67,plow:.47,down:.21},[_t(.35,{lean:.52,plow:.18})],.13);ro.custodian[2]=Qt({lean:.89,twist:-.22,down:.72,rBend:.37,lBend:.51,plow:.26},{lean:-.78,right:1.16,pan:.42,prop:1.4,toolRoll:.73,plow:.49,step:.42},{lean:-.53,spread:.61,twist:.54,roll:.16,prop:.88,down:.56,right:1.03,left:.82},[_t(.36,{lean:.71,plow:.38,pan:-.42,down:.61,right:.64})],.17);var _x={printer:{left:1.24,right:1.24,lift:.13},lecturer:{left:.68,right:.87,spread:.22,lift:.29},stapler:{right:1.11,left:.94,rTurn:.21,lTurn:-.19,lean:.24},archer:{left:.79,right:.86,lift:.26},courier:{left:.37,right:.98},mechanic:{left:.65,right:.65,lean:.18},barista:{left:.77,right:.82,rBend:.27,lBend:.12,spread:.094},broadcaster:{left:.57,right:.82,spread:.13,y:.06},guardian:{left:.54,right:.68},custodian:{left:.62,right:.62}},Jf={belt:{down:.61,knee:.43,step:.48,lean:.26,left:.17},spin:{spread:1.06,left:.37,right:.35,down:.24},orbit:{open:.46,pan:-.21},overdrive:{lean:.26,spread:.17,toolRoll:.46},redline:{lean:.35,spread:.22,toolRoll:.66},show:{left:.58,right:.54,lean:.36,knee:.44,down:.31,step:.47,lift:.21},dream:{clean:.37,boost:.29,y:.13},charge:{plow:.84,lean:.59},fleet:{plow:.5},fan:{left:.31,lift:.26,twist:-.24},knock:{right:.48,twist:-.41,knee:.16,step:.31},haste:{lean:.12}};function vx(i,t){let e=Zf.filter(s=>i.some(([,r])=>s in r)),n=i.concat([[t.recovery,{}]]).map(([s,r])=>{for(let o in r)if(!Zf.includes(o))throw Error("Unknown channel "+o);return[s<0?s:+(s/t.recovery).toFixed(6),...e.map(o=>+(r[o]||0).toFixed(5))]});if(n.some(([s],r)=>!Number.isFinite(s)||r&&s<=n[r-1][0])||!n.some(([s])=>s===0))throw Error("Check keys for "+t.name);return{wind:t.wind,recovery:t.recovery,active:e,rows:n}}var ie=(i,t,e,n)=>({draw:i,release:t,echo:e,rest:n}),yx={stapler:[ie({lBend:.25,sway:-.1,look:.23},{lTurn:.21,fire:.16},{prop:.17,spring:1,drive:-.08},{rBend:.56,left:.45,prop:-.25,spring:-.34,look:-.33}),ie({rBend:.46,prop:.65,gaze:.36},{rTurn:-.48,spread:.26},{spring:-.66,roll:-.14},{right:.47,twist:-.36,step:-.24,lean:.35,fire:.3}),ie({lTurn:-.71,sway:-.16,gaze:.27},{rTurn:-.6,toolRoll:.58},{lTurn:.47,spring:.66,look:.25},{left:.31,lBend:.81,sway:.13,twist:-.45,lean:.21}),ie({sway:.12,lift:.32,look:-.41},{lTurn:-.25,rTurn:.25},{spread:.34,spring:-.55},{step:.44,fire:.49,down:.29,left:.48,rBend:.34,prop:-.19,lean:.37,spring:.43})],archer:[ie({lTurn:.22,rTurn:-.18,look:.32,spring:-1},{lBend:-.08,spring:1},{sway:.14,spring:-.44},{right:-.48,rBend:.69,twist:-.35,lift:.31,spring:.17}),ie({lBend:.42,spring:-.53},{rTurn:.42,lTurn:-.42,spring:.62},{lean:-.26,gaze:-.41},{lift:.51,twist:-.46,spread:.35,right:.44,look:.16}),ie({drive:-.15,spring:-.68,look:.29},{spring:.82,lTurn:-.31},{rBend:.52,roll:.14},{lean:.51,twist:-.31,step:.36,look:-.52,rTurn:.34}),ie({sway:-.2,gaze:.44,spring:-1.32},{spring:1,look:.31},{right:-.28,rTurn:.52,spring:-.56},{right:.57,rBend:.42,lift:.33,step:.41,twist:-.44,down:.26})],courier:[ie({sway:-.21,lBend:.45,gaze:.39},{spring:.73},{sway:.09,look:.27},{spring:-.41,twist:-.44,toolRoll:.38,drive:-.15,step:-.21}),ie({drive:-.18,spring:-.41},{gaze:-.23,spring:.94},{sway:-.17,spring:1.05},{look:.37,rBend:.47,toolRoll:-.48,twist:.7,step:.37,knee:.29}),ie({drive:-.07,look:.27},{},{},{step:.25,rBend:.48,look:.3,toolRoll:.33}),ie({sway:-.22,gaze:.53},{spring:.71},{lBend:.83,sway:-.14},{lean:.55,twist:-.62,down:.36,knee:.4,spring:-.71,rBend:.57,step:.38})],mechanic:[ie({lTurn:-.38,sway:-.16,look:.37},{spring:.9,rBend:.13},{sway:.21,toolRoll:-.34},{prop:.67,twist:-.29,rBend:.57,lBend:.29,spring:-.39}),ie({prop:.29,drive:-.21},{spring:1,look:.25},{rBend:.43,sway:.17},{right:.68,prop:.74,toolRoll:.68,lean:-.44,step:.62,spring:-.28}),ie({step:-.64,y:.28,lTurn:-.43,drive:-.16},{spring:1.2,down:.28},{sway:.16,prop:-.43},{lean:-.49,rBend:.41,toolRoll:.77,spread:.48,step:.38,spring:-.44}),ie({drive:-.23,look:.78},{lTurn:-.55},{rTurn:.45,spring:-.61},{lean:.53,knee:.37,step:.53,down:.37,twist:.67,right:.31,prop:-.33,spring:.54})],printer:[ie({sway:-.12,gaze:.25},{spring:1},{look:-.24},{lean:-.43,lift:.41,twist:-.31,look:.28,spring:-.49}),ie({drive:-.24,lift:.16,spring:-.61},{spring:1.12,look:.44},{sway:.14,gaze:-.38},{reach:.81,drive:.21,lean:.56,down:.52,step:.42,lift:-.19,spring:-.53}),ie({gaze:-.49,step:-.28},{roll:-.21,spring:1},{sway:-.21},{reach:.37,twist:.58,lift:.61,step:.22,gaze:-.37,spring:.32}),ie({gaze:.43,drive:-.17},{},{},{lift:.37,twist:.34,look:.37,spring:-.36})],lecturer:[ie({rBend:.35,spring:-.33},{spring:.8},{lTurn:-.37,sway:-.11},{pan:.38,lift:.32,twist:.28,spring:-.27}),ie({lTurn:-.56,rTurn:.42,drive:-.19},{spring:1,roll:.11},{rTurn:-.48,look:.47},{spread:.67,twist:-.32,left:.29,right:.31,lean:.36,lift:.24,spring:-.38}),ie({sway:.19,lBend:.52,gaze:-.48},{spring:-.81,rTurn:-.56},{sway:-.18,pan:-.24},{right:.59,pan:.62,twist:.42,roll:.16,spring:.62}),ie({drive:-.23,gaze:-.34,spring:-.79},{spring:1.22,look:.27},{lBend:.34,spring:-.46},{step:.19,left:.23,rBend:.29,lean:.22,spring:.32})],guardian:[ie({sway:-.19,open:.43,gaze:-.37},{drive:.08,spring:1},{open:.29},{pan:-.48,open:.57,twist:.44,step:-.31,spring:-.46}),ie({rBend:.47,lTurn:-.31},{spring:.67,roll:-.16},{sway:.15},{pan:-.84,open:.59,left:.45,lean:.46,step:.47,spring:-.38}),ie({lBend:.47,rBend:.32,gaze:.58},{spring:-.63},{pan:.49,spring:.83},{twist:-.55,spread:.67,open:.21,knee:.29,right:.31,spring:-.42}),ie({drive:-.22,look:.71},{spring:.51},{rBend:.49,lTurn:-.42},{step:.49,down:.57,pan:.44,knee:.41,lean:.55,open:.87,spring:-.71})],custodian:[ie({sway:-.16,gaze:.53},{spring:.86},{rTurn:-.31},{twist:-.39,right:.49,pan:-.38,spring:-.42}),ie({sway:-.21,gaze:.56},{rTurn:-.47,spring:.76},{drive:.16,spring:1},{pan:-.38,twist:-.52,prop:.34,lBend:.28,spring:-.32}),ie({rBend:.46,gaze:-.47},{spring:.51},{roll:-.13},{right:.44,plow:.62,twist:.33,pan:.43,lean:-.4,spring:-.64}),ie({look:.58,lTurn:-.41},{spring:1.04},{sway:.13,rBend:.41},{plow:.64,down:.38,lean:.51,left:.47,look:.27,roll:-.12,spring:-.42})],barista:[ie({sway:-.18,lTurn:-.31,gaze:.47},{spring:.93,rTurn:.35},{step:.13},{spread:.36,twist:-.48,toolRoll:-.46,rBend:.47,spring:-.54}),ie({look:-.46,rTurn:.64},{spring:1,spread:.29},{rBend:.43},{left:.58,lean:.43,rBend:.54,step:.39,prop:.61,spring:-.37}),ie({drive:-.17,rTurn:-.57,lTurn:.57},{spring:1.15,look:.36},{sway:.14},{rBend:.52,lBend:.52,spread:-.19,down:.37,reach:.42,spring:-.43}),ie({sway:-.16,gaze:.54},{spring:.86},{rTurn:-.24},{roll:-.19,left:.29,right:.28,knee:.41,spring:-.64})],broadcaster:[ie({drive:-.19,gaze:.38},{spring:.75},{lTurn:-.57},{right:.36,lBend:.52,boost:.44,twist:-.37,spring:-.28}),ie({rTurn:.54,step:-.22},{spring:.89,lTurn:-.39},{sway:.16},{spread:.56,lean:.33,boost:.43,twist:-.61,left:.47,spring:-.36}),ie({lBend:.57,rBend:.62,down:.27},{spring:-.81,look:.26},{y:.1,twist:.22},{boost:.65,left:.39,right:.54,step:.32,clean:.31,spring:.65}),ie({lean:-.42,drive:-.18},{spring:1,look:.41},{sway:.13},{spread:.96,y:.19,left:.4,right:.47,boost:.61,clean:.69,spring:-.65})]},bx=new Set(["sway","roll","gaze","twist","pan","toolRoll"]);function nh(i,t,e,n,s=1,r=!1){let o=yx[i][t],a=(m,_,g=1)=>{let p={...m};for(let[b,M]of Object.entries(_))p[b]=(p[b]||0)+M*g*(bx.has(b)?s:1);return p},l=e.map(([m,_])=>[m,{..._}]),c=l.findIndex(([m])=>m===0),h=(m,_,g)=>l[m][1]=a(l[m][1],_,g);if(h(c-1,o.draw),h(c,o.release),h(c+1,o.echo),c>1&&h(c-2,{gaze:(o.draw.gaze||.24)*.97,sway:(o.draw.sway||0)*.77}),!(i==="courier"&&t===2||i==="printer"&&t===3))if(r&&i==="archer")for(let[m,_]of l)m>0&&m<.15&&(_.spring=In.nock.some(g=>Math.abs(g/At-m)<1e-6)?.86:-.51);else{let m=t===3&&["courier","mechanic","guardian"].includes(i)||r&&(i==="custodian"&&t===2||!t&&["guardian","barista"].includes(i)),_=m?c+3:c,[g]=l[_],p=l[_+1][0]-g;if(m&&h(_,{spring:1.23,gaze:.2,roll:.085}),p>.054){let b=ur(l[_][1],.98);m&&(b.down+=.08),l.splice(_+1,0,_t(g+Math.min(1.05/At,.43*p),b))}}let[u,d]=l.at(-1),f=n.recovery-u;if(f>2.5/At){let m=a(ur(d,.29),o.rest,r?1.12:1);l.push(_t(u+f*.39,m)),f>7/At&&l.push(_t(u+f*.74,{...ur(m,.32),spring:-(m.spring||0)*.24,look:.086}))}return vx(l,n)}var Mx=Object.fromEntries(Object.entries(Ci).map(([i,t])=>[i,{ready:_x[i],accents:(xx[i]||[]).map((e,n)=>nh(i,n,e,n?t.skills[Ii[n-1]]:{...t.attack,recovery:i==="archer"?t.attack.recovery:19/At},1,!0)),tracks:[...[1,-1,1].map((e,n)=>nh(i,0,mx[i](e,n===2),t.attack,e)),...Ii.map((e,n)=>nh(i,n+1,ro[i][n],t.skills[e]))]}]));function wx(i,t,e=i.wind,n=i.recovery){let s={};if(t<0||t>=e+n)return s;let r=t<e?t/e-1:(t-e)/n,o=1,{active:a,rows:l}=i;for(;o<l.length-1&&r>l[o][0];)o++;let c=l[o-1],h=l[o],u=(r-c[0])/(h[0]-c[0]),d=h[0]===0?u*u*(1.93-.93*u):u*u*(3-2*u);for(let f=0;f<a.length;f++)s[a[f]]=c[f+1]+(h[f+1]-c[f+1])*d;return s}function ih(i,t,e=1){for(let n in t)i[n]+=e*t[n]}function $f(i,t,e,n,s,r,o,a,l,c){let h=Mx[e];i.spring=i.gaze=i.step=i.drive=i.sway=0,i.left=i.right=0,ih(i,h.ready);let u=s&&s.slot>=0&&s.slot<=3,d=u?s.slot?s.slot+2:Math.max(0,(s.combo||1)-1):-1,f=s?.accent&&h.accents[s.slot]||h.tracks[d],m=u?n-s.start/30:99,_=u?(s.until-s.start)/30:0,g=u?s.recovery/30:0,p=f?wx(f,m,_,g):{},b=u?s.start:-1;t.clip!==b&&(t.outgoing=t.offsets,t.clip=b,t.change=n);let M=(n-t.change)/(u?Math.min(.092,.48*_):.092);if(M>=0&&M<1&&t.outgoing&&n-t.performedAt<.1&&n>=t.performedAt){let y=(1-M)**2;for(let I in t.outgoing)p[I]=(p[I]||0)*(1-y)+t.outgoing[I]*y}if(t.performedAt=n,t.offsets=p,ih(i,p),Jf[c]&&ih(i,Jf[c]),e==="barista"&&r.spin){let y=(n-r.spin.start/30)*Math.PI*2,I=u&&s.slot!==3&&m>=0&&m<_+g?Math.min(1,m/.08,(_+g-m)/.16):0;i.spread-=I*.88,i.drive+=.17*I,i.yaw-=y,i.roll+=.093*Math.sin(y)}if(e==="lecturer"&&r.show){let y=Math.sin((n-r.show.start/At)*Math.PI*8);i.lean+=.16*y,i.spring+=.37*y,i.lift+=.07*y}e==="mechanic"&&(i.fill=o*.5),e==="barista"&&(i.prop+=.08*Math.sin(n*5)),e==="broadcaster"&&(i.y+=.05*Math.sin(9.1*n)),e==="lecturer"&&(i.pan+=.07*Math.sin(n*2.1)),e==="custodian"&&(i.lean-=.14*a,a=0),i.run=a,i.step*=1-a*.88,i.drive*=1-.63*a,i.lean+=.24*a,i.knee+=.1*a,i.down+=l?.22:0,i.roll+=.026*Math.sin(n*3)+(l?.17:0)}var sh=new Map;function jf(i){let t=new cn({vertexColors:!0});return t.customProgramCacheKey=()=>i?"ink-low-v3":"ink-v3",t.onBeforeCompile=e=>{e.vertexShader=`attribute float response; varying float finishId;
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
  #include <opaque_fragment>`)},t}var Sx=[jf(!1),jf(!0)],Kf=new Lt;function he(i,t=0,e=0,n=0){let s=new mn;return s.position.set(t,e,n),i.add(s),s}async function Tx({parts:i,data:t}){let e=atob(t),n=new Uint8Array(e.length);for(let l=0;l<e.length;l++)n[l]=e.charCodeAt(l);let s=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),r=new DataView(await new Response(s).arrayBuffer()),o={},a=0;for(let[l,c]of i){let h=new Float32Array(c*3),u=new Int8Array(c*3),d=new Float32Array(c*3),f=new Uint16Array(c*1.5),m=new Uint8Array(c);for(let g=0;g<c;g++,a+=13){m[g]=r.getUint8(a+12);for(let p=0;p<3;p++)h[3*g+p]=r.getInt16(a+2*p,!0)/1e4,u[3*g+p]=r.getInt8(a+6+p);if(Kf.setRGB(r.getUint8(a+9)/255,r.getUint8(a+10)/255,r.getUint8(a+11)/255,Xe),Kf.toArray(d,g*3),g%4===0){let p=1.5*g;f[p]=g,f[p+1]=g+1,f[p+2]=g+2,f[p+3]=g,f[p+4]=g+2,f[p+5]=g+3}}let _=new En;_.setAttribute("position",new ke(h,3)),_.setAttribute("normal",new ke(u,3,!0)),_.setAttribute("color",new ke(d,3)),_.setAttribute("response",new ke(m,1,!0)),_.setIndex(new ke(f,1)),_.computeBoundingSphere(),o[l]=_}if(a!==r.byteLength)throw Error("Incorrect mesh byte count");return o}async function fr(i,t=!1){let e=i+(t?"-light":"");sh.has(e)||sh.set(e,Tx((t?globalThis.O99_LIGHT:globalThis.O99_MESH)[i]));let n=await sh.get(e),s=new mn,r=he(s),o=he(r),a={},l=i==="printer",{anchors:c}=(t?globalThis.O99_LIGHT:globalThis.O99_MESH)[i];function h(E,D){a[E]=he(a[D],...c[E].map((U,N)=>U-c[D][N]))}a.Torso=he(o,...c.Torso),a.Head=he(o,...c.Head),n.Face&&(a.Face=he(a.Head)),l&&(a.Press=he(o,...c.Press));for(let E of["L","R"]){let D="Arm"+E,U="Leg"+E;a[D]=he(o,...c[D]),a["Forearm"+E]=he(a[D],0,c["Forearm"+E][1]-c[D][1]),a[U]=he(o,...c[U]),a["Knee"+E]=he(a[U],0,c["Knee"+E][1]-c[U][1])}if(a.Prop=he(a.ForearmR,0,-.249,-.3),i==="lecturer"&&(a.Lens=he(a.Torso,.841,.42,.075),a.StandL=he(a.Lens,-.12,-.18,-.68),a.StandR=he(a.Lens,.12,-.18,-.68)),i==="courier")for(let E=0;E<3;E++)h("Tail"+E,"Torso");i==="custodian"&&(a.Skiff=he(o),a.Baffle=he(a.ForearmL,0,.051,-.3));for(let E of["Archive","Ribbon","Saucer"])n[E]&&(a[E]=he(a.ForearmL,0,.301));if(i==="printer"&&h("Slip","Torso"),i==="lecturer"&&(a.Reel=he(a.Lens,.24,.5,.3),a.Pointer=he(a.ForearmL,0,-.2,-.29)),i==="stapler"&&(a.Lever=he(a.Prop,0,.084,.035),h("Feeder","Torso")),i==="courier"&&h("Roll","Torso"),i==="mechanic"){a.Glove=he(a.ForearmR,.065,0,-.04),h("Boiler","Torso");for(let E=0;E<3;E++)h("Valve"+E,"Boiler")}i==="broadcaster"&&(a.Headset=he(a.Head),a.Horn=he(a.Torso,.611,.69,.252)),i==="guardian"&&(a.FileL=he(a.Torso,-.653,.33,.139),a.FileR=he(a.Torso,.653,.33,.139)),i==="custodian"&&(a.TrackL=he(a.Skiff,-.811,.29,0),a.TrackR=he(a.Skiff,.811,.29,0),a.MopWing=he(a.Skiff,0,.359,-.724)),l&&(a.Writ=he(a.Head,0,.395,.24)),i==="lecturer"&&(a.Orrery=he(a.Head,0,.316,.04)),i==="stapler"&&h("Strip","Torso"),i==="archer"&&h("Fletch","Torso"),i==="courier"&&h("Scarf","Torso"),i==="mechanic"&&h("Gauge","Torso"),i==="barista"&&h("SteamPot","Torso"),i==="broadcaster"&&(a.Signal=he(a.Head,-.307,.076,.008)),i==="guardian"&&(a.Index=he(a.Torso,0,.68,.39)),i==="custodian"&&(a.Brush=he(a.Skiff,0,.236,-.951));for(let[E,D]of Object.entries(n)){if(!a[E])throw Error("Missing pivot "+E);let U=new Ye(D,Sx[+t]);U.name=E,U.castShadow=!t,U.receiveShadow=!t,a[E].add(U)}let u={mechanic:.142,broadcaster:.016,guardian:-.075,stapler:-.073,courier:-.068,custodian:0,barista:.017,archer:-.024}[i]??-.125,d={mechanic:.2,broadcaster:.125,courier:.09,barista:.065}[i]??0,f=i==="custodian",m=i==="mechanic",_=i==="stapler",g=E=>new q(...c[E]).sub(a.Torso.position),p=g("Head"),b=g("ArmL"),M=g("ArmR"),y={courier:.133,archer:.041,stapler:.077,mechanic:.081,lecturer:-.044,broadcaster:-.021,guardian:.045}[i]??0,I={courier:.186,archer:.115,stapler:.08,mechanic:.12,lecturer:.06,broadcaster:-.084,guardian:.047,barista:.002}[i]??0,x={courier:.055,archer:.055,stapler:.077,mechanic:.108,lecturer:.031,broadcaster:.061,guardian:.103,barista:.071,printer:.073}[i]??.055,v=Math.sin,R=Math.cos,w=new q,T=new q;function F(E,D){a[E].position.copy(D).applyQuaternion(a.Torso.quaternion).add(a.Torso.position)}function k(E,D){let U=_c.clamp(E.lift,-.45,1.4),N=.39-.31*E.reach+.13*U,L=1.025+.85*U+.36*E.reach+.021*D,O=L+N;a.ArmL.rotation.set(L,0,0),a.ArmR.rotation.copy(a.ArmL.rotation),a.ForearmL.rotation.x=a.ForearmR.rotation.x=N,T.set(0,-.301*R(L)-.251*R(O)+.043*v(O),-.301*v(L)-.251*v(O)-.043*R(O)),a.Press.rotation.set(U*.34,E.twist*.62,.012*D),w.set(0,-.192,-.483).applyQuaternion(a.Press.quaternion),a.Press.position.lerpVectors(a.ArmL.position,a.ArmR.position,.5).add(T).sub(w)}function B(E,D){let U=E.spring||0,N=E.gaze||0,L=v(D*3),O=v(D*13)*E.run,W=E.spread;s.position.set(E.x,E.y,E.z),s.rotation.y=E.yaw,s.scale.setScalar(E.size),r.position.set(E.sway||0,.02+.014*L+.055*Math.abs(O)-E.down*.19,-(E.drive||0)),r.rotation.set(E.lean*.18,E.twist*.35,E.roll);let Y=E.flat?0:1,et=E.impactX??0,dt=E.impactZ??0,vt=Math.hypot(et,dt),Mt=.124*et+.065*dt;a.Torso.rotation.set(E.lean*.23+y*Y+.119*dt,E.twist*.65+Mt,.03*O-.145*et),F("Head",p),F("ArmL",b),F("ArmR",M),a.Head.rotation.set(.02*L-E.look*.27-E.lean*.18-.066*dt,-E.twist*.3+.025*v(3.4*D)+N-.45*Mt,.02*L-.22*E.roll+.067*et),a.ArmL.rotation.set(E.left-.31*O+.092*vt,E.lTurn,-W-.035*L-.052*et),a.ArmR.rotation.set(E.right+.31*O+.061*vt,E.rTurn,W+d+.035*L-.052*et),a.ForearmL.rotation.x=E.lBend+.114*vt,a.ForearmR.rotation.x=E.rBend+.053*vt;let X=m?-.63+.25*Math.sin(E.right-.55):i==="broadcaster"?-.22:0;if(a.Prop.rotation.set(-E.right-E.rBend+E.prop-(_?.068:0),0,E.toolRoll+X),a.Prop.position.set(0,0,u).applyQuaternion(a.Prop.quaternion),a.Prop.position.y-=.255,a.Prop.position.z-=.043,f)for(let at of["L","R"])a["Leg"+at].position.y=.772,a["Leg"+at].scale.y=.74;let j=Y*I*(1-Math.min(1,Math.abs(E.run)))+(E.step||0);a.LegL.rotation.set(.77*O+E.knee*.63+j,.42*j,-x-.18*E.down),a.LegR.rotation.set(-.77*O+E.knee*.96-j,-.68*j,x+.18*E.down),a.KneeL.rotation.x=-Math.max(0,-O)*.93-E.knee*.9,a.KneeR.rotation.x=-Math.max(0,O)*.93-E.knee*1.16;let Q=v(D*4.8);if(a.Writ&&a.Writ.rotation.set(.1*Q-.46*E.lift+.21*E.down+.29*U,.16*E.twist,.118*L),a.Orrery&&a.Orrery.rotation.set(-.08,D*.653+E.lift+.89*E.pan,.21+.1*L),a.Strip&&a.Strip.rotation.set(.044*Q+.31*E.fire-.43*U,.1*L,-.08*O),a.Fletch&&a.Fletch.rotation.set(.13+.19*O+.39*E.knee,.36*L-.62*E.twist+.36*U,-.1*Q),a.Scarf&&a.Scarf.rotation.set(.14+.19*Q-.45*E.run-.48*U,.26*O-.19*E.twist,.16*Q),a.Gauge&&(a.Gauge.rotation.x=.076-D*3.7-E.prop*1.3-1.31*E.twist+1.27*U),a.SteamPot&&a.SteamPot.rotation.set(.07*Q+.25*E.down-.31*U,-.47*E.twist,.05*Q+.13*O),a.Signal&&a.Signal.rotation.set(-.1*Q-.23*E.clean,.19*O,.079*Q+.22*E.boost-.31*U),a.Index&&(a.Index.rotation.x=.18+.26*E.open+.4*U,a.Index.position.y=.61+.19*E.open+.034*L+.09*U),a.Brush&&(a.Brush.rotation.x=D*5.1+4.97*E.plow),a.Press&&!E.flat&&k(E,L),a.Lens&&(a.Lens.position.y=.42+.038*L+.18*E.lift,a.Lens.rotation.set(E.prop,E.pan,0),a.StandL.rotation.z=-.23-.4*E.lift,a.StandR.rotation.z=.23+.4*E.lift),a.Ribbon&&(a.Ribbon.rotation.set(-E.left-E.lBend+.1,0,.1+.24*E.lift-.39*U),a.Ribbon.position.y=.24+.24*E.lift,a.Ribbon.position.z=-.226-.184*E.lift+.14*U),a.Saucer&&(a.Saucer.rotation.set(-E.left-E.lBend,0,W),a.Saucer.position.set(-.147,.337,-.06)),a.Archive&&a.Archive.rotation.set(-E.left-E.lBend,E.pan,W),a.Baffle&&a.Baffle.rotation.set(-E.left-E.lBend,E.pan,W),a.Skiff&&(a.Skiff.rotation.y=E.pan,a.Skiff.position.y=-(.02+.014*L-.06*E.down)),a.Slip&&(a.Slip.rotation.z=-.21*E.lift+.08*E.twist+.42*U),a.Reel&&(a.Reel.rotation.x=D*1.58+1.99*E.lift+1.46*U,a.Pointer.rotation.x=-E.left-.09+E.lift*.18),a.Lever&&(a.Lever.rotation.x=.27*(1-E.fire),a.Feeder.rotation.x=.11+.13*E.fire+.35*U),a.Roll&&(a.Roll.rotation.x=.38*E.run+.16*E.twist),a.Boiler)for(let at=0;at<3;at++)a["Valve"+at].position.y=.35+.22*Math.max(0,Math.min(1,E.fill-at));if(a.Headset&&(a.Headset.position.y=E.clean*.31,a.Headset.rotation.z=-.21*E.clean,a.Horn.rotation.y=E.boost*.51+.09,a.Horn.position.x=.722+.19*E.boost,a.Horn.position.z=.29-.84*E.boost),a.FileL)for(let at of[-1,1]){let Et=at<0?a.FileL:a.FileR;Et.position.x=at*(.615+.33*E.open),Et.position.z=.19-.37*E.open,Et.rotation.y=-at*(.13+.79*E.open+.24*U)}if(a.TrackL&&(a.MopWing.position.z=-.712-.55*E.plow-.21*U,a.MopWing.scale.x=1+.62*E.plow),a.Tail0)for(let at=0;at<3;at++)a["Tail"+at].rotation.y=.11*v(D*7-at*.6)-.2*E.twist-.18*U*(at+1),a["Tail"+at].position.y=-.08-at*.12+E.run*at*.06+.055*v(5*D-at*.48)}return{id:i,root:s,pose:B,light:t}}function ul(){return{x:-3.75,y:.02,z:.36,yaw:-2.26,size:1.16,look:0,gaze:0,spring:0,lean:0,twist:0,roll:0,down:0,knee:0,run:0,left:.24,right:.46,spread:.06,lTurn:0,rTurn:0,lBend:.05,rBend:.07,prop:0,toolRoll:0,pan:0,lift:0,reach:0,fire:0,fill:0,clean:0,boost:0,open:0,plow:0}}var ah=Math.abs,Qi=1e-6,Qf=(i,t)=>ne(i.x-t.x,i.z-t.z),rh=(i,t,e)=>ne(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function Ex(i,t=4){let e=il(i,t);return{...e,health:e.hp,mr:e.magicResist}}var fl={w:11.8,h:6.8};function td(i,t,e,n,s,r){let o=0,a=1;for(let[l,c,h,u]of[[e,n,i.x,t.x-i.x],[s,r,i.z,t.z-i.z]])if(ah(u)<Qi){if(h<l||h>c)return 1/0}else{let d=(l-h)/u,f=(c-h)/u;if(o=Math.max(o,Math.min(d,f)),a=Math.min(a,Math.max(d,f)),o>a)return 1/0}return o}function Ax(i,t){return Math.hypot(Math.max(0,ah(i.x-t.x)-t.w*.5),Math.max(0,ah(i.z-t.z)-t.h*.5))}var Rx=(i,t,e,n)=>({x:i,z:t,w:e,h:n}),Cx=["\u666E\u653B","\u4E00\u6280\u80FD","\u4E8C\u6280\u80FD","\u5927\u62DB","\u901A\u7528"],oo=i=>i.side==="ally",li=i=>i.kind==="hero",ze=i=>i&&i.hp>0,oh=(i,t)=>["root","stun","silence","slow"].some(e=>i[e]>t),lh={printer:["\u4E94\u679A\u8FFD\u5370","\u6302\u53F7 \u2192 \u7EC8\u5BA1 \u2192 \u63A8\u5370","\u627E\u4E00\u4F4D\u843D\u5355\u7684\u5BF9\u624B\u3002\u4EBA\u8D8A\u5C11\uFF0C\u98DE\u7AE0\u8D8A\u96C6\u4E2D\u3002","\u4E94\u5370"],lecturer:["\u8F6C\u5411\u8FFD\u5149","\u7247\u76D8 \u2192 \u805A\u7126 \u2192 \u9AD8\u4EAE\u653E\u6620","\u653E\u6620\u65F6\u79FB\u52A8\u6447\u6746\u8F6C\u5411\uFF0C\u76FE\u7834\u540E\u4F1A\u88AB\u6253\u65AD\uFF0C\u518D\u6309\u5927\u62DB\u505C\u673A\u3002","\u653E\u6620"],stapler:["\u67B6\u53F0\u6362\u9776","\u5939\u96F7 \u2192 \u67B6\u53F0 \u2192 \u9009\u4EBA\u666E\u653B \u2192 \u5FEB\u62C6","\u6362\u4E00\u4E2A\u76EE\u6807\uFF0C\u89C2\u5BDF\u70AE\u5F39\u843D\u5730\u7684\u8303\u56F4\u3002\u5927\u62DB\u5347\u7EA7\u540E\u4ECE\u516D\u53D1\u589E\u52A0\u5230\u516B\u53D1\u3002","\u91CD\u70AE"],archer:["\u4E09\u5F26\u9F50\u53D1","\u666E\u653B\u4E09\u6B21 \u2192 \u5206\u5C04 \u2192 \u666E\u653B \u2192 \u98DE\u68AD","\u6EE1\u5F26\u540E\u518D\u5206\u5C04\uFF0C\u4E09\u8DEF\u90FD\u53EF\u8FDE\u53D1\u3002","\u4E09\u8FDE"],courier:["\u843D\u5730\u4E94\u523A","\u7784\u51C6\u4E2D\u5FC3\u7A7A\u6295 \u2192 \u4E94\u523A \u2192 \u95EA\u9001\u8FFD\u51FB","\u6B63\u5BF9\u654C\u4EBA\u843D\u5730\uFF0C\u8FDE\u523A\u4E94\u6B21\uFF0C\u8840\u91CF\u6362\u6863\u65F6\u591A\u4E00\u6B21\u95EA\u9001\u3002","\u4E94\u523A"],mechanic:["\u9006\u538B\u7834\u62C6","\u53D7\u63A7\u65F6\u8D85\u9891 \u2192 \u8DC3\u7838 \u2192 \u8DFA\u5730 \u2192 \u666E\u653B","\u89E3\u6389\u786C\u63A7\u53E0\u4E24\u5C42\u9006\u538B\u3002\u8DFA\u5730\u8981\u8E29\u4E2D\u4EBA\u624D\u6709\u6EE1\u989D\u653B\u901F\u3002","\u8FC7\u8F7D"],barista:["\u8DC3\u7838\u5F00\u56E2","\u5F00\u76FE \u2192 \u666E\u653B\u8DF3\u7838 \u2192 \u5939\u51FB \u2192 \u5F00\u8F6C","\u8D34\u8EAB\u65F6\u5939\u4F4F\u5BF9\u624B\uFF0C\u65CB\u8F6C\u65F6\u4ECD\u53EF\u4EE5\u51FA\u62DB\u3002","\u5939\u51FB"],broadcaster:["\u6551\u573A\u5408\u62CD","\u7B49\u642D\u6863\u88AB\u63A7 \u2192 \u5168\u53F0\u9759\u9ED8 \u2192 \u98DE\u7247 \u2192 \u5408\u62CD","\u7AD9\u5728\u642D\u6863\u516D\u683C\u5185\u6551\u573A\u3002\u9759\u97F3\u7ED3\u675F\u65F6\u4F1A\u81EA\u52A8\u518D\u62CD\u4E00\u6B21\u3002","\u6551\u573A"],guardian:["\u8DF3\u7838\u5C01\u53E3","\u4E0A\u95E8\u50AC\u529E \u2192 \u666E\u653B\u8DF3\u7838 \u2192 \u67DC\u95E8 \u2192 \u88C1\u51B3","\u52A0\u901F\u540E\u8BB0\u5F97\u666E\u653B\uFF0C\u6C89\u9ED8\u6765\u81EA\u4E0B\u4E00\u6B21\u8DF3\u7838\u3002","\u6C89\u9ED8"],custodian:["\u51B2\u9635\u63A8\u4EBA","\u8DD1\u6EE1\u84C4\u52BF \u2192 \u8F66\u961F \u2192 \u518D\u8DD1\u52A8 \u2192 \u6EDA\u5237","\u8DD1\u6EE1\u7EA6 24.24 \u683C\uFF0C\u5C0F\u821E\u53F0\u5165\u573A\u5DF2\u8DD1 15.24 \u683C\u3002\u5F00\u5927\u540E\u53EA\u9700\u8DD1\u56DB\u5206\u4E4B\u4E00\u7684\u8DDD\u79BB\u5C31\u80FD\u518D\u6B21\u51B2\u950B\u3002","\u51B2\u950B"]};function ed(i,t,e,n,s,r=1,o="hero"){let a=s.health;return{id:i,side:t,kind:o,x:e,z:n,home:ne(e,n),d:ne(t==="ally"?1:-1,0),velocity:ne(0,0),max:a,hp:a*r,stats:s,hit:-10,stride:0,died:-1e3,attackT:0,root:0,stun:0,silence:0,slow:0,rate:0,immune:0,lastStop:-99,born:0,shield:0,shieldEnd:0,cleanUntil:0,haste:0,perks:{}}}function Ix(){return{hurt:0,restored:0,blocked:0,knocks:0,moves:0,controls:0,acts:[0,0,0,0,0],events:0,badges:[],used:new Set,landed:new Set,damageBy:{},received:0,finished:!1}}var dr=class i extends sl{constructor(t,{mobileEnemy:e=!1,assist:n=!1,emit:s=()=>{}}={}){super(),this.id=t,this.h=globalThis.O99_ROSTER.heroes[t],this.t=0,this.mobileEnemy=e,this.assist=n,this.emit=s;let r=Ex,o=this.p=ed(0,"ally",-4,0,r(t),t==="mechanic"?.82:t==="custodian"?.74:1);this.everyone=[o],this.allies=[o],this.foes=[],this.walls=[];let a=(u,d,f,m=1,_="hero")=>{let g=_==="camp"?{health:650*Bn,armor:.08*Kr,mr:.08*Kr,attack:35*Bn,interval:1.1,range:2.8,speed:0}:r("stapler"),p=ed(this.everyone.length,u,d,f,g,m,_);return this.everyone.push(p),(u==="ally"?this.allies:this.foes).push(p),p},l=(u,d,f)=>a("bot",u,d,f),c=(u,d,f)=>a("ally",u,d,f),h=(...u)=>this.walls.push(Rx(...u));switch(t){case"printer":l(-.22,0,.8),l(5.18,-2.84),h(2.61,-2.26,.92,3);break;case"lecturer":l(.74,0),l(2.82,-1.81),l(4.62,2.33);break;case"stapler":l(1.4,0),l(4.09,.22),l(6.84,-.65);break;case"archer":l(2.32,0),l(2.61,2.14),l(4.14,-2.76),h(6.71,-2,.8,4);break;case"courier":o.x=-5,l(1.74,0),l(6.78,-2.13),a("bot",-4.87,-3.63,.8,"camp"),h(3.57,-3.66,2.92,.89);break;case"mechanic":o.x=-5.35,l(.18,.01),l(3.18,2.96),a("bot",-5.39,4.7,1,"camp");break;case"barista":o.x=-4.6,l(-.74,0),l(.32,.87),l(4.56,-.3);break;case"broadcaster":o.x=-4.93,c(-2.4,1.38,.54),l(-2.1,0),l(1.62,-2.42);break;case"guardian":o.x=-5.73,l(-.49,0),l(1.1,-2.11),l(.76,2.12);break;case"custodian":o.x=-10.26,l(2.26,.34),l(1.58,-2.58);break}o.level=4,o.skillRanks=Ef(o.level),o.art=t,o.home=Ct(o),this.mana=o.stats.mana,this.ready=[0,0,0,0,0],this.timer=[],this.serial=0,this.marks={},this.gauge=0,this.meter=0,this.stockTime=0,this.lastStrike=-100,this.aura=[],this.stats=Ix(),this.dir=ne(0,0),this.goal=null,this.held=!1,this.aim=null,this.selected=null,this.active=null,this.note="",this.noteEnd=0,this.ended=!1,this.botNext=0,this.started=!1,this.startT=0,this.nextShot=0,new.target===i&&t==="custodian"&&this.runIn(nl-9)}runIn(t){this.meter=0;for(let e=t;e>0;e-=.25){let n=ne(this.p.x-e,this.p.z);this.buildMomentum(n,ne(n.x+Math.min(.25,e),n.z))}}get actor(){return this.id}entity(t){return this.everyone[t]}nearWall(t,e){return this.walls.some(n=>Ax(t,n)<e)}get seconds(){return(this.t-this.startT)/At}get live(){return this.foes.filter(ze)}get task(){return lh[this.id]}info(t,e=1.25){this.note=t,this.noteEnd=this.t+qt(e)}win(t){this.stats.badges.includes(t)||this.stats.badges.push(t),t===this.task[3]&&!this.stats.finished&&(this.stats.finished=!0,this.info("\u5B8C\u6210 \xB7 "+this.task[0],2),this.fx("win",.9,{a:Ct(this.p)}))}sound(t,e=this.p,n=.84,s=1){this.emit({name:t,volume:n,pitch:s,x:e.x,z:e.z,t:this.t})}flightId(t,e){return[this.p.id,this.t,t,e||0].join("/")}intercept(t){let e=(this.world||this).aura,n=e.findIndex(s=>s.flight===t&&s.to>this.t);n!==-1&&e.splice(n,1)}fx(t,e,n={}){let s={type:t,from:this.t,to:this.t+qt(e),...n};return this.aura.push(s),this.stats.events++,s}float(t,e,n="bonus"){this.fx("text",.86,{a:Ct(t),target:t.id,text:e,kind:n})}after(t,e,n=null,s=this.t){let r=s+qt(t);if(r<=this.t)return e();this.timer.push({n:r,actor:n,fn:e,id:this.serial++})}getCast(t){if(t===4)return this.jungle?{name:"\u60E9\u6212",cost:0,cd:75,wind:0}:{name:"\u95EA\u73B0",cost:0,cd:300,wind:0};let e=super.getCast(t);return t?{...this.h.skills[t],...e,cd:e.cd*(1-this.self.haste)}:e}start(){this.started||(this.started=!0,this.startT=this.t,this.botNext=this.t+qt(this.id==="broadcaster"?1.42:this.id==="custodian"?1.83:.56),this.nextShot=this.t+qt(1.11))}free(t,e,n=0){return this.walls.every(s=>!Number.isFinite(td(t,e,s.x-s.w*.5-n,s.x+s.w*.5+n,s.z-s.h*.5-n,s.z+s.h*.5+n)))}visible(t,e){return!!(t&&e&&this.free(t,e))}limit(t,e,n=.56,s=!1){let r=zn(e.x,-fl.w+n,fl.w-n),o=zn(e.z,-fl.h+n,fl.h-n),a=ne(r,o);if(s)return this.free(a,a,n)?a:null;let l=1;for(let c of this.walls){let h=td(t,a,c.x-c.w/2-n,c.x+c.w/2+n,c.z-c.h/2-n,c.z+c.h/2+n);h<1/0&&(l=Math.min(l,Math.max(0,h-11e-5)))}return rh(t,a,l)}closest(t,e,n=1/0,s="distance"){return e.filter(r=>ze(r)&&Tt(t,r)<=n+Qi&&this.visible(t,r)).sort((r,o)=>(s==="life"?r.hp/r.max-o.hp/o.max:s==="status"?Number(oh(o,this.t))-Number(oh(r,this.t)):0)||Tt(r,t)-Tt(o,t)||r.id-o.id)[0]}auto(t=this.live,e=1/0){return this.selected&&ze(this.selected)&&t.includes(this.selected)&&this.visible(this.p,this.selected)&&Tt(this.p,this.selected)<=e+Qi?this.selected:this.closest(this.p,t,e)}canWalk(t){return t.root<=this.t&&t.stun<=this.t&&!t.motion&&ze(t)}status(t){if(!ze(t))return"\u5012\u4E0B";if(t.stun>this.t)return"\u7729\u6655";if(t.motion?.forced)return"\u63A8\u79FB";if(t.root>this.t)return"\u5B9A\u8EAB";if(t.silence>this.t)return"\u6C89\u9ED8";if(t.slow>this.t)return"\u51CF\u901F";if(Qc(t,this.t))return"\u514D\u63A7";if(t.perks?.volt>this.t)return"\u611F\u7535";if(t.perks?.file>this.t)return"\u50AC\u529E";if(t.perks?.plate>this.t)return"\u7834\u7532";if(t.perks?.ink>this.t)return"\u6E17\u900F \xD7"+t.perks.inkN;let e=Kc(t.perks,this.t);return e?"\u70ED\u91CF \xD7"+e:t.shieldEnd>this.t&&t.shield>0?"\u62A4\u76FE":t.immune>this.t?"\u4FDD\u62A4":""}cancel(t,e="\u6253\u65AD",n="stun"){t===this.p&&(this.buffer=null,this.active&&this.active.slot===0&&["stun","forced"].includes(n)&&(this.ready[0]=this.t),this.active&&(n==="stun"||n==="forced"||n==="silence"&&this.active.slot>0||n==="root"&&this.active.moves)&&(this.recent=null,this.active=null,this.info(e),this.fx("deny",.31,{a:Ct(t)})),(n==="stun"||n==="silence"||n==="forced")&&((this.marks.show||n==="forced"&&this.marks.belt)&&(this.stopMode(),this.info("\u52A8\u4F5C\u4E2D\u65AD")),this.id==="courier"&&(this.combat.beats=this.combat.beats.filter(s=>s.type!=="thrust"))))}lock(t,e,n,s=0){if(!ze(t))return 0;let r=this.t,o=r+qt(n);if(Qc(t,r))return 0;if(e==="slow")return t.rate=t.slow>r?Math.max(t.rate,s):s,t.slow=Math.max(t.slow,o),o-r;if(e!=="silence"){if(t.immune>r)return 0;r>=t.lastStop+qt(.35)&&(t.startStop=r,t.controlEnd=r+Math.max(qt(1.8),o-r));let a=t.controlEnd??t.startStop+qt(1.8);if(o=Math.min(a,o),o<=r)return 0;t.lastStop=Math.max(t.lastStop,o),o===a&&(t.protectAt=o)}return(e==="forced"||e==="stun"||e==="root")&&kf(t,a=>this.free(a,a,t.radius||.56)),e!=="forced"&&(t[e]=Math.max(o,t[e])),this.cancel(t,"\u884C\u52A8\u4E2D\u65AD",e),oo(t)||this.stats.controls++,o-r}harm(t,e,n="ad",s="\u666E\u653B",r=this.p){if(!ze(t)||e<=0)return 0;let{p:o,id:a,stats:l,marks:c,t:h}=this,u=Bf(t,n,n==="ap"?t.stats.mr:t.stats.armor,h),d=n==="true"?e:zf(t,e*Rf(u),h);if(t.kind==="camp"&&r===o&&this.jungle&&n!=="true"&&(d*=1.3),li(t)){let m=d,_=t.perks?.lamp>h&&t.perks.lampHp>0;if(d=Vf(t,d,h),_&&t.perks.lampHp<=0&&this.fx("lampBreak",.6,{a:Ct(t),d:Oe(t,r,t.d),style:"lecturer"}),t.shieldEnd>h&&t.shield>0){let g=Math.min(t.shield,d);t.shield-=g,d-=g}if(t===o&&(l.blocked+=m-d,l.received+=Math.min(d,t.hp)),d<=Qi)return this.fx("shield",.25,{a:Ct(t),d:t.d}),0}r===o&&!oo(t)&&(l.hurt+=Math.min(t.hp,d),l.damageBy[s]=(l.damageBy[s]||0)+d,l.landed.add(s));let f=Math.min(t.hp,d);if(t.hp=Math.max(0,t.hp-d),t.hit=h,Xf(t,r,h,f),this.float(t,(n==="ap"?"\u2727":"")+Math.round(d),oo(t)?"enemy":["\u7A7A\u6295\u52A0\u6025","\u6DB2\u538B\u7834\u62C6","\u6863\u6848\u88C1\u51B3","\u91CD\u578B\u88C5\u8BA2\u53F0"].includes(s)?"heavy":n),!ze(t)){if(this.fx("out",.65,{a:Ct(t)}),t.died=h,t.motion=null,oo(r)&&!oo(t)&&(l.knocks++,this.sound("cut",t,.42)),t===o)return this.end("\u672C\u8F6E\u5012\u4E0B"),f;this.selected===t&&(this.selected=null),t.perks={},t.shield=0}return f}heal(t,e){if(!ze(t))return 0;let n=th(t,e*(1+this.self.healing));return n<=0?0:(t.hp+=n,this.stats.restored+=n,this.fx("heal",.76,{a:Ct(t),target:t}),this.float(t,"+"+Math.round(n),"health"),n)}end(t){this.buffer=null,this.ended=!0,this.active=null,this.held=!1,this.dir=ne(0,0),this.goal=null,this.combat=jc(),this.timer.length=0;for(let e of this.everyone)e.motion=null,e.perks={},e.shield=0,e.cleanUntil=0;this.info(t+" \xB7 \u91CD\u7EC3\u53EF\u6062\u590D\u72B6\u6001",10)}splitPath(t,e,n,s=.56){return this.limit(t,nt(t,e,n),s)}divide(t,e,n,s,r=null,o=!0,a="",l=null,c=null){if(!ze(t))return;let h=c||nt(t,e,n),u=this.limit(t,h),d=Ct(t),f=Tt(h,u)>.01,m=qt(s),_=m;o&&(_=this.lock(t,"forced",s),!_)||(_<m&&Object.assign(u,rh(d,u,_/m)),t.motion={a:d,b:u,d:e,start:this.t,steps:_,crashed:f,forced:o,kind:a,along:l,final:r,seen:new Set})}moveUnit(t,e,n=!0){let s=Ct(t),r=Tt(s,e);if(r<=Qi){t.velocity=ne(0,0);return}t.velocity=Qf(e,t),Object.assign(t,e),n&&(t.stride=1,t===this.p&&(this.stats.moves+=r,this.buildMomentum(s,e)))}walk(t,e,n){let s=no(e),r=this.marks,o=1-(t.slow>this.t?t.rate:0);t.haste>this.t&&(o*=1.2),o*=Hf(t,this.t),t===this.p&&(o*=this.speedBonus(s),!this.active&&!r.belt&&!r.show&&(t.d=s));let a=n*o/At,l=nt(t,s,a),c=this.limit(t,l);if(Tt(t,c)<a*.97){let h=this.limit(t,ne(l.x,t.z)),u=this.limit(t,ne(t.x,l.z)),d=Tt(t,h)>Tt(t,u)?h:u;Tt(t,d)>Tt(t,c)&&Object.assign(c,d)}this.moveUnit(t,c)}progressMotion(t){let e=t.motion;if(!e||!ze(t))return;let n=zn((this.t-e.start)/e.steps,0,1),s=Ct(t),r=rh(e.a,e.b,n);this.moveUnit(t,r,!e.forced),e.effect?this.advanceSlide(t,s,e,n>=1):e.along&&e.along(t,s,e),t.motion===e&&n>=1&&(t.motion=null,e.final?.(t,e.crashed))}cooldown(t){return this.reCast(t)?0:Math.max(0,(this.ready[t]-this.t)/At)}aimInfo(t,e=null){let{p:n,id:s}=this,[r,o]=this.shape(t),a=r==="camp",l=a?this.foes.filter(u=>u.kind==="camp"):this.live,c=null,h="";if(r==="pick"&&(l=l.filter(u=>!this.structure(u)&&(s!=="guardian"||li(u)))),a||r==="aa"||r==="pick"){if(e?.target!=null){let u=this.entity(e.target);!ze(u)||!l.includes(u)||Tt(n,u)>o+Qi||!this.visible(n,u)?h="\u76EE\u6807\u8D85\u8DDD\u6216\u4E0D\u53EF\u9009":c=u}else e?c=l.filter(u=>ze(u)&&Tt(n,u)<=o+Qi&&this.visible(n,u)).sort((u,d)=>Tt(e,u)-Tt(e,d))[0]:r==="pick"?c=this.auto(l.filter(li),o)||this.auto(l,o):c=this.auto(l,o);!c&&!h&&(h=a?"\u9760\u8FD1\u91CE\u602A\u624D\u80FD\u60E9\u6212":"\u9700\u8981\u9760\u8FD1\u53EF\u89C1\u76EE\u6807")}else r!=="self"&&(c=this.auto(l.filter(li))||this.auto(l));return this.intent(t,e,c,h)}request(t,e,n=!1){let{id:s,t:r,p:o,marks:a}=this,l=f=>(n||this.info(f,.94),!1);if(!Number.isInteger(t)||t<0||t>4||this.ended||!ze(o))return!1;let c=$c(s,t);if((o.stun>r||o.motion?.forced)&&!c)return l("\u6682\u65F6\u65E0\u6CD5\u884C\u52A8");if(o.silence>r&&t>0&&!c)return l("\u6C89\u9ED8\u4E2D");if(t>0&&t<4&&!this.learned(t))return l("\u7B49\u7EA7\u4E0D\u8DB3");if(t===3&&a.show&&!this.reCast(t))return l("\u653E\u6620\u534A\u79D2\u540E\u53EF\u505C\u673A");if(t===3&&(a.belt||a.show))return this.stopMode(),this.held=!1,this.goal=null,!0;if(this.active||o.motion&&!(c&&o.motion.forced)||a.show||this.combat.lockUntil>r&&t!==4&&!(c&&oh(o,r))){let f=Math.max(this.active?.until||0,this.combat.lockUntil,o.motion?o.motion.start+o.motion.steps:0);return!n&&t>0&&t<4&&!a.show&&f>=r&&f<=r+(this.active?.slot===0?12:5)&&t!==this.active?.slot?(this.buffer={slot:t,aim:e&&{x:e.x,z:e.z,target:e.target},until:f+4},!0):l(a.show?"\u79FB\u52A8\u8F6C\u5411\uFF0C\u518D\u6309\u5927\u62DB\u505C\u673A":"\u7B49\u5F53\u524D\u52A8\u4F5C\u5B8C\u6210")}if(this.cooldown(t)>0)return l("\u8FD8\u9700 "+this.cooldown(t).toFixed(1)+" \u79D2");let h=this.aimInfo(t,e),u=this.getCast(t),d=h.rec;return h.reason?l(h.reason):(h.moves=h.type==="blink"||Jc(s,t),h.moves&&o.root>r&&!c&&h.type!=="self"?l("\u5B9A\u8EAB\u4E2D\uFF0C\u6682\u65F6\u4E0D\u80FD\u79FB\u52A8"):!d&&this.mana<u.cost?l("\u6CD5\u529B\u4E0D\u8DB3\uFF0C\u91CD\u7EC3\u53EF\u8865\u6EE1"):(this.buffer=null,this.start(),this.stats.acts[t]++,this.stats.used.add(Cx[t]),t>0&&(this.noteEnd=0,this.goal=null),t===4&&a.belt&&this.stopMode(),d||(this.mana-=u.cost,this.ready[t]=r+qt(this.assist&&t>0?Math.min(3.3,u.cd):u.cd)),this.prepare(h,u),o.d=h.d,this.recent=h,this.active=h,this.sound(Df(s,t,d),o,[.42,.72,.72,.91,.71][t],t===0?.93+.044*(this.stats.acts[t]%4):t===4?1.42:1),this.after((h.until-r)/At,()=>{this.active!==h||!ze(o)||(this.active=null,this.finish(h))},o),!0))}finish(t){let{p:e,id:n,t:s,marks:r}=this,{slot:o,target:a,b:l,name:c}=t;if(o===0)return!ze(a)||!this.visible(e,a)||Tt(e,a)>this.attackRange()+Qi?void 0:this.attack(e,a);if(o===4){this.jungle&&ze(a)?(this.harm(a,Tf(this.level),"true","\u60E9\u6212"),this.heal(e,100*Bn),this.fx("break",.32,{a:Ct(a),d:t.d})):this.jungle||(this.fx("flash",.37,{a:Ct(e),b:l}),this.moveUnit(e,l,!1),this.sound("bulb",l));return}return super.finish(t)}cleanup(){let{marks:t,p:e,id:n,t:s}=this;this.aura=this.aura.filter(r=>r.to>s);for(let r of this.everyone)r.protectAt===s&&(r.immune=s+qt(.75),r.protectAt=0),li(r)&&r.shieldEnd<=s&&(r.shield=0),r.stride=Math.max(0,r.stride-.2),r.velocity=ne(0,0);this.expire()}foeActs(){let{p:t,t:e,id:n,marks:s}=this;if(e>=this.botNext){let r=this.allies[1],o=this.foes.find(a=>li(a)&&ze(a));n==="broadcaster"&&o&&ze(r)?(this.lock(r,"stun",1.57),this.sound("lock",r,.92),this.fx("bind",.44,{a:Ct(o),b:Ct(r)}),this.info("\u642D\u6863\u88AB\u9501 \xB7 \u73B0\u5728\u89E3\u63A7",1.51),this.botNext=e+qt(7.7)):n==="mechanic"&&o?(this.lock(t,"slow",1.6,.34),this.botNext=e+qt(6)):n==="guardian"&&o?(o.stun<=e&&Tt(o,t)<=10&&this.visible(o,t)&&(this.fx("foe",.28,{a:Ct(o),b:Ct(t)}),this.sound("gear",o,.34,.78),this.after(.17,()=>this.harm(t,110*Bn,"ad","\u966A\u7EC3\u76F4\u51FB",o),o)),this.botNext=e+qt(.73)):this.botNext=e+qt(3)}if(e>=this.nextShot&&this.mobileEnemy){let r=this.closest(t,this.live.filter(li),10);if(r&&r.stun<=e){let o=this.closest(r,this.allies,10);o&&(this.fx("foe",.3,{a:Ct(r),b:Ct(o)}),this.after(.18,()=>this.harm(o,58*Bn,"ad","\u966A\u7EC3\u53CD\u51FB",r),r))}this.nextShot=e+qt(1.36)}for(let r of this.allies.slice(1)){if(!ze(r)||r.stun>e||r.attackT>e||r.motion)continue;let o=this.closest(r,this.live,10);o&&(r.attackT=e+qt(1.31),r.d=Oe(r,o),this.after(.16,()=>{ze(o)&&r.stun<=this.t&&this.visible(r,o)&&Tt(r,o)<=10&&this.attack(r,o)},r))}for(let r of this.live.filter(o=>o.kind==="camp"))r.attackT>e||Tt(r,t)>r.stats.range||r.hp>=r.max||(r.attackT=e+qt(r.stats.interval),this.harm(t,r.stats.attack,"ad","\u7EB8\u5806",r))}advance(){if(this.ended)return;this.t++;let{t,p:e,id:n,marks:s}=this;if(this.cleanup(),!this.started)return;let r=Math.hypot(this.dir.x,this.dir.z);if(this.goal&&Tt(this.goal,e)<.23&&(this.goal=null),s.show&&(r>.01||this.goal))this.steer(r>.01?this.dir:Oe(e,this.goal)),this.goal=null;else if((r>.01||this.goal)&&this.canWalk(e)&&(!this.active||n==="custodian"&&this.active.slot===0)&&!s.belt&&!s.show&&t>=this.combat.lockUntil){let l=r>.01?no(this.dir):Oe(e,this.goal),c=Ct(e);this.walk(e,l,this.self.speed*(r?Math.min(1,r):1)),this.goal&&Tt(c,e)<.01&&(this.goal=null)}if(this.mobileEnemy){for(let l of this.live)if(li(l)&&this.canWalk(l)){let c=this.seconds*1.79+l.id*2.43,h=(l.id%2?1:-1)*Math.sin(c),u=ne(l.home.x+.962*Math.cos(c),l.home.z+2.18*h);Tt(u,l)>.14&&this.walk(l,Qf(u,l),3.37)}}for(let l of this.everyone)l.motion&&this.progressMotion(l);this.persistent(),this.pulse();let o=[],a=[];for(let l of this.timer)(l.n<=t?o:a).push(l);this.timer=a;for(let l of o){if(this.ended)break;(!l.actor||ze(l.actor))&&l.fn()}if(!this.ended&&(this.foeActs(),!this.ended)){if(this.buffer){let{slot:l,aim:c,until:h}=this.buffer;t>h||!ze(e)?this.buffer=null:!e.motion&&!this.active&&t>=this.combat.lockUntil&&(this.buffer=null,this.request(l,c))}this.held&&!this.buffer&&this.request(0,null,!0),this.assist?this.mana=this.self.mana:this.mana=Math.min(this.self.mana,this.mana+this.self.manaRegen/At),e.hp>0&&!this.test&&(e.hp+=th(e,this.self.regen/At)),!this.live.some(li)&&!e.motion&&!this.active&&!this.ended&&!s.show&&this.t-this.foes.filter(li).reduce((l,c)=>Math.max(l,c.died),0)>38&&this.end("\u5DF2\u6E05\u573A")}}snapshot(){let{id:t,t:e,p:n,stats:s,marks:r}=this;return{id:t,t:e,hp:n.hp,mp:this.mana,point:Ct(n),foes:this.foes.map(o=>[o.hp,o.x,o.z,this.status(o)]),friends:this.allies.slice(1).map(o=>[o.hp,o.x,o.z,this.status(o)]),marks:Object.keys(r).filter(o=>r[o]),gauge:this.gauge,state:this.label(),active:this.active?.name,stats:{...s,landed:[...s.landed],used:[...s.used]},note:this.note,ended:this.ended}}};var Px={printer:["lecturer","archer"],lecturer:["mechanic","courier","stapler"],stapler:["guardian","mechanic","lecturer"],archer:["custodian","courier","printer"],courier:["archer","guardian",null],mechanic:["stapler","courier",null],barista:["stapler","guardian","lecturer"],broadcaster:["archer","lecturer","mechanic"],guardian:["stapler","courier","archer"],custodian:["stapler","courier","mechanic"]},ch=new Map;function Lx(i,t){if(ch.has(i))return ch.get(i);let e=t.reduce((h,u)=>h+u.geometry.attributes.position.count,0),n=t.reduce((h,u)=>h+u.geometry.index.count,0),s=new En;for(let[h,u]of Object.entries(t[0].geometry.attributes)){let d=new u.array.constructor(e*u.itemSize);s.setAttribute(h,new ke(d,u.itemSize,u.normalized))}let r=e>65535?new Uint32Array(n):new Uint16Array(n),o=new Uint8Array(e*4),a=new Uint8Array(e*4),l=0,c=0;for(let[h,u]of t.entries()){let d=u.geometry;for(let[m,_]of Object.entries(d.attributes))s.attributes[m].array.set(_.array,c*_.itemSize);for(let m=0;m<d.index.count;m++)r[l++]=c+d.index.array[m];let f=c+d.attributes.position.count;for(let m=c;m<f;m++)o[4*m]=h,a[4*m]=255;c=f}return s.setIndex(new ke(r,1)),s.setAttribute("skinIndex",new Zs(o,4)),s.setAttribute("skinWeight",new Zs(a,4,!0)),ch.set(i,s),s}async function Dx(i){if(!i)return null;let t=await fr(i,!0),e=[];t.root.traverse(r=>{r.isMesh&&e.push(r)});let n=new Nr(Lx(i,e),e[0].material);for(let r of e)r.visible=!1;let s=new Fr(e,e.map(()=>new le));return n.bind(s,new le),n.frustumCulled=!1,t.root.add(n),t.free=()=>{t.root.removeFromParent(),s.dispose()},t}async function pl(i){return Promise.all(Px[i].map(Dx))}var{sin:ts,cos:Ux,atan2:kx,PI:dl}=Math;function hh(i,t,e,n,s){let{t:r}=t,o=.35*e.id,a=r/At,l=e.side==="ally",c=e.hp?0:se((r-e.died)/14),h=e.stun>r,u=h||e.root>r?0:e.stride,d=l&&t.foes.find(x=>x.hp&&x.kind==="hero")||t.p,f=t.aura.find(x=>x.a&&x.b&&Tt(x.a,e)<.45&&(l?x.type==="strike"&&x.style==="friend":["foe","bind","incoming"].includes(x.type))),m=f?se((r-f.from)/(f.to-f.from)):0,_=f?.type==="incoming"?m:f?ts(m*dl):0,g=e.motion?ts(dl*se((r-e.motion.start)/e.motion.steps)):0,p=e.motion&&!e.motion.forced?e.motion.d:Oe(e,f?.b||d,e.d),b=ul(),M=kx(-p.x,-p.z);h||(n.face=n.face===void 0?M:n.face+.45*ar(n.face,M)),b.x=e.x,b.z=e.z,b.size=n.id==="guardian"?.69:n.id==="custodian"?.711:.792,b.y=.031+.22*g,e.liftUntil>r&&(b.y+=.83*ts(dl*se((e.liftUntil-r)/(e.liftTicks||14)))),b.yaw=n.face??M,b.look=.15+.14*_,b.run=u,b.down=.15*h,b.roll=.036*ts(a*3.1+o)+.31*h+.22*g,b.lean=.13+.34*u+.39*_+.46*g,b.knee=.41*g,b.twist=.23*_,b.left=.49+.48*_,b.right=.55+.76*_,n.id==="guardian"&&(b.left=b.right=.82,b.open=.38*_,b.pan=.11),n.id==="stapler"&&(b.left=.94,b.right=1.11-.23*_,b.fire=_,b.prop=.17*_),n.id==="printer"&&(b.left=b.right=1.24,b.lift=.22+.41*_),n.id==="courier"&&(b.lean+=.33*g,b.twist+=.6*_,b.left=.74+.81*u),n.id==="archer"&&(b.left=.68+.35*_,b.lift=.28+.3*_,b.rBend=.31*_),n.id==="lecturer"&&(b.lift=.33+.58*_,b.pan=-.19+.18*ts(2*a+o)),n.id==="mechanic"&&(b.toolRoll=.62*_,b.fill=2),n.id==="custodian"&&(b.plow=.38*_,b.pan=ts(a*3.12+o)*.071),cl(b,e,r,n.id),hl(b,c),n.pose(b,a+o);let y=l?ge:Fn,I=t.selected===e||t.preferred===e;if(i.shadow(e.x,e.z,1.88,1.28,.54*(1-c)),I&&i.halo(e.x,.87,e.z+.06,3.11,2.6,y,.28*(1-c)),hr(i,e,r,1.18,.49),h)for(let x=0;x<3;x++){let v=a*5+x*2*dl/3;i.glow(e.x+.5*ts(v),2.47,e.z+.48*Ux(v),.157,.157,.157,mt,v,1,v)}!s&&_>.01&&i.halo(e.x+.65*p.x,1.26,e.z+.65*p.z,1.4,1.3,y,.36*_)}function nd(i,t,e,n,s){if(n){n.root.visible=e.hp>0||t.t-e.died<14,n.root.visible&&hh(i,t,e,n,s);return}let r=e.hp?1:1-se((t.t-e.died)/14);if(r<.05)return;let o=1.38*(1-r)**2;hr(i,e,t.t,.82),i.shadow(e.x,e.z,1.56,1.09,.44);for(let a=0;a<6;a++){let l=.073*ts(a*7);i.box(e.x+l,.126+a*.189-o,e.z,1.13,.183,.83,a%2?9197634:16768137,a*.043),i.glow(e.x+l,.139+a*.189-o,e.z+.407,.91,.074,.066,a%2?16760182:Yt)}i.box(e.x,.839-o,e.z,.19,.73,.958,7820099)}var uh=new Map,Nx=i=>Math.max(0,Math.min(1,i)),Vn=(i,t,e)=>{let n=Nx((e-i)/(t-i));return n*n*(3-2*n)};function Fx(i,t){let e=i+"/"+t;if(uh.has(e))return uh.get(e);let n=512,s=288,r=new Uint8Array(n*s*4),{sin:o,cos:a,abs:l,min:c,max:h,exp:u,floor:d,sqrt:f}=Math,m=i/6.87,_=t/5.45,g=[],p=77,b=()=>(p=Math.imul(1664525,p)+1013904223>>>0,p/4294967296);for(let I of[-1,1]){for(let x of[-.84,.7])for(let v=0;v<60;v++){let R=i*I-I*b()*.9+.51*b(),w=x*t+b()*1.72-1.26;g.push([R,w,.12+.61*b(),.09+.27*b(),.027+.134*b()])}for(let x=0;x<46;x++){let v=I*(.73*i+1.65*b()-.77)+.48,R=t-b()*1.26+.125;g.push([v,R,.24+.44*b(),.17+.33*b(),.056+.124*b()])}}let M=new Float32Array(n*s);for(let[I,x,v,R,w]of g){let T=(I/i+1)*n/2,F=(x/t+1)*s/2,k=v*n/(i*2),B=R*s/(t*2);for(let E=h(0,d(F-B));E<=c(s-1,F+B);E++)for(let D=h(0,d(T-k));D<=c(n-1,T+k);D++){let U=(D-T)/k,N=(E-F)/B;M[E*n+D]+=w*(1-Vn(.49,1,U*U+N*N+U*N*.68))}}for(let I=0;I<s;I++)for(let x=0;x<n;x++){let v=i*(2*(x+.5)/n-1),R=t*(2*(I+.5)/s-1),w=i-l(v),T=t-l(R),F=c(w,T),k=v/m,B=R/_,E=k*.76+B*.65,U=.006*(o(v*1.68+R*1.88)+a(R*3.35-v)+o(R*4.81+v*3.27)),N=.36*u(-F*5.18)+.18*u(-F*1.34),L=1-Vn(.47,2.21,F),O=c(.44,M[I*n+x]),W=Vn(-6.5,-2.9,E)*(1-Vn(.18,3.82,E)),Y=.27*(1-Vn(-5.42,-4.98,E))+.135*(1-Vn(-4.65,-4.41,E))+.17*(Vn(4.11,4.34,E)-Vn(5.22,5.47,E))+.25*Vn(5.84,6.18,E),et=(1-Vn(.025,.205,l(E+4.102)))*Vn(.15,2.13,l(B)),dt=.083*u(-.11*(B*B+k*k)),Mt=u(-.58*(B+5.71)**2)*(.13+.94*u(-1.08*(l(k)-2.14)**2)),X=u(-.83*(w*w+(l(B)-3.39)**2)),j=(Mt+X*.73)*.63,Q=1.01-dt*.47+U-N-O-.14*L-Y-.073*et,at=.16*Vn(-.2,4.9,k-B),Et=(x+I*n)*4;for(let[te,We]of[Q+.39*W+j*1.66-.081,Q+.17*W+j*.67+at*.53,Q+.039*W+j*.14+at].entries())r[Et+te]=Math.round(126*h(.112,c(2.02,We)));r[Et+3]=255}let y=new fs(r,n,s);return y.flipY=!1,y.minFilter=ac,y.magFilter=Tn,y.generateMipmaps=!0,y.needsUpdate=!0,uh.set(e,y),y}function id(i,t){let e=new cn({color:14871807,flatShading:!0}),n=Fx(i,t);return e.customProgramCacheKey=()=>`terrace/${i}/${t}`,e.onBeforeCompile=s=>{s.uniforms.lightField={value:n},s.vertexShader=`varying vec2 terracePos;
`+s.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   terracePos=(instanceMatrix*vec4(position,1.)).xz/vec2(${(2*i).toFixed(3)},${(2*t).toFixed(3)})+.5;`),s.fragmentShader=`varying vec2 terracePos;uniform sampler2D lightField;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
   outgoingLight*=texture2D(lightField,terracePos).rgb*2.02381;
   #include <opaque_fragment>`)},e}var sd={printer:[15290477,9778781,16762731],lecturer:[8809450,6045849,10151935],stapler:[16090163,10442279,16771988],archer:[7322171,4354133,13565856],courier:[1685419,1274756,16760480],mechanic:[15168562,9782565,16771992],barista:[16020104,11683940,16768923],broadcaster:[13005276,6370686,16763505],guardian:[4292327,2641555,10609919],custodian:[2136728,1599347,10682335]},ml=new an(1,1,1);function gl(i,t=!1){let e=new ti(16771261,2.34),n=new ti(15006463,1.43);return e.position.set(-5,9,3.3),n.position.set(3.8,5,-8),i.add(new ps(16775413,10660050,1.65),e,n),e}function xl(i,{half:t=6.87,depth:e=5.45,wide:n=!1}={}){let s=new cn({flatShading:!0}),r=new _n({toneMapped:!1}),o=new Ke(ml,s,6e3),a=new Ke(ml,r,5e3),l=new Ke(ml,s,5e3);for(let A of[o,a,l])A.count=0,A.frustumCulled=!1,i.add(A);let c=new Te,h=new Lt,u=[],d=95042,f=()=>(d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296),m=A=>A[Math.floor(f()*A.length)],_=3492199,g=6717591,p=2373972,b=16772543,M=15969360,y=14838128;function I(A,st,tt,ct,ot,Ot,gt,Ut,$t=0,me=0,P=0){if(A.count>=A.instanceMatrix.count)throw Error("Garden instance pool too small");c.position.set(st,tt,ct),c.rotation.set(P,$t,me,"YXZ"),c.scale.set(ot,Ot,gt),c.updateMatrix(),A.setMatrixAt(A.count,c.matrix),A.setColorAt(A.count,h.set(Ut)),A.count++}let x=(...A)=>I(o,...A),v=(...A)=>I(a,...A),R=(...A)=>I(l,...A);function w(A,...st){let tt=o.count;x(...st),u.push([tt,A])}x(0,-.539,0,(t+1.7)*2,.83,(e+1.26)*2,p);let T=id(t,e),F=new Ke(ml,T,n?420:248);F.frustumCulled=!1,F.count=0,F.receiveShadow=!0;let k=n?1.34:1.032,B=n?1.04:.866,E=Math.ceil((t+.22)/k),D=Math.ceil((e+.2)/B),U=new Lt(1388112),N=new Lt(3232373),L=new Lt(6586791),O=new Lt(2111573),W=t/E,Y=e/D;for(let A=-E;A<E;A++)for(let st=-D;st<D;st++){let tt=(A+.5)*W,ct=(st+.5)*Y,ot=tt/t,Ot=ct/e,gt=1-Math.min(1,Math.max(0,1-(1-Math.max(Math.abs(ot),Math.abs(Ot)))*5))*.33,Ut=Math.sin(.69*ct-.43*tt+.42)*.55+.57;h.copy(O).lerp(N,Math.min(1,(1-Ot)*.48+.1)).lerp(L,.085+.05*f()),Ut>.93&&Ot<.35&&h.lerp(L,.056),h.multiplyScalar(1.03-.24*ot*ot-.17*Ot*Ot),(Math.abs(Ot)>.83||Math.abs(ot)>.845)&&h.lerp(U,.33),h.multiplyScalar((.969+.051*f())*gt),I(F,tt,-.085,ct,W-.0011,.166,Y-.0011,h)}i.add(F);for(let A of[-1,1]){let st=A*e;x(0,-.04,st,t*2+.32,.158,.21,_);for(let tt=0;tt<10;tt++){let ct=(tt-4.5)*.2*t;x(ct,.102,st+A*.19,t*.197,.227,.465,5403275),x(ct,.232,st+A*.186,t*.197,.093,.487,8360348),(tt===1||tt===8||tt===4||tt===5)&&(x(ct,.126,st-A*.06,.47,.129,.129,3557724),v(ct,.134,st-A*.136,.297,.079,.052,16762242))}for(let tt=-4;tt<=4;tt++){let ct=tt*e/4.48;x(A*t,.057,ct,.315,.22,e*.22,_),x(A*t,.184,ct,.328,.05,e*.22,g),tt%2===0&&v(A*(t-.176),.095,ct,.046,.08,.37,16766078)}}function et(A,st,tt,ct,ot=.47){x(A,ot*.42,st,tt,.87*ot,ct,3228765),x(A,ot*.82,st,tt+.04,.095,ct+.04,9925197),x(A,ot,st,tt+.049,.113,ct+.061,12168333),x(A,ot+.067,st,tt-.091,.035,ct-.078,6309169);let Ot=Math.max(2,Math.floor(tt/.29)),gt=Math.max(2,Math.floor(ct/.29));for(let Ut=0;Ut<Ot;Ut++)for(let $t=0;$t<gt;$t++){let P=A+.064*Math.round((Ut-(Ot-1)/2)*4.5),S=st+.064*Math.round(($t-(gt-1)/2)*4.5),G=2+Math.floor(f()*4),$=ot+.084+.064*G,rt=m([2057570,3300690,3111271,4030818,4818020]);x(P,$-G*.064*.5,S,4*.064,G*.064,4*.064,rt);let K=(Ut+$t)%2?1:-1;if(x(P+.064*.5*K,$+.064,S+.064*.5,.064*3,.064*2,.064*3,m([6989907,8105313,5086567])),R(P-1.5*.064*K,$+.5*.064,S-.064*.5,.064,1*.064,.064*3,9747553),(Ut+2*$t)%4===1){let kt=m([16759891,16768161,y,14113894]);x(P,$+.064*2.5,S,3*.064,.064,2*.064,kt),R(P,$+.064*3.5,S,.064,.064,.064,16766336)}}}function dt(A,st,tt,ct=!1){let ot=ct?[9389122,12341825,14513215,15309384,16760157]:[1855833,2189151,3375710,6398799,10274915],Ot=.128,gt=(Ut,$t,me,P,S,G,$,rt=!1)=>(rt?R:x)(A+Ot*Ut,tt+Ot*$t,st+Ot*me,Ot*P,Ot*S,Ot*G,$);x(A,tt*.517,st,.256,tt*1.12,.256,5916733);for(let Ut of[-1,1])for(let $t=0;$t<3;$t++)gt(Ut*($t+1),$t-1,0,2,2,2,8412229);for(let[Ut,$t,me,P]of[[0,1,0,9],[-4,2,0,6],[3,3,1,7],[-1,4,-3,8],[0,5,3,8],[1,6,-1,7],[-2,7,1,5]]){gt(Ut,$t,me,P,3,P,ot[$t%2]),gt(Ut,$t+2.5,me,P,2,P,ot[2+$t%2]),gt(Ut+.5,$t+4,me-.5,P-1,1,P-1,ot[3+$t%2]);let S=Math.floor((P-3)*.5);for(let G=0;G<3;G++){let $=Math.round((f()-.5)*S*2),rt=Math.round((f()-.5)*S*2);gt(Ut+$,$t+5,me+rt,2,1,2,ot[4],!0)}}}function vt(A,st){x(A,.98,st,.142,1.92,.142,p),x(A,.44,st,.258,.88,.258,_),x(A,1.86,st,.396,.208,.396,12031333),v(A,2.101,st,.267,.36,.267,b),x(A,2.345,st,.408,.117,.41,3163230),x(A,2.454,st,.209,.119,.207,M)}function Mt(A,st){x(A,.622,st,1.29,.97,.74,8492706),x(A,1.144,st,1.33,.138,.8,11975860),x(A,.726,st+.379,.95,.58,.068,p);for(let tt=0;tt<5;tt++)x(A,.494+tt*.113,st+.428,.92,.048,.054,5267578);R(A+.531,.774,st+.423,.083,.151,.034,16235627)}function X(A,st){x(A,.474,st,2.64,.99,1.05,10380873),x(A,.9,st,2.83,.136,1.33,14925187);for(let tt=0;tt<10;tt++)R(A+(tt-4.5)*.255,.492,st+.55,.048,.666,.067,15445866);for(let tt of[-1,1])x(A+tt*1.21,1.48,st,.081,1.67,.133,p),x(A+tt*1.21,2.1,st,.206,.216,.206,M);for(let tt=0;tt<7;tt++){let ct=A+(tt-3)*.422;for(let ot=0;ot<4;ot++){let Ot=[ct,2.448-.085*ot,st-.61+.404*ot,.422,.192,.404];tt%2?x(...Ot,b):w(0,...Ot,15295842)}tt%2?x(ct,2.05,st+.79,.42,.219,.12,b):w(1,ct,2.05,st+.79,.42,.219,.12,10571089),v(ct,1.93,st+.62,.105,.119,.105,16771217)}x(A-.563,1.156,st,.66,.33,.7,3162713);for(let tt=0;tt<4;tt++)x(A-.563,1.251+tt*.068,st,.56,.04,.406,b,-tt*.051);for(let tt=0;tt<3;tt++){let ct=A+.15+tt*.3;w(0,ct,1.165,st+.18,.206,.307,.206,y),x(ct,1.323,st+.18,.233,.061,.242,b),R(ct,1.4,st+.13,.044,.143,.042,10771011)}}function j(A,st){x(A,.91,st,1.94,1.12,.22,p),x(A,1.484,st,2.04,.088,.26,M),x(A,.345,st,2,.072,.26,10190173);for(let tt of[-1,1]){x(A+.76*tt,.795,st-.08,.079,1.56,.098,_);let ct=A+.256*tt;for(let ot=0;ot<5;ot++)for(let Ot=0;Ot<3;Ot++)["111","101","111","001","111"][ot][Ot]==="1"&&v(ct+(Ot-1)*.124,1.18-ot*.148,st+.12,.118,.134,.033,b);v(A+tt*.726,.884,st+.13,.203,.036,.062,16750424)}}let Q=-e-.57;x(0,-.14,Q-.74,2*t+3.8,.38,2.17,5399670);for(let A of[-1,1]){x(A*(t+.96),-.23,0,1.85,.474,e*2+2.71,5530491);for(let st=0;st<4;st++){let tt=(st-1.49)*e*.559;et(A*(t+.623),tt,.845,e*.49,.38)}for(let st of[-1,1]){let tt=st*e*.622;vt(A*(t+.171),tt),dt(A*(t+.98),st*(e-.68),1.13,st*A<0),st===1&&et(t*A*.73,e+.53,2.35,.87,.41)}if(et(A*(t*.548),Q,2.48,.863,.44),dt(A*(t*.72),Q-.35,1.332,A===1),vt(A*(t*.309),Q),n)for(let st of[.19,.462,.89])Mt(t*st*A,Q-.21),et(A*t*st,e+.63,2.21,.91,.42);n||Mt(A*t*.205,Q-.21),n||dt(A*(t-.21),e+.85,.35,A<0)}X(-t*.642,Q-.83),j(0,Q-.19);for(let A=-8;A<=8;A++){let st=A*t/8;x(st,.572,Q-1.3,.075,1.1,.076,p),x(st,1.138,Q-1.3,t*.129,.078,.13,9533021),(A+8)%2===0&&v(st,1.225,Q-1.3,.166,.13,.157,M)}for(let A=0;A<41;A++){let st=(A-20)*1.419,tt=Q-3.54-f()*10,ct=-1.6+f()*5.4,ot=1.45+f()*.91,Ot=m([6848929,8559288,8099500,5402258,10329264]);v(st,ct-6,tt,ot,12,1.3,Ot),v(st,ct+.071,tt,ot+.145,.142,1.42,12629683),v(st-ot*.26,ct+.397,tt,.644,.59,.644,10465208);for(let gt=0;gt<7;gt++)v(st,ct-.391-gt*.514,tt+.669,ot*.87,.234,.046,m([6716830,6518169,7440808])),f()>.55&&v(st+ot*(f()-.5)*.652,ct-.391-gt*.514,tt+.705,.301,.214,.044,16768673)}v(0,1,-30,119,51,.5,9615558),v(0,-2.66,0,80,.27,70,4413560);let at=[o,a,l,F];for(let A of at)A.instanceMatrix.needsUpdate=!0,A.instanceColor.needsUpdate=!0,A.computeBoundingSphere(),A.frustumCulled=!0;o.castShadow=!1,o.receiveShadow=!0;let Et="",te=new mn;te.add(...at),i.add(te);function We(A,st,tt=!1){let ct=A+"/"+st+"/"+tt;if(Et===ct)return;Et=ct;let ot=sd[A]||sd.printer;for(let[Ot,gt]of u)o.setColorAt(Ot,h.set(ot[gt]));o.instanceColor.needsUpdate=!0,l.visible=!st}return{update:We,group:te,counts:at.map(A=>A.count)}}var{sin:Ve,cos:es,PI:ki}=Math;function _l(i,t=!1){let{halo:e,floor:n,box:s,glow:r}=i;function o(k,B,E,D,U=1){if(!(E<=0||E>=1))for(let N=0;N<(t?6:15);N++){let L=N*2.403,O=se(E*(.92+.18*(N%3))),W=(1-O)*.219+.042,Y=U*(.74+(1-(1-O)**2)*(.71+.38*(N%4))),et=k+es(L)*Y,dt=B+Ve(L)*Y,vt=.122+U*(3.14+.68*(N%5))*O*(1-O);O<1&&s(et,vt,dt,W*1.32,W*.22,W*1.72,N%4===0?D:N%4===1?mt:Yt,L,1,O*6.24+N)}}function a(k,B,E,D,U,N=1){let L=1-D;if(!(D<=0||D>=1)){n(k,E,B,N*(3.27+1.88*D),N*(3.27+1.72*D),U,.42*L),e(k,E+.47,B+.47,3.14*N,2.61*N,mt,.72*L*L);for(let O of[-1,1])for(let W of[-1,1]){let Y=N*(.94+.51*D);e(k+Y*W,E+.27,B+Y*O,1.28*L,1.28*L,16748901,.56*L,1)}o(k,B,D,U,N)}}function l(k,B,E,D,U){if(D<=.03)return;let N=(L,O,W,Y,et,dt,vt,Mt=0)=>s(k+L*D,E+O*D,B+W*D,Y*D,et*D,dt*D,vt,Mt);N(0,0,0,2.682,.32,2.682,9315403),N(0,-.123,0,2.751,.11,2.751,16760134),N(0,-.208,0,2.711,.072,2.711,16405635),N(0,.177,0,2.733,.103,2.733,mt),N(0,.272,0,2.57,.158,2.57,U),N(0,.351,0,2.371,.064,2.371,7413558),N(0,.393,0,2.245,.049,2.245,10695243),N(0,.433,0,1.49,.082,1.39,12267339),N(0,.444,0,1.74,.07,1.04,12332875);for(let L of[-1,1])N(.43*L,.46,.441,.381,.098,.49,15758702);for(let L of[-1,1]){N(.561*L,.65,0,.22,.61,.48,16233539),N(.561*L,.563,0,.391,.124,.626,mt),N(0,-.01,L*1.35,1.32,.114,.041,6692676);for(let O of[-1,1])N(L*1.184,.014,O*1.26,.251,.302,.184,mt),N(L*1.108,.351,O*1.11,.199,.136,.199,16770451,.785);N(.78*L,.917,0,.128,.378,.452,mt),N(.753*L,.96,0,.173,.272,.516,mt)}N(0,.884,0,1.57,.198,.421,Qe),N(0,1.018,0,1.407,.182,.442,6237009),N(0,1.083,0,1.18,.11,.366,U);for(let L=-2;L<=2;L++)N(.19*L,.318,1.293,.095,.092,.035,mt);N(0,.197,1.377,.291,.313,.074,mt,.78),r(k,E+.201*D,B+1.417*D,.129*D,.121*D,.051*D,Yt,.785),n(k,.024,B,4.91*D,4.91*D,U,.368),e(k+.729*D,E+1.1*D,B+.16*D,.96*D,.96*D,16762480,.67,1,.3)}function c(k,B,E,D,U=1,N=1){let L=es(D)*U,O=Ve(D)*U;return(W,Y,et,dt,vt,Mt,X,j=!1,Q=0)=>{(j?r:s)(k+W*L-et*O,B+Y*U,E+et*L+W*O,dt*U,vt*U,Mt*U,X,-D,N,Q)}}function h(k,B,E,D=0,U=12990545,N=1,L=1){if(L<.02||N<.01)return;let O=c(k,B,E,D,N,L);O(-.046,0,.047,1.026,.081,1.247,13801817),O(0,.064,0,1.12,.08,1.35,Yt),O(.35,.13,-.55,.382,.074,.264,mt),O(.025,.14,.09,.471,.071,.442,U),O(.027,.153,.09,.69,.043,.19,U),O(-.366,.129,-.37,.224,.056,.211,tn),O(.05,.146,-.37,.461,.063,.116,8292237)}function u(k,B,E,D,U,N=1){let L=Ve(ki*U),O=.37*Ve(U*ki*3.1);s(k,B,E,.77*N,.081*N,.67*N,Yt,-D,1,O),s(k,B+.05*N,E,.19*N,.081*N,.29*N,mt,-D,1,O),e(k,B+.06,E,1.53*N,1.27*N,16767106,.36*L)}function d(k,B,E,D,U,N=1,L=8){if(D<=0||D>=1)return;let O=1-D;e(k,B,E,2.27*N,2.14*N,U,.49*O);for(let W=0;W<(t?Math.ceil(L*.6):L);W++){let Y=W*2.423+1.14*D,et=(.063+.049*(W%4))*N*(1-D*D),dt=N*(.17+(1-O*O)*(.38+.15*(W%5))),vt=Ve(ki*D)*(.22+.17*(W%4))*N,Mt=k+es(Y)*dt,X=E+Ve(Y)*dt;s(Mt,B+vt+D*.3,X,et,et*1.31,et,W%4===0?Yt:U,Y,1,D*4+W)}}function f(k,B,E,D,U=ge){if(!(D<=0||D>=1)){e(k,B+.47,E,2.45,2.6,U,.56*Ve(D*ki));for(let N=0;N<(t?1:3);N++){let L=se(D*1.26-.126*N),O=1.72+2.67*N+1.125*L,W=k+.675*es(O),Y=B+.16+L*1.46,et=E+.621*Ve(O),dt=Ve(ki*L)*(.128-.017*N);if(!(dt<.002)){r(W,Y,et,dt*2.24,dt*2.24,dt*1.34,U,0,1,.785);for(let vt of[-1,1])r(W+vt*dt*.75,Y+dt*.92,et,dt*1.43,dt*1.46,dt*1.33,vt<0?Yt:U);e(W,Y,et,dt*6,dt*7,U,.52)}}}}function m(k,B,E,D=1,U=!1,N=0){if(D<.01)return;let L=c(k,B,E,N,D);L(0,-.237,0,.62,.078,.57,16764790),L(0,-.185,0,.36,.079,.34,11957569),L(0,-.08,0,.412,.26,.366,16773594),L(0,.077,0,.474,.142,.428,16492137),L(0,.18,0,.517,.079,.488,16775386),L(0,.227,0,.388,.044,.351,U?14986642:8272166),U||L(-.023,.261,.029,.179,.033,.112,16768417);for(let O of[0,.14])L(.283,O,0,.181,.069,.108,16773326);L(.366,.066,0,.067,.156,.111,Yt),e(k,B+.15*D,E,1.47*D,1.39*D,16760706,.32)}function _(k,B,E,D,U=1,N=3569104,L=0){if(E<=.02||U<=.02)return;let O=c(k,0,B,D,U),W=E/U;if(W<.4){O(0,W/2,0,.92,W,.58,N);return}O(0,W*.5,0,.94,W,.578,tn),O(0,W-.057,0,.91,.121,.63,11430461),O(0,W+.023,0,.846,.098,.563,16761699);for(let Y=0;Y<(t?1:2);Y++){let et=(Y+.5)*W/(t?1:2);O(0,et,-L*.12,.826,W*(t?.71:.34),.654+.39*L,N),O(0,et+.03,0,.388,.108,.72+.64*L,16764019),t||O(-.191,et+.113,0,.185,.113,.688+.62*L,Yt)}i.shadow(k,B,U*1.28,U*.98,.41)}function g(k,B,E,D,U=1){let N=c(k,B,E,D,U);N(0,0,0,.706,.59,.626,12875331),N(0,.242,0,.726,.143,.652,15576157),N(0,.016,0,.127,.629,.681,16768413),N(0,.019,0,.743,.628,.114,mt),N(-.194,.046,.326,.179,.171,.04,Yt),N(.223,.341,-.154,.116,.062,.105,Fn)}function p(k,B,E,D,U=3){if(E<=.01)return;let N=.873*E,L=c(k,0,B,0,1);i.shadow(k,B,2.74,1.44,.47),L(0,.126,0,2.04,.198,.988,Qe),L(0,N*.5,0,1.81,N,.784,12276262),L(0,N,0,2.09,.191,.95,16028477),L(-.625,N+.097,0,.576,.159,.837,Yt),L(.47,N+.179,0,.739,.341,.849,tn),L(.47,N+.396,0,.646,.112,.821,mt),L(.124,N+.22,0,.31,.161,.67,4470090);for(let O=0;O<3;O++)L(.151+O*.286,N-.016,.511,.183,.143,.098,O<U?mt:tn,!0),O<U&&L(-.638,N+.202+.077*O,-.039*O,.616,.07,.661,Yt);!t&&U>0&&e(k-.177,N+.47,B,1.84,1.73,16759145,.38+.075*Ve(D*7))}function b(k,B,E,D,U,N,L,O=.95){if(O<.02||U<.1||N<.1)return;let W=Math.atan2(D,E)-ki/2,Y=U/8,et=c(k,0,B,W,1,Math.min(1,O*1.12));for(let dt of[-1,1]){let vt=3.67*Y*dt;et(0,.187,vt,.94,.374,.63*Y,Qe),et(0,.437,vt,.777,.179,.695*Y,mt),et(-.08,.56*N,vt,.31,N*.82,.39*Y,7559593),et(-.14,N,vt,.617,.425,.544*Y,4011877),et(.16,N,vt,.12,.28,.352*Y,ce,!0)}for(let dt of[-1,0,1]){let vt=dt===0,Mt=(vt?1.23:1.02)*N,X=2.19*Y*dt,j=c(k,0,B,W,1,O*(vt?.88:.7)),Q=c(k,0,B,W,1,O*(vt?.63:.47)),at=vt?-.26:.06;if(Q(at,Mt*.555,X,.22,Mt*.914,2.014*Y,vt?11705087:9667310,!0,.405),j(at-.34*Mt,.994*Mt,X,.51,.246,1.994*Y,5523335),j(at-.34*Mt,Mt+.067,X,.426,.203,1.43*Y,vt?mt:11972607),j(at+.08,Mt*.56,X,.36,.41,.58*Y,vt?Yt:ce,!0,.405),!t)for(let Et of[-1,1])j(at-.26*Mt,.984*Mt,X+Et*.78*Y,.418,.269,.187*Y,Yt,!0);n(k-Ve(W)*X,.058,B+es(W)*X,2.89,2.56*Y,L,.37*O,0,W)}e(k,N*.64,B,.66*U,N*1.57,L,.37*O)}function M(k,B,E,D,U,N,L,O=0){if(L<=.008)return;let W=Math.atan2(D,E);n(k,.055,B,4.31,U,N,.37*L,0,W);for(let Y=-1;Y<2;Y++){let et=U*.273*Y,dt=k-D*et,vt=B+E*et,Mt=.7+.27*Ve(2.12*Y+15*O);if(e(dt,1.14,vt,2.73,2.94,Y===0?ce:N,L*.5*Mt),!(t&&Y!==0))for(let X=0;X<3;X++){let j=(O*1.946+Y*.21+X*.347+10)%1,Q=(.126+.173*j)*L,at=c(dt,0,vt,W,1,L),Et=Ve(7*Y+2*X+.63*O)*.74;at(Et,.3+1.55*j,X*.26-.29,Q,.91*Q,Q,X%2?16764003:ce,!0,.37+j*1.37)}}}function y(k,B,E,D,U,N=1){let L=c(k,B,E,D,N);L(0,.01,0,.66,.46,.617,tn),L(.18,.046,0,.49,.41,.579,U),L(.429,.036,0,.093,.316,.419,mt);for(let O of[-1,1])L(-.253,.307,O*.18,.149,.484,.137,16763474),L(-.371,.59,O*.18,.318,.139,.145,16437606);L(-.508,.59,0,.135,.148,.47,Yt),L(.111,.263,0,.312,.114,.316,12252500)}function I(k,B,E,D){if(!(E<=0||E>=1))for(let U=0;U<(t?2:4);U++){let N=se(E*1.28-.086*U),L=6.72*U+3.2*E+U*1.33,O=.105*Ve(ki*N),W=k+es(L)*(.56+N*.47),Y=B+Ve(L)*.69,et=1.15+E*.91+.21*Ve(11*E+U*.71);r(W,et,Y,2*O,2*O,2*O,D,L),r(W+.76*O,et+1.37*O,Y,O,O*3.53,O,U%2?Yt:mt),r(W+1.49*O,et+2.94*O,Y,1.81*O,O,O,D),e(W,et,Y,1.38,1.37,D,3.48*O)}}function x(k,B,E,D,U,N,L,O){if(U<.03)return;let W=se(U);for(let Y=0;Y<(t?2:5);Y++){let et=(Y*.379+O*2.44)%1,dt=L*.36*Ve(Y*38+O*4),vt=k-D*dt-E*(.33+.45*et),Mt=B+E*dt-D*(.33+.45*et),X=W*(.188-.142*et);s(vt,.123+et*(.31+.09*(Y%5)),Mt,X,X*.82,X*1.22,Y%2?N:16767632,Y+O,.84*(1-et),et*3)}e(k-.31*E,.42,B-.31*D,L*1.61,1.42,N,.28*W)}function v(k,B,E,D,U=1,N=0){if(!(D<.03))for(let L=0;L<(t?7:16);L++){let O=L%2*2-1,W=.29+L%5*.153,Y=(L*.27+1.89*E)%1,et=D*(1-Y),dt=k+O*N*W-U*Y*1.13,vt=B-O*U*W-N*Y*1.13,Mt=.53+Y*(.74+.14*(L%3)),X=(.168+.417*Y)*D;e(dt,Mt,vt,.81+.93*Y,.77+.92*Y,16759929,.35*et),L%3===2?s(dt,Mt,vt,.146*et,.182*et,.132*et,16757553,E+L):r(dt,Mt,vt,X,X*.96,.97*X,L%3?16771788:16747849,E+.13*L,.81*et,Y)}}function R(k,B,E,D,U,N,L){if(N<.012)return;let O=c(k,0,B,E,1),W=t?8:15;for(let Y=0;Y<W;Y++){let et=(Y+.5)/W-.5,dt=U*10.4+Y*1.421,vt=D*et,Mt=.33*es(3.6*et)-1.71*et*et+.162*Ve(dt),X=D/W,j=N*(.381+.35*Math.abs(Ve(dt))+.34*Math.abs(et));O(Mt-.1,j*.4,vt,.524,j*.77,X*1.09,1478566),O(Mt+.109,j*.681,vt,.379,j*.797,X*1.16,Y%2?L:3790277),O(Mt+.187,j+.06,vt,.221,.17+.057*Ve(dt),X*.92,12320754,!0);let Q=(Y*3.119+U*1.786)%1,at=.153*(1-Q)*N;t&&Y%2||(O(Mt-.22+Q*.78,j+.26+.48*Ve(Q*ki),vt+Q*et,at,at*1.31,at,Y%2?Yt:ce,!0,Q*3.7),t||O(Mt-.41,.099,vt,.442,.148,X,3516333))}n(k,.054,B,2.91,D*1.4,L,.31*N,0,E),e(k,.56,B,3.04,2.15,10158061,.25*N)}function w(k,B,E,D,U=5696478){if(!(E<.01)){n(k,.049,B,D,2.71,U,.19*E);for(let N=0;N<(t?3:7);N++){let L=N*5.42,O=es(L)*D*.34,W=(.28+.068*(N%5))*E;r(k+O,.045,B+.675*Ve(L),W,.028,W*1.1,N%3?U:ce,.08,.23*E)}}}function T(k,B,E,D=0){if(!(D>=1)){for(let U of[-1,1]){let N=D*U*.887,L=B+Ve(D*ki)*.51;s(k+.18*U+N,L,E,.356,.514,.26,16759871,0,1-D,-U*D),s(k+U*.229+N,L+.285,E,.13,.378,.145,Yt,0,1-D,-U*D),s(k+U*.111+N,L+.476,E,.25,.126,.128,Yt,0,1-D,-U*D)}r(k,B,E+.162,.12,.17,.063,Qe,0,1-D),e(k,B,E,1.58,1.68,D?ge:mt,.48*(1-D))}}function F(k,B,E,D,U){if(U<.03)return;let N=c(k,0,B,E,1);for(let L of[-1,0,1]){let O=L*D*.318,W=D*.327;if(N(0,.131,O,.62,.232,.79,Qe),N(0,.64*U,O,.238,1.08*U,W,16097317),N(0,.67*U,O,.268,.88*U,W*.914,16763986),N(0,1.161*U,O,.34,.132,W*.71,Qe),N(0,.776*U,O,.292,.451*U,.157,Qe),N(0,.389*U,O,.293,.139*U,.136,Qe),!t)for(let Y of[-1,1])N(0,1.163*U,O+Y*W*.314,.36,.119,.184,16774849)}}return{barrier:F,lock:T,seal:a,press:l,paper:o,receipt:h,bill:u,burst:d,drum:f,cup:m,cab:_,box:g,desk:p,scroll:b,slice:M,clasp:y,riff:I,accent:x,jet:v,wave:R,spill:w}}var{sin:pr,cos:Bx,PI:fh}=Math;var rd=(i,t,e=.5)=>ne(Ai(i.x,t.x,e),Ai(i.z,t.z,e));function dh(i,t,e,n=1/60,s){let{p:r,t:o,active:a,recent:l,id:c,marks:h}=i,u=ul(),d=o/At,f=h.show?.d||a?.d||r.d;u.x=r.x,u.z=r.z,u.y=.025,u.size=e;let m=Math.atan2(-f.x,-f.z),_=a?.moves?.83:.49,g=n===1/60?_:1-Math.pow(1-_,60*n);return t.angle=s??(t.angle===void 0?m:t.angle+ar(t.angle,m)*g),u.yaw=t.angle,$f(u,t,c,d,l,h,i.gauge,r.stride,r.stun>o,i.stance()),cl(u,r,o,c),r.liftUntil>o&&(u.y+=.93*pr(fh*se((r.liftUntil-o)/(r.liftTicks||13)))),r.motion?.kind==="pounce"&&(u.y+=.68*pr(fh*se((o-r.motion.start)/r.motion.steps))),r.hp||hl(u,se((o-r.died)/14)),t.pose(u,d),u}function Ox(i){let t=xl(i,{half:12.03,depth:7.12,wide:!0}),e=new Ke(new an,new cn,2e3);i.add(e),e.count=0,e.frustumCulled=!1;let n=new Te,s=new Lt;function r(o,a,l,c,h,u,d,f=0){n.position.set(o,a,l),n.rotation.set(0,f,0),n.scale.set(c,h,u),n.updateMatrix();let m=e.count++;e.setMatrixAt(m,n.matrix),e.setColorAt(m,s.set(d))}for(let o of[-1,1]){r(0,-.637,o*9.62,34,.73,4.37,3033195);for(let a=-12;a<=12;a++)r(a*1.12,-.26,o*8.774,1.09,.14,2.41,a%3?4346994:3557734),r(a*1.12,-.17,o*9.72,.68,.046,.043,a%3?6716300:15253875);for(let a=-3;a<=3;a++){let l=a*1.89,c=o*13.716;r(c,.11,l,1.23,.54,1.76,tn),r(c,.39,l,1.14,.083,1.65,10783329);for(let h=0;h<8;h++){let u=c+.39*pr(h*2.9+l),d=l+.66*Bx(h*2.2),f=.24+(pr(h*8.5-l)+1)*.22;r(u,.4+f*.5,d,.417,f,.48,h%2?2909795:3765357),r(u,.412+f,d,.37,.118,.376,h%2?4560496:8626268),h%4===0&&r(u,.534+f,d,.12,.14,.1,15436116)}}}return e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0,t}function ph(i,t){let{x:e,z:n,w:s,h:r}=t;if(i.shadow(e,n,s*1.25,r*1.28,.57),i.box(e,.68,n,s,1.36,r,2505042),i.box(e,1.36,n,s+.034,.13,r+.03,8688549),i.box(e,1.45,n,s*.92,.08,r*.92,tn),r>s)for(let o=0;o<7;o++)i.box(e,1.497,n+r*(o-3)*.128,.67*s,.06,r*.071,o%3===0?mt:7309217),i.glow(e-s*.514,.77,n+r*(o-3)*.128,.053,.37,r*.07,o%3===0?mt:tn);else for(let o=0;o<9;o++)i.box(e+s*(o-4)*.098,1.5,n,.065*s,.06,.66*r,o%4===0?mt:7309217),i.glow(e+s*(o-4)*.098,.87,n+r*.508,.068*s,.45,.04,o%4===0?mt:tn)}function zx(i,t){let e=t.extent||{w:11.8,h:6.8},{type:n,a:s,b:r,d:o,w:a,n:l,id:c,slot:h,target:u,reason:d,rec:f}=i,m=d?16752264:n==="friend"?9437148:10151679;if(f==="\u64A4\u53F0"||f==="\u505C\u673A")return null;let _=r,g=2.74,p=2.74,b=0,M=2;switch(n){case"aa":case"pick":case"camp":if(!u)return null;_=u,g=p=Math.max(2.8,a);break;case"self":if(a<=2)return null;_=s,g=p=a;break;case"place":case"leap":g=p=a;break;case"blink":case"dash":break;case"fan":_=s,M=4,g=p=l*2.13,b=Me(o);break;case"global":case"beam":_=nt(s,o,Math.min(8.6,l)),g=p=Math.max(2.6,a*1.12);break;default:l>a*2.31?(_=nt(s,o,Math.max(.1,Tt(s,r)-.44)),g=p=Math.max(2.85,a*1.16)):(_=rd(s,r),g=Tt(s,r)*1.14,p=a*1.14,M=3,b=Me(o))}if(Math.abs(_.x)>e.w||Math.abs(_.z)>e.h){let I=(x,v,R)=>v>R?(R-x)/(v-x):v<-R?(-R-x)/(v-x):1;_=rd(s,_,se(Math.min(I(s.x,_.x,e.w),I(s.z,_.z,e.h))))}let y=d?.27:M===2?.46:.29;return{slot:h,id:c,style:M,valid:!d,x:_.x,z:_.z,width:g,depth:p,r:b,col:m,opacity:y}}var As=new q,vl=new q;function Vx(i,{id:t,gauge:e,p:n}){if(!e||!n.hp||!["stapler","archer","mechanic","courier","lecturer"].includes(t))return null;let{model:s,cam:r,d:o,span:a,w:l,h:c}=i,h=a/l;As.setFromMatrixColumn(r.matrixWorld,1),vl.setFromMatrixColumn(r.matrixWorld,2),s.root.updateMatrixWorld(!0);let u=-1/0;for(let x of i.parts){if(!x.visible)continue;x.geometry.boundingBox||x.geometry.computeBoundingBox();let{min:v,max:R}=x.geometry.boundingBox,w=x.matrixWorld.elements,T=D=>As.x*w[D]+As.y*w[D+1]+As.z*w[D+2],F=T(0),k=T(4),B=T(8),E=T(12)+F*(F>0?R.x:v.x)+k*(k>0?R.y:v.y)+B*(B>0?R.z:v.z);u=Math.max(u,E)}let d=i.pixel(n,0),f=d.y-(u-As.x*n.x-As.z*n.z)/h,m=Math.max(2.6,.097/h),_=Math.max(3,.083/h),g=2.65*m,p=(e-1)*g*.5,b=f-_-1.5*m;if(b<1.5*m+1||b>=c||d.x<p+m||d.x>l-p-m)return null;let M=i.pixel(n,1.8),y=i.toWorld;y.set(n.x,1.8,n.z).addScaledVector(As,(M.y-b)*h).addScaledVector(vl,1.55);let I=m*h;for(let x=0;x<e;x++){let v=y.x+(x*g-p)*h;o.glow(v,y.y,y.z,2*I,1.58*I,1.6*I,Qe),o.glow(v,y.y+vl.y*I*.54,y.z+vl.z*I*.54,1.51*I,1.27*I,1.27*I,e==={stapler:5,archer:3,mechanic:6,courier:3,lecturer:10}[t]?16771219:mt)}return{count:e,x:d.x,y:b,head:f,r:m,step:g}}var yl=class{constructor(t){this.canvas=t;let e=this.renderer=new sr({canvas:t,alpha:!1,antialias:!0,powerPreference:"low-power"});e.setClearColor(2177365),e.outputColorSpace=Xe,e.shadowMap.type=ms;let n=this.scene=new bi,s=this.sun=gl(n);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-14,right:14,top:11,bottom:-11,near:.17,far:43}),s.shadow.normalBias=.023,s.shadow.bias=-34e-5,s.shadow.radius=1.99,s.shadow.intensity=.58,s.shadow.camera.updateProjectionMatrix(),this.cam=new Yn(-11,11,6,-6,.1,95),this.yard=Ox(n),this.d=el(n),this.toWorld=new q,this.seq=0}async load(t,e,n=1){let s=++this.seq,[r,o]=await Promise.all([fr(t,e),pl(t)]);if(s!==this.seq){for(let a of o)a?.free();return!1}for(let a of this.crew||[])a?.free();this.crew=o;for(let a of o)a&&this.scene.add(a.root);return this.fx=_l(this.d,e),this.d.cheap=e,this.reduced=e,this.tint=Number.parseInt(globalThis.O99_ROSTER.heroes[t].color.slice(1),16),this.model&&this.scene.remove(this.model.root),this.parts=[],r.root.traverse(a=>{a.isMesh&&this.parts.push(a)}),this.model=r,this.scene.add(r.root),this.renderer.shadowMap.enabled=!e,this.yard.update(t,e),this.scale=n,this.resize(),!0}resize(){let{canvas:t,renderer:e,reduced:n}=this,s=this.w=t.clientWidth||820,r=this.h=t.clientHeight||486;this.aspect=s/r;let o=(n?1080:2080)/Math.max(s,r),a=Math.min(o,window.devicePixelRatio||1,n?1:1.8)*(this.scale||1);e.setPixelRatio(Math.max(.5,a)),e.setSize(s,r,!1)}lens(t,e=!1,n=null){let{p:s}=t,r=this.aspect,o=this.cam,a=this.zoom==="far"?Math.max(25.5,r*12.5):this.zoom==="near"?Math.max(12.6,Math.min(18.6,r*12.2),r*7.19):Math.max(r<1&&t.id==="barista"?17.7:15.2,Math.min(24,r*15.36),r*8.56),l=r<1.38?18.1:r>2.7?15.87:17.3,c=r<1.38?11.52:13.4,h=l/Math.hypot(l,c),u=Math.max(0,12.9-a*.5),d=r<1.29?Math.min(t.id==="barista"?5.32:3.12,Math.max(-3.12,-s.x*(t.id==="barista"?.92:.73))):0,f=zn(s.x+d,-u,u),m=Math.max(0,7.69-a/(2*r*.829)),_=zn(s.z*.76,-m,m),g=a;if(n){let M=Math.min(1.7,Math.max(n.width,n.depth)*.39),y=Math.min(s.x-1.39,n.x-M),I=Math.max(s.x+1.39,n.x+M),x=Math.min(s.z-2.18,n.z-.79*M),v=Math.max(s.z+1.29,n.z+M+.42);g=Math.max(a,I-y,(v-x)*h*r);let R=g*.5,w=R/(r*h);f=zn(f,I-R,y+R),_=zn(_,v-w,x+w)}this.lockCamera&&!e&&this.span&&(f=this.cx,_=this.cz,g=this.span),(e||this.cx===void 0)&&(this.cx=f,this.cz=_,this.span=g);let p=n?.39:.22;this.cx=Ai(this.cx,f,p),this.cz=Ai(this.cz,_,n?p:.24);let b=Math.abs(g-this.span)<.003?g:Ai(this.span,g,p);o.left=-b/2,o.right=b/2,o.top=b/2/r,o.bottom=-o.top,o.position.set(this.cx,.83+l,this.cz+c),o.lookAt(this.cx,.83,this.cz),o.updateProjectionMatrix(),o.updateMatrixWorld(!0),this.span=b,this.height=b/r,this.cos=l/Math.hypot(l,c)}ground(t,e){let n=this.canvas.getBoundingClientRect(),s=(t-n.left)/n.width*2-1,r=1-2*(e-n.top)/n.height,o=this.toWorld.set(s,r,0).unproject(this.cam),a=this.cam.getWorldDirection(new q);return ne(o.x-a.x*o.y/a.y,o.z-a.z*o.y/a.y)}pixel(t,e){let n=this.toWorld.set(t.x,e,t.z).project(this.cam);return{x:(n.x+1)*this.w/2,y:(1-n.y)*this.h/2}}draw(t,e=null,n=!1){if(!this.model||this.model.id!==t.id)return;let{d:s,cam:r,renderer:o,scene:a,model:l,fx:c,tint:h,reduced:u}=this,{p:d,t:f}=t;this.held=e?zx(e,t):null,(n||!this.trackAim)&&(this.focus=null);let m=t.recent;if(this.trackAim&&this.held)this.focus={light:this.held,t:t.t};else if(this.focus){let{light:p,t:b}=this.focus;(!m||m.slot!==p.slot||m.start<b||t.t>m.until+9)&&(this.focus=null)}this.lens(t,n,this.focus?.light),s.starts();let _=f/At;for(let p of t.walls)ph(s,p);if(!u)for(let p of[-1,1]){for(let b of[-1,1])s.shadow(11.1*p,6.31*b,4.24,2.93,.18),s.halo(12.19*p,2.12,4.43*b,1.72,1.76,mt,.49);s.halo(3.741*p,2.12,-7.61,1.61,1.61,mt,.44)}let g=dh(t,l,t.id==="guardian"?.855:t.id==="custodian"?.91:.944);if(s.shadow(d.x,d.z,2.11,1.38,se(.51-Math.max(0,g.y)*.2)),t.goal&&s.floor(t.goal.x,.051,t.goal.z,1.76,1.66,ce,.32),hr(s,d,f),d.motion){let p=d.motion;c.accent(d.x,d.z,p.d.x,p.d.z,2.69,h,1.4,_),(p.kind==="slide"||p.kind==="recoil")&&c.jet(d.x,d.z,_,.72,p.d.x,p.d.z)}for(let p of t.everyone.slice(1)){let b=this.crew[p.id-1];if(b&&(b.root.visible=p.hp>0||f-p.died<=14),!(!p.hp&&f-p.died>14)){if(p.kind==="camp"){let M=p.hp>0?0:se((f-p.died)/14)**2*1.78;s.shadow(p.x,p.z,1.76,1.24,.58*se(1-M*.55));for(let y=0;y<7;y++){let I=p.x+pr(27*y)*.084,x=.12+y*.19-M;s.box(I,x,p.z,1.334,.186,1.01,y%2?10773047:16768658,.071*pr(y*4)),s.glow(I,x,p.z+.52,.944,.065,.043,y%2?mt:15639909)}s.box(p.x,1.236-M,p.z,.22,.46,1.125,8475193),s.glow(p.x,1.61-M,p.z,1.66,.19,.14,Qe),p.hp&&s.glow(p.x-.73*(1-p.hp/p.max),1.623,p.z+.067,1.46*(p.hp/p.max),.12,.12,mt),hr(s,p,f,.91)}else hh(s,t,p,b,u);if(p.root>f)for(let M=0;M<7;M++){let y=nt(p,Kt(M*fh/3.5),.78);s.glow(y.x,.38,y.z,.189,.77,.243,M%2?mt:ce,M*.41,.71)}p.motion&&!p.motion.forced&&c.accent(p.x,p.z,p.motion.d.x,p.motion.d.z,1.36,Fn,1.1,_)}}if(ol(s,t,c,h),t.active&&ll(s,t,t.active,c,h),this.held){let{x:p,z:b,width:M,depth:y,col:I,opacity:x,style:v,r:R}=this.held;s.floor(p,.061,b,M,y,I,x,v,R)}for(let p of t.aura)al(s,c,p,f,h,u);this.resource=Vx(this,t),s.finish(),o.render(a,r)}info(){let t=this.renderer.info,e=this.held?{light:this.pixel(this.held,.061),width:this.w,height:this.h}:null;return{id:this.model?.id,resource:this.resource??null,held:this.held??null,frame:e,cast:this.crew?.map(n=>n?.id||"camp"),mode:this.reduced?"light":"studio",width:this.canvas.width,height:this.canvas.height,triangles:t.render.triangles,calls:t.render.calls,memory:t.memory.geometries}}};var ao={printer:[[2,16],[3,34],[1,40],[0,27]],lecturer:[[2,18],[1,17],[3,108]],stapler:[[2,15],[3,22],[0,29],[0,31],[1,21]],archer:[[0,30],[0,30],[0,30],[1,9],[0,20],[2,14],[3,36]],courier:[[3,24],[2,30],[1,17],[0,24]],mechanic:[[1,10],[3,24],[2,12],[0,12],[0,22]],barista:[[1,13],[0,35],[2,20],[3,27],[0,71]],broadcaster:[[0,47],[3,20],[1,15],[2,64]],guardian:[[1,9],[0,19],[2,13],[3,75]],custodian:[[-1,41],[3,31],[-1,25],[1,37],[2,26]]},cM={...ao,custodian:[[-1,27],[-2,27],[-1,27],[-2,27],...ao.custodian.slice(1)]};function lo(i,t){return t<0?(i.start(),i.dir={x:t===-2?-1:1,z:0},!0):(i.dir={x:0,z:0},i.request(t,null))}function od(i){let{marks:t,t:e}=i;if(t.show){let n=.19*Math.sin((e-t.show.start)*.073);i.steer({x:Math.cos(n),z:Math.sin(n)})}if(t.spin){let n=-1.04+.15*(e-t.spin.start);i.dir={x:Math.cos(n),z:Math.sin(n)}}i.id==="stapler"&&t.belt&&t.belt.ammo<6&&(i.selected=i.foes[1])}var ad={printer:[["\u5C01\u7B7E\u8FFD\u4E0A\u5BF9\u624B","\u4E94\u679A\u7AE0\u96C6\u4E2D\u843D\u4E0B","\u6EDA\u5370\u6CBF\u6B63\u9762\u7A7F\u900F"],16,50],lecturer:[["\u5377\u76D8\u843D\u5730\u5F62\u6210\u6DA1\u6D41","\u4E94\u7247\u955C\u5934\u805A\u7126","\u8F6C\u52A8\u5149\u675F\uFF0C\u8FFD\u4F4F\u76EE\u6807"],18,35],stapler:[["\u5E03\u96F7\u540E\u67B6\u53F0","\u5F00\u70AE\uFF0C\u6362\u4E00\u4E2A\u76EE\u6807\u518D\u5F00\u70AE","\u5FEB\u62C6\u6536\u817F\uFF0C\u79BB\u5F00\u9635\u5730"],36,96],archer:[["\u8FDE\u7EED\u4E09\u6B21\u666E\u653B\u53E0\u6EE1\u7EDE\u5F26","\u5F00\u5206\u5C04\uFF0C\u4E00\u6B21\u6253\u51FA\u4E09\u8DEF","\u843D\u96E8\u51CF\u901F\uFF0C\u98DE\u68AD\u7559\u4EBA"],90,119],courier:[["\u4ECE\u4E0A\u65B9\u7A7A\u6295\uFF0C\u843D\u70B9\u9707\u98DE","\u5BF9\u7740\u611F\u7535\u76EE\u6807\u8FDE\u523A\u4E94\u4E0B","\u7A81\u8FDB\u540E\u63A5\u5F3A\u5316\u666E\u653B"],24,54],mechanic:[["\u8D85\u9891\u84C4\u8D77\u6273\u624B","\u8DC3\u7838\u8D34\u8EAB\uFF0C\u8E29\u4E2D\u52A0\u901F","\u8D81\u8FC7\u8F7D\u8FDE\u7EED\u6325\u51FB"],10,46],barista:[["\u9876\u76FE\uFF0C\u666E\u653B\u8DF3\u7838","\u5BF9\u51C6\u843D\u5730\u7684\u5BF9\u624B\u5408\u94B3","\u8F6C\u52A8\u6258\u76D8\uFF0C\u8FB9\u8D70\u8FB9\u6253"],48,68],broadcaster:[["\u7559\u5728\u642D\u6863\u9644\u8FD1\u7B49\u63A7\u5236","\u5927\u62DB\u540C\u65F6\u89E3\u63A7\u548C\u52A0\u76FE","\u98DE\u7247\u63A5\u5408\u62CD\uFF0C\u9759\u97F3\u7ED3\u675F\u56DE\u62CD"],47,82],guardian:[["\u52A0\u901F\u540E\u8DF3\u7838\u6C89\u9ED8","\u8D34\u8EAB\u8F6C\u8D77\u67DC\u95E8","\u8DC3\u8D77\u76D6\u7AE0\uFF0C\u5730\u9762\u6301\u7EED\u707C\u70E7"],28,41],custodian:[["\u52A9\u8DD1\u79EF\u6EE1\u98DE\u8F6E","\u8F66\u961F\u6A2A\u63A8\uFF0C\u7EE7\u7EED\u52A0\u901F","\u51B2\u950B\u540E\u91CD\u62CD\uFF0C\u51B2\u6D17\u89E3\u63A7"],41,84]};var mr=5.6,gh=5.31,xh=.15,bl={},mh=new Map,ld=new WeakMap,_h={};for(let[i,t]of Object.entries(ao)){let e=0,n=t.map(([h,u])=>{let d={at:e,key:h};return e+=u,d}),s=bl[i]=e+30,r=h=>xh+gh*h/s,o=n.find(h=>h.key===3)?.at||e,a=[0,1,2,3].map(h=>r(n.find(u=>u.key===h)?.at??Math.max(0,o-8))),[,l,c]=ad[i];_h[i]=[a,[r(l),r(c)],r(c+15),r(c+22)]}function Hx(i,t,e){let{id:n,foes:s,p:r}=i;if(n==="stapler"&&t===0&&!i.stats.acts[0]&&i.request(3),n==="mechanic"){if(t===3)return lo(i,2);if(t===2)return lo(i,3)}if(!(n==="guardian"&&t===0)){if(n==="barista"){if(t===0)return;if(t===2)return i.request(t,ne(r.x,r.z+4))}return n==="courier"&&t===3?i.request(t,ne(1.2,2.34)):(n==="lecturer"&&t===3&&i.after(.82,()=>{i.fx("foe",.34,{a:ne(s[1].x,s[1].z),b:ne(r.x,r.z)}),i.harm(r,1450,"ad","\u4FA7\u7FFC\u53CD\u51FB",s[1]),i.lock(r,"silence",1)}),n==="custodian"&&e===0&&i.after(.97,()=>i.lock(r,"slow",2,.49)),lo(i,t))}}function cd(i,t,e){let n=new dr(i,{assist:!0,emit:h=>e?.push([xh+h.t*gh/bl[i],h.name,h.volume,h.pitch])}),s=ao[i],{foes:r,allies:o}=n;if(t)switch(i){case"printer":r[1].goal=ne(.2,1.4);break;case"archer":r[1].goal=ne(8.8,3.8),r[2].goal=ne(5.84,-5.77);break;case"courier":r[0].goal=ne(1.74,-4.8);break;case"broadcaster":o[1].goal=ne(3.14,1.8);break}let a={sim:n,model:{pose(){}},frame:-1,bad:t},l=0,c=0;return a.advance=h=>{for(;a.frame<h;){if(a.frame>=0&&!n.ended){if(t)for(let d of n.everyone)d.goal&&n.canWalk(d)&&Tt(d,d.goal)>.04&&n.walk(d,Oe(d,d.goal),d.stats.speed);else od(n);n.advance()}let u=++a.frame;if(l===u&&c<s.length){let[d,f]=s[c++];t?Hx(n,d,u):lo(n,d),l+=f}}},a}function hd(i,t=!1){let e=i+(t?"!":"");if(!mh.has(e)){let n=[];cd(i,t,n).advance(bl[i]),mh.set(e,n)}return mh.get(e)}function ud(i,t,e,n,s=!1){let r=bl[i],o=Math.min(r,Math.max(0,Math.floor((e-xh)*r/gh))),a=ld.get(t);(!a||a.sim.id!==i||a.bad!==n||a.frame>o)&&(a=cd(i,n),ld.set(t,a)),a.advance(o);let{sim:l,model:c}=a,{p:h}=l,u=parseInt(l.h.color.slice(1),16),d=_l(t,!!t.cheap),f=dh(l,c,s?1:i==="guardian"?.85:.93);if(f.clock=l.t/At,t.drill=l,t.company){for(let m of t.company)m&&(m.root.visible=!1);if(!s)for(let m of l.everyone.slice(1))nd(t,l,m,t.company[m.id-1],t.cheap)}if(!s){t.shadow(h.x,h.z,2.2,1.58,.43);for(let m of l.walls)ph(t,m);ol(t,l,d,u),l.active&&ll(t,l,l.active,d,u);for(let m of l.aura)al(t,d,m,l.t,u,t.cheap)}return f}var Gx=new Set(["printer","lecturer","archer","stapler","barista","broadcaster"]),fd=/^(Head|Face|Torso|Knee[LR]|Leg[LR]|Arm[LR]|Forearm[LR])$/,Wx=new zr({color:15458773,roughness:.76,metalness:0}),qx=new _n({color:1319481}),dd=new Lt(2502987),Xx=new Lt(14477045),pd=new Lt,Yx=new Lt,vh={},Zx=i=>["portrait","face","clay","bones"].includes(i),ns=new q;function md(i,{kind:t="face",turn:e=.58,look:n=.078,zoom:s=1,at:r=.185,flat:o=!1,actor:a,alternate:l}={}){let{renderer:c,id:h}=i,u=a??i.main,d=t==="portrait"||t==="clay",f=t==="shape"||t==="ink",m=Zx(t),_=t==="bones"&&Gx.has(h),g=t==="clay"||_,p=u.root;if(vh[h]||(vh[h]=new Lt(O99_ROSTER.heroes[h].color)),!i.portrait){let L=new bi,O=new Yn(-1,1,1,-1,.1,50),W=new ti(16772571,2.53),Y=new ps(16774897,12365795,1.42),et=new ti(12180735,1.65),dt=new ti(16772055,.77);W.position.set(-3.7,5.4,5.1),et.position.set(2.4,3,-5),dt.position.set(1,.2,6),W.castShadow=!0,W.shadow.mapSize.set(1024,1024),Object.assign(W.shadow.camera,{left:-2.8,right:2.8,top:4,bottom:-1,near:.02,far:16}),W.shadow.camera.updateProjectionMatrix(),W.shadow.normalBias=.0018,W.shadow.bias=-95e-6,W.shadow.intensity=.51,W.shadow.radius=1.2,L.add(W,Y,et,dt),i.portrait={set:L,camera:O,sun:W,fill:Y,edge:et,bounce:dt}}let{set:b,camera:M,sun:y,fill:I,bounce:x,edge:v}=i.portrait,R=p.getObjectByName("Head").parent,w=[],T=p.getObjectByName("Face"),F=!!T,k=T?.geometry,B=t==="ink",E=vh[h],D=o?0:r,U=p.parent,N={flat:o||m,x:0,y:0,z:0,yaw:Math.PI+e,size:1,look:0,lean:0,twist:0,roll:0,down:0,knee:0,run:0,left:.36,right:.43,spread:.13,lTurn:0,rTurn:0,lBend:.07,rBend:.02,prop:0,toolRoll:0,pan:0,lift:0,reach:0,fire:0,fill:0,clean:0,boost:0,open:0,plow:0};b.add(p);try{l&&T&&(T.geometry=l),u.pose(N,D),(m||o)&&(R.rotation.set(0,0,0),R.parent.parent.rotation.set(0,0,0)),p.updateMatrixWorld(!0);let L=[];p.traverse(Q=>{Q.isMesh&&L.push(Q)});for(let Q of L){let at=Q.name;w.push([Q,Q.visible]),_?Q.visible=at==="Face"||!F&&at==="Head":m?Q.visible=["Head","Face","Headset","Signal","Writ","Orrery"].includes(at)||d&&fd.test(at):f&&(Q.visible=fd.test(at))}R.getWorldPosition(ns);let O=ns.clone();if(m){let Q=_?-.087:d?-.046:-.023;ns.copy(new q(0,_?-.016:d?-.075:.012,Q).applyMatrix4(R.matrixWorld))}else ns.set(0,1.45,0);let W=(m?_?.965:d?1.326:1.235:3.19)/s,Y=i.aspect,et=m?W*Math.max(1,.94/Y):Math.max(W,2.53/Y/s),dt=et*Y;M.left=-dt/2,M.right=dt/2,M.top=et/2,M.bottom=-et/2,M.position.set(ns.x,ns.y+Math.sin(n)*10,ns.z+Math.cos(n)*10),M.lookAt(ns),M.updateProjectionMatrix(),M.updateMatrixWorld(!0);let vt=g||B;b.overrideMaterial=B?qx:g?Wx:null,pd.copy(dd).lerp(E,.135),b.background=Yx.copy(B?Xx:vt?dd:pd),I.intensity=g?.7:1.57,x.intensity=g?.21:.65,y.position.set(g?-5.2:-4.1,g?6.75:5.5,g?3:5.4),y.intensity=g?3.27:2.45,v.intensity=g?1.32:1.78;let Mt=y.shadow.camera;Mt.top=m?3.65:4.7,Mt.bottom=m?-.65:-1.2,Mt.updateProjectionMatrix(),c.render(b,M);let X=c.info;return{id:h,kind:t,turn:e,zoom:s,span:et,pivot:O.toArray(),hasFace:F,tier:u.light?"light":"studio",objects:L.filter(Q=>Q.visible).map(Q=>Q.name),triangles:X.render.triangles}}finally{for(let[L,O]of w)L.visible=O;l&&T&&(T.geometry=k),U.add(p)}}function gd(i){let t=new mn;t.visible=!1,i.add(t);let e=new Lt(15228798),n=(g,p,b,M,y)=>{let I=new Ye(g,p);return I.position.set(b,M,y),t.add(I),I},s=new Ke(new an,new cn,100);s.count=0,s.receiveShadow=!0,t.add(s);let r=new Te,o=new Lt;function a(g,p,b,M,y,I,x){r.position.set(g,p,b),r.scale.set(M,y,I),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(x))}for(let g=-9;g<10;g++){let p=Math.abs(g),b=p<5?4.32:p<7?3.84:p===7?3.36:p===8?2.88:1.92;if(a(0,-.246,g*.24,b,.286,.24,1320514),a(0,-.059,g*.24,b,.108,.24,p<8?5466246:4347770),[1,2,5,7].includes(p))for(let M of[-1,1])a(M*(b*.5-.02),-.192,g*.24,.1,.121,.17,16434032);if(p===9)for(let M of[-1,1])a(.706*M,-.208,g*.248,.247,.122,.141,16562006)}a(0,-.219,2.28,.64,.26,.131,2572896);for(let g of[-1,0,1])a(g*.139,-.19,2.357,.089,.086,.042,g?12482887:16768403);let l=new ln({uniforms:{accent:{value:e}},vertexShader:`varying vec2 coords;
 void main(){ coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 coords;uniform vec3 accent;
 void main(){
  vec2 p=coords-.5;
  float ring=length(p*vec2(1.,.86));
  vec3 color=mix(vec3(.021,.049,.138),vec3(.043,.145,.323),(1.-smoothstep(-.07,.12,p.y)));
  color+=accent*(.31*exp(-48.*ring*ring)+.032);
  color=mix(color,vec3(.008,.018,.062),smoothstep(.17,.4,ring));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`});n(new wi(24,24),l,0,-2.08,-13);let c=new Ke(new an,new _n({toneMapped:!1}),1100);c.count=0,c.frustumCulled=!1,t.add(c);let h=4214,u=()=>((h=h*16807%2147483647)-1)/2147483646,d=new Te,f=new Lt;function m(g,p,b,M,y,I,x){d.position.set(g,p,b),d.scale.set(M,y,I),d.updateMatrix(),c.setMatrixAt(c.count,d.matrix),c.setColorAt(c.count++,f.set(x))}for(let g of[-1,1])for(let p=0;p<2;p++){let b=p===0?.26:.73;for(let M=0;M<9;M++){let y=.44+u()*.61,I=-7.6+4.4*p,x=Math.min(1.8,(b-.47)*.41)+u()*1.05-.27+p*.07+I*.369,v=p===0?2570853:1518158;m(g*(b+y*.5),x-2.95,I,y,5.9,.36,v),m(g*(b+y*.5),x+.056,I,y*.74,.12,.34,v),u()<.41&&(m(g*(b+y*.43),x+.24,I,.038,.41,.07,v),m(g*(b+y*.43),x+.44,I,.05,.062,.063,16758371));for(let R=0;R<8;R++)for(let w=0;w<3;w++){if(u()<.38)continue;let T=u()>.91?12818808:p===0?5466515:3624563;m(g*(b+y*(.224+.274*w)),x-.14-R*.195,I+.192,y*.105,.086,.036,T)}b+=y+.08}}if(c.count>1100)throw Error("City capacity");function _(g,p,b,M){let{x:y,z:I}=p;t.visible=!0,t.position.set(y,0,I),e.set(globalThis.O99_ROSTER.heroes[g].color);let x=e.getHex();b.shadow(y,I,2.45,1.54,Math.max(.19,.65-p.y*.42)),b.halo(y,1.02,I-1.82,7.51,6.62,x,.195),b.halo(y,1.36,I-1.93,4.43,4.05,ce,.13);for(let v=0;v<(b.cheap?7:16);v++){let R=v%2===0?-1:1,w=v*9.374+.163*M,T=(M*.087+v*.307)%1,F=T*4.39-1.21,k=.041+.043*(v%3),B=y+R*(1.77+v%9*.29+.166*Math.sin(w)),E=I-1.19-.56*Math.cos(w),D=(.57+.37*Math.sin(3.37*M+v))*Math.sin(Math.PI*T);b.glow(B,F,E,k*.73,k*.73,.044,v%2===0?x:mt,w,D,w+.17*M),b.halo(B,F,E,k*6.4,k*6.4,v%3===0?mt:x,D,v%3===0?1:0,w)}}return{stage:t,position:_}}var yh=class{constructor(t,e={}){this.canvas=t,this.hooks=e;let n=this.renderer=new sr({canvas:t,alpha:!1,antialias:!0,powerPreference:"low-power",preserveDrawingBuffer:!1});n.setClearColor(1516859),n.outputColorSpace=Xe;let s=this.scene=new bi,r=this.camera=new Yn(-7,7,4,-4,.1,100),o=gl(s);this.sun=o,o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-8.8,right:8.8,top:7.8,bottom:-7.8,near:.14,far:34}),o.shadow.normalBias=.018,o.shadow.bias=-32e-5,o.shadow.radius=2.05,o.shadow.intensity=.59,o.shadow.camera.updateProjectionMatrix(),n.shadowMap.type=ms,this.garden=xl(s),this.gallery=gd(s),this.paint=el(s),this.time=0,this.length=mr,this.gen=0,this.bad=!1,this.mode="play",this.paused=!0,this.reduced=!1,this.last=0,this.onResize=new ResizeObserver(()=>{this.resize(),this.render()}),this.onResize.observe(t),this.loop=this.loop.bind(this),this.visibility=new IntersectionObserver(a=>{this.inView=a[0].isIntersecting,this.inView||e.onAway?.(),this.plan()},{threshold:0}),this.inView=!0,this.visibility.observe(t),document.addEventListener("visibilitychange",()=>this.plan())}resize(){let t=this.canvas.clientWidth||800,e=this.canvas.clientHeight||450,n=this.reduced?1:Math.min(1.75,window.devicePixelRatio||1,1600/t);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.aspect=t/e}plan(){this.raf&&cancelAnimationFrame(this.raf),this.raf=null,this.last=0,!this.paused&&!document.hidden&&this.inView&&this.main&&(this.raf=requestAnimationFrame(this.loop))}async choose(t,e=!1,n=!0,s=0){let r=++this.gen;this.paused=!0,this.plan(),this.loaded=!1;let[o,a]=await Promise.all([fr(t,this.reduced),pl(t)]);if(r!==this.gen){for(let l of a)l?.free();return!1}for(let l of this.cast||[])l?.free();this.cast=a;for(let l of a)l&&this.scene.add(l.root);return this.main&&this.scene.remove(this.main.root),this.main=o,this.scene.add(o.root),this.renderer.shadowMap.enabled=!this.reduced,this.id=t,this.bad=e,this.time=s,this.paused=!n,this.loaded=!0,this.resize(),this.render(),this.plan(),!0}seek(t,e=!1){this.time=Math.max(0,Math.min(mr,t)),this.paused=!e,this.render(),this.plan()}loop(t){let e=this.reduced?41.666666666666664:27.77777777777778;(!this.last||t-this.last>=e-.7)&&(this.last&&(this.time+=Math.min(.12,(t-this.last)/1e3)*(this.slow?.5:1)),this.last=t,this.time>=mr+.47&&(this.time=0),this.render()),this.raf=requestAnimationFrame(this.loop)}render(){if(!this.main)return;let t=this.paint,e=Math.min(this.time,mr),n=this.mode==="close",s=this.mode==="top";if(this.garden.update(this.id,this.reduced,n),t.cheap=this.reduced,t.starts(),!n)for(let c of[-1,1]){for(let h of[-1,1])t.shadow(c*6.31,h*4.47,3.62,2.36,.17),this.reduced||t.floor(c*6.71,.038,h*3.4,1.84,2.63,16759122,.135);if(t.halo(c*2.129,2.109,-5.85,1.574,1.47,16758612,.59),!this.reduced)for(let h=0;h<8;h++){let u=(e*.167+h*.216)%1,d=6.35-2.72*u-.26*Math.cos(6*u+h);t.glow(c*d,.06+(.51+.12*(h%4))*(1-u),h%2===0?-4.33-.21*Math.cos(e+h):4.64+.26*Math.cos(e+h),.139,.051,.071,h%3===0?16755804:9749611,1.45*u+h,.73*Math.sin(Math.PI*u),1.32*e+h)}}t.company=this.cast;let r=ud(this.id,t,e,this.bad,n);this.garden.group.visible=!n,this.gallery.stage.visible=n,n&&(t.starts(),this.gallery.position(this.id,r,t,e)),t.finish(),n&&(r.yaw+=this.spin??-.43),this.main.pose(r,r.clock);let o=this.camera,a=n?{x:r.x,y:r.y+1.53,z:r.z}:{x:0,y:.962,z:0},l=n?Math.max(5.6,this.aspect*4.44):Math.max(16.85,this.aspect*(s?11.24:9.32));o.left=-l/2,o.right=l/2,o.top=l/2/this.aspect,o.bottom=-o.top,o.position.set(a.x,a.y+(n?7.02:s?23:12.31),a.z+(n?19:s?8:16.4)),o.lookAt(a.x,a.y,a.z),o.updateProjectionMatrix(),this.renderer.render(this.scene,o),this.hooks.onFrame?.(e,this.paused)}inspect(){let t=this.renderer.info;return{id:this.id,bad:this.bad,ready:this.loaded,seconds:this.time,paused:this.paused,view:this.mode,tier:this.main?.light?"light":"studio",geometries:t.memory.geometries,triangles:t.render.triangles,calls:t.render.calls}}};globalThis.O99={Theatre:yh,cuts:_h,length:mr,cueTrack:hd,Rooftop:yl,Drill:dr,drills:lh,ticks:qt,HZ:At,study:md};})();
