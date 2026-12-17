(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ah=0,Sl=1,lh=2;var Yi=1,ch=2,Vn=3,ei=0,$e=1,vn=2,ci=0,ni=1,mr=2,wl=3,Tl=4,hh=5,Ti=100,uh=101,fh=102,dh=103,ph=104,mh=200,gh=201,xh=202,_h=203,Qr=204,to=205,vh=206,yh=207,Mh=208,bh=209,Sh=210,wh=211,Th=212,Eh=213,Ah=214,So=0,wo=1,To=2,Hi=3,Eo=4,Ao=5,Co=6,Ro=7,Io=0,Ch=1,Rh=2,hi=0,Ih=1,Ph=2,Lh=3,Dh=4,Uh=5,Nh=6,Fh=7,pl="attached",Oh="detached",El=300,Zi=301,Ji=302,Po=303,Lo=304,gr=306,eo=1e3,wi=1001,no=1002,tn=1003,Bh=1004;var xr=1005;var ln=1006,Do=1007;var Ci=1008,Al=1008,Pn=1009,Cl=1010,Rl=1011,Cs=1012,Uo=1013,Ri=1014,yn=1015,Rs=1016,No=1017,Fo=1018,Is=1020,Il=35902,Pl=35899,Ll=1021,Dl=1022,un=1023,Ms=1026,Ps=1027,Oo=1028,Bo=1029,Ul=1030,ko=1031;var zo=1033,_r=33776,vr=33777,yr=33778,Mr=33779,Vo=35840,Ho=35841,Go=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,Zo=37808,Jo=37809,$o=37810,Ko=37811,jo=37812,Qo=37813,ta=37814,ea=37815,na=37816,ia=37817,sa=37818,ra=37819,oa=37820,aa=37821,la=36492,ca=36494,ha=36495,ua=36283,fa=36284,da=36285,pa=36286;var $s=2300,io=2301,jr=2302,ml=2400,gl=2401,xl=2402;var kh=3200,zh=3201;var ma=0,Vh=1,ui="",De="srgb",Gi="srgb-linear",Ks="linear",ue="srgb";var Vi=7680;var _l=519,Hh=512,Gh=513,Wh=514,Nl=515,Xh=516,qh=517,Yh=518,Zh=519,vl=35044,Ii=35048;var Fl="300 es",Cn=2e3,js=2001;var ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=1234567,Zs=Math.PI/180,bs=180/Math.PI;function $i(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function Ol(i,t){return(i%t+t)%t}function hf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function uf(i,t,e){return i!==t?(e-i)/(t-i):0}function Js(i,t,e){return(1-e)*i+e*t}function ff(i,t,e,n){return Js(i,t,1-Math.exp(-e*n))}function df(i,t=1){return t-Math.abs(Ol(i,t*2)-t)}function pf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function mf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function gf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function xf(i,t){return i+Math.random()*(t-i)}function _f(i){return i*(.5-Math.random())}function vf(i){i!==void 0&&(Dc=i);let t=Dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yf(i){return i*Zs}function Mf(i){return i*bs}function bf(i){return(i&i-1)===0&&i!==0}function Sf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),h=o(e/2),l=r((t+n)/2),c=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*c,h*u,h*f,a*l);break;case"YZY":i.set(h*f,a*c,h*u,a*l);break;case"ZXZ":i.set(h*u,h*f,a*c,a*l);break;case"XZX":i.set(a*c,h*g,h*d,a*l);break;case"YXY":i.set(h*d,a*c,h*g,a*l);break;case"ZYZ":i.set(h*g,h*d,a*c,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Bl={DEG2RAD:Zs,RAD2DEG:bs,generateUUID:$i,clamp:Qt,euclideanModulo:Ol,mapLinear:hf,inverseLerp:uf,lerp:Js,damp:ff,pingpong:df,smoothstep:pf,smootherstep:mf,randInt:gf,randFloat:xf,randFloatSpread:_f,seededRandom:vf,degToRad:yf,radToDeg:Mf,isPowerOfTwo:bf,ceilPowerOfTwo:Sf,floorPowerOfTwo:wf,setQuaternionFromProperEuler:Tf,normalize:qe,denormalize:vs},oe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},si=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let h=n[s+0],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||h!==f||l!==d||c!==g){let m=1-a,p=h*f+l*d+c*g+u*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let S=Math.sqrt(y),M=Math.atan2(S,p*x);m=Math.sin(m*M)/S,a=Math.sin(a*M)/S}let _=a*x;if(h=h*m+f*_,l=l*m+d*_,c=c*m+g*_,u=u*m+v*_,m===1-a){let S=1/Math.sqrt(h*h+l*l+c*c+u*u);h*=S,l*=S,c*=S,u*=S}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],h=n[s+1],l=n[s+2],c=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+c*u+h*d-l*f,t[e+1]=h*g+c*f+l*u-a*d,t[e+2]=l*g+c*d+a*f-h*u,t[e+3]=c*g-a*u-h*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,l=a(n/2),c=a(s/2),u=a(r/2),f=h(n/2),d=h(s/2),g=h(r/2);switch(o){case"XYZ":this._x=f*c*u+l*d*g,this._y=l*d*u-f*c*g,this._z=l*c*g+f*d*u,this._w=l*c*u-f*d*g;break;case"YXZ":this._x=f*c*u+l*d*g,this._y=l*d*u-f*c*g,this._z=l*c*g-f*d*u,this._w=l*c*u+f*d*g;break;case"ZXY":this._x=f*c*u-l*d*g,this._y=l*d*u+f*c*g,this._z=l*c*g+f*d*u,this._w=l*c*u-f*d*g;break;case"ZYX":this._x=f*c*u-l*d*g,this._y=l*d*u+f*c*g,this._z=l*c*g-f*d*u,this._w=l*c*u+f*d*g;break;case"YZX":this._x=f*c*u+l*d*g,this._y=l*d*u+f*c*g,this._z=l*c*g-f*d*u,this._w=l*c*u-f*d*g;break;case"XZY":this._x=f*c*u-l*d*g,this._y=l*d*u-f*c*g,this._z=l*c*g+f*d*u,this._w=l*c*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],l=e[2],c=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-h)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(c-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+c)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(h+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,l=e._z,c=e._w;return this._x=n*c+o*a+s*l-r*h,this._y=s*c+o*h+r*a-n*l,this._z=r*c+o*l+n*h-s*a,this._w=o*c-n*a-s*h-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-a*a;if(h<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(h),c=Math.atan2(l,a),u=Math.sin((1-e)*c)/l,f=Math.sin(e*c)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,l=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+h*l+o*u-a*c,this.y=n+h*c+a*l-r*u,this.z=s+h*u+r*c-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wa.copy(this).projectOnVector(t),this.sub(Wa)}reflect(t){return this.sub(Wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wa=new X,Uc=new si,Yt=class i{constructor(t,e,n,s,r,o,a,h,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,l)}set(t,e,n,s,r,o,a,h,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=h,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],h=n[6],l=n[1],c=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],y=s[4],_=s[7],S=s[2],M=s[5],T=s[8];return r[0]=o*v+a*x+h*S,r[3]=o*m+a*y+h*M,r[6]=o*p+a*_+h*T,r[1]=l*v+c*x+u*S,r[4]=l*m+c*y+u*M,r[7]=l*p+c*_+u*T,r[2]=f*v+d*x+g*S,r[5]=f*m+d*y+g*M,r[8]=f*p+d*_+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],c=t[8];return e*o*c-e*a*l-n*r*c+n*a*h+s*r*l-s*o*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],c=t[8],u=c*o-a*l,f=a*h-c*r,d=l*r-o*h,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*l-c*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(c*e-s*h)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*h-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*o+l*a)+o+t,-s*l,s*h,-s*(-l*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xa.makeScale(t,e)),this}rotate(t){return this.premultiply(Xa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xa=new Yt;function kl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jh(){let i=Qs("canvas");return i.style.display="block",i}var Nc={};function Ss(i){i in Nc||(Nc[i]=!0,console.warn(i))}function $h(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ef(){let i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:t,whitePoint:n,transfer:Ks,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Fc,fromXYZ:Oc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),i}var re=Ef();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,so=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=Qs("canvas")),os.width=t.width,os.height=t.height;let s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Af=0,ws=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qa(s[o].image)):r.push(qa(s[o]))}else r=qa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?so.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cf=0,Ya=new X,en=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=ln,o=Ci,a=un,h=Pn,l=i.DEFAULT_ANISOTROPY,c=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=$i(),this.name="",this.source=new ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ya).x}get height(){return this.source.getSize(Ya).y}get depth(){return this.source.getSize(Ya).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==El)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case eo:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case no:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case eo:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case no:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=El;en.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,l=h[0],c=h[4],u=h[8],f=h[1],d=h[5],g=h[9],v=h[2],m=h[6],p=h[10];if(Math.abs(c-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(d+1)/2,S=(p+1)/2,M=(c+f)/4,T=(u+v)/4,L=(g+m)/4;return y>_&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=T/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=L/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=L/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-c)*(f-c));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(f-c)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new en(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ws(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},tr=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Dr.subVectors(this.max,Hs),as.subVectors(t.a,Hs),ls.subVectors(t.b,Hs),cs.subVectors(t.c,Hs),xi.subVectors(ls,as),_i.subVectors(cs,ls),Oi.subVectors(as,cs);let e=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Oi.z,Oi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Oi.z,0,-Oi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Oi.y,Oi.x,0];return!Za(e,as,ls,cs,Dr)||(e=[1,0,0,0,1,0,0,0,1],!Za(e,as,ls,cs,Dr))?!1:(Ur.crossVectors(xi,_i),e=[Ur.x,Ur.y,Ur.z],Za(e,as,ls,cs,Dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new X,new X,new X,new X,new X,new X,new X,new X],Tn=new X,Lr=new Rn,as=new X,ls=new X,cs=new X,xi=new X,_i=new X,Oi=new X,Hs=new X,Dr=new X,Ur=new X,Bi=new X;function Za(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bi.fromArray(i,r);let a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),h=t.dot(Bi),l=e.dot(Bi),c=n.dot(Bi);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>a)return!1}return!0}var Rf=new Rn,Gs=new X,Ja=new X,kn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(Ja)),this.expandByPoint(Gs.copy(t.center).sub(Ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$n=new X,$a=new X,Nr=new X,vi=new X,Ka=new X,Fr=new X,ja=new X,er=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$a.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),vi.copy(this.origin).sub($a);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Nr),a=vi.dot(this.direction),h=-vi.dot(Nr),l=vi.lengthSq(),c=Math.abs(1-o*o),u,f,d,g;if(c>0)if(u=o*h-a,f=o*a-h,g=r*c,u>=0)if(f>=-g)if(f<=g){let v=1/c;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*h)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*h)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*h)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-h),r),d=f*(f+2*h)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-h),r),d=-u*u+f*(f+2*h)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($a).addScaledVector(Nr,f),d}intersectSphere(t,e){$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,h,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,h=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,h=(t.min.z-f.z)*u),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){Ka.subVectors(e,t),Fr.subVectors(n,t),ja.crossVectors(Ka,Fr);let o=this.direction.dot(ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);let h=a*this.direction.dot(Fr.crossVectors(vi,Fr));if(h<0)return null;let l=a*this.direction.dot(Ka.cross(vi));if(l<0||h+l>o)return null;let c=-a*vi.dot(ja);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class i{constructor(t,e,n,s,r,o,a,h,l,c,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,l,c,u,f,d,g,v,m)}set(t,e,n,s,r,o,a,h,l,c,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=h,p[2]=l,p[6]=c,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),o=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*c,d=o*u,g=a*c,v=a*u;e[0]=h*c,e[4]=-h*u,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-a*h,e[2]=v-f*l,e[6]=g+d*l,e[10]=o*h}else if(t.order==="YXZ"){let f=h*c,d=h*u,g=l*c,v=l*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*h}else if(t.order==="ZXY"){let f=h*c,d=h*u,g=l*c,v=l*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*c,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let f=o*c,d=o*u,g=a*c,v=a*u;e[0]=h*c,e[4]=g*l-d,e[8]=f*l+v,e[1]=h*u,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let f=o*h,d=o*l,g=a*h,v=a*l;e[0]=h*c,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-l*c,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*h,d=o*l,g=a*h,v=a*l;e[0]=h*c,e[4]=-u,e[8]=l*c,e[1]=f*u+v,e[5]=o*c,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*c,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(If,t,Pf)}lookAt(t,e,n){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),yi.crossVectors(n,on),yi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),yi.crossVectors(n,on)),yi.normalize(),Or.crossVectors(on,yi),s[0]=yi.x,s[4]=Or.x,s[8]=on.x,s[1]=yi.y,s[5]=Or.y,s[9]=on.y,s[2]=yi.z,s[6]=Or.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],h=n[8],l=n[12],c=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],y=n[7],_=n[11],S=n[15],M=s[0],T=s[4],L=s[8],E=s[12],R=s[1],O=s[5],F=s[9],B=s[13],w=s[2],D=s[6],N=s[10],U=s[14],P=s[3],k=s[7],W=s[11],q=s[15];return r[0]=o*M+a*R+h*w+l*P,r[4]=o*T+a*O+h*D+l*k,r[8]=o*L+a*F+h*N+l*W,r[12]=o*E+a*B+h*U+l*q,r[1]=c*M+u*R+f*w+d*P,r[5]=c*T+u*O+f*D+d*k,r[9]=c*L+u*F+f*N+d*W,r[13]=c*E+u*B+f*U+d*q,r[2]=g*M+v*R+m*w+p*P,r[6]=g*T+v*O+m*D+p*k,r[10]=g*L+v*F+m*N+p*W,r[14]=g*E+v*B+m*U+p*q,r[3]=x*M+y*R+_*w+S*P,r[7]=x*T+y*O+_*D+S*k,r[11]=x*L+y*F+_*N+S*W,r[15]=x*E+y*B+_*U+S*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],l=t[13],c=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*h*u-s*l*u-r*a*f+n*l*f+s*a*d-n*h*d)+v*(+e*h*d-e*l*f+r*o*f-s*o*d+s*l*c-r*h*c)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*c-n*l*c)+p*(-s*a*c-e*h*u+e*a*f+s*o*u-n*o*f+n*h*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],c=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*l-v*f*l+v*h*d-a*m*d-u*h*p+a*f*p,y=g*f*l-c*m*l-g*h*d+o*m*d+c*h*p-o*f*p,_=c*v*l-g*u*l+g*a*d-o*v*d-c*a*p+o*u*p,S=g*u*h-c*v*h-g*a*f+o*v*f+c*a*m-o*u*m,M=e*x+n*y+s*_+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=x*T,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*T,t[2]=(a*m*r-v*h*r+v*s*l-n*m*l-a*s*p+n*h*p)*T,t[3]=(u*h*r-a*f*r-u*s*l+n*f*l+a*s*d-n*h*d)*T,t[4]=y*T,t[5]=(c*m*r-g*f*r+g*s*d-e*m*d-c*s*p+e*f*p)*T,t[6]=(g*h*r-o*m*r-g*s*l+e*m*l+o*s*p-e*h*p)*T,t[7]=(o*f*r-c*h*r+c*s*l-e*f*l-o*s*d+e*h*d)*T,t[8]=_*T,t[9]=(g*u*r-c*v*r-g*n*d+e*v*d+c*n*p-e*u*p)*T,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*T,t[11]=(c*a*r-o*u*r-c*n*l+e*u*l+o*n*d-e*a*d)*T,t[12]=S*T,t[13]=(c*v*s-g*u*s+g*n*f-e*v*f-c*n*m+e*u*m)*T,t[14]=(g*a*s-o*v*s-g*n*h+e*v*h+o*n*m-e*a*m)*T,t[15]=(o*u*s-c*a*s+c*n*h-e*u*h-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,h=t.z,l=r*o,c=r*a;return this.set(l*o+n,l*a-s*h,l*h+s*a,0,l*a+s*h,c*a+n,c*h-s*o,0,l*h-s*a,c*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,l=r+r,c=o+o,u=a+a,f=r*l,d=r*c,g=r*u,v=o*c,m=o*u,p=a*u,x=h*l,y=h*c,_=h*u,S=n.x,M=n.y,T=n.z;return s[0]=(1-(v+p))*S,s[1]=(d+_)*S,s[2]=(g-y)*S,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(f+p))*M,s[6]=(m+x)*M,s[7]=0,s[8]=(g+y)*T,s[9]=(m-x)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),a=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);let l=1/r,c=1/o,u=1/a;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=c,En.elements[5]*=c,En.elements[6]*=c,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Cn,h=!1){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,v;if(h)g=r/(o-r),v=o*r/(o-r);else if(a===Cn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===js)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Cn,h=!1){let l=this.elements,c=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,v;if(h)g=1/(o-r),v=o/(o-r);else if(a===Cn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===js)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},hs=new X,En=new te,If=new X(0,0,0),Pf=new X(1,1,1),yi=new X,Or=new X,on=new X,Bc=new te,kc=new si,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],l=s[5],c=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kc.setFromEuler(this),this.setFromQuaternion(kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lf=0,zc=new X,us=new si,Kn=new te,Br=new X,Ws=new X,Df=new X,Uf=new si,Vc=new X(1,0,0),Hc=new X(0,1,0),Gc=new X(0,0,1),Wc={type:"added"},Nf={type:"removed"},fs={type:"childadded",child:null},Qa={type:"childremoved",child:null},de=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new _n,n=new si,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Yt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Vc,t)}rotateY(t){return this.rotateOnAxis(Hc,t)}rotateZ(t){return this.rotateOnAxis(Gc,t)}translateOnAxis(t,e){return zc.copy(t).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vc,t)}translateY(t){return this.translateOnAxis(Hc,t)}translateZ(t){return this.translateOnAxis(Gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Br.copy(t):Br.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Ws,Br,this.up):Kn.lookAt(Br,Ws,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(Kn),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wc),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nf),Qa.child=t,this.dispatchEvent(Qa),Qa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wc),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,Df),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let u=h[l];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),l=o(t.textures),c=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let h=[];for(let l in a){let c=a[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};de.DEFAULT_UP=new X(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new X,jn=new X,tl=new X,Qn=new X,ds=new X,ps=new X,Xc=new X,el=new X,nl=new X,il=new X,sl=new _e,rl=new _e,ol=new _e,Si=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),jn.subVectors(n,e),tl.subVectors(t,e);let o=An.dot(An),a=An.dot(jn),h=An.dot(tl),l=jn.dot(jn),c=jn.dot(tl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*h-a*c)*f,g=(o*c-a*h)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,h){return this.getBarycoord(t,e,n,s,Qn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Qn.x),h.addScaledVector(o,Qn.y),h.addScaledVector(a,Qn.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return sl.setScalar(0),rl.setScalar(0),ol.setScalar(0),sl.fromBufferAttribute(t,e),rl.fromBufferAttribute(t,n),ol.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sl,r.x),o.addScaledVector(rl,r.y),o.addScaledVector(ol,r.z),o}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),jn.subVectors(t,e),An.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),An.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ds.subVectors(s,n),ps.subVectors(r,n),el.subVectors(t,n);let h=ds.dot(el),l=ps.dot(el);if(h<=0&&l<=0)return e.copy(n);nl.subVectors(t,s);let c=ds.dot(nl),u=ps.dot(nl);if(c>=0&&u<=c)return e.copy(s);let f=h*u-c*l;if(f<=0&&h>=0&&c<=0)return o=h/(h-c),e.copy(n).addScaledVector(ds,o);il.subVectors(t,r);let d=ds.dot(il),g=ps.dot(il);if(g>=0&&d<=g)return e.copy(r);let v=d*l-h*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ps,a);let m=c*g-d*u;if(m<=0&&u-c>=0&&d-g>=0)return Xc.subVectors(r,s),a=(u-c)/(u-c+(d-g)),e.copy(s).addScaledVector(Xc,a);let p=1/(m+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(ds,o).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},kr={h:0,s:0,l:0};function al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Ol(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=al(o,r,t+1/3),this.g=al(o,r,t),this.b=al(o,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=Kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return re.workingToColorSpace(Ve.copy(this),t),Math.round(Qt(Ve.r*255,0,255))*65536+Math.round(Qt(Ve.g*255,0,255))*256+Math.round(Qt(Ve.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,l,c=(a+o)/2;if(a===o)h=0,l=0;else{let u=o-a;switch(l=c<=.5?u/(o+a):u/(2-o-a),o){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=De){re.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(kr);let n=Js(Mi.h,kr.h,e),s=Js(Mi.s,kr.s,e),r=Js(Mi.l,kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new It;It.NAMES=Kh;var Ff=0,ri=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=ni,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qr,this.blendDst=to,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ni&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qr&&(n.blendSrc=this.blendSrc),this.blendDst!==to&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},nn=class extends ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new X,zr=new oe,Of=0,be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),n=qe(n,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}};var Ts=class extends be{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var ir=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sr=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var On=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bf=0,xn=new te,ll=new de,ms=new X,an=new Rn,Xs=new Rn,Be=new X,cn=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kl(t)?sr:ir)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return ll.lookAt(t),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new On(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(an.min,Xs.min),an.expandByPoint(Be),Be.addVectors(an.max,Xs.max),an.expandByPoint(Be)):(an.expandByPoint(Xs.min),an.expandByPoint(Xs.max))}an.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)Be.fromBufferAttribute(a,l),h&&(ms.fromBufferAttribute(t,l),Be.add(ms)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let L=0;L<n.count;L++)a[L]=new X,h[L]=new X;let l=new X,c=new X,u=new X,f=new oe,d=new oe,g=new oe,v=new X,m=new X;function p(L,E,R){l.fromBufferAttribute(n,L),c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,R),c.sub(l),u.sub(l),d.sub(f),g.sub(f);let O=1/(d.x*g.y-g.x*d.y);isFinite(O)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(O),m.copy(u).multiplyScalar(d.x).addScaledVector(c,-g.x).multiplyScalar(O),a[L].add(v),a[E].add(v),a[R].add(v),h[L].add(m),h[E].add(m),h[R].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,E=x.length;L<E;++L){let R=x[L],O=R.start,F=R.count;for(let B=O,w=O+F;B<w;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new X,_=new X,S=new X,M=new X;function T(L){S.fromBufferAttribute(s,L),M.copy(S);let E=a[L];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),_.crossVectors(M,E);let O=_.dot(h[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,O)}for(let L=0,E=x.length;L<E;++L){let R=x[L],O=R.start,F=R.count;for(let B=O,w=O+F;B<w;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new X,r=new X,o=new X,a=new X,h=new X,l=new X,c=new X,u=new X;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,g),h.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(c),h.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,h){let l=a.array,c=a.itemSize,u=a.normalized,f=new l.constructor(h.length*c),d=0,g=0;for(let v=0,m=h.length;v<m;v++){a.isInterleavedBufferAttribute?d=h[v]*a.data.stride+a.offset:d=h[v]*c;for(let p=0;p<c;p++)f[g++]=l[d++]}return new be(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],l=t(h,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let h=[],l=r[a];for(let c=0,u=l.length;c<u;c++){let f=l[c],d=t(f,n);h.push(d)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let l=n[h];t.data.attributes[h]=l.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];c.push(d.toJSON(t.data))}c.length>0&&(s[h]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],u=r[l];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qc=new te,ki=new er,Vr=new kn,Yc=new X,Hr=new X,Gr=new X,Wr=new X,cl=new X,Xr=new X,Zc=new X,qr=new X,Ue=class extends de{constructor(t=new cn,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Xr.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let c=a[h],u=r[h];c!==0&&(cl.fromBufferAttribute(u,t),o?Xr.addScaledVector(cl,c):Xr.addScaledVector(cl.sub(e),c))}e.add(Xr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(Vr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Vr,Yc)===null||ki.origin.distanceToSquared(Yc)>(t.far-t.near)**2))&&(qc.copy(r).invert(),ki.copy(t.ray).applyMatrix4(qc),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,S=y;_<S;_+=3){let M=a.getX(_),T=a.getX(_+1),L=a.getX(_+2);s=Yr(this,p,t,n,l,c,u,M,T,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Yr(this,o,t,n,l,c,u,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),y=Math.min(h.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,S=y;_<S;_+=3){let M=_,T=_+1,L=_+2;s=Yr(this,p,t,n,l,c,u,M,T,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(h.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=m,y=m+1,_=m+2;s=Yr(this,o,t,n,l,c,u,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function kf(i,t,e,n,s,r,o,a){let h;if(t.side===$e?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,t.side===ei,a),h===null)return null;qr.copy(a),qr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(qr);return l<e.near||l>e.far?null:{distance:l,point:qr.clone(),object:i}}function Yr(i,t,e,n,s,r,o,a,h,l){i.getVertexPosition(a,Hr),i.getVertexPosition(h,Gr),i.getVertexPosition(l,Wr);let c=kf(i,t,e,n,Hr,Gr,Wr,Zc);if(c){let u=new X;Si.getBarycoord(Zc,Hr,Gr,Wr,u),s&&(c.uv=Si.getInterpolatedAttribute(s,a,h,l,u,new oe)),r&&(c.uv1=Si.getInterpolatedAttribute(r,a,h,l,u,new oe)),o&&(c.normal=Si.getInterpolatedAttribute(o,a,h,l,u,new X),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:h,c:l,normal:new X,materialIndex:0};Si.getNormal(Hr,Gr,Wr,f.normal),c.face=f,c.barycoord=u}return c}var Ye=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],l=[],c=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new On(l,3)),this.setAttribute("normal",new On(c,3)),this.setAttribute("uv",new On(u,2));function g(v,m,p,x,y,_,S,M,T,L,E){let R=_/T,O=S/L,F=_/2,B=S/2,w=M/2,D=T+1,N=L+1,U=0,P=0,k=new X;for(let W=0;W<N;W++){let q=W*O-B;for(let tt=0;tt<D;tt++){let ot=tt*R-F;k[v]=ot*x,k[m]=q*y,k[p]=w,l.push(k.x,k.y,k.z),k[v]=0,k[m]=0,k[p]=M>0?1:-1,c.push(k.x,k.y,k.z),u.push(tt/T),u.push(1-W/L),U+=1}}for(let W=0;W<L;W++)for(let q=0;q<T;q++){let tt=f+q+D*W,ot=f+q+D*(W+1),vt=f+(q+1)+D*(W+1),Tt=f+(q+1)+D*W;h.push(tt,ot,Tt),h.push(ot,vt,Tt),P+=6}a.addGroup(d,P,E),d+=P,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Ki(i[e]);for(let s in n)t[s]=n[s]}return t}function zf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var jh={clone:Ki,merge:He},Vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vf,this.fragmentShader=Hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},rr=class extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new X,Jc=new oe,$c=new oe,je=class extends rr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,$c),e.subVectors($c,Jc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/l,s*=o.width/h,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gs=-90,xs=1,ao=class extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(gs,xs,t,e);s.layers=this.layers,this.add(s);let r=new je(gs,xs,t,e);r.layers=this.layers,this.add(r);let o=new je(gs,xs,t,e);o.layers=this.layers,this.add(o);let a=new je(gs,xs,t,e);a.layers=this.layers,this.add(a);let h=new je(gs,xs,t,e);h.layers=this.layers,this.add(h);let l=new je(gs,xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,h]=e;for(let l of e)this.remove(l);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,l,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},or=class extends en{constructor(t=[],e=Zi,n,s,r,o,a,h,l,c){super(t,e,n,s,r,o,a,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lo=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ci});r.uniforms.tEquirect.value=e;let o=new Ue(s,r),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=ln),new ao(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qe=class extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gf={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var oi=class extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Kc=new X,jc=new _e,Qc=new _e,Wf=new X,th=new te,Zr=new X,hl=new kn,eh=new te,ul=new er,ar=class extends Ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pl,this.bindMatrix=new te,this.bindMatrixInverse=new te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Zr),this.boundingBox.expandByPoint(Zr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Zr),this.boundingSphere.expandByPoint(Zr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(s),t.ray.intersectsSphere(hl)!==!1&&(eh.copy(s).invert(),ul.copy(t.ray).applyMatrix4(eh),!(this.boundingBox!==null&&ul.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ul)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===pl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Oh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;jc.fromBufferAttribute(s.attributes.skinIndex,t),Qc.fromBufferAttribute(s.attributes.skinWeight,t),Kc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Qc.getComponent(r);if(o!==0){let a=jc.getComponent(r);th.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Wf.copy(Kc).applyMatrix4(th),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},co=class extends de{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wi=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,h,l=tn,c=tn,u,f){super(null,o,a,h,l,c,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nh=new te,Xf=new te,lr=class i{constructor(t=[],e=[]){this.uuid=$i(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new te)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new te;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Xf;nh.multiplyMatrices(a,e[r]),nh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Wi(e,t,t,un,yn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new co),this.bones.push(o),this.boneInverses.push(new te().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},ai=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new te,ih=new te,Jr=[],sh=new Rn,qf=new te,qs=new Ue,Ys=new kn,ke=class extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),sh.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(sh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),Ys.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),ih.multiplyMatrices(n,_s),qs.matrixWorld=ih,qs.raycast(t,Jr);for(let o=0,a=Jr.length;o<a;o++){let h=Jr[o];h.instanceId=r,h.object=this,e.push(h)}Jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(s*this.count),s,this.count,Oo,yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,h=s*t;r[h]=a,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fl=new X,Yf=new X,Zf=new Yt,Fn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fl.subVectors(n,e).cross(Yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(fl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zf.getNormalMatrix(t),s=this.coplanarPoint(fl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new kn,Jf=new oe(.5,.5),$r=new X,As=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],y=r[13],_=r[14],S=r[15];if(s[0].setComponents(l-o,d-c,p-g,S-x).normalize(),s[1].setComponents(l+o,d+c,p+g,S+x).normalize(),s[2].setComponents(l+a,d+u,p+v,S+y).normalize(),s[3].setComponents(l-a,d-u,p-v,S-y).normalize(),n)s[4].setComponents(h,f,m,_).normalize(),s[5].setComponents(l-h,d-f,p-m,S-_).normalize();else if(s[4].setComponents(l-h,d-f,p-m,S-_).normalize(),e===Cn)s[5].setComponents(l+h,d+f,p+m,S+_).normalize();else if(e===js)s[5].setComponents(h,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);let e=Jf.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cr=class extends en{constructor(t,e,n=Ri,s,r,o,a=tn,h=tn,l,c=Ms,u=1){if(c!==Ms&&c!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,h,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hr=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var li=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),h=Math.floor(s),l=a+1,c=h+1,u=t/a,f=e/h,d=[],g=[],v=[],m=[];for(let p=0;p<c;p++){let x=p*f-o;for(let y=0;y<l;y++){let _=y*u-r;g.push(_,-x,0),v.push(0,0,1),m.push(y/a),m.push(1-p/h)}}for(let p=0;p<h;p++)for(let x=0;x<a;x++){let y=x+l*p,_=x+l*(p+1),S=x+1+l*(p+1),M=x+1+l*p;d.push(y,_,M),d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new On(g,3)),this.setAttribute("normal",new On(v,3)),this.setAttribute("uv",new On(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ur=class extends ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Je=class extends ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ho=class extends ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uo=class extends ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Kr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gl:r=t,a=2*e-n;break;case xl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case gl:o=t,h=2*n-e;break;case xl:o=1,h=n+s[1]-s[0];break;default:o=t-1,h=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(h-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,l=h-a,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let S=0;S!==a;++S)r[S]=p*o[c+S]+x*o[l+S]+y*o[h+S]+_*o[u+S];return r}},po=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,l=h-a,c=(n-e)/(s-e),u=1-c;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[h+f]*c;return r}},mo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $s:e=this.InterpolantFactoryMethodDiscrete;break;case io:e=this.InterpolantFactoryMethodLinear;break;case jr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return jr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&$f(s))for(let a=0,h=s.length;a!==h;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jr,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(s)h=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,h=o*n,l=0;l!==n;++l)e[h+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=io;var Ei=class extends hn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=$s;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};go.prototype.ValueTypeName="color";var xo=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="number";var _o=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-e)/(s-e),l=t*a;for(let c=l+a;l!==c;l+=4)si.slerpFlat(r,0,o,l-a,o,l,h);return r}},fr=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends hn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=$s;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="vector";var yo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qh=new yo,Mo=class{constructor(t){this.manager=t!==void 0?t:Qh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},qi=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dl=new te,rh=new X,oh=new X,yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(oh),e.updateMatrixWorld(),dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var In=class extends rr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,h=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ml=class extends yl{constructor(){super(new In(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zn=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new Ml}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var pr=class extends cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bo=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Vl="\\[\\]\\.:\\/",Kf=new RegExp("["+Vl+"]","g"),Hl="[^"+Vl+"]",jf="[^"+Vl.replace("\\.","")+"]",Qf=/((?:WC+[\/:])*)/.source.replace("WC",Hl),td=/(WCOD+)?/.source.replace("WCOD",jf),ed=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),nd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),id=new RegExp("^"+Qf+td+ed+nd+"$"),sd=["material","materials","bones","map"],bl=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kf,"")}static parseTrackName(t){let e=id.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=n(a.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=bl;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yx=new Float32Array(1);function Gl(i,t,e,n){let s=rd(n);switch(e){case Ll:return i*t;case Oo:return i*t/s.components*s.byteLength;case Bo:return i*t/s.components*s.byteLength;case Ul:return i*t*2/s.components*s.byteLength;case ko:return i*t*2/s.components*s.byteLength;case Dl:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case zo:return i*t*4/s.components*s.byteLength;case _r:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Wo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Go:return Math.max(i,8)*Math.max(t,8)/2;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case la:case ca:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ua:case fa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rd(i){switch(i){case Pn:case Cl:return{byteLength:1,components:1};case Cs:case Rl:case Rs:return{byteLength:2,components:1};case No:case Fo:return{byteLength:2,components:4};case Ri:case Uo:case yn:return{byteLength:4,components:1};case Il:case Pl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Su(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ad(i){let t=new WeakMap;function e(a,h){let l=a.array,c=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,l,c),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,h,l){let c=h.array,u=h.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,c);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(l,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(i.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,h));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,h),l.version=a.version}}return{get:s,remove:r,update:o}}var ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cd=`#ifdef USE_ALPHAHASH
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
#endif`,hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pd=`#ifdef USE_AOMAP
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
#endif`,md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gd=`#ifdef USE_BATCHING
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
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Md=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pd=`#define PI 3.141592653589793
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
} // validated`,Ld=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dd=`vec3 transformedNormal = objectNormal;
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
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jd=`#ifdef USE_GRADIENTMAP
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
}`,$d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rp=`PhysicalMaterial material;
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
#endif`,op=`struct PhysicalMaterial {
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
}`,ap=`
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,_p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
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
#endif`,wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ip=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qp=`float getShadowMask() {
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
}`,Yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,gm=`#define DISTANCE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,bm=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,wm=`#define LAMBERT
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
}`,Tm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Cm=`#define NORMAL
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
}`,Rm=`#define PHONG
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
}`,Im=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Dm=`#define TOON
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
}`,Um=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 color;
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
}`,km=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:ld,alphahash_pars_fragment:cd,alphamap_fragment:hd,alphamap_pars_fragment:ud,alphatest_fragment:fd,alphatest_pars_fragment:dd,aomap_fragment:pd,aomap_pars_fragment:md,batching_pars_vertex:gd,batching_vertex:xd,begin_vertex:_d,beginnormal_vertex:vd,bsdfs:yd,iridescence_fragment:Md,bumpmap_pars_fragment:bd,clipping_planes_fragment:Sd,clipping_planes_pars_fragment:wd,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ed,color_fragment:Ad,color_pars_fragment:Cd,color_pars_vertex:Rd,color_vertex:Id,common:Pd,cube_uv_reflection_fragment:Ld,defaultnormal_vertex:Dd,displacementmap_pars_vertex:Ud,displacementmap_vertex:Nd,emissivemap_fragment:Fd,emissivemap_pars_fragment:Od,colorspace_fragment:Bd,colorspace_pars_fragment:kd,envmap_fragment:zd,envmap_common_pars_fragment:Vd,envmap_pars_fragment:Hd,envmap_pars_vertex:Gd,envmap_physical_pars_fragment:tp,envmap_vertex:Wd,fog_vertex:Xd,fog_pars_vertex:qd,fog_fragment:Yd,fog_pars_fragment:Zd,gradientmap_pars_fragment:Jd,lightmap_pars_fragment:$d,lights_lambert_fragment:Kd,lights_lambert_pars_fragment:jd,lights_pars_begin:Qd,lights_toon_fragment:ep,lights_toon_pars_fragment:np,lights_phong_fragment:ip,lights_phong_pars_fragment:sp,lights_physical_fragment:rp,lights_physical_pars_fragment:op,lights_fragment_begin:ap,lights_fragment_maps:lp,lights_fragment_end:cp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:fp,logdepthbuf_vertex:dp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:xp,metalnessmap_fragment:_p,metalnessmap_pars_fragment:vp,morphinstance_vertex:yp,morphcolor_vertex:Mp,morphnormal_vertex:bp,morphtarget_pars_vertex:Sp,morphtarget_vertex:wp,normal_fragment_begin:Tp,normal_fragment_maps:Ep,normal_pars_fragment:Ap,normal_pars_vertex:Cp,normal_vertex:Rp,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Up,opaque_fragment:Np,packing:Fp,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:kp,dithering_pars_fragment:zp,roughnessmap_fragment:Vp,roughnessmap_pars_fragment:Hp,shadowmap_pars_fragment:Gp,shadowmap_pars_vertex:Wp,shadowmap_vertex:Xp,shadowmask_pars_fragment:qp,skinbase_vertex:Yp,skinning_pars_vertex:Zp,skinning_vertex:Jp,skinnormal_vertex:$p,specularmap_fragment:Kp,specularmap_pars_fragment:jp,tonemapping_fragment:Qp,tonemapping_pars_fragment:tm,transmission_fragment:em,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:om,background_vert:am,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:hm,cube_vert:um,cube_frag:fm,depth_vert:dm,depth_frag:pm,distanceRGBA_vert:mm,distanceRGBA_frag:gm,equirect_vert:xm,equirect_frag:_m,linedashed_vert:vm,linedashed_frag:ym,meshbasic_vert:Mm,meshbasic_frag:bm,meshlambert_vert:Sm,meshlambert_frag:wm,meshmatcap_vert:Tm,meshmatcap_frag:Em,meshnormal_vert:Am,meshnormal_frag:Cm,meshphong_vert:Rm,meshphong_frag:Im,meshphysical_vert:Pm,meshphysical_frag:Lm,meshtoon_vert:Dm,meshtoon_frag:Um,points_vert:Nm,points_frag:Fm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:km,sprite_frag:zm},_t={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Hn={basic:{uniforms:He([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:He([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new It(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:He([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:He([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:He([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new It(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:He([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:He([_t.points,_t.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:He([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:He([_t.common,_t.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:He([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:He([_t.sprite,_t.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:He([_t.common,_t.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:He([_t.lights,_t.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Hn.physical={uniforms:He([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var ga={r:0,b:0,g:0},ji=new _n,Vm=new te;function Hm(i,t,e,n,s,r,o){let a=new It(0),h=r===!0?0:1,l,c,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1,S=g(y);S===null?p(a,h):S&&S.isColor&&(p(S,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===gr)?(c===void 0&&(c=new Ue(new Ye(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Ki(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ji.copy(_.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),c.material.uniforms.envMap.value=S,c.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(ji)),c.material.toneMapped=re.getTransfer(S.colorSpace)!==ue,(u!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ue(new li(2,2),new Ze({name:"BackgroundMaterial",uniforms:Ki(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=re.getTransfer(S.colorSpace)!==ue,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(ga,zl(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,_,o)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),h=_,p(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,p(a,h)},render:v,addToRenderList:m,dispose:x}}function Gm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(R,O,F,B,w){let D=!1,N=u(B,F,O);r!==N&&(r=N,l(r.object)),D=d(R,B,F,w),D&&g(R,B,F,w),w!==null&&t.update(w,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,_(R,O,F,B),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(w).buffer))}function h(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function c(R){return i.deleteVertexArray(R)}function u(R,O,F){let B=F.wireframe===!0,w=n[R.id];w===void 0&&(w={},n[R.id]=w);let D=w[O.id];D===void 0&&(D={},w[O.id]=D);let N=D[B];return N===void 0&&(N=f(h()),D[B]=N),N}function f(R){let O=[],F=[],B=[];for(let w=0;w<e;w++)O[w]=0,F[w]=0,B[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:B,object:R,attributes:{},index:null}}function d(R,O,F,B){let w=r.attributes,D=O.attributes,N=0,U=F.getAttributes();for(let P in U)if(U[P].location>=0){let W=w[P],q=D[P];if(q===void 0&&(P==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),P==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),W===void 0||W.attribute!==q||q&&W.data!==q.data)return!0;N++}return r.attributesNum!==N||r.index!==B}function g(R,O,F,B){let w={},D=O.attributes,N=0,U=F.getAttributes();for(let P in U)if(U[P].location>=0){let W=D[P];W===void 0&&(P==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),P==="instanceColor"&&R.instanceColor&&(W=R.instanceColor));let q={};q.attribute=W,W&&W.data&&(q.data=W.data),w[P]=q,N++}r.attributes=w,r.attributesNum=N,r.index=B}function v(){let R=r.newAttributes;for(let O=0,F=R.length;O<F;O++)R[O]=0}function m(R){p(R,0)}function p(R,O){let F=r.newAttributes,B=r.enabledAttributes,w=r.attributeDivisors;F[R]=1,B[R]===0&&(i.enableVertexAttribArray(R),B[R]=1),w[R]!==O&&(i.vertexAttribDivisor(R,O),w[R]=O)}function x(){let R=r.newAttributes,O=r.enabledAttributes;for(let F=0,B=O.length;F<B;F++)O[F]!==R[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function y(R,O,F,B,w,D,N){N===!0?i.vertexAttribIPointer(R,O,F,w,D):i.vertexAttribPointer(R,O,F,B,w,D)}function _(R,O,F,B){v();let w=B.attributes,D=F.getAttributes(),N=O.defaultAttributeValues;for(let U in D){let P=D[U];if(P.location>=0){let k=w[U];if(k===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(k=R.instanceColor)),k!==void 0){let W=k.normalized,q=k.itemSize,tt=t.get(k);if(tt===void 0)continue;let ot=tt.buffer,vt=tt.type,Tt=tt.bytesPerElement,Y=vt===i.INT||vt===i.UNSIGNED_INT||k.gpuType===Uo;if(k.isInterleavedBufferAttribute){let Q=k.data,nt=Q.stride,wt=k.offset;if(Q.isInstancedInterleavedBuffer){for(let Et=0;Et<P.locationSize;Et++)p(P.location+Et,Q.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Et=0;Et<P.locationSize;Et++)m(P.location+Et);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Et=0;Et<P.locationSize;Et++)y(P.location+Et,q/P.locationSize,vt,W,nt*Tt,(wt+q/P.locationSize*Et)*Tt,Y)}else{if(k.isInstancedBufferAttribute){for(let Q=0;Q<P.locationSize;Q++)p(P.location+Q,k.meshPerAttribute);R.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Q=0;Q<P.locationSize;Q++)m(P.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Q=0;Q<P.locationSize;Q++)y(P.location+Q,q/P.locationSize,vt,W,q*Tt,q/P.locationSize*Q*Tt,Y)}}else if(N!==void 0){let W=N[U];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(P.location,W);break;case 3:i.vertexAttrib3fv(P.location,W);break;case 4:i.vertexAttrib4fv(P.location,W);break;default:i.vertexAttrib1fv(P.location,W)}}}}x()}function S(){L();for(let R in n){let O=n[R];for(let F in O){let B=O[F];for(let w in B)c(B[w].object),delete B[w];delete O[F]}delete n[R]}}function M(R){if(n[R.id]===void 0)return;let O=n[R.id];for(let F in O){let B=O[F];for(let w in B)c(B[w].object),delete B[w];delete O[F]}delete n[R.id]}function T(R){for(let O in n){let F=n[O];if(F[R.id]===void 0)continue;let B=F[R.id];for(let w in B)c(B[w].object),delete B[w];delete F[R.id]}}function L(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Wm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let g=0;g<u;g++)d+=c[g];e.update(d,n,1)}function h(l,c,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],c[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,c,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=c[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}function Xm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==un&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let L=T===Rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Pn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==yn&&!L)}function h(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:S,maxSamples:M}}function qm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fn,a=new Yt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?c(null):l();else{let x=r?0:n,y=x*4,_=p.clippingState||null;h.value=_,_=c(g,f,y,d);for(let S=0;S!==y;++S)_[S]=e[S];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=h.value,g!==!0||m===null){let p=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==v;++y,_+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Ym(i){let t=new WeakMap;function e(o,a){return a===Po?o.mapping=Zi:a===Lo&&(o.mapping=Ji),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Po||a===Lo)if(t.has(o)){let h=t.get(o).texture;return e(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let l=new lo(h.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let h=t.get(a);h!==void 0&&(t.delete(a),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ds=4,tu=[.125,.215,.35,.446,.526,.582],es=20,Wl=new In,eu=new It,Xl=null,ql=0,Yl=0,Zl=!1,ts=(1+Math.sqrt(5))/2,Ls=1/ts,nu=[new X(-ts,Ls,0),new X(ts,Ls,0),new X(-Ls,0,ts),new X(Ls,0,ts),new X(0,ts,-Ls),new X(0,ts,Ls),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Zm=new X,va=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zm}=r;Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,n,s,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=Zl,t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zi||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Rs,format:un,colorSpace:Gi,depthBuffer:!1},s=iu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jm(r)),this._blurMaterial=$m(r,t,e)}return s}_compileMaterial(t){let e=new Ue(this._lodPlanes[0],t);this._renderer.compile(e,Wl)}_sceneToCubeUV(t,e,n,s,r){let h=new je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(eu),u.toneMapping=hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new nn({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),m=new Ue(new Ye,v),p=!1,x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,p=!0):(v.color.copy(eu),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(h.up.set(0,l[y],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+c[y],r.y,r.z)):_===1?(h.up.set(0,0,l[y]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+c[y],r.z)):(h.up.set(0,l[y],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+c[y]));let S=this._cubeSize;xa(s,_*S,y>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(m,h),u.render(t,h)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Zi||t.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let h=this._cubeSize;xa(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(o,Wl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nu[(s-r-1)%nu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let h=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Ue(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*es-1),v=r/g,m=isFinite(r)?1+Math.floor(c*v):es;m>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);let p=[],x=0;for(let T=0;T<es;++T){let L=T/v,E=Math.exp(-L*L/2);p.push(E),T===0?x+=E:T<m&&(x+=2*E)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],S=3*_*(s>y-Ds?s-y+Ds:0),M=4*(this._cubeSize-_);xa(e,S,M,3*_,2*_),h.setRenderTarget(e),h.render(u,Wl)}};function Jm(i){let t=[],e=[],n=[],s=i,r=i-Ds+1+tu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let h=1/a;o>i-Ds?h=tu[o-i+Ds-1]:o===0&&(h=0),n.push(h);let l=1/(a-2),c=-l,u=1+l,f=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let M=0;M<d;M++){let T=M%3*2/3-1,L=M>2?0:-1,E=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];x.set(E,v*g*M),y.set(f,m*g*M);let R=[M,M,M,M,M,M];_.set(R,p*g*M)}let S=new cn;S.setAttribute("position",new be(x,v)),S.setAttribute("uv",new be(y,m)),S.setAttribute("faceIndex",new be(_,p)),t.push(S),s>Ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function iu(i,t,e){let n=new Bn(i,t,e);return n.texture.mapping=gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $m(i,t,e){let n=new Float32Array(es),s=new X(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function su(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function ru(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function sc(){return`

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
	`}function Km(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let h=a.mapping,l=h===Po||h===Lo,c=h===Zi||h===Ji;if(l||c){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new va(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||c&&d&&s(d)?(e===null&&(e=new va(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let h=0,l=6;for(let c=0;c<l;c++)a[c]!==void 0&&h++;return h===l}function r(a){let h=a.target;h.removeEventListener("dispose",r);let l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function jm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qm(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function h(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let y=0,_=x.length;y<_;y+=3){let S=x[y+0],M=x[y+1],T=x[y+2];f.push(S,M,M,T,T,S)}}else if(g!==void 0){let x=g.array;v=g.version;for(let y=0,_=x.length/3-1;y<_;y+=3){let S=y+0,M=y+1,T=y+2;f.push(S,M,M,T,T,S)}}else return;let m=new(kl(f)?sr:ir)(f,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function c(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:h,getWireframeAttribute:c}}function tg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function h(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function c(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*v[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function eg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ng(i,t,e){let n=new WeakMap,s=new _e;function r(o,a,h){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,f=n.get(a);if(f===void 0||f.count!==u){let E=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*S*4*u),T=new tr(M,_,S,u);T.type=yn,T.needsUpdate=!0;let L=y*4;for(let R=0;R<u;R++){let O=m[R],F=p[R],B=x[R],w=_*S*4*R;for(let D=0;D<O.count;D++){let N=D*L;d===!0&&(s.fromBufferAttribute(O,D),M[w+N+0]=s.x,M[w+N+1]=s.y,M[w+N+2]=s.z,M[w+N+3]=0),g===!0&&(s.fromBufferAttribute(F,D),M[w+N+4]=s.x,M[w+N+5]=s.y,M[w+N+6]=s.z,M[w+N+7]=0),v===!0&&(s.fromBufferAttribute(B,D),M[w+N+8]=s.x,M[w+N+9]=s.y,M[w+N+10]=s.z,M[w+N+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new oe(_,S)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ig(i,t,e,n){let s=new WeakMap;function r(h){let l=n.render.frame,c=h.geometry,u=t.get(h,c);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==l&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,l))),h.isSkinnedMesh){let f=h.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(h){let l=h.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var wu=new en,ou=new cr(1,1),Tu=new tr,Eu=new oo,Au=new or,au=[],lu=[],cu=new Float32Array(16),hu=new Float32Array(9),uu=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=au[s];if(r===void 0&&(r=new Float32Array(s),au[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ya(i,t){let e=lu[t];e===void 0&&(e=new Int32Array(t),lu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;uu.set(n),i.uniformMatrix2fv(this.addr,!1,uu),Fe(e,n)}}function cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;hu.set(n),i.uniformMatrix3fv(this.addr,!1,hu),Fe(e,n)}}function hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;cu.set(n),i.uniformMatrix4fv(this.addr,!1,cu),Fe(e,n)}}function ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ou.compareFunction=Nl,r=ou):r=wu,e.setTexture2D(t||r,s)}function yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eu,s)}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Au,s)}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tu,s)}function Sg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return og;case 35666:return ag;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return bg}}function wg(i,t){i.uniform1fv(this.addr,t)}function Tg(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Eg(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ag(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function Cg(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rg(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ig(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pg(i,t){i.uniform1iv(this.addr,t)}function Lg(i,t){i.uniform2iv(this.addr,t)}function Dg(i,t){i.uniform3iv(this.addr,t)}function Ug(i,t){i.uniform4iv(this.addr,t)}function Ng(i,t){i.uniform1uiv(this.addr,t)}function Fg(i,t){i.uniform2uiv(this.addr,t)}function Og(i,t){i.uniform3uiv(this.addr,t)}function Bg(i,t){i.uniform4uiv(this.addr,t)}function kg(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wu,r[o])}function zg(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eu,r[o])}function Vg(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Au,r[o])}function Hg(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tu,r[o])}function Gg(i){switch(i){case 5126:return wg;case 35664:return Tg;case 35665:return Eg;case 35666:return Ag;case 35674:return Cg;case 35675:return Rg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Hg}}var $l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sg(e.type)}},Kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gg(e.type)}},jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function fu(i,t){i.seq.push(t),i.map[t.id]=t}function Wg(i,t,e){let n=i.name,s=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),o=Jl.lastIndex,a=r[1],h=r[2]==="]",l=r[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===s){fu(e,l===void 0?new $l(a,i,t):new Kl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new jl(a),fu(e,u)),e=u}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Wg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function du(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xg=37297,qg=0;function Yg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pu=new Yt;function Zg(i){re._getMatrix(pu,re.workingColorSpace,i);let t=`mat3( ${pu.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Ks:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yg(i.getShaderSource(t),a)}else return r}function Jg(i,t){let e=Zg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $g(i,t){let e;switch(t){case Ih:e="Linear";break;case Ph:e="Reinhard";break;case Lh:e="Cineon";break;case Dh:e="ACESFilmic";break;case Nh:e="AgX";break;case Fh:e="Neutral";break;case Uh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _a=new X;function Kg(){re.getLuminanceCoefficients(_a);let i=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function Qg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function br(i){return i!==""}function gu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(e0,i0)}var n0=new Map;function i0(i,t){let e=Kt[t];if(e===void 0){let n=n0.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}var s0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(i){return i.replace(s0,r0)}function r0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function o0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yi?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ch?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function a0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case Ji:t="ENVMAP_TYPE_CUBE";break;case gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function c0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Io:t="ENVMAP_BLENDING_MULTIPLY";break;case Ch:t="ENVMAP_BLENDING_MIX";break;case Rh:t="ENVMAP_BLENDING_ADD";break}return t}function h0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function u0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=o0(e),l=a0(e),c=l0(e),u=c0(e),f=h0(e),d=jg(e),g=Qg(r),v=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`)):(m=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==hi?$g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Jg("linearToOutputTexel",e.outputColorSpace),Kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),o=Ql(o),o=gu(o,e),o=xu(o,e),a=Ql(a),a=gu(a,e),a=xu(a,e),o=_u(o),a=_u(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=x+m+o,_=x+p+a,S=du(s,s.VERTEX_SHADER,y),M=du(s,s.FRAGMENT_SHADER,_);s.attachShader(v,S),s.attachShader(v,M),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(O){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(v)||"",B=s.getShaderInfoLog(S)||"",w=s.getShaderInfoLog(M)||"",D=F.trim(),N=B.trim(),U=w.trim(),P=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,M);else{let W=mu(s,S,"vertex"),q=mu(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+D+`
`+W+`
`+q)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||U==="")&&(k=!1);k&&(O.diagnostics={runnable:P,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(S),s.deleteShader(M),L=new Us(s,v),E=t0(s,v)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,Xg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=M,this}var f0=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ec(t),e.set(t,n)),n}},ec=class{constructor(t){this.id=f0++,this.code=t,this.usedTimes=0}};function d0(i,t,e,n,s,r,o){let a=new nr,h=new tc,l=new Set,c=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,R,O,F,B){let w=F.fog,D=B.geometry,N=E.isMeshStandardMaterial?F.environment:null,U=(E.isMeshStandardMaterial?e:t).get(E.envMap||N),P=U&&U.mapping===gr?U.image.height:null,k=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=W!==void 0?W.length:0,tt=0;D.morphAttributes.position!==void 0&&(tt=1),D.morphAttributes.normal!==void 0&&(tt=2),D.morphAttributes.color!==void 0&&(tt=3);let ot,vt,Tt,Y;if(k){let ce=Hn[k];ot=ce.vertexShader,vt=ce.fragmentShader}else ot=E.vertexShader,vt=E.fragmentShader,h.update(E),Tt=h.getVertexShaderID(E),Y=h.getFragmentShaderID(E);let Q=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),wt=B.isInstancedMesh===!0,Et=B.isBatchedMesh===!0,$t=!!E.map,Ie=!!E.matcap,A=!!U,st=!!E.aoMap,et=!!E.lightMap,ht=!!E.bumpMap,at=!!E.normalMap,Ot=!!E.displacementMap,mt=!!E.emissiveMap,Lt=!!E.metalnessMap,Zt=!!E.roughnessMap,le=E.anisotropy>0,I=E.clearcoat>0,b=E.dispersion>0,G=E.iridescence>0,K=E.sheen>0,rt=E.transmission>0,j=le&&!!E.anisotropyMap,Dt=I&&!!E.clearcoatMap,pt=I&&!!E.clearcoatNormalMap,Ut=I&&!!E.clearcoatRoughnessMap,Nt=G&&!!E.iridescenceMap,ft=G&&!!E.iridescenceThicknessMap,St=K&&!!E.sheenColorMap,Gt=K&&!!E.sheenRoughnessMap,Ft=!!E.specularMap,yt=!!E.specularColorMap,Jt=!!E.specularIntensityMap,z=rt&&!!E.transmissionMap,dt=rt&&!!E.thicknessMap,gt=!!E.gradientMap,Ct=!!E.alphaMap,ct=E.alphaTest>0,it=!!E.alphaHash,Pt=!!E.extensions,Xt=hi;E.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xt=i.toneMapping);let xe={shaderID:k,shaderType:E.type,shaderName:E.name,vertexShader:ot,fragmentShader:vt,defines:E.defines,customVertexShaderID:Tt,customFragmentShaderID:Y,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Et,batchingColor:Et&&B._colorsTexture!==null,instancing:wt,instancingColor:wt&&B.instanceColor!==null,instancingMorph:wt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Gi,alphaToCoverage:!!E.alphaToCoverage,map:$t,matcap:Ie,envMap:A,envMapMode:A&&U.mapping,envMapCubeUVHeight:P,aoMap:st,lightMap:et,bumpMap:ht,normalMap:at,displacementMap:f&&Ot,emissiveMap:mt,normalMapObjectSpace:at&&E.normalMapType===Vh,normalMapTangentSpace:at&&E.normalMapType===ma,metalnessMap:Lt,roughnessMap:Zt,anisotropy:le,anisotropyMap:j,clearcoat:I,clearcoatMap:Dt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Ut,dispersion:b,iridescence:G,iridescenceMap:Nt,iridescenceThicknessMap:ft,sheen:K,sheenColorMap:St,sheenRoughnessMap:Gt,specularMap:Ft,specularColorMap:yt,specularIntensityMap:Jt,transmission:rt,transmissionMap:z,thicknessMap:dt,gradientMap:gt,opaque:E.transparent===!1&&E.blending===ni&&E.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ct,alphaHash:it,combine:E.combine,mapUv:$t&&v(E.map.channel),aoMapUv:st&&v(E.aoMap.channel),lightMapUv:et&&v(E.lightMap.channel),bumpMapUv:ht&&v(E.bumpMap.channel),normalMapUv:at&&v(E.normalMap.channel),displacementMapUv:Ot&&v(E.displacementMap.channel),emissiveMapUv:mt&&v(E.emissiveMap.channel),metalnessMapUv:Lt&&v(E.metalnessMap.channel),roughnessMapUv:Zt&&v(E.roughnessMap.channel),anisotropyMapUv:j&&v(E.anisotropyMap.channel),clearcoatMapUv:Dt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:pt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:St&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&v(E.sheenRoughnessMap.channel),specularMapUv:Ft&&v(E.specularMap.channel),specularColorMapUv:yt&&v(E.specularColorMap.channel),specularIntensityMapUv:Jt&&v(E.specularIntensityMap.channel),transmissionMapUv:z&&v(E.transmissionMap.channel),thicknessMapUv:dt&&v(E.thicknessMap.channel),alphaMapUv:Ct&&v(E.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(at||le),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&($t||Ct),fog:!!w,useFog:E.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:B.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:tt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:$t&&E.map.isVideoTexture===!0&&re.getTransfer(E.map.colorSpace)===ue,decodeVideoTextureEmissive:mt&&E.emissiveMap.isVideoTexture===!0&&re.getTransfer(E.emissiveMap.colorSpace)===ue,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===vn,flipSided:E.side===$e,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Pt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&E.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function p(E){let R=[];if(E.shaderID?R.push(E.shaderID):(R.push(E.customVertexShaderID),R.push(E.customFragmentShaderID)),E.defines!==void 0)for(let O in E.defines)R.push(O),R.push(E.defines[O]);return E.isRawShaderMaterial===!1&&(x(R,E),y(R,E),R.push(i.outputColorSpace)),R.push(E.customProgramCacheKey),R.join()}function x(E,R){E.push(R.precision),E.push(R.outputColorSpace),E.push(R.envMapMode),E.push(R.envMapCubeUVHeight),E.push(R.mapUv),E.push(R.alphaMapUv),E.push(R.lightMapUv),E.push(R.aoMapUv),E.push(R.bumpMapUv),E.push(R.normalMapUv),E.push(R.displacementMapUv),E.push(R.emissiveMapUv),E.push(R.metalnessMapUv),E.push(R.roughnessMapUv),E.push(R.anisotropyMapUv),E.push(R.clearcoatMapUv),E.push(R.clearcoatNormalMapUv),E.push(R.clearcoatRoughnessMapUv),E.push(R.iridescenceMapUv),E.push(R.iridescenceThicknessMapUv),E.push(R.sheenColorMapUv),E.push(R.sheenRoughnessMapUv),E.push(R.specularMapUv),E.push(R.specularColorMapUv),E.push(R.specularIntensityMapUv),E.push(R.transmissionMapUv),E.push(R.thicknessMapUv),E.push(R.combine),E.push(R.fogExp2),E.push(R.sizeAttenuation),E.push(R.morphTargetsCount),E.push(R.morphAttributeCount),E.push(R.numDirLights),E.push(R.numPointLights),E.push(R.numSpotLights),E.push(R.numSpotLightMaps),E.push(R.numHemiLights),E.push(R.numRectAreaLights),E.push(R.numDirLightShadows),E.push(R.numPointLightShadows),E.push(R.numSpotLightShadows),E.push(R.numSpotLightShadowsWithMaps),E.push(R.numLightProbes),E.push(R.shadowMapType),E.push(R.toneMapping),E.push(R.numClippingPlanes),E.push(R.numClipIntersection),E.push(R.depthPacking)}function y(E,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),R.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){let R=g[E.type],O;if(R){let F=Hn[R];O=jh.clone(F.uniforms)}else O=E.uniforms;return O}function S(E,R){let O;for(let F=0,B=c.length;F<B;F++){let w=c[F];if(w.cacheKey===R){O=w,++O.usedTimes;break}}return O===void 0&&(O=new u0(i,R,E,r),c.push(O)),O}function M(E){if(--E.usedTimes===0){let R=c.indexOf(E);c[R]=c[c.length-1],c.pop(),E.destroy()}}function T(E){h.remove(E)}function L(){h.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:L}}function p0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function m0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function h(u,f,d,g,v,m){let p=o(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||m0),n.length>1&&n.sort(f||yu),s.length>1&&s.sort(f||yu)}function c(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:c,sort:l}}function g0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Mu,i.set(n,[o])):s>=r.length?(o=new Mu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function x0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new It};break;case"SpotLight":e={position:new X,direction:new X,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function _0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v0=0;function y0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M0(i){let t=new x0,e=_0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);let s=new X,r=new te,o=new te;function a(l){let c=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,y=0,_=0,S=0,M=0,T=0;l.sort(y0);for(let E=0,R=l.length;E<R;E++){let O=l[E],F=O.color,B=O.intensity,w=O.distance,D=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)c+=F.r*B,u+=F.g*B,f+=F.b*B;else if(O.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(O.sh.coefficients[N],B);T++}else if(O.isDirectionalLight){let N=t.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let U=O.shadow,P=e.get(O);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,n.directionalShadow[d]=P,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=O.shadow.matrix,x++}n.directional[d]=N,d++}else if(O.isSpotLight){let N=t.get(O);N.position.setFromMatrixPosition(O.matrixWorld),N.color.copy(F).multiplyScalar(B),N.distance=w,N.coneCos=Math.cos(O.angle),N.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),N.decay=O.decay,n.spot[v]=N;let U=O.shadow;if(O.map&&(n.spotLightMap[S]=O.map,S++,U.updateMatrices(O),O.castShadow&&M++),n.spotLightMatrix[v]=U.matrix,O.castShadow){let P=e.get(O);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,n.spotShadow[v]=P,n.spotShadowMap[v]=D,_++}v++}else if(O.isRectAreaLight){let N=t.get(O);N.color.copy(F).multiplyScalar(B),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),n.rectArea[m]=N,m++}else if(O.isPointLight){let N=t.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),N.distance=O.distance,N.decay=O.decay,O.castShadow){let U=O.shadow,P=e.get(O);P.shadowIntensity=U.intensity,P.shadowBias=U.bias,P.shadowNormalBias=U.normalBias,P.shadowRadius=U.radius,P.shadowMapSize=U.mapSize,P.shadowCameraNear=U.camera.near,P.shadowCameraFar=U.camera.far,n.pointShadow[g]=P,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=O.shadow.matrix,y++}n.point[g]=N,g++}else if(O.isHemisphereLight){let N=t.get(O);N.skyColor.copy(O.color).multiplyScalar(B),N.groundColor.copy(O.groundColor).multiplyScalar(B),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==x||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=T,L.directionalLength=d,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=x,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=T,n.version=v0++)}function h(l,c){let u=0,f=0,d=0,g=0,v=0,m=c.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:h,state:n}}function bu(i){let t=new M0(i),e=[],n=[];function s(c){l.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function h(c){t.setupView(e,c)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}function b0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bu(i),t.set(s,[a])):r>=o.length?(a=new bu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var S0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w0=`uniform sampler2D shadow_pass;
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
}`;function T0(i,t,e){let n=new As,s=new oe,r=new oe,o=new _e,a=new ho({depthPacking:zh}),h=new uo,l={},c=e.maxTextureSize,u={[ei]:$e,[$e]:ei,[vn]:vn},f=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:S0,fragmentShader:w0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new cn;g.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ue(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yi;let p=this.type;this.render=function(M,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let E=i.getRenderTarget(),R=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ci),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=p!==Vn&&this.type===Vn,w=p===Vn&&this.type!==Vn;for(let D=0,N=M.length;D<N;D++){let U=M[D],P=U.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let k=P.getFrameExtents();if(s.multiply(k),r.copy(P.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/k.x),s.x=r.x*k.x,P.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/k.y),s.y=r.y*k.y,P.mapSize.y=r.y)),P.map===null||B===!0||w===!0){let q=this.type!==Vn?{minFilter:tn,magFilter:tn}:{};P.map!==null&&P.map.dispose(),P.map=new Bn(s.x,s.y,q),P.map.texture.name=U.name+".shadowMap",P.camera.updateProjectionMatrix()}i.setRenderTarget(P.map),i.clear();let W=P.getViewportCount();for(let q=0;q<W;q++){let tt=P.getViewport(q);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),F.viewport(o),P.updateMatrices(U,q),n=P.getFrustum(),_(T,L,P.camera,U,this.type)}P.isPointLightShadow!==!0&&this.type===Vn&&x(P,L),P.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,R,O)};function x(M,T){let L=t.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Bn(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,L,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,L,d,v,null)}function y(M,T,L,E){let R=null,O=L.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)R=O;else if(R=L.isPointLight===!0?h:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let F=R.uuid,B=T.uuid,w=l[F];w===void 0&&(w={},l[F]=w);let D=w[B];D===void 0&&(D=R.clone(),w[B]=D,T.addEventListener("dispose",S)),R=D}if(R.visible=T.visible,R.wireframe=T.wireframe,E===Vn?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:u[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,L.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=L}return R}function _(M,T,L,E,R){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Vn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,M.matrixWorld);let B=t.update(M),w=M.material;if(Array.isArray(w)){let D=B.groups;for(let N=0,U=D.length;N<U;N++){let P=D[N],k=w[P.materialIndex];if(k&&k.visible){let W=y(M,k,E,R);M.onBeforeShadow(i,M,T,L,B,W,P),i.renderBufferDirect(L,null,B,W,M,P),M.onAfterShadow(i,M,T,L,B,W,P)}}}else if(w.visible){let D=y(M,w,E,R);M.onBeforeShadow(i,M,T,L,B,D,null),i.renderBufferDirect(L,null,B,D,M,null),M.onAfterShadow(i,M,T,L,B,D,null)}}let F=M.children;for(let B=0,w=F.length;B<w;B++)_(F[B],T,L,E,R)}function S(M){M.target.removeEventListener("dispose",S);for(let L in l){let E=l[L],R=M.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}var E0={[So]:wo,[To]:Co,[Eo]:Ro,[Hi]:Ao,[wo]:So,[Co]:To,[Ro]:Eo,[Ao]:Hi};function A0(i,t){function e(){let z=!1,dt=new _e,gt=null,Ct=new _e(0,0,0,0);return{setMask:function(ct){gt!==ct&&!z&&(i.colorMask(ct,ct,ct,ct),gt=ct)},setLocked:function(ct){z=ct},setClear:function(ct,it,Pt,Xt,xe){xe===!0&&(ct*=Xt,it*=Xt,Pt*=Xt),dt.set(ct,it,Pt,Xt),Ct.equals(dt)===!1&&(i.clearColor(ct,it,Pt,Xt),Ct.copy(dt))},reset:function(){z=!1,gt=null,Ct.set(-1,0,0,0)}}}function n(){let z=!1,dt=!1,gt=null,Ct=null,ct=null;return{setReversed:function(it){if(dt!==it){let Pt=t.get("EXT_clip_control");it?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),dt=it;let Xt=ct;ct=null,this.setClear(Xt)}},getReversed:function(){return dt},setTest:function(it){it?Q(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(it){gt!==it&&!z&&(i.depthMask(it),gt=it)},setFunc:function(it){if(dt&&(it=E0[it]),Ct!==it){switch(it){case So:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=it}},setLocked:function(it){z=it},setClear:function(it){ct!==it&&(dt&&(it=1-it),i.clearDepth(it),ct=it)},reset:function(){z=!1,gt=null,Ct=null,ct=null,dt=!1}}}function s(){let z=!1,dt=null,gt=null,Ct=null,ct=null,it=null,Pt=null,Xt=null,xe=null;return{setTest:function(ce){z||(ce?Q(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(ce){dt!==ce&&!z&&(i.stencilMask(ce),dt=ce)},setFunc:function(ce,Zn,Nn){(gt!==ce||Ct!==Zn||ct!==Nn)&&(i.stencilFunc(ce,Zn,Nn),gt=ce,Ct=Zn,ct=Nn)},setOp:function(ce,Zn,Nn){(it!==ce||Pt!==Zn||Xt!==Nn)&&(i.stencilOp(ce,Zn,Nn),it=ce,Pt=Zn,Xt=Nn)},setLocked:function(ce){z=ce},setClear:function(ce){xe!==ce&&(i.clearStencil(ce),xe=ce)},reset:function(){z=!1,dt=null,gt=null,Ct=null,ct=null,it=null,Pt=null,Xt=null,xe=null}}}let r=new e,o=new n,a=new s,h=new WeakMap,l=new WeakMap,c={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,S=null,M=null,T=new It(0,0,0),L=0,E=!1,R=null,O=null,F=null,B=null,w=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,U=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(P)[1]),N=U>=1):P.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),N=U>=2);let k=null,W={},q=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),ot=new _e().fromArray(q),vt=new _e().fromArray(tt);function Tt(z,dt,gt,Ct){let ct=new Uint8Array(4),it=i.createTexture();i.bindTexture(z,it),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<gt;Pt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(dt+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return it}let Y={};Y[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Hi),ht(!1),at(Sl),Q(i.CULL_FACE),st(ci);function Q(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function nt(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function wt(z,dt){return u[z]!==dt?(i.bindFramebuffer(z,dt),u[z]=dt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Et(z,dt){let gt=d,Ct=!1;if(z){gt=f.get(dt),gt===void 0&&(gt=[],f.set(dt,gt));let ct=z.textures;if(gt.length!==ct.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Pt=ct.length;it<Pt;it++)gt[it]=i.COLOR_ATTACHMENT0+it;gt.length=ct.length,Ct=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(gt)}function $t(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Ie={[Ti]:i.FUNC_ADD,[uh]:i.FUNC_SUBTRACT,[fh]:i.FUNC_REVERSE_SUBTRACT};Ie[dh]=i.MIN,Ie[ph]=i.MAX;let A={[mh]:i.ZERO,[gh]:i.ONE,[xh]:i.SRC_COLOR,[Qr]:i.SRC_ALPHA,[Sh]:i.SRC_ALPHA_SATURATE,[Mh]:i.DST_COLOR,[vh]:i.DST_ALPHA,[_h]:i.ONE_MINUS_SRC_COLOR,[to]:i.ONE_MINUS_SRC_ALPHA,[bh]:i.ONE_MINUS_DST_COLOR,[yh]:i.ONE_MINUS_DST_ALPHA,[wh]:i.CONSTANT_COLOR,[Th]:i.ONE_MINUS_CONSTANT_COLOR,[Eh]:i.CONSTANT_ALPHA,[Ah]:i.ONE_MINUS_CONSTANT_ALPHA};function st(z,dt,gt,Ct,ct,it,Pt,Xt,xe,ce){if(z===ci){v===!0&&(nt(i.BLEND),v=!1);return}if(v===!1&&(Q(i.BLEND),v=!0),z!==hh){if(z!==m||ce!==E){if((p!==Ti||_!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,_=Ti),ce)switch(z){case ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFunc(i.ONE,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,y=null,S=null,M=null,T.set(0,0,0),L=0,m=z,E=ce}return}ct=ct||dt,it=it||gt,Pt=Pt||Ct,(dt!==p||ct!==_)&&(i.blendEquationSeparate(Ie[dt],Ie[ct]),p=dt,_=ct),(gt!==x||Ct!==y||it!==S||Pt!==M)&&(i.blendFuncSeparate(A[gt],A[Ct],A[it],A[Pt]),x=gt,y=Ct,S=it,M=Pt),(Xt.equals(T)===!1||xe!==L)&&(i.blendColor(Xt.r,Xt.g,Xt.b,xe),T.copy(Xt),L=xe),m=z,E=!1}function et(z,dt){z.side===vn?nt(i.CULL_FACE):Q(i.CULL_FACE);let gt=z.side===$e;dt&&(gt=!gt),ht(gt),z.blending===ni&&z.transparent===!1?st(ci):st(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ct=z.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),mt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(z){R!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),R=z)}function at(z){z!==ah?(Q(i.CULL_FACE),z!==O&&(z===Sl?i.cullFace(i.BACK):z===lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),O=z}function Ot(z){z!==F&&(N&&i.lineWidth(z),F=z)}function mt(z,dt,gt){z?(Q(i.POLYGON_OFFSET_FILL),(B!==dt||w!==gt)&&(i.polygonOffset(dt,gt),B=dt,w=gt)):nt(i.POLYGON_OFFSET_FILL)}function Lt(z){z?Q(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Zt(z){z===void 0&&(z=i.TEXTURE0+D-1),k!==z&&(i.activeTexture(z),k=z)}function le(z,dt,gt){gt===void 0&&(k===null?gt=i.TEXTURE0+D-1:gt=k);let Ct=W[gt];Ct===void 0&&(Ct={type:void 0,texture:void 0},W[gt]=Ct),(Ct.type!==z||Ct.texture!==dt)&&(k!==gt&&(i.activeTexture(gt),k=gt),i.bindTexture(z,dt||Y[z]),Ct.type=z,Ct.texture=dt)}function I(){let z=W[k];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(z){ot.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ot.copy(z))}function Gt(z){vt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),vt.copy(z))}function Ft(z,dt){let gt=l.get(dt);gt===void 0&&(gt=new WeakMap,l.set(dt,gt));let Ct=gt.get(z);Ct===void 0&&(Ct=i.getUniformBlockIndex(dt,z.name),gt.set(z,Ct))}function yt(z,dt){let Ct=l.get(dt).get(z);h.get(dt)!==Ct&&(i.uniformBlockBinding(dt,Ct,z.__bindingPointIndex),h.set(dt,Ct))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},k=null,W={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,S=null,M=null,T=new It(0,0,0),L=0,E=!1,R=null,O=null,F=null,B=null,w=null,ot.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:nt,bindFramebuffer:wt,drawBuffers:Et,useProgram:$t,setBlending:st,setMaterial:et,setFlipSided:ht,setCullFace:at,setLineWidth:Ot,setPolygonOffset:mt,setScissorTest:Lt,activeTexture:Zt,bindTexture:le,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:Nt,texImage3D:ft,updateUBOMapping:Ft,uniformBlockBinding:yt,texStorage2D:pt,texStorage3D:Ut,texSubImage2D:K,texSubImage3D:rt,compressedTexSubImage2D:j,compressedTexSubImage3D:Dt,scissor:St,viewport:Gt,reset:Jt}}function C0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,c=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return d?new OffscreenCanvas(I,b):Qs("canvas")}function v(I,b,G){let K=1,rt=le(I);if((rt.width>G||rt.height>G)&&(K=G/Math.max(rt.width,rt.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor(K*rt.width),Dt=Math.floor(K*rt.height);u===void 0&&(u=g(j,Dt));let pt=b?g(j,Dt):u;return pt.width=j,pt.height=Dt,pt.getContext("2d").drawImage(I,0,0,j,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+j+"x"+Dt+")."),pt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,b,G,K,rt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=b;if(b===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),b===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let Dt=rt?Ks:re.getTransfer(K);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Dt===ue?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(I,b){let G;return I?b===null||b===Ri||b===Is?G=i.DEPTH24_STENCIL8:b===yn?G=i.DEPTH32F_STENCIL8:b===Cs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ri||b===Is?G=i.DEPTH_COMPONENT24:b===yn?G=i.DEPTH_COMPONENT32F:b===Cs&&(G=i.DEPTH_COMPONENT16),G}function S(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==tn&&I.minFilter!==ln?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function M(I){let b=I.target;b.removeEventListener("dispose",M),L(b),b.isVideoTexture&&c.delete(b)}function T(I){let b=I.target;b.removeEventListener("dispose",T),R(b)}function L(I){let b=n.get(I);if(b.__webglInit===void 0)return;let G=I.source,K=f.get(G);if(K){let rt=K[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&E(I),Object.keys(K).length===0&&f.delete(G)}n.remove(I)}function E(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let G=I.source,K=f.get(G);delete K[b.__cacheKey],o.memory.textures--}function R(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let rt=0;rt<b.__webglFramebuffer[K].length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[K][rt]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=I.textures;for(let K=0,rt=G.length;K<rt;K++){let j=n.get(G[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[K])}n.remove(I)}let O=0;function F(){O=0}function B(){let I=O;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function w(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function D(I,b){let G=n.get(I);if(I.isVideoTexture&&Lt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,I,b);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function N(I,b){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Y(G,I,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function U(I,b){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Y(G,I,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function P(I,b){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Q(G,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let k={[eo]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[no]:i.MIRRORED_REPEAT},W={[tn]:i.NEAREST,[Bh]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},q={[Hh]:i.NEVER,[Zh]:i.ALWAYS,[Gh]:i.LESS,[Nl]:i.LEQUAL,[Wh]:i.EQUAL,[Yh]:i.GEQUAL,[Xh]:i.GREATER,[qh]:i.NOTEQUAL};function tt(I,b){if(b.type===yn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ln||b.magFilter===Do||b.magFilter===xr||b.magFilter===Ci||b.minFilter===ln||b.minFilter===Do||b.minFilter===xr||b.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,k[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,k[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,k[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,W[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,W[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===tn||b.minFilter!==xr&&b.minFilter!==Ci||b.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ot(I,b){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",M));let K=b.source,rt=f.get(K);rt===void 0&&(rt={},f.set(K,rt));let j=w(b);if(j!==I.__cacheKey){rt[j]===void 0&&(rt[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[j].usedTimes++;let Dt=rt[I.__cacheKey];Dt!==void 0&&(rt[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&E(b)),I.__cacheKey=j,I.__webglTexture=rt[j].texture}return G}function vt(I,b,G){return Math.floor(Math.floor(I/G)/b)}function Tt(I,b,G,K){let j=I.updateRanges;if(j.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,G,K,b.data);else{j.sort((ft,St)=>ft.start-St.start);let Dt=0;for(let ft=1;ft<j.length;ft++){let St=j[Dt],Gt=j[ft],Ft=St.start+St.count,yt=vt(Gt.start,b.width,4),Jt=vt(St.start,b.width,4);Gt.start<=Ft+1&&yt===Jt&&vt(Gt.start+Gt.count-1,b.width,4)===yt?St.count=Math.max(St.count,Gt.start+Gt.count-St.start):(++Dt,j[Dt]=Gt)}j.length=Dt+1;let pt=i.getParameter(i.UNPACK_ROW_LENGTH),Ut=i.getParameter(i.UNPACK_SKIP_PIXELS),Nt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ft=0,St=j.length;ft<St;ft++){let Gt=j[ft],Ft=Math.floor(Gt.start/4),yt=Math.ceil(Gt.count/4),Jt=Ft%b.width,z=Math.floor(Ft/b.width),dt=yt,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,Jt,z,dt,gt,G,K,b.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function Y(I,b,G){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);let rt=ot(I,b),j=b.source;e.bindTexture(K,I.__webglTexture,i.TEXTURE0+G);let Dt=n.get(j);if(j.version!==Dt.__version||rt===!0){e.activeTexture(i.TEXTURE0+G);let pt=re.getPrimaries(re.workingColorSpace),Ut=b.colorSpace===ui?null:re.getPrimaries(b.colorSpace),Nt=b.colorSpace===ui||pt===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let ft=v(b.image,!1,s.maxTextureSize);ft=Zt(b,ft);let St=r.convert(b.format,b.colorSpace),Gt=r.convert(b.type),Ft=y(b.internalFormat,St,Gt,b.colorSpace,b.isVideoTexture);tt(K,b);let yt,Jt=b.mipmaps,z=b.isVideoTexture!==!0,dt=Dt.__version===void 0||rt===!0,gt=j.dataReady,Ct=S(b,ft);if(b.isDepthTexture)Ft=_(b.format===Ps,b.type),dt&&(z?e.texStorage2D(i.TEXTURE_2D,1,Ft,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Ft,ft.width,ft.height,0,St,Gt,null));else if(b.isDataTexture)if(Jt.length>0){z&&dt&&e.texStorage2D(i.TEXTURE_2D,Ct,Ft,Jt[0].width,Jt[0].height);for(let ct=0,it=Jt.length;ct<it;ct++)yt=Jt[ct],z?gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,yt.width,yt.height,St,Gt,yt.data):e.texImage2D(i.TEXTURE_2D,ct,Ft,yt.width,yt.height,0,St,Gt,yt.data);b.generateMipmaps=!1}else z?(dt&&e.texStorage2D(i.TEXTURE_2D,Ct,Ft,ft.width,ft.height),gt&&Tt(b,ft,St,Gt)):e.texImage2D(i.TEXTURE_2D,0,Ft,ft.width,ft.height,0,St,Gt,ft.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){z&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Ft,Jt[0].width,Jt[0].height,ft.depth);for(let ct=0,it=Jt.length;ct<it;ct++)if(yt=Jt[ct],b.format!==un)if(St!==null)if(z){if(gt)if(b.layerUpdates.size>0){let Pt=Gl(yt.width,yt.height,b.format,b.type);for(let Xt of b.layerUpdates){let xe=yt.data.subarray(Xt*Pt/yt.data.BYTES_PER_ELEMENT,(Xt+1)*Pt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Xt,yt.width,yt.height,1,St,xe)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,yt.width,yt.height,ft.depth,St,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Ft,yt.width,yt.height,ft.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,yt.width,yt.height,ft.depth,St,Gt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Ft,yt.width,yt.height,ft.depth,0,St,Gt,yt.data)}else{z&&dt&&e.texStorage2D(i.TEXTURE_2D,Ct,Ft,Jt[0].width,Jt[0].height);for(let ct=0,it=Jt.length;ct<it;ct++)yt=Jt[ct],b.format!==un?St!==null?z?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,yt.width,yt.height,St,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Ft,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,yt.width,yt.height,St,Gt,yt.data):e.texImage2D(i.TEXTURE_2D,ct,Ft,yt.width,yt.height,0,St,Gt,yt.data)}else if(b.isDataArrayTexture)if(z){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Ft,ft.width,ft.height,ft.depth),gt)if(b.layerUpdates.size>0){let ct=Gl(ft.width,ft.height,b.format,b.type);for(let it of b.layerUpdates){let Pt=ft.data.subarray(it*ct/ft.data.BYTES_PER_ELEMENT,(it+1)*ct/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ft.width,ft.height,1,St,Gt,Pt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,St,Gt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,ft.width,ft.height,ft.depth,0,St,Gt,ft.data);else if(b.isData3DTexture)z?(dt&&e.texStorage3D(i.TEXTURE_3D,Ct,Ft,ft.width,ft.height,ft.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,St,Gt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,ft.width,ft.height,ft.depth,0,St,Gt,ft.data);else if(b.isFramebufferTexture){if(dt)if(z)e.texStorage2D(i.TEXTURE_2D,Ct,Ft,ft.width,ft.height);else{let ct=ft.width,it=ft.height;for(let Pt=0;Pt<Ct;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Ft,ct,it,0,St,Gt,null),ct>>=1,it>>=1}}else if(Jt.length>0){if(z&&dt){let ct=le(Jt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,Ft,ct.width,ct.height)}for(let ct=0,it=Jt.length;ct<it;ct++)yt=Jt[ct],z?gt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,St,Gt,yt):e.texImage2D(i.TEXTURE_2D,ct,Ft,St,Gt,yt);b.generateMipmaps=!1}else if(z){if(dt){let ct=le(ft);e.texStorage2D(i.TEXTURE_2D,Ct,Ft,ct.width,ct.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Gt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Ft,St,Gt,ft);m(b)&&p(K),Dt.__version=j.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Q(I,b,G){if(b.image.length!==6)return;let K=ot(I,b),rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let j=n.get(rt);if(rt.version!==j.__version||K===!0){e.activeTexture(i.TEXTURE0+G);let Dt=re.getPrimaries(re.workingColorSpace),pt=b.colorSpace===ui?null:re.getPrimaries(b.colorSpace),Ut=b.colorSpace===ui||Dt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let Nt=b.isCompressedTexture||b.image[0].isCompressedTexture,ft=b.image[0]&&b.image[0].isDataTexture,St=[];for(let it=0;it<6;it++)!Nt&&!ft?St[it]=v(b.image[it],!0,s.maxCubemapSize):St[it]=ft?b.image[it].image:b.image[it],St[it]=Zt(b,St[it]);let Gt=St[0],Ft=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),Jt=y(b.internalFormat,Ft,yt,b.colorSpace),z=b.isVideoTexture!==!0,dt=j.__version===void 0||K===!0,gt=rt.dataReady,Ct=S(b,Gt);tt(i.TEXTURE_CUBE_MAP,b);let ct;if(Nt){z&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Jt,Gt.width,Gt.height);for(let it=0;it<6;it++){ct=St[it].mipmaps;for(let Pt=0;Pt<ct.length;Pt++){let Xt=ct[Pt];b.format!==un?Ft!==null?z?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,0,0,Xt.width,Xt.height,Ft,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,Jt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,0,0,Xt.width,Xt.height,Ft,yt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,Jt,Xt.width,Xt.height,0,Ft,yt,Xt.data)}}}else{if(ct=b.mipmaps,z&&dt){ct.length>0&&Ct++;let it=le(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Jt,it.width,it.height)}for(let it=0;it<6;it++)if(ft){z?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,St[it].width,St[it].height,Ft,yt,St[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Jt,St[it].width,St[it].height,0,Ft,yt,St[it].data);for(let Pt=0;Pt<ct.length;Pt++){let xe=ct[Pt].image[it].image;z?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,0,0,xe.width,xe.height,Ft,yt,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,Jt,xe.width,xe.height,0,Ft,yt,xe.data)}}else{z?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ft,yt,St[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Jt,Ft,yt,St[it]);for(let Pt=0;Pt<ct.length;Pt++){let Xt=ct[Pt];z?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,0,0,Ft,yt,Xt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,Jt,Ft,yt,Xt.image[it])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),j.__version=rt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function nt(I,b,G,K,rt,j){let Dt=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),Ut=y(G.internalFormat,Dt,pt,G.colorSpace),Nt=n.get(b),ft=n.get(G);if(ft.__renderTarget=b,!Nt.__hasExternalTextures){let St=Math.max(1,b.width>>j),Gt=Math.max(1,b.height>>j);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,j,Ut,St,Gt,b.depth,0,Dt,pt,null):e.texImage2D(rt,j,Ut,St,Gt,0,Dt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,rt,ft.__webglTexture,0,Ot(b)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,rt,ft.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(I,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let K=b.depthTexture,rt=K&&K.isDepthTexture?K.type:null,j=_(b.stencilBuffer,rt),Dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=Ot(b);mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,j,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,I)}else{let K=b.textures;for(let rt=0;rt<K.length;rt++){let j=K[rt],Dt=r.convert(j.format,j.colorSpace),pt=r.convert(j.type),Ut=y(j.internalFormat,Dt,pt,j.colorSpace),Nt=Ot(b);G&&mt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Ut,b.width,b.height):mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,Ut,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),D(b.depthTexture,0);let rt=K.__webglTexture,j=Ot(b);if(b.depthTexture.format===Ms)mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(b.depthTexture.format===Ps)mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function $t(I){let b=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",rt)};K.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=K}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let K=I.texture.mipmaps;K&&K.length>0?Et(b.__webglFramebuffer[0],I):Et(b.__webglFramebuffer,I)}else if(G){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),wt(b.__webglDepthbuffer[K],I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,j)}}else{let K=I.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),wt(b.__webglDepthbuffer,I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,j)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(I,b,G){let K=n.get(I);b!==void 0&&nt(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&$t(I)}function A(I){let b=I.texture,G=n.get(I),K=n.get(b);I.addEventListener("dispose",T);let rt=I.textures,j=I.isWebGLCubeRenderTarget===!0,Dt=rt.length>1;if(Dt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let Ut=0;Ut<b.mipmaps.length;Ut++)G.__webglFramebuffer[pt][Ut]=i.createFramebuffer()}else G.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<b.mipmaps.length;pt++)G.__webglFramebuffer[pt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let pt=0,Ut=rt.length;pt<Ut;pt++){let Nt=n.get(rt[pt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&mt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<rt.length;pt++){let Ut=rt[pt];G.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);let Nt=r.convert(Ut.format,Ut.colorSpace),ft=r.convert(Ut.type),St=y(Ut.internalFormat,Nt,ft,Ut.colorSpace,I.isXRRenderTarget===!0),Gt=Ot(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,St,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),tt(i.TEXTURE_CUBE_MAP,b);for(let pt=0;pt<6;pt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ut=0;Ut<b.mipmaps.length;Ut++)nt(G.__webglFramebuffer[pt][Ut],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ut);else nt(G.__webglFramebuffer[pt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let pt=0,Ut=rt.length;pt<Ut;pt++){let Nt=rt[pt],ft=n.get(Nt),St=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(St=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ft.__webglTexture),tt(St,Nt),nt(G.__webglFramebuffer,I,Nt,i.COLOR_ATTACHMENT0+pt,St,0),m(Nt)&&p(St)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,K.__webglTexture),tt(pt,b),b.mipmaps&&b.mipmaps.length>0)for(let Ut=0;Ut<b.mipmaps.length;Ut++)nt(G.__webglFramebuffer[Ut],I,b,i.COLOR_ATTACHMENT0,pt,Ut);else nt(G.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,pt,0);m(b)&&p(pt),e.unbindTexture()}I.depthBuffer&&$t(I)}function st(I){let b=I.textures;for(let G=0,K=b.length;G<K;G++){let rt=b[G];if(m(rt)){let j=x(I),Dt=n.get(rt).__webglTexture;e.bindTexture(j,Dt),p(j),e.unbindTexture()}}}let et=[],ht=[];function at(I){if(I.samples>0){if(mt(I)===!1){let b=I.textures,G=I.width,K=I.height,rt=i.COLOR_BUFFER_BIT,j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(I),pt=b.length>1;if(pt)for(let Nt=0;Nt<b.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Ut=I.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<b.length;Nt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let ft=n.get(b[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,rt,i.NEAREST),h===!0&&(et.length=0,ht.length=0,et.push(i.COLOR_ATTACHMENT0+Nt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(et.push(j),ht.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let Nt=0;Nt<b.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let ft=n.get(b[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ot(I){return Math.min(s.maxSamples,I.samples)}function mt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Lt(I){let b=o.render.frame;c.get(I)!==b&&(c.set(I,b),I.update())}function Zt(I,b){let G=I.colorSpace,K=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Gi&&G!==ui&&(re.getTransfer(G)===ue?(K!==un||rt!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function le(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=U,this.setTextureCube=P,this.rebindTextures=Ie,this.setupRenderTarget=A,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=mt}function R0(i,t){function e(n,s=ui){let r,o=re.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cl)return i.BYTE;if(n===Rl)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===Uo)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Rs)return i.HALF_FLOAT;if(n===Ll)return i.ALPHA;if(n===Dl)return i.RGB;if(n===un)return i.RGBA;if(n===Ms)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===Ul)return i.RG;if(n===ko)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===_r||n===vr||n===yr||n===Mr)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Ho||n===Go||n===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===qo)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zo||n===Jo||n===$o||n===Ko||n===jo||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ta)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ea)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ra)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===aa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===la||n===ca||n===ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===la)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ca)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ua||n===fa||n===da||n===pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var I0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P0=`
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

}`,nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:I0,fragmentShader:P0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ic=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,l=null,c=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new nc,p={},x=e.getContextAttributes(),y=null,_=null,S=[],M=[],T=new oe,L=null,E=new je;E.viewport=new _e;let R=new je;R.viewport=new _e;let O=[E,R],F=new bo,B=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=S[Y];return Q===void 0&&(Q=new Es,S[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=S[Y];return Q===void 0&&(Q=new Es,S[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=S[Y];return Q===void 0&&(Q=new Es,S[Y]=Q),Q.getHandSpace()};function D(Y){let Q=M.indexOf(Y.inputSource);if(Q===-1)return;let nt=S[Q];nt!==void 0&&(nt.update(Y.inputSource,Y.frame,l||o),nt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",U);for(let Y=0;Y<S.length;Y++){let Q=M[Y];Q!==null&&(M[Y]=null,S[Y].disconnect(Q))}B=null,w=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(y),d=null,f=null,u=null,s=null,_=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,wt=null,Et=null;x.depth&&(Et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=x.stencil?Ps:Ms,wt=x.stencil?Is:Ri);let $t={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer($t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Bn(f.textureWidth,f.textureHeight,{format:un,type:Pn,depthTexture:new cr(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let nt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Bn(d.framebufferWidth,d.framebufferHeight,{format:un,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(Y){for(let Q=0;Q<Y.removed.length;Q++){let nt=Y.removed[Q],wt=M.indexOf(nt);wt>=0&&(M[wt]=null,S[wt].disconnect(nt))}for(let Q=0;Q<Y.added.length;Q++){let nt=Y.added[Q],wt=M.indexOf(nt);if(wt===-1){for(let $t=0;$t<S.length;$t++)if($t>=M.length){M.push(nt),wt=$t;break}else if(M[$t]===null){M[$t]=nt,wt=$t;break}if(wt===-1)break}let Et=S[wt];Et&&Et.connect(nt)}}let P=new X,k=new X;function W(Y,Q,nt){P.setFromMatrixPosition(Q.matrixWorld),k.setFromMatrixPosition(nt.matrixWorld);let wt=P.distanceTo(k),Et=Q.projectionMatrix.elements,$t=nt.projectionMatrix.elements,Ie=Et[14]/(Et[10]-1),A=Et[14]/(Et[10]+1),st=(Et[9]+1)/Et[5],et=(Et[9]-1)/Et[5],ht=(Et[8]-1)/Et[0],at=($t[8]+1)/$t[0],Ot=Ie*ht,mt=Ie*at,Lt=wt/(-ht+at),Zt=Lt*-ht;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Zt),Y.translateZ(Lt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Et[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let le=Ie+Lt,I=A+Lt,b=Ot-Zt,G=mt+(wt-Zt),K=st*A/I*le,rt=et*A/I*le;Y.projectionMatrix.makePerspective(b,G,K,rt,le,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function q(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,nt=Y.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),F.near=R.near=E.near=Q,F.far=R.far=E.far=nt,(B!==F.near||w!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,w=F.far),F.layers.mask=Y.layers.mask|6,E.layers.mask=F.layers.mask&3,R.layers.mask=F.layers.mask&5;let wt=Y.parent,Et=F.cameras;q(F,wt);for(let $t=0;$t<Et.length;$t++)q(Et[$t],wt);Et.length===2?W(F,E,R):F.projectionMatrix.copy(E.projectionMatrix),tt(Y,F,wt)};function tt(Y,Q,nt){nt===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(nt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=bs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return h},this.setFoveation=function(Y){h=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let ot=null;function vt(Y,Q){if(c=Q.getViewerPose(l||o),g=Q,c!==null){let nt=c.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let wt=!1;nt.length!==F.cameras.length&&(F.cameras.length=0,wt=!0);for(let A=0;A<nt.length;A++){let st=nt[A],et=null;if(d!==null)et=d.getViewport(st);else{let at=u.getViewSubImage(f,st);et=at.viewport,A===0&&(t.setRenderTargetTextures(_,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(_))}let ht=O[A];ht===void 0&&(ht=new je,ht.layers.enable(A),ht.viewport=new _e,O[A]=ht),ht.matrix.fromArray(st.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(st.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(et.x,et.y,et.width,et.height),A===0&&(F.matrix.copy(ht.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),wt===!0&&F.cameras.push(ht)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let A=u.getDepthInformation(nt[0]);A&&A.isValid&&A.texture&&m.init(A,s.renderState)}if(Et&&Et.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let A=0;A<nt.length;A++){let st=nt[A].camera;if(st){let et=p[st];et||(et=new hr,p[st]=et);let ht=u.getCameraImage(st);et.sourceTexture=ht}}}}for(let nt=0;nt<S.length;nt++){let wt=M[nt],Et=S[nt];wt!==null&&Et!==void 0&&Et.update(wt,Q,l||o)}ot&&ot(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Tt=new Su;Tt.setAnimationLoop(vt),this.setAnimationLoop=function(Y){ot=Y},this.dispose=function(){}}},Qi=new _n,L0=new te;function D0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?h(m,p,x,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,Qi.copy(_),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(Qi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function h(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(x,y){let _=y.program;n.uniformBlockBinding(x,_)}function l(x,y){let _=s[x.id];_===void 0&&(g(x),_=c(x),s[x.id]=_,x.addEventListener("dispose",m));let S=y.program;n.updateUBOMapping(x,S);let M=t.render.frame;r[x.id]!==M&&(f(x),r[x.id]=M)}function c(x){let y=u();x.__bindingPointIndex=y;let _=i.createBuffer(),S=x.__size,M=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let y=s[x.id],_=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,T=_.length;M<T;M++){let L=Array.isArray(_[M])?_[M]:[_[M]];for(let E=0,R=L.length;E<R;E++){let O=L[E];if(d(O,M,E,S)===!0){let F=O.__offset,B=Array.isArray(O.value)?O.value:[O.value],w=0;for(let D=0;D<B.length;D++){let N=B[D],U=v(N);typeof N=="number"||typeof N=="boolean"?(O.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,F+w,O.__data)):N.isMatrix3?(O.__data[0]=N.elements[0],O.__data[1]=N.elements[1],O.__data[2]=N.elements[2],O.__data[3]=0,O.__data[4]=N.elements[3],O.__data[5]=N.elements[4],O.__data[6]=N.elements[5],O.__data[7]=0,O.__data[8]=N.elements[6],O.__data[9]=N.elements[7],O.__data[10]=N.elements[8],O.__data[11]=0):(N.toArray(O.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,y,_,S){let M=x.value,T=y+"_"+_;if(S[T]===void 0)return typeof M=="number"||typeof M=="boolean"?S[T]=M:S[T]=M.clone(),!0;{let L=S[T];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return S[T]=M,!0}else if(L.equals(M)===!1)return L.copy(M),!0}return!1}function g(x){let y=x.uniforms,_=0,S=16;for(let T=0,L=y.length;T<L;T++){let E=Array.isArray(y[T])?y[T]:[y[T]];for(let R=0,O=E.length;R<O;R++){let F=E[R],B=Array.isArray(F.value)?F.value:[F.value];for(let w=0,D=B.length;w<D;w++){let N=B[w],U=v(N),P=_%S,k=P%U.boundary,W=P+k;_+=k,W!==0&&S-W<U.storage&&(_+=S-W),F.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=U.storage}}}let M=_%S;return M>0&&(_+=S-M),x.__size=_,x.__cache={},this}function v(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){let y=x.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:h,update:l,dispose:p}}var Ns=class{constructor(t={}){let{canvas:e=Jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=De;let M=0,T=0,L=null,E=-1,R=null,O=new _e,F=new _e,B=null,w=new It(0),D=0,N=e.width,U=e.height,P=1,k=null,W=null,q=new _e(0,0,N,U),tt=new _e(0,0,N,U),ot=!1,vt=new As,Tt=!1,Y=!1,Q=new te,nt=new X,wt=new _e,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Ie(){return L===null?P:1}let A=n;function st(C,V){return e.getContext(C,V)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ct,!1),A===null){let V="webgl2";if(A=st(V,C),A===null)throw st(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let et,ht,at,Ot,mt,Lt,Zt,le,I,b,G,K,rt,j,Dt,pt,Ut,Nt,ft,St,Gt,Ft,yt,Jt;function z(){et=new jm(A),et.init(),Ft=new R0(A,et),ht=new Xm(A,et,t,Ft),at=new A0(A,et),ht.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),Ot=new eg(A),mt=new p0,Lt=new C0(A,et,at,mt,ht,Ft,Ot),Zt=new Ym(_),le=new Km(_),I=new ad(A),yt=new Gm(A,I),b=new Qm(A,I,Ot,yt),G=new ig(A,b,I,Ot),ft=new ng(A,ht,Lt),pt=new qm(mt),K=new d0(_,Zt,le,et,ht,yt,pt),rt=new D0(_,mt),j=new g0,Dt=new b0(et),Nt=new Hm(_,Zt,le,at,G,d,h),Ut=new T0(_,G,ht),Jt=new U0(A,Ot,ht,at),St=new Wm(A,et,Ot),Gt=new tg(A,et,Ot),Ot.programs=K.programs,_.capabilities=ht,_.extensions=et,_.properties=mt,_.renderLists=j,_.shadowMap=Ut,_.state=at,_.info=Ot}z();let dt=new ic(_,A);this.xr=dt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let C=et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(C){C!==void 0&&(P=C,this.setSize(N,U,!1))},this.getSize=function(C){return C.set(N,U)},this.setSize=function(C,V,Z=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,U=V,e.width=Math.floor(C*P),e.height=Math.floor(V*P),Z===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(N*P,U*P).floor()},this.setDrawingBufferSize=function(C,V,Z){N=C,U=V,P=Z,e.width=Math.floor(C*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(q)},this.setViewport=function(C,V,Z,J){C.isVector4?q.set(C.x,C.y,C.z,C.w):q.set(C,V,Z,J),at.viewport(O.copy(q).multiplyScalar(P).round())},this.getScissor=function(C){return C.copy(tt)},this.setScissor=function(C,V,Z,J){C.isVector4?tt.set(C.x,C.y,C.z,C.w):tt.set(C,V,Z,J),at.scissor(F.copy(tt).multiplyScalar(P).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(C){at.setScissorTest(ot=C)},this.setOpaqueSort=function(C){k=C},this.setTransparentSort=function(C){W=C},this.getClearColor=function(C){return C.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,Z=!0){let J=0;if(C){let H=!1;if(L!==null){let ut=L.texture.format;H=ut===zo||ut===ko||ut===Bo}if(H){let ut=L.texture.type,bt=ut===Pn||ut===Ri||ut===Cs||ut===Is||ut===No||ut===Fo,Rt=Nt.getClearColor(),At=Nt.getClearAlpha(),Ht=Rt.r,Wt=Rt.g,Bt=Rt.b;bt?(g[0]=Ht,g[1]=Wt,g[2]=Bt,g[3]=At,A.clearBufferuiv(A.COLOR,0,g)):(v[0]=Ht,v[1]=Wt,v[2]=Bt,v[3]=At,A.clearBufferiv(A.COLOR,0,v))}else J|=A.COLOR_BUFFER_BIT}V&&(J|=A.DEPTH_BUFFER_BIT),Z&&(J|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Nt.dispose(),j.dispose(),Dt.dispose(),mt.dispose(),Zt.dispose(),le.dispose(),G.dispose(),yt.dispose(),Jt.dispose(),K.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Nn),dt.removeEventListener("sessionend",Ac),Ni.stop()};function gt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=Ot.autoReset,V=Ut.enabled,Z=Ut.autoUpdate,J=Ut.needsUpdate,H=Ut.type;z(),Ot.autoReset=C,Ut.enabled=V,Ut.autoUpdate=Z,Ut.needsUpdate=J,Ut.type=H}function ct(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function it(C){let V=C.target;V.removeEventListener("dispose",it),Pt(V)}function Pt(C){Xt(C),mt.remove(C)}function Xt(C){let V=mt.get(C).programs;V!==void 0&&(V.forEach(function(Z){K.releaseProgram(Z)}),C.isShaderMaterial&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,Z,J,H,ut){V===null&&(V=Et);let bt=H.isMesh&&H.matrixWorld.determinant()<0,Rt=sf(C,V,Z,J,H);at.setMaterial(J,bt);let At=Z.index,Ht=1;if(J.wireframe===!0){if(At=b.getWireframeAttribute(Z),At===void 0)return;Ht=2}let Wt=Z.drawRange,Bt=Z.attributes.position,jt=Wt.start*Ht,fe=(Wt.start+Wt.count)*Ht;ut!==null&&(jt=Math.max(jt,ut.start*Ht),fe=Math.min(fe,(ut.start+ut.count)*Ht)),At!==null?(jt=Math.max(jt,0),fe=Math.min(fe,At.count)):Bt!=null&&(jt=Math.max(jt,0),fe=Math.min(fe,Bt.count));let Ce=fe-jt;if(Ce<0||Ce===1/0)return;yt.setup(H,J,Rt,Z,At);let ye,ge=St;if(At!==null&&(ye=I.get(At),ge=Gt,ge.setIndex(ye)),H.isMesh)J.wireframe===!0?(at.setLineWidth(J.wireframeLinewidth*Ie()),ge.setMode(A.LINES)):ge.setMode(A.TRIANGLES);else if(H.isLine){let zt=J.linewidth;zt===void 0&&(zt=1),at.setLineWidth(zt*Ie()),H.isLineSegments?ge.setMode(A.LINES):H.isLineLoop?ge.setMode(A.LINE_LOOP):ge.setMode(A.LINE_STRIP)}else H.isPoints?ge.setMode(A.POINTS):H.isSprite&&ge.setMode(A.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ge.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let zt=H._multiDrawStarts,Te=H._multiDrawCounts,ae=H._multiDrawCount,sn=At?I.get(At).bytesPerElement:1,rs=mt.get(J).currentProgram.getUniforms();for(let rn=0;rn<ae;rn++)rs.setValue(A,"_gl_DrawID",rn),ge.render(zt[rn]/sn,Te[rn])}else if(H.isInstancedMesh)ge.renderInstances(jt,Ce,H.count);else if(Z.isInstancedBufferGeometry){let zt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Te=Math.min(Z.instanceCount,zt);ge.renderInstances(jt,Ce,Te)}else ge.render(jt,Ce)};function xe(C,V,Z){C.transparent===!0&&C.side===vn&&C.forceSinglePass===!1?(C.side=$e,C.needsUpdate=!0,Pr(C,V,Z),C.side=ei,C.needsUpdate=!0,Pr(C,V,Z),C.side=vn):Pr(C,V,Z)}this.compile=function(C,V,Z=null){Z===null&&(Z=C),p=Dt.get(Z),p.init(V),y.push(p),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),C!==Z&&C.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let J=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ut=H.material;if(ut)if(Array.isArray(ut))for(let bt=0;bt<ut.length;bt++){let Rt=ut[bt];xe(Rt,Z,H),J.add(Rt)}else xe(ut,Z,H),J.add(ut)}),p=y.pop(),J},this.compileAsync=function(C,V,Z=null){let J=this.compile(C,V,Z);return new Promise(H=>{function ut(){if(J.forEach(function(bt){mt.get(bt).currentProgram.isReady()&&J.delete(bt)}),J.size===0){H(C);return}setTimeout(ut,10)}et.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ce=null;function Zn(C){ce&&ce(C)}function Nn(){Ni.stop()}function Ac(){Ni.start()}let Ni=new Su;Ni.setAnimationLoop(Zn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(C){ce=C,dt.setAnimationLoop(C),C===null?Ni.stop():Ni.start()},dt.addEventListener("sessionstart",Nn),dt.addEventListener("sessionend",Ac),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(V),V=dt.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,V,L),p=Dt.get(C,y.length),p.init(V),y.push(p),Q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),vt.setFromProjectionMatrix(Q,Cn,V.reversedDepth),Y=this.localClippingEnabled,Tt=pt.init(this.clippingPlanes,Y),m=j.get(C,x.length),m.init(),x.push(m),dt.enabled===!0&&dt.isPresenting===!0){let ut=_.xr.getDepthSensingMesh();ut!==null&&Ha(ut,V,-1/0,_.sortObjects)}Ha(C,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(k,W),$t=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,$t&&Nt.addToRenderList(m,C),this.info.render.frame++,Tt===!0&&pt.beginShadows();let Z=p.state.shadowsArray;Ut.render(Z,C,V),Tt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let ut=V.cameras;if(H.length>0)for(let bt=0,Rt=ut.length;bt<Rt;bt++){let At=ut[bt];Rc(J,H,C,At)}$t&&Nt.render(C);for(let bt=0,Rt=ut.length;bt<Rt;bt++){let At=ut[bt];Cc(m,C,At,At.viewport)}}else H.length>0&&Rc(J,H,C,V),$t&&Nt.render(C),Cc(m,C,V);L!==null&&T===0&&(Lt.updateMultisampleRenderTarget(L),Lt.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(_,C,V),yt.resetDefaultState(),E=-1,R=null,y.pop(),y.length>0?(p=y[y.length-1],Tt===!0&&pt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ha(C,V,Z,J){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||vt.intersectsSprite(C)){J&&wt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Q);let bt=G.update(C),Rt=C.material;Rt.visible&&m.push(C,bt,Rt,Z,wt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||vt.intersectsObject(C))){let bt=G.update(C),Rt=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),wt.copy(C.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),wt.copy(bt.boundingSphere.center)),wt.applyMatrix4(C.matrixWorld).applyMatrix4(Q)),Array.isArray(Rt)){let At=bt.groups;for(let Ht=0,Wt=At.length;Ht<Wt;Ht++){let Bt=At[Ht],jt=Rt[Bt.materialIndex];jt&&jt.visible&&m.push(C,bt,jt,Z,wt.z,Bt)}}else Rt.visible&&m.push(C,bt,Rt,Z,wt.z,null)}}let ut=C.children;for(let bt=0,Rt=ut.length;bt<Rt;bt++)Ha(ut[bt],V,Z,J)}function Cc(C,V,Z,J){let H=C.opaque,ut=C.transmissive,bt=C.transparent;p.setupLightsView(Z),Tt===!0&&pt.setGlobalState(_.clippingPlanes,Z),J&&at.viewport(O.copy(J)),H.length>0&&Ir(H,V,Z),ut.length>0&&Ir(ut,V,Z),bt.length>0&&Ir(bt,V,Z),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Rc(C,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Bn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Rs:Pn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let ut=p.state.transmissionRenderTarget[J.id],bt=J.viewport||O;ut.setSize(bt.z*_.transmissionResolutionScale,bt.w*_.transmissionResolutionScale);let Rt=_.getRenderTarget(),At=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(ut),_.getClearColor(w),D=_.getClearAlpha(),D<1&&_.setClearColor(16777215,.5),_.clear(),$t&&Nt.render(Z);let Wt=_.toneMapping;_.toneMapping=hi;let Bt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Tt===!0&&pt.setGlobalState(_.clippingPlanes,J),Ir(C,Z,J),Lt.updateMultisampleRenderTarget(ut),Lt.updateRenderTargetMipmap(ut),et.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let fe=0,Ce=V.length;fe<Ce;fe++){let ye=V[fe],ge=ye.object,zt=ye.geometry,Te=ye.material,ae=ye.group;if(Te.side===vn&&ge.layers.test(J.layers)){let sn=Te.side;Te.side=$e,Te.needsUpdate=!0,Ic(ge,Z,J,zt,Te,ae),Te.side=sn,Te.needsUpdate=!0,jt=!0}}jt===!0&&(Lt.updateMultisampleRenderTarget(ut),Lt.updateRenderTargetMipmap(ut))}_.setRenderTarget(Rt,At,Ht),_.setClearColor(w,D),Bt!==void 0&&(J.viewport=Bt),_.toneMapping=Wt}function Ir(C,V,Z){let J=V.isScene===!0?V.overrideMaterial:null;for(let H=0,ut=C.length;H<ut;H++){let bt=C[H],Rt=bt.object,At=bt.geometry,Ht=bt.group,Wt=bt.material;Wt.allowOverride===!0&&J!==null&&(Wt=J),Rt.layers.test(Z.layers)&&Ic(Rt,V,Z,At,Wt,Ht)}}function Ic(C,V,Z,J,H,ut){C.onBeforeRender(_,V,Z,J,H,ut),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(_,V,Z,J,C,ut),H.transparent===!0&&H.side===vn&&H.forceSinglePass===!1?(H.side=$e,H.needsUpdate=!0,_.renderBufferDirect(Z,V,J,H,C,ut),H.side=ei,H.needsUpdate=!0,_.renderBufferDirect(Z,V,J,H,C,ut),H.side=vn):_.renderBufferDirect(Z,V,J,H,C,ut),C.onAfterRender(_,V,Z,J,H,ut)}function Pr(C,V,Z){V.isScene!==!0&&(V=Et);let J=mt.get(C),H=p.state.lights,ut=p.state.shadowsArray,bt=H.state.version,Rt=K.getParameters(C,H.state,ut,V,Z),At=K.getProgramCacheKey(Rt),Ht=J.programs;J.environment=C.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(C.isMeshStandardMaterial?le:Zt).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",it),Ht=new Map,J.programs=Ht);let Wt=Ht.get(At);if(Wt!==void 0){if(J.currentProgram===Wt&&J.lightsStateVersion===bt)return Lc(C,Rt),Wt}else Rt.uniforms=K.getUniforms(C),C.onBeforeCompile(Rt,_),Wt=K.acquireProgram(Rt,At),Ht.set(At,Wt),J.uniforms=Rt.uniforms;let Bt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=pt.uniform),Lc(C,Rt),J.needsLights=of(C),J.lightsStateVersion=bt,J.needsLights&&(Bt.ambientLightColor.value=H.state.ambient,Bt.lightProbe.value=H.state.probe,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.directionalShadowMap.value=H.state.directionalShadowMap,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotShadowMap.value=H.state.spotShadowMap,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMap.value=H.state.pointShadowMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=Wt,J.uniformsList=null,Wt}function Pc(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Us.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Lc(C,V){let Z=mt.get(C);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function sf(C,V,Z,J,H){V.isScene!==!0&&(V=Et),Lt.resetTextureUnits();let ut=V.fog,bt=J.isMeshStandardMaterial?V.environment:null,Rt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Gi,At=(J.isMeshStandardMaterial?le:Zt).get(J.envMap||bt),Ht=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Wt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Bt=!!Z.morphAttributes.position,jt=!!Z.morphAttributes.normal,fe=!!Z.morphAttributes.color,Ce=hi;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ce=_.toneMapping);let ye=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ge=ye!==void 0?ye.length:0,zt=mt.get(J),Te=p.state.lights;if(Tt===!0&&(Y===!0||C!==R)){let Xe=C===R&&J.id===E;pt.setState(J,C,Xe)}let ae=!1;J.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Te.state.version||zt.outputColorSpace!==Rt||H.isBatchedMesh&&zt.batching===!1||!H.isBatchedMesh&&zt.batching===!0||H.isBatchedMesh&&zt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&zt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&zt.instancing===!1||!H.isInstancedMesh&&zt.instancing===!0||H.isSkinnedMesh&&zt.skinning===!1||!H.isSkinnedMesh&&zt.skinning===!0||H.isInstancedMesh&&zt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&zt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&zt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&zt.instancingMorph===!1&&H.morphTexture!==null||zt.envMap!==At||J.fog===!0&&zt.fog!==ut||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==pt.numPlanes||zt.numIntersection!==pt.numIntersection)||zt.vertexAlphas!==Ht||zt.vertexTangents!==Wt||zt.morphTargets!==Bt||zt.morphNormals!==jt||zt.morphColors!==fe||zt.toneMapping!==Ce||zt.morphTargetsCount!==ge)&&(ae=!0):(ae=!0,zt.__version=J.version);let sn=zt.currentProgram;ae===!0&&(sn=Pr(J,V,H));let rs=!1,rn=!1,Vs=!1,Ee=sn.getUniforms(),mn=zt.uniforms;if(at.useProgram(sn.program)&&(rs=!0,rn=!0,Vs=!0),J.id!==E&&(E=J.id,rn=!0),rs||R!==C){at.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ee.setValue(A,"projectionMatrix",C.projectionMatrix),Ee.setValue(A,"viewMatrix",C.matrixWorldInverse);let Ke=Ee.map.cameraPosition;Ke!==void 0&&Ke.setValue(A,nt.setFromMatrixPosition(C.matrixWorld)),ht.logarithmicDepthBuffer&&Ee.setValue(A,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ee.setValue(A,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,rn=!0,Vs=!0)}if(H.isSkinnedMesh){Ee.setOptional(A,H,"bindMatrix"),Ee.setOptional(A,H,"bindMatrixInverse");let Xe=H.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Ee.setValue(A,"boneTexture",Xe.boneTexture,Lt))}H.isBatchedMesh&&(Ee.setOptional(A,H,"batchingTexture"),Ee.setValue(A,"batchingTexture",H._matricesTexture,Lt),Ee.setOptional(A,H,"batchingIdTexture"),Ee.setValue(A,"batchingIdTexture",H._indirectTexture,Lt),Ee.setOptional(A,H,"batchingColorTexture"),H._colorsTexture!==null&&Ee.setValue(A,"batchingColorTexture",H._colorsTexture,Lt));let gn=Z.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ft.update(H,Z,sn),(rn||zt.receiveShadow!==H.receiveShadow)&&(zt.receiveShadow=H.receiveShadow,Ee.setValue(A,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(mn.envMap.value=At,mn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(mn.envMapIntensity.value=V.environmentIntensity),rn&&(Ee.setValue(A,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&rf(mn,Vs),ut&&J.fog===!0&&rt.refreshFogUniforms(mn,ut),rt.refreshMaterialUniforms(mn,J,P,U,p.state.transmissionRenderTarget[C.id]),Us.upload(A,Pc(zt),mn,Lt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Us.upload(A,Pc(zt),mn,Lt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ee.setValue(A,"center",H.center),Ee.setValue(A,"modelViewMatrix",H.modelViewMatrix),Ee.setValue(A,"normalMatrix",H.normalMatrix),Ee.setValue(A,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Xe=J.uniformsGroups;for(let Ke=0,Ga=Xe.length;Ke<Ga;Ke++){let Fi=Xe[Ke];Jt.update(Fi,sn),Jt.bind(Fi,sn)}}return sn}function rf(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function of(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,V,Z){let J=mt.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),mt.get(C.texture).__webglTexture=V,mt.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let Z=mt.get(C);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let af=A.createFramebuffer();this.setRenderTarget=function(C,V=0,Z=0){L=C,M=V,T=Z;let J=!0,H=null,ut=!1,bt=!1;if(C){let At=mt.get(C);if(At.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(A.FRAMEBUFFER,null),J=!1;else if(At.__webglFramebuffer===void 0)Lt.setupRenderTarget(C);else if(At.__hasExternalTextures)Lt.rebindTextures(C,mt.get(C.texture).__webglTexture,mt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Bt=C.depthTexture;if(At.__boundDepthTexture!==Bt){if(Bt!==null&&mt.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(C)}}let Ht=C.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(bt=!0);let Wt=mt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Wt[V])?H=Wt[V][Z]:H=Wt[V],ut=!0):C.samples>0&&Lt.useMultisampledRTT(C)===!1?H=mt.get(C).__webglMultisampledFramebuffer:Array.isArray(Wt)?H=Wt[Z]:H=Wt,O.copy(C.viewport),F.copy(C.scissor),B=C.scissorTest}else O.copy(q).multiplyScalar(P).floor(),F.copy(tt).multiplyScalar(P).floor(),B=ot;if(Z!==0&&(H=af),at.bindFramebuffer(A.FRAMEBUFFER,H)&&J&&at.drawBuffers(C,H),at.viewport(O),at.scissor(F),at.setScissorTest(B),ut){let At=mt.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+V,At.__webglTexture,Z)}else if(bt){let At=V;for(let Ht=0;Ht<C.textures.length;Ht++){let Wt=mt.get(C.textures[Ht]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,Z,At)}}else if(C!==null&&Z!==0){let At=mt.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,At.__webglTexture,Z)}E=-1},this.readRenderTargetPixels=function(C,V,Z,J,H,ut,bt,Rt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(At=At[bt]),At){at.bindFramebuffer(A.FRAMEBUFFER,At);try{let Ht=C.textures[Rt],Wt=Ht.format,Bt=Ht.type;if(!ht.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-J&&Z>=0&&Z<=C.height-H&&(C.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Rt),A.readPixels(V,Z,J,H,Ft.convert(Wt),Ft.convert(Bt),ut))}finally{let Ht=L!==null?mt.get(L).__webglFramebuffer:null;at.bindFramebuffer(A.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,V,Z,J,H,ut,bt,Rt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(At=At[bt]),At)if(V>=0&&V<=C.width-J&&Z>=0&&Z<=C.height-H){at.bindFramebuffer(A.FRAMEBUFFER,At);let Ht=C.textures[Rt],Wt=Ht.format,Bt=Ht.type;if(!ht.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,jt),A.bufferData(A.PIXEL_PACK_BUFFER,ut.byteLength,A.STREAM_READ),C.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Rt),A.readPixels(V,Z,J,H,Ft.convert(Wt),Ft.convert(Bt),0);let fe=L!==null?mt.get(L).__webglFramebuffer:null;at.bindFramebuffer(A.FRAMEBUFFER,fe);let Ce=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await $h(A,Ce,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,jt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ut),A.deleteBuffer(jt),A.deleteSync(Ce),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,Z=0){let J=Math.pow(2,-Z),H=Math.floor(C.image.width*J),ut=Math.floor(C.image.height*J),bt=V!==null?V.x:0,Rt=V!==null?V.y:0;Lt.setTexture2D(C,0),A.copyTexSubImage2D(A.TEXTURE_2D,Z,0,0,bt,Rt,H,ut),at.unbindTexture()};let lf=A.createFramebuffer(),cf=A.createFramebuffer();this.copyTextureToTexture=function(C,V,Z=null,J=null,H=0,ut=null){ut===null&&(H!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=H,H=0):ut=0);let bt,Rt,At,Ht,Wt,Bt,jt,fe,Ce,ye=C.isCompressedTexture?C.mipmaps[ut]:C.image;if(Z!==null)bt=Z.max.x-Z.min.x,Rt=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,Ht=Z.min.x,Wt=Z.min.y,Bt=Z.isBox3?Z.min.z:0;else{let gn=Math.pow(2,-H);bt=Math.floor(ye.width*gn),Rt=Math.floor(ye.height*gn),C.isDataArrayTexture?At=ye.depth:C.isData3DTexture?At=Math.floor(ye.depth*gn):At=1,Ht=0,Wt=0,Bt=0}J!==null?(jt=J.x,fe=J.y,Ce=J.z):(jt=0,fe=0,Ce=0);let ge=Ft.convert(V.format),zt=Ft.convert(V.type),Te;V.isData3DTexture?(Lt.setTexture3D(V,0),Te=A.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Lt.setTexture2DArray(V,0),Te=A.TEXTURE_2D_ARRAY):(Lt.setTexture2D(V,0),Te=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,V.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,V.unpackAlignment);let ae=A.getParameter(A.UNPACK_ROW_LENGTH),sn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),rs=A.getParameter(A.UNPACK_SKIP_PIXELS),rn=A.getParameter(A.UNPACK_SKIP_ROWS),Vs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ye.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ye.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ht),A.pixelStorei(A.UNPACK_SKIP_ROWS,Wt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Bt);let Ee=C.isDataArrayTexture||C.isData3DTexture,mn=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let gn=mt.get(C),Xe=mt.get(V),Ke=mt.get(gn.__renderTarget),Ga=mt.get(Xe.__renderTarget);at.bindFramebuffer(A.READ_FRAMEBUFFER,Ke.__webglFramebuffer),at.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ga.__webglFramebuffer);for(let Fi=0;Fi<At;Fi++)Ee&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,mt.get(C).__webglTexture,H,Bt+Fi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,mt.get(V).__webglTexture,ut,Ce+Fi)),A.blitFramebuffer(Ht,Wt,bt,Rt,jt,fe,bt,Rt,A.DEPTH_BUFFER_BIT,A.NEAREST);at.bindFramebuffer(A.READ_FRAMEBUFFER,null),at.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||mt.has(C)){let gn=mt.get(C),Xe=mt.get(V);at.bindFramebuffer(A.READ_FRAMEBUFFER,lf),at.bindFramebuffer(A.DRAW_FRAMEBUFFER,cf);for(let Ke=0;Ke<At;Ke++)Ee?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gn.__webglTexture,H,Bt+Ke):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,gn.__webglTexture,H),mn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Xe.__webglTexture,ut,Ce+Ke):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Xe.__webglTexture,ut),H!==0?A.blitFramebuffer(Ht,Wt,bt,Rt,jt,fe,bt,Rt,A.COLOR_BUFFER_BIT,A.NEAREST):mn?A.copyTexSubImage3D(Te,ut,jt,fe,Ce+Ke,Ht,Wt,bt,Rt):A.copyTexSubImage2D(Te,ut,jt,fe,Ht,Wt,bt,Rt);at.bindFramebuffer(A.READ_FRAMEBUFFER,null),at.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else mn?C.isDataTexture||C.isData3DTexture?A.texSubImage3D(Te,ut,jt,fe,Ce,bt,Rt,At,ge,zt,ye.data):V.isCompressedArrayTexture?A.compressedTexSubImage3D(Te,ut,jt,fe,Ce,bt,Rt,At,ge,ye.data):A.texSubImage3D(Te,ut,jt,fe,Ce,bt,Rt,At,ge,zt,ye):C.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ut,jt,fe,bt,Rt,ge,zt,ye.data):C.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ut,jt,fe,ye.width,ye.height,ge,ye.data):A.texSubImage2D(A.TEXTURE_2D,ut,jt,fe,bt,Rt,ge,zt,ye);A.pixelStorei(A.UNPACK_ROW_LENGTH,ae),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,sn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,rs),A.pixelStorei(A.UNPACK_SKIP_ROWS,rn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Vs),ut===0&&V.generateMipmaps&&A.generateMipmap(Te),at.unbindTexture()},this.initRenderTarget=function(C){mt.get(C).__webglFramebuffer===void 0&&Lt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Lt.setTextureCube(C,0):C.isData3DTexture?Lt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Lt.setTexture2DArray(C,0):Lt.setTexture2D(C,0),at.unbindTexture()},this.resetState=function(){M=0,T=0,L=null,at.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var rc=new li(1,1),Ma=new de,N0=new It;function Cu(i){let t=[];function e(h,l=!1){let c=new pr;c.setIndex(rc.index),c.setAttribute("position",rc.getAttribute("position")),c.setAttribute("uv",rc.getAttribute("uv"));let u=new ai(new Float32Array(320*3),3);u.setUsage(Ii),c.setAttribute("style",u);let f=new Ze({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:vn,forceSinglePass:!0,blending:l?ni:mr,vertexShader:`
    attribute vec3 style;
    varying vec3 shade; varying vec3 detail; varying vec2 pos;
    void main(){
      pos=uv*2.0-1.0;shade=instanceColor;detail=style;
      vec3 center=instanceMatrix[3].xyz;
      vec2 size=vec2(instanceMatrix[0].x,instanceMatrix[1].y);
      vec4 mv=modelViewMatrix*vec4(center,1.);
      float co=cos(style.z),si=sin(style.z);
      vec2 xy=mat2(co,si,-si,co)*(position.xy*size);
      ${h?"mv+=modelViewMatrix*vec4(xy.x,0.,xy.y,0.);":"mv.xy+=xy;"}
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
    }`}),d=new ke(c,f,320);return d.count=0,d.frustumCulled=!1,d.renderOrder=l?-2:h?2:6,d.instanceMatrix.setUsage(Ii),i.add(d),t.push([d,u]),(g,v,m,p,x,y,_=.5,S=0,M=0)=>{if(!Number.isFinite(g+v+m+p+x+y+_+M))throw Error("Invalid light");if(_<=.006||p<.001||x<.001||d.count>=320)return;let T=d.count++;Ma.position.set(g,v,m),Ma.scale.set(p,x,1),Ma.updateMatrix(),d.setMatrixAt(T,Ma.matrix),d.setColorAt(T,N0.set(y)),u.setXYZ(T,_,S,M)}}let n=e(!1),s=e(!0),r=e(!0,!0);function o(){for(let[h]of t)h.count=0}function a(){for(let[h,l]of t)h.visible=h.count>0,h.count&&(h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0,l.needsUpdate=!0)}return{halo:n,floor:s,shade:r,starts:o,finish:a}}var fi=(i,t,e)=>i+(t-i)*e,ne=i=>Math.max(0,Math.min(1,i));var Mn=1648700,ve=16775400,fn=3031905,dn=5308367,bn=16732781,kt=16764498,Re=12314623;var Ru=new Ye(1,1,1),F0=new Je,O0=new nn({toneMapped:!1}),Os=new de,oc=new It;function ba(i){let t={},e=Cu(i),{halo:n,floor:s,shade:r}=e;function o(p,x,y){let _=p.clone(),S=new ai(new Float32Array(y),1);S.setUsage(Ii),_.setAttribute("strength",S);let M=new nn({transparent:!0,depthWrite:!1,toneMapped:!1});M.onBeforeCompile=L=>{L.vertexShader=`attribute float strength; varying float gain;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 gain=strength;`),L.fragmentShader=`varying float gain;
`+L.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=gain;
#include <opaque_fragment>`)};let T=new ke(_,M,y);return i.add(T),T.frustumCulled=!1,T.count=0,T.renderOrder=x,T.instanceMatrix.setUsage(Ii),t["alpha"+x]=T,L=>{if(T.count>=y)throw Error("FX capacity");let E=T.count++;S.setX(E,L),T.setMatrixAt(E,Os.matrix),T.setColorAt(E,oc)}}let a=o(Ru,1,768);for(let p of["box","litBox"]){let x=new ke(Ru,p==="litBox"?F0:O0,1200);x.count=0,x.frustumCulled=!1,x.instanceMatrix.setUsage(Ii),i.add(x),t[p]=x}let h=Object.values(t);function l(p,x,y,_,S,M,T,L=0,E=1,R=!0,O=0){if(!(E<.008||_<=1e-5||S<=1e-5||M<=1e-5)){if(!Number.isFinite(p+x+y+_+S+M+T+L+E+O))throw Error("Invalid effect transform");if(Os.position.set(p,x,y),Os.scale.set(_,S,M),Os.rotation.set(0,L,O,"YXZ"),Os.updateMatrix(),oc.set(T),E>=.998){let F=t[R?"litBox":"box"];if(F.count===1200)throw Error("Storyboard pool exceeded");F.setMatrixAt(F.count,Os.matrix),F.setColorAt(F.count++,oc)}else a(E)}}function c(){e.starts();for(let p of h)p.count=0}function u(){e.finish();for(let p of h)p.visible=p.count>0,p.count&&(p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0,p.geometry.attributes.strength&&(p.geometry.attributes.strength.needsUpdate=!0))}function f(p,x,y,_,S,M,T,L=0,E=1,R=0){l(p,x,y,_,S,M,T,L,E,!0,R)}function d(p,x,y,_,S,M,T,L=0,E=1,R=0){l(p,x,y,_,S,M,T,L,E,!1,R)}function g(p,x,y=1.9,_=1.1,S=.47){r(p,.016,x,y*1.55,_*1.64,397859,S*.92)}function v(p,x,y,_,S,M=10,T=1){if(!(_<=0||_>=1)){n(p,x+.26,y,T*3.9,T*3.7,S,.67*(1-_)**3),n(p,x+.48,y,T*2.61,T*1.32,16773318,.89*(1-_)**3,1,.16);for(let L=0;L<M;L++){let E=L*2.4+.71,R=T*(.32+_*(.95+.36*Math.sin(7*E))),O=(1-_)*.095+.027;d(p+Math.cos(E)*R,Math.max(.1,x+T*(2.4+L%5*.48)*_-3.2*T*_*_),y+Math.sin(E)*R,O*(1.09+L%3*.38),O,O,L%3===0?ve:S,E,.98-.63*_,L*2+_*6)}}}function m(p,x,y,_=dn,S=1,M=1){d(p,x,y,.14*S,.54*S,.105,_,0,M),d(p,x,y,.54*S,.14*S,.11,_,0,M)}return{starts:c,finish:u,halo:n,floor:s,box:f,glow:d,shadow:g,sparks:v,cross:m,dummy:null}}var Sr=Object.freeze(["q","e","r"]),ie=30,xt=i=>Math.ceil(i*ie-1e-7),he=(i,t,e,n,s,r,o,a,h,l,c)=>({name:i,hint:t,summary:t,shape:e,range:n,width:s,cd:r,cost:o,wind:a/ie,recovery:h/ie,lock:l/ie,icon:c,target:{friend:"ally",pick:"enemy",place:"point",pin:"point",screen:"point"}[e]||"direction",radius:s/2,windup:a/ie,mana:o,cooldown:r}),Wn=(i,t,e,n=0)=>({name:"\u666E\u653B",gesture:i,wind:t/ie,windup:t/ie,recovery:e/ie,lock:0,speed:n,cost:0}),Xn=(i,t,e,n,s,r,o,a,h,l,c)=>({stats:i,style:t,passiveName:e,passive:n,attack:s,skills:{q:r,e:o,r:a},tactics:[h,l,c]}),qn={stapler:Xn([810,320,6.6,66,10,.85,17,25],"\u5B9A\u70B9\u538B\u5236","\u8FDB\u7EB8\u8F6E","\u547D\u4E2D\u53E0\u4E09\u9F7F\uFF0C\u6BCF\u9F7F\u52A0\u901F 7%\u3002\u79BB\u53F0\u8D70\u8FDC\u6216\u505C\u706B 1.5 \u79D2\u4F1A\u6389\u9F7F\u3002",Wn("\u538B\u67C4\u9001\u9489",6,13,34),he("\u94FA\u5F00\u5DE5\u4F4D","\u5C55\u5F00\u516D\u79D2\u5DE5\u4F4D\u3002\u7AD9\u5728\u53F0\u5185\u666E\u653B\u589E\u4F24\uFF0C\u6EE1\u9F7F\u65F6\u6298\u9875\u7A7F\u8FC7\u524D\u6392\u3002","place",3,5,8,36,8,17,2,"crossbow"),he("\u7D27\u6025\u64A4\u53F0","\u6536\u53F0\u91CA\u9F7F\uFF0C\u6CBF\u9000\u8DEF\u52A0\u901F\uFF0C\u6ED1\u7EB8\u9ECF\u4F4F\u8FFD\u5175\u3002\u9F7F\u6570\u8D8A\u591A\u51CF\u901F\u8D8A\u5F3A\u3002","dir",4,2,12,38,4,15,1,"dash"),he("\u6574\u7248\u8FDE\u5370","\u7AD9\u5728\u5DE5\u4F4D\u5185\u67B6\u5F29 3.2 \u79D2\uFF0C\u81EA\u52A8\u8D2F\u7A7F\u6B63\u9762\u4E00\u5217\u3002\u518D\u6309\u505C\u5370\uFF0C\u64A4\u53F0\u53EF\u8131\u79BB\u3002","dir",12,3,45,85,13,27,3,"rapid"),"\u811A\u4E0B\u94FA\u53F0\uFF0C\u53E0\u4E09\u9F7F\u540E\u5BF9\u51C6\u5175\u7EBF\u8FDE\u5370\u3002","\u5E2E\u5FD9\u5B88\u4F4F\u4FA7\u7FFC\uFF0C\u8BA9\u5F29\u624B\u7AD9\u7A33\u3002","\u4FA7\u79FB\u51FA\u7EB8\u69FD\uFF0C\u903C\u4ED6\u64A4\u53F0\u3002"),archer:Xn([770,355,6.95,62,9,.96,15,25],"\u8DD1\u5C04\u5206\u5F39","\u62C9\u6EE1","\u8FDE\u7EED\u4E09\u6B21\u666E\u653B\u540E\u5206\u5F39\u7ED9\u9644\u8FD1\u4E24\u540D\u654C\u4EBA\u3002\u5939\u5B50\u62C9\u5F00\u56DB\u683C\u53EF\u63D0\u524D\u5206\u5F39\u3002",Wn("\u5F00\u5F13\u6492\u653E",9,15,29),he("\u71D5\u5C3E\u5939","\u843D\u5939\u5F39\u4F24\u5E76\u51CF\u901F\u654C\u4EBA\u3002\u62C9\u5F00\u56DB\u683C\u540E\u7531\u5939\u5B50\u8865\u5C04\uFF0C\u7559\u5939\u4E03\u79D2\u3002","pin",8,3.2,6,33,7,14,2,"bow"),he("\u4FA7\u8DF3","\u8DF3\u5F00 4.2 \u683C\uFF0C\u626B\u8FC7\u5939\u5B50\u4E0E\u8EAB\u4F53\u4E4B\u95F4\u7684\u654C\u4EBA\uFF0C\u518D\u6B21\u4E0A\u5F26\u3002","dash",4.2,1.2,9,36,4,15,1,"dash"),he("\u4E00\u7BAD\u4E09\u54CD","\u5C04\u51FA\u8FDC\u5F39\uFF0C\u9996\u4E2A\u547D\u4E2D\u7684\u82F1\u96C4\u77ED\u6655\uFF0C\u518D\u5411\u8FD1\u654C\u5F39\u4E24\u6B21\u3002\u5B64\u7ACB\u76EE\u6807\u627F\u53D7\u8870\u51CF\u8FFD\u51FB\u3002","dir",17,1.85,43,80,15,26,3,"pierce"),"\u653E\u5939\u3001\u8D70\u5C04\u3001\u4FA7\u8DF3\uFF0C\u7559\u8FDC\u5F39\u8FFD\u51FB\u3002","\u5E2E\u6E38\u4FA0\u903C\u51FA\u654C\u65B9\u4F4D\u79FB\u518D\u5F00\u5927\u3002","\u5411\u4FA7\u9762\u8D70\u8EB2\u9996\u53D1\uFF0C\u5206\u5F00\u7AD9\u51CF\u5C11\u5F39\u5C04\u3002"),courier:Xn([860,355,7.5,76,2.4,.88,20,26],"\u5207\u5165\u6298\u8FD4","\u4E13\u4EBA\u4E13\u9001","\u5BF9\u843D\u5355\u82F1\u96C4\u6216\u91CE\u602A\u7684\u9996\u51FB\u52A0\u91CD\uFF0C\u4E94\u79D2\u4E00\u6B21\u3002\u51B2\u523A\u547D\u4E2D\u540E\u7684\u4E0B\u4E00\u5200\u53EF\u62C6\u5305\u3002",Wn("\u4EA4\u66FF\u5207\u5203",5,13),he("\u5F53\u65E5\u5F80\u8FD4","\u51B2\u523A\u7A7F\u8FC7\u654C\u4EBA\uFF0C\u7559\u4E0B\u4E09\u79D2\u7968\u6839\u3002\u518D\u6309\u8FD4\u56DE\u539F\u4F4D\u3002","dash",6.5,2,10,38,4,13,1,"dash"),he("\u8BF7\u7B7E\u6536","\u8FD1\u8EAB\u4E24\u523A\u5C01\u5305\u3002\u5BF9\u624B\u4E3B\u52A8\u8D70\u51FA 2.5 \u683C\u6216\u88AB\u52A0\u6025\u547D\u4E2D\u4F1A\u5F15\u7206\u5E76\u51CF\u901F\u3002","pick",3.4,1.6,6,32,5,17,2,"blades"),he("\u672B\u73ED\u52A0\u6025","\u8DC3\u5411\u53EF\u89C1\u82F1\u96C4\uFF0C\u843D\u5730\u9707\u8D77\u4E2D\u5FC3\u76EE\u6807\u5E76\u62C6\u5305\uFF0C\u6B8B\u8840\u627F\u53D7\u66F4\u91CD\u4E00\u51FB\u3002","pick",5,3.2,46,85,10,24,3,"execute"),"\u5148\u7559\u7968\u6839\uFF0C\u7B7E\u6536\u540E\u8DC3\u51FB\uFF0C\u518D\u6309\u4E00\u6280\u80FD\u79BB\u5F00\u3002","\u538B\u4F4E\u540E\u6392\u8840\u91CF\uFF0C\u7ED9\u5F71\u5BA2\u7559\u51FA\u53E3\u3002","\u9760\u8FD1\u961F\u53CB\uFF0C\u7559\u5B9A\u8EAB\u62E6\u4ED6\u56DE\u7A0B\u3002"),mechanic:Xn([985,345,7.12,70,2.7,.92,25,28],"\u8D34\u8EAB\u7EED\u6218","\u84C4\u538B\u7F50","\u8FD1\u6218\u547D\u4E2D\u7D2F\u79EF\u4E09\u683C\u538B\u529B\u3002\u6BCF\u7B2C\u4E09\u6B21\u6253\u4E2D\u540C\u4E00\u91CE\u602A\u56DE\u8840\uFF0C\u6EE1\u538B\u6392\u6C14\u53EF\u8FDB\u5165\u8FC7\u8F7D\u3002",Wn("\u53CD\u624B\u843D\u9524",10,16),he("\u62E7\u7D27","\u5148\u6A2A\u62E7\u518D\u56DE\u7838\uFF0C\u7B2C\u4E8C\u51FB\u547D\u4E2D\u624D\u56DE\u8840\u3002\u6D88\u8017\u4E00\u683C\u538B\u529B\u5EF6\u957F\u7B2C\u4E8C\u51FB\u3002","dir",3.8,2.8,5,28,7,21,3,"sweep"),he("\u501F\u529B\u8F6C\u89D2","\u6ED1\u5411\u5899\u89D2\u5378\u9664\u51CF\u901F\uFF0C\u8D34\u5899\u540E\u518D\u6309\u53EF\u8017\u4E00\u683C\u6C14\u538B\u53CD\u5F39\u3002","dash",5,2,10,38,4,16,1,"dash"),he("\u5F3A\u5236\u6392\u6C14","\u6247\u9762\u6392\u6C14\u63A8\u4EBA\u3002\u6D88\u8017\u4E24\u683C\u649E\u5899\u53EF\u7729\u6655\uFF0C\u547D\u4E2D\u8FDB\u5165\u56DB\u79D2\u8FC7\u8F7D\uFF0C\u666E\u653B\u52A0\u901F\u5438\u8840\u3002","dir",5.5,4,44,78,14,27,3,"wrench"),"\u6253\u6EE1\u4E09\u683C\uFF0C\u501F\u5899\u3001\u6392\u6C14\u3001\u53CD\u5F39\u8FFD\u51FB\u3002","\u5728\u5899\u8FB9\u7559\u4EBA\u7ED9\u6597\u58EB\u7EED\u6218\u3002","\u62C9\u5230\u5F00\u9614\u5730\uFF0C\u522B\u80CC\u9760\u5899\u3002"),printer:Xn([750,470,6.2,39,8,1.1,14,28],"\u8FFD\u5370\u7206\u53D1","\u4E00\u5F0F\u4E24\u4EFD","\u7559\u5E95\u8BB0\u5F55\u4E00\u4F4D\u82F1\u96C4\u7684\u4F4D\u7F6E\u3002\u9694\u5899\u6216\u79BB\u7EB8\u8D85\u8FC7 6.5 \u683C\u53EF\u6495\u6389\u526F\u672C\u3002",Wn("\u62AC\u7AE0\u62CD\u5370",10,18,25),he("\u7559\u5E95","\u538B\u4E0B\u4E00\u5F20\u590D\u5199\u7EB8\uFF0C\u5BF9\u8303\u56F4\u9020\u6210\u4F24\u5BB3\uFF0C\u7559\u4E0B\u6700\u8FD1\u4E00\u4F4D\u82F1\u96C4\u7684\u526F\u672C\u3002","place",11,3.6,6,35,9,18,3,"stamp"),he("\u9000\u4EF6","\u63A8\u5F00\u524D\u65B9\u654C\u4EBA\u3002\u547D\u4E2D\u526F\u672C\u539F\u8EAB\u65F6\u77ED\u6682\u5B9A\u8EAB\uFF0C\u5EF6\u957F\u526F\u672C\u3002","dir",4,3,11,45,6,16,2,"bind"),he("\u7EC8\u5BA1\u843D\u5370","\u843D\u4E0B\u5DE8\u7AE0\uFF0C\u538B\u4E2D\u526F\u672C\u4F1A\u5C06\u4E09\u6B21\u8FFD\u5370\u4F20\u56DE\u539F\u8EAB\u3002\u65E0\u526F\u672C\u5219\u53EA\u4F24\u53CA\u843D\u70B9\u3002","place",12,4.4,48,95,18,26,4,"burst"),"\u7559\u5E95\u3001\u9000\u4EF6\u3001\u628A\u5927\u7AE0\u76D6\u5728\u7EB8\u4E0A\u3002","\u5148\u5E2E\u672F\u5E08\u5B9A\u4F4F\u4E00\u4E2A\u4EBA\u3002","\u8D34\u5899\u62D0\u5F2F\u626F\u65AD\u526F\u672C\uFF0C\u907F\u5F00\u7EB8\u9762\u3002"),lecturer:Xn([785,490,6.1,38,8.3,1.12,16,29],"\u6301\u7EED\u5F15\u5BFC","\u8FDE\u7EED\u66DD\u5149","\u77ED\u65F6\u95F4\u5185\u4E24\u6B21\u66DD\u5149\u989D\u5916\u4F24\u5BB3\u5E76\u5B9A\u8EAB 0.7 \u79D2\uFF0C\u540C\u4E00\u76EE\u6807\u516D\u79D2\u5185\u53EA\u5B9A\u4E00\u6B21\u3002",Wn("\u6536\u7126\u95EA\u5149",8,17,32),he("\u67B6\u5E55","\u843D\u4E0B\u4E00\u9762\u6A2A\u5E55\uFF0C\u9996\u6B21\u66DD\u5149\u5E76\u51CF\u901F\u7ECF\u8FC7\u7684\u654C\u4EBA\u3002","screen",10,8,7,38,10,19,3,"zone"),he("\u6362\u7247","\u56F4\u7ED5\u5E55\u5FC3\u65CB\u8F6C\uFF0C\u626B\u8FC7\u7684\u6247\u9762\u53D7\u4F24\u3002\u65E0\u5E55\u65F6\u5411\u524D\u6247\u626B\u3002","reel",4,8,9,42,7,17,2,"projector"),he("\u9010\u5E27\u653E\u6620","\u6CBF\u5E55\u5E03\u671D\u5411\u8FDE\u7EED\u653E\u6620\u4E94\u6B21\uFF0C\u8D8A\u8FC7\u5E55\u5E03\u5411\u524D\u63A8\u8FDB\u3002\u8D70\u52A8\u6216\u53D7\u63A7\u4F1A\u4E2D\u65AD\u3002","project",9.6,8,51,105,15,59,3,"projector"),"\u6A2A\u5E55\u5C01\u53E3\uFF0C\u8F6C\u5411\u518D\u7AD9\u5B9A\u653E\u6620\u3002","\u5B88\u4F4F\u8BB2\u5E08\u8EAB\u8FB9\uFF0C\u522B\u8BA9\u4ED6\u88AB\u6253\u65AD\u3002","\u7ED5\u5230\u5E55\u5E03\u540E\u4FA7\uFF0C\u6253\u65AD\u5F15\u5BFC\u3002"),guardian:Xn([1340,340,6.06,55,2.7,1.05,44,36],"\u6B63\u9762\u5F00\u56E2","\u6536\u4EF6\u7BB1","\u53D7\u5230\u82F1\u96C4\u4F24\u5BB3\u4F1A\u88C5\u6EE1\u62BD\u5C49\uFF0C\u6700\u591A\u4E09\u683C\u3002\u649E\u5230\u654C\u4EBA\u65F6\u56DE\u6536\u62BD\u5C49\u6CBB\u7597\u81EA\u5DF1\u3002",Wn("\u67DC\u89D2\u91CD\u62F3",11,18),he("\u4E0A\u95E8\u6536\u4EF6","\u5411\u524D\u9876\u8FDB\uFF0C\u649E\u5230\u9996\u4F4D\u82F1\u96C4\u505C\u4E0B\u5E76\u6C89\u9ED8\u3002\u6D88\u8017\u62BD\u5C49\u56DE\u8840\u3002","dash",5.8,2.4,8,34,7,18,2,"dash"),he("\u5C01\u5B58\u6B63\u9762","\u4E3E\u67DC\u4E24\u79D2\u51CF\u514D\u6B63\u9762\u4F24\u5BB3\uFF0C\u6321\u4F4F\u65F6\u4FDD\u62A4\u9644\u8FD1\u961F\u53CB\u3002\u518D\u6309\u63D0\u524D\u6536\u67DC\u3002","brace",3.6,6,12,40,4,14,1,"shield"),he("\u96C6\u4E2D\u5F52\u6863","\u5F20\u5F00\u67DC\u95E8\u628A\u6B63\u9762\u654C\u4EBA\u62E2\u5411\u4E2D\u95F4\uFF0C\u5408\u67DC\u65F6\u4E00\u8D77\u9707\u6655\u3002","dir",5,8,54,90,22,28,4,"burst"),"\u4E3E\u67DC\u84C4\u6863\uFF0C\u649E\u505C\u65BD\u6CD5\uFF0C\u518D\u5408\u67DC\u3002","\u7B49\u67DC\u95E8\u5408\u62E2\u518D\u94FA\u8303\u56F4\u4F24\u5BB3\u3002","\u7ED5\u5230\u4FA7\u9762\uFF0C\u89C1\u67DC\u95E8\u6253\u5F00\u5C31\u6563\u3002"),custodian:Xn([1250,370,6.35,54,2.9,1.08,39,39],"\u84C4\u52BF\u5206\u6D41","\u5C0F\u5FC3\u5730\u6ED1","\u6CBF\u5E72\u8DEF\u884C\u9A76\u4E09\u683C\u540E\u84C4\u52BF\u3002\u5F3A\u5316\u666E\u653B\u80FD\u63A8\u79BB\u3001\u56DE\u590D\u5E76\u64E6\u9664\u81EA\u8EAB\u51CF\u901F\u3002",Wn("\u6446\u5237\u6A2A\u626B",9,19),he("\u6765\u56DE\u4E00\u62D6","\u524D\u63A8\u518D\u56DE\u62C9\uFF0C\u6253\u4E2D\u4E24\u6B21\u4F1A\u51CF\u901F\u3002\u7559\u4E0B\u56DB\u79D2\u5E72\u8DEF\uFF0C\u961F\u53CB\u6CBF\u8DEF\u52A0\u901F\u3002","dir",6,3.6,6,33,7,26,3,"sweep"),he("\u6682\u505C\u901A\u884C","\u7AD6\u677F 1.6 \u79D2\uFF0C\u62E6\u505C\u9996\u540D\u7A81\u8FDB\u7684\u82F1\u96C4\u5E76\u5B9A\u8EAB\u3002\u6B65\u884C\u548C\u95EA\u73B0\u53EF\u4EE5\u901A\u8FC7\u3002","block",1.5,5,12,42,5,16,2,"shield"),he("\u5206\u6D41\u4F5C\u4E1A","\u524D\u5237\u6253\u5F00\uFF0C\u4E24\u80A1\u6D6A\u5934\u6CBF\u8DEF\u63A8\u8FDB\uFF0C\u628A\u4EBA\u63A8\u5411\u5DE6\u53F3\u4E24\u4FA7\u5E76\u51CF\u901F\u3002","dir",8,7,52,90,13,32,4,"sweep"),"\u62D6\u5730\u84C4\u52BF\uFF0C\u62E6\u7A81\u8FDB\uFF0C\u7528\u6D6A\u5934\u5206\u5F00\u8FFD\u5175\u3002","\u4ECE\u6D6A\u5934\u4E2D\u95F4\u7684\u5E72\u8DEF\u64A4\u9000\u3002","\u6B65\u884C\u7ED5\u677F\uFF0C\u522B\u4ECE\u6B63\u9762\u51B2\u3002"),barista:Xn([875,485,6.8,36,7.7,1.12,21,32],"\u8865\u7ED9\u62C6\u5854","\u8D81\u70ED\u559D","\u559D\u8336\u540E\u4E09\u79D2\u5185\u7684\u4E0B\u4E00\u6B21\u666E\u653B\u53EF\u56DE\u8840\u3002\u6D53\u7F29\u666E\u653B\u6253\u5854\u4F1A\u5EF6\u540E\u5854\u7684\u4E0B\u6B21\u51FA\u624B\uFF0C\u6BCF\u5854\u516D\u79D2\u4E00\u6B21\u3002",Wn("\u626C\u676F\u6CFC\u6D12",8,18,23),he("\u7EED\u676F","\u629B\u51FA\u4E00\u676F\u70ED\u8336\uFF0C\u9001\u5230\u65F6\u56DE\u590D\u751F\u547D\u3002\u751F\u547D\u4F4E\u4E8E 35% \u65F6\u6709\u6025\u6551\u52A0\u6210\u3002","friend",10,2,6,42,5,15,2,"heal"),he("\u53CC\u4EFD\u6D53\u7F29","\u5F3A\u5316\u961F\u53CB\u4E24\u6B21\u666E\u653B\uFF0C\u52A0\u653B\u901F\u3002\u7B2C\u4E00\u53E3\u70ED\u8336\u6548\u679C\u7FFB\u500D\uFF0C\u53EF\u5E72\u6270\u9632\u5FA1\u5854\u3002","friend",9,2,11,48,6,16,2,"rapid"),he("\u8336\u6C34\u63A5\u9F99","\u6BCF\u9694 0.48 \u79D2\u4F20\u4E0B\u4E00\u676F\uFF0C\u4F9D\u6B21\u6CBB\u7597\u516D\u683C\u5185\u6700\u591A\u4E09\u540D\u4E0D\u540C\u4F24\u5458\u5E76\u6FC0\u53D1\u70ED\u8336\u3002","friend",10,2,49,95,11,32,3,"cup"),"\u628A\u8336\u4F20\u7ED9\u53D7\u4F24\u961F\u53CB\uFF0C\u518D\u7ED9\u6B63\u5728\u70B9\u5854\u7684\u5C04\u624B\u6D53\u7F29\u3002","\u63A5\u5230\u70ED\u8336\u540E\u666E\u653B\uFF0C\u9760\u8FD1\u4E0B\u4E00\u4F4D\u4F24\u5458\u3002","\u5207\u65AD\u4F20\u676F\u8DDD\u79BB\uFF0C\u5148\u6E05\u5175\u3002"),broadcaster:Xn([830,475,7.08,37,8,1.07,18,30],"\u7FA4\u4F53\u89E3\u63A7","\u540C\u4E00\u9891\u9053","\u70B9\u540D\u654C\u4EBA\u540E\uFF0C\u5411\u5176\u9760\u8FD1\u7684\u961F\u53CB\u52A0\u901F\u3002\u8FDE\u63A5\u642D\u6863\u540E\u5411\u4ED6\u9760\u8FD1\u4E5F\u4F1A\u52A0\u901F\u3002",Wn("\u6253\u62CD\u9001\u97F3",7,16,31),he("\u70B9\u540D","\u4E00\u4E32\u97F3\u8282\u7A7F\u8FC7\u5C0F\u5175\uFF0C\u6807\u8BB0\u7B2C\u4E00\u4F4D\u82F1\u96C4\u4E24\u79D2\u3002","dir",11,2.2,7,32,7,17,2,"speaker"),he("\u6D88\u9664\u6742\u97F3","\u89E3\u9664\u4E00\u4F4D\u540C\u4E8B\u5F53\u524D\u7684\u51CF\u901F\u3001\u5B9A\u8EAB\u3001\u7729\u6655\u548C\u6C89\u9ED8\uFF0C\u77ED\u65F6\u63D0\u901F\u3002","friend",10,2,14,50,3,14,1,"group"),he("\u5168\u5458\u8BF7\u542C","\u56F4\u7ED5\u642D\u6863\u51C0\u5316\u4E24\u6B21\u3002\u7B2C\u4E00\u62CD\u4FDD\u62A4\u8EAB\u8FB9\u961F\u53CB\u514D\u53D7\u63A7\u5236\uFF0C\u642D\u6863\u4E0B\u4E00\u6B21\u666E\u653B\u8FFD\u52A0\u6269\u97F3\u3002","friend",11,8,46,85,8,34,3,"group"),"\u7B49\u63A7\u5236\u843D\u4E0B\u518D\u6551\u4EBA\uFF0C\u628A\u6269\u97F3\u7559\u7ED9\u51C6\u5907\u5F00\u706B\u7684\u642D\u6863\u3002","\u542C\u5230\u7B2C\u4E00\u62CD\u540E\u9760\u8FD1\u642D\u6863\u3002","\u7B49\u4FDD\u62A4\u7ED3\u675F\uFF0C\u5206\u4E24\u8F6E\u4EA4\u63A7\u5236\u3002")};function Iu(i,t){let e=qn[i].attack,n=Math.min(1,t/qn[i].stats[5]);return{...e,cd:t,wind:Math.max(3,Math.round(e.wind*ie*n))/ie,recovery:Math.max(6,Math.round(e.recovery*ie*n))/ie}}function Pu(i,t,e){return t===0?{stapler:"staple",archer:"tension",mechanic:"socket",barista:"beans",broadcaster:"mic",guardian:"shoulder",custodian:"squeegee"}[i]||"swing":t===4?"swing":{printer:["","page","reject","ratchet"],lecturer:["","stand","film","bulb"],stapler:["","tray","unfold","gear"],archer:["","hop","hop","tension"],courier:["",e?"return":"ticket","parcel","express"],mechanic:["","socket","valve","pressure"],barista:["","porcelain","beans","porcelain"],broadcaster:["","mic","station","channel"],guardian:["","rollers","cabinet","latch"],custodian:["","squeegee","paddle","split"]}[i][t]}var lt=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),qt=(i,t)=>({x:i,z:t}),Mt=i=>qt(i.x,i.z),Vt=(i,t,e,n=0)=>qt(i.x+t.x*e-t.z*n,i.z+t.z*e+t.x*n),Ln=(i,t,e)=>Math.min(e,Math.max(t,i)),di=Math.abs,Oe=1e-6,mi=(i,t)=>i.x*t.x+i.z*t.z,ee=i=>Math.atan2(i.z,i.x),Li=i=>qt(Math.cos(i),Math.sin(i)),ns=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),Tr=(i,t)=>qt(i.x-t.x,i.z-t.z);function wa(i,t=qt(1,0)){let e=Math.hypot(i.x,i.z);return e>Oe?qt(i.x/e,i.z/e):Mt(t)}var we=(i,t,e)=>wa(Tr(t,i),e),pi=(i,t,e)=>(e.z-i.z)*t.x-(e.x-i.x)*t.z,We=(i,t,e)=>(e.x-i.x)*t.x+(e.z-i.z)*t.z,Ge=(i,t,e,n,s,r=0)=>We(i,t,e)>=r-Oe&&We(i,t,e)<=r+n+Oe&&di(pi(i,t,e))<=s*.5+Oe,wr=(i,t,e)=>Math.max(di(i.x-t.x),di(i.z-t.z))<=e+Oe,Lu=(i,t,e)=>qt(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function Er(i,t,e){let n=Tr(t,i);return lt(Lu(i,t,Ln(mi(Tr(e,i),n)/(mi(n,n)||1),0,1)),e)}var B0=(i,t,e,n)=>{let s=(o,a)=>pi(o,Tr(a,o),n),r=[s(i,t),s(t,e),s(e,i)];return di(pi(i,Tr(t,i),e))<Oe?Er(i,t,n)<Oe||Er(t,e,n)<Oe:r.every(o=>o>=-Oe)||r.every(o=>o<=Oe)},Se=i=>i&&i.hp>0,Sn=i=>i.kind==="hero",Pi=(i,t)=>i.id===t.id?0:i.id<t.id?-1:1,k0=(i,t)=>["root","stun","silence","slow"].some(e=>i[e]>t),ac=(i,t)=>t===1&&["guardian","courier"].includes(i)||t===2&&["mechanic","archer"].includes(i)||i==="courier"&&t===3,lc=()=>({marks:{},gauge:0,meter:0,stockTime:0,readyDry:0,lastStrike:-100,campCount:0,campTarget:null,combo:0,beats:[],lockUntil:0}),cc=(i,t)=>{let e=qn[i].skills[Sr[t-1]];return[e.shape,e.range,e.width]},Sa=class{constructor(){this.combat=lc()}get self(){return this.p.stats}get marks(){return this.combat.marks}set marks(t){this.combat.marks=t}get gauge(){return this.combat.gauge}set gauge(t){this.combat.gauge=t}get meter(){return this.combat.meter}set meter(t){this.combat.meter=t}get stockTime(){return this.combat.stockTime}set stockTime(t){this.combat.stockTime=t}get lastStrike(){return this.combat.lastStrike}set lastStrike(t){this.combat.lastStrike=t}get readyDry(){return this.combat.readyDry}set readyDry(t){this.combat.readyDry=t}get jungle(){return this.id==="courier"||this.id==="mechanic"}getCast(t){if(t>0)return qn[this.id].skills[Sr[t-1]];let{id:e,p:n,t:s,marks:r}=this,o=(e==="stapler"?this.gauge*.07+(r.belt?.3:0):0)+(n.coffee>0&&n.coffeeEnd>s?.3:0)+(r.overdrive?.38:0);return Iu(e,this.self.interval/(1+o))}inRect(t,e){return e&&Ge(e.a,e.d,t,e.n,e.w,e.begin||0)}atDesk(){return this.marks.desk&&wr(this.marks.desk.a,this.p,2.5)}splitPath(t,e,n,s=.56){return this.limit(t,Vt(t,e,n),s)}reCast(t){let{id:e,marks:n,t:s}=this;return e==="stapler"&&t===3&&n.belt?"\u505C\u5370":e==="guardian"&&t===2&&n.guard?"\u6536\u67DC":e==="courier"&&t===1&&n.ticket&&s<=n.ticket.end?"\u8FD4\u7A0B":e==="mechanic"&&t===2&&n.corner&&s<n.corner.end?"\u6298\u51FA":""}intent(t,e,n=null,s=""){let{p:r,id:o,marks:a,t:h}=this,l=Mt(r),c=this.reCast(t),u=t===4?this.jungle?["camp",10]:["blink",8]:t===0?["aa",this.self.range]:cc(o,t),[f,d,g=1.35]=u,v=f==="friend",m=f==="camp",p=this.live,x=we(l,e?.x!=null?e:n||Vt(l,r.d,d),r.d),y=Vt(l,x,d);if(n&&(v||f==="aa"||f==="pick"||m)&&(y=Mt(n),x=we(r,y,r.d)),f==="place"||f==="screen"||f==="pin"||f==="blink"){if(y=Vt(l,x,Math.min(d,lt(l,e||n||y))),!e&&o==="printer"&&t===3&&a.copy&&lt(a.copy.a,r)<=12&&(y=Mt(a.copy.a)),!e&&o==="stapler"&&t===1&&(y=Mt(r)),!e&&o==="archer"&&t===1){let M=this.auto(p.filter(T=>Sn(T)&&lt(T,r)>4),8);M&&(y=Mt(M))}o==="printer"&&t===3&&a.copy&&lt(a.copy.a,y)<1.22&&lt(r,a.copy.a)<=12&&(y=Mt(a.copy.a)),x=we(r,y,r.d);let S=this.limit(l,y,f==="blink"?.56:.02,!0);(!S||lt(l,y)>d+Oe||f!=="blink"&&!this.visible(l,y))&&(s="\u843D\u70B9\u88AB\u5899\u6321\u4F4F\u6216\u8D85\u8DDD"),S&&(y=S)}return f==="reel"&&a.screen&&(Object.assign(l,a.screen.a),x=e?we(l,e,a.screen.d):Li(ee(a.screen.d)+.34),y=Vt(l,x,4)),f==="project"&&(a.screen&&lt(l,a.screen.a)<=12?(Object.assign(l,a.screen.a),x=a.screen.d):Object.assign(l,Vt(l,x,3)),d=6.6,y=Vt(l,x,d)),f==="dash"&&(o==="archer"&&!e&&(x=qt(0,1)),o==="mechanic"&&!e&&(x=c?qt(-.57,.8216):qt(1,0)),o==="mechanic"&&c&&(d=5.5,this.gauge?lt(a.corner.a,r)>3&&(s="\u5DF2\u7ECF\u79BB\u5F00\u501F\u529B\u70B9"):s="\u6298\u51FA\u8FD8\u7F3A\u4E00\u683C\u6C14\u538B"),o==="courier"&&c&&(x=we(l,a.ticket.a),d=lt(l,a.ticket.a),h<a.ticket.ready&&(s="\u56DE\u6267\u5C1A\u672A\u751F\u6548"),d>10&&(s="\u8D85\u51FA\u8FD4\u7A0B\u8DDD\u79BB")),y=this.splitPath(l,x,d),lt(l,y)<.08&&(s="\u5F53\u524D\u65B9\u5411\u6CA1\u6709\u843D\u70B9")),f==="block"&&(y=Vt(l,x,1.5)),o==="stapler"&&t===2&&!e&&(x=qt(-x.x,-x.z),y=Vt(l,x,d)),o==="stapler"&&t===3&&!c&&!this.atDesk()&&(s="\u5148\u5728\u5DE5\u4F4D\u5185\u7AD9\u7A33"),o==="broadcaster"&&t===3&&n===r&&(s="\u9009\u62E9\u4E00\u4F4D\u642D\u6863"),o==="archer"&&t===3&&(y=this.limit(l,y,.08)),o==="lecturer"&&t===3&&!this.free(r,l,.1)&&(s="\u5E55\u5E03\u88AB\u906E\u6321"),o==="courier"&&t===3&&n&&!this.free(l,n,.56)&&(s="\u76F4\u7EBF\u88AB\u5899\u6321\u4F4F"),o==="mechanic"&&t===1&&!e&&n&&lt(r,n)>3.8&&(n=this.auto(this.live,3.8)||n,x=we(l,n),y=Vt(l,x,d)),f==="aa"&&a.guard&&(s="\u5148\u6536\u67DC\u624D\u80FD\u666E\u653B"),f==="aa"&&a.belt&&(s="",x=a.belt.d,n=this.leading(l,x),n?y=Mt(n):s="\u51FA\u7EB8\u69FD\u91CC\u6CA1\u6709\u76EE\u6807"),["\u6536\u67DC","\u505C\u5370"].includes(c)&&(s=""),{id:o,slot:t,type:f,a:l,b:y,n:d,w:g,d:x,target:n,reason:s,rec:c,origin:Mt(r)}}leading(t,e){return this.live.filter(n=>Ge(t,e,n,12,3)&&this.visible(t,n)).sort((n,s)=>We(t,e,n)-We(t,e,s)||Pi(n,s))[0]}prepare(t,e){let{t:n,id:s,marks:r,combat:o}=this,{slot:a,rec:h}=t;h==="\u6298\u51FA"&&(r.corner=null,this.gauge--),h==="\u8FD4\u7A0B"&&(r.ticket=null),s==="guardian"&&a>0&&(r.guard=null),s==="mechanic"&&a===1&&this.gauge>0&&(this.gauge--,t.paid=1),s==="mechanic"&&a===3&&(t.paid=Math.min(2,this.gauge),this.gauge-=t.paid),s==="stapler"&&a===2&&(t.paid=this.gauge,this.gauge=0,r.desk=r.belt=null),s==="lecturer"&&a===3&&(r.show={start:n,end:n+xt(e.wind)+38}),a===0&&(o.combo=n-this.lastStrike>xt(2)?1:o.combo%3+1),t.name=h||e.name,t.start=n,t.until=n+xt(h==="\u8FD4\u7A0B"?.067:e.wind),t.recovery=xt(e.recovery||.32),t.lock=xt(e.lock||0),t.combo=o.combo,t.moves=ac(s,a)||t.type==="blink"}finish(t){let{slot:e,target:n,type:s,n:r,name:o}=t;if(this.combat.lockUntil=this.t+t.lock,(s==="friend"||s==="pick")&&(!Se(n)||!this.visible(this.p,n)||lt(this.p,n)>r+Oe)){this.info("\u76EE\u6807\u79BB\u5F00\uFF0C"+o+"\u843D\u7A7A");return}this[this.id](t)}beat(t,e,n){if(e<=0)return this.resolveBeat({type:t,...n});this.combat.beats.push({type:t,due:this.t+e,...n})}pulse(){let{combat:t,t:e}=this;if(!t.beats.length)return;let n=t.beats.filter(s=>s.due<=e);if(n.length){t.beats=t.beats.filter(s=>s.due>e);for(let s of n)Se(this.p)&&this.resolveBeat(s)}}resolveBeat(t){let{p:e,self:n,t:s,marks:r}=this,{type:o,a,d:h,j:l=0}=t,c=t.target!=null?this.entity(t.target):null;switch(o){case"shot":{let u=this.entity(t.actor);Se(c)&&u&&c.born===t.born&&this.free(a,c,.03)&&lt(a,c)<=t.reach&&this.land(u,c,t.shot);break}case"carbon":if(Se(c)&&c.born===t.born){let u=Mt(c);this.fx("carbon",.49,{a,b:u,j:l}),this.harm(c,t.raw,"ap","\u526F\u672C"),this.sound("imprint",c,.5,1+.075*l),this.win("\u4F20\u4F24")}break;case"reel":{if(!r.show||t.start!==r.show.start||e.stun>s||e.silence>s)return;let u=Vt(a,h,.5+1.18*l);this.fx("slice",.59,{a:u,d:h,j:l}),this.sound("sweep"+Math.min(2,Math.floor(l*.6)),u,.65+.05*l);for(let f of this.live)Ge(u,h,f,3.6,8,-1.8)&&this.free(a,f,.02)&&this.expose(f,(l===4?142:91)+.34*n.power,"\u9010\u5E27\u653E\u6620");l===4&&(r.show=r.screen=null);break}case"arrow":this.flyArrow(t);break;case"returnArrow":{if(!Se(c)||c.born!==t.born||!this.free(a,c,.02)||lt(a,c)>7)return;this.harm(c,t.raw,"ad","\u8FDE\u5F39"),this.sound(l===2?"twang2":"snap",c,.64,l===2?1.02:1.07),this.win("\u4E8C\u5F39"),l===1&&this.bounce(c,t.seen,2);break}case"parcel":Se(c)&&c.born===t.born&&lt(e,c)<4.1&&this.visible(e,c)&&e.stun<=s&&(this.harm(c,33+.18*n.attack,"ad","\u8BF7\u7B7E\u6536"),this.fx("parcel",.57,{a:Mt(e),b:Mt(c)}),Se(c)&&(c.signed=s+xt(1.6),c.signedBy=e.id,c.walked=0));break;case"torque":{if(e.stun>s||e.silence>s||e.motion?.forced)return;let u=3.8+l*t.paid,f=Mt(e),d=!1;this.sound("socket",e,.73,.94+l*.21),this.fx("twist",.51,{a:f,d:h,n:u,j:l});for(let g of this.live)Ge(f,h,g,u,2.8)&&this.visible(f,g)&&this.harm(g,59+.32*n.attack+50*l*t.paid,"ad","\u62E7\u7D27")>0&&(d=!0);l&&d&&this.heal(e,42);break}case"cup":if(!Se(c)||lt(e,c)>13||!this.free(a,c,.02)){this.sound("lostcup",e,.58),this.info("\u7EED\u676F\u843D\u7A7A");return}this.serve(c,(118+.42*n.power)*(c.hp<.35*c.max?1.35:1),0);break;case"pass":{if(!Se(c))return;let u=this.allies.filter(f=>Se(f)&&!t.used.includes(f.id)&&f.hp<f.max&&lt(c,f)<=6&&this.visible(c,f)).sort((f,d)=>f.hp/f.max-d.hp/d.max||lt(c,f)-lt(c,d)||Pi(f,d))[0];if(!u){this.info("\u63A5\u529B\u4E2D\u65AD \xB7 \u9700\u8981\u516D\u683C\u5185\u7684\u4F24\u5458"),this.sound("lostcup",c,.48);return}this.pass(u,Mt(c),t.used);break}case"radio":if(Se(c)&&lt(e,c)<=15){this.fx("radio",.79,{a:Mt(c),b:Mt(c),j:l,radius:4}),this.sound(l?"echo":"channel",c,.77);for(let u of this.allies)Se(u)&&lt(c,u)<=4&&this.visible(c,u)&&(this.cleanse(u),l||(u.cleanUntil=s+xt(.63)),this.assistAlly(u))}break;case"mop":{this.fx("sweep",.52,{a,b:t.b,d:h,j:l}),l&&this.sound("squeegee",a,.75,.88);for(let u of this.live)Ge(a,h,u,6,3.6)&&this.free(a,u,.02)&&(this.harm(u,58+.25*n.attack,"ad","\u6765\u56DE\u4E00\u62D6"),l&&t.wet.includes(u.id)&&(this.lock(u,"slow",1,.35),this.win("\u56DE\u62D6")),l||t.wet.push(u.id));l||this.beat("mop",17,{a,b:t.b,d:h,j:1,wet:t.wet});break}}}attack(t,e){let{p:n,id:s,t:r,marks:o,self:a}=this,h=Mt(t),l=Mt(e),c=we(h,l),u=t===n,f=u?s:t.art||"stapler",d=qn[f]?.attack.speed??30,g=t.hot>r,v=t.coffeeEnd>r&&t.coffee>0,m=u&&this.atDesk()&&!["tower","core","inhibitor"].includes(e.kind),p=t.stats.attack+(m?15+.1*a.attack:0),x=t.enhanced>r&&Sn(e),y={a:h,d:c,art:f,hit:p,full:g?v&&t.coffee===2?2:1:0,quick:v,echo:x,radioOwner:x?t.radioOwner:null,pin:u&&o.pin?.high?Mt(o.pin.a):null,desk:!!m,belt:u&&o.belt?Mt(o.belt.d):null,power:t.cupPower??a.power,extra:t.radioPower??a.power,combo:u?this.combat.combo:t.gesture?.combo||1};g&&(t.hot=0),v&&t.coffee--,x&&(t.enhanced=0),y.pin&&(o.pin.high=!1,o.pin.reset=!1),u&&s!=="mechanic"&&(this.lastStrike=r),d?this.launchAttack(t,e,y,d):(this.fx("melee",.45,{a:h,b:l,d:c,style:f,j:y.combo}),this.land(t,e,y))}launchAttack(t,e,n,s){let{a:r,art:o,d:a}=n,h=Mt(e),l=Math.max(1,xt(Math.max(.25,lt(r,h)-.65)/s));this.fx("strike",l/ie,{a:r,b:h,d:a,style:o,boost:!!n.belt,target:e}),this.beat("shot",l,{actor:t.id,target:e.id,born:e.born,reach:lt(r,h)+2.5,a:r,shot:n})}land(t,e,n){let{p:s,id:r,t:o,marks:a,self:h}=this,{a:l,d:c,hit:u,full:f,quick:d,echo:g,pin:v,desk:m,belt:p}=n,x=Mt(e),y=t===s,_=y?"\u666E\u653B":"\u540C\u4E8B\u666E\u653B",S=this.harm(e,u,"ad",_,t);if(!S)return;let M={a:x,d:c,style:n.art,j:n.combo,heavy:!!(p||f||g)};if(this.fx("contact",.42,M),!!Se(t)){if(f&&(this.heal(t,(56+.15*n.power)*f),this.sound("sip",t,.72),this.win(f===2?"\u53CC\u996E":"\u996E\u8336")),d&&e.kind==="tower"&&!(e.jammedUntil>o)&&(e.attackT=Math.max(o,e.attackT||0)+xt(.72),e.jammedUntil=o+xt(6),this.fx("coffee",.84,{a:x}),this.win("\u5E72\u6270")),g&&Se(e)){let T=this.entity(n.radioOwner);this.harm(e,Math.min(u*.28,115+.25*n.extra),"ap","\u6269\u97F3",T||t),this.fx("echo",.79,{a:l,b:x}),this.sound("echo",e,.94),this.win("\u56DE\u58F0"),this.stats?.badges.includes("\u89E3\u63A7")&&this.win("\u53CC\u54CD")}if(y)switch(r){case"stapler":{this.gauge=Math.min(3,this.gauge+1),this.lastStrike=o,a.anchor=Mt(s),this.gauge===3&&this.win("\u6EE1\u9F7F");let T=p||c;if(!p&&(!m||this.gauge<3))break;for(let L of this.live)L===e||!this.visible(l,L)||(p?Ge(l,T,L,12,3)&&We(l,T,L)>=We(l,T,e):Ge(e,c,L,3,2))&&(this.harm(L,h.attack*(p?.46:.3),"ad",p?"\u6574\u7248\u8FDE\u5370":"\u6298\u9875"),this.fx("paper",.32,{a:x,b:Mt(L),d:T}),this.sound("paperhit",L,.28,1.04),p&&this.gauge===3&&this.win("\u900F\u5370"));break}case"archer":{if(this.gauge=o-(this.combat.arrowAt??-100)>xt(2)?1:this.gauge%3+1,this.combat.arrowAt=o,v&&Se(e)&&lt(v,e)<=11&&this.visible(v,e)&&(this.fx("snap",.22,{a:v,b:x}),this.harm(e,.45*h.attack,"ad","\u62C9\u6EE1"),this.sound("snap",x,.79),this.win("\u62C9\u6EE1")),v||this.gauge===3){let T=this.live.filter(L=>L!==e&&lt(x,L)<=5&&this.visible(x,L)&&!this.structure(L)).sort((L,E)=>lt(x,L)-lt(x,E)||Pi(L,E)).slice(0,2);for(let L of T)this.fx("snap",.21,{a:x,b:Mt(L)}),this.harm(L,.36*h.attack,"ad","\u5206\u5F39"),this.win("\u5206\u5F39")}break}case"courier":(e.kind==="camp"||a.knife)&&(this.openBox(e),a.knife=null),!(e.cool>o)&&(e.kind==="camp"||Sn(e)&&!this.live.some(T=>T!==e&&Sn(T)&&lt(T,e)<=4&&this.visible(s,T)))&&(e.cool=o+xt(5),this.harm(e,44+5*(s.level||4),"ad","\u4E13\u4EBA\u4E13\u9001"),this.fx("solo",.38,{a:x}),this.sound("cut",x,.74,1.13),e.kind==="camp"?this.heal(s,54):this.win("\u843D\u5355"));break;case"mechanic":{let T=this.combat;o-this.lastStrike>=xt(.65)&&!this.structure(e)&&(this.gauge=Math.min(3,this.gauge+1),this.lastStrike=o,this.stockTime=o+xt(10),this.sound("latch",s,.65,.82+.14*this.gauge),this.gauge===3&&this.win("\u6EE1\u538B")),T.campCount=e.kind==="camp"?T.campTarget===e.id?T.campCount+1:1:0,T.campTarget=e.id,T.campCount&&T.campCount%3===0&&(this.heal(s,65+4*(s.level||4)),this.win("\u91CE\u602A\u7EED\u822A")),a.overdrive&&!this.structure(e)&&(this.heal(s,S*.28),this.fx("jet",.44,{a:l,d:c,n:2,paid:1}));break}case"custodian":a.wipe&&(this.heal(s,48+4*(s.level||4)),s.slow=0,a.wipe=null,this.readyDry=o+xt(5),this.slide(e,c,1.6,.2,"plow"),this.sound("wake",s,.62),this.win("\u64E6\u9664"));break}}}structure(t){return["tower","core","inhibitor","ward","scout"].includes(t.kind)}assistAlly(t){}slide(t,e,n,s,r,o={},a=null){if(!Se(t))return;let h=t!==this.p,l=a||Vt(t,e,n),c=Mt(t),u=this.limit(t,l,t.radius||.56),f=xt(s),d=h?this.lock(t,"forced",s):f;!d||!u||(d<f&&Object.assign(u,Lu(c,u,d/f)),h||this.fx("step",Math.max(.36,s+.24),{a:c,b:u,d:e,style:r}),t.motion={a:c,b:u,d:e,start:this.t,steps:d,crashed:lt(l,u)>.01,forced:h,kind:r,seen:[],effect:!0,owner:this.p.id,rank:this.rank||1,...o},h&&(t.lastPush={a:c,t:this.t}))}advanceSlide(t,e,n,s){let{p:r,t:o,marks:a,self:h}=this,{kind:l,d:c,seen:u}=n;if(!Se(r)){t.motion=null;return}if(l==="ram"){let f=this.live.filter(d=>Ge(e,c,d,lt(e,t)+.89,2.4)&&this.visible(e,d)).sort((d,g)=>lt(d,e)-lt(g,e)||Pi(d,g));for(let d of f)if(!u.includes(d.id)&&(u.push(d.id),this.harm(d,99+.32*h.attack,"ad","\u4E0A\u95E8\u6536\u4EF6"),this.lock(d,"slow",.8,.35),this.sound("shoulder",r),this.gauge&&(this.heal(r,this.gauge*.03*r.max),this.gauge=0,this.win("\u56DE\u6536")),Sn(d))){t.motion=null,this.lock(d,"silence",.82),this.fx("stop",.62,{a:Mt(d),d:c});break}}else if(["rush","slide","leap"].includes(l)){for(let f of this.live)if(!u.includes(f.id)){if(l==="leap"){if(!a.pin||!B0(a.pin.a,e,t,f)||!this.free(r,f,.02))continue;this.harm(f,65+.4*h.attack,"ad","\u4FA7\u8DF3")}else{if(Er(e,t,f)>1+Oe||!this.free(r,f,.02))continue;l==="rush"?(this.harm(f,100+.42*h.attack,"ad","\u5F53\u65E5\u5F80\u8FD4"),a.knife={end:o+xt(2)}):this.harm(f,58+.33*h.attack,"ad","\u501F\u529B\u8F6C\u89D2")}u.push(f.id)}}if(!(!s||t.motion!==n))switch(t.motion=null,l){case"leap":a.pin&&lt(a.pin.a,r)>=4&&(a.pin.high=!0),this.sound("step",r,.78);break;case"back":this.sound("ticket",r,.89,1.24),lt(r,n.b)<.1&&this.stats?.badges.includes("\u52A0\u6025")&&this.win("\u6298\u8FD4");break;case"urgent":{let f=this.entity(n.target);if(!Se(f)||lt(r,f)>1.8||!this.visible(r,f)){this.info("\u52A0\u6025\u6CA1\u6709\u8FFD\u5230\u76EE\u6807");return}this.openBox(f);let d=154+.75*h.attack+Math.min(195,(f.max-f.hp)*.18);this.harm(f,d,"ad","\u672B\u73ED\u52A0\u6025"),this.fx("burst",.81,{a:Mt(f),d:c}),this.lock(f,"stun",.44)&&(f.liftUntil=o+xt(.44)),this.sound("rush",f,1.03),this.win("\u52A0\u6025");break}case"slide":this.sound("step",r,.83),this.nearWall(r,.79)?(a.corner={a:Mt(r),end:o+xt(2.6)},this.sound("latch",r,.88),this.win("\u501F\u5899"),this.info("\u5DF2\u62B5\u5899 \xB7 \u53EF\u4EE5\u6298\u51FA")):this.info("\u8981\u79BB\u9759\u6001\u5899\u66F4\u8FD1");break;case"recoil":this.sound("step",r,.83),this.stats?.badges.includes("\u6392\u6C14")&&this.win("\u6298\u51FA");break;case"exhaust":n.crashed&&n.paid===2&&this.nearWall(t,.83)&&(this.lock(t,"stun",.6),this.fx("break",.46,{a:Mt(t),d:c}),this.sound("shoulder",t),this.win("\u649E\u5899"));break;case"ram":this.sound("shoulder",r,.77);break;case"fold":this.lock(t,"stun",.95),this.fx("stop",.47,{a:Mt(t),d:c});break;case"split":this.lock(t,"slow",1.5,.45);break;case"reject":n.bind&&this.lock(t,"root",.65);break}}printer({slot:t,a:e,b:n,d:s,w:r,n:o}){let{t:a,marks:h,self:l}=this;if(t===1){this.fx("stamp",.69,{a:n,small:!0}),this.sound("seal",n);let c=this.live.filter(f=>wr(n,f,r/2)&&this.free(n,f,.02)).sort((f,d)=>lt(n,f)-lt(n,d)||Pi(f,d));for(let f of c)this.harm(f,127+.55*l.power,"ap","\u7559\u5E95");let u=c.find(f=>Sn(f)&&Se(f));u&&(h.copy={a:n,target:u.id,end:a+xt(3.2),grace:a,blocked:0},this.win("\u526F\u672C"))}else if(t===2){this.fx("push",.55,{a:e,b:n,d:s,w:r});let c=this.live.filter(u=>Ge(e,s,u,o,r)&&this.free(e,u,.02));c.length&&this.sound("hit",c[0],.51);for(let u of c){this.harm(u,62+.25*l.power,"ap","\u9000\u4EF6");let f=h.copy?.target===u.id;f&&(h.copy.end+=xt(.8),h.copy.grace=a+xt(.6)),this.slide(u,s,2,.21,"reject",{bind:f})}}else{this.fx("stamp",1.03,{a:n,small:!1}),this.sound("stamp",n,1.05);let c=h.copy&&wr(n,h.copy.a,r/2)?this.entity(h.copy.target):null;for(let u of this.live)if(u===c)for(let f=0;f<3;f++)this.beat("carbon",f*6,{a:n,target:u.id,born:u.born,raw:(545+1.8*l.power)*[.54,.27,.19][f],j:f});else wr(n,u,r/2)&&this.free(n,u,.02)&&this.harm(u,260+.9*l.power,"ap","\u7EC8\u5BA1\u843D\u5370");c&&(h.copy=null)}}expose(t,e,n){let{self:s,t:r}=this;this.harm(t,e,"ap",n),!(t.freeze>r||!Se(t))&&(t.expose>r?(t.expose=0,t.freeze=r+xt(6),this.harm(t,48+.3*s.power,"ap","\u8FDE\u7EED\u66DD\u5149"),this.lock(t,"root",.7)>0&&this.win("\u5B9A\u8EAB"),this.fx("freeze",.62,{a:Mt(t)}),this.sound("freeze",t,.66)):t.expose=r+xt(2.5))}lecturer({slot:t,a:e,b:n,d:s,start:r}){let{p:o,t:a,marks:h,self:l}=this;if(t===1){h.screen={a:n,d:s,end:a+xt(6),start:a},this.fx("screen",.72,{a:n,d:s}),this.sound("frame",n,.61);for(let c of this.live)Ge(n,s,c,2,8,-1)&&this.free(n,c,.02)&&this.expose(c,131+.5*l.power,"\u67B6\u5E55")}else if(t===2){let c=h.screen?.d,u=h.screen?.a||Mt(o),f=c?ns(ee(c),ee(s)):0;c&&(h.screen.end+=xt(1.5),h.screen.d=s),this.fx("slide",.63,{a:u,prev:c,d:s,delta:f});for(let d of this.live){if(lt(u,d)>4+Oe||!this.free(u,d,.02))continue;let g=we(u,d);(!c&&mi(s,g)>=Math.SQRT1_2||c&&[1,-1].some(v=>{let m=ns(ee(c)+v*Math.PI*.5,ee(g));return m*f>=-Oe&&di(m)<=di(f)+Oe}))&&this.harm(d,86+.4*l.power,"ap","\u6362\u7247")}}else if(h.show){h.screen={a:e,d:s,start:a,end:h.show.end};for(let c=0;c<5;c++)this.beat("reel",9*c,{a:e,d:s,start:r,j:c})}}stapler({slot:t,a:e,b:n,d:s,w:r,n:o,paid:a}){let{p:h,t:l,marks:c}=this;t===1?(c.desk={a:n,start:l,end:l+xt(6)},this.fx("fold",.69,{a:n}),this.sound("latch",h,.68)):t===2?(c.road={a:e,d:s,n:o,w:r,paid:a,end:l+xt(1.2),caught:[]},this.fx("unfold",.61,{a:e,b:n,d:s}),a&&this.win("\u64A4\u53F0")):this.atDesk()?(c.belt={d:s,start:l,end:l+xt(3.2)},this.sound("gear",h,.59,.84),this.fx("pressrun",1.02,{a:Mt(h),d:s})):this.info("\u5DF2\u8D70\u51FA\u5DE5\u4F4D")}archer({a:t,b:e,d:n,slot:s}){let{p:r,t:o,marks:a,self:h}=this;if(s===1){a.pin={a:e,start:o,end:o+xt(7),hp:2,high:lt(r,e)>=4,reset:!0,blocked:0},this.fx("binder",.48,{a:t,b:e}),this.sound("binder",e);for(let l of this.live)lt(l,e)<=1.6&&this.free(e,l,.02)&&(this.harm(l,88+.45*h.attack,"ad","\u71D5\u5C3E\u5939"),this.lock(l,"slow",.9,.24))}else s===2?(this.slide(r,n,4.2,.23,"leap",{},e),a.pin&&this.fx("fan",.46,{a:t,b:e,d:n,c:a.pin.a})):(this.beat("arrow",1,{a:t,d:n,b:e,travel:0}),this.sound("twang0",t,.94))}flyArrow({a:t,d:e,b:n,travel:s}){let r=lt(t,n),o=Math.min(r,s+.82),a=Vt(t,e,s),h=Vt(t,e,o),l=this.live.filter(c=>Sn(c)&&Er(a,h,c)<=.925&&this.free(a,c,.02)).sort((c,u)=>We(t,e,c)-We(t,e,u)||Pi(c,u))[0];this.fx("fletch",.14,{a,b:h,d:e}),l?(this.harm(l,145+.76*this.self.attack,"ad","\u4E00\u7BAD\u4E09\u54CD"),this.lock(l,"stun",.58+o*.021),this.fx("claspHit",.68,{a:Mt(l),d:e}),this.sound("twang1",l,.88),this.bounce(l,[l.id],1)):o<r-Oe?this.beat("arrow",1,{a:t,d:e,b:n,travel:o}):this.fx("tear",.35,{a:n})}bounce(t,e,n){let s=this.live.filter(h=>Sn(h)&&!e.includes(h.id)&&lt(t,h)<=5.6&&this.visible(t,h)).sort((h,l)=>lt(h,t)-lt(l,t)||Pi(h,l))[0]||t;if(!Se(s))return;let r=Mt(t),o=Mt(s),a=(125+.7*this.self.attack)*(s===t?.42:.75);this.fx("rebound",.3,{a:r,b:o,d:we(r,o),j:n}),this.beat("returnArrow",9,{target:s.id,born:s.born,j:n,a:r,seen:[...e,s.id],raw:a})}courier({slot:t,a:e,b:n,d:s,rec:r,target:o}){let{p:a,t:h,marks:l,self:c}=this;if(t===1){if(r)return this.slide(a,s,10,.2,"back",{},n);l.ticket={a:e,start:h,ready:h+xt(.35),end:h+xt(3)},this.sound("express",a,.91),this.slide(a,s,6.5,.21,"rush",{},n)}else t===2?(this.harm(o,31+.18*c.attack,"ad","\u8BF7\u7B7E\u6536"),this.fx("parcel",.32,{a:e,b:Mt(o)}),this.beat("parcel",4,{target:o.id,born:o.born})):this.slide(a,we(a,o),Math.max(0,lt(a,o)-.97),.23,"urgent",{target:o.id})}openBox(t){!(t.signed>this.t)||!Se(t)||t.signedBy!==this.p.id||(t.signed=0,this.harm(t,72+.38*this.self.attack,"ad","\u62C6\u5305"),this.lock(t,"slow",.8,.3),this.fx("boxopen",.46,{a:Mt(t)}),this.sound("tear",t,.8),this.win("\u62C6\u5305"))}mechanic({slot:t,a:e,d:n,b:s,rec:r,paid:o=0}){let{p:a,t:h,marks:l,self:c}=this;if(t===1)for(let u=0;u<2;u++)this.beat("torque",9*u,{d:n,j:u,paid:o});else if(t===2)a.slow=h,this.slide(a,n,r?5.5:5,.22,r?"recoil":"slide",{},s);else{this.fx("jet",.88,{a:e,d:n,n:5.5,paid:o}),this.sound("vent",e,1);for(let u of this.live){let f=We(e,n,u);f<0||f>5.5||di(pi(e,n,u))>1.35+.17*f||!this.visible(e,u)||(this.harm(u,165+.68*c.attack+o*58,"ad","\u5F3A\u5236\u6392\u6C14"),o===2&&(Sn(u)||u.kind==="camp")&&(l.overdrive={end:h+xt(4)},this.win("\u6392\u6C14")),Sn(u)&&this.slide(u,n,.8+o*.7,.23,"exhaust",{paid:o}))}}}serve(t,e,n){t.hp<.35*t.max&&this.win("\u6025\u6551"),t.cupPower=this.self.power,t.hot=this.t+xt(3),this.heal(t,e,!0),this.assistAlly(t),this.sound("cup"+n,t,.86)}pass(t,e,n){let s=n.length;this.serve(t,(145+.48*this.self.power)*(1+.2*s),s),this.fx("pass",.68,{a:e,b:Mt(t),round:s}),s===2?this.win("\u7B2C\u4E09\u676F"):this.beat("pass",xt(.48*(s+1))-xt(.48*s),{target:t.id,used:[...n,t.id]})}barista({slot:t,target:e}){let{p:n,t:s}=this;t===1?(this.fx("cup",.3,{a:Mt(n),b:Mt(e),target:e}),this.beat("cup",9,{target:e.id,a:Mt(n)})):t===2?(e.coffee=2,e.coffeeEnd=s+xt(3),e.cupPower=this.self.power,this.assistAlly(e),this.fx("coffee",.82,{a:Mt(e)})):this.pass(e,Mt(n),[])}cleanse(t){let{t:e}=this;return k0(t,e)?(t.slow=t.root=t.stun=t.silence=0,t.liftUntil=0,this.fx("unlock",.75,{a:Mt(t)}),this.sound("unlock",t,.91),this.win("\u89E3\u63A7"),!0):!1}broadcaster({slot:t,target:e,a:n,b:s,d:r}){let{p:o,self:a,marks:h,t:l}=this;if(t===1){let c=this.live.filter(f=>Ge(n,r,f,11,2.2)&&this.visible(n,f)).sort((f,d)=>We(n,r,f)-We(n,r,d)||Pi(f,d)),u=c.find(Sn);this.fx("syllables",.57,{a:n,b:u?Mt(u):s,d:r}),this.sound("station",o,.67);for(let f of c)if(this.harm(f,76+.3*a.power,"ap","\u70B9\u540D"),Sn(f)){h.call={target:f.id,end:l+xt(2)},this.win("\u70B9\u540D");break}}else if(e!==o&&(h.link={target:e.id,end:l+xt(8)}),this.assistAlly(e),t===2)this.cleanse(e)||(this.fx("haste",.52,{a:Mt(e)}),this.info("\u53EA\u52A0\u901F\uFF0C\u6CA1\u6709\u53EF\u89E3\u7684\u63A7\u5236")),e.haste=l+xt(1.4);else{e.enhanced=l+xt(4),e.radioPower=a.power,e.radioOwner=o.id;for(let c=0;c<2;c++)this.beat("radio",c*22,{target:e.id,j:c})}}guardian({slot:t,a:e,d:n,b:s}){let{p:r,t:o,marks:a}=this;if(t===1)this.slide(r,n,5.8,.27,"ram",{},s);else if(t===2)a.guard={a:e,d:n,end:o+xt(2)},this.fx("brace",.66,{a:e,d:n});else{this.fx("crush",.99,{a:e,d:n}),this.sound("crush",Vt(e,n,2.5),1.09);let h=0;for(let l of this.live)if(Ge(e,n,l,5,8)&&this.free(e,l,.03)){this.harm(l,135,"ad","\u96C6\u4E2D\u5F52\u6863");let c=pi(e,n,l),u=qt(n.z*Math.sign(c),-n.x*Math.sign(c));this.slide(l,u,Math.min(di(c),3.2),.25,"fold"),h++}h>=2&&this.win("\u5408\u67DC")}}onDry(t){return this.marks.dry?.some(e=>this.inRect(t,e))}dry(t,e,n,s){this.marks.dry??=[],this.marks.dry.push({a:t,d:e,n,w:s,end:this.t+xt(4)})}buildMomentum(t,e){this.id!=="custodian"||this.readyDry>this.t||this.marks.wipe||!this.onDry(t)||!this.onDry(e)||(this.meter+=lt(t,e),this.meter>=3-Oe&&(this.meter=0,this.marks.wipe={end:this.t+xt(4)},this.sound("wake",this.p,.62),this.win("\u5438\u6C34")))}custodian({slot:t,a:e,b:n,d:s}){let{t:r,marks:o}=this;t===1?(this.dry(e,s,6,3.6),this.beat("mop",0,{a:e,b:n,d:s,j:0,wet:[]})):t===2?(o.board={a:n,d:s,end:r+xt(1.6)},this.fx("block",.54,{a:n,d:s})):(o.split={a:e,d:s,start:r,end:r+xt(.8)+1,hit:[]},this.dry(e,s,8,3),this.fx("split",1.13,{a:e,d:s}))}expire(){let{t,id:e,marks:n}=this;for(let[s,r]of Object.entries(n))!r||s==="dry"||!r.end||((s==="ticket"?r.end<t:r.end<=t)||r.target!=null&&!Se(this.entity(r.target)))&&(s==="ticket"&&(this.info("\u56DE\u6267\u8FC7\u671F"),this.sound("tear",r.a,.58)),s==="pin"&&this.sound("snap",r.a,.46),n[s]=null);n.dry&&(n.dry=n.dry.filter(s=>s.end>t)),this.gauge&&t>=this.stockTime&&(e==="guardian"||e==="mechanic")&&(this.gauge--,this.stockTime=t+xt(2))}persistent(){let{marks:t,p:e,id:n,t:s}=this;if(t.copy){let r=t.copy,o=this.entity(r.target);if(!Se(o)){t.copy=null;return}r.blocked=this.visible(r.a,o)?0:r.blocked+1,(r.blocked>=xt(.2)||s>=r.grace&&lt(r.a,o)>6.5)&&(this.sound("tear",r.a,.79),this.fx("tear",.41,{a:r.a}),t.copy=null,this.info("\u526F\u672C\u65AD\u5F00"))}if(t.screen)for(let r of this.live)Ge(t.screen.a,t.screen.d,r,2,8,-1)&&this.free(t.screen.a,r,.02)&&this.lock(r,"slow",.5,.25);if(t.road)for(let r of this.live)this.inRect(r,t.road)&&!t.road.caught.includes(r.id)&&(this.lock(r,"slow",1,.18+.05*t.road.paid),t.road.caught.push(r.id));if(n==="archer"&&this.gauge&&s-this.combat.arrowAt>xt(2)&&(this.gauge=0),n==="stapler"&&(this.gauge&&(s-this.lastStrike>xt(1.5)||!this.atDesk()&&t.anchor&&lt(e,t.anchor)>2.4)&&(this.gauge=0,this.sound("unfold",e,.45)),t.belt&&!this.atDesk()&&(t.belt=null,this.info("\u79BB\u5F00\u5DE5\u4F4D\uFF0C\u505C\u6B62\u8FDE\u5370"))),t.pin){let r=t.pin,o=lt(e,r.a);r.blocked=this.visible(r.a,e)?0:r.blocked+1,o>13||r.blocked>=xt(.4)||r.hp<=0?(t.pin=null,this.sound("snap",r.a,.64),this.info("\u71D5\u5C3E\u5939\u65AD\u5F00")):o<3?r.reset=!0:!r.high&&r.reset&&o>=4&&(r.high=!0,this.sound("tension",r.a,.67))}if(t.ticket&&lt(e,t.ticket.a)>10&&(this.sound("tear",t.ticket.a),t.ticket=null,this.info("\u56DE\u6267\u8D85\u8DDD")),t.corner&&lt(e,t.corner.a)>3&&(t.corner=null),n==="broadcaster")for(let r of this.allies)r.enhanced>s&&r.radioOwner===e.id&&lt(r,e)>15&&(r.enhanced=0,this.info("\u642D\u6863\u592A\u8FDC\uFF0C\u6269\u97F3\u65AD\u5F00"));if(t.split){let{a:r,d:o,start:a,hit:h}=t.split,l=8*(s-a)/xt(.8);for(let c of this.live)if(!h.includes(c.id)&&Ge(r,o,c,8,7)&&We(r,o,c)<=l+Oe&&We(r,o,c)>=l-8/xt(.8)-.3&&this.free(r,c,.02)){h.push(c.id),this.harm(c,125,"ad","\u5206\u6D41\u4F5C\u4E1A");let u=pi(r,o,c),f=Math.sign(u)||Math.sign(pi(qt(0,0),o,c.velocity||qt(0,0)))||(String(c.id).charCodeAt(String(c.id).length-1)%2?1:-1);this.slide(c,qt(-f*o.z,f*o.x),Math.max(0,Math.min(3,3.5-di(u))),.23,"split"),this.sound("wake",c,.66,.99+.06*f),this.win("\u5206\u6D41")}}}};var{sin:Le,cos:Ta,PI:Dn}=Math,Ar=(i,t,e)=>ne((i-t)/Math.max(1e-5,e-t)),hc=(i,t,e=.5)=>qt(fi(i.x,t.x,e),fi(i.z,t.z,e));function Du(i,t,e,n,s,r,o){for(let a of[-1,1])for(let h=0;h<3;h++){let l=h-1,c=l===0?0:l<0?.09:.18,u=o?1:ne((r-c)/(1-c));if(u<.025)continue;let f=1-(1-ne(u*1.55))**3,d=o?ne(r*3.96):0,g=o?ne((r-.38-c)/(.62-c)):0,v=1-(1-d)**2,m=.14*Le(Dn*ne(u*1.63))+.15*Le(Dn*d),p=f*(1-g*g),x=(l===0?1.51:l<0?.95:1.13)*(a>0?.88:1)*(p+m),y=(l===0?1.46:1.19)*Math.sqrt(p),_=Vt(e,n,2.5+l*(1.68-.22*d),a*(3.56-.46*u**4-2.44*v+.16*Math.abs(l))),S=ee(n)+(a>0?0:Dn)+a*l*(.56-.37*f-.13*v);t.cab(_.x,_.z,x,S,y,s,.36*f+.58*Le(d*Dn)),i.halo(_.x,x*.5,_.z,1.96*p,1.48*p,kt,.17*f+.37*Le(d*Dn))}}function Ea(i,t,e,n,s=null){let{p:r,t:o,marks:a,id:h}=t,l=o/ie,{box:c,glow:u,halo:f}=i;if(a.copy){let{a:d}=a.copy,g=t.everyone[a.copy.target];e.receipt(d.x,.083,d.z,.12,n,1.18),g?.hp>0&&e.receipt(g.x-.64,1.056+.087*Le(5*l),g.z+.54,-.16,n,.52),f(d.x,.21,d.z,1.65,1.72,n,.39)}if(a.screen){let{a:d,d:g,start:v}=a.screen,m=1.03+.59*Ar(o,v,v+9);e.scroll(d.x,d.z,-g.z,g.x,8,m,n,.93)}if(a.desk){let{a:d,start:g}=a.desk;e.desk(d.x,d.z-1.52,.28+.72*Ar(o,g,g+7),l,t.gauge),t.atDesk()&&f(r.x+.42,1.23,r.z+.3,1.56,1.53,kt,.27)}if(a.belt){let{d}=a.belt,g=Vt(r,d,1.13);f(g.x,1.05,g.z,1.66,1.58,16759903,.39+.09*Le(11*l))}if(a.road){let{a:d,d:g,end:v}=a.road;for(let m=0;m<5;m++){let p=Vt(d,g,.63+m*.74+Le(77*m)*.33,Le(42*m)*.57);e.receipt(p.x,.046+m*.014,p.z,ee(g)+Le(m)*.57,n,.772,ne((v-o)/8))}}if(a.pin){let{a:d,high:g,hp:v}=a.pin;e.clasp(d.x,.49,d.z,l*.44,n,v>1?1.23:.91),g&&f(d.x,.66,d.z,2.29,2.36,15073177,.6)}if(a.heel){let{a:d}=a.heel;for(let g of[-1,1])c(d.x+g*.158,.101,d.z+.111*g,.186,.085,.351,9096555,.32)}if(a.ticket){let{a:d,end:g,ready:v}=a.ticket;e.receipt(d.x,.101+.04*Le(4*l),d.z,-.29,o<v?fn:n,1.1),f(d.x,.41,d.z,1.88,1.61,o<v?Re:dn,.5*ne((g-o)/8))}if(a.corner){let d=a.corner.a;e.jet(d.x,d.z,l,.59),c(d.x,.24,d.z,.61,.37,.68,10765862),c(d.x,.514,d.z,.34,.31,.32,kt)}if(a.link||a.call){let d=t.everyone[(a.link||a.call).target],g=d?.enhanced>o;d?.hp>0&&(e.riff(d.x,d.z,l*1.22%1,g?dn:n),g&&e.riff(r.x,r.z,(l*1.22+.11)%1,n))}if(a.guard){let d=a.guard.d;for(let g of[-1,0,1]){let v=Li(ee(d)+g*.616),m=Vt(r,v,1.47);e.cab(m.x,m.z,1.22,ee(v)+Dn/2,.92,n,.28)}}if(a.board){let{a:d,d:g}=a.board;e.barrier(d.x,d.z,ee(g),5,1)}if(a.dry)for(let{a:d,d:g,n:v,w:m,end:p}of a.dry){let x=Vt(d,g,v*.51);if(i.floor(x.x,.04,x.z,v*1.42,m*1.3,7851709,.168*ne((p-o)/9),0,ee(g)),!i.cheap)for(let y=0;y<4;y++){let _=Vt(d,g,(.15+y*.22)*v,Math.sin(y*4.71)*m*.31),S=(l+y*.348)%1;f(_.x,.25+S*.34,_.z,.49,.48,11794670,.517*Le(S*Dn)*ne((p-o)/8))}}for(let d of t.everyone)if(!(d.hp<=0)){if(d.signed>o&&e.box(d.x-.51,1.53+Le(l*5)*.074,d.z+.48,-.297,.81),d.expose>o&&f(d.x,1.29,d.z+.36,2.61,2.54,12887295,.42+.087*Ta(l*6)),d.hot>o&&e.cup(d.x-.67,1.83+.067*Le(l*8),d.z+.26,.94),d.coffeeEnd>o)for(let g=0;g<d.coffee;g++)c(d.x-.33+g*.41,2.38,d.z,.23,.289,.19,12413761,.41);d.stun>o&&t.id==="broadcaster"&&d.side==="ally"&&e.lock(d.x,1.34,d.z+.65)}}function Aa(i,t,e,n,s,r){let{a:o,b:a,d:h,type:l}=e;if(l==="text")return;let c=Ar(n,e.from,e.to),u=1-c,f=Le(c*Dn),d=n/ie,g=a?hc(o,a,c):o,{box:v,glow:m,halo:p,sparks:x}=i,y=(_=s,S=.94,M=9)=>x(o.x,.76,o.z,c,_,r?Math.min(M,5):M,S);switch(l){case"step":{let _=["slide","recoil"].includes(e.style),S=["rush","back","urgent"].includes(e.style),M=_?16755525:S?7927267:e.style==="leap"?15073122:Re;_?t.jet(o.x,o.z,d,.72*u,h.x,h.z):S?t.paper(o.x,o.z,c,M,.58):t.burst(o.x,.18,o.z,c,M,e.style==="ram"?1.28:.73),t.accent(o.x,o.z,h.x,h.z,.94*u,M,1.93,d);break}case"brace":for(let _ of[-1,1]){let S=Vt(o,h,1.11,_*.94);t.burst(S.x,.33,S.z,c,11330047,.78,6)}break;case"block":t.burst(o.x,.57,o.z,c,16762437,1.12);break;case"melee":{let _=e.j===2?-1:1,S=e.j===3,M=Vt(o,h,1.12+.57*(1-u**3));if(e.style==="custodian")t.wave(M.x,M.z,ee(h)+.35*_*(c-.3),1.87,d,.84*(1-c*c),s);else if(e.style==="guardian"){let T=Vt(M,h,-.28*c,_*.27);t.cab(T.x,T.z,(S?1.59:1.24)*(1-c*c),ee(h)+Dn/2,.93,s,.45*u),t.paper(M.x,M.z,c,s,.5)}else if(e.style==="mechanic"){let T=Vt(M,h,-.21*u,.35*_*Ta(c*2.9));t.jet(T.x,T.z,d,(S?1.2:.82)*u,-h.x,-h.z),t.burst(M.x,.45,M.z,c,kt,S?1.34:.91,7)}else for(let T of S?[-1,1]:[_]){let L=Vt(M,h,-.48*c,T*(.78-1.52*Le(c*1.66)));t.bill(L.x,.86+.78*u,L.z,ee(h)+T*.63,c,.71*(1-c*c)),p(L.x,1.2,L.z,1.22,1.15,s,.58*u)}break}case"contact":{let _=e.j===3||e.heavy,S={courier:8060895,guardian:16766835,mechanic:16748612,custodian:8650717,barista:16763784,archer:13369206,printer:16737670,broadcaster:15251199,lecturer:11722751}[e.style]||16766305,M=_?1.19:.81;p(o.x,1.02,o.z,2.78*M,2.62*M,S,.7*u**3,1),["stapler","printer","courier"].includes(e.style)?t.paper(o.x,o.z,c,S,M*.49):e.style==="broadcaster"?t.riff(o.x,o.z,c,S):t.burst(o.x,.76,o.z,c,S,M,_?10:6);break}case"fletch":case"arrow":{let _=l==="arrow"||c<.201,S=l==="arrow"?g:a;_&&t.clasp(S.x,1.32,S.z,ee(h),13107031,1.22),(l==="arrow"||c<.34)&&p(S.x,1.32,S.z,2.71,2.28,15400857,.58),_||v(a.x,.91+.29*f,a.z,.24*u,.18*u,.32*u,kt,c*4.2,1,c*4);break}case"claspHit":t.burst(o.x,1.07,o.z,c,13303673,1.45,14);for(let _ of[-1,1]){let S=Vt(o,h,.3*c,1.16*_*f);t.clasp(S.x,1+f,S.z,ee(h)+_*(c*3.3),kt,.82*u)}break;case"pressrun":{let _=Vt(o,h,1.33);t.paper(_.x,_.z,c,kt,.92);for(let S=0;S<3;S++){let M=ne(c*1.74-S*.3),T=Vt(_,h,M*2,(S-1)*.38);M>0&&M<1&&t.bill(T.x,1.13+Le(M*Dn)*.36,T.z,ee(h),M,1.21*(1-M*M))}break}case"strike":case"snap":case"foe":case"bind":case"paper":{let _=l==="foe"||l==="bind"?bn:l==="snap"?kt:s,S=h||we(o,a);l==="paper"||e.style==="stapler"?t.bill(g.x,1.136,g.z,ee(S),c,e.boost?1.38:1):e.style==="printer"?t.receipt(g.x,1.23+.21*f,g.z,ee(S)+.38*c,bn,.72):e.style==="lecturer"?(m(g.x,1.23,g.z,.52,.55,.49,12894975,c*4.41,1,c*2.26),p(g.x,1.24,g.z,2.12,2.18,Re,.58)):l==="snap"||e.style==="archer"?t.clasp(g.x,1.18,g.z,ee(S),_,.62):l==="bind"?t.lock(g.x,1.16+.42*f,g.z):e.style==="barista"?t.cup(g.x,1.24+.79*f,g.z,.74):e.style==="courier"?t.box(g.x,1.23+.35*f,g.z,c,.69):e.style==="broadcaster"?t.riff(g.x,g.z,c,s):e.style==="custodian"?t.wave(g.x,g.z,ee(S),1.51,d,f*.86,s):["guardian","mechanic"].includes(e.style)?t.burst(a.x,.66,a.z,ne((c-.28)*1.47),kt,.79):m(g.x,1.25+.12*f,g.z,.32,.263,.33,_,c*3.81,1,c*2.71),p(g.x,1.21,g.z,1.77,1.5,_,.41*f);break}case"carbon":t.press(a.x,a.z,.444+.72*u**4,.498*(1-c**3),s),t.paper(a.x,a.z,c,s,.57);break;case"flash":t.burst(o.x,.32,o.z,c,Re),t.burst(a.x,.22,a.z,c,s);break;case"stamp":t.seal(o.x,o.z,.131,c,s,e.small?.71:1.16),!e.small&&c<.63&&t.press(o.x,o.z,.42+.31*Le(c*4.72),1.05*(1-(c/.63)**4),s);break;case"push":for(let _ of[-1,0,1]){let S=Vt(g,h,_?.02:.27,_*.584);t.bill(S.x,.72+.32*f+.17*_,S.z,ee(h)+_*.367,c,1.29-.62*c*c)}t.accent(g.x,g.z,h.x,h.z,1.1*f,s,1.86,d);break;case"tear":case"fold":case"unfold":case"boxopen":t.paper(o.x,o.z,c,s,l==="fold"?1.11:.68);break;case"slice":t.slice(o.x,o.z,h.x,h.z,8,s,.5*u+.67*f,d);break;case"freeze":t.burst(o.x,.78,o.z,c,Re,1.02);break;case"screen":p(o.x,1.16,o.z,3.09,2.98,Re,.42*u);break;case"binder":t.burst(a.x,.25,a.z,c,15269745,1,7),t.clasp(a.x,.62+1.22*u**3,a.z,1.47*c,kt,1.06*u);break;case"coffee":t.cup(o.x,1.44+.79*f,o.z,1.19),t.drum(o.x,.36,o.z,c,kt);break;case"radio":{let _=e.j?16767621:7929837;i.floor(o.x,.081,o.z,8,8,_,.32*u,2);for(let S of[-1,0,1]){let M=2.11*S+c*1.37,T=.27+2.29*(1-u**3);t.riff(o.x+Ta(M)*T,o.z+Le(M)*T,c,_)}break}case"haste":t.riff(o.x,o.z,c,dn);break;case"solo":t.burst(o.x,.56,o.z,c,16757602,.87);break;case"slide":for(let _ of[-1,1]){let S=Vt(o,Li(ee(h)-e.delta*u),0,_*3.7);t.burst(S.x,.42,S.z,c,Re,.66,5)}break;case"fan":t.burst(o.x,.15,o.z,c,12838777,.64);for(let _ of[-1,1]){let S=Vt(g,h,-.37,_*.62*f);t.clasp(S.x,.89+.37*f,S.z,ee(h)+_*c,s,.69*u)}break;case"rebound":t.clasp(g.x,.93+.43*f,g.z,ee(h),s,1.22),p(g.x,.93,g.z,2.27,2.29,s,.47),t.burst(o.x,.42,o.z,c,kt,.53,5);break;case"syllables":t.riff(g.x,g.z,c,s);break;case"echo":t.riff(a.x,a.z,c,s),p(a.x,1.24,a.z,2.74,2.74,dn,.46*u);break;case"parcel":t.box(g.x,1.13+.86*f,g.z,c*2);break;case"twist":{let _=ee(h)+(c-.5)*(e.j?-1.06:1.06),S=Vt(o,Li(_),e.n*(.48+.38*f));v(S.x,.921,S.z,.56,.563,.581,15902790,_,1,3.56*c),t.jet(S.x,S.z,d,.74*f,Ta(_),Le(_));break}case"jet":{let _=Vt(o,h,(e.n||5.5)*Ar(c,0,.77));for(let S of[-1,1]){let M=Vt(_,h,0,S*.621);t.jet(M.x,M.z,d,.96*u+.36*f,h.x,h.z)}break}case"heal":t.drum(o.x,.38,o.z,c);break;case"cup":t.cup(g.x,1.43+1.61*f,g.z,.92);break;case"pass":{let _=hc(o,a,ne(c*1.55));t.cup(_.x,1.76+f*1.14,_.z,1+e.round*.131,!1,1.43*c),t.drum(a.x,.79,a.z,c);break}case"unlock":t.lock(o.x,1.33,o.z+.583,c),t.riff(o.x,o.z,c,dn);break;case"shield":case"stop":case"break":case"burst":y(l==="shield"?Re:kt,1.16,13),l==="burst"&&t.paper(o.x,o.z,c,s,.56);break;case"crush":Du(i,t,o,h,s,c,!0),t.paper(o.x+2.5*h.x,o.z+2.5*h.z,c,s);break;case"sweep":{let _=e.j?hc(a,o,c):g;t.wave(_.x,_.z,ee(h)+(e.j?Dn:0),3.38,d,.47+.3*f,s);break}case"incoming":p(o.x,.98,o.z,2.32,2.14,16742226,.25+.41*c),t.accent(o.x,o.z,h.x,h.z,c,bn,1.12,d);break;case"split":{let _=Vt(o,h,Math.min(8,c*11.3));for(let S of[-1,1]){let M=Vt(_,h,0,S*(1.11+1.07*ne(c*1.55)));t.wave(M.x,M.z,ee(h)+S*.31,3.27,d,(.78+.78*f)*(1-c**4),s)}break}case"win":y(kt,1.62,13);break;case"deny":y(bn,.53);break;case"out":y(16753755,1.49,16);break}}function Ca(i,t,e,n,s){let{a:r,b:o,d:a,slot:h,id:l}=e,c=Ar(t.t,e.start,e.until),u=t.t/ie;if(h===4)return;if(h===0){let d=Vt(t.p,a,.91,.24);if(["stapler","archer","lecturer","printer","broadcaster","barista"].includes(l)){i.halo(d.x,1.43,d.z,1.4,1.33,s,.49*c*c,1);for(let g=-1;g<=1;g++){let v=Vt(d,a,g*.24*(1-c),Le(g*2.1+c)*.33*(1-c));i.glow(v.x,1.39+g*.17*(1-c),v.z,.16*c,.18*c,.15*c,g?s:kt,.37*g+c)}}else n.accent(t.p.x,t.p.z,a.x,a.z,.92*c,s,1.6,u);return}let f=Vt(t.p,a,.86);i.halo(f.x,1.13,f.z,1.54,1.51,s,.37*c),l==="printer"&&h===3&&n.press(o.x,o.z,.56+(1-c*c)*2.21,.41+.65*ne(c*3),s),l==="guardian"&&h===3&&Du(i,n,r,a,s,c,!1),l==="mechanic"&&h===3&&n.jet(r.x,r.z,u,.7*c,a.x,a.z),l==="lecturer"&&h===1&&n.scroll(o.x,o.z,-a.z,a.x,8*c,1.4*c,s,c)}var Uu=["lean","twist","roll","down","knee","left","right","spread","lTurn","rTurn","lBend","rBend","prop","toolRoll","pan","lift","reach","fire","clean","boost","open","plow","y","look","step","drive","sway"],$=(i,t)=>[i,t],z0=(i,t)=>Object.fromEntries(Object.entries(i).map(([e,n])=>[e,n*t]));function pe(i,t,e={},n=[],s=.16,r=.33){return[$(-1,{}),$(-.74,z0(i,.44)),$(-r,i),$(0,t),$(s,e),...n]}function V0(i,t){let e=t?1.23:1;return pe({right:-.56,left:.75,twist:-.97*i,roll:-.17*i,down:.53,knee:.39,lean:-.4,prop:-.8,toolRoll:1.14*i,rTurn:.62*i,rBend:.43,drive:-.16,step:-.23*i},{right:.63,left:.48,twist:1.16*i*e,lean:.93,prop:.51,toolRoll:-1.19*i,rTurn:-.76*i,lTurn:.36*i,drive:.36*e,step:.5*i,down:.22,sway:.13*i},{lean:.57,twist:1.4*i,roll:.21*i,right:.83,left:-.27,prop:.29,toolRoll:-1.1*i,step:.42*i,down:.72,knee:.38,drive:.23},[$(.28,{lean:-.14,twist:.13*i,right:.14,left:.42,rBend:.41,knee:.24})],.095,.43)}function H0(i,t){return pe({right:1.64,left:.34,rBend:.41,lBend:.37,lean:-.62,roll:-.16*i,twist:-.83*i,down:.3,knee:.13,prop:1.36,toolRoll:.73*i,drive:-.16,step:-.24,look:.52},{lean:1.11,twist:.61*i,down:.44,prop:-.42,right:.53,left:-.23,rTurn:-.29*i,toolRoll:-.21*i,step:.54,drive:.34},{lean:1.25,twist:1.03*i,right:.18,left:-.42,spread:.27,down:t?1.22:.78,knee:.61,toolRoll:-.55*i,prop:-.74,drive:.28,step:.52},[$(.21,{lean:.62,down:.61,knee:.49,right:.46,lBend:.34,prop:-.28,twist:.58*i,step:.44}),$(.39,{lean:-.12,right:.38,twist:-.16*i,rBend:.29,prop:.31})],.075,.31)}function G0(i,t){let e=i===1,n=(s,r)=>e?{left:s,right:r}:{left:r,right:s};return pe({...n(-.33,.68),lean:-.48,twist:i*.87,down:.62,knee:.31,spread:.18,pan:-i*.58,drive:-.12,step:-.25*i},{...n(.97,.14),lean:.88,twist:-i*.74,roll:i*.11,drive:.38,step:.45*i,open:t?.47:.16,pan:.26*i},{...n(1.18,-.21),lean:.92,twist:-i*.94,down:.74,knee:.44,drive:.26,step:.45*i,open:.34,pan:.56*i},[$(.28,{...n(.4,.41),twist:-.37*i,down:.48,knee:.24,step:.16*i})],.09)}function W0(i,t){return pe({right:.65,lBend:.46,twist:-.69*i,pan:-.94*i,roll:-.14*i,drive:-.14,prop:.49,down:.34},{lean:.68,right:.85,left:.31,twist:.35*i,pan:.21*i,plow:t?.93:.65,drive:.28,toolRoll:i*.75},{pan:1.04*i,plow:.62,twist:.88*i,right:.37,roll:.18*i,down:.39,sway:.19*i},[$(.35,{pan:.11*i,plow:.12,right:.36,left:.22,twist:-.25*i,toolRoll:-.25*i})],.13)}var X0={stapler:(i,t)=>pe({twist:-.33*i,lean:.44,down:.45,right:.23,left:.32,rBend:.23,prop:.06,step:.22},{fire:1,right:.31,left:.43,lean:.47,drive:.14,prop:-.035,twist:-.16*i},{fire:.82,lean:t?-1:-.73,twist:.38*i,prop:.27,right:.18,left:.6,down:.37,drive:-.19,roll:.07*i,step:.29},[$(.19,{fire:.21,lean:.25,down:.25,left:.33,right:.12,rBend:.38,prop:-.17,toolRoll:-.22*i})],.066,.24),archer:(i,t)=>pe({left:.83,right:-.34,rBend:1.06,spread:.15,lTurn:.31,rTurn:-.81,twist:-.82,lean:-.31,roll:-.105*i,lift:.57,step:.46,prop:.32,toolRoll:-.4*i,drive:-.11},{left:.82,right:.72,lift:.54,twist:-.42,lean:.44,drive:.22,step:.48,prop:.04,lTurn:.08},{left:.68,right:.28,rTurn:.75,twist:.52,spread:.57,prop:.35,toolRoll:.57*i,roll:.13*i,lift:.37,step:.43,y:t?.11:.04},[$(.31,{left:.3,right:.2,twist:.09,down:.26,knee:.22,toolRoll:.31*i,prop:-.21,step:.23})],.11),courier:V0,mechanic:H0,guardian:G0,custodian:W0,printer:(i,t)=>pe({lift:t?.87:.67,twist:-.57*i,lean:-.36,look:.62,down:.31,drive:-.08,step:.19},{lift:-.24,reach:.88,lean:.94,twist:.19*i,step:.37,drive:.24,down:.49},{lift:-.39,reach:.86,lean:1.04,down:.77,knee:.41,roll:.1*i,twist:.38*i,drive:.24,step:.33},[$(.24,{lift:.24,reach:.13,lean:-.08,down:.1,step:.21,look:.2})],.065),lecturer:(i,t)=>pe({pan:.34*i,lift:.49,left:.75,right:.29,lBend:.6,twist:.44*i,lean:-.26,prop:.2,look:.43},{pan:0,lift:.31,left:.91,right:.5,lean:.74,drive:.19,twist:-.13*i,step:.22},{pan:-.31*i,lift:.28,prop:t?-.57:-.34,left:.36,right:.75,lean:-.36,twist:-.55*i,step:.21},[$(.24,{left:.18,pan:-.13*i,lift:.14,prop:.14,down:.25})],.078),barista:(i,t)=>pe({right:.62,rBend:.85,toolRoll:i*.43,left:.51,lBend:.32,twist:-.77*i,down:.44,knee:.31,drive:-.14},{right:.65,prop:-.65,left:.24,lean:.66,twist:.57*i,step:.34,drive:.16,y:.08},{right:.94,left:-.22,roll:.16*i,toolRoll:i*.71,prop:-.86,twist:.83*i,step:.41,lean:.48,y:t?.18:.09},[$(.31,{right:.07,left:.21,lean:.19,rBend:.38,twist:.11,down:.39})],.14),broadcaster:(i,t)=>pe({left:.45,right:.57,rBend:.94,twist:-.61*i,down:.3,look:.3,boost:.24,roll:-.19*i},{left:.89,right:.68,spread:.28,lean:.71,twist:.32*i,boost:.76,prop:.29,drive:.19,y:.1},{left:1.17,right:.27,spread:.64,lean:-.22,roll:.22*i,twist:.51*i,boost:t?1:.57,step:.19,y:.14},[$(.32,{twist:-.17*i,prop:-.14,right:.19,down:.19})],.105)},q0={printer:[pe({lift:.98,lean:-.52,down:.55,look:.8,step:.32,drive:-.11},{lift:-.44,reach:.66,lean:1.22,down:.91,knee:.48,drive:.34,step:.5},{lift:-.48,reach:.78,lean:.95,down:1.16,knee:.56,drive:.29,step:.45},[$(.22,{lift:.42,look:.26,step:.23,twist:.22})],.072),pe({lift:.41,reach:-.26,lean:-.67,twist:-.89,drive:-.24,down:.43,step:-.27},{lift:.24,reach:1,lean:.84,twist:.48,step:.56,drive:.38,roll:.08},{lift:.13,reach:.86,lean:.73,twist:.84,down:.53,knee:.33,drive:.31,step:.49},[$(.27,{lift:.32,lean:-.34,twist:.47,down:.23,step:.26})],.1),[$(-1,{}),$(-.79,{lift:.26,reach:-.1,lean:.22,down:.81,knee:.62,step:.26}),$(-.46,{lift:1.27,lean:-.87,look:1.04,twist:-.43,y:.31,step:.26,knee:.33,drive:-.19}),$(-.24,{lift:1.25,lean:-.8,look:.92,y:.41,knee:.48,step:.39,drive:-.11}),$(0,{lift:-.57,reach:.95,lean:1.29,down:1.02,knee:.75,step:.57,drive:.4}),$(.08,{lift:-.54,reach:.79,lean:1.26,down:1.34,knee:.71,step:.55,drive:.32,look:-.49}),$(.2,{lift:.39,reach:.16,twist:.33,lean:.11,down:.47,step:.4}),$(.32,{lift:.57,twist:.23,lean:-.17,step:.32,look:.4}),$(.4,{lift:-.23,reach:.76,lean:.68,down:.52,step:.33,drive:.19}),$(.58,{lift:.26,lean:.18,step:.22})]],lecturer:[pe({lift:.48,pan:-.77,left:1.17,right:.66,lBend:.42,twist:-.66,lean:-.24,step:-.17},{lift:.79,left:1.09,right:.83,spread:.75,pan:.12,lean:.64,step:.42,drive:.22},{lift:.81,left:.67,right:.46,spread:.91,pan:.24,twist:.44,down:.57,step:.37},[$(.37,{lift:.27,pan:.14,spread:.42,prop:.26,right:.37})]),pe({left:.49,right:.83,lift:.47,pan:-1.16,twist:-.71,roll:-.12,toolRoll:-.88,drive:-.18},{left:.76,right:.56,pan:.18,twist:.58,lift:.58,lean:.72,drive:.22,step:.36},{left:.97,right:-.12,pan:1.2,lift:.33,twist:.88,roll:.16,down:.47,step:.36},[$(.33,{left:.34,twist:.39,pan:.49,knee:.34})],.13),[$(-1,{}),$(-.68,{lift:.31,pan:-.45,twist:-.34,left:.29,right:.5,down:.73,knee:.5}),$(-.31,{lift:.92,prop:.36,left:1.43,right:.92,spread:.53,look:.89,lean:-.67,y:.17}),...Array.from({length:5},(i,t)=>[$(.3*t,{lift:.78,prop:-.13,left:1.1,right:.83,spread:.19,pan:0,lean:.75,down:.58,step:.39,drive:.24}),$(.3*t+.087,{lift:.57,prop:.26,pan:t%2?.16:-.16,twist:t%2?.24:-.24,left:.68,right:.55,spread:.46,lean:-.29,step:.31,down:.31,drive:-.1}),$(.3*t+.21,{lift:.82,left:1.1,right:.44,prop:.09,spread:.36,lean:.32,down:.53,step:.33})]).flat(),$(1.61,{pan:.46,lift:.31,left:.35,right:.27,spread:.45,twist:.32,step:.23})]],stapler:[pe({right:-.64,left:.81,lBend:.7,toolRoll:-.84,prop:-.46,twist:.7,down:.57,knee:.38},{right:.41,left:.49,prop:-.53,spread:.45,lean:1.07,down:1,knee:.79,step:.37,drive:.22},{right:-.1,left:.12,spread:.73,prop:-.28,lean:.81,down:.91,step:.41},[$(.34,{right:.34,left:.35,down:.41,twist:-.17,prop:.12,step:.28})]),pe({left:-.31,right:.22,rBend:.7,twist:.73,prop:.43,down:.83},{left:.83,right:.57,spread:.37,prop:-.25,lean:.48,drive:.19,step:.43},{left:.37,right:-.57,twist:-.95,roll:-.25,lean:-.61,prop:.44,step:-.51,knee:.49,drive:-.32,sway:-.18},[$(.29,{twist:-.46,right:.13,prop:.16,lean:.35,down:.47,step:-.27})],.14),[$(-1,{}),$(-.72,{lean:-.46,twist:.73,toolRoll:.87,prop:.69,right:.83,left:.16,step:-.22}),$(-.37,{right:.49,left:.56,prop:.63,down:.51,rBend:.31,twist:.26,knee:.28,drive:-.08}),$(0,{right:.23,left:.46,lean:.74,prop:-.13,down:.79,knee:.62,step:.43,drive:.19}),$(.11,{right:.03,left:.56,lean:.14,prop:.18,down:.64,knee:.49,step:.41}),$(.31,{left:.36,right:.19,lean:.44,down:.43,step:.32}),$(.6,{lean:.33,left:.2,step:.19})]],archer:[pe({left:.84,right:.14,twist:.93,roll:.16,toolRoll:.66,prop:.36,lift:.54,down:.42,step:-.25,sway:.17},{left:.33,right:.92,twist:-.46,prop:-.21,lift:.43,lean:.75,step:.44,drive:.28},{left:-.24,right:1.12,spread:.47,twist:-.98,lean:.48,roll:-.23,drive:.31,step:.51},[$(.28,{left:.12,right:.29,down:.44,knee:.39,twist:-.3})],.11),[$(-1,{}),$(-.45,{down:1.14,knee:.6,twist:-.51,right:-.42,left:.68,lean:.83,roll:.2,sway:.19}),$(0,{knee:.92,y:.09,lean:.73,right:.27,left:1,spread:.46,twist:-.42,roll:-.19}),$(.112,{y:.93,knee:1.24,twist:.91,roll:-.56,spread:.71,right:1.22,left:.53,toolRoll:.97,lift:.62}),$(.234,{down:1.12,knee:.84,lean:.68,twist:1.19,roll:-.23,right:.32,lift:.31,step:.42}),$(.31,{down:.65,knee:.56,twist:.79,right:.42,look:.39,step:.31})],[$(-1,{}),$(-.84,{left:.51,right:.74,twist:.46,down:.51,prop:.52,toolRoll:.34,lift:.48}),$(-.51,{left:1,right:-.47,rTurn:-.76,lTurn:.39,rBend:1.23,lift:.67,prop:.46,twist:-.91,lean:-.43,step:.57,drive:-.18}),$(-.16,{left:.83,right:-.7,rTurn:-.92,lTurn:.22,rBend:1.37,prop:.11,twist:-1.12,lean:-.51,lift:.57,step:.68,down:.37,drive:-.27}),$(0,{right:.73,left:.88,lift:.59,prop:.03,lean:.6,step:.61,twist:-.45,drive:.33}),$(.106,{y:.24,right:.19,left:.81,knee:.35,twist:.87,rTurn:.79,spread:.73,lift:.49,toolRoll:.72,roll:.21}),$(.31,{right:.38,left:.61,twist:.63,roll:.16,down:.7,knee:.46,step:.47,toolRoll:.58}),$(.58,{right:.21,lift:.23,twist:-.21,left:.28,lean:-.14,step:.18})]],courier:[pe({lean:.67,twist:-.72,down:.98,knee:.73,left:.72,right:-.72,toolRoll:.92,drive:-.2},{lean:1.1,left:.66,right:-.87,twist:-.49,roll:.13,step:.5,drive:.22,toolRoll:.82},{lean:1.22,left:-.6,right:.79,twist:.84,spread:.44,roll:-.16,step:-.46,knee:.48,y:.18,drive:.21,prop:.28},[$(.24,{right:.63,left:.28,knee:.56,step:-.31,down:.86,lean:.49,twist:.83,toolRoll:-.54})],.125),[$(-1,{}),$(-.36,{right:-.61,left:1.09,twist:-.86,down:.59,knee:.41,prop:.55,drive:-.16}),$(0,{right:.77,left:-.31,twist:.79,step:.54,prop:.14,drive:.36,lean:.87}),$(.071,{rBend:.83,right:.15,left:.64,twist:.14,prop:.42,roll:-.11,step:.42,down:.64}),$(4/30,{right:-.39,left:1.29,twist:-.98,spread:.17,lean:1.1,drive:.41,step:.57,toolRoll:-1.1}),$(.25,{left:1.09,right:-.49,twist:-1.13,roll:.16,step:.42,knee:.42,down:.59,drive:.23}),$(.39,{left:.46,right:.24,twist:.23,prop:-.33,down:.25})],[$(-1,{}),$(-.58,{lean:.88,twist:.53,left:.79,right:.33,rBend:.97,lBend:.44,knee:.93,down:1.21,step:-.35,drive:-.19}),$(-.24,{left:1.31,right:1.22,prop:1.24,toolRoll:.49,twist:-.58,lean:-.52,step:.37,look:.68}),$(0,{right:1.37,left:1.15,twist:-.77,lean:-.44,prop:.94,knee:1.14,spread:.46,y:.31,look:.42}),$(.119,{y:1.17,twist:-.18,lean:.42,knee:1.03,step:.51,left:.37,right:1.03,prop:.61,roll:-.24}),$(7/30,{down:1.31,knee:.88,step:.63,twist:1.15,lean:1.15,prop:-.87,right:.07,left:-.49,toolRoll:-.78,drive:.39}),$(.34,{right:.41,left:-.27,twist:1.24,down:1,knee:.73,drive:.26,step:.61,lean:.72}),$(.56,{right:.33,left:.35,twist:.37,lean:-.08,down:.36,step:.27})]],mechanic:[[$(-1,{}),$(-.34,{right:.45,prop:.17,toolRoll:1.37,twist:-1.04,roll:-.19,drive:-.12,step:-.39,down:.46}),$(0,{right:.92,prop:-.18,toolRoll:.39,twist:.73,lean:.77,step:.49,drive:.29}),$(.11,{right:1.19,left:-.3,twist:1.21,toolRoll:-1.24,prop:.49,roll:.21,step:.37}),$(.21,{right:1.52,left:.68,twist:.88,toolRoll:-.53,prop:1.09,lean:-.65,drive:-.12}),$(.3,{right:.62,left:.24,twist:-.82,toolRoll:.38,prop:-.72,lean:1.07,drive:.39,step:.51,down:.79}),$(.38,{right:.12,prop:-.79,toolRoll:.62,twist:-1.02,lean:.86,knee:.56,down:.88,step:.38}),$(.55,{right:.43,twist:-.21,lean:.08,prop:.26,down:.22})],pe({right:.45,left:-.16,twist:.5,roll:-.25,lean:.68,down:.88,knee:.73,drive:-.19},{right:-.76,left:.81,twist:.85,lean:1.15,drive:.28,step:.56,prop:-.38},{y:.58,knee:1.12,step:.33,roll:-.44,right:-.6,left:1.18,lean:.89,pan:.6,toolRoll:1.2},[$(.24,{knee:.79,step:-.41,down:.93,roll:-.31,lean:.44,twist:-.67,right:.51,prop:.48}),$(.37,{twist:-.58,down:.37,right:.48,toolRoll:.48})],.112),pe({right:1.18,left:1.13,rBend:.72,twist:-.73,prop:.94,toolRoll:1.32,lean:-.52,down:.93,knee:.54,step:.38,drive:-.19},{right:.84,left:.58,spread:.19,lean:1.12,twist:.34,prop:0,toolRoll:1.42,step:.6,drive:.39},{right:.77,left:.76,lean:-.76,twist:-.35,prop:.25,toolRoll:1.49,step:.56,drive:-.34,down:.72},[$(.33,{right:.61,left:.4,twist:.58,lean:.46,prop:.14,toolRoll:1.16,step:.46,down:.56}),$(.65,{right:.24,prop:.47,twist:.23,down:.32,step:.31})],.12)],guardian:[pe({down:1.05,knee:.77,lean:.69,twist:-.43,left:.78,right:.21,lBend:.83,pan:-.79,step:-.31,drive:-.21},{down:.62,lean:1.16,twist:-.63,left:.91,right:-.34,pan:-.96,step:.52,drive:.26},{down:.46,lean:1.25,twist:-.49,left:1.07,right:-.17,pan:-.85,step:.61,drive:.32,open:.31},[$(.29,{lean:.45,twist:.24,left:.82,right:.43,pan:-.38,down:.97,step:.48,knee:.55}),$(.45,{lean:-.26,right:.28,step:.25,open:.12})]),pe({left:-.27,right:.65,spread:.62,pan:.43,twist:.86,lean:-.37,step:-.24,open:.22},{left:.51,twist:-.28,step:.36,down:.46,lean:.23,pan:-.14},{left:.28,twist:-.48,step:.41,down:.34,pan:-.25,drive:.17},[$(.3,{left:.07,pan:-.13,twist:-.26,step:.17})],.11),[$(-1,{}),$(-.81,{lean:.41,down:.91,knee:.72,left:.27,right:.35,step:-.3}),$(-.54,{open:.76,spread:.46,lean:-.42,left:.78,right:1.1,down:.39,look:.52,step:.27}),$(-.23,{open:1.12,spread:1.04,left:1.07,right:1.19,pan:-.64,lean:-.61,drive:-.19,step:.49}),$(0,{open:.96,spread:.82,left:1.13,right:1.08,pan:-.39,lean:.55,drive:.24,step:.51}),$(.153,{open:.61,left:1.09,right:.91,spread:.43,down:.48,lean:.87,step:.56,drive:.35}),$(8/30,{open:0,spread:-.25,lTurn:-.49,rTurn:.49,left:.92,right:.77,lean:1.15,down:1.14,knee:.74,step:.61,drive:.37}),$(.37,{spread:-.19,left:.93,right:.79,lean:1.02,down:1.06,step:.53,drive:.26}),$(.59,{open:.23,left:.44,right:.64,spread:.17,lean:-.14,down:.47,step:.41})]],custodian:[[$(-1,{}),$(-.37,{pan:-.82,twist:-.41,lean:-.24,right:.51,roll:-.15,drive:-.19}),$(0,{pan:.14,plow:1.03,right:.82,left:.43,lean:.84,drive:.34,prop:-.48}),$(.21,{plow:.84,right:.55,left:.24,pan:.31,lean:.53,drive:.16}),$(.43,{plow:.98,right:.73,left:.16,pan:.11,lean:.7,drive:.21,toolRoll:.61}),$(17/30,{plow:.04,right:.33,rBend:.89,pan:-.44,twist:.44,lean:-.85,drive:-.31,roll:.09}),$(.68,{pan:-.66,twist:.7,right:.51,toolRoll:-.41,lean:-.34})],pe({left:.41,right:-.28,lBend:.81,twist:.93,roll:.23,pan:.51},{left:1,right:.23,twist:-.45,roll:-.21,pan:-.41,lean:.68,drive:.28},{left:.65,right:.37,twist:-.56,pan:-.49,down:.67,drive:.21},[$(.33,{left:.31,twist:-.13,pan:-.24})],.09),pe({left:.75,right:1.21,pan:.31,twist:.49,rBend:.56,prop:.77,down:.49,lean:-.71,drive:-.27},{left:.97,right:.68,lean:.94,plow:.22,spread:.56,drive:.38,pan:-.08},{left:.66,right:.97,spread:.91,lean:.52,drive:.22,roll:-.13},[$(.43,{left:.64,right:.79,twist:.27,pan:.21,spread:.38,lean:.32}),$(.75,{right:.57,pan:-.21,twist:-.24,toolRoll:.42,lean:-.28})])],barista:[pe({left:.74,right:-.44,rBend:.84,lean:-.31,twist:-.74,step:-.27,toolRoll:.48,drive:-.15},{left:.21,right:1.03,twist:.48,lean:.66,step:.54,drive:.34,prop:-.24},{left:-.41,right:1.22,prop:-.66,roll:-.12,y:.12,twist:.73,step:.51},[$(.3,{left:.23,right:.34,down:.52,step:.38,twist:.38})],.13),pe({right:.84,left:.75,rBend:.62,spread:-.13,lean:.23,toolRoll:.93,prop:-.72,twist:.57,step:-.19},{right:.76,left:.56,rTurn:.26,lTurn:-.19,prop:-1.32,toolRoll:1.16,lean:.67,down:.47,step:.31},{right:.97,left:.73,spread:.37,lean:-.31,twist:-.58,prop:-.22,toolRoll:.49,y:.18},[$(.3,{left:.46,twist:-.42,right:.29,lean:.28,step:.23})],.14),[$(-1,{}),$(-.64,{down:.72,knee:.51,left:.57,right:.44,lBend:.31,twist:.53}),$(-.31,{left:.39,right:-.43,twist:-.89,rBend:.87,lean:-.46,step:-.19,drive:-.09}),$(0,{left:.43,right:1.13,twist:.73,prop:-.49,lean:.67,drive:.29,step:.47}),$(.16,{right:1.11,left:-.24,roll:.19,y:.18,twist:.94,toolRoll:.69,step:.39}),$(.34,{left:-.21,right:.26,lean:-.14,twist:.52,down:.56,knee:.51}),$(.5,{left:1.04,right:.31,lean:.54,twist:-.77,roll:-.17,step:-.41,drive:.19}),$(.73,{left:.41,right:.67,twist:-.52,roll:-.11,step:-.24}),$(.95,{left:.61,right:.51,spread:.3,look:.37,lean:-.15,step:.16})]],broadcaster:[pe({left:.58,right:.74,rBend:.87,lean:-.48,twist:-.78,down:.39,knee:.22,look:.51,boost:.44},{left:1.27,right:.67,spread:.42,twist:.69,lean:1.03,boost:1,step:.56,drive:.36},{left:1.04,right:.44,spread:.61,twist:.74,lean:.48,boost:.81,step:.49,roll:.19},[$(.31,{left:.59,boost:.53,twist:.32,lean:.16,step:.29})]),pe({left:.73,right:.85,spread:-.23,lTurn:-.59,rTurn:.61,clean:.27,down:.49},{left:1.29,right:.86,spread:.72,clean:.96,lean:.36,look:.61,y:.12},{left:.72,right:.48,spread:1.19,clean:1,lean:-.41,twist:.43,roll:-.12,y:.24},[$(.28,{left:.46,right:.38,clean:.52,spread:.67,twist:.19,down:.29})],.12,.54),[$(-1,{}),$(-.43,{left:.63,right:.65,clean:.56,boost:.34,down:.94,knee:.56,lBend:.63,rBend:.65,twist:-.66}),$(0,{left:1.31,right:.93,spread:.74,clean:.61,boost:1,lean:-.24,look:.83,y:.27,twist:.41}),$(.19,{left:.67,right:1.03,spread:.93,clean:.51,boost:.81,y:.37,twist:.73,roll:.21}),$(.42,{left:.74,right:.34,spread:.34,boost:.38,down:.61,twist:.47,step:.27}),$(.6,{left:.71,right:.61,rBend:.62,clean:.42,boost:.52,down:.68,twist:.38}),$(22/30,{left:.98,right:1.18,spread:.91,boost:1,lean:.39,look:.63,y:.22,twist:-.61}),$(.9,{left:.51,right:.71,spread:.74,boost:.69,y:.17,twist:-.47,roll:-.11})]]},Y0={printer:{left:1.24,right:1.24,lift:.13},lecturer:{left:.68,right:.87,spread:.22,lift:.29},stapler:{right:1.11,left:.94,rTurn:.21,lTurn:-.19,lean:.24},archer:{left:.79,right:.86,lift:.26},courier:{left:.37,right:.98},mechanic:{left:.65,right:.65,lean:.18},barista:{left:.77,right:.82,rBend:.27,lBend:.12,spread:.094},broadcaster:{left:.57,right:.82,spread:.13,y:.06},guardian:{left:.54,right:.68},custodian:{left:.62,right:.62}},uc={guard:{pan:-.89,down:.54,knee:.29,lean:.39,left:.61,right:.29,step:.24},board:{pan:-.42,left:.81,roll:.06},belt:{down:.56,knee:.37,step:.35,lean:.15},desk:{down:.23,knee:.16},split:{plow:1},overdrive:{lean:.21,spread:.16,toolRoll:.26},wipe:{plow:.4},pin:{left:.16,lift:.21,twist:-.17}};function Nu(i,t){let e=Uu.filter(s=>i.some(([,r])=>s in r)),n=i.concat([[t.recovery,{}]]).map(([s,r])=>{for(let o in r)if(!Uu.includes(o))throw Error("Unknown channel "+o);return[s<0?s:+(s/t.recovery).toFixed(6),...e.map(o=>+(r[o]||0).toFixed(5))]});if(n.some(([s],r)=>!Number.isFinite(s)||r&&s<=n[r-1][0])||!n.some(([s])=>s===0))throw Error("Check keys for "+t.name);return{wind:t.wind,recovery:t.recovery,active:e,rows:n}}var Z0=Object.fromEntries(Object.entries(qn).map(([i,t])=>[i,{ready:Y0[i],tracks:[...[1,-1,1].map((e,n)=>Nu(X0[i](e,n===2),t.attack)),...Sr.map((e,n)=>Nu(q0[i][n],t.skills[e]))]}]));function J0(i,t,e=i.wind,n=i.recovery){let s={};if(t<0||t>=e+n)return s;let r=t<e?t/e-1:(t-e)/n,o=1,{active:a,rows:h}=i;for(;o<h.length-1&&r>h[o][0];)o++;let l=h[o-1],c=h[o],u=(r-l[0])/(c[0]-l[0]),f=c[0]===0?u*u*(1.93-.93*u):u*u*(3-2*u);for(let d=0;d<a.length;d++)s[a[d]]=l[d+1]+(c[d+1]-l[d+1])*f;return s}function Ra(i,t,e=1){for(let n in t)i[n]+=e*t[n]}function Fu(i,t,e,n,s,r,o,a,h,l,c){let u=Z0[e];i.step=i.drive=i.sway=0,i.left=i.right=0,Ra(i,u.ready);let f=s&&s.slot>=0&&s.slot<=3,d=f?s.slot?s.slot+2:Math.max(0,(s.combo||1)-1):-1,g=u.tracks[d],v=f?n-s.start/30:99,m=f?(s.until-s.start)/30:0,p=f?s.recovery/30:0,x=g?J0(g,v,m,p):{},y=f?s.start:-1;t.clip!==y&&(t.outgoing=t.offsets,t.clip=y,t.change=n);let _=(n-t.change)/.092;if(_>=0&&_<1&&t.outgoing&&n-t.performedAt<.1&&n>=t.performedAt){let S=(1-_)**2;for(let M in t.outgoing)x[M]=(x[M]||0)*(1-S)+t.outgoing[M]*S}t.performedAt=n,t.offsets=x,Ra(i,x),e==="stapler"&&c&&!r.belt&&Ra(i,uc.desk);for(let S in uc)S!=="desk"&&(S==="pin"?r.pin?.high:r[S])&&Ra(i,uc[S]);e==="mechanic"&&(i.fill=o),e==="barista"&&(i.prop+=.08*Math.sin(n*5)),e==="broadcaster"&&(i.y+=.05*Math.sin(9.1*n)),e==="lecturer"&&(i.pan+=.07*Math.sin(n*2.1)),e==="custodian"&&(i.lean-=.14*a,a=0),i.run=a,i.step*=1-a*.88,i.drive*=1-.63*a,i.lean+=.24*a-.17*h,i.knee+=.1*a,i.down+=.29*h+(l?.22:0),i.roll+=.105*h+.026*Math.sin(n*3)+(l?.17:0),i.look-=.18*h}var fc=new Map;function Ou(i){let t=new Je({vertexColors:!0});return t.customProgramCacheKey=()=>i?"ink-low-v3":"ink-v3",t.onBeforeCompile=e=>{e.vertexShader=`attribute float response; varying float finishId;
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
  #include <opaque_fragment>`)},t}var $0=[Ou(!1),Ou(!0)],Bu=new It;function se(i,t=0,e=0,n=0){let s=new Qe;return s.position.set(t,e,n),i.add(s),s}async function K0({parts:i,data:t}){let e=atob(t),n=new Uint8Array(e.length);for(let h=0;h<e.length;h++)n[h]=e.charCodeAt(h);let s=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),r=new DataView(await new Response(s).arrayBuffer()),o={},a=0;for(let[h,l]of i){let c=new Float32Array(l*3),u=new Int8Array(l*3),f=new Float32Array(l*3),d=new Uint16Array(l*1.5),g=new Uint8Array(l);for(let m=0;m<l;m++,a+=13){g[m]=r.getUint8(a+12);for(let p=0;p<3;p++)c[3*m+p]=r.getInt16(a+2*p,!0)/1e4,u[3*m+p]=r.getInt8(a+6+p);if(Bu.setRGB(r.getUint8(a+9)/255,r.getUint8(a+10)/255,r.getUint8(a+11)/255,De),Bu.toArray(f,m*3),m%4===0){let p=1.5*m;d[p]=m,d[p+1]=m+1,d[p+2]=m+2,d[p+3]=m,d[p+4]=m+2,d[p+5]=m+3}}let v=new cn;v.setAttribute("position",new be(c,3)),v.setAttribute("normal",new be(u,3,!0)),v.setAttribute("color",new be(f,3)),v.setAttribute("response",new be(g,1,!0)),v.setIndex(new be(d,1)),v.computeBoundingSphere(),o[h]=v}if(a!==r.byteLength)throw Error("Incorrect mesh byte count");return o}async function Bs(i,t=!1){let e=i+(t?"-light":"");fc.has(e)||fc.set(e,K0((t?globalThis.O99_LIGHT:globalThis.O99_MESH)[i]));let n=await fc.get(e),s=new Qe,r=se(s),o=se(r),a={},h=i==="printer",{anchors:l}=(t?globalThis.O99_LIGHT:globalThis.O99_MESH)[i];function c(w,D){a[w]=se(a[D],...l[w].map((N,U)=>N-l[D][U]))}a.Torso=se(o,...l.Torso),a.Head=se(o,...l.Head),n.Face&&(a.Face=se(a.Head)),h&&(a.Press=se(o,...l.Press));for(let w of["L","R"]){let D="Arm"+w,N="Leg"+w;a[D]=se(o,...l[D]),a["Forearm"+w]=se(a[D],0,l["Forearm"+w][1]-l[D][1]),a[N]=se(o,...l[N]),a["Knee"+w]=se(a[N],0,l["Knee"+w][1]-l[N][1])}if(a.Prop=se(a.ForearmR,0,-.249,-.3),i==="lecturer"&&(a.Lens=se(a.Torso,.841,.42,.075),a.StandL=se(a.Lens,-.12,-.18,-.68),a.StandR=se(a.Lens,.12,-.18,-.68)),i==="courier")for(let w=0;w<3;w++)c("Tail"+w,"Torso");i==="custodian"&&(a.Skiff=se(o),a.Baffle=se(a.ForearmL,0,.051,-.3));for(let w of["Archive","Ribbon","Saucer"])n[w]&&(a[w]=se(a.ForearmL,0,.301));if(i==="printer"&&c("Slip","Torso"),i==="lecturer"&&(a.Reel=se(a.Lens,.24,.5,.3),a.Pointer=se(a.ForearmL,0,-.2,-.29)),i==="stapler"&&(a.Lever=se(a.Prop,0,.084,.035),c("Feeder","Torso")),i==="courier"&&c("Roll","Torso"),i==="mechanic"){a.Glove=se(a.ForearmR,.065,0,-.04),c("Boiler","Torso");for(let w=0;w<3;w++)c("Valve"+w,"Boiler")}i==="broadcaster"&&(a.Headset=se(a.Head),a.Horn=se(a.Torso,.611,.69,.252)),i==="guardian"&&(a.FileL=se(a.Torso,-.653,.33,.139),a.FileR=se(a.Torso,.653,.33,.139)),i==="custodian"&&(a.TrackL=se(a.Skiff,-.811,.29,0),a.TrackR=se(a.Skiff,.811,.29,0),a.MopWing=se(a.Skiff,0,.359,-.724)),h&&(a.Writ=se(a.Head,0,.395,.24)),i==="lecturer"&&(a.Orrery=se(a.Head,0,.316,.04)),i==="stapler"&&c("Strip","Torso"),i==="archer"&&c("Fletch","Torso"),i==="courier"&&c("Scarf","Torso"),i==="mechanic"&&c("Gauge","Torso"),i==="barista"&&c("SteamPot","Torso"),i==="broadcaster"&&(a.Signal=se(a.Head,-.307,.076,.008)),i==="guardian"&&(a.Index=se(a.Torso,0,.68,.39)),i==="custodian"&&(a.Brush=se(a.Skiff,0,.236,-.951));for(let[w,D]of Object.entries(n)){if(!a[w])throw Error("Missing pivot "+w);let N=new Ue(D,$0[+t]);N.name=w,N.castShadow=!t,N.receiveShadow=!t,a[w].add(N)}let u={mechanic:.142,broadcaster:.016,guardian:-.075,stapler:-.073,courier:-.068,custodian:0,barista:.017,archer:-.024}[i]??-.125,f={mechanic:.2,broadcaster:.125,courier:.09,barista:.065}[i]??0,d=i==="custodian",g=i==="mechanic",v=i==="stapler",m=w=>new X(...l[w]).sub(a.Torso.position),p=m("Head"),x=m("ArmL"),y=m("ArmR"),_={courier:.133,archer:.041,stapler:.077,mechanic:.081,lecturer:-.044,broadcaster:-.021,guardian:.045}[i]??0,S={courier:.186,archer:.115,stapler:.08,mechanic:.12,lecturer:.06,broadcaster:-.084,guardian:.047,barista:.002}[i]??0,M={courier:.055,archer:.055,stapler:.077,mechanic:.108,lecturer:.031,broadcaster:.061,guardian:.103,barista:.071,printer:.073}[i]??.055,T=Math.sin,L=Math.cos,E=new X,R=new X;function O(w,D){a[w].position.copy(D).applyQuaternion(a.Torso.quaternion).add(a.Torso.position)}function F(w,D){let N=Bl.clamp(w.lift,-.45,1.4),U=.39-.31*w.reach+.13*N,P=1.025+.85*N+.36*w.reach+.021*D,k=P+U;a.ArmL.rotation.set(P,0,0),a.ArmR.rotation.copy(a.ArmL.rotation),a.ForearmL.rotation.x=a.ForearmR.rotation.x=U,R.set(0,-.301*L(P)-.251*L(k)+.043*T(k),-.301*T(P)-.251*T(k)-.043*L(k)),a.Press.rotation.set(N*.34,w.twist*.62,.012*D),E.set(0,-.192,-.483).applyQuaternion(a.Press.quaternion),a.Press.position.lerpVectors(a.ArmL.position,a.ArmR.position,.5).add(R).sub(E)}function B(w,D){let N=T(D*3),U=T(D*13)*w.run,P=w.spread;s.position.set(w.x,w.y,w.z),s.rotation.y=w.yaw,s.scale.setScalar(w.size),r.position.set(w.sway||0,.02+.014*N+.055*Math.abs(U)-w.down*.19,-(w.drive||0)),o.scale.set(1+.04*w.down,1-.09*w.down,1+.04*w.down),r.rotation.set(w.lean*.18,w.twist*.35,w.roll);let k=w.flat?0:1;a.Torso.rotation.set(w.lean*.23+_*k,w.twist*.65,.03*U),O("Head",p),O("ArmL",x),O("ArmR",y),a.Head.rotation.set(.02*N-w.look*.27-w.lean*.18,-w.twist*.3+.025*T(3.4*D),.02*N-.22*w.roll),a.ArmL.rotation.set(w.left-.31*U,w.lTurn,-P-.035*N),a.ArmR.rotation.set(w.right+.31*U,w.rTurn,P+f+.035*N),a.ForearmL.rotation.x=w.lBend,a.ForearmR.rotation.x=w.rBend;let W=g?-.63+.25*Math.sin(w.right-.55):i==="broadcaster"?-.22:0;if(a.Prop.rotation.set(-w.right-w.rBend+w.prop-(v?.068:0),0,w.toolRoll+W),a.Prop.position.set(0,0,u).applyQuaternion(a.Prop.quaternion),a.Prop.position.y-=.255,a.Prop.position.z-=.043,d)for(let ot of["L","R"])a["Leg"+ot].position.y=.772,a["Leg"+ot].scale.y=.74;let q=k*S*(1-Math.min(1,Math.abs(w.run)))+(w.step||0);a.LegL.rotation.set(.77*U+w.knee*.63+q,.42*q,-M-.18*w.down),a.LegR.rotation.set(-.77*U+w.knee*.96-q,-.68*q,M+.18*w.down),a.KneeL.rotation.x=-Math.max(0,-U)*.93-w.knee*.9,a.KneeR.rotation.x=-Math.max(0,U)*.93-w.knee*1.16;let tt=T(D*4.8);if(a.Writ&&a.Writ.rotation.set(.1*tt-.46*w.lift+.21*w.down,.16*w.twist,.118*N),a.Orrery&&a.Orrery.rotation.set(-.08,D*.653+w.lift+.89*w.pan,.21+.1*N),a.Strip&&a.Strip.rotation.set(.044*tt+.31*w.fire,.1*N,-.08*U),a.Fletch&&a.Fletch.rotation.set(.13+.19*U+.39*w.knee,.36*N-.62*w.twist,-.1*tt),a.Scarf&&a.Scarf.rotation.set(.14+.19*tt-.45*w.run,.26*U-.19*w.twist,.16*tt),a.Gauge&&(a.Gauge.rotation.x=.076-D*3.7-w.prop*1.3-1.31*w.twist),a.SteamPot&&a.SteamPot.rotation.set(.07*tt+.25*w.down,-.47*w.twist,.05*tt+.13*U),a.Signal&&a.Signal.rotation.set(-.1*tt-.23*w.clean,.19*U,.079*tt+.22*w.boost),a.Index&&(a.Index.rotation.x=.18+.26*w.open,a.Index.position.y=.61+.19*w.open+.034*N),a.Brush&&(a.Brush.rotation.x=D*5.1+4.97*w.plow),a.Press&&!w.flat&&F(w,N),a.Lens&&(a.Lens.position.y=.42+.038*N+.18*w.lift,a.Lens.rotation.set(w.prop,w.pan,0),a.StandL.rotation.z=-.23-.4*w.lift,a.StandR.rotation.z=.23+.4*w.lift),a.Ribbon&&(a.Ribbon.rotation.set(-w.left-w.lBend+.1,0,.1+.24*w.lift),a.Ribbon.position.y=.24+.24*w.lift,a.Ribbon.position.z=-.226-.184*w.lift),a.Saucer&&(a.Saucer.rotation.set(-w.left-w.lBend,0,P),a.Saucer.position.set(-.147,.337,-.06)),a.Archive&&a.Archive.rotation.set(-w.left-w.lBend,w.pan,P),a.Baffle&&a.Baffle.rotation.set(-w.left-w.lBend,w.pan,P),a.Skiff&&(a.Skiff.rotation.y=w.pan,a.Skiff.position.y=-(.02+.014*N-.06*w.down)),a.Slip&&(a.Slip.rotation.z=-.21*w.lift+.08*w.twist),a.Reel&&(a.Reel.rotation.x=D*1.58+1.99*w.lift,a.Pointer.rotation.x=-w.left-.09+w.lift*.18),a.Lever&&(a.Lever.rotation.x=.27*(1-w.fire),a.Feeder.rotation.x=.11+.13*w.fire),a.Roll&&(a.Roll.rotation.x=.38*w.run+.16*w.twist),a.Boiler)for(let ot=0;ot<3;ot++)a["Valve"+ot].position.y=.35+.22*+(w.fill>ot);if(a.Headset&&(a.Headset.position.y=w.clean*.31,a.Headset.rotation.z=-.21*w.clean,a.Horn.rotation.y=w.boost*.51+.09,a.Horn.position.x=.722+.19*w.boost,a.Horn.position.z=.29-.84*w.boost),a.FileL)for(let ot of[-1,1]){let vt=ot<0?a.FileL:a.FileR;vt.position.x=ot*(.615+.33*w.open),vt.position.z=.19-.37*w.open,vt.rotation.y=-ot*(.13+.79*w.open)}if(a.TrackL&&(a.MopWing.position.z=-.712-.55*w.plow,a.MopWing.scale.x=1+.62*w.plow),a.Tail0)for(let ot=0;ot<3;ot++)a["Tail"+ot].rotation.y=.11*T(D*7-ot*.6)-.2*w.twist,a["Tail"+ot].position.y=-.08-ot*.12+w.run*ot*.06+.055*T(5*D-ot*.48)}return{id:i,root:s,pose:B,light:t}}function Ia(){return{x:-3.75,y:.02,z:.36,yaw:-2.26,size:1.16,look:0,lean:0,twist:0,roll:0,down:0,knee:0,run:0,left:.24,right:.46,spread:.06,lTurn:0,rTurn:0,lBend:.05,rBend:.07,prop:0,toolRoll:0,pan:0,lift:0,reach:0,fire:0,fill:0,clean:0,boost:0,open:0,plow:0}}var Cr=Math.abs,pn=1e-6,ku=(i,t)=>qt(i.x-t.x,i.z-t.z),Pa=(i,t,e)=>qt(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function j0(i,t=4){let[e,n,s,r,o,a,h,l]=qn[i].stats,c=t-1;return{health:e+70*c,mana:n+22*c,attack:r+4*c,range:o,speed:s,interval:a,armor:h+2.4*c,mr:l+1.5*c,power:4*c}}var La={w:11.8,h:6.8};function zu(i,t,e,n,s,r){let o=0,a=1;for(let[h,l,c,u]of[[e,n,i.x,t.x-i.x],[s,r,i.z,t.z-i.z]])if(Cr(u)<pn){if(c<h||c>l)return 1/0}else{let f=(h-c)/u,d=(l-c)/u;if(o=Math.max(o,Math.min(f,d)),a=Math.min(a,Math.max(f,d)),o>a)return 1/0}return o}function Vu(i,t){return Math.hypot(Math.max(0,Cr(i.x-t.x)-t.w*.5),Math.max(0,Cr(i.z-t.z)-t.h*.5))}var Q0=(i,t,e,n)=>({x:i,z:t,w:e,h:n}),tx=["\u666E\u653B","\u4E00\u6280\u80FD","\u4E8C\u6280\u80FD","\u5927\u62DB","\u901A\u7528"],Yn=i=>i.side==="ally",Un=i=>i.kind==="hero",me=i=>i&&i.hp>0,Da=(i,t)=>["root","stun","silence","slow"].some(e=>i[e]>t),dc={printer:["\u538B\u4E2D\u526F\u672C","\u7559\u5E95 \u2192 \u9000\u4EF6 \u2192 \u70B9\u5927\u62DB\u8FFD\u5230\u539F\u8EAB","\u628A\u4EBA\u63A8\u51FA\u843D\u70B9\u540E\uFF0C\u70B9\u5927\u62DB\u4F1A\u4F18\u5148\u5438\u9644\u7EB8\u5F20\u3002","\u4F20\u4F24"],lecturer:["\u8FDE\u7EED\u66DD\u5149","\u67B6\u5E55 \u2192 \u8F6C\u5411 \u2192 \u7AD9\u4F4F\u9010\u6392\u653E\u6620","\u5927\u62DB\u9996\u6392\u524D\u5C31\u80FD\u88AB\u6253\u65AD\uFF0C\u64AD\u51FA\u540E\u8D70\u52A8\u4E5F\u4F1A\u6536\u5E55\u3002","\u5B9A\u8EAB"],stapler:["\u6253\u5230\u540E\u6392","\u94FA\u53F0 \u2192 \u957F\u6309\u666E\u653B \u2192 \u8FDE\u5370 \u2192 \u64A4\u53F0","\u8FDE\u5370\u81EA\u52A8\u5411\u524D\u51FA\u7EB8\u3002\u7528\u4E8C\u6280\u80FD\u63D0\u524D\u9000\u53F0\u4F1A\u6D88\u8017\u5F53\u524D\u9F7F\u6570\u3002","\u900F\u5370"],archer:["\u8FDC\u5F39\u63A5\u529B","\u653E\u5939 \u2192 \u666E\u653B \u2192 \u4FA7\u8DF3 \u2192 \u4E00\u7BAD\u4E09\u54CD","\u7784\u51C6\u82F1\u96C4\uFF0C\u9996\u652F\u547D\u4E2D\u624D\u4F1A\u7EE7\u7EED\u5F39\u8DF3\u3002","\u4E8C\u5F39"],courier:["\u52A0\u6025\u540E\u6298\u8FD4","\u4E00\u5207\u5165 \u2192 \u666E\u653B \u2192 \u4E8C\u7B7E\u6536 \u2192 \u5927\u62DB \u2192 \u4E00\u8FD4\u56DE","\u56DE\u6267\u4ECE\u51FA\u53D1\u8D77\u53EA\u4FDD\u7559\u4E09\u79D2\u3002\u63D0\u524D\u7559\u597D\u9000\u8DEF\u3002","\u6298\u8FD4"],mechanic:["\u501F\u5899\u6253\u51FA\u56DE\u8EAB","\u5BF9\u91CE\u602A\u666E\u653B\u4E09\u6B21 \u2192 \u4E8C\u8D34\u5899 \u2192 \u5927\u62DB \u2192 \u4E8C\u6298\u51FA","\u5148\u770B\u6C14\u538B\u7F50\u3002\u4E09\u683C\u65F6\u5927\u62DB\u4F1A\u7559\u4E00\u683C\uFF0C\u8D34\u4F4F\u4FA7\u5899\u624D\u80FD\u6298\u51FA\u3002","\u6298\u51FA"],barista:["\u4E09\u4EBA\u63A5\u9F99","\u7EED\u676F \u2192 \u53CC\u4EFD\u6D53\u7F29 \u2192 \u8336\u6C34\u63A5\u9F99","\u8FDE\u7EED\u4F20\u5230\u4E09\u4F4D\u4F24\u5458\u3002\u961F\u53CB\u7684\u666E\u653B\u80FD\u559D\u6389\u70ED\u8336\u3002","\u7B2C\u4E09\u676F"],broadcaster:["\u62C6\u9501\u4E0E\u56DE\u58F0","\u70B9\u540D \u2192 \u7B49\u91D1\u9501 \u2192 \u51C0\u5316 \u2192 \u7ED9\u642D\u6863\u5927\u62DB","\u7B49\u9501\u51FA\u73B0\u518D\u89E3\u3002\u961F\u53CB\u4F1A\u81EA\u5DF1\u51FA\u624B\uFF0C\u51C0\u5316\u6210\u529F\u540E\u518D\u63A5\u5927\u62DB\u3002","\u53CC\u54CD"],guardian:["\u5408\u62E2\u4E24\u4EBA","\u4E8C\u4E3E\u67DC\u63A5\u4F24\u5BB3 \u2192 \u4E00\u524D\u9876 \u2192 \u5927\u62DB\u5408\u62E2","\u6B63\u9762\u80FD\u51CF\u4F24\u3002\u84C4\u8DB3\u62BD\u5C49\u518D\u649E\uFF0C\u628A\u4E24\u4EBA\u7684\u811A\u62C9\u5411\u4E2D\u7EBF\u3002","\u5408\u67DC"],custodian:["\u62E6\u4E0B\u7A81\u8FDB","\u4E00\u62D6\u5730 \u2192 \u770B\u9884\u8B66\u7ACB\u523B\u7AD6\u677F \u2192 \u5927\u62DB\u5206\u6D41","\u8B66\u793A\u677F\u62E6\u7B2C\u4E00\u6BB5\u4E3B\u52A8\u7A81\u8FDB\u3002\u654C\u4EBA\u8D70\u8FC7\u6216\u7ED5\u5F00\u90FD\u80FD\u907F\u5F00\u3002","\u622A\u505C"]};function Hu(i,t,e,n,s,r=1,o="hero"){let a=s.health;return{id:i,side:t,kind:o,x:e,z:n,home:qt(e,n),d:qt(t==="ally"?1:-1,0),velocity:qt(0,0),max:a,hp:a*r,stats:s,hit:-10,stride:0,died:-1e3,attackT:0,root:0,stun:0,silence:0,slow:0,rate:0,immune:0,lastStop:-99,hot:0,coffee:0,coffeeEnd:0,enhanced:0,haste:0,focus:0,expose:0,freeze:0,signed:0,opened:0}}function ex(){return{hurt:0,restored:0,blocked:0,knocks:0,moves:0,controls:0,acts:[0,0,0,0,0],events:0,badges:[],used:new Set,landed:new Set,damageBy:{},received:0,finished:!1}}var ks=class extends Sa{constructor(t,{mobileEnemy:e=!1,assist:n=!1,emit:s=()=>{}}={}){super(),this.id=t,this.h=globalThis.O99_ROSTER.heroes[t],this.t=0,this.mobileEnemy=e,this.assist=n,this.emit=s;let r=j0,o=this.p=Hu(0,"ally",-4,0,r(t),t==="mechanic"?.82:t==="custodian"?.74:1);this.everyone=[o],this.allies=[o],this.foes=[],this.walls=[];let a=(u,f,d,g=1,v="hero")=>{let m=v==="camp"?{health:650,armor:8,mr:8,attack:35,interval:1.1,range:2.8,speed:0}:r("stapler"),p=Hu(this.everyone.length,u,f,d,m,g,v);return this.everyone.push(p),(u==="ally"?this.allies:this.foes).push(p),p},h=(u,f,d)=>a("bot",u,f,d),l=(u,f,d)=>a("ally",u,f,d),c=(...u)=>this.walls.push(Q0(...u));switch(t){case"printer":h(-.22,0,.8),h(5.18,-2.84),c(2.61,-2.26,.92,3);break;case"lecturer":h(.74,0),h(2.82,-1.81),h(4.62,2.33);break;case"stapler":h(1.4,0),h(4.09,.22),h(6.84,-.65);break;case"archer":h(2.32,0),h(-3.7,2.14),h(4.14,-2.76),c(6.71,-2,.8,4);break;case"courier":o.x=-5,h(1.74,0,.49),h(6.78,-2.13),a("bot",-4.87,-3.63,.8,"camp"),c(3.57,-3.66,2.92,.89);break;case"mechanic":o.x=-5.35,a("bot",-5.39,2.03,1,"camp"),h(3.09,.01),h(5.62,2.96),c(-.41,-1.177,4.69,.98),c(5.29,-.14,.87,3.18);break;case"barista":o.x=-5.84,l(-2.72,.13,.2),l(.34,-1.37,.39),l(3.04,1.08,.43),h(6.76,-.23);break;case"broadcaster":o.x=-5.34,l(.08,.39,.54),h(4.19,0),h(6.62,-2.42);break;case"guardian":o.x=-5.73,h(-.49,0),h(2.91,-2.51),h(2.81,2.52);break;case"custodian":o.x=-4.81,l(-6.52,.24,.49),h(.88,.34),h(1.58,-2.58);break}o.home=Mt(o),this.mana=o.stats.mana,this.ready=[0,0,0,0,0],this.timer=[],this.serial=0,this.marks={},this.gauge=0,this.meter=0,this.stockTime=0,this.lastStrike=-100,this.aura=[],this.stats=ex(),this.dir=qt(0,0),this.goal=null,this.held=!1,this.aim=null,this.selected=null,this.active=null,this.note="",this.noteEnd=0,this.ended=!1,this.botNext=0,this.started=!1,this.startT=0,this.nextShot=0}get actor(){return this.id}entity(t){return this.everyone[t]}nearWall(t,e){return this.walls.some(n=>Vu(t,n)<e)}get seconds(){return(this.t-this.startT)/ie}get live(){return this.foes.filter(me)}get task(){return dc[this.id]}info(t,e=1.25){this.note=t,this.noteEnd=this.t+xt(e)}win(t){this.stats.badges.includes(t)||this.stats.badges.push(t),t===this.task[3]&&!this.stats.finished&&(this.stats.finished=!0,this.info("\u5B8C\u6210 \xB7 "+this.task[0],2),this.fx("win",.9,{a:Mt(this.p)}))}sound(t,e=this.p,n=.84,s=1){this.emit({name:t,volume:n,pitch:s,x:e.x,z:e.z,t:this.t})}fx(t,e,n={}){let s={type:t,from:this.t,to:this.t+xt(e),...n};return this.aura.push(s),this.stats.events++,s}float(t,e,n="bonus"){this.fx("text",.86,{a:Mt(t),target:t.id,text:e,kind:n})}after(t,e,n=null,s=this.t){let r=s+xt(t);if(r<=this.t)return e();this.timer.push({n:r,actor:n,fn:e,id:this.serial++})}getCast(t){if(t===4)return this.jungle?{name:"\u60E9\u6212",cost:0,cd:75,wind:0}:{name:"\u95EA\u73B0",cost:0,cd:300,wind:0};let e=super.getCast(t);return t===0?e:{...this.h.skills[t],...e}}start(){this.started||(this.started=!0,this.startT=this.t,this.botNext=this.t+xt(this.id==="broadcaster"?1.42:this.id==="custodian"?1.83:.56),this.nextShot=this.t+xt(1.11))}free(t,e,n=0){return this.walls.every(s=>!Number.isFinite(zu(t,e,s.x-s.w*.5-n,s.x+s.w*.5+n,s.z-s.h*.5-n,s.z+s.h*.5+n)))}visible(t,e){return!!(t&&e&&this.free(t,e))}limit(t,e,n=.56,s=!1){let r=Ln(e.x,-La.w+n,La.w-n),o=Ln(e.z,-La.h+n,La.h-n),a=qt(r,o);if(s)return this.walls.every(l=>Vu(a,l)>n)?a:null;let h=1;for(let l of this.walls){let c=zu(t,a,l.x-l.w/2-n,l.x+l.w/2+n,l.z-l.h/2-n,l.z+l.h/2+n);c<1/0&&(h=Math.min(h,Math.max(0,c-11e-5)))}return Pa(t,a,h)}closest(t,e,n=1/0,s="distance"){return e.filter(r=>me(r)&&lt(t,r)<=n+pn&&this.visible(t,r)).sort((r,o)=>(s==="life"?r.hp/r.max-o.hp/o.max:s==="status"?Number(Da(o,this.t))-Number(Da(r,this.t)):0)||lt(r,t)-lt(o,t)||r.id-o.id)[0]}auto(t=this.live,e=1/0){return this.selected&&me(this.selected)&&t.includes(this.selected)&&this.visible(this.p,this.selected)&&lt(this.p,this.selected)<=e+pn?this.selected:this.closest(this.p,t,e)}canWalk(t){return t.root<=this.t&&t.stun<=this.t&&!t.motion&&me(t)}status(t){return me(t)?t.stun>this.t?"\u7729\u6655":t.motion?.forced?"\u63A8\u79FB":t.root>this.t?"\u5B9A\u8EAB":t.silence>this.t?"\u6C89\u9ED8":t.slow>this.t?"\u51CF\u901F":t.enhanced>this.t?"\u6269\u97F3":t.hot>this.t?"\u70ED\u8336":t.signed>this.t?"\u5305\u88F9":t.expose>this.t?"\u66DD\u5149":t.immune>this.t?"\u4FDD\u62A4":"":"\u5012\u4E0B"}cancel(t,e="\u6253\u65AD",n="stun"){t===this.p&&(this.buffer=null,this.active&&this.active.slot===0&&["stun","forced"].includes(n)&&(this.ready[0]=this.t),this.active&&(n==="stun"||n==="forced"||n==="silence"&&this.active.slot>0||n==="root"&&this.active.moves)&&(this.recent=null,this.active=null,this.info(e),this.fx("deny",.31,{a:Mt(t)})),(n==="stun"||n==="silence"||n==="forced")&&(this.marks.belt=null,this.marks.show&&(this.marks.screen=null,this.marks.show=null,this.info("\u653E\u6620\u4E2D\u65AD"))))}lock(t,e,n,s=0){if(!me(t))return 0;let r=this.t,o=r+xt(n);if(t.cleanUntil>r)return 0;if(e==="slow")return t.rate=t.slow>r?Math.max(t.rate,s):s,t.slow=Math.max(t.slow,o),o-r;if(e!=="silence"){if(t.immune>r)return 0;r>=t.lastStop+xt(.35)&&(t.startStop=r);let a=t.startStop+xt(1.8);if(o=Math.min(a,o),o<=r)return 0;t.lastStop=Math.max(t.lastStop,o),o===a&&(t.protectAt=o)}return(e==="forced"||e==="stun"||e==="root")&&t.motion&&!t.motion.forced&&(t.motion=null),e!=="forced"&&(t[e]=Math.max(o,t[e])),this.cancel(t,"\u884C\u52A8\u4E2D\u65AD",e),Yn(t)||this.stats.controls++,o-r}harm(t,e,n="ad",s="\u666E\u653B",r=this.p){if(!me(t)||e<=0)return 0;let{p:o,id:a,stats:h,marks:l,t:c}=this,u=n==="ap"?t.stats.mr:t.stats.armor,f=n==="true"?e:e*100/(100+u);if(t.kind==="camp"&&r===o&&this.jungle&&n!=="true"&&(f*=1.3),!this.match&&t!==o&&Yn(t)&&Un(t)&&Un(r)&&l.guard&&lt(t,o)<=3.6&&this.free(o,t,.1)&&mi(we(o,r),l.guard.d)>=.5-pn&&(h.blocked+=f*.16,f*=.84,this.fx("shield",.36,{a:Mt(t),d:l.guard.d})),t===o){if(a==="guardian"&&Un(r)){this.meter+=f;let g=o.max*.08;for(;this.meter>=g;)this.gauge<3&&(this.gauge++,this.sound("drawer",o,.53,1+this.gauge*.088)),this.meter-=g;this.stockTime=c+xt(9),l.guard&&mi(we(o,r),l.guard.d)>=.5-pn&&(h.blocked+=f*.32,f*=.68,this.fx("shield",.29,{a:Vt(o,l.guard.d,1),d:l.guard.d}),this.sound("latch",o,.49),this.win("\u683C\u6321"))}h.received+=Math.min(t.hp,f)}(t===o||r===o)&&(a==="mechanic"&&(this.stockTime=c+xt(10)),a==="guardian"&&(this.stockTime=c+xt(9))),r===o&&!Yn(t)&&(h.hurt+=Math.min(t.hp,f),h.damageBy[s]=(h.damageBy[s]||0)+f,h.landed.add(s));let d=Math.min(t.hp,f);if(t.hp=Math.max(0,t.hp-f),t.hit=c,this.float(t,(n==="ap"?"\u2727":"")+Math.round(f),Yn(t)?"enemy":s==="\u526F\u672C"||s==="\u672B\u73ED\u52A0\u6025"||s==="\u8FDE\u5F39"?"heavy":n),!me(t)){if(this.fx("out",.65,{a:Mt(t)}),t.died=c,t.motion=null,Yn(r)&&!Yn(t)&&(h.knocks++,this.sound("cut",t,.42)),t===o)return this.end("\u672C\u8F6E\u5012\u4E0B"),d;this.selected===t&&(this.selected=null),l.copy?.target===t.id&&(l.copy=null),l.link?.target===t.id&&(l.link=null)}return d}heal(t,e,n=!1){if(!me(t))return 0;let s=Math.min(t.max-t.hp,e);return s<=0?0:(t.hp+=s,this.stats.restored+=s,n&&(t.hot=this.t+xt(3)),this.fx("heal",.76,{a:Mt(t),target:t}),this.float(t,"+"+Math.round(s),"health"),s)}end(t){this.buffer=null,this.ended=!0,this.active=null,this.held=!1,this.dir=qt(0,0),this.goal=null,this.combat=lc(),this.timer.length=0;for(let e of this.everyone)e.motion=null,e.signed=e.hot=e.enhanced=e.coffeeEnd=e.expose=0;this.info(t+" \xB7 \u91CD\u7EC3\u53EF\u6062\u590D\u72B6\u6001",10)}splitPath(t,e,n,s=.56){return this.limit(t,Vt(t,e,n),s)}divide(t,e,n,s,r=null,o=!0,a="",h=null,l=null){if(!me(t))return;let c=l||Vt(t,e,n),u=this.limit(t,c),f=Mt(t),d=lt(c,u)>.01,g=xt(s),v=g;o&&(v=this.lock(t,"forced",s),!v)||(v<g&&Object.assign(u,Pa(f,u,v/g)),t.motion={a:f,b:u,d:e,start:this.t,steps:v,crashed:d,forced:o,kind:a,along:h,final:r,seen:new Set})}moveUnit(t,e,n=!0){let s=Mt(t),r=lt(s,e);if(r<=pn){t.velocity=qt(0,0);return}t.velocity=ku(e,t),Object.assign(t,e),n&&(t.stride=1,!Yn(t)&&t.signed>this.t&&(t.walked+=r,t.walked>=2.5-pn&&this.openBox(t)),t===this.p&&(this.stats.moves+=r,this.buildMomentum(s,e)))}walk(t,e,n){let s=wa(e),r=this.marks,o=1-(t.slow>this.t?t.rate:0);t.haste>this.t&&(o*=1.2),Yn(t)&&this.onDry(t)&&(o*=1.15);let a=this.entity(r.call?.target),h=this.entity(r.link?.target);r.call&&Yn(t)&&me(a)&&lt(t,a)<=8&&this.visible(t,a)&&mi(s,we(t,a))>.5&&(o*=1.12),t===this.p&&(r.guard&&(o*=.85),r.road&&this.inRect(t,r.road)&&mi(s,r.road.d)>.37&&(o*=1.25),r.link&&h&&lt(t,h)>=5&&lt(t,h)<=14&&mi(s,we(t,h))>.5&&(o*=1.12),!r.guard&&!this.active&&!r.belt&&(t.d=s));let l=n*o/ie,c=Vt(t,s,l),u=this.limit(t,c);if(lt(t,u)<l*.97){let f=this.limit(t,qt(c.x,t.z)),d=this.limit(t,qt(t.x,c.z)),g=lt(t,f)>lt(t,d)?f:d;lt(t,g)>lt(t,u)&&Object.assign(u,g)}this.moveUnit(t,u)}progressMotion(t){let e=t.motion;if(!e||!me(t))return;let n=Ln((this.t-e.start)/e.steps,0,1),s=Mt(t),r=Pa(e.a,e.b,n),o=this.marks.board;if(!Yn(t)&&Un(t)&&o&&!e.forced){let a=We(o.a,o.d,s),h=We(o.a,o.d,r);if(a*h<=pn&&Cr(a-h)>pn){let l=Pa(s,r,Ln(a/(a-h),0,1));if(Cr(pi(o.a,o.d,l))<=2.5+pn){this.moveUnit(t,l),this.marks.board=null,t.motion=null,this.harm(t,65+.25*this.self.attack,"ad","\u6682\u505C\u901A\u884C"),this.lock(t,"root",.65),this.fx("break",.54,{a:Mt(t),d:o.d}),this.sound("stop",t),this.win("\u622A\u505C");return}}}this.moveUnit(t,r,!e.forced),e.effect?this.advanceSlide(t,s,e,n>=1):e.along&&e.along(t,s,e),t.motion===e&&n>=1&&(t.motion=null,e.final?.(t,e.crashed))}cooldown(t){return this.reCast(t)?0:Math.max(0,(this.ready[t]-this.t)/ie)}aimInfo(t,e=null){let{p:n,id:s,marks:r,t:o}=this,a=this.reCast(t),h=t===4?this.jungle?["camp",10]:["blink",8]:t===0?["aa",this.self.range]:cc(s,t),[l,c,u=1.35]=h,f=Mt(n),d=null,g="",v=l==="friend",m=l==="camp",p=v?this.allies:m?this.foes.filter(x=>x.kind==="camp"):this.live;if(v&&s==="broadcaster"&&t===3&&(p=p.filter(x=>x!==n)),s==="courier"&&t===3&&(p=p.filter(Un)),!e&&v&&this.preferred&&me(this.preferred)&&p.includes(this.preferred)&&lt(f,this.preferred)<=c&&this.visible(n,this.preferred)&&(e={target:this.preferred.id}),!e&&v&&s==="barista"&&t===2&&this.allies.some(x=>x!==n&&x.hot>o&&lt(n,x)<=c&&this.visible(n,x))&&(p=p.filter(x=>x.hot>o)),e?.target!=null&&(v||m||l==="pick"||l==="aa")){let x=this.entity(e.target);!me(x)||!p.includes(x)||lt(f,x)>c||!this.visible(f,x)?g="\u76EE\u6807\u8D85\u8DDD\u6216\u4E0D\u53EF\u9009":d=x}else if(v){let x=p.filter(y=>me(y)&&lt(f,y)<=c+pn&&this.visible(n,y));e?d=x.sort((y,_)=>lt(e,y)-lt(e,_))[0]:s==="broadcaster"?d=t===2&&x.some(y=>Da(y,o))?this.closest(n,x,c,"status"):this.closest(n,x.filter(y=>y!==n),c)||x[0]:d=this.closest(n,x,c,"life")}else l==="pick"||l==="aa"||m?e?d=p.filter(x=>me(x)&&lt(f,x)<=c+pn&&this.visible(n,x)).sort((x,y)=>lt(e,x)-lt(e,y))[0]:d=this.auto(p,c):d=this.auto(p.filter(Un))||this.auto(p);return(v||l==="pick"||l==="aa"||m)&&!d&&!g&&(g=v?"\u6CA1\u6709\u53EF\u9009\u961F\u53CB":m?"\u9760\u8FD1\u91CE\u602A\u624D\u80FD\u60E9\u6212":"\u9700\u8981\u9760\u8FD1\u53EF\u89C1\u76EE\u6807"),this.intent(t,e,d,g)}request(t,e,n=!1){let{id:s,t:r,p:o,marks:a}=this,h=f=>(n||this.info(f,.94),!1);if(!Number.isInteger(t)||t<0||t>4||this.ended||!me(o))return!1;if(o.stun>r||o.motion?.forced)return h("\u6682\u65F6\u65E0\u6CD5\u884C\u52A8");if(o.silence>r&&t>0)return h("\u6C89\u9ED8\u4E2D");if(this.active||o.motion||a.show||this.combat.lockUntil>r&&t!==4){let f=Math.max(this.active?.until||0,this.combat.lockUntil,o.motion?o.motion.start+o.motion.steps:0);return!n&&t>0&&t<4&&!a.show&&f>=r&&f<=r+5&&t!==this.active?.slot?(this.buffer={slot:t,aim:e&&{x:e.x,z:e.z,target:e.target},until:r+9},!0):h(a.show?"\u8D70\u52A8\u53EF\u63D0\u524D\u6536\u5E55":"\u7B49\u5F53\u524D\u52A8\u4F5C\u5B8C\u6210")}if(this.cooldown(t)>0)return h("\u8FD8\u9700 "+this.cooldown(t).toFixed(1)+" \u79D2");let l=this.aimInfo(t,e),c=this.getCast(t),u=l.rec;return l.reason?h(l.reason):u==="\u6536\u67DC"?(a.guard=null,this.info("\u5DF2\u6536\u67DC"),this.sound("latch"),!0):u==="\u505C\u5370"?(a.belt=null,this.info("\u63D0\u524D\u505C\u5370"),this.sound("unfold"),!0):(l.moves=l.type==="blink"||ac(s,t),l.moves&&o.root>r?h("\u5B9A\u8EAB\u4E2D\uFF0C\u6682\u65F6\u4E0D\u80FD\u79FB\u52A8"):!u&&this.mana<c.cost?h("\u6CD5\u529B\u4E0D\u8DB3\uFF0C\u91CD\u7EC3\u53EF\u8865\u6EE1"):(this.buffer=null,this.start(),this.stats.acts[t]++,this.stats.used.add(tx[t]),t>0&&(this.noteEnd=0,this.goal=null),t>0&&s==="guardian"&&(a.guard=null),u||(this.mana-=c.cost,this.ready[t]=r+xt(this.assist&&t>0?Math.min(3.3,c.cd):c.cd)),this.prepare(l,c),(t>0||!a.guard)&&(o.d=l.d),this.recent=l,this.active=l,this.sound(Pu(s,t,u),o,[.42,.72,.72,.91,.71][t],t===0?.93+.044*(this.stats.acts[t]%4):t===4?1.42:1),this.after((l.until-r)/ie,()=>{this.active!==l||!me(o)||(this.active=null,this.finish(l))},o),!0))}finish(t){let{p:e,id:n,t:s,marks:r}=this,{slot:o,target:a,b:h,name:l}=t;if(o===0)return!me(a)||!this.visible(e,a)||lt(e,a)>(r.belt?12:this.self.range)+pn||r.belt&&!Ge(e,r.belt.d,a,12,3)?void 0:this.attack(e,a);if(o===4){this.jungle&&me(a)?(this.harm(a,720,"true","\u60E9\u6212"),this.heal(e,100),this.fx("break",.32,{a:Mt(a),d:t.d})):this.jungle||(this.fx("flash",.37,{a:Mt(e),b:h}),this.moveUnit(e,h,!1),this.sound("bulb",h));return}return super.finish(t)}cleanup(){let{marks:t,p:e,id:n,t:s}=this;this.aura=this.aura.filter(r=>r.to>s);for(let r of this.everyone)r.protectAt===s&&(r.immune=s+xt(.75),r.protectAt=0),r.coffeeEnd<=s&&(r.coffee=0),r.stride=Math.max(0,r.stride-.2),r.velocity=qt(0,0);this.expire()}foeActs(){let{p:t,t:e,id:n,marks:s}=this;if(e>=this.botNext){let r=this.allies[1],o=this.foes.find(a=>Un(a)&&me(a));if(n==="broadcaster"&&o&&me(r))this.lock(r,"stun",1.57),this.sound("lock",r,.92),this.fx("bind",.44,{a:Mt(o),b:Mt(r)}),this.info("\u642D\u6863\u88AB\u9501 \xB7 \u73B0\u5728\u89E3\u63A7",1.51),this.botNext=e+xt(7.7);else if(n==="custodian"&&o){this.info("\u5BF9\u624B\u51C6\u5907\u51B2\u523A \xB7 \u7ACB\u8D77\u8B66\u793A\u677F",.98),this.sound("latch",o,.65);let a=we(o,me(r)?r:t),h=Vt(o,a,7.73);this.fx("incoming",.93,{a:Mt(o),b:h,d:a}),this.after(.93,()=>{this.canWalk(o)&&this.divide(o,a,7.73,.39,()=>{me(r)&&lt(o,r)<2.1&&this.harm(r,117,"ad","\u51B2\u523A",o)},!1,"charge")},o),this.botNext=e+xt(6.73)}else n==="guardian"&&o?(o.stun<=e&&lt(o,t)<=10&&this.visible(o,t)&&(this.fx("foe",.28,{a:Mt(o),b:Mt(t)}),this.sound("gear",o,.34,.78),this.after(.17,()=>this.harm(t,110,"ad","\u966A\u7EC3\u76F4\u51FB",o),o)),this.botNext=e+xt(.73)):this.botNext=e+xt(3)}if(e>=this.nextShot&&this.mobileEnemy){let r=this.closest(t,this.live.filter(Un),10);if(r&&r.stun<=e){let o=this.closest(r,this.allies,10);n==="archer"&&s.pin&&lt(r,s.pin.a)<=6&&this.visible(r,s.pin.a)?(s.pin.hp--,this.fx("foe",.23,{a:Mt(r),b:s.pin.a}),this.sound("binder",s.pin.a,.51)):o&&(this.fx("foe",.3,{a:Mt(r),b:Mt(o)}),this.after(.18,()=>this.harm(o,58,"ad","\u966A\u7EC3\u53CD\u51FB",r),r))}this.nextShot=e+xt(1.36)}for(let r of this.allies.slice(1)){if(!me(r)||r.stun>e||r.attackT>e||r.motion)continue;let o=this.closest(r,this.live,10);o&&(r.attackT=e+xt(1.31/(r.coffeeEnd>e&&r.coffee>0?1.3:1)),r.d=we(r,o),this.after(.16,()=>{me(o)&&r.stun<=this.t&&this.visible(r,o)&&lt(r,o)<=10&&this.attack(r,o)},r))}for(let r of this.live.filter(o=>o.kind==="camp"))r.attackT>e||lt(r,t)>r.stats.range||r.hp>=r.max||(r.attackT=e+xt(r.stats.interval),this.harm(t,r.stats.attack,"ad","\u7EB8\u5806",r))}advance(){if(this.ended)return;this.t++;let{t,p:e,id:n,marks:s}=this;if(this.cleanup(),!this.started)return;let r=Math.hypot(this.dir.x,this.dir.z);if(this.goal&&lt(this.goal,e)<.23&&(this.goal=null),(r>.01||this.goal)&&this.canWalk(e)&&(!this.active||s.show)&&!s.belt){s.show&&(s.show=s.screen=null,this.active=this.recent=null,this.info("\u8D70\u52A8\u6253\u65AD\u653E\u6620"));let h=r>.01?wa(this.dir):we(e,this.goal),l=Mt(e);this.walk(e,h,this.self.speed*(r?Math.min(1,r):1)),this.goal&&lt(l,e)<.01&&(this.goal=null)}if(this.mobileEnemy){for(let h of this.live)if(Un(h)&&this.canWalk(h)){let l=this.seconds*1.79+h.id*2.43,c=(h.id%2?1:-1)*Math.sin(l),u=qt(h.home.x+.962*Math.cos(l),h.home.z+2.18*c);lt(u,h)>.14&&this.walk(h,ku(u,h),3.37)}}for(let h of this.everyone)h.motion&&this.progressMotion(h);this.persistent(),this.pulse();let o=[],a=[];for(let h of this.timer)(h.n<=t?o:a).push(h);this.timer=a;for(let h of o){if(this.ended)break;(!h.actor||me(h.actor))&&h.fn()}if(!this.ended&&(this.foeActs(),!this.ended)){if(this.buffer){let{slot:h,aim:l,until:c}=this.buffer;t>c||!me(e)?this.buffer=null:!e.motion&&!this.active&&t>=this.combat.lockUntil&&(this.buffer=null,this.request(h,l))}(s.belt||this.held)&&this.request(0,null,!0),this.assist?this.mana=this.self.mana:this.mana=Math.min(this.self.mana,this.mana+4/ie),e.hp=Math.min(e.max,e.hp+2/ie),!this.live.some(Un)&&!e.motion&&!s.ticket&&!s.corner&&!this.active&&!this.ended&&!s.show&&this.t-this.foes.filter(Un).reduce((h,l)=>Math.max(h,l.died),0)>38&&this.end("\u5DF2\u6E05\u573A")}}label(){let{p:t,t:e,marks:n,id:s}=this,r=o=>Math.max(0,(o-e)/ie).toFixed(1)+" \u79D2";return{printer:n.copy?"\u526F\u672C "+r(n.copy.end):"\u65E0\u526F\u672C",lecturer:n.show?"\u653E\u6620\u4E2D":n.screen?"\u5E55\u5E03 "+r(n.screen.end):"\u5F85\u67B6\u5E55",stapler:"\u8FDB\u7EB8 "+this.gauge+"/3"+(n.belt?" \xB7 \u8FDE\u5370":this.atDesk()?" \xB7 \u53F0\u5185":""),archer:(n.pin?.high?"\u6EE1\u5F20":"\u8FDE\u5C04 "+this.gauge+"/3")+(n.pin?" \xB7 \u5DF2\u843D\u5939":""),courier:n.ticket?"\u8FD4\u7A0B "+r(n.ticket.end):"\u65E0\u56DE\u6267",mechanic:n.overdrive?"\u8FC7\u8F7D "+r(n.overdrive.end):"\u6C14\u538B "+this.gauge+"/3"+(n.corner?" \xB7 \u8D34\u5899":""),barista:"\u70ED\u8336 "+this.allies.filter(o=>o.hot>e).length+" \u676F",broadcaster:this.allies.some(o=>o.enhanced>e)?"\u5F85\u6269\u97F3":this.allies.some(o=>Da(o,e))?"\u53EF\u4EE5\u89E3\u63A7":n.link?"\u5DF2\u8FDE\u7EBF":"\u5F85\u8FDE\u7EBF",guardian:"\u6863\u6848 "+this.gauge+"/3"+(n.guard?" \xB7 \u6B63\u9762":""),custodian:n.board?"\u8B66\u793A\u677F "+r(n.board.end):n.wipe?"\u53EF\u5438\u6C34":"\u5E72\u8DEF "+this.meter.toFixed(1)+"/3"}[s]}snapshot(){let{id:t,t:e,p:n,stats:s,marks:r}=this;return{id:t,t:e,hp:n.hp,mp:this.mana,point:Mt(n),foes:this.foes.map(o=>[o.hp,o.x,o.z,this.status(o)]),friends:this.allies.slice(1).map(o=>[o.hp,o.x,o.z,this.status(o)]),marks:Object.keys(r).filter(o=>r[o]),gauge:this.gauge,state:this.label(),active:this.active?.name,stats:{...s,landed:[...s.landed],used:[...s.used]},note:this.note,ended:this.ended}}};var nx={printer:["lecturer","archer"],lecturer:["mechanic","courier","stapler"],stapler:["guardian","mechanic","lecturer"],archer:["custodian","courier","printer"],courier:["archer","guardian",null],mechanic:[null,"stapler","courier"],barista:["stapler","guardian","lecturer","courier"],broadcaster:["archer","lecturer","mechanic"],guardian:["stapler","courier","archer"],custodian:["stapler","courier","mechanic"]},pc=new Map;function ix(i,t){if(pc.has(i))return pc.get(i);let e=t.reduce((c,u)=>c+u.geometry.attributes.position.count,0),n=t.reduce((c,u)=>c+u.geometry.index.count,0),s=new cn;for(let[c,u]of Object.entries(t[0].geometry.attributes)){let f=new u.array.constructor(e*u.itemSize);s.setAttribute(c,new be(f,u.itemSize,u.normalized))}let r=e>65535?new Uint32Array(n):new Uint16Array(n),o=new Uint8Array(e*4),a=new Uint8Array(e*4),h=0,l=0;for(let[c,u]of t.entries()){let f=u.geometry;for(let[g,v]of Object.entries(f.attributes))s.attributes[g].array.set(v.array,l*v.itemSize);for(let g=0;g<f.index.count;g++)r[h++]=l+f.index.array[g];let d=l+f.attributes.position.count;for(let g=l;g<d;g++)o[4*g]=c,a[4*g]=255;l=d}return s.setIndex(new be(r,1)),s.setAttribute("skinIndex",new Ts(o,4)),s.setAttribute("skinWeight",new Ts(a,4,!0)),pc.set(i,s),s}async function sx(i){if(!i)return null;let t=await Bs(i,!0),e=[];t.root.traverse(r=>{r.isMesh&&e.push(r)});let n=new ar(ix(i,e),e[0].material);for(let r of e)r.visible=!1;let s=new lr(e,e.map(()=>new te));return n.bind(s,new te),n.frustumCulled=!1,t.root.add(n),t.free=()=>{t.root.removeFromParent(),s.dispose()},t}async function Ua(i){return Promise.all(nx[i].map(sx))}var{sin:is,cos:rx,atan2:ox,PI:mc}=Math;function gc(i,t,e,n,s){let{t:r}=t,o=.35*e.id,a=r/ie,h=e.side==="ally",l=e.hp?0:ne((r-e.died)/14),c=ne(1-(r-e.hit)/8),u=e.stun>r,f=u||e.root>r?0:e.stride,d=h&&t.foes.find(T=>T.hp&&T.kind==="hero")||t.p,g=t.aura.find(T=>T.a&&T.b&&lt(T.a,e)<.45&&(h?T.type==="strike"&&T.style==="friend":["foe","bind","incoming"].includes(T.type))),v=g?ne((r-g.from)/(g.to-g.from)):0,m=g?.type==="incoming"?v:g?is(v*mc):0,p=e.motion?is(mc*ne((r-e.motion.start)/e.motion.steps)):0,x=e.motion&&!e.motion.forced?e.motion.d:we(e,g?.b||d,e.d),y=Ia(),_=ox(-x.x,-x.z);u||(n.face=n.face===void 0?_:n.face+.45*ns(n.face,_)),y.x=e.x,y.z=e.z,y.size=(n.id==="guardian"?.69:n.id==="custodian"?.711:.792)*(1-.805*l*l),y.y=.031+.22*p+.39*l,y.yaw=n.face??_,y.look=.15-.42*c+.14*m,y.run=f,y.down=.32*c+.52*l+.15*u,y.roll=.036*is(a*3.1+o)+.09*c+.31*u+.22*p+1.28*l,y.lean=.13+.34*f-.78*c+.39*m+.46*p,y.knee=.41*p+.45*l,y.twist=.23*m+.18*c,y.left=.49+.48*m,y.right=.55+.76*m,n.id==="guardian"&&(y.left=y.right=.82,y.open=.38*m,y.pan=.11),n.id==="stapler"&&(y.left=.94,y.right=1.11-.23*m,y.fire=m,y.prop=.17*m),n.id==="printer"&&(y.left=y.right=1.24,y.lift=.22+.41*m),n.id==="courier"&&(y.lean+=.33*p,y.twist+=.6*m,y.left=.74+.81*f),n.id==="archer"&&(y.left=.68+.35*m,y.lift=.28+.3*m,y.rBend=.31*m),n.id==="lecturer"&&(y.lift=.33+.58*m,y.pan=-.19+.18*is(2*a+o)),n.id==="mechanic"&&(y.toolRoll=.62*m,y.fill=2),n.id==="custodian"&&(y.plow=.38*m,y.pan=is(a*3.12+o)*.071),n.pose(y,a+o);let S=h?dn:bn,M=t.selected===e||t.preferred===e;if(i.shadow(e.x,e.z,1.88,1.28,.54*(1-l)),M&&i.halo(e.x,.87,e.z+.06,3.11,2.6,S,.28*(1-l)),c>0&&(i.halo(e.x,1.14,e.z+.21,2.06,2.51,16756595,c*.55),i.halo(e.x+.17,1.44,e.z+.39,1.88,1.12,ve,.54*c,1,.3)),u)for(let T=0;T<3;T++){let L=a*5+T*2*mc/3;i.glow(e.x+.5*is(L),2.47,e.z+.48*rx(L),.157,.157,.157,kt,L,1,L)}!s&&m>.01&&i.halo(e.x+.65*x.x,1.26,e.z+.65*x.z,1.4,1.3,S,.36*m)}function Gu(i,t,e,n,s){if(n){n.root.visible=e.hp>0||t.t-e.died<14,n.root.visible&&gc(i,t,e,n,s);return}let r=e.hp?1:1-ne((t.t-e.died)/14);if(r<.05)return;let o=ne(1-(t.t-e.hit)/9);i.shadow(e.x,e.z,1.56,1.09,.44);for(let a=0;a<6;a++){let h=.073*is(a*7)+o*(a%2?.116:-.125);i.box(e.x+h,r*(.126+a*.189),e.z,1.13,.183*r,.83,a%2?9197634:16768137,a*.043),i.glow(e.x+h,r*(.139+a*.189),e.z+.407,.91,.074*r,.066,a%2?16760182:ve)}i.box(e.x,r*.839,e.z,.19,.73*r,.958,7820099)}var xc=new Map,ax=i=>Math.max(0,Math.min(1,i)),wn=(i,t,e)=>{let n=ax((e-i)/(t-i));return n*n*(3-2*n)};function lx(i,t){let e=i+"/"+t;if(xc.has(e))return xc.get(e);let n=512,s=288,r=new Uint8Array(n*s*4),{sin:o,cos:a,abs:h,min:l,max:c,exp:u,floor:f,sqrt:d}=Math,g=i/6.87,v=t/5.45,m=[],p=77,x=()=>(p=Math.imul(1664525,p)+1013904223>>>0,p/4294967296);for(let S of[-1,1]){for(let M of[-.84,.7])for(let T=0;T<60;T++){let L=i*S-S*x()*.9+.51*x(),E=M*t+x()*1.72-1.26;m.push([L,E,.12+.61*x(),.09+.27*x(),.027+.134*x()])}for(let M=0;M<46;M++){let T=S*(.73*i+1.65*x()-.77)+.48,L=t-x()*1.26+.125;m.push([T,L,.24+.44*x(),.17+.33*x(),.056+.124*x()])}}let y=new Float32Array(n*s);for(let[S,M,T,L,E]of m){let R=(S/i+1)*n/2,O=(M/t+1)*s/2,F=T*n/(i*2),B=L*s/(t*2);for(let w=c(0,f(O-B));w<=l(s-1,O+B);w++)for(let D=c(0,f(R-F));D<=l(n-1,R+F);D++){let N=(D-R)/F,U=(w-O)/B;y[w*n+D]+=E*(1-wn(.49,1,N*N+U*U+N*U*.68))}}for(let S=0;S<s;S++)for(let M=0;M<n;M++){let T=i*(2*(M+.5)/n-1),L=t*(2*(S+.5)/s-1),E=i-h(T),R=t-h(L),O=l(E,R),F=T/g,B=L/v,w=F*.76+B*.65,N=.006*(o(T*1.68+L*1.88)+a(L*3.35-T)+o(L*4.81+T*3.27)),U=.36*u(-O*5.18)+.18*u(-O*1.34),P=1-wn(.47,2.21,O),k=l(.44,y[S*n+M]),W=wn(-6.5,-2.9,w)*(1-wn(.18,3.82,w)),q=.27*(1-wn(-5.42,-4.98,w))+.135*(1-wn(-4.65,-4.41,w))+.17*(wn(4.11,4.34,w)-wn(5.22,5.47,w))+.25*wn(5.84,6.18,w),tt=(1-wn(.025,.205,h(w+4.102)))*wn(.15,2.13,h(B)),ot=.083*u(-.11*(B*B+F*F)),Tt=u(-.58*(B+5.71)**2)*(.13+.94*u(-1.08*(h(F)-2.14)**2)),Y=u(-.83*(E*E+(h(B)-3.39)**2)),Q=(Tt+Y*.73)*.63,nt=1.01-ot*.47+N-U-k-.14*P-q-.073*tt,wt=.16*wn(-.2,4.9,F-B),Et=(M+S*n)*4;for(let[$t,Ie]of[nt+.39*W+Q*1.66-.081,nt+.17*W+Q*.67+wt*.53,nt+.039*W+Q*.14+wt].entries())r[Et+$t]=Math.round(126*c(.112,l(2.02,Ie)));r[Et+3]=255}let _=new Wi(r,n,s);return _.flipY=!1,_.minFilter=Al,_.magFilter=ln,_.generateMipmaps=!0,_.needsUpdate=!0,xc.set(e,_),_}function Wu(i,t){let e=new Je({color:14871807,flatShading:!0}),n=lx(i,t);return e.customProgramCacheKey=()=>`terrace/${i}/${t}`,e.onBeforeCompile=s=>{s.uniforms.lightField={value:n},s.vertexShader=`varying vec2 terracePos;
`+s.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   terracePos=(instanceMatrix*vec4(position,1.)).xz/vec2(${(2*i).toFixed(3)},${(2*t).toFixed(3)})+.5;`),s.fragmentShader=`varying vec2 terracePos;uniform sampler2D lightField;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
   outgoingLight*=texture2D(lightField,terracePos).rgb*2.02381;
   #include <opaque_fragment>`)},e}var Xu={printer:[15290477,9778781,16762731],lecturer:[8809450,6045849,10151935],stapler:[16090163,10442279,16771988],archer:[7322171,4354133,13565856],courier:[1685419,1274756,16760480],mechanic:[15168562,9782565,16771992],barista:[16020104,11683940,16768923],broadcaster:[13005276,6370686,16763505],guardian:[4292327,2641555,10609919],custodian:[2136728,1599347,10682335]},Na=new Ye(1,1,1);function Fa(i,t=!1){let e=new zn(16771261,2.34),n=new zn(15006463,1.43);return e.position.set(-5,9,3.3),n.position.set(3.8,5,-8),i.add(new qi(16775413,10660050,1.65),e,n),e}function Oa(i,{half:t=6.87,depth:e=5.45,wide:n=!1}={}){let s=new Je({flatShading:!0}),r=new nn({toneMapped:!1}),o=new ke(Na,s,6e3),a=new ke(Na,r,5e3),h=new ke(Na,s,5e3);for(let A of[o,a,h])A.count=0,A.frustumCulled=!1,i.add(A);let l=new de,c=new It,u=[],f=95042,d=()=>(f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296),g=A=>A[Math.floor(d()*A.length)],v=3492199,m=6717591,p=2373972,x=16772543,y=15969360,_=14838128;function S(A,st,et,ht,at,Ot,mt,Lt,Zt=0,le=0,I=0){if(A.count>=A.instanceMatrix.count)throw Error("Garden instance pool too small");l.position.set(st,et,ht),l.rotation.set(I,Zt,le,"YXZ"),l.scale.set(at,Ot,mt),l.updateMatrix(),A.setMatrixAt(A.count,l.matrix),A.setColorAt(A.count,c.set(Lt)),A.count++}let M=(...A)=>S(o,...A),T=(...A)=>S(a,...A),L=(...A)=>S(h,...A);function E(A,...st){let et=o.count;M(...st),u.push([et,A])}M(0,-.539,0,(t+1.7)*2,.83,(e+1.26)*2,p);let R=Wu(t,e),O=new ke(Na,R,n?420:248);O.frustumCulled=!1,O.count=0,O.receiveShadow=!0;let F=n?1.34:1.032,B=n?1.04:.866,w=Math.ceil((t+.22)/F),D=Math.ceil((e+.2)/B),N=new It(1388112),U=new It(3232373),P=new It(6586791),k=new It(2111573),W=t/w,q=e/D;for(let A=-w;A<w;A++)for(let st=-D;st<D;st++){let et=(A+.5)*W,ht=(st+.5)*q,at=et/t,Ot=ht/e,mt=1-Math.min(1,Math.max(0,1-(1-Math.max(Math.abs(at),Math.abs(Ot)))*5))*.33,Lt=Math.sin(.69*ht-.43*et+.42)*.55+.57;c.copy(k).lerp(U,Math.min(1,(1-Ot)*.48+.1)).lerp(P,.085+.05*d()),Lt>.93&&Ot<.35&&c.lerp(P,.056),c.multiplyScalar(1.03-.24*at*at-.17*Ot*Ot),(Math.abs(Ot)>.83||Math.abs(at)>.845)&&c.lerp(N,.33),c.multiplyScalar((.969+.051*d())*mt),S(O,et,-.085,ht,W-.0011,.166,q-.0011,c)}i.add(O);for(let A of[-1,1]){let st=A*e;M(0,-.04,st,t*2+.32,.158,.21,v);for(let et=0;et<10;et++){let ht=(et-4.5)*.2*t;M(ht,.102,st+A*.19,t*.197,.227,.465,5403275),M(ht,.232,st+A*.186,t*.197,.093,.487,8360348),(et===1||et===8||et===4||et===5)&&(M(ht,.126,st-A*.06,.47,.129,.129,3557724),T(ht,.134,st-A*.136,.297,.079,.052,16762242))}for(let et=-4;et<=4;et++){let ht=et*e/4.48;M(A*t,.057,ht,.315,.22,e*.22,v),M(A*t,.184,ht,.328,.05,e*.22,m),et%2===0&&T(A*(t-.176),.095,ht,.046,.08,.37,16766078)}}function tt(A,st,et,ht,at=.47){M(A,at*.42,st,et,.87*at,ht,3228765),M(A,at*.82,st,et+.04,.095,ht+.04,9925197),M(A,at,st,et+.049,.113,ht+.061,12168333),M(A,at+.067,st,et-.091,.035,ht-.078,6309169);let Ot=Math.max(2,Math.floor(et/.29)),mt=Math.max(2,Math.floor(ht/.29));for(let Lt=0;Lt<Ot;Lt++)for(let Zt=0;Zt<mt;Zt++){let I=A+.064*Math.round((Lt-(Ot-1)/2)*4.5),b=st+.064*Math.round((Zt-(mt-1)/2)*4.5),G=2+Math.floor(d()*4),K=at+.084+.064*G,rt=g([2057570,3300690,3111271,4030818,4818020]);M(I,K-G*.064*.5,b,4*.064,G*.064,4*.064,rt);let j=(Lt+Zt)%2?1:-1;if(M(I+.064*.5*j,K+.064,b+.064*.5,.064*3,.064*2,.064*3,g([6989907,8105313,5086567])),L(I-1.5*.064*j,K+.5*.064,b-.064*.5,.064,1*.064,.064*3,9747553),(Lt+2*Zt)%4===1){let Dt=g([16759891,16768161,_,14113894]);M(I,K+.064*2.5,b,3*.064,.064,2*.064,Dt),L(I,K+.064*3.5,b,.064,.064,.064,16766336)}}}function ot(A,st,et,ht=!1){let at=ht?[9389122,12341825,14513215,15309384,16760157]:[1855833,2189151,3375710,6398799,10274915],Ot=.128,mt=(Lt,Zt,le,I,b,G,K,rt=!1)=>(rt?L:M)(A+Ot*Lt,et+Ot*Zt,st+Ot*le,Ot*I,Ot*b,Ot*G,K);M(A,et*.517,st,.256,et*1.12,.256,5916733);for(let Lt of[-1,1])for(let Zt=0;Zt<3;Zt++)mt(Lt*(Zt+1),Zt-1,0,2,2,2,8412229);for(let[Lt,Zt,le,I]of[[0,1,0,9],[-4,2,0,6],[3,3,1,7],[-1,4,-3,8],[0,5,3,8],[1,6,-1,7],[-2,7,1,5]]){mt(Lt,Zt,le,I,3,I,at[Zt%2]),mt(Lt,Zt+2.5,le,I,2,I,at[2+Zt%2]),mt(Lt+.5,Zt+4,le-.5,I-1,1,I-1,at[3+Zt%2]);let b=Math.floor((I-3)*.5);for(let G=0;G<3;G++){let K=Math.round((d()-.5)*b*2),rt=Math.round((d()-.5)*b*2);mt(Lt+K,Zt+5,le+rt,2,1,2,at[4],!0)}}}function vt(A,st){M(A,.98,st,.142,1.92,.142,p),M(A,.44,st,.258,.88,.258,v),M(A,1.86,st,.396,.208,.396,12031333),T(A,2.101,st,.267,.36,.267,x),M(A,2.345,st,.408,.117,.41,3163230),M(A,2.454,st,.209,.119,.207,y)}function Tt(A,st){M(A,.622,st,1.29,.97,.74,8492706),M(A,1.144,st,1.33,.138,.8,11975860),M(A,.726,st+.379,.95,.58,.068,p);for(let et=0;et<5;et++)M(A,.494+et*.113,st+.428,.92,.048,.054,5267578);L(A+.531,.774,st+.423,.083,.151,.034,16235627)}function Y(A,st){M(A,.474,st,2.64,.99,1.05,10380873),M(A,.9,st,2.83,.136,1.33,14925187);for(let et=0;et<10;et++)L(A+(et-4.5)*.255,.492,st+.55,.048,.666,.067,15445866);for(let et of[-1,1])M(A+et*1.21,1.48,st,.081,1.67,.133,p),M(A+et*1.21,2.1,st,.206,.216,.206,y);for(let et=0;et<7;et++){let ht=A+(et-3)*.422;for(let at=0;at<4;at++){let Ot=[ht,2.448-.085*at,st-.61+.404*at,.422,.192,.404];et%2?M(...Ot,x):E(0,...Ot,15295842)}et%2?M(ht,2.05,st+.79,.42,.219,.12,x):E(1,ht,2.05,st+.79,.42,.219,.12,10571089),T(ht,1.93,st+.62,.105,.119,.105,16771217)}M(A-.563,1.156,st,.66,.33,.7,3162713);for(let et=0;et<4;et++)M(A-.563,1.251+et*.068,st,.56,.04,.406,x,-et*.051);for(let et=0;et<3;et++){let ht=A+.15+et*.3;E(0,ht,1.165,st+.18,.206,.307,.206,_),M(ht,1.323,st+.18,.233,.061,.242,x),L(ht,1.4,st+.13,.044,.143,.042,10771011)}}function Q(A,st){M(A,.91,st,1.94,1.12,.22,p),M(A,1.484,st,2.04,.088,.26,y),M(A,.345,st,2,.072,.26,10190173);for(let et of[-1,1]){M(A+.76*et,.795,st-.08,.079,1.56,.098,v);let ht=A+.256*et;for(let at=0;at<5;at++)for(let Ot=0;Ot<3;Ot++)["111","101","111","001","111"][at][Ot]==="1"&&T(ht+(Ot-1)*.124,1.18-at*.148,st+.12,.118,.134,.033,x);T(A+et*.726,.884,st+.13,.203,.036,.062,16750424)}}let nt=-e-.57;M(0,-.14,nt-.74,2*t+3.8,.38,2.17,5399670);for(let A of[-1,1]){M(A*(t+.96),-.23,0,1.85,.474,e*2+2.71,5530491);for(let st=0;st<4;st++){let et=(st-1.49)*e*.559;tt(A*(t+.623),et,.845,e*.49,.38)}for(let st of[-1,1]){let et=st*e*.622;vt(A*(t+.171),et),ot(A*(t+.98),st*(e-.68),1.13,st*A<0),st===1&&tt(t*A*.73,e+.53,2.35,.87,.41)}if(tt(A*(t*.548),nt,2.48,.863,.44),ot(A*(t*.72),nt-.35,1.332,A===1),vt(A*(t*.309),nt),n)for(let st of[.19,.462,.89])Tt(t*st*A,nt-.21),tt(A*t*st,e+.63,2.21,.91,.42);n||Tt(A*t*.205,nt-.21),n||ot(A*(t-.21),e+.85,.35,A<0)}Y(-t*.642,nt-.83),Q(0,nt-.19);for(let A=-8;A<=8;A++){let st=A*t/8;M(st,.572,nt-1.3,.075,1.1,.076,p),M(st,1.138,nt-1.3,t*.129,.078,.13,9533021),(A+8)%2===0&&T(st,1.225,nt-1.3,.166,.13,.157,y)}for(let A=0;A<41;A++){let st=(A-20)*1.419,et=nt-3.54-d()*10,ht=-1.6+d()*5.4,at=1.45+d()*.91,Ot=g([6848929,8559288,8099500,5402258,10329264]);T(st,ht-6,et,at,12,1.3,Ot),T(st,ht+.071,et,at+.145,.142,1.42,12629683),T(st-at*.26,ht+.397,et,.644,.59,.644,10465208);for(let mt=0;mt<7;mt++)T(st,ht-.391-mt*.514,et+.669,at*.87,.234,.046,g([6716830,6518169,7440808])),d()>.55&&T(st+at*(d()-.5)*.652,ht-.391-mt*.514,et+.705,.301,.214,.044,16768673)}T(0,1,-30,119,51,.5,9615558),T(0,-2.66,0,80,.27,70,4413560);let wt=[o,a,h,O];for(let A of wt)A.instanceMatrix.needsUpdate=!0,A.instanceColor.needsUpdate=!0,A.computeBoundingSphere(),A.frustumCulled=!0;o.castShadow=!1,o.receiveShadow=!0;let Et="",$t=new Qe;$t.add(...wt),i.add($t);function Ie(A,st,et=!1){let ht=A+"/"+st+"/"+et;if(Et===ht)return;Et=ht;let at=Xu[A]||Xu.printer;for(let[Ot,mt]of u)o.setColorAt(Ot,c.set(at[mt]));o.instanceColor.needsUpdate=!0,h.visible=!st}return{update:Ie,group:$t,counts:wt.map(A=>A.count)}}var{sin:Ae,cos:Di,PI:gi}=Math;function Ba(i,t=!1){let{halo:e,floor:n,box:s,glow:r}=i;function o(F,B,w,D,N=1){if(!(w<=0||w>=1))for(let U=0;U<(t?6:15);U++){let P=U*2.403,k=ne(w*(.92+.18*(U%3))),W=(1-k)*.219+.042,q=N*(.74+(1-(1-k)**2)*(.71+.38*(U%4))),tt=F+Di(P)*q,ot=B+Ae(P)*q,vt=.122+N*(3.14+.68*(U%5))*k*(1-k);k<1&&s(tt,vt,ot,W*1.32,W*.22,W*1.72,U%4===0?D:U%4===1?kt:ve,P,1,k*6.24+U)}}function a(F,B,w,D,N,U=1){let P=1-D;if(!(D<=0||D>=1)){n(F,w,B,U*(3.27+1.88*D),U*(3.27+1.72*D),N,.42*P),e(F,w+.47,B+.47,3.14*U,2.61*U,kt,.72*P*P);for(let k of[-1,1])for(let W of[-1,1]){let q=U*(.94+.51*D);e(F+q*W,w+.27,B+q*k,1.28*P,1.28*P,16748901,.56*P,1)}o(F,B,D,N,U)}}function h(F,B,w,D,N){if(D<=.03)return;let U=(P,k,W,q,tt,ot,vt,Tt=0)=>s(F+P*D,w+k*D,B+W*D,q*D,tt*D,ot*D,vt,Tt);U(0,0,0,2.682,.32,2.682,9315403),U(0,-.123,0,2.751,.11,2.751,16760134),U(0,-.208,0,2.711,.072,2.711,16405635),U(0,.177,0,2.733,.103,2.733,kt),U(0,.272,0,2.57,.158,2.57,N),U(0,.351,0,2.371,.064,2.371,7413558),U(0,.393,0,2.245,.049,2.245,10695243),U(0,.433,0,1.49,.082,1.39,12267339),U(0,.444,0,1.74,.07,1.04,12332875);for(let P of[-1,1])U(.43*P,.46,.441,.381,.098,.49,15758702);for(let P of[-1,1]){U(.561*P,.65,0,.22,.61,.48,16233539),U(.561*P,.563,0,.391,.124,.626,kt),U(0,-.01,P*1.35,1.32,.114,.041,6692676);for(let k of[-1,1])U(P*1.184,.014,k*1.26,.251,.302,.184,kt),U(P*1.108,.351,k*1.11,.199,.136,.199,16770451,.785);U(.78*P,.917,0,.128,.378,.452,kt),U(.753*P,.96,0,.173,.272,.516,kt)}U(0,.884,0,1.57,.198,.421,Mn),U(0,1.018,0,1.407,.182,.442,6237009),U(0,1.083,0,1.18,.11,.366,N);for(let P=-2;P<=2;P++)U(.19*P,.318,1.293,.095,.092,.035,kt);U(0,.197,1.377,.291,.313,.074,kt,.78),r(F,w+.201*D,B+1.417*D,.129*D,.121*D,.051*D,ve,.785),n(F,.024,B,4.91*D,4.91*D,N,.368),e(F+.729*D,w+1.1*D,B+.16*D,.96*D,.96*D,16762480,.67,1,.3)}function l(F,B,w,D,N=1,U=1){let P=Di(D)*N,k=Ae(D)*N;return(W,q,tt,ot,vt,Tt,Y,Q=!1,nt=0)=>{(Q?r:s)(F+W*P-tt*k,B+q*N,w+tt*P+W*k,ot*N,vt*N,Tt*N,Y,-D,U,nt)}}function c(F,B,w,D=0,N=12990545,U=1,P=1){if(P<.02||U<.01)return;let k=l(F,B,w,D,U,P);k(-.046,0,.047,1.026,.081,1.247,13801817),k(0,.064,0,1.12,.08,1.35,ve),k(.35,.13,-.55,.382,.074,.264,kt),k(.025,.14,.09,.471,.071,.442,N),k(.027,.153,.09,.69,.043,.19,N),k(-.366,.129,-.37,.224,.056,.211,fn),k(.05,.146,-.37,.461,.063,.116,8292237)}function u(F,B,w,D,N,U=1){let P=Ae(gi*N),k=.37*Ae(N*gi*3.1);s(F,B,w,.77*U,.081*U,.67*U,ve,-D,1,k),s(F,B+.05*U,w,.19*U,.081*U,.29*U,kt,-D,1,k),e(F,B+.06,w,1.53*U,1.27*U,16767106,.36*P)}function f(F,B,w,D,N,U=1,P=8){if(D<=0||D>=1)return;let k=1-D;e(F,B,w,2.27*U,2.14*U,N,.49*k);for(let W=0;W<(t?Math.ceil(P*.6):P);W++){let q=W*2.423+1.14*D,tt=(.063+.049*(W%4))*U*(1-D*D),ot=U*(.17+(1-k*k)*(.38+.15*(W%5))),vt=Ae(gi*D)*(.22+.17*(W%4))*U,Tt=F+Di(q)*ot,Y=w+Ae(q)*ot;s(Tt,B+vt+D*.3,Y,tt,tt*1.31,tt,W%4===0?ve:N,q,1,D*4+W)}}function d(F,B,w,D,N=dn){if(!(D<=0||D>=1)){e(F,B+.47,w,2.45,2.6,N,.56*Ae(D*gi));for(let U=0;U<(t?1:3);U++){let P=ne(D*1.26-.126*U),k=1.72+2.67*U+1.125*P,W=F+.675*Di(k),q=B+.16+P*1.46,tt=w+.621*Ae(k),ot=Ae(gi*P)*(.128-.017*U);if(!(ot<.002)){r(W,q,tt,ot*2.24,ot*2.24,ot*1.34,N,0,1,.785);for(let vt of[-1,1])r(W+vt*ot*.75,q+ot*.92,tt,ot*1.43,ot*1.46,ot*1.33,vt<0?ve:N);e(W,q,tt,ot*6,ot*7,N,.52)}}}}function g(F,B,w,D=1,N=!1,U=0){if(D<.01)return;let P=l(F,B,w,U,D);P(0,-.237,0,.62,.078,.57,16764790),P(0,-.185,0,.36,.079,.34,11957569),P(0,-.08,0,.412,.26,.366,16773594),P(0,.077,0,.474,.142,.428,16492137),P(0,.18,0,.517,.079,.488,16775386),P(0,.227,0,.388,.044,.351,N?14986642:8272166),N||P(-.023,.261,.029,.179,.033,.112,16768417);for(let k of[0,.14])P(.283,k,0,.181,.069,.108,16773326);P(.366,.066,0,.067,.156,.111,ve),e(F,B+.15*D,w,1.47*D,1.39*D,16760706,.32)}function v(F,B,w,D,N=1,U=3569104,P=0){if(w<=.02||N<=.02)return;let k=l(F,0,B,D,N),W=w/N;if(W<.4){k(0,W/2,0,.92,W,.58,U);return}k(0,W*.5,0,.94,W,.578,fn),k(0,W-.057,0,.91,.121,.63,11430461),k(0,W+.023,0,.846,.098,.563,16761699);for(let q=0;q<(t?1:2);q++){let tt=(q+.5)*W/(t?1:2);k(0,tt,-P*.12,.826,W*(t?.71:.34),.654+.39*P,U),k(0,tt+.03,0,.388,.108,.72+.64*P,16764019),t||k(-.191,tt+.113,0,.185,.113,.688+.62*P,ve)}i.shadow(F,B,N*1.28,N*.98,.41)}function m(F,B,w,D,N=1){let U=l(F,B,w,D,N);U(0,0,0,.706,.59,.626,12875331),U(0,.242,0,.726,.143,.652,15576157),U(0,.016,0,.127,.629,.681,16768413),U(0,.019,0,.743,.628,.114,kt),U(-.194,.046,.326,.179,.171,.04,ve),U(.223,.341,-.154,.116,.062,.105,bn)}function p(F,B,w,D,N=3){if(w<=.01)return;let U=.873*w,P=l(F,0,B,0,1);i.shadow(F,B,2.74,1.44,.47),P(0,.126,0,2.04,.198,.988,Mn),P(0,U*.5,0,1.81,U,.784,12276262),P(0,U,0,2.09,.191,.95,16028477),P(-.625,U+.097,0,.576,.159,.837,ve),P(.47,U+.179,0,.739,.341,.849,fn),P(.47,U+.396,0,.646,.112,.821,kt),P(.124,U+.22,0,.31,.161,.67,4470090);for(let k=0;k<3;k++)P(.151+k*.286,U-.016,.511,.183,.143,.098,k<N?kt:fn,!0),k<N&&P(-.638,U+.202+.077*k,-.039*k,.616,.07,.661,ve);!t&&N>0&&e(F-.177,U+.47,B,1.84,1.73,16759145,.38+.075*Ae(D*7))}function x(F,B,w,D,N,U,P,k=.95){if(k<.02||N<.1||U<.1)return;let W=Math.atan2(D,w)-gi/2,q=N/8,tt=l(F,0,B,W,1,Math.min(1,k*1.12));for(let ot of[-1,1]){let vt=3.67*q*ot;tt(0,.187,vt,.94,.374,.63*q,Mn),tt(0,.437,vt,.777,.179,.695*q,kt),tt(-.08,.56*U,vt,.31,U*.82,.39*q,7559593),tt(-.14,U,vt,.617,.425,.544*q,4011877),tt(.16,U,vt,.12,.28,.352*q,Re,!0)}for(let ot of[-1,0,1]){let vt=ot===0,Tt=(vt?1.23:1.02)*U,Y=2.19*q*ot,Q=l(F,0,B,W,1,k*(vt?.88:.7)),nt=l(F,0,B,W,1,k*(vt?.63:.47)),wt=vt?-.26:.06;if(nt(wt,Tt*.555,Y,.22,Tt*.914,2.014*q,vt?11705087:9667310,!0,.405),Q(wt-.34*Tt,.994*Tt,Y,.51,.246,1.994*q,5523335),Q(wt-.34*Tt,Tt+.067,Y,.426,.203,1.43*q,vt?kt:11972607),Q(wt+.08,Tt*.56,Y,.36,.41,.58*q,vt?ve:Re,!0,.405),!t)for(let Et of[-1,1])Q(wt-.26*Tt,.984*Tt,Y+Et*.78*q,.418,.269,.187*q,ve,!0);n(F-Ae(W)*Y,.058,B+Di(W)*Y,2.89,2.56*q,P,.37*k,0,W)}e(F,U*.64,B,.66*N,U*1.57,P,.37*k)}function y(F,B,w,D,N,U,P,k=0){if(P<=.008)return;let W=Math.atan2(D,w);n(F,.055,B,4.31,N,U,.37*P,0,W);for(let q=-1;q<2;q++){let tt=N*.273*q,ot=F-D*tt,vt=B+w*tt,Tt=.7+.27*Ae(2.12*q+15*k);if(e(ot,1.14,vt,2.73,2.94,q===0?Re:U,P*.5*Tt),!(t&&q!==0))for(let Y=0;Y<3;Y++){let Q=(k*1.946+q*.21+Y*.347+10)%1,nt=(.126+.173*Q)*P,wt=l(ot,0,vt,W,1,P),Et=Ae(7*q+2*Y+.63*k)*.74;wt(Et,.3+1.55*Q,Y*.26-.29,nt,.91*nt,nt,Y%2?16764003:Re,!0,.37+Q*1.37)}}}function _(F,B,w,D,N,U=1){let P=l(F,B,w,D,U);P(0,.01,0,.66,.46,.617,fn),P(.18,.046,0,.49,.41,.579,N),P(.429,.036,0,.093,.316,.419,kt);for(let k of[-1,1])P(-.253,.307,k*.18,.149,.484,.137,16763474),P(-.371,.59,k*.18,.318,.139,.145,16437606);P(-.508,.59,0,.135,.148,.47,ve),P(.111,.263,0,.312,.114,.316,12252500)}function S(F,B,w,D){if(!(w<=0||w>=1))for(let N=0;N<(t?2:4);N++){let U=ne(w*1.28-.086*N),P=6.72*N+3.2*w+N*1.33,k=.105*Ae(gi*U),W=F+Di(P)*(.56+U*.47),q=B+Ae(P)*.69,tt=1.15+w*.91+.21*Ae(11*w+N*.71);r(W,tt,q,2*k,2*k,2*k,D,P),r(W+.76*k,tt+1.37*k,q,k,k*3.53,k,N%2?ve:kt),r(W+1.49*k,tt+2.94*k,q,1.81*k,k,k,D),e(W,tt,q,1.38,1.37,D,3.48*k)}}function M(F,B,w,D,N,U,P,k){if(N<.03)return;let W=ne(N);for(let q=0;q<(t?2:5);q++){let tt=(q*.379+k*2.44)%1,ot=P*.36*Ae(q*38+k*4),vt=F-D*ot-w*(.33+.45*tt),Tt=B+w*ot-D*(.33+.45*tt),Y=W*(.188-.142*tt);s(vt,.123+tt*(.31+.09*(q%5)),Tt,Y,Y*.82,Y*1.22,q%2?U:16767632,q+k,.84*(1-tt),tt*3)}e(F-.31*w,.42,B-.31*D,P*1.61,1.42,U,.28*W)}function T(F,B,w,D,N=1,U=0){if(!(D<.03))for(let P=0;P<(t?7:16);P++){let k=P%2*2-1,W=.29+P%5*.153,q=(P*.27+1.89*w)%1,tt=D*(1-q),ot=F+k*U*W-N*q*1.13,vt=B-k*N*W-U*q*1.13,Tt=.53+q*(.74+.14*(P%3)),Y=(.168+.417*q)*D;e(ot,Tt,vt,.81+.93*q,.77+.92*q,16759929,.35*tt),P%3===2?s(ot,Tt,vt,.146*tt,.182*tt,.132*tt,16757553,w+P):r(ot,Tt,vt,Y,Y*.96,.97*Y,P%3?16771788:16747849,w+.13*P,.81*tt,q)}}function L(F,B,w,D,N,U,P){if(U<.012)return;let k=l(F,0,B,w,1),W=t?8:15;for(let q=0;q<W;q++){let tt=(q+.5)/W-.5,ot=N*10.4+q*1.421,vt=D*tt,Tt=.33*Di(3.6*tt)-1.71*tt*tt+.162*Ae(ot),Y=D/W,Q=U*(.381+.35*Math.abs(Ae(ot))+.34*Math.abs(tt));k(Tt-.1,Q*.4,vt,.524,Q*.77,Y*1.09,1478566),k(Tt+.109,Q*.681,vt,.379,Q*.797,Y*1.16,q%2?P:3790277),k(Tt+.187,Q+.06,vt,.221,.17+.057*Ae(ot),Y*.92,12320754,!0);let nt=(q*3.119+N*1.786)%1,wt=.153*(1-nt)*U;t&&q%2||(k(Tt-.22+nt*.78,Q+.26+.48*Ae(nt*gi),vt+nt*tt,wt,wt*1.31,wt,q%2?ve:Re,!0,nt*3.7),t||k(Tt-.41,.099,vt,.442,.148,Y,3516333))}n(F,.054,B,2.91,D*1.4,P,.31*U,0,w),e(F,.56,B,3.04,2.15,10158061,.25*U)}function E(F,B,w,D,N=5696478){if(!(w<.01)){n(F,.049,B,D,2.71,N,.19*w);for(let U=0;U<(t?3:7);U++){let P=U*5.42,k=Di(P)*D*.34,W=(.28+.068*(U%5))*w;r(F+k,.045,B+.675*Ae(P),W,.028,W*1.1,U%3?N:Re,.08,.23*w)}}}function R(F,B,w,D=0){if(!(D>=1)){for(let N of[-1,1]){let U=D*N*.887,P=B+Ae(D*gi)*.51;s(F+.18*N+U,P,w,.356,.514,.26,16759871,0,1-D,-N*D),s(F+N*.229+U,P+.285,w,.13,.378,.145,ve,0,1-D,-N*D),s(F+N*.111+U,P+.476,w,.25,.126,.128,ve,0,1-D,-N*D)}r(F,B,w+.162,.12,.17,.063,Mn,0,1-D),e(F,B,w,1.58,1.68,D?dn:kt,.48*(1-D))}}function O(F,B,w,D,N){if(N<.03)return;let U=l(F,0,B,w,1);for(let P of[-1,0,1]){let k=P*D*.318,W=D*.327;if(U(0,.131,k,.62,.232,.79,Mn),U(0,.64*N,k,.238,1.08*N,W,16097317),U(0,.67*N,k,.268,.88*N,W*.914,16763986),U(0,1.161*N,k,.34,.132,W*.71,Mn),U(0,.776*N,k,.292,.451*N,.157,Mn),U(0,.389*N,k,.293,.139*N,.136,Mn),!t)for(let q of[-1,1])U(0,1.163*N,k+q*W*.314,.36,.119,.184,16774849)}}return{barrier:O,lock:R,seal:a,press:h,paper:o,receipt:c,bill:u,burst:f,drum:d,cup:g,cab:v,box:m,desk:p,scroll:x,slice:y,clasp:_,riff:S,accent:M,jet:T,wave:L,spill:E}}var{sin:Rr,cos:cx,PI:Yu}=Math;var qu=(i,t,e=.5)=>qt(fi(i.x,t.x,e),fi(i.z,t.z,e));function _c(i,t,e,n=1/60,s){let{p:r,t:o,active:a,recent:h,id:l,marks:c}=i,u=Ia(),f=o/ie,d=ne(1-(o-r.hit)/7),g=c.guard?.d||c.belt?.d||a?.d||r.d;u.x=r.x,u.z=r.z,u.y=.025,u.size=e;let v=Math.atan2(-g.x,-g.z),m=a?.moves?.83:.49,p=n===1/60?m:1-Math.pow(1-m,60*n);return t.angle=s??(t.angle===void 0?v:t.angle+ns(t.angle,v)*p),u.yaw=t.angle,Fu(u,t,l,f,h,c,i.gauge,r.stride,d,r.stun>o,i.atDesk()),r.liftUntil>o&&(u.y+=.83*Rr(Yu*ne((r.liftUntil-o)/14))),r.hp||(u.roll=.91,u.down=1.1),t.pose(u,f),u}function hx(i){let t=Oa(i,{half:12.03,depth:7.12,wide:!0}),e=new ke(new Ye,new Je,2e3);i.add(e),e.count=0,e.frustumCulled=!1;let n=new de,s=new It;function r(o,a,h,l,c,u,f,d=0){n.position.set(o,a,h),n.rotation.set(0,d,0),n.scale.set(l,c,u),n.updateMatrix();let g=e.count++;e.setMatrixAt(g,n.matrix),e.setColorAt(g,s.set(f))}for(let o of[-1,1]){r(0,-.637,o*9.62,34,.73,4.37,3033195);for(let a=-12;a<=12;a++)r(a*1.12,-.26,o*8.774,1.09,.14,2.41,a%3?4346994:3557734),r(a*1.12,-.17,o*9.72,.68,.046,.043,a%3?6716300:15253875);for(let a=-3;a<=3;a++){let h=a*1.89,l=o*13.716;r(l,.11,h,1.23,.54,1.76,fn),r(l,.39,h,1.14,.083,1.65,10783329);for(let c=0;c<8;c++){let u=l+.39*Rr(c*2.9+h),f=h+.66*cx(c*2.2),d=.24+(Rr(c*8.5-h)+1)*.22;r(u,.4+d*.5,f,.417,d,.48,c%2?2909795:3765357),r(u,.412+d,f,.37,.118,.376,c%2?4560496:8626268),c%4===0&&r(u,.534+d,f,.12,.14,.1,15436116)}}}return e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0,t}function vc(i,t){let{x:e,z:n,w:s,h:r}=t;if(i.shadow(e,n,s*1.25,r*1.28,.57),i.box(e,.68,n,s,1.36,r,2505042),i.box(e,1.36,n,s+.034,.13,r+.03,8688549),i.box(e,1.45,n,s*.92,.08,r*.92,fn),r>s)for(let o=0;o<7;o++)i.box(e,1.497,n+r*(o-3)*.128,.67*s,.06,r*.071,o%3===0?kt:7309217),i.glow(e-s*.514,.77,n+r*(o-3)*.128,.053,.37,r*.07,o%3===0?kt:fn);else for(let o=0;o<9;o++)i.box(e+s*(o-4)*.098,1.5,n,.065*s,.06,.66*r,o%4===0?kt:7309217),i.glow(e+s*(o-4)*.098,.87,n+r*.508,.068*s,.45,.04,o%4===0?kt:fn)}function ux(i,t){let e=t.extent||{w:11.8,h:6.8},{type:n,a:s,b:r,d:o,w:a,n:h,id:l,slot:c,target:u,reason:f,rec:d}=i,g=f?16752264:n==="friend"?9437148:10151679;if(d==="\u6536\u67DC"||d==="\u505C\u5370")return null;let v=r,m=2.74,p=2.74,x=0,y=2;switch(n){case"aa":case"pick":case"camp":case"friend":if(!u)return null;v=u,m=p=c===3&&l==="broadcaster"?a*1.08:3.52;break;case"place":m=p=a*1.12,y=3;break;case"pin":m=p=a;break;case"blink":case"dash":break;case"screen":case"block":m=n==="screen"?2.54:1.93,p=a*1.13,y=3,x=ee(o);break;case"project":v=Vt(s,o,3),m=8.33,p=9.11,y=3,x=ee(o);break;case"reel":x=ee(o),y=t.marks.screen?3:4,y===3?(v=s,m=2.58,p=a*1.14):(v=s,m=p=9.31);break;case"brace":v=s,y=4,m=p=h*2.25,x=ee(o);break;default:h>a*2.31?(v=Vt(s,o,Math.max(.1,lt(s,r)-.44)),m=p=Math.max(2.85,a*1.16)):(v=qu(s,r),m=lt(s,r)*1.14,p=a*1.14,y=3,x=ee(o))}if(n==="dir"&&(Math.abs(v.x)>e.w||Math.abs(v.z)>e.h)){let S=(M,T,L)=>T>L?(L-M)/(T-M):T<-L?(-L-M)/(T-M):1;v=qu(s,v,ne(Math.min(S(s.x,v.x,e.w),S(s.z,v.z,e.h))))}let _=f?.27:y===2?.46:.29;return{slot:c,id:l,style:y,valid:!f,x:v.x,z:v.z,width:m,depth:p,r:x,col:g,opacity:_}}var ss=new X,ka=new X;function fx(i,{id:t,gauge:e,p:n}){if(!e||!n.hp||!["stapler","guardian","mechanic"].includes(t))return null;let{model:s,cam:r,d:o,span:a,w:h,h:l}=i,c=a/h;ss.setFromMatrixColumn(r.matrixWorld,1),ka.setFromMatrixColumn(r.matrixWorld,2),s.root.updateMatrixWorld(!0);let u=-1/0;for(let M of i.parts){if(!M.visible)continue;M.geometry.boundingBox||M.geometry.computeBoundingBox();let{min:T,max:L}=M.geometry.boundingBox,E=M.matrixWorld.elements,R=D=>ss.x*E[D]+ss.y*E[D+1]+ss.z*E[D+2],O=R(0),F=R(4),B=R(8),w=R(12)+O*(O>0?L.x:T.x)+F*(F>0?L.y:T.y)+B*(B>0?L.z:T.z);u=Math.max(u,w)}let f=i.pixel(n,0),d=f.y-(u-ss.x*n.x-ss.z*n.z)/c,g=Math.max(2.6,.097/c),v=Math.max(3,.083/c),m=2.65*g,p=(e-1)*m*.5,x=d-v-1.5*g;if(x<1.5*g+1||x>=l||f.x<p+g||f.x>h-p-g)return null;let y=i.pixel(n,1.8),_=i.toWorld;_.set(n.x,1.8,n.z).addScaledVector(ss,(y.y-x)*c).addScaledVector(ka,1.55);let S=g*c;for(let M=0;M<e;M++){let T=_.x+(M*m-p)*c;o.glow(T,_.y,_.z,2*S,1.58*S,1.6*S,Mn),o.glow(T,_.y+ka.y*S*.54,_.z+ka.z*S*.54,1.51*S,1.27*S,1.27*S,e===3?16771219:kt)}return{count:e,x:f.x,y:x,head:d,r:g,step:m}}var za=class{constructor(t){this.canvas=t;let e=this.renderer=new Ns({canvas:t,alpha:!1,antialias:!0,powerPreference:"low-power"});e.setClearColor(2177365),e.outputColorSpace=De,e.shadowMap.type=Yi;let n=this.scene=new oi,s=this.sun=Fa(n);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-14,right:14,top:11,bottom:-11,near:.17,far:43}),s.shadow.normalBias=.023,s.shadow.bias=-34e-5,s.shadow.radius=1.99,s.shadow.intensity=.58,s.shadow.camera.updateProjectionMatrix(),this.cam=new In(-11,11,6,-6,.1,95),this.yard=hx(n),this.d=ba(n),this.toWorld=new X,this.seq=0}async load(t,e,n=1){let s=++this.seq,[r,o]=await Promise.all([Bs(t,e),Ua(t)]);if(s!==this.seq){for(let a of o)a?.free();return!1}for(let a of this.crew||[])a?.free();this.crew=o;for(let a of o)a&&this.scene.add(a.root);return this.fx=Ba(this.d,e),this.d.cheap=e,this.reduced=e,this.tint=Number.parseInt(globalThis.O99_ROSTER.heroes[t].color.slice(1),16),this.model&&this.scene.remove(this.model.root),this.parts=[],r.root.traverse(a=>{a.isMesh&&this.parts.push(a)}),this.model=r,this.scene.add(r.root),this.renderer.shadowMap.enabled=!e,this.yard.update(t,e),this.scale=n,this.resize(),!0}resize(){let{canvas:t,renderer:e,reduced:n}=this,s=this.w=t.clientWidth||820,r=this.h=t.clientHeight||486;this.aspect=s/r;let o=(n?1080:2080)/Math.max(s,r),a=Math.min(o,window.devicePixelRatio||1,n?1:1.8)*(this.scale||1);e.setPixelRatio(Math.max(.5,a)),e.setSize(s,r,!1)}lens(t,e=!1,n=null){let{p:s}=t,r=this.aspect,o=this.cam,a=this.zoom==="far"?Math.max(25.5,r*12.5):this.zoom==="near"?Math.max(12.6,Math.min(18.6,r*12.2),r*7.19):Math.max(r<1&&t.id==="barista"?17.7:15.2,Math.min(24,r*15.36),r*8.56),h=r<1.38?18.1:r>2.7?15.87:17.3,l=r<1.38?11.52:13.4,c=h/Math.hypot(h,l),u=Math.max(0,12.9-a*.5),f=r<1.29?Math.min(t.id==="barista"?5.32:3.12,Math.max(-3.12,-s.x*(t.id==="barista"?.92:.73))):0,d=Ln(s.x+f,-u,u),g=Math.max(0,7.69-a/(2*r*.829)),v=Ln(s.z*.76,-g,g),m=a;if(n){let y=Math.min(1.7,Math.max(n.width,n.depth)*.39),_=Math.min(s.x-1.39,n.x-y),S=Math.max(s.x+1.39,n.x+y),M=Math.min(s.z-2.18,n.z-.79*y),T=Math.max(s.z+1.29,n.z+y+.42);m=Math.max(a,S-_,(T-M)*c*r);let L=m*.5,E=L/(r*c);d=Ln(d,S-L,_+L),v=Ln(v,T-E,M+E)}this.lockCamera&&!e&&this.span&&(d=this.cx,v=this.cz,m=this.span),(e||this.cx===void 0)&&(this.cx=d,this.cz=v,this.span=m);let p=n?.39:.22;this.cx=fi(this.cx,d,p),this.cz=fi(this.cz,v,n?p:.24);let x=Math.abs(m-this.span)<.003?m:fi(this.span,m,p);o.left=-x/2,o.right=x/2,o.top=x/2/r,o.bottom=-o.top,o.position.set(this.cx,.83+h,this.cz+l),o.lookAt(this.cx,.83,this.cz),o.updateProjectionMatrix(),o.updateMatrixWorld(!0),this.span=x,this.height=x/r,this.cos=h/Math.hypot(h,l)}ground(t,e){let n=this.canvas.getBoundingClientRect(),s=(t-n.left)/n.width*2-1,r=1-2*(e-n.top)/n.height,o=this.toWorld.set(s,r,0).unproject(this.cam),a=this.cam.getWorldDirection(new X);return qt(o.x-a.x*o.y/a.y,o.z-a.z*o.y/a.y)}pixel(t,e){let n=this.toWorld.set(t.x,e,t.z).project(this.cam);return{x:(n.x+1)*this.w/2,y:(1-n.y)*this.h/2}}draw(t,e=null,n=!1){if(!this.model||this.model.id!==t.id)return;let{d:s,cam:r,renderer:o,scene:a,model:h,fx:l,tint:c,reduced:u}=this,{p:f,t:d}=t;this.held=e?ux(e,t):null,(n||!this.trackAim)&&(this.focus=null);let g=t.recent;if(this.trackAim&&this.held)this.focus={light:this.held,t:t.t};else if(this.focus){let{light:x,t:y}=this.focus;(!g||g.slot!==x.slot||g.start<y||t.t>g.until+9)&&(this.focus=null)}this.lens(t,n,this.focus?.light),s.starts();let v=d/ie,m=ne(1-(d-f.hit)/9);for(let x of t.walls)vc(s,x);if(!u)for(let x of[-1,1]){for(let y of[-1,1])s.shadow(11.1*x,6.31*y,4.24,2.93,.18),s.halo(12.19*x,2.12,4.43*y,1.72,1.76,kt,.49);s.halo(3.741*x,2.12,-7.61,1.61,1.61,kt,.44)}let p=_c(t,h,t.id==="guardian"?.855:t.id==="custodian"?.91:.944);if(s.shadow(f.x,f.z,2.11,1.38,.51-p.y*.2),t.goal&&s.floor(t.goal.x,.051,t.goal.z,1.76,1.66,Re,.32),m>.02&&s.halo(f.x,1.31,f.z,4,3.31,bn,.31*m),f.motion){let x=f.motion;l.accent(f.x,f.z,x.d.x,x.d.z,2.69,c,1.4,v),(x.kind==="slide"||x.kind==="recoil")&&l.jet(f.x,f.z,v,.72,x.d.x,x.d.z)}for(let x of t.everyone.slice(1)){let y=this.crew[x.id-1];if(y&&(y.root.visible=x.hp>0||d-x.died<=14),!x.hp&&d-x.died>14)continue;let _=x.hp>0?0:ne((d-x.died)/14),S=ne(1-(d-x.hit)/8);if(x.kind==="camp"){let M=1-_*.74,T=S>.48?ve:16768658;s.shadow(x.x,x.z,1.76,1.24,.58);for(let L=0;L<7;L++){let E=x.x+Rr(27*L)*.084,R=(.12+L*.19)*M;s.box(E,R,x.z,1.334,.186*M,1.01,L%2?10773047:T,.071*Rr(L*4)),s.glow(E,R,x.z+.52,.944,.065*M,.043,L%2?kt:15639909)}s.box(x.x,1.236*M,x.z,.22,.46*M,1.125,8475193),s.glow(x.x,1.61*M,x.z,1.66,.19,.14,Mn),s.glow(x.x-.73*(1-x.hp/x.max),1.623*M,x.z+.067,1.46*(x.hp/x.max),.12,.12,kt)}else gc(s,t,x,y,u);if(x.root>d)for(let M=0;M<7;M++){let T=Vt(x,Li(M*Yu/3.5),.78);s.glow(T.x,.38,T.z,.189,.77,.243,M%2?kt:Re,M*.41,.71)}x.motion&&!x.motion.forced&&l.accent(x.x,x.z,x.motion.d.x,x.motion.d.z,1.36,bn,1.1,v)}if(Ea(s,t,l,c),t.active&&Ca(s,t,t.active,l,c),this.held){let{x,z:y,width:_,depth:S,col:M,opacity:T,style:L,r:E}=this.held;s.floor(x,.061,y,_,S,M,T,L,E)}for(let x of t.aura)Aa(s,l,x,d,c,u);this.resource=fx(this,t),s.finish(),o.render(a,r)}info(){let t=this.renderer.info,e=this.held?{light:this.pixel(this.held,.061),width:this.w,height:this.h}:null;return{id:this.model?.id,resource:this.resource??null,held:this.held??null,frame:e,cast:this.crew?.map(n=>n?.id||"camp"),mode:this.reduced?"light":"studio",width:this.canvas.width,height:this.canvas.height,triangles:t.render.triangles,calls:t.render.calls,memory:t.memory.geometries}}};var yc={printer:[[1,15],[2,15],[3,31]],lecturer:[[1,16],[2,15],[3,55]],stapler:[[1,12],[0,27],[0,27],[0,19],[3,52],[2,18]],archer:[[1,10],[0,12],[2,18],[3,54]],courier:[[1,17],[0,9],[2,9],[3,22],[1,12]],mechanic:[[0,30],[0,30],[0,11],[2,16],[3,22],[2,14]],barista:[[1,16],[2,14],[3,66]],broadcaster:[[1,49],[2,9],[3,58]],guardian:[[2,48],[1,18],[3,41]],custodian:[[1,55],[2,43],[3,54]]};var zs=5.6,bc=5.31,Sc=.15,Va={},Mc=new Map,Zu=new WeakMap,wc={};for(let[i,t]of Object.entries(yc)){let e=0,n=t.map(([l,c])=>{let u={at:e,key:l};return e+=c,u}),s=Va[i]=e+30,r=l=>Sc+bc*l/s,o=n.find(l=>l.key===3)?.at||e,a=[0,1,2,3].map(l=>r(n.find(c=>c.key===l)?.at??Math.max(0,o-8))),h=n.filter(l=>l.key);wc[i]=[a,[r(i==="mechanic"?40:i==="stapler"?20:h[1].at),r(i==="courier"?n.at(-1).at:o)],r(o+(i==="guardian"?25:i==="printer"?22:20)),r(o+26)]}function dx(i,t,e){let{id:n,foes:s,allies:r,p:o}=i;if(n==="archer"&&t===3)return qt(o.x-4,o.z+4);if(n==="mechanic"&&t===2&&e<90)return qt(o.x-4,o.z+1);if(n==="broadcaster"){if(t===2)return{target:o.id};if(t===3)return"save"}if(n==="guardian"&&t===3)return qt(o.x-4,o.z);if(n==="custodian"&&t===2)return qt(o.x,o.z+3);if(n==="barista"&&t===3)for(let a of r.slice(2))a.goal=qt(8,4);return n==="courier"&&t===1&&e>20&&i.lock(o,"root",1),n==="stapler"&&t===3?qt(o.x+5,o.z-3):(n==="lecturer"&&t===3&&i.after(.36,()=>i.lock(o,"stun",.8)),n==="printer"&&t===2&&(s[0].goal=qt(9.55,0)),n==="printer"&&t===3?"delay":null)}function Ju(i,t,e){let n=new ks(i,{assist:!0,emit:h=>e?.push([Sc+h.t*bc/Va[i],h.name,h.volume,h.pitch])}),s=yc[i],r={sim:n,model:{pose(){}},frame:-1,bad:t},o=0,a=0;return r.advance=h=>{for(;r.frame<h;){if(r.frame>=0&&!n.ended){if(t){for(let c of n.everyone)c.goal&&n.canWalk(c)&&lt(c,c.goal)>.04&&n.walk(c,we(c,c.goal),c.stats.speed);i==="lecturer"&&!n.marks.show&&(n.dir=qt(0,0))}n.advance()}let l=++r.frame;if(o===l&&a<s.length){let[c,u]=s[a++],f=t?dx(n,c,l):null;f==="delay"?n.after(.53,()=>n.request(c)):f!=="save"&&n.request(c,f),o+=u}}},r}function $u(i,t=!1){let e=i+(t?"!":"");if(!Mc.has(e)){let n=[];Ju(i,t,n).advance(Va[i]),Mc.set(e,n)}return Mc.get(e)}function Ku(i,t,e,n,s=!1){let r=Va[i],o=Math.min(r,Math.max(0,Math.floor((e-Sc)*r/bc))),a=Zu.get(t);(!a||a.sim.id!==i||a.bad!==n||a.frame>o)&&(a=Ju(i,n),Zu.set(t,a)),a.advance(o);let{sim:h,model:l}=a,{p:c}=h,u=parseInt(h.h.color.slice(1),16),f=Ba(t,!!t.cheap),d=_c(h,l,s?1:i==="guardian"?.85:.93);if(d.clock=h.t/ie,t.drill=h,t.company){for(let g of t.company)g&&(g.root.visible=!1);if(!s)for(let g of h.everyone.slice(1))Gu(t,h,g,t.company[g.id-1],t.cheap)}if(!s){t.shadow(c.x,c.z,2.2,1.58,.43);for(let g of h.walls)vc(t,g);Ea(t,h,f,u),h.active&&Ca(t,h,h.active,f,u);for(let g of h.aura)Aa(t,f,g,h.t,u,t.cheap)}return d}var px=new Set(["printer","lecturer","archer","stapler","barista","broadcaster"]),ju=/^(Head|Face|Torso|Knee[LR]|Leg[LR]|Arm[LR]|Forearm[LR])$/,mx=new ur({color:15458773,roughness:.76,metalness:0}),gx=new nn({color:1319481}),Qu=new It(2502987),xx=new It(14477045),tf=new It,_x=new It,Tc={},vx=i=>["portrait","face","clay","bones"].includes(i),Ui=new X;function ef(i,{kind:t="face",turn:e=.58,look:n=.078,zoom:s=1,at:r=.185,flat:o=!1,actor:a,alternate:h}={}){let{renderer:l,id:c}=i,u=a??i.main,f=t==="portrait"||t==="clay",d=t==="shape"||t==="ink",g=vx(t),v=t==="bones"&&px.has(c),m=t==="clay"||v,p=u.root;if(Tc[c]||(Tc[c]=new It(O99_ROSTER.heroes[c].color)),!i.portrait){let P=new oi,k=new In(-1,1,1,-1,.1,50),W=new zn(16772571,2.53),q=new qi(16774897,12365795,1.42),tt=new zn(12180735,1.65),ot=new zn(16772055,.77);W.position.set(-3.7,5.4,5.1),tt.position.set(2.4,3,-5),ot.position.set(1,.2,6),W.castShadow=!0,W.shadow.mapSize.set(1024,1024),Object.assign(W.shadow.camera,{left:-2.8,right:2.8,top:4,bottom:-1,near:.02,far:16}),W.shadow.camera.updateProjectionMatrix(),W.shadow.normalBias=.0018,W.shadow.bias=-95e-6,W.shadow.intensity=.51,W.shadow.radius=1.2,P.add(W,q,tt,ot),i.portrait={set:P,camera:k,sun:W,fill:q,edge:tt,bounce:ot}}let{set:x,camera:y,sun:_,fill:S,bounce:M,edge:T}=i.portrait,L=p.getObjectByName("Head").parent,E=[],R=p.getObjectByName("Face"),O=!!R,F=R?.geometry,B=t==="ink",w=Tc[c],D=o?0:r,N=p.parent,U={flat:o||g,x:0,y:0,z:0,yaw:Math.PI+e,size:1,look:0,lean:0,twist:0,roll:0,down:0,knee:0,run:0,left:.36,right:.43,spread:.13,lTurn:0,rTurn:0,lBend:.07,rBend:.02,prop:0,toolRoll:0,pan:0,lift:0,reach:0,fire:0,fill:0,clean:0,boost:0,open:0,plow:0};x.add(p);try{h&&R&&(R.geometry=h),u.pose(U,D),(g||o)&&(L.rotation.set(0,0,0),L.parent.parent.rotation.set(0,0,0)),p.updateMatrixWorld(!0);let P=[];p.traverse(nt=>{nt.isMesh&&P.push(nt)});for(let nt of P){let wt=nt.name;E.push([nt,nt.visible]),v?nt.visible=wt==="Face"||!O&&wt==="Head":g?nt.visible=["Head","Face","Headset","Signal","Writ","Orrery"].includes(wt)||f&&ju.test(wt):d&&(nt.visible=ju.test(wt))}L.getWorldPosition(Ui);let k=Ui.clone();if(g){let nt=v?-.087:f?-.046:-.023;Ui.copy(new X(0,v?-.016:f?-.075:.012,nt).applyMatrix4(L.matrixWorld))}else Ui.set(0,1.45,0);let W=(g?v?.965:f?1.326:1.235:3.19)/s,q=i.aspect,tt=g?W*Math.max(1,.94/q):Math.max(W,2.53/q/s),ot=tt*q;y.left=-ot/2,y.right=ot/2,y.top=tt/2,y.bottom=-tt/2,y.position.set(Ui.x,Ui.y+Math.sin(n)*10,Ui.z+Math.cos(n)*10),y.lookAt(Ui),y.updateProjectionMatrix(),y.updateMatrixWorld(!0);let vt=m||B;x.overrideMaterial=B?gx:m?mx:null,tf.copy(Qu).lerp(w,.135),x.background=_x.copy(B?xx:vt?Qu:tf),S.intensity=m?.7:1.57,M.intensity=m?.21:.65,_.position.set(m?-5.2:-4.1,m?6.75:5.5,m?3:5.4),_.intensity=m?3.27:2.45,T.intensity=m?1.32:1.78;let Tt=_.shadow.camera;Tt.top=g?3.65:4.7,Tt.bottom=g?-.65:-1.2,Tt.updateProjectionMatrix(),l.render(x,y);let Y=l.info;return{id:c,kind:t,turn:e,zoom:s,span:tt,pivot:k.toArray(),hasFace:O,tier:u.light?"light":"studio",objects:P.filter(nt=>nt.visible).map(nt=>nt.name),triangles:Y.render.triangles}}finally{for(let[P,k]of E)P.visible=k;h&&R&&(R.geometry=F),N.add(p)}}function nf(i){let t=new Qe;t.visible=!1,i.add(t);let e=new It(15228798),n=(m,p,x,y,_)=>{let S=new Ue(m,p);return S.position.set(x,y,_),t.add(S),S},s=new ke(new Ye,new Je,100);s.count=0,s.receiveShadow=!0,t.add(s);let r=new de,o=new It;function a(m,p,x,y,_,S,M){r.position.set(m,p,x),r.scale.set(y,_,S),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(M))}for(let m=-9;m<10;m++){let p=Math.abs(m),x=p<5?4.32:p<7?3.84:p===7?3.36:p===8?2.88:1.92;if(a(0,-.246,m*.24,x,.286,.24,1320514),a(0,-.059,m*.24,x,.108,.24,p<8?5466246:4347770),[1,2,5,7].includes(p))for(let y of[-1,1])a(y*(x*.5-.02),-.192,m*.24,.1,.121,.17,16434032);if(p===9)for(let y of[-1,1])a(.706*y,-.208,m*.248,.247,.122,.141,16562006)}a(0,-.219,2.28,.64,.26,.131,2572896);for(let m of[-1,0,1])a(m*.139,-.19,2.357,.089,.086,.042,m?12482887:16768403);let h=new Ze({uniforms:{accent:{value:e}},vertexShader:`varying vec2 coords;
 void main(){ coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 coords;uniform vec3 accent;
 void main(){
  vec2 p=coords-.5;
  float ring=length(p*vec2(1.,.86));
  vec3 color=mix(vec3(.021,.049,.138),vec3(.043,.145,.323),(1.-smoothstep(-.07,.12,p.y)));
  color+=accent*(.31*exp(-48.*ring*ring)+.032);
  color=mix(color,vec3(.008,.018,.062),smoothstep(.17,.4,ring));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`});n(new li(24,24),h,0,-2.08,-13);let l=new ke(new Ye,new nn({toneMapped:!1}),1100);l.count=0,l.frustumCulled=!1,t.add(l);let c=4214,u=()=>((c=c*16807%2147483647)-1)/2147483646,f=new de,d=new It;function g(m,p,x,y,_,S,M){f.position.set(m,p,x),f.scale.set(y,_,S),f.updateMatrix(),l.setMatrixAt(l.count,f.matrix),l.setColorAt(l.count++,d.set(M))}for(let m of[-1,1])for(let p=0;p<2;p++){let x=p===0?.26:.73;for(let y=0;y<9;y++){let _=.44+u()*.61,S=-7.6+4.4*p,M=Math.min(1.8,(x-.47)*.41)+u()*1.05-.27+p*.07+S*.369,T=p===0?2570853:1518158;g(m*(x+_*.5),M-2.95,S,_,5.9,.36,T),g(m*(x+_*.5),M+.056,S,_*.74,.12,.34,T),u()<.41&&(g(m*(x+_*.43),M+.24,S,.038,.41,.07,T),g(m*(x+_*.43),M+.44,S,.05,.062,.063,16758371));for(let L=0;L<8;L++)for(let E=0;E<3;E++){if(u()<.38)continue;let R=u()>.91?12818808:p===0?5466515:3624563;g(m*(x+_*(.224+.274*E)),M-.14-L*.195,S+.192,_*.105,.086,.036,R)}x+=_+.08}}if(l.count>1100)throw Error("City capacity");function v(m,p,x,y){let{x:_,z:S}=p;t.visible=!0,t.position.set(_,0,S),e.set(globalThis.O99_ROSTER.heroes[m].color);let M=e.getHex();x.shadow(_,S,2.45,1.54,Math.max(.19,.65-p.y*.42)),x.halo(_,1.02,S-1.82,7.51,6.62,M,.195),x.halo(_,1.36,S-1.93,4.43,4.05,Re,.13);for(let T=0;T<(x.cheap?7:16);T++){let L=T%2===0?-1:1,E=T*9.374+.163*y,R=(y*.087+T*.307)%1,O=R*4.39-1.21,F=.041+.043*(T%3),B=_+L*(1.77+T%9*.29+.166*Math.sin(E)),w=S-1.19-.56*Math.cos(E),D=(.57+.37*Math.sin(3.37*y+T))*Math.sin(Math.PI*R);x.glow(B,O,w,F*.73,F*.73,.044,T%2===0?M:kt,E,D,E+.17*y),x.halo(B,O,w,F*6.4,F*6.4,T%3===0?kt:M,D,T%3===0?1:0,E)}}return{stage:t,position:v}}var Ec=class{constructor(t,e={}){this.canvas=t,this.hooks=e;let n=this.renderer=new Ns({canvas:t,alpha:!1,antialias:!0,powerPreference:"low-power",preserveDrawingBuffer:!1});n.setClearColor(1516859),n.outputColorSpace=De;let s=this.scene=new oi,r=this.camera=new In(-7,7,4,-4,.1,100),o=Fa(s);this.sun=o,o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-8.8,right:8.8,top:7.8,bottom:-7.8,near:.14,far:34}),o.shadow.normalBias=.018,o.shadow.bias=-32e-5,o.shadow.radius=2.05,o.shadow.intensity=.59,o.shadow.camera.updateProjectionMatrix(),n.shadowMap.type=Yi,this.garden=Oa(s),this.gallery=nf(s),this.paint=ba(s),this.time=0,this.length=zs,this.gen=0,this.bad=!1,this.mode="play",this.paused=!0,this.reduced=!1,this.last=0,this.onResize=new ResizeObserver(()=>{this.resize(),this.render()}),this.onResize.observe(t),this.loop=this.loop.bind(this),this.visibility=new IntersectionObserver(a=>{this.inView=a[0].isIntersecting,this.inView||e.onAway?.(),this.plan()},{threshold:0}),this.inView=!0,this.visibility.observe(t),document.addEventListener("visibilitychange",()=>this.plan())}resize(){let t=this.canvas.clientWidth||800,e=this.canvas.clientHeight||450,n=this.reduced?1:Math.min(1.75,window.devicePixelRatio||1,1600/t);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.aspect=t/e}plan(){this.raf&&cancelAnimationFrame(this.raf),this.raf=null,this.last=0,!this.paused&&!document.hidden&&this.inView&&this.main&&(this.raf=requestAnimationFrame(this.loop))}async choose(t,e=!1,n=!0,s=0){let r=++this.gen;this.paused=!0,this.plan(),this.loaded=!1;let[o,a]=await Promise.all([Bs(t,this.reduced),Ua(t)]);if(r!==this.gen){for(let h of a)h?.free();return!1}for(let h of this.cast||[])h?.free();this.cast=a;for(let h of a)h&&this.scene.add(h.root);return this.main&&this.scene.remove(this.main.root),this.main=o,this.scene.add(o.root),this.renderer.shadowMap.enabled=!this.reduced,this.id=t,this.bad=e,this.time=s,this.paused=!n,this.loaded=!0,this.resize(),this.render(),this.plan(),!0}seek(t,e=!1){this.time=Math.max(0,Math.min(zs,t)),this.paused=!e,this.render(),this.plan()}loop(t){let e=this.reduced?41.666666666666664:27.77777777777778;(!this.last||t-this.last>=e-.7)&&(this.last&&(this.time+=Math.min(.12,(t-this.last)/1e3)*(this.slow?.5:1)),this.last=t,this.time>=zs+.47&&(this.time=0),this.render()),this.raf=requestAnimationFrame(this.loop)}render(){if(!this.main)return;let t=this.paint,e=Math.min(this.time,zs),n=this.mode==="close",s=this.mode==="top";if(this.garden.update(this.id,this.reduced,n),t.cheap=this.reduced,t.starts(),!n)for(let l of[-1,1]){for(let c of[-1,1])t.shadow(l*6.31,c*4.47,3.62,2.36,.17),this.reduced||t.floor(l*6.71,.038,c*3.4,1.84,2.63,16759122,.135);if(t.halo(l*2.129,2.109,-5.85,1.574,1.47,16758612,.59),!this.reduced)for(let c=0;c<8;c++){let u=(e*.167+c*.216)%1,f=6.35-2.72*u-.26*Math.cos(6*u+c);t.glow(l*f,.06+(.51+.12*(c%4))*(1-u),c%2===0?-4.33-.21*Math.cos(e+c):4.64+.26*Math.cos(e+c),.139,.051,.071,c%3===0?16755804:9749611,1.45*u+c,.73*Math.sin(Math.PI*u),1.32*e+c)}}t.company=this.cast;let r=Ku(this.id,t,e,this.bad,n);this.garden.group.visible=!n,this.gallery.stage.visible=n,n&&(t.starts(),this.gallery.position(this.id,r,t,e)),t.finish(),n&&(r.yaw+=this.spin??-.43),this.main.pose(r,r.clock);let o=this.camera,a=n?{x:r.x,y:r.y+1.53,z:r.z}:{x:0,y:.962,z:0},h=n?Math.max(5.6,this.aspect*4.44):Math.max(16.85,this.aspect*(s?11.24:9.32));o.left=-h/2,o.right=h/2,o.top=h/2/this.aspect,o.bottom=-o.top,o.position.set(a.x,a.y+(n?7.02:s?23:12.31),a.z+(n?19:s?8:16.4)),o.lookAt(a.x,a.y,a.z),o.updateProjectionMatrix(),this.renderer.render(this.scene,o),this.hooks.onFrame?.(e,this.paused)}inspect(){let t=this.renderer.info;return{id:this.id,bad:this.bad,ready:this.loaded,seconds:this.time,paused:this.paused,view:this.mode,tier:this.main?.light?"light":"studio",geometries:t.memory.geometries,triangles:t.render.triangles,calls:t.render.calls}}};globalThis.O99={Theatre:Ec,cuts:wc,length:zs,cueTrack:$u,Rooftop:za,Drill:ks,drills:dc,ticks:xt,HZ:ie,study:ef};})();
