(()=>{var Nu=Object.defineProperty;var Fu=(i,t,e)=>t in i?Nu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ul=(i,t,e)=>Fu(i,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var kl=0,fc=1,Vl=2;var Wi=1,Hl=2,Hn=3,Qn=0,Ke=1,Mn=2,ai=0,ti=1,mr=2,dc=3,pc=4,Gl=5,bi=100,Wl=101,Xl=102,ql=103,Yl=104,Zl=200,Jl=201,$l=202,Kl=203,Kr=204,jr=205,jl=206,Ql=207,th=208,eh=209,nh=210,ih=211,sh=212,rh=213,oh=214,Mo=0,bo=1,So=2,zi=3,wo=4,To=5,Eo=6,Ao=7,Co=0,ah=1,ch=2,ci=0,lh=1,hh=2,uh=3,fh=4,dh=5,ph=6,mh=7,ic="attached",gh="detached",mc=300,Xi=301,qi=302,Ro=303,Io=304,gr=306,Qr=1e3,Mi=1001,to=1002,nn=1003,xh=1004;var xr=1005;var fn=1006,Po=1007;var Ti=1008,gc=1008,Dn=1009,xc=1010,_c=1011,Es=1012,Lo=1013,Ei=1014,bn=1015,As=1016,Do=1017,Uo=1018,Cs=1020,vc=35902,yc=35899,Mc=1021,bc=1022,mn=1023,vs=1026,Rs=1027,No=1028,Fo=1029,Sc=1030,Oo=1031;var Bo=1033,_r=33776,vr=33777,yr=33778,Mr=33779,zo=35840,ko=35841,Vo=35842,Ho=35843,Go=36196,Wo=37492,Xo=37496,qo=37808,Yo=37809,Zo=37810,Jo=37811,$o=37812,Ko=37813,jo=37814,Qo=37815,ta=37816,ea=37817,na=37818,ia=37819,sa=37820,ra=37821,oa=36492,aa=36494,ca=36495,la=36283,ha=36284,ua=36285,fa=36286;var $s=2300,eo=2301,$r=2302,sc=2400,rc=2401,oc=2402;var _h=3200,vh=3201;var da=0,yh=1,li="",Ne="srgb",ki="srgb-linear",Ks="linear",pe="srgb";var Bi=7680;var ac=519,Mh=512,bh=513,Sh=514,wc=515,wh=516,Th=517,Eh=518,Ah=519,cc=35044,Ai=35048;var Tc="300 es",In=2e3,js=2001;var ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fl=1234567,Zs=Math.PI/180,ys=180/Math.PI;function Yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Ec(i,t){return(i%t+t)%t}function Ou(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Bu(i,t,e){return i!==t?(e-i)/(t-i):0}function Js(i,t,e){return(1-e)*i+e*t}function zu(i,t,e,n){return Js(i,t,1-Math.exp(-e*n))}function ku(i,t=1){return t-Math.abs(Ec(i,t*2)-t)}function Vu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Hu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wu(i,t){return i+Math.random()*(t-i)}function Xu(i){return i*(.5-Math.random())}function qu(i){i!==void 0&&(fl=i);let t=fl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yu(i){return i*Zs}function Zu(i){return i*ys}function Ju(i){return(i&i-1)===0&&i!==0}function $u(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ku(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ju(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*h,a*c);break;case"YZY":i.set(l*h,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*h,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ac={DEG2RAD:Zs,RAD2DEG:ys,generateUUID:Yi,clamp:ne,euclideanModulo:Ec,mapLinear:Ou,inverseLerp:Bu,lerp:Js,damp:zu,pingpong:ku,smoothstep:Vu,smootherstep:Hu,randInt:Gu,randFloat:Wu,randFloatSpread:Xu,seededRandom:qu,degToRad:Yu,radToDeg:Zu,isPowerOfTwo:Ju,ceilPowerOfTwo:$u,floorPowerOfTwo:Ku,setQuaternionFromProperEuler:ju,normalize:Ye,denormalize:xs},ce=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(f!==_||l!==h||c!==d||u!==g){let m=1-a,p=l*h+c*d+u*g+f*_,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,p*v);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let x=a*v;if(l=l*m+h*x,c=c*m+d*x,u=u*m+g*x,f=f*m+_*x,m===1-a){let b=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=b,c*=b,u*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*d-c*h,t[e+1]=l*g+u*h+c*f-a*d,t[e+2]=c*g+u*d+a*h-l*f,t[e+3]=u*g-a*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Da.copy(this).projectOnVector(t),this.sub(Da)}reflect(t){return this.sub(Da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new Z,dl=new ni,Jt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],y=s[4],x=s[7],b=s[2],M=s[5],R=s[8];return r[0]=o*_+a*v+l*b,r[3]=o*m+a*y+l*M,r[6]=o*p+a*x+l*R,r[1]=c*_+u*v+f*b,r[4]=c*m+u*y+f*M,r[7]=c*p+u*x+f*R,r[2]=h*_+d*v+g*b,r[5]=h*m+d*y+g*M,r[8]=h*p+d*x+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,g=e*f+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=h*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ua=new Jt;function Cc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ch(){let i=Qs("canvas");return i.style.display="block",i}var pl={};function Ms(i){i in pl||(pl[i]=!0,console.warn(i))}function Rh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ml=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){let i={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ki]:{primaries:t,whitePoint:n,transfer:Ks,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}var ae=Qu();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,no=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ss===void 0&&(ss=Qs("canvas")),ss.width=t.width,ss.height=t.height;let s=ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tf=0,bs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?no.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ef=0,Fa=new Z,sn=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=fn,o=Ti,a=mn,l=Dn,c=i.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Yi(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fa).x}get height(){return this.source.getSize(Fa).y}get depth(){return this.source.getSize(Fa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qr:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qr:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=mc;sn.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(d+1)/2,b=(p+1)/2,M=(u+h)/4,R=(f+_)/4,O=(g+m)/4;return y>x&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=R/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=O/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=R/r,s=O/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new sn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},tr=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(t.matrixWorld),this.union(Ir)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Pr.subVectors(this.max,Hs),rs.subVectors(t.a,Hs),os.subVectors(t.b,Hs),as.subVectors(t.c,Hs),pi.subVectors(os,rs),mi.subVectors(as,os),Ui.subVectors(rs,as);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ui.z,Ui.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ui.z,0,-Ui.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ui.y,Ui.x,0];return!Oa(e,rs,os,as,Pr)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,rs,os,as,Pr))?!1:(Lr.crossVectors(pi,mi),e=[Lr.x,Lr.y,Lr.z],Oa(e,rs,os,as,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],An=new Z,Ir=new Pn,rs=new Z,os=new Z,as=new Z,pi=new Z,mi=new Z,Ui=new Z,Hs=new Z,Pr=new Z,Lr=new Z,Ni=new Z;function Oa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ni.fromArray(i,r);let a=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=t.dot(Ni),c=e.dot(Ni),u=n.dot(Ni);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var nf=new Pn,Gs=new Z,Ba=new Z,kn=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(Ba)),this.expandByPoint(Gs.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zn=new Z,za=new Z,Dr=new Z,gi=new Z,ka=new Z,Ur=new Z,Va=new Z,er=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){za.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(za);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dr),a=gi.dot(this.direction),l=-gi.dot(Dr),c=gi.lengthSq(),u=Math.abs(1-o*o),f,h,d,g;if(u>0)if(f=o*l-a,h=o*a-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(za).addScaledVector(Dr,h),d}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,r){ka.subVectors(e,t),Ur.subVectors(n,t),Va.crossVectors(ka,Ur);let o=this.direction.dot(Va),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,t);let l=a*this.direction.dot(Ur.crossVectors(gi,Ur));if(l<0)return null;let c=a*this.direction.dot(ka.cross(gi));if(c<0||l+c>o)return null;let u=-a*gi.dot(Va);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class i{constructor(t,e,n,s,r,o,a,l,c,u,f,h,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,h,d,g,_,m)}set(t,e,n,s,r,o,a,l,c,u,f,h,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),o=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,d=o*f,g=a*u,_=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=h-_*c,e[9]=-a*l,e[2]=_-h*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,g=c*u,_=c*f;e[0]=h+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=_+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,g=c*u,_=c*f;e[0]=h-_*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=_-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,d=o*f,g=a*u,_=a*f;e[0]=l*u,e[4]=g*c-d,e[8]=h*c+_,e[1]=l*f,e[5]=_*c+h,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-h*f,e[8]=g*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+g,e[10]=h-_*f}else if(t.order==="XZY"){let h=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+_,e[5]=o*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sf,t,rf)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),xi.crossVectors(n,hn),xi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),xi.crossVectors(n,hn)),xi.normalize(),Nr.crossVectors(hn,xi),s[0]=xi.x,s[4]=Nr.x,s[8]=hn.x,s[1]=xi.y,s[5]=Nr.y,s[9]=hn.y,s[2]=xi.z,s[6]=Nr.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],y=n[7],x=n[11],b=n[15],M=s[0],R=s[4],O=s[8],C=s[12],A=s[1],z=s[5],F=s[9],B=s[13],S=s[2],I=s[6],D=s[10],L=s[14],E=s[3],U=s[7],k=s[11],V=s[15];return r[0]=o*M+a*A+l*S+c*E,r[4]=o*R+a*z+l*I+c*U,r[8]=o*O+a*F+l*D+c*k,r[12]=o*C+a*B+l*L+c*V,r[1]=u*M+f*A+h*S+d*E,r[5]=u*R+f*z+h*I+d*U,r[9]=u*O+f*F+h*D+d*k,r[13]=u*C+f*B+h*L+d*V,r[2]=g*M+_*A+m*S+p*E,r[6]=g*R+_*z+m*I+p*U,r[10]=g*O+_*F+m*D+p*k,r[14]=g*C+_*B+m*L+p*V,r[3]=v*M+y*A+x*S+b*E,r[7]=v*R+y*z+x*I+b*U,r[11]=v*O+y*F+x*D+b*k,r[15]=v*C+y*B+x*L+b*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*h+n*c*h+s*a*d-n*l*d)+_*(+e*l*d-e*c*h+r*o*h-s*o*d+s*c*u-r*l*u)+m*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-e*l*f+e*a*h+s*o*f-n*o*h+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=f*m*c-_*h*c+_*l*d-a*m*d-f*l*p+a*h*p,y=g*h*c-u*m*c-g*l*d+o*m*d+u*l*p-o*h*p,x=u*_*c-g*f*c+g*a*d-o*_*d-u*a*p+o*f*p,b=g*f*l-u*_*l-g*a*h+o*_*h+u*a*m-o*f*m,M=e*v+n*y+s*x+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return t[0]=v*R,t[1]=(_*h*r-f*m*r-_*s*d+n*m*d+f*s*p-n*h*p)*R,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*R,t[3]=(f*l*r-a*h*r-f*s*c+n*h*c+a*s*d-n*l*d)*R,t[4]=y*R,t[5]=(u*m*r-g*h*r+g*s*d-e*m*d-u*s*p+e*h*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*h*r-u*l*r+u*s*c-e*h*c-o*s*d+e*l*d)*R,t[8]=x*R,t[9]=(g*f*r-u*_*r-g*n*d+e*_*d+u*n*p-e*f*p)*R,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*R,t[11]=(u*a*r-o*f*r-u*n*c+e*f*c+o*n*d-e*a*d)*R,t[12]=b*R,t[13]=(u*_*s-g*f*s+g*n*h-e*_*h-u*n*m+e*f*m)*R,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*R,t[15]=(o*f*s-u*a*s+u*n*l-e*f*l-o*n*h+e*a*h)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,g=r*f,_=o*u,m=o*f,p=a*f,v=l*c,y=l*u,x=l*f,b=n.x,M=n.y,R=n.z;return s[0]=(1-(_+p))*b,s[1]=(d+x)*b,s[2]=(g-y)*b,s[3]=0,s[4]=(d-x)*M,s[5]=(1-(h+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(g+y)*R,s[9]=(m-v)*R,s[10]=(1-(h+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),a=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);let c=1/r,u=1/o,f=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=In,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===In)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===js)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===In)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===js)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},cs=new Z,Cn=new ie,sf=new Z(0,0,0),rf=new Z(1,1,1),xi=new Z,Nr=new Z,hn=new Z,xl=new ie,_l=new ni,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _l.setFromEuler(this),this.setFromQuaternion(_l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},of=0,vl=new Z,ls=new ni,Jn=new ie,Fr=new Z,Ws=new Z,af=new Z,cf=new ni,yl=new Z(1,0,0),Ml=new Z(0,1,0),bl=new Z(0,0,1),Sl={type:"added"},lf={type:"removed"},hs={type:"childadded",child:null},Ha={type:"childremoved",child:null},ge=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new yn,n=new ni,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Jt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(yl,t)}rotateY(t){return this.rotateOnAxis(Ml,t)}rotateZ(t){return this.rotateOnAxis(bl,t)}translateOnAxis(t,e){return vl.copy(t).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yl,t)}translateY(t){return this.translateOnAxis(Ml,t)}translateZ(t){return this.translateOnAxis(bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fr.copy(t):Fr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Ws,Fr,this.up):Jn.lookAt(Fr,Ws,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(Jn),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sl),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lf),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sl),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ge.DEFAULT_UP=new Z(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new Z,$n=new Z,Ga=new Z,Kn=new Z,us=new Z,fs=new Z,wl=new Z,Wa=new Z,Xa=new Z,qa=new Z,Ya=new Se,Za=new Se,Ja=new Se,yi=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),$n.subVectors(n,e),Ga.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot($n),l=Rn.dot(Ga),c=$n.dot($n),u=$n.dot(Ga),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ya.setScalar(0),Za.setScalar(0),Ja.setScalar(0),Ya.fromBufferAttribute(t,e),Za.fromBufferAttribute(t,n),Ja.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ya,r.x),o.addScaledVector(Za,r.y),o.addScaledVector(Ja,r.z),o}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),$n.subVectors(t,e),Rn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Rn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,n),fs.subVectors(r,n),Wa.subVectors(t,n);let l=us.dot(Wa),c=fs.dot(Wa);if(l<=0&&c<=0)return e.copy(n);Xa.subVectors(t,s);let u=us.dot(Xa),f=fs.dot(Xa);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(us,o);qa.subVectors(t,r);let d=us.dot(qa),g=fs.dot(qa);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(fs,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return wl.subVectors(r,s),a=(f-u)/(f-u+(d-g)),e.copy(s).addScaledVector(wl,a);let p=1/(m+_+h);return o=_*p,a=h*p,e.copy(n).addScaledVector(us,o).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Or={h:0,s:0,l:0};function $a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Ec(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$a(o,r,t+1/3),this.g=$a(o,r,t),this.b=$a(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=Ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return ae.workingToColorSpace(Ge.copy(this),t),Math.round(ne(Ge.r*255,0,255))*65536+Math.round(ne(Ge.g*255,0,255))*256+Math.round(ne(Ge.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Ne){ae.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Or);let n=Js(_i.h,Or.h,e),s=Js(_i.s,Or.s,e),r=Js(_i.l,Or.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Lt;Lt.NAMES=Ih;var hf=0,ii=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=ti,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=jr,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ti&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kr&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rn=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new Z,Br=new ce,uf=0,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cc&&(t.usage=this.usage),t}};var Ss=class extends Ee{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var ir=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sr=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bn=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},ff=0,vn=new ie,Ka=new ge,ds=new Z,un=new Pn,Xs=new Pn,ke=new Z,dn=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cc(t)?sr:ir)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Ka.lookAt(t),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(un.min,Xs.min),un.expandByPoint(ke),ke.addVectors(un.max,Xs.max),un.expandByPoint(ke)):(un.expandByPoint(Xs.min),un.expandByPoint(Xs.max))}un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ke.fromBufferAttribute(a,c),l&&(ds.fromBufferAttribute(t,c),ke.add(ds)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let O=0;O<n.count;O++)a[O]=new Z,l[O]=new Z;let c=new Z,u=new Z,f=new Z,h=new ce,d=new ce,g=new ce,_=new Z,m=new Z;function p(O,C,A){c.fromBufferAttribute(n,O),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),h.fromBufferAttribute(r,O),d.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),u.sub(c),f.sub(c),d.sub(h),g.sub(h);let z=1/(d.x*g.y-g.x*d.y);isFinite(z)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(z),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(z),a[O].add(_),a[C].add(_),a[A].add(_),l[O].add(m),l[C].add(m),l[A].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let O=0,C=v.length;O<C;++O){let A=v[O],z=A.start,F=A.count;for(let B=z,S=z+F;B<S;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new Z,x=new Z,b=new Z,M=new Z;function R(O){b.fromBufferAttribute(s,O),M.copy(b);let C=a[O];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),x.crossVectors(M,C);let z=x.dot(l[O])<0?-1:1;o.setXYZW(O,y.x,y.y,y.z,z)}for(let O=0,C=v.length;O<C;++O){let A=v[O],z=A.start,F=A.count;for(let B=z,S=z+F;B<S;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,u=new Z,f=new Z;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[d++]}return new Ee(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tl=new ie,Fi=new er,zr=new kn,El=new Z,kr=new Z,Vr=new Z,Hr=new Z,ja=new Z,Gr=new Z,Al=new Z,Wr=new Z,Fe=class extends ge{constructor(t=new dn,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(ja.fromBufferAttribute(f,t),o?Gr.addScaledVector(ja,u):Gr.addScaledVector(ja.sub(e),u))}e.add(Gr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(zr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(zr,El)===null||Fi.origin.distanceToSquared(El)>(t.far-t.near)**2))&&(Tl.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(Tl),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,b=y;x<b;x+=3){let M=a.getX(x),R=a.getX(x+1),O=a.getX(x+2);s=Xr(this,p,t,n,c,u,f,M,R,O),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=Xr(this,o,t,n,c,u,f,v,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,b=y;x<b;x+=3){let M=x,R=x+1,O=x+2;s=Xr(this,p,t,n,c,u,f,M,R,O),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=m,y=m+1,x=m+2;s=Xr(this,o,t,n,c,u,f,v,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function df(i,t,e,n,s,r,o,a){let l;if(t.side===Ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Qn,a),l===null)return null;Wr.copy(a),Wr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wr);return c<e.near||c>e.far?null:{distance:c,point:Wr.clone(),object:i}}function Xr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,kr),i.getVertexPosition(l,Vr),i.getVertexPosition(c,Hr);let u=df(i,t,e,n,kr,Vr,Hr,Al);if(u){let f=new Z;yi.getBarycoord(Al,kr,Vr,Hr,f),s&&(u.uv=yi.getInterpolatedAttribute(s,a,l,c,f,new ce)),r&&(u.uv1=yi.getInterpolatedAttribute(r,a,l,c,f,new ce)),o&&(u.normal=yi.getInterpolatedAttribute(o,a,l,c,f,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new Z,materialIndex:0};yi.getNormal(kr,Vr,Hr,h.normal),u.face=h,u.barycoord=f}return u}var Ze=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bn(c,3)),this.setAttribute("normal",new Bn(u,3)),this.setAttribute("uv",new Bn(f,2));function g(_,m,p,v,y,x,b,M,R,O,C){let A=x/R,z=b/O,F=x/2,B=b/2,S=M/2,I=R+1,D=O+1,L=0,E=0,U=new Z;for(let k=0;k<D;k++){let V=k*z-B;for(let q=0;q<I;q++){let j=q*A-F;U[_]=j*v,U[m]=V*y,U[p]=S,c.push(U.x,U.y,U.z),U[_]=0,U[m]=0,U[p]=M>0?1:-1,u.push(U.x,U.y,U.z),f.push(q/R),f.push(1-k/O),L+=1}}for(let k=0;k<O;k++)for(let V=0;V<R;V++){let q=h+V+I*k,j=h+V+I*(k+1),at=h+(V+1)+I*(k+1),nt=h+(V+1)+I*k;l.push(q,j,nt),l.push(j,at,nt),E+=6}a.addGroup(d,E,C),d+=E,h+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=Zi(i[e]);for(let s in n)t[s]=n[s]}return t}function pf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Ph={clone:Zi,merge:We},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},rr=class extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new Z,Cl=new ce,Rl=new ce,tn=class extends rr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Cl,Rl),e.subVectors(Rl,Cl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ps=-90,ms=1,ro=class extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(ps,ms,t,e);s.layers=this.layers,this.add(s);let r=new tn(ps,ms,t,e);r.layers=this.layers,this.add(r);let o=new tn(ps,ms,t,e);o.layers=this.layers,this.add(o);let a=new tn(ps,ms,t,e);a.layers=this.layers,this.add(a);let l=new tn(ps,ms,t,e);l.layers=this.layers,this.add(l);let c=new tn(ps,ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},or=class extends sn{constructor(t=[],e=Xi,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},oo=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ai});r.uniforms.tEquirect.value=e;let o=new Fe(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=fn),new ro(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},en=class extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},xf={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var si=class extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Il=new Z,Pl=new Se,Ll=new Se,_f=new Z,Dl=new ie,qr=new Z,Qa=new kn,Ul=new ie,tc=new er,ar=class extends Fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ic,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qr),this.boundingBox.expandByPoint(qr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qr),this.boundingSphere.expandByPoint(qr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(s),t.ray.intersectsSphere(Qa)!==!1&&(Ul.copy(s).invert(),tc.copy(t.ray).applyMatrix4(Ul),!(this.boundingBox!==null&&tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,tc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ic?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Pl.fromBufferAttribute(s.attributes.skinIndex,t),Ll.fromBufferAttribute(s.attributes.skinWeight,t),Il.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Ll.getComponent(r);if(o!==0){let a=Pl.getComponent(r);Dl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(_f.copy(Il).applyMatrix4(Dl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ao=class extends ge{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vi=class extends sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=nn,u=nn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nl=new ie,vf=new ie,cr=class i{constructor(t=[],e=[]){this.uuid=Yi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ie;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:vf;Nl.multiplyMatrices(a,e[r]),Nl.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Vi(e,t,t,mn,bn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ao),this.bones.push(o),this.boneInverses.push(new ie().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},ri=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new ie,Fl=new ie,Yr=[],Ol=new Pn,yf=new ie,qs=new Fe,Ys=new kn,Ve=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Ol.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Ol)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Ys.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),Fl.multiplyMatrices(n,gs),qs.matrixWorld=Fl,qs.raycast(t,Yr);for(let o=0,a=Yr.length;o<a;o++){let l=Yr[o];l.instanceId=r,l.object=this,e.push(l)}Yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(s*this.count),s,this.count,No,bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ec=new Z,Mf=new Z,bf=new Jt,On=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ec.subVectors(n,e).cross(Mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bf.getNormalMatrix(t),s=this.coplanarPoint(ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new kn,Sf=new ce(.5,.5),Zr=new Z,Ts=class{constructor(t=new On,e=new On,n=new On,s=new On,r=new On,o=new On){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],y=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,p-g,b-v).normalize(),s[1].setComponents(c+o,d+u,p+g,b+v).normalize(),s[2].setComponents(c+a,d+f,p+_,b+y).normalize(),s[3].setComponents(c-a,d-f,p-_,b-y).normalize(),n)s[4].setComponents(l,h,m,x).normalize(),s[5].setComponents(c-l,d-h,p-m,b-x).normalize();else if(s[4].setComponents(c-l,d-h,p-m,b-x).normalize(),e===In)s[5].setComponents(c+l,d+h,p+m,b+x).normalize();else if(e===js)s[5].setComponents(l,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);let e=Sf.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lr=class extends sn{constructor(t,e,n=Ei,s,r,o,a=nn,l=nn,c,u=vs,f=1){if(u!==vs&&u!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var oi=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let v=p*h-o;for(let y=0;y<c;y++){let x=y*f-r;g.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,x=v+c*(p+1),b=v+1+c*(p+1),M=v+1+c*p;d.push(y,x,M),d.push(x,b,M)}this.setIndex(d),this.setAttribute("position",new Bn(g,3)),this.setAttribute("normal",new Bn(_,3)),this.setAttribute("uv",new Bn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ur=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $e=class extends ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Co,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},co=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lo=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Jr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ho=class extends Hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rc:r=t,a=2*e-n;break;case oc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:o=t,l=2*n-e;break;case oc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,v=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,y=(-1-d)*m+(1.5+d)*_+.5*g,x=d*m-d*_;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+v*o[c+b]+y*o[l+b]+x*o[f+b];return r}},uo=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},fo=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jr(e,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jr(t.times,Array),values:Jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ho(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $s:e=this.InterpolantFactoryMethodDiscrete;break;case eo:e=this.InterpolantFactoryMethodLinear;break;case $r:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return $r}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&wf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$r,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[h+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=eo;var Si=class extends pn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=$s;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};po.prototype.ValueTypeName="color";var mo=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};mo.prototype.ValueTypeName="number";var go=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)ni.slerpFlat(r,0,o,c-a,o,c,l);return r}},fr=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends pn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=$s;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends pn{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="vector";var _o=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Lh=new _o,vo=class{constructor(t){this.manager=t!==void 0?t:Lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Gi=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nc=new ie,Bl=new Z,zl=new Z,lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Bl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bl),zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zl),e.updateMatrixWorld(),nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ln=class extends rr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hc=class extends lc{constructor(){super(new Ln(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vn=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new hc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var pr=class extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var yo=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ic="\\[\\]\\.:\\/",Tf=new RegExp("["+Ic+"]","g"),Pc="[^"+Ic+"]",Ef="[^"+Ic.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",Pc),Cf=/(WCOD+)?/.source.replace("WCOD",Ef),Rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),If=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),Pf=new RegExp("^"+Af+Cf+Rf+If+"$"),Lf=["material","materials","bones","map"],uc=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tf,"")}static parseTrackName(t){let e=Pf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=uc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V0=new Float32Array(1);function Lc(i,t,e,n){let s=Df(n);switch(e){case Mc:return i*t;case No:return i*t/s.components*s.byteLength;case Fo:return i*t/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case Oo:return i*t*2/s.components*s.byteLength;case bc:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case Bo:return i*t*4/s.components*s.byteLength;case _r:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yr:case Mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case Ho:return Math.max(i,16)*Math.max(t,8)/4;case zo:case Vo:return Math.max(i,8)*Math.max(t,8)/2;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ta:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ea:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oa:case aa:case ca:return Math.ceil(i/4)*Math.ceil(t/4)*16;case la:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ua:case fa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Df(i){switch(i){case Dn:case xc:return{byteLength:1,components:1};case Es:case _c:case As:return{byteLength:2,components:1};case Do:case Uo:return{byteLength:2,components:4};case Ei:case Lo:case bn:return{byteLength:4,components:1};case vc:case yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nf(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,f[h]=_)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let _=f[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rd=`#define PI 3.141592653589793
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
} // validated`,od=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ad=`vec3 transformedNormal = objectNormal;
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
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Md=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sd=`#ifdef USE_GRADIENTMAP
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
}`,wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Td=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ad=`uniform bool receiveShadow;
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
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dd=`PhysicalMaterial material;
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
#endif`,Ud=`struct PhysicalMaterial {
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
}`,Nd=`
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
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xd=`#if defined( USE_POINTS_UV )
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
#endif`,qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kd=`#ifdef USE_MORPHTARGETS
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
#endif`,jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yp=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`#include <common>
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
}`,Hp=`#if DEPTH_PACKING == 3200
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
}`,Gp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`uniform float scale;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,$p=`uniform vec3 diffuse;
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
}`,Kp=`#define LAMBERT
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
}`,jp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,em=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,am=`#define TOON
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
}`,cm=`#define TOON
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
}`,lm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,fm=`uniform vec3 color;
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
}`,dm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Ff,alphahash_pars_fragment:Of,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:kf,alphatest_pars_fragment:Vf,aomap_fragment:Hf,aomap_pars_fragment:Gf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:qf,beginnormal_vertex:Yf,bsdfs:Zf,iridescence_fragment:Jf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:td,color_fragment:ed,color_pars_fragment:nd,color_pars_vertex:id,color_vertex:sd,common:rd,cube_uv_reflection_fragment:od,defaultnormal_vertex:ad,displacementmap_pars_vertex:cd,displacementmap_vertex:ld,emissivemap_fragment:hd,emissivemap_pars_fragment:ud,colorspace_fragment:fd,colorspace_pars_fragment:dd,envmap_fragment:pd,envmap_common_pars_fragment:md,envmap_pars_fragment:gd,envmap_pars_vertex:xd,envmap_physical_pars_fragment:Cd,envmap_vertex:_d,fog_vertex:vd,fog_pars_vertex:yd,fog_fragment:Md,fog_pars_fragment:bd,gradientmap_pars_fragment:Sd,lightmap_pars_fragment:wd,lights_lambert_fragment:Td,lights_lambert_pars_fragment:Ed,lights_pars_begin:Ad,lights_toon_fragment:Rd,lights_toon_pars_fragment:Id,lights_phong_fragment:Pd,lights_phong_pars_fragment:Ld,lights_physical_fragment:Dd,lights_physical_pars_fragment:Ud,lights_fragment_begin:Nd,lights_fragment_maps:Fd,lights_fragment_end:Od,logdepthbuf_fragment:Bd,logdepthbuf_pars_fragment:zd,logdepthbuf_pars_vertex:kd,logdepthbuf_vertex:Vd,map_fragment:Hd,map_pars_fragment:Gd,map_particle_fragment:Wd,map_particle_pars_fragment:Xd,metalnessmap_fragment:qd,metalnessmap_pars_fragment:Yd,morphinstance_vertex:Zd,morphcolor_vertex:Jd,morphnormal_vertex:$d,morphtarget_pars_vertex:Kd,morphtarget_vertex:jd,normal_fragment_begin:Qd,normal_fragment_maps:tp,normal_pars_fragment:ep,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:ap,iridescence_pars_fragment:cp,opaque_fragment:lp,packing:hp,premultiplied_alpha_fragment:up,project_vertex:fp,dithering_fragment:dp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:_p,shadowmap_vertex:vp,shadowmask_pars_fragment:yp,skinbase_vertex:Mp,skinning_pars_vertex:bp,skinning_vertex:Sp,skinnormal_vertex:wp,specularmap_fragment:Tp,specularmap_pars_fragment:Ep,tonemapping_fragment:Ap,tonemapping_pars_fragment:Cp,transmission_fragment:Rp,transmission_pars_fragment:Ip,uv_pars_fragment:Pp,uv_pars_vertex:Lp,uv_vertex:Dp,worldpos_vertex:Up,background_vert:Np,background_frag:Fp,backgroundCube_vert:Op,backgroundCube_frag:Bp,cube_vert:zp,cube_frag:kp,depth_vert:Vp,depth_frag:Hp,distanceRGBA_vert:Gp,distanceRGBA_frag:Wp,equirect_vert:Xp,equirect_frag:qp,linedashed_vert:Yp,linedashed_frag:Zp,meshbasic_vert:Jp,meshbasic_frag:$p,meshlambert_vert:Kp,meshlambert_frag:jp,meshmatcap_vert:Qp,meshmatcap_frag:tm,meshnormal_vert:em,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:om,meshtoon_vert:am,meshtoon_frag:cm,points_vert:lm,points_frag:hm,shadow_vert:um,shadow_frag:fm,sprite_vert:dm,sprite_frag:pm},yt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Gn={basic:{uniforms:We([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:We([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:We([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:We([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:We([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:We([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:We([yt.points,yt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:We([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:We([yt.common,yt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:We([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:We([yt.sprite,yt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:We([yt.common,yt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:We([yt.lights,yt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Gn.physical={uniforms:We([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var pa={r:0,b:0,g:0},Ji=new yn,mm=new ie;function gm(i,t,e,n,s,r,o){let a=new Lt(0),l=r===!0?0:1,c,u,f=null,h=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1,b=g(y);b===null?p(a,l):b&&b.isColor&&(p(b,1),x=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){let b=g(x);b&&(b.isCubeTexture||b.mapping===gr)?(u===void 0&&(u=new Fe(new Ze(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Zi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,R,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ji.copy(x.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(Ji)),u.material.toneMapped=ae.getTransfer(b.colorSpace)!==pe,(f!==b||h!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=b,h=b.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Fe(new oi(2,2),new Je({name:"BackgroundMaterial",uniforms:Zi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ae.getTransfer(b.colorSpace)!==pe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||h!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,h=b.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(pa,Rc(i)),n.buffers.color.setClear(pa.r,pa.g,pa.b,x,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:m,dispose:v}}function xm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(A,z,F,B,S){let I=!1,D=f(B,F,z);r!==D&&(r=D,c(r.object)),I=d(A,B,F,S),I&&g(A,B,F,S),S!==null&&t.update(S,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,x(A,z,F,B),S!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function f(A,z,F){let B=F.wireframe===!0,S=n[A.id];S===void 0&&(S={},n[A.id]=S);let I=S[z.id];I===void 0&&(I={},S[z.id]=I);let D=I[B];return D===void 0&&(D=h(l()),I[B]=D),D}function h(A){let z=[],F=[],B=[];for(let S=0;S<e;S++)z[S]=0,F[S]=0,B[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:F,attributeDivisors:B,object:A,attributes:{},index:null}}function d(A,z,F,B){let S=r.attributes,I=z.attributes,D=0,L=F.getAttributes();for(let E in L)if(L[E].location>=0){let k=S[E],V=I[E];if(V===void 0&&(E==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),E==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),k===void 0||k.attribute!==V||V&&k.data!==V.data)return!0;D++}return r.attributesNum!==D||r.index!==B}function g(A,z,F,B){let S={},I=z.attributes,D=0,L=F.getAttributes();for(let E in L)if(L[E].location>=0){let k=I[E];k===void 0&&(E==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),E==="instanceColor"&&A.instanceColor&&(k=A.instanceColor));let V={};V.attribute=k,k&&k.data&&(V.data=k.data),S[E]=V,D++}r.attributes=S,r.attributesNum=D,r.index=B}function _(){let A=r.newAttributes;for(let z=0,F=A.length;z<F;z++)A[z]=0}function m(A){p(A,0)}function p(A,z){let F=r.newAttributes,B=r.enabledAttributes,S=r.attributeDivisors;F[A]=1,B[A]===0&&(i.enableVertexAttribArray(A),B[A]=1),S[A]!==z&&(i.vertexAttribDivisor(A,z),S[A]=z)}function v(){let A=r.newAttributes,z=r.enabledAttributes;for(let F=0,B=z.length;F<B;F++)z[F]!==A[F]&&(i.disableVertexAttribArray(F),z[F]=0)}function y(A,z,F,B,S,I,D){D===!0?i.vertexAttribIPointer(A,z,F,S,I):i.vertexAttribPointer(A,z,F,B,S,I)}function x(A,z,F,B){_();let S=B.attributes,I=F.getAttributes(),D=z.defaultAttributeValues;for(let L in I){let E=I[L];if(E.location>=0){let U=S[L];if(U===void 0&&(L==="instanceMatrix"&&A.instanceMatrix&&(U=A.instanceMatrix),L==="instanceColor"&&A.instanceColor&&(U=A.instanceColor)),U!==void 0){let k=U.normalized,V=U.itemSize,q=t.get(U);if(q===void 0)continue;let j=q.buffer,at=q.type,nt=q.bytesPerElement,H=at===i.INT||at===i.UNSIGNED_INT||U.gpuType===Lo;if(U.isInterleavedBufferAttribute){let J=U.data,$=J.stride,st=U.offset;if(J.isInstancedInterleavedBuffer){for(let lt=0;lt<E.locationSize;lt++)p(E.location+lt,J.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let lt=0;lt<E.locationSize;lt++)m(E.location+lt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let lt=0;lt<E.locationSize;lt++)y(E.location+lt,V/E.locationSize,at,k,$*nt,(st+V/E.locationSize*lt)*nt,H)}else{if(U.isInstancedBufferAttribute){for(let J=0;J<E.locationSize;J++)p(E.location+J,U.meshPerAttribute);A.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let J=0;J<E.locationSize;J++)m(E.location+J);i.bindBuffer(i.ARRAY_BUFFER,j);for(let J=0;J<E.locationSize;J++)y(E.location+J,V/E.locationSize,at,k,V*nt,V/E.locationSize*J*nt,H)}}else if(D!==void 0){let k=D[L];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(E.location,k);break;case 3:i.vertexAttrib3fv(E.location,k);break;case 4:i.vertexAttrib4fv(E.location,k);break;default:i.vertexAttrib1fv(E.location,k)}}}}v()}function b(){O();for(let A in n){let z=n[A];for(let F in z){let B=z[F];for(let S in B)u(B[S].object),delete B[S];delete z[F]}delete n[A]}}function M(A){if(n[A.id]===void 0)return;let z=n[A.id];for(let F in z){let B=z[F];for(let S in B)u(B[S].object),delete B[S];delete z[F]}delete n[A.id]}function R(A){for(let z in n){let F=n[z];if(F[A.id]===void 0)continue;let B=F[A.id];for(let S in B)u(B[S].object),delete B[S];delete F[A.id]}}function O(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function _m(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,n,1)}function l(c,u,f,h){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*h[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==mn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let O=R===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==bn&&!O)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:b,maxSamples:M}}function ym(i){let t=this,e=null,n=0,s=!1,r=!1,o=new On,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let v=r?0:n,y=v*4,x=p.clippingState||null;l.value=x,x=u(g,h,y,d);for(let b=0;b!==y;++b)x[b]=e[b];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=d;y!==_;++y,x+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Mm(i){let t=new WeakMap;function e(o,a){return a===Ro?o.mapping=Xi:a===Io&&(o.mapping=qi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ro||a===Io)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new oo(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ps=4,Dh=[.125,.215,.35,.446,.526,.582],ji=20,Dc=new Ln,Uh=new Lt,Uc=null,Nc=0,Fc=0,Oc=!1,Ki=(1+Math.sqrt(5))/2,Is=1/Ki,Nh=[new Z(-Ki,Is,0),new Z(Ki,Is,0),new Z(-Is,0,Ki),new Z(Is,0,Ki),new Z(0,Ki,-Is),new Z(0,Ki,Is),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],bm=new Z,xa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=bm}=r;Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uc,Nc,Fc),this._renderer.xr.enabled=Oc,t.scissorTest=!1,ma(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:As,format:mn,colorSpace:ki,depthBuffer:!1},s=Fh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sm(r)),this._blurMaterial=wm(r,t,e)}return s}_compileMaterial(t){let e=new Fe(this._lodPlanes[0],t);this._renderer.compile(e,Dc)}_sceneToCubeUV(t,e,n,s,r){let l=new tn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Uh),f.toneMapping=ci,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let _=new rn({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),m=new Fe(new Ze,_),p=!1,v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,p=!0):(_.color.copy(Uh),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let b=this._cubeSize;ma(s,x*b,y>2?b:0,b,b),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=h,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Xi||t.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ma(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Dc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nh[(s-r-1)%Nh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Fe(this._lodPlanes[s],c),h=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ji-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):ji;m>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);let p=[],v=0;for(let R=0;R<ji;++R){let O=R/_,C=Math.exp(-O*O/2);p.push(C),R===0?v+=C:R<m&&(v+=2*C)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;let x=this._sizeLods[s],b=3*x*(s>y-Ps?s-y+Ps:0),M=4*(this._cubeSize-x);ma(e,b,M,3*x,2*x),l.setRenderTarget(e),l.render(f,Dc)}};function Sm(i){let t=[],e=[],n=[],s=i,r=i-Ps+1+Dh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ps?l=Dh[o-i+Ps-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*d),y=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let M=0;M<d;M++){let R=M%3*2/3-1,O=M>2?0:-1,C=[R,O,0,R+2/3,O,0,R+2/3,O+1,0,R,O,0,R+2/3,O+1,0,R,O+1,0];v.set(C,_*g*M),y.set(h,m*g*M);let A=[M,M,M,M,M,M];x.set(A,p*g*M)}let b=new dn;b.setAttribute("position",new Ee(v,_)),b.setAttribute("uv",new Ee(y,m)),b.setAttribute("faceIndex",new Ee(x,p)),t.push(b),s>Ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fh(i,t,e){let n=new zn(i,t,e);return n.texture.mapping=gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ma(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wm(i,t,e){let n=new Float32Array(ji),s=new Z(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Oh(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Bh(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function Tm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ro||l===Io,u=l===Xi||l===qi;if(c||u){let f=t.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new xa(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new xa(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Em(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Am(i,t,e,n){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(f){let h=f.attributes;for(let d in h)t.update(h[d],i.ARRAY_BUFFER)}function c(f){let h=[],d=f.index,g=f.attributes.position,_=0;if(d!==null){let v=d.array;_=d.version;for(let y=0,x=v.length;y<x;y+=3){let b=v[y+0],M=v[y+1],R=v[y+2];h.push(b,M,M,R,R,b)}}else if(g!==void 0){let v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let b=y+0,M=y+1,R=y+2;h.push(b,M,M,R,R,b)}}else return;let m=new(Cc(h)?sr:ir)(h,1);m.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Cm(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,h*o,g),e.update(d,n,g))}function u(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(h,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*_[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Rm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Im(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let C=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*b*4*f),R=new tr(M,x,b,f);R.type=bn,R.needsUpdate=!0;let O=y*4;for(let A=0;A<f;A++){let z=m[A],F=p[A],B=v[A],S=x*b*4*A;for(let I=0;I<z.count;I++){let D=I*O;d===!0&&(s.fromBufferAttribute(z,I),M[S+D+0]=s.x,M[S+D+1]=s.y,M[S+D+2]=s.z,M[S+D+3]=0),g===!0&&(s.fromBufferAttribute(F,I),M[S+D+4]=s.x,M[S+D+5]=s.y,M[S+D+6]=s.z,M[S+D+7]=0),_===!0&&(s.fromBufferAttribute(B,I),M[S+D+8]=s.x,M[S+D+9]=s.y,M[S+D+10]=s.z,M[S+D+11]=B.itemSize===4?s.w:1)}}h={count:f,texture:R,size:new ce(x,b)},n.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Pm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var iu=new sn,zh=new lr(1,1),su=new tr,ru=new so,ou=new or,kh=[],Vh=[],Hh=new Float32Array(16),Gh=new Float32Array(9),Wh=new Float32Array(4);function Us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _a(i,t){let e=Vh[t];e===void 0&&(e=new Int32Array(t),Vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function Fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Wh.set(n),i.uniformMatrix2fv(this.addr,!1,Wh),Be(e,n)}}function Om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Gh.set(n),i.uniformMatrix3fv(this.addr,!1,Gh),Be(e,n)}}function Bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Hh.set(n),i.uniformMatrix4fv(this.addr,!1,Hh),Be(e,n)}}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function Gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zh.compareFunction=wc,r=zh):r=iu,e.setTexture2D(t||r,s)}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ru,s)}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ou,s)}function $m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||su,s)}function Km(i){switch(i){case 5126:return Lm;case 35664:return Dm;case 35665:return Um;case 35666:return Nm;case 35674:return Fm;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return km;case 35668:case 35672:return Vm;case 35669:case 35673:return Hm;case 5125:return Gm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return $m}}function jm(i,t){i.uniform1fv(this.addr,t)}function Qm(i,t){let e=Us(t,this.size,2);i.uniform2fv(this.addr,e)}function tg(i,t){let e=Us(t,this.size,3);i.uniform3fv(this.addr,e)}function eg(i,t){let e=Us(t,this.size,4);i.uniform4fv(this.addr,e)}function ng(i,t){let e=Us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ig(i,t){let e=Us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sg(i,t){let e=Us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rg(i,t){i.uniform1iv(this.addr,t)}function og(i,t){i.uniform2iv(this.addr,t)}function ag(i,t){i.uniform3iv(this.addr,t)}function cg(i,t){i.uniform4iv(this.addr,t)}function lg(i,t){i.uniform1uiv(this.addr,t)}function hg(i,t){i.uniform2uiv(this.addr,t)}function ug(i,t){i.uniform3uiv(this.addr,t)}function fg(i,t){i.uniform4uiv(this.addr,t)}function dg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||iu,r[o])}function pg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ru,r[o])}function mg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ou,r[o])}function gg(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||su,r[o])}function xg(i){switch(i){case 5126:return jm;case 35664:return Qm;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return cg;case 5125:return lg;case 36294:return hg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}var zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Km(e.type)}},kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xg(e.type)}},Vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function Xh(i,t){i.seq.push(t),i.map[t.id]=t}function _g(i,t,e){let n=i.name,s=n.length;for(Bc.lastIndex=0;;){let r=Bc.exec(n),o=Bc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xh(e,c===void 0?new zc(a,i,t):new kc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Vc(a),Xh(e,f)),e=f}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);_g(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vg=37297,yg=0;function Mg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yh=new Jt;function bg(i){ae._getMatrix(Yh,ae.workingColorSpace,i);let t=`mat3( ${Yh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Ks:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Mg(i.getShaderSource(t),a)}else return r}function Sg(i,t){let e=bg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wg(i,t){let e;switch(t){case lh:e="Linear";break;case hh:e="Reinhard";break;case uh:e="Cineon";break;case fh:e="ACESFilmic";break;case ph:e="AgX";break;case mh:e="Neutral";break;case dh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ga=new Z;function Tg(){ae.getLuminanceCoefficients(ga);let i=ga.x.toFixed(4),t=ga.y.toFixed(4),e=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function Ag(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function br(i){return i!==""}function Jh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $h(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(Rg,Pg)}var Ig=new Map;function Pg(i,t){let e=jt[t];if(e===void 0){let n=Ig.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}var Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(Lg,Dg)}function Dg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ug(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wi?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ng(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case qi:t="ENVMAP_TYPE_CUBE";break;case gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Fg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:t="ENVMAP_MODE_REFRACTION";break}return t}function Og(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Co:t="ENVMAP_BLENDING_MULTIPLY";break;case ah:t="ENVMAP_BLENDING_MIX";break;case ch:t="ENVMAP_BLENDING_ADD";break}return t}function Bg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ug(e),c=Ng(e),u=Fg(e),f=Og(e),h=Bg(e),d=Eg(e),g=Ag(r),_=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`)):(m=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?jt.tonemapping_pars_fragment:"",e.toneMapping!==ci?wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Sg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),o=Hc(o),o=Jh(o,e),o=$h(o,e),a=Hc(a),a=Jh(a,e),a=$h(a,e),o=Kh(o),a=Kh(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,x=v+p+a,b=qh(s,s.VERTEX_SHADER,y),M=qh(s,s.FRAGMENT_SHADER,x);s.attachShader(_,b),s.attachShader(_,M),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(z){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(b)||"",S=s.getShaderInfoLog(M)||"",I=F.trim(),D=B.trim(),L=S.trim(),E=!0,U=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(E=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,M);else{let k=Zh(s,b,"vertex"),V=Zh(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+I+`
`+k+`
`+V)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||L==="")&&(U=!1);U&&(z.diagnostics={runnable:E,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:L,prefix:p}})}s.deleteShader(b),s.deleteShader(M),O=new Ls(s,_),C=Cg(s,_)}let O;this.getUniforms=function(){return O===void 0&&R(this),O};let C;this.getAttributes=function(){return C===void 0&&R(this),C};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,vg)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=M,this}var kg=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wc(t),e.set(t,n)),n}},Wc=class{constructor(t){this.id=kg++,this.code=t,this.usedTimes=0}};function Vg(i,t,e,n,s,r,o){let a=new nr,l=new Gc,c=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(C){return c.add(C),C===0?"uv":`uv${C}`}function m(C,A,z,F,B){let S=F.fog,I=B.geometry,D=C.isMeshStandardMaterial?F.environment:null,L=(C.isMeshStandardMaterial?e:t).get(C.envMap||D),E=L&&L.mapping===gr?L.image.height:null,U=g[C.type];C.precision!==null&&(d=s.getMaxPrecision(C.precision),d!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",d,"instead."));let k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,V=k!==void 0?k.length:0,q=0;I.morphAttributes.position!==void 0&&(q=1),I.morphAttributes.normal!==void 0&&(q=2),I.morphAttributes.color!==void 0&&(q=3);let j,at,nt,H;if(U){let de=Gn[U];j=de.vertexShader,at=de.fragmentShader}else j=C.vertexShader,at=C.fragmentShader,l.update(C),nt=l.getVertexShaderID(C),H=l.getFragmentShaderID(C);let J=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),st=B.isInstancedMesh===!0,lt=B.isBatchedMesh===!0,At=!!C.map,Zt=!!C.matcap,T=!!L,tt=!!C.aoMap,et=!!C.lightMap,ut=!!C.bumpMap,ht=!!C.normalMap,Rt=!!C.displacementMap,pt=!!C.emissiveMap,It=!!C.metalnessMap,qt=!!C.roughnessMap,fe=C.anisotropy>0,N=C.clearcoat>0,w=C.dispersion>0,Y=C.iridescence>0,it=C.sheen>0,ct=C.transmission>0,rt=fe&&!!C.anisotropyMap,Nt=N&&!!C.clearcoatMap,xt=N&&!!C.clearcoatNormalMap,Ft=N&&!!C.clearcoatRoughnessMap,Bt=Y&&!!C.iridescenceMap,mt=Y&&!!C.iridescenceThicknessMap,wt=it&&!!C.sheenColorMap,Gt=it&&!!C.sheenRoughnessMap,zt=!!C.specularMap,Mt=!!C.specularColorMap,Kt=!!C.specularIntensityMap,G=ct&&!!C.transmissionMap,gt=ct&&!!C.thicknessMap,vt=!!C.gradientMap,Ct=!!C.alphaMap,ft=C.alphaTest>0,ot=!!C.alphaHash,Ut=!!C.extensions,Yt=ci;C.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Yt=i.toneMapping);let be={shaderID:U,shaderType:C.type,shaderName:C.name,vertexShader:j,fragmentShader:at,defines:C.defines,customVertexShaderID:nt,customFragmentShaderID:H,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:d,batching:lt,batchingColor:lt&&B._colorsTexture!==null,instancing:st,instancingColor:st&&B.instanceColor!==null,instancingMorph:st&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ki,alphaToCoverage:!!C.alphaToCoverage,map:At,matcap:Zt,envMap:T,envMapMode:T&&L.mapping,envMapCubeUVHeight:E,aoMap:tt,lightMap:et,bumpMap:ut,normalMap:ht,displacementMap:h&&Rt,emissiveMap:pt,normalMapObjectSpace:ht&&C.normalMapType===yh,normalMapTangentSpace:ht&&C.normalMapType===da,metalnessMap:It,roughnessMap:qt,anisotropy:fe,anisotropyMap:rt,clearcoat:N,clearcoatMap:Nt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Ft,dispersion:w,iridescence:Y,iridescenceMap:Bt,iridescenceThicknessMap:mt,sheen:it,sheenColorMap:wt,sheenRoughnessMap:Gt,specularMap:zt,specularColorMap:Mt,specularIntensityMap:Kt,transmission:ct,transmissionMap:G,thicknessMap:gt,gradientMap:vt,opaque:C.transparent===!1&&C.blending===ti&&C.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ft,alphaHash:ot,combine:C.combine,mapUv:At&&_(C.map.channel),aoMapUv:tt&&_(C.aoMap.channel),lightMapUv:et&&_(C.lightMap.channel),bumpMapUv:ut&&_(C.bumpMap.channel),normalMapUv:ht&&_(C.normalMap.channel),displacementMapUv:Rt&&_(C.displacementMap.channel),emissiveMapUv:pt&&_(C.emissiveMap.channel),metalnessMapUv:It&&_(C.metalnessMap.channel),roughnessMapUv:qt&&_(C.roughnessMap.channel),anisotropyMapUv:rt&&_(C.anisotropyMap.channel),clearcoatMapUv:Nt&&_(C.clearcoatMap.channel),clearcoatNormalMapUv:xt&&_(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&_(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&_(C.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&_(C.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&_(C.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&_(C.sheenRoughnessMap.channel),specularMapUv:zt&&_(C.specularMap.channel),specularColorMapUv:Mt&&_(C.specularColorMap.channel),specularIntensityMapUv:Kt&&_(C.specularIntensityMap.channel),transmissionMapUv:G&&_(C.transmissionMap.channel),thicknessMapUv:gt&&_(C.thicknessMap.channel),alphaMapUv:Ct&&_(C.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ht||fe),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!I.attributes.uv&&(At||Ct),fog:!!S,useFog:C.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:B.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:q,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:At&&C.map.isVideoTexture===!0&&ae.getTransfer(C.map.colorSpace)===pe,decodeVideoTextureEmissive:pt&&C.emissiveMap.isVideoTexture===!0&&ae.getTransfer(C.emissiveMap.colorSpace)===pe,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Mn,flipSided:C.side===Ke,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Ut&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&C.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function p(C){let A=[];if(C.shaderID?A.push(C.shaderID):(A.push(C.customVertexShaderID),A.push(C.customFragmentShaderID)),C.defines!==void 0)for(let z in C.defines)A.push(z),A.push(C.defines[z]);return C.isRawShaderMaterial===!1&&(v(A,C),y(A,C),A.push(i.outputColorSpace)),A.push(C.customProgramCacheKey),A.join()}function v(C,A){C.push(A.precision),C.push(A.outputColorSpace),C.push(A.envMapMode),C.push(A.envMapCubeUVHeight),C.push(A.mapUv),C.push(A.alphaMapUv),C.push(A.lightMapUv),C.push(A.aoMapUv),C.push(A.bumpMapUv),C.push(A.normalMapUv),C.push(A.displacementMapUv),C.push(A.emissiveMapUv),C.push(A.metalnessMapUv),C.push(A.roughnessMapUv),C.push(A.anisotropyMapUv),C.push(A.clearcoatMapUv),C.push(A.clearcoatNormalMapUv),C.push(A.clearcoatRoughnessMapUv),C.push(A.iridescenceMapUv),C.push(A.iridescenceThicknessMapUv),C.push(A.sheenColorMapUv),C.push(A.sheenRoughnessMapUv),C.push(A.specularMapUv),C.push(A.specularColorMapUv),C.push(A.specularIntensityMapUv),C.push(A.transmissionMapUv),C.push(A.thicknessMapUv),C.push(A.combine),C.push(A.fogExp2),C.push(A.sizeAttenuation),C.push(A.morphTargetsCount),C.push(A.morphAttributeCount),C.push(A.numDirLights),C.push(A.numPointLights),C.push(A.numSpotLights),C.push(A.numSpotLightMaps),C.push(A.numHemiLights),C.push(A.numRectAreaLights),C.push(A.numDirLightShadows),C.push(A.numPointLightShadows),C.push(A.numSpotLightShadows),C.push(A.numSpotLightShadowsWithMaps),C.push(A.numLightProbes),C.push(A.shadowMapType),C.push(A.toneMapping),C.push(A.numClippingPlanes),C.push(A.numClipIntersection),C.push(A.depthPacking)}function y(C,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),C.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),C.push(a.mask)}function x(C){let A=g[C.type],z;if(A){let F=Gn[A];z=Ph.clone(F.uniforms)}else z=C.uniforms;return z}function b(C,A){let z;for(let F=0,B=u.length;F<B;F++){let S=u[F];if(S.cacheKey===A){z=S,++z.usedTimes;break}}return z===void 0&&(z=new zg(i,A,C,r),u.push(z)),z}function M(C){if(--C.usedTimes===0){let A=u.indexOf(C);u[A]=u[u.length-1],u.pop(),C.destroy()}}function R(C){l.remove(C)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:R,programs:u,dispose:O}}function Hg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,h,d,g,_,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),t++,p}function a(f,h,d,g,_,m){let p=o(f,h,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,h,d,g,_,m){let p=o(f,h,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,h){e.length>1&&e.sort(f||Gg),n.length>1&&n.sort(h||Qh),s.length>1&&s.sort(h||Qh)}function u(){for(let f=t,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Wg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new tu,i.set(n,[o])):s>=r.length?(o=new tu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new Lt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Yg=0;function Zg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jg(i){let t=new Xg,e=qg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);let s=new Z,r=new ie,o=new ie;function a(c){let u=0,f=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,v=0,y=0,x=0,b=0,M=0,R=0;c.sort(Zg);for(let C=0,A=c.length;C<A;C++){let z=c[C],F=z.color,B=z.intensity,S=z.distance,I=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=F.r*B,f+=F.g*B,h+=F.b*B;else if(z.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(z.sh.coefficients[D],B);R++}else if(z.isDirectionalLight){let D=t.get(z);if(D.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let L=z.shadow,E=e.get(z);E.shadowIntensity=L.intensity,E.shadowBias=L.bias,E.shadowNormalBias=L.normalBias,E.shadowRadius=L.radius,E.shadowMapSize=L.mapSize,n.directionalShadow[d]=E,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=z.shadow.matrix,v++}n.directional[d]=D,d++}else if(z.isSpotLight){let D=t.get(z);D.position.setFromMatrixPosition(z.matrixWorld),D.color.copy(F).multiplyScalar(B),D.distance=S,D.coneCos=Math.cos(z.angle),D.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),D.decay=z.decay,n.spot[_]=D;let L=z.shadow;if(z.map&&(n.spotLightMap[b]=z.map,b++,L.updateMatrices(z),z.castShadow&&M++),n.spotLightMatrix[_]=L.matrix,z.castShadow){let E=e.get(z);E.shadowIntensity=L.intensity,E.shadowBias=L.bias,E.shadowNormalBias=L.normalBias,E.shadowRadius=L.radius,E.shadowMapSize=L.mapSize,n.spotShadow[_]=E,n.spotShadowMap[_]=I,x++}_++}else if(z.isRectAreaLight){let D=t.get(z);D.color.copy(F).multiplyScalar(B),D.halfWidth.set(z.width*.5,0,0),D.halfHeight.set(0,z.height*.5,0),n.rectArea[m]=D,m++}else if(z.isPointLight){let D=t.get(z);if(D.color.copy(z.color).multiplyScalar(z.intensity),D.distance=z.distance,D.decay=z.decay,z.castShadow){let L=z.shadow,E=e.get(z);E.shadowIntensity=L.intensity,E.shadowBias=L.bias,E.shadowNormalBias=L.normalBias,E.shadowRadius=L.radius,E.shadowMapSize=L.mapSize,E.shadowCameraNear=L.camera.near,E.shadowCameraFar=L.camera.far,n.pointShadow[g]=E,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=z.shadow.matrix,y++}n.point[g]=D,g++}else if(z.isHemisphereLight){let D=t.get(z);D.skyColor.copy(z.color).multiplyScalar(B),D.groundColor.copy(z.groundColor).multiplyScalar(B),n.hemi[p]=D,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let O=n.hash;(O.directionalLength!==d||O.pointLength!==g||O.spotLength!==_||O.rectAreaLength!==m||O.hemiLength!==p||O.numDirectionalShadows!==v||O.numPointShadows!==y||O.numSpotShadows!==x||O.numSpotMaps!==b||O.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=R,O.directionalLength=d,O.pointLength=g,O.spotLength=_,O.rectAreaLength=m,O.hemiLength=p,O.numDirectionalShadows=v,O.numPointShadows=y,O.numSpotShadows=x,O.numSpotMaps=b,O.numLightProbes=R,n.version=Yg++)}function l(c,u){let f=0,h=0,d=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function eu(i){let t=new Jg(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function $g(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new eu(i),t.set(s,[a])):r>=o.length?(a=new eu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jg=`uniform sampler2D shadow_pass;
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
}`;function Qg(i,t,e){let n=new Ts,s=new ce,r=new ce,o=new Se,a=new co({depthPacking:vh}),l=new lo,c={},u=e.maxTextureSize,f={[Qn]:Ke,[Ke]:Qn,[Mn]:Mn},h=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Kg,fragmentShader:jg}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new dn;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Fe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wi;let p=this.type;this.render=function(M,R,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let C=i.getRenderTarget(),A=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ai),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=p!==Hn&&this.type===Hn,S=p===Hn&&this.type!==Hn;for(let I=0,D=M.length;I<D;I++){let L=M[I],E=L.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let U=E.getFrameExtents();if(s.multiply(U),r.copy(E.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/U.x),s.x=r.x*U.x,E.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/U.y),s.y=r.y*U.y,E.mapSize.y=r.y)),E.map===null||B===!0||S===!0){let V=this.type!==Hn?{minFilter:nn,magFilter:nn}:{};E.map!==null&&E.map.dispose(),E.map=new zn(s.x,s.y,V),E.map.texture.name=L.name+".shadowMap",E.camera.updateProjectionMatrix()}i.setRenderTarget(E.map),i.clear();let k=E.getViewportCount();for(let V=0;V<k;V++){let q=E.getViewport(V);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),F.viewport(o),E.updateMatrices(L,V),n=E.getFrustum(),x(R,O,E.camera,L,this.type)}E.isPointLightShadow!==!0&&this.type===Hn&&v(E,O),E.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,z)};function v(M,R){let O=t.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new zn(s.x,s.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(R,null,O,h,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(R,null,O,d,_,null)}function y(M,R,O,C){let A=null,z=O.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)A=z;else if(A=O.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=A.uuid,B=R.uuid,S=c[F];S===void 0&&(S={},c[F]=S);let I=S[B];I===void 0&&(I=A.clone(),S[B]=I,R.addEventListener("dispose",b)),A=I}if(A.visible=R.visible,A.wireframe=R.wireframe,C===Hn?A.side=R.shadowSide!==null?R.shadowSide:R.side:A.side=R.shadowSide!==null?R.shadowSide:f[R.side],A.alphaMap=R.alphaMap,A.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,A.map=R.map,A.clipShadows=R.clipShadows,A.clippingPlanes=R.clippingPlanes,A.clipIntersection=R.clipIntersection,A.displacementMap=R.displacementMap,A.displacementScale=R.displacementScale,A.displacementBias=R.displacementBias,A.wireframeLinewidth=R.wireframeLinewidth,A.linewidth=R.linewidth,O.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=i.properties.get(A);F.light=O}return A}function x(M,R,O,C,A){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===Hn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,M.matrixWorld);let B=t.update(M),S=M.material;if(Array.isArray(S)){let I=B.groups;for(let D=0,L=I.length;D<L;D++){let E=I[D],U=S[E.materialIndex];if(U&&U.visible){let k=y(M,U,C,A);M.onBeforeShadow(i,M,R,O,B,k,E),i.renderBufferDirect(O,null,B,k,M,E),M.onAfterShadow(i,M,R,O,B,k,E)}}}else if(S.visible){let I=y(M,S,C,A);M.onBeforeShadow(i,M,R,O,B,I,null),i.renderBufferDirect(O,null,B,I,M,null),M.onAfterShadow(i,M,R,O,B,I,null)}}let F=M.children;for(let B=0,S=F.length;B<S;B++)x(F[B],R,O,C,A)}function b(M){M.target.removeEventListener("dispose",b);for(let O in c){let C=c[O],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}var t0={[Mo]:bo,[So]:Eo,[wo]:Ao,[zi]:To,[bo]:Mo,[Eo]:So,[Ao]:wo,[To]:zi};function e0(i,t){function e(){let G=!1,gt=new Se,vt=null,Ct=new Se(0,0,0,0);return{setMask:function(ft){vt!==ft&&!G&&(i.colorMask(ft,ft,ft,ft),vt=ft)},setLocked:function(ft){G=ft},setClear:function(ft,ot,Ut,Yt,be){be===!0&&(ft*=Yt,ot*=Yt,Ut*=Yt),gt.set(ft,ot,Ut,Yt),Ct.equals(gt)===!1&&(i.clearColor(ft,ot,Ut,Yt),Ct.copy(gt))},reset:function(){G=!1,vt=null,Ct.set(-1,0,0,0)}}}function n(){let G=!1,gt=!1,vt=null,Ct=null,ft=null;return{setReversed:function(ot){if(gt!==ot){let Ut=t.get("EXT_clip_control");ot?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),gt=ot;let Yt=ft;ft=null,this.setClear(Yt)}},getReversed:function(){return gt},setTest:function(ot){ot?J(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(ot){vt!==ot&&!G&&(i.depthMask(ot),vt=ot)},setFunc:function(ot){if(gt&&(ot=t0[ot]),Ct!==ot){switch(ot){case Mo:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case So:i.depthFunc(i.LESS);break;case zi:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case To:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=ot}},setLocked:function(ot){G=ot},setClear:function(ot){ft!==ot&&(gt&&(ot=1-ot),i.clearDepth(ot),ft=ot)},reset:function(){G=!1,vt=null,Ct=null,ft=null,gt=!1}}}function s(){let G=!1,gt=null,vt=null,Ct=null,ft=null,ot=null,Ut=null,Yt=null,be=null;return{setTest:function(de){G||(de?J(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(de){gt!==de&&!G&&(i.stencilMask(de),gt=de)},setFunc:function(de,qn,Fn){(vt!==de||Ct!==qn||ft!==Fn)&&(i.stencilFunc(de,qn,Fn),vt=de,Ct=qn,ft=Fn)},setOp:function(de,qn,Fn){(ot!==de||Ut!==qn||Yt!==Fn)&&(i.stencilOp(de,qn,Fn),ot=de,Ut=qn,Yt=Fn)},setLocked:function(de){G=de},setClear:function(de){be!==de&&(i.clearStencil(de),be=de)},reset:function(){G=!1,gt=null,vt=null,Ct=null,ft=null,ot=null,Ut=null,Yt=null,be=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,v=null,y=null,x=null,b=null,M=null,R=new Lt(0,0,0),O=0,C=!1,A=null,z=null,F=null,B=null,S=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,L=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(E)[1]),D=L>=1):E.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),D=L>=2);let U=null,k={},V=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),j=new Se().fromArray(V),at=new Se().fromArray(q);function nt(G,gt,vt,Ct){let ft=new Uint8Array(4),ot=i.createTexture();i.bindTexture(G,ot),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<vt;Ut++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(gt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ot}let H={};H[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(zi),ut(!1),ht(fc),J(i.CULL_FACE),tt(ai);function J(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function $(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function st(G,gt){return f[G]!==gt?(i.bindFramebuffer(G,gt),f[G]=gt,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function lt(G,gt){let vt=d,Ct=!1;if(G){vt=h.get(gt),vt===void 0&&(vt=[],h.set(gt,vt));let ft=G.textures;if(vt.length!==ft.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Ut=ft.length;ot<Ut;ot++)vt[ot]=i.COLOR_ATTACHMENT0+ot;vt.length=ft.length,Ct=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(vt)}function At(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let Zt={[bi]:i.FUNC_ADD,[Wl]:i.FUNC_SUBTRACT,[Xl]:i.FUNC_REVERSE_SUBTRACT};Zt[ql]=i.MIN,Zt[Yl]=i.MAX;let T={[Zl]:i.ZERO,[Jl]:i.ONE,[$l]:i.SRC_COLOR,[Kr]:i.SRC_ALPHA,[nh]:i.SRC_ALPHA_SATURATE,[th]:i.DST_COLOR,[jl]:i.DST_ALPHA,[Kl]:i.ONE_MINUS_SRC_COLOR,[jr]:i.ONE_MINUS_SRC_ALPHA,[eh]:i.ONE_MINUS_DST_COLOR,[Ql]:i.ONE_MINUS_DST_ALPHA,[ih]:i.CONSTANT_COLOR,[sh]:i.ONE_MINUS_CONSTANT_COLOR,[rh]:i.CONSTANT_ALPHA,[oh]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(G,gt,vt,Ct,ft,ot,Ut,Yt,be,de){if(G===ai){_===!0&&($(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),G!==Gl){if(G!==m||de!==C){if((p!==bi||x!==bi)&&(i.blendEquation(i.FUNC_ADD),p=bi,x=bi),de)switch(G){case ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,y=null,b=null,M=null,R.set(0,0,0),O=0,m=G,C=de}return}ft=ft||gt,ot=ot||vt,Ut=Ut||Ct,(gt!==p||ft!==x)&&(i.blendEquationSeparate(Zt[gt],Zt[ft]),p=gt,x=ft),(vt!==v||Ct!==y||ot!==b||Ut!==M)&&(i.blendFuncSeparate(T[vt],T[Ct],T[ot],T[Ut]),v=vt,y=Ct,b=ot,M=Ut),(Yt.equals(R)===!1||be!==O)&&(i.blendColor(Yt.r,Yt.g,Yt.b,be),R.copy(Yt),O=be),m=G,C=!1}function et(G,gt){G.side===Mn?$(i.CULL_FACE):J(i.CULL_FACE);let vt=G.side===Ke;gt&&(vt=!vt),ut(vt),G.blending===ti&&G.transparent===!1?tt(ai):tt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Ct=G.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),pt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(G){A!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),A=G)}function ht(G){G!==kl?(J(i.CULL_FACE),G!==z&&(G===fc?i.cullFace(i.BACK):G===Vl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),z=G}function Rt(G){G!==F&&(D&&i.lineWidth(G),F=G)}function pt(G,gt,vt){G?(J(i.POLYGON_OFFSET_FILL),(B!==gt||S!==vt)&&(i.polygonOffset(gt,vt),B=gt,S=vt)):$(i.POLYGON_OFFSET_FILL)}function It(G){G?J(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function qt(G){G===void 0&&(G=i.TEXTURE0+I-1),U!==G&&(i.activeTexture(G),U=G)}function fe(G,gt,vt){vt===void 0&&(U===null?vt=i.TEXTURE0+I-1:vt=U);let Ct=k[vt];Ct===void 0&&(Ct={type:void 0,texture:void 0},k[vt]=Ct),(Ct.type!==G||Ct.texture!==gt)&&(U!==vt&&(i.activeTexture(vt),U=vt),i.bindTexture(G,gt||H[G]),Ct.type=G,Ct.texture=gt)}function N(){let G=k[U];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function rt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Bt(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(G){j.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),j.copy(G))}function Gt(G){at.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),at.copy(G))}function zt(G,gt){let vt=c.get(gt);vt===void 0&&(vt=new WeakMap,c.set(gt,vt));let Ct=vt.get(G);Ct===void 0&&(Ct=i.getUniformBlockIndex(gt,G.name),vt.set(G,Ct))}function Mt(G,gt){let Ct=c.get(gt).get(G);l.get(gt)!==Ct&&(i.uniformBlockBinding(gt,Ct,G.__bindingPointIndex),l.set(gt,Ct))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},U=null,k={},f={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,v=null,y=null,x=null,b=null,M=null,R=new Lt(0,0,0),O=0,C=!1,A=null,z=null,F=null,B=null,S=null,j.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:$,bindFramebuffer:st,drawBuffers:lt,useProgram:At,setBlending:tt,setMaterial:et,setFlipSided:ut,setCullFace:ht,setLineWidth:Rt,setPolygonOffset:pt,setScissorTest:It,activeTexture:qt,bindTexture:fe,unbindTexture:N,compressedTexImage2D:w,compressedTexImage3D:Y,texImage2D:Bt,texImage3D:mt,updateUBOMapping:zt,uniformBlockBinding:Mt,texStorage2D:xt,texStorage3D:Ft,texSubImage2D:it,texSubImage3D:ct,compressedTexSubImage2D:rt,compressedTexSubImage3D:Nt,scissor:wt,viewport:Gt,reset:Kt}}function n0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,w){return d?new OffscreenCanvas(N,w):Qs("canvas")}function _(N,w,Y){let it=1,ct=fe(N);if((ct.width>Y||ct.height>Y)&&(it=Y/Math.max(ct.width,ct.height)),it<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let rt=Math.floor(it*ct.width),Nt=Math.floor(it*ct.height);f===void 0&&(f=g(rt,Nt));let xt=w?g(rt,Nt):f;return xt.width=rt,xt.height=Nt,xt.getContext("2d").drawImage(N,0,0,rt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+rt+"x"+Nt+")."),xt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,w,Y,it,ct=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let rt=w;if(w===i.RED&&(Y===i.FLOAT&&(rt=i.R32F),Y===i.HALF_FLOAT&&(rt=i.R16F),Y===i.UNSIGNED_BYTE&&(rt=i.R8)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.R8UI),Y===i.UNSIGNED_SHORT&&(rt=i.R16UI),Y===i.UNSIGNED_INT&&(rt=i.R32UI),Y===i.BYTE&&(rt=i.R8I),Y===i.SHORT&&(rt=i.R16I),Y===i.INT&&(rt=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(rt=i.RG32F),Y===i.HALF_FLOAT&&(rt=i.RG16F),Y===i.UNSIGNED_BYTE&&(rt=i.RG8)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Y===i.UNSIGNED_INT&&(rt=i.RG32UI),Y===i.BYTE&&(rt=i.RG8I),Y===i.SHORT&&(rt=i.RG16I),Y===i.INT&&(rt=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Y===i.UNSIGNED_INT&&(rt=i.RGB32UI),Y===i.BYTE&&(rt=i.RGB8I),Y===i.SHORT&&(rt=i.RGB16I),Y===i.INT&&(rt=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Y===i.BYTE&&(rt=i.RGBA8I),Y===i.SHORT&&(rt=i.RGBA16I),Y===i.INT&&(rt=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),w===i.RGBA){let Nt=ct?Ks:ae.getTransfer(it);Y===i.FLOAT&&(rt=i.RGBA32F),Y===i.HALF_FLOAT&&(rt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(rt=Nt===pe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function x(N,w){let Y;return N?w===null||w===Ei||w===Cs?Y=i.DEPTH24_STENCIL8:w===bn?Y=i.DEPTH32F_STENCIL8:w===Es&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ei||w===Cs?Y=i.DEPTH_COMPONENT24:w===bn?Y=i.DEPTH_COMPONENT32F:w===Es&&(Y=i.DEPTH_COMPONENT16),Y}function b(N,w){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==nn&&N.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function M(N){let w=N.target;w.removeEventListener("dispose",M),O(w),w.isVideoTexture&&u.delete(w)}function R(N){let w=N.target;w.removeEventListener("dispose",R),A(w)}function O(N){let w=n.get(N);if(w.__webglInit===void 0)return;let Y=N.source,it=h.get(Y);if(it){let ct=it[w.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&C(N),Object.keys(it).length===0&&h.delete(Y)}n.remove(N)}function C(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let Y=N.source,it=h.get(Y);delete it[w.__cacheKey],o.memory.textures--}function A(N){let w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let ct=0;ct<w.__webglFramebuffer[it].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[it][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Y=N.textures;for(let it=0,ct=Y.length;it<ct;it++){let rt=n.get(Y[it]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(Y[it])}n.remove(N)}let z=0;function F(){z=0}function B(){let N=z;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),z+=1,N}function S(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function I(N,w){let Y=n.get(N);if(N.isVideoTexture&&It(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){let it=N.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(Y,N,w);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function D(N,w){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){H(Y,N,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function L(N,w){let Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){H(Y,N,w);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function E(N,w){let Y=n.get(N);if(N.version>0&&Y.__version!==N.version){J(Y,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let U={[Qr]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},k={[nn]:i.NEAREST,[xh]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},V={[Mh]:i.NEVER,[Ah]:i.ALWAYS,[bh]:i.LESS,[wc]:i.LEQUAL,[Sh]:i.EQUAL,[Eh]:i.GEQUAL,[wh]:i.GREATER,[Th]:i.NOTEQUAL};function q(N,w){if(w.type===bn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===fn||w.magFilter===Po||w.magFilter===xr||w.magFilter===Ti||w.minFilter===fn||w.minFilter===Po||w.minFilter===xr||w.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,U[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,U[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,U[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,k[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,k[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,V[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===nn||w.minFilter!==xr&&w.minFilter!==Ti||w.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function j(N,w){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",M));let it=w.source,ct=h.get(it);ct===void 0&&(ct={},h.set(it,ct));let rt=S(w);if(rt!==N.__cacheKey){ct[rt]===void 0&&(ct[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ct[rt].usedTimes++;let Nt=ct[N.__cacheKey];Nt!==void 0&&(ct[N.__cacheKey].usedTimes--,Nt.usedTimes===0&&C(w)),N.__cacheKey=rt,N.__webglTexture=ct[rt].texture}return Y}function at(N,w,Y){return Math.floor(Math.floor(N/Y)/w)}function nt(N,w,Y,it){let rt=N.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,it,w.data);else{rt.sort((mt,wt)=>mt.start-wt.start);let Nt=0;for(let mt=1;mt<rt.length;mt++){let wt=rt[Nt],Gt=rt[mt],zt=wt.start+wt.count,Mt=at(Gt.start,w.width,4),Kt=at(wt.start,w.width,4);Gt.start<=zt+1&&Mt===Kt&&at(Gt.start+Gt.count-1,w.width,4)===Mt?wt.count=Math.max(wt.count,Gt.start+Gt.count-wt.start):(++Nt,rt[Nt]=Gt)}rt.length=Nt+1;let xt=i.getParameter(i.UNPACK_ROW_LENGTH),Ft=i.getParameter(i.UNPACK_SKIP_PIXELS),Bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let mt=0,wt=rt.length;mt<wt;mt++){let Gt=rt[mt],zt=Math.floor(Gt.start/4),Mt=Math.ceil(Gt.count/4),Kt=zt%w.width,G=Math.floor(zt/w.width),gt=Mt,vt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),e.texSubImage2D(i.TEXTURE_2D,0,Kt,G,gt,vt,Y,it,w.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,Bt)}}function H(N,w,Y){let it=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=i.TEXTURE_3D);let ct=j(N,w),rt=w.source;e.bindTexture(it,N.__webglTexture,i.TEXTURE0+Y);let Nt=n.get(rt);if(rt.version!==Nt.__version||ct===!0){e.activeTexture(i.TEXTURE0+Y);let xt=ae.getPrimaries(ae.workingColorSpace),Ft=w.colorSpace===li?null:ae.getPrimaries(w.colorSpace),Bt=w.colorSpace===li||xt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let mt=_(w.image,!1,s.maxTextureSize);mt=qt(w,mt);let wt=r.convert(w.format,w.colorSpace),Gt=r.convert(w.type),zt=y(w.internalFormat,wt,Gt,w.colorSpace,w.isVideoTexture);q(it,w);let Mt,Kt=w.mipmaps,G=w.isVideoTexture!==!0,gt=Nt.__version===void 0||ct===!0,vt=rt.dataReady,Ct=b(w,mt);if(w.isDepthTexture)zt=x(w.format===Rs,w.type),gt&&(G?e.texStorage2D(i.TEXTURE_2D,1,zt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,zt,mt.width,mt.height,0,wt,Gt,null));else if(w.isDataTexture)if(Kt.length>0){G&&gt&&e.texStorage2D(i.TEXTURE_2D,Ct,zt,Kt[0].width,Kt[0].height);for(let ft=0,ot=Kt.length;ft<ot;ft++)Mt=Kt[ft],G?vt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,wt,Gt,Mt.data):e.texImage2D(i.TEXTURE_2D,ft,zt,Mt.width,Mt.height,0,wt,Gt,Mt.data);w.generateMipmaps=!1}else G?(gt&&e.texStorage2D(i.TEXTURE_2D,Ct,zt,mt.width,mt.height),vt&&nt(w,mt,wt,Gt)):e.texImage2D(i.TEXTURE_2D,0,zt,mt.width,mt.height,0,wt,Gt,mt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){G&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,zt,Kt[0].width,Kt[0].height,mt.depth);for(let ft=0,ot=Kt.length;ft<ot;ft++)if(Mt=Kt[ft],w.format!==mn)if(wt!==null)if(G){if(vt)if(w.layerUpdates.size>0){let Ut=Lc(Mt.width,Mt.height,w.format,w.type);for(let Yt of w.layerUpdates){let be=Mt.data.subarray(Yt*Ut/Mt.data.BYTES_PER_ELEMENT,(Yt+1)*Ut/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Yt,Mt.width,Mt.height,1,wt,be)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Mt.width,Mt.height,mt.depth,wt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,zt,Mt.width,Mt.height,mt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,Mt.width,Mt.height,mt.depth,wt,Gt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,zt,Mt.width,Mt.height,mt.depth,0,wt,Gt,Mt.data)}else{G&&gt&&e.texStorage2D(i.TEXTURE_2D,Ct,zt,Kt[0].width,Kt[0].height);for(let ft=0,ot=Kt.length;ft<ot;ft++)Mt=Kt[ft],w.format!==mn?wt!==null?G?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,wt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,zt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?vt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Mt.width,Mt.height,wt,Gt,Mt.data):e.texImage2D(i.TEXTURE_2D,ft,zt,Mt.width,Mt.height,0,wt,Gt,Mt.data)}else if(w.isDataArrayTexture)if(G){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,zt,mt.width,mt.height,mt.depth),vt)if(w.layerUpdates.size>0){let ft=Lc(mt.width,mt.height,w.format,w.type);for(let ot of w.layerUpdates){let Ut=mt.data.subarray(ot*ft/mt.data.BYTES_PER_ELEMENT,(ot+1)*ft/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,mt.width,mt.height,1,wt,Gt,Ut)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,wt,Gt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,mt.width,mt.height,mt.depth,0,wt,Gt,mt.data);else if(w.isData3DTexture)G?(gt&&e.texStorage3D(i.TEXTURE_3D,Ct,zt,mt.width,mt.height,mt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,wt,Gt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,zt,mt.width,mt.height,mt.depth,0,wt,Gt,mt.data);else if(w.isFramebufferTexture){if(gt)if(G)e.texStorage2D(i.TEXTURE_2D,Ct,zt,mt.width,mt.height);else{let ft=mt.width,ot=mt.height;for(let Ut=0;Ut<Ct;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,zt,ft,ot,0,wt,Gt,null),ft>>=1,ot>>=1}}else if(Kt.length>0){if(G&&gt){let ft=fe(Kt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,zt,ft.width,ft.height)}for(let ft=0,ot=Kt.length;ft<ot;ft++)Mt=Kt[ft],G?vt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,wt,Gt,Mt):e.texImage2D(i.TEXTURE_2D,ft,zt,wt,Gt,Mt);w.generateMipmaps=!1}else if(G){if(gt){let ft=fe(mt);e.texStorage2D(i.TEXTURE_2D,Ct,zt,ft.width,ft.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Gt,mt)}else e.texImage2D(i.TEXTURE_2D,0,zt,wt,Gt,mt);m(w)&&p(it),Nt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function J(N,w,Y){if(w.image.length!==6)return;let it=j(N,w),ct=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Y);let rt=n.get(ct);if(ct.version!==rt.__version||it===!0){e.activeTexture(i.TEXTURE0+Y);let Nt=ae.getPrimaries(ae.workingColorSpace),xt=w.colorSpace===li?null:ae.getPrimaries(w.colorSpace),Ft=w.colorSpace===li||Nt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Bt=w.isCompressedTexture||w.image[0].isCompressedTexture,mt=w.image[0]&&w.image[0].isDataTexture,wt=[];for(let ot=0;ot<6;ot++)!Bt&&!mt?wt[ot]=_(w.image[ot],!0,s.maxCubemapSize):wt[ot]=mt?w.image[ot].image:w.image[ot],wt[ot]=qt(w,wt[ot]);let Gt=wt[0],zt=r.convert(w.format,w.colorSpace),Mt=r.convert(w.type),Kt=y(w.internalFormat,zt,Mt,w.colorSpace),G=w.isVideoTexture!==!0,gt=rt.__version===void 0||it===!0,vt=ct.dataReady,Ct=b(w,Gt);q(i.TEXTURE_CUBE_MAP,w);let ft;if(Bt){G&&gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Kt,Gt.width,Gt.height);for(let ot=0;ot<6;ot++){ft=wt[ot].mipmaps;for(let Ut=0;Ut<ft.length;Ut++){let Yt=ft[Ut];w.format!==mn?zt!==null?G?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut,0,0,Yt.width,Yt.height,zt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut,Kt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut,0,0,Yt.width,Yt.height,zt,Mt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut,Kt,Yt.width,Yt.height,0,zt,Mt,Yt.data)}}}else{if(ft=w.mipmaps,G&&gt){ft.length>0&&Ct++;let ot=fe(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Kt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(mt){G?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,wt[ot].width,wt[ot].height,zt,Mt,wt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Kt,wt[ot].width,wt[ot].height,0,zt,Mt,wt[ot].data);for(let Ut=0;Ut<ft.length;Ut++){let be=ft[Ut].image[ot].image;G?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut+1,0,0,be.width,be.height,zt,Mt,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut+1,Kt,be.width,be.height,0,zt,Mt,be.data)}}else{G?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,zt,Mt,wt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Kt,zt,Mt,wt[ot]);for(let Ut=0;Ut<ft.length;Ut++){let Yt=ft[Ut];G?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut+1,0,0,zt,Mt,Yt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut+1,Kt,zt,Mt,Yt.image[ot])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),rt.__version=ct.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function $(N,w,Y,it,ct,rt){let Nt=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),Ft=y(Y.internalFormat,Nt,xt,Y.colorSpace),Bt=n.get(w),mt=n.get(Y);if(mt.__renderTarget=w,!Bt.__hasExternalTextures){let wt=Math.max(1,w.width>>rt),Gt=Math.max(1,w.height>>rt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,rt,Ft,wt,Gt,w.depth,0,Nt,xt,null):e.texImage2D(ct,rt,Ft,wt,Gt,0,Nt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),pt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,ct,mt.__webglTexture,0,Rt(w)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,ct,mt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(N,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let it=w.depthTexture,ct=it&&it.isDepthTexture?it.type:null,rt=x(w.stencilBuffer,ct),Nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=Rt(w);pt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,rt,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,rt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,N)}else{let it=w.textures;for(let ct=0;ct<it.length;ct++){let rt=it[ct],Nt=r.convert(rt.format,rt.colorSpace),xt=r.convert(rt.type),Ft=y(rt.internalFormat,Nt,xt,rt.colorSpace),Bt=Rt(w);Y&&pt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Ft,w.width,w.height):pt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,Ft,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(w.depthTexture);it.__renderTarget=w,(!it.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),I(w.depthTexture,0);let ct=it.__webglTexture,rt=Rt(w);if(w.depthTexture.format===vs)pt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(w.depthTexture.format===Rs)pt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function At(N){let w=n.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let it=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let ct=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",ct)};it.addEventListener("dispose",ct),w.__depthDisposeCallback=ct}w.__boundDepthTexture=it}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let it=N.texture.mipmaps;it&&it.length>0?lt(w.__webglFramebuffer[0],N):lt(w.__webglFramebuffer,N)}else if(Y){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=i.createRenderbuffer(),st(w.__webglDepthbuffer[it],N,!1);else{let ct=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,rt)}}else{let it=N.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),st(w.__webglDepthbuffer,N,!1);else{let ct=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,rt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(N,w,Y){let it=n.get(N);w!==void 0&&$(it.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&At(N)}function T(N){let w=N.texture,Y=n.get(N),it=n.get(w);N.addEventListener("dispose",R);let ct=N.textures,rt=N.isWebGLCubeRenderTarget===!0,Nt=ct.length>1;if(Nt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=w.version,o.memory.textures++),rt){Y.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[xt]=[];for(let Ft=0;Ft<w.mipmaps.length;Ft++)Y.__webglFramebuffer[xt][Ft]=i.createFramebuffer()}else Y.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let xt=0;xt<w.mipmaps.length;xt++)Y.__webglFramebuffer[xt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let xt=0,Ft=ct.length;xt<Ft;xt++){let Bt=n.get(ct[xt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&pt(N)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let xt=0;xt<ct.length;xt++){let Ft=ct[xt];Y.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[xt]);let Bt=r.convert(Ft.format,Ft.colorSpace),mt=r.convert(Ft.type),wt=y(Ft.internalFormat,Bt,mt,Ft.colorSpace,N.isXRRenderTarget===!0),Gt=Rt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,wt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),st(Y.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),q(i.TEXTURE_CUBE_MAP,w);for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ft=0;Ft<w.mipmaps.length;Ft++)$(Y.__webglFramebuffer[xt][Ft],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ft);else $(Y.__webglFramebuffer[xt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let xt=0,Ft=ct.length;xt<Ft;xt++){let Bt=ct[xt],mt=n.get(Bt),wt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(wt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,mt.__webglTexture),q(wt,Bt),$(Y.__webglFramebuffer,N,Bt,i.COLOR_ATTACHMENT0+xt,wt,0),m(Bt)&&p(wt)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(xt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,it.__webglTexture),q(xt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ft=0;Ft<w.mipmaps.length;Ft++)$(Y.__webglFramebuffer[Ft],N,w,i.COLOR_ATTACHMENT0,xt,Ft);else $(Y.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,xt,0);m(w)&&p(xt),e.unbindTexture()}N.depthBuffer&&At(N)}function tt(N){let w=N.textures;for(let Y=0,it=w.length;Y<it;Y++){let ct=w[Y];if(m(ct)){let rt=v(N),Nt=n.get(ct).__webglTexture;e.bindTexture(rt,Nt),p(rt),e.unbindTexture()}}}let et=[],ut=[];function ht(N){if(N.samples>0){if(pt(N)===!1){let w=N.textures,Y=N.width,it=N.height,ct=i.COLOR_BUFFER_BIT,rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(N),xt=w.length>1;if(xt)for(let Bt=0;Bt<w.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Ft=N.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Bt=0;Bt<w.length;Bt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);let mt=n.get(w[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,Y,it,0,0,Y,it,ct,i.NEAREST),l===!0&&(et.length=0,ut.length=0,et.push(i.COLOR_ATTACHMENT0+Bt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(et.push(rt),ut.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Bt=0;Bt<w.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);let mt=n.get(w[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Rt(N){return Math.min(s.maxSamples,N.samples)}function pt(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function It(N){let w=o.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function qt(N,w){let Y=N.colorSpace,it=N.format,ct=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==ki&&Y!==li&&(ae.getTransfer(Y)===pe?(it!==mn||ct!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function fe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=L,this.setTextureCube=E,this.rebindTextures=Zt,this.setupRenderTarget=T,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=$,this.useMultisampledRTT=pt}function i0(i,t){function e(n,s=li){let r,o=ae.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Do)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===_c)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===Mc)return i.ALPHA;if(n===bc)return i.RGB;if(n===mn)return i.RGBA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Rs)return i.DEPTH_STENCIL;if(n===No)return i.RED;if(n===Fo)return i.RED_INTEGER;if(n===Sc)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===Bo)return i.RGBA_INTEGER;if(n===_r||n===vr||n===yr||n===Mr)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===ko||n===Vo||n===Ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Wo||n===Xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===Wo)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qo||n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===jo||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ta)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ea)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===na)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ia)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ra)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oa||n===aa||n===ca)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oa)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===la||n===ha||n===ua||n===fa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===la)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var s0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r0=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:s0,fragmentShader:r0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Xc,p={},v=e.getContextAttributes(),y=null,x=null,b=[],M=[],R=new ce,O=null,C=new tn;C.viewport=new Se;let A=new tn;A.viewport=new Se;let z=[C,A],F=new yo,B=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=b[H];return J===void 0&&(J=new ws,b[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=b[H];return J===void 0&&(J=new ws,b[H]=J),J.getGripSpace()},this.getHand=function(H){let J=b[H];return J===void 0&&(J=new ws,b[H]=J),J.getHandSpace()};function I(H){let J=M.indexOf(H.inputSource);if(J===-1)return;let $=b[J];$!==void 0&&($.update(H.inputSource,H.frame,c||o),$.dispatchEvent({type:H.type,data:H.inputSource}))}function D(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",L);for(let H=0;H<b.length;H++){let J=M[H];J!==null&&(M[H]=null,b[H].disconnect(J))}B=null,S=null,m.reset();for(let H in p)delete p[H];t.setRenderTarget(y),d=null,h=null,f=null,s=null,x=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",D),s.addEventListener("inputsourceschange",L),v.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,st=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=v.stencil?Rs:vs,st=v.stencil?Cs:Ei);let At={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(At),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new zn(h.textureWidth,h.textureHeight,{format:mn,type:Dn,depthTexture:new lr(h.textureWidth,h.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let $={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new zn(d.framebufferWidth,d.framebufferHeight,{format:mn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L(H){for(let J=0;J<H.removed.length;J++){let $=H.removed[J],st=M.indexOf($);st>=0&&(M[st]=null,b[st].disconnect($))}for(let J=0;J<H.added.length;J++){let $=H.added[J],st=M.indexOf($);if(st===-1){for(let At=0;At<b.length;At++)if(At>=M.length){M.push($),st=At;break}else if(M[At]===null){M[At]=$,st=At;break}if(st===-1)break}let lt=b[st];lt&&lt.connect($)}}let E=new Z,U=new Z;function k(H,J,$){E.setFromMatrixPosition(J.matrixWorld),U.setFromMatrixPosition($.matrixWorld);let st=E.distanceTo(U),lt=J.projectionMatrix.elements,At=$.projectionMatrix.elements,Zt=lt[14]/(lt[10]-1),T=lt[14]/(lt[10]+1),tt=(lt[9]+1)/lt[5],et=(lt[9]-1)/lt[5],ut=(lt[8]-1)/lt[0],ht=(At[8]+1)/At[0],Rt=Zt*ut,pt=Zt*ht,It=st/(-ut+ht),qt=It*-ut;if(J.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(qt),H.translateZ(It),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),lt[10]===-1)H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let fe=Zt+It,N=T+It,w=Rt-qt,Y=pt+(st-qt),it=tt*T/N*fe,ct=et*T/N*fe;H.projectionMatrix.makePerspective(w,Y,it,ct,fe,N),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function V(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let J=H.near,$=H.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&($=m.depthFar)),F.near=A.near=C.near=J,F.far=A.far=C.far=$,(B!==F.near||S!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,S=F.far),F.layers.mask=H.layers.mask|6,C.layers.mask=F.layers.mask&3,A.layers.mask=F.layers.mask&5;let st=H.parent,lt=F.cameras;V(F,st);for(let At=0;At<lt.length;At++)V(lt[At],st);lt.length===2?k(F,C,A):F.projectionMatrix.copy(C.projectionMatrix),q(H,F,st)};function q(H,J,$){$===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy($.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ys*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(H){return p[H]};let j=null;function at(H,J){if(u=J.getViewerPose(c||o),g=J,u!==null){let $=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let st=!1;$.length!==F.cameras.length&&(F.cameras.length=0,st=!0);for(let T=0;T<$.length;T++){let tt=$[T],et=null;if(d!==null)et=d.getViewport(tt);else{let ht=f.getViewSubImage(h,tt);et=ht.viewport,T===0&&(t.setRenderTargetTextures(x,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(x))}let ut=z[T];ut===void 0&&(ut=new tn,ut.layers.enable(T),ut.viewport=new Se,z[T]=ut),ut.matrix.fromArray(tt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(tt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(et.x,et.y,et.width,et.height),T===0&&(F.matrix.copy(ut.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),st===!0&&F.cameras.push(ut)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let T=f.getDepthInformation($[0]);T&&T.isValid&&T.texture&&m.init(T,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let T=0;T<$.length;T++){let tt=$[T].camera;if(tt){let et=p[tt];et||(et=new hr,p[tt]=et);let ut=f.getCameraImage(tt);et.sourceTexture=ut}}}}for(let $=0;$<b.length;$++){let st=M[$],lt=b[$];st!==null&&lt!==void 0&&lt.update(st,J,c||o)}j&&j(H,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let nt=new nu;nt.setAnimationLoop(at),this.setAnimationLoop=function(H){j=H},this.dispose=function(){}}},$i=new yn,o0=new ie;function a0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,$i.copy(x),$i.x*=-1,$i.y*=-1,$i.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler($i)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=s[v.id];x===void 0&&(g(v),x=u(v),s[v.id]=x,v.addEventListener("dispose",m));let b=y.program;n.updateUBOMapping(v,b);let M=t.render.frame;r[v.id]!==M&&(h(v),r[v.id]=M)}function u(v){let y=f();v.__bindingPointIndex=y;let x=i.createBuffer(),b=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let y=s[v.id],x=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,R=x.length;M<R;M++){let O=Array.isArray(x[M])?x[M]:[x[M]];for(let C=0,A=O.length;C<A;C++){let z=O[C];if(d(z,M,C,b)===!0){let F=z.__offset,B=Array.isArray(z.value)?z.value:[z.value],S=0;for(let I=0;I<B.length;I++){let D=B[I],L=_(D);typeof D=="number"||typeof D=="boolean"?(z.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,F+S,z.__data)):D.isMatrix3?(z.__data[0]=D.elements[0],z.__data[1]=D.elements[1],z.__data[2]=D.elements[2],z.__data[3]=0,z.__data[4]=D.elements[3],z.__data[5]=D.elements[4],z.__data[6]=D.elements[5],z.__data[7]=0,z.__data[8]=D.elements[6],z.__data[9]=D.elements[7],z.__data[10]=D.elements[8],z.__data[11]=0):(D.toArray(z.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,x,b){let M=v.value,R=y+"_"+x;if(b[R]===void 0)return typeof M=="number"||typeof M=="boolean"?b[R]=M:b[R]=M.clone(),!0;{let O=b[R];if(typeof M=="number"||typeof M=="boolean"){if(O!==M)return b[R]=M,!0}else if(O.equals(M)===!1)return O.copy(M),!0}return!1}function g(v){let y=v.uniforms,x=0,b=16;for(let R=0,O=y.length;R<O;R++){let C=Array.isArray(y[R])?y[R]:[y[R]];for(let A=0,z=C.length;A<z;A++){let F=C[A],B=Array.isArray(F.value)?F.value:[F.value];for(let S=0,I=B.length;S<I;S++){let D=B[S],L=_(D),E=x%b,U=E%L.boundary,k=E+U;x+=U,k!==0&&b-k<L.storage&&(x+=b-k),F.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=L.storage}}}let M=x%b;return M>0&&(x+=b-M),v.__size=x,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ds=class{constructor(t={}){let{canvas:e=Ch(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=Ne;let M=0,R=0,O=null,C=-1,A=null,z=new Se,F=new Se,B=null,S=new Lt(0),I=0,D=e.width,L=e.height,E=1,U=null,k=null,V=new Se(0,0,D,L),q=new Se(0,0,D,L),j=!1,at=new Ts,nt=!1,H=!1,J=new ie,$=new Z,st=new Se,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Zt(){return O===null?E:1}let T=n;function tt(P,W){return e.getContext(P,W)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ft,!1),T===null){let W="webgl2";if(T=tt(W,P),T===null)throw tt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let et,ut,ht,Rt,pt,It,qt,fe,N,w,Y,it,ct,rt,Nt,xt,Ft,Bt,mt,wt,Gt,zt,Mt,Kt;function G(){et=new Em(T),et.init(),zt=new i0(T,et),ut=new vm(T,et,t,zt),ht=new e0(T,et),ut.reversedDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),Rt=new Rm(T),pt=new Hg,It=new n0(T,et,ht,pt,ut,zt,Rt),qt=new Mm(x),fe=new Tm(x),N=new Nf(T),Mt=new xm(T,N),w=new Am(T,N,Rt,Mt),Y=new Pm(T,w,N,Rt),mt=new Im(T,ut,It),xt=new ym(pt),it=new Vg(x,qt,fe,et,ut,Mt,xt),ct=new a0(x,pt),rt=new Wg,Nt=new $g(et),Bt=new gm(x,qt,fe,ht,Y,d,l),Ft=new Qg(x,Y,ut),Kt=new c0(T,Rt,ut,ht),wt=new _m(T,et,Rt),Gt=new Cm(T,et,Rt),Rt.programs=it.programs,x.capabilities=ut,x.extensions=et,x.properties=pt,x.renderLists=rt,x.shadowMap=Ft,x.state=ht,x.info=Rt}G();let gt=new qc(x,T);this.xr=gt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let P=et.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=et.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(P){P!==void 0&&(E=P,this.setSize(D,L,!1))},this.getSize=function(P){return P.set(D,L)},this.setSize=function(P,W,K=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=P,L=W,e.width=Math.floor(P*E),e.height=Math.floor(W*E),K===!0&&(e.style.width=P+"px",e.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(D*E,L*E).floor()},this.setDrawingBufferSize=function(P,W,K){D=P,L=W,E=K,e.width=Math.floor(P*K),e.height=Math.floor(W*K),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(V)},this.setViewport=function(P,W,K,Q){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,W,K,Q),ht.viewport(z.copy(V).multiplyScalar(E).round())},this.getScissor=function(P){return P.copy(q)},this.setScissor=function(P,W,K,Q){P.isVector4?q.set(P.x,P.y,P.z,P.w):q.set(P,W,K,Q),ht.scissor(F.copy(q).multiplyScalar(E).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(P){ht.setScissorTest(j=P)},this.setOpaqueSort=function(P){U=P},this.setTransparentSort=function(P){k=P},this.getClearColor=function(P){return P.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,K=!0){let Q=0;if(P){let X=!1;if(O!==null){let dt=O.texture.format;X=dt===Bo||dt===Oo||dt===Fo}if(X){let dt=O.texture.type,bt=dt===Dn||dt===Ei||dt===Es||dt===Cs||dt===Do||dt===Uo,Pt=Bt.getClearColor(),Tt=Bt.getClearAlpha(),Ht=Pt.r,Xt=Pt.g,kt=Pt.b;bt?(g[0]=Ht,g[1]=Xt,g[2]=kt,g[3]=Tt,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=Ht,_[1]=Xt,_[2]=kt,_[3]=Tt,T.clearBufferiv(T.COLOR,0,_))}else Q|=T.COLOR_BUFFER_BIT}W&&(Q|=T.DEPTH_BUFFER_BIT),K&&(Q|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Bt.dispose(),rt.dispose(),Nt.dispose(),pt.dispose(),qt.dispose(),fe.dispose(),Y.dispose(),Mt.dispose(),Kt.dispose(),it.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Fn),gt.removeEventListener("sessionend",rl),Li.stop()};function vt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let P=Rt.autoReset,W=Ft.enabled,K=Ft.autoUpdate,Q=Ft.needsUpdate,X=Ft.type;G(),Rt.autoReset=P,Ft.enabled=W,Ft.autoUpdate=K,Ft.needsUpdate=Q,Ft.type=X}function ft(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ot(P){let W=P.target;W.removeEventListener("dispose",ot),Ut(W)}function Ut(P){Yt(P),pt.remove(P)}function Yt(P){let W=pt.get(P).programs;W!==void 0&&(W.forEach(function(K){it.releaseProgram(K)}),P.isShaderMaterial&&it.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,K,Q,X,dt){W===null&&(W=lt);let bt=X.isMesh&&X.matrixWorld.determinant()<0,Pt=Ru(P,W,K,Q,X);ht.setMaterial(Q,bt);let Tt=K.index,Ht=1;if(Q.wireframe===!0){if(Tt=w.getWireframeAttribute(K),Tt===void 0)return;Ht=2}let Xt=K.drawRange,kt=K.attributes.position,ee=Xt.start*Ht,me=(Xt.start+Xt.count)*Ht;dt!==null&&(ee=Math.max(ee,dt.start*Ht),me=Math.min(me,(dt.start+dt.count)*Ht)),Tt!==null?(ee=Math.max(ee,0),me=Math.min(me,Tt.count)):kt!=null&&(ee=Math.max(ee,0),me=Math.min(me,kt.count));let Ie=me-ee;if(Ie<0||Ie===1/0)return;Mt.setup(X,Q,Pt,K,Tt);let we,ye=wt;if(Tt!==null&&(we=N.get(Tt),ye=Gt,ye.setIndex(we)),X.isMesh)Q.wireframe===!0?(ht.setLineWidth(Q.wireframeLinewidth*Zt()),ye.setMode(T.LINES)):ye.setMode(T.TRIANGLES);else if(X.isLine){let Vt=Q.linewidth;Vt===void 0&&(Vt=1),ht.setLineWidth(Vt*Zt()),X.isLineSegments?ye.setMode(T.LINES):X.isLineLoop?ye.setMode(T.LINE_LOOP):ye.setMode(T.LINE_STRIP)}else X.isPoints?ye.setMode(T.POINTS):X.isSprite&&ye.setMode(T.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ye.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Vt=X._multiDrawStarts,Ce=X._multiDrawCounts,ue=X._multiDrawCount,cn=Tt?N.get(Tt).bytesPerElement:1,is=pt.get(Q).currentProgram.getUniforms();for(let ln=0;ln<ue;ln++)is.setValue(T,"_gl_DrawID",ln),ye.render(Vt[ln]/cn,Ce[ln])}else if(X.isInstancedMesh)ye.renderInstances(ee,Ie,X.count);else if(K.isInstancedBufferGeometry){let Vt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ce=Math.min(K.instanceCount,Vt);ye.renderInstances(ee,Ie,Ce)}else ye.render(ee,Ie)};function be(P,W,K){P.transparent===!0&&P.side===Mn&&P.forceSinglePass===!1?(P.side=Ke,P.needsUpdate=!0,Rr(P,W,K),P.side=Qn,P.needsUpdate=!0,Rr(P,W,K),P.side=Mn):Rr(P,W,K)}this.compile=function(P,W,K=null){K===null&&(K=P),p=Nt.get(K),p.init(W),y.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),P!==K&&P.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let Q=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let dt=X.material;if(dt)if(Array.isArray(dt))for(let bt=0;bt<dt.length;bt++){let Pt=dt[bt];be(Pt,K,X),Q.add(Pt)}else be(dt,K,X),Q.add(dt)}),p=y.pop(),Q},this.compileAsync=function(P,W,K=null){let Q=this.compile(P,W,K);return new Promise(X=>{function dt(){if(Q.forEach(function(bt){pt.get(bt).currentProgram.isReady()&&Q.delete(bt)}),Q.size===0){X(P);return}setTimeout(dt,10)}et.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let de=null;function qn(P){de&&de(P)}function Fn(){Li.stop()}function rl(){Li.start()}let Li=new nu;Li.setAnimationLoop(qn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(P){de=P,gt.setAnimationLoop(P),P===null?Li.stop():Li.start()},gt.addEventListener("sessionstart",Fn),gt.addEventListener("sessionend",rl),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(W),W=gt.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,W,O),p=Nt.get(P,y.length),p.init(W),y.push(p),J.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),at.setFromProjectionMatrix(J,In,W.reversedDepth),H=this.localClippingEnabled,nt=xt.init(this.clippingPlanes,H),m=rt.get(P,v.length),m.init(),v.push(m),gt.enabled===!0&&gt.isPresenting===!0){let dt=x.xr.getDepthSensingMesh();dt!==null&&Pa(dt,W,-1/0,x.sortObjects)}Pa(P,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(U,k),At=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,At&&Bt.addToRenderList(m,P),this.info.render.frame++,nt===!0&&xt.beginShadows();let K=p.state.shadowsArray;Ft.render(K,P,W),nt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){let dt=W.cameras;if(X.length>0)for(let bt=0,Pt=dt.length;bt<Pt;bt++){let Tt=dt[bt];al(Q,X,P,Tt)}At&&Bt.render(P);for(let bt=0,Pt=dt.length;bt<Pt;bt++){let Tt=dt[bt];ol(m,P,Tt,Tt.viewport)}}else X.length>0&&al(Q,X,P,W),At&&Bt.render(P),ol(m,P,W);O!==null&&R===0&&(It.updateMultisampleRenderTarget(O),It.updateRenderTargetMipmap(O)),P.isScene===!0&&P.onAfterRender(x,P,W),Mt.resetDefaultState(),C=-1,A=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&xt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Pa(P,W,K,Q){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||at.intersectsSprite(P)){Q&&st.setFromMatrixPosition(P.matrixWorld).applyMatrix4(J);let bt=Y.update(P),Pt=P.material;Pt.visible&&m.push(P,bt,Pt,K,st.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||at.intersectsObject(P))){let bt=Y.update(P),Pt=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),st.copy(P.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),st.copy(bt.boundingSphere.center)),st.applyMatrix4(P.matrixWorld).applyMatrix4(J)),Array.isArray(Pt)){let Tt=bt.groups;for(let Ht=0,Xt=Tt.length;Ht<Xt;Ht++){let kt=Tt[Ht],ee=Pt[kt.materialIndex];ee&&ee.visible&&m.push(P,bt,ee,K,st.z,kt)}}else Pt.visible&&m.push(P,bt,Pt,K,st.z,null)}}let dt=P.children;for(let bt=0,Pt=dt.length;bt<Pt;bt++)Pa(dt[bt],W,K,Q)}function ol(P,W,K,Q){let X=P.opaque,dt=P.transmissive,bt=P.transparent;p.setupLightsView(K),nt===!0&&xt.setGlobalState(x.clippingPlanes,K),Q&&ht.viewport(z.copy(Q)),X.length>0&&Cr(X,W,K),dt.length>0&&Cr(dt,W,K),bt.length>0&&Cr(bt,W,K),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function al(P,W,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new zn(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?As:Dn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let dt=p.state.transmissionRenderTarget[Q.id],bt=Q.viewport||z;dt.setSize(bt.z*x.transmissionResolutionScale,bt.w*x.transmissionResolutionScale);let Pt=x.getRenderTarget(),Tt=x.getActiveCubeFace(),Ht=x.getActiveMipmapLevel();x.setRenderTarget(dt),x.getClearColor(S),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),At&&Bt.render(K);let Xt=x.toneMapping;x.toneMapping=ci;let kt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),nt===!0&&xt.setGlobalState(x.clippingPlanes,Q),Cr(P,K,Q),It.updateMultisampleRenderTarget(dt),It.updateRenderTargetMipmap(dt),et.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let me=0,Ie=W.length;me<Ie;me++){let we=W[me],ye=we.object,Vt=we.geometry,Ce=we.material,ue=we.group;if(Ce.side===Mn&&ye.layers.test(Q.layers)){let cn=Ce.side;Ce.side=Ke,Ce.needsUpdate=!0,cl(ye,K,Q,Vt,Ce,ue),Ce.side=cn,Ce.needsUpdate=!0,ee=!0}}ee===!0&&(It.updateMultisampleRenderTarget(dt),It.updateRenderTargetMipmap(dt))}x.setRenderTarget(Pt,Tt,Ht),x.setClearColor(S,I),kt!==void 0&&(Q.viewport=kt),x.toneMapping=Xt}function Cr(P,W,K){let Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,dt=P.length;X<dt;X++){let bt=P[X],Pt=bt.object,Tt=bt.geometry,Ht=bt.group,Xt=bt.material;Xt.allowOverride===!0&&Q!==null&&(Xt=Q),Pt.layers.test(K.layers)&&cl(Pt,W,K,Tt,Xt,Ht)}}function cl(P,W,K,Q,X,dt){P.onBeforeRender(x,W,K,Q,X,dt),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(x,W,K,Q,P,dt),X.transparent===!0&&X.side===Mn&&X.forceSinglePass===!1?(X.side=Ke,X.needsUpdate=!0,x.renderBufferDirect(K,W,Q,X,P,dt),X.side=Qn,X.needsUpdate=!0,x.renderBufferDirect(K,W,Q,X,P,dt),X.side=Mn):x.renderBufferDirect(K,W,Q,X,P,dt),P.onAfterRender(x,W,K,Q,X,dt)}function Rr(P,W,K){W.isScene!==!0&&(W=lt);let Q=pt.get(P),X=p.state.lights,dt=p.state.shadowsArray,bt=X.state.version,Pt=it.getParameters(P,X.state,dt,W,K),Tt=it.getProgramCacheKey(Pt),Ht=Q.programs;Q.environment=P.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(P.isMeshStandardMaterial?fe:qt).get(P.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Ht===void 0&&(P.addEventListener("dispose",ot),Ht=new Map,Q.programs=Ht);let Xt=Ht.get(Tt);if(Xt!==void 0){if(Q.currentProgram===Xt&&Q.lightsStateVersion===bt)return hl(P,Pt),Xt}else Pt.uniforms=it.getUniforms(P),P.onBeforeCompile(Pt,x),Xt=it.acquireProgram(Pt,Tt),Ht.set(Tt,Xt),Q.uniforms=Pt.uniforms;let kt=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(kt.clippingPlanes=xt.uniform),hl(P,Pt),Q.needsLights=Pu(P),Q.lightsStateVersion=bt,Q.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.lightProbe.value=X.state.probe,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.directionalShadowMap.value=X.state.directionalShadowMap,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotShadowMap.value=X.state.spotShadowMap,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMap.value=X.state.pointShadowMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=Xt,Q.uniformsList=null,Xt}function ll(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Ls.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function hl(P,W){let K=pt.get(P);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function Ru(P,W,K,Q,X){W.isScene!==!0&&(W=lt),It.resetTextureUnits();let dt=W.fog,bt=Q.isMeshStandardMaterial?W.environment:null,Pt=O===null?x.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ki,Tt=(Q.isMeshStandardMaterial?fe:qt).get(Q.envMap||bt),Ht=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Xt=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),kt=!!K.morphAttributes.position,ee=!!K.morphAttributes.normal,me=!!K.morphAttributes.color,Ie=ci;Q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ie=x.toneMapping);let we=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ye=we!==void 0?we.length:0,Vt=pt.get(Q),Ce=p.state.lights;if(nt===!0&&(H===!0||P!==A)){let qe=P===A&&Q.id===C;xt.setState(Q,P,qe)}let ue=!1;Q.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ce.state.version||Vt.outputColorSpace!==Pt||X.isBatchedMesh&&Vt.batching===!1||!X.isBatchedMesh&&Vt.batching===!0||X.isBatchedMesh&&Vt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Vt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Vt.instancing===!1||!X.isInstancedMesh&&Vt.instancing===!0||X.isSkinnedMesh&&Vt.skinning===!1||!X.isSkinnedMesh&&Vt.skinning===!0||X.isInstancedMesh&&Vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Vt.instancingMorph===!1&&X.morphTexture!==null||Vt.envMap!==Tt||Q.fog===!0&&Vt.fog!==dt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==xt.numPlanes||Vt.numIntersection!==xt.numIntersection)||Vt.vertexAlphas!==Ht||Vt.vertexTangents!==Xt||Vt.morphTargets!==kt||Vt.morphNormals!==ee||Vt.morphColors!==me||Vt.toneMapping!==Ie||Vt.morphTargetsCount!==ye)&&(ue=!0):(ue=!0,Vt.__version=Q.version);let cn=Vt.currentProgram;ue===!0&&(cn=Rr(Q,W,X));let is=!1,ln=!1,Vs=!1,Re=cn.getUniforms(),xn=Vt.uniforms;if(ht.useProgram(cn.program)&&(is=!0,ln=!0,Vs=!0),Q.id!==C&&(C=Q.id,ln=!0),is||A!==P){ht.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Re.setValue(T,"projectionMatrix",P.projectionMatrix),Re.setValue(T,"viewMatrix",P.matrixWorldInverse);let Qe=Re.map.cameraPosition;Qe!==void 0&&Qe.setValue(T,$.setFromMatrixPosition(P.matrixWorld)),ut.logarithmicDepthBuffer&&Re.setValue(T,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Re.setValue(T,"isOrthographic",P.isOrthographicCamera===!0),A!==P&&(A=P,ln=!0,Vs=!0)}if(X.isSkinnedMesh){Re.setOptional(T,X,"bindMatrix"),Re.setOptional(T,X,"bindMatrixInverse");let qe=X.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Re.setValue(T,"boneTexture",qe.boneTexture,It))}X.isBatchedMesh&&(Re.setOptional(T,X,"batchingTexture"),Re.setValue(T,"batchingTexture",X._matricesTexture,It),Re.setOptional(T,X,"batchingIdTexture"),Re.setValue(T,"batchingIdTexture",X._indirectTexture,It),Re.setOptional(T,X,"batchingColorTexture"),X._colorsTexture!==null&&Re.setValue(T,"batchingColorTexture",X._colorsTexture,It));let _n=K.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&mt.update(X,K,cn),(ln||Vt.receiveShadow!==X.receiveShadow)&&(Vt.receiveShadow=X.receiveShadow,Re.setValue(T,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(xn.envMap.value=Tt,xn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(xn.envMapIntensity.value=W.environmentIntensity),ln&&(Re.setValue(T,"toneMappingExposure",x.toneMappingExposure),Vt.needsLights&&Iu(xn,Vs),dt&&Q.fog===!0&&ct.refreshFogUniforms(xn,dt),ct.refreshMaterialUniforms(xn,Q,E,L,p.state.transmissionRenderTarget[P.id]),Ls.upload(T,ll(Vt),xn,It)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ls.upload(T,ll(Vt),xn,It),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Re.setValue(T,"center",X.center),Re.setValue(T,"modelViewMatrix",X.modelViewMatrix),Re.setValue(T,"normalMatrix",X.normalMatrix),Re.setValue(T,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let qe=Q.uniformsGroups;for(let Qe=0,La=qe.length;Qe<La;Qe++){let Di=qe[Qe];Kt.update(Di,cn),Kt.bind(Di,cn)}}return cn}function Iu(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function Pu(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,W,K){let Q=pt.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),pt.get(P.texture).__webglTexture=W,pt.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:K,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let K=pt.get(P);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0};let Lu=T.createFramebuffer();this.setRenderTarget=function(P,W=0,K=0){O=P,M=W,R=K;let Q=!0,X=null,dt=!1,bt=!1;if(P){let Tt=pt.get(P);if(Tt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(T.FRAMEBUFFER,null),Q=!1;else if(Tt.__webglFramebuffer===void 0)It.setupRenderTarget(P);else if(Tt.__hasExternalTextures)It.rebindTextures(P,pt.get(P.texture).__webglTexture,pt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let kt=P.depthTexture;if(Tt.__boundDepthTexture!==kt){if(kt!==null&&pt.has(kt)&&(P.width!==kt.image.width||P.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(P)}}let Ht=P.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(bt=!0);let Xt=pt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?X=Xt[W][K]:X=Xt[W],dt=!0):P.samples>0&&It.useMultisampledRTT(P)===!1?X=pt.get(P).__webglMultisampledFramebuffer:Array.isArray(Xt)?X=Xt[K]:X=Xt,z.copy(P.viewport),F.copy(P.scissor),B=P.scissorTest}else z.copy(V).multiplyScalar(E).floor(),F.copy(q).multiplyScalar(E).floor(),B=j;if(K!==0&&(X=Lu),ht.bindFramebuffer(T.FRAMEBUFFER,X)&&Q&&ht.drawBuffers(P,X),ht.viewport(z),ht.scissor(F),ht.setScissorTest(B),dt){let Tt=pt.get(P.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+W,Tt.__webglTexture,K)}else if(bt){let Tt=W;for(let Ht=0;Ht<P.textures.length;Ht++){let Xt=pt.get(P.textures[Ht]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Ht,Xt.__webglTexture,K,Tt)}}else if(P!==null&&K!==0){let Tt=pt.get(P.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Tt.__webglTexture,K)}C=-1},this.readRenderTargetPixels=function(P,W,K,Q,X,dt,bt,Pt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Tt=Tt[bt]),Tt){ht.bindFramebuffer(T.FRAMEBUFFER,Tt);try{let Ht=P.textures[Pt],Xt=Ht.format,kt=Ht.type;if(!ut.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-Q&&K>=0&&K<=P.height-X&&(P.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Pt),T.readPixels(W,K,Q,X,zt.convert(Xt),zt.convert(kt),dt))}finally{let Ht=O!==null?pt.get(O).__webglFramebuffer:null;ht.bindFramebuffer(T.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(P,W,K,Q,X,dt,bt,Pt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&bt!==void 0&&(Tt=Tt[bt]),Tt)if(W>=0&&W<=P.width-Q&&K>=0&&K<=P.height-X){ht.bindFramebuffer(T.FRAMEBUFFER,Tt);let Ht=P.textures[Pt],Xt=Ht.format,kt=Ht.type;if(!ut.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,ee),T.bufferData(T.PIXEL_PACK_BUFFER,dt.byteLength,T.STREAM_READ),P.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Pt),T.readPixels(W,K,Q,X,zt.convert(Xt),zt.convert(kt),0);let me=O!==null?pt.get(O).__webglFramebuffer:null;ht.bindFramebuffer(T.FRAMEBUFFER,me);let Ie=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Rh(T,Ie,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,ee),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,dt),T.deleteBuffer(ee),T.deleteSync(Ie),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,K=0){let Q=Math.pow(2,-K),X=Math.floor(P.image.width*Q),dt=Math.floor(P.image.height*Q),bt=W!==null?W.x:0,Pt=W!==null?W.y:0;It.setTexture2D(P,0),T.copyTexSubImage2D(T.TEXTURE_2D,K,0,0,bt,Pt,X,dt),ht.unbindTexture()};let Du=T.createFramebuffer(),Uu=T.createFramebuffer();this.copyTextureToTexture=function(P,W,K=null,Q=null,X=0,dt=null){dt===null&&(X!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=X,X=0):dt=0);let bt,Pt,Tt,Ht,Xt,kt,ee,me,Ie,we=P.isCompressedTexture?P.mipmaps[dt]:P.image;if(K!==null)bt=K.max.x-K.min.x,Pt=K.max.y-K.min.y,Tt=K.isBox3?K.max.z-K.min.z:1,Ht=K.min.x,Xt=K.min.y,kt=K.isBox3?K.min.z:0;else{let _n=Math.pow(2,-X);bt=Math.floor(we.width*_n),Pt=Math.floor(we.height*_n),P.isDataArrayTexture?Tt=we.depth:P.isData3DTexture?Tt=Math.floor(we.depth*_n):Tt=1,Ht=0,Xt=0,kt=0}Q!==null?(ee=Q.x,me=Q.y,Ie=Q.z):(ee=0,me=0,Ie=0);let ye=zt.convert(W.format),Vt=zt.convert(W.type),Ce;W.isData3DTexture?(It.setTexture3D(W,0),Ce=T.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(It.setTexture2DArray(W,0),Ce=T.TEXTURE_2D_ARRAY):(It.setTexture2D(W,0),Ce=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,W.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,W.unpackAlignment);let ue=T.getParameter(T.UNPACK_ROW_LENGTH),cn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),is=T.getParameter(T.UNPACK_SKIP_PIXELS),ln=T.getParameter(T.UNPACK_SKIP_ROWS),Vs=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,we.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,we.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ht),T.pixelStorei(T.UNPACK_SKIP_ROWS,Xt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,kt);let Re=P.isDataArrayTexture||P.isData3DTexture,xn=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let _n=pt.get(P),qe=pt.get(W),Qe=pt.get(_n.__renderTarget),La=pt.get(qe.__renderTarget);ht.bindFramebuffer(T.READ_FRAMEBUFFER,Qe.__webglFramebuffer),ht.bindFramebuffer(T.DRAW_FRAMEBUFFER,La.__webglFramebuffer);for(let Di=0;Di<Tt;Di++)Re&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pt.get(P).__webglTexture,X,kt+Di),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,pt.get(W).__webglTexture,dt,Ie+Di)),T.blitFramebuffer(Ht,Xt,bt,Pt,ee,me,bt,Pt,T.DEPTH_BUFFER_BIT,T.NEAREST);ht.bindFramebuffer(T.READ_FRAMEBUFFER,null),ht.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||pt.has(P)){let _n=pt.get(P),qe=pt.get(W);ht.bindFramebuffer(T.READ_FRAMEBUFFER,Du),ht.bindFramebuffer(T.DRAW_FRAMEBUFFER,Uu);for(let Qe=0;Qe<Tt;Qe++)Re?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,_n.__webglTexture,X,kt+Qe):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,_n.__webglTexture,X),xn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,qe.__webglTexture,dt,Ie+Qe):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,qe.__webglTexture,dt),X!==0?T.blitFramebuffer(Ht,Xt,bt,Pt,ee,me,bt,Pt,T.COLOR_BUFFER_BIT,T.NEAREST):xn?T.copyTexSubImage3D(Ce,dt,ee,me,Ie+Qe,Ht,Xt,bt,Pt):T.copyTexSubImage2D(Ce,dt,ee,me,Ht,Xt,bt,Pt);ht.bindFramebuffer(T.READ_FRAMEBUFFER,null),ht.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else xn?P.isDataTexture||P.isData3DTexture?T.texSubImage3D(Ce,dt,ee,me,Ie,bt,Pt,Tt,ye,Vt,we.data):W.isCompressedArrayTexture?T.compressedTexSubImage3D(Ce,dt,ee,me,Ie,bt,Pt,Tt,ye,we.data):T.texSubImage3D(Ce,dt,ee,me,Ie,bt,Pt,Tt,ye,Vt,we):P.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,dt,ee,me,bt,Pt,ye,Vt,we.data):P.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,dt,ee,me,we.width,we.height,ye,we.data):T.texSubImage2D(T.TEXTURE_2D,dt,ee,me,bt,Pt,ye,Vt,we);T.pixelStorei(T.UNPACK_ROW_LENGTH,ue),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,cn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,is),T.pixelStorei(T.UNPACK_SKIP_ROWS,ln),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Vs),dt===0&&W.generateMipmaps&&T.generateMipmap(Ce),ht.unbindTexture()},this.initRenderTarget=function(P){pt.get(P).__webglFramebuffer===void 0&&It.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?It.setTextureCube(P,0):P.isData3DTexture?It.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?It.setTexture2DArray(P,0):It.setTexture2D(P,0),ht.unbindTexture()},this.resetState=function(){M=0,R=0,O=null,ht.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Zc=new oi(1,1),va=new ge,l0=new Lt;function au(i){let t=[];function e(l,c=!1){let u=new pr;u.setIndex(Zc.index),u.setAttribute("position",Zc.getAttribute("position")),u.setAttribute("uv",Zc.getAttribute("uv"));let f=new ri(new Float32Array(320*3),3);f.setUsage(Ai),u.setAttribute("style",f);let h=new Je({transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,side:Mn,forceSinglePass:!0,blending:c?ti:mr,vertexShader:`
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
    }`}),d=new Ve(u,h,320);return d.count=0,d.frustumCulled=!1,d.renderOrder=c?-2:l?2:6,d.instanceMatrix.setUsage(Ai),i.add(d),t.push([d,f]),(g,_,m,p,v,y,x=.5,b=0,M=0)=>{if(!Number.isFinite(g+_+m+p+v+y+x+M))throw Error("Invalid light");if(x<=.006||p<.001||v<.001||d.count>=320)return;let R=d.count++;va.position.set(g,_,m),va.scale.set(p,v,1),va.updateMatrix(),d.setMatrixAt(R,va.matrix),d.setColorAt(R,l0.set(y)),f.setXYZ(R,x,b,M)}}let n=e(!1),s=e(!0),r=e(!0,!0);function o(){for(let[l]of t)l.count=0}function a(){for(let[l,c]of t)l.visible=l.count>0,l.count&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0,c.needsUpdate=!0)}return{halo:n,floor:s,shade:r,starts:o,finish:a}}var $t=(i,t,e)=>i+(t-i)*e,le=i=>Math.max(0,Math.min(1,i));function _t(i,t,e){let n=le((i-t)/(e-t));return n*n*(3-2*n)}var Qt=(i,t,e)=>Math.sin(Math.PI*le((i-t)/(e-t))),xe=(i,t,e,n,s)=>_t(i,t,e)-_t(i,n,s),on=1648700,Me=16775400,Sn=3031905,Ue=5308367,gn=16732781,Et=16764498,ze=12314623,cu=new Ze(1,1,1),h0=new $e,u0=new rn({toneMapped:!1}),Ns=new ge,Jc=new Lt;function ya(i){let t={},e=au(i),{halo:n,floor:s,shade:r}=e;function o(p,v,y){let x=p.clone(),b=new ri(new Float32Array(y),1);b.setUsage(Ai),x.setAttribute("strength",b);let M=new rn({transparent:!0,depthWrite:!1,toneMapped:!1});M.onBeforeCompile=O=>{O.vertexShader=`attribute float strength; varying float gain;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 gain=strength;`),O.fragmentShader=`varying float gain;
`+O.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=gain;
#include <opaque_fragment>`)};let R=new Ve(x,M,y);return i.add(R),R.frustumCulled=!1,R.count=0,R.renderOrder=v,R.instanceMatrix.setUsage(Ai),t["alpha"+v]=R,O=>{if(R.count>=y)throw Error("FX capacity");let C=R.count++;b.setX(C,O),R.setMatrixAt(C,Ns.matrix),R.setColorAt(C,Jc)}}let a=o(cu,1,768);for(let p of["box","litBox"]){let v=new Ve(cu,p==="litBox"?h0:u0,1200);v.count=0,v.frustumCulled=!1,v.instanceMatrix.setUsage(Ai),i.add(v),t[p]=v}let l=Object.values(t);function c(p,v,y,x,b,M,R,O=0,C=1,A=!0,z=0){if(!(C<.008||x<=1e-5||b<=1e-5||M<=1e-5)){if(!Number.isFinite(p+v+y+x+b+M+R+O+C+z))throw Error("Invalid effect transform");if(Ns.position.set(p,v,y),Ns.scale.set(x,b,M),Ns.rotation.set(0,O,z,"YXZ"),Ns.updateMatrix(),Jc.set(R),C>=.998){let F=t[A?"litBox":"box"];if(F.count===1200)throw Error("Storyboard pool exceeded");F.setMatrixAt(F.count,Ns.matrix),F.setColorAt(F.count++,Jc)}else a(C)}}function u(){e.starts();for(let p of l)p.count=0}function f(){e.finish();for(let p of l)p.visible=p.count>0,p.count&&(p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0,p.geometry.attributes.strength&&(p.geometry.attributes.strength.needsUpdate=!0))}function h(p,v,y,x,b,M,R,O=0,C=1,A=0){c(p,v,y,x,b,M,R,O,C,!0,A)}function d(p,v,y,x,b,M,R,O=0,C=1,A=0){c(p,v,y,x,b,M,R,O,C,!1,A)}function g(p,v,y=1.9,x=1.1,b=.47){r(p,.016,v,y*1.55,x*1.64,397859,b*.92)}function _(p,v,y,x,b,M=10,R=1){if(!(x<=0||x>=1)){n(p,v+.26,y,R*3.9,R*3.7,b,.67*(1-x)**3),n(p,v+.48,y,R*2.61,R*1.32,16773318,.89*(1-x)**3,1,.16);for(let O=0;O<M;O++){let C=O*2.4+.71,A=R*(.32+x*(.95+.36*Math.sin(7*C))),z=(1-x)*.095+.027;d(p+Math.cos(C)*A,Math.max(.1,v+R*(2.4+O%5*.48)*x-3.2*R*x*x),y+Math.sin(C)*A,z*(1.09+O%3*.38),z,z,O%3===0?Me:b,C,.98-.63*x,O*2+x*6)}}}function m(p,v,y,x=Ue,b=1,M=1){d(p,v,y,.14*b,.54*b,.105,x,0,M),d(p,v,y,.54*b,.14*b,.11,x,0,M)}return{starts:u,finish:f,halo:n,floor:s,box:h,glow:d,shadow:g,sparks:_,cross:m,dummy:null}}var $c=new Map;function lu(i){let t=new $e({vertexColors:!0});return t.customProgramCacheKey=()=>i?"ink-low-v3":"ink-v3",t.onBeforeCompile=e=>{e.vertexShader=`attribute float response; varying float finishId;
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
  #include <opaque_fragment>`)},t}var f0=[lu(!1),lu(!0)],hu=new Lt;function oe(i,t=0,e=0,n=0){let s=new en;return s.position.set(t,e,n),i.add(s),s}async function d0({parts:i,data:t}){let e=atob(t),n=new Uint8Array(e.length);for(let l=0;l<e.length;l++)n[l]=e.charCodeAt(l);let s=new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")),r=new DataView(await new Response(s).arrayBuffer()),o={},a=0;for(let[l,c]of i){let u=new Float32Array(c*3),f=new Int8Array(c*3),h=new Float32Array(c*3),d=new Uint16Array(c*1.5),g=new Uint8Array(c);for(let m=0;m<c;m++,a+=13){g[m]=r.getUint8(a+12);for(let p=0;p<3;p++)u[3*m+p]=r.getInt16(a+2*p,!0)/1e4,f[3*m+p]=r.getInt8(a+6+p);if(hu.setRGB(r.getUint8(a+9)/255,r.getUint8(a+10)/255,r.getUint8(a+11)/255,Ne),hu.toArray(h,m*3),m%4===0){let p=1.5*m;d[p]=m,d[p+1]=m+1,d[p+2]=m+2,d[p+3]=m,d[p+4]=m+2,d[p+5]=m+3}}let _=new dn;_.setAttribute("position",new Ee(u,3)),_.setAttribute("normal",new Ee(f,3,!0)),_.setAttribute("color",new Ee(h,3)),_.setAttribute("response",new Ee(g,1,!0)),_.setIndex(new Ee(d,1)),_.computeBoundingSphere(),o[l]=_}if(a!==r.byteLength)throw Error("Incorrect mesh byte count");return o}async function Fs(i,t=!1){let e=i+(t?"-light":"");$c.has(e)||$c.set(e,d0((t?globalThis.O99_LIGHT:globalThis.O99_MESH)[i]));let n=await $c.get(e),s=new en,r=oe(s),o=oe(r),a={},l=i==="printer",{anchors:c}=(t?globalThis.O99_LIGHT:globalThis.O99_MESH)[i];function u(S,I){a[S]=oe(a[I],...c[S].map((D,L)=>D-c[I][L]))}a.Torso=oe(o,...c.Torso),a.Head=oe(o,...c.Head),n.Face&&(a.Face=oe(a.Head)),l&&(a.Press=oe(o,...c.Press));for(let S of["L","R"]){let I="Arm"+S,D="Leg"+S;a[I]=oe(o,...c[I]),a["Forearm"+S]=oe(a[I],0,c["Forearm"+S][1]-c[I][1]),a[D]=oe(o,...c[D]),a["Knee"+S]=oe(a[D],0,c["Knee"+S][1]-c[D][1])}if(a.Prop=oe(a.ForearmR,0,-.249,-.3),i==="lecturer"&&(a.Lens=oe(a.Torso,.841,.42,.075),a.StandL=oe(a.Lens,-.12,-.18,-.68),a.StandR=oe(a.Lens,.12,-.18,-.68)),i==="courier")for(let S=0;S<3;S++)u("Tail"+S,"Torso");i==="custodian"&&(a.Skiff=oe(o),a.Baffle=oe(a.ForearmL,0,.051,-.3));for(let S of["Archive","Ribbon","Saucer"])n[S]&&(a[S]=oe(a.ForearmL,0,.301));if(i==="printer"&&u("Slip","Torso"),i==="lecturer"&&(a.Reel=oe(a.Lens,.24,.5,.3),a.Pointer=oe(a.ForearmL,0,-.2,-.29)),i==="stapler"&&(a.Lever=oe(a.Prop,0,.084,.035),u("Feeder","Torso")),i==="courier"&&u("Roll","Torso"),i==="mechanic"){a.Glove=oe(a.ForearmR,.065,0,-.04),u("Boiler","Torso");for(let S=0;S<3;S++)u("Valve"+S,"Boiler")}i==="broadcaster"&&(a.Headset=oe(a.Head),a.Horn=oe(a.Torso,.611,.69,.252)),i==="guardian"&&(a.FileL=oe(a.Torso,-.653,.33,.139),a.FileR=oe(a.Torso,.653,.33,.139)),i==="custodian"&&(a.TrackL=oe(a.Skiff,-.811,.29,0),a.TrackR=oe(a.Skiff,.811,.29,0),a.MopWing=oe(a.Skiff,0,.359,-.724)),l&&(a.Writ=oe(a.Head,0,.395,.24)),i==="lecturer"&&(a.Orrery=oe(a.Head,0,.316,.04)),i==="stapler"&&u("Strip","Torso"),i==="archer"&&u("Fletch","Torso"),i==="courier"&&u("Scarf","Torso"),i==="mechanic"&&u("Gauge","Torso"),i==="barista"&&u("SteamPot","Torso"),i==="broadcaster"&&(a.Signal=oe(a.Head,-.307,.076,.008)),i==="guardian"&&(a.Index=oe(a.Torso,0,.68,.39)),i==="custodian"&&(a.Brush=oe(a.Skiff,0,.236,-.951));for(let[S,I]of Object.entries(n)){if(!a[S])throw Error("Missing pivot "+S);let D=new Fe(I,f0[+t]);D.name=S,D.castShadow=!t,D.receiveShadow=!t,a[S].add(D)}let f={mechanic:.142,broadcaster:.016,guardian:-.075,stapler:-.073,courier:-.068,custodian:0,barista:.017,archer:-.024}[i]??-.125,h={mechanic:.2,broadcaster:.125,courier:.09,barista:.065}[i]??0,d=i==="custodian",g=i==="mechanic",_=i==="stapler",m=S=>new Z(...c[S]).sub(a.Torso.position),p=m("Head"),v=m("ArmL"),y=m("ArmR"),x={courier:.133,archer:.041,stapler:.077,mechanic:.081,lecturer:-.044,broadcaster:-.021,guardian:.045}[i]??0,b={courier:.186,archer:.115,stapler:.08,mechanic:.12,lecturer:.06,broadcaster:-.084,guardian:.047,barista:.002}[i]??0,M={courier:.055,archer:.055,stapler:.077,mechanic:.108,lecturer:.031,broadcaster:.061,guardian:.103,barista:.071,printer:.073}[i]??.055,R=Math.sin,O=Math.cos,C=new Z,A=new Z;function z(S,I){a[S].position.copy(I).applyQuaternion(a.Torso.quaternion).add(a.Torso.position)}function F(S,I){let D=Ac.clamp(S.lift,-.45,1.4),L=.39-.31*S.reach+.13*D,E=1.025+.85*D+.36*S.reach+.021*I,U=E+L;a.ArmL.rotation.set(E,0,0),a.ArmR.rotation.copy(a.ArmL.rotation),a.ForearmL.rotation.x=a.ForearmR.rotation.x=L,A.set(0,-.301*O(E)-.251*O(U)+.043*R(U),-.301*R(E)-.251*R(U)-.043*O(U)),a.Press.rotation.set(D*.34,S.twist*.62,.012*I),C.set(0,-.192,-.483).applyQuaternion(a.Press.quaternion),a.Press.position.lerpVectors(a.ArmL.position,a.ArmR.position,.5).add(A).sub(C)}function B(S,I){let D=R(I*3),L=R(I*13)*S.run,E=S.spread;s.position.set(S.x,S.y,S.z),s.rotation.y=S.yaw,s.scale.setScalar(S.size),r.position.y=.02+.014*D+.055*Math.abs(L)-S.down*.19,o.scale.set(1+.04*S.down,1-.09*S.down,1+.04*S.down),r.rotation.set(S.lean*.18,S.twist*.35,S.roll);let U=S.flat?0:1;a.Torso.rotation.set(S.lean*.23+x*U,S.twist*.65,.03*L),z("Head",p),z("ArmL",v),z("ArmR",y),a.Head.rotation.set(.02*D-S.look*.27-S.lean*.18,-S.twist*.3+.025*R(3.4*I),.02*D-.22*S.roll),a.ArmL.rotation.set(S.left-.31*L,S.lTurn,-E-.035*D),a.ArmR.rotation.set(S.right+.31*L,S.rTurn,E+h+.035*D),a.ForearmL.rotation.x=S.lBend,a.ForearmR.rotation.x=S.rBend;let k=g?-.63+.25*Math.sin(S.right-.55):i==="broadcaster"?-.22:0;if(a.Prop.rotation.set(-S.right-S.rBend+S.prop-(_?.068:0),0,S.toolRoll+k),a.Prop.position.set(0,0,f).applyQuaternion(a.Prop.quaternion),a.Prop.position.y-=.255,a.Prop.position.z-=.043,d)for(let j of["L","R"])a["Leg"+j].position.y=.772,a["Leg"+j].scale.y=.74;let V=U*b*(1-Math.min(1,Math.abs(S.run)));a.LegL.rotation.set(.77*L+S.knee*.63+V,.42*V,-M-.18*S.down),a.LegR.rotation.set(-.77*L+S.knee*.96-V,-.68*V,M+.18*S.down),a.KneeL.rotation.x=-Math.max(0,-L)*.93-S.knee*.9,a.KneeR.rotation.x=-Math.max(0,L)*.93-S.knee*1.16;let q=R(I*4.8);if(a.Writ&&a.Writ.rotation.set(.1*q-.46*S.lift+.21*S.down,.16*S.twist,.118*D),a.Orrery&&a.Orrery.rotation.set(-.08,I*.653+S.lift+.89*S.pan,.21+.1*D),a.Strip&&a.Strip.rotation.set(.044*q+.31*S.fire,.1*D,-.08*L),a.Fletch&&a.Fletch.rotation.set(.13+.19*L+.39*S.knee,.36*D-.62*S.twist,-.1*q),a.Scarf&&a.Scarf.rotation.set(.14+.19*q-.45*S.run,.26*L-.19*S.twist,.16*q),a.Gauge&&(a.Gauge.rotation.x=.076-I*3.7-S.prop*1.3-1.31*S.twist),a.SteamPot&&a.SteamPot.rotation.set(.07*q+.25*S.down,-.47*S.twist,.05*q+.13*L),a.Signal&&a.Signal.rotation.set(-.1*q-.23*S.clean,.19*L,.079*q+.22*S.boost),a.Index&&(a.Index.rotation.x=.18+.26*S.open,a.Index.position.y=.61+.19*S.open+.034*D),a.Brush&&(a.Brush.rotation.x=I*5.1+4.97*S.plow),a.Press&&!S.flat&&F(S,D),a.Lens&&(a.Lens.position.y=.42+.038*D+.18*S.lift,a.Lens.rotation.set(S.prop,S.pan,0),a.StandL.rotation.z=-.23-.4*S.lift,a.StandR.rotation.z=.23+.4*S.lift),a.Ribbon&&(a.Ribbon.rotation.set(-S.left-S.lBend+.1,0,.1+.24*S.lift),a.Ribbon.position.y=.24+.24*S.lift,a.Ribbon.position.z=-.226-.184*S.lift),a.Saucer&&(a.Saucer.rotation.set(-S.left-S.lBend,0,E),a.Saucer.position.set(-.147,.337,-.06)),a.Archive&&a.Archive.rotation.set(-S.left-S.lBend,S.pan,E),a.Baffle&&a.Baffle.rotation.set(-S.left-S.lBend,S.pan,E),a.Skiff&&(a.Skiff.rotation.y=S.pan,a.Skiff.position.y=-(.02+.014*D-.06*S.down)),a.Slip&&(a.Slip.rotation.z=-.21*S.lift+.08*S.twist),a.Reel&&(a.Reel.rotation.x=I*1.58+1.99*S.lift,a.Pointer.rotation.x=-S.left-.09+S.lift*.18),a.Lever&&(a.Lever.rotation.x=.27*(1-S.fire),a.Feeder.rotation.x=.11+.13*S.fire),a.Roll&&(a.Roll.rotation.x=.38*S.run+.16*S.twist),a.Boiler)for(let j=0;j<3;j++)a["Valve"+j].position.y=.35+.22*+(S.fill>j);if(a.Headset&&(a.Headset.position.y=S.clean*.31,a.Headset.rotation.z=-.21*S.clean,a.Horn.rotation.y=S.boost*.51+.09,a.Horn.position.x=.722+.19*S.boost,a.Horn.position.z=.29-.84*S.boost),a.FileL)for(let j of[-1,1]){let at=j<0?a.FileL:a.FileR;at.position.x=j*(.615+.33*S.open),at.position.z=.19-.37*S.open,at.rotation.y=-j*(.13+.79*S.open)}if(a.TrackL&&(a.MopWing.position.z=-.712-.55*S.plow,a.MopWing.scale.x=1+.62*S.plow),a.Tail0)for(let j=0;j<3;j++)a["Tail"+j].rotation.y=.11*R(I*7-j*.6)-.2*S.twist,a["Tail"+j].position.y=-.08-j*.12+S.run*j*.06+.055*R(5*I-j*.48)}return{id:i,root:s,pose:B,light:t}}function Qi(){return{x:-3.75,y:.02,z:.36,yaw:-2.26,size:1.16,look:0,lean:0,twist:0,roll:0,down:0,knee:0,run:0,left:.24,right:.46,spread:.06,lTurn:0,rTurn:0,lBend:.05,rBend:.07,prop:0,toolRoll:0,pan:0,lift:0,reach:0,fire:0,fill:0,clean:0,boost:0,open:0,plow:0}}var Dt=i=>Math.ceil(i*30-1e-7),St=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),_e=(i,t)=>({x:i,z:t}),Ot=i=>_e(i.x,i.z),re=(i,t,e,n=0)=>_e(i.x+t.x*e-t.z*n,i.z+t.z*e+t.x*n),Xn=(i,t,e)=>Math.min(e,Math.max(t,i)),an=Math.abs,he=1e-6,ts=(i,t)=>i.x*t.x+i.z*t.z,ve=i=>Math.atan2(i.z,i.x),Bs=i=>_e(Math.cos(i),Math.sin(i)),Os=(i,t)=>Math.atan2(Math.sin(t-i),Math.cos(t-i)),Ri=(i,t)=>_e(i.x-t.x,i.z-t.z);function jc(i,t=_e(1,0)){let e=Math.hypot(i.x,i.z);return e>he?_e(i.x/e,i.z/e):Ot(t)}var Le=(i,t,e)=>jc(Ri(t,i),e),Ci=(i,t,e)=>(e.z-i.z)*t.x-(e.x-i.x)*t.z,wn=(i,t,e)=>(e.x-i.x)*t.x+(e.z-i.z)*t.z,Xe=(i,t,e,n,s,r=0)=>wn(i,t,e)>=r-he&&wn(i,t,e)<=r+n+he&&an(Ci(i,t,e))<=s*.5+he,Ma=(i,t,e)=>Math.max(an(i.x-t.x),an(i.z-t.z))<=e+he,wr=(i,t,e)=>_e(i.x+(t.x-i.x)*e,i.z+(t.z-i.z)*e);function Tr(i,t,e){let n=Ri(t,i);return St(wr(i,t,Xn(ts(Ri(e,i),n)/(ts(n,n)||1),0,1)),e)}var p0=(i,t,e,n)=>{let s=(o,a)=>Ci(o,Ri(a,o),n),r=[s(i,t),s(t,e),s(e,i)];return an(Ci(i,Ri(t,i),e))<he?Tr(i,t,n)<he||Tr(t,e,n)<he:r.every(o=>o>=-he)||r.every(o=>o<=he)},ui={w:11.8,h:6.8};function uu(i,t,e,n,s,r){let o=0,a=1;for(let[l,c,u,f]of[[e,n,i.x,t.x-i.x],[s,r,i.z,t.z-i.z]])if(an(f)<he){if(u<l||u>c)return 1/0}else{let h=(l-u)/f,d=(c-u)/f;if(o=Math.max(o,Math.min(h,d)),a=Math.min(a,Math.max(h,d)),o>a)return 1/0}return o}function Kc(i,t){return Math.hypot(Math.max(0,an(i.x-t.x)-t.w*.5),Math.max(0,an(i.z-t.z)-t.h*.5))}var m0=(i,t,e,n)=>({x:i,z:t,w:e,h:n}),g0={printer:[["place",11,3.6],["dir",4,3],["place",12,4.4]],lecturer:[["screen",10,8],["reel",4,8],["project",9.6,8]],stapler:[["place",3,5],["dir",4,2],["dir",12,3]],archer:[["pin",8,3.2],["dash",4.2,1.2],["triangle",7,1.2]],courier:[["dash",6.5,2],["pick",3.4],["pick",5]],mechanic:[["dir",3.8,2.8],["dash",5,2],["dir",5.5,4]],barista:[["friend",10],["friend",9],["friend",10]],broadcaster:[["dir",11,2.2],["friend",10],["friend",11]],guardian:[["dash",5.8,2.4],["brace",3.6],["dir",5,8]],custodian:[["dir",6,3.6],["block",1.5,5],["dir",8,7]]},x0=["\u666E\u653B","\u4E00\u6280\u80FD","\u4E8C\u6280\u80FD","\u5927\u62DB","\u901A\u7528"],hi=i=>i.side==="ally",je=i=>i.kind==="hero",te=i=>i&&i.hp>0,Sr=(i,t)=>["root","stun","silence","slow"].some(e=>i[e]>t),Qc={printer:["\u538B\u4E2D\u526F\u672C","\u7559\u5E95 \u2192 \u9000\u4EF6 \u2192 \u70B9\u5927\u62DB\u8FFD\u5230\u539F\u8EAB","\u628A\u4EBA\u63A8\u51FA\u843D\u70B9\u540E\uFF0C\u70B9\u5927\u62DB\u4F1A\u4F18\u5148\u5438\u9644\u7EB8\u5F20\u3002","\u4F20\u4F24"],lecturer:["\u8FDE\u7EED\u66DD\u5149","\u67B6\u5E55 \u2192 \u8F6C\u5411 \u2192 \u7AD9\u4F4F\u9010\u6392\u653E\u6620","\u5927\u62DB\u9996\u6392\u524D\u5C31\u80FD\u88AB\u6253\u65AD\uFF0C\u64AD\u51FA\u540E\u8D70\u52A8\u4E5F\u4F1A\u6536\u5E55\u3002","\u5B9A\u8EAB"],stapler:["\u6253\u5230\u540E\u6392","\u94FA\u53F0 \u2192 \u957F\u6309\u666E\u653B \u2192 \u8FDE\u5370 \u2192 \u64A4\u53F0","\u8FDE\u5370\u81EA\u52A8\u5411\u524D\u51FA\u7EB8\u3002\u7528\u4E8C\u6280\u80FD\u63D0\u524D\u9000\u53F0\u4F1A\u6D88\u8017\u5F53\u524D\u9F7F\u6570\u3002","\u900F\u5370"],archer:["\u540C\u4EBA\u4E24\u5F39","\u653E\u5939 \u2192 \u666E\u653B \u2192 \u4FA7\u8DF3 \u2192 \u4E09\u89D2\u56DE\u5F39","\u70B9\u6309\u7528\u811A\u5370\uFF0C\u62D6\u52A8\u6539\u7B2C\u4E09\u70B9\u3002\u53EA\u6709\u4E09\u6761\u8FB9\u6709\u4F24\u5BB3\u3002","\u4E8C\u5F39"],courier:["\u52A0\u6025\u540E\u6298\u8FD4","\u4E00\u5207\u5165 \u2192 \u666E\u653B \u2192 \u4E8C\u7B7E\u6536 \u2192 \u5927\u62DB \u2192 \u4E00\u8FD4\u56DE","\u56DE\u6267\u4ECE\u51FA\u53D1\u8D77\u53EA\u4FDD\u7559\u4E09\u79D2\u3002\u63D0\u524D\u7559\u597D\u9000\u8DEF\u3002","\u6298\u8FD4"],mechanic:["\u501F\u5899\u6253\u51FA\u56DE\u8EAB","\u5BF9\u91CE\u602A\u666E\u653B\u4E09\u6B21 \u2192 \u4E8C\u8D34\u5899 \u2192 \u5927\u62DB \u2192 \u4E8C\u6298\u51FA","\u5148\u770B\u6C14\u538B\u7F50\u3002\u4E09\u683C\u65F6\u5927\u62DB\u4F1A\u7559\u4E00\u683C\uFF0C\u8D34\u4F4F\u4FA7\u5899\u624D\u80FD\u6298\u51FA\u3002","\u6298\u51FA"],barista:["\u4E09\u4EBA\u63A5\u9F99","\u7EED\u676F \u2192 \u53CC\u4EFD\u6D53\u7F29 \u2192 \u8336\u6C34\u63A5\u9F99","\u8FDE\u7EED\u4F20\u5230\u4E09\u4F4D\u4F24\u5458\u3002\u961F\u53CB\u7684\u666E\u653B\u80FD\u559D\u6389\u70ED\u8336\u3002","\u7B2C\u4E09\u676F"],broadcaster:["\u62C6\u9501\u4E0E\u56DE\u58F0","\u70B9\u540D \u2192 \u7B49\u91D1\u9501 \u2192 \u51C0\u5316 \u2192 \u7ED9\u642D\u6863\u5927\u62DB","\u7B49\u9501\u51FA\u73B0\u518D\u89E3\u3002\u961F\u53CB\u4F1A\u81EA\u5DF1\u51FA\u624B\uFF0C\u51C0\u5316\u6210\u529F\u540E\u518D\u63A5\u5927\u62DB\u3002","\u53CC\u54CD"],guardian:["\u5408\u62E2\u4E24\u4EBA","\u4E8C\u4E3E\u67DC\u63A5\u4F24\u5BB3 \u2192 \u4E00\u524D\u9876 \u2192 \u5927\u62DB\u5408\u62E2","\u6B63\u9762\u80FD\u51CF\u4F24\u3002\u84C4\u8DB3\u62BD\u5C49\u518D\u649E\uFF0C\u628A\u4E24\u4EBA\u7684\u811A\u62C9\u5411\u4E2D\u7EBF\u3002","\u5408\u67DC"],custodian:["\u62E6\u4E0B\u7A81\u8FDB","\u4E00\u62D6\u5730 \u2192 \u770B\u9884\u8B66\u7ACB\u523B\u7AD6\u677F \u2192 \u5927\u62DB\u5206\u6D41","\u8B66\u793A\u677F\u62E6\u7B2C\u4E00\u6BB5\u4E3B\u52A8\u7A81\u8FDB\u3002\u654C\u4EBA\u8D70\u8FC7\u6216\u7ED5\u5F00\u90FD\u80FD\u907F\u5F00\u3002","\u622A\u505C"]};function fu(i,t,e,n,s,r=1,o="hero"){let a=s.health;return{id:i,side:t,kind:o,x:e,z:n,home:_e(e,n),d:_e(t==="ally"?1:-1,0),velocity:_e(0,0),max:a,hp:a*r,stats:s,hit:-10,stride:0,died:-1e3,attackT:0,root:0,stun:0,silence:0,slow:0,rate:0,immune:0,lastStop:-99,hot:0,coffee:0,coffeeEnd:0,enhanced:0,haste:0,focus:0,expose:0,freeze:0,signed:0,opened:0}}function _0(){return{hurt:0,restored:0,blocked:0,knocks:0,moves:0,controls:0,acts:[0,0,0,0,0],events:0,badges:[],used:new Set,landed:new Set,damageBy:{},received:0,finished:!1}}var ba=class{constructor(t,{mobileEnemy:e=!1,assist:n=!1,emit:s=()=>{}}={}){ul(this,"readyDry",0);this.id=t,this.h=globalThis.O99_ROSTER.heroes[t],this.t=0,this.mobileEnemy=e,this.assist=n,this.emit=s;let r=globalThis.O99_TRIALS.unit,o=this.p=fu(0,"ally",-4,0,r(t),t==="mechanic"?.82:t==="custodian"?.74:1);this.everyone=[o],this.allies=[o],this.foes=[],this.walls=[];let a=(f,h,d,g=1,_="hero")=>{let m=_==="camp"?{health:650,armor:8,mr:8,attack:35,interval:1.1,range:2.8,speed:0}:r("stapler"),p=fu(this.everyone.length,f,h,d,m,g,_);return this.everyone.push(p),(f==="ally"?this.allies:this.foes).push(p),p},l=(f,h,d)=>a("bot",f,h,d),c=(f,h,d)=>a("ally",f,h,d),u=(...f)=>this.walls.push(m0(...f));switch(t){case"printer":l(-.22,0,.8),l(5.18,-2.84),u(2.61,-2.26,.92,3);break;case"lecturer":l(.74,0),l(2.82,-1.81),l(4.62,2.33);break;case"stapler":l(1.4,0),l(4.09,.22),l(6.84,-.65);break;case"archer":l(2.32,0),l(-3.7,2.14),l(4.14,-2.76),u(6.71,-2,.8,4);break;case"courier":o.x=-5,l(1.74,0,.49),l(6.78,-2.13),a("bot",-4.87,-3.63,.8,"camp"),u(3.57,-3.66,2.92,.89);break;case"mechanic":o.x=-5.35,a("bot",-5.39,2.03,1,"camp"),l(3.09,.01),l(5.62,2.96),u(-.41,-1.177,4.69,.98),u(5.29,-.14,.87,3.18);break;case"barista":o.x=-5.84,c(-2.72,.13,.2),c(.34,-1.37,.39),c(3.04,1.08,.43),l(6.76,-.23);break;case"broadcaster":o.x=-5.34,c(.08,.39,.54),l(4.19,0),l(6.62,-2.42);break;case"guardian":o.x=-5.73,l(-.49,0),l(2.91,-2.51),l(2.81,2.52);break;case"custodian":o.x=-4.81,c(-6.52,.24,.49),l(.88,.34),l(1.58,-2.58);break}o.home=Ot(o),this.mana=o.stats.mana,this.ready=[0,0,0,0,0],this.timer=[],this.serial=0,this.marks={},this.gauge=0,this.meter=0,this.stockTime=0,this.campCount=0,this.lastStrike=-100,this.aura=[],this.stats=_0(),this.dir=_e(0,0),this.goal=null,this.held=!1,this.aim=null,this.selected=null,this.active=null,this.note="",this.noteEnd=0,this.ended=!1,this.botNext=0,this.started=!1,this.startT=0,this.nextShot=0}get actor(){return this.id}get jungle(){return this.id==="courier"||this.id==="mechanic"}get seconds(){return(this.t-this.startT)/30}get live(){return this.foes.filter(te)}get self(){return this.p.stats}get task(){return Qc[this.id]}info(t,e=1.25){this.note=t,this.noteEnd=this.t+Dt(e)}win(t){this.stats.badges.includes(t)||this.stats.badges.push(t),t===this.task[3]&&!this.stats.finished&&(this.stats.finished=!0,this.info("\u5B8C\u6210 \xB7 "+this.task[0],2),this.fx("win",.9,{a:Ot(this.p)}))}sound(t,e=this.p,n=.84,s=1){this.emit({name:t,volume:n,pitch:s,x:e.x,z:e.z,t:this.t})}fx(t,e,n={}){let s={type:t,from:this.t,to:this.t+Dt(e),...n};return this.aura.push(s),this.stats.events++,s}float(t,e,n="bonus"){this.fx("text",.86,{a:Ot(t),target:t.id,text:e,kind:n})}after(t,e,n=null,s=this.t){let r=s+Dt(t);if(r<=this.t)return e();this.timer.push({n:r,actor:n,fn:e,id:this.serial++})}getCast(t){return t===4?this.jungle?{name:"\u60E9\u6212",cost:0,cd:75,wind:0}:{name:"\u95EA\u73B0",cost:0,cd:300,wind:0}:t===0?{name:"\u666E\u653B",cost:0,cd:this.self.interval,wind:.16}:this.h.skills[t]}start(){this.started||(this.started=!0,this.startT=this.t,this.botNext=this.t+Dt(this.id==="broadcaster"?1.42:this.id==="custodian"?1.83:.56),this.nextShot=this.t+Dt(1.11))}free(t,e,n=0){return this.walls.every(s=>!Number.isFinite(uu(t,e,s.x-s.w*.5-n,s.x+s.w*.5+n,s.z-s.h*.5-n,s.z+s.h*.5+n)))}visible(t,e){return!!(t&&e&&this.free(t,e))}limit(t,e,n=.56,s=!1){let r=Xn(e.x,-ui.w+n,ui.w-n),o=Xn(e.z,-ui.h+n,ui.h-n),a=_e(r,o);if(s)return this.walls.every(c=>Kc(a,c)>n)?a:null;let l=1;for(let c of this.walls){let u=uu(t,a,c.x-c.w/2-n,c.x+c.w/2+n,c.z-c.h/2-n,c.z+c.h/2+n);u<1/0&&(l=Math.min(l,Math.max(0,u-11e-5)))}return wr(t,a,l)}closest(t,e,n=1/0,s="distance"){return e.filter(r=>te(r)&&St(t,r)<=n+he&&this.visible(t,r)).sort((r,o)=>(s==="life"?r.hp/r.max-o.hp/o.max:s==="status"?Number(Sr(o,this.t))-Number(Sr(r,this.t)):0)||St(r,t)-St(o,t)||r.id-o.id)[0]}auto(t=this.live,e=1/0){return this.selected&&te(this.selected)&&t.includes(this.selected)&&this.visible(this.p,this.selected)&&St(this.p,this.selected)<=e+he?this.selected:this.closest(this.p,t,e)}canWalk(t){return t.root<=this.t&&t.stun<=this.t&&!t.motion&&te(t)}status(t){return te(t)?t.stun>this.t?"\u7729\u6655":t.motion?.forced?"\u63A8\u79FB":t.root>this.t?"\u5B9A\u8EAB":t.silence>this.t?"\u6C89\u9ED8":t.slow>this.t?"\u51CF\u901F":t.enhanced>this.t?"\u6269\u97F3":t.hot>this.t?"\u70ED\u8336":t.signed>this.t?"\u5305\u88F9":t.expose>this.t?"\u66DD\u5149":t.immune>this.t?"\u4FDD\u62A4":"":"\u5012\u4E0B"}cancel(t,e="\u6253\u65AD",n="stun"){t===this.p&&(this.active&&(n==="stun"||n==="forced"||n==="silence"&&this.active.slot>0||n==="root"&&this.active.moves)&&(this.active=null,this.info(e),this.fx("deny",.31,{a:Ot(t)})),(n==="stun"||n==="silence"||n==="forced")&&(this.marks.belt=null,this.marks.show&&(this.marks.screen=null,this.marks.show=null,this.info("\u653E\u6620\u4E2D\u65AD"))))}lock(t,e,n,s=0){if(!te(t))return 0;let r=this.t,o=r+Dt(n);if(e==="slow")return t.rate=t.slow>r?Math.max(t.rate,s):s,t.slow=Math.max(t.slow,o),o-r;if(e!=="silence"){if(t.immune>r)return 0;r>=t.lastStop+Dt(.35)&&(t.startStop=r);let a=t.startStop+Dt(1.8);if(o=Math.min(a,o),o<=r)return 0;t.lastStop=Math.max(t.lastStop,o),o===a&&(t.protectAt=o)}return(e==="forced"||e==="stun"||e==="root")&&t.motion&&!t.motion.forced&&(t.motion=null),e!=="forced"&&(t[e]=Math.max(o,t[e])),this.cancel(t,"\u884C\u52A8\u4E2D\u65AD",e),hi(t)||this.stats.controls++,o-r}harm(t,e,n="ad",s="\u666E\u653B",r=this.p){if(!te(t)||e<=0)return 0;let{p:o,id:a,stats:l,marks:c,t:u}=this,f=n==="ap"?t.stats.mr:t.stats.armor,h=n==="true"?e:e*100/(100+f);if(t.kind==="camp"&&r===o&&this.jungle&&n!=="true"&&(h*=1.3),t===o){if(a==="guardian"&&je(r)){this.meter+=h;let g=o.max*.08;for(;this.meter>=g;)this.gauge<3&&(this.gauge++,this.sound("drawer",o,.53,1+this.gauge*.088)),this.meter-=g;this.stockTime=u+Dt(9),c.guard&&ts(Le(o,r),c.guard.d)>=.5-he&&(l.blocked+=h*.32,h*=.68,this.fx("shield",.29,{a:re(o,c.guard.d,1),d:c.guard.d}),this.sound("latch",o,.49),this.win("\u683C\u6321"))}l.received+=Math.min(t.hp,h)}(t===o||r===o)&&(a==="mechanic"&&(this.stockTime=u+Dt(10)),a==="guardian"&&(this.stockTime=u+Dt(9))),r===o&&!hi(t)&&(l.hurt+=Math.min(t.hp,h),l.damageBy[s]=(l.damageBy[s]||0)+h,l.landed.add(s));let d=Math.min(t.hp,h);if(t.hp=Math.max(0,t.hp-h),t.hit=u,this.float(t,(n==="ap"?"\u2727":"")+Math.round(h),hi(t)?"enemy":s==="\u526F\u672C"||s==="\u672B\u73ED\u52A0\u6025"||s==="\u8FDE\u5F39"?"heavy":n),!te(t)){if(this.fx("out",.65,{a:Ot(t)}),t.died=u,t.motion=null,hi(r)&&!hi(t)&&(l.knocks++,this.sound("cut",t,.42)),t===o)return this.end("\u672C\u8F6E\u5012\u4E0B"),d;this.selected===t&&(this.selected=null),c.copy?.target===t&&(c.copy=null),c.link?.target===t&&(c.link=null)}return d}heal(t,e,n=!1){if(!te(t))return 0;let s=Math.min(t.max-t.hp,e);return s<=0?0:(t.hp+=s,this.stats.restored+=s,n&&(t.hot=this.t+Dt(3)),this.fx("heal",.76,{a:Ot(t),target:t}),this.float(t,"+"+Math.round(s),"health"),s)}end(t){this.ended=!0,this.active=null,this.held=!1,this.dir=_e(0,0),this.goal=null,this.marks={},this.timer.length=0;for(let e of this.everyone)e.motion=null,e.signed=e.hot=e.enhanced=e.coffeeEnd=e.expose=0;this.info(t+" \xB7 \u91CD\u7EC3\u53EF\u6062\u590D\u72B6\u6001",10)}splitPath(t,e,n,s=.56){return this.limit(t,re(t,e,n),s)}inRect(t,e){return e&&Xe(e.a,e.d,t,e.n,e.w,e.begin||0)}atDesk(){return this.marks.desk&&Ma(this.marks.desk.a,this.p,2.5)}divide(t,e,n,s,r=null,o=!0,a="",l=null,c=null){if(!te(t))return;let u=c||re(t,e,n),f=this.limit(t,u),h=Ot(t),d=St(u,f)>.01,g=Dt(s),_=g;o&&(_=this.lock(t,"forced",s),!_)||(_<g&&Object.assign(f,wr(h,f,_/g)),t.motion={a:h,b:f,d:e,start:this.t,steps:_,crashed:d,forced:o,kind:a,along:l,final:r,seen:new Set})}moveUnit(t,e,n=!0){let s=Ot(t),r=St(s,e);if(r<=he){t.velocity=_e(0,0);return}t.velocity=Ri(e,t),Object.assign(t,e),n&&(t.stride=1,!hi(t)&&t.signed>this.t&&(t.walked+=r,t.walked>=2.5-he&&this.openBox(t)),t===this.p&&(this.stats.moves+=r,this.id==="custodian"&&this.readyDry<=this.t&&!this.marks.wipe&&this.onDry(s)&&this.onDry(e)&&(this.meter+=r,this.meter>=3-he&&(this.meter=0,this.marks.wipe={end:this.t+Dt(4)},this.sound("wake",t,.62),this.win("\u5438\u6C34")))))}onDry(t){return this.marks.dry?.some(e=>this.inRect(t,e))}walk(t,e,n){let s=jc(e),r=this.marks,o=1-(t.slow>this.t?t.rate:0);t.haste>this.t&&(o*=1.2),hi(t)&&this.onDry(t)&&(o*=1.15),r.call&&hi(t)&&te(r.call.target)&&St(t,r.call.target)<=8&&this.visible(t,r.call.target)&&ts(s,Le(t,r.call.target))>.5&&(o*=1.12),t===this.p&&(r.guard&&(o*=.85),r.road&&this.inRect(t,r.road)&&ts(s,r.road.d)>.37&&(o*=1.25),r.link&&St(t,r.link.target)>=5&&St(t,r.link.target)<=14&&ts(s,Le(t,r.link.target))>.5&&(o*=1.12),!r.guard&&!this.active&&!r.belt&&(t.d=s));let a=n*o/30,l=re(t,s,a),c=this.limit(t,l);if(St(t,c)<a*.97){let u=this.limit(t,_e(l.x,t.z)),f=this.limit(t,_e(t.x,l.z)),h=St(t,u)>St(t,f)?u:f;St(t,h)>St(t,c)&&Object.assign(c,h)}this.moveUnit(t,c)}progressMotion(t){let e=t.motion;if(!e||!te(t))return;let n=Xn((this.t-e.start)/e.steps,0,1),s=Ot(t),r=wr(e.a,e.b,n),o=this.marks.board;if(!hi(t)&&je(t)&&o&&!e.forced){let a=wn(o.a,o.d,s),l=wn(o.a,o.d,r);if(a*l<=he&&an(a-l)>he){let c=wr(s,r,Xn(a/(a-l),0,1));if(an(Ci(o.a,o.d,c))<=2.5+he){this.moveUnit(t,c),this.marks.board=null,t.motion=null,this.harm(t,65+.25*this.self.attack,"ad","\u6682\u505C\u901A\u884C"),this.lock(t,"root",.65),this.fx("break",.54,{a:Ot(t),d:o.d}),this.sound("stop",t),this.win("\u622A\u505C");return}}}this.moveUnit(t,r,!e.forced),e.along&&e.along(t,s,e),t.motion===e&&n>=1&&(t.motion=null,e.final?.(t,e.crashed))}openBox(t){t.signed<=this.t||!te(t)||(t.signed=0,this.harm(t,72+.38*this.self.attack,"ad","\u62C6\u5305"),this.lock(t,"slow",.8,.3),this.fx("boxopen",.46,{a:Ot(t)}),this.sound("tear",t,.8),this.win("\u62C6\u5305"))}reCast(t){let{id:e,marks:n,t:s}=this;return e==="stapler"&&t===3&&n.belt?"\u505C\u5370":e==="guardian"&&t===2&&n.guard?"\u6536\u67DC":e==="courier"&&t===1&&n.ticket&&s<=n.ticket.end?"\u8FD4\u7A0B":e==="mechanic"&&t===2&&n.corner&&s<n.corner.end?"\u6298\u51FA":""}cooldown(t){return this.reCast(t)?0:Math.max(0,(this.ready[t]-this.t)/30)}aimInfo(t,e=null){let{p:n,id:s,marks:r,t:o}=this,a=this.reCast(t),l=t===4?this.jungle?["camp",10]:["blink",8]:t===0?["aa",this.self.range]:g0[s][t-1],[c,u,f=1.35]=l,h=Ot(n),d=null,g="",_=null,m=c==="friend",p=c==="camp",v=m?this.allies:p?this.foes.filter(b=>b.kind==="camp"):this.live;if(m&&s==="broadcaster"&&t===3&&(v=v.filter(b=>b!==n)),s==="courier"&&t===3&&(v=v.filter(je)),!e&&m&&this.preferred&&te(this.preferred)&&v.includes(this.preferred)&&St(h,this.preferred)<=u&&this.visible(n,this.preferred)&&(e={target:this.preferred.id}),!e&&m&&s==="barista"&&t===2&&this.allies.some(b=>b!==n&&b.hot>o&&St(n,b)<=u&&this.visible(n,b))&&(v=v.filter(b=>b.hot>o)),e?.target!=null&&(m||p||c==="pick"||c==="aa")){let b=this.everyone[e.target];!te(b)||!v.includes(b)||St(h,b)>u||!this.visible(h,b)?g="\u76EE\u6807\u8D85\u8DDD\u6216\u4E0D\u53EF\u9009":d=b}else if(m){let b=v.filter(M=>te(M)&&St(h,M)<=u+he&&this.visible(n,M));e?d=b.sort((M,R)=>St(e,M)-St(e,R))[0]:s==="broadcaster"?d=t===2&&b.some(M=>Sr(M,o))?this.closest(n,b,u,"status"):this.closest(n,b.filter(M=>M!==n),u)||b[0]:d=this.closest(n,b,u,"life")}else c==="pick"||c==="aa"||p?e?d=v.filter(b=>te(b)&&St(h,b)<=u+he&&this.visible(n,b)).sort((b,M)=>St(e,b)-St(e,M))[0]:d=this.auto(v,u):d=this.auto(v.filter(je))||this.auto(v);(m||c==="pick"||c==="aa"||p)&&!d&&!g&&(g=m?"\u6CA1\u6709\u53EF\u9009\u961F\u53CB":p?"\u9760\u8FD1\u91CE\u602A\u624D\u80FD\u60E9\u6212":"\u9700\u8981\u9760\u8FD1\u53EF\u89C1\u76EE\u6807");let y=Le(h,e||d||re(h,n.d,u),n.d),x=re(h,y,u);if(d&&(m||c==="aa"||c==="pick"||p)&&(x=Ot(d),y=Le(n,x,n.d)),c==="place"||c==="screen"||c==="pin"||c==="blink"){if(x=re(h,y,Math.min(u,St(h,e||d||x))),!e&&s==="printer"&&t===3&&r.copy&&St(r.copy.a,n)<=12&&(x=Ot(r.copy.a)),!e&&s==="stapler"&&t===1&&(x=Ot(n)),!e&&s==="archer"&&t===1){let R=this.auto(v.filter(O=>je(O)&&St(O,n)>4),8);R&&(x=Ot(R))}s==="printer"&&t===3&&r.copy&&St(r.copy.a,x)<1.22&&St(n,r.copy.a)<=12&&(x=Ot(r.copy.a)),y=Le(n,x,n.d);let M=this.limit(h,x,c==="blink"?.56:.02,!0);(!M||St(h,x)>u+he||c!=="blink"&&!this.visible(h,x))&&(g="\u843D\u70B9\u88AB\u5899\u6321\u4F4F\u6216\u8D85\u8DDD"),M&&(x=M)}if(c==="reel"&&r.screen&&(Object.assign(h,r.screen.a),y=e?Le(h,e,r.screen.d):Bs(ve(r.screen.d)+.34),x=re(h,y,4)),c==="project"&&(r.screen&&St(h,r.screen.a)<=12?(Object.assign(h,r.screen.a),y=r.screen.d):Object.assign(h,re(h,y,3)),u=6.6,x=re(h,y,u)),c==="triangle"){let b=r.pin?.a,M=e||r.heel?.a;b?M?(x=re(h,Le(h,M),Math.min(7,St(h,M))),_=[Ot(b),h,x,Ot(b)],an(Ci(h,Ri(b,h),x))<8-he&&(g="\u4E09\u89D2\u592A\u7A84\uFF0C\u5411\u4FA7\u9762\u62D6\u52A8"),_.slice(1).some((R,O)=>!this.visible(R,_[O]))&&(g="\u4E09\u89D2\u8FB9\u4E0D\u80FD\u7A7F\u5899")):g="\u4FA7\u8DF3\u7559\u811A\u5370\u6216\u62D6\u51FA\u7B2C\u4E09\u70B9":g="\u5148\u653E\u71D5\u5C3E\u5939"}return c==="dash"&&(s==="archer"&&!e&&(y=_e(0,1)),s==="mechanic"&&!e&&(y=a?_e(-.57,.8216):_e(1,0)),s==="mechanic"&&a&&(u=5.5,this.gauge?St(r.corner.a,n)>3&&(g="\u5DF2\u7ECF\u79BB\u5F00\u501F\u529B\u70B9"):g="\u6298\u51FA\u8FD8\u7F3A\u4E00\u683C\u6C14\u538B"),s==="courier"&&a&&(y=Le(h,r.ticket.a),u=St(h,r.ticket.a),o<r.ticket.ready&&(g="\u56DE\u6267\u5C1A\u672A\u751F\u6548"),u>10&&(g="\u8D85\u51FA\u8FD4\u7A0B\u8DDD\u79BB")),x=this.splitPath(h,y,u),St(h,x)<.08&&(g="\u5F53\u524D\u65B9\u5411\u6CA1\u6709\u843D\u70B9")),c==="block"&&(x=re(h,y,1.5)),s==="stapler"&&t===2&&!e&&(y=_e(-y.x,-y.z),x=re(h,y,u)),s==="stapler"&&t===3&&!a&&!this.atDesk()&&(g="\u5148\u5728\u5DE5\u4F4D\u5185\u7AD9\u7A33"),s==="courier"&&t===3&&d&&!this.free(h,d,.56)&&(g="\u76F4\u7EBF\u88AB\u5899\u6321\u4F4F"),s==="mechanic"&&t===1&&!e&&d&&St(n,d)>3.8&&(d=this.auto(this.live,3.8)||d,y=Le(h,d),x=re(h,y,u)),c==="aa"&&r.guard&&(g="\u5148\u6536\u67DC\u624D\u80FD\u666E\u653B"),c==="aa"&&r.belt&&(g="",y=r.belt.d,d=this.leading(h,y),d?x=Ot(d):g="\u51FA\u7EB8\u69FD\u91CC\u6CA1\u6709\u76EE\u6807"),["\u6536\u67DC","\u505C\u5370"].includes(a)&&(g=""),{id:s,slot:t,type:c,a:h,b:x,n:u,w:f,d:y,target:d,reason:g,path:_,rec:a,origin:Ot(n)}}leading(t,e){return this.live.filter(n=>Xe(t,e,n,12,3)&&this.visible(t,n)).sort((n,s)=>wn(t,e,n)-wn(t,e,s)||n.id-s.id)[0]}request(t,e,n=!1){let{id:s,t:r,p:o,marks:a}=this,l=h=>(n||this.info(h,.94),!1);if(!Number.isInteger(t)||t<0||t>4||this.ended||!te(o))return!1;if(o.stun>r||o.motion?.forced)return l("\u6682\u65F6\u65E0\u6CD5\u884C\u52A8");if(o.silence>r&&t>0)return l("\u6C89\u9ED8\u4E2D");if(this.active||o.motion||a.show)return l(a.show?"\u8D70\u52A8\u53EF\u63D0\u524D\u6536\u5E55":"\u7B49\u5F53\u524D\u52A8\u4F5C\u5B8C\u6210");if(this.cooldown(t)>0)return l("\u8FD8\u9700 "+this.cooldown(t).toFixed(1)+" \u79D2");let c=this.aimInfo(t,e),u=this.getCast(t),f=c.rec;if(c.reason)return l(c.reason);if(f==="\u6536\u67DC")return a.guard=null,this.info("\u5DF2\u6536\u67DC"),this.sound("latch"),!0;if(f==="\u505C\u5370")return a.belt=null,this.info("\u63D0\u524D\u505C\u5370"),this.sound("unfold"),!0;if(c.moves=c.type==="dash"||c.type==="blink"||s==="courier"&&t===3,c.moves&&o.root>r)return l("\u5B9A\u8EAB\u4E2D\uFF0C\u6682\u65F6\u4E0D\u80FD\u79FB\u52A8");if(!f&&this.mana<u.cost)return l("\u6CD5\u529B\u4E0D\u8DB3\uFF0C\u91CD\u7EC3\u53EF\u8865\u6EE1");if(this.start(),this.stats.acts[t]++,this.stats.used.add(x0[t]),t>0&&(this.noteEnd=0,this.goal=null),t>0&&s==="guardian"&&(a.guard=null),f)s==="mechanic"?(a.corner=null,this.gauge--):s==="courier"&&(a.ticket=null);else{this.mana-=u.cost;let h=t===0?(s==="stapler"?this.gauge*.07+(a.belt?.3:0):0)+(o.coffee>0&&o.coffeeEnd>r?.3:0):0;this.ready[t]=r+Dt((this.assist&&t>0?Math.min(3.3,u.cd):u.cd)/(1+h))}if(s==="mechanic"&&t===1&&this.gauge>0&&(this.gauge--,c.paid=1),s==="mechanic"&&t===3&&(c.paid=Math.min(2,this.gauge),this.gauge-=c.paid),s==="stapler"&&t===2&&(c.paid=this.gauge,this.gauge=0,a.desk=a.belt=null),s==="archer"&&t===3&&(c.pin=a.pin),s==="lecturer"&&t===2&&a.screen&&(c.angle=ve(a.screen.d)),c.name=f||u.name,c.start=r,c.until=r+Dt(f==="\u8FD4\u7A0B"?0:u.wind),(t>0||!a.guard)&&(o.d=c.d),this.recent=c,this.active=c,t===0)this.sound({stapler:"staple",archer:"tension",mechanic:"socket",barista:"beans",broadcaster:"mic",guardian:"shoulder",custodian:"squeegee"}[s]||"swing",o,.42,.93+.044*(this.stats.acts[t]%4));else if(t===4)this.sound("swing",o,.71,1.42);else{let h={printer:["","page","reject","ratchet"],lecturer:["","stand","film","bulb"],stapler:["","tray","unfold","gear"],archer:["","hop","hop","tension"],courier:["",f?"return":"ticket","parcel","express"],mechanic:["","socket","valve","pressure"],barista:["","porcelain","beans","porcelain"],broadcaster:["","mic","station","channel"],guardian:["","rollers","cabinet","latch"],custodian:["","squeegee","paddle","split"]}[s][t];this.sound(h,o,t===3?.91:.72),c.type!=="friend"&&c.type!=="reel"&&s==="lecturer"&&t===3&&(a.show={act:c,end:r+Dt(1.6)+1})}return this.after((c.until-r)/30,()=>{this.active!==c||!te(o)||(this.active=null,this.finish(c))},o),!0}finish(t){let{p:e,id:n,t:s,marks:r}=this,{slot:o,target:a,b:l,name:c}=t;if(o===0)return!te(a)||!this.visible(e,a)||St(e,a)>(r.belt?12:this.self.range)+he||r.belt&&!Xe(e,r.belt.d,a,12,3)?void 0:this.attack(e,a);if(o===4){this.jungle&&te(a)?(this.harm(a,720,"true","\u60E9\u6212"),this.heal(e,100),this.fx("break",.32,{a:Ot(a),d:t.d})):this.jungle||(this.fx("flash",.37,{a:Ot(e),b:l}),this.moveUnit(e,l,!1),this.sound("bulb",l));return}if((t.type==="friend"||t.type==="pick")&&(!te(a)||!this.visible(e,a)||St(e,a)>t.n+he)){this.info("\u76EE\u6807\u79BB\u5F00\uFF0C"+c+"\u843D\u7A7A");return}this[n](t)}attack(t,e){let{p:n,id:s,t:r,marks:o,self:a}=this,l=Ot(t),c=Ot(e),u=Le(l,c),f=t===n,h=f?s:"friend",d=t.hot>r,g=t.coffeeEnd>r&&t.coffee>0,_=f?"\u666E\u653B":"\u540C\u4E8B\u666E\u653B",m=t.stats.attack+(f&&this.atDesk()?15+.1*a.attack:0);if(this.fx("strike",.23,{a:l,b:c,d:u,style:h,boost:!!(f&&o.belt)}),f||this.sound("paperhit",e,.27,1.3),this.harm(e,m,"ad",_,t),d){t.hot=0;let p=g&&t.coffee===2?2:1;this.heal(t,(56+.15*a.power)*p),this.sound("sip",t,.72),this.win(p===2?"\u53CC\u996E":"\u996E\u8336")}if(g&&t.coffee--,t.enhanced>r&&je(e)&&St(t,n)<=15&&(t.enhanced=0,this.harm(e,Math.min(m*.28,115+.25*a.power),"ap","\u6269\u97F3"),this.fx("echo",.79,{a:l,b:c}),this.sound("echo",e,.976),this.win("\u56DE\u58F0"),this.stats.badges.includes("\u89E3\u63A7")&&this.win("\u53CC\u54CD")),!!f)switch(s){case"stapler":{this.gauge=Math.min(3,this.gauge+1),this.lastStrike=r,o.anchor=Ot(n),this.gauge===3&&this.win("\u6EE1\u9F7F");let p=o.belt,v=p?p.d:u;if(!p&&(!this.atDesk()||this.gauge<3))break;for(let y of this.live)y===e||!this.visible(n,y)||(p?Xe(l,v,y,12,3)&&wn(l,v,y)>=wn(l,v,e):Xe(e,u,y,3,2))&&(this.harm(y,a.attack*(p?.46:.3),"ad",p?"\u6574\u7248\u8FDE\u5370":"\u6298\u9875"),this.fx("paper",.27,{a:c,b:Ot(y),d:v}),this.sound("paperhit",y,.28,1.04),p&&this.gauge===3&&this.win("\u900F\u5370"));break}case"archer":o.pin&&o.pin.high&&(o.pin.high=!1,o.pin.reset=!1,St(o.pin.a,e)<=11&&this.visible(o.pin.a,e)&&(this.fx("snap",.22,{a:o.pin.a,b:c}),this.harm(e,.55*a.attack,"ad","\u62C9\u6EE1"),this.sound("snap",c,.79),this.win("\u62C9\u6EE1")));break;case"courier":e.kind==="camp"&&this.openBox(e),!(e.cool>r)&&(e.kind==="camp"||!this.live.some(p=>p!==e&&je(p)&&St(p,e)<=4&&this.visible(n,p)))&&(e.cool=r+Dt(5),this.harm(e,64,"ad","\u4E13\u4EBA\u4E13\u9001"),this.fx("solo",.38,{a:c}),this.sound("cut",c,.74,1.13),e.kind==="camp"?this.heal(n,54):this.win("\u843D\u5355"));break;case"mechanic":r-this.lastStrike>=Dt(.65)&&(this.gauge=Math.min(3,this.gauge+1),this.lastStrike=r,this.sound("latch",n,.65,.82+.14*this.gauge),this.gauge===3&&this.win("\u6EE1\u538B")),this.campCount=e.kind==="camp"?this.campTarget===e?this.campCount+1:1:0,this.campTarget=e,this.campCount&&this.campCount%3===0&&(this.heal(n,81),this.win("\u91CE\u602A\u7EED\u822A"));break;case"custodian":o.wipe&&(this.heal(n,64),n.slow=0,o.wipe=null,this.readyDry=r+Dt(5),this.sound("wake",n),this.win("\u64E6\u9664"));break}}printer({slot:t,a:e,b:n,d:s,w:r,n:o}){let{p:a,t:l,marks:c,self:u}=this;if(t===1){this.fx("stamp",.47,{a:n,small:!0}),this.sound("seal",n);let f=this.live.filter(d=>Ma(n,d,r/2)).sort((d,g)=>St(n,d)-St(n,g)||d.id-g.id);for(let d of f)this.harm(d,127+.55*u.power,"ap","\u7559\u5E95");let h=f.find(d=>je(d)&&te(d));h&&(c.copy={a:n,target:h,end:l+Dt(3.2),grace:l,blocked:0},this.win("\u526F\u672C"))}else if(t===2){this.fx("push",.34,{a:e,b:n,d:s,w:r});let f=this.live.filter(h=>Xe(e,s,h,o,r));f.length&&this.sound("hit",f[0],.51);for(let h of f)this.harm(h,62+.25*u.power,"ap","\u9000\u4EF6"),c.copy?.target===h&&(c.copy.end+=Dt(.8),c.copy.grace=l+Dt(.6)),this.divide(h,s,2,.21)}else{this.fx("stamp",.68,{a:n,small:!1}),this.sound("stamp",n,1.11);let f=c.copy&&Ma(n,c.copy.a,r/2)?c.copy.target:null;for(let h of this.live)h===f?(this.fx("carbon",.4,{a:n,b:Ot(h)}),this.harm(h,545+1.8*u.power,"ap","\u526F\u672C"),this.sound("imprint",h,.71),this.win("\u4F20\u4F24")):Ma(n,h,r/2)&&this.harm(h,260+.9*u.power,"ap","\u7EC8\u5BA1\u843D\u5370");f&&(c.copy=null)}}lecturer(t){let{slot:e,b:n,d:s,start:r}=t,{p:o,t:a,marks:l,self:c}=this,u=(f,h,d)=>{this.harm(f,h,"ap",d),!(f.freeze>this.t||!te(f))&&(f.expose>this.t?(f.expose=0,f.freeze=this.t+Dt(6),this.harm(f,48+.3*c.power,"ap","\u8FDE\u7EED\u66DD\u5149"),this.lock(f,"root",.7)>0&&this.win("\u5B9A\u8EAB"),this.fx("freeze",.58,{a:Ot(f)}),this.sound("freeze",f,.66)):f.expose=this.t+Dt(2.5))};if(e===1){l.screen={a:n,d:s,end:a+Dt(6),start:a},this.fx("screen",.45,{a:n,d:s}),this.sound("frame",n,.61);for(let f of this.live)Xe(n,s,f,2,8,-1)&&u(f,131+.5*c.power,"\u67B6\u5E55")}else if(e===2){let f=l.screen?.d,h=l.screen?.a||Ot(o),d=f?Os(ve(f),ve(s)):0;f&&(l.screen.end+=Dt(1.5),l.screen.d=s),this.fx("slide",.31,{a:h,prev:f,d:s,delta:d});for(let g of this.live){if(St(h,g)>4+he)continue;let _=Le(h,g);(!f&&ts(s,_)>=Math.SQRT1_2||f&&[1,-1].some(m=>{let p=Os(ve(f)+m*Math.PI*.5,ve(_));return p*d>=-he&&an(p)<=an(d)+he}))&&this.harm(g,86+.4*c.power,"ap","\u6362\u7247")}}else{let f=l.show;if(!f)return;let h=t.a;l.screen={a:h,d:s,start:a,end:f.end};for(let d=0;d<3;d++)this.after(.5+.55*d,()=>{if(l.show!==f)return;let g=re(h,s,1+d*2);this.fx("slice",.39,{a:g,d:s,j:d}),this.sound("sweep"+d,g,.9);for(let _ of this.live)Xe(g,s,_,3.2,8,-1.6)&&u(_,128+.45*c.power,"\u9010\u5E27\u653E\u6620");d===2&&(l.show=l.screen=null)},o,r)}}stapler({slot:t,a:e,b:n,d:s,w:r,n:o,paid:a}){let{p:l,t:c,marks:u}=this;t===1?(u.desk={a:n,start:c,end:c+Dt(6)},this.fx("fold",.4,{a:n}),this.sound("latch",l,.68)):t===2?(u.road={a:e,d:s,n:o,w:r,paid:a,end:c+Dt(1.2),caught:new Set},this.fx("unfold",.26,{a:e,b:n,d:s}),a&&this.win("\u64A4\u53F0")):this.atDesk()?(u.belt={d:s,start:c,end:c+Dt(3.2)},this.sound("gear",l,.59,.84)):this.info("\u5DF2\u8D70\u51FA\u5DE5\u4F4D")}archer(t){let{a:e,b:n,d:s,slot:r,path:o,start:a}=t,{p:l,t:c,marks:u,self:f}=this;if(r===1){u.pin={a:n,start:c,end:c+Dt(7),hp:2,high:St(l,n)>=4,reset:!0,blocked:0},this.fx("binder",.26,{a:e,b:n}),this.sound("binder",n);for(let h of this.live)St(h,n)<=1.6&&this.harm(h,88+.45*f.attack,"ad","\u71D5\u5C3E\u5939")}else if(r===2){u.heel={a:e,start:c,end:c+Dt(2.5)};let h=u.pin;this.divide(l,s,4.2,.23,()=>{h&&h===u.pin&&St(h.a,l)>=4&&(h.high=!0),this.sound("step",l,.78)},!1,"leap",(d,g,_)=>{if(!(!h||h!==u.pin))for(let m of this.live)!_.seen.has(m)&&p0(h.a,g,l,m)&&(_.seen.add(m),this.harm(m,65+.4*f.attack,"ad","\u4FA7\u8DF3"))},n),h&&this.fx("fan",.46,{a:e,b:n,c:h.a})}else{if(!u.pin||u.pin!==t.pin){this.info("\u5939\u5B50\u5DF2\u62C6\uFF0C\u5F39\u5E26\u5931\u6548");return}u.pin=null;let h=new Map;this.fx("triangle",.86,{path:o});for(let d=0;d<3;d++)this.after([.47,.75,1.03][d],()=>{let g=o[d],_=o[d+1];this.fx("rebound",.28,{a:g,b:_,d:Le(g,_)}),this.sound("twang"+d,_,.85);for(let m of this.live){let p=h.get(m)||0;p>=2||Tr(g,_,m)>.6+he||(h.set(m,p+1),this.harm(m,(125+.7*f.attack)*(p?.5:1),"ad",p?"\u8FDE\u5F39":"\u4E09\u89D2\u56DE\u5F39"),this.sound("snap",m,.55,1.16-.15*p),p&&this.win("\u4E8C\u5F39"))}},l,a)}}courier({slot:t,a:e,b:n,d:s,rec:r,target:o}){let{p:a,t:l,marks:c,self:u}=this;if(t===1){if(r){this.divide(a,s,10,.2,()=>{this.sound("ticket",a,.89,1.24),St(a,n)<.1&&this.stats.badges.includes("\u52A0\u6025")&&this.win("\u6298\u8FD4")},!1,"back",null,n);return}c.ticket={a:e,start:l,ready:l+Dt(.35),end:l+Dt(3)},this.sound("express",a,.91),this.divide(a,s,6.5,.21,null,!1,"rush",(f,h,d)=>{for(let g of this.live)!d.seen.has(g)&&Tr(h,a,g)<=1+he&&(d.seen.add(g),this.harm(g,100+.42*u.attack,"ad","\u5F53\u65E5\u5F80\u8FD4"))},n)}else if(t===2)this.harm(o,64+.36*u.attack,"ad","\u8BF7\u7B7E\u6536"),this.fx("parcel",.49,{a:e,b:Ot(o)}),te(o)&&(o.signed=l+Dt(1.6),o.walked=0);else{let f=Le(a,o),h=Math.max(0,St(a,o)-.97);this.divide(a,f,h,.17,()=>{if(!te(o)||St(a,o)>1.58||!this.visible(a,o)){this.info("\u52A0\u6025\u6CA1\u6709\u8FFD\u5230\u76EE\u6807");return}this.openBox(o);let d=154+.75*u.attack+Math.min(195,(o.max-o.hp)*.18);this.harm(o,d,"ad","\u672B\u73ED\u52A0\u6025"),this.fx("burst",.51,{a:Ot(o),d:f}),this.sound("rush",o,1.03),this.win("\u52A0\u6025")},!1,"urgent")}}mechanic({slot:t,a:e,d:n,b:s,rec:r,start:o,paid:a=0}){let{p:l,t:c,marks:u,self:f}=this;if(t===1)for(let h=0;h<2;h++)this.after(.2+.3*h,()=>{let d=3.8+h*a,g=Ot(l),_=!1;this.sound("socket",l,.73,.94+h*.21),this.fx("twist",.26,{a:g,d:n,n:d,j:h});for(let m of this.live)Xe(g,n,m,d,2.8)&&this.visible(g,m)&&(this.harm(m,59+.32*f.attack+50*h*a,"ad","\u62E7\u7D27"),_=!0);h&&_&&this.heal(l,42)},l,o);else if(t===2)this.divide(l,n,r?5.5:5,.22,()=>{this.sound("step",l,.83),r?this.stats.badges.includes("\u6392\u6C14")&&this.win("\u6298\u51FA"):this.walls.some(h=>Kc(l,h)<.75)?(u.corner={a:Ot(l),end:this.t+Dt(2.6)},this.sound("latch",l,.88),this.win("\u501F\u5899"),this.info("\u5DF2\u62B5\u5899 \xB7 \u53EF\u4EE5\u6298\u51FA")):this.info("\u8981\u79BB\u9759\u6001\u5899\u66F4\u8FD1")},!1,r?"recoil":"slide",(h,d,g)=>{if(!r)for(let _ of this.live)!g.seen.has(_)&&Tr(d,l,_)<=1+he&&(g.seen.add(_),this.harm(_,58+.33*f.attack,"ad","\u501F\u529B\u8F6C\u89D2"))},s);else{this.fx("jet",.63,{a:e,d:n,n:5.5,paid:a}),this.sound("vent",e,1);let h=!1;for(let d of this.live)Xe(e,n,d,5.5,4)&&this.visible(e,d)&&(this.harm(d,165+.68*f.attack+a*58,"ad","\u5F3A\u5236\u6392\u6C14"),je(d)&&(h=!0,this.divide(d,n,.8+a*.7,.23,(g,_)=>{_&&a===2&&this.walls.some(m=>Kc(d,m)<.6)&&(this.lock(d,"stun",.6),this.fx("break",.32,{a:Ot(d),d:n}),this.sound("shoulder",d),this.win("\u649E\u5899"))})));h&&a===2&&this.win("\u6392\u6C14")}}barista({slot:t,target:e}){let{p:n,self:s,t:r}=this;if(t===1)this.fx("cup",.28,{a:Ot(n),b:Ot(e),target:e}),this.after(.28,()=>{if(!te(e)||St(n,e)>13){this.sound("lostcup",n,.58),this.info("\u7EED\u676F\u843D\u7A7A");return}let o=e.hp<.35*e.max;this.heal(e,(118+.42*s.power)*(o?1.35:1),!0),this.sound("cup0",e,.84),o&&this.win("\u6025\u6551")},n);else if(t===2)e.coffee=2,e.coffeeEnd=r+Dt(3),this.fx("coffee",.71,{a:Ot(e)});else{let o=[e],a=(l,c)=>{if(te(l)){if(this.heal(l,(145+.48*s.power)*(1+.2*c),!0),this.fx("pass",.45,{a:Ot(c===0?n:o[c-1]),b:Ot(l),round:c}),this.sound("cup"+c,l,.94),c===2){this.win("\u7B2C\u4E09\u676F");return}this.after(.48*(c+1),()=>{if(!te(l))return;let u=this.closest(l,this.allies.filter(f=>!o.includes(f)&&f.hp<f.max),6,"life");if(!u){this.info("\u63A5\u529B\u4E2D\u65AD \xB7 \u9700\u8981\u516D\u683C\u5185\u7684\u4F24\u5458"),this.sound("lostcup",l,.48);return}o.push(u),a(u,c+1)},n,r)}};a(e,0)}}broadcaster({slot:t,target:e,a:n,b:s,d:r}){let{p:o,self:a,marks:l,t:c}=this;if(t===1){let f=this.live.filter(h=>Xe(n,r,h,11,2.2)&&this.visible(n,h)).sort((h,d)=>wn(n,r,h)-wn(n,r,d)||h.id-d.id)[0];this.fx("syllables",.38,{a:n,b:f?Ot(f):s,d:r}),this.sound("station",o,.67),f&&(this.harm(f,76+.3*a.power,"ap","\u70B9\u540D"),l.call={target:f,end:c+Dt(2)},this.win("\u70B9\u540D"))}else e!==o&&(l.link={target:e,end:c+Dt(8)}),t===2?(Sr(e,c)?(e.slow=e.root=e.stun=e.silence=c,this.fx("unlock",.67,{a:Ot(e)}),this.sound("unlock",e,.98),this.win("\u89E3\u63A7")):(this.fx("haste",.46,{a:Ot(e)}),this.info("\u53EA\u52A0\u901F\uFF0C\u6CA1\u6709\u53EF\u89E3\u7684\u63A7\u5236")),e.haste=c+Dt(1.4)):(e.enhanced=c+Dt(4),this.fx("radio",.67,{a:Ot(o),b:Ot(e)}))}guardian({slot:t,a:e,d:n,b:s}){let{p:r,t:o,marks:a,self:l}=this;if(t===1)this.divide(r,n,5.8,.27,()=>{this.sound("shoulder",r,.77)},!1,"ram",(c,u,f)=>{let h=this.live.filter(d=>Xe(u,n,d,St(u,r)+.89,2.4)&&this.visible(u,d)).sort((d,g)=>St(d,u)-St(g,u)||d.id-g.id);for(let d of h)if(!f.seen.has(d)&&(f.seen.add(d),this.harm(d,99+.32*l.attack,"ad","\u4E0A\u95E8\u6536\u4EF6"),this.lock(d,"slow",.8,.35),this.sound("shoulder",r),this.gauge&&(this.heal(r,this.gauge*.03*r.max),this.gauge=0,this.win("\u56DE\u6536")),je(d))){r.motion=null,this.fx("stop",.42,{a:Ot(d),d:n});break}},s);else if(t===2)a.guard={a:e,d:n,end:o+Dt(2)};else{this.fx("crush",.56,{a:e,d:n}),this.sound("crush",re(e,n,2.5),1.13);let c=0;for(let u of this.live)if(Xe(e,n,u,5,8)){this.harm(u,135,"ad","\u96C6\u4E2D\u5F52\u6863");let f=Ci(e,n,u),h=_e(n.z*Math.sign(f),-n.x*Math.sign(f));this.divide(u,h,Math.min(an(f),3.2),.25,()=>this.lock(u,"stun",.95)),c++}c>=2&&this.win("\u5408\u67DC")}}dry(t,e,n,s){this.marks.dry??=[],this.marks.dry.push({a:t,d:e,n,w:s,end:this.t+Dt(4)})}custodian({slot:t,a:e,b:n,d:s,start:r}){let{p:o,t:a,marks:l,self:c}=this;if(t===1){let u=new Set;this.dry(e,s,6,3.6);for(let f=0;f<2;f++)this.after(.23+.55*f,()=>{this.fx("sweep",.44,{a:e,b:n,d:s,j:f}),f&&this.sound("squeegee",e,.75,.88);for(let h of this.live)Xe(e,s,h,6,3.6)&&(this.harm(h,58+.25*c.attack,"ad","\u6765\u56DE\u4E00\u62D6"),u.has(h)&&(this.lock(h,"slow",1,.35),this.win("\u56DE\u62D6")),u.add(h))},o,r)}else t===2?l.board={a:n,d:s,end:a+Dt(1.6)}:(l.split={a:e,d:s,start:a,end:a+Dt(.8)+1,hit:new Set},this.dry(e,s,8,3),this.fx("split",.86,{a:e,d:s}))}cleanup(){let{marks:t,p:e,id:n,t:s}=this;this.aura=this.aura.filter(r=>r.to>s);for(let r of this.everyone)r.protectAt===s&&(r.immune=s+Dt(.75),r.protectAt=0),r.coffeeEnd<=s&&(r.coffee=0),r.stride=Math.max(0,r.stride-.2),r.velocity=_e(0,0);for(let[r,o]of Object.entries(t))!o||r==="dry"||!o.end||((r==="ticket"?o.end<s:o.end<=s)||o.target&&!te(o.target))&&(r==="ticket"&&(this.info("\u56DE\u6267\u8FC7\u671F"),this.sound("tear",o.a,.58)),r==="pin"&&this.sound("snap",o.a,.46),t[r]=null);t.dry&&(t.dry=t.dry.filter(r=>r.end>s)),this.gauge&&s>=this.stockTime&&(n==="guardian"||n==="mechanic")&&(this.gauge--,this.stockTime=s+Dt(2))}persistent(){let{marks:t,p:e,id:n,t:s,self:r}=this;if(t.copy){let o=t.copy;o.blocked=this.visible(o.a,o.target)?0:o.blocked+1,(o.blocked>=Dt(.2)||s>=o.grace&&St(o.a,o.target)>6.5)&&(this.sound("tear",o.a,.79),this.fx("tear",.41,{a:o.a}),t.copy=null,this.info("\u526F\u672C\u65AD\u5F00"))}if(t.screen)for(let o of this.live)Xe(t.screen.a,t.screen.d,o,2,8,-1)&&this.lock(o,"slow",.5,.25);if(t.road)for(let o of this.live)this.inRect(o,t.road)&&!t.road.caught.has(o)&&(this.lock(o,"slow",1,.18+.05*t.road.paid),t.road.caught.add(o));if(n==="stapler"&&(this.gauge&&(s-this.lastStrike>Dt(1.5)||!this.atDesk()&&St(e,t.anchor)>2.4)&&(this.gauge=0,this.sound("unfold",e,.45)),t.belt&&!this.atDesk()&&(t.belt=null,this.info("\u79BB\u5F00\u5DE5\u4F4D\uFF0C\u505C\u6B62\u8FDE\u5370"))),t.pin){let o=t.pin,a=St(e,o.a);o.blocked=this.visible(o.a,e)?0:o.blocked+1,a>13||o.blocked>=Dt(.4)||o.hp<=0?(t.pin=null,this.sound("snap",o.a,.64),this.info("\u71D5\u5C3E\u5939\u65AD\u5F00")):a<3?o.reset=!0:!o.high&&o.reset&&a>=4&&(o.high=!0,this.sound("tension",o.a,.67))}t.ticket&&St(e,t.ticket.a)>10&&(this.sound("tear",t.ticket.a),t.ticket=null,this.info("\u56DE\u6267\u8D85\u8DDD")),t.corner&&St(e,t.corner.a)>3&&(t.corner=null);for(let o of this.allies)o.enhanced>s&&St(o,e)>15&&(o.enhanced=0,this.info("\u642D\u6863\u592A\u8FDC\uFF0C\u6269\u97F3\u65AD\u5F00"));if(t.split){let{a:o,d:a,start:l,hit:c}=t.split,u=(s-l)/Dt(.8),f=8*u;for(let h of this.live)if(!c.has(h)&&Xe(o,a,h,8,7)&&wn(o,a,h)<=f+he&&wn(o,a,h)>=f-8/Dt(.8)-.3){c.add(h),this.harm(h,125,"ad","\u5206\u6D41\u4F5C\u4E1A");let d=Ci(o,a,h),g=Math.sign(d)||Math.sign(Ci(_e(0,0),a,h.velocity))||(h.id%2===1?1:-1),_=_e(-g*a.z,g*a.x);this.divide(h,_,Math.max(0,Math.min(3,3.5-an(d))),.23,()=>this.lock(h,"slow",1.5,.45)),this.sound("wake",h,.66,.99+.06*g),this.win("\u5206\u6D41")}}}foeActs(){let{p:t,t:e,id:n,marks:s}=this;if(e>=this.botNext){let r=this.allies[1],o=this.foes.find(a=>je(a)&&te(a));if(n==="broadcaster"&&o&&te(r))this.lock(r,"stun",1.57),this.sound("lock",r,.92),this.fx("bind",.44,{a:Ot(o),b:Ot(r)}),this.info("\u642D\u6863\u88AB\u9501 \xB7 \u73B0\u5728\u89E3\u63A7",1.51),this.botNext=e+Dt(7.7);else if(n==="custodian"&&o){this.info("\u5BF9\u624B\u51C6\u5907\u51B2\u523A \xB7 \u7ACB\u8D77\u8B66\u793A\u677F",.98),this.sound("latch",o,.65);let a=Le(o,te(r)?r:t),l=re(o,a,7.73);this.fx("incoming",.93,{a:Ot(o),b:l,d:a}),this.after(.93,()=>{this.canWalk(o)&&this.divide(o,a,7.73,.39,()=>{te(r)&&St(o,r)<2.1&&this.harm(r,117,"ad","\u51B2\u523A",o)},!1,"charge")},o),this.botNext=e+Dt(6.73)}else n==="guardian"&&o?(o.stun<=e&&St(o,t)<=10&&this.visible(o,t)&&(this.fx("foe",.28,{a:Ot(o),b:Ot(t)}),this.sound("gear",o,.34,.78),this.after(.17,()=>this.harm(t,110,"ad","\u966A\u7EC3\u76F4\u51FB",o),o)),this.botNext=e+Dt(.73)):this.botNext=e+Dt(3)}if(e>=this.nextShot&&this.mobileEnemy){let r=this.closest(t,this.live.filter(je),10);if(r&&r.stun<=e){let o=this.closest(r,this.allies,10);n==="archer"&&s.pin&&St(r,s.pin.a)<=6&&this.visible(r,s.pin.a)?(s.pin.hp--,this.fx("foe",.23,{a:Ot(r),b:s.pin.a}),this.sound("binder",s.pin.a,.51)):o&&(this.fx("foe",.3,{a:Ot(r),b:Ot(o)}),this.after(.18,()=>this.harm(o,58,"ad","\u966A\u7EC3\u53CD\u51FB",r),r))}this.nextShot=e+Dt(1.36)}for(let r of this.allies.slice(1)){if(!te(r)||r.stun>e||r.attackT>e||r.motion)continue;let o=this.closest(r,this.live,10);o&&(r.attackT=e+Dt(1.31/(r.coffeeEnd>e&&r.coffee>0?1.3:1)),r.d=Le(r,o),this.after(.16,()=>{te(o)&&r.stun<=this.t&&this.visible(r,o)&&St(r,o)<=10&&this.attack(r,o)},r))}for(let r of this.live.filter(o=>o.kind==="camp"))r.attackT>e||St(r,t)>r.stats.range||r.hp>=r.max||(r.attackT=e+Dt(r.stats.interval),this.harm(t,r.stats.attack,"ad","\u7EB8\u5806",r))}advance(){if(this.ended)return;this.t++;let{t,p:e,id:n,marks:s}=this;if(this.cleanup(),!this.started)return;let r=Math.hypot(this.dir.x,this.dir.z);if(this.goal&&St(this.goal,e)<.23&&(this.goal=null),(r>.01||this.goal)&&this.canWalk(e)){s.show&&(s.show=s.screen=null,this.active=null,this.info("\u8D70\u52A8\u6253\u65AD\u653E\u6620"));let l=r>.01?jc(this.dir):Le(e,this.goal),c=Ot(e);this.walk(e,l,this.self.speed*(r?Math.min(1,r):1)),this.goal&&St(c,e)<.01&&(this.goal=null)}if(this.mobileEnemy){for(let l of this.live)if(je(l)&&this.canWalk(l)){let c=this.seconds*1.79+l.id*2.43,u=(l.id%2?1:-1)*Math.sin(c),f=_e(l.home.x+.962*Math.cos(c),l.home.z+2.18*u);St(f,l)>.14&&this.walk(l,Ri(f,l),3.37)}}for(let l of this.everyone)l.motion&&this.progressMotion(l);this.persistent();let o=[],a=[];for(let l of this.timer)(l.n<=t?o:a).push(l);this.timer=a;for(let l of o){if(this.ended)break;(!l.actor||te(l.actor))&&l.fn()}this.ended||(this.foeActs(),!this.ended&&((s.belt||this.held)&&this.request(0,null,!0),this.assist?this.mana=this.self.mana:this.mana=Math.min(this.self.mana,this.mana+4/30),e.hp=Math.min(e.max,e.hp+2/30),!this.live.some(je)&&!e.motion&&!s.ticket&&!s.corner&&!this.active&&!this.ended&&!s.show&&this.t-this.foes.filter(je).reduce((l,c)=>Math.max(l,c.died),0)>38&&this.end("\u5DF2\u6E05\u573A")))}label(){let{p:t,t:e,marks:n,id:s}=this,r=o=>Math.max(0,(o-e)/30).toFixed(1)+" \u79D2";return{printer:n.copy?"\u526F\u672C "+r(n.copy.end):"\u65E0\u526F\u672C",lecturer:n.show?"\u653E\u6620\u4E2D":n.screen?"\u5E55\u5E03 "+r(n.screen.end):"\u5F85\u67B6\u5E55",stapler:"\u8FDB\u7EB8 "+this.gauge+"/3"+(n.belt?" \xB7 \u8FDE\u5370":this.atDesk()?" \xB7 \u53F0\u5185":""),archer:n.pin?(n.pin.high?"\u6EE1\u5F20":"\u6536\u7D27\u540E\u518D\u62C9")+" \xB7 "+n.pin.hp+" \u8033":"\u672A\u843D\u5939",courier:n.ticket?"\u8FD4\u7A0B "+r(n.ticket.end):"\u65E0\u56DE\u6267",mechanic:"\u6C14\u538B "+this.gauge+"/3"+(n.corner?" \xB7 \u8D34\u5899":""),barista:"\u70ED\u8336 "+this.allies.filter(o=>o.hot>e).length+" \u676F",broadcaster:this.allies.some(o=>o.enhanced>e)?"\u5F85\u6269\u97F3":this.allies.some(o=>Sr(o,e))?"\u53EF\u4EE5\u89E3\u63A7":n.link?"\u5DF2\u8FDE\u7EBF":"\u5F85\u8FDE\u7EBF",guardian:"\u6863\u6848 "+this.gauge+"/3"+(n.guard?" \xB7 \u6B63\u9762":""),custodian:n.board?"\u8B66\u793A\u677F "+r(n.board.end):n.wipe?"\u53EF\u5438\u6C34":"\u5E72\u8DEF "+this.meter.toFixed(1)+"/3"}[s]}snapshot(){let{id:t,t:e,p:n,stats:s,marks:r}=this;return{id:t,t:e,hp:n.hp,mp:this.mana,point:Ot(n),foes:this.foes.map(o=>[o.hp,o.x,o.z,this.status(o)]),friends:this.allies.slice(1).map(o=>[o.hp,o.x,o.z,this.status(o)]),marks:Object.keys(r).filter(o=>r[o]),gauge:this.gauge,state:this.label(),active:this.active?.name,stats:{...s,landed:[...s.landed],used:[...s.used]},note:this.note,ended:this.ended}}};var v0={printer:["lecturer","archer"],lecturer:["mechanic","courier","stapler"],stapler:["guardian","mechanic","lecturer"],archer:["custodian","courier","printer"],courier:["archer","guardian",null],mechanic:[null,"stapler","courier"],barista:["stapler","guardian","lecturer","courier"],broadcaster:["archer","lecturer","mechanic"],guardian:["stapler","courier","archer"],custodian:["stapler","courier","mechanic"]},tl=new Map;function y0(i,t){if(tl.has(i))return tl.get(i);let e=t.reduce((u,f)=>u+f.geometry.attributes.position.count,0),n=t.reduce((u,f)=>u+f.geometry.index.count,0),s=new dn;for(let[u,f]of Object.entries(t[0].geometry.attributes)){let h=new f.array.constructor(e*f.itemSize);s.setAttribute(u,new Ee(h,f.itemSize,f.normalized))}let r=e>65535?new Uint32Array(n):new Uint16Array(n),o=new Uint8Array(e*4),a=new Uint8Array(e*4),l=0,c=0;for(let[u,f]of t.entries()){let h=f.geometry;for(let[g,_]of Object.entries(h.attributes))s.attributes[g].array.set(_.array,c*_.itemSize);for(let g=0;g<h.index.count;g++)r[l++]=c+h.index.array[g];let d=c+h.attributes.position.count;for(let g=c;g<d;g++)o[4*g]=u,a[4*g]=255;c=d}return s.setIndex(new Ee(r,1)),s.setAttribute("skinIndex",new Ss(o,4)),s.setAttribute("skinWeight",new Ss(a,4,!0)),tl.set(i,s),s}async function du(i){if(!i)return null;let t=await Fs(i,!0),e=[];t.root.traverse(r=>{r.isMesh&&e.push(r)});let n=new ar(y0(i,e),e[0].material);for(let r of e)r.visible=!1;let s=new cr(e,e.map(()=>new ie));return n.bind(s,new ie),n.frustumCulled=!1,t.root.add(n),t.free=()=>{t.root.removeFromParent(),s.dispose()},t}async function pu(i){return Promise.all(v0[i].map(du))}var{sin:Tn,cos:mu,atan2:M0,PI:Sa}=Math;function gu(i,t,e,n,s){let{t:r}=t,o=.35*e.id,a=r/30,l=e.side==="ally",c=e.hp?0:le((r-e.died)/14),u=le(1-(r-e.hit)/8),f=e.stun>r,h=f||e.root>r?0:e.stride,d=l&&t.foes.find(R=>R.hp&&R.kind==="hero")||t.p,g=t.aura.find(R=>R.a&&R.b&&St(R.a,e)<.45&&(l?R.type==="strike"&&R.style==="friend":["foe","bind","incoming"].includes(R.type))),_=g?le((r-g.from)/(g.to-g.from)):0,m=g?.type==="incoming"?_:g?Tn(_*Sa):0,p=e.motion?Tn(Sa*le((r-e.motion.start)/e.motion.steps)):0,v=e.motion&&!e.motion.forced?e.motion.d:Le(e,g?.b||d,e.d),y=Qi(),x=M0(-v.x,-v.z);f||(n.face=n.face===void 0?x:n.face+.45*Os(n.face,x)),y.x=e.x,y.z=e.z,y.size=(n.id==="guardian"?.69:n.id==="custodian"?.711:.792)*(1-.805*c*c),y.y=.031+.22*p+.39*c,y.yaw=n.face??x,y.look=.15-.42*u+.14*m,y.run=h,y.down=.32*u+.52*c+.15*f,y.roll=.036*Tn(a*3.1+o)+.09*u+.31*f+.22*p+1.28*c,y.lean=.13+.34*h-.78*u+.39*m+.46*p,y.knee=.41*p+.45*c,y.twist=.23*m+.18*u,y.left=.49+.48*m,y.right=.55+.76*m,n.id==="guardian"&&(y.left=y.right=.82,y.open=.38*m,y.pan=.11),n.id==="stapler"&&(y.left=.94,y.right=1.11-.23*m,y.fire=m,y.prop=.17*m),n.id==="printer"&&(y.left=y.right=1.24,y.lift=.22+.41*m),n.id==="courier"&&(y.lean+=.33*p,y.twist+=.6*m,y.left=.74+.81*h),n.id==="archer"&&(y.left=.68+.35*m,y.lift=.28+.3*m,y.rBend=.31*m),n.id==="lecturer"&&(y.lift=.33+.58*m,y.pan=-.19+.18*Tn(2*a+o)),n.id==="mechanic"&&(y.toolRoll=.62*m,y.fill=2),n.id==="custodian"&&(y.plow=.38*m,y.pan=Tn(a*3.12+o)*.071),n.pose(y,a+o);let b=l?Ue:gn,M=t.selected===e||t.preferred===e;if(i.shadow(e.x,e.z,1.88,1.28,.54*(1-c)),M&&i.halo(e.x,.87,e.z+.06,3.11,2.6,b,.28*(1-c)),u>0&&(i.halo(e.x,1.14,e.z+.21,2.06,2.51,16756595,u*.55),i.halo(e.x+.17,1.44,e.z+.39,1.88,1.12,Me,.54*u,1,.3)),f)for(let R=0;R<3;R++){let O=a*5+R*2*Sa/3;i.glow(e.x+.5*Tn(O),2.47,e.z+.48*mu(O),.157,.157,.157,Et,O,1,O)}!s&&m>.01&&i.halo(e.x+.65*v.x,1.26,e.z+.65*v.z,1.4,1.3,b,.36*m)}var b0={printer:["lecturer"],lecturer:["courier","stapler","mechanic"],stapler:["guardian","lecturer","courier"],archer:["custodian"],courier:["archer"],mechanic:["stapler"],barista:["stapler","guardian","lecturer","courier"],broadcaster:["archer","lecturer"],guardian:["archer","stapler"],custodian:["courier","mechanic","stapler"]};function xu(i,t){let e=i==="courier"&&t?["guardian","archer"]:b0[i];return Promise.all(e.map(du))}function S0(i,t,e,n,s,r){let o=1-.92*n;if(!(o<.1)){i.shadow(t,e,1.56,1.09,.44);for(let a=0;a<6;a++){let l=.073*Tn(a*7)+s*(a%2?.116:-.125);i.box(t+l,o*(.126+a*.189),e,1.13,.183*o,.83,a%2?9197634:16768137,a*.043),i.glow(t+l,o*(.139+a*.189),e+.407,.91,.074*o,.066,a%2?16760182:Me)}i.box(t,o*.839,e,.19,.73*o,.958,7820099),i.glow(t,o*1.38,e,1.27,.133,.154,1189691),i.glow(t-.57*(1-r),o*1.43,e+.077,1.14*r,.09,.114,Et)}}var Er=(i,t,e=.35)=>Math.max(0,1-Math.abs(i-t)/e);function _u(i,t,e,n,s,r){let o=0;for(let a of i)a.root.visible=!1;t.dummy=(a,l,{ally:c=!1,hp:u=1,hit:f=0,jump:h=0,dead:d=0,stun:g=0,run:_=0,size:m=1,focus:p=!1}={})=>{if(r)return;if(e==="mechanic"&&a===-2.58){S0(t,a,l,d,f,u);return}let v=o++,y=i[v];if(!y)throw Error("Missing scene actor "+e+" #"+v);if(d>=1)return;y.root.visible=!0;let x=c?-1:1,b=Qi(),M=le(f),R=le(_),O=c?Ue:gn,C=(y.id==="guardian"||y.id==="custodian"?.64:.724)*m;Object.assign(b,{x:a,z:l,y:.021+h+.28*d,size:C*(1-.8*d*d),yaw:x*(2.064+.12*Tn(1.15*n+v)+.15*R),down:.47*M+.44*g+.48*d,roll:.155*M+.19*g+.028*Tn(4*n+v)+1.28*d,lean:.187+.56*R-.66*M,run:R,left:.62,right:.68,knee:.82*h,twist:.12*Tn(2*n+v)+.17*M,look:-.28*M-.31*g});let A=0;if(e==="broadcaster"&&c&&(A=Er(n,1.07)+(s?0:Er(n,3.82)),n>=(s?2.29:1.53)&&n<(s?4.62:2.38)&&(b.down=.78,b.look=-.82,b.roll=.12)),e==="barista"&&v===0&&(A=Er(n,2.13)+Er(n,2.66)),e==="guardian"&&v===1&&(A=[.29,.66,1.06].reduce((I,D)=>I+Er(n,D,.216),0)),e==="custodian"&&c&&(b.yaw=-2.04-R*2.74),e==="barista"&&v===1&&s&&(b.yaw+=R*1.31),e==="printer"&&(b.yaw-=R*4.14),y.id==="guardian"&&(b.left=b.right=.82,b.pan=.11),y.id==="stapler"&&(b.left=.94,b.right=1.11-.26*A,b.fire=A,b.prop=.19*A),y.id==="courier"&&(b.left=.72+.98*R,b.lean+=.22*R),y.id==="lecturer"&&(b.lift=.41+.22*M,b.pan=.12*Tn(n*2)),y.id==="archer"&&(b.lift=.36+.37*A,b.left=.91+.23*A,b.rBend=.46*A),y.pose(b,n+.227*v),t.shadow(a,l,1.91*m,1.21*m,.49*(1-d)),p&&t.halo(a,.97,l,3.13*m,2.61*m,O,.23*(1-d)),f>0&&(t.halo(a,1.05,l+.29,2.21,2.29,16757867,.61*M),t.halo(a+.23,1.18,l+.36,1.41,.84,Me,.76*M,1,-.26)),g>.08)for(let I=0;I<3;I++){let D=n*5+I*2*Sa/3;t.glow(a+.47*Tn(D),2.35*m,l+.356*mu(D),.141,.141,.141,Et,D,g,D)}if(d>.43)return;let z=le(u),F=(y.id==="lecturer"?2.62:2.52)*m+h,B=1.38*m;t.glow(a,F,l,B+.151,.174,.16,1122872),t.glow(a-B*.5*(1-z),F+.044,l+.071,B*z,.11,.083,M>.5?Me:O);let S=a-B*.5-.22;c?(t.glow(S,F+.014,l,.198,.076,.084,O),t.glow(S,F+.014,l,.073,.209,.096,O)):t.glow(S,F+.014,l,.139,.139,.102,O,0,1,.785)}}var el=new Map,w0=i=>Math.max(0,Math.min(1,i)),En=(i,t,e)=>{let n=w0((e-i)/(t-i));return n*n*(3-2*n)};function T0(i,t){let e=i+"/"+t;if(el.has(e))return el.get(e);let n=512,s=288,r=new Uint8Array(n*s*4),{sin:o,cos:a,abs:l,min:c,max:u,exp:f,floor:h,sqrt:d}=Math,g=i/6.87,_=t/5.45,m=[],p=77,v=()=>(p=Math.imul(1664525,p)+1013904223>>>0,p/4294967296);for(let b of[-1,1]){for(let M of[-.84,.7])for(let R=0;R<60;R++){let O=i*b-b*v()*.9+.51*v(),C=M*t+v()*1.72-1.26;m.push([O,C,.12+.61*v(),.09+.27*v(),.027+.134*v()])}for(let M=0;M<46;M++){let R=b*(.73*i+1.65*v()-.77)+.48,O=t-v()*1.26+.125;m.push([R,O,.24+.44*v(),.17+.33*v(),.056+.124*v()])}}let y=new Float32Array(n*s);for(let[b,M,R,O,C]of m){let A=(b/i+1)*n/2,z=(M/t+1)*s/2,F=R*n/(i*2),B=O*s/(t*2);for(let S=u(0,h(z-B));S<=c(s-1,z+B);S++)for(let I=u(0,h(A-F));I<=c(n-1,A+F);I++){let D=(I-A)/F,L=(S-z)/B;y[S*n+I]+=C*(1-En(.49,1,D*D+L*L+D*L*.68))}}for(let b=0;b<s;b++)for(let M=0;M<n;M++){let R=i*(2*(M+.5)/n-1),O=t*(2*(b+.5)/s-1),C=i-l(R),A=t-l(O),z=c(C,A),F=R/g,B=O/_,S=F*.76+B*.65,D=.006*(o(R*1.68+O*1.88)+a(O*3.35-R)+o(O*4.81+R*3.27)),L=.36*f(-z*5.18)+.18*f(-z*1.34),E=1-En(.47,2.21,z),U=c(.44,y[b*n+M]),k=En(-6.5,-2.9,S)*(1-En(.18,3.82,S)),V=.27*(1-En(-5.42,-4.98,S))+.135*(1-En(-4.65,-4.41,S))+.17*(En(4.11,4.34,S)-En(5.22,5.47,S))+.25*En(5.84,6.18,S),q=(1-En(.025,.205,l(S+4.102)))*En(.15,2.13,l(B)),j=.083*f(-.11*(B*B+F*F)),nt=f(-.58*(B+5.71)**2)*(.13+.94*f(-1.08*(l(F)-2.14)**2)),H=f(-.83*(C*C+(l(B)-3.39)**2)),J=(nt+H*.73)*.63,$=1.01-j*.47+D-L-U-.14*E-V-.073*q,st=.16*En(-.2,4.9,F-B),lt=(M+b*n)*4;for(let[At,Zt]of[$+.39*k+J*1.66-.081,$+.17*k+J*.67+st*.53,$+.039*k+J*.14+st].entries())r[lt+At]=Math.round(126*u(.112,c(2.02,Zt)));r[lt+3]=255}let x=new Vi(r,n,s);return x.flipY=!1,x.minFilter=gc,x.magFilter=fn,x.generateMipmaps=!0,x.needsUpdate=!0,el.set(e,x),x}function vu(i,t){let e=new $e({color:14871807,flatShading:!0}),n=T0(i,t);return e.customProgramCacheKey=()=>`terrace/${i}/${t}`,e.onBeforeCompile=s=>{s.uniforms.lightField={value:n},s.vertexShader=`varying vec2 terracePos;
`+s.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   terracePos=(instanceMatrix*vec4(position,1.)).xz/vec2(${(2*i).toFixed(3)},${(2*t).toFixed(3)})+.5;`),s.fragmentShader=`varying vec2 terracePos;uniform sampler2D lightField;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
   outgoingLight*=texture2D(lightField,terracePos).rgb*2.02381;
   #include <opaque_fragment>`)},e}var yu={printer:[15290477,9778781,16762731],lecturer:[8809450,6045849,10151935],stapler:[16090163,10442279,16771988],archer:[7322171,4354133,13565856],courier:[1685419,1274756,16760480],mechanic:[15168562,9782565,16771992],barista:[16020104,11683940,16768923],broadcaster:[13005276,6370686,16763505],guardian:[4292327,2641555,10609919],custodian:[2136728,1599347,10682335]},wa=new Ze(1,1,1);function Ta(i,t=!1){let e=new Vn(16771261,2.34),n=new Vn(15006463,1.43);return e.position.set(-5,9,3.3),n.position.set(3.8,5,-8),i.add(new Gi(16775413,10660050,1.65),e,n),e}function Ea(i,{half:t=6.87,depth:e=5.45,wide:n=!1}={}){let s=new $e({flatShading:!0}),r=new rn({toneMapped:!1}),o=new Ve(wa,s,6e3),a=new Ve(wa,r,5e3),l=new Ve(wa,s,5e3);for(let T of[o,a,l])T.count=0,T.frustumCulled=!1,i.add(T);let c=new ge,u=new Lt,f=[],h=95042,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296),g=T=>T[Math.floor(d()*T.length)],_=3492199,m=6717591,p=2373972,v=16772543,y=15969360,x=14838128;function b(T,tt,et,ut,ht,Rt,pt,It,qt=0,fe=0,N=0){if(T.count>=T.instanceMatrix.count)throw Error("Garden instance pool too small");c.position.set(tt,et,ut),c.rotation.set(N,qt,fe,"YXZ"),c.scale.set(ht,Rt,pt),c.updateMatrix(),T.setMatrixAt(T.count,c.matrix),T.setColorAt(T.count,u.set(It)),T.count++}let M=(...T)=>b(o,...T),R=(...T)=>b(a,...T),O=(...T)=>b(l,...T);function C(T,...tt){let et=o.count;M(...tt),f.push([et,T])}M(0,-.539,0,(t+1.7)*2,.83,(e+1.26)*2,p);let A=vu(t,e),z=new Ve(wa,A,n?420:248);z.frustumCulled=!1,z.count=0,z.receiveShadow=!0;let F=n?1.34:1.032,B=n?1.04:.866,S=Math.ceil((t+.22)/F),I=Math.ceil((e+.2)/B),D=new Lt(1388112),L=new Lt(3232373),E=new Lt(6586791),U=new Lt(2111573),k=t/S,V=e/I;for(let T=-S;T<S;T++)for(let tt=-I;tt<I;tt++){let et=(T+.5)*k,ut=(tt+.5)*V,ht=et/t,Rt=ut/e,pt=1-Math.min(1,Math.max(0,1-(1-Math.max(Math.abs(ht),Math.abs(Rt)))*5))*.33,It=Math.sin(.69*ut-.43*et+.42)*.55+.57;u.copy(U).lerp(L,Math.min(1,(1-Rt)*.48+.1)).lerp(E,.085+.05*d()),It>.93&&Rt<.35&&u.lerp(E,.056),u.multiplyScalar(1.03-.24*ht*ht-.17*Rt*Rt),(Math.abs(Rt)>.83||Math.abs(ht)>.845)&&u.lerp(D,.33),u.multiplyScalar((.969+.051*d())*pt),b(z,et,-.085,ut,k-.0011,.166,V-.0011,u)}i.add(z);for(let T of[-1,1]){let tt=T*e;M(0,-.04,tt,t*2+.32,.158,.21,_);for(let et=0;et<10;et++){let ut=(et-4.5)*.2*t;M(ut,.102,tt+T*.19,t*.197,.227,.465,5403275),M(ut,.232,tt+T*.186,t*.197,.093,.487,8360348),(et===1||et===8||et===4||et===5)&&(M(ut,.126,tt-T*.06,.47,.129,.129,3557724),R(ut,.134,tt-T*.136,.297,.079,.052,16762242))}for(let et=-4;et<=4;et++){let ut=et*e/4.48;M(T*t,.057,ut,.315,.22,e*.22,_),M(T*t,.184,ut,.328,.05,e*.22,m),et%2===0&&R(T*(t-.176),.095,ut,.046,.08,.37,16766078)}}function q(T,tt,et,ut,ht=.47){M(T,ht*.42,tt,et,.87*ht,ut,3228765),M(T,ht*.82,tt,et+.04,.095,ut+.04,9925197),M(T,ht,tt,et+.049,.113,ut+.061,12168333),M(T,ht+.067,tt,et-.091,.035,ut-.078,6309169);let Rt=Math.max(2,Math.floor(et/.29)),pt=Math.max(2,Math.floor(ut/.29));for(let It=0;It<Rt;It++)for(let qt=0;qt<pt;qt++){let N=T+.064*Math.round((It-(Rt-1)/2)*4.5),w=tt+.064*Math.round((qt-(pt-1)/2)*4.5),Y=2+Math.floor(d()*4),it=ht+.084+.064*Y,ct=g([2057570,3300690,3111271,4030818,4818020]);M(N,it-Y*.064*.5,w,4*.064,Y*.064,4*.064,ct);let rt=(It+qt)%2?1:-1;if(M(N+.064*.5*rt,it+.064,w+.064*.5,.064*3,.064*2,.064*3,g([6989907,8105313,5086567])),O(N-1.5*.064*rt,it+.5*.064,w-.064*.5,.064,1*.064,.064*3,9747553),(It+2*qt)%4===1){let Nt=g([16759891,16768161,x,14113894]);M(N,it+.064*2.5,w,3*.064,.064,2*.064,Nt),O(N,it+.064*3.5,w,.064,.064,.064,16766336)}}}function j(T,tt,et,ut=!1){let ht=ut?[9389122,12341825,14513215,15309384,16760157]:[1855833,2189151,3375710,6398799,10274915],Rt=.128,pt=(It,qt,fe,N,w,Y,it,ct=!1)=>(ct?O:M)(T+Rt*It,et+Rt*qt,tt+Rt*fe,Rt*N,Rt*w,Rt*Y,it);M(T,et*.517,tt,.256,et*1.12,.256,5916733);for(let It of[-1,1])for(let qt=0;qt<3;qt++)pt(It*(qt+1),qt-1,0,2,2,2,8412229);for(let[It,qt,fe,N]of[[0,1,0,9],[-4,2,0,6],[3,3,1,7],[-1,4,-3,8],[0,5,3,8],[1,6,-1,7],[-2,7,1,5]]){pt(It,qt,fe,N,3,N,ht[qt%2]),pt(It,qt+2.5,fe,N,2,N,ht[2+qt%2]),pt(It+.5,qt+4,fe-.5,N-1,1,N-1,ht[3+qt%2]);let w=Math.floor((N-3)*.5);for(let Y=0;Y<3;Y++){let it=Math.round((d()-.5)*w*2),ct=Math.round((d()-.5)*w*2);pt(It+it,qt+5,fe+ct,2,1,2,ht[4],!0)}}}function at(T,tt){M(T,.98,tt,.142,1.92,.142,p),M(T,.44,tt,.258,.88,.258,_),M(T,1.86,tt,.396,.208,.396,12031333),R(T,2.101,tt,.267,.36,.267,v),M(T,2.345,tt,.408,.117,.41,3163230),M(T,2.454,tt,.209,.119,.207,y)}function nt(T,tt){M(T,.622,tt,1.29,.97,.74,8492706),M(T,1.144,tt,1.33,.138,.8,11975860),M(T,.726,tt+.379,.95,.58,.068,p);for(let et=0;et<5;et++)M(T,.494+et*.113,tt+.428,.92,.048,.054,5267578);O(T+.531,.774,tt+.423,.083,.151,.034,16235627)}function H(T,tt){M(T,.474,tt,2.64,.99,1.05,10380873),M(T,.9,tt,2.83,.136,1.33,14925187);for(let et=0;et<10;et++)O(T+(et-4.5)*.255,.492,tt+.55,.048,.666,.067,15445866);for(let et of[-1,1])M(T+et*1.21,1.48,tt,.081,1.67,.133,p),M(T+et*1.21,2.1,tt,.206,.216,.206,y);for(let et=0;et<7;et++){let ut=T+(et-3)*.422;for(let ht=0;ht<4;ht++){let Rt=[ut,2.448-.085*ht,tt-.61+.404*ht,.422,.192,.404];et%2?M(...Rt,v):C(0,...Rt,15295842)}et%2?M(ut,2.05,tt+.79,.42,.219,.12,v):C(1,ut,2.05,tt+.79,.42,.219,.12,10571089),R(ut,1.93,tt+.62,.105,.119,.105,16771217)}M(T-.563,1.156,tt,.66,.33,.7,3162713);for(let et=0;et<4;et++)M(T-.563,1.251+et*.068,tt,.56,.04,.406,v,-et*.051);for(let et=0;et<3;et++){let ut=T+.15+et*.3;C(0,ut,1.165,tt+.18,.206,.307,.206,x),M(ut,1.323,tt+.18,.233,.061,.242,v),O(ut,1.4,tt+.13,.044,.143,.042,10771011)}}function J(T,tt){M(T,.91,tt,1.94,1.12,.22,p),M(T,1.484,tt,2.04,.088,.26,y),M(T,.345,tt,2,.072,.26,10190173);for(let et of[-1,1]){M(T+.76*et,.795,tt-.08,.079,1.56,.098,_);let ut=T+.256*et;for(let ht=0;ht<5;ht++)for(let Rt=0;Rt<3;Rt++)["111","101","111","001","111"][ht][Rt]==="1"&&R(ut+(Rt-1)*.124,1.18-ht*.148,tt+.12,.118,.134,.033,v);R(T+et*.726,.884,tt+.13,.203,.036,.062,16750424)}}let $=-e-.57;M(0,-.14,$-.74,2*t+3.8,.38,2.17,5399670);for(let T of[-1,1]){M(T*(t+.96),-.23,0,1.85,.474,e*2+2.71,5530491);for(let tt=0;tt<4;tt++){let et=(tt-1.49)*e*.559;q(T*(t+.623),et,.845,e*.49,.38)}for(let tt of[-1,1]){let et=tt*e*.622;at(T*(t+.171),et),j(T*(t+.98),tt*(e-.68),1.13,tt*T<0),tt===1&&q(t*T*.73,e+.53,2.35,.87,.41)}if(q(T*(t*.548),$,2.48,.863,.44),j(T*(t*.72),$-.35,1.332,T===1),at(T*(t*.309),$),n)for(let tt of[.19,.462,.89])nt(t*tt*T,$-.21),q(T*t*tt,e+.63,2.21,.91,.42);n||nt(T*t*.205,$-.21),n||j(T*(t-.21),e+.85,.35,T<0)}H(-t*.642,$-.83),J(0,$-.19);for(let T=-8;T<=8;T++){let tt=T*t/8;M(tt,.572,$-1.3,.075,1.1,.076,p),M(tt,1.138,$-1.3,t*.129,.078,.13,9533021),(T+8)%2===0&&R(tt,1.225,$-1.3,.166,.13,.157,y)}for(let T=0;T<41;T++){let tt=(T-20)*1.419,et=$-3.54-d()*10,ut=-1.6+d()*5.4,ht=1.45+d()*.91,Rt=g([6848929,8559288,8099500,5402258,10329264]);R(tt,ut-6,et,ht,12,1.3,Rt),R(tt,ut+.071,et,ht+.145,.142,1.42,12629683),R(tt-ht*.26,ut+.397,et,.644,.59,.644,10465208);for(let pt=0;pt<7;pt++)R(tt,ut-.391-pt*.514,et+.669,ht*.87,.234,.046,g([6716830,6518169,7440808])),d()>.55&&R(tt+ht*(d()-.5)*.652,ut-.391-pt*.514,et+.705,.301,.214,.044,16768673)}R(0,1,-30,119,51,.5,9615558),R(0,-2.66,0,80,.27,70,4413560);let st=[o,a,l,z];for(let T of st)T.instanceMatrix.needsUpdate=!0,T.instanceColor.needsUpdate=!0,T.computeBoundingSphere(),T.frustumCulled=!0;o.castShadow=!1,o.receiveShadow=!0;let lt="",At=new en;At.add(...st),i.add(At);function Zt(T,tt,et=!1){let ut=T+"/"+tt+"/"+et;if(lt===ut)return;lt=ut;let ht=yu[T]||yu.printer;for(let[Rt,pt]of f)o.setColorAt(Rt,u.set(ht[pt]));o.instanceColor.needsUpdate=!0,l.visible=!tt}return{update:Zt,group:At,counts:st.map(T=>T.count)}}var{sin:Pe,cos:es,PI:di}=Math;function Aa(i,t=!1){let{halo:e,floor:n,box:s,glow:r}=i;function o(F,B,S,I,D=1){if(!(S<=0||S>=1))for(let L=0;L<(t?6:15);L++){let E=L*2.403,U=le(S*(.92+.18*(L%3))),k=(1-U)*.219+.042,V=D*(.74+(1-(1-U)**2)*(.71+.38*(L%4))),q=F+es(E)*V,j=B+Pe(E)*V,at=.122+D*(3.14+.68*(L%5))*U*(1-U);U<1&&s(q,at,j,k*1.32,k*.22,k*1.72,L%4===0?I:L%4===1?Et:Me,E,1,U*6.24+L)}}function a(F,B,S,I,D,L=1){let E=1-I;if(!(I<=0||I>=1)){n(F,S,B,L*(3.27+1.88*I),L*(3.27+1.72*I),D,.42*E),e(F,S+.47,B+.47,3.14*L,2.61*L,Et,.72*E*E);for(let U of[-1,1])for(let k of[-1,1]){let V=L*(.94+.51*I);e(F+V*k,S+.27,B+V*U,1.28*E,1.28*E,16748901,.56*E,1)}o(F,B,I,D,L)}}function l(F,B,S,I,D){if(I<=.03)return;let L=(E,U,k,V,q,j,at,nt=0)=>s(F+E*I,S+U*I,B+k*I,V*I,q*I,j*I,at,nt);L(0,0,0,2.682,.32,2.682,9315403),L(0,-.123,0,2.751,.11,2.751,16760134),L(0,-.208,0,2.711,.072,2.711,16405635),L(0,.177,0,2.733,.103,2.733,Et),L(0,.272,0,2.57,.158,2.57,D),L(0,.351,0,2.371,.064,2.371,7413558),L(0,.393,0,2.245,.049,2.245,10695243),L(0,.433,0,1.49,.082,1.39,12267339),L(0,.444,0,1.74,.07,1.04,12332875);for(let E of[-1,1])L(.43*E,.46,.441,.381,.098,.49,15758702);for(let E of[-1,1]){L(.561*E,.65,0,.22,.61,.48,16233539),L(.561*E,.563,0,.391,.124,.626,Et),L(0,-.01,E*1.35,1.32,.114,.041,6692676);for(let U of[-1,1])L(E*1.184,.014,U*1.26,.251,.302,.184,Et),L(E*1.108,.351,U*1.11,.199,.136,.199,16770451,.785);L(.78*E,.917,0,.128,.378,.452,Et),L(.753*E,.96,0,.173,.272,.516,Et)}L(0,.884,0,1.57,.198,.421,on),L(0,1.018,0,1.407,.182,.442,6237009),L(0,1.083,0,1.18,.11,.366,D);for(let E=-2;E<=2;E++)L(.19*E,.318,1.293,.095,.092,.035,Et);L(0,.197,1.377,.291,.313,.074,Et,.78),r(F,S+.201*I,B+1.417*I,.129*I,.121*I,.051*I,Me,.785),n(F,.024,B,4.91*I,4.91*I,D,.368),e(F+.729*I,S+1.1*I,B+.16*I,.96*I,.96*I,16762480,.67,1,.3)}function c(F,B,S,I,D=1,L=1){let E=es(I)*D,U=Pe(I)*D;return(k,V,q,j,at,nt,H,J=!1,$=0)=>{(J?r:s)(F+k*E-q*U,B+V*D,S+q*E+k*U,j*D,at*D,nt*D,H,-I,L,$)}}function u(F,B,S,I=0,D=12990545,L=1,E=1){if(E<.02||L<.01)return;let U=c(F,B,S,I,L,E);U(-.046,0,.047,1.026,.081,1.247,13801817),U(0,.064,0,1.12,.08,1.35,Me),U(.35,.13,-.55,.382,.074,.264,Et),U(.025,.14,.09,.471,.071,.442,D),U(.027,.153,.09,.69,.043,.19,D),U(-.366,.129,-.37,.224,.056,.211,Sn),U(.05,.146,-.37,.461,.063,.116,8292237)}function f(F,B,S,I,D,L=1){let E=Pe(di*D),U=.37*Pe(D*di*3.1);s(F,B,S,.77*L,.081*L,.67*L,Me,-I,1,U),s(F,B+.05*L,S,.19*L,.081*L,.29*L,Et,-I,1,U),e(F,B+.06,S,1.53*L,1.27*L,16767106,.36*E)}function h(F,B,S,I,D,L=1,E=8){if(I<=0||I>=1)return;let U=1-I;e(F,B,S,2.27*L,2.14*L,D,.49*U);for(let k=0;k<(t?Math.ceil(E*.6):E);k++){let V=k*2.423+1.14*I,q=(.063+.049*(k%4))*L*(1-I*I),j=L*(.17+(1-U*U)*(.38+.15*(k%5))),at=Pe(di*I)*(.22+.17*(k%4))*L,nt=F+es(V)*j,H=S+Pe(V)*j;s(nt,B+at+I*.3,H,q,q*1.31,q,k%4===0?Me:D,V,1,I*4+k)}}function d(F,B,S,I,D=Ue){if(!(I<=0||I>=1)){e(F,B+.47,S,2.45,2.6,D,.56*Pe(I*di));for(let L=0;L<(t?1:3);L++){let E=le(I*1.26-.126*L),U=1.72+2.67*L+1.125*E,k=F+.675*es(U),V=B+.16+E*1.46,q=S+.621*Pe(U),j=Pe(di*E)*(.128-.017*L);if(!(j<.002)){r(k,V,q,j*2.24,j*2.24,j*1.34,D,0,1,.785);for(let at of[-1,1])r(k+at*j*.75,V+j*.92,q,j*1.43,j*1.46,j*1.33,at<0?Me:D);e(k,V,q,j*6,j*7,D,.52)}}}}function g(F,B,S,I=1,D=!1,L=0){if(I<.01)return;let E=c(F,B,S,L,I);E(0,-.237,0,.62,.078,.57,16764790),E(0,-.185,0,.36,.079,.34,11957569),E(0,-.08,0,.412,.26,.366,16773594),E(0,.077,0,.474,.142,.428,16492137),E(0,.18,0,.517,.079,.488,16775386),E(0,.227,0,.388,.044,.351,D?14986642:8272166),D||E(-.023,.261,.029,.179,.033,.112,16768417);for(let U of[0,.14])E(.283,U,0,.181,.069,.108,16773326);E(.366,.066,0,.067,.156,.111,Me),e(F,B+.15*I,S,1.47*I,1.39*I,16760706,.32)}function _(F,B,S,I,D=1,L=3569104,E=0){if(S<=.02||D<=.02)return;let U=c(F,0,B,I,D),k=S/D;if(k<.4){U(0,k/2,0,.92,k,.58,L);return}U(0,k*.5,0,.94,k,.578,Sn),U(0,k-.057,0,.91,.121,.63,11430461),U(0,k+.023,0,.846,.098,.563,16761699);for(let V=0;V<(t?1:2);V++){let q=(V+.5)*k/(t?1:2);U(0,q,-E*.12,.826,k*(t?.71:.34),.654+.39*E,L),U(0,q+.03,0,.388,.108,.72+.64*E,16764019),t||U(-.191,q+.113,0,.185,.113,.688+.62*E,Me)}i.shadow(F,B,D*1.28,D*.98,.41)}function m(F,B,S,I,D=1){let L=c(F,B,S,I,D);L(0,0,0,.706,.59,.626,12875331),L(0,.242,0,.726,.143,.652,15576157),L(0,.016,0,.127,.629,.681,16768413),L(0,.019,0,.743,.628,.114,Et),L(-.194,.046,.326,.179,.171,.04,Me),L(.223,.341,-.154,.116,.062,.105,gn)}function p(F,B,S,I,D=3){if(S<=.01)return;let L=.873*S,E=c(F,0,B,0,1);i.shadow(F,B,2.74,1.44,.47),E(0,.126,0,2.04,.198,.988,on),E(0,L*.5,0,1.81,L,.784,12276262),E(0,L,0,2.09,.191,.95,16028477),E(-.625,L+.097,0,.576,.159,.837,Me),E(.47,L+.179,0,.739,.341,.849,Sn),E(.47,L+.396,0,.646,.112,.821,Et),E(.124,L+.22,0,.31,.161,.67,4470090);for(let U=0;U<3;U++)E(.151+U*.286,L-.016,.511,.183,.143,.098,U<D?Et:Sn,!0),U<D&&E(-.638,L+.202+.077*U,-.039*U,.616,.07,.661,Me);!t&&D>0&&e(F-.177,L+.47,B,1.84,1.73,16759145,.38+.075*Pe(I*7))}function v(F,B,S,I,D,L,E,U=.95){if(U<.02||D<.1||L<.1)return;let k=Math.atan2(I,S)-di/2,V=c(F,0,B,k,1,U),q=D*.5;for(let nt of[-1,1])V(0,.14,q*nt,.51,.28,.52,on),V(0,.314,q*nt,.374,.18,.386,Et),V(0,L*.52,q*nt,.196,L,.216,5390452),V(0,L,q*nt,.321,.483,.315,3483221),V(0,L+.24,q*nt,.196,.109,.188,Et);c(F,0,B,k,1,.37*U)(0,L*.55,0,.082,.78*L,D,9730794);let at=c(F,0,B,k,1,.84*U);at(0,L-.04,0,.225,.217,D,4733285),at(0,L+.036,0,.133,.105,.82*D,9794521);for(let nt of[-1,1])at(0,L-.04,.21*nt*D,.246,.17,D*.11,16759394);e(F,L*.57,B,.59*D,L*1.55,E,.39*U)}function y(F,B,S,I,D,L,E,U=0){if(E<=.008)return;let k=Math.atan2(I,S);n(F,.055,B,4.31,D,L,.37*E,0,k);for(let V=-1;V<2;V++){let q=D*.273*V,j=F-I*q,at=B+S*q,nt=.7+.27*Pe(2.12*V+15*U);if(e(j,1.14,at,2.73,2.94,V===0?ze:L,E*.5*nt),!(t&&V!==0))for(let H=0;H<3;H++){let J=(U*1.946+V*.21+H*.347+10)%1,$=(.126+.173*J)*E,st=c(j,0,at,k,1,E),lt=Pe(7*V+2*H+.63*U)*.74;st(lt,.3+1.55*J,H*.26-.29,$,.91*$,$,H%2?16764003:ze,!0,.37+J*1.37)}}}function x(F,B,S,I,D,L=1){let E=c(F,B,S,I,L);E(0,.01,0,.66,.46,.617,Sn),E(.18,.046,0,.49,.41,.579,D),E(.429,.036,0,.093,.316,.419,Et);for(let U of[-1,1])E(-.253,.307,U*.18,.149,.484,.137,16763474),E(-.371,.59,U*.18,.318,.139,.145,16437606);E(-.508,.59,0,.135,.148,.47,Me),E(.111,.263,0,.312,.114,.316,12252500)}function b(F,B,S,I){if(!(S<=0||S>=1))for(let D=0;D<(t?2:4);D++){let L=le(S*1.28-.086*D),E=6.72*D+3.2*S+D*1.33,U=.105*Pe(di*L),k=F+es(E)*(.56+L*.47),V=B+Pe(E)*.69,q=1.15+S*.91+.21*Pe(11*S+D*.71);r(k,q,V,2*U,2*U,2*U,I,E),r(k+.76*U,q+1.37*U,V,U,U*3.53,U,D%2?Me:Et),r(k+1.49*U,q+2.94*U,V,1.81*U,U,U,I),e(k,q,V,1.38,1.37,I,3.48*U)}}function M(F,B,S,I,D,L,E,U){if(D<.03)return;let k=le(D);for(let V=0;V<(t?2:5);V++){let q=(V*.379+U*2.44)%1,j=E*.36*Pe(V*38+U*4),at=F-I*j-S*(.33+.45*q),nt=B+S*j-I*(.33+.45*q),H=k*(.188-.142*q);s(at,.123+q*(.31+.09*(V%5)),nt,H,H*.82,H*1.22,V%2?L:16767632,V+U,.84*(1-q),q*3)}e(F-.31*S,.42,B-.31*I,E*1.61,1.42,L,.28*k)}function R(F,B,S,I,D=1,L=0){if(!(I<.03))for(let E=0;E<(t?7:16);E++){let U=E%2*2-1,k=.29+E%5*.153,V=(E*.27+1.89*S)%1,q=I*(1-V),j=F+U*L*k-D*V*1.13,at=B-U*D*k-L*V*1.13,nt=.53+V*(.74+.14*(E%3)),H=(.168+.417*V)*I;e(j,nt,at,.81+.93*V,.77+.92*V,16759929,.35*q),E%3===2?s(j,nt,at,.146*q,.182*q,.132*q,16757553,S+E):r(j,nt,at,H,H*.96,.97*H,E%3?16771788:16747849,S+.13*E,.81*q,V)}}function O(F,B,S,I,D,L,E){if(L<.012)return;let U=c(F,0,B,S,1),k=t?8:15;for(let V=0;V<k;V++){let q=(V+.5)/k-.5,j=D*10.4+V*1.421,at=I*q,nt=.33*es(3.6*q)-1.71*q*q+.162*Pe(j),H=I/k,J=L*(.381+.35*Math.abs(Pe(j))+.34*Math.abs(q));U(nt-.1,J*.4,at,.524,J*.77,H*1.09,1478566),U(nt+.109,J*.681,at,.379,J*.797,H*1.16,V%2?E:3790277),U(nt+.187,J+.06,at,.221,.17+.057*Pe(j),H*.92,12320754,!0);let $=(V*3.119+D*1.786)%1,st=.153*(1-$)*L;t&&V%2||(U(nt-.22+$*.78,J+.26+.48*Pe($*di),at+$*q,st,st*1.31,st,V%2?Me:ze,!0,$*3.7),t||U(nt-.41,.099,at,.442,.148,H,3516333))}n(F,.054,B,2.91,I*1.4,E,.31*L,0,S),e(F,.56,B,3.04,2.15,10158061,.25*L)}function C(F,B,S,I,D=5696478){if(!(S<.01)){n(F,.049,B,I,2.71,D,.19*S);for(let L=0;L<(t?3:7);L++){let E=L*5.42,U=es(E)*I*.34,k=(.28+.068*(L%5))*S;r(F+U,.045,B+.675*Pe(E),k,.028,k*1.1,L%3?D:ze,.08,.23*S)}}}function A(F,B,S,I=0){if(!(I>=1)){for(let D of[-1,1]){let L=I*D*.887,E=B+Pe(I*di)*.51;s(F+.18*D+L,E,S,.356,.514,.26,16759871,0,1-I,-D*I),s(F+D*.229+L,E+.285,S,.13,.378,.145,Me,0,1-I,-D*I),s(F+D*.111+L,E+.476,S,.25,.126,.128,Me,0,1-I,-D*I)}r(F,B,S+.162,.12,.17,.063,on,0,1-I),e(F,B,S,1.58,1.68,I?Ue:Et,.48*(1-I))}}function z(F,B,S,I,D){if(D<.03)return;let L=c(F,0,B,S,1);for(let E of[-1,0,1]){let U=E*I*.318,k=I*.327;if(L(0,.131,U,.62,.232,.79,on),L(0,.64*D,U,.238,1.08*D,k,16097317),L(0,.67*D,U,.268,.88*D,k*.914,16763986),L(0,1.161*D,U,.34,.132,k*.71,on),L(0,.776*D,U,.292,.451*D,.157,on),L(0,.389*D,U,.293,.139*D,.136,on),!t)for(let V of[-1,1])L(0,1.163*D,U+V*k*.314,.36,.119,.184,16774849)}}return{barrier:z,lock:A,seal:a,press:l,paper:o,receipt:u,bill:f,burst:h,drum:d,cup:g,cab:_,box:m,desk:p,scroll:v,slice:y,clasp:x,riff:b,accent:M,jet:R,wave:O,spill:C}}var{sin:Ae,cos:nl,PI:Un}=Math,Ii=(i,t,e)=>le((i-t)/Math.max(1e-5,e-t)),Ar=(i,t,e=.5)=>_e($t(i.x,t.x,e),$t(i.z,t.z,e));function E0(i,t,e){let{p:n,t:s,active:r,recent:o,id:a,marks:l}=i,c=Qi(),u=n.motion,f=u?Ii(s,u.start,u.start+u.steps):0,h=Ae(Un*f),d=n.stride,g=o?.slot??-1,_=r?Ii(s,r.start,r.until):0,m=r?Ae(_*Un*.68):0,p=o&&!r?le(1-(s-o.until)/11)**2:0,v=g===3?m:0,y=g===0?p:0,x=p-.39*m,b=Ae(Ii(s,(o?.until??-38)+1,(o?.until??-38)+18)*Un),M=s/30,R=le(1-(s-n.hit)/7),O=l.guard?.d||l.belt?.d||r?.d||n.d;c.x=n.x,c.z=n.z,c.y=.025,c.size=e;let C=Math.atan2(-O.x,-O.z);t.angle=t.angle===void 0?C:t.angle+Os(t.angle,C)*(r?.moves?.83:.49),c.yaw=t.angle,c.lean=.24*d+.29*x,c.down=.32*p+.32*m+.29*R,c.roll=.105*R+.026*Ae(M*3),c.look=-.23*p-.18*R,c.run=d,c.left=.51+.73*m,c.right=.71+.64*m,c.twist=.33*m-.13*p,c.knee=.1*d;let A=m+p,z=g===3?p:0;switch(a){case"printer":c.left=c.right=1.242,c.lift=.13+.27*m+v*1.21-.24*p+.12*b,c.reach=.66*p,c.lean+=.61*p-.34*v,c.look+=v*.92,c.down+=.44*p,c.y+=v*.29,c.twist+=(g===2?.67:.11)*x;break;case"lecturer":c.pan=.07*Ae(M*2.1)+(g===2?.91*m:0),c.lift=.29+.72*m,c.left=.68+A*.91,c.right=.87+.49*v,c.lean+=l.show?.59:0,c.spread=.22+.28*A,c.prop=.17*p,c.twist+=g===2?.76*x:0;break;case"stapler":c.fire=y,c.right=1.11-.24*y,c.left=.94+.21*y,c.rTurn=.21,c.lTurn=-.19,c.lean+=.24-.53*y,c.prop=.192*y,c.down+=l.belt?.58:i.atDesk()?.31:0;break;case"archer":c.y+=.76*h,c.knee=.97*h,c.roll-=.42*h,c.twist+=h*.93-.47*m,c.lift=.26+.51*h,c.left=.79+.58*m,c.right=.86-.48*m,c.spread+=.124*m,c.toolRoll=b*.4;break;case"courier":c.lean+=.89*h,c.right=.98-.78*h+.57*m,c.left=.37+1.19*h+p,c.y+=.31*h,c.down+=.47*p,c.twist+=(g===0||g===3?.83:-.39)*x,c.roll+=.19*h,c.knee+=.59*h;break;case"mechanic":c.fill=i.gauge,c.y+=.61*h,c.knee=.89*h,c.roll-=.22*h,c.left=.65+.68*v,c.right=.65+.91*A,c.twist+=.69*x,c.toolRoll=.88*v,c.prop=.47*v-.72*p,c.down+=.48*v,c.lean+=.183-.44*v;break;case"barista":c.prop=-.36*m-.42*p+.08*Ae(M*5),c.left=.77+.63*A,c.right=.82+.53*A,c.rBend=.27,c.lBend=.12,c.spread=.094+.17*A,c.twist+=.81*v,c.roll+=.09*b;break;case"broadcaster":c.clean=g===2?A:0,c.boost=v+z,c.left=.57+1.1*c.clean+.74*c.boost,c.right=.82+.82*m+.91*c.clean,c.spread=.13+.91*c.clean+.64*c.boost,c.y+=.06+.05*Ae(9.1*M),c.look=.35*A,c.prop=.38*A;break;case"guardian":c.open=v,c.spread+=.87*v,c.pan=l.guard?-.89:0,c.left=.54+.81*v+(l.guard?.61:0),c.right=.68+1.15*v,c.down+=.44*h+(l.guard?.59:0)+.31*z,c.lean+=.42*h+(l.guard?.38:0);break;case"custodian":c.run=0,c.lean=.18*A-.14*d,c.plow=l.split?1:v,c.pan=l.board?-.42:0,c.left=.62+(l.board?.91:0),c.right=.62+.88*A,c.twist=.36*x,c.roll=.071*A-.089*d*O.x;break}return n.hp||(c.roll=.91,c.down=1.1),t.pose(c,M),c}function A0(i){let t=Ea(i,{half:12.03,depth:7.12,wide:!0}),e=new Ve(new Ze,new $e,2e3);i.add(e),e.count=0,e.frustumCulled=!1;let n=new ge,s=new Lt;function r(o,a,l,c,u,f,h,d=0){n.position.set(o,a,l),n.rotation.set(0,d,0),n.scale.set(c,u,f),n.updateMatrix();let g=e.count++;e.setMatrixAt(g,n.matrix),e.setColorAt(g,s.set(h))}for(let o of[-1,1]){r(0,-.637,o*9.62,34,.73,4.37,3033195);for(let a=-12;a<=12;a++)r(a*1.12,-.26,o*8.774,1.09,.14,2.41,a%3?4346994:3557734),r(a*1.12,-.17,o*9.72,.68,.046,.043,a%3?6716300:15253875);for(let a=-3;a<=3;a++){let l=a*1.89,c=o*13.716;r(c,.11,l,1.23,.54,1.76,Sn),r(c,.39,l,1.14,.083,1.65,10783329);for(let u=0;u<8;u++){let f=c+.39*Ae(u*2.9+l),h=l+.66*nl(u*2.2),d=.24+(Ae(u*8.5-l)+1)*.22;r(f,.4+d*.5,h,.417,d,.48,u%2?2909795:3765357),r(f,.412+d,h,.37,.118,.376,u%2?4560496:8626268),u%4===0&&r(f,.534+d,h,.12,.14,.1,15436116)}}}return e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0,t}function C0(i,t){let{x:e,z:n,w:s,h:r}=t;if(i.shadow(e,n,s*1.25,r*1.28,.57),i.box(e,.68,n,s,1.36,r,2505042),i.box(e,1.36,n,s+.034,.13,r+.03,8688549),i.box(e,1.45,n,s*.92,.08,r*.92,Sn),r>s)for(let o=0;o<7;o++)i.box(e,1.497,n+r*(o-3)*.128,.67*s,.06,r*.071,o%3===0?Et:7309217),i.glow(e-s*.514,.77,n+r*(o-3)*.128,.053,.37,r*.07,o%3===0?Et:Sn);else for(let o=0;o<9;o++)i.box(e+s*(o-4)*.098,1.5,n,.065*s,.06,.66*r,o%4===0?Et:7309217),i.glow(e+s*(o-4)*.098,.87,n+r*.508,.068*s,.45,.04,o%4===0?Et:Sn)}function R0(i,t){let{type:e,a:n,b:s,d:r,w:o,n:a,id:l,slot:c,target:u,reason:f,rec:h}=i,d=f?16752264:e==="friend"?9437148:10151679;if(h==="\u6536\u67DC"||h==="\u505C\u5370")return null;let g=s,_=2.98,m=2.98,p=0,v=2;switch(e){case"aa":case"pick":case"camp":case"friend":if(!u)return null;g=u,_=m=3.78;break;case"place":_=m=o*1.18,v=3;break;case"triangle":if(!i.path)return null;break;case"pin":_=m=o;break;case"blink":case"dash":break;case"screen":case"block":_=e==="screen"?2.54:1.93,m=o*1.13,v=3,p=ve(r);break;case"project":g=re(n,r,3),_=8.33,m=9.11,v=3,p=ve(r);break;case"reel":p=ve(r),v=t.marks.screen?3:4,v===3?(g=n,_=2.58,m=o*1.14):(g=n,_=m=9.31);break;case"brace":g=n,v=4,_=m=a*2.25,p=ve(r);break;default:a>o*2.31?(g=re(n,r,a-.44),_=m=Math.max(2.85,o*1.16)):(g=Ar(n,s),_=St(n,s)*1.14,m=o*1.14,v=3,p=ve(r))}if(e==="dir"&&(Math.abs(g.x)>ui.w||Math.abs(g.z)>ui.h)){let x=(b,M,R)=>M>R?(R-b)/(M-b):M<-R?(-R-b)/(M-b):1;g=Ar(n,g,le(Math.min(x(n.x,g.x,ui.w),x(n.z,g.z,ui.h))))}let y=f?.26:v===2?.48:.297;return{slot:c,id:l,style:v,valid:!f,x:g.x,z:g.z,width:_,depth:m,r:p,col:d,opacity:y}}function I0(i,t,e,n){let{p:s,t:r,marks:o,id:a}=t,l=r/30,{box:c,glow:u,halo:f}=i;if(o.copy){let{a:h,target:d}=o.copy;e.receipt(h.x,.083,h.z,.12,n,1.18),d.hp>0&&e.receipt(d.x-.64,1.056+.087*Ae(5*l),d.z+.54,-.16,n,.52),f(h.x,.21,h.z,1.65,1.72,n,.39)}if(o.screen){let{a:h,d,start:g}=o.screen,_=1.03+.59*Ii(r,g,g+9);e.scroll(h.x,h.z,-d.z,d.x,8,_,n,.93)}if(o.desk){let{a:h,start:d}=o.desk;e.desk(h.x,h.z-1.52,.28+.72*Ii(r,d,d+7),l,t.gauge),t.atDesk()&&f(s.x+.42,1.23,s.z+.3,1.56,1.53,Et,.27)}if(o.belt){let{d:h}=o.belt,d=re(s,h,1.13);f(d.x,1.05,d.z,1.66,1.58,16759903,.39+.09*Ae(11*l))}if(o.road){let{a:h,d,end:g}=o.road;for(let _=0;_<5;_++){let m=re(h,d,.63+_*.74+Ae(77*_)*.33,Ae(42*_)*.57);e.receipt(m.x,.046+_*.014,m.z,ve(d)+Ae(_)*.57,n,.772,le((g-r)/8))}}if(o.pin){let{a:h,high:d,hp:g}=o.pin;e.clasp(h.x,.49,h.z,l*.44,n,g>1?1.23:.91),d&&f(h.x,.66,h.z,2.29,2.36,15073177,.6)}if(o.heel){let{a:h}=o.heel;for(let d of[-1,1])c(h.x+d*.158,.101,h.z+.111*d,.186,.085,.351,9096555,.32)}if(o.ticket){let{a:h,end:d,ready:g}=o.ticket;e.receipt(h.x,.101+.04*Ae(4*l),h.z,-.29,r<g?Sn:n,1.1),f(h.x,.41,h.z,1.88,1.61,r<g?ze:Ue,.5*le((d-r)/8))}if(o.corner){let h=o.corner.a;e.jet(h.x,h.z,l,.59),c(h.x,.24,h.z,.61,.37,.68,10765862),c(h.x,.514,h.z,.34,.31,.32,Et)}if(o.link||o.call){let h=(o.link||o.call).target,d=h.enhanced>r;h.hp>0&&(e.riff(h.x,h.z,l*1.22%1,d?Ue:n),d&&e.riff(s.x,s.z,(l*1.22+.11)%1,n))}if(o.guard){let h=o.guard.d;for(let d of[-1,0,1]){let g=Bs(ve(h)+d*.616),_=re(s,g,1.47);e.cab(_.x,_.z,1.22,ve(g)+Un/2,.92,n,.28)}}if(o.board){let{a:h,d}=o.board;e.barrier(h.x,h.z,ve(d),5,1)}if(o.dry)for(let{a:h,d,n:g,w:_,end:m}of o.dry){let p=re(h,d,g*.51);if(i.floor(p.x,.04,p.z,g*1.42,_*1.3,7851709,.168*le((m-r)/9),0,ve(d)),!i.cheap)for(let v=0;v<4;v++){let y=re(h,d,(.15+v*.22)*g,Math.sin(v*4.71)*_*.31),x=(l+v*.348)%1;f(y.x,.25+x*.34,y.z,.49,.48,11794670,.517*Ae(x*Un)*le((m-r)/8))}}for(let h of t.everyone)if(!(h.hp<=0)){if(h.signed>r&&e.box(h.x-.51,1.53+Ae(l*5)*.074,h.z+.48,-.297,.81),h.expose>r&&f(h.x,1.29,h.z+.36,2.61,2.54,12887295,.42+.087*nl(l*6)),h.hot>r&&e.cup(h.x-.67,1.83+.067*Ae(l*8),h.z+.26,.94),h.coffeeEnd>r)for(let d=0;d<h.coffee;d++)c(h.x-.33+d*.41,2.38,h.z,.23,.289,.19,12413761,.41);h.stun>r&&t.id==="broadcaster"&&h.side==="ally"&&e.lock(h.x,1.34,h.z+.65)}}var ns=new Z,Ca=new Z;function P0(i,{id:t,gauge:e,p:n}){if(!e||!n.hp||!["stapler","guardian","mechanic"].includes(t))return null;let{model:s,cam:r,d:o,span:a,w:l,h:c}=i,u=a/l;ns.setFromMatrixColumn(r.matrixWorld,1),Ca.setFromMatrixColumn(r.matrixWorld,2),s.root.updateMatrixWorld(!0);let f=-1/0;for(let M of i.parts){if(!M.visible)continue;M.geometry.boundingBox||M.geometry.computeBoundingBox();let{min:R,max:O}=M.geometry.boundingBox,C=M.matrixWorld.elements,A=I=>ns.x*C[I]+ns.y*C[I+1]+ns.z*C[I+2],z=A(0),F=A(4),B=A(8),S=A(12)+z*(z>0?O.x:R.x)+F*(F>0?O.y:R.y)+B*(B>0?O.z:R.z);f=Math.max(f,S)}let h=i.pixel(n,0),d=h.y-(f-ns.x*n.x-ns.z*n.z)/u,g=Math.max(2.6,.097/u),_=Math.max(3,.083/u),m=2.65*g,p=(e-1)*m*.5,v=d-_-1.5*g;if(v<1.5*g+1||v>=c||h.x<p+g||h.x>l-p-g)return null;let y=i.pixel(n,1.8),x=i.toWorld;x.set(n.x,1.8,n.z).addScaledVector(ns,(y.y-v)*u).addScaledVector(Ca,1.55);let b=g*u;for(let M=0;M<e;M++){let R=x.x+(M*m-p)*u;o.glow(R,x.y,x.z,2*b,1.58*b,1.6*b,on),o.glow(R,x.y+Ca.y*b*.54,x.z+Ca.z*b*.54,1.51*b,1.27*b,1.27*b,e===3?16771219:Et)}return{count:e,x:h.x,y:v,head:d,r:g,step:m}}function L0(i,t,e,n,s,r){let{a:o,b:a,d:l,type:c}=e;if(c==="text")return;let u=Ii(n,e.from,e.to),f=1-u,h=Ae(u*Un),d=n/30,g=a?Ar(o,a,u):o,{box:_,glow:m,halo:p,sparks:v}=i,y=(x=s,b=.94,M=9)=>v(o.x,.76,o.z,u,x,r?Math.min(M,5):M,b);switch(c){case"strike":case"snap":case"foe":case"bind":case"paper":{let x=c==="foe"||c==="bind"?gn:c==="snap"?Et:s,b=l||Le(o,a);c==="paper"||["stapler","printer"].includes(e.style)?t.bill(g.x,1.136,g.z,ve(b),u,e.boost?1.38:1):c==="snap"||e.style==="archer"?t.clasp(g.x,1.18,g.z,ve(b),x,.62):c==="bind"?t.lock(g.x,1.16+.42*h,g.z):e.style==="barista"?t.cup(g.x,1.24+.79*h,g.z,.74):e.style==="courier"?t.box(g.x,1.23+.35*h,g.z,u,.69):e.style==="broadcaster"?t.riff(g.x,g.z,u,s):e.style==="custodian"?t.wave(g.x,g.z,ve(b),1.51,d,h*.86,s):["guardian","mechanic"].includes(e.style)?t.burst(a.x,.66,a.z,le((u-.28)*1.47),Et,.79):m(g.x,1.25+.12*h,g.z,.32,.263,.33,x,u*3.81,1,u*2.71),p(g.x,1.21,g.z,1.77,1.5,x,.41*h);break}case"carbon":t.press(a.x,a.z,.444+.72*f**4,.498*(1-u**3),s),t.paper(a.x,a.z,u,s,.57);break;case"flash":t.burst(o.x,.32,o.z,u,ze),t.burst(a.x,.22,a.z,u,s);break;case"stamp":t.seal(o.x,o.z,.131,u,s,e.small?.71:1.16),!e.small&&u<.63&&t.press(o.x,o.z,.42+.31*Ae(u*4.72),1.05*(1-(u/.63)**4),s);break;case"push":for(let x of[-1,0,1]){let b=re(g,l,x?.02:.27,x*.584);t.bill(b.x,.72+.32*h+.17*x,b.z,ve(l)+x*.367,u,1.29-.62*u*u)}t.accent(g.x,g.z,l.x,l.z,1.1*h,s,1.86,d);break;case"tear":case"fold":case"unfold":case"boxopen":t.paper(o.x,o.z,u,s,c==="fold"?1.11:.68);break;case"slice":t.slice(o.x,o.z,l.x,l.z,8,s,.5*f+.67*h,d);break;case"freeze":t.burst(o.x,.78,o.z,u,ze,1.02);break;case"screen":p(o.x,1.16,o.z,3.09,2.98,ze,.42*f);break;case"binder":t.accent(o.x,o.z,0,1,h,Et,1.17,d);break;case"coffee":t.cup(o.x,1.44+.79*h,o.z,1.19),t.drum(o.x,.36,o.z,u,Et);break;case"radio":case"haste":t.riff(o.x,o.z,u,Ue);break;case"solo":t.burst(o.x,.56,o.z,u,16757602,.87);break;case"slide":for(let x of[-1,1]){let b=re(o,Bs(ve(l)-e.delta*f),0,x*3.7);t.burst(b.x,.42,b.z,u,ze,.66,5)}break;case"fan":t.burst(o.x,.15,o.z,u,12838777,.64);break;case"triangle":{let x=e.path[0];u<.56&&t.clasp(x.x,.46+.71*Ae(Un*u/.56),x.z,u*8,s,1.09);break}case"rebound":t.clasp(g.x,.93+.43*h,g.z,ve(l),s,1.22),p(g.x,.93,g.z,2.27,2.29,s,.47),t.burst(o.x,.42,o.z,u,Et,.53,5);break;case"syllables":t.riff(g.x,g.z,u,s);break;case"echo":t.riff(a.x,a.z,u,s),p(a.x,1.24,a.z,2.74,2.74,Ue,.46*f);break;case"parcel":t.box(g.x,1.13+.86*h,g.z,u*2);break;case"twist":{let x=ve(l)+(u-.5)*(e.j?-1.06:1.06),b=re(o,Bs(x),e.n*(.48+.38*h));_(b.x,.921,b.z,.56,.563,.581,15902790,x,1,3.56*u),t.jet(b.x,b.z,d,.74*h,nl(x),Ae(x));break}case"jet":{let x=re(o,l,5.5*Ii(u,0,.77));for(let b of[-1,1]){let M=re(x,l,0,b*.621);t.jet(M.x,M.z,d,.96*f+.36*h,l.x,l.z)}break}case"heal":t.drum(o.x,.38,o.z,u);break;case"cup":t.cup(g.x,1.43+1.61*h,g.z,.92);break;case"pass":{let x=Ar(o,a,le(u*1.55));t.cup(x.x,1.76+h*1.14,x.z,1+e.round*.131,!1,1.43*u),t.drum(a.x,.79,a.z,u);break}case"unlock":t.lock(o.x,1.33,o.z+.583,u),t.riff(o.x,o.z,u,Ue);break;case"shield":case"stop":case"break":case"burst":y(c==="shield"?ze:Et,1.16,13),c==="burst"&&t.paper(o.x,o.z,u,s,.56);break;case"crush":for(let x of[-1,1]){let b=1.15*(x>0?.76:1)*(1-u*u);for(let M=0;M<5;M++){let R=re(o,l,.5+M,x*(.71+1.2*f**4));t.cab(R.x,R.z,b,ve(l)+(x===1?0:Un),1,s,h)}}t.paper(o.x+2.5*l.x,o.z+2.5*l.z,u,s);break;case"sweep":{let x=e.j?Ar(a,o,u):g;t.wave(x.x,x.z,ve(l)+(e.j?Un:0),3.38,d,.47+.3*h,s);break}case"incoming":p(o.x,.98,o.z,2.32,2.14,16742226,.25+.41*u),t.accent(o.x,o.z,l.x,l.z,u,gn,1.12,d);break;case"split":{let x=re(o,l,Math.min(8,u*8.6));t.wave(x.x,x.z,ve(l),6.84,d,.74+.65*h,s);break}case"win":y(Et,1.62,13);break;case"deny":y(gn,.53);break;case"out":y(16753755,1.49,16);break}}function D0(i,t,e,n,s){let{a:r,b:o,d:a,slot:l,id:c}=e,u=Ii(t.t,e.start,e.until),f=t.t/30;if(l===0||l===4)return;let h=re(t.p,a,.86);if(i.halo(h.x,1.13,h.z,1.54,1.51,s,.37*u),c==="printer"&&l===3&&n.press(o.x,o.z,.56+(1-u*u)*2.21,.41+.65*le(u*3),s),c==="guardian"&&l===3)for(let d of[-1,1])for(let g=0;g<5;g++){let _=re(r,a,g+.5,d*(4-2.09*u**5));n.cab(_.x,_.z,.18+u*(d>0?.69:.97),ve(a)+(d===1?0:Un),1,s,.27*u)}c==="mechanic"&&l===3&&n.jet(r.x,r.z,f,.7*u,a.x,a.z),c==="lecturer"&&l===1&&n.scroll(o.x,o.z,-a.z,a.x,8*u,1.4*u,s,u)}var Ra=class{constructor(t){this.canvas=t;let e=this.renderer=new Ds({canvas:t,alpha:!1,antialias:!0,powerPreference:"low-power"});e.setClearColor(2177365),e.outputColorSpace=Ne,e.shadowMap.type=Wi;let n=this.scene=new si,s=this.sun=Ta(n);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-14,right:14,top:11,bottom:-11,near:.17,far:43}),s.shadow.normalBias=.023,s.shadow.bias=-34e-5,s.shadow.radius=1.99,s.shadow.intensity=.58,s.shadow.camera.updateProjectionMatrix(),this.cam=new Ln(-11,11,6,-6,.1,95),this.yard=A0(n),this.d=ya(n),this.toWorld=new Z,this.seq=0}async load(t,e,n=1){let s=++this.seq,[r,o]=await Promise.all([Fs(t,e),pu(t)]);if(s!==this.seq){for(let a of o)a?.free();return!1}for(let a of this.crew||[])a?.free();this.crew=o;for(let a of o)a&&this.scene.add(a.root);return this.fx=Aa(this.d,e),this.d.cheap=e,this.reduced=e,this.tint=Number.parseInt(globalThis.O99_ROSTER.heroes[t].color.slice(1),16),this.model&&this.scene.remove(this.model.root),this.parts=[],r.root.traverse(a=>{a.isMesh&&this.parts.push(a)}),this.model=r,this.scene.add(r.root),this.renderer.shadowMap.enabled=!e,this.yard.update(t,e),this.scale=n,this.resize(),!0}resize(){let{canvas:t,renderer:e,reduced:n}=this,s=this.w=t.clientWidth||820,r=this.h=t.clientHeight||486;this.aspect=s/r;let o=(n?1080:2080)/Math.max(s,r),a=Math.min(o,window.devicePixelRatio||1,n?1:1.8)*(this.scale||1);e.setPixelRatio(Math.max(.5,a)),e.setSize(s,r,!1)}lens(t,e=!1,n=null){let{p:s}=t,r=this.aspect,o=this.cam,a=this.zoom==="far"?Math.max(25.5,r*12.5):this.zoom==="near"?Math.max(12.6,Math.min(18.6,r*12.2),r*7.19):Math.max(r<1&&t.id==="barista"?17.7:15.2,Math.min(24,r*15.36),r*8.56),l=r<1.38?18.1:r>2.7?15.87:17.3,c=r<1.38?11.52:13.4,u=l/Math.hypot(l,c),f=Math.max(0,12.9-a*.5),h=r<1.29?Math.min(t.id==="barista"?5.32:3.12,Math.max(-3.12,-s.x*(t.id==="barista"?.92:.73))):0,d=Xn(s.x+h,-f,f),g=Math.max(0,7.69-a/(2*r*.829)),_=Xn(s.z*.76,-g,g),m=a;if(n){let y=Math.min(1.7,Math.max(n.width,n.depth)*.39),x=Math.min(s.x-1.39,n.x-y),b=Math.max(s.x+1.39,n.x+y),M=Math.min(s.z-2.18,n.z-.79*y),R=Math.max(s.z+1.29,n.z+y+.42);m=Math.max(a,b-x,(R-M)*u*r);let O=m*.5,C=O/(r*u);d=Xn(d,b-O,x+O),_=Xn(_,R-C,M+C)}this.lockCamera&&!e&&this.span&&(d=this.cx,_=this.cz,m=this.span),(e||this.cx===void 0)&&(this.cx=d,this.cz=_,this.span=m);let p=n?.39:.22;this.cx=$t(this.cx,d,p),this.cz=$t(this.cz,_,n?p:.24);let v=Math.abs(m-this.span)<.003?m:$t(this.span,m,p);o.left=-v/2,o.right=v/2,o.top=v/2/r,o.bottom=-o.top,o.position.set(this.cx,.83+l,this.cz+c),o.lookAt(this.cx,.83,this.cz),o.updateProjectionMatrix(),o.updateMatrixWorld(!0),this.span=v,this.height=v/r,this.cos=l/Math.hypot(l,c)}ground(t,e){let n=this.canvas.getBoundingClientRect(),s=(t-n.left)/n.width*2-1,r=1-2*(e-n.top)/n.height,o=this.toWorld.set(s,r,0).unproject(this.cam),a=this.cam.getWorldDirection(new Z);return _e(o.x-a.x*o.y/a.y,o.z-a.z*o.y/a.y)}pixel(t,e){let n=this.toWorld.set(t.x,e,t.z).project(this.cam);return{x:(n.x+1)*this.w/2,y:(1-n.y)*this.h/2}}draw(t,e=null,n=!1){if(!this.model||this.model.id!==t.id)return;let{d:s,cam:r,renderer:o,scene:a,model:l,fx:c,tint:u,reduced:f}=this,{p:h,t:d}=t;this.held=e?R0(e,t):null,(n||!this.trackAim)&&(this.focus=null);let g=t.recent;if(this.trackAim&&this.held)this.focus={light:this.held,t:t.t};else if(this.focus){let{light:v,t:y}=this.focus;(!g||g.slot!==v.slot||g.start<y||t.t>g.until+9)&&(this.focus=null)}this.lens(t,n,this.focus?.light),s.starts();let _=d/30,m=le(1-(d-h.hit)/9);for(let v of t.walls)C0(s,v);if(!f)for(let v of[-1,1]){for(let y of[-1,1])s.shadow(11.1*v,6.31*y,4.24,2.93,.18),s.halo(12.19*v,2.12,4.43*y,1.72,1.76,Et,.49);s.halo(3.741*v,2.12,-7.61,1.61,1.61,Et,.44)}let p=E0(t,l,t.id==="guardian"?.855:t.id==="custodian"?.91:.944);if(s.shadow(h.x,h.z,2.11,1.38,.51-p.y*.2),t.goal&&s.floor(t.goal.x,.051,t.goal.z,1.76,1.66,ze,.32),m>.02&&s.halo(h.x,1.31,h.z,4,3.31,gn,.31*m),h.motion){let v=h.motion;c.accent(h.x,h.z,v.d.x,v.d.z,2.69,u,1.4,_),(v.kind==="slide"||v.kind==="recoil")&&c.jet(h.x,h.z,_,.72,v.d.x,v.d.z)}for(let v of t.everyone.slice(1)){let y=this.crew[v.id-1];if(y&&(y.root.visible=v.hp>0||d-v.died<=14),!v.hp&&d-v.died>14)continue;let x=v.hp>0?0:le((d-v.died)/14),b=le(1-(d-v.hit)/8);if(v.kind==="camp"){let M=1-x*.74,R=b>.48?Me:16768658;s.shadow(v.x,v.z,1.76,1.24,.58);for(let O=0;O<7;O++){let C=v.x+Ae(27*O)*.084,A=(.12+O*.19)*M;s.box(C,A,v.z,1.334,.186*M,1.01,O%2?10773047:R,.071*Ae(O*4)),s.glow(C,A,v.z+.52,.944,.065*M,.043,O%2?Et:15639909)}s.box(v.x,1.236*M,v.z,.22,.46*M,1.125,8475193),s.glow(v.x,1.61*M,v.z,1.66,.19,.14,on),s.glow(v.x-.73*(1-v.hp/v.max),1.623*M,v.z+.067,1.46*(v.hp/v.max),.12,.12,Et)}else gu(s,t,v,y,f);if(v.root>d)for(let M=0;M<7;M++){let R=re(v,Bs(M*Un/3.5),.78);s.glow(R.x,.38,R.z,.189,.77,.243,M%2?Et:ze,M*.41,.71)}v.motion&&!v.motion.forced&&c.accent(v.x,v.z,v.motion.d.x,v.motion.d.z,1.36,gn,1.1,_)}if(I0(s,t,c,u),t.active&&D0(s,t,t.active,c,u),this.held){let{x:v,z:y,width:x,depth:b,col:M,opacity:R,style:O,r:C}=this.held;s.floor(v,.061,y,x,b,M,R,O,C)}for(let v of t.aura)L0(s,c,v,d,u,f);this.resource=P0(this,t),s.finish(),o.render(a,r)}info(){let t=this.renderer.info,e=this.held?{light:this.pixel(this.held,.061),width:this.w,height:this.h}:null;return{id:this.model?.id,resource:this.resource??null,held:this.held??null,frame:e,cast:this.crew?.map(n=>n?.id||"camp"),mode:this.reduced?"light":"studio",width:this.canvas.width,height:this.canvas.height,triangles:t.render.triangles,calls:t.render.calls,memory:t.memory.geometries}}};var Nn=Math.sin,Mu=Math.cos,zs=Math.PI,se=(i,t,e=.35)=>xe(i,t-.08,t,t+.025,t+e),Wt=(i,t,e)=>le((i-t)/(e-t)),Ia=(i,t)=>{for(let e=1;e<i.length;e++)if(t<i[e][0])return $t(i[e-1][1],i[e][1],_t(t,i[e-1][0],i[e][0]));return i.at(-1)[1]},bu={printer:[[1.46,.13,1.72,3.46],[1.71,3.35],4.32,3.99],lecturer:[[3.91,.14,1.67,3.14],[1.68,3.1],4.06,4.23],stapler:[[1.62,.05,4.69,3.01],[1.37,2.99],4.1,4.83],archer:[[1.22,.14,1.66,3.1],[1.49,3.08],3.65,3.72],courier:[[1.65,.27,2.03,2.85],[1.68,3.97],3.04,4.55],mechanic:[[1.37,.16,1.8,3.04],[1.75,2.98],3.74,4.24],barista:[[2.24,.09,1.68,2.96],[1.63,2.9],4.34,4.26],broadcaster:[[2.64,.15,1.86,3.04],[1.48,3.03],4.42,3.75],guardian:[[1.29,1.71,.1,3.08],[1.67,3.05],4.07,4.32],custodian:[[1.49,.08,1.72,3.19],[1.65,3.14],4.23,4.18]},ks=5.6;function Su(i,t,e,n,s=!1){let{box:r,glow:o,shadow:a,sparks:l,halo:c}=t,u=t.dummy??(()=>{}),f=Aa(t,!!t.cheap),h=Qi(),d=Number.parseInt(globalThis.O99_ROSTER.heroes[i].color.slice(1),16),g=I=>Nn(I*zs);function _(I){Object.assign(h,I)}function m(I,D,L,E){a(I,D,L*1.38,E*1.13,.31),r(I,.74,D,L,1.45,E,3492967),r(I,1.49,D,L+.07,.11,E+.04,7967913);for(let U=0;U<4;U++)o(I,.38+U*.24,D+E*.5+.012,L*.64,.09,.03,U===2?Et:5335681);for(let U of[-1,1])r(I+U*L*.48,.83,D,.067,1.24,E*.83,5535125),r(I+U*L*.393,1.573,D,L*.058,.061,E*.932,3757685),r(I,1.576,D+U*E*.412,L*.742,.067,.124,16760926);r(I,1.56,D,L*.721,.051,E*.681,3559796);for(let U=0;U<4;U++)r(I,1.613,D+(U-1.5)*.159*E,L*.62,.044,.093*E,9019830),o(I-L*.53,.71,D+(U-1.5)*.159*E,.035,.274,.08*E,U%2===0?Et:on)}function p(){let I=_t(e,2.11,2.54),D=_t(e,2.52,3.58),L=-3.84,E=.22,U=.35,k=E+I*2.03+D*(n?2.3:1.2),V=U-D*(n?1.76:.1),q=se(e,4.26,.53),j=xe(e,3.15,4.04,4.05,4.29),at=xe(e,1.76,2.04,2.29,2.65),nt=xe(e,.17,.53,.55,.91);_({x:L+.58*at+.31*q,z:.51,left:1.22,right:1.22,lift:j*1.26+.42*nt-.26*q,reach:.44*at+.27*q,twist:.43*at,look:j*.66-q*.48,lean:.57*q-.2*j,down:nt*.47+.85*q+.43*at,y:.025+.29*j,yaw:-2.17+.2*j}),m(3.14,-1.66,.64,2.76);let H=n&&e>3.29,J=e>4.245&&!n;u(k,V,{hp:Math.max(.01,.53-.12*_t(e,.79,.89)-.07*I-.34*(J?1:0)),hit:se(e,.85)+se(e,2.21)+(n?0:q),jump:.24*Qt(e,2.12,2.55),dead:n?0:_t(e,4.45,5.08),run:Qt(e,2.4,3.53),t:e});let $=xe(e,.24,.74,4.48,4.91),st=n?1-_t(e,3.27,3.61):1;if($>.01){let T=Wt(e,.37,.82);T>0&&T<1&&f.bill($t(L+.7,E,T),1.37*(1-T)+.81*g(T),U,.33*T,T,1.14),T===1&&f.receipt(E,.116,U,.11,d,1.22,$*st),T===1&&e<4.51&&f.receipt(k-.51,1.08+.08*Nn(e*6),V+.46,-.13,d,.62,st),H&&f.paper(E,U,Wt(e,3.26,3.85),Me,.58)}e<1.47&&l(E,.19,U,Wt(e,.84,1.36),Et,8,.7);let lt=Wt(e,1.87,2.51);if(lt>0&&lt<1)for(let T of[-1,0,1]){let tt=le(lt*1.17-.103*Math.abs(T));f.bill($t(-2.61,1.15,tt),.51+T*.109+.62*g(tt),.38+T*.56*tt,T*.47,tt,(1-tt**4)*1.24)}let At=_t(e,4.03,4.26),Zt=1-_t(e,4.52,5);if(e>3.04&&Zt>0){let T=_t(e,3.15,3.69)*Zt,tt=2.56*(1-At)+.316+.221*Qt(e,4.26,4.51);if(f.press(E,U,tt,T,d),f.seal(E,U,.147,Wt(e,4.251,4.98),d,n?.61:1),!n&&At>.64){let et=Wt(e,4.26,4.82);f.seal(k,V,.1,et,d,.54),et<.51&&f.press(k,V+.37,.267+2.09*(1-At)+.19*g(et),.28*(1-(et/.51)**2),d),f.burst(k,1,V,et,Et,1.07)}}}function v(){let I=_t(e,.26,1),D=_t(e,1.84,2.62),L=xe(e,2.95,3.3,4.89,5.32),E=-.29-.49*(1-D),U=Mu(E),k=Nn(E),V=-1.08,q=.06,j=(tt,et,ut)=>[V+U*tt-k*et,ut,q+k*tt+U*et],at=_t(e,2.23,3.85),nt=_t(e,3.49,4.06),H=$t(-.07,.96,at)-(n?.69*nt:0),J=n?-.89-2.53*nt:-.64+.08*at,$=se(e,3.53)+se(e,4.1)+se(e,4.72);if(_({x:-4.14,z:.68,look:.26*$,twist:.7*Qt(e,1.73,2.67),left:.33+I*.83+Qt(e,1.41,2.73),right:.44+.67*L,lift:Qt(e,.13,1.49)+.62*L,prop:.08*$,pan:-.29+.34*D,lean:L*.56,down:L*.45,spread:.27+.3*Qt(e,.15,1.18),yaw:-2.17+.22*D}),I>.01){let tt=I*(1-_t(e,4.93,5.38));f.scroll(V,q,-k,U,4.94*tt,2.14*tt,d,tt),c(-2.695,1.71,1.26,2.38,2.26,ze,.19*L+.32*$),f.burst(V,.38,q,Wt(e,.61,1.3),d,.83)}let st=n?0:_t(e,4.035,4.16),[lt,,At]=j(2.11,1.76+(n?1.67*nt:0),0),[Zt,,T]=j(3.73,-.69-(n?2.38*_t(e,2.97,3.92):0),0);u(lt+1.41*(1-at),At,{t:e,size:.82,hp:.85-.14*_t(e,3.53,3.69)-st*.24,hit:se(e,3.55)+(n?0:se(e,4.11)),stun:st*(1-_t(e,4.75,5.02)),run:n?Qt(e,3.43,4.07):0}),u(Zt,T,{t:e,size:.83,hp:.92-(n?0:.14*_t(e,4.06,4.25)+.24*_t(e,4.66,4.91)),hit:n?0:se(e,4.1)+se(e,4.71),stun:n?0:xe(e,4.66,4.73,5.22,5.58),run:n?Qt(e,2.93,3.95):0}),u(H,J,{t:e,hp:.93-.14*_t(e,3.52,3.63)-st*.24,hit:se(e,3.56)+(n?0:se(e,4.12)),stun:st*(1-_t(e,4.74,5)),run:n?Qt(e,3.35,4.12):0});for(let tt=0;tt<3;tt++){let et=3.49+tt*.58,ut=se(e,et,.45);if(ut<.008)continue;let[ht,,Rt]=j(1.01+tt*1.71,0,.18);f.slice(ht,Rt,U,k,5.36,d,ut,e);let pt=Wt(e,et,et+.57);(!n||tt===0)&&f.burst(tt===2?Zt:H,1.17,tt===2?T:J,pt,ze,.84,9),tt===1&&!n&&f.burst(lt,1.15,At,pt,16764769,.76)}}function y(){let L=_t(e,.16,.73),E=n?3.87:4.83,U=_t(e,E,E+.57),k=Qt(e,E,E+.63),V=-3.63-1.35*U,q=1-_t(e,E,E+.35),j=xe(e,2.98,3.33,E,E+.18),at=[1,1.87,2.65].filter(st=>e>st).length,nt=[.92,1.75,2.54,3.39,3.91,4.43].filter(st=>st<E),H=nt.reduce((st,lt)=>Math.max(st,se(e,lt,.21)),0);_({x:V,fire:H,z:.35+U*.45,lean:.33*L+.27*j-.5*H,run:k,down:Qt(e,.19,.91)*.73+.6*j+.46*k,right:1.06-.15*H-.32*U,left:.92+.15*H,twist:.17*H,prop:.09*H,rTurn:.26,lTurn:-.27,spread:.035,yaw:-1.96-.35*U}),f.desk(-3.63+.18,.35-1.46,L*q,e,at),H>0&&c(V+1.32,1.13,.35,2.22,1.74,Et,.45*H),j>.01&&c(-3.63+.31,.59,.35-.51,2.29,2.03,16755779,.31*j);let J=nt.map(st=>st+.26),$=nt.filter(st=>st>3.1).map(st=>st+.45);u(1.14,.35,{hp:.95-.109*J.filter(st=>e>st).length,hit:J.reduce((st,lt)=>Math.max(st,se(e,lt,.21)),0)}),u(4.23,.35-.27,{hp:.73-.116*$.filter(st=>e>st).length,hit:$.reduce((st,lt)=>Math.max(st,se(e,lt,.23)),0),size:.9});for(let st of nt){let lt=st>3.1,At=Wt(e,st,st+(lt?.49:.27)),Zt=$t(-3.63+1.18,lt?4.68:1.18,At);At>0&&At<1&&(f.bill(Zt,1.14+.31*g(At),.35,0,At,lt?1.31:1.02),lt&&f.bill(Zt-.18,1.29+.27*g(At),.35+.12,.16,At,1.04));let T=Wt(e,st+.256,st+.57);T>0&&T<1&&f.paper(1.13,.35,T,Et,.52),lt&&f.paper(4.29,.35-.289,Wt(e,st+.461,st+.87),d,.44)}if(n&&u($t(-.38,-2.66,_t(e,2.96,4.15)),$t(-2.63,-.5,_t(e,2.96,4.15)),{size:.93,run:Qt(e,3.01,4.15),t:e}),e>E){let st=_t(e,E,E+.4);f.paper(-3.63,.35,Wt(e,E,E+.68),d,.97);for(let lt=0;lt<5;lt++)f.receipt(-3.63+.12+lt*.66*st,.084*lt+.1-.048*lt*st,.35+.44*Nn(lt*8.21),lt*1.41,d,.74,st)}}function x(){let I=_t(e,.98,1.84),D=_t(e,1.91,2.61),L=Qt(e,1.88,2.65),E=xe(e,2.71,3.36,4.42,5),U=$t(-2.92,-1.14,I)-1.03*D,k=-2.17+4.58*D,V=4.28,q=-1.67,j=[-1.14,-2.17],at=[-2.17,2.41],nt=[V,q],H=n?.23:Ia([[0,1.98],[2.84,1.98],[3.53,1.35],[4.46,.73]],e),J=n?-.45:Ia([[0,-.64],[2.87,-.64],[3.61,.22],[4.05,-.52],[4.57,-1.89],[5.18,-2.27]],e);_({x:U-1.06,z:k+.19,y:.06+.99*L,run:Qt(e,.97,1.85),knee:1.02*L,roll:-.45*L+.07*E,left:.86+.46*E,right:.87-.44*E,lift:.24+L*.52,spread:.065+.11*E,prop:-.27,twist:L-.57*E,look:L*.48,down:Qt(e,1.52,1.99)*.82+Qt(e,2.55,2.98)*.74,yaw:-2.21+.59*D-.29*E});let $=_t(e,.41,1.05),st=$t(-1.56,V,$),lt=$t(-1.06,q,$),At=(1-$)*1.17+Qt(e,.41,1.04)*1.48;if(e>.34&&e<3.35&&(f.clasp(st,.53+At,lt,.45+.36*$,d,1.23),c(st,.57+At,lt,1.89,1.93,d,.18+.21*E)),e>1.41&&e<1.81){let Zt=Wt(e,1.42,1.72);f.clasp($t(V,H,Zt),.83+.52*g(Zt),$t(q,J,Zt),-2.37,d,.81)}if(L&&f.burst(j[0],.13,j[1],Wt(e,1.94,2.67),12973966,.96),e>2.57&&e<3.86)for(let Zt of[-1,1])r(j[0]+.22*Zt,.068,j[1]+Zt*.075,.22,.101,.419,10413416,.46);if(e>3.21){let Zt=[nt,at,j,nt];for(let T=0;T<3;T++){let[tt,et]=Zt[T],[ut,ht]=Zt[T+1],Rt=3.34+T*.515,pt=Wt(e,Rt,Rt+.515);if(pt>0&&pt<1){let It=$t(tt,ut,pt),qt=$t(et,ht,pt);f.clasp(It,.643+.649*g(pt),qt,Math.atan2(ht-et,ut-tt),d,1.33),c(It,.79,qt,1.91,2.13,14024569,.51)}f.burst(tt,.412,et,Wt(e,Rt,Rt+.47),11857747,.763)}if(!n)for(let T of[3.57,4.58])f.burst(H,1.05,J,Wt(e,T,T+.49),Et,1.16)}if(u(H,J,{hp:.94-.081*_t(e,1.68,1.84)-.098*D-(n?0:.24*_t(e,3.48,3.67)+.12*_t(e,4.53,4.68)),hit:se(e,1.7)+se(e,2.3)+(n?0:se(e,3.57)+se(e,4.58)),run:n?0:Qt(e,3,4.88),t:e,focus:n&&e>3.34}),!n)for(let Zt of[3.56,4.58])l(H,.56,J,Wt(e,Zt,Zt+.44),d,9,.69)}function b(){let I=_t(e,.68,1.17),D=_t(e,2.92,3.37),L=n?0:_t(e,4.13,4.68),E=n?xe(e,3.41,3.66,4.89,5.21):0,U=$t(-4.27,.03,I)+.93*D-5.11*L,k=$t(.88,-.21,I)+1.11*L,V=Qt(e,.59,1.25)+Qt(e,2.9,3.39)+(n?0:Qt(e,4.07,4.7)),q=Qt(e,.26,.69),j=xe(e,2,2.41,2.81,3.17),at=se(e,3.43),nt=1.46+.97*_t(e,2.03,3.04),H=-.26;if(_({x:U,z:k,prop:.071*j,left:.32+1.33*V+j*.79+at,right:1.04+j*.44-.68*V+.67*Qt(e,2.85,3.44),run:V,knee:.47*V,lean:.93*V+.52*at,twist:.66*Qt(e,1.25,1.9),yaw:-2.04-2.64*(n?.11*E:xe(e,3.72,4.11,4.69,5.22)),down:.8*q+.68*at+.53*E,roll:.24*at-.11*E,y:.02+.35*V}),e>.38&&e<4.94&&(f.receipt(-4.26,.125+.043*Nn(e*6),.86,-.27,d,1.31,1-_t(e,4.61,4.94)),c(-4.28,.38,.86,1.84,1.85,n&&E?gn:Ue,.43*(1-_t(e,4.51,4.94))),V>.04&&f.accent(U,k,e<4?.97:-.97,e<4?-.24:.24,V*2.4,d,1.41,e),f.paper(-4.17,.79,Wt(e,.61,1.29),d,.66),n||f.paper(-4.1,.85,Wt(e,4.47,5.14),16758114,.88)),e>1.14&&e<2.47&&!n&&f.burst(nt,.67,H,Wt(e,1.51,2.04),d,.71),n){let st=_t(e,.85,1.54);u($t(5.26,3.58,st),$t(-2.32,-1.68,st),{run:Qt(e,.85,1.53),size:.92,t:e}),E>0&&f.lock(U,1.62,k+.57,_t(e,4.63,5.1))}let J=xe(e,2.09,2.44,3.38,3.66),$=Wt(e,2.06,2.46);J>.005&&f.box($t(U+.64,nt,$),1.24+.69*g($),$t(k,H+.45,$),.28+.68*$,J*1.21),f.burst(nt,1,H,Wt(e,3.41,3.98),Et,1.16),f.paper(nt,H,Wt(e,3.42,4.08),d,.71),u(nt,H,{hp:.55-.08*I-(n?.061:.159)*_t(e,1.59,1.76)-.062*_t(e,2.21,2.44)-(n?.17:.25)*_t(e,3.36,3.52),dead:n?0:_t(e,3.55,4.01),hit:se(e,1.58)+at,t:e})}function M(){let I=se(e,.6,.29),D=se(e,1.11,.29),L=I+D,E=_t(e,2,2.46),U=n?0:_t(e,4.11,4.66),k=se(e,3.61,.54),V=xe(e,2.7,3.33,3.51,3.85),q=-4.51+E*(n?2.32:3.07)+.57*U,j=.79-E*(n?.03:2.01)+3.25*U;m(-1.37,-2.34,3.16,.76),m(4.69,-1.26,.75,2.27);let at=Qt(e,1.94,2.55)+(n?0:Qt(e,4.05,4.79)),nt=1.44+2.29*_t(e,3.55,3.96);if(_({x:q,z:j,y:.02+at*.52,lean:.32+.47*L-.4*V,knee:at*.87,run:at,prop:.64*V-.78*L,left:.6+.77*V,right:.49+L*1.32+V*.24,lBend:.49,rBend:.22,pan:.73*E,down:k*.6+.61*V+.51*se(e,2.49),twist:.89*(D-I)+.36*V,roll:-at*.24,yaw:-2.17+.23*E-1.1*at,toolRoll:.92*V}),e<1.9){u(-2.58,.74,{hp:Math.max(.01,.66-.31*_t(e,.52,.72)-.35*_t(e,1.04,1.22)),dead:_t(e,1.24,1.72),hit:L,size:.78});for(let st of[.61,1.1])l(-2.62,1.02,.77,Wt(e,st,st+.49),d,8,.6)}let H=e<.42?2:e<.87?1:e<1.43?2:e<3.61?3:e<4.1||n?1:0;h.fill=H,e>1.88&&e<4.72&&!n&&(f.burst(-1.56,.49,-1.83,Wt(e,2.39,2.96),Et,.89),e>2.31&&e<4.1&&f.jet(-1.47,-1.71,e,.58,0,-1)),at>.01&&f.jet(q,j,e,at,-.61,e<3?1:-1);let J=n?nt-.93:nt,$=n?.66:-1.05;if(u(J,$,{hp:.81-.39*_t(e,3.57,3.91),stun:n?0:xe(e,3.91,4,4.52,4.68),hit:k}),e>3.04&&e<4.37){let st=_t(e,3.35,3.95),lt=1-_t(e,3.92,4.35),At=n?-1.68:-1.1;f.jet(At+5.06*st,$,e,lt),st>.02&&(f.jet(At+4.88*st,$+.38,e+.22,lt*.78),f.jet(At+4.95*st,$-.38,e+.11,lt*.85),c(At+5.06*st,1.08,$,3.18,2.63,16751698,.54*lt))}n||f.burst(4.11,.89,$,Wt(e,3.87,4.6),Et,1.08,12)}function R(){let I=[[-1.22,.16],[1.47,n?$t(-1.06,-3.47,_t(e,3.19,3.98)):-1.06],[4.18,.71]],D=xe(e,.13,.54,.58,1.15),L=se(e,1.97,.52),E=xe(e,2.72,3.22,3.63,4.38);_({x:-4.14,z:.66,yaw:-2.2+.61*E,lean:.22+.26*L,twist:Nn(E*zs)*.66,down:.46*L+.42*Qt(e,2.64,3.22),left:.66+E*.52,right:.72+.56*D+.46*L+.44*E,rBend:.39,lBend:.13,prop:-.6*D-.33*L-1.29*_t(e,4.52,4.94),spread:.11+.16*E});for(let U=0;U<3;U++){let[k,V]=I[U],q=3.49+U*.62,j=U===0||!n,at=j?_t(e,q,q+.16):0;if(u(k,V,{ally:!0,hp:[.16,.34,.19][U]+(U===0?.16*_t(e,1.11,1.21)+.13*_t(e,2.44,2.58):0)+at*(.23+.062*U),run:n&&U===1?Qt(e,3.12,4.1):0,t:e,size:U===0?1:.93}),U===0){for(let H of[1.12,2.48])f.drum(k,.47,V,Wt(e,H,H+.81));e>1.06&&e<3.09&&f.cup(k-.56,2.17+.07*Nn(e*6),V+.26,.95,e>2.49);let nt=Wt(e,.47,1.1);nt>0&&nt<1&&f.cup($t(-3.6,k,nt),1.41+.31*nt+1.21*g(nt),$t(.44,V,nt),1.2,!1,.37*nt),L>.01&&c(k,1.29,V,2.37,2.12,16758113,L*.54)}if(j&&at>0&&e<5.45&&(f.drum(k,.71,V,Wt(e,q,q+.98)),f.cup(k+.576,2.12+.09*Nn(e*7),V+.43,.89+.18*U,!1,.28*U),f.burst(k,.81,V,Wt(e,q,q+.68),Ue,.77,6)),e>q-.58&&e<q&&(j||U===1&&e<3.77)){let[nt,H]=U===0?[-3.89,.42]:I[U-1],J=Wt(e,q-.58,q),$=U===0?1.42:1.93;f.cup($t(nt,k,J),$+(2.08-$)*J+1.06*g(J),$t(H,V,J),1.19+.17*U,!1,.82*J)}}if(e<3.35){u(2.62,1.84,{hp:.92-.16*_t(e,2.41,2.58)-.16*_t(e,2.91,3.06),hit:se(e,2.51)+se(e,2.99),size:.76,t:e});for(let U=0;U<2;U++){let k=Wt(e,2.18+U*.48,2.54+U*.48);k>0&&k<1&&r($t(-.73,2.59,k),1.24+.32*g(k),$t(.21,1.84,k),.27,.23,.256,9585702,.53,1,3.7*k)}}e>3.77&&n&&f.burst(.25,1.41,-.72,Wt(e,3.76,4.45),16758612,.86)}function O(){let I=n?1.78:2.39,D=xe(e,I-.24,I,I+.07,I+.61),L=1.06,E=4.12,U=n?2.29:1.53,k=n?4.62:2.38,V=Qt(e,.14,1.13),q=xe(e,2.91,3.49,4.16,4.74),j=n?0:se(e,4.39);_({x:-3.79,clean:D,boost:q,z:.42,left:.58+D*1.42+q*.88,right:.81+V*.62+D*1.45,spread:.17+.71*D+.45*q,twist:.4*V+.26*j,rBend:.11,lBend:.17,prop:.34*V+.21*j,down:D*.37+.44*j,look:.22*D,lean:.23*V-.21*q,y:.06+.063*Nn(10*e)}),f.riff(L,.47,Wt(e,3.078,4.2),d),n||(f.riff(L,.47,Wt(e,2.38,3.03),Ue),f.riff(E,-.53,Wt(e,4.39,5.17),Et)),u(L,.47,{ally:!0,hp:.46,t:e,focus:q>.4}),u(E,-.53,{hp:.94-.083*_t(e,1.17,1.34)-(n?0:.21*_t(e,4.08,4.2)+.11*_t(e,4.35,4.52)),hit:se(e,1.26)+(n?0:se(e,4.21)+j),t:e});let at=Wt(e,.48,1.26);if(at>0&&at<1){let nt=$t(-2.97,E,at),H=$t(.4,-.52,at);f.riff(nt,H,at,15831806),c(nt,1.28,H,1.69,1.96,d,.46)}if(e>=U-.15&&e<k+.48){let nt=n?0:_t(e,k,k+.49);(!n||e<k)&&f.lock(L,1.41,1.11,nt)}if(f.riff(-3.52,.33,Wt(e,I-.14,I+.69),d),q>.03&&(c(-3.46,1.43,.53,2.63,2.54,d,q*.47),c(L,1.19,.64,2.27,2.51,n?Et:Ue,q*.41),f.riff(-3.16,.32,Wt(e,3.19,4.51),Et),n||f.riff(L,.47,Wt(e,3.41,4.73),Ue)),!n)for(let nt of[0,1]){let H=Wt(e,3.78+.22*nt,4.15+.22*nt);H>0&&H<1&&f.bill($t(1.52,E,H),1.09+.54*g(H),$t(.47,-.53,H),-.39,H,1.16),f.burst(E,1.14,-.53,Wt(e,4.14+nt*.239,4.66+nt*.239),nt?Ue:Et,.68)}}function C(){let I=xe(e,.19,.54,1.69,2.04),D=_t(e,1.94,2.52),L=Qt(e,1.93,2.56),E=xe(e,2.97,3.57,3.79,4.16),U=_t(e,3.77,4.17),k=_t(e,3.89,4.28),V=se(e,2.55),q=se(e,4.18),j=$t(-3.91,-.79,D);if(_({x:j,open:E,z:.37,right:.67+.32*I+E*1.08,left:.52+.51*I+.77*E,down:.48*I+.42*L+.67*V+.76*q,spread:.05+.83*E,pan:-.84*I,lean:.49*I+.44*L+.28*q,twist:.4*V,run:L,lTurn:-.12,look:-.37*q,yaw:-2.13+.33*D,size:1.1}),e<2.18){for(let nt=0;nt<3;nt++){let H=.66+.38*nt,J=Wt(e,H-.34,H);J>0&&J<1&&f.bill($t(1.84,-2.94,J),1.03+.21*nt,.38,zs,J,.87),f.burst(-2.94,1+.22*nt,.43,Wt(e,H,H+.38),Et,.72,7)}for(let nt of[-1,0,1])f.cab(j+1.09*I,.23+nt*.86,1.57*I,zs*.5,.92,d,I*.34)}L>.02&&f.accent(j,.37,1,0,L,d,2.12,e);for(let nt of[-1,1]){let H=nt===1?1.02:3.18,J=nt===1?1.51:-1.42,$=n?J+nt*1.47*_t(e,3.13,3.74):$t(J,.11+.22*nt,k);u(H,$,{hp:.92-(nt===1?.16*D:0)-(n?0:.16*U),run:n?Qt(e,3,3.92):0,hit:(nt===1?V:0)+(n?0:q),stun:n?0:xe(e,4,4.26,5.1,5.24),t:e})}let at=xe(e,2.86,3.36,4.24,4.68);if(at>.008){let nt=2.49-_t(e,3.91,4.17)*1.81;for(let H of[-1,1]){let J=.14+H*nt,$=(H===1?.79:1.21)*at*(1-.37*U);for(let st=0;st<4;st++){let lt=.48+1.03*st;f.cab(lt,J,$*(st===0||st===3?1.07:.84),H>0?0:zs,.956,d,.44*E)}}n||(f.paper(2.12,.13,Wt(e,4.11,4.82),d,1.39),c(2.14,1.06,.21,3.82,2.95,16760674,.659*q))}}function A(){let I=xe(e,.15,.76,.89,1.52),D=xe(e,.73,1.69,2.83,3.17),L=xe(e,1.57,1.99,n?4.39:2.62,n?4.74:2.91),E=_t(e,3.53,4.37),U=Qt(e,3.24,4.48),k=-4.33+D*1.22;_({x:k,plow:U,z:.57,y:.01,left:.54+L*.81,right:.36+I*.78+.42*U,prop:-.21*I,pan:-.42*L,twist:I*.38-.26*U,lean:.27*I-.18*L,spread:.06+.28*U,down:.16*U,roll:.07*I,yaw:-1.97+.26*D,size:1.04}),e>.18&&e<1.59&&f.wave(-3.42+I*4.29,.21,e<.88?0:zs,2.62,e,I*.83,d),L>.01&&f.barrier(-1.17,.17,0,3.68,L*1.14);let V=_t(e,2.12,2.65),q=n?0:se(e,2.62);n||l(-1.07,.93,.33,Wt(e,2.59,3.17),Et,10,.91);let j=n?_t(e,2.46,3.69):0,at=n?Ia([[0,2.11],[1.73,2.11],[2.64,-.91],[3.13,-2.35],[3.7,-2.45]],e):2.31-2.75*V,nt=n?Ia([[0,.64],[1.65,.64],[2.46,-2.31],[2.91,-2.37],[3.72,-.19]],e):.61+_t(e,3.76,4.34)*2.29;u(at,nt,{hp:.93-(n?0:.17*V+.12*E),hit:q,stun:n?0:xe(e,2.58,2.65,3.11,3.34),run:Qt(e,2.11,n?3.62:2.68),t:e}),u(2.61,-.66-E*2.17,{hp:.82-.14*E,hit:se(e,4.17),t:e});let H=n?0:_t(e,3.74,5.28);if(u($t(.25,-3.16,H),-.42,{ally:!0,hp:.29-.12*j,size:.83,t:e,run:Qt(e,3.65,5.24)}),e>=3.17){let J=1-_t(e,4.49,5.21),$=-2.68+E*6.87;if(f.wave($,.16,0,5.73,e,U*1.19+.26*J,d),E>.01){let st=-2.68+E*3.43;f.spill(st,.12,J,E*6.93);for(let lt of[-1,1])f.burst(2.58,.35,.26+lt*1.68,Wt(e,4.02,4.82),10156271,.96,6)}}}({printer:p,lecturer:v,archer:x,stapler:y,mechanic:M,courier:b,barista:R,broadcaster:O,guardian:C,custodian:A})[i]();let F=Qt(e,4.59,5.59),B=Qt(e,4.71,5.05),S=Qt(e,4.96,5.4);if(n)h.look-=F*1.1,h.left-=.41*F,h.right-=.34*F,h.lean+=.47*F,h.roll+=.145*S,h.down+=.36*B;else switch(i){case"printer":h.twist+=.42*F,h.lift+=B*.57,h.look+=.24*S;break;case"lecturer":h.pan+=.42*F,h.right+=.72*S,h.lTurn-=.51*F;break;case"stapler":h.prop+=.61*B,h.lBend+=.73*F,h.fire+=.53*S;break;case"archer":h.toolRoll+=.67*F,h.right-=.21*F,h.twist+=.52*S;break;case"courier":h.knee+=.22*S,h.down+=.66*B,h.roll-=.15*S;break;case"mechanic":h.twist-=.63*F,h.toolRoll-=.51*S,h.lean-=.21*B;break;case"barista":h.left+=1.33*F,h.look-=.72*S,h.roll+=.143*B;break;case"broadcaster":h.clean+=.32*F,h.spread+=.31*F,h.y+=.199*B;break;case"guardian":h.look-=.74*B,h.pan-=.43*S,h.left+=.34*F;break;case"custodian":h.roll+=.184*B,h.right+=.49*F,h.pan-=.63*S;break}return h.look+=.062*Nn(e*3.1+.52),h.left+=.029*Nn(4.87*e),h.right+=.034*Mu(e*4.54),s||a(h.x,h.z,2.04*h.size,1.29*h.size,.48-h.y*.155),h}var U0=new Set(["printer","lecturer","archer","stapler","barista","broadcaster"]),wu=/^(Head|Face|Torso|Knee[LR]|Leg[LR]|Arm[LR]|Forearm[LR])$/,N0=new ur({color:15458773,roughness:.76,metalness:0}),F0=new rn({color:1319481}),Tu=new Lt(2502987),O0=new Lt(14477045),Eu=new Lt,B0=new Lt,il={},z0=i=>["portrait","face","clay","bones"].includes(i),Pi=new Z;function Au(i,{kind:t="face",turn:e=.58,look:n=.078,zoom:s=1,at:r=.185,flat:o=!1,actor:a,alternate:l}={}){let{renderer:c,id:u}=i,f=a??i.main,h=t==="portrait"||t==="clay",d=t==="shape"||t==="ink",g=z0(t),_=t==="bones"&&U0.has(u),m=t==="clay"||_,p=f.root;if(il[u]||(il[u]=new Lt(O99_ROSTER.heroes[u].color)),!i.portrait){let E=new si,U=new Ln(-1,1,1,-1,.1,50),k=new Vn(16772571,2.53),V=new Gi(16774897,12365795,1.42),q=new Vn(12180735,1.65),j=new Vn(16772055,.77);k.position.set(-3.7,5.4,5.1),q.position.set(2.4,3,-5),j.position.set(1,.2,6),k.castShadow=!0,k.shadow.mapSize.set(1024,1024),Object.assign(k.shadow.camera,{left:-2.8,right:2.8,top:4,bottom:-1,near:.02,far:16}),k.shadow.camera.updateProjectionMatrix(),k.shadow.normalBias=.0018,k.shadow.bias=-95e-6,k.shadow.intensity=.51,k.shadow.radius=1.2,E.add(k,V,q,j),i.portrait={set:E,camera:U,sun:k,fill:V,edge:q,bounce:j}}let{set:v,camera:y,sun:x,fill:b,bounce:M,edge:R}=i.portrait,O=p.getObjectByName("Head").parent,C=[],A=p.getObjectByName("Face"),z=!!A,F=A?.geometry,B=t==="ink",S=il[u],I=o?0:r,D=p.parent,L={flat:o||g,x:0,y:0,z:0,yaw:Math.PI+e,size:1,look:0,lean:0,twist:0,roll:0,down:0,knee:0,run:0,left:.36,right:.43,spread:.13,lTurn:0,rTurn:0,lBend:.07,rBend:.02,prop:0,toolRoll:0,pan:0,lift:0,reach:0,fire:0,fill:0,clean:0,boost:0,open:0,plow:0};v.add(p);try{l&&A&&(A.geometry=l),f.pose(L,I),(g||o)&&(O.rotation.set(0,0,0),O.parent.parent.rotation.set(0,0,0)),p.updateMatrixWorld(!0);let E=[];p.traverse($=>{$.isMesh&&E.push($)});for(let $ of E){let st=$.name;C.push([$,$.visible]),_?$.visible=st==="Face"||!z&&st==="Head":g?$.visible=["Head","Face","Headset","Signal","Writ","Orrery"].includes(st)||h&&wu.test(st):d&&($.visible=wu.test(st))}O.getWorldPosition(Pi);let U=Pi.clone();if(g){let $=_?-.087:h?-.046:-.023;Pi.copy(new Z(0,_?-.016:h?-.075:.012,$).applyMatrix4(O.matrixWorld))}else Pi.set(0,1.45,0);let k=(g?_?.965:h?1.326:1.235:3.19)/s,V=i.aspect,q=g?k*Math.max(1,.94/V):Math.max(k,2.53/V/s),j=q*V;y.left=-j/2,y.right=j/2,y.top=q/2,y.bottom=-q/2,y.position.set(Pi.x,Pi.y+Math.sin(n)*10,Pi.z+Math.cos(n)*10),y.lookAt(Pi),y.updateProjectionMatrix(),y.updateMatrixWorld(!0);let at=m||B;v.overrideMaterial=B?F0:m?N0:null,Eu.copy(Tu).lerp(S,.135),v.background=B0.copy(B?O0:at?Tu:Eu),b.intensity=m?.7:1.57,M.intensity=m?.21:.65,x.position.set(m?-5.2:-4.1,m?6.75:5.5,m?3:5.4),x.intensity=m?3.27:2.45,R.intensity=m?1.32:1.78;let nt=x.shadow.camera;nt.top=g?3.65:4.7,nt.bottom=g?-.65:-1.2,nt.updateProjectionMatrix(),c.render(v,y);let H=c.info;return{id:u,kind:t,turn:e,zoom:s,span:q,pivot:U.toArray(),hasFace:z,tier:f.light?"light":"studio",objects:E.filter($=>$.visible).map($=>$.name),triangles:H.render.triangles}}finally{for(let[E,U]of C)E.visible=U;l&&A&&(A.geometry=F),D.add(p)}}function Cu(i){let t=new en;t.visible=!1,i.add(t);let e=new Lt(15228798),n=(m,p,v,y,x)=>{let b=new Fe(m,p);return b.position.set(v,y,x),t.add(b),b},s=new Ve(new Ze,new $e,100);s.count=0,s.receiveShadow=!0,t.add(s);let r=new ge,o=new Lt;function a(m,p,v,y,x,b,M){r.position.set(m,p,v),r.scale.set(y,x,b),r.updateMatrix(),s.setMatrixAt(s.count,r.matrix),s.setColorAt(s.count++,o.set(M))}for(let m=-9;m<10;m++){let p=Math.abs(m),v=p<5?4.32:p<7?3.84:p===7?3.36:p===8?2.88:1.92;if(a(0,-.246,m*.24,v,.286,.24,1320514),a(0,-.059,m*.24,v,.108,.24,p<8?5466246:4347770),[1,2,5,7].includes(p))for(let y of[-1,1])a(y*(v*.5-.02),-.192,m*.24,.1,.121,.17,16434032);if(p===9)for(let y of[-1,1])a(.706*y,-.208,m*.248,.247,.122,.141,16562006)}a(0,-.219,2.28,.64,.26,.131,2572896);for(let m of[-1,0,1])a(m*.139,-.19,2.357,.089,.086,.042,m?12482887:16768403);let l=new Je({uniforms:{accent:{value:e}},vertexShader:`varying vec2 coords;
 void main(){ coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 coords;uniform vec3 accent;
 void main(){
  vec2 p=coords-.5;
  float ring=length(p*vec2(1.,.86));
  vec3 color=mix(vec3(.021,.049,.138),vec3(.043,.145,.323),(1.-smoothstep(-.07,.12,p.y)));
  color+=accent*(.31*exp(-48.*ring*ring)+.032);
  color=mix(color,vec3(.008,.018,.062),smoothstep(.17,.4,ring));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`});n(new oi(24,24),l,0,-2.08,-13);let c=new Ve(new Ze,new rn({toneMapped:!1}),1100);c.count=0,c.frustumCulled=!1,t.add(c);let u=4214,f=()=>((u=u*16807%2147483647)-1)/2147483646,h=new ge,d=new Lt;function g(m,p,v,y,x,b,M){h.position.set(m,p,v),h.scale.set(y,x,b),h.updateMatrix(),c.setMatrixAt(c.count,h.matrix),c.setColorAt(c.count++,d.set(M))}for(let m of[-1,1])for(let p=0;p<2;p++){let v=p===0?.26:.73;for(let y=0;y<9;y++){let x=.44+f()*.61,b=-7.6+4.4*p,M=Math.min(1.8,(v-.47)*.41)+f()*1.05-.27+p*.07+b*.369,R=p===0?2570853:1518158;g(m*(v+x*.5),M-2.95,b,x,5.9,.36,R),g(m*(v+x*.5),M+.056,b,x*.74,.12,.34,R),f()<.41&&(g(m*(v+x*.43),M+.24,b,.038,.41,.07,R),g(m*(v+x*.43),M+.44,b,.05,.062,.063,16758371));for(let O=0;O<8;O++)for(let C=0;C<3;C++){if(f()<.38)continue;let A=f()>.91?12818808:p===0?5466515:3624563;g(m*(v+x*(.224+.274*C)),M-.14-O*.195,b+.192,x*.105,.086,.036,A)}v+=x+.08}}if(c.count>1100)throw Error("City capacity");function _(m,p,v,y){let{x,z:b}=p;t.visible=!0,t.position.set(x,0,b),e.set(globalThis.O99_ROSTER.heroes[m].color);let M=e.getHex();v.shadow(x,b,2.45,1.54,Math.max(.19,.65-p.y*.42)),v.halo(x,1.02,b-1.82,7.51,6.62,M,.195),v.halo(x,1.36,b-1.93,4.43,4.05,ze,.13);for(let R=0;R<(v.cheap?7:16);R++){let O=R%2===0?-1:1,C=R*9.374+.163*y,A=(y*.087+R*.307)%1,z=A*4.39-1.21,F=.041+.043*(R%3),B=x+O*(1.77+R%9*.29+.166*Math.sin(C)),S=b-1.19-.56*Math.cos(C),I=(.57+.37*Math.sin(3.37*y+R))*Math.sin(Math.PI*A);v.glow(B,z,S,F*.73,F*.73,.044,R%2===0?M:Et,C,I,C+.17*y),v.halo(B,z,S,F*6.4,F*6.4,R%3===0?Et:M,I,R%3===0?1:0,C)}}return{stage:t,position:_}}var sl=class{constructor(t,e={}){this.canvas=t,this.hooks=e;let n=this.renderer=new Ds({canvas:t,alpha:!1,antialias:!0,powerPreference:"low-power",preserveDrawingBuffer:!1});n.setClearColor(1516859),n.outputColorSpace=Ne;let s=this.scene=new si,r=this.camera=new Ln(-7,7,4,-4,.1,100),o=Ta(s);this.sun=o,o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-8.8,right:8.8,top:7.8,bottom:-7.8,near:.14,far:34}),o.shadow.normalBias=.018,o.shadow.bias=-32e-5,o.shadow.radius=2.05,o.shadow.intensity=.59,o.shadow.camera.updateProjectionMatrix(),n.shadowMap.type=Wi,this.garden=Ea(s),this.gallery=Cu(s),this.paint=ya(s),this.time=0,this.length=ks,this.gen=0,this.bad=!1,this.mode="play",this.paused=!0,this.reduced=!1,this.last=0,this.onResize=new ResizeObserver(()=>{this.resize(),this.render()}),this.onResize.observe(t),this.loop=this.loop.bind(this),this.visibility=new IntersectionObserver(a=>{this.inView=a[0].isIntersecting,this.inView||e.onAway?.(),this.plan()},{threshold:0}),this.inView=!0,this.visibility.observe(t),document.addEventListener("visibilitychange",()=>this.plan())}resize(){let t=this.canvas.clientWidth||800,e=this.canvas.clientHeight||450,n=this.reduced?1:Math.min(1.75,window.devicePixelRatio||1,1600/t);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.aspect=t/e}plan(){this.raf&&cancelAnimationFrame(this.raf),this.raf=null,this.last=0,!this.paused&&!document.hidden&&this.inView&&this.main&&(this.raf=requestAnimationFrame(this.loop))}async choose(t,e=!1,n=!0,s=0){let r=++this.gen;this.paused=!0,this.plan(),this.loaded=!1;let[o,a]=await Promise.all([Fs(t,this.reduced),xu(t,e)]);if(r!==this.gen){for(let l of a)l.free();return!1}for(let l of this.cast||[])l.free();this.cast=a;for(let l of a)this.scene.add(l.root);return this.main&&this.scene.remove(this.main.root),this.main=o,this.scene.add(o.root),this.renderer.shadowMap.enabled=!this.reduced,this.id=t,this.bad=e,this.time=s,this.paused=!n,this.loaded=!0,this.resize(),this.render(),this.plan(),!0}seek(t,e=!1){this.time=Math.max(0,Math.min(ks,t)),this.paused=!e,this.render(),this.plan()}loop(t){let e=this.reduced?41.666666666666664:27.77777777777778;(!this.last||t-this.last>=e-.7)&&(this.last&&(this.time+=Math.min(.12,(t-this.last)/1e3)*(this.slow?.5:1)),this.last=t,this.time>=ks+.47&&(this.time=0),this.render()),this.raf=requestAnimationFrame(this.loop)}render(){if(!this.main)return;let t=this.paint,e=Math.min(this.time,ks),n=this.mode==="close",s=this.mode==="top";if(this.garden.update(this.id,this.reduced,n),t.cheap=this.reduced,t.starts(),!n)for(let c of[-1,1]){for(let u of[-1,1])t.shadow(c*6.31,u*4.47,3.62,2.36,.17),this.reduced||t.floor(c*6.71,.038,u*3.4,1.84,2.63,16759122,.135);if(t.halo(c*2.129,2.109,-5.85,1.574,1.47,16758612,.59),!this.reduced)for(let u=0;u<8;u++){let f=(e*.167+u*.216)%1,h=6.35-2.72*f-.26*Math.cos(6*f+u);t.glow(c*h,.06+(.51+.12*(u%4))*(1-f),u%2===0?-4.33-.21*Math.cos(e+u):4.64+.26*Math.cos(e+u),.139,.051,.071,u%3===0?16755804:9749611,1.45*f+u,.73*Math.sin(Math.PI*f),1.32*e+u)}}_u(this.cast,t,this.id,e,this.bad,n);let r=Su(this.id,t,e,this.bad,n);this.garden.group.visible=!n,this.gallery.stage.visible=n,n&&(t.starts(),this.gallery.position(this.id,r,t,e)),t.finish(),n&&(r.yaw+=this.spin??-.43),this.main.pose(r,e);let o=this.camera,a=n?{x:r.x,y:r.y+1.53,z:r.z}:{x:0,y:.962,z:0},l=n?Math.max(5.6,this.aspect*4.44):Math.max(14.75,this.aspect*(s?10.1:8.43));o.left=-l/2,o.right=l/2,o.top=l/2/this.aspect,o.bottom=-o.top,o.position.set(a.x,a.y+(n?7.02:s?23:12.31),a.z+(n?19:s?8:16.4)),o.lookAt(a.x,a.y,a.z),o.updateProjectionMatrix(),this.renderer.render(this.scene,o),this.hooks.onFrame?.(e,this.paused)}inspect(){let t=this.renderer.info;return{id:this.id,bad:this.bad,ready:this.loaded,seconds:this.time,paused:this.paused,view:this.mode,tier:this.main?.light?"light":"studio",geometries:t.memory.geometries,triangles:t.render.triangles,calls:t.render.calls}}};globalThis.O99={Theatre:sl,cuts:bu,length:ks,Rooftop:Ra,Drill:ba,drills:Qc,ticks:Dt,HZ:30,study:Au};})();
